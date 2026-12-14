/**
 * ODrop Web Controller — Multi-language (TR / EN) & WebRTC P2P
 */

const I18N = {
  tr: {
    pageTitle: "ODrop — Kayıpsız Dosya Aktarımı",
    btnWinDownload: "Windows İndir (.exe)",
    btnExeDl: "ODrop.exe İndir",
    linkZipDl: "ZIP paketi olarak indir",
    roomPrefix: "Oda:",
    statusWaiting: "İkinci cihaz bekleniyor... (QR Kodu okutun)",
    statusConnected: "🟢 P2P Bağlandı (Doğrudan & Kayıpsız)",
    devicePrefix: "📱 Bu Cihaz:",
    pairTitle: "Cihaz Bağlantısı",
    pairDesc: "Farklı ağlardaki iki cihazı bağlantı koduyla eşleştirin.",
    myCodeLabel: "Bu Cihazın Bağlantı Kodu",
    yourCodeLabel: "Bu Cihazın Bağlantı Kodu",
    btnCopyCode: "Kodu Kopyala",
    btnCopyLink: "Linki Paylaş",
    btnToggleQR: "QR Kod",
    btnShowQR: "QR Kod",
    qrScanHint: "Karşı taraf iPhone veya telefonunun kamerasıyla bu QR kodu okutarak anında bağlanabilir.",
    joinCodeLabel: "Veya Karşı Tarafın Kodunu Girin:",
    joinLabel: "Veya Karşı Tarafın Kodunu Girin:",
    btnJoin: "Bağlan",
    btnConnect: "Bağlan",
    toastCodeCopied: "Bağlantı kodu kopyalandı! 📋",
    btnCopy: "Kopyala",
    pillEncrypted: "Uçtan Uca Şifreli",
    pillP2P: "Sunucusuz P2P",
    pillDirect: "Doğrudan Aktarım",
    pillLossless: "Kayıpsız & Orijinal",
    pillCellular: "Mobil Veri / Wi-Fi Destekli",
    sendTitle: "Kayıpsız Dosya Gönder",
    sendDesc: "Fotoğraf, 4K video veya belgeleri sürükleyin ya da galeriden seçin.",
    dropWaiting: "Önce iPhone ile Eşleşin",
    dropWaitingSub: "QR kodu okuttuktan sonra dosya seçebilirsiniz",
    dropReady: "Dosyaları Buraya Bırakın",
    dropReadySub: "veya galeriden fotoğraf/video seçmek için dokunun",
    pillOriginal: "%100 Orijinal Kalite",
    historyTitle: "Alınan Dosyalar",
    historyEmpty: "Henüz dosya alınmadı. Karşı tarafın gönderdiği dosyalar doğrudan inecek ve burada listelenecektir.",
    emptyState: "Henüz dosya alınmadı. Karşı tarafın gönderdiği dosyalar doğrudan inecek ve burada listelenecektir.",
    desktopTitle: "Windows İçin ODrop Masaüstü Uygulaması",
    desktopDesc: "Tarayıcıyı açık tutmak zorunda kalmadan sürekli dosya almak isteyenler için; Windows Sistem Tepsisinde (System Tray) arka planda 7/24 sessizce çalışan, gelen tüm fotoğrafları onay beklemeden doğrudan <b>İndirilenler\\ODrop</b> klasörüne kaydeden ve Windows 10/11 bildirimi veren masaüstü sürümünü indirin.",
    pillPortable: "Sıfır Kurulum (Portable)",
    pillTray: "7/24 Arka Plan Tepsisi",
    pillAutoSave: "Doğrudan Klasöre Kaydetme",
    pillNotif: "Windows 10 / 11 Bildirimleri",
    btnZipDl: "ODrop İndir (.ZIP)",
    zipTag: "(Önerilen • v1.0)",
    linkExeDl: "Doğrudan .exe olarak indir",
    noInstall: "Kurulum gerektirmez",
    securityNotice: "🛡️ GitHub Releases üzerinden güvenli, hızlı ve uyarısız doğrudan indirme.",
    toastCopied: "Oda bağlantısı kopyalandı! 📋",
    toastPeerJoined: "bağlandı!",
    toastPeerLeft: "Cihaz bağlantısı kesildi.",
    toastPairFirst: "Lütfen önce iPhone ile QR kodu okutun!",
    toastReceived: "🎉 Dosya alındı: ",
    toastSent: "✓ Gönderildi",
    btnSave: "Kaydet 💾",
    fileUnit: "Dosya",
    sending: "Gönderiliyor",
    receiving: "Alınıyor",
    toastConnected: "🟢 Cihazlar bağlandı! Dosya gönderebilirsiniz.",
    btnDisconnect: "Ayrıl",
    dropActiveTitle: "Fotoğraf, 4K Video veya Dosya Seçin",
    dropActiveSub: "Galeriden seçmek veya dosya yüklemek için dokunun (Sıfır Kalite Kaybı)",
    btnSelectFiles: "Galeriden / Dosyalardan Seç",
    toastDisconnected: "Bağlantı sonlandırıldı. Yeni bir oda oluşturuldu.",
    connectedBadge: "BAĞLANTI KURULDU",
    step1Title: "Siteyi iki cihazda aç",
    step1Desc: "Bilgisayarda ve telefonda odrop.ozcan.work adresine gir.",
    step2Title: "QR'ı okut ya da kodu gir",
    step2Desc: "Cihazlar saniyeler içinde birbirine bağlanır.",
    step3Title: "Dosyaları seç",
    step3Desc: "Fotoğraf ve videolar sıkıştırılmadan, doğrudan karşıya gider.",
    pillUnlimited: "Sınırsız Boyut",
    queueTitle: "Gönderim Kuyruğu",
    queueClear: "Bitenleri Temizle",
    qQueued: "Sırada",
    qSent: "✓ Gönderildi",
    qError: "✗ Hata",
    qWaiting: "Bekleniyor",
    qReceived: "✓ Alındı",
    queueSummary: (done, total, bytesDone, bytesTotal, speed) => `${done}/${total} dosya · ${bytesDone} / ${bytesTotal}${speed ? ' · ' + speed : ''}`,
    incomingTitle: (n) => `${n} dosya geliyor`,
    reconnecting: "🔄 Bağlantı koptu, yeniden bağlanılıyor… Aktarım kaldığı yerden devam edecek, sayfayı kapatma.",
    resumedToast: "🔁 Bağlantı geri geldi, aktarım kaldığı yerden sürüyor",
    qResuming: "Devam edecek",
    routeLan: "⚡ Yerel ağ",
    routeInternet: "🌐 İnternet üzerinden P2P",
    routeRelay: "🛰️ Röle sunucusu",
    routeHintRelay: "Cihazlar arasında doğrudan bağlantı kurulamadığı için veriler şifreli olarak röle sunucusu üzerinden geçiyor. Hız; sunucunun ve gönderen tarafın internet yükleme (upload) hızıyla sınırlı. Aynı Wi-Fi ağındaysanız VPN'i kapatıp sayfayı yenilemeyi deneyin.",
    routeHintInternet: "Bağlantı internet üzerinden doğrudan kuruldu. Hız, gönderen tarafın internet yükleme (upload) hızıyla sınırlıdır. Ev internetlerinde yükleme hızı genellikle indirme hızının 1/10'u kadardır."
  },
  en: {
    pageTitle: "ODrop — Lossless File Transfer",
    btnWinDownload: "Download Windows (.exe)",
    btnExeDl: "Download ODrop.exe",
    linkZipDl: "Download as ZIP package",
    toastConnected: "🟢 Devices connected! Ready to transfer files.",
    btnDisconnect: "Disconnect",
    dropActiveTitle: "Select Photos, 4K Videos, or Files",
    dropActiveSub: "Tap to browse gallery or upload files (100% Lossless Quality)",
    btnSelectFiles: "Select From Gallery / Files",
    toastDisconnected: "Connection closed. New room generated.",
    roomPrefix: "Room:",
    statusWaiting: "Waiting for second device... (Scan QR code)",
    statusConnected: "🟢 P2P Connected (Direct & Lossless)",
    devicePrefix: "📱 This Device:",
    pairTitle: "Device Connection",
    pairDesc: "Pair any two devices across different networks using a connection code.",
    myCodeLabel: "This Device's Connection Code",
    yourCodeLabel: "This Device's Connection Code",
    btnCopyCode: "Copy Code",
    btnCopyLink: "Share Link",
    btnToggleQR: "QR Code",
    btnShowQR: "QR Code",
    qrScanHint: "The other person can scan this QR code with their iPhone or phone camera to connect instantly.",
    joinCodeLabel: "Or Enter The Other Device's Code:",
    joinLabel: "Or Enter The Other Device's Code:",
    btnJoin: "Connect",
    btnConnect: "Connect",
    toastCodeCopied: "Connection code copied! 📋",
    btnCopy: "Copy",
    pillEncrypted: "End-to-End Encrypted",
    pillP2P: "Serverless P2P",
    pillDirect: "Direct Transfer",
    pillLossless: "Lossless & Original",
    pillCellular: "Cellular & Wi-Fi Ready",
    sendTitle: "Send Lossless Files",
    sendDesc: "Drag & drop photos, 4K videos, documents or choose from gallery.",
    dropWaiting: "Pair with iPhone First",
    dropWaitingSub: "You can select files after scanning the QR code",
    dropReady: "Drop Photos or Files Here",
    dropReadySub: "or tap to browse your photo library or files",
    pillOriginal: "100% Lossless Quality",
    historyTitle: "Received Files",
    historyEmpty: "No files received yet. Files sent from the connected device will download directly and appear here.",
    emptyState: "No files received yet. Files sent from the connected device will download directly and appear here.",
    desktopTitle: "ODrop Desktop App for Windows",
    desktopDesc: "For continuous background transfers without keeping a browser open: download the standalone desktop client running 24/7 in your Windows system tray, automatically saving all photos directly to <b>Downloads\\ODrop</b> with native notifications.",
    pillPortable: "Zero Install (Portable)",
    pillTray: "24/7 System Tray",
    pillAutoSave: "Direct Folder Save",
    pillNotif: "Windows 10 / 11 Notifications",
    btnZipDl: "Download ODrop (.ZIP)",
    zipTag: "(Recommended • v1.0)",
    linkExeDl: "Download direct .exe",
    noInstall: "No installation needed",
    securityNotice: "🛡️ Fast, secure, warning-free direct download powered by GitHub Releases.",
    toastCopied: "Room link copied! 📋",
    toastPeerJoined: "connected!",
    toastPeerLeft: "Device disconnected.",
    toastPairFirst: "Please pair your iPhone by scanning the QR code first!",
    toastReceived: "🎉 File received: ",
    toastSent: "✓ Sent",
    btnSave: "Save 💾",
    fileUnit: "Files",
    sending: "Sending",
    receiving: "Receiving",
    connectedBadge: "CONNECTED",
    step1Title: "Open the site on both devices",
    step1Desc: "Go to odrop.ozcan.work on your computer and your phone.",
    step2Title: "Scan the QR or enter the code",
    step2Desc: "The devices connect within seconds.",
    step3Title: "Pick your files",
    step3Desc: "Photos and videos go straight across, uncompressed.",
    pillUnlimited: "Unlimited Size",
    queueTitle: "Send Queue",
    queueClear: "Clear Finished",
    qQueued: "Queued",
    qSent: "✓ Sent",
    qError: "✗ Failed",
    qWaiting: "Waiting",
    qReceived: "✓ Received",
    queueSummary: (done, total, bytesDone, bytesTotal, speed) => `${done}/${total} files · ${bytesDone} / ${bytesTotal}${speed ? ' · ' + speed : ''}`,
    incomingTitle: (n) => `${n} file(s) incoming`,
    reconnecting: "🔄 Connection lost, reconnecting… The transfer will continue where it left off. Keep this page open.",
    resumedToast: "🔁 Reconnected, the transfer continues where it left off",
    qResuming: "Will resume",
    routeLan: "⚡ Local network",
    routeInternet: "🌐 P2P over the internet",
    routeRelay: "🛰️ Relay server",
    routeHintRelay: "A direct connection couldn't be established, so data is passing (still encrypted) through the relay server. Speed is limited by the server and the sender's upload speed. If you're on the same Wi-Fi, turn off any VPN and reload.",
    routeHintInternet: "Connected directly over the internet. Speed is limited by the sender's upload speed; home connections often upload at about 1/10 of their download speed."
  }
};

let currentLang = localStorage.getItem('odrop-lang') || 'tr';
let p2p = null;
let ws = null;
let currentRoom = null;
let isConnected = false;
let everConnected = false;       // bu eşleşmede P2P en az bir kez kuruldu mu
let recoverTimer = null;
let wsRetryDelay = 1000;

// Sinyal bağlantısı koparsa aynı cihaz olarak geri dönmek için (sekmeye özel)
const RESUME_ID = (() => {
  try {
    let id = sessionStorage.getItem('odrop-resume-id');
    if (!id) {
      id = Array.from(crypto.getRandomValues(new Uint8Array(12)), (b) => b.toString(16).padStart(2, '0')).join('');
      sessionStorage.setItem('odrop-resume-id', id);
    }
    return id;
  } catch (e) {
    return Math.random().toString(36).slice(2) + Date.now().toString(36);
  }
})();
let receivedFilesCount = 0;

function t(key) {
  return (I18N[currentLang] && I18N[currentLang][key]) || (I18N['tr'][key]) || key;
}

function setLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('odrop-lang', lang);
  document.documentElement.lang = lang;

  // Update Lang button text (shows the NEXT language you can switch to)
  const langBtn = document.getElementById('lang-toggle');
  if (langBtn) {
    langBtn.textContent = lang === 'tr' ? 'EN' : 'TR';
  }

  // Update all elements with data-i18n
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    const val = t(key);
    if (el.tagName === 'TITLE') {
      document.title = val;
    } else if (key === 'desktopDesc') {
      el.innerHTML = val;
    } else {
      el.textContent = val;
    }
  });

  // Update room prefix if room is already generated
  if (currentRoom) {
    const roomBtn = document.getElementById('room-code-btn');
    if (roomBtn) roomBtn.textContent = `✨ ${t('roomPrefix')} #${currentRoom}`;
  }

  // Update device label
  const devEl = document.getElementById('device-label');
  if (devEl) devEl.textContent = `${t('devicePrefix')} ${getDeviceName()}`;

  // Update history count
  const countEl = document.getElementById('history-count');
  if (countEl) countEl.textContent = `${receivedFilesCount} ${t('fileUnit')}`;

  // Update dropzone & connection state text
  updateConnectionUI(isConnected, true);
  if (typeof showRouteInfo === 'function' && currentRoute) showRouteInfo(currentRoute);
  if (typeof renderQueue === 'function') renderQueue(true);
}

function resetSessionUI() {
  currentRoute = null;
  const pill = document.getElementById('route-pill');
  const hint = document.getElementById('route-hint');
  if (pill) pill.hidden = true;
  if (hint) hint.hidden = true;
  incomingQueue = [];
  renderIncoming();
  for (const q of sendQueue) if (q.status === 'sending') { q.status = 'queued'; q.interrupted = true; }
  renderQueue(true);
}

function toggleLanguage() {
  const newLang = currentLang === 'tr' ? 'en' : 'tr';
  setLanguage(newLang);
}

function formatBytes(bytes) {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
  if (bytes < 1024 * 1024 * 1024) return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  return (bytes / (1024 * 1024 * 1024)).toFixed(2) + ' GB';
}

function getFileIcon(name) {
  const ext = (name.split('.').pop() || '').toLowerCase();
  if (['jpg', 'jpeg', 'png', 'heic', 'heif', 'dng', 'webp', 'gif'].includes(ext)) return '📸';
  if (['mov', 'mp4', 'm4v', 'mkv', 'avi'].includes(ext)) return '🎬';
  if (['pdf', 'doc', 'docx', 'xls', 'xlsx', 'txt'].includes(ext)) return '📄';
  if (['zip', 'rar', '7z'].includes(ext)) return '📦';
  return '📁';
}

function getDeviceName() {
  const ua = navigator.userAgent;
  if (/iPhone/i.test(ua)) return 'iPhone';
  if (/iPad/i.test(ua)) return 'iPad';
  if (/Android/i.test(ua)) return 'Android';
  if (/Mac/i.test(ua)) return 'Mac';
  if (/Windows/i.test(ua)) return 'Windows PC';
  return currentLang === 'tr' ? 'Bilgisayar' : 'Computer';
}

function playChime() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(587.33, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.15);

    gain.gain.setValueAtTime(0.12, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 0.4);
  } catch (e) {}
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

function copyText(text, msg) {
  msg = msg || t('toastCopied');
  if (navigator.clipboard) {
    navigator.clipboard.writeText(text).then(() => showToast(msg));
  } else {
    const el = document.createElement('input');
    el.value = text;
    document.body.appendChild(el);
    el.select();
    document.execCommand('copy');
    document.body.removeChild(el);
    showToast(msg);
  }
}

function formatRoomCode(code) {
  const s = String(code || '').trim();
  if (s.length === 6) return `${s.slice(0, 3)} ${s.slice(3)}`;
  return s;
}

function copyRoomCode() {
  if (!currentRoom) return;
  copyText(formatRoomCode(currentRoom), t('toastCodeCopied'));
}

function copyRoomLink() {
  if (!currentRoom) return;
  const fullUrl = `${window.location.origin}/?room=${currentRoom}`;
  copyText(fullUrl, t('toastCopied'));
}

let currentPeerDevice = '';

function triggerFileInput() {
  const fi = document.getElementById('file-input');
  if (fi) fi.click();
}

function disconnectRoom() {
  everConnected = false;
  clearTimeout(recoverTimer);
  showReconnectHint(false);
  if (p2p) { p2p.cleanup(); p2p.clearPartials(); }
  currentPeerDevice = '';
  if (ws && ws.readyState === WebSocket.OPEN) {
    ws.send(JSON.stringify({ type: 'join-room', room: '', device: getDeviceName() }));
  }
  updateConnectionUI(false);
  resetSessionUI();
  showToast(t('toastDisconnected') || 'Bağlantı sonlandırıldı.');
}

function toggleQRFrame() {
  // Masaüstünde QR varsayılan açık, mobilde kapalı; buton varsayılanı tersine çevirir.
  const c = document.getElementById('qr-container');
  if (!c) return;
  c.classList.toggle('is-toggled');
  const btn = document.getElementById('toggle-qr-btn');
  const visible = getComputedStyle(c).display !== 'none';
  if (btn) btn.style.background = visible ? 'var(--bg-hover)' : '';
}

function joinRoomFromInput() {
  const input = document.getElementById('join-code-input');
  const btn = document.getElementById('join-btn');
  if (!input) return;
  const raw = input.value.trim().replace(/[^A-Za-z0-9]/g, '').toUpperCase();
  if (!raw || raw.length < 3) {
    showToast(currentLang === 'tr' ? 'Lütfen 6 haneli bağlantı kodunu girin.' : 'Please enter the 6-digit code.');
    return;
  }
  if (currentRoom && raw === currentRoom.toUpperCase()) {
    showToast(currentLang === 'tr' ? 'Zaten bu odadasınız.' : 'Already in this room.');
    return;
  }
  if (ws && ws.readyState === WebSocket.OPEN) {
    if (btn) {
      btn.textContent = currentLang === 'tr' ? 'Bağlanılıyor...' : 'Connecting...';
      btn.disabled = true;
      setTimeout(() => {
        if (btn) {
          btn.innerHTML = `<span data-i18n="btnConnect">${t('btnConnect')}</span> →`;
          btn.disabled = false;
        }
      }, 4000);
    }
    showToast(currentLang === 'tr' ? `Odaya bağlanılıyor: #${formatRoomCode(raw)}` : `Connecting to room: #${formatRoomCode(raw)}`);
    ws.send(JSON.stringify({
      type: 'join-room',
      room: raw,
      device: getDeviceName()
    }));
    input.value = '';
  }
}

// DOM Ready
document.addEventListener('DOMContentLoaded', () => {
  setLanguage(currentLang);
  initTheme();
  initSignaling();
  initDropzone();

  const joinInput = document.getElementById('join-code-input');
  if (joinInput) {
    joinInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') joinRoomFromInput();
    });
  }
});

// Theme Toggle
function initTheme() {
  const btn = document.getElementById('theme-toggle');
  if (!btn) return;

  const saved = localStorage.getItem('odrop-theme');
  if (saved === 'dark') {
    document.body.classList.add('dark-mode');
    btn.textContent = '☀️';
  }

  btn.onclick = () => {
    const isDark = document.body.classList.toggle('dark-mode');
    btn.textContent = isDark ? '☀️' : '🌙';
    localStorage.setItem('odrop-theme', isDark ? 'dark' : 'light');
  };
}

// WebSocket Signaling
function initSignaling() {
  const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
  const wsUrl = `${protocol}//${window.location.host}`;

  ws = new WebSocket(wsUrl);

  // P2P yöneticisi sayfa boyunca TEK kez oluşturulur: sinyal bağlantısı yenilense bile
  // çalışan aktarım ve yarım kalan dosyalar korunur.
  if (!p2p) {
    p2p = new P2PManager((signalData) => {
      if (ws && ws.readyState === WebSocket.OPEN) {
        ws.send(JSON.stringify({ type: 'signal', data: signalData }));
      }
    }, { requireAck: true });

    p2p.onConnectionStateChange = (state) => handleP2PState(state);

    p2p.onProgress = (info) => {
      updateProgressUI(info);
      if (info.direction === 'receive') keepScreenAwake(true);
    };

    p2p.onFileReceived = (fileData) => {
      playChime();
      showToast(`${t('toastReceived')}${fileData.name}`);
      appendReceivedFile(fileData);
      markIncomingReceived(fileData);
      hideProgressUI();
    };

    p2p.onBatchInfo = (files) => {
      setIncomingQueue(files);
    };

    p2p.onBatchDone = () => {
      if (!queueRunning) keepScreenAwake(false);
    };

    p2p.onRouteInfo = (info) => {
      showRouteInfo(info.route);
    };

    p2p.onError = (errMsg) => {
      console.warn(errMsg);
    };
  }

  ws.onopen = () => {
    wsRetryDelay = 1000;
    const urlParams = new URLSearchParams(window.location.search);
    const roomParam = urlParams.get('room');

    ws.send(JSON.stringify({
      type: 'join-room',
      room: currentRoom || roomParam || '',
      device: getDeviceName(),
      resumeId: RESUME_ID,
      p2pAlive: !!(p2p && p2p.isOpen()),
    }));
  };

  ws.onmessage = (event) => {
    try {
      const data = JSON.parse(event.data);

      switch (data.type) {
        case 'room-joined': {
          currentRoom = data.room;
          updateRoomUI(currentRoom);
          if (data.resumed && data.peerPresent && data.peerDevice) currentPeerDevice = data.peerDevice;
          break;
        }

        case 'peer-joined': {
          currentPeerDevice = data.peerDevice || 'Uzak Cihaz';
          if (!everConnected) showToast(`⚡ ${currentPeerDevice} ${t('toastPeerJoined')}`);
          const statusText = document.getElementById('status-text');
          if (statusText) statusText.textContent = `${currentPeerDevice} ${t('statusConnected')}`;
          p2p.setIceServers(data.iceServers);
          p2p.init(data.shouldInitiate);
          break;
        }

        case 'signal': {
          p2p.handleSignal(data.data);
          break;
        }

        case 'peer-left': {
          // Karşı tarafın sinyal bağlantısı uzun süre gelmedi. P2P hâlâ açıksa aktarım sürsün.
          if (p2p && p2p.isOpen()) break;
          currentPeerDevice = '';
          everConnected = false;
          clearTimeout(recoverTimer);
          showReconnectHint(false);
          showToast(t('toastPeerLeft'));
          updateConnectionUI(false);
          resetSessionUI();
          break;
        }

        case 'error': {
          showToast(`Error: ${data.message}`);
          break;
        }
      }
    } catch (e) {
      console.error('[Signaling Error]', e);
    }
  };

  ws.onclose = () => {
    // Mobil ağda kısa kopmalar normal: hızlıca yeniden bağlan (P2P'ye dokunmadan)
    setTimeout(initSignaling, wsRetryDelay);
    wsRetryDelay = Math.min(wsRetryDelay * 2, 10000);
  };
}

/** P2P bağlantı durumu: kısa kopmalarda ekranı değiştirme, yeniden bağlanmayı dene. */
function handleP2PState(state) {
  if (state === 'connected') {
    clearTimeout(recoverTimer);
    const wasRecovering = everConnected && !isConnected;
    everConnected = true;
    showReconnectHint(false);
    if (!isConnected) updateConnectionUI(true, wasRecovering);
    if (wasRecovering) showToast(t('resumedToast'));
    if (sendQueue.some((q) => q.status === 'queued') && !queueRunning) processQueue();
    return;
  }

  if (state === 'connecting' || state === 'new') return;

  if (!everConnected) {
    if (state === 'failed') updateConnectionUI(false);
    return;
  }

  // Daha önce bağlıydık: aktarım ekranında kal, "yeniden bağlanıyor" göster
  if (isConnected && !(p2p && p2p.isOpen())) {
    isConnected = false;
    showReconnectHint(true);
  } else if (state === 'disconnected' || state === 'failed') {
    showReconnectHint(true);
  }
  scheduleRecovery();
}

/** ICE restart yetmezse, başlatan taraf bağlantıyı sıfırdan kurar (yarım dosyalar korunur). */
function scheduleRecovery() {
  clearTimeout(recoverTimer);
  recoverTimer = setTimeout(() => {
    if (p2p && p2p.isOpen()) return;
    if (p2p && p2p.isInitiator && ws && ws.readyState === WebSocket.OPEN && currentPeerDevice) {
      p2p.init(true);
    }
    scheduleRecovery();
  }, 8000);
}

function showReconnectHint(show) {
  const el = document.getElementById('reconnect-hint');
  if (!el) return;
  el.hidden = !show;
  if (show) el.textContent = t('reconnecting');
}

// Uzun aktarımlarda ekran kendiliğinden kapanmasın (iPhone'da kilitlenince bağlantı kopar)
let wakeLock = null;
let wakeWanted = false;
async function keepScreenAwake(on) {
  wakeWanted = on;
  try {
    if (on && !wakeLock && 'wakeLock' in navigator && document.visibilityState === 'visible') {
      wakeLock = await navigator.wakeLock.request('screen');
      wakeLock.addEventListener('release', () => { wakeLock = null; });
    } else if (!on && wakeLock) {
      const w = wakeLock;
      wakeLock = null;
      await w.release();
    }
  } catch (e) {}
}
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') {
    if (wakeWanted) keepScreenAwake(true);
    // Sekmeye geri dönüldü: sinyal koptuysa hemen yeniden bağlan
    if (ws && ws.readyState > 1) { wsRetryDelay = 0; }
  }
});

function updateRoomUI(room) {
  const formatted = formatRoomCode(room);
  const newUrl = `${window.location.origin}/?room=${room}`;
  window.history.replaceState({}, '', newUrl);

  const displayEl = document.getElementById('display-room-code');
  if (displayEl) displayEl.textContent = formatted;

  const roomBtn = document.getElementById('room-code-btn');
  if (roomBtn) roomBtn.textContent = `✨ ${t('roomPrefix')} #${formatted}`;

  const linkInput = document.getElementById('room-link-input');
  if (linkInput) linkInput.value = newUrl;

  const qrImg = document.getElementById('qr-img');
  if (qrImg) {
    try {
      const qr = qrcode(0, 'M');
      qr.addData(newUrl);
      qr.make();
      qrImg.src = qr.createDataURL(6, 2);
    } catch (e) {
      qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(newUrl)}&bgcolor=ffffff&color=09090b`;
    }
  }
}

// Cihaz adına göre ikon (telefon/tablet → 📱, diğerleri → 💻)
function deviceEmoji(name) {
  return /iphone|ipad|android|telefon|phone|tablet/i.test(String(name || '')) ? '📱' : '💻';
}

function updateConnectionUI(connected, isLangSwitch = false) {
  isConnected = connected;

  const viewConnect = document.getElementById('view-connect');
  const viewTransfer = document.getElementById('view-transfer');
  const remotePeerTitle = document.getElementById('remote-peer-title');
  const localPeerTitle = document.getElementById('local-peer-title');

  // Smoothly transition between Connect View and Active Transfer View
  if (viewConnect && viewTransfer) {
    if (connected) {
      viewConnect.style.display = 'none';
      viewTransfer.style.display = 'block';
    } else {
      viewConnect.style.display = 'block';
      viewTransfer.style.display = 'none';
    }
  }

  // Update peer device badges in transfer view
  if (remotePeerTitle) {
    const peerName = currentPeerDevice || t('remoteDevice') || 'Uzak Cihaz';
    remotePeerTitle.textContent = `${deviceEmoji(peerName)} ${peerName}`;
  }
  if (localPeerTitle) {
    localPeerTitle.textContent = `${deviceEmoji(getDeviceName())} ${getDeviceName()}`;
  }

  const dot = document.getElementById('status-dot');
  const text = document.getElementById('status-text');
  const dropzone = document.getElementById('dropzone');
  const mainText = document.getElementById('drop-main-text');
  const subText = document.getElementById('drop-sub-text');
  const radarIcon = document.getElementById('radar-icon');

  if (connected) {
    if (dot) dot.classList.add('connected');
    if (text) text.innerHTML = `<span style="color:#059669; font-weight:600;">${t('statusConnected')}</span>`;
    if (dropzone) dropzone.classList.remove('disabled');
    if (mainText) mainText.textContent = t('dropActiveTitle');
    if (subText) subText.textContent = t('dropActiveSub');
    if (radarIcon) radarIcon.textContent = '📁';
    if (!isLangSwitch) {
      playChime();
      showToast(t('toastConnected') || '🟢 Cihazlar bağlandı! Dosya gönderebilirsiniz.');
    }
  } else {
    if (dot) dot.classList.remove('connected');
    if (text) text.textContent = t('statusWaiting');
    if (dropzone) dropzone.classList.add('disabled');
    if (mainText) mainText.textContent = t('dropWaiting');
    if (subText) subText.textContent = t('dropWaitingSub');
    if (radarIcon) radarIcon.textContent = '📡';
  }
}

function updateProgressUI(info) {
  if (info.direction === 'send') return; // gönderim ilerlemesi kuyrukta gösteriliyor
  const card = document.getElementById('progress-panel');
  const fill = document.getElementById('progress-bar');
  const text = document.getElementById('progress-text');
  const speed = document.getElementById('progress-speed');

  card.style.display = 'block';
  fill.style.width = `${info.progress}%`;

  const action = info.direction === 'send' ? t('sending') : t('receiving');
  text.textContent = `${action}: ${info.name} (%${info.progress})`;
  speed.textContent = info.speed;
}

function hideProgressUI() {
  setTimeout(() => {
    const card = document.getElementById('progress-panel');
    if (card) card.style.display = 'none';
  }, 1200);
}

// Dropzone & File Pickers
function initDropzone() {
  const dropzone = document.getElementById('dropzone');
  const fileInput = document.getElementById('file-input');

  dropzone.onclick = () => {
    if (!isConnected) {
      showToast(t('toastPairFirst'));
      return;
    }
    fileInput.click();
  };

  dropzone.ondragover = (e) => {
    e.preventDefault();
    if (isConnected) dropzone.classList.add('dragover');
  };

  dropzone.ondragleave = () => {
    dropzone.classList.remove('dragover');
  };

  dropzone.ondrop = (e) => {
    e.preventDefault();
    dropzone.classList.remove('dragover');
    if (!isConnected) {
      showToast(t('toastPairFirst'));
      return;
    }
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      sendFilesBatch(Array.from(e.dataTransfer.files));
    }
  };

  fileInput.onchange = () => {
    if (fileInput.files && fileInput.files.length > 0) {
      sendFilesBatch(Array.from(fileInput.files));
      fileInput.value = '';
    }
  };
}

// ---------------------------------------------------------------------------
// Gönderim kuyruğu
// ---------------------------------------------------------------------------
const sendQueue = [];
let queueRunning = false;
let queueSeq = 0;
let lastQueueRender = 0;

function sendFilesBatch(files) {
  for (const file of files) {
    sendQueue.push({ id: ++queueSeq, file, status: 'queued', done: 0, speed: '' });
  }
  renderQueue(true);
  announceQueue();
  if (!queueRunning && p2p && p2p.isOpen()) processQueue();
}

function announceQueue() {
  if (!p2p) return;
  const pending = sendQueue.filter((q) => q.status === 'queued' || q.status === 'sending').map((q) => q.file);
  if (pending.length) p2p.sendBatchInfo(pending);
}

async function processQueue() {
  if (queueRunning) return;
  queueRunning = true;
  keepScreenAwake(true);
  let item;
  while ((item = sendQueue.find((q) => q.status === 'queued'))) {
    if (!p2p || !p2p.isOpen()) break;
    const resume = !!item.interrupted;
    item.status = 'sending';
    renderQueue(true);
    try {
      await p2p.sendFile(item.file, (info) => {
        item.done = info.done;
        item.speed = info.speed;
        renderQueue(false);
      }, { resume }).then((r) => {
        if (r && r.resumedFrom > 0) console.log(`[Queue] ${item.file.name}: ${r.resumedFrom} bayttan devam edildi${r.alreadyDone ? ' (zaten tamamdı)' : ''}`);
        return r;
      });
      item.status = 'done';
      item.interrupted = false;
      item.done = item.file.size;
      showToast(`${t('toastSent')}: ${item.file.name}`);
    } catch (err) {
      console.warn('[Queue]', err && err.message);
      if (!p2p.isOpen() || (err && err.code === 'resume-mismatch')) {
        // Bağlantı koptu: dosyayı kuyrukta bırak, bağlantı gelince kaldığı yerden devam et
        item.status = 'queued';
        item.interrupted = true;
        renderQueue(true);
        if (!p2p.isOpen()) break;
      } else {
        item.status = 'error';
        renderQueue(true);
      }
    }
    renderQueue(true);
  }
  queueRunning = false;
  const pending = sendQueue.some((q) => q.status === 'queued');
  if (p2p && p2p.isOpen() && !pending) p2p.sendBatchDone();
  if (!pending) keepScreenAwake(false);
  renderQueue(true);
}

function removeFromQueue(id) {
  const i = sendQueue.findIndex((q) => q.id === id && q.status === 'queued');
  if (i >= 0) {
    sendQueue.splice(i, 1);
    renderQueue(true);
    announceQueue();
  }
}

function clearFinishedQueue() {
  for (let i = sendQueue.length - 1; i >= 0; i--) {
    if (sendQueue[i].status === 'done' || sendQueue[i].status === 'error') sendQueue.splice(i, 1);
  }
  renderQueue(true);
}

function renderQueue(force) {
  const now = Date.now();
  if (!force && now - lastQueueRender < 150) return;
  lastQueueRender = now;

  const panel = document.getElementById('send-queue');
  const list = document.getElementById('queue-list');
  if (!panel || !list) return;
  panel.hidden = sendQueue.length === 0;
  if (!sendQueue.length) return;

  const total = sendQueue.length;
  const doneCount = sendQueue.filter((q) => q.status === 'done').length;
  const bytesTotal = sendQueue.reduce((a, q) => a + q.file.size, 0);
  const bytesDone = sendQueue.reduce((a, q) => a + (q.status === 'done' ? q.file.size : q.done), 0);
  const active = sendQueue.find((q) => q.status === 'sending');
  const summaryFn = t('queueSummary');
  document.getElementById('queue-summary').textContent =
    typeof summaryFn === 'function' ? summaryFn(doneCount, total, formatBytes(bytesDone), formatBytes(bytesTotal), active ? active.speed : '') : '';
  document.getElementById('queue-bar').style.width = `${bytesTotal ? Math.floor((bytesDone / bytesTotal) * 100) : 100}%`;

  // Mevcut satırları yeniden kullan (titreme olmasın)
  const existing = new Map(Array.from(list.children).map((el) => [Number(el.dataset.id), el]));
  sendQueue.forEach((q, idx) => {
    let row = existing.get(q.id);
    if (!row) {
      row = document.createElement('div');
      row.dataset.id = q.id;
      row.innerHTML = `<span class="q-icon"></span><div class="q-main"><div class="q-name"></div><div class="q-meta"></div><div class="q-mini"><div></div></div></div><span class="q-state"></span>`;
      row.querySelector('.q-icon').textContent = getFileIcon(q.file.name);
      row.querySelector('.q-name').textContent = q.file.name;
      row.querySelector('.q-name').title = q.file.name;
    }
    existing.delete(q.id);
    row.className = `q-item ${q.status}`;
    const pct = q.file.size ? Math.floor(((q.status === 'done' ? q.file.size : q.done) / q.file.size) * 100) : 100;
    row.querySelector('.q-meta').textContent = q.status === 'sending' ? `${formatBytes(q.done)} / ${formatBytes(q.file.size)} · ${q.speed}` : formatBytes(q.file.size);
    row.querySelector('.q-mini > div').style.width = `${q.status === 'queued' ? 0 : pct}%`;
    const state = row.querySelector('.q-state');
    if (q.status === 'queued') {
      state.innerHTML = '';
      const label = document.createElement('span');
      label.textContent = q.interrupted ? t('qResuming') : t('qQueued');
      const rm = document.createElement('button');
      rm.className = 'q-rm';
      rm.textContent = '✕';
      rm.title = 'Kuyruktan çıkar';
      rm.onclick = () => removeFromQueue(q.id);
      state.append(label, ' ', rm);
    } else {
      state.textContent = q.status === 'sending' ? `%${pct}` : q.status === 'done' ? t('qSent') : t('qError');
    }
    if (list.children[idx] !== row) list.insertBefore(row, list.children[idx] || null);
  });
  for (const el of existing.values()) el.remove();
}

// ---------------------------------------------------------------------------
// Gelen kuyruk (karşı tarafın gönderim listesi)
// ---------------------------------------------------------------------------
let incomingQueue = [];

function setIncomingQueue(files) {
  // Daha önce alınmış olanları koru, yeni listeyi ekle
  const received = incomingQueue.filter((f) => f.received);
  incomingQueue = received.concat(files.map((f) => ({ name: f.name, size: f.size, received: false })));
  renderIncoming();
}

function markIncomingReceived(file) {
  const it = incomingQueue.find((f) => !f.received && f.name === file.name && f.size === file.size);
  if (it) it.received = true;
  renderIncoming();
}

function renderIncoming() {
  const list = document.getElementById('incoming-list');
  if (!list) return;
  const pending = incomingQueue.filter((f) => !f.received);
  list.innerHTML = '';
  if (pending.length <= 1) return;
  pending.slice(1).forEach((f) => {
    const row = document.createElement('div');
    row.className = 'q-item';
    row.innerHTML = `<span class="q-icon"></span><div class="q-main"><div class="q-name"></div><div class="q-meta"></div></div><span class="q-state"></span>`;
    row.querySelector('.q-icon').textContent = getFileIcon(f.name);
    row.querySelector('.q-name').textContent = f.name;
    row.querySelector('.q-meta').textContent = formatBytes(f.size);
    row.querySelector('.q-state').textContent = t('qWaiting');
    list.appendChild(row);
  });
}

// ---------------------------------------------------------------------------
// Bağlantı yolu göstergesi
// ---------------------------------------------------------------------------
let currentRoute = null;

function showRouteInfo(route) {
  currentRoute = route || currentRoute;
  const pill = document.getElementById('route-pill');
  const hint = document.getElementById('route-hint');
  if (!pill || !currentRoute) return;
  pill.hidden = false;
  pill.className = `route-pill ${currentRoute}`;
  pill.textContent = currentRoute === 'lan' ? t('routeLan') : currentRoute === 'relay' ? t('routeRelay') : t('routeInternet');
  if (hint) {
    const msg = currentRoute === 'relay' ? t('routeHintRelay') : currentRoute === 'internet' ? t('routeHintInternet') : '';
    hint.hidden = !msg;
    hint.textContent = msg;
  }
}

function appendReceivedFile(file) {
  const list = document.getElementById('file-list');
  const empty = list.querySelector('.empty-state');
  if (empty) empty.remove();

  receivedFilesCount++;
  const countEl = document.getElementById('history-count');
  if (countEl) countEl.textContent = `${receivedFilesCount} ${t('fileUnit')}`;

  const item = document.createElement('div');
  item.className = 'file-item';

  const icon = getFileIcon(file.name);

  item.innerHTML = `
    <div class="file-left">
      <div class="file-icon">${icon}</div>
      <div>
        <div class="file-name" title="${file.name}">${file.name}</div>
        <div class="file-meta">${formatBytes(file.size)} • ${file.date} • ${t('pillOriginal')}</div>
      </div>
    </div>
    <a href="${file.url}" download="${file.name}" class="btn-outline" style="padding: 5px 12px; font-size: 0.78rem;">
      ${t('btnSave')}
    </a>
  `;

  list.insertBefore(item, list.firstChild);
}
