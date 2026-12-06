// =====================================================================
//  Dubai-Paket: Huhn (Ego-Perspektive + Figur), Burj Khalifa, Downtown von oben,
//  Brunnen, Freiheitsstatue, Fallschirmspringer, Spiel-HUD
// =====================================================================
const DBC = {
  sky: ['#272866', '#3A3482', '#5A4295', '#86509C', '#B95C96', '#E46E86', '#FF8F7C', '#FFB27E', '#FFD08F'],
  sun: '#FFE9A8', sea: '#3F7FC6', seaLight: '#78ADE3', sand: '#E4C394', sandDark: '#CFA572', road: '#C8B597', plaza: '#EFE3CB',
  roof: ['#F3E9D7', '#E6D6BD', '#D9C6AA', '#CBD8E4', '#F4DCBC', '#EACBAA', '#DDE3E8'], face: ['#C9B595', '#B9A385', '#A9B8C8', '#C4A98C'],
  glass: '#8FC1E3', glassDark: '#5E92C2', steel: '#DCE4EE', lake: '#3E8ED2', lakeLight: '#79B9EA', green: '#86BE7E', palm: '#4E9A55',
  feather: '#FFFDF6', featherShade: '#E6DCCB', beak: '#FFB22E', beakDark: '#E3870E', comb: '#E8343F', leg: '#FFB22E',
};

// ---------- Blick nach vorn: Himmel, Meer mit Palm-Insel, Stadt in Perspektive ----------
const DB_BUILD = (() => {
  const B = [];
  for (let i = 0; i < 260; i++) {
    const z = 260 + Math.pow(rnd(i * 3 + 1), 1.6) * 4300, x = (rnd(i * 3 + 2) * 2 - 1) * z * 1.05;
    const tall = rnd(i * 7 + 5) > 0.9, w = 30 + rnd(i * 5) * 70;
    B.push({ x, z, w, d: w * (0.7 + rnd(i) * 0.6), h: tall ? 140 + rnd(i * 11) * 220 : 12 + rnd(i * 13) * 70, c: i % DBC.roof.length, f: i % DBC.face.length });
  }
  // Hochhausreihe an der Sheikh Zayed Road (rechts, Richtung Horizont)
  for (let i = 0; i < 26; i++) { const z = 700 + i * 150; B.push({ x: 420 + z * 0.32 + (i % 2) * 90, z, w: 45 + rnd(i + 400) * 35, d: 45, h: 150 + rnd(i + 410) * 230, c: 3, f: 2 }); }
  return B.sort((a, b) => b.z - a.z);
})();

function dubaiForward(t, o = {}) {
  const { hz = 760, h = 1, sunX = 760, clear = 0, lake = false } = o;
  const f = 900, H = 25 + 530 * h, gy = z => hz + f * H / z, gx = (x, z) => 540 + f * x / z;
  let s = '';
  const top = -800, bh = (hz + 30 - top) / DBC.sky.length;
  DBC.sky.forEach((c, i) => { s += `<rect x="-700" y="${top + i * bh}" width="2480" height="${bh + 2}" fill="${c}"/>`; });
  for (let i = 0; i < 30; i++) s += `<circle cx="${-500 + rnd(i + 7) * 2080}" cy="${top + rnd(i + 70) * (hz - top) * 0.45}" r="${1.5 + rnd(i) * 2.5}" fill="#FFF6D0" opacity="${0.35 + 0.35 * Math.sin(t * 2 + i)}"/>`;
  s += `<circle cx="${sunX}" cy="${hz - 18}" r="210" fill="${DBC.sun}" opacity="0.16"/><circle cx="${sunX}" cy="${hz - 18}" r="150" fill="${DBC.sun}" opacity="0.2"/>`;
  s += `<circle cx="${sunX}" cy="${hz - 18}" r="104" fill="${DBC.sun}" stroke="${LN}" stroke-width="6"/>`;
  for (let i = 0; i < 5; i++) {
    const cx = wrap(-200 + i * 420 + t * 12, 2200, 500), cy = hz - 150 - (i % 3) * 140;
    s += `<rect x="${cx}" y="${cy}" width="${220 + (i % 2) * 140}" height="26" rx="13" fill="#FFC7A0" opacity="0.55"/>`;
  }
  // Meer bis zur Küste
  const coast = gy(4600);
  s += `<rect x="-700" y="${hz - 2}" width="2480" height="${coast - hz + 6}" fill="${DBC.sea}"/>`;
  for (let i = 0; i < 7; i++) { const y = hz + 4 + i * (coast - hz) / 7; s += `<rect x="${-300 + rnd(i) * 900}" y="${y}" width="${200 + rnd(i + 5) * 500}" height="3" rx="2" fill="${DBC.seaLight}" opacity="0.7"/>`; }
  s += `<path d="M ${sunX - 70} ${hz + 6} H ${sunX + 70} M ${sunX - 45} ${hz + 18} H ${sunX + 45} M ${sunX - 25} ${hz + 30} H ${sunX + 25}" stroke="${DBC.sun}" stroke-width="5" stroke-linecap="round" opacity="0.8"/>`;
  // Palm-Insel (weit weg, flach)
  const px = gx(-2600, 12000), py = gy(12000) + 6, pw = 230, ph = Math.max(10, (coast - hz) * 0.55);
  let palm = `<path d="M ${px - pw * 0.55} ${py} Q ${px} ${py + ph * 1.5} ${px + pw * 0.55} ${py}" fill="none" stroke="${DBC.sand}" stroke-width="7"/>`;
  palm += `<path d="M ${px} ${py + ph * 0.9} V ${py - ph * 0.2}" stroke="${DBC.sand}" stroke-width="8"/>`;
  for (let i = -3; i <= 3; i++) palm += `<path d="M ${px} ${py + ph * 0.1 - Math.abs(i) * 2} L ${px + i * pw * 0.12} ${py - ph * 0.3}" stroke="${DBC.sand}" stroke-width="5" stroke-linecap="round"/>`;
  s += palm;
  // Land
  s += `<rect x="-700" y="${coast}" width="2480" height="${2700 - coast}" fill="${DBC.sand}"/>`;
  s += `<path d="M -700 ${coast} ${Array.from({ length: 24 }, (_, i) => `L ${-700 + i * 110} ${coast + Math.sin(i * 1.7) * 3}`).join(' ')} L 1780 ${coast}" fill="none" stroke="#F6E3BE" stroke-width="5"/>`;
  // Straßen in Perspektive
  for (let i = -6; i <= 6; i++) { const x = i * 500; s += `<path d="M ${gx(x, 260)} ${gy(260)} L ${gx(x, 4600)} ${coast}" stroke="${DBC.road}" stroke-width="${Math.abs(i) === 1 ? 10 : 5}"/>`; }
  for (const z of [400, 650, 1000, 1500, 2300, 3400]) s += `<rect x="-700" y="${gy(z) - 2}" width="2480" height="${Math.max(2, 9 * 400 / z)}" fill="${DBC.road}"/>`;
  // Burj Lake vor dir (Gleitflug-Ziel)
  if (lake) {
    const P2 = ([x, z]) => `${gx(x, z)} ${gy(z)}`;
    s += `<path d="M ${DB_FLAKE.map(P2).join(' L ')} Z" fill="${DBC.plaza}"/>`;
    s += `<path d="M ${DB_FLAKE.map(([x, z]) => [x * 0.86, 280 + (z - 280) * 0.86]).map(P2).join(' L ')} Z" fill="${DBC.lake}" stroke="#F4EAD6" stroke-width="8"/>`;
    for (let i = 0; i < 9; i++) { const z = 330 + i * 30, x = -200 + rnd(i + 90) * 400; s += `<rect x="${gx(x, z)}" y="${gy(z)}" width="${f * 60 / z}" height="3" fill="${DBC.lakeLight}"/>`; }
    for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2, x = Math.cos(a) * 520, z = 450 + Math.sin(a) * 210, r = Math.max(2, f * 6 / z); s += `<circle cx="${gx(x, z)}" cy="${gy(z) - r}" r="${r}" fill="${DBC.palm}" stroke="${LN}" stroke-width="2"/>`; }
  }
  // Gebäude (hinten nach vorn)
  for (const b of DB_BUILD) {
    if (b.z < Math.max(230, clear) || (lake && b.z < 720 && Math.abs(b.x) < 640)) continue;
    const y0 = gy(b.z), x0 = gx(b.x, b.z), w = f * b.w / b.z, hh = f * b.h / b.z, dd = Math.max(1.5, f * H * b.d / (b.z * b.z));
    if (x0 < -150 || x0 > 1230 || y0 > 2300) continue;
    s += `<rect x="${x0 - w / 2}" y="${y0 - hh}" width="${w}" height="${hh}" fill="${DBC.face[b.f]}"/>`;
    s += `<rect x="${x0 - w / 2}" y="${y0 - hh - dd}" width="${w}" height="${dd}" fill="${DBC.roof[b.c]}"/>`;
    if (hh > 70 && w > 26) for (let yy = y0 - hh + 10; yy < y0 - 12; yy += Math.max(14, hh / 14)) s += `<rect x="${x0 - w / 2 + 5}" y="${yy}" width="${w - 10}" height="${Math.max(3, hh / 60)}" fill="${DBC.glassDark}" opacity="0.45"/>`;
    if (w > 18) s += `<rect x="${x0 - w / 2}" y="${y0 - hh - dd}" width="${w}" height="${hh + dd}" fill="none" stroke="${LN}" stroke-width="${Math.min(4, w / 12)}" opacity="0.55"/>`;
  }
  // Dunst am Horizont
  s += `<rect x="-700" y="${hz - 70}" width="2480" height="110" fill="#FFC9A0" opacity="0.22"/><rect x="-700" y="${hz - 30}" width="2480" height="70" fill="#FFC9A0" opacity="0.2"/>`;
  return s;
}

const DB_FLAKE = [[-430, 300], [-200, 262], [150, 255], [430, 292], [540, 420], [390, 570], [0, 610], [-390, 570], [-540, 430]];
// Glasfassade am Bildrand, scrollt beim Fallen nach oben
function facadeStrip(scroll, side = -1, w = 170) {
  const x0 = side < 0 ? -400 : 1080 - w, x1 = side < 0 ? w : 1480;
  let s = `<rect x="${x0}" y="-700" width="${x1 - x0}" height="3300" fill="${DBC.glass}"/>`;
  for (let i = 0; i < 40; i++) { const y = wrap(i * 82 - scroll, 3280, 700); s += `<rect x="${x0}" y="${y}" width="${x1 - x0}" height="10" fill="${DBC.glassDark}"/>`; }
  for (let i = 0; i < 6; i++) { const y = wrap(i * 560 - scroll * 1.0 + 200, 3360, 700); s += `<path d="M ${x0} ${y} L ${x1} ${y - 160} L ${x1} ${y - 70} L ${x0} ${y + 90} Z" fill="#fff" opacity="0.22"/>`; }
  for (let x = x0 + 40; x < x1; x += 55) s += `<rect x="${x}" y="-700" width="5" height="3300" fill="${DBC.glassDark}" opacity="0.6"/>`;
  const edge = side < 0 ? x1 : x0;
  return s + `<rect x="${edge - 7}" y="-700" width="14" height="3300" fill="${DBC.steel}" stroke="${LN}" stroke-width="5"/>`;
}

// ---------- Blick senkrecht nach unten: Downtown Dubai als Karte (Meter), Turm als perspektivischer Schacht ----------
// erst beim ersten Gebrauch bauen (LN usw. kommen aus flat.js, das nach dieser Datei geladen wird)
let DB_MAP_ = null;
const dbMap = () => DB_MAP_ || (DB_MAP_ = (() => {
  let m = `<rect x="-4000" y="-4000" width="8000" height="8000" fill="${DBC.sand}"/>`;
  // Stadtblöcke mit Dächern
  for (let gx = -2400; gx < 2400; gx += 170) for (let gy = -2400; gy < 2400; gy += 170) {
    const dc = Math.hypot(gx + 85, gy + 85);
    if (dc < 640) continue;
    const i = (gx + 3000) * 7 + gy;
    m += `<rect x="${gx}" y="${gy}" width="150" height="150" fill="#D8BE93"/>`;
    const n = 1 + Math.floor(rnd(i) * 3);
    for (let k = 0; k < n; k++) {
      const w = 40 + rnd(i + k * 3) * 70, h = 40 + rnd(i + k * 5) * 70, x = gx + 6 + rnd(i + k * 7) * (144 - w), y = gy + 6 + rnd(i + k * 11) * (144 - h);
      m += `<rect x="${x + 7}" y="${y + 7}" width="${w}" height="${h}" fill="#B9996D"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${DBC.roof[(k + Math.floor(rnd(i) * 7)) % DBC.roof.length]}" stroke="${LN}" stroke-width="2.5"/>`;
    }
  }
  // Ringstraße, Sheikh Zayed Road
  m += `<ellipse cx="60" cy="40" rx="610" ry="560" fill="none" stroke="${DBC.road}" stroke-width="34"/><ellipse cx="60" cy="40" rx="610" ry="560" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="14 18"/>`;
  m += `<path d="M -3000 -980 L 3000 -560" stroke="#B5A285" stroke-width="80"/><path d="M -3000 -980 L 3000 -560" stroke="#fff" stroke-width="2.5" stroke-dasharray="18 22"/>`;
  // Platz, Gärten, Dubai Mall
  m += `<ellipse cx="60" cy="40" rx="590" ry="540" fill="${DBC.plaza}"/>`;
  m += `<path d="M -420 -260 Q -300 -420 -80 -380 L -60 -160 Q -260 -120 -420 -260 Z" fill="${DBC.green}" stroke="${LN}" stroke-width="3"/>`;
  m += `<path d="M -460 120 Q -380 360 -140 420 L -60 260 Q -260 220 -330 90 Z" fill="${DBC.green}" stroke="${LN}" stroke-width="3"/>`;
  m += `<rect x="330" y="-120" width="300" height="260" rx="30" fill="#E2DACB" stroke="${LN}" stroke-width="4"/>`;
  for (let i = 0; i < 4; i++) m += `<rect x="${360 + i * 66}" y="-80" width="40" height="180" rx="10" fill="#BFD7EA" stroke="${LN}" stroke-width="2.5"/>`;
  // Burj Lake mit Promenade
  const lake = 'M -250 190 C -200 120 40 140 140 170 C 300 210 470 200 520 280 C 560 360 420 430 250 410 C 100 395 -60 420 -180 380 C -300 340 -320 250 -250 190 Z';
  m += `<path d="${lake}" fill="${DBC.lake}" stroke="#F4EAD6" stroke-width="16"/><path d="${lake}" fill="none" stroke="${LN}" stroke-width="3"/>`;
  for (let i = 0; i < 10; i++) m += `<path d="M ${-150 + i * 60} ${250 + (i % 3) * 40} h 40" stroke="${DBC.lakeLight}" stroke-width="5" stroke-linecap="round"/>`;
  // Palmen an der Promenade
  for (let i = 0; i < 44; i++) {
    const a = i / 44 * Math.PI * 2, x = 140 + Math.cos(a) * 430, y = 290 + Math.sin(a) * 168;
    m += `<circle cx="${x}" cy="${y}" r="5" fill="${DBC.palm}" stroke="${LN}" stroke-width="1.5"/>`;
  }
  for (const [x, y] of DB_JETS) m += `<circle cx="${x}" cy="${y}" r="2.2" fill="#E6F6FF"/>`;
  // Sockel des Turms
  m += `<circle cx="0" cy="0" r="105" fill="#E9E2D6" stroke="${LN}" stroke-width="4"/>`;
  return m;
})());
// Brunnendüsen im See (Kartenkoordinaten) und Turm-Querschnitt (Y-Form) je Höhe
const DB_JETS = Array.from({ length: 22 }, (_, i) => { const a = Math.PI * (0.15 + 0.7 * i / 21); return [140 + Math.cos(a) * 260 - 60, 300 - Math.sin(a) * 70 + 20]; });
function towerSlice(z) { return { L: 10 + 68 * Math.pow(1 - z / 828, 1.25), w: 22 * (1 - z / 1300) }; }

function dubaiDown(t, o = {}) {
  const { H = 555, px = 70, py = 70, nx = 560, ny = 980, jets = 0 } = o;
  const f = 900, k = f / H;
  let s = `<g transform="translate(${nx} ${ny}) scale(${k}) translate(${-px} ${-py})">${dbMap()}`;
  if (jets > 0) for (const [x, y] of DB_JETS) {   // Fontänen von oben: Gischt-Kranz mit Tropfen
    const r = (5 + 4 * jets * (0.6 + 0.4 * Math.sin(t * 5 + x)));
    s += `<circle cx="${x}" cy="${y}" r="${r * 1.6}" fill="#fff" opacity="0.35"/><circle cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity="0.85" stroke="${DBC.lakeLight}" stroke-width="1.5"/>`;
    for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2 + t * 2 + x, d = r * (1.9 + 0.5 * Math.sin(t * 7 + i)); s += `<circle cx="${x + Math.cos(a) * d}" cy="${y + Math.sin(a) * d}" r="${r * 0.22}" fill="#fff"/>`; }
  }
  s += `</g>`;
  // Turm: Querschnitte von unten (weit weg) bis knapp unter dem Huhn (nah). Erst alle Umrisse, dann Flächen -> glatte Silhouette
  const zTop = Math.max(0, H - 6), sl = [];
  for (let j = 0; j <= 56; j++) {
    const z = zTop * Math.pow(j / 56, 0.6), d = H - z;
    if (d < 4) continue;
    const sc = f / d, cx = nx + (0 - px) * sc, cy = ny + (0 - py) * sc, T = towerSlice(z), lw = T.w * sc;
    if (lw > 5000) continue;
    const wing = [-90, 30, 150].map(a => { const r = a * Math.PI / 180; return `M ${cx} ${cy} L ${cx + Math.cos(r) * T.L * sc} ${cy + Math.sin(r) * T.L * sc}`; });
    sl.push({ wing, lw, ring: j % 4 === 0 });
  }
  const st = (d, w, c) => `<path d="${d}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none"/>`;
  const SH = ['#A6D0EE', '#7DB0DC', '#93C2E7'];   // drei Flügel, unterschiedlich beleuchtet
  s += sl.map(q => q.wing.map(d => st(d, q.lw + 12, LN)).join('')).join('');
  s += sl.map(q => q.wing.map((d, i) => q.ring ? st(d, q.lw, '#5F8FBF') + st(d, q.lw * 0.92, SH[i]) : st(d, q.lw, SH[i])).join('')).join('');
  return s;
}

// ---------- Ego-Perspektive: eigener Schnabel, Flügel ----------
const WING_D = 'M 0 40 C 8 -300 -6 -700 26 -1010 Q 104 -1022 114 -942 Q 172 -934 170 -846 Q 226 -822 214 -736 Q 262 -698 240 -616 Q 282 -562 252 -486 Q 288 -418 248 -346 C 262 -214 244 -86 206 40 Z';
const WING_LINES = 'M 60 -260 L 114 -942 M 82 -250 L 170 -846 M 104 -240 L 214 -736 M 126 -230 L 240 -616 M 146 -220 L 252 -486 M 40 -120 Q 150 -170 236 -300';
function wingPOV(ang, sc = 1) {
  return `<g transform="rotate(${ang}) scale(${sc})"><path d="${WING_D}" fill="${DBC.feather}" stroke="${LN}" stroke-width="8" stroke-linejoin="round"/>` +
    `<path d="M 20 -200 C 30 -500 24 -760 40 -960 L 70 -260 Z" fill="${DBC.featherShade}"/>` + lineP(WING_LINES, 5, '#BFB29C') + '</g>';
}
function chickenPOV(t, o = {}) {
  const { spread = 0, flap = 0, rate = 4.5, open = 0, rot = 0, flail = 0, vign = 0.55, wet = 0 } = o;
  const osc = flap * 24 * Math.sin(t * rate * Math.PI * 2), fl = side => flail * 30 * Math.sin(t * 13 + side * 1.7) * Math.sin(t * 7.3 + side);
  const base = lerp(-42, 6, spread);
  let s = `<rect width="1080" height="1920" fill="url(#vignette)" opacity="${vign}"/>`;
  let wings = `<g transform="translate(-70 1720)">${wingPOV(base - osc + fl(-1), 1.05)}</g>` +
    `<g transform="translate(1150 1720) scale(-1 1)">${wingPOV(base - osc + fl(1), 1.05)}</g>`;
  if (rot) wings = `<g transform="rotate(${rot} 540 1100)">${wings}</g>`;
  s += wings;
  // Brustfedern unten
  s += blob([[160, 1930, 120], [330, 1975, 120], [750, 1975, 120], [920, 1930, 120]], DBC.feather, 7);
  // Schnabel (von oben gesehen, Spitze zeigt ins Bild)
  const by = 1688 - 14 * open, jit = open ? Math.sin(t * 60) * 4 : 0;
  s += `<g transform="translate(${jit} 0)">` + fillP(`M 352 1990 Q 380 1800 ${540} ${by} Q 700 1800 728 1990 Z`, DBC.beak, 8) +
    `<path d="M 470 1990 Q 486 1830 540 ${by + 30} Q 594 1830 610 1990 Z" fill="${DBC.beakDark}" opacity="0.55"/>` +
    lineP(`M 540 ${by + 40} V 1990`, 5, '#C97A0C') + `<ellipse cx="490" cy="1880" rx="16" ry="9" fill="${LN}"/><ellipse cx="590" cy="1880" rx="16" ry="9" fill="${LN}"/></g>`;
  if (wet > 0) for (let i = 0; i < 14; i++) {
    const x = rnd(i + 300) * 1080, y = wrap(rnd(i + 330) * 1920 + t * 260 * (1 + rnd(i)), 1920);
    s += `<path d="M ${x} ${y} q 10 18 0 26 q -10 -8 0 -26 Z" fill="#BDE6FF" stroke="${LN}" stroke-width="3" opacity="${wet}"/>`;
  }
  return s;
}

// ---------- Huhn als Figur (für Spiegelung, Einblendungen, Abspann) ----------
function chickenHead(mood, t, look, blink) {
  let g = blob([[-14, -64, 18], [8, -74, 20], [30, -66, 17]], DBC.comb, 5);
  g += `<circle cx="0" cy="0" r="62" fill="${DBC.feather}" stroke="${LN}" stroke-width="7"/>`;
  g += fillP('M 46 -8 L 104 6 L 46 22 Z', DBC.beak, 6) + lineP('M 50 8 L 98 7', 4, DBC.beakDark);
  g += fillP('M 44 26 Q 64 30 60 58 Q 48 70 38 50 Q 34 36 44 26 Z', DBC.comb, 5);
  const big = mood === 'shock' || mood === 'scream', ex = 22, ey = -14;
  if (mood === 'happy') g += lineP(`M ${ex - 13} ${ey + 4} Q ${ex} ${ey - 10} ${ex + 13} ${ey + 4}`, 6);
  else if (blink && Math.sin(t * 2.1) > 0.985) g += lineP(`M ${ex - 13} ${ey} H ${ex + 13}`, 6);
  else {
    const r = big ? 22 : 15;
    g += `<circle cx="${ex}" cy="${ey}" r="${r}" fill="#fff" stroke="${LN}" stroke-width="5"/><circle cx="${ex + 3 + look[0] * 5}" cy="${ey + look[1] * 5}" r="${big ? 6 : 7}" fill="${LN}"/>`;
    if (mood === 'tired') g += fillP(`M ${ex - 17} ${ey - 2} Q ${ex} ${ey - 20} ${ex + 17} ${ey - 2} Z`, DBC.featherShade, 5);
    if (mood === 'cool') g += fillP(`M ${ex - 26} ${ey - 10} H ${ex + 26} L ${ex + 20} ${ey + 10} H ${ex - 20} Z`, LN, 4);
  }
  if (mood === 'scream') g += fillP('M 50 14 L 96 30 L 52 34 Z', '#C2262F', 5);
  return g;
}
function chickenWing(spread, flap, t) {
  const a = lerp(0, -70, spread) + flap * 28 * Math.sin(t * 28);
  return `<g transform="translate(-10 40) rotate(${a})">` + fillP('M 0 0 C -40 -10 -120 10 -150 60 Q -112 62 -118 84 Q -80 80 -82 102 Q -40 92 -20 70 C 10 50 24 20 0 0 Z', DBC.feather, 6) +
    lineP('M -100 66 L -40 40 M -64 88 L -24 54', 4, '#BFB29C') + '</g>';
}
function chickenToon(o = {}) {
  const { x = 540, y = 960, s = 1, rot = 0, bodyRot = 0, mood = 'calm', t = 0, wing = 0, flap = 0, look = [1, 0], blink = true, wet = 0, legs = true, headRot = 0 } = o;
  let body = '';
  // Schwanzfedern, Körper, Beine
  body += blob([[-132, -6, 30], [-150, 30, 28], [-126, 62, 26]], DBC.feather, 6);
  if (legs) for (const lx of [-34, 26]) { const d = `M ${lx} 150 L ${lx + 4} 218 M ${lx + 4} 218 l -26 12 M ${lx + 4} 218 l 26 10 M ${lx + 4} 218 l 4 24`; body += lineP(d, 17) + lineP(d, 9, DBC.leg); }
  body += `<ellipse cx="-14" cy="70" rx="138" ry="104" fill="${DBC.feather}" stroke="${LN}" stroke-width="7"/>`;
  body += `<path d="M -110 112 Q -20 168 90 110" fill="none" stroke="${DBC.featherShade}" stroke-width="16" stroke-linecap="round"/>`;
  body += chickenWing(wing, flap, t);
  if (wet > 0) for (let i = 0; i < 6; i++) body += `<path d="M ${-90 + i * 34} ${150 + (i % 2) * 10} q 7 14 0 22 q -7 -8 0 -22 Z" fill="#BDE6FF" stroke="${LN}" stroke-width="3" transform="translate(0 ${wrap(t * 60 + i * 9, 40)})" opacity="${wet}"/>`;
  // Hals-Gelenk bei (40, -10): Körper kann sich drehen, Kopf bleibt
  const neck = [44, -6];
  let g = `<g transform="rotate(${bodyRot} ${neck[0]} ${neck[1]})">${body}</g>`;
  g += `<g transform="translate(${neck[0] + 16} ${neck[1] - 58}) rotate(${headRot})">${chickenHead(mood, t, look, blink)}</g>`;
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">${g}</g>`;
}

// ---------- Burj Khalifa von der Seite (Vergleich) ----------
function burjSide(x, yBase, hpx, o = {}) {
  const { deck = 555 / 828, lit = 0 } = o, u = hpx / 828;
  const tiers = [[0, 120], [90, 104], [180, 88], [270, 72], [360, 58], [440, 46], [520, 36], [585, 26], [640, 16]];
  let s = '';
  tiers.forEach(([z, w], i) => {
    const z1 = i + 1 < tiers.length ? tiers[i + 1][0] : 700, y0 = yBase - z * u, y1 = yBase - z1 * u, ww = w * u * 1.15;
    s += `<rect x="${x - ww / 2}" y="${y1}" width="${ww}" height="${y0 - y1}" fill="${DBC.steel}" stroke="${LN}" stroke-width="5"/>`;
    s += `<rect x="${x - ww * 0.18}" y="${y1}" width="${ww * 0.36}" height="${y0 - y1}" fill="${DBC.glass}"/>`;
  });
  s += fillP(`M ${x - 7 * u * 1.2} ${yBase - 700 * u} L ${x} ${yBase - 828 * u} L ${x + 7 * u * 1.2} ${yBase - 700 * u} Z`, DBC.steel, 5);
  for (let i = 0; i < 26; i++) { const yy = yBase - (i + 0.5) * 26 * u; if (yy < yBase - 690 * u) break; s += `<rect x="${x - 30 * u}" y="${yy}" width="${60 * u}" height="2" fill="${LN}" opacity="0.25"/>`; }
  if (lit) for (let i = 0; i < 30; i++) s += `<circle cx="${x + (rnd(i) - 0.5) * 50 * u}" cy="${yBase - rnd(i + 9) * 640 * u}" r="${2.5}" fill="#FFF3B0" opacity="${lit * (0.5 + 0.5 * Math.sin(i))}"/>`;
  return s;
}

// ---------- Freiheitsstatue (Silhouette, 93 m mit Sockel) ----------
function libertyStatue(x, yBase, hpx, wf = 1) {
  if (wf !== 1) return `<g transform="translate(${x} 0) scale(${wf} 1) translate(${-x} 0)">${libertyStatue(x, yBase, hpx)}</g>`;
  const u = hpx / 93;
  let s = fillP(`M ${x - 13 * u} ${yBase} L ${x - 9 * u} ${yBase - 47 * u} H ${x + 9 * u} L ${x + 13 * u} ${yBase} Z`, '#CDBB9C', 3);
  const g = '#6DB8A2';
  s += fillP(`M ${x - 7 * u} ${yBase - 47 * u} L ${x - 4 * u} ${yBase - 80 * u} H ${x + 4 * u} L ${x + 7 * u} ${yBase - 47 * u} Z`, g, 3);
  s += `<circle cx="${x}" cy="${yBase - 83 * u}" r="${3.4 * u}" fill="${g}" stroke="${LN}" stroke-width="3"/>`;
  s += lineP(`M ${x - 4 * u} ${yBase - 86 * u} l -3 ${-3 * u} M ${x} ${yBase - 87 * u} v ${-4 * u} M ${x + 4 * u} ${yBase - 86 * u} l 3 ${-3 * u}`, 3, LN);
  s += lineP(`M ${x + 3 * u} ${yBase - 76 * u} L ${x + 7 * u} ${yBase - 90 * u}`, Math.max(4, 2.2 * u), LN) + lineP(`M ${x + 3 * u} ${yBase - 76 * u} L ${x + 7 * u} ${yBase - 90 * u}`, Math.max(2, 1.4 * u), g);
  s += `<circle cx="${x + 7.5 * u}" cy="${yBase - 92 * u}" r="${2.2 * u}" fill="#FFC23D" stroke="${LN}" stroke-width="3"/>`;
  return s;
}

// ---------- Fallschirmspringer (Bauchlage, von oben) ----------
function skydiver(x, y, s = 1, t = 0, rot = 0) {
  let g = '';
  for (const side of [-1, 1]) {
    g += lineP(`M ${side * 30} -30 L ${side * 92} -70 L ${side * 120} -128`, 26) + lineP(`M ${side * 30} -30 L ${side * 92} -70 L ${side * 120} -128`, 16, '#E84855');
    g += lineP(`M ${side * 22} 60 L ${side * 70} 118 L ${side * 84} 170`, 28) + lineP(`M ${side * 22} 60 L ${side * 70} 118 L ${side * 84} 170`, 18, '#2B5BA8');
  }
  g += `<ellipse cx="0" cy="10" rx="48" ry="80" fill="#E84855" stroke="${LN}" stroke-width="6"/><rect x="-30" y="-20" width="60" height="70" rx="14" fill="#2B2B3B" stroke="${LN}" stroke-width="5"/>`;
  g += `<circle cx="0" cy="-92" r="36" fill="#fff" stroke="${LN}" stroke-width="6"/><rect x="-26" y="-104" width="52" height="20" rx="9" fill="#3A86FF" stroke="${LN}" stroke-width="4"/>`;
  return `<g transform="translate(${x} ${y}) rotate(${rot + Math.sin(t * 3) * 4}) scale(${s})">${g}</g>`;
}

// ---------- Wasser: Brunnen-Fontänen, Aufprall ----------
function fountainJets(t, xs, yBase, hMax, k = 1) {
  let s = '';
  xs.forEach((x, i) => {
    const h = hMax * k * (0.62 + 0.38 * Math.sin(t * 2.4 + i * 0.9)), w = 16 + (i % 3) * 5;
    if (h < 5) return;
    s += `<path d="M ${x - w} ${yBase} Q ${x - w * 0.4} ${yBase - h * 0.6} ${x - 4} ${yBase - h} H ${x + 4} Q ${x + w * 0.4} ${yBase - h * 0.6} ${x + w} ${yBase} Z" fill="#F4FBFF" stroke="${DBC.lakeLight}" stroke-width="4" opacity="0.95"/>`;
    s += `<circle cx="${x}" cy="${yBase - h}" r="${w * 1.7}" fill="#fff" opacity="0.65"/><circle cx="${x - w}" cy="${yBase - h + 22}" r="${w}" fill="#fff" opacity="0.5"/>`;
  });
  return s;
}
function lakeLevel(t, y0, k = 1) {
  let s = `<rect x="-600" y="${y0}" width="2280" height="${2400 - y0}" fill="${DBC.lake}"/>`;
  for (let i = 0; i < 16; i++) { const y = y0 + 20 + i * 60 * k, x = wrap(rnd(i) * 1600 + t * 40 * (i % 2 ? 1 : -1), 1800, 300); s += `<rect x="${x}" y="${y}" width="${120 + rnd(i + 3) * 160}" height="6" rx="3" fill="${DBC.lakeLight}"/>`; }
  return s;
}
function splashOverlay(t, k) {
  if (k <= 0.001) return '';
  let s = `<rect width="1080" height="1920" fill="${DBC.lake}" opacity="${0.92 * k}"/>`;
  for (let i = 0; i < 26; i++) {
    const x = rnd(i + 500) * 1080, y = wrap(rnd(i + 520) * 1920 - t * (300 + rnd(i) * 400), 2000, 40), r = 8 + rnd(i + 540) * 26;
    s += `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#DFF3FF" stroke-width="5" opacity="${k}"/>`;
  }
  return s;
}

// ---------- Spiel-HUD ----------
function altHUD(ft, k = 1, warn = 0, unit = 'FT') {
  if (k <= 0) return '';
  return `<g opacity="${k}">` + `<rect x="70" y="300" width="360" height="118" rx="16" fill="${LN}" opacity="0.62"/>` +
    pixelText(92, 334, 'ALT', { size: 26, anchor: 'start', sw: 6, fill: '#9FE6FF' }) +
    pixelText(92, 386, `${Math.max(0, Math.round(ft)).toLocaleString('en-US')} ${unit}`, { size: 40, anchor: 'start', sw: 8, fill: warn ? '#FF6B6B' : '#FFE16B' }) + '</g>';
}
function speedHUD(mph, k = 1, y = 440, unit = 'MPH', col = '#fff') {
  if (k <= 0) return '';
  return `<g opacity="${k}">` + `<rect x="70" y="${y}" width="360" height="118" rx="16" fill="${LN}" opacity="0.62"/>` +
    pixelText(92, y + 34, 'SPEED', { size: 26, anchor: 'start', sw: 6, fill: '#9FE6FF' }) +
    pixelText(92, y + 86, `${Math.max(0, Math.round(mph))} ${unit}`, { size: 40, anchor: 'start', sw: 8, fill: col }) + '</g>';
}
function forceArrows(cx, cy, g, d, k = 1) {
  if (k <= 0) return '';
  const arrow = (y0, len, col, dir) => {
    const y1 = y0 + dir * len;
    return lineP(`M ${cx} ${y0} V ${y1}`, 30) + lineP(`M ${cx} ${y0} V ${y1}`, 18, col) + fillP(`M ${cx - 34} ${y1} L ${cx} ${y1 + dir * 44} L ${cx + 34} ${y1} Z`, col, 6);
  };
  return `<g opacity="${k}">` + (d > 4 ? arrow(cy - 70, d, '#79B9EA', -1) : '') + arrow(cy + 70, g, '#FFD23F', 1) + '</g>';
}
