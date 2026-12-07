// =====================================================================
//  Capybara-Paket (für videos/capybara_opp.js): ein Tier, die Herde aus 17 Tieren (gleiche Schnittstelle wie trex()),
//  Teich mit Wasserlinien, Requisiten (Wassermelone, 1-TON-Gewicht, Meerschweinchen, Wasserballon, Schaumpfeil).
//  Seitenansicht, schaut nach LINKS. Ursprung der Herde = "Hüfte" wie beim T-Rex (die Füße liegen bei y +150 bis +262).
//  Wird als erste Style-Datei geladen -> keine Top-Level-Aufrufe von LN/lineP/fillP, nur in Funktionsrümpfen.
// =====================================================================
const CAPY = { body: ['#B07A4A', '#A56E40', '#BC8A55'], far: '#8D5E36', belly: '#D9AE78', dark: '#6E4526', nose: '#4E3320' };
// Plätze der Herde (von links nach rechts gezeichnet, Reihe 0 = hinten, 2 = vorn): 6 + 6 + 5 = 17 Tiere
const CAPY_SLOTS = (() => {
  const rows = [[-215, 150, 0.45, 92, 6], [-255, 212, 0.50, 98, 6], [-300, 278, 0.55, 122, 5]], out = [];
  let v = 0;
  rows.forEach(([x0, y0, sc, sp, n], r) => {
    for (let i = 0; i < n; i++) out.push({ x: x0 + i * sp + (r === 1 ? 24 : 0) + ((i * 7 + r * 3) % 5 - 2) * 4, y: y0 + ((i * 5 + r) % 3 - 1) * 5, sc: sc * (1 + ((i + r) % 3 - 1) * 0.03), r, v: v++ });
  });
  return out;
})();
const CAPY_ORANGE = 14;   // dieses Tier trägt die Orange auf dem Kopf (Meme)

// ---------- ein Capybara (Ursprung = zwischen den Füßen am Boden) ----------
function capybara(o = {}) {
  const { x = 0, y = 0, s = 0.4, rot = 0, t = 0, walk = 0, jaw = 0, eye = 'blank', look = [0, 0], bob = 0, v = 0, orange = false } = o;
  const col = CAPY.body[v % 3], D = CAPY.dark, A = Math.sin(walk) * 24;
  const leg = (lx, ang, far) => `<g transform="rotate(${ang} ${lx} -58)">${fillP(`M ${lx - 21} -60 V -12 Q ${lx - 21} 3 ${lx - 6} 3 H ${lx + 22} Q ${lx + 34} 3 ${lx + 34} -9 V -60 Z`, far ? CAPY.far : col, 6)}</g>`;
  let g = `<g transform="translate(0 ${bob})">` + leg(-30, -A, true) + leg(115, A, true) + leg(-75, A, false) + leg(155, -A, false);
  g += fillP('M -100 -198 C -30 -214 100 -212 160 -194 C 206 -180 214 -130 198 -92 C 186 -64 160 -54 130 -54 L -70 -54 C -112 -58 -134 -92 -128 -134 C -126 -166 -118 -188 -100 -198 Z', col, 7);
  g += `<path d="M -120 -100 C -40 -78 120 -78 200 -112 C 204 -76 176 -57 130 -57 L -70 -57 C -108 -61 -126 -78 -120 -100 Z" fill="${CAPY.belly}"/>`;
  g += lineP('M 20 -192 q 8 14 2 28 M 80 -190 q 8 14 2 28 M 140 -180 q 6 12 0 24', 5, D);
  // Maul: Innenraum, Unterkiefer, Nagezähne
  const hx = -190, hy = -104;
  if (jaw > 2) {
    const a = -jaw * Math.PI / 180, c = Math.cos(a), sn = Math.sin(a), q = [hx + -94 * c - -14 * sn, hy + -94 * sn + -14 * c];
    g += `<path d="M ${hx} ${hy - 8} L -292 -118 L ${q[0]} ${q[1]} Z" fill="#7A1428" stroke="${LN}" stroke-width="5" stroke-linejoin="round"/>`;
  }
  g += `<g transform="rotate(${-jaw} ${hx} ${hy})">${fillP('M -190 -112 L -284 -118 C -300 -118 -304 -94 -288 -88 L -236 -86 C -208 -86 -186 -92 -190 -108 Z', col, 6)}</g>`;
  g += `<rect x="-298" y="-122" width="13" height="30" rx="3" fill="#fff" stroke="${LN}" stroke-width="3.5"/><rect x="-284" y="-122" width="13" height="30" rx="3" fill="#fff" stroke="${LN}" stroke-width="3.5"/>`;
  // Kopf
  g += fillP('M -108 -218 C -150 -232 -230 -226 -274 -200 C -300 -184 -304 -146 -290 -124 C -280 -108 -256 -102 -234 -102 L -160 -100 C -122 -104 -100 -132 -100 -166 C -100 -190 -102 -208 -108 -218 Z', col, 7);
  g += `<ellipse cx="-292" cy="-174" rx="14" ry="19" fill="${CAPY.nose}" stroke="${LN}" stroke-width="4"/><circle cx="-296" cy="-181" r="4" fill="#fff" opacity="0.5"/>`;
  g += lineP('M -196 -148 q 18 12 40 2', 4, D) + lineP('M -300 -148 l -22 -4 M -298 -136 l -24 4', 3.5);
  g += fillP('M -142 -220 C -144 -248 -114 -252 -110 -230 C -108 -216 -124 -212 -136 -214 Z', col, 5) + lineP('M -134 -226 C -134 -238 -122 -238 -120 -230', 4, D);
  // Auge
  const ex = -214, ey = -186, lk = [look[0] * 6, look[1] * 6], blink = ((t + v * 0.9) % 3.6) < 0.1;
  if (eye === 'happy' || blink) g += lineP(`M ${ex - 16} ${ey + 4} Q ${ex} ${ey - (eye === 'happy' ? 20 : 4)} ${ex + 16} ${ey + 4}`, 7);
  else if (eye === 'dizzy') {
    let d = '';
    for (let i = 0; i <= 30; i++) { const a = i / 30 * Math.PI * 4 + t * 8, r = 2 + i * 0.5; d += `${i ? 'L' : 'M'} ${ex + Math.cos(a) * r} ${ey + Math.sin(a) * r} `; }
    g += `<circle cx="${ex}" cy="${ey}" r="17" fill="#fff" stroke="${LN}" stroke-width="5"/>` + lineP(d, 4);
  } else {
    const red = eye === 'angry';
    g += `<circle cx="${ex}" cy="${ey}" r="16" fill="${red ? '#FFE3E3' : '#fff'}" stroke="${LN}" stroke-width="5"/><circle cx="${ex + lk[0]}" cy="${ey + lk[1]}" r="${red ? 8.5 : 7.5}" fill="${red ? '#C1121F' : LN}"/>`;
    if (red) g += `<circle cx="${ex + lk[0]}" cy="${ey + lk[1]}" r="4" fill="${LN}"/>` + lineP(`M ${ex - 24} ${ey - 8} L ${ex + 20} ${ey - 30}`, 9);
    else g += `<path d="M ${ex - 16} ${ey + 1} A 16 16 0 0 1 ${ex + 16} ${ey + 1} Z" fill="${col}" stroke="${LN}" stroke-width="5" stroke-linejoin="round"/>`;
  }
  if (orange) g += `<circle cx="-150" cy="-250" r="25" fill="#FF9F1C" stroke="${LN}" stroke-width="5"/><path d="M -150 -274 q 12 -14 26 -4 q -12 14 -26 4 Z" fill="#4CAF50" stroke="${LN}" stroke-width="4"/>`;
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">${g}</g></g>`;   // schließt auch die bob-Gruppe
}

// ---------- die Herde (Gegner-Schnittstelle wie trex(); row = nur eine Reihe zeichnen) ----------
function capyHerd(o = {}) {
  const { x = 840, y = 900, s = 0.6, rot = 0, sx = 1, sy = 1, flip = false, t = 0, walk = 0, jaw = 0, eye = 'blank', look = [0, 0], bob = 0, row = -1 } = o;
  const gs = s / 0.6;
  let g = '';
  CAPY_SLOTS.forEach((sl, i) => {
    if (row >= 0 && sl.r !== row) return;
    const k = rnd(i + 7);
    g += capybara({ x: sl.x, y: sl.y, s: sl.sc, t, v: sl.v, rot: rot * (0.6 + 0.8 * k), walk: walk ? walk + i * 0.9 : 0, jaw: jaw * (0.7 + 0.3 * k), eye, look, bob: bob + 2.5 * Math.sin(t * 2.3 + i * 1.9), orange: i === CAPY_ORANGE });
  });
  return `<g transform="translate(${x} ${y}) scale(${(flip ? -1 : 1) * gs * sx} ${gs * sy})">${g}</g>`;
}
// Lage von Tier i auf dem Bildschirm (für Wellen, Mund-Anker)
function capyAbs(o, i) {
  const { x = 840, y = 900, s = 0.6, flip = false } = o, gs = s / 0.6, sl = CAPY_SLOTS[i];
  return { x: x + (flip ? -1 : 1) * gs * sl.x, y: y + gs * sl.y, sc: gs * sl.sc, r: sl.r };
}

// ---------- Teich (absolute Koordinaten) ----------
function capyPond(cx, cy, rx, ry, t) {
  let s = `<defs><clipPath id="pondIn"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/></clipPath></defs>`;
  s += `<ellipse cx="${cx}" cy="${cy + 12}" rx="${rx + 18}" ry="${ry + 14}" fill="#8A6A45" stroke="${LN}" stroke-width="7"/>` + `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#5DB9F7" stroke="${LN}" stroke-width="6"/>`;
  for (let i = 0; i < 5; i++) { const px = cx - rx * 0.7 + i * rx * 0.34 + 10 * Math.sin(t * 1.5 + i), py = cy - ry * 0.55 + (i % 2) * ry * 0.9; s += lineP(`M ${px} ${py} q 22 -10 44 0`, 4, '#fff').replace('<path', '<path opacity="0.55"'); }
  return s;
}
function capyWater(y, h = 300) {   // Wasserfläche vor einer Tierreihe: verdeckt alles unterhalb der Wasserlinie y (nur im Teich)
  return `<rect x="-300" y="${y}" width="1680" height="${h}" fill="#5DB9F7" clip-path="url(#pondIn)"/><rect x="-300" y="${y - 2}" width="1680" height="5" fill="#fff" opacity="0.75" clip-path="url(#pondIn)"/>`;
}
function capyRipples(o, r, wl, t) {
  let s = '';
  CAPY_SLOTS.forEach((sl, i) => {
    if (sl.r !== r) return;
    const a = capyAbs(o, i), hx = a.x + (o.flip ? -1 : 1) * a.sc * -200, k = (t * 0.8 + i * 0.37) % 1;
    s += `<ellipse cx="${hx}" cy="${wl}" rx="${a.sc * (110 + 60 * k)}" ry="${a.sc * (20 + 12 * k)}" fill="none" stroke="#fff" stroke-width="4" opacity="${0.8 * (1 - k)}" clip-path="url(#pondIn)"/>`;
  });
  return s;
}
function capySpray(cx, cy, k, r = 130) {
  if (k <= 0 || k >= 1) return '';
  let s = '';
  for (let i = 0; i < 12; i++) { const a = -Math.PI * (0.1 + 0.8 * rnd(i + 3)), d = r * (0.4 + rnd(i + 11)) * k; s += `<circle cx="${cx + Math.cos(a) * d}" cy="${cy + Math.sin(a) * d + 150 * k * k}" r="${10 + 8 * rnd(i)}" fill="#BDE6FF" stroke="${LN}" stroke-width="3" opacity="${1 - k}"/>`; }
  return s;
}

// ---------- Requisiten ----------
function watermelon(x, y, s = 1, rot = 0) {
  let g = `<ellipse cx="0" cy="0" rx="100" ry="76" fill="#2F9E44" stroke="${LN}" stroke-width="7"/>` + lineP('M -60 -62 Q -30 0 -60 62 M -20 -74 Q 10 0 -20 74 M 24 -72 Q 54 0 24 72 M 64 -56 Q 84 0 64 56', 9, '#1B6B2E');
  g += `<path d="M -70 -40 Q -50 -62 -20 -68" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity="0.45"/>` + lineP('M 0 -76 q 6 -22 18 -26', 8);
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">${g}</g>`;
}
function melonSlice(x, y, s = 1, rot = 0) {
  let g = fillP('M -80 0 A 80 80 0 0 0 80 0 Z', '#2F9E44', 7) + `<path d="M -66 0 A 66 66 0 0 0 66 0 Z" fill="#FDF6E3"/><path d="M -56 0 A 56 56 0 0 0 56 0 Z" fill="#FF4D5E"/><path d="M -80 0 H 80" stroke="${LN}" stroke-width="7"/>`;
  g += [[-30, 22], [0, 34], [30, 22], [-14, 12], [16, 12]].map(([a, b]) => `<ellipse cx="${a}" cy="${b}" rx="5" ry="8" fill="${LN}"/>`).join('');
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">${g}</g>`;
}
function melonPile(x, y, s = 1) {
  const g = fillP('M -170 20 H 170 V 120 H -170 Z', '#C68B59', 7) + lineP('M -170 54 H 170 M -170 88 H 170', 5, '#A8703F') +
    watermelon(-90, -40, 0.62) + watermelon(0, -48, 0.62, 8) + watermelon(90, -40, 0.62, -6) + watermelon(-40, -112, 0.6, 5) + watermelon(50, -116, 0.6, -4);
  return `<g transform="translate(${x} ${y}) scale(${s})">${g}</g>`;
}
function tonWeight(x, y, s = 1) {
  const g = `<path d="M -30 -18 C -30 -78 30 -78 30 -18" fill="none" stroke="${LN}" stroke-width="22" stroke-linecap="round"/><path d="M -30 -18 C -30 -78 30 -78 30 -18" fill="none" stroke="#8C93B8" stroke-width="10" stroke-linecap="round"/>` +
    fillP('M -76 -14 H 76 L 104 96 H -104 Z', '#3A3A4E', 7) + pixelText(0, 66, '1 TON', { size: 34, sw: 8 });
  return `<g transform="translate(${x} ${y}) scale(${s})">${g}</g>`;
}
function guineaPig(x, y, s = 1) {   // Vergleich: Capybaras sind Meerschweinchen-Verwandte
  let g = ['-90 100', '-30 102', '60 102', '112 98'].map(p => { const [a, b] = p.split(' '); return `<ellipse cx="${a}" cy="${b}" rx="24" ry="14" fill="#D18B45" stroke="${LN}" stroke-width="5"/>`; }).join('');
  g += `<ellipse cx="0" cy="10" rx="150" ry="90" fill="#E6A55D" stroke="${LN}" stroke-width="7"/><ellipse cx="-50" cy="34" rx="70" ry="44" fill="#FFF4E0"/>`;
  g += `<ellipse cx="120" cy="0" rx="64" ry="56" fill="#E6A55D" stroke="${LN}" stroke-width="7"/><ellipse cx="150" cy="14" rx="30" ry="26" fill="#FFF4E0"/>`;
  g += `<ellipse cx="92" cy="-52" rx="20" ry="26" fill="#D18B45" stroke="${LN}" stroke-width="5" transform="rotate(-20 92 -52)"/>`;
  g += `<circle cx="142" cy="-12" r="9" fill="${LN}"/><circle cx="139" cy="-15" r="3" fill="#fff"/><ellipse cx="182" cy="6" rx="12" ry="9" fill="#FF8FA3" stroke="${LN}" stroke-width="4"/>` + lineP('M 170 22 q 8 8 20 2', 4);
  return `<g transform="translate(${x} ${y}) scale(${s})">${g}</g>`;
}
function balloon(x, y, s = 1, col = '#3A86FF') {
  return `<g transform="translate(${x} ${y}) scale(${s})">${fillP('M 0 -50 C 40 -50 52 -10 30 24 C 20 38 8 44 0 46 C -8 44 -20 38 -30 24 C -52 -10 -40 -50 0 -50 Z', col, 6)}<path d="M -22 -26 q 4 -16 18 -18" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity="0.6"/><path d="M -8 50 L 8 50 L 0 40 Z" fill="${col}" stroke="${LN}" stroke-width="4" stroke-linejoin="round"/></g>`;
}
function splat(cx, cy, k, col = '#3A86FF') {   // Wasserballon platzt
  if (k <= 0 || k >= 1) return '';
  let s = `<circle cx="${cx}" cy="${cy}" r="${40 + 70 * k}" fill="${col}" opacity="${0.55 * (1 - k)}"/>`;
  for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2, d = 40 + 130 * k * (0.7 + rnd(i) * 0.6); s += `<circle cx="${cx + Math.cos(a) * d}" cy="${cy + Math.sin(a) * d + 60 * k * k}" r="${(14 - 9 * k) * (0.7 + rnd(i + 4) * 0.6)}" fill="${col}" stroke="${LN}" stroke-width="3" opacity="${1 - k * 0.8}"/>`; }
  return s;
}
function foamDart(x, y, s = 1, rot = 0) {
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">${fillP('M -50 -9 H 30 V 9 H -50 Z', '#3A86FF', 5)}<circle cx="46" cy="0" r="20" fill="#FF9F1C" stroke="${LN}" stroke-width="5"/>${fillP('M -50 -9 L -74 -22 V 22 L -50 9 Z', '#FFE16B', 4)}</g>`;
}
