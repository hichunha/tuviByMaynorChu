const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');

const PORT = 3000;
const root = path.resolve(__dirname, '..');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png'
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

const server = http.createServer((req, res) => {
  const urlPath = (req.url || '/').split('?')[0];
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
  if (ips.length) {
    ips.forEach(ip => console.log(`📱 Mở trên điện thoại (cùng Wi-Fi): http://${ip}:${PORT}`));
  } else {
    console.log(`💻 Mở trên máy tính: http://localhost:${PORT}`);
  }
  console.log('💡 Mẹo: Trên Chrome/Safari điện thoại, chọn "Thêm vào Màn hình chính" để dùng full-screen như App!');
  console.log('Nhấn Ctrl+C để dừng server.\n');
});
