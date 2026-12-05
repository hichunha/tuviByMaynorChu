const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');

const PORT = 3000;
const root = path.resolve(__dirname, '..');
const sharedStorageFile = process.env.MYSTIC_CAT_STORAGE_FILE || path.join(os.homedir(), '.mystic-cat', 'shared-storage.json');
const sharedStorage = { initialized: false, revision: 0, data: {} };
let sharedStorageLoadPromise;
let sharedStorageWriteQueue = Promise.resolve();
const MAX_SHARED_STORAGE_BYTES = 4 * 1024 * 1024;
const SHARED_STORAGE_PATH = '/api/shared-storage';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf'
};

function getLocalIPs() {
  const ips = [];
  const nets = os.networkInterfaces();
  for (const name of Object.keys(nets)) {
    for (const net of nets[name]) {
      if (net.family === 'IPv4' && !net.internal) ips.push(net.address);
    }
  }
  return ips;
}

function sendJson(res, statusCode, data) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store'
  });
  res.end(JSON.stringify(data));
}

function isLoopbackRequest(req) {
  const address = req.socket.remoteAddress || '';
  return address === '127.0.0.1' || address === '::1' || address === '::ffff:127.0.0.1';
}

function setSharedStorageCors(req, res) {
  const origin = req.headers.origin;
  const allowedOrigins = new Set(['null', 'http://localhost:3000', 'http://127.0.0.1:3000']);
  if (origin && !allowedOrigins.has(origin)) return false;
  if (origin) res.setHeader('Access-Control-Allow-Origin', origin);
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Vary', 'Origin');
  return true;
}

function loadSharedStorage() {
  if (!sharedStorageLoadPromise) {
    sharedStorageLoadPromise = fs.promises.readFile(sharedStorageFile, 'utf8').then(contents => {
      const saved = JSON.parse(contents);
      if (!saved || typeof saved !== 'object' || !saved.data || typeof saved.data !== 'object' || Array.isArray(saved.data)) {
        throw new Error('Shared storage file has an invalid format.');
      }
      sharedStorage.initialized = saved.initialized === true;
      sharedStorage.revision = Number.isSafeInteger(saved.revision) ? saved.revision : 0;
      sharedStorage.data = saved.data;
    }).catch(error => {
      if (error.code === 'ENOENT') return;
      throw error;
    });
  }
  return sharedStorageLoadPromise;
}

function persistSharedStorage() {
  const snapshot = JSON.stringify(sharedStorage);
  const pendingWrite = sharedStorageWriteQueue.then(async () => {
    const directory = path.dirname(sharedStorageFile);
    await fs.promises.mkdir(directory, { recursive: true });
    const tempFile = sharedStorageFile + '.' + process.pid + '.tmp';
    await fs.promises.writeFile(tempFile, snapshot, 'utf8');
    await fs.promises.rename(tempFile, sharedStorageFile);
  });
  sharedStorageWriteQueue = pendingWrite.catch(error => {
    console.error('Failed to persist Mystic Cat shared storage:', error);
  });
  return pendingWrite;
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on('data', chunk => {
      size += chunk.length;
      if (size > MAX_SHARED_STORAGE_BYTES) {
        reject(Object.assign(new Error('Request body is too large.'), { statusCode: 413 }));
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      if (size > MAX_SHARED_STORAGE_BYTES) return;
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString('utf8')));
      } catch (error) {
        reject(Object.assign(new Error('Request body must be valid JSON.'), { statusCode: 400 }));
      }
    });
    req.on('error', reject);
  });
}

function isAppStorageKey(key) {
  return typeof key === 'string' && (key.indexOf('hhc_') === 0 || key.indexOf('mc_') === 0);
}

async function handleSharedStorage(req, res) {
  if (!isLoopbackRequest(req)) {
    sendJson(res, 403, { error: 'Shared storage is available only on this computer.' });
    return;
  }
  if (!setSharedStorageCors(req, res)) {
    sendJson(res, 403, { error: 'Origin is not allowed.' });
    return;
  }
  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  await loadSharedStorage();
  if (req.method === 'GET') {
    const since = Number(new URL(req.url, 'http://localhost').searchParams.get('since'));
    if (sharedStorage.initialized && Number.isSafeInteger(since) && since === sharedStorage.revision) {
      sendJson(res, 200, { initialized: true, revision: sharedStorage.revision, unchanged: true });
      return;
    }
    sendJson(res, 200, {
      initialized: sharedStorage.initialized,
      revision: sharedStorage.revision,
      data: sharedStorage.data
    });
    return;
  }
  if (req.method !== 'POST') {
    sendJson(res, 405, { error: 'Method not allowed.' });
    return;
  }

  const body = await readJsonBody(req);
  if (body && body.type === 'seed' && body.data && typeof body.data === 'object' && !Array.isArray(body.data)) {
    const seed = {};
    for (const [key, value] of Object.entries(body.data)) {
      if (!isAppStorageKey(key) || typeof value !== 'string') {
        sendJson(res, 400, { error: 'Seed contains an invalid storage entry.' });
        return;
      }
      seed[key] = value;
    }
    if (!sharedStorage.initialized && Object.keys(seed).length > 0) {
      sharedStorage.data = seed;
      sharedStorage.initialized = true;
      sharedStorage.revision += 1;
      await persistSharedStorage();
    }
    sendJson(res, 200, {
      initialized: sharedStorage.initialized,
      revision: sharedStorage.revision,
      data: sharedStorage.data
    });
    return;
  }

  if (!body || body.type !== 'changes' || !body.changes || typeof body.changes !== 'object' || Array.isArray(body.changes)) {
    sendJson(res, 400, { error: 'Request must contain storage changes.' });
    return;
  }
  if (!sharedStorage.initialized) {
    sendJson(res, 409, { initialized: false, error: 'Shared storage has not been seeded yet.' });
    return;
  }
  let changed = false;
  for (const [key, value] of Object.entries(body.changes)) {
    if (!isAppStorageKey(key) || (value !== null && typeof value !== 'string')) {
      sendJson(res, 400, { error: 'Changes contain an invalid storage entry.' });
      return;
    }
    if (value === null) {
      if (Object.prototype.hasOwnProperty.call(sharedStorage.data, key)) {
        delete sharedStorage.data[key];
        changed = true;
      }
    } else if (sharedStorage.data[key] !== value) {
      sharedStorage.data[key] = value;
      changed = true;
    }
  }
  if (changed) {
    sharedStorage.revision += 1;
    await persistSharedStorage();
  }
  sendJson(res, 200, { initialized: true, revision: sharedStorage.revision });
}

const server = http.createServer(async (req, res) => {
  const urlPath = (req.url || '/').split('?')[0];
  if (urlPath === SHARED_STORAGE_PATH) {
    try {
      await handleSharedStorage(req, res);
    } catch (error) {
      console.error('Mystic Cat shared storage request failed:', error);
      if (!res.headersSent) sendJson(res, error.statusCode || 500, { error: 'Unable to access shared storage.' });
      else res.end();
    }
    return;
  }
  const filePath = path.join(root, urlPath === '/' ? 'index.html' : urlPath);
  if (!filePath.startsWith(root) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    res.writeHead(404);
    res.end('Not found');
    return;
  }
  const ext = path.extname(filePath);
  res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
  fs.createReadStream(filePath).pipe(res);
});

server.listen(PORT, '0.0.0.0', () => {
  const ips = getLocalIPs();
  console.log('\n🐾 Huyền Học Các — Server Test qua Wi-Fi đã sẵn sàng!');
  console.log('----------------------------------------------------');
  console.log('💾 Dữ liệu Mystic Cat được lưu chung trên máy này, không gửi lên cloud.');
  console.log('🔄 Để đồng bộ, mở các bản trên máy này qua http://127.0.0.1:3000.');
  if (ips.length) {
    ips.forEach(ip => console.log(`📱 Mở trên điện thoại (cùng Wi-Fi): http://${ip}:${PORT}`));
  } else {
    console.log(`💻 Mở trên máy tính: http://localhost:${PORT}`);
  }
  console.log('💡 Mẹo: Trên Chrome/Safari điện thoại, chọn "Thêm vào Màn hình chính" để dùng full-screen như App!');
  console.log('Nhấn Ctrl+C để dừng server.\n');
});
