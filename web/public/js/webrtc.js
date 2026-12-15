/**
 * ODrop WebRTC P2P DataChannel Engine
 * STUN/TURN NAT traversal, chunked streaming, backpressure, lossless file transfer,
 * kopmalara dayanıklılık (ICE restart + kaldığı yerden devam).
 *
 * Protokol (DataChannel):
 *   text  {action:'resume-query', key, size}          <- gönderen: "bu dosyadan ne kadarı sende?"
 *   text  {action:'resume-at', key, offset, done}     <- alıcı: "şu bayta kadar var" (done: zaten tamam)
 *   text  {action:'file-start', id, key, name, size, type, offset}
 *   bin   parçalar (karşı tarafın sınırına göre 16–256 KB)
 *   text  {action:'file-end', id}
 *   text  {action:'file-saved', id, size, ok}          <- alıcı (requireAck modunda gönderen bekler)
 *   text  {action:'batch-info', files}                 <- gönderen: kuyruk listesi
 *   text  {action:'batch-done'}                        <- gönderen tüm dosyaları bitirdi
 *
 * Eski alıcılar resume-query'yi bilmez: yanıt gelmezse gönderen dosyayı baştan yollar.
 */

const DEFAULT_ICE_SERVERS = [
  { urls: 'stun:stun.l.google.com:19302' },
  { urls: 'stun:stun1.l.google.com:19302' },
  { urls: 'stun:stun2.l.google.com:19302' }
];

const MIN_CHUNK = 16 * 1024;            // en eski tarayıcılar için alt sınır
const DEFAULT_CHUNK = 64 * 1024;        // karşı tarafın sınırı bilinmiyorsa
const MAX_CHUNK = 256 * 1024;           // Chrome/Edge/Safari/aiortc'nin kabul ettiği üst sınır
const READ_BLOCK = 8 * 1024 * 1024;     // dosyayı 8 MB'lık bloklarla oku (iOS'ta çok daha hızlı)
const BUFFER_HIGH_WATERMARK = 8 * 1024 * 1024; // 8 MB (Chrome 16 MB'ta kanalı kapatır)
const BUFFER_LOW_WATERMARK = 2 * 1024 * 1024;  // 2 MB
const PROGRESS_INTERVAL_MS = 120;       // arayüzü saniyede ~8 kez güncelle
const RESUME_QUERY_TIMEOUT_MS = 4000;   // eski alıcılar yanıt vermez
const ICE_DISCONNECT_GRACE_MS = 2500;   // kısa kesintilerde kendiliğinden toparlanmayı bekle

function fileKeyOf(file) {
  return `${file.name}|${file.size}|${file.lastModified || 0}`;
}

class P2PManager {
  constructor(sendSignalFn, options = {}) {
    this.sendSignal = sendSignalFn;
    this.peerConnection = null;
    this.dataChannel = null;
    this.isInitiator = false;
    this.iceServers = options.iceServers || DEFAULT_ICE_SERVERS;
    this.autoDownload = options.autoDownload !== false;
    this.requireAck = !!options.requireAck;

    /**
     * Opsiyonel: async (meta) => ({ write(ArrayBuffer), close() => fileData?, abort() })
     * Verilirse gelen dosya RAM'de toplanmaz, doğrudan bu hedefe (ör. diske) akar.
     */
    this.createSink = options.createSink || null;

    // Oturum nesli: her yeni el sıkışmada artar; eski nesle ait sinyaller yok sayılır
    this.gen = 0;
    this.remoteGen = 0;

    // Incoming file state
    this.currentIncomingFile = null;
    this.currentSink = null;
    this.receivedChunks = [];
    this.receivedBytes = 0;
    this.transferStartTime = 0;
    this._rxQueue = Promise.resolve();
    this._ackWaiters = new Map();
    this._resumeWaiters = new Map();

    // Kopmalara karşı: yarım kalan gelen dosyalar (anahtar -> durum) ve tamamlananlar
    this.partials = new Map();
    this.completed = new Map();
    this.peerSupportsResume = false;

    this._iceTimer = null;

    // Event callbacks
    this.onConnectionStateChange = null;
    this.onProgress = null;
    this.onFileReceived = null;
    this.onBatchDone = null;
    this.onBatchInfo = null;
    this.onError = null;
    this.onRouteInfo = null;
  }

  setIceServers(servers) {
    if (Array.isArray(servers) && servers.length) this.iceServers = servers;
  }

  isOpen() {
    return !!(this.dataChannel && this.dataChannel.readyState === 'open');
  }

  init(isInitiator) {
    this.isInitiator = isInitiator;
    this.cleanup();
    this.peerSupportsResume = false;
    this._lastInitAt = Date.now();
    if (isInitiator) this.gen = (this.gen || 0) + 1;

    this.peerConnection = new RTCPeerConnection({ iceServers: this.iceServers });
    const pc = this.peerConnection;

    pc.onicecandidate = (event) => {
      if (event.candidate && pc === this.peerConnection) {
        this._signal({ type: 'candidate', candidate: event.candidate });
      }
    };

    pc.onconnectionstatechange = () => {
      if (pc !== this.peerConnection) return;
      const state = pc.connectionState;
      clearTimeout(this._iceTimer);
      if (state === 'connected') {
        this._reportRoute();
        // Kanal zaten açıksa (ICE restart sonrası) "bağlandı" bilgisini tekrar ver
        if (this.isOpen() && this.onConnectionStateChange) this.onConnectionStateChange('connected');
        return;
      }
      if (state === 'disconnected') {
        // Ağ değişimi / kısa kesinti: biraz bekle, düzelmezse ICE'yi yeniden başlat
        this._iceTimer = setTimeout(() => {
          if (pc === this.peerConnection && pc.connectionState !== 'connected') this.restartIce();
        }, ICE_DISCONNECT_GRACE_MS);
      } else if (state === 'failed') {
        if (this.isInitiator) this.restartIce();
        else this._requestRenegotiate();
      }
      if (this.onConnectionStateChange) this.onConnectionStateChange(state);
    };

    if (this.isInitiator) {
      this.dataChannel = pc.createDataChannel('odropTransfer', { ordered: true });
      this.setupDataChannel(this.dataChannel);

      pc.createOffer()
        .then((offer) => pc.setLocalDescription(offer))
        .then(() => {
          this._signal({ type: 'offer', sdp: pc.localDescription });
        })
        .catch((err) => this.handleError('Offer oluşturulamadı', err));
    } else {
      pc.ondatachannel = (event) => {
        if (pc !== this.peerConnection) return;
        this.dataChannel = event.channel;
        this.setupDataChannel(this.dataChannel);
      };
    }
  }

  _signal(obj) {
    obj.gen = this.isInitiator ? this.gen : this.remoteGen;
    this.sendSignal(obj);
  }

  /** Ağ değişince (Wi-Fi ↔ mobil veri, baz istasyonu) bağlantıyı koparmadan yeni yol bulur. */
  async restartIce() {
    const pc = this.peerConnection;
    if (!pc || !this.isInitiator || pc.signalingState !== 'stable') return;
    try {
      if (typeof pc.restartIce === 'function') pc.restartIce();
      const offer = await pc.createOffer({ iceRestart: true });
      await pc.setLocalDescription(offer);
      this._signal({ type: 'offer', sdp: pc.localDescription, restart: true });
    } catch (err) {
      console.warn('[WebRTC] ICE restart başarısız:', err);
    }
  }

  /** Bağlantının doğrudan mı (P2P) yoksa TURN üzerinden mi kurulduğunu bildirir. */
  async _reportRoute() {
    if (!this.onRouteInfo || !this.peerConnection) return;
    try {
      const stats = await this.peerConnection.getStats();
      let pair = null;
      stats.forEach((r) => {
        if (r.type === 'transport' && r.selectedCandidatePairId) pair = stats.get(r.selectedCandidatePairId);
      });
      if (!pair) {
        stats.forEach((r) => {
          if (r.type === 'candidate-pair' && (r.selected || (r.nominated && r.state === 'succeeded'))) pair = pair || r;
        });
      }
      const local = pair && stats.get(pair.localCandidateId);
      const remote = pair && stats.get(pair.remoteCandidateId);
      const relayed = (local && local.candidateType === 'relay') || (remote && remote.candidateType === 'relay');
      const isPrivate = (c) => {
        if (!c) return false;
        const ip = c.address || c.ip || '';
        return c.candidateType === 'host' && (/\.local$/.test(ip) || /^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|169\.254\.|fe80:|fd|fc)/i.test(ip) || ip === '');
      };
      const lan = !relayed && isPrivate(local) && isPrivate(remote);
      const route = relayed ? 'relay' : lan ? 'lan' : 'internet';
      this.onRouteInfo({ route, relayed: !!relayed, local: local && local.candidateType, remote: remote && remote.candidateType });
    } catch (e) {}
  }

  setupDataChannel(channel) {
    channel.binaryType = 'arraybuffer';
    channel.bufferedAmountLowThreshold = BUFFER_LOW_WATERMARK;

    channel.onopen = () => {
      if (channel !== this.dataChannel) return;
      console.log('[WebRTC] DataChannel açıldı! P2P aktarım hazır.');
      // Karşı tarafa "kaldığı yerden devam" desteğimizi bildir
      try { channel.send(JSON.stringify({ action: 'hello', resume: 1 })); } catch (e) {}
      if (this.onConnectionStateChange) this.onConnectionStateChange('connected');
    };

    channel.onclose = () => {
      console.log('[WebRTC] DataChannel kapandı.');
      // Sıradaki tüm mesajlar işlendikten sonra yarım dosyayı sakla (silme!)
      this._rxQueue = this._rxQueue.then(() => this._stashIncoming()).catch(() => {});
      for (const [, w] of this._ackWaiters) w.reject(new Error('Bağlantı kapandı'));
      this._ackWaiters.clear();
      for (const [, w] of this._resumeWaiters) w(null);
      this._resumeWaiters.clear();
      if (channel === this.dataChannel) {
        if (!this.isInitiator) this._requestRenegotiate();
        if (this.onConnectionStateChange) this.onConnectionStateChange('disconnected');
      }
    };

    channel.onerror = (err) => {
      const e = err && (err.error || err);
      // Kapanırken gelen "User-Initiated Abort" vb. hataları gürültü yapmasın
      if (channel.readyState === 'closing' || channel.readyState === 'closed') return;
      this.handleError('DataChannel hatası', e);
    };

    // Sıralı işleme: async disk yazımları sırayı bozmasın
    channel.onmessage = (event) => {
      const data = event.data;
      this._rxQueue = this._rxQueue
        .then(() => this.handleChannelMessage(data))
        .catch((err) => this.handleError('Alım hatası', err));
    };
  }

  /** Karşı taraftan "bağlantım tamamen gitti, sıfırdan kuralım" isteği. */
  _requestRenegotiate() {
    this.sendSignal({ type: 'renegotiate', gen: this.remoteGen || this.gen });
  }

  async handleSignal(signal) {
    try {
      if (signal.type === 'renegotiate') {
        // Yalnızca başlatan taraf yeni oturum kurar (çift teklif olmasın)
        if (this.isInitiator && Date.now() - (this._lastInitAt || 0) > 2000) this.init(true);
        return;
      }
      // Bizim bağlantımız kapanmışken eski oturuma ait teklif geldi: sıfırdan kurulmasını iste
      if (!this.isInitiator && (!this.peerConnection || this.peerConnection.signalingState === 'closed') && signal.type !== 'offer') {
        return;
      }
      if (!this.isInitiator && signal.type === 'offer' && signal.restart &&
          (!this.peerConnection || this.peerConnection.signalingState === 'closed' || !this.isOpen())) {
        this._requestRenegotiate();
        return;
      }
      // Yeni nesil bir oturum teklifi: alıcı taraf temiz bir bağlantı kurar (yarım dosyalar korunur)
      if (signal.type === 'offer' && !this.isInitiator && signal.gen && !signal.restart && signal.gen !== this.remoteGen) {
        this.remoteGen = signal.gen;
        this.init(false);
      }
      if (signal.gen) {
        const expected = this.isInitiator ? this.gen : this.remoteGen;
        if (expected && signal.gen !== expected) return; // eski oturumdan kalan sinyal
      }
      if (!this.peerConnection) return;
      const pc = this.peerConnection;

      if (signal.type === 'offer') {
        await pc.setRemoteDescription(new RTCSessionDescription(signal.sdp));
        const answer = await pc.createAnswer();
        await pc.setLocalDescription(answer);
        this._signal({ type: 'answer', sdp: pc.localDescription });
      } else if (signal.type === 'answer') {
        if (pc.signalingState === 'have-local-offer') {
          await pc.setRemoteDescription(new RTCSessionDescription(signal.sdp));
        }
      } else if (signal.type === 'candidate') {
        if (signal.candidate) {
          await pc.addIceCandidate(new RTCIceCandidate(signal.candidate));
        }
      }
    } catch (err) {
      console.warn('[WebRTC] Sinyal işlenemedi:', err);
    }
  }

  _emitProgress(direction, name, size, done, startTime, base = 0) {
    if (!this.onProgress) return;
    const now = Date.now();
    if (done > 0 && done < size && now - (this._lastProgressAt || 0) < PROGRESS_INTERVAL_MS) return;
    this._lastProgressAt = now;
    const progress = size > 0 ? Math.min(100, Math.round((done / size) * 100)) : 100;
    const elapsedSec = (now - startTime) / 1000;
    const speedMB = elapsedSec > 0 ? ((done - base) / (1024 * 1024) / elapsedSec).toFixed(1) : '0';
    this.onProgress({ direction, name, size, done, progress, speed: `${speedMB} MB/s` });
  }

  /** Kanal koptuğunda yarım kalan gelen dosyayı sakla; aynı dosya geri gelince kaldığı yerden sürer. */
  _stashIncoming() {
    const meta = this.currentIncomingFile;
    if (!meta) return;
    if (meta.key) {
      this.partials.set(meta.key, {
        meta,
        chunks: this.receivedChunks,
        sink: this.currentSink,
        received: this.receivedBytes,
      });
    } else if (this.currentSink) {
      try { this.currentSink.abort(); } catch (e) {}
    }
    this.currentIncomingFile = null;
    this.currentSink = null;
    this.receivedChunks = [];
    this.receivedBytes = 0;
  }

  /** Yeni bir odaya geçerken (bağlantıyı bilerek bitirince) yarım dosyaları bırak. */
  clearPartials() {
    for (const [, p] of this.partials) {
      if (p.sink) { try { p.sink.abort(); } catch (e) {} }
    }
    this.partials.clear();
    this.completed.clear();
  }

  async handleChannelMessage(data) {
    if (typeof data === 'string') {
      let msg;
      try { msg = JSON.parse(data); } catch (e) { return; }

      if (msg.action === 'hello') {
        this.peerSupportsResume = !!msg.resume;
      } else if (msg.action === 'resume-query') {
        let offset = 0;
        let done = false;
        if (msg.key && this.completed.get(msg.key) === msg.size) {
          offset = msg.size;
          done = true;
        } else if (msg.key && this.partials.has(msg.key)) {
          offset = this.partials.get(msg.key).received;
        }
        this._sendControl({ action: 'resume-at', key: msg.key, offset, done });
      } else if (msg.action === 'resume-at') {
        const w = this._resumeWaiters.get(msg.key);
        if (w) {
          this._resumeWaiters.delete(msg.key);
          w(msg);
        }
      } else if (msg.action === 'file-start') {
        if (this.currentIncomingFile) this._stashIncoming();
        const offset = Number(msg.offset) || 0;
        const partial = msg.key ? this.partials.get(msg.key) : null;

        if (offset > 0) {
          if (!partial || partial.received !== offset) {
            // Beklenmeyen devam noktası: gönderen yeniden sorup baştan/doğru yerden yollar
            this._sendControl({ action: 'file-saved', id: msg.id, size: partial ? partial.received : 0, ok: false, error: 'resume-mismatch' });
            this.currentIncomingFile = null;
            return;
          }
          this.partials.delete(msg.key);
          this.currentIncomingFile = { ...partial.meta, id: msg.id, offset };
          this.receivedChunks = partial.chunks;
          this.currentSink = partial.sink;
          this.receivedBytes = partial.received;
        } else {
          if (partial) {
            this.partials.delete(msg.key);
            if (partial.sink) { try { await partial.sink.abort(); } catch (e) {} }
          }
          this.currentIncomingFile = msg;
          this.receivedChunks = [];
          this.receivedBytes = 0;
          this.currentSink = this.createSink ? await this.createSink(msg) : null;
        }
        this.transferStartTime = Date.now();
        this._rxBase = this.receivedBytes;
        this._emitProgress('receive', msg.name, msg.size, this.receivedBytes, this.transferStartTime, this._rxBase);
      } else if (msg.action === 'file-end') {
        await this.finalizeIncomingFile();
      } else if (msg.action === 'file-saved') {
        const w = this._ackWaiters.get(msg.id);
        if (w) {
          this._ackWaiters.delete(msg.id);
          msg.ok === false ? w.reject(Object.assign(new Error(msg.error || 'Alıcı dosyayı kaydedemedi'), { code: msg.error })) : w.resolve(msg);
        }
      } else if (msg.action === 'batch-done') {
        if (this.onBatchDone) this.onBatchDone();
      } else if (msg.action === 'batch-info') {
        if (this.onBatchInfo) this.onBatchInfo(Array.isArray(msg.files) ? msg.files : []);
      }
      return;
    }

    if (data instanceof ArrayBuffer && this.currentIncomingFile) {
      if (this.currentSink) {
        await this.currentSink.write(data);
      } else {
        this.receivedChunks.push(data);
      }
      this.receivedBytes += data.byteLength;
      this._emitProgress('receive', this.currentIncomingFile.name, this.currentIncomingFile.size, this.receivedBytes, this.transferStartTime, this._rxBase || 0);
    }
  }

  async finalizeIncomingFile() {
    const meta = this.currentIncomingFile;
    if (!meta) return;
    const sizeOk = this.receivedBytes === meta.size;
    let fileData = null;
    let error = null;

    try {
      if (!sizeOk) throw new Error(`Boyut uyuşmuyor (${this.receivedBytes}/${meta.size})`);

      if (this.currentSink) {
        fileData = (await this.currentSink.close()) || {};
        fileData = { name: meta.name, size: meta.size, ...fileData };
      } else {
        const blob = new Blob(this.receivedChunks, { type: meta.type || 'application/octet-stream' });
        fileData = { name: meta.name, size: meta.size, blob, url: URL.createObjectURL(blob) };
        if (this.autoDownload) {
          const a = document.createElement('a');
          a.href = fileData.url;
          a.download = fileData.name;
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
        }
      }
      fileData.date = new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });
      if (meta.key) this.completed.set(meta.key, meta.size);
    } catch (err) {
      error = err;
      if (this.currentSink) {
        try { await this.currentSink.abort(); } catch (e) {}
      }
    }

    this._sendControl({ action: 'file-saved', id: meta.id, size: this.receivedBytes, ok: !error, error: error ? error.message : undefined });

    this.currentIncomingFile = null;
    this.currentSink = null;
    this.receivedChunks = [];
    this.receivedBytes = 0;

    if (error) {
      this.handleError(`${meta.name} kaydedilemedi`, error);
    } else if (this.onFileReceived) {
      this.onFileReceived(fileData);
    }
  }

  _sendControl(obj) {
    if (this.dataChannel && this.dataChannel.readyState === 'open') {
      try { this.dataChannel.send(JSON.stringify(obj)); } catch (e) {}
    }
  }

  sendBatchDone() {
    this._sendControl({ action: 'batch-done' });
  }

  /** Karşı tarafın kabul ettiği en büyük mesaj boyutuna göre parça boyutu. */
  getChunkSize() {
    let max = 0;
    try {
      max = (this.peerConnection && this.peerConnection.sctp && this.peerConnection.sctp.maxMessageSize) || 0;
    } catch (e) {}
    if (!max || !isFinite(max)) return max === Infinity ? MAX_CHUNK : DEFAULT_CHUNK;
    return Math.max(MIN_CHUNK, Math.min(MAX_CHUNK, max));
  }

  /** Alıcıya gönderim kuyruğunu bildirir (alıcı "sıradaki dosyalar" listesini gösterir). */
  sendBatchInfo(files) {
    this._sendControl({
      action: 'batch-info',
      files: files.map((f) => ({ name: f.name, size: f.size })),
    });
  }

  /** Alıcıya bu dosyadan ne kadarının ulaştığını sorar (eski alıcılar yanıt vermez → 0). */
  _queryResume(key, size) {
    return new Promise((resolve) => {
      const timer = setTimeout(() => {
        this._resumeWaiters.delete(key);
        resolve(null);
      }, RESUME_QUERY_TIMEOUT_MS);
      this._resumeWaiters.set(key, (msg) => {
        clearTimeout(timer);
        resolve(msg);
      });
      this._sendControl({ action: 'resume-query', key, size });
    });
  }

  /**
   * Dosya gönderir. options.resume: daha önce yarıda kaldıysa alıcıya sorup kaldığı yerden devam eder.
   * Dönüş: { resumedFrom, alreadyDone }
   */
  async sendFile(file, onFileProgress, options = {}) {
    if (!this.dataChannel || this.dataChannel.readyState !== 'open') {
      throw new Error('P2P bağlantısı aktif değil.');
    }
    const channel = this.dataChannel;
    const chunkSize = this.getChunkSize();
    const key = fileKeyOf(file);

    let offset = 0;
    // Karşı taraf destekliyorsa her dosyada sor (sayfa yenilenip aynı dosya yeniden seçilirse de devam eder)
    if (options.resume || this.peerSupportsResume) {
      const reply = await this._queryResume(key, file.size);
      if (reply && reply.done) {
        if (onFileProgress) onFileProgress({ direction: 'send', name: file.name, size: file.size, done: file.size, progress: 100, speed: '' });
        return { resumedFrom: file.size, alreadyDone: true };
      }
      if (reply && reply.offset > 0 && reply.offset < file.size) offset = reply.offset;
      if (channel.readyState !== 'open') throw new Error('Bağlantı koptu');
    }

    const id = Math.random().toString(36).substring(2, 11);
    channel.send(JSON.stringify({
      action: 'file-start',
      id,
      key,
      name: file.name,
      size: file.size,
      type: file.type,
      offset,
      totalChunks: Math.ceil(file.size / chunkSize)
    }));

    let ackPromise = null;
    if (this.requireAck) {
      ackPromise = new Promise((resolve, reject) => this._ackWaiters.set(id, { resolve, reject }));
      ackPromise.catch(() => {}); // kanal koparsa aşağıda zaten hata fırlatılır
    }

    const startTime = Date.now();
    let lastReport = 0;
    let sent = offset;

    const waitForBuffer = () => new Promise((resolve, reject) => {
      if (channel.bufferedAmount <= BUFFER_LOW_WATERMARK) return resolve();
      const onLow = () => { cleanupL(); resolve(); };
      const onClose = () => { cleanupL(); reject(new Error('Bağlantı koptu')); };
      const cleanupL = () => {
        channel.removeEventListener('bufferedamountlow', onLow);
        channel.removeEventListener('close', onClose);
      };
      channel.addEventListener('bufferedamountlow', onLow);
      channel.addEventListener('close', onClose);
    });

    const report = (force) => {
      if (!onFileProgress) return;
      const now = Date.now();
      if (!force && now - lastReport < PROGRESS_INTERVAL_MS) return;
      lastReport = now;
      const progress = file.size > 0 ? Math.min(100, Math.round((sent / file.size) * 100)) : 100;
      const elapsedSec = (now - startTime) / 1000;
      const speedMB = elapsedSec > 0 ? ((sent - offset) / (1024 * 1024) / elapsedSec).toFixed(1) : '0';
      onFileProgress({ direction: 'send', name: file.name, size: file.size, done: sent, progress, speed: `${speedMB} MB/s` });
    };
    report(true);

    // Dosyayı büyük bloklarla oku, bir sonraki bloğu gönderim sürerken önceden oku (pipeline)
    const readBlock = (o) => file.slice(o, Math.min(o + READ_BLOCK, file.size)).arrayBuffer();
    let blockOffset = offset;
    let nextBlock = blockOffset < file.size ? readBlock(blockOffset) : null;

    while (blockOffset < file.size) {
      const block = new Uint8Array(await nextBlock);
      const nextOffset = blockOffset + block.byteLength;
      nextBlock = nextOffset < file.size ? readBlock(nextOffset) : null;

      for (let pos = 0; pos < block.byteLength; pos += chunkSize) {
        if (channel.readyState !== 'open') throw new Error('Bağlantı koptu');
        if (channel.bufferedAmount >= BUFFER_HIGH_WATERMARK) await waitForBuffer();
        const piece = block.subarray(pos, Math.min(pos + chunkSize, block.byteLength));
        channel.send(piece);
        sent += piece.byteLength;
        report(false);
      }
      blockOffset = nextOffset;
    }

    if (channel.readyState !== 'open') throw new Error('Bağlantı koptu');
    channel.send(JSON.stringify({ action: 'file-end', id }));
    report(true);

    if (ackPromise) {
      await ackPromise; // alıcı dosyayı kaydedince çözülür
    }
    return { resumedFrom: offset, alreadyDone: false };
  }

  handleError(msg, err) {
    console.error(`[P2P Error] ${msg}:`, err);
    if (this.onError) this.onError(`${msg}: ${(err && err.message) || err}`);
  }

  cleanup() {
    clearTimeout(this._iceTimer);
    if (this.dataChannel) {
      const ch = this.dataChannel;
      this.dataChannel = null;
      try { ch.close(); } catch (e) {}
    }
    if (this.peerConnection) {
      const pc = this.peerConnection;
      this.peerConnection = null;
      try { pc.close(); } catch (e) {}
    }
  }
}
