const fs = require('fs');
const path = require('path');

// Minimal window shim so js/kb.js and js/art.js load cleanly in Node.js
global.window = global;
require('../js/kb.js');
require('../js/art.js');

const outDir = path.resolve(__dirname, '..', 'assets', 'tarot');
fs.mkdirSync(outDir, { recursive: true });

function slug(s) {
  return String(s || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

const deck = global.window.MYSTIC_KB.FULL_TAROT_DECK;
const art = global.window.MYSTIC_ART;

deck.forEach((card, i) => {
  const num = String(i).padStart(2, '0');
  const filename = `${num}-${card.id}-${slug(card.name)}.svg`;
  const svg = art.generateCardSVG(card, false, 'rws').trim() + '\n';
  fs.writeFileSync(path.join(outDir, filename), svg, 'utf8');
});

// Also export standard Mystic Cat card back
const cardBackSVG = `<svg viewBox="0 0 200 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mystic Cat Card Back">
  <defs>
    <linearGradient id="cb_bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#291642"/><stop offset="100%" stop-color="#160D27"/></linearGradient>
  </defs>
  <rect x="3" y="3" width="194" height="274" rx="14" fill="url(#cb_bg)" stroke="#E7C477" stroke-width="2"/>
  <rect x="11" y="11" width="178" height="258" rx="10" fill="none" stroke="#DFA5D2" stroke-opacity="0.45" stroke-width="1.2" stroke-dasharray="4 3"/>
  <circle cx="100" cy="140" r="56" fill="none" stroke="#E7C477" stroke-opacity="0.55" stroke-width="1.5"/>
  <circle cx="100" cy="140" r="42" fill="#633A91" fill-opacity="0.35" stroke="#DFA5D2" stroke-opacity="0.4" stroke-width="1"/>
  <path d="M92 120 A22 22 0 1 0 120 148 A17 17 0 1 1 92 120 Z" fill="#E7C477"/>
  <polygon points="100,24 104,34 114,36 104,38 100,48 96,38 86,36 96,34" fill="#E7C477" opacity="0.85"/>
  <polygon points="100,232 104,242 114,244 104,246 100,256 96,246 86,244 96,242" fill="#E7C477" opacity="0.85"/>
</svg>\n`;
fs.writeFileSync(path.join(outDir, 'card-back.svg'), cardBackSVG, 'utf8');

console.log(`Exported ${deck.length} Tarot cards + card-back.svg to ${outDir}`);
