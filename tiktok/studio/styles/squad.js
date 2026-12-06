// =====================================================================
//  "Squad"-Paket: 4 Homies, T-Rex, Garten bei Sonnenuntergang, Straße,
//  Retro-Game-HUD (Pixel-Schrift), Camcorder-Look, Requisiten & Effekte
// =====================================================================
const HOMIES = {
  tay:   { skin: '#8D5524', shirt: '#E84855', dark: '#B8323F', pants: '#2D3047', hat: 'cap', hatCol: '#3A86FF', hood: true },
  mikey: { skin: '#F1C27D', shirt: '#FF9F1C', dark: '#D9820F', pants: '#4A4E69', hair: 'curly', hairCol: '#6B3E26', glasses: true },
  dre:   { skin: '#6B4226', shirt: '#7B61FF', dark: '#5A45D6', pants: '#22223B', hair: 'short', hairCol: '#1A1A1A', band: '#FFD23F', number: '07' },
  sam:   { skin: '#FFDBAC', shirt: '#2EC27E', dark: '#1F9A62', pants: '#3D405B', hat: 'beanie', hatCol: '#FFD23F', freckles: true },
};
const HMOODS = {
  hype:   { brows: ['M -70 -62 Q -46 -78 -22 -64', 'M 22 -64 Q 46 -78 70 -62'], mouth: 'grin' },
  happy:  { brows: ['M -68 -58 Q -46 -68 -24 -58', 'M 24 -58 Q 46 -68 68 -58'], mouth: 'smile' },
  shock:  { brows: ['M -70 -74 Q -46 -90 -22 -76', 'M 22 -76 Q 46 -90 70 -74'], mouth: 'o', eyeR: 1.2, pupil: 6 },
  scared: { brows: ['M -70 -56 L -26 -72', 'M 26 -72 L 70 -56'], mouth: 'grimace', eyeR: 1.15, pupil: 7 },
  cooked: { brows: ['M -70 -58 L -26 -70', 'M 26 -70 L 70 -58'], mouth: 'wavy', sweat: true },
  smirk:  { brows: ['M -68 -58 Q -46 -66 -24 -58', 'M 24 -66 Q 46 -80 68 -66'], mouth: 'smirk' },
};
function homieMouth(kind) {
  switch (kind) {
    case 'grin': return fillP('M -54 48 Q 0 128 54 48 Q 0 62 -54 48 Z', '#7A1428', 5) + `<path d="M -46 52 Q 0 64 46 52 L 44 62 Q 0 74 -44 62 Z" fill="#fff"/>`;
    case 'smile': return fillP('M -38 52 Q 0 96 38 52 Q 0 64 -38 52 Z', '#7A1428', 5);
    case 'o': return fillP('M 0 46 C 26 46 28 100 0 100 C -28 100 -26 46 0 46 Z', '#7A1428', 5);
    case 'grimace': return `<rect x="-44" y="50" width="88" height="34" rx="12" fill="#fff" stroke="${LN}" stroke-width="5"/>` + lineP('M -44 67 H 44 M -15 52 V 82 M 15 52 V 82', 3);
    case 'wavy': return lineP('M -40 66 Q -27 54 -13 66 T 13 66 T 40 66', 6);
    case 'smirk': return lineP('M -32 66 Q 4 80 40 54', 6);
  }
  return '';
}
function homieHead(H, M, look, t, blink) {
  let g = `<circle cx="-136" cy="12" r="26" fill="${H.skin}" stroke="${LN}" stroke-width="6"/><circle cx="136" cy="12" r="26" fill="${H.skin}" stroke="${LN}" stroke-width="6"/>`;
  g += `<circle cx="0" cy="0" r="140" fill="${H.skin}" stroke="${LN}" stroke-width="7"/>`;
  const er = M.eyeR || 1, pr = M.pupil || 11;
  for (const side of [-1, 1]) {
    const cx = side * 46, cy = -8;
    if (blink) { g += lineP(`M ${cx - 24} ${cy} H ${cx + 24}`, 6); continue; }
    g += `<ellipse cx="${cx}" cy="${cy}" rx="${24 * er}" ry="${30 * er}" fill="#fff" stroke="${LN}" stroke-width="6"/>`;
    g += `<circle cx="${cx + look[0] * 10}" cy="${cy + look[1] * 12}" r="${pr}" fill="${LN}"/><circle cx="${cx + look[0] * 10 - 4}" cy="${cy + look[1] * 12 - 5}" r="${pr * 0.35}" fill="#fff"/>`;
  }
  if (H.glasses) g += `<g fill="none" stroke="${LN}" stroke-width="7"><rect x="-84" y="-44" width="76" height="66" rx="16"/><rect x="8" y="-44" width="76" height="66" rx="16"/><path d="M -8 -16 H 8 M -84 -20 L -128 -30 M 84 -20 L 128 -30"/></g>`;
  g += M.brows.map(d => lineP(d, 8)).join('');
  g += lineP('M -9 26 Q 0 38 9 26', 5);
  if (H.freckles) g += `<g fill="#C68B59">${[[-76, 30], [-66, 42], [-86, 44], [76, 30], [66, 42], [86, 44]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4"/>`).join('')}</g>`;
  g += homieMouth(M.mouth);
  if (M.sweat) for (const side of [-1, 1]) g += `<path transform="translate(${side * 118} ${-60 + Math.sin(t * 6 + side) * 6})" d="M 0 -18 C 10 -4 13 6 0 14 C -13 6 -10 -4 0 -18 Z" fill="#8FD8FF" stroke="${LN}" stroke-width="4"/>`;
  if (H.hat === 'cap') {
    g += fillP('M -134 -34 C -134 -170 134 -170 134 -34 Q 0 -62 -134 -34 Z', H.hatCol, 6);
    g += lineP('M -130 -40 Q 0 -66 130 -40', 5, '#2563C9') + `<circle cx="0" cy="-148" r="10" fill="${H.hatCol}" stroke="${LN}" stroke-width="5"/>`;
    g += fillP('M -40 -46 Q 0 -76 40 -46 Q 0 -58 -40 -46 Z', H.skin, 4);
  } else if (H.hat === 'beanie') {
    g += fillP('M -138 -26 C -138 -190 138 -190 138 -26 Z', H.hatCol, 6);
    g += `<rect x="-142" y="-62" width="284" height="44" rx="14" fill="#F2B705" stroke="${LN}" stroke-width="6"/>` + lineP([-100, -60, -20, 20, 60, 100].map(x => `M ${x} -58 V -22`).join(' '), 4, '#C99A00');
    g += `<circle cx="0" cy="-182" r="26" fill="#fff" stroke="${LN}" stroke-width="6"/>`;
  } else if (H.hair === 'curly') {
    const cs = [];
    for (let i = 0; i <= 10; i++) { const a = Math.PI + i / 10 * Math.PI; cs.push([Math.cos(a) * 120, -40 + Math.sin(a) * 105, 40 + (i % 2) * 8]); }
    cs.push([0, -110, 70]);
    g += `<g>${blob(cs, H.hairCol, 6)}</g>`;
  } else if (H.hair === 'short') {
    g += fillP('M -136 -24 C -150 -160 150 -160 136 -24 C 110 -80 -110 -80 -136 -24 Z', H.hairCol, 6);
    if (H.band) g += lineP('M -138 -48 Q 0 -96 138 -48', 34) + lineP('M -138 -48 Q 0 -96 138 -48', 22, H.band);
  }
  return g;
}
function homie(o = {}) {
  const { x = 540, y = 960, s = 0.5, rot = 0, sx = 1, sy = 1, who = 'tay', mood = 'happy', t = 0, look = [0, 0],
    armL = 12, armR = 12, handL = null, handR = null, legL = 4, legR = 4, prop = '', propBack = '' } = o;
  const H = HOMIES[who], M = HMOODS[mood] || HMOODS.happy;
  const blink = ((t + who.length * 0.7) % 3.3) < 0.11;
  let g = propBack;
  for (const side of [-1, 1]) {
    const ang = side < 0 ? legL : legR, hip = [side * 34, 326], ft = limbEnd(side, ang, 92, hip[0], hip[1]);
    g += lineP(`M ${hip} L ${ft}`, 36) + lineP(`M ${hip} L ${ft}`, 25, H.pants) + shoeFlat(ft[0] + side * 10, ft[1] + 14, side, ang);
  }
  g += fillP('M -74 292 H 74 L 72 340 Q 0 352 -72 340 Z', H.pants, 6);
  g += fillP('M -62 160 Q 0 148 62 160 C 76 190 82 250 78 300 H -78 C -82 250 -76 190 -62 160 Z', H.shirt, 6);
  if (H.hood) g += lineP('M -18 176 V 226 M 18 176 V 226', 5, '#fff') + fillP('M -60 230 H 60 V 282 H -60 Z', H.dark, 4);
  if (H.number) g += txt(0, 236, H.number, { size: 70, fill: '#fff', stroke: LN, sw: 8 });
  for (const side of [-1, 1]) {
    const sh = [side * 64, 184], hp = (side < 0 ? handL : handR) || limbEnd(side, side < 0 ? armL : armR, 122, sh[0], sh[1]);
    const L = Math.hypot(hp[0] - sh[0], hp[1] - sh[1]) || 1, kk = Math.min(0.3, 40 / L);
    const d = limbPath(sh[0], sh[1], hp[0], hp[1], -side * 14), sv = [sh[0] + (hp[0] - sh[0]) * kk, sh[1] + (hp[1] - sh[1]) * kk];
    g += lineP(d, 25) + lineP(d, 14, H.skin) + lineP(`M ${sh} L ${sv}`, 46) + lineP(`M ${sh} L ${sv}`, 35, H.shirt);
    g += `<circle cx="${hp[0]}" cy="${hp[1]}" r="19" fill="${H.skin}" stroke="${LN}" stroke-width="5"/>`;
  }
  g += `<rect x="-20" y="128" width="40" height="40" fill="${H.skin}" stroke="${LN}" stroke-width="6"/>`;
  g += fillP('M -32 158 Q 0 182 32 158 L 36 168 Q 0 198 -36 168 Z', H.dark, 5);
  g += homieHead(H, M, look, t, blink);
  g += prop;
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s * sx} ${s * sy})">${g}</g>`;
}

// ---------- T-Rex (Seitenansicht, schaut nach links; Ursprung = Hüfte) ----------
const TREX = { body: '#6BBF59', belly: '#C3E88D', dark: '#4E9A3F', far: '#549A45' };
function trexLeg(ang, far) {
  const col = far ? TREX.far : TREX.body;
  return `<g transform="rotate(${ang})">${fillP('M -70 -40 C -130 40 -110 170 -40 200 C 20 220 70 170 70 80 C 70 0 20 -70 -70 -40 Z', col, 8)}
    ${fillP('M -50 180 L -70 320 L 10 320 L 30 180 Z', col, 8)}
    ${fillP('M -150 312 C -150 290 -110 282 -60 288 L 30 300 C 50 304 50 336 30 338 L -140 338 C -150 338 -152 326 -150 312 Z', col, 8)}
    ${lineP('M -118 336 l -16 10 M -78 337 l -16 10 M -38 337 l -14 10', 7)}</g>`;
}
function trexEye(kind, look, t) {
  const cx = -400, cy = -398;
  if (kind === 'happy') return lineP(`M ${cx - 28} ${cy + 6} Q ${cx} ${cy - 26} ${cx + 28} ${cy + 6}`, 9);
  if (kind === 'dizzy') {
    let d = '';
    for (let i = 0; i <= 40; i++) { const a = i / 40 * Math.PI * 5 + t * 8, r = 3 + i * 0.75; d += `${i ? 'L' : 'M'} ${cx + Math.cos(a) * r} ${cy + Math.sin(a) * r} `; }
    return `<circle cx="${cx}" cy="${cy}" r="36" fill="#fff" stroke="${LN}" stroke-width="7"/>` + lineP(d, 5);
  }
  const red = kind === 'angry';
  let g = `<circle cx="${cx}" cy="${cy}" r="36" fill="${red ? '#FFE3E3' : '#fff'}" stroke="${LN}" stroke-width="7"/>`;
  g += `<circle cx="${cx + look[0] * 12}" cy="${cy + look[1] * 12}" r="${kind === 'blank' ? 9 : 15}" fill="${red ? '#C1121F' : LN}"/>`;
  if (red) g += `<circle cx="${cx + look[0] * 12}" cy="${cy + look[1] * 12}" r="6" fill="${LN}"/>`;
  if (kind === 'blank') g += fillP(`M ${cx - 40} ${cy - 6} C ${cx - 30} ${cy - 44} ${cx + 30} ${cy - 44} ${cx + 40} ${cy - 6} C ${cx + 20} ${cy - 14} ${cx - 20} ${cy - 14} ${cx - 40} ${cy - 6} Z`, TREX.body, 6);
  return g;
}
function trex(o = {}) {
  const { x = 700, y = 1000, s = 1, rot = 0, sx = 1, sy = 1, flip = false, t = 0, walk = 0, jaw = 0, eye = 'blank', look = [0, 0], tail = 0, armWave = 0, bob = 0 } = o;
  const lA = Math.sin(walk) * 22, lB = -Math.sin(walk) * 22;
  let g = `<g transform="translate(0 ${bob})">`;
  g += `<g transform="translate(20 -20)">${trexLeg(lB, true)}</g>`;
  g += `<g transform="rotate(${tail} 90 -60)">${fillP('M 60 -190 C 260 -200 430 -130 600 -50 C 430 -30 260 -10 90 70 Z', TREX.body, 8)}${lineP('M 200 -150 Q 230 -120 220 -90 M 320 -120 Q 345 -95 335 -70 M 430 -90 Q 450 -70 445 -52', 7, TREX.dark)}</g>`;
  g += fillP('M -60 -235 C -200 -255 -330 -205 -370 -115 C -400 -25 -340 95 -205 125 C -80 155 65 125 115 40 C 155 -30 95 -205 -60 -235 Z', TREX.body, 8);
  g += `<path d="M -350 -60 C -330 40 -250 110 -150 118 C -230 80 -290 10 -310 -70 Z" fill="${TREX.belly}"/>`;
  g += lineP('M -120 -220 Q -90 -190 -105 -160 M -10 -215 Q 20 -185 5 -155 M 80 -170 Q 105 -145 92 -118', 7, TREX.dark);
  g += fillP('M -280 -160 C -320 -230 -330 -290 -350 -320 L -240 -340 C -230 -280 -200 -230 -170 -200 Z', TREX.body, 8);
  const ja = -jaw;
  if (jaw > 2) g += `<path d="M -280 -296 L -615 -296 L ${-270 + Math.cos(ja * Math.PI / 180) * -345} ${-292 + Math.sin(ja * Math.PI / 180) * -345} Z" fill="#7A1428" stroke="${LN}" stroke-width="6"/>`;
  g += `<g transform="rotate(${ja} -270 -292)">${fillP('M -270 -292 L -610 -292 C -622 -262 -600 -226 -566 -220 L -300 -220 C -276 -232 -268 -262 -270 -292 Z', TREX.body, 8)}`;
  for (let i = 0; i < 7; i++) { const tx = -590 + i * 44; g += `<path d="M ${tx} -290 L ${tx + 14} -318 L ${tx + 28} -290 Z" fill="#fff" stroke="${LN}" stroke-width="4" stroke-linejoin="round"/>`; }
  g += `</g>`;
  g += fillP('M -250 -300 C -240 -400 -320 -472 -430 -472 C -545 -472 -625 -420 -645 -360 C -655 -330 -645 -300 -622 -292 L -250 -292 Z', TREX.body, 8);
  for (let i = 0; i < 8; i++) { const tx = -612 + i * 42; g += `<path d="M ${tx} -294 L ${tx + 14} -262 L ${tx + 28} -294 Z" fill="#fff" stroke="${LN}" stroke-width="4" stroke-linejoin="round"/>`; }
  g += `<ellipse cx="-600" cy="-392" rx="14" ry="8" fill="${LN}"/>`;
  g += lineP('M -520 -440 Q -470 -460 -420 -446 M -560 -360 Q -520 -350 -480 -362', 6, TREX.dark);
  const browAng = eye === 'angry' ? 14 : eye === 'happy' ? -8 : 0;
  g += trexEye(eye, look, t);
  g += `<g transform="rotate(${browAng} -400 -440)">${lineP('M -448 -444 Q -404 -464 -356 -446', 12)}</g>`;
  const aw = armWave;
  g += `<g transform="rotate(${aw} -300 -70)">${lineP('M -300 -70 L -360 -30 L -392 -52', 22)}${lineP('M -300 -70 L -360 -30 L -392 -52', 12, TREX.body)}${lineP('M -392 -52 l -16 -14 M -392 -52 l -20 4', 6)}</g>`;
  g += trexLeg(lA, false) + '</g>';
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${(flip ? -1 : 1) * s * sx} ${s * sy})">${g}</g>`;
}

// ---------- Kulissen ----------
function retroSky(t) {
  let s = '';
  [['#3D2C8D', 0], ['#5B3E9E', 260], ['#8E4BA8', 470], ['#C9529C', 640], ['#EC6C7E', 780], ['#F7975F', 900], ['#FBC15E', 990]].forEach(([c, y]) => { s += `<rect x="-300" y="${y - 300 * (y === 0)}" width="1680" height="${1300}" fill="${c}"/>`; });
  let sun = `<circle cx="540" cy="1000" r="260" fill="#FFE16B"/>`;
  for (let i = 0; i < 6; i++) sun += `<rect x="260" y="${880 + i * 26 + i * i * 2}" width="560" height="${4 + i * 2.5}" fill="#FBC15E"/>`;
  return s + sun;
}
function suburbSilhouette(off = 0) {
  let s = '';
  for (let i = -1; i < 8; i++) {
    const x = wrap(i * 190 - off, 1520, 220), h = 120 + rnd(i + 40) * 90;
    s += `<path d="M ${x} 1050 V ${1050 - h} L ${x + 80} ${1050 - h - 70} L ${x + 160} ${1050 - h} V 1050 Z" fill="#3B2570"/>`;
    s += `<rect x="${x + 30}" y="${1050 - h + 30}" width="34" height="30" fill="${rnd(i + 9) > 0.5 ? '#FFD86B' : '#2A1B55'}"/>`;
  }
  for (let i = -1; i < 7; i++) { const x = wrap(i * 230 + 90 - off * 1.1, 1600, 260); s += `<circle cx="${x}" cy="${980 - rnd(i) * 40}" r="${60 + rnd(i + 5) * 30}" fill="#2E1E5C"/>`; }
  return s;
}
function backyard(t, o = {}) {
  const { lights = true } = o;
  let s = retroSky(t) + suburbSilhouette(0);
  s += lineP('M -200 520 Q 540 600 1280 500', 4, '#2A1B55') + `<rect x="120" y="420" width="16" height="660" fill="#2A1B55"/>`;
  s += `<rect x="-200" y="1050" width="1480" height="900" fill="#5DB05A"/>`;
  for (let i = 0; i < 9; i++) s += `<rect x="${-200 + i * 200}" y="1050" width="100" height="900" fill="#66BA62"/>`;
  let f = '';
  for (let x = -40; x < 1120; x += 70) f += fillP(`M ${x} 1080 V 930 L ${x + 30} 905 L ${x + 60} 930 V 1080 Z`, '#C68B59', 5);
  s += f + `<rect x="-200" y="960" width="1480" height="20" fill="#A8703F" stroke="${LN}" stroke-width="5"/><rect x="-200" y="1035" width="1480" height="20" fill="#A8703F" stroke="${LN}" stroke-width="5"/>`;
  if (lights) {
    s += lineP('M -50 600 Q 270 690 540 650 Q 810 690 1130 600', 4);
    for (let i = 0; i < 14; i++) {
      const k = i / 13, x = -50 + k * 1180, yy = 600 + Math.sin(k * Math.PI * 2) * 0 + (k < 0.5 ? 1 - Math.abs(k - 0.25) * 4 : 1 - Math.abs(k - 0.75) * 4) * 70;
      const on = Math.sin(t * 3 + i) > -0.5, col = ['#FFE16B', '#FF8FA3', '#8FD8FF', '#B5E08A'][i % 4];
      s += `<circle cx="${x}" cy="${yy + 18}" r="${on ? 14 : 11}" fill="${col}" stroke="${LN}" stroke-width="4" opacity="${on ? 1 : 0.6}"/>`;
    }
  }
  return s;
}
function grill(x, y, s = 1, t = 0, smoke = true) {
  let g = '';
  if (smoke) for (let i = 0; i < 3; i++) { const ph = (t * 0.6 + i / 3) % 1; g += `<circle cx="${Math.sin(ph * 5 + i) * 20}" cy="${-130 - ph * 160}" r="${20 + ph * 30}" fill="#fff" opacity="${0.5 * (1 - ph)}"/>`; }
  g += lineP('M -50 30 L -80 140 M 50 30 L 80 140 M 0 40 V 140', 10) + `<circle cx="-80" cy="140" r="14" fill="${LN}"/><circle cx="80" cy="140" r="14" fill="${LN}"/>`;
  g += fillP('M -110 -20 C -110 70 110 70 110 -20 Z', '#2B2B3B', 6) + fillP('M -110 -26 C -110 -110 110 -110 110 -26 Z', '#3A3A4E', 6) + lineP('M -116 -24 H 116', 8);
  g += `<rect x="-20" y="-118" width="40" height="18" rx="6" fill="#8C93B8" stroke="${LN}" stroke-width="4"/>`;
  return `<g transform="translate(${x} ${y}) scale(${s})">${g}</g>`;
}
function burger(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">${fillP('M -60 -10 C -60 -60 60 -60 60 -10 Z', '#E9A23B', 5)}<rect x="-64" y="-12" width="128" height="16" rx="6" fill="#7BC950" stroke="${LN}" stroke-width="4"/>
    <rect x="-60" y="2" width="120" height="22" rx="10" fill="#6B3F2A" stroke="${LN}" stroke-width="4"/>${fillP('M -60 24 H 60 C 60 46 -60 46 -60 24 Z', '#E9A23B', 5)}
    <circle cx="-24" cy="-38" r="3" fill="#fff"/><circle cx="6" cy="-44" r="3" fill="#fff"/><circle cx="30" cy="-34" r="3" fill="#fff"/></g>`;
}
function kiddiePool(x, y) {
  return `<ellipse cx="${x}" cy="${y + 20}" rx="180" ry="50" fill="#3A86FF" stroke="${LN}" stroke-width="6"/><ellipse cx="${x}" cy="${y}" rx="180" ry="50" fill="#8FD8FF" stroke="${LN}" stroke-width="6"/>` +
    lineP(`M ${x - 80} ${y - 6} q 20 -10 40 0 M ${x + 30} ${y + 10} q 20 -10 40 0`, 4, '#fff');
}
function streetScroll(t, off) {
  let s = retroSky(t) + suburbSilhouette(off * 0.2);
  for (let i = -1; i < 6; i++) {
    const x = wrap(i * 420 - off, 2520, 500);
    s += fillP(`M ${x} 1180 V 860 L ${x + 160} 760 L ${x + 320} 860 V 1180 Z`, ['#F6D776', '#8FD8FF', '#FF8FA3', '#B5E08A', '#C9A0FF', '#FFB347'][((i % 6) + 6) % 6], 6);
    s += `<rect x="${x + 40}" y="900" width="80" height="70" fill="#FFF2B0" stroke="${LN}" stroke-width="5"/><rect x="${x + 190}" y="1040" width="80" height="140" fill="#A8703F" stroke="${LN}" stroke-width="5"/>`;
    s += lineP(`M ${x + 360} 1180 V 1100`, 8) + `<rect x="${x + 340}" y="1070" width="44" height="34" rx="8" fill="#3A86FF" stroke="${LN}" stroke-width="5"/>`;
  }
  s += `<rect x="-300" y="1180" width="1680" height="70" fill="#C9CCD6" stroke="${LN}" stroke-width="5"/><rect x="-300" y="1250" width="1680" height="800" fill="#4A4A5E"/>`;
  for (let i = 0; i < 8; i++) s += `<rect x="${wrap(i * 260 - off * 1.4, 2080, 300)}" y="1420" width="140" height="18" rx="8" fill="#FFE16B"/>`;
  return s;
}

// ---------- Retro-Game-HUD ----------
function pixelText(x, y, str, o = {}) { return txt(x, y, str, { family: 'Pixel', size: 40, fill: '#fff', stroke: LN, sw: 10, ...o }); }
function hpBar(x, y, w, label, pct, col = '#E84855', flash = 0) {
  const segs = 20, filled = Math.round(clamp(pct) * segs), sw = (w - 24) / segs;
  let s = `<rect x="${x}" y="${y}" width="${w}" height="64" fill="${LN}" stroke="#fff" stroke-width="6"/>`;
  for (let i = 0; i < segs; i++) s += `<rect x="${x + 12 + i * sw}" y="${y + 12}" width="${sw - 4}" height="40" fill="${i < filled ? (flash > 0.5 ? '#fff' : col) : '#3A3A4E'}"/>`;
  return s + pixelText(x, y - 30, label, { size: 30, anchor: 'start', sw: 8 }) + pixelText(x + w, y - 30, `${Math.round(pct * 100)}%`, { size: 30, anchor: 'end', sw: 8, fill: col });
}
function pixelBanner(text, k, color = '#FFE16B', y = 640, size = 74) {
  if (k <= 0.001) return '';
  return scaleAt(540, y, k, pixelText(540, y + 10, text, { size, fill: LN, sw: 0, stroke: LN }) + pixelText(540, y, text, { size, fill: color, sw: 14 }), -4);
}
function camcorder(t, stamp, k = 1) {
  if (k <= 0) return '';
  const on = Math.sin(t * 6) > 0;
  let s = `<g opacity="${k}">`;
  s += `<path d="M 70 330 V 290 H 110 M 970 290 H 1010 V 330 M 1010 1560 V 1600 H 970 M 110 1600 H 70 V 1560" fill="none" stroke="#fff" stroke-width="8"/>`;
  if (on) s += `<circle cx="132" cy="372" r="15" fill="#FF2E4D"/>`;
  s += pixelText(160, 374, 'REC', { size: 30, anchor: 'start', sw: 6 }) + pixelText(940, 374, 'SP', { size: 30, anchor: 'end', sw: 6 });
  s += pixelText(120, 1530, stamp, { size: 28, anchor: 'start', sw: 6 });
  return s + `<rect width="1080" height="1920" fill="url(#scan)" opacity="0.12"/><rect width="1080" height="1920" fill="url(#vignette)" opacity="0.6"/></g>`;
}

// ---------- Requisiten ----------
function waterGun(x, y, s = 1, col = '#3A86FF', rot = 0) {
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">${fillP('M -70 -24 H 80 Q 96 -24 96 -8 V 8 Q 96 24 80 24 H -10 L -30 70 H -62 L -46 24 H -70 Z', col, 5)}
    <circle cx="10" cy="-44" r="30" fill="#FFE16B" stroke="${LN}" stroke-width="5"/><rect x="96" y="-8" width="40" height="16" rx="6" fill="#FF8FA3" stroke="${LN}" stroke-width="4"/></g>`;
}
function foamBlaster(x, y, s = 1, rot = 0) {
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">${fillP('M -80 -34 H 70 Q 90 -34 90 -14 V 14 Q 90 34 70 34 H 0 L -20 80 H -56 L -40 34 H -80 Z', '#FF9F1C', 5)}
    <rect x="-60" y="-56" width="90" height="26" rx="8" fill="#FFE16B" stroke="${LN}" stroke-width="4"/><rect x="90" y="-12" width="44" height="24" rx="8" fill="#3A86FF" stroke="${LN}" stroke-width="4"/></g>`;
}
function rocket(x, y, s = 1, rot = 0) {
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">${lineP('M 0 40 V 150', 7, '#A8703F')}${fillP('M -18 -40 H 18 V 50 H -18 Z', '#E84855', 5)}
    ${fillP('M -24 -40 L 0 -84 L 24 -40 Z', '#FFE16B', 5)}${lineP('M -18 0 H 18', 5, '#fff')}</g>`;
}
function flipPhone(x, y, s = 1, t = 0) {
  const lowOn = Math.sin(t * 8) > 0;
  return `<g transform="translate(${x} ${y}) scale(${s})">${fillP('M -50 -120 H 50 V 0 H -50 Z', '#8C93B8', 5)}<rect x="-38" y="-108" width="76" height="90" rx="6" fill="#BDE6FF" stroke="${LN}" stroke-width="4"/>
    ${lineP('M 36 -120 V -170', 8)}<circle cx="36" cy="-174" r="8" fill="${LN}"/>${fillP('M -50 0 H 50 V 120 H -50 Z', '#6C7BF2', 5)}
    ${[0, 1, 2].map(r => [0, 1, 2].map(c => `<rect x="${-34 + c * 26}" y="${14 + r * 30}" width="18" height="18" rx="4" fill="#fff"/>`).join('')).join('')}
    <rect x="-28" y="-90" width="40" height="22" rx="3" fill="none" stroke="${LN}" stroke-width="4"/><rect x="12" y="-84" width="6" height="10" fill="${LN}"/>
    <rect x="-24" y="-86" width="8" height="14" fill="${lowOn ? '#FF2E4D' : '#BDE6FF'}"/>${txt(0, -42, '2%', { size: 26, fill: '#FF2E4D', sw: 0 })}</g>`;
}
function bus(x, y, s = 1) {
  let g = fillP('M -380 -150 H 330 Q 380 -150 380 -100 V 60 H -380 Z', '#FFC21A', 7);
  for (let i = 0; i < 6; i++) g += `<rect x="${-340 + i * 105}" y="-120" width="80" height="70" rx="8" fill="#BDE6FF" stroke="${LN}" stroke-width="5"/>`;
  g += lineP('M -380 -20 H 380', 8) + `<circle cx="-240" cy="70" r="56" fill="#2B2B3B" stroke="${LN}" stroke-width="6"/><circle cx="240" cy="70" r="56" fill="#2B2B3B" stroke="${LN}" stroke-width="6"/>`;
  for (let i = 0; i < 6; i++) g += `<path d="M ${-380 + i * 0} ${-90 + i * 26} l -40 13 l 40 13 Z" fill="#fff" stroke="${LN}" stroke-width="4"/>`;
  return `<g transform="translate(${x} ${y}) scale(${s})">${g}</g>`;
}
function elephant(x, y, s = 1) {
  const g = fillP('M -120 -40 C -120 -120 80 -130 100 -50 C 130 -40 150 0 140 40 L 120 40 C 120 10 110 -10 100 -10 L 100 80 H 60 V 30 H -60 V 80 H -100 V 20 C -120 10 -122 -10 -120 -40 Z', '#9AA0B8', 6) +
    fillP('M 100 -50 C 150 -60 170 0 160 70 C 158 90 140 92 140 70 C 144 20 130 -10 106 -10 Z', '#9AA0B8', 6) +
    fillP('M 40 -100 C 0 -140 -40 -90 -10 -40 C 20 -50 40 -70 40 -100 Z', '#C2C6D6', 5) + `<circle cx="80" cy="-62" r="7" fill="${LN}"/>`;
  return `<g transform="translate(${x} ${y}) scale(${s})">${g}</g>`;
}

// ---------- Effekte ----------
function waterArc(x0, y0, x1, y1, k, t) {
  if (k <= 0) return '';
  let s = '';
  for (let i = 0; i < 14; i++) {
    const u = ((i / 14) + t * 2.5) % 1;
    if (u > k) continue;
    const xx = lerp(x0, x1, u), yy = lerp(y0, y1, u) - Math.sin(u * Math.PI) * 120;
    s += `<circle cx="${xx}" cy="${yy}" r="${10 + 6 * Math.sin(u * Math.PI)}" fill="#8FD8FF" stroke="${LN}" stroke-width="3"/>`;
  }
  return s;
}
function fireworkBurst(cx, cy, r, k, col) {
  if (k <= 0 || k >= 1) return '';
  let s = '';
  for (let i = 0; i < 14; i++) {
    const a = i / 14 * Math.PI * 2, r0 = r * k * 0.3, r1 = r * k;
    s += lineP(`M ${cx + Math.cos(a) * r0} ${cy + Math.sin(a) * r0} L ${cx + Math.cos(a) * r1} ${cy + Math.sin(a) * r1}`, 8, col).replace('<path', `<path opacity="${1 - k}"`);
  }
  return s + sparkle(cx, cy, 40 * (1 - k), '#fff');
}
function dust(cx, cy, k) {
  if (k <= 0 || k >= 1) return '';
  let s = '';
  for (let i = 0; i < 7; i++) { const a = Math.PI + i / 6 * Math.PI, d = 60 + k * 200; s += `<circle cx="${cx + Math.cos(a) * d}" cy="${cy + Math.sin(a) * d * 0.3}" r="${40 + k * 50}" fill="#E8D8B8" stroke="${LN}" stroke-width="4" opacity="${1 - k}"/>`; }
  return s;
}
function dizzyStars(cx, cy, t, r = 110) {
  let s = '';
  for (let i = 0; i < 4; i++) { const a = t * 4 + i * Math.PI / 2; s += sparkle(cx + Math.cos(a) * r, cy + Math.sin(a) * r * 0.35, 24, '#FFE16B'); }
  return s;
}
function confetti(t, k = 1) {
  let s = '';
  for (let i = 0; i < 40; i++) {
    const x = rnd(i) * 1080, y = wrap(rnd(i + 30) * 1920 + t * (300 + rnd(i + 2) * 300), 2100, 100), c = ['#FFE16B', '#FF5C8A', '#3A86FF', '#2EC27E', '#FF9F1C'][i % 5];
    s += `<rect x="${x}" y="${y}" width="18" height="30" rx="4" fill="${c}" transform="rotate(${t * 200 + i * 40} ${x + 9} ${y + 15})" opacity="${k}"/>`;
  }
  return s;
}
