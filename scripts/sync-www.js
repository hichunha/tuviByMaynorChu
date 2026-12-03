const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const wwwDir = path.join(root, 'www');
fs.mkdirSync(wwwDir, { recursive: true });
fs.copyFileSync(path.join(root, 'index.html'), path.join(wwwDir, 'index.html'));
if (fs.existsSync(path.join(root, 'manifest.json'))) {
  fs.copyFileSync(path.join(root, 'manifest.json'), path.join(wwwDir, 'manifest.json'));
}
if (fs.existsSync(path.join(root, 'icon.svg'))) {
  fs.copyFileSync(path.join(root, 'icon.svg'), path.join(wwwDir, 'icon.svg'));
}
console.log('Synced index.html -> www/index.html');
