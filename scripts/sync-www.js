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
    if (f.endsWith('.js') || f.endsWith('.LICENSE')) fs.copyFileSync(path.join(jsSrc, f), path.join(jsDest, f));
  }
}
function copyDirRecursive(src, dest) {
  if (!fs.existsSync(src)) return;
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name), d = path.join(dest, entry.name);
    if (entry.isDirectory()) copyDirRecursive(s, d);
    else fs.copyFileSync(s, d);
  }
}
const fontAwesomeSrc = path.join(root, 'node_modules', '@fortawesome', 'fontawesome-free');
if (!fs.existsSync(fontAwesomeSrc)) {
  throw new Error('Font Awesome is missing. Run npm install before building www.');
}
const fontAwesomeDest = path.join(root, 'assets', 'vendor', 'fontawesome');
const fontAwesomeCssDest = path.join(fontAwesomeDest, 'css');
fs.mkdirSync(fontAwesomeCssDest, { recursive: true });
fs.copyFileSync(path.join(fontAwesomeSrc, 'css', 'all.min.css'), path.join(fontAwesomeCssDest, 'all.min.css'));
copyDirRecursive(path.join(fontAwesomeSrc, 'webfonts'), path.join(fontAwesomeDest, 'webfonts'));
copyDirRecursive(path.join(root, 'assets'), path.join(wwwDir, 'assets'));
console.log('Synced index.html, manifest.json, icon.svg, js/ & assets/ -> www/');
