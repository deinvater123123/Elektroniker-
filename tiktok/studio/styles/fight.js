// =====================================================================
//  Fight-Club-Paket (Cartoon): muskulöse Kämpfer, Underground-Kulisse
// =====================================================================
const FIGHTERS = {
  wrestler: { skin: '#C9A27E', shade: '#A07A58', hair: '#22180F', beard: '#22180F', suit: '#8B1E3F', trim: '#E0B040', shoes: '#2B2B3B' },
  titan:    { skin: '#C8834A', shade: '#9A5A2B', suit: '#151515', trim: '#E84855', shoes: '#151515' },
};
const mirror = d => d.replace(/(-?\d+(\.\d+)?)\s+(-?\d+(\.\d+)?)/g, (m, x, _a, y) => `${-parseFloat(x)} ${y}`);
function fArm(side, F, bulge, hand) {
  const up = `M -230 168 C ${-262 - bulge} 220 ${-262 - bulge} 282 -238 322 L -170 322 C -160 282 -158 220 -168 186 Z`;
  const fore = 'M -236 316 C -250 360 -246 410 -232 442 L -188 442 C -180 402 -176 362 -172 316 Z';
  const veins = 'M -226 226 q 12 30 -4 62 M -214 350 q -8 30 4 70';
  const m = side > 0 ? mirror : x => x;
  let g = fillP(m(up), F.skin, 7) + fillP(m(fore), F.skin, 7);
  if (bulge > 10) g += lineP(m(veins), 4, F.shade);
  g += `<circle cx="${side * -210}" cy="470" r="38" fill="${hand || F.skin}" stroke="${LN}" stroke-width="7"/>` + lineP(m('M -238 462 L -182 462 M -236 480 L -184 480'), 4, '#fff');
  return g;
}
function fLegs(F, highTop) {
  let g = '';
  for (const side of [-1, 1]) {
    const m = side > 0 ? mirror : x => x;
    g += fillP(m('M -104 470 C -124 540 -116 600 -92 642 L -40 642 C -30 600 -22 540 -10 470 Z'), F.skin, 7);
    g += fillP(m('M -90 636 C -98 680 -94 720 -86 744 L -44 744 C -38 720 -36 680 -42 636 Z'), F.skin, 7);
    g += fillP(m(highTop ? 'M -98 700 L -34 700 Q -22 700 -22 714 L -22 770 L -112 770 L -112 744 Q -110 700 -98 700 Z' : 'M -100 742 L -30 742 Q -18 742 -18 756 L -18 770 L -112 770 L -112 756 Q -112 742 -100 742 Z'), F.shoes, 6);
    if (highTop) g += lineP(m('M -84 712 L -48 712 M -84 728 L -48 728 M -84 744 L -48 744'), 3, '#fff');
  }
  return g;
}
function titanFighter(o = {}) {
  const { x = 780, y = 730, s = 1, rot = 0, look = [-1, 0], t = 0, shout = 1 } = o, F = FIGHTERS.titan;
  let g = fLegs(F, false);
  g += fillP('M -96 392 H 96 L 108 482 H 10 L 0 458 L -10 482 H -108 Z', F.suit, 7) + lineP('M -96 402 H 96', 8, F.trim);
  for (const side of [-1, 1]) g += fArm(side, F, 22);
  g += fillP('M -48 36 L -60 112 L 60 112 L 48 36 Z', F.skin, 7);
  g += fillP('M -178 126 C -208 152 -202 232 -162 302 C -132 352 -102 380 -90 398 L 90 398 C 102 380 132 352 162 302 C 202 232 208 152 178 126 C 122 100 62 96 0 98 C -62 96 -122 100 -178 126 Z', F.skin, 7);
  for (const side of [-1, 1]) {
    const m = side > 0 ? mirror : v => v;
    g += fillP(m('M -152 142 C -122 120 -42 120 -8 136 C -10 192 -22 228 -62 234 C -112 240 -152 212 -160 176 Z'), F.skin, 6);
    g += `<circle cx="${side * 184}" cy="150" r="60" fill="${F.skin}" stroke="${LN}" stroke-width="7"/>`;
    g += lineP(m('M -150 300 Q -120 330 -96 380'), 5, F.shade);
  }
  g += lineP('M 0 244 V 390 M -56 278 Q 0 290 56 278 M -52 318 Q 0 330 52 318 M -48 356 Q 0 366 48 356', 6, F.shade);
  g += lineP('M -120 168 q 20 26 4 56 M 116 172 q -16 28 -2 54', 4, F.shade);
  // Kopf
  g += `<circle cx="-66" cy="0" r="15" fill="${F.skin}" stroke="${LN}" stroke-width="6"/><circle cx="66" cy="0" r="15" fill="${F.skin}" stroke="${LN}" stroke-width="6"/>`;
  g += fillP('M -66 -10 C -70 -72 -40 -98 0 -98 C 40 -98 70 -72 66 -10 C 64 32 40 64 0 66 C -40 64 -64 32 -66 -10 Z', F.skin, 7);
  g += `<ellipse cx="-24" cy="-74" rx="18" ry="8" fill="#fff" opacity="0.35" transform="rotate(-20 -24 -74)"/>` + lineP('M 18 -76 l 8 10 l -6 8 l 8 10', 4, F.shade);
  g += lineP('M -50 -30 L -12 -18 M 50 -30 L 12 -18', 9);
  for (const side of [-1, 1]) g += `<ellipse cx="${side * 28}" cy="-6" rx="13" ry="9" fill="#fff" stroke="${LN}" stroke-width="5"/><circle cx="${side * 28 + look[0] * 6}" cy="${-6 + look[1] * 4}" r="5" fill="${LN}"/>`;
  g += lineP('M -6 2 L -10 22 L 6 22', 5);
  const mh = 14 + 16 * shout;
  g += fillP(`M -30 34 Q 0 ${30 - 4 * shout} 30 34 Q 26 ${34 + mh} 0 ${36 + mh} Q -26 ${34 + mh} -30 34 Z`, '#6B1020', 6) + `<path d="M -26 36 Q 0 32 26 36 L 24 44 Q 0 40 -24 44 Z" fill="#fff"/>`;
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">${g}</g>`;
}
function wrestlerFighter(o = {}) {
  const { x = 300, y = 730, s = 1, rot = 0, look = [1, 0], t = 0 } = o, F = FIGHTERS.wrestler;
  let g = fLegs(F, true);
  for (const side of [-1, 1]) g += fArm(side, F, 8, '#F4F1EA');
  g += fillP('M -52 34 L -64 112 L 64 112 L 52 34 Z', F.skin, 7);
  g += fillP('M -164 130 C -194 172 -190 262 -154 332 C -134 372 -116 392 -104 408 L 104 408 C 116 392 134 372 154 332 C 190 262 194 172 164 130 C 112 104 56 100 0 102 C -56 100 -112 104 -164 130 Z', F.skin, 7);
  for (const side of [-1, 1]) g += `<circle cx="${side * 170}" cy="152" r="54" fill="${F.skin}" stroke="${LN}" stroke-width="7"/>`;
  g += fillP('M -130 142 L -100 136 L -56 186 Q 0 204 56 186 L 100 136 L 130 142 C 152 222 152 302 140 362 C 132 402 120 432 114 472 L 10 488 L 0 462 L -10 488 L -114 472 C -120 432 -132 402 -140 362 C -152 302 -152 222 -130 142 Z', F.suit, 7);
  g += lineP('M -100 140 L -56 186 Q 0 204 56 186 L 100 140', 7, F.trim) + lineP('M -120 300 Q 0 330 120 300', 5, '#6E1530');
  // Kopf mit Blumenkohlohren und Bart
  for (const side of [-1, 1]) g += blob([[side * 66, -6, 14], [side * 72, 8, 12], [side * 64, 18, 10]], '#B98F6B', 5);
  g += fillP('M -64 -8 C -68 -70 -38 -96 0 -96 C 38 -96 68 -70 64 -8 C 62 34 38 66 0 68 C -38 66 -62 34 -64 -8 Z', F.skin, 7);
  g += fillP('M -68 -14 C -74 -122 74 -122 68 -14 C 54 -50 -54 -50 -68 -14 Z', F.hair, 6);
  g += fillP('M -64 4 C -62 58 -32 90 0 92 C 32 90 62 58 64 4 C 46 30 20 32 0 30 C -20 32 -46 30 -64 4 Z', F.beard, 6);
  g += fillP('M -30 30 Q 0 18 30 30 Q 0 26 -30 30 Z', F.beard, 5) + lineP('M -16 42 Q 2 48 18 40', 4, '#C9A27E');
  g += lineP('M -48 -26 H -14 M 14 -26 H 48', 9);
  for (const side of [-1, 1]) g += `<ellipse cx="${side * 28}" cy="-8" rx="13" ry="7" fill="#fff" stroke="${LN}" stroke-width="5"/><circle cx="${side * 28 + look[0] * 6}" cy="${-8 + look[1] * 3}" r="5" fill="${LN}"/>` + lineP(`M ${side * 28 - 14} -13 H ${side * 28 + 14}`, 5);
  g += lineP('M -6 0 L -10 18 L 6 18', 5);
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">${g}</g>`;
}
function fightClubSet(t) {
  let s = `<rect x="-300" y="-300" width="1680" height="2520" fill="#1C141F"/>`;
  for (let r = 0; r < 34; r++) for (let c = -1; c < 14; c++) s += `<rect x="${c * 90 + (r % 2) * 45}" y="${r * 44}" width="86" height="40" fill="${rnd(r * 17 + c) > 0.5 ? '#2C1F2B' : '#271B26'}"/>`;
  let fence = '';
  for (let i = -20; i < 40; i++) fence += `M ${i * 60} 300 L ${i * 60 + 1300} 1600 M ${i * 60} 300 L ${i * 60 - 1300} 1600 `;
  s += `<path d="${fence}" stroke="#8C93B8" stroke-width="2" opacity="0.18"/>`;
  s += `<polygon points="470,120 610,120 1000,1600 80,1600" fill="#FFF2B0" opacity="0.10"/><ellipse cx="540" cy="1520" rx="460" ry="70" fill="#FFF2B0" opacity="0.10"/>`;
  s += lineP('M 540 0 V 110', 4) + `<path d="M 500 110 H 580 L 560 140 H 520 Z" fill="#3A3A4E" stroke="${LN}" stroke-width="4"/><circle cx="540" cy="150" r="16" fill="#FFF2B0"/>`;
  for (let i = 0; i < 5; i++) s += `<circle cx="${180 + i * 190}" cy="${500 + (i % 2) * 120}" r="${120 + i * 15}" fill="#fff" opacity="0.035"/>`;
  return s;
}
function crowd(t, y0 = 1530) {
  let s = '';
  for (let row = 0; row < 2; row++) for (let i = -1; i < 13; i++) {
    const x = i * 90 + (row ? 45 : 0) + Math.sin(t * 3 + i) * 4, y = y0 + row * 120 + rnd(i + row * 31) * 30;
    s += `<circle cx="${x}" cy="${y}" r="38" fill="${row ? '#0B080D' : '#140F17'}"/><path d="M ${x - 70} ${y + 200} C ${x - 70} ${y + 60} ${x + 70} ${y + 60} ${x + 70} ${y + 200} Z" fill="${row ? '#0B080D' : '#140F17'}"/>`;
    if (rnd(i * 7 + row) > 0.7) s += `<rect x="${x + 30}" y="${y - 70}" width="30" height="48" rx="6" fill="#0B080D"/><rect x="${x + 34}" y="${y - 66}" width="22" height="34" rx="3" fill="#BDE6FF" opacity="0.8"/>`;
    if (rnd(i * 11 + row) > 0.8) s += `<path d="M ${x - 40} ${y + 40} L ${x - 64} ${y - 50}" stroke="${row ? '#0B080D' : '#140F17'}" stroke-width="26" stroke-linecap="round"/><circle cx="${x - 66}" cy="${y - 58}" r="20" fill="${row ? '#0B080D' : '#140F17'}"/>`;
  }
  return s;
}
