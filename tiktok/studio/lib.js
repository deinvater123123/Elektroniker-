// =====================================================================
//  Volti Studio – Cartoon-Engine (SVG)
//  Jede Szene ist eine Funktion draw(lt, t) -> SVG-String.
//  lt = Zeit innerhalb der Szene, t = Zeit im ganzen Video (Sekunden).
// =====================================================================
const W = 1080, H = 1920;
const INK = '#1E1B2E';
const YELLOW = '#FFD23F';

const PILLARS = {
  mind:    { label: 'BODY & MIND',     de: 'KÖRPER & PSYCHE',     color: '#FF5C8A', icon: 'brain' },
  science: { label: 'SCIENCE & SPACE', de: 'WISSEN & WELTALL',    color: '#7B61FF', icon: 'planet' },
  tech:    { label: 'TECH & BUILD',    de: 'TECHNIK & BAU',       color: '#FF9F1C', icon: 'gear' },
  money:   { label: 'MONEY',           de: 'GELD',                color: '#2EC27E', icon: 'coin' },
  court:   { label: 'CRIME & COURT',   de: 'VERBRECHEN & JUSTIZ', color: '#3A86FF', icon: 'scale' },
};
// Sprache: render.js setzt window.LANG ('en' oder 'de'); tr(englisch, deutsch)
const tr = (en, de) => ((window.LANG || 'en') === 'de' ? de : en);

// ---------- Mathe & Easing ----------
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, k) => a + (b - a) * k;
const prog = (t, start, dur) => clamp((t - start) / dur);
const ease = {
  lin: x => x,
  out: x => 1 - Math.pow(1 - x, 3),
  in: x => x * x * x,
  inOut: x => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2),
  back: x => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); },
};
const popIn = (t, start, dur = 0.45) => (t < start ? 0 : ease.back(prog(t, start, dur)));
const rnd = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const wrap = (v, period, offset = 0) => ((v % period) + period) % period - offset;
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const MC = document.createElement('canvas').getContext('2d');

// ---------- Gemeinsame Definitionen ----------
const DEFS = `<defs>
 <radialGradient id="vBulb" cx="0.38" cy="0.32" r="0.75">
  <stop offset="0" stop-color="#FFFCE0"/><stop offset="0.4" stop-color="#FFE45C"/>
  <stop offset="0.82" stop-color="#FFC61F"/><stop offset="1" stop-color="#F2A100"/></radialGradient>
 <radialGradient id="vGlow"><stop offset="0" stop-color="#FFE680" stop-opacity="0.95"/>
  <stop offset="0.45" stop-color="#FFD23F" stop-opacity="0.35"/><stop offset="1" stop-color="#FFD23F" stop-opacity="0"/></radialGradient>
 <linearGradient id="vBase" x1="0" x2="1"><stop offset="0" stop-color="#868CA3"/>
  <stop offset="0.38" stop-color="#EEF0F6"/><stop offset="1" stop-color="#737A90"/></linearGradient>
 <radialGradient id="brainFill" gradientUnits="userSpaceOnUse" cx="-50" cy="-70" r="260">
  <stop offset="0" stop-color="#FFD3DF"/><stop offset="0.55" stop-color="#FF97B4"/><stop offset="1" stop-color="#EC5F8A"/></radialGradient>
 <radialGradient id="vignette" cx="0.5" cy="0.5" r="0.75"><stop offset="0.55" stop-color="#000" stop-opacity="0"/>
  <stop offset="1" stop-color="#000" stop-opacity="0.5"/></radialGradient>
 <linearGradient id="nightWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#262D68"/><stop offset="1" stop-color="#181C47"/></linearGradient>
 <linearGradient id="fallSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3B1D78"/>
  <stop offset="0.55" stop-color="#1D1650"/><stop offset="1" stop-color="#0A0A26"/></linearGradient>
 <linearGradient id="roomBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1A2650"/><stop offset="1" stop-color="#0C1330"/></linearGradient>
 <radialGradient id="screenGlow" cx="0.5" cy="0.5" r="0.7"><stop offset="0" stop-color="#1D5A63"/><stop offset="1" stop-color="#0B2A33"/></radialGradient>
 <radialGradient id="statBg" cx="0.5" cy="0.35" r="0.85"><stop offset="0" stop-color="#3D2D84"/><stop offset="1" stop-color="#141136"/></radialGradient>
 <radialGradient id="redVignette" cx="0.5" cy="0.5" r="0.72"><stop offset="0.5" stop-color="#FF1E3C" stop-opacity="0"/>
  <stop offset="1" stop-color="#FF1E3C" stop-opacity="0.75"/></radialGradient>
 <radialGradient id="outroBg" cx="0.5" cy="0.36" r="0.8"><stop offset="0" stop-color="#5A2A8C"/><stop offset="1" stop-color="#1D1040"/></radialGradient>
 <pattern id="grid" width="90" height="90" patternUnits="userSpaceOnUse"><path d="M 90 0 H 0 V 90" fill="none" stroke="#2D3D72" stroke-width="2"/></pattern>
 <pattern id="dots" width="60" height="60" patternUnits="userSpaceOnUse"><circle cx="30" cy="30" r="3.2" fill="#FFFFFF"/></pattern>
 <pattern id="scan" width="4" height="6" patternUnits="userSpaceOnUse"><rect width="4" height="2" fill="#000"/></pattern>
 <clipPath id="screenClip"><rect x="162" y="372" width="756" height="406" rx="18"/></clipPath>
</defs>`;

// ---------- Grundbausteine ----------
function txt(x, y, str, o = {}) {
  const { size = 60, fill = '#fff', stroke = INK, sw = Math.round(size * 0.16), anchor = 'middle', weight = 700, ls = 0, op = 1, rot = 0, family = 'Fredoka' } = o;
  const st = sw ? `stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round" paint-order="stroke"` : '';
  const tr = rot ? `transform="rotate(${rot} ${x} ${y})"` : '';
  return `<text x="${x}" y="${y}" font-family="${family}" font-weight="${family === 'Pixel' ? 400 : weight}" font-size="${size}" text-anchor="${anchor}" dominant-baseline="central" letter-spacing="${ls}" fill="${fill}" ${st} opacity="${op}" ${tr}>${esc(str)}</text>`;
}

function card(x, y, w, h, fill, o = {}) {
  const { rx = 30, shadow = 10, sw = 9, stroke = INK } = o;
  return (shadow ? `<rect x="${x + shadow * 0.5}" y="${y + shadow}" width="${w}" height="${h}" rx="${rx}" fill="${INK}" opacity="0.45"/>` : '') +
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
}

function scaleAt(cx, cy, k, inner, rot = 0) {
  if (k <= 0.001) return '';
  return `<g transform="translate(${cx} ${cy}) scale(${k}) rotate(${rot}) translate(${-cx} ${-cy})">${inner}</g>`;
}

// Wolke/Blase aus Kreisen mit durchgehender Kontur
function blob(circles, fill, sw = 8) {
  let a = '', b = '';
  for (const [x, y, r] of circles) { a += `<circle cx="${x}" cy="${y}" r="${r + sw}" fill="${INK}"/>`; b += `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`; }
  return a + b;
}
const PUFF = [[-90, 10, 55], [-40, -25, 65], [30, -35, 70], [90, 0, 55], [0, 20, 60], [-60, 30, 45], [60, 30, 45]];
function puff(cx, cy, sc, fill = '#fff', op = 1, sw = 10) {
  return `<g transform="translate(${cx} ${cy}) scale(${sc})" opacity="${op}">${blob(PUFF, fill, sw)}</g>`;
}

function sparkle(x, y, r, col) {
  if (r <= 0.5) return '';
  return `<path d="M ${x} ${y - r} Q ${x} ${y} ${x + r} ${y} Q ${x} ${y} ${x} ${y + r} Q ${x} ${y} ${x - r} ${y} Q ${x} ${y} ${x} ${y - r} Z" fill="${col}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`;
}

function speechBubble(cx, cy, r, tx, ty, k, inner) {
  if (k <= 0.001) return '';
  const a = Math.atan2(ty - cy, tx - cx);
  const p1 = [cx + Math.cos(a + 0.38) * r * 0.82, cy + Math.sin(a + 0.38) * r * 0.82];
  const p2 = [cx + Math.cos(a - 0.38) * r * 0.82, cy + Math.sin(a - 0.38) * r * 0.82];
  const tip = [cx + Math.cos(a) * r * 1.6, cy + Math.sin(a) * r * 1.6];
  const tri = `M ${p1} L ${tip} L ${p2} Z`;
  const g = `<path d="${tri}" fill="${INK}" stroke="${INK}" stroke-width="16" stroke-linejoin="round"/>
    <circle cx="${cx}" cy="${cy}" r="${r + 4}" fill="${INK}"/><circle cx="${cx}" cy="${cy}" r="${r - 4}" fill="#fff"/>
    <path d="${tri}" fill="#fff"/>${inner}`;
  return scaleAt(cx, cy, k, g);
}

function nameTag(cx, cy, small, big, k, color) {
  MC.font = '700 84px Fredoka';
  const w = Math.max(MC.measureText(big).width + big.length * 2 + 100, 420), h = 170;
  const g = card(cx - w / 2, cy - h / 2, w, h, color, { rx: 30, shadow: 12, sw: 9 }) +
    txt(cx, cy - 42, small, { size: 34, fill: '#fff', sw: 0, ls: 3, op: 0.95 }) +
    txt(cx, cy + 20, big, { size: 84, fill: YELLOW, sw: 12, ls: 2 });
  return scaleAt(cx, cy, k, g, -3 * Math.min(k, 1));
}

function motionLines(cx, cy, r, k) {
  if (k >= 1) return '';
  let s = '';
  for (const deg of [200, 222, 244, 296, 318, 340]) {
    const a = deg * Math.PI / 180, r0 = r + k * 60;
    s += `<line x1="${cx + Math.cos(a) * r0}" y1="${cy + Math.sin(a) * r0}" x2="${cx + Math.cos(a) * (r0 + 55)}" y2="${cy + Math.sin(a) * (r0 + 55)}" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity="${1 - k}"/>`;
  }
  return s;
}

function bolt(x0, y0, x1, y1, seed, op = 1) {
  if (op <= 0) return '';
  const pts = [[x0, y0]], n = 7, dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy);
  for (let i = 1; i < n; i++) {
    const j = (rnd(seed * 13 + i) - 0.5) * 90;
    pts.push([x0 + dx * i / n - dy / L * j, y0 + dy * i / n + dx / L * j]);
  }
  pts.push([x1, y1]);
  const d = 'M ' + pts.map(p => p.join(' ')).join(' L ');
  return `<g opacity="${op}" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <path d="${d}" stroke="${INK}" stroke-width="40"/><path d="${d}" stroke="#FFE34D" stroke-width="24"/><path d="${d}" stroke="#fff" stroke-width="8"/></g>`;
}

// ---------- Augen ----------
function eyeSVG(cx, cy, o) {
  const { rx = 25, ry = 31, pr = 13, look = [0, 0], state = 'open' } = o;
  if (state === 'blink') return `<path d="M ${cx - rx} ${cy + 2} Q ${cx} ${cy + 10} ${cx + rx} ${cy + 2}" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>`;
  if (state === 'sleep') return `<path d="M ${cx - rx} ${cy - 2} Q ${cx} ${cy + ry * 0.75} ${cx + rx} ${cy - 2}" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>`;
  if (state === 'happy') return `<path d="M ${cx - rx} ${cy + 8} Q ${cx} ${cy - ry * 0.95} ${cx + rx} ${cy + 8}" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>`;
  const px = cx + look[0] * rx * 0.38, py = cy + look[1] * ry * 0.38;
  return `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#fff" stroke="${INK}" stroke-width="6"/>` +
    `<circle cx="${px}" cy="${py}" r="${pr}" fill="${INK}"/><circle cx="${px - pr * 0.38}" cy="${py - pr * 0.42}" r="${pr * 0.36}" fill="#fff"/>`;
}

function lidPath(cx, cy, rx, ry, lid, fill) {
  if (lid <= 0) return '';
  const yc = cy - ry + 2 * ry * lid;
  const hw = rx * Math.sqrt(Math.max(0, 1 - ((yc - cy) / ry) ** 2));
  return `<path d="M ${cx - hw} ${yc} A ${rx} ${ry} 0 ${lid > 0.5 ? 1 : 0} 1 ${cx + hw} ${yc} Z" fill="${fill}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
}

function limbPath(x0, y0, x1, y1, bend) {
  const mx = (x0 + x1) / 2, my = (y0 + y1) / 2, dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1;
  return `M ${x0} ${y0} Q ${mx - dy / L * bend} ${my + dx / L * bend} ${x1} ${y1}`;
}
function limbEnd(side, ang, len, sx, sy) { const a = ang * Math.PI / 180; return [sx + side * Math.sin(a) * len, sy + Math.cos(a) * len]; }

// =====================================================================
//  VOLTI – das Maskottchen (Glühbirne)
// =====================================================================
const BULB = 'M -52 150 C -52 112 -68 96 -94 70 A 131 131 0 1 1 94 70 C 68 96 52 112 52 150 Z';
const VMOODS = {
  happy:  { eye: { rx: 25, ry: 31, pr: 13 }, brows: ['M -64 -70 Q -43 -82 -22 -70', 'M 22 -70 Q 43 -82 64 -70'], mouth: 'smile' },
  joy:    { eyeState: 'happy', brows: ['M -64 -80 Q -43 -92 -22 -80', 'M 22 -80 Q 43 -92 64 -80'], mouth: 'big' },
  shock:  { eye: { rx: 30, ry: 37, pr: 8 }, brows: ['M -68 -86 Q -45 -102 -22 -88', 'M 22 -88 Q 45 -102 68 -86'], mouth: 'o' },
  scared: { eye: { rx: 28, ry: 34, pr: 10 }, brows: ['M -66 -66 L -24 -80', 'M 24 -80 L 66 -66'], mouth: 'grimace' },
  think:  { eye: { rx: 25, ry: 31, pr: 13 }, brows: ['M -64 -66 Q -43 -72 -22 -66', 'M 22 -80 Q 43 -96 64 -82'], mouth: 'side' },
  sleep:  { eyeState: 'sleep', brows: ['M -62 -54 Q -43 -58 -24 -54', 'M 24 -54 Q 43 -58 62 -54'], mouth: 'snore' },
};

function vMouth(kind, open) {
  const dark = '#8C1D2F';
  switch (kind) {
    case 'smile': return `<path d="M -36 28 Q 0 76 36 28 Q 0 42 -36 28 Z" fill="${dark}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><ellipse cx="0" cy="45" rx="12" ry="5" fill="#FF7A8A"/>`;
    case 'big': return `<path d="M -46 22 Q 0 96 46 22 Q 0 36 -46 22 Z" fill="${dark}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><ellipse cx="0" cy="49" rx="16" ry="7" fill="#FF7A8A"/>`;
    case 'o': return `<ellipse cx="0" cy="46" rx="${18 + open * 4}" ry="${24 + open * 6}" fill="${dark}" stroke="${INK}" stroke-width="6"/>`;
    case 'grimace': return `<rect x="-38" y="28" width="76" height="32" rx="13" fill="#fff" stroke="${INK}" stroke-width="6"/><path d="M -38 44 H 38 M -13 30 V 58 M 13 30 V 58" stroke="${INK}" stroke-width="4"/>`;
    case 'side': return `<path d="M -22 44 Q 4 54 28 36" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>`;
    case 'snore': return `<ellipse cx="0" cy="40" rx="9" ry="${5 + open * 6}" fill="${dark}" stroke="${INK}" stroke-width="5"/>`;
  }
  return '';
}

function nightcap(lift = 0, r = 0) {
  return `<g transform="translate(0 ${-lift}) rotate(${r} 0 -120)">
    <path d="M -100 -104 C -96 -190 50 -228 120 -178 C 150 -156 168 -128 176 -96 C 150 -124 128 -136 96 -114 Z" fill="#5B7CFA" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>
    <g fill="#fff" opacity="0.85"><circle cx="-40" cy="-150" r="8"/><circle cx="20" cy="-178" r="7"/><circle cx="80" cy="-170" r="7"/><circle cx="135" cy="-140" r="6"/><circle cx="-5" cy="-132" r="6"/></g>
    <path d="M -106 -102 Q -2 -124 100 -114" fill="none" stroke="${INK}" stroke-width="36" stroke-linecap="round"/>
    <path d="M -106 -102 Q -2 -124 100 -114" fill="none" stroke="#fff" stroke-width="22" stroke-linecap="round"/>
    <circle cx="178" cy="-90" r="21" fill="#fff" stroke="${INK}" stroke-width="7"/></g>`;
}

function volti(o = {}) {
  const { x = 540, y = 960, s = 1, rot = 0, sx = 1, sy = 1, mood = 'happy', t = 0, look = [0, 0],
    bright = 1, glow = 1, armL = 16, armR = 16, handL = null, handR = null, legL = 6, legR = 6,
    hat = null, hatLift = 0, hatRot = 0, mouthOpen = 0, blink = true } = o;
  const M = VMOODS[mood] || VMOODS.happy;
  let g = '';
  if (glow > 0.01) g += `<circle cx="0" cy="-21" r="${240 + 12 * Math.sin(t * 3)}" fill="url(#vGlow)" opacity="${clamp(0.8 * glow * bright)}"/>`;
  if (glow > 1.05) g += `<circle cx="0" cy="-21" r="${240 * glow}" fill="url(#vGlow)" opacity="${clamp((glow - 1) * 0.6)}"/>`;
  for (const side of [-1, 1]) {                                   // Beine + Schuhe
    const ang = side < 0 ? legL : legR, hip = [side * 22, 238];
    const ft = limbEnd(side, ang, 64, hip[0], hip[1]);
    g += `<path d="${limbPath(hip[0], hip[1], ft[0], ft[1], -side * 6)}" fill="none" stroke="${INK}" stroke-width="12" stroke-linecap="round"/>`;
    g += `<g transform="translate(${ft[0] + side * 12} ${ft[1] + 4}) rotate(${side * ang * 0.5})"><ellipse rx="31" ry="17" fill="#FF5A5F" stroke="${INK}" stroke-width="6"/><ellipse cx="${-side * 8}" cy="-6" rx="9" ry="4" fill="#fff" opacity="0.6"/></g>`;
  }
  for (const side of [-1, 1]) {                                   // Arme
    const sh = [side * 116, 42];
    const hp = (side < 0 ? handL : handR) || limbEnd(side, side < 0 ? armL : armR, 108, sh[0], sh[1]);
    g += `<path d="${limbPath(sh[0], sh[1], hp[0], hp[1], -side * 16)}" fill="none" stroke="${INK}" stroke-width="12" stroke-linecap="round"/>`;
    g += `<circle cx="${hp[0]}" cy="${hp[1]}" r="19" fill="#F4F1FF" stroke="${INK}" stroke-width="6"/>`;
  }
  g += `<path d="M -56 148 H 56 V 214 Q 56 228 42 228 H -42 Q -56 228 -56 214 Z" fill="url(#vBase)" stroke="${INK}" stroke-width="8"/>`;
  g += `<path d="M -56 172 Q 0 184 56 172 M -56 198 Q 0 210 56 198" fill="none" stroke="${INK}" stroke-width="6"/>`;
  g += `<path d="M -30 226 L -19 246 H 19 L 30 226 Z" fill="#3D3B4F" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`;
  g += `<path d="${BULB}" fill="url(#vBulb)" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/>`;
  if (bright < 0.999) g += `<path d="${BULB}" fill="#141A46" opacity="${(1 - bright) * 0.55}"/>`;
  g += `<ellipse cx="-64" cy="-80" rx="21" ry="42" transform="rotate(34 -64 -80)" fill="#fff" opacity="${0.45 + 0.3 * bright}"/><circle cx="-30" cy="-128" r="9" fill="#fff" opacity="0.7"/>`;
  const blinking = blink && !M.eyeState && ((t + 0.7) % 3.4) < 0.12;
  g += `<ellipse cx="-76" cy="16" rx="17" ry="10" fill="#FF6F8E" opacity="0.45"/><ellipse cx="76" cy="16" rx="17" ry="10" fill="#FF6F8E" opacity="0.45"/>`;
  for (const side of [-1, 1]) g += eyeSVG(side * 42, -22, { ...(M.eye || {}), look, state: blinking ? 'blink' : (M.eyeState || 'open') });
  g += M.brows.map(d => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>`).join('');
  g += vMouth(M.mouth, mouthOpen);
  if (hat === 'nightcap') g += nightcap(hatLift, hatRot);
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s * sx} ${s * sy})">${g}</g>`;
}

// =====================================================================
//  GEHIRN – Nebenfigur
// =====================================================================
const LOBES = [[-92, -8, 70], [-50, -64, 68], [16, -72, 66], [84, -40, 66], [98, 28, 60], [52, 64, 62], [-20, 62, 66], [-88, 46, 60], [0, -6, 74]];
const BMOODS = {
  calm:       { eye: { rx: 21, ry: 26, pr: 11 }, lid: 0.42, brows: ['M -56 -30 Q -36 -36 -16 -30', 'M 16 -30 Q 36 -36 56 -30'], mouth: 'calm' },
  alarm:      { eye: { rx: 25, ry: 31, pr: 7 }, lid: 0, brows: ['M -60 -46 Q -38 -60 -16 -48', 'M 16 -48 Q 38 -60 60 -46'], mouth: 'o' },
  determined: { eye: { rx: 21, ry: 24, pr: 11 }, lid: 0.3, brows: ['M -60 -36 L -14 -20', 'M 14 -20 L 60 -36'], mouth: 'grit' },
  relieved:   { eyeState: 'happy', brows: ['M -56 -36 Q -36 -44 -16 -36', 'M 16 -36 Q 36 -44 56 -36'], mouth: 'smile' },
};
function bMouth(kind) {
  const dark = '#8C1D2F';
  switch (kind) {
    case 'calm': return `<path d="M -22 60 Q 0 74 22 60" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>`;
    case 'o': return `<ellipse cx="0" cy="70" rx="17" ry="22" fill="${dark}" stroke="${INK}" stroke-width="6"/>`;
    case 'grit': return `<rect x="-30" y="56" width="60" height="26" rx="10" fill="#fff" stroke="${INK}" stroke-width="6"/><path d="M -30 69 H 30 M -10 58 V 80 M 10 58 V 80" stroke="${INK}" stroke-width="4"/>`;
    case 'smile': return `<path d="M -30 54 Q 0 96 30 54 Q 0 64 -30 54 Z" fill="${dark}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
  }
  return '';
}
function brainArm(side, hp) {
  const sh = [side * 150, 46];
  return `<path d="${limbPath(sh[0], sh[1], hp[0], hp[1], -side * 18)}" fill="none" stroke="${INK}" stroke-width="12" stroke-linecap="round"/>` +
    `<circle cx="${hp[0]}" cy="${hp[1]}" r="20" fill="#F4F1FF" stroke="${INK}" stroke-width="6"/>`;
}
function brain(o = {}) {
  const { x = 540, y = 960, s = 1, rot = 0, mood = 'calm', t = 0, look = [0, 0], armL = 20, armR = 20,
    handL = null, handR = null, sweat = -1, face = true, arms = true, only = null } = o;
  const hl = handL || limbEnd(-1, armL, 100, -150, 46), hr = handR || limbEnd(1, armR, 100, 150, 46);
  const wrapG = g => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">${g}</g>`;
  if (only === 'armR') return wrapG(brainArm(1, hr));
  const M = BMOODS[mood] || BMOODS.calm;
  let g = arms ? brainArm(-1, hl) + brainArm(1, hr) : '';
  g += blob(LOBES, 'url(#brainFill)', 8);
  g += `<g fill="none" stroke="#D2507A" stroke-width="7" stroke-linecap="round" opacity="0.85">
    <path d="M -4 -128 Q -14 -96 4 -70 Q 18 -46 2 -24"/><path d="M -138 -20 Q -116 -40 -96 -26 Q -80 -14 -64 -30"/>
    <path d="M -80 -92 Q -62 -108 -40 -96"/><path d="M 40 -108 Q 62 -98 54 -78 Q 48 -62 68 -54"/>
    <path d="M 114 -42 Q 136 -28 126 -6"/><path d="M 112 64 Q 94 84 70 78"/><path d="M -118 68 Q -100 88 -76 80"/></g>`;
  g += `<ellipse cx="-72" cy="-74" rx="28" ry="13" transform="rotate(-30 -72 -74)" fill="#fff" opacity="0.45"/>`;
  if (face) {
    const blinking = !M.eyeState && ((t + 1.9) % 3.1) < 0.12;
    for (const side of [-1, 1]) {
      const e = M.eye || { rx: 21, ry: 26 };
      g += eyeSVG(side * 36, 10, { ...e, look, state: blinking ? 'blink' : (M.eyeState || 'open') });
      if (!blinking && !M.eyeState && M.lid) g += lidPath(side * 36, 10, e.rx, e.ry, M.lid, '#FF9DB8');
    }
    g += M.brows.map(d => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>`).join('');
    g += bMouth(M.mouth);
  }
  if (sweat >= 0) {
    for (let i = 0; i < 3; i++) {
      const ph = (sweat * 1.4 + i / 3) % 1, side = i % 2 ? 1 : -1;
      const dx = side * (150 + ph * 90), dy = -70 + ph * ph * 160;
      g += `<path transform="translate(${dx} ${dy}) scale(${1 - ph * 0.4})" d="M 0 -20 C 11 -5 15 6 0 15 C -15 6 -11 -5 0 -20 Z" fill="#8FD8FF" stroke="${INK}" stroke-width="5" opacity="${1 - ph}"/>`;
    }
  }
  return wrapG(g);
}

// =====================================================================
//  KULISSEN
// =====================================================================
function bedroomBack(t) {
  const wx = 360, wy = 380, ww = 320, wh = 360, wood = '#B9804F';
  let s = `<rect width="1080" height="1920" fill="url(#nightWall)"/><rect width="1080" height="1170" fill="url(#dots)" opacity="0.05"/>`;
  s += `<polygon points="${wx},${wy + wh} ${wx + ww},${wy + wh} ${wx + ww + 280},1170 ${wx - 90},1170" fill="#FFF1B8" opacity="0.06"/>`;
  s += `<rect x="${wx}" y="${wy}" width="${ww}" height="${wh}" fill="#0D1236"/>`;
  for (let i = 0; i < 14; i++) {
    const x = wx + 20 + rnd(i) * (ww - 40), y = wy + 20 + rnd(i + 50) * (wh - 40), tw = 0.5 + 0.5 * Math.sin(t * 3 + i * 1.7);
    s += `<circle cx="${x}" cy="${y}" r="${2 + rnd(i + 9) * 3}" fill="#FFF7D6" opacity="${0.3 + 0.7 * tw}"/>`;
  }
  s += `<circle cx="${wx + 210}" cy="${wy + 110}" r="95" fill="#FFF1B8" opacity="0.08"/><circle cx="${wx + 210}" cy="${wy + 110}" r="58" fill="#FFF1B8"/><circle cx="${wx + 236}" cy="${wy + 92}" r="52" fill="#0D1236"/>`;
  s += `<g fill="none" stroke-linecap="square"><rect x="${wx}" y="${wy}" width="${ww}" height="${wh}" stroke="${INK}" stroke-width="32"/><rect x="${wx}" y="${wy}" width="${ww}" height="${wh}" stroke="${wood}" stroke-width="18"/>
    <path d="M ${wx + ww / 2} ${wy} V ${wy + wh} M ${wx} ${wy + wh / 2} H ${wx + ww}" stroke="${INK}" stroke-width="22"/><path d="M ${wx + ww / 2} ${wy} V ${wy + wh} M ${wx} ${wy + wh / 2} H ${wx + ww}" stroke="${wood}" stroke-width="10"/></g>`;
  s += `<rect x="${wx - 34}" y="${wy + wh + 6}" width="${ww + 68}" height="26" rx="8" fill="${wood}" stroke="${INK}" stroke-width="7"/>`;
  const sway = Math.sin(t * 1.3) * 6;
  s += `<path d="M ${wx - 60} ${wy - 34} H ${wx + 40} C ${wx + 20 + sway} ${wy + 120} ${wx + 62 + sway} ${wy + 250} ${wx + 12 + sway} ${wy + wh + 70} H ${wx - 60} Z" fill="#6A4FD8" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`;
  s += `<path d="M ${wx + ww + 60} ${wy - 34} H ${wx + ww - 40} C ${wx + ww - 20 - sway} ${wy + 120} ${wx + ww - 62 - sway} ${wy + 250} ${wx + ww - 12 - sway} ${wy + wh + 70} H ${wx + ww + 60} Z" fill="#6A4FD8" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`;
  s += `<path d="M ${wx - 30} ${wy - 20} C ${wx - 20} ${wy + 140} ${wx - 30} ${wy + 280} ${wx - 30} ${wy + wh + 50} M ${wx + ww + 30} ${wy - 20} C ${wx + ww + 20} ${wy + 140} ${wx + ww + 30} ${wy + 280} ${wx + ww + 30} ${wy + wh + 50}" fill="none" stroke="#4E37B5" stroke-width="7" stroke-linecap="round"/>`;
  s += `<line x1="${wx - 90}" y1="${wy - 34}" x2="${wx + ww + 90}" y2="${wy - 34}" stroke="${INK}" stroke-width="14" stroke-linecap="round"/><circle cx="${wx - 92}" cy="${wy - 34}" r="14" fill="${wood}" stroke="${INK}" stroke-width="6"/><circle cx="${wx + ww + 92}" cy="${wy - 34}" r="14" fill="${wood}" stroke="${INK}" stroke-width="6"/>`;
  s += `<rect y="1150" width="1080" height="26" fill="#3A3170" stroke="${INK}" stroke-width="6"/><rect y="1176" width="1080" height="744" fill="#2A2350"/>`;
  s += `<g stroke="#1F1A40" stroke-width="5"><line x1="0" y1="1290" x2="1080" y2="1290"/><line x1="0" y1="1420" x2="1080" y2="1420"/><line x1="0" y1="1560" x2="1080" y2="1560"/></g>`;
  s += `<ellipse cx="540" cy="1250" rx="440" ry="62" fill="#4D3A92" stroke="${INK}" stroke-width="6"/>`;
  s += `<rect x="92" y="740" width="80" height="440" rx="34" fill="#A86A43" stroke="${INK}" stroke-width="9"/><rect x="112" y="772" width="40" height="360" rx="18" fill="#C1814F" opacity="0.6"/>`;
  s += `<rect x="176" y="1100" width="36" height="74" rx="8" fill="#6E3F27" stroke="${INK}" stroke-width="7"/><rect x="880" y="1100" width="36" height="74" rx="8" fill="#6E3F27" stroke="${INK}" stroke-width="7"/>`;
  s += `<rect x="150" y="1040" width="800" height="72" rx="16" fill="#8C5535" stroke="${INK}" stroke-width="9"/>`;
  s += `<rect x="150" y="982" width="800" height="74" rx="24" fill="#EEE9FF" stroke="${INK}" stroke-width="8"/>`;
  s += `<path d="M 160 955 C 150 905 190 890 260 892 C 340 894 372 905 372 950 C 372 995 340 1002 262 1000 C 190 998 168 995 160 955 Z" fill="#fff" stroke="${INK}" stroke-width="8"/>`;
  s += `<path d="M 200 920 Q 250 910 300 918" fill="none" stroke="#D8D0F5" stroke-width="6" stroke-linecap="round"/>`;
  s += `<rect x="918" y="910" width="66" height="270" rx="28" fill="#A86A43" stroke="${INK}" stroke-width="9"/>`;
  return s;
}

function bedroomFront(t, breath = 0) {
  const b = breath;
  let s = `<path d="M 405 1000 C 400 930 430 880 480 ${868 - b} C 560 ${850 - b} 640 ${872 - b} 720 900 C 800 925 880 935 922 940 L 922 1078 C 760 1092 560 1094 412 1080 Z" fill="#5B7CFA" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/>`;
  s += `<g fill="#fff" opacity="0.32">${[[520, 960], [600, 925], [680, 990], [760, 950], [840, 1000], [895, 965], [560, 1040], [720, 1050], [640, 905]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9"/>`).join('')}</g>`;
  s += `<path d="M 418 1062 C 560 1076 760 1074 916 1060" fill="none" stroke="#3F5ED8" stroke-width="6"/>`;
  s += `<path d="M 412 1080 L 405 1000 C 400 930 430 880 480 ${868 - b} C 492 ${866 - b} 504 ${866 - b} 514 ${869 - b} C 466 ${884 - b} 440 930 446 1000 L 450 1081 Z" fill="#fff" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`;
  return s;
}

function controlRoom(t, o = {}) {
  const { alarm = 0, screen = '', press = 0 } = o;
  let b = `<rect width="1080" height="1920" fill="url(#roomBg)"/><rect width="1080" height="1250" fill="url(#grid)" opacity="0.5"/>`;
  for (const px of [34, 976]) {
    b += `<rect x="${px}" y="430" width="70" height="330" rx="14" fill="#202C58" stroke="${INK}" stroke-width="7"/>`;
    for (let i = 0; i < 6; i++) {
      const on = Math.sin(t * (2.5 + i * 0.7) + px + i) > 0, col = ['#2EE6A6', '#FFD23F', '#FF5C8A'][i % 3];
      b += `<circle cx="${px + 35}" cy="${470 + i * 52}" r="13" fill="${on ? col : '#33406E'}" stroke="${INK}" stroke-width="4"/>`;
    }
  }
  if (alarm > 0) {
    for (const bx of [196, 884]) {
      const phi = (t * 300 + (bx > 500 ? 180 : 0)) * Math.PI / 180;
      for (const off of [0, Math.PI]) {
        const a = phi + off, w = 0.2;
        b += `<polygon points="${bx},322 ${bx + Math.cos(a - w) * 1100},${322 + Math.sin(a - w) * 1100} ${bx + Math.cos(a + w) * 1100},${322 + Math.sin(a + w) * 1100}" fill="#FF3B4E" opacity="${0.14 * alarm}"/>`;
      }
    }
  }
  b += card(130, 340, 820, 470, '#2A3358', { rx: 34, shadow: 12, sw: 10 });
  b += `<rect x="162" y="372" width="756" height="406" rx="18" fill="url(#screenGlow)"/>`;
  b += `<g clip-path="url(#screenClip)">${screen}<rect x="162" y="372" width="756" height="406" fill="url(#scan)" opacity="0.18"/></g>`;
  b += `<rect x="162" y="372" width="756" height="406" rx="18" fill="none" stroke="${INK}" stroke-width="7"/>`;
  for (const bx of [196, 884]) {
    const lit = alarm > 0 && Math.sin(t * 14) > -0.3;
    if (lit) b += `<circle cx="${bx}" cy="322" r="70" fill="#FF3B4E" opacity="0.35"/>`;
    b += `<path d="M ${bx - 34} 340 A 34 34 0 0 1 ${bx + 34} 340 Z" fill="${lit ? '#FF5A6A' : '#7A2A3A'}" stroke="${INK}" stroke-width="7"/>`;
    b += `<rect x="${bx - 46}" y="334" width="92" height="16" rx="6" fill="#3A4370" stroke="${INK}" stroke-width="6"/>`;
  }
  b += `<rect y="1250" width="1080" height="670" fill="#0B1029"/>`;
  let f = `<path d="M 70 1030 H 1010 L 1050 1076 H 30 Z" fill="#5C6EAB" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/>`;
  f += `<rect x="30" y="1076" width="1020" height="176" fill="#3C4C84" stroke="${INK}" stroke-width="9"/>`;
  for (let i = 0; i < 9; i++) {
    const on = Math.sin(t * 4 + i * 1.9) > 0, col = ['#2EE6A6', '#FFD23F', '#FF5C8A'][i % 3];
    f += `<circle cx="${110 + i * 62}" cy="1122" r="14" fill="${on ? col : '#2A3560'}" stroke="${INK}" stroke-width="5"/>`;
  }
  for (let i = 0; i < 4; i++) {
    const kx = 120 + i * 110, ky = 1196 + Math.sin(t * 1.5 + i) * 18;
    f += `<line x1="${kx}" y1="1170" x2="${kx}" y2="1226" stroke="${INK}" stroke-width="10" stroke-linecap="round"/><rect x="${kx - 22}" y="${ky - 11}" width="44" height="22" rx="6" fill="#E3E6F2" stroke="${INK}" stroke-width="5"/>`;
  }
  for (const [dx, dy] of [[680, 1170], [790, 1170]]) {
    const a = t * 1.7 + dx;
    f += `<circle cx="${dx}" cy="${dy}" r="38" fill="#E3E6F2" stroke="${INK}" stroke-width="7"/><line x1="${dx}" y1="${dy}" x2="${dx + Math.cos(a) * 26}" y2="${dy + Math.sin(a) * 26}" stroke="#FF3B4E" stroke-width="7" stroke-linecap="round"/>`;
  }
  const by = 998 + press * 13;
  let btn = `<rect x="792" y="1012" width="136" height="40" rx="10" fill="#2B2E45" stroke="${INK}" stroke-width="7"/>`;
  btn += `<rect x="806" y="${by}" width="108" height="${1024 - by}" fill="#B81C30" stroke="${INK}" stroke-width="6"/>`;
  btn += `<ellipse cx="860" cy="${by}" rx="54" ry="22" fill="#FF3B4E" stroke="${INK}" stroke-width="7"/><ellipse cx="844" cy="${by - 6}" rx="20" ry="7" fill="#fff" opacity="0.5"/>`;
  btn += txt(860, 1033, 'JOLT', { size: 22, fill: YELLOW, sw: 0, ls: 2 });
  let ov = '';
  if (alarm > 0) ov = `<rect width="1080" height="1920" fill="#FF1E3C" opacity="${alarm * (0.06 + 0.1 * (0.5 + 0.5 * Math.sin(t * 14)))}"/>`;
  return { back: b, front: f, button: btn, overlay: ov };
}

function skyFall(t, speed = 1) {
  let s = `<rect width="1080" height="1920" fill="url(#fallSky)"/>`;
  for (let i = 0; i < 70; i++) {
    const x = rnd(i) * 1080, y = wrap(rnd(i + 100) * 2200 - t * 300 * speed * (0.4 + rnd(i + 7)), 2200, 140);
    s += `<circle cx="${x}" cy="${y}" r="${1.5 + rnd(i + 3) * 3.5}" fill="#FFF7D6" opacity="${0.35 + 0.5 * rnd(i + 11)}"/>`;
  }
  for (let i = 0; i < 16; i++) {
    const x = 50 + rnd(i + 300) * 980, len = 160 + rnd(i + 400) * 260, y = wrap(rnd(i + 500) * 2500 - t * 2600 * speed, 2500, 400);
    s += `<line x1="${x}" y1="${y}" x2="${x}" y2="${y + len}" stroke="#fff" stroke-width="${3 + rnd(i) * 5}" stroke-linecap="round" opacity="${0.12 + rnd(i + 9) * 0.22}"/>`;
  }
  return s;
}

// ---------- Overlays: Säulen-Label, Untertitel, Übergang ----------
function pillarIcon(kind, cx, cy) {
  switch (kind) {
    case 'brain': return brain({ x: cx, y: cy + 2, s: 0.13, face: false, arms: false });
    case 'planet': return `<circle cx="${cx}" cy="${cy}" r="14" fill="#B9A8FF" stroke="${INK}" stroke-width="4"/><ellipse cx="${cx}" cy="${cy}" rx="24" ry="7" fill="none" stroke="${INK}" stroke-width="4" transform="rotate(-20 ${cx} ${cy})"/>`;
    case 'gear': return `<circle cx="${cx}" cy="${cy}" r="15" fill="none" stroke="${INK}" stroke-width="9" stroke-dasharray="6 5"/><circle cx="${cx}" cy="${cy}" r="11" fill="#FFC069" stroke="${INK}" stroke-width="4"/>`;
    case 'coin': return `<circle cx="${cx}" cy="${cy}" r="17" fill="#FFD23F" stroke="${INK}" stroke-width="4"/>` + txt(cx, cy + 1, '$', { size: 24, fill: INK, sw: 0 });
    case 'shield': return `<path d="M ${cx - 14} ${cy - 15} H ${cx + 14} V ${cy + 2} Q ${cx + 14} ${cy + 14} ${cx} ${cy + 19} Q ${cx - 14} ${cy + 14} ${cx - 14} ${cy + 2} Z" fill="#E0B25A" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M ${cx} ${cy - 10} V ${cy + 12}" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`;
    case 'scale': return `<path d="M ${cx} ${cy - 16} V ${cy + 14} M ${cx - 18} ${cy - 10} H ${cx + 18} M ${cx - 10} ${cy + 16} H ${cx + 10}" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><path d="M ${cx - 24} ${cy + 2} Q ${cx - 18} ${cy + 10} ${cx - 12} ${cy + 2} Z M ${cx + 12} ${cy + 2} Q ${cx + 18} ${cy + 10} ${cx + 24} ${cy + 2} Z" fill="${INK}"/>`;
  }
  return '';
}
function pillHeader(P) {
  const label = tr(P.label, P.de || P.label);
  MC.font = '700 38px Fredoka';
  const tw = MC.measureText(label).width + label.length * 2, w = tw + 120, h = 70, x = 540 - w / 2, y = 205;
  return card(x, y, w, h, P.color, { rx: 35, shadow: 7, sw: 7 }) +
    `<circle cx="${x + 42}" cy="${y + 35}" r="25" fill="#fff" stroke="${INK}" stroke-width="5"/>` + pillarIcon(P.icon, x + 42, y + 35) +
    txt(x + 84 + tw / 2, y + 37, label, { size: 38, fill: '#fff', sw: 7, ls: 2 });
}

function parseWords(str) {
  const out = []; let emph = false;
  for (let w of str.split(/\s+/).filter(Boolean)) {
    let e = emph;
    if (w.startsWith('*')) { e = true; emph = true; w = w.slice(1); }
    if (w.includes('*')) { w = w.replace(/\*/g, ''); emph = false; }
    out.push({ w, e });
  }
  return out;
}
// Serif-Untertitel im Stil der Referenz (weiße Serifenschrift, Schlüsselwort rot), SPEC.captionStyle === 'serif'
function captionSerifSVG(str, k) {
  const size = 62, lh = 84, maxW = 800, CY = 1300;
  MC.font = `400 ${size}px LibreBaskerville`;
  const words = parseWords(str), space = MC.measureText(' ').width;
  const lines = [[]]; let lw = 0;
  for (const wd of words) {
    wd.width = MC.measureText(wd.w).width;
    const cur = lines[lines.length - 1], add = (cur.length ? space : 0) + wd.width;
    if (lw + add > maxW && cur.length) { lines.push([wd]); lw = wd.width; } else { cur.push(wd); lw += add; }
  }
  const cy0 = CY - (lines.length - 1) * lh / 2;
  let s = '';
  lines.forEach((ln, li) => {
    const total = ln.reduce((a, w) => a + w.width, 0) + space * (ln.length - 1);
    let x = 500 - total / 2; const y = cy0 + li * lh;
    for (const wd of ln) {
      s += txt(x + wd.width / 2, y, wd.w, { size, family: 'LibreBaskerville', weight: 400, fill: wd.e ? '#FF4A3D' : '#fff', stroke: 'rgba(0,0,0,0.72)', sw: 11 });
      x += wd.width + space;
    }
  });
  return `<g opacity="${clamp(k * 3)}" transform="translate(0 ${(1 - ease.out(k)) * 14})">${s}</g>`;
}
// Toon-Untertitel im Stil der Referenz (dicke weiße Schrift mit schwarzem Rand, Schlüsselwort rot), SPEC.captionStyle === 'toon'
function captionToonSVG(str, k) {
  const size = 84, lh = 104, maxW = 940, CY = 1355;
  MC.font = `900 ${size}px Montserrat`;
  const words = parseWords(str), space = MC.measureText(' ').width;
  const lines = [[]]; let lw = 0;
  for (const wd of words) {
    wd.width = MC.measureText(wd.w).width;
    const cur = lines[lines.length - 1], add = (cur.length ? space : 0) + wd.width;
    if (lw + add > maxW && cur.length) { lines.push([wd]); lw = wd.width; } else { cur.push(wd); lw += add; }
  }
  const cy0 = CY - (lines.length - 1) * lh / 2;
  let s = '';
  lines.forEach((ln, li) => {
    const total = ln.reduce((a, w) => a + w.width, 0) + space * (ln.length - 1);
    let x = 540 - total / 2; const y = cy0 + li * lh;
    for (const wd of ln) {
      const cx = x + wd.width / 2;
      s += txt(cx, y + 6, wd.w, { size, family: 'Montserrat', weight: 900, fill: '#000', stroke: '#000', sw: 22, op: 0.35 });
      s += txt(cx, y, wd.w, { size, family: 'Montserrat', weight: 900, fill: wd.e ? '#FF2E2E' : '#fff', stroke: '#000', sw: 17 });
      x += wd.width + space;
    }
  });
  const sc = 0.82 + 0.18 * ease.back(k);
  return `<g opacity="${clamp(k * 4)}" transform="translate(540 ${CY}) scale(${sc}) translate(-540 ${-CY})">${s}</g>`;
}
// Kasten-Untertitel für die Schach-Erklärvideos (Wunsch des Nutzers 2026-12-13, SPEC.captionStyle === 'box'): jedes Wort in einem eigenen schwarzen Kasten,
// weiße fette Schrift, oben im Bild. Schlüsselwörter farbig: *wort* gold (auch über mehrere Wörter bis zum nächsten *), #wort orange, +wort grün.
function captionBoxSVG(str, k) {
  const size = 78, boxH = 112, gap = 12, padX = 20, maxW = 980, CY = 330;
  MC.font = `800 ${size}px Montserrat`;
  let emph = false; const words = [];
  for (let w of str.split(/\s+/).filter(Boolean)) {
    let tone = emph ? 'gold' : '';
    if (w.startsWith('*')) { tone = 'gold'; emph = true; w = w.slice(1); }
    if (w.includes('*')) { w = w.replace(/\*/g, ''); emph = false; }
    if (w.startsWith('#')) { tone = 'orange'; w = w.slice(1); } else if (w.startsWith('+')) { tone = 'green'; w = w.slice(1); }
    words.push({ w, tone, width: MC.measureText(w).width + padX * 2 });
  }
  const lines = [[]]; let lw = 0;
  for (const wd of words) {
    const cur = lines[lines.length - 1], add = (cur.length ? gap : 0) + wd.width;
    if (lw + add > maxW && cur.length) { lines.push([wd]); lw = wd.width; } else { cur.push(wd); lw += add; }
  }
  const lh = boxH + 14, cy0 = CY - (lines.length - 1) * lh / 2, FILL = { '': '#0b0b0d', gold: '#D8A32E', orange: '#C8613A', green: '#8E9F72' };
  let s = '';
  lines.forEach((ln, li) => {
    const total = ln.reduce((a, w) => a + w.width, 0) + gap * (ln.length - 1);
    let x = 540 - total / 2; const y = cy0 + li * lh;
    for (const wd of ln) {
      s += `<rect x="${x.toFixed(1)}" y="${(y - boxH / 2).toFixed(1)}" width="${wd.width.toFixed(1)}" height="${boxH}" rx="9" fill="${FILL[wd.tone]}"/>`;
      s += txt(x + wd.width / 2, y + 4, wd.w, { size, family: 'Montserrat', weight: 800, fill: wd.tone ? '#0b0b0d' : '#fff', sw: 0 });
      x += wd.width + gap;
    }
  });
  const sc = 0.9 + 0.1 * ease.back(k);
  return `<g opacity="${clamp(k * 5)}" transform="translate(540 ${CY}) scale(${sc}) translate(-540 ${-CY})">${s}</g>`;
}
function captionSVG(str, k, active, P) {
  if (SPEC.captionStyle === 'box') return captionBoxSVG(str, k);
  if (SPEC.captionStyle === 'serif') return captionSerifSVG(str, k);
  if (SPEC.captionStyle === 'toon') return captionToonSVG(str, k);
  const size = 74, lh = 94, maxW = 920, CY = 1390;
  MC.font = `700 ${size}px Fredoka`;
  const words = parseWords(str), space = MC.measureText(' ').width;
  const lines = [[]]; let lw = 0;
  for (const wd of words) {
    wd.width = MC.measureText(wd.w).width;
    const cur = lines[lines.length - 1], add = (cur.length ? space : 0) + wd.width;
    if (lw + add > maxW && cur.length) { lines.push([wd]); lw = wd.width; } else { cur.push(wd); lw += add; }
  }
  const cy0 = CY - (lines.length - 1) * lh / 2;
  let s = '', idx = 0;
  lines.forEach((ln, li) => {
    const total = ln.reduce((a, w) => a + w.width, 0) + space * (ln.length - 1);
    let x = 540 - total / 2; const y = cy0 + li * lh;
    for (const wd of ln) {
      const cx = x + wd.width / 2;
      if (idx === active) s += `<rect x="${x - 14}" y="${y - 50}" width="${wd.width + 28}" height="98" rx="22" fill="${P.color}" stroke="${INK}" stroke-width="7"/>`;
      s += txt(cx, y + 7, wd.w, { size, fill: INK, sw: 16 });
      s += txt(cx, y, wd.w, { size, fill: wd.e ? YELLOW : '#fff', sw: 15 });
      x += wd.width + space; idx++;
    }
  });
  const sc = 0.78 + 0.22 * ease.back(k);
  return `<g opacity="${clamp(k * 3)}" transform="translate(540 ${CY}) scale(${sc}) translate(-540 ${-CY})">${s}</g>`;
}
function captionLayer(sc, lt, P) {
  const chunks = sc.cap || [];
  if (!chunks.length) return '';
  const counts = chunks.map(c => parseWords(c).length), tot = counts.reduce((a, b) => a + b, 0);
  const starts = sc.capT || (() => { let a = 0; return counts.map(c => { const s0 = a; a += sc.dur * c / tot; return s0; }); })();
  let i = 0; while (i + 1 < chunks.length && lt >= starts[i + 1]) i++;
  const d = (i + 1 < chunks.length ? starts[i + 1] : sc.dur) - starts[i], l = lt - starts[i];
  const active = Math.min(counts[i] - 1, Math.floor(clamp((l - 0.06) / (d * 0.88)) * counts[i]));
  return captionSVG(chunks[i], prog(l, 0, 0.28), active, P);
}

function irisLayer(t, P) {
  for (const sc of SPEC.scenes) {
    if (sc.trans === 'flash' && sc.start > 0) {
      const b = sc.start;
      if (t >= b - 0.12 && t < b + 0.35) {
        const k = t < b ? prog(t, b - 0.12, 0.12) : 1 - prog(t, b, 0.35);
        return `<rect x="-20" y="-20" width="1120" height="1960" fill="${sc.transColor || '#fff'}" opacity="${k}"/>`;
      }
      continue;
    }
    if (sc.trans !== 'iris' || sc.start === 0) continue;
    const b = sc.start, R = 1180;
    if (t >= b - 0.24 && t < b) {
      const r = R * ease.in(prog(t, b - 0.24, 0.24));
      return `<circle cx="540" cy="960" r="${r + 10}" fill="${INK}"/><circle cx="540" cy="960" r="${r}" fill="${P.color}"/>`;
    }
    if (t >= b && t < b + 0.28) {
      const r = R * ease.out(prog(t, b, 0.28));
      return `<path fill-rule="evenodd" fill="${P.color}" d="M -20 -20 H 1100 V 1940 H -20 Z M ${540 - r} 960 a ${r} ${r} 0 1 0 ${2 * r} 0 a ${r} ${r} 0 1 0 ${-2 * r} 0 Z"/>` +
        `<circle cx="540" cy="960" r="${r}" fill="none" stroke="${INK}" stroke-width="12"/>`;
    }
  }
  return '';
}

// ---------- Video-Steuerung ----------
let SPEC = null;
// Soundeffekte, deren erstes Argument eine Dauer ist (werden bei angepassten Szenenlängen mitskaliert)
const DUR_ARG0 = ['wind', 'alarm', 'whistle', 'down', 'riser', 'crumble', 'rewind', 'ticks', 'ticktock', 'crickets', 'pad', 'drone', 'flaps', 'bubbles', 'fountain', 'gust', 'squeaks'];
function VIDEO(spec) {
  SPEC = spec;
  const N = window.NARRATION;
  let remap = t => t, localK = () => 1;
  if (N && N.sceneDur && N.sceneDur.length === spec.scenes.length) {
    // Szenenlängen nach der Erzählerstimme. Zeitachse jeder Szene stückweise linear: jeder Satzanfang (capT)
    // landet genau auf dem gesprochenen Satzanfang, dazwischen wird gleichmäßig gestreckt/gestaucht.
    let a = 0, b = 0;
    const orig = spec.scenes.map(s => { const o = { start: a, dur: s.dur }; a += s.dur; return o; });
    const neu = N.sceneDur.map(d => { const o = { start: b, dur: d }; b += d; return o; });
    const C = N.captions || [], nChunks = spec.scenes.reduce((n, s) => n + (s.cap || []).length, 0);
    const pwl = (P, x) => {   // stückweise linear, außerhalb mit der Randsteigung weiter
      let j = 1; while (j < P.length - 1 && x > P[j][0]) j++;
      const [x0, y0] = P[j - 1], [x1, y1] = P[j];
      return y0 + (x - x0) * (y1 - y0) / (x1 - x0);
    };
    let ci = 0;
    spec.scenes.forEach((s, i) => {
      const D = orig[i].dur, D2 = neu[i].dur, P = [[0, 0]];
      if (C.length === nChunks && s.capT && s.cap) s.cap.forEach((_, j) => {
        const x = s.capT[j], y = C[ci + j].start - neu[i].start, [px, py] = P[P.length - 1];
        if (x > px + 0.05 && y > py + 0.05 && x < D - 0.1 && y < D2 - 0.1) P.push([x, y]);
      });
      ci += (s.cap || []).length;
      P.push([D, D2]);
      const Q = P.map(([x, y]) => [y, x]);
      s.k = D / D2; s.dur = D2;
      s.fwd = x => pwl(P, x); s.inv = y => pwl(Q, y);
    });
    const idx = t => { for (let j = 0; j < orig.length; j++) if (t < orig[j].start + orig[j].dur) return j; return orig.length - 1; };
    remap = t => { const i = idx(t); return neu[i].start + spec.scenes[i].fwd(t - orig[i].start); };
    localK = t => spec.scenes[idx(t)].k;
    for (const s of spec.scenes) {
      for (const fn of ['draw', 'camera', 'fx']) if (s[fn]) { const f = s[fn]; s[fn] = (lt, t, sc) => f.call(s, s.inv(lt), t, sc); }
      if (s.shake) s.shake = s.shake.map(([x, d, amp]) => [s.fwd(x), s.fwd(x + d) - s.fwd(x), amp]);
      if (s.capT) s.capT = s.capT.map(x => s.fwd(x));
    }
  }
  const scaleArgs = (type, args, k) => {
    const a = args.slice();
    if (k !== 1 && DUR_ARG0.includes(type) && typeof a[0] === 'number') a[0] /= k;
    if (k !== 1 && type === 'bass' && a[1] > 1) a[1] /= k;
    return a;
  };
  let acc = 0;
  spec.sfxEvents = [];
  for (const sc of spec.scenes) {
    sc.start = acc; acc += sc.dur;
    const k = sc.k || 1;
    if (sc.trans === 'iris' && sc.start > 0) spec.sfxEvents.push({ type: 'whoosh', t: sc.start - 0.24, args: [] });
    for (const [type, at, ...args] of (sc.sfx || [])) spec.sfxEvents.push({ type, t: sc.start + (sc.fwd ? sc.fwd(at) : at), args: scaleArgs(type, args, k) });
  }
  for (const [type, at, ...args] of (spec.globalSfx || [])) spec.sfxEvents.push({ type, t: remap(at), args: scaleArgs(type, args, localK(at)) });
  // Musik nach den fertigen Szenengrenzen: spec.music(sceneAt), sceneAt(szene, sekunde) = Zeitpunkt im Video (Tempo bleibt gleich)
  const sceneAt = (i, lt = 0) => i >= spec.scenes.length ? acc : spec.scenes[i].start + (spec.scenes[i].fwd ? spec.scenes[i].fwd(lt) : lt);
  for (const [type, t0, ...args] of (spec.music ? spec.music(sceneAt) : [])) spec.sfxEvents.push({ type, t: t0, args });
  if (spec.mute) spec.mix = Object.assign({}, spec.mix || {}, { mute: spec.mute(sceneAt) });   // harte Stille (Sekundenfenster), z. B. der Bruch bei 40 s
  spec.total = Math.round(acc * 1000) / 1000;
}

// Untertitel nach echten Wortzeiten der Erzählerstimme (window.NARRATION.captions)
function captionLayerNarr(t, P) {
  const C = window.NARRATION.captions;
  let i = -1;
  for (let j = 0; j < C.length; j++) if (t >= C[j].start - 0.06) i = j;
  if (i < 0 || t > C[i].end) return '';
  const c = C[i];
  let active = 0;
  c.words.forEach((w, k) => { if (t >= w - 0.04) active = k; });
  return captionSVG(c.text, prog(t - (c.start - 0.06), 0, 0.22), active, P);
}

// Sprechertext mit Zeitmarken (für ElevenLabs)
function narrationScript() {
  const lines = [];
  for (const sc of SPEC.scenes) {
    const chunks = sc.cap || [];
    if (!chunks.length) continue;
    const counts = chunks.map(c => parseWords(c).length), tot = counts.reduce((a, b) => a + b, 0);
    let a = 0;
    const starts = sc.capT || counts.map(c => { const s0 = a; a += sc.dur * c / tot; return s0; });
    chunks.forEach((c, i) => {
      const ts = sc.start + starts[i], m = Math.floor(ts / 60), s = (ts % 60).toFixed(1).padStart(4, '0');
      lines.push(`[${m}:${s}] ${c.replace(/\*/g, '')}`);
    });
  }
  return lines.join('\n');
}
window.renderFrame = function (t) {
  const P = PILLARS[SPEC.pillar];
  let sc = SPEC.scenes[SPEC.scenes.length - 1];
  for (const s of SPEC.scenes) if (t < s.start + s.dur) { sc = s; break; }
  const lt = t - sc.start;
  let cx = 540, cy = 960, z = 1 + (sc.zoom ?? 0.035) * lt / sc.dur, r = 0;
  if (sc.camera) { const c = sc.camera(lt, t); cx = c.x ?? 540; cy = c.y ?? 960; z = c.z ?? 1; r = c.r ?? 0; }
  let shx = 0, shy = 0;
  for (const [a, d, amp] of (sc.shake || [])) {
    if (lt >= a && lt < a + d) { const k = 1 - (lt - a) / d; shx += Math.sin(t * 91) * amp * k; shy += Math.cos(t * 77) * amp * k; }
  }
  let svg = DEFS;
  svg += `<g transform="translate(${540 + shx} ${960 + shy}) rotate(${r}) scale(${z}) translate(${-cx} ${-cy})">${sc.draw(lt, t, sc)}</g>`;
  if (sc.fx) svg += sc.fx(lt, t, sc);
  svg += window.NARRATION && window.NARRATION.captions ? captionLayerNarr(t, P) : captionLayer(sc, lt, P);
  svg += irisLayer(t, P);
  if (!SPEC.noPill) svg += pillHeader(P);
  document.getElementById('stage').innerHTML = svg;
};
