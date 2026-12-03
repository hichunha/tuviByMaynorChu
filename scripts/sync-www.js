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
const jsSrc = path.join(root, 'js');
const jsDest = path.join(wwwDir, 'js');
if (fs.existsSync(jsSrc)) {
  fs.mkdirSync(jsDest, { recursive: true });
  for (const f of fs.readdirSync(jsSrc)) {
    if (f.endsWith('.js')) fs.copyFileSync(path.join(jsSrc, f), path.join(jsDest, f));
  }
}
const assetsSrc = path.join(root, 'assets');
const assetsDest = path.join(wwwDir, 'assets');
if (fs.existsSync(assetsSrc)) {
  fs.mkdirSync(assetsDest, { recursive: true });
  for (const f of fs.readdirSync(assetsSrc)) {
    fs.copyFileSync(path.join(assetsSrc, f), path.join(assetsDest, f));
  }
}
console.log('Synced index.html, manifest.json, icon.svg, js/ & assets/ -> www/');
