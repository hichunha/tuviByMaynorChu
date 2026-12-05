// ============================================================================
// MYSTIC CAT SVG ARTWORK & ILLUSTRATIONS (js/art.js)
// Palette: Deep Purple #21152F | Mystic Purple #49316B | Gold #D8B56D
//          Lavender #C9A8E8 | Cream #F1E5CE | Dark #17131D
// ============================================================================
(function (global) {
  function esc(s) {
    return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function getDeckPalette(deckStyle) {
    switch (deckStyle) {
      case 'marseilles': return { bg1: '#3b1936', bg2: '#17131D', primary: '#D8B56D', secondary: '#C9A8E8', accent: '#93c5fd', fur: '#F1E5CE', fur2: '#e9d5b5', ink: '#17131D' };
      case 'wild': return { bg1: '#282236', bg2: '#17131D', primary: '#F1E5CE', secondary: '#C9A8E8', accent: '#6ee7b7', fur: '#F1E5CE', fur2: '#d6d3d1', ink: '#17131D' };
      case 'shadowscapes': return { bg1: '#1e3a4c', bg2: '#21152F', primary: '#a7f3d0', secondary: '#C9A8E8', accent: '#D8B56D', fur: '#F1E5CE', fur2: '#ddd6fe', ink: '#17131D' };
      default: return { bg1: '#49316B', bg2: '#17131D', primary: '#D8B56D', secondary: '#C9A8E8', accent: '#a78bfa', fur: '#F1E5CE', fur2: '#e6d2aa', ink: '#17131D' };
    }
  }

  function catFace(cx, cy, r, p, opts = {}) {
    const fur = opts.fur || p.fur, ear = opts.ear || p.secondary, ink = p.ink || '#17131D';
    const eyes = opts.sleep
      ? `<path d="M${cx - r * .48} ${cy - r * .05} q${r * .18} ${r * .16} ${r * .34} 0 M${cx + r * .14} ${cy - r * .05} q${r * .18} ${r * .16} ${r * .34} 0" stroke="${ink}" stroke-width="2" fill="none" stroke-linecap="round"/>`
      : `<circle cx="${cx - r * .34}" cy="${cy - r * .06}" r="${r * .14}" fill="${ink}"/><circle cx="${cx + r * .34}" cy="${cy - r * .06}" r="${r * .14}" fill="${ink}"/><circle cx="${cx - r * .30}" cy="${cy - r * .10}" r="${r * .05}" fill="#fff"/><circle cx="${cx + r * .38}" cy="${cy - r * .10}" r="${r * .05}" fill="#fff"/>`;
    const hat = opts.hat ? `<path d="M${cx - r * .84} ${cy - r * .72} L${cx} ${cy - r * 1.82} L${cx + r * .84} ${cy - r * .72} Z" fill="#21152F" stroke="#D8B56D" stroke-width="1.8" stroke-linejoin="round"/><path d="M${cx - r * 1.08} ${cy - r * .72} L${cx + r * 1.08} ${cy - r * .72}" stroke="#D8B56D" stroke-width="2.6" stroke-linecap="round"/><circle cx="${cx}" cy="${cy - r * 1.12}" r="${r * .13}" fill="#D8B56D"/>` : '';
    const halo = opts.halo ? `<circle cx="${cx}" cy="${cy}" r="${r * 1.48}" fill="none" stroke="#D8B56D" stroke-width="1.8" stroke-dasharray="4 3"/>` : '';
    return `
      ${halo}
      <polygon points="${cx - r * .82},${cy - r * .28} ${cx - r * .92},${cy - r * 1.12} ${cx - r * .22},${cy - r * .76}" fill="${fur}" stroke="${ink}" stroke-width="1.8" stroke-linejoin="round"/>
      <polygon points="${cx + r * .82},${cy - r * .28} ${cx + r * .92},${cy - r * 1.12} ${cx + r * .22},${cy - r * .76}" fill="${fur}" stroke="${ink}" stroke-width="1.8" stroke-linejoin="round"/>
      <polygon points="${cx - r * .70},${cy - r * .38} ${cx - r * .78},${cy - r * .90} ${cx - r * .34},${cy - r * .68}" fill="${ear}" opacity="0.85"/>
      <polygon points="${cx + r * .70},${cy - r * .38} ${cx + r * .78},${cy - r * .90} ${cx + r * .34},${cy - r * .68}" fill="${ear}" opacity="0.85"/>
      <ellipse cx="${cx}" cy="${cy}" rx="${r}" ry="${r * .88}" fill="${fur}" stroke="${ink}" stroke-width="2"/>
      ${eyes}
      <ellipse cx="${cx - r * .55}" cy="${cy + r * .16}" rx="${r * .15}" ry="${r * .09}" fill="#f472b6" opacity="0.5"/>
      <ellipse cx="${cx + r * .55}" cy="${cy + r * .16}" rx="${r * .15}" ry="${r * .09}" fill="#f472b6" opacity="0.5"/>
      <polygon points="${cx},${cy + r * .10} ${cx - r * .11},${cy + r * .24} ${cx + r * .11},${cy + r * .24}" fill="#f472b6"/>
      <path d="M${cx - r * .20} ${cy + r * .32} Q${cx - r * .08} ${cy + r * .44} ${cx} ${cy + r * .28} Q${cx + r * .08} ${cy + r * .44} ${cx + r * .20} ${cy + r * .32}" stroke="${ink}" stroke-width="1.6" fill="none" stroke-linecap="round"/>
      <path d="M${cx - r * 1.12} ${cy + r * .06} H${cx - r * .62} M${cx - r * 1.12} ${cy + r * .22} H${cx - r * .62} M${cx + r * .62} ${cy + r * .06} H${cx + r * 1.12} M${cx + r * .62} ${cy + r * .22} H${cx + r * 1.12}" stroke="${ink}" stroke-width="1.2" stroke-linecap="round" opacity="0.72"/>
      ${hat}`;
  }

  function getProphetCatSVG(sizeClass = 'w-20 h-20') {
    return `<img src="./assets/mystic-cat-mascot.svg" alt="Mystic Cat" class="${sizeClass} object-contain select-none pointer-events-none" />`;
  }

  function getHomeFeatureArt(kind) {
    const wrap = (inner) => `<svg viewBox="0 0 88 88" class="w-14 h-14 card-svg-crisp" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect x="4" y="4" width="80" height="80" rx="20" fill="#17131D" stroke="#D8B56D" stroke-opacity="0.55" stroke-width="1.6"/>${inner}</svg>`;
    if (kind === 'tarot') return wrap(`<rect x="20" y="16" width="32" height="48" rx="6" transform="rotate(-10 36 40)" fill="#49316B" stroke="#C9A8E8" stroke-width="1.6"/><rect x="34" y="18" width="34" height="50" rx="6" transform="rotate(8 51 43)" fill="#21152F" stroke="#D8B56D" stroke-width="1.8"/><polygon points="51,32 54,40 62,42 54,44 51,52 48,44 40,42 48,40" fill="#D8B56D"/>`);
    if (kind === 'tea') return wrap(`<path d="M22 42 H62 L57 62 C54 68 30 68 27 62 Z" fill="#F1E5CE" stroke="#D8B56D" stroke-width="1.8"/><path d="M62 46 C70 46 70 57 60 57" stroke="#F1E5CE" stroke-width="2.6" fill="none"/><ellipse cx="42" cy="70" rx="22" ry="4" fill="#D8B56D" opacity="0.6"/><path d="M34 32 Q30 24 35 18 M44 30 Q40 22 45 16 M54 32 Q50 24 55 18" stroke="#C9A8E8" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="42" cy="52" r="4" fill="#49316B"/>`);
    if (kind === 'zodiac') return wrap(`<circle cx="44" cy="44" r="24" fill="none" stroke="#D8B56D" stroke-width="1.8"/><circle cx="44" cy="44" r="16" fill="none" stroke="#C9A8E8" stroke-width="1.2" stroke-dasharray="3 3"/><path d="M40 30 A14 14 0 1 0 56 52 A11 11 0 1 1 40 30 Z" fill="#D8B56D"/><circle cx="54" cy="30" r="3" fill="#C9A8E8"/>`);
    if (kind === 'oracle') return wrap(`<circle cx="44" cy="40" r="20" fill="#49316B" stroke="#D8B56D" stroke-width="2"/><ellipse cx="44" cy="64" rx="16" ry="5" fill="#D8B56D"/><circle cx="38" cy="34" r="4" fill="#F1E5CE" opacity="0.65"/><polygon points="44,32 46,38 52,40 46,42 44,48 42,42 36,40 42,38" fill="#D8B56D"/>`);
    return wrap(`<rect x="22" y="20" width="44" height="48" rx="6" fill="#49316B" stroke="#D8B56D" stroke-width="1.8"/><line x1="30" y1="20" x2="30" y2="68" stroke="#D8B56D" stroke-width="1.6"/><polygon points="48,32 50,38 56,40 50,42 48,48 46,42 40,40 46,38" fill="#F1E5CE"/>`);
  }

  function getZodiacCatSVG(sign) {
    const p = { secondary: '#C9A8E8', fur: '#F1E5CE', ink: '#17131D' };
    return `
      <svg viewBox="0 0 140 140" class="w-full h-full card-svg-crisp" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(sign.name)}">
        <defs><radialGradient id="zc_${sign.id}" cx="50%" cy="48%" r="50%"><stop offset="0%" stop-color="${sign.color}" stop-opacity="0.32"/><stop offset="100%" stop-color="#17131D" stop-opacity="0"/></radialGradient></defs>
        <circle cx="70" cy="70" r="64" fill="#21152F" stroke="#D8B56D" stroke-opacity="0.7" stroke-width="2"/>
        <circle cx="70" cy="70" r="56" fill="url(#zc_${sign.id})" stroke="${sign.color}" stroke-opacity="0.45" stroke-width="1.2" stroke-dasharray="4 4"/>
        <path d="M40 118 C40 90 52 80 70 80 C88 80 100 90 100 118 Z" fill="#49316B" stroke="#D8B56D" stroke-width="1.8"/>
        ${catFace(70, 68, 22, p, { hat: sign.elementKey === 'air' || sign.elementKey === 'water' })}
        <circle cx="106" cy="34" r="14" fill="#17131D" stroke="#D8B56D" stroke-width="1.5"/>
        <text x="106" y="39" fill="${sign.color}" font-size="14" font-weight="bold" text-anchor="middle">${sign.sym}</text>
      </svg>`;
  }

  function getAnimatedTeacupSVG() {
    return `
      <svg viewBox="0 0 220 180" class="w-52 h-44 mx-auto card-svg-crisp" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <radialGradient id="teaGlow" cx="50%" cy="48%" r="52%"><stop offset="0%" stop-color="#F2C879" stop-opacity=".36"/><stop offset="55%" stop-color="#A855F7" stop-opacity=".16"/><stop offset="100%" stop-color="#21152F" stop-opacity="0"/></radialGradient>
          <linearGradient id="teaCeramic" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FFF4D8"/><stop offset="48%" stop-color="#D8BCE8"/><stop offset="100%" stop-color="#F6D99A"/></linearGradient>
          <linearGradient id="teaSaucer" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#684A86"/><stop offset="100%" stop-color="#261936"/></linearGradient>
          <linearGradient id="teaGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FFF1BB"/><stop offset="55%" stop-color="#D8B56D"/><stop offset="100%" stop-color="#9B7134"/></linearGradient>
          <filter id="teaCupShadow" x="-30%" y="-30%" width="160%" height="180%"><feGaussianBlur in="SourceAlpha" stdDeviation="4"/><feOffset dy="5"/><feComponentTransfer><feFuncA type="linear" slope=".28"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        </defs>
        <circle cx="110" cy="94" r="82" fill="url(#teaGlow)"/>
        <circle cx="110" cy="91" r="69" fill="none" stroke="#D8B56D" stroke-opacity=".22" stroke-width="1" stroke-dasharray="2 7"/>
        <g fill="#F8DFA2">
          <path d="M42 54l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"><animate attributeName="opacity" values=".25;1;.25" dur="2.4s" repeatCount="indefinite"/></path>
          <path d="M177 53l1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5z"><animate attributeName="opacity" values="1;.25;1" dur="2.8s" repeatCount="indefinite"/></path>
          <circle cx="56" cy="91" r="2"><animate attributeName="opacity" values=".2;.9;.2" dur="2s" repeatCount="indefinite"/></circle>
          <circle cx="164" cy="94" r="2.4"><animate attributeName="opacity" values=".9;.2;.9" dur="2.5s" repeatCount="indefinite"/></circle>
        </g>
        <path d="M78 53 Q68 34 80 17 M108 48 Q99 27 112 11 M141 53 Q133 34 146 18" stroke="#C9A8E8" stroke-width="2.7" fill="none" stroke-linecap="round" opacity=".72">
          <animate attributeName="opacity" values=".2;.9;.2" dur="2.7s" repeatCount="indefinite"/>
        </path>
        <path d="M110 48 Q102 28 112 12" stroke="#F2D58E" stroke-width="2.5" fill="none" stroke-linecap="round">
          <animate attributeName="opacity" values=".35;1;.35" dur="2.2s" repeatCount="indefinite"/>
        </path>
        <g filter="url(#teaCupShadow)">
          <path d="M157 79 C192 75 194 119 154 121" fill="none" stroke="url(#teaGold)" stroke-width="13" stroke-linecap="round"/>
          <path d="M158 82 C184 81 186 113 155 116" fill="none" stroke="#4A315C" stroke-width="6" stroke-linecap="round"/>
          <ellipse cx="110" cy="145" rx="75" ry="14" fill="url(#teaSaucer)" stroke="url(#teaGold)" stroke-width="2.4"/>
          <ellipse cx="110" cy="141" rx="58" ry="7" fill="none" stroke="#F7E5BC" stroke-opacity=".48" stroke-width="1.2"/>
          <path d="M54 69 H166 L154 126 C150 145 70 145 66 126 Z" fill="url(#teaCeramic)" stroke="url(#teaGold)" stroke-width="2.8" stroke-linejoin="round"/>
          <path d="M62 88 Q109 99 158 88 M68 119 Q110 132 152 119" fill="none" stroke="#8E63A5" stroke-opacity=".3" stroke-width="1.5"/>
          <path d="M82 106 C91 91 129 91 138 106 C129 121 91 121 82 106 Z" fill="none" stroke="#A47A52" stroke-opacity=".62" stroke-width="1.5"/>
          <path d="M110 98 C102 104 104 112 110 114 C116 112 118 104 110 98 Z M100 105 Q93 100 92 108 Q98 112 104 109 M120 105 Q127 100 128 108 Q122 112 116 109" fill="#A87949" opacity=".8"/>
          <ellipse cx="110" cy="70" rx="56" ry="12" fill="#2B1831" stroke="url(#teaGold)" stroke-width="2.3"/>
          <ellipse cx="110" cy="70" rx="48" ry="7.5" fill="#56352C"/>
          <path d="M81 72 C92 61 101 81 112 69 S132 62 140 73" fill="none" stroke="#D9B3E8" stroke-width="1.6" stroke-linecap="round" opacity=".88"/>
          <circle cx="96" cy="69" r="2.2" fill="#F2D58E"/><circle cx="122" cy="73" r="2" fill="#C9A8E8"/>
          <polygon points="110,98 113,104 120,106 113,108 110,115 107,108 100,106 107,104" fill="#F8E7B5" stroke="#A87949" stroke-width=".7"/>
        </g>
      </svg>`;
  }

  function getMajorArcanaScene(idx, p) {
    const cloak = (cx, cy, w, h, fill) => `<path d="M${cx} ${cy} C${cx - w * .6} ${cy + h * .25} ${cx - w * .5} ${cy + h} ${cx - w * .5} ${cy + h} H${cx + w * .5} C${cx + w * .5} ${cy + h} ${cx + w * .6} ${cy + h * .25} ${cx} ${cy} Z" fill="${fill}" stroke="${p.ink}" stroke-width="2" stroke-linejoin="round"/>`;
    const scenes = {
      0: `<circle cx="152" cy="48" r="18" fill="${p.primary}" stroke="${p.ink}" stroke-width="1.5"/><path d="M152 22v6M152 68v6M126 48h6M172 48h6M134 30l5 5M166 62l5 5M170 30l-5 5M134 62l5-5" stroke="${p.primary}" stroke-width="2" stroke-linecap="round"/>
          <path d="M12 248 L118 192 L145 268 H12 Z" fill="${p.secondary}" opacity="0.45" stroke="${p.primary}" stroke-width="1.5"/>
          ${cloak(92, 134, 48, 86, p.accent)}<path d="M62 152 L42 124" stroke="${p.ink}" stroke-width="3" stroke-linecap="round"/><circle cx="38" cy="118" r="9" fill="${p.secondary}" stroke="${p.ink}" stroke-width="1.8"/>
          <path d="M114 156 L136 142" stroke="${p.fur}" stroke-width="6" stroke-linecap="round"/><circle cx="142" cy="138" r="6" fill="#fff" stroke="${p.ink}" stroke-width="1.5"/>
          <path d="M138 206 q10-12 18 0 l-4 14 h-12 z" fill="#fff" stroke="${p.ink}" stroke-width="1.5"/>${catFace(92, 114, 22, p)}`,
      1: `<path d="M84 42 c-12-10 -24 10 0 0 c24-10 12 10 0 0 M106 42 c-14-10 -26 10 0 0 c26-10 14 10 0 0" stroke="${p.primary}" stroke-width="2.5" fill="none" transform="translate(5,0)"/>
          ${cloak(100, 128, 56, 78, p.secondary)}<line x1="60" y1="74" x2="60" y2="122" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/><circle cx="60" cy="70" r="5" fill="${p.primary}"/>
          <rect x="40" y="206" width="120" height="12" rx="4" fill="${p.accent}" stroke="${p.ink}" stroke-width="1.8"/>
          <circle cx="58" cy="197" r="6" fill="${p.primary}" stroke="${p.ink}" stroke-width="1.5"/><polygon points="84,191 90,203 78,203" fill="#38bdf8" stroke="${p.ink}" stroke-width="1.3"/><path d="M108 191 h12 l-3 12 h-6 z" fill="#f472b6" stroke="${p.ink}" stroke-width="1.3"/><line x1="138" y1="186" x2="138" y2="204" stroke="#fbbf24" stroke-width="3" stroke-linecap="round"/>
          ${catFace(100, 108, 22, p, { hat: true })}`,
      2: `<rect x="24" y="42" width="22" height="202" rx="3" fill="#1e293b" stroke="${p.primary}" stroke-width="1.6"/><rect x="154" y="42" width="22" height="202" rx="3" fill="#f8fafc" stroke="${p.primary}" stroke-width="1.6"/>
          <text x="35" y="142" fill="#fff" font-size="14" font-weight="bold" text-anchor="middle">B</text><text x="165" y="142" fill="#0f172a" font-size="14" font-weight="bold" text-anchor="middle">J</text>
          <path d="M46 56 Q100 84 154 56 L154 224 Q100 202 46 224 Z" fill="${p.accent}" opacity="0.25"/>
          <path d="M88 46 A16 16 0 1 0 112 46 A12 12 0 1 1 88 46 Z" fill="${p.primary}" stroke="${p.ink}" stroke-width="1.4"/>
          ${cloak(100, 134, 62, 92, p.accent)}<path d="M84 234 A18 18 0 0 0 116 234" stroke="${p.primary}" stroke-width="3" fill="none"/>${catFace(100, 112, 22, p, { sleep: true })}`,
      3: `<circle cx="100" cy="56" r="28" fill="none" stroke="${p.primary}" stroke-width="1.5" stroke-dasharray="4 4"/>
          ${cloak(100, 134, 72, 94, p.secondary)}<circle cx="144" cy="196" r="18" fill="${p.primary}" stroke="${p.ink}" stroke-width="1.8"/>
          <circle cx="144" cy="191" r="6" fill="none" stroke="${p.ink}" stroke-width="2"/><line x1="144" y1="197" x2="144" y2="207" stroke="${p.ink}" stroke-width="2"/><line x1="139" y1="202" x2="149" y2="202" stroke="${p.ink}" stroke-width="2"/>
          <path d="M36 228 Q42 184 52 162 M46 228 Q52 190 62 168" stroke="${p.primary}" stroke-width="2.5" fill="none" stroke-linecap="round"/>
          ${catFace(100, 112, 23, p)}<polygon points="84,84 92,70 100,82 108,70 116,84" fill="${p.primary}" stroke="${p.ink}" stroke-width="1.5"/>`,
      4: `<rect x="42" y="64" width="116" height="164" rx="10" fill="#334155" stroke="${p.primary}" stroke-width="2"/><circle cx="42" cy="72" r="11" fill="${p.primary}" stroke="${p.ink}" stroke-width="1.5"/><circle cx="158" cy="72" r="11" fill="${p.primary}" stroke="${p.ink}" stroke-width="1.5"/>
          ${cloak(100, 132, 62, 88, p.secondary)}<polygon points="80,82 88,62 100,76 112,62 120,82" fill="${p.primary}" stroke="${p.ink}" stroke-width="1.5"/>
          <circle cx="142" cy="134" r="8" fill="none" stroke="${p.primary}" stroke-width="2.5"/><line x1="142" y1="142" x2="142" y2="168" stroke="${p.primary}" stroke-width="2.5"/><line x1="134" y1="152" x2="150" y2="152" stroke="${p.primary}" stroke-width="2.5"/>
          ${catFace(100, 108, 22, p, { fur: p.fur2 })}`,
      5: `<rect x="26" y="42" width="16" height="196" rx="2" fill="${p.secondary}" opacity="0.65" stroke="${p.ink}" stroke-width="1.5"/><rect x="158" y="42" width="16" height="196" rx="2" fill="${p.secondary}" opacity="0.65" stroke="${p.ink}" stroke-width="1.5"/>
          ${cloak(100, 132, 64, 90, p.secondary)}<polygon points="86,84 100,56 114,84" fill="${p.primary}" stroke="${p.ink}" stroke-width="1.6"/>
          <line x1="84" y1="226" x2="116" y2="250" stroke="${p.primary}" stroke-width="3.2" stroke-linecap="round"/><line x1="116" y1="226" x2="84" y2="250" stroke="${p.primary}" stroke-width="3.2" stroke-linecap="round"/>
          ${catFace(100, 110, 22, p)}`,
      6: `<circle cx="100" cy="54" r="18" fill="${p.primary}" stroke="${p.ink}" stroke-width="1.5"/><path d="M46 74 Q78 52 100 80 Q122 52 154 74 Q122 100 100 88 Q78 100 46 74 Z" fill="${p.accent}" opacity="0.85" stroke="${p.ink}" stroke-width="1.6"/>
          ${cloak(66, 152, 38, 72, p.secondary)}${cloak(134, 152, 38, 72, p.accent)}
          <path d="M100 182 C90 170 76 178 100 200 C124 178 110 170 100 182 Z" fill="#f43f5e" stroke="${p.ink}" stroke-width="1.6"/>
          ${catFace(66, 134, 18, p)}${catFace(134, 134, 18, p, { fur: p.fur2 })}`,
      7: `<rect x="44" y="44" width="112" height="20" rx="6" fill="${p.accent}" stroke="${p.primary}" stroke-width="1.8"/>
          <rect x="60" y="136" width="80" height="62" rx="8" fill="${p.secondary}" stroke="${p.ink}" stroke-width="2"/>
          <rect x="34" y="204" width="48" height="34" rx="6" fill="#0f172a" stroke="${p.primary}" stroke-width="1.8"/><rect x="118" y="204" width="48" height="34" rx="6" fill="#f8fafc" stroke="${p.primary}" stroke-width="1.8"/>
          ${catFace(100, 108, 22, p)}<polygon points="86,82 100,68 114,82" fill="${p.primary}" stroke="${p.ink}" stroke-width="1.5"/>`,
      8: `<path d="M84 44 c-10-10 -22 10 0 0 c22-10 10 10 0 0 M104 44 c-12-10 -24 10 0 0 c24-10 12 10 0 0" stroke="${p.primary}" stroke-width="2.4" fill="none" transform="translate(5,0)"/>
          ${cloak(76, 130, 48, 92, '#f8fafc')}<circle cx="136" cy="176" r="24" fill="${p.secondary}" stroke="${p.ink}" stroke-width="2"/><circle cx="136" cy="176" r="14" fill="${p.primary}"/>
          <path d="M90 156 Q116 168 124 180" stroke="${p.primary}" stroke-width="3.5" fill="none" stroke-linecap="round"/>${catFace(76, 110, 20, p, { sleep: true })}`,
      9: `<polygon points="22,248 100,168 178,248" fill="#1e293b" stroke="${p.primary}" stroke-opacity="0.55" stroke-width="1.8"/>
          ${cloak(94, 116, 56, 114, p.secondary)}<line x1="140" y1="98" x2="140" y2="230" stroke="${p.primary}" stroke-width="3" stroke-linecap="round"/>
          <polygon points="140,78 150,96 130,96" fill="#fde047" stroke="${p.ink}" stroke-width="1.2"/><polygon points="140,102 150,84 130,84" fill="#fde047" stroke="${p.ink}" stroke-width="1.2"/>
          <circle cx="140" cy="90" r="20" fill="#fde047" opacity="0.28"/>${catFace(94, 96, 20, p, { sleep: true })}`,
      10: `<circle cx="100" cy="140" r="58" fill="none" stroke="${p.primary}" stroke-width="4"/><circle cx="100" cy="140" r="38" fill="none" stroke="${p.secondary}" stroke-width="2.5"/><circle cx="100" cy="140" r="14" fill="${p.primary}" stroke="${p.ink}" stroke-width="1.8"/>
          <line x1="100" y1="82" x2="100" y2="198" stroke="${p.primary}" stroke-width="2"/><line x1="42" y1="140" x2="158" y2="140" stroke="${p.primary}" stroke-width="2"/>
          <line x1="59" y1="99" x2="141" y2="181" stroke="${p.secondary}" stroke-width="2"/><line x1="141" y1="99" x2="59" y2="181" stroke="${p.secondary}" stroke-width="2"/>
          ${catFace(100, 62, 16, p)}<circle cx="34" cy="48" r="9" fill="${p.accent}" opacity="0.85"/><circle cx="166" cy="48" r="9" fill="${p.accent}" opacity="0.85"/><circle cx="34" cy="232" r="9" fill="${p.accent}" opacity="0.85"/><circle cx="166" cy="232" r="9" fill="${p.accent}" opacity="0.85"/>`,
      11: `${cloak(100, 130, 62, 96, p.secondary)}<line x1="46" y1="62" x2="46" y2="162" stroke="#e2e8f0" stroke-width="4" stroke-linecap="round"/><line x1="34" y1="136" x2="58" y2="136" stroke="${p.primary}" stroke-width="3.5" stroke-linecap="round"/>
          <line x1="132" y1="126" x2="170" y2="126" stroke="${p.primary}" stroke-width="2.5"/><path d="M132 126 L124 150 H140 Z M170 126 L162 150 H178 Z" fill="${p.primary}" stroke="${p.ink}" stroke-width="1.4"/>
          ${catFace(100, 106, 22, p)}`,
      12: `<rect x="30" y="42" width="140" height="14" rx="5" fill="#78350f" stroke="${p.primary}" stroke-width="1.8"/><rect x="94" y="42" width="12" height="202" fill="#78350f" opacity="0.65"/>
          <line x1="100" y1="56" x2="100" y2="166" stroke="${p.primary}" stroke-width="4.5" stroke-linecap="round"/><path d="M100 104 L76 130 L100 146" stroke="${p.accent}" stroke-width="3.5" fill="none" stroke-linecap="round"/>
          <g transform="rotate(180 100 184)">${catFace(100, 184, 21, p, { halo: true, sleep: true })}</g>`,
      13: `<circle cx="152" cy="202" r="28" fill="#fde047" stroke="${p.ink}" stroke-width="1.5"/><line x1="54" y1="48" x2="54" y2="232" stroke="${p.primary}" stroke-width="3.5" stroke-linecap="round"/>
          <path d="M54 54 H140 V110 H54 Z" fill="#0f172a" stroke="${p.primary}" stroke-width="1.8"/><circle cx="97" cy="82" r="16" fill="none" stroke="#fff" stroke-width="2.5"/><circle cx="97" cy="82" r="6" fill="#fff"/>
          ${cloak(100, 152, 54, 82, '#1e293b')}${catFace(100, 134, 20, p, { fur: '#f8fafc' })}`,
      14: `<path d="M40 88 Q74 60 100 94 Q126 60 160 88 Q126 116 100 104 Q74 116 40 88 Z" fill="#fff" opacity="0.92" stroke="${p.ink}" stroke-width="1.6"/>
          ${cloak(100, 128, 56, 98, p.accent)}<path d="M54 146 h18 l-4 18 h-10 z" fill="${p.primary}" stroke="${p.ink}" stroke-width="1.4"/><path d="M128 182 h18 l-4 18 h-10 z" fill="${p.primary}" stroke="${p.ink}" stroke-width="1.4"/>
          <path d="M68 154 Q100 162 132 188" stroke="#38bdf8" stroke-width="3.5" fill="none" stroke-linecap="round"/>${catFace(100, 104, 21, p, { sleep: true })}`,
      15: `<polygon points="100,72 78,34 122,34" fill="none" stroke="#ef4444" stroke-width="2.5"/><rect x="64" y="138" width="72" height="58" rx="8" fill="#1f2937" stroke="#ef4444" stroke-width="2"/>
          <path d="M68 196 Q100 226 132 196" stroke="${p.primary}" stroke-width="3" stroke-dasharray="5 3" fill="none"/>
          <circle cx="58" cy="226" r="10" fill="${p.secondary}" stroke="${p.ink}" stroke-width="1.5"/><circle cx="142" cy="226" r="10" fill="${p.secondary}" stroke="${p.ink}" stroke-width="1.5"/>
          ${catFace(100, 108, 22, p, { fur: '#fca5a5' })}`,
      16: `<rect x="70" y="92" width="60" height="156" rx="4" fill="#334155" stroke="${p.primary}" stroke-width="2"/><polygon points="64,92 100,56 136,92" fill="${p.secondary}" stroke="${p.ink}" stroke-width="2" transform="rotate(15 100 76)"/>
          <polyline points="30,30 82,86 64,96 124,158" fill="none" stroke="#fde047" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="48" cy="154" r="6" fill="#f97316"/><circle cx="154" cy="172" r="6" fill="#f97316"/>${catFace(100, 198, 17, p)}`,
      17: `<polygon points="100,28 107,50 130,56 107,62 100,84 93,62 70,56 93,50" fill="#fde047" stroke="${p.ink}" stroke-width="1.4"/>
          <circle cx="48" cy="48" r="3.5" fill="${p.primary}"/><circle cx="152" cy="48" r="3.5" fill="${p.primary}"/><circle cx="38" cy="78" r="3.5" fill="${p.primary}"/><circle cx="162" cy="78" r="3.5" fill="${p.primary}"/>
          ${cloak(100, 146, 46, 62, p.accent)}<path d="M64 166 Q50 202 42 232 M136 166 Q150 202 158 232" stroke="#38bdf8" stroke-width="3.5" fill="none" stroke-linecap="round"/>
          <ellipse cx="100" cy="240" rx="68" ry="15" fill="#38bdf8" opacity="0.4" stroke="${p.primary}" stroke-width="1.2"/>${catFace(100, 124, 20, p, { sleep: true })}`,
      18: `<circle cx="100" cy="64" r="26" fill="#fde047" stroke="${p.ink}" stroke-width="1.5"/><circle cx="91" cy="59" r="20" fill="${p.bg1}"/>
          <rect x="28" y="122" width="24" height="84" rx="3" fill="#334155" stroke="${p.primary}" stroke-width="1.6"/><rect x="148" y="122" width="24" height="84" rx="3" fill="#334155" stroke="${p.primary}" stroke-width="1.6"/>
          <ellipse cx="100" cy="238" rx="66" ry="18" fill="#1d4ed8" opacity="0.5" stroke="${p.primary}" stroke-width="1.2"/>
          ${catFace(68, 192, 14, p)}${catFace(132, 192, 14, p, { fur: p.fur2 })}`,
      19: `<circle cx="100" cy="74" r="34" fill="#fde047" stroke="${p.ink}" stroke-width="1.6"/><circle cx="100" cy="74" r="44" fill="none" stroke="#f59e0b" stroke-width="2.5" stroke-dasharray="5 5"/>
          <circle cx="42" cy="144" r="13" fill="#f59e0b" stroke="${p.ink}" stroke-width="1.4"/><circle cx="158" cy="144" r="13" fill="#f59e0b" stroke="${p.ink}" stroke-width="1.4"/>
          ${cloak(100, 162, 54, 72, p.primary)}${catFace(100, 144, 23, p)}`,
      20: `<path d="M44 68 Q78 44 100 76 Q122 44 156 68" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>
          <polygon points="100,82 84,128 116,128" fill="#fde047" stroke="${p.ink}" stroke-width="1.6"/><line x1="84" y1="110" x2="116" y2="110" stroke="#ef4444" stroke-width="3"/>
          ${catFace(100, 56, 18, p)}${catFace(56, 196, 15, p)}${catFace(100, 188, 17, p)}${catFace(144, 196, 15, p)}`,
      21: `<ellipse cx="100" cy="140" rx="54" ry="74" fill="none" stroke="#10b981" stroke-width="8" stroke-dasharray="10 4"/><ellipse cx="100" cy="140" rx="54" ry="74" fill="none" stroke="${p.primary}" stroke-width="1.6"/>
          ${cloak(100, 134, 44, 68, p.accent)}<path d="M70 152 Q100 172 130 144" stroke="${p.primary}" stroke-width="3.5" fill="none" stroke-linecap="round"/>
          ${catFace(100, 114, 21, p)}<circle cx="30" cy="40" r="8" fill="${p.primary}" opacity="0.8"/><circle cx="170" cy="40" r="8" fill="${p.primary}" opacity="0.8"/><circle cx="30" cy="240" r="8" fill="${p.primary}" opacity="0.8"/><circle cx="170" cy="240" r="8" fill="${p.primary}" opacity="0.8"/>`
    };
    return scenes[idx] || scenes[0];
  }

  function drawSuitSymbol(suit, cx, cy, scale, p) {
    if (suit === 'wands') return `<g transform="translate(${cx},${cy}) scale(${scale})"><rect x="-4" y="-26" width="8" height="52" rx="4" fill="#d97706" stroke="${p.ink}" stroke-width="1.8"/><rect x="-1.5" y="-22" width="2" height="44" fill="#fbbf24" opacity="0.6"/><path d="M-4 -10 L-13 -18 M4 2 L13 -6 M-4 12 L-12 6" stroke="#22c55e" stroke-width="2.6" stroke-linecap="round"/><circle cx="0" cy="-28" r="4.5" fill="#fde047" stroke="${p.ink}" stroke-width="1.3"/></g>`;
    if (suit === 'cups') return `<g transform="translate(${cx},${cy}) scale(${scale})"><path d="M-16 -19 H16 L11 3 C8 11 -8 11 -11 3 Z" fill="${p.primary}" stroke="${p.ink}" stroke-width="1.8" stroke-linejoin="round"/><rect x="-3.5" y="9" width="7" height="14" fill="${p.primary}" stroke="${p.ink}" stroke-width="1.4"/><ellipse cx="0" cy="24" rx="13" ry="4" fill="${p.secondary}" stroke="${p.ink}" stroke-width="1.5"/><path d="M-11 -13 Q0 -6 11 -13" stroke="#38bdf8" stroke-width="2.4" fill="none" stroke-linecap="round"/></g>`;
    if (suit === 'swords') return `<g transform="translate(${cx},${cy}) scale(${scale})"><polygon points="0,-32 5,-22 4,12 -4,12 -5,-22" fill="#f1f5f9" stroke="${p.ink}" stroke-width="1.6" stroke-linejoin="round"/><line x1="0" y1="-26" x2="0" y2="10" stroke="#94a3b8" stroke-width="1.4"/><rect x="-14" y="11" width="28" height="4.5" rx="2" fill="${p.primary}" stroke="${p.ink}" stroke-width="1.4"/><rect x="-2.5" y="15.5" width="5" height="11" fill="#92400e" stroke="${p.ink}" stroke-width="1.2"/><circle cx="0" cy="28" r="3.8" fill="${p.primary}" stroke="${p.ink}" stroke-width="1.3"/></g>`;
    return `<g transform="translate(${cx},${cy}) scale(${scale})"><circle cx="0" cy="0" r="21" fill="${p.primary}" stroke="${p.ink}" stroke-width="2"/><circle cx="0" cy="0" r="16" fill="${p.secondary}" stroke="${p.ink}" stroke-width="1.2"/><polygon points="0,-13 4,-4 13,-4 6,2 8,11 0,6 -8,11 -6,2 -13,-4 -4,-4" fill="none" stroke="${p.ink}" stroke-width="2" stroke-linejoin="round"/></g>`;
  }

  function getMinorArcanaScene(card, p) {
    const n = card.numVal, suit = card.category;
    if (n >= 11) {
      const crowns = {
        11: `<path d="M78 62 Q100 44 122 62 Z" fill="${p.accent}" stroke="${p.ink}" stroke-width="1.6"/>`,
        12: `<path d="M76 62 L86 42 L100 54 L114 42 L124 62 Z" fill="${p.secondary}" stroke="${p.ink}" stroke-width="1.6"/>`,
        13: `<path d="M74 62 L84 38 L100 52 L116 38 L126 62 Z" fill="${p.primary}" stroke="${p.ink}" stroke-width="1.6"/>`,
        14: `<path d="M72 62 L80 34 L92 50 L100 30 L108 50 L120 34 L128 62 Z" fill="${p.primary}" stroke="${p.ink}" stroke-width="1.8"/>`
      };
      return `<path d="M56 232 C56 154 74 122 100 122 C126 122 144 154 144 232 Z" fill="${p.secondary}" stroke="${p.ink}" stroke-width="2"/>
              ${catFace(100, 92, 24, p, { fur: n === 14 ? p.fur2 : p.fur })}${crowns[n]}${drawSuitSymbol(suit, 100, 186, 1.25, p)}`;
    }
    if (n === 1) return `<circle cx="100" cy="126" r="56" fill="none" stroke="${p.primary}" stroke-width="1.6" stroke-dasharray="5 4"/>
        <path d="M54 206 Q78 186 100 198 Q122 186 146 206 Q132 228 100 224 Q68 228 54 206 Z" fill="#fff" opacity="0.92" stroke="${p.ink}" stroke-width="1.8"/>
        ${drawSuitSymbol(suit, 100, 122, 1.9, p)}`;
    const pip = {
      2: [[100, 84], [100, 192]], 3: [[100, 68], [100, 138], [100, 208]],
      4: [[64, 86], [136, 86], [64, 190], [136, 190]],
      5: [[62, 78], [138, 78], [100, 138], [62, 198], [138, 198]],
      6: [[64, 72], [136, 72], [64, 138], [136, 138], [64, 204], [136, 204]],
      7: [[64, 70], [136, 70], [100, 104], [64, 142], [136, 142], [64, 204], [136, 204]],
      8: [[64, 64], [136, 64], [64, 112], [136, 112], [64, 160], [136, 160], [64, 208], [136, 208]],
      9: [[60, 64], [140, 64], [60, 112], [140, 112], [100, 138], [60, 164], [140, 164], [60, 212], [140, 212]],
      10: [[60, 60], [140, 60], [100, 88], [60, 116], [140, 116], [60, 158], [140, 158], [100, 186], [60, 214], [140, 214]]
    };
    const scale = n <= 4 ? 0.95 : n <= 7 ? 0.74 : 0.62;
    return (pip[n] || [[100, 138]]).map(([x, y]) => drawSuitSymbol(suit, x, y, scale, p)).join('');
  }

  function generateTeaLeafSVG(card, uid) {
    const sym = {
      clover: `<circle cx="90" cy="112" r="12" fill="#34d399" stroke="#064e3b" stroke-width="1.5"/><circle cx="110" cy="112" r="12" fill="#34d399" stroke="#064e3b" stroke-width="1.5"/><circle cx="90" cy="132" r="12" fill="#10b981" stroke="#064e3b" stroke-width="1.5"/><circle cx="110" cy="132" r="12" fill="#10b981" stroke="#064e3b" stroke-width="1.5"/><path d="M100 132 Q105 156 92 168" stroke="#34d399" stroke-width="3.5" fill="none" stroke-linecap="round"/>`,
      ring: `<circle cx="100" cy="130" r="24" fill="none" stroke="#D8B56D" stroke-width="5"/><polygon points="100,88 112,102 100,112 88,102" fill="#38bdf8" stroke="#fff" stroke-width="1.2"/>`,
      owl: `<ellipse cx="100" cy="130" rx="24" ry="28" fill="#d97706" stroke="#17131D" stroke-width="2"/><circle cx="90" cy="120" r="7" fill="#F1E5CE"/><circle cx="110" cy="120" r="7" fill="#F1E5CE"/><circle cx="90" cy="120" r="3" fill="#000"/><circle cx="110" cy="120" r="3" fill="#000"/><polygon points="96,128 104,128 100,136" fill="#D8B56D"/>`,
      mountain: `<polygon points="46,164 90,90 134,164" fill="#92400e" stroke="#D8B56D" stroke-width="1.5"/><polygon points="82,164 122,100 158,164" fill="#d97706" stroke="#F1E5CE" stroke-width="1.5"/><polygon points="81,105 90,90 99,105" fill="#fff"/>`,
      ship: `<path d="M56 144 H144 L128 164 H72 Z" fill="#b45309" stroke="#D8B56D" stroke-width="1.5"/><line x1="100" y1="86" x2="100" y2="144" stroke="#F1E5CE" stroke-width="3"/><polygon points="100,88 138,132 100,132" fill="#F1E5CE"/><polygon points="97,96 68,132 97,132" fill="#D8B56D"/>`,
      key: `<circle cx="100" cy="98" r="16" fill="none" stroke="#D8B56D" stroke-width="4.5"/><line x1="100" y1="114" x2="100" y2="166" stroke="#D8B56D" stroke-width="4.5" stroke-linecap="round"/><path d="M100 146 H116 M100 160 H112" stroke="#D8B56D" stroke-width="4" stroke-linecap="round"/>`,
      heart: `<path d="M100 160 C62 132 66 94 100 112 C134 94 138 132 100 160 Z" fill="#f43f5e" stroke="#fecdd3" stroke-width="1.8"/>`,
      butterfly: `<ellipse cx="78" cy="116" rx="18" ry="13" fill="#C9A8E8" stroke="#F1E5CE" stroke-width="1.3"/><ellipse cx="122" cy="116" rx="18" ry="13" fill="#C9A8E8" stroke="#F1E5CE" stroke-width="1.3"/><ellipse cx="82" cy="140" rx="14" ry="10" fill="#D8B56D"/><ellipse cx="118" cy="140" rx="14" ry="10" fill="#D8B56D"/><line x1="100" y1="100" x2="100" y2="154" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`,
      dragon: `<path d="M64 152 Q72 96 110 102 Q134 108 122 132 Q106 150 138 158" stroke="#D8B56D" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="116" cy="102" r="8" fill="#ef4444" stroke="#F1E5CE" stroke-width="1.5"/>`,
      anchor: `<circle cx="100" cy="94" r="8" fill="none" stroke="#D8B56D" stroke-width="3"/><line x1="100" y1="102" x2="100" y2="158" stroke="#D8B56D" stroke-width="4"/><line x1="82" y1="116" x2="118" y2="116" stroke="#D8B56D" stroke-width="3.5" stroke-linecap="round"/><path d="M68 140 Q100 172 132 140" stroke="#D8B56D" stroke-width="4" fill="none" stroke-linecap="round"/>`,
      cloud: `<path d="M66 146 H138 A16 16 0 0 0 132 116 A22 22 0 0 0 92 110 A18 18 0 0 0 66 146 Z" fill="#cbd5e1" stroke="#475569" stroke-width="1.8"/>`,
      sun: `<circle cx="100" cy="128" r="24" fill="#D8B56D" stroke="#F1E5CE" stroke-width="2"/><circle cx="100" cy="128" r="32" fill="none" stroke="#D8B56D" stroke-width="2.5" stroke-dasharray="5 4"/>`,
      moon: `<path d="M92 98 A28 28 0 1 0 128 148 A22 22 0 1 1 92 98 Z" fill="#F1E5CE" stroke="#D8B56D" stroke-width="1.5"/>`,
      bridge: `<path d="M48 150 Q100 102 152 150" stroke="#D8B56D" stroke-width="5" fill="none" stroke-linecap="round"/><line x1="48" y1="154" x2="152" y2="154" stroke="#38bdf8" stroke-width="3"/>`,
      compass: `<circle cx="100" cy="128" r="28" fill="none" stroke="#D8B56D" stroke-width="2.5"/><polygon points="100,100 107,128 100,156 93,128" fill="#ef4444" stroke="#fff" stroke-width="1.2"/>`,
      crown: `<path d="M66 148 L74 108 L90 130 L100 100 L110 130 L126 108 L134 148 Z" fill="#D8B56D" stroke="#F1E5CE" stroke-width="1.6" stroke-linejoin="round"/>`,
      letter: `<rect x="64" y="104" width="72" height="48" rx="4" fill="#F1E5CE" stroke="#D8B56D" stroke-width="2.2"/><polyline points="64,104 100,132 136,104" fill="none" stroke="#49316B" stroke-width="2.2"/>`,
      tree: `<rect x="94" y="136" width="12" height="28" fill="#92400e"/><circle cx="100" cy="114" r="26" fill="#10b981"/><circle cx="82" cy="126" r="17" fill="#059669"/><circle cx="118" cy="126" r="17" fill="#059669"/>`,
      hourglass: `<polygon points="76,94 124,94 100,128" fill="none" stroke="#D8B56D" stroke-width="3"/><polygon points="76,162 124,162 100,128" fill="#D8B56D" stroke="#D8B56D" stroke-width="2.5"/>`,
      fox: `<polygon points="76,100 90,124 70,126" fill="#f97316"/><polygon points="124,100 110,124 130,126" fill="#f97316"/><polygon points="74,114 126,114 100,156" fill="#ea580c" stroke="#F1E5CE" stroke-width="1.2"/>`,
      cup: `<path d="M70 110 H130 L122 148 C116 158 84 158 78 148 Z" fill="#F1E5CE" stroke="#D8B56D" stroke-width="1.8"/><path d="M130 118 C144 118 144 140 126 140" stroke="#F1E5CE" stroke-width="3.5" fill="none"/>`,
      feather: `<path d="M76 160 Q94 110 132 92 Q118 132 76 160 Z" fill="#F1E5CE" stroke="#C9A8E8" stroke-width="1.5"/><line x1="70" y1="166" x2="124" y2="100" stroke="#D8B56D" stroke-width="2"/>`,
      star: `<polygon points="100,90 109,114 134,114 114,130 122,154 100,138 78,154 86,130 66,114 91,114" fill="#D8B56D" stroke="#F1E5CE" stroke-width="1.5"/>`,
      scales: `<line x1="100" y1="92" x2="100" y2="158" stroke="#D8B56D" stroke-width="3"/><line x1="68" y1="108" x2="132" y2="108" stroke="#D8B56D" stroke-width="3"/><polygon points="68,108 58,132 78,132" fill="#F1E5CE"/><polygon points="132,108 122,132 142,132" fill="#F1E5CE"/>`,
      lotus: `<ellipse cx="100" cy="126" rx="11" ry="26" fill="#C9A8E8"/><ellipse cx="80" cy="132" rx="11" ry="22" transform="rotate(-28 80 132)" fill="#f472b6"/><ellipse cx="120" cy="132" rx="11" ry="22" transform="rotate(28 120 132)" fill="#f472b6"/>`,
      book: `<rect x="64" y="102" width="36" height="48" fill="#F1E5CE" stroke="#D8B56D" stroke-width="2"/><rect x="100" y="102" width="36" height="48" fill="#C9A8E8" stroke="#D8B56D" stroke-width="2"/>`,
      candle: `<rect x="88" y="118" width="24" height="44" rx="3" fill="#F1E5CE" stroke="#D8B56D" stroke-width="1.5"/><path d="M100 88 Q112 104 100 114 Q88 104 100 88 Z" fill="#D8B56D"/>`,
      coins: `<circle cx="90" cy="136" r="18" fill="#D8B56D" stroke="#F1E5CE" stroke-width="2"/><circle cx="114" cy="124" r="18" fill="#fbbf24" stroke="#fff" stroke-width="2"/>`,
      dove: `<path d="M68 128 Q92 104 122 114 Q110 136 134 144 Q98 156 68 128 Z" fill="#F1E5CE" stroke="#C9A8E8" stroke-width="1.5"/>`,
      crossroads: `<line x1="100" y1="90" x2="100" y2="164" stroke="#D8B56D" stroke-width="4"/><polygon points="66,106 122,106 130,113 122,120 66,120" fill="#D8B56D"/><polygon points="136,128 78,128 70,135 78,142 136,142" fill="#C9A8E8"/>`
    };
    const number = String(card.id || '').replace(/^tea_/, '').padStart(2, '0');
    return `
      <svg viewBox="0 0 200 280" class="w-full h-full card-svg-crisp" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(card.vi || card.name)}">
        <defs>
          <linearGradient id="teabg_${uid}" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#35234d"/><stop offset=".52" stop-color="#1d1628"/><stop offset="1" stop-color="#12101b"/></linearGradient>
          <linearGradient id="teaFrame_${uid}" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff0bd"/><stop offset=".48" stop-color="#D8B56D"/><stop offset="1" stop-color="#C9A8E8"/></linearGradient>
          <radialGradient id="teaMedallion_${uid}" cx="50%" cy="42%" r="65%"><stop stop-color="#51376b"/><stop offset=".72" stop-color="#261a37"/><stop offset="1" stop-color="#181321"/></radialGradient>
          <radialGradient id="teaAura_${uid}"><stop stop-color="#D8B56D" stop-opacity=".28"/><stop offset="1" stop-color="#C9A8E8" stop-opacity="0"/></radialGradient>
          <filter id="teaShadow_${uid}" x="-35%" y="-35%" width="170%" height="170%"><feGaussianBlur in="SourceAlpha" stdDeviation="2.4" result="blur"/><feOffset dy="2" result="offset"/><feComponentTransfer><feFuncA type="linear" slope=".45"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        </defs>
        <rect x="3" y="3" width="194" height="274" rx="16" fill="url(#teabg_${uid})" stroke="url(#teaFrame_${uid})" stroke-opacity=".92" stroke-width="2.4"/>
        <rect x="9" y="9" width="182" height="262" rx="12" fill="none" stroke="#C9A8E8" stroke-opacity=".4" stroke-width="1"/>
        <path d="M18 54V22Q18 18 22 18H53 M147 18h31q4 0 4 4v32 M18 226v32q0 4 4 4h31 M147 262h31q4 0 4-4v-32" fill="none" stroke="url(#teaFrame_${uid})" stroke-opacity=".72" stroke-width="1.5"/>
        <circle cx="22" cy="22" r="2" fill="#fff0bd"/><circle cx="178" cy="22" r="2" fill="#fff0bd"/><circle cx="22" cy="258" r="2" fill="#C9A8E8"/><circle cx="178" cy="258" r="2" fill="#C9A8E8"/>
        <text x="100" y="29" text-anchor="middle" font-family="serif" font-size="7" letter-spacing="2.1" fill="#EAD8AE" opacity=".86">TRÀ ĐẠO  ·  ${number}</text>
        <path d="M88 55 Q82 44 88 35 M100 53 Q94 40 100 32 M112 55 Q106 44 112 35" stroke="#D8B56D" stroke-width="1.7" fill="none" stroke-linecap="round" opacity=".8"/>
        <circle cx="100" cy="133" r="82" fill="url(#teaAura_${uid})"/>
        <circle cx="100" cy="133" r="68" fill="url(#teaMedallion_${uid})" stroke="url(#teaFrame_${uid})" stroke-width="2.2"/>
        <circle cx="100" cy="133" r="61" fill="none" stroke="#C9A8E8" stroke-opacity=".64" stroke-width="1" stroke-dasharray="1.5 4"/>
        <circle cx="100" cy="133" r="53" fill="none" stroke="#D8B56D" stroke-opacity=".28" stroke-width=".8"/>
        <path d="M100 62v8m0 126v8M29 133h8m126 0h8" stroke="#EAD8AE" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
        <path d="M100 80l2.6 6.2 6.5.5-5 4.1 1.7 6.4-5.8-3.5-5.8 3.5 1.7-6.4-5-4.1 6.5-.5z" fill="#EAD8AE" opacity=".72"/>
        <g filter="url(#teaShadow_${uid})">${sym[card.sym] || sym.clover}</g>
        <ellipse cx="100" cy="219" rx="48" ry="7" fill="url(#teaAura_${uid})"/>
        <ellipse cx="100" cy="219" rx="39" ry="5" fill="none" stroke="#D8B56D" stroke-width="1.2" opacity=".58"/>
        <circle cx="58" cy="219" r="2" fill="#C9A8E8"/><circle cx="142" cy="219" r="2" fill="#C9A8E8"/>
        <text x="100" y="244" text-anchor="middle" font-family="serif" font-size="12" font-weight="700" fill="#FFF0D0" textLength="154" lengthAdjust="spacingAndGlyphs">${esc(card.vi || card.name)}</text>
        <text x="100" y="258" text-anchor="middle" font-family="sans-serif" font-size="6" letter-spacing="1.8" fill="#C9A8E8" opacity=".9">THÔNG ĐIỆP TỪ TÁCH TRÀ</text>
      </svg>`;
  }

  const MAJOR_ART_FILES = [
    '0-TheFool.jpg', '1-TheMagician.jpg', '2-TheHighPriestess.jpg', '3-TheEmpress.jpg',
    '4-TheEmperor.jpg', '5-TheHierophant.jpg', '6-TheLovers.png', '7-TheChariot.jpg',
    '8-Strength.png', '9-TheHermit.png', '10-WheelofFortune.png', '11-Justice.png',
    '12-TheHangedMan.png', '13-Death.png', '14-Temperance.png', '15-TheDevil.png',
    '16-TheTower.png', '17-TheStar.png', '18-TheMoon.png', '19-TheSun.jpg',
    '20-Judgement.jpg', '21-TheWorld.jpg'
  ];

  const MINOR_ART_RANKS = [
    'ace', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight',
    'nine', 'ten', 'page', 'knight', 'queen', 'king'
  ];
  const MINOR_ART_PNG = {
    wands: new Set([2, 3, 4, 5, 7])
  };

  function getMinorArtPath(card) {
    const suit = card.category;
    const rank = MINOR_ART_RANKS[card.numVal - 1];
    if (!rank || !['wands', 'cups', 'swords', 'pentacles'].includes(suit)) return null;
    const pngRanks = MINOR_ART_PNG[suit];
    const extension = pngRanks && pngRanks.has(card.numVal) ? 'png' : 'jpg';
    return `./assets/tarot-78card/minor_arcana/${suit}/${card.numVal}-${rank}.${extension}`;
  }

  function generateCardSVG(card, isTea = false, deckStyle = 'rws') {
    const uid = `${card.id}_${deckStyle}_${Math.random().toString(36).slice(2, 6)}`;
    if (isTea) return generateTeaLeafSVG(card, uid);
    const pal = getDeckPalette(deckStyle);
    const scene = card.category === 'major' ? getMajorArcanaScene(card.idx, pal) : getMinorArcanaScene(card, pal);
    const fallbackSvg = `
      <svg viewBox="0 0 200 280" class="w-full h-full card-svg-crisp" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(card.name)}">
        <defs>
          <linearGradient id="bg_${uid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${pal.bg1}"/><stop offset="100%" stop-color="${pal.bg2}"/></linearGradient>
          <radialGradient id="halo_${uid}" cx="50%" cy="46%" r="48%"><stop offset="0%" stop-color="${pal.primary}" stop-opacity="0.28"/><stop offset="100%" stop-color="${pal.bg2}" stop-opacity="0"/></radialGradient>
        </defs>
        <rect x="3" y="3" width="194" height="274" rx="14" fill="url(#bg_${uid})" stroke="${pal.primary}" stroke-opacity="0.85" stroke-width="2"/>
        <rect x="9" y="9" width="182" height="262" rx="10" fill="none" stroke="${pal.secondary}" stroke-opacity="0.45" stroke-width="1.2"/>
        <circle cx="100" cy="134" r="78" fill="url(#halo_${uid})"/>
        <circle cx="20" cy="20" r="2.2" fill="${pal.primary}" opacity="0.85"/><circle cx="180" cy="20" r="2.2" fill="${pal.primary}" opacity="0.85"/>
        <circle cx="20" cy="260" r="2.2" fill="${pal.primary}" opacity="0.85"/><circle cx="180" cy="260" r="2.2" fill="${pal.primary}" opacity="0.85"/>
        <path d="M96 20 L100 13 L104 20 L100 27 Z" fill="${pal.primary}" opacity="0.8"/>
        <path d="M96 260 L100 253 L104 260 L100 267 Z" fill="${pal.primary}" opacity="0.8"/>
        ${scene}
      </svg>`;
    if (card.category === 'major' && MAJOR_ART_FILES[card.idx]) {
      const imgPath = `./assets/tarot-78card/major_arcana/${MAJOR_ART_FILES[card.idx]}`;
      return `<div class="relative w-full h-full bg-[#160D27] flex items-center justify-center"><img src="${imgPath}" alt="${esc(card.name)}" loading="eager" decoding="sync" class="w-full h-full object-contain card-img-crisp" onerror="this.style.display='none';this.nextElementSibling.classList.remove('hidden');" /><div class="hidden w-full h-full">${fallbackSvg}</div></div>`;
    }
    const minorImgPath = getMinorArtPath(card);
    if (minorImgPath) {
      return `<div class="relative w-full h-full bg-[#160D27] flex items-center justify-center"><img src="${minorImgPath}" alt="${esc(card.name)}" loading="eager" decoding="sync" class="w-full h-full object-contain card-img-crisp" onerror="this.style.display='none';this.nextElementSibling.classList.remove('hidden');" /><div class="hidden w-full h-full">${fallbackSvg}</div></div>`;
    }
    return fallbackSvg;
  }

  function getZodiacWheelSVG(signs, selectedId) {
    const cur = signs.find(z => z.id === selectedId) || signs[0];
    const items = signs.map((z, i) => {
      const ang = (i * 30 - 90) * Math.PI / 180;
      const x = 130 + Math.cos(ang) * 96;
      const y = 130 + Math.sin(ang) * 96;
      const active = z.id === selectedId;
      return `<g class="zodiac-node ${active ? 'active' : ''}" style="--sign-color:${z.color}" role="button" tabindex="0" aria-label="Chọn cung ${esc(z.name)}" aria-pressed="${active}" onclick="selectZodiac('${z.id}')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();selectZodiac('${z.id}');}">
        <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${active ? 22 : 18}" fill="${active ? '#382251' : '#211431'}" stroke="${active ? z.color : 'rgba(231,196,119,0.52)'}" stroke-width="${active ? 2.6 : 1.5}"/>
        ${active ? `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="25" fill="none" stroke="${z.color}" stroke-opacity=".45" stroke-width="1.2"/>` : ''}
        <text x="${x.toFixed(1)}" y="${(y + 6.5).toFixed(1)}" text-anchor="middle" font-size="${active ? 20 : 17}" font-family="serif" font-weight="700" fill="${active ? z.color : '#F8F0E8'}">${z.sym}</text>
        <title>${esc(z.name)} · ${esc(z.dates)}</title>
      </g>`;
    }).join('');
    return `
      <svg viewBox="0 0 260 260" class="zodiac-wheel block w-full h-auto mx-auto select-none" role="group" aria-label="Vòng tròn 12 cung hoàng đạo, đang chọn ${esc(cur.name)}" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="zwGlow" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="${cur.color}" stop-opacity="0.32"/><stop offset="58%" stop-color="#633A91" stop-opacity="0.3"/><stop offset="100%" stop-color="#160D27" stop-opacity="0"/></radialGradient>
          <filter id="zodiacCenterGlow" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="5" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        </defs>
        <circle cx="130" cy="130" r="124" fill="url(#zwGlow)"/>
        <circle class="zodiac-orbit" cx="130" cy="130" r="98" fill="none" stroke="#E7C477" stroke-opacity="0.5" stroke-width="1.4" stroke-dasharray="2 5"/>
        <circle cx="130" cy="130" r="72" fill="none" stroke="${cur.color}" stroke-opacity=".25" stroke-width="1"/>
        <circle cx="130" cy="130" r="52" fill="#211431" stroke="${cur.color}" stroke-opacity=".72" stroke-width="2"/>
        <circle cx="130" cy="130" r="46" fill="none" stroke="#E7C477" stroke-opacity=".28" stroke-width="1"/>
        <g class="zodiac-center-glyph" filter="url(#zodiacCenterGlow)"><text x="130" y="140" text-anchor="middle" font-size="48" font-family="serif" font-weight="700" fill="${cur.color}">${cur.sym}</text></g>
        <text x="130" y="164" text-anchor="middle" font-size="9" letter-spacing="1.2" fill="#F8F0E8" font-weight="700">${esc(cur.name.toLocaleUpperCase('vi-VN'))}</text>
        ${items}
      </svg>`;
  }

  function getCompatGaugeSVG(score, label) {
    const level = score >= 80 ? 'high' : score >= 55 ? 'mid' : 'low';
    const colors = level === 'high' ? ['#FFB5D8', '#FF4F9A', '#FFE9A8'] : level === 'mid' ? ['#E7B3DD', '#9B65C7', '#E7C477'] : ['#A58AAE', '#563D63', '#C99BB9'];
    const crack = level === 'low' ? '<path class="compat-crack" d="M121 49L108 68l14 7-17 18 16 8-8 14m-5-22-12-4m24-3 12-8" fill="none" stroke="#FFE0E8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' : '';
    const stars = level === 'high' ? '<g class="compat-stars" fill="#FFF0B8"><path d="M55 48l3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/><path d="M184 65l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/><circle cx="76" cy="93" r="2"/><circle cx="164" cy="42" r="2"/></g>' : '';
    return `
      <svg viewBox="0 0 240 190" class="w-60 h-48 mx-auto select-none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Độ tương hợp ${score}%: ${esc(label)}">
        <defs>
          <radialGradient id="cgGlow" cx="50%" cy="46%" r="55%"><stop offset="0%" stop-color="${colors[0]}" stop-opacity="${level === 'high' ? '.75' : level === 'mid' ? '.42' : '.2'}"/><stop offset="100%" stop-color="#160D27" stop-opacity="0"/></radialGradient>
          <linearGradient id="compatHeartFill" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${colors[0]}"/><stop offset="1" stop-color="${colors[1]}"/></linearGradient>
          <clipPath id="compatLeft"><rect x="0" y="0" width="120" height="140"/></clipPath><clipPath id="compatRight"><rect x="120" y="0" width="120" height="140"/></clipPath>
          <filter id="compatGlow"><feGaussianBlur stdDeviation="5" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        </defs>
        <style>
          @keyframes compatJoinL{from{transform:translateX(-42px);opacity:.35}to{transform:translateX(0);opacity:1}}
          @keyframes compatJoinR{from{transform:translateX(42px);opacity:.35}to{transform:translateX(0);opacity:1}}
          @keyframes compatPulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
          @keyframes compatCrackIn{from{stroke-dasharray:100;stroke-dashoffset:100;opacity:0}to{stroke-dasharray:100;stroke-dashoffset:0;opacity:1}}
          .compat-heart-left{clip-path:url(#compatLeft);animation:compatJoinL .85s cubic-bezier(.2,.8,.25,1) both}
          .compat-heart-right{clip-path:url(#compatRight);animation:compatJoinR .85s cubic-bezier(.2,.8,.25,1) both}
          .compat-heart{transform-box:fill-box;transform-origin:center;${level === 'high' ? 'animation:compatPulse 2s ease-in-out 1s infinite;' : ''}}
          .compat-crack{animation:compatCrackIn .55s ease .85s both}
          @media(prefers-reduced-motion:reduce){.compat-heart-left,.compat-heart-right,.compat-heart,.compat-crack{animation:none!important}}
        </style>
        <ellipse cx="120" cy="76" rx="78" ry="68" fill="url(#cgGlow)"/>
        <path d="M44 124 Q120 158 196 124 Q120 143 44 124 Z" fill="${colors[2]}" opacity=".8"/>
        <g class="compat-heart" ${level === 'high' ? 'filter="url(#compatGlow)"' : ''}>
          <g class="compat-heart-left"><path d="M120 116C104 102 63 78 63 56c0-21 27-30 46-12l11 11 11-11c19-18 46-9 46 12 0 22-41 46-57 60z" fill="url(#compatHeartFill)" stroke="${colors[2]}" stroke-width="2.5" stroke-linejoin="round"/></g>
          <g class="compat-heart-right"><path d="M120 116C104 102 63 78 63 56c0-21 27-30 46-12l11 11 11-11c19-18 46-9 46 12 0 22-41 46-57 60z" fill="url(#compatHeartFill)" stroke="${colors[2]}" stroke-width="2.5" stroke-linejoin="round"/></g>
          ${crack}
        </g>
        ${stars}
        <text x="120" y="88" text-anchor="middle" font-size="21" font-weight="bold" fill="#FFF8F0" stroke="#542747" stroke-width=".7" paint-order="stroke">${score}%</text>
        <text x="120" y="181" text-anchor="middle" font-size="12" font-weight="bold" fill="${colors[2]}">${esc(label)}</text>
      </svg>`;
  }

  function getBirthMandalaSVG(lifePath) {
    const value = String(lifePath ?? '?');
    const hasLifePath = /^\d{1,2}$/.test(value);
    const ariaLabel = hasLifePath ? `Số chủ đạo ${value}` : 'Bản đồ số đang chờ thông tin ngày sinh';
    const pageFeature = hasLifePath
      ? `<text x="157" y="91" text-anchor="middle" font-size="${value.length > 1 ? 22 : 29}" font-weight="700" fill="#633A91" font-family="Georgia,serif">${esc(value)}</text>
         <text x="157" y="104" text-anchor="middle" font-size="6.5" font-weight="700" letter-spacing="1" fill="#8A668A">SỐ CHỦ ĐẠO</text>`
      : `<path d="M157 66l4.2 10.8 10.8 4.2-10.8 4.2-4.2 10.8-4.2-10.8-10.8-4.2 10.8-4.2z" fill="#8C67A1" stroke="#C49365" stroke-width="1"/>
         <circle cx="157" cy="81" r="2.4" fill="#FFF2D6"/>
         <text x="157" y="105" text-anchor="middle" font-size="6.5" font-weight="700" letter-spacing=".8" fill="#8A668A">KHÁM PHÁ</text>`;
    return `
      <svg viewBox="0 0 220 180" class="birth-book-art w-52 h-44 mx-auto select-none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${ariaLabel}">
        <defs>
          <linearGradient id="birthBookCover" x1="20" y1="45" x2="200" y2="145" gradientUnits="userSpaceOnUse">
            <stop stop-color="#4B2B68"/>
            <stop offset=".52" stop-color="#291642"/>
            <stop offset="1" stop-color="#56336F"/>
          </linearGradient>
          <linearGradient id="birthBookPageLeft" x1="30" y1="50" x2="108" y2="140" gradientUnits="userSpaceOnUse">
            <stop stop-color="#FFF8E8"/>
            <stop offset="1" stop-color="#EED9B8"/>
          </linearGradient>
          <linearGradient id="birthBookPageRight" x1="112" y1="50" x2="194" y2="140" gradientUnits="userSpaceOnUse">
            <stop stop-color="#F8EBD3"/>
            <stop offset="1" stop-color="#E6CCAA"/>
          </linearGradient>
          <radialGradient id="birthBookAura">
            <stop stop-color="#E7C477" stop-opacity=".24"/>
            <stop offset="1" stop-color="#E7C477" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <g class="birth-book-motion">
        <ellipse cx="110" cy="105" rx="102" ry="68" fill="url(#birthBookAura)"/>
        <path d="M18 47C47 35 79 37 108 54Q110 55 112 54C141 37 173 35 202 47V143C170 131 140 134 110 153C80 134 50 131 18 143Z" fill="url(#birthBookCover)" stroke="#E7C477" stroke-width="2.2" stroke-linejoin="round"/>
        <g class="birth-book-page-left">
          <path d="M25 51C52 42 79 45 106 59L108 139C79 126 53 125 25 136Z" fill="url(#birthBookPageLeft)" stroke="#FFF0CF" stroke-width="1.2" stroke-linejoin="round"/>
          <path d="M34 61C53 55 76 57 96 67M34 68C53 62 76 64 96 74M34 113C55 108 77 110 97 119" fill="none" stroke="#B79877" stroke-opacity=".55" stroke-width="1.2" stroke-linecap="round"/>
          <path d="M55 91a15 15 0 1 0 20-20 12 12 0 1 1-20 20z" fill="#725084" stroke="#A77B72" stroke-width="1"/>
          <path d="M84 79l1.8 4.2 4.2 1.8-4.2 1.8-1.8 4.2-1.8-4.2-4.2-1.8 4.2-1.8z" fill="#C09254"/>
          <circle cx="48" cy="78" r="1.8" fill="#C09254"/>
          <circle cx="91" cy="97" r="1.5" fill="#8C67A1"/>
        </g>
        <g class="birth-book-page-right">
          <path d="M195 51C168 42 141 45 114 59L112 139C141 126 167 125 195 136Z" fill="url(#birthBookPageRight)" stroke="#F6E3C2" stroke-width="1.2" stroke-linejoin="round"/>
          <path d="M126 67C146 57 169 55 186 61M126 74C146 64 169 62 186 68M123 119C143 110 165 108 186 113" fill="none" stroke="#B79877" stroke-opacity=".55" stroke-width="1.2" stroke-linecap="round"/>
          ${pageFeature}
        </g>
        <path d="M110 56V148M106 59L108 139M114 59L112 139" fill="none" stroke="#A77B72" stroke-opacity=".75" stroke-width="1.4"/>
        <path d="M20 148C50 137 80 140 108 156C136 140 168 137 200 148" fill="none" stroke="#E7C477" stroke-opacity=".65" stroke-width="1.4"/>
        <path d="M110 152v8" stroke="#E7C477" stroke-width="1.5" stroke-linecap="round"/>
        <g class="birth-book-sparkles">
          <path d="M110 20l2 5 5 2-5 2-2 5-2-5-5-2 5-2zM25 84l1.3 3.2 3.2 1.3-3.2 1.3-1.3 3.2-1.3-3.2-3.2-1.3 3.2-1.3zM195 82l1.3 3.2 3.2 1.3-3.2 1.3-1.3 3.2-1.3-3.2-3.2-1.3 3.2-1.3z" fill="#E7C477"/>
        </g>
        </g>
      </svg>`;
  }

  function getTileIcon(kind) {
    const icons = {
      daily: `<svg viewBox="0 0 48 48" class="w-10 h-10" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="7" width="28" height="34" rx="5" fill="#291642" stroke="#E7C477" stroke-width="1.8"/><circle cx="24" cy="22" r="6" fill="#E7C477"/><path d="M24 12v2.5M24 29.5V32M14 22h2.5M31.5 22H34M17 15l1.8 1.8M29.2 27.2l1.8 1.8M31 15l-1.8 1.8M17 29l1.8-1.8" stroke="#E7C477" stroke-width="1.5" stroke-linecap="round"/><path d="M16 35h16" stroke="#DFA5D2" stroke-width="1.6" stroke-linecap="round"/></svg>`,
      tarot: `<svg viewBox="0 0 48 48" class="w-10 h-10" xmlns="http://www.w3.org/2000/svg"><rect x="9" y="10" width="18" height="28" rx="4" transform="rotate(-12 18 24)" fill="#291642" stroke="#DFA5D2" stroke-width="1.6"/><rect x="20" y="9" width="20" height="30" rx="4" transform="rotate(8 30 24)" fill="#160D27" stroke="#E7C477" stroke-width="1.8"/><polygon points="30,17 31.8,22 36.8,23.5 31.8,25 30,30 28.2,25 23.2,23.5 28.2,22" fill="#E7C477"/></svg>`,
      tea: `<svg viewBox="0 0 48 48" class="w-10 h-10" xmlns="http://www.w3.org/2000/svg"><path d="M12 22h22l-3 11c-1 3.5-15 3.5-16 0z" fill="#F8F0E8" stroke="#E7C477" stroke-width="1.8"/><path d="M34 24c4.5 0 4.5 6.5-.5 6.5" stroke="#F8F0E8" stroke-width="2" fill="none"/><ellipse cx="23" cy="38" rx="13" ry="2.6" fill="#E7C477" opacity="0.7"/><path d="M18 16q-2-4 1-7M24 15q-2-4 1-7M30 16q-2-4 1-7" stroke="#DFA5D2" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>`,
      zodiac: `<svg viewBox="0 0 48 48" class="w-10 h-10" xmlns="http://www.w3.org/2000/svg"><circle cx="24" cy="24" r="15" fill="none" stroke="#E7C477" stroke-width="1.7"/><circle cx="24" cy="24" r="10" fill="none" stroke="#DFA5D2" stroke-width="1.2" stroke-dasharray="2.5 2.5"/><path d="M22 15a9 9 0 1 0 10 13 7 7 0 1 1-10-13z" fill="#E7C477"/><circle cx="32" cy="15" r="1.8" fill="#DFA5D2"/></svg>`,
      compat: `<svg viewBox="0 0 48 48" class="w-10 h-10" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="compatTileHeart" x1="8" y1="8" x2="40" y2="40" gradientUnits="userSpaceOnUse"><stop stop-color="#F4B6D7"/><stop offset="1" stop-color="#8056B0"/></linearGradient></defs><path d="M24 36.5C20.8 33.9 11 27.2 11 19.8c0-4.3 3-7.3 7.1-7.3 2.8 0 4.7 1.5 5.9 3.6 1.2-2.1 3.1-3.6 5.9-3.6 4.1 0 7.1 3 7.1 7.3 0 7.4-9.8 14.1-13 16.7z" fill="url(#compatTileHeart)" stroke="#FFE9A8" stroke-width="1.5" stroke-linejoin="round"/><path d="M5.5 26.5c4.2 6 10.6 9.5 18.5 9.5s14.3-3.5 18.5-9.5" fill="none" stroke="#E7C477" stroke-width="1.6" stroke-linecap="round"/><path d="m8 13 1.2 2.8L12 17l-2.8 1.2L8 21l-1.2-2.8L4 17l2.8-1.2L8 13zM40 17l.9 2.1L43 20l-2.1.9L40 23l-.9-2.1L37 20l2.1-.9L40 17z" fill="#FFE9A8"/></svg>`,
      naming: `<svg viewBox="0 0 48 48" class="w-10 h-10" xmlns="http://www.w3.org/2000/svg"><circle cx="24" cy="24" r="15" fill="#291642" stroke="#E7C477" stroke-width="1.7"/><text x="16" y="21" font-size="9" font-weight="bold" fill="#DFA5D2" text-anchor="middle">3</text><text x="32" y="21" font-size="9" font-weight="bold" fill="#DFA5D2" text-anchor="middle">7</text><text x="24" y="33" font-size="13" font-weight="bold" fill="#E7C477" text-anchor="middle">1</text></svg>`,
      birthchart: `<svg viewBox="0 0 48 48" class="w-10 h-10" xmlns="http://www.w3.org/2000/svg"><circle cx="24" cy="24" r="16" fill="none" stroke="#E7C477" stroke-width="1.7"/><polygon points="24,10 27.5,20.5 38,24 27.5,27.5 24,38 20.5,27.5 10,24 20.5,20.5" fill="#633A91" stroke="#E7C477" stroke-width="1.4"/><circle cx="24" cy="24" r="3.5" fill="#DFA5D2"/></svg>`,
      'tuvi-chart': `<svg viewBox="0 0 48 48" class="w-10 h-10" xmlns="http://www.w3.org/2000/svg"><circle cx="24" cy="24" r="17" fill="#21152F" stroke="#E7C477" stroke-width="1.5"/><circle cx="24" cy="24" r="12" fill="none" stroke="#C9A8E8" stroke-width="1" stroke-dasharray="2 2"/><path d="M24 8v5M24 35v5M8 24h5M35 24h5M12.7 12.7l3.6 3.6M31.7 31.7l3.6 3.6M35.3 12.7l-3.6 3.6M16.3 31.7l-3.6 3.6" stroke="#E7C477" stroke-width="1.2"/><path d="M24 15l2.4 6.6L33 24l-6.6 2.4L24 33l-2.4-6.6L15 24l6.6-2.4z" fill="#633A91" stroke="#DFA5D2" stroke-width="1.2"/><circle cx="24" cy="24" r="2.3" fill="#F8F0E8"/></svg>`
    };
    return icons[kind] || icons.tarot;
  }

  function getCatCardBackSVG(compact = false) {
    return `
      <svg viewBox="0 0 200 310" class="w-full h-full pointer-events-none card-svg-crisp" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="cb_bg_glow" cx="50%" cy="46%" r="52%">
            <stop offset="0%" stop-color="#6B3FA0" stop-opacity="0.45"/>
            <stop offset="55%" stop-color="#291642" stop-opacity="0.25"/>
            <stop offset="100%" stop-color="#13111c" stop-opacity="0"/>
          </radialGradient>
          <radialGradient id="cb_aura" cx="50%" cy="46%" r="42%">
            <stop offset="0%" stop-color="#F6E2A5" stop-opacity="0.34"/>
            <stop offset="55%" stop-color="#A855F7" stop-opacity="0.16"/>
            <stop offset="100%" stop-color="#13111c" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="cb_gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#FFF0B8"/>
            <stop offset="48%" stop-color="#DEC07C"/>
            <stop offset="100%" stop-color="#A8823A"/>
          </linearGradient>
          <linearGradient id="cb_fur" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#4A2F7A"/>
            <stop offset="65%" stop-color="#2D1B4E"/>
            <stop offset="100%" stop-color="#1D1135"/>
          </linearGradient>
          <linearGradient id="cb_gem" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#E9D5FF"/>
            <stop offset="50%" stop-color="#A855F7"/>
            <stop offset="100%" stop-color="#581C87"/>
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="200" height="310" rx="14" fill="url(#cb_bg_glow)"/>
        <!-- Outer Filigree Frame -->
        <rect x="6" y="6" width="188" height="298" rx="14" fill="none" stroke="url(#cb_gold)" stroke-width="2.2" stroke-opacity="0.92"/>
        <rect x="12" y="12" width="176" height="286" rx="10" fill="none" stroke="#DEC07C" stroke-width="1" stroke-opacity="0.5"/>
        <rect x="17" y="17" width="166" height="276" rx="8" fill="none" stroke="#C9BDD8" stroke-width="0.75" stroke-dasharray="4 3" stroke-opacity="0.35"/>
        <!-- Corner Crescents -->
        <path d="M22 30 A9 9 0 1 1 34 21 A6.5 6.5 0 1 0 22 30 Z" fill="url(#cb_gold)" opacity="0.9"/>
        <path d="M178 30 A9 9 0 1 0 166 21 A6.5 6.5 0 1 1 178 30 Z" fill="url(#cb_gold)" opacity="0.9"/>
        <path d="M22 280 A9 9 0 1 0 34 289 A6.5 6.5 0 1 1 22 280 Z" fill="url(#cb_gold)" opacity="0.9"/>
        <path d="M178 280 A9 9 0 1 1 166 289 A6.5 6.5 0 1 0 178 280 Z" fill="url(#cb_gold)" opacity="0.9"/>
        <!-- Top & Bottom Celestial Stars -->
        <path d="M100 21 L104.5 31 L114.5 35.5 L104.5 40 L100 50 L95.5 40 L85.5 35.5 L95.5 31 Z" fill="url(#cb_gold)"/>
        <path d="M100 260 L104.5 270 L114.5 274.5 L104.5 279 L100 289 L95.5 279 L85.5 274.5 L95.5 270 Z" fill="url(#cb_gold)"/>
        <!-- Sacred Mandala Halo -->
        <circle cx="100" cy="146" r="78" fill="url(#cb_aura)"/>
        <circle cx="100" cy="146" r="68" fill="none" stroke="url(#cb_gold)" stroke-width="1.3" stroke-opacity="0.6"/>
        <circle cx="100" cy="146" r="59" fill="none" stroke="#C9BDD8" stroke-width="0.9" stroke-dasharray="3 4" stroke-opacity="0.48"/>
        <polygon points="100,76 118,124 168,124 128,153 143,200 100,171 57,200 72,153 32,124 82,124" fill="none" stroke="#DEC07C" stroke-opacity="0.32" stroke-width="1.1"/>
        <!-- Royal Crescent Crown -->
        <path d="M80 94 Q100 77 120 94 Q100 86 80 94 Z" fill="url(#cb_gold)"/>
        <path d="M100 72 L102.5 78.5 L109 81 L102.5 83.5 L100 90 L97.5 83.5 L91 81 L97.5 78.5 Z" fill="#FFF0B8"/>
        <!-- Cat Shoulders & Royal Cloak -->
        <path d="M56 228 Q68 190 100 188 Q132 190 144 228 Q124 240 100 240 Q76 240 56 228 Z" fill="#23143F" stroke="url(#cb_gold)" stroke-width="1.8"/>
        <path d="M68 206 Q100 223 132 206" fill="none" stroke="url(#cb_gold)" stroke-width="1.4" stroke-opacity="0.8"/>
        <path d="M74 214 Q100 230 126 214" fill="none" stroke="#C9BDD8" stroke-width="0.8" stroke-dasharray="2 3" stroke-opacity="0.5"/>
        <!-- Cat Head, Cheek Tufts & Ears -->
        <path d="M64 134 L56 90 L84 112 Q100 106 116 112 L144 90 L136 134 Q151 150 144 166 Q140 175 133 178 Q121 194 100 195 Q79 194 67 178 Q60 175 56 166 Q49 150 64 134 Z" fill="url(#cb_fur)" stroke="url(#cb_gold)" stroke-width="2.2"/>
        <!-- Inner Ears -->
        <polygon points="65,124 62,100 81,115" fill="#5D3A96" stroke="#DEC07C" stroke-width="1" stroke-opacity="0.75"/>
        <polygon points="135,124 138,100 119,115" fill="#5D3A96" stroke="#DEC07C" stroke-width="1" stroke-opacity="0.75"/>
        <!-- Soft Forehead Markings & Third Eye -->
        <path d="M100 119 L103 126 L110 129 L103 132 L100 139 L97 132 L90 129 L97 126 Z" fill="#FFF0B8"/>
        <path d="M84 124 Q90 128 93 133 M116 124 Q110 128 107 133" fill="none" stroke="#DEC07C" stroke-width="1" stroke-opacity="0.55" stroke-linecap="round"/>
        <!-- Luminous Cat Eyes -->
        <ellipse cx="82" cy="149" rx="9.5" ry="7.2" fill="#FDE047" stroke="url(#cb_gold)" stroke-width="1.2"/>
        <ellipse cx="118" cy="149" rx="9.5" ry="7.2" fill="#FDE047" stroke="url(#cb_gold)" stroke-width="1.2"/>
        <ellipse cx="82" cy="149" rx="2.6" ry="5.8" fill="#13111c"/>
        <ellipse cx="118" cy="149" rx="2.6" ry="5.8" fill="#13111c"/>
        <circle cx="79.5" cy="146" r="1.9" fill="#FFFFFF"/>
        <circle cx="115.5" cy="146" r="1.9" fill="#FFFFFF"/>
        <circle cx="84.5" cy="152" r="0.9" fill="#FEF08A"/>
        <circle cx="120.5" cy="152" r="0.9" fill="#FEF08A"/>
        <!-- Nose, Smile & Whiskers -->
        <polygon points="95.5,163 104.5,163 100,169" fill="#F4A7C3"/>
        <path d="M100 169 Q94 176 89 172 M100 169 Q106 176 111 172" fill="none" stroke="#F2EDE4" stroke-width="1.5" stroke-linecap="round"/>
        <path d="M70 157 L44 152 M69 164 L42 166 M71 171 L47 179" stroke="#DEC07C" stroke-opacity="0.82" stroke-width="1.2" stroke-linecap="round"/>
        <path d="M130 157 L156 152 M131 164 L158 166 M129 171 L153 179" stroke="#DEC07C" stroke-opacity="0.82" stroke-width="1.2" stroke-linecap="round"/>
        <!-- Amethyst Collar Pendant -->
        <polygon points="100,196 109,210 100,224 91,210" fill="url(#cb_gem)" stroke="#FFF0B8" stroke-width="1.5"/>
        <polygon points="100,201 104,210 100,219 96,210" fill="#F3E8FF" opacity="0.5"/>
        <!-- Starlight Sparkles -->
        <circle cx="40" cy="68" r="1.8" fill="#FFF0B8" opacity="0.85"/>
        <circle cx="160" cy="68" r="1.8" fill="#FFF0B8" opacity="0.85"/>
        <circle cx="38" cy="236" r="1.8" fill="#FFF0B8" opacity="0.85"/>
        <circle cx="162" cy="236" r="1.8" fill="#FFF0B8" opacity="0.85"/>
        <circle cx="52" cy="112" r="1.2" fill="#E9D5FF" opacity="0.7"/>
        <circle cx="148" cy="112" r="1.2" fill="#E9D5FF" opacity="0.7"/>
      </svg>`;
  }

  global.MYSTIC_ART = {
    getDeckPalette, getProphetCatSVG, getHomeFeatureArt, getZodiacCatSVG,
    getAnimatedTeacupSVG, generateCardSVG, generateTeaLeafSVG,
    getZodiacWheelSVG, getCompatGaugeSVG, getBirthMandalaSVG, getTileIcon,
    getCatCardBackSVG
  };
})(window);
