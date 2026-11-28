// =====================================================================
//  Flat-Stil: dünne Konturen, flache Farben, Pastell-Kulissen
//  (angelehnt an moderne 2D-TV-Cartoons, keine fremden Figuren)
//  Hauptfigur: GUSTO – Figur mit dem "Me Gusta"-Meme-Gesicht
// =====================================================================
const LN = '#1A1A1A';
const SKIN = '#FFFDF8';
const GC = { shirt: '#7BC950', shirtDark: '#5FA83A', pants: '#3D4A8F', stripe: '#FF4F5A', cap: '#6C7BF2' };

const lineP = (d, w = 5, col = LN) => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const fillP = (d, fill, w = 5) => `<path d="${d}" fill="${fill}" stroke="${LN}" stroke-width="${w}" stroke-linejoin="round"/>`;

// ---------- Gusto: Gesicht (gezeichnet im Raster des Original-Memes, Mitte 194/259) ----------
const GMOODS = {
  gusta:  { eyes: 'open',   mouth: 'purse', brow: 0 },
  sleep:  { eyes: 'closed', mouth: 'purse', brow: 5 },
  shock:  { eyes: 'wide',   mouth: 'o',     brow: -14 },
  scared: { eyes: 'wide',   mouth: 'wavy',  brow: -9 },
  think:  { eyes: 'open',   mouth: 'smirk', brow: -5 },
  tired:  { eyes: 'half',   mouth: 'purse', brow: 6 },
  sigh:   { eyes: 'half',   mouth: 'smallo', brow: 6 },
  yawn:   { eyes: 'closed', mouth: 'yawn',  brow: -6, noChin: true },
  scream: { eyes: 'wide',   mouth: 'scream', brow: -16, noChin: true },
  huh:    { eyes: 'wide',   mouth: 'smallo', brow: -12 },
  ooh:    { eyes: 'wide',   mouth: 'smallo', brow: -10 },
  content:{ eyes: 'closed', mouth: 'purse', brow: 2 },
  worried:{ eyes: 'wide',   mouth: 'wavy',  brow: -6 },
};

function gEye(cx, cy, r, ring, look, state, left) {
  const lid = left
    ? `M ${cx - 44} ${cy - 8} C ${cx - 36} ${cy - 48} ${cx + 40} ${cy - 50} ${cx + 56} ${cy - 16} C ${cx + 34} ${cy - 15} ${cx - 22} ${cy - 15} ${cx - 44} ${cy - 8} Z`
    : `M ${cx - 40} ${cy - 10} C ${cx - 32} ${cy - 54} ${cx + 32} ${cy - 56} ${cx + 42} ${cy - 10} C ${cx + 24} ${cy - 21} ${cx - 22} ${cy - 21} ${cx - 40} ${cy - 10} Z`;
  const bag = left ? `M ${cx - 32} ${cy + 15} C ${cx - 18} ${cy + 31} ${cx + 16} ${cy + 33} ${cx + 34} ${cy + 19} M ${cx - 22} ${cy + 28} C ${cx - 8} ${cy + 38} ${cx + 12} ${cy + 38} ${cx + 24} ${cy + 30}`
    : `M ${cx - 29} ${cy + 29} C ${cx - 12} ${cy + 45} ${cx + 18} ${cy + 45} ${cx + 33} ${cy + 31} M ${cx - 18} ${cy + 43} C ${cx - 4} ${cy + 52} ${cx + 14} ${cy + 52} ${cx + 24} ${cy + 44}`;
  const feet = left ? `M ${cx - 47} ${cy - 6} l -15 -4 M ${cx - 48} ${cy + 3} l -16 1 M ${cx - 46} ${cy + 12} l -14 6`
    : `M ${cx + 39} ${cy - 6} l 14 -5 M ${cx + 41} ${cy + 4} l 15 0 M ${cx + 39} ${cy + 14} l 13 6`;
  let g = lineP(bag, 5) + lineP(feet, 3.5);
  if (state === 'closed') {
    g += lineP(`M ${cx - r - 6} ${cy - 2} C ${cx - r / 2} ${cy + 12} ${cx + r / 2} ${cy + 12} ${cx + r + 6} ${cy - 2}`, 6);
    return g + `<g transform="translate(0 10)">${fillP(lid, LN, 2)}</g>`;
  }
  const wide = state === 'wide', half = state === 'half', rr = wide ? r + 9 : r, pr = wide ? 3.8 : (left ? 6 : 7);
  const px = cx + look[0] * rr * 0.45 + (wide ? 0 : (left ? -3 : 9)), py = cy + look[1] * rr * 0.45 + (wide ? 0 : 1) + (half ? 6 : 0);
  g += `<circle cx="${cx}" cy="${cy}" r="${rr}" fill="#fff" stroke="${LN}" stroke-width="${ring}"/>`;
  g += lineP(`M ${cx - rr + 4} ${cy - 4} l 7 2 M ${cx - rr + 5} ${cy + 7} l 6 -2 M ${cx + rr - 4} ${cy - 5} l -6 3 M ${cx + rr - 5} ${cy + 7} l -6 -2`, 2);
  g += `<circle cx="${px}" cy="${py}" r="${pr}" fill="${LN}"/>`;
  if (!wide) g += `<circle cx="${px - pr * 0.35}" cy="${py - pr * 0.4}" r="${pr * 0.33}" fill="#fff"/>`;
  return g + `<g transform="translate(0 ${wide ? -13 : half ? 12 : 0})">${fillP(lid, LN, 2)}</g>`;
}

function gMouth(kind) {
  switch (kind) {
    case 'purse': return lineP('M 150 314 C 170 302 200 300 222 306 C 246 300 276 302 300 312', 6) + lineP('M 154 318 C 190 324 260 324 298 317', 9) +
      lineP('M 170 328 C 198 344 254 344 284 328', 5) + lineP('M 150 314 C 142 316 138 322 136 330', 5) + lineP('M 300 312 C 308 314 312 320 314 328', 5) +
      lineP('M 206 334 C 220 338 236 338 248 334', 3, '#BDB6B0');
    case 'o': return fillP('M 224 298 C 254 298 258 346 224 346 C 190 346 194 298 224 298 Z', '#5A1020', 5) + `<ellipse cx="224" cy="335" rx="12" ry="6" fill="#E8556B"/>`;
    case 'wavy': return lineP('M 160 320 Q 175 306 190 320 T 220 320 T 250 320 T 280 320', 6);
    case 'smirk': return lineP('M 168 320 C 200 326 252 320 292 302', 6);
    case 'smallo': return fillP('M 224 302 C 240 302 242 334 224 334 C 206 334 208 302 224 302 Z', '#5A1020', 5);
    case 'yawn': return fillP('M 224 290 C 260 290 264 374 224 374 C 184 374 188 290 224 290 Z', '#5A1020', 5) + `<ellipse cx="224" cy="358" rx="16" ry="8" fill="#E8556B"/>`;
    case 'scream': return fillP('M 176 298 C 200 288 248 288 272 298 C 282 336 262 380 224 382 C 186 380 166 336 176 298 Z', '#5A1020', 5) +
      `<path d="M 184 301 C 205 295 243 295 264 301 L 262 313 C 240 307 208 307 186 313 Z" fill="#fff"/><ellipse cx="224" cy="364" rx="22" ry="9" fill="#E8556B"/>`;
  }
  return '';
}

function heartPath(cx, cy, s) {
  return `M ${cx} ${cy + 0.9 * s} C ${cx - 0.2 * s} ${cy + 0.6 * s} ${cx - 1.1 * s} ${cy + 0.1 * s} ${cx - 1.1 * s} ${cy - 0.4 * s} ` +
    `C ${cx - 1.1 * s} ${cy - 0.95 * s} ${cx - 0.35 * s} ${cy - 1.1 * s} ${cx} ${cy - 0.55 * s} C ${cx + 0.35 * s} ${cy - 1.1 * s} ${cx + 1.1 * s} ${cy - 0.95 * s} ${cx + 1.1 * s} ${cy - 0.4 * s} ` +
    `C ${cx + 1.1 * s} ${cy + 0.1 * s} ${cx + 0.2 * s} ${cy + 0.6 * s} ${cx} ${cy + 0.9 * s} Z`;
}

function gustoFace(mood, look, t, blinkOn) {
  const M = GMOODS[mood] || GMOODS.gusta;
  const eyes = blinkOn && M.eyes === 'open' && ((t + 1.3) % 3.6) < 0.12 ? 'closed' : M.eyes;
  let g = `<g transform="translate(0 ${M.brow})">${lineP('M 148 186 C 166 182 186 183 202 186', 3.5)}${lineP('M 126 200 C 160 194 200 196 230 198 C 255 199 275 199 292 203', 6)}</g>`;
  g += gEye(152, 249, 21, 5, look, eyes, true) + gEye(283, 249, 27, 7, look, eyes, false);
  g += fillP('M 204 226 C 200 250 194 268 186 284 C 192 290 200 292 206 288 C 204 270 208 248 214 228 Z', LN, 2);
  g += lineP('M 238 226 C 240 250 248 268 256 284', 5);
  g += lineP('M 186 286 C 178 300 194 310 208 304 C 216 312 236 312 244 304 C 258 310 268 298 256 286', 5);
  g += fillP('M 196 296 C 200 288 212 290 212 298 C 210 304 200 304 196 296 Z', LN, 1) + fillP('M 238 297 C 240 289 252 289 252 297 C 250 303 242 303 238 297 Z', LN, 1);
  g += lineP('M 66 298 C 84 290 120 294 146 308', 5) + lineP('M 96 334 C 104 340 112 346 116 354', 4);
  g += lineP('M 300 306 C 316 300 330 304 338 318', 5) + lineP('M 318 334 C 324 340 328 348 328 356', 4);
  g += gMouth(M.mouth);
  if (!M.noChin) g += lineP('M 196 348 C 206 358 226 360 240 350', 4) + lineP('M 212 370 C 218 374 226 374 232 370', 3);
  return `<g transform="scale(1.04) translate(-200 -262)">${g}</g>`;
}

function nightcapFlat(lift = 0, r = 0) {
  return `<g transform="translate(0 ${-lift}) rotate(${r} 0 -120)">
    ${fillP('M -104 -100 C -100 -192 50 -232 124 -180 C 154 -158 172 -128 180 -94 C 154 -122 132 -136 100 -112 Z', GC.cap, 6)}
    <g fill="#FFE16B">${[[-40, -150], [20, -182], [84, -170], [136, -138], [-8, -128]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7"/>`).join('')}</g>
    ${lineP('M -108 -98 Q -2 -122 104 -112', 32)}${lineP('M -108 -98 Q -2 -122 104 -112', 21, '#fff')}
    <circle cx="182" cy="-88" r="20" fill="#fff" stroke="${LN}" stroke-width="6"/></g>`;
}

function shoeFlat(x, y, side, ang) {
  return `<g transform="translate(${x} ${y}) rotate(${side * ang * 0.4}) scale(${side} 1)">
    ${fillP('M -30 8 C -32 -12 2 -18 24 -6 C 38 2 40 12 30 16 H -26 C -32 16 -30 12 -30 8 Z', '#fff', 5)}
    ${lineP('M -29 11 H 34', 4)}${lineP('M -8 -9 L 4 4 M 4 -13 L 15 0', 5, GC.stripe)}</g>`;
}

// ---------- Gusto: ganze Figur ----------
function gusto(o = {}) {
  const { x = 540, y = 960, s = 1, rot = 0, sx = 1, sy = 1, mood = 'gusta', t = 0, look = [0, 0],
    armL = 12, armR = 12, handL = null, handR = null, legL = 4, legR = 4, hat = null, hatLift = 0, hatRot = 0,
    blink = true, body = true, heart = 0, prop = '' } = o;
  let g = '';
  if (body) {
    for (const side of [-1, 1]) {
      const ang = side < 0 ? legL : legR, hip = [side * 34, 326], ft = limbEnd(side, ang, 92, hip[0], hip[1]);
      g += lineP(`M ${hip} L ${ft}`, 36) + lineP(`M ${hip} L ${ft}`, 25, GC.pants);
      g += shoeFlat(ft[0] + side * 10, ft[1] + 14, side, ang);
    }
    g += fillP('M -74 292 H 74 L 72 340 Q 0 352 -72 340 Z', GC.pants, 6);
    g += fillP('M -60 162 Q 0 150 60 162 C 74 190 80 250 76 300 H -76 C -80 250 -74 190 -60 162 Z', GC.shirt, 6);
    g += lineP('M -66 286 H 66', 5, GC.shirtDark);
    g += fillP('M -8 204 L 16 204 L 3 226 L 18 226 L -14 262 L -2 236 L -18 236 Z', '#FFD23F', 4);
    for (const side of [-1, 1]) {
      const sh = [side * 62, 184], hp = (side < 0 ? handL : handR) || limbEnd(side, side < 0 ? armL : armR, 122, sh[0], sh[1]);
      const L = Math.hypot(hp[0] - sh[0], hp[1] - sh[1]) || 1, kk = Math.min(0.3, 40 / L);
      const d = limbPath(sh[0], sh[1], hp[0], hp[1], -side * 14), sv = [sh[0] + (hp[0] - sh[0]) * kk, sh[1] + (hp[1] - sh[1]) * kk];
      g += lineP(d, 25) + lineP(d, 14, SKIN);
      g += lineP(`M ${sh} L ${sv}`, 46) + lineP(`M ${sh} L ${sv}`, 35, GC.shirt);
      g += `<circle cx="${hp[0]}" cy="${hp[1]}" r="19" fill="${SKIN}" stroke="${LN}" stroke-width="5"/>`;
    }
    if (heart > 0) g += fillP(heartPath(0, 232, 36 * heart), '#FF3B4E', 5) + `<ellipse cx="-14" cy="${232 - 16 * heart}" rx="${7 * heart}" ry="${4 * heart}" fill="#fff" opacity="0.7"/>`;
    g += `<rect x="-20" y="128" width="40" height="40" fill="${SKIN}" stroke="${LN}" stroke-width="6"/>`;
    g += fillP('M -32 158 Q 0 182 32 158 L 36 168 Q 0 198 -36 168 Z', GC.shirtDark, 5);
  }
  g += `<circle cx="0" cy="0" r="150" fill="${SKIN}" stroke="${LN}" stroke-width="7"/>`;
  g += gustoFace(mood, look, t, blink);
  if (hat === 'nightcap') g += nightcapFlat(hatLift, hatRot);
  g += prop;
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s * sx} ${s * sy})">${g}</g>`;
}
// Bildschirm-Punkt -> lokale Gusto-Koordinaten (z. B. für Hand-Ziele)
function gustoLocal(px, py, o) {
  const a = -(o.rot || 0) * Math.PI / 180, dx = (px - o.x) / o.s, dy = (py - o.y) / o.s;
  return [dx * Math.cos(a) - dy * Math.sin(a), dx * Math.sin(a) + dy * Math.cos(a)];
}

// ---------- Gehirn im Flat-Stil ----------
const BFLAT = {
  calm:       { ry: 26, lid: 0.38, brows: ['M -46 -32 Q -26 -38 -8 -32', 'M 8 -32 Q 26 -38 46 -32'], mouth: 'calm' },
  alarm:      { ry: 32, lid: 0, brows: ['M -48 -48 Q -26 -62 -6 -50', 'M 6 -50 Q 26 -62 48 -48'], mouth: 'o' },
  determined: { ry: 24, lid: 0.42, brows: ['M -50 -36 L -6 -18', 'M 6 -18 L 50 -36'], mouth: 'grit' },
  relieved:   { closed: true, brows: ['M -46 -38 Q -26 -46 -8 -38', 'M 8 -38 Q 26 -46 46 -38'], mouth: 'smile' },
  yawn:       { closed: true, brows: ['M -46 -30 Q -26 -34 -8 -30', 'M 8 -30 Q 26 -34 46 -30'], mouth: 'o' },
};
function brainFlat(o = {}) {
  const { x = 540, y = 960, s = 1, rot = 0, mood = 'calm', t = 0, look = [0, 0], armL = 20, armR = 20, handL = null, handR = null, sweat = -1, only = null } = o;
  const hl = handL || limbEnd(-1, armL, 100, -150, 46), hr = handR || limbEnd(1, armR, 100, 150, 46);
  const arm = (side, hp) => {
    const d = limbPath(side * 150, 46, hp[0], hp[1], -side * 18);
    return lineP(d, 22) + lineP(d, 12, '#FF9BB8') + `<circle cx="${hp[0]}" cy="${hp[1]}" r="18" fill="#FF9BB8" stroke="${LN}" stroke-width="5"/>`;
  };
  const wrapG = g => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">${g}</g>`;
  if (only === 'armR') return wrapG(arm(1, hr));
  const M = BFLAT[mood] || BFLAT.calm;
  let g = arm(-1, hl) + arm(1, hr);
  let a = '', b = '';
  for (const [cx, cy, r] of LOBES) { a += `<circle cx="${cx}" cy="${cy}" r="${r + 6}" fill="${LN}"/>`; b += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#FF9BB8"/>`; }
  g += a + b;
  g += `<g fill="none" stroke="#E36A90" stroke-width="6" stroke-linecap="round">
    <path d="M -4 -128 Q -14 -96 4 -70 Q 18 -50 4 -36"/><path d="M -138 -20 Q -116 -40 -96 -26 Q -80 -14 -66 -30"/>
    <path d="M -80 -92 Q -62 -108 -40 -96"/><path d="M 40 -108 Q 62 -98 54 -78 Q 48 -62 68 -54"/>
    <path d="M 114 -42 Q 136 -28 126 -6"/><path d="M 112 64 Q 94 84 70 78"/><path d="M -118 68 Q -100 88 -76 80"/></g>`;
  const blinking = !M.closed && ((t + 1.9) % 3.1) < 0.12;
  for (const side of [-1, 1]) {
    const cx = side * 22, cy = 10;
    if (M.closed || blinking) { g += lineP(M.closed ? `M ${cx - 18} ${cy + 6} Q ${cx} ${cy - 16} ${cx + 18} ${cy + 6}` : `M ${cx - 20} ${cy} H ${cx + 20}`, 6); continue; }
    g += `<ellipse cx="${cx}" cy="${cy}" rx="22" ry="${M.ry}" fill="#fff" stroke="${LN}" stroke-width="5"/>`;
    g += `<circle cx="${cx + side * 3 + look[0] * 9}" cy="${cy + look[1] * 12}" r="${mood === 'alarm' ? 4.5 : 7}" fill="${LN}"/>`;
    if (M.lid) g += lidPath(cx, cy, 22, M.ry, M.lid, '#FF9BB8');
  }
  g += M.brows.map(d => lineP(d, 6)).join('');
  g += bMouth(M.mouth);
  if (sweat >= 0) {
    for (let i = 0; i < 3; i++) {
      const ph = (sweat * 1.4 + i / 3) % 1, side = i % 2 ? 1 : -1;
      g += `<path transform="translate(${side * (150 + ph * 90)} ${-70 + ph * ph * 160}) scale(${1 - ph * 0.4})" d="M 0 -20 C 11 -5 15 6 0 15 C -15 6 -11 -5 0 -20 Z" fill="#8FD8FF" stroke="${LN}" stroke-width="4" opacity="${1 - ph}"/>`;
    }
  }
  return wrapG(g);
}

// ---------- Kulissen ----------
function bedroomFlat(t) {
  const wx = 360, wy = 380, ww = 320, wh = 360;
  let s = `<rect width="1080" height="1920" fill="#4E519C"/>`;
  for (let x = 30; x < 1080; x += 90) s += `<rect x="${x}" y="0" width="30" height="1150" fill="#5357A6"/>`;
  // Poster
  s += `<g transform="rotate(-4 150 520)">${fillP('M 70 430 H 230 V 640 H 70 Z', '#F6E7C8', 5)}
    ${fillP('M 150 470 C 176 500 178 560 168 590 H 132 C 122 560 124 500 150 470 Z', '#E86A7A', 4)}
    <circle cx="150" cy="530" r="12" fill="#8FD8FF" stroke="${LN}" stroke-width="4"/>
    ${fillP('M 132 572 L 112 604 L 134 598 Z M 168 572 L 188 604 L 166 598 Z', '#6C7BF2', 4)}
    ${lineP('M 142 600 L 138 622 M 158 600 L 162 622', 5, '#FFB347')}</g>`;
  s += `<g transform="rotate(3 880 500)">${fillP('M 790 430 H 980 V 580 H 790 Z', '#2C2F6B', 5)}
    <circle cx="860" cy="505" r="38" fill="#FFB347" stroke="${LN}" stroke-width="4"/>${lineP('M 806 520 Q 860 470 916 492', 5, '#fff')}
    <circle cx="935" cy="455" r="6" fill="#fff"/><circle cx="950" cy="545" r="5" fill="#fff"/><circle cx="815" cy="455" r="4" fill="#fff"/></g>`;
  // Fenster
  s += `<rect x="${wx}" y="${wy}" width="${ww}" height="${wh}" fill="#232659"/>`;
  for (let i = 0; i < 12; i++) {
    const x = wx + 24 + rnd(i) * (ww - 48), y = wy + 24 + rnd(i + 50) * (wh - 48), on = Math.sin(t * 3 + i * 1.7) > -0.2;
    s += `<circle cx="${x}" cy="${y}" r="${on ? 3.5 : 2}" fill="#FFF2B0"/>`;
  }
  s += `<circle cx="${wx + 210}" cy="${wy + 110}" r="56" fill="#FFF2B0" stroke="${LN}" stroke-width="4"/><circle cx="${wx + 238}" cy="${wy + 92}" r="52" fill="#232659"/>`;
  s += `<g fill="none"><rect x="${wx}" y="${wy}" width="${ww}" height="${wh}" stroke="${LN}" stroke-width="26"/><rect x="${wx}" y="${wy}" width="${ww}" height="${wh}" stroke="#EDEDF5" stroke-width="15"/>
    <path d="M ${wx + ww / 2} ${wy} V ${wy + wh} M ${wx} ${wy + wh / 2} H ${wx + ww}" stroke="${LN}" stroke-width="20"/><path d="M ${wx + ww / 2} ${wy} V ${wy + wh} M ${wx} ${wy + wh / 2} H ${wx + ww}" stroke="#EDEDF5" stroke-width="9"/></g>`;
  s += `<rect x="${wx - 30}" y="${wy + wh + 8}" width="${ww + 60}" height="22" rx="6" fill="#EDEDF5" stroke="${LN}" stroke-width="5"/>`;
  const sw = Math.sin(t * 1.3) * 6;
  s += fillP(`M ${wx - 60} ${wy - 34} H ${wx + 40} C ${wx + 20 + sw} ${wy + 120} ${wx + 62 + sw} ${wy + 250} ${wx + 12 + sw} ${wy + wh + 70} H ${wx - 60} Z`, '#E86A7A', 5);
  s += fillP(`M ${wx + ww + 60} ${wy - 34} H ${wx + ww - 40} C ${wx + ww - 20 - sw} ${wy + 120} ${wx + ww - 62 - sw} ${wy + 250} ${wx + ww - 12 - sw} ${wy + wh + 70} H ${wx + ww + 60} Z`, '#E86A7A', 5);
  s += lineP(`M ${wx - 30} ${wy - 20} C ${wx - 20} ${wy + 140} ${wx - 30} ${wy + 280} ${wx - 30} ${wy + wh + 50} M ${wx + ww + 30} ${wy - 20} C ${wx + ww + 20} ${wy + 140} ${wx + ww + 30} ${wy + 280} ${wx + ww + 30} ${wy + wh + 50}`, 5, '#C9505F');
  s += lineP(`M ${wx - 90} ${wy - 34} H ${wx + ww + 90}`, 12) + `<circle cx="${wx - 92}" cy="${wy - 34}" r="13" fill="#C68B59" stroke="${LN}" stroke-width="5"/><circle cx="${wx + ww + 92}" cy="${wy - 34}" r="13" fill="#C68B59" stroke="${LN}" stroke-width="5"/>`;
  // Boden
  s += `<rect x="-10" y="1150" width="1100" height="26" fill="#E3E3EE" stroke="${LN}" stroke-width="5"/><rect y="1176" width="1080" height="744" fill="#9C7454"/>`;
  s += `<g stroke="#7E5B40" stroke-width="5">${[1270, 1380, 1510, 1660].map(y => `<line x1="0" y1="${y}" x2="1080" y2="${y}"/>`).join('')}${[[300, 1176, 1270], [760, 1270, 1380], [180, 1380, 1510], [620, 1510, 1660]].map(([x, a, b2]) => `<line x1="${x}" y1="${a}" x2="${x}" y2="${b2}"/>`).join('')}</g>`;
  s += `<ellipse cx="540" cy="1250" rx="430" ry="60" fill="#6FC2B4" stroke="${LN}" stroke-width="5"/><ellipse cx="540" cy="1250" rx="380" ry="44" fill="none" stroke="#5AA89B" stroke-width="7"/>`;
  // Bett (hinten)
  s += `<rect x="92" y="740" width="80" height="440" rx="30" fill="#C68B59" stroke="${LN}" stroke-width="6"/><rect x="112" y="772" width="40" height="360" rx="16" fill="#A8703F"/>`;
  s += `<rect x="176" y="1100" width="36" height="74" rx="8" fill="#8A5A33" stroke="${LN}" stroke-width="5"/><rect x="880" y="1100" width="36" height="74" rx="8" fill="#8A5A33" stroke="${LN}" stroke-width="5"/>`;
  s += `<rect x="150" y="1040" width="800" height="72" rx="14" fill="#B07A4C" stroke="${LN}" stroke-width="6"/>`;
  s += `<rect x="150" y="982" width="800" height="74" rx="22" fill="#F4F4F8" stroke="${LN}" stroke-width="5"/>`;
  s += fillP('M 160 955 C 150 905 190 890 260 892 C 340 894 372 905 372 950 C 372 995 340 1002 262 1000 C 190 998 168 995 160 955 Z', '#fff', 5);
  s += lineP('M 200 920 Q 250 910 300 918', 5, '#D5D5E5');
  s += `<rect x="918" y="910" width="66" height="270" rx="26" fill="#C68B59" stroke="${LN}" stroke-width="6"/>`;
  return s;
}
function bedroomFlatFront(t, b = 0) {
  let s = fillP(`M 350 1000 C 342 900 362 822 420 ${808 - b} C 500 ${796 - b} 580 ${818 - b} 660 860 C 760 905 860 930 922 940 L 922 1078 C 760 1092 560 1094 356 1080 Z`, '#EF6F6C', 6);
  s += `<g fill="#fff" opacity="0.55">${[[480, 880], [560, 850], [600, 940], [690, 920], [760, 980], [850, 960], [520, 1010], [680, 1040], [880, 1030]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10"/>`).join('')}</g>`;
  s += lineP('M 362 1062 C 560 1076 760 1074 916 1060', 6, '#D65A57');
  s += fillP(`M 356 1080 L 350 1000 C 342 900 362 822 420 ${808 - b} C 432 ${806 - b} 446 ${806 - b} 456 ${809 - b} C 404 ${826 - b} 384 900 392 1000 L 396 1081 Z`, '#fff', 5);
  return s;
}

function controlRoomFlat(t, o = {}) {
  const { alarm = 0, screen = '', press = 0, btnLabel = 'JOLT' } = o;
  let b = `<rect width="1080" height="1920" fill="#2E3A6E"/><rect width="1080" height="1250" fill="url(#grid)" opacity="0.35"/>`;
  for (const px of [34, 976]) {
    b += `<rect x="${px}" y="430" width="70" height="330" rx="12" fill="#24305C" stroke="${LN}" stroke-width="5"/>`;
    for (let i = 0; i < 6; i++) {
      const on = Math.sin(t * (2.5 + i * 0.7) + px + i) > 0, col = ['#2EE6A6', '#FFD23F', '#FF5C8A'][i % 3];
      b += `<circle cx="${px + 35}" cy="${470 + i * 52}" r="12" fill="${on ? col : '#3A4678'}" stroke="${LN}" stroke-width="4"/>`;
    }
  }
  if (alarm > 0) {
    for (const bx of [196, 884]) {
      const phi = (t * 300 + (bx > 500 ? 180 : 0)) * Math.PI / 180;
      for (const off of [0, Math.PI]) {
        const a = phi + off;
        b += `<polygon points="${bx},322 ${bx + Math.cos(a - 0.2) * 1100},${322 + Math.sin(a - 0.2) * 1100} ${bx + Math.cos(a + 0.2) * 1100},${322 + Math.sin(a + 0.2) * 1100}" fill="#FF3B4E" opacity="${0.14 * alarm}"/>`;
      }
    }
  }
  b += `<rect x="130" y="340" width="820" height="470" rx="30" fill="#8C93B8" stroke="${LN}" stroke-width="6"/>`;
  b += `<rect x="162" y="372" width="756" height="406" rx="16" fill="#123A40"/>`;
  b += `<g clip-path="url(#screenClip)">${screen}</g><rect x="162" y="372" width="756" height="406" rx="16" fill="none" stroke="${LN}" stroke-width="5"/>`;
  for (const bx of [196, 884]) {
    const lit = alarm > 0 && Math.sin(t * 14) > -0.3;
    if (lit) b += `<circle cx="${bx}" cy="322" r="66" fill="#FF3B4E" opacity="0.3"/>`;
    b += fillP(`M ${bx - 34} 340 A 34 34 0 0 1 ${bx + 34} 340 Z`, lit ? '#FF5A6A' : '#8A3446', 5);
    b += `<rect x="${bx - 46}" y="334" width="92" height="16" rx="6" fill="#56618F" stroke="${LN}" stroke-width="5"/>`;
  }
  b += `<rect y="1250" width="1080" height="670" fill="#1D2347"/>`;
  let f = fillP('M 70 1030 H 1010 L 1050 1076 H 30 Z', '#6E7FC0', 6);
  f += `<rect x="30" y="1076" width="1020" height="176" fill="#4B5A99" stroke="${LN}" stroke-width="6"/>`;
  for (let i = 0; i < 9; i++) {
    const on = Math.sin(t * 4 + i * 1.9) > 0, col = ['#2EE6A6', '#FFD23F', '#FF5C8A'][i % 3];
    f += `<circle cx="${110 + i * 62}" cy="1122" r="13" fill="${on ? col : '#36447C'}" stroke="${LN}" stroke-width="4"/>`;
  }
  for (let i = 0; i < 4; i++) {
    const kx = 120 + i * 110, ky = 1196 + Math.sin(t * 1.5 + i) * 18;
    f += lineP(`M ${kx} 1170 V 1226`, 9) + `<rect x="${kx - 22}" y="${ky - 11}" width="44" height="22" rx="6" fill="#E3E6F2" stroke="${LN}" stroke-width="4"/>`;
  }
  for (const dx of [680, 790]) {
    const a = t * 1.7 + dx;
    f += `<circle cx="${dx}" cy="1170" r="36" fill="#E3E6F2" stroke="${LN}" stroke-width="5"/>` + lineP(`M ${dx} 1170 L ${dx + Math.cos(a) * 24} ${1170 + Math.sin(a) * 24}`, 6, '#FF3B4E');
  }
  const by = 998 + press * 13;
  let btn = `<rect x="792" y="1012" width="136" height="40" rx="10" fill="#2B2E45" stroke="${LN}" stroke-width="5"/>`;
  btn += `<rect x="806" y="${by}" width="108" height="${1024 - by}" fill="#B81C30" stroke="${LN}" stroke-width="5"/>`;
  btn += `<ellipse cx="860" cy="${by}" rx="54" ry="22" fill="#FF3B4E" stroke="${LN}" stroke-width="5"/><ellipse cx="844" cy="${by - 6}" rx="18" ry="6" fill="#fff" opacity="0.6"/>`;
  btn += txt(860, 1033, btnLabel, { size: 22, fill: YELLOW, sw: 0, ls: 2 });
  const ov = alarm > 0 ? `<rect width="1080" height="1920" fill="#FF1E3C" opacity="${alarm * (0.06 + 0.1 * (0.5 + 0.5 * Math.sin(t * 14)))}"/>` : '';
  return { back: b, front: f, button: btn, overlay: ov };
}

function puffFlat(cx, cy, sc, fill = '#fff', sw = 6) {
  return `<g transform="translate(${cx} ${cy}) scale(${sc})">${blob(PUFF, fill, sw / sc)}</g>`;
}
function skyFlat(t, speed = 1) {
  let s = `<rect width="1080" height="1920" fill="#3A2C7C"/>`;
  for (let i = 0; i < 60; i++) {
    const x = rnd(i) * 1080, y = wrap(rnd(i + 100) * 2200 - t * 300 * speed * (0.4 + rnd(i + 7)), 2200, 140);
    s += i % 6 === 0 ? sparkle(x, y, 9 + rnd(i) * 6, '#FFE16B') : `<circle cx="${x}" cy="${y}" r="${2 + rnd(i + 3) * 3}" fill="#FFF2B0" opacity="${0.5 + 0.5 * rnd(i + 11)}"/>`;
  }
  for (let i = 0; i < 14; i++) {
    const x = 50 + rnd(i + 300) * 980, len = 160 + rnd(i + 400) * 260, y = wrap(rnd(i + 500) * 2500 - t * 2600 * speed, 2500, 400);
    s += lineP(`M ${x} ${y} V ${y + len}`, 4 + rnd(i) * 4, '#8D7FD6');
  }
  return s;
}
