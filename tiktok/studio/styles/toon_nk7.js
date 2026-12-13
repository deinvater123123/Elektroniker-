// =====================================================================
//  Zeichenhelfer Teil 7 für „Yusuf und der Chupacabra“ (Neufassung, Wunsch des Nutzers 2026-12-12):
//  Yusuf ist Ringer (Ego-Hände ohne Handschuhe, Ringerstiefel statt Boxhandschuhe in der Tasche), nach dem Bruch bleibt das Setting dasselbe
//  (die Sackgasse mit dem Tor, nur heller), dazu Grill und Sandwich. Der Chupacabra rennt am Anfang über ein Dach, er schwebt nicht mehr.
//  MX.roofRun (Dach mit rennendem Chupacabra) · NK.fists (Ringer-Fäuste in Ego-Sicht) · NK.boot (Ringerstiefel an der Tasche) · NK.tongs (Grillzange)
//  MXB.wallB (helle Sackgasse) · MXB.grill (Grill mit Flammen, darauf der Chupacabra) · MXB.cooked (Chupacabra-Farben je nach Gargrad)
//  MXB.sandwich (Brötchen, Salat, Tomate, Chupacabra, Gummibärchen, oberes Brötchen) · MXB.abuelaNight (Haustür von Abuela bei Nacht)
//  Alles Vektoren, kein fal.ai.
// =====================================================================
(() => {
  const NK = TOON.nk, MX = NK.mx, MXB = NK.mxb, f = TOON.f, C = NK.C, ink = C.ink;
  const c01 = x => Math.max(0, Math.min(1, x));
  const lp = (a, b, k) => a + (b - a) * k;
  const rnd = (i, k = 0) => { const s = Math.sin(i * 127.1 + k * 311.7 + 17.3) * 43758.5453; return s - Math.floor(s); };
  const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
  const mix = (a, b, k) => { const A = hex(a), B2 = hex(b), q = c01(k); return '#' + A.map((v, i) => Math.round(v + (B2[i] - v) * q).toString(16).padStart(2, '0')).join(''); };
  const S = n => `stroke="${ink}" stroke-width="${n}" stroke-linejoin="round" stroke-linecap="round"`;
  const repl = (s, pairs) => { pairs.forEach(([a, b]) => { s = s.split(a).join(b); }); return s; };
  const E = (x, a, b) => c01((x - a) / (b - a));

  // ---------- Ringerstiefel (rot, an den Schnürsenkeln an der Tasche) ----------
  NK.boot = (k = 1) => `<g transform="scale(${k})"><path d="M -22 -4 L 22 -4 L 19 -30 L -19 -30 Z" fill="#171821" ${S(4)}/>` +
    `<path d="M -24 -4 L 24 -4 L 28 34 C 44 42 56 54 58 70 C 58 86 42 92 26 92 L -28 92 C -36 92 -38 80 -32 68 L -28 30 Z" fill="${C.glove}" ${S(5)}/>` +
    `<path d="M -34 78 L 58 78 L 58 94 L -34 94 Z" fill="#171821" ${S(4)}/>` +
    `<path d="M -14 4 L 14 14 M 14 4 L -14 14 M -14 20 L 14 30 M 14 20 L -14 30" stroke="#f2efe4" stroke-width="4" fill="none" stroke-linecap="round"/>` +
    `<path d="M -18 -2 C -6 20 -10 50 -22 70" stroke="${C.gloveHi}" stroke-width="5" fill="none" stroke-linecap="round" opacity="0.8"/></g>`;

  // ---------- Dach mit rennendem Chupacabra (Anfang: er steht auf dem Dach, nicht in der Luft) ----------
  // o: x (Mitte des Chupacabra), k, roofY (Dachkante), mouth, tongue
  MX.roofRun = (lt, t, o = {}) => {
    const k = o.k || 0.8, roofY = o.roofY || 604, ph = lt * Math.PI * 2 * 2.7, p = 0.1 + 0.55 * (0.5 + 0.5 * Math.sin(ph)), bob = -9 * k * Math.max(0, Math.sin(ph + 1.1));
    let s = `<path d="M 560 ${roofY + 46} L 604 ${roofY} L 1340 ${roofY - 16} L 1340 2100 L 560 2100 Z" fill="#0a0e2b" ${S(9)}/>`;
    s += `<path d="M 560 ${roofY + 46} L 604 ${roofY} L 1340 ${roofY - 16} L 1340 ${roofY + 24} L 600 ${roofY + 44} Z" fill="#171f52" ${S(7)}/>`;
    s += `<path d="M 604 ${roofY} L 1340 ${roofY - 16}" stroke="${C.rim}" stroke-width="7" opacity="0.8"/>`;
    s += `<path d="M 560 ${roofY + 46} L 560 2100" stroke="${C.rim}" stroke-width="5" opacity="0.4"/>`;
    [[700, 900], [940, 900]].forEach(([x, y], i) => {
      s += `<circle cx="${x + 56}" cy="${y + 74}" r="230" fill="url(#nkLamp)" opacity="${(0.4 + 0.06 * Math.sin(t * 3 + i)).toFixed(2)}"/>` +
        `<rect x="${x}" y="${y}" width="112" height="150" rx="8" fill="#ffb347" ${S(7)}/><path d="M ${x + 56} ${y} V ${y + 150} M ${x} ${y + 75} H ${x + 112}" stroke="${ink}" stroke-width="6"/>`;
    });
    s += `<rect x="560" y="${roofY + 46}" width="800" height="1500" fill="url(#nkH1)" opacity="0.25"/>`;
    s += MX.chupaSide(lt, t, { x: o.x, y: roofY - 108 * k + bob, k, rot: -2 + 4 * Math.sin(ph), p, flip: -1, mouth: o.mouth === undefined ? 0.5 : o.mouth, tongue: o.tongue === undefined ? 0.5 : o.tongue });
    return s;
  };

  // ---------- Ringer-Fäuste in Ego-Sicht (wie NK.gloves, nur ohne Handschuhe: Haut, rote Handgelenkbänder, weißes Tape) ----------
  // o: L, R (0..1 Streckung), bump (0..1 beide Fäuste vor der Brust), guard (Wippen 0..1), k, open (0..1 Hand öffnet sich zum Greifen, nur Fäuste ohne Finger-Linien)
  const fistSvg = ext => {
    const fl = 110 + 520 * ext, YB = 2300, skin = C.skin, sh = C.skinSh;
    let s = `<path d="M -80 150 L 92 150 L ${92 + fl} ${YB} L ${-80 - fl} ${YB} Z" fill="${skin}" ${S(8)}/>`;
    s += `<path d="M -80 150 L 6 150 L 6 ${YB} L ${-80 - fl} ${YB} Z" fill="${sh}" opacity="0.5"/>`;
    s += `<path d="M 92 150 L ${92 + fl} ${YB}" stroke="#d9a47c" stroke-width="6" opacity="0.6" fill="none"/><path d="M 30 300 C 40 600 30 900 0 1300" stroke="${sh}" stroke-width="5" fill="none" opacity="0.45"/>`;
    s += `<path d="M -88 86 L 100 86 L 106 172 L -86 172 Z" fill="#d01a2c" ${S(7)}/><path d="M -84 108 L 102 108" stroke="#ff7a86" stroke-width="5" opacity="0.7"/><path d="M -82 152 L 104 152" stroke="#8a0f1c" stroke-width="5" opacity="0.6"/>`;
    const body = 'M -88 92 C -112 30 -106 -60 -80 -104 C -56 -140 -10 -150 12 -144 C 52 -152 98 -132 106 -84 C 118 -34 112 34 92 92 Z';
    s += `<ellipse cx="104" cy="16" rx="30" ry="62" transform="rotate(16 104 16)" fill="${skin}" ${S(7)}/>`;
    s += `<path d="${body}" fill="${skin}" ${S(8)}/><path d="M -88 92 C -112 30 -106 -60 -80 -104 C -60 -100 -50 -40 -52 92 Z" fill="${sh}" opacity="0.5"/>`;
    [-58, -20, 20, 58].forEach((x, i) => { s += `<ellipse cx="${x}" cy="${-116 + (i === 0 || i === 3 ? 14 : 0)}" rx="27" ry="32" fill="${skin}" ${S(6)}/><path d="M ${x - 14} ${-130 + (i === 0 || i === 3 ? 14 : 0)} Q ${x} ${-142 + (i === 0 || i === 3 ? 14 : 0)} ${x + 12} ${-132 + (i === 0 || i === 3 ? 14 : 0)}" stroke="#e2b48c" stroke-width="5" fill="none" stroke-linecap="round" opacity="0.8"/>`; });
    s += `<path d="M -38 -92 C -40 -50 -40 0 -38 40 M 0 -94 C 0 -50 0 0 2 40 M 40 -92 C 42 -50 42 0 40 40" stroke="${ink}" stroke-width="5" fill="none" stroke-linecap="round" opacity="0.7"/>`;
    s += `<path d="M -92 70 L 98 66 L 100 16 L -90 22 Z" fill="#f2efe4" ${S(6)}/><path d="M -90 46 L 98 42" stroke="#c9c4b2" stroke-width="4"/>`;
    return s;
  };
  NK.fists = (lt, t, o = {}) => {
    const k = o.k || 1, g = o.guard === undefined ? 1 : o.guard, bump = c01(o.bump || 0);
    const one = (sd, ext) => {
      const bob = g * (9 * Math.sin(lt * 5.2 + (sd > 0 ? 1.1 : 0)) + 3 * Math.sin(lt * 17)), bx = 540 + sd * 232, by = 1640 + bob, ex = 540 + sd * 52, ey = 1020;
      let x = lp(bx, ex, ext), y = lp(by, ey, ext), sc = lp(1, 0.6, ext), rot = lp(sd * -12, 0, ext);
      x = lp(x, 540 + sd * 70, bump); y = lp(y, o.bumpY === undefined ? 1330 : o.bumpY, bump); sc = lp(sc, 0.82, bump); rot = lp(rot, sd * -22, bump);
      return `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${(sc * k).toFixed(3)}) scale(${sd < 0 ? 1 : -1} 1)">${fistSvg(Math.max(ext, bump * 0.5))}</g>`;
    };
    return one(-1, c01(o.L || 0)) + one(1, c01(o.R || 0));
  };

  // ---------- Grillzange (zwei Metallarme, V-förmig, rechter Arm hält sie) ----------
  // o: x, y (Spitzen der Zange), ang (Drehung in Grad), open (0..1 Spitzen auseinander), len (Länge)
  NK.tongs = (lt, t, o = {}) => {
    const x = o.x === undefined ? 600 : o.x, y = o.y === undefined ? 1200 : o.y, len = o.len || 900, sp = 14 + 56 * c01(o.open === undefined ? 0.3 : o.open);
    return `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(o.ang === undefined ? 12 : o.ang)})">` +
      [-1, 1].map(sd => `<path d="M ${sd * sp} 0 L ${sd * 22} ${len}" stroke="${ink}" stroke-width="30" stroke-linecap="round"/><path d="M ${sd * sp} 0 L ${sd * 22} ${len}" stroke="#aeb6d8" stroke-width="18" stroke-linecap="round"/><path d="M ${sd * (sp - 4)} 10 L ${sd * 18} ${len - 20}" stroke="#e8edff" stroke-width="5" stroke-linecap="round" opacity="0.8"/>`).join('') +
      `<path d="M ${-sp - 22} -24 Q ${-sp - 4} 28 ${-sp + 6} 6 L ${sp - 6} 6 Q ${sp + 4} 28 ${sp + 22} -24" fill="none" stroke="${ink}" stroke-width="22" stroke-linecap="round"/><path d="M ${-sp - 18} -22 Q ${-sp - 2} 22 ${-sp + 6} 4 L ${sp - 6} 4 Q ${sp + 2} 22 ${sp + 18} -22" fill="none" stroke="#aeb6d8" stroke-width="12" stroke-linecap="round"/></g>`;
  };

  // ---------- die helle Sackgasse (dieselbe Lehmmauer mit Tor wie MX.wall, nur heller) ----------
  NK.wallDefs = `<defs>
<linearGradient id="mxDust" gradientUnits="userSpaceOnUse" x1="0" y1="1000" x2="0" y2="1920"><stop offset="0" stop-color="#5568bc"/><stop offset="0.4" stop-color="#34438e"/><stop offset="1" stop-color="#1c2660"/></linearGradient>
<radialGradient id="mxCoal" cx="0.5" cy="0.5" r="0.55"><stop offset="0" stop-color="#ffd27a"/><stop offset="0.35" stop-color="#ff7a1a"/><stop offset="0.8" stop-color="#b32308"/><stop offset="1" stop-color="#3a0a05"/></radialGradient>
</defs>`;
  // o: front, lift (0..1)
  MXB.wallB = (lt, t, o = {}) => {
    const lift = o.lift === undefined ? 1 : o.lift;
    let s = MX.wall(lt, t, { shadow: o.shadow, sy: o.sy, front: '' });
    s = repl(s, [['#26306a', '#4d62ae'], ['#303d80', '#5f75c4'], ['#1a2358', '#34428c'], ['#3a4486', '#5e70b8'], ['#1a1430', '#2d2556'], ['#2b2f50', '#44496f']]);
    s += `<path d="M -100 -100 L 1300 -100 L -100 1200 Z" fill="#d5e2ff" opacity="${(0.12 * lift).toFixed(3)}"/>`;
    [150, 930].forEach(x => { s += `<circle cx="${x}" cy="880" r="560" fill="url(#nkLamp)" opacity="${(0.3 * lift).toFixed(3)}"/>`; });
    return NK.wallDefs + s + (o.front || '');
  };

  // ---------- Gargrad: Chupacabra von Türkis (roh) über Goldbraun (gegrillt) ----------
  MXB.cooked = (svg, cook) => {
    const c = c01(cook);
    return repl(svg, [['#2fa39a', mix('#2fa39a', '#b0662a', c)], ['#8fe0d2', mix('#8fe0d2', '#f0b35e', c)], ['#1f7f78', mix('#1f7f78', '#6e3714', c)], ['#bfeee4', mix('#bfeee4', '#f5d49a', c)]]);
  };

  // ---------- Grill (Ölfass-Hälfte) mit Flammen; o.on = SVG, das auf dem Rost liegt (der Chupacabra) ----------
  // o: flame (0..1 Flammenhöhe), on (SVG auf dem Rost), burst (Zeit im Bild, ab der eine große Flamme aufschießt, sonst undefined), smoke (0..1)
  MXB.grill = (lt, t, o = {}) => {
    const fl = 0.85 + 0.15 * Math.sin(t * 19) * Math.sin(t * 7.3), flame = o.flame === undefined ? 0.6 : o.flame, gy = 1300;
    let s = MXB.wallB(lt, t, {});
    // Fass: Körper, Rand, Beine
    s += `<path d="M 60 ${gy} C 60 1560 250 1660 540 1660 C 830 1660 1020 1560 1020 ${gy} Z" fill="#1a1e3a" ${S(9)}/><path d="M 60 ${gy} C 60 1560 250 1660 540 1660 L 540 ${gy} Z" fill="url(#nkH1)" opacity="0.35"/>`;
    s += `<path d="M 130 1520 C 250 1630 420 1650 540 1650" stroke="${C.rim}" stroke-width="6" fill="none" opacity="0.5"/>`;
    [[150, 1540, 120, 1780], [930, 1540, 960, 1780]].forEach(([x1, y1, x2, y2]) => { s += `<path d="M ${x1} ${y1} L ${x2} ${y2}" stroke="${ink}" stroke-width="40" stroke-linecap="round"/><path d="M ${x1} ${y1} L ${x2} ${y2}" stroke="#2a3060" stroke-width="26" stroke-linecap="round"/>`; });
    // Glut und Rost
    s += `<ellipse cx="540" cy="${gy}" rx="486" ry="156" fill="#07050d" ${S(10)}/><ellipse cx="540" cy="${gy + 6}" rx="456" ry="134" fill="url(#mxCoal)" opacity="${(0.8 + 0.2 * fl).toFixed(2)}"/>`;
    for (let i = 0; i < 26; i++) s += `<circle cx="${f(540 + (rnd(i, 1) - 0.5) * 840)}" cy="${f(gy + (rnd(i, 2) - 0.5) * 200)}" r="${f(5 + 7 * rnd(i, 3))}" fill="${rnd(i, 4) > 0.5 ? '#ffd27a' : '#ff5a14'}" opacity="${(0.45 + 0.45 * Math.abs(Math.sin(t * 6 + i))).toFixed(2)}"/>`;
    // Flammen hinten
    const tongue = (x, h, w, col, a) => `<path d="M ${f(x - w)} ${gy} Q ${f(x - w * 0.6)} ${f(gy - h * 0.55)} ${f(x + 8 * Math.sin(t * 13 + x))} ${f(gy - h)} Q ${f(x + w * 0.6)} ${f(gy - h * 0.5)} ${f(x + w)} ${gy} Z" fill="${col}" opacity="${a}"/>`;
    for (let i = 0; i < 9; i++) { const x = 130 + i * 102, h = (70 + 230 * flame) * (0.55 + 0.45 * Math.abs(Math.sin(t * (7 + i * 0.7) + i * 1.9))) * fl; s += tongue(x, h, 44, '#ff6a1c', 0.9) + tongue(x, h * 0.62, 26, '#ffd05a', 0.95); }
    // Rostbalken (Ellipsenperspektive)
    for (let i = -3; i <= 3; i++) { const u = i / 3.6, w = 486 * Math.sqrt(1 - u * u), y = gy + 156 * u; s += `<path d="M ${f(540 - w)} ${f(y)} L ${f(540 + w)} ${f(y)}" stroke="${ink}" stroke-width="15" stroke-linecap="round"/><path d="M ${f(540 - w)} ${f(y)} L ${f(540 + w)} ${f(y)}" stroke="#7b83ac" stroke-width="8" stroke-linecap="round"/>`; }
    s += `<ellipse cx="540" cy="${gy}" rx="486" ry="156" fill="none" ${S(10)}/><path d="M 80 ${gy - 20} Q 540 ${gy - 190} 1000 ${gy - 20}" stroke="${C.rim}" stroke-width="5" fill="none" opacity="0.5"/>`;
    s += o.on || '';
    // Flammen vorn, niedriger
    for (let i = 0; i < 7; i++) { const x = 170 + i * 123, h = (40 + 130 * flame) * (0.5 + 0.5 * Math.abs(Math.sin(t * (8 + i * 0.9) + i * 2.3))) * fl; s += tongue(x, h, 34, '#ff7a1c', 0.8) + tongue(x, h * 0.55, 18, '#ffe27a', 0.9); }
    if (o.burst !== undefined && lt >= o.burst && lt < o.burst + 0.5) {
      const q = (lt - o.burst) / 0.5, h = 520 * Math.sin(Math.PI * Math.min(1, q * 1.2)) * (1 - 0.3 * q);
      s += `<path d="M 300 ${gy} Q 360 ${f(gy - h * 0.6)} 540 ${f(gy - h)} Q 720 ${f(gy - h * 0.6)} 780 ${gy} Z" fill="#ff6a1c" opacity="0.88"/><path d="M 380 ${gy} Q 430 ${f(gy - h * 0.4)} 540 ${f(gy - h * 0.7)} Q 650 ${f(gy - h * 0.4)} 700 ${gy} Z" fill="#ffd05a" opacity="0.95"/>`;
    }
    // Rauch
    const sm = o.smoke === undefined ? 0.5 : o.smoke;
    for (let i = 0; i < 9; i++) { const ph = ((t * 0.5 + i / 9) % 1), x = 320 + 60 * i + 40 * Math.sin(t * 1.3 + i * 2), y = gy - 60 - ph * 900, r = 50 + 110 * ph; s += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="#cfd6f0" opacity="${(sm * 0.28 * Math.sin(Math.PI * ph)).toFixed(3)}"/>`; }
    return s + (o.front || '');
  };

  // ---------- Sandwich: Holztisch, Brötchen unten, Salat, Tomate, der gegrillte Chupacabra, Gummibärchen, Brötchen oben ----------
  // o: tL, tT, tC, tG, tB (Zeiten, zu denen Salat, Tomate, Chupacabra, Gummibärchen und das obere Brötchen landen), lift (0..1 hochheben), face (Gesicht des Chupacabra)
  MXB.sandwich = (lt, t, o = {}) => {
    const y0 = 1500 - 330 * c01(o.lift || 0), cx = 540;
    const drop = (ta, h = 1000) => { const q = (ta - lt) / 0.3; if (q > 1) return null; const dy = q > 0 ? -h * q * q : -16 * Math.exp(-(lt - ta) * 9) * Math.abs(Math.sin((lt - ta) * 26)); return { dy, sq: lt > ta && lt < ta + 0.12 ? 1 - 0.1 * Math.sin((lt - ta) / 0.12 * Math.PI) : 1 }; };
    let s = MXB.wallB(lt, t, {});
    // Holztisch
    s += `<path d="M -100 1500 L 1180 1500 L 1180 2100 L -100 2100 Z" fill="#9a6a3c" ${S(9)}/>`;
    for (let i = 0; i < 6; i++) s += `<path d="M -100 ${1580 + i * 100} L 1180 ${1580 + i * 100}" stroke="#6e4524" stroke-width="5" opacity="0.7"/>`;
    s += `<path d="M -100 1500 L 1180 1500" stroke="#d6a56a" stroke-width="8" opacity="0.7"/>`;
    const g = (a, fn) => { const d = drop(a); return d ? `<g transform="translate(0 ${f(d.dy)}) translate(${cx} ${y0}) scale(1 ${d.sq.toFixed(3)}) translate(${-cx} ${-y0})">${fn()}</g>` : ''; };
    const stack = () => {
      let r = '';
      // unteres Brötchen
      r += `<path d="M 230 ${y0 - 70} L 850 ${y0 - 70} Q 880 ${y0 - 20} 820 ${y0 + 6} L 260 ${y0 + 6} Q 200 ${y0 - 20} 230 ${y0 - 70} Z" fill="#e6a95a" ${S(8)}/><path d="M 250 ${y0 - 56} L 830 ${y0 - 56}" stroke="#f6d08e" stroke-width="8" opacity="0.8"/>`;
      // Salat
      r += g(o.tL === undefined ? -9 : o.tL, () => { let d = `M 190 ${y0 - 74}`; for (let i = 0; i < 9; i++) d += ` Q ${190 + i * 78 + 20} ${y0 - 124 + (i % 2) * 20} ${190 + (i + 1) * 78} ${y0 - 74}`; return `<path d="${d} Z" fill="#6fd35a" ${S(7)}/><path d="M 230 ${y0 - 92} Q 400 ${y0 - 112} 560 ${y0 - 92} M 520 ${y0 - 96} Q 700 ${y0 - 116} 850 ${y0 - 94}" stroke="#3f9a38" stroke-width="6" fill="none" stroke-linecap="round"/>`; });
      // Tomaten
      r += g(o.tT === undefined ? -9 : o.tT, () => [370, 540, 710].map(x => `<ellipse cx="${x}" cy="${y0 - 108}" rx="98" ry="26" fill="#e63b2e" ${S(6)}/><ellipse cx="${x}" cy="${y0 - 110}" rx="70" ry="14" fill="#ff7a62" opacity="0.8"/>`).join(''));
      // Chupacabra (gegrillt, liegt quer, Kopf links, Füße rechts schauen aus dem Brötchen)
      r += g(o.tC === undefined ? -9 : o.tC, () => MXB.cooked(MXB.sillyChupa(lt, t, { x: cx, y: y0 - 232, k: 0.56, rot: 90, face: o.face || 'ko', fringe: 0.5, stars: false, wob: 0 }), 1));
      // Gummibärchen
      r += g(o.tG === undefined ? -9 : o.tG, () => [[330, 0], [420, 1], [510, 2], [600, 3], [690, 4], [770, 5]].map(([x, i]) => NK.bear(x, y0 - 306 + 10 * Math.sin(i), (rnd(i, 7) - 0.5) * 70, 0.62, ['#ff2d3d', '#ffd23f', '#3fd35e', '#ff8f2b', '#f6f6f2', '#ff5db1'][i])).join(''));
      // oberes Brötchen
      r += g(o.tB === undefined ? -9 : o.tB, () => {
        let seeds = ''; for (let i = 0; i < 16; i++) seeds += `<ellipse cx="${f(330 + rnd(i, 3) * 420)}" cy="${f(y0 - 400 + rnd(i, 4) * 70 + 0.0006 * Math.pow(330 + rnd(i, 3) * 420 - 540, 2))}" rx="9" ry="5" transform="rotate(${f((rnd(i, 5) - 0.5) * 80)} ${f(330 + rnd(i, 3) * 420)} ${f(y0 - 380)})" fill="#fff3d0" opacity="0.9"/>`;
        return `<path d="M 200 ${y0 - 316} Q 190 ${y0 - 470} 540 ${y0 - 490} Q 890 ${y0 - 470} 880 ${y0 - 316} Q 870 ${y0 - 296} 800 ${y0 - 296} L 280 ${y0 - 296} Q 210 ${y0 - 296} 200 ${y0 - 316} Z" fill="#e6a95a" ${S(8)}/>` + seeds +
          `<path d="M 270 ${y0 - 410} Q 340 ${y0 - 462} 470 ${y0 - 474}" stroke="#f6d08e" stroke-width="9" fill="none" stroke-linecap="round" opacity="0.9"/>`;
      });
      return r;
    };
    s += stack();
    return s + (o.front || '');
  };

  // ---------- Haustür von Abuela bei Nacht (dieselbe Tür, Nachtfarben, Mond, Sterne) ----------
  MXB.abuelaNight = (lt, t, o = {}) => {
    const defs = `<defs><linearGradient id="nkBSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#090e33"/><stop offset="0.6" stop-color="#1c2a6c"/><stop offset="1" stop-color="#3a4e9c"/></linearGradient></defs>`;
    let s = MXB.abuela(lt, t, { open: o.open, spoon: o.spoon, front: '' });
    s = repl(s, [['#2fb5ad', '#215a8c'], ['#ffb42e', '#27306a'], ['#d4472f', '#1b2358'], ['#b8391f', '#12183f'], ['#d6402f', '#6f86d8'], ['#8a4f2a', '#5b3520'], ['#6a3a1e', '#42240f'], ['#ffb347', '#222f78'], ['#ffcf70', '#2b3a8c']]);
    let sky = `<circle cx="150" cy="70" r="140" fill="url(#nkHalo)"/><circle cx="150" cy="70" r="66" fill="${C.moon}" ${S(7)}/><circle cx="130" cy="50" r="14" fill="#cdd9f5"/><circle cx="172" cy="92" r="9" fill="#cdd9f5"/>`;
    for (let i = 0; i < 22; i++) sky += `<circle cx="${f(300 + rnd(i, 1) * 900)}" cy="${f(-20 + rnd(i, 2) * 240)}" r="${f(3 + rnd(i, 3) * 4)}" fill="#e8efff" opacity="${(0.4 + 0.5 * Math.abs(Math.sin(t * 1.3 + i))).toFixed(2)}"/>`;
    s = s.replace('fill="url(#nkBSky)"/>', 'fill="url(#nkBSky)"/>' + sky);
    return NK.defs() + defs + s + (o.front || '');
  };
})();
