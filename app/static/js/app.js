/**
 * ODrop Yerel Panel
 * Aynı ağdaki (veya tünel üzerinden) telefondan bilgisayara kayıpsız yükleme.
 * Dosyalar sırayla, parça parça (chunk) yüklenir: 100 MB tünel sınırına takılmaz,
 * kopan bağlantıda kaldığı parçadan devam eder.
 */

let systemInfo = null;
let ws = null;
let receivedCount = 0;

// ---------------------------------------------------------------- yardımcılar
const $ = (id) => document.getElementById(id);

function formatBytes(bytes) {
  if (!bytes) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.min(sizes.length - 1, Math.floor(Math.log(bytes) / Math.log(k)));
  return `${(bytes / Math.pow(k, i)).toFixed(i >= 2 ? 1 : 0)} ${sizes[i]}`;
}

function fileIcon(name) {
  const ext = (String(name).split('.').pop() || '').toLowerCase();
  if (['jpg', 'jpeg', 'png', 'heic', 'heif', 'dng', 'webp', 'gif', 'tif', 'tiff'].includes(ext)) return '📸';
  if (['mov', 'mp4', 'm4v', 'mkv', 'avi', 'webm'].includes(ext)) return '🎬';
  if (['pdf', 'doc', 'docx', 'xls', 'xlsx', 'txt', 'ppt', 'pptx'].includes(ext)) return '📄';
  if (['zip', 'rar', '7z'].includes(ext)) return '📦';
  if (['m4a', 'mp3', 'wav', 'aac', 'flac'].includes(ext)) return '🎵';
  return '📁';
}

let toastTimer = null;
function showToast(msg) {
  const el = $('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}

function copyText(text, msg) {
  const done = () => showToast(msg || 'Kopyalandı 📋');
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).then(done).catch(() => {});
  } else {
    const el = document.createElement('textarea');
    el.value = text;
    document.body.appendChild(el);
    el.select();
    document.execCommand('copy');
    document.body.removeChild(el);
    done();
  }
}

function isTunnelPage() {
  return /trycloudflare\.com$/i.test(location.hostname) || location.protocol === 'https:';
}

// ---------------------------------------------------------------- tema
function initTheme() {
  const btn = $('theme-toggle');
  let saved = null;
  try { saved = localStorage.getItem('odrop-theme'); } catch (e) {}
  if (saved === 'dark' || (!saved && window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches)) {
    document.body.classList.add('dark-mode');
    btn.textContent = '☀️';
  }
  btn.onclick = () => {
    const dark = document.body.classList.toggle('dark-mode');
    btn.textContent = dark ? '☀️' : '🌙';
    try { localStorage.setItem('odrop-theme', dark ? 'dark' : 'light'); } catch (e) {}
  };
}

// ---------------------------------------------------------------- sistem bilgisi
async function fetchInfo() {
  try {
    systemInfo = await (await fetch('/api/info', { cache: 'no-store' })).json();
    renderInfo();
  } catch (e) {
    console.error(e);
  }
}

function activeBaseUrl() {
  if (!systemInfo) return location.origin;
  return systemInfo.tunnel_url || systemInfo.local_url;
}

function renderInfo() {
  if (!systemInfo) return;
  $('device-pill').textContent = `💻 ${systemInfo.device_name}`;
  $('device-name-inline').textContent = systemInfo.device_name;
  $('network-pill').textContent = isTunnelPage() ? '🌐 Tünel üzerinden' : '⚡ Yerel ağ';
  $('mode-pill').textContent = isTunnelPage() ? 'İnternet (tünel) üzerinden' : 'Wi-Fi üzerinden';

  const base = activeBaseUrl();
  $('qr-image').src = `/api/qr.png?data=${encodeURIComponent(base)}&t=${Date.now()}`;
  $('upload-url-snippet').textContent = `${base}/api/upload`;

  const pills = $('ip-pills');
  pills.innerHTML = '';
  (systemInfo.all_ips || [systemInfo.primary_ip]).forEach((ip) => {
    const addr = `http://${ip}:${systemInfo.port}`;
    const pill = document.createElement('button');
    pill.className = 'ip-pill';
    pill.textContent = `${ip}:${systemInfo.port}`;
    pill.title = 'Kopyala';
    pill.onclick = () => copyText(addr, `${addr} kopyalandı`);
    pills.appendChild(pill);
  });

  const btn = $('tunnel-toggle-btn');
  const st = $('tunnel-status');
  const urlBox = $('tunnel-url');
  if (systemInfo.tunnel_running && systemInfo.tunnel_url) {
    btn.textContent = 'Tüneli Kapat';
    st.innerHTML = '🟢 Tünel açık — QR kod artık her yerden çalışır.';
    urlBox.hidden = false;
    urlBox.textContent = systemInfo.tunnel_url;
    urlBox.onclick = () => copyText(systemInfo.tunnel_url, 'Tünel adresi kopyalandı');
  } else if (systemInfo.tunnel_running) {
    btn.textContent = 'Tüneli Kapat';
    st.textContent = `⏳ ${systemInfo.tunnel_status || 'Başlatılıyor...'}`;
    urlBox.hidden = true;
  } else {
    btn.textContent = 'Tüneli Başlat';
    st.textContent = '⚪ Kapalı — yalnızca aynı Wi-Fi ağındaki cihazlar gönderebilir.';
    urlBox.hidden = true;
  }
}

async function toggleTunnel() {
  try {
    await fetch('/api/tunnel/toggle', { method: 'POST' });
    showToast('Tünel durumu değiştiriliyor...');
    setTimeout(fetchInfo, 800);
    setTimeout(fetchInfo, 4000);
    setTimeout(fetchInfo, 10000);
  } catch (e) {
    showToast('Tünel değiştirilemedi');
  }
}

async function openFolder() {
  try {
    await fetch('/api/open-folder', { method: 'POST' });
    showToast('Klasör bilgisayarda açıldı 📁');
  } catch (e) {}
}

function copyUploadUrl() {
  copyText(`${activeBaseUrl()}/api/upload`, 'Yükleme adresi kopyalandı');
}

// ---------------------------------------------------------------- canlı güncellemeler
function initWebSocket() {
  const proto = location.protocol === 'https:' ? 'wss:' : 'ws:';
  ws = new WebSocket(`${proto}//${location.host}/ws`);
  ws.onmessage = (ev) => {
    try {
      const msg = JSON.parse(ev.data);
      if (msg.event === 'file_received') addReceived(msg.data, true);
      if (msg.event === 'tunnel_updated') fetchInfo();
    } catch (e) {}
  };
  ws.onclose = () => setTimeout(initWebSocket, 3000);
  setInterval(() => { try { ws.readyState === 1 && ws.send('ping'); } catch (e) {} }, 25000);
}

async function fetchFiles() {
  try {
    const data = await (await fetch('/api/files', { cache: 'no-store' })).json();
    const files = data.files || [];
    $('file-list').innerHTML = files.length ? '' : '<div class="empty-state">Henüz dosya yok. Gönderdiğin dosyalar burada listelenir.</div>';
    receivedCount = 0;
    files.slice().reverse().forEach((f) => addReceived(f, false));
  } catch (e) {}
}

function addReceived(file, isNew) {
  const list = $('file-list');
  const empty = list.querySelector('.empty-state');
  if (empty) empty.remove();
  receivedCount++;
  $('history-count').textContent = `${receivedCount} Dosya`;
  const item = document.createElement('div');
  item.className = 'file-item';
  const left = document.createElement('div');
  left.className = 'file-left';
  left.innerHTML = '<div class="file-icon"></div><div><div class="file-name"></div><div class="file-meta"></div></div>';
  left.querySelector('.file-icon').textContent = fileIcon(file.name);
  left.querySelector('.file-name').textContent = file.name;
  left.querySelector('.file-name').title = file.name;
  const speed = file.speed && file.speed !== '-' ? ` • ${file.speed}` : '';
  left.querySelector('.file-meta').textContent = `${file.formatted_size || formatBytes(file.size)} • ${file.date || ''} ${file.timestamp || ''}${speed}`;
  item.appendChild(left);
  list.insertBefore(item, list.firstChild);
  if (isNew) showToast(`🎉 Bilgisayara kaydedildi: ${file.name}`);
}

// ---------------------------------------------------------------- yükleme kuyruğu
const queue = [];
let queueRunning = false;
let seq = 0;
let lastRender = 0;

function chunkSizeForPage() {
  // Tünel (Cloudflare) tek istekte en fazla 100 MB kabul eder; yerel ağda büyük parça daha hızlı.
  return isTunnelPage() ? 48 * 1024 * 1024 : 256 * 1024 * 1024;
}

function enqueue(files) {
  for (const file of files) {
    queue.push({ id: ++seq, file, status: 'queued', done: 0, speed: '' });
  }
  renderQueue(true);
  if (!queueRunning) runQueue();
}

async function runQueue() {
  queueRunning = true;
  let item;
  while ((item = queue.find((q) => q.status === 'queued'))) {
    item.status = 'sending';
    renderQueue(true);
    try {
      await uploadFile(item);
      item.status = 'done';
      item.done = item.file.size;
    } catch (e) {
      console.error(e);
      item.status = 'error';
      item.error = e.message;
      showToast(`⚠️ ${item.file.name}: ${e.message}`);
    }
    renderQueue(true);
  }
  queueRunning = false;
}

function newUploadId() {
  const a = new Uint8Array(12);
  (window.crypto || window.msCrypto).getRandomValues(a);
  return Array.from(a, (b) => b.toString(16).padStart(2, '0')).join('');
}

function sendChunk(url, headers, blob, onProgress) {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open('POST', url);
    for (const [k, v] of Object.entries(headers)) xhr.setRequestHeader(k, v);
    xhr.upload.onprogress = (e) => e.lengthComputable && onProgress(e.loaded);
    xhr.onload = () => {
      let body = {};
      try { body = JSON.parse(xhr.responseText || '{}'); } catch (e) {}
      if (xhr.status >= 200 && xhr.status < 300) resolve(body);
      else reject(new Error(body.error || `HTTP ${xhr.status}`));
    };
    xhr.onerror = () => reject(new Error('Bağlantı hatası'));
    xhr.ontimeout = () => reject(new Error('Zaman aşımı'));
    xhr.send(blob);
  });
}

async function uploadFile(item) {
  const file = item.file;
  const uploadId = newUploadId();
  const chunk = chunkSizeForPage();
  const started = Date.now();
  let offset = 0;
  let attempts = 0;

  if (file.size === 0) {
    await sendChunk('/api/upload/chunk', headersFor(uploadId, file, 0), new Blob([]), () => {});
    return;
  }

  while (offset < file.size) {
    const end = Math.min(offset + chunk, file.size);
    try {
      const res = await sendChunk('/api/upload/chunk', headersFor(uploadId, file, offset), file.slice(offset, end), (loaded) => {
        item.done = offset + loaded;
        const sec = (Date.now() - started) / 1000;
        item.speed = sec > 0 ? `${(item.done / 1048576 / sec).toFixed(1)} MB/s` : '';
        renderQueue(false);
      });
      offset = typeof res.received === 'number' ? res.received : end;
      attempts = 0;
      if (res.done) return;
    } catch (e) {
      // Ağ kesintisi: biraz bekle, sunucunun kaydettiği yerden devam et
      if (++attempts > 4) throw e;
      await new Promise((r) => setTimeout(r, 1000 * attempts));
      try {
        const st = await (await fetch(`/api/upload/chunk?upload_id=${uploadId}`, { cache: 'no-store' })).json();
        offset = st.received || 0;
      } catch (e2) {}
    }
  }
}

function headersFor(uploadId, file, offset) {
  return {
    'Content-Type': 'application/octet-stream',
    'X-Upload-Id': uploadId,
    'X-File-Name': encodeURIComponent(file.name),
    'X-File-Size': String(file.size),
    'X-Offset': String(offset),
  };
}

function clearFinishedQueue() {
  for (let i = queue.length - 1; i >= 0; i--) {
    if (queue[i].status === 'done' || queue[i].status === 'error') queue.splice(i, 1);
  }
  renderQueue(true);
}

function removeQueued(id) {
  const i = queue.findIndex((q) => q.id === id && q.status === 'queued');
  if (i >= 0) {
    queue.splice(i, 1);
    renderQueue(true);
  }
}

function renderQueue(force) {
  const now = Date.now();
  if (!force && now - lastRender < 150) return;
  lastRender = now;
  const panel = $('send-queue');
  const list = $('queue-list');
  panel.hidden = queue.length === 0;
  if (!queue.length) return;

  const total = queue.length;
  const doneCount = queue.filter((q) => q.status === 'done').length;
  const bytesTotal = queue.reduce((a, q) => a + q.file.size, 0);
  const bytesDone = queue.reduce((a, q) => a + (q.status === 'done' ? q.file.size : q.done), 0);
  const active = queue.find((q) => q.status === 'sending');
  $('queue-summary').textContent = `${doneCount}/${total} dosya · ${formatBytes(bytesDone)} / ${formatBytes(bytesTotal)}${active && active.speed ? ' · ' + active.speed : ''}`;
  $('queue-bar').style.width = `${bytesTotal ? Math.floor((bytesDone / bytesTotal) * 100) : 100}%`;

  const existing = new Map(Array.from(list.children).map((el) => [Number(el.dataset.id), el]));
  queue.forEach((q, idx) => {
    let row = existing.get(q.id);
    if (!row) {
      row = document.createElement('div');
      row.dataset.id = q.id;
      row.innerHTML = '<span class="q-icon"></span><div class="q-main"><div class="q-name"></div><div class="q-meta"></div><div class="q-mini"><div></div></div></div><span class="q-state"></span>';
      row.querySelector('.q-icon').textContent = fileIcon(q.file.name);
      row.querySelector('.q-name').textContent = q.file.name;
      row.querySelector('.q-name').title = q.file.name;
    }
    existing.delete(q.id);
    row.className = `q-item ${q.status}`;
    const pct = q.file.size ? Math.floor(((q.status === 'done' ? q.file.size : q.done) / q.file.size) * 100) : 100;
    row.querySelector('.q-meta').textContent = q.status === 'sending'
      ? `${formatBytes(q.done)} / ${formatBytes(q.file.size)}${q.speed ? ' · ' + q.speed : ''}`
      : q.status === 'error' ? `${formatBytes(q.file.size)} · ${q.error || ''}` : formatBytes(q.file.size);
    row.querySelector('.q-mini > div').style.width = `${q.status === 'queued' ? 0 : pct}%`;
    const state = row.querySelector('.q-state');
    if (q.status === 'queued') {
      state.innerHTML = '';
      const rm = document.createElement('button');
      rm.className = 'q-rm';
      rm.textContent = '✕';
      rm.title = 'Kuyruktan çıkar';
      rm.onclick = () => removeQueued(q.id);
      state.append('Sırada ', rm);
    } else {
      state.textContent = q.status === 'sending' ? `%${pct}` : q.status === 'done' ? '✓ Kaydedildi' : '✗ Hata';
    }
    if (list.children[idx] !== row) list.insertBefore(row, list.children[idx] || null);
  });
  for (const el of existing.values()) el.remove();
}

// ---------------------------------------------------------------- dropzone
function initDropzone() {
  const dz = $('dropzone');
  const input = $('file-input');
  dz.onclick = () => input.click();
  dz.ondragover = (e) => { e.preventDefault(); dz.classList.add('dragover'); };
  dz.ondragleave = () => dz.classList.remove('dragover');
  dz.ondrop = (e) => {
    e.preventDefault();
    dz.classList.remove('dragover');
    if (e.dataTransfer.files && e.dataTransfer.files.length) enqueue(Array.from(e.dataTransfer.files));
  };
  input.onchange = () => {
    if (input.files && input.files.length) enqueue(Array.from(input.files));
    input.value = '';
  };
}

window.addEventListener('beforeunload', (e) => {
  if (queue.some((q) => q.status === 'sending' || q.status === 'queued')) {
    e.preventDefault();
    e.returnValue = '';
  }
});

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initDropzone();
  fetchInfo();
  fetchFiles();
  initWebSocket();
});
