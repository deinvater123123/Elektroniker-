// =====================================================================
//  Zeichenhelfer Teil 5 für „Yusuf und der Chupacabra“ (Mexiko, 2026-12-12). Nur Vektoren, kein fal.ai.
//  Dunkel (TOON.nk.mx): plaza (Dorfplatz mit Kirche, Arkaden, Lichterketten und der riesigen Piñata), pinata, roofPeek (Chupacabra späht über die Dachkante),
//                       wall (Sackgasse mit verriegeltem Tor und wachsendem Schatten), river (Fluss mit der weinenden Frau, La Llorona), eyesCold
//  Hell (TOON.nk.mxb):  fiesta (Sonne, Papel picado, Sombrero-Publikum, Balken), hang + sillyChupa (der Chupacabra als Piñata an der Schnur, Gesichter, Fell
//                       fällt ab, am Ende ein dünner Kojote mit Räude), candy (Bonbonschauer), candyRain, abuela (Haustür von Abuela Rosa)
// =====================================================================
(() => {
  const NK = TOON.nk, MX = NK.mx, f = TOON.f, C = NK.C, ink = C.ink, B = NK.B;
  const c01 = x => Math.max(0, Math.min(1, x));
  const lp = (a, b, k) => a + (b - a) * k;
  const rnd = (i, k = 0) => { const s = Math.sin(i * 127.1 + k * 311.7 + 17.3) * 43758.5453; return s - Math.floor(s); };
  const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
  const mix = (a, b, k) => { const A = hex(a), B2 = hex(b), q = c01(k); return '#' + A.map((v, i) => Math.round(v + (B2[i] - v) * q).toString(16).padStart(2, '0')).join(''); };
  const S = n => `stroke="${ink}" stroke-width="${n}" stroke-linejoin="round" stroke-linecap="round"`;
  const pt = p => f(p[0]) + ' ' + f(p[1]);
  const MXB = NK.mxb = {};

  const baseDefs = MX.defs;
  MX.defs = () => baseDefs() + `<defs>
<radialGradient id="mxEyeCold"><stop offset="0" stop-color="#e8fbff" stop-opacity="0.95"/><stop offset="0.35" stop-color="#7fe0ff" stop-opacity="0.38"/><stop offset="1" stop-color="#7fe0ff" stop-opacity="0"/></radialGradient>
</defs>`;

  // Kalte Augen (La Llorona): wie NK.eyes, nur bläulich-weiß
  MX.eyesCold = (x, y, d, r, a, blink = 1) => {
    if (a <= 0.01) return '';
    const ry = Math.max(0.6, r * 0.55 * blink);
    const e = cx => `<circle cx="${f(cx)}" cy="${f(y)}" r="${f(r * 3.6)}" fill="url(#mxEyeCold)"/><ellipse cx="${f(cx)}" cy="${f(y)}" rx="${f(r)}" ry="${f(ry)}" fill="#bfefff"/><ellipse cx="${f(cx)}" cy="${f(y)}" rx="${f(r * 0.5)}" ry="${f(ry * 0.6)}" fill="#ffffff"/>`;
    return `<g opacity="${Math.min(1, a).toFixed(2)}">${NK.defs()}${MX.defs()}${e(x - d / 2)}${e(x + d / 2)}</g>`;
  };

  // ---------- Piñata: siebenzackiger Stern aus Pappmaché mit Fransen ----------
  // o: x, y (Mitte), k, rot, dim (0..1 abdunkeln für die Nacht), swing (Grad, Pendeln)
  MX.pinata = (lt, t, o = {}) => {
    const k = o.k || 1, dim = o.dim === undefined ? 0.35 : o.dim, sw = o.swing === undefined ? 5 : o.swing, rot = (o.rot || 0) + sw * Math.sin(lt * 1.7);
    const cols = [B.pink, B.yellow, B.cyan, B.orange, '#8fe36a', B.pink, B.yellow], n = 7, R = 150, r = 74;
    let g = `<g transform="translate(${f(o.x === undefined ? 540 : o.x)} ${f(o.y === undefined ? 500 : o.y)}) rotate(${f(rot)}) scale(${k})">`;
    g += `<path d="M 0 -${R + 130} L 0 -${R - 10}" stroke="${ink}" stroke-width="12" stroke-linecap="round"/><path d="M 0 -${R + 130} L 0 -${R - 10}" stroke="#c9a96a" stroke-width="6" stroke-linecap="round"/>`;
    for (let i = 0; i < n; i++) {
      const a0 = -Math.PI / 2 + (i - 0.5) * 2 * Math.PI / n, a1 = -Math.PI / 2 + i * 2 * Math.PI / n, a2 = -Math.PI / 2 + (i + 0.5) * 2 * Math.PI / n;
      const p0 = [Math.cos(a0) * r, Math.sin(a0) * r], p1 = [Math.cos(a1) * R, Math.sin(a1) * R], p2 = [Math.cos(a2) * r, Math.sin(a2) * r];
      g += `<path d="M 0 0 L ${pt(p0)} L ${pt(p1)} L ${pt(p2)} Z" fill="${cols[i]}" ${S(7)}/>`;
      for (let j = 1; j <= 3; j++) { const u = j / 4; g += `<path d="M ${f(lp(p0[0], p1[0], u))} ${f(lp(p0[1], p1[1], u))} L ${f(lp(p2[0], p1[0], u))} ${f(lp(p2[1], p1[1], u))}" stroke="${ink}" stroke-width="3.5" opacity="0.5" fill="none"/>`; }
      g += `<path d="M ${pt(p1)} l ${f(Math.cos(a1 + 0.5) * 36)} ${f(Math.sin(a1 + 0.5) * 36)} M ${pt(p1)} l ${f(Math.cos(a1 - 0.5) * 36)} ${f(Math.sin(a1 - 0.5) * 36)}" stroke="${cols[(i + 2) % 7]}" stroke-width="9" stroke-linecap="round"/>`;
    }
    g += `<circle cx="0" cy="0" r="${r * 0.82}" fill="${B.yellow}" ${S(7)}/><circle cx="0" cy="0" r="${r * 0.5}" fill="${B.pink}" ${S(5)}/><circle cx="-${r * 0.2}" cy="-${r * 0.2}" r="${r * 0.14}" fill="#fff" opacity="0.8"/>`;
    // Nachtdämpfung über dem ganzen Stern
    const star = []; for (let i = 0; i < n * 2; i++) { const a = -Math.PI / 2 + i * Math.PI / n - Math.PI / n / 1000; star.push(pt([Math.cos(a) * (i % 2 ? r : R), Math.sin(a) * (i % 2 ? r : R)])); }
    g += `<path d="M ${star.join(' L ')} Z" fill="#070a26" opacity="${dim.toFixed(2)}"/>`;
    return g + `</g>`;
  };

  // ---------- Dorfplatz mit Kirche, Arkaden, Lichterketten und der Piñata ----------
  // o: mx/my/mr (Mond), px/py (Piñata), pinata (an/aus), front, behind
  MX.plaza = (lt, t, o = {}) => {
    const mx = o.mx === undefined ? 250 : o.mx, my = o.my === undefined ? 500 : o.my, mr = o.mr || 290, hz = 1090, fl = 0.88 + 0.12 * Math.sin(t * 17) * Math.sin(t * 5.3);
    let s = NK.defs() + MX.defs() + NK.sky(t, { mx, my, mr }) + (o.behind || '');
    const wallC = '#1f2c63', wallC2 = '#2a3874';
    // Kirche: Fassade mit Giebel, Rosette, Tür, zwei Türme mit Kuppeln
    const cx0 = 640;
    [-1, 1].forEach(sd => {
      const x0 = cx0 + sd * 210 - 56, x1 = x0 + 112;
      s += `<path d="M ${x0} ${hz} L ${x0} 590 L ${x1} 590 L ${x1} ${hz} Z" fill="#26306a" ${S(8)}/><path d="M ${x0} ${hz} L ${x0} 590 L ${(x0 + x1) / 2} 590 L ${(x0 + x1) / 2} ${hz} Z" fill="url(#nkH1)" opacity="0.45"/>`;
      s += `<path d="M ${x0 - 8} 590 L ${x0 - 8} 700 L ${x1 + 8} 700 L ${x1 + 8} 590 Z" fill="#2e3a78" ${S(7)}/><path d="M ${x0 + 18} 700 L ${x0 + 18} 628 Q ${(x0 + x1) / 2} 596 ${x1 - 18} 628 L ${x1 - 18} 700 Z" fill="#05061a" ${S(5)}/>`;
      s += `<path d="M ${x0 - 12} 590 Q ${(x0 + x1) / 2} 440 ${x1 + 12} 590 Z" fill="#0b0f2e" ${S(7)}/><path d="M ${(x0 + x1) / 2} 470 L ${(x0 + x1) / 2} 410 M ${(x0 + x1) / 2 - 18} 436 L ${(x0 + x1) / 2 + 18} 436" stroke="${ink}" stroke-width="9" stroke-linecap="round"/>`;
      s += `<path d="M ${x1 + 8} 590 L ${x1 + 8} ${hz}" stroke="${C.rim}" stroke-width="5" opacity="0.5"/>`;
    });
    s += `<path d="M ${cx0 - 190} ${hz} L ${cx0 - 190} 760 L ${cx0 - 130} 700 Q ${cx0} 600 ${cx0 + 130} 700 L ${cx0 + 190} 760 L ${cx0 + 190} ${hz} Z" fill="${wallC2}" ${S(8)}/>`;
    s += `<path d="M ${cx0 - 190} ${hz} L ${cx0 - 190} 760 L ${cx0 - 130} 700 Q ${cx0 - 60} 640 ${cx0} 628 L ${cx0} ${hz} Z" fill="url(#nkH1)" opacity="0.4"/><path d="M ${cx0 - 130} 700 Q ${cx0} 600 ${cx0 + 130} 700" stroke="${C.rim}" stroke-width="6" fill="none" opacity="0.65"/><path d="M ${cx0 + 190} 760 L ${cx0 + 190} ${hz}" stroke="${C.rim}" stroke-width="5" opacity="0.5"/>`;
    s += `<circle cx="${cx0}" cy="800" r="48" fill="#070a1c" ${S(7)}/><circle cx="${cx0}" cy="800" r="30" fill="#ffb347" opacity="${(0.5 * fl).toFixed(2)}"/><path d="M ${cx0 - 30} 800 H ${cx0 + 30} M ${cx0} 770 V 830" stroke="${ink}" stroke-width="5"/>`;
    s += `<path d="M ${cx0 - 56} ${hz} L ${cx0 - 56} 930 Q ${cx0} 850 ${cx0 + 56} 930 L ${cx0 + 56} ${hz} Z" fill="#ffb347" ${S(8)}/><circle cx="${cx0}" cy="${hz - 40}" r="${f(210 * fl)}" fill="url(#nkLamp)" opacity="0.6"/><path d="M ${cx0 - 56} ${hz} L ${cx0 - 56} 930 Q ${cx0} 850 ${cx0 + 56} 930 L ${cx0 + 56} ${hz}" stroke="${ink}" stroke-width="8" fill="none"/>`;
    // Arkadengebäude links und rechts (Lehm, Flachdach, Bögen, beleuchtete Fenster)
    [[-1, -120, 400], [1, 900, 1200]].forEach(([sd, xa, xb], j) => {
      const top = 800 + 30 * j, col = j ? mix(wallC, '#3a2a5c', 0.5) : wallC;
      s += `<path d="M ${xa} ${hz + 40} L ${xa} ${top} L ${xb} ${top - 10} L ${xb} ${hz + 40} Z" fill="${col}" ${S(8)}/><path d="M ${xa} ${top} L ${xb} ${top - 10} L ${xb} ${top + 40} L ${xa} ${top + 40} Z" fill="${mix(col, '#000', 0.2)}" ${S(6)}/><path d="M ${xa} ${top} L ${xb} ${top - 10}" stroke="${C.rim}" stroke-width="6" opacity="0.65"/>`;
      s += `<path d="M ${xa} ${hz + 40} L ${xa} ${top} L ${xb} ${top - 10} L ${xb} ${hz + 40} Z" fill="url(#nkH1)" opacity="0.28"/>`;
      for (let i = 0; i < 3; i++) { const ax = xa + 30 + i * ((xb - xa - 30) / 3), aw = (xb - xa - 30) / 3 - 34; s += `<path d="M ${f(ax)} ${hz + 40} L ${f(ax)} ${hz - 90} A ${f(aw / 2)} ${f(aw / 2)} 0 0 1 ${f(ax + aw)} ${hz - 90} L ${f(ax + aw)} ${hz + 40} Z" fill="#05061a" ${S(6)}/>`; if ((i + j) % 2 === 0) s += `<rect x="${f(ax + aw * 0.3)}" y="${hz - 70}" width="${f(aw * 0.4)}" height="60" fill="#ffb347" opacity="${(0.65 * fl).toFixed(2)}"/>`; }
      [0.3, 0.72].forEach((u, i) => { const wx = lp(xa, xb, u), lit = (i + j) % 2 === 1; s += `<rect x="${f(wx - 24)}" y="${top + 56}" width="48" height="74" fill="${lit ? '#ffb347' : '#070a1c'}" ${S(5)}/>`; if (lit) s += `<circle cx="${f(wx)}" cy="${top + 93}" r="120" fill="url(#nkLamp)" opacity="0.4"/>`; });
    });
    // Boden: Pflaster
    s += `<rect x="-300" y="${hz}" width="1700" height="1000" fill="url(#mxDust)"/>`;
    for (let i = -8; i <= 8; i++) s += `<path d="M ${f(540 + i * 20)} ${hz} L ${f(540 + i * 230)} 2000" stroke="#2c3d86" stroke-width="3" opacity="0.3"/>`;
    for (let z = 1, k = 0; k < 12; z *= 1.22, k++) s += `<path d="M -300 ${f(hz + 40 * z)} L 1400 ${f(hz + 40 * z)}" stroke="#2c3d86" stroke-width="${f(2 + k * 0.4)}" opacity="0.3"/>`;
    s += `<rect x="-300" y="${hz}" width="1700" height="1000" fill="url(#nkH1)" opacity="0.18"/>`;
    s += `<path d="M ${cx0 - 140} ${hz} L ${cx0 + 140} ${hz} L ${cx0 + 360} 1700 L ${cx0 - 300} 1700 Z" fill="url(#nkLamp)" opacity="${(0.18 * fl).toFixed(2)}"/>`;
    // Lichterketten quer über den Platz
    [[620, 770, 650], [560, 700, 600]].forEach(([y0, ym, y1], si) => {
      let d = ''; const pos = u => [lp(-60, 1140, u), lp(lp(y0, y1, u), ym, 4 * u * (1 - u))];
      for (let j = 0; j <= 24; j++) d += (j ? ' L ' : 'M ') + pt(pos(j / 24));
      s += `<path d="${d}" fill="none" stroke="${ink}" stroke-width="4"/>`;
      for (let j = 1; j < 12; j++) { const p = pos(j / 12), b = 0.85 + 0.15 * Math.sin(t * 17 + j * 2.3 + si); s += `<circle cx="${f(p[0])}" cy="${f(p[1] + 12)}" r="46" fill="url(#nkLamp)" opacity="${(0.4 * b).toFixed(2)}"/><circle cx="${f(p[0])}" cy="${f(p[1] + 12)}" r="9" fill="#ffe7a8" ${S(2.5)}/>`; }
    });
    if (o.pinata !== false) s += `<path d="M -60 290 Q 540 380 1140 280" stroke="${ink}" stroke-width="8" fill="none"/>` + MX.pinata(lt, t, { x: o.px === undefined ? 560 : o.px, y: o.py === undefined ? 520 : o.py, k: o.pk || 1.15 });
    s += `<rect x="-900" y="${hz - 180}" width="2900" height="330" fill="url(#nkFog)" opacity="0.8"/>`;
    return s + (o.front || '');
  };

  // ---------- Der Chupacabra späht über die Dachkante (Blick von unten) ----------
  // o: mouth, eyes, k (Maßstab des Kopfes), rise (0..1 wie weit der Kopf über die Kante kommt), front
  MX.roofPeek = (lt, t, o = {}) => {
    const rise = o.rise === undefined ? 1 : o.rise;
    let s = NK.defs() + MX.defs() + NK.sky(t, { mx: o.mx === undefined ? 800 : o.mx, my: o.my === undefined ? 380 : o.my, mr: o.mr || 300 });
    s += MX.chupaFront(lt, t, { x: 540 + 8 * Math.sin(lt * 1.3), y: lp(1320, 760, rise), k: o.k || 1.25, mouth: o.mouth || 0, tongue: o.tongue || 0, eyes: o.eyes === undefined ? 1 : o.eyes });
    // Brüstung und Lehmwand mit Dachbalken
    s += `<path d="M -100 1060 L 1180 1060 L 1180 1960 L -100 1960 Z" fill="#232f68" ${S(9)}/><path d="M -100 1060 L 1180 1060 L 1180 1960 L -100 1960 Z" fill="url(#nkH1)" opacity="0.3"/>`;
    s += `<path d="M -120 1010 L 1200 1010 L 1200 1100 L -120 1100 Z" fill="#2c3977" ${S(9)}/><path d="M -120 1010 L 1200 1010" stroke="${C.rim}" stroke-width="7" opacity="0.75"/>`;
    for (let i = 0; i < 8; i++) s += `<ellipse cx="${f(60 + i * 150)}" cy="1170" rx="30" ry="34" fill="#0a0c20" ${S(6)}/><ellipse cx="${f(54 + i * 150)}" cy="1166" rx="10" ry="12" fill="#1c2250" opacity="0.8"/>`;
    for (let i = 0; i < 7; i++) s += `<path d="M ${f(20 + i * 190)} 1300 l 60 90 m -30 130 l 80 60" stroke="#1a2358" stroke-width="5" fill="none" opacity="0.6"/>`;
    // Klauen, die die Kante greifen
    [250, 830].forEach((x, j) => {
      s += `<ellipse cx="${x}" cy="1006" rx="86" ry="42" fill="#080a16" ${S(7)}/>`;
      for (let i = 0; i < 4; i++) { const fx = x - 60 + i * 40, wig = 5 * Math.sin(lt * 5 + i + j); s += `<path d="M ${f(fx)} 1010 L ${f(fx + wig)} 1090" stroke="${ink}" stroke-width="32" stroke-linecap="round"/><path d="M ${f(fx)} 1010 L ${f(fx + wig)} 1090" stroke="#080a16" stroke-width="22" stroke-linecap="round"/><path d="M ${f(fx - 9 + wig)} 1100 L ${f(fx + wig)} 1148 L ${f(fx + 9 + wig)} 1100 Z" fill="#e6e1cf" ${S(4)}/>`; }
    });
    s += `<rect x="-300" y="1200" width="1700" height="500" fill="url(#nkFog)" opacity="0.4"/>`;
    return s + (o.front || '');
  };

  // ---------- Sackgasse: Lehmwand, verriegeltes Tor, Laternen; der Schatten des Chupacabra wächst ----------
  // o: shadow (Maßstab des Schattens, 0 = keiner), sy (y der Schattenmitte), front
  MX.wall = (lt, t, o = {}) => {
    const fl = 0.86 + 0.14 * Math.sin(t * 17) * Math.sin(t * 5.3);
    let s = NK.defs() + MX.defs() + NK.sky(t, { mx: 300, my: 190, mr: 220 });
    s += `<path d="M -100 320 L 1180 300 L 1180 1560 L -100 1560 Z" fill="#26306a" ${S(9)}/><path d="M -100 320 L 1180 300 L 1180 380 L -100 400 Z" fill="#303d80" ${S(7)}/><path d="M -100 320 L 1180 300" stroke="${C.rim}" stroke-width="7" opacity="0.7"/>`;
    s += `<path d="M -100 1000 L 1180 1000 L 1180 1560 L -100 1560 Z" fill="url(#nkH1)" opacity="0.3"/><path d="M -100 1560 L 1180 1560" stroke="${ink}" stroke-width="10"/>`;
    for (let i = 0; i < 9; i++) s += `<path d="M ${f(40 + i * 130)} 420 l ${f(30 * (rnd(i, 3) - 0.5))} 90 l ${f(40 * (rnd(i, 4) - 0.5))} 70" stroke="#1a2358" stroke-width="4" fill="none" opacity="0.6"/>`;
    // Tor: Steinbogen, zwei Holzflügel mit Eisenbändern, Kette und Schloss
    s += `<path d="M 270 1560 L 270 980 A 270 270 0 0 1 810 980 L 810 1560 Z" fill="#3a4486" ${S(10)}/><path d="M 316 1560 L 316 990 A 224 224 0 0 1 764 990 L 764 1560 Z" fill="#1a1430" ${S(8)}/>`;
    for (let i = 1; i < 5; i++) s += `<path d="M ${316 + i * 89.6} 780 L ${316 + i * 89.6} 1560" stroke="#07050f" stroke-width="5" opacity="0.8"/>`;
    [1090, 1330].forEach(y => { s += `<path d="M 316 ${y} L 764 ${y}" stroke="#2b2f50" stroke-width="22"/><path d="M 316 ${y - 11} L 764 ${y - 11}" stroke="#58628e" stroke-width="4" opacity="0.7"/>`; for (let i = 0; i < 6; i++) s += `<circle cx="${f(340 + i * 80)}" cy="${y}" r="7" fill="#7f8ab8" ${S(2.5)}/>`; });
    s += `<path d="M 540 780 L 540 1560" stroke="#07050f" stroke-width="10"/><path d="M 380 1210 Q 540 1270 700 1210 Q 540 1240 380 1210" stroke="${ink}" stroke-width="16" fill="none"/><path d="M 380 1210 Q 540 1270 700 1210" stroke="#8a93bd" stroke-width="9" fill="none" stroke-dasharray="14 6"/>`;
    s += `<rect x="506" y="1236" width="68" height="64" rx="10" fill="#9aa3c8" ${S(6)}/><path d="M 520 1236 V 1212 A 20 20 0 0 1 560 1212 V 1236" stroke="#9aa3c8" stroke-width="10" fill="none"/><circle cx="540" cy="1268" r="8" fill="${ink}"/>`;
    // Laternen links und rechts
    [150, 930].forEach((x, i) => { s += `<circle cx="${x}" cy="860" r="${f(230 * fl)}" fill="url(#nkLamp)" opacity="0.55"/><path d="M ${x} 760 L ${x} 800" stroke="${ink}" stroke-width="10"/><path d="M ${x - 30} 800 L ${x + 30} 800 L ${x + 22} 880 L ${x - 22} 880 Z" fill="#ffe7a8" ${S(6)}/>`; });
    // zerrissene Papel-picado-Girlande
    s += `<path d="M -40 470 Q 200 520 380 480" stroke="${ink}" stroke-width="5" fill="none"/>`;
    [[20, 495, B.pink], [120, 512, B.cyan], [220, 516, B.orange], [320, 505, B.yellow]].forEach(([x, y, c], j) => { s += `<path d="M ${x} ${y} L ${x + 70} ${y + 4} L ${x + 62 + (j % 2) * 8} ${y + 78} L ${x + 36} ${y + 62} L ${x + 8} ${y + 82} Z" fill="${mix(c, '#0a0e26', 0.5)}" ${S(4)}/>`; });
    // Boden
    s += `<rect x="-100" y="1560" width="1300" height="500" fill="url(#mxDust)"/><rect x="-100" y="1560" width="1300" height="500" fill="url(#nkH1)" opacity="0.2"/>`;
    // wachsender Schatten des Chupacabra (von hinten an die Wand geworfen)
    if (o.shadow) s += `<g opacity="0.9">${MX.chupaFront(lt, t, { x: 540, y: o.sy === undefined ? 1100 : o.sy, k: o.shadow, shadow: true, mouth: 0.3 })}</g>`;
    return s + (o.front || '');
  };

  // ---------- La Llorona (die Weinende): weiße Gestalt mit langem schwarzem Haar am Flussufer ----------
  // Ursprung = Fußmitte, Höhe ≈ 330 × k. raise (0..1) hebt den Kopf, das Haar teilt sich, die kalten Augen leuchten
  const llorona = (x, y, k, t, raise = 0) => {
    const sway = 1.6 * Math.sin(t * 0.9), hairW = 10 * Math.sin(t * 1.3);
    let g = `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(sway)}) scale(${k})">`;
    g += `<circle cx="0" cy="-170" r="300" fill="url(#nkHalo)" opacity="0.35"/><ellipse cx="0" cy="6" rx="120" ry="14" fill="#cfe0ff" opacity="0.3"/>`;
    g += `<path d="M -36 -250 C -64 -180 -112 -70 -122 0 Q -82 -14 -42 6 Q 0 -12 42 6 Q 82 -14 122 0 C 112 -70 64 -180 36 -250 Z" fill="#dfe8ff" ${S(6)}/>`;
    g += `<path d="M -36 -250 C -64 -180 -112 -70 -122 0 Q -82 -14 -42 6 L -10 -250 Z" fill="#9fb4e8" opacity="0.55"/><path d="M -20 -230 C -30 -150 -50 -80 -58 -6 M 14 -230 C 20 -150 34 -80 40 -4 M 48 -210 C 62 -150 84 -70 92 -10" stroke="#8aa0dc" stroke-width="4" fill="none" opacity="0.7"/>`;
    [-1, 1].forEach(sd => { g += TOON.limb([[sd * 34, -244], [sd * 66, -160], [sd * 64, -98]], 22, 14, '#dfe8ff', ink, 4) + `<ellipse cx="${sd * 64}" cy="-90" rx="11" ry="17" fill="#e6ecff" ${S(3)}/>`; });
    g += `<g transform="translate(0 ${f(-raise * 8)})"><ellipse cx="0" cy="-286" rx="31" ry="39" fill="#e6ecff" ${S(5)}/>`;
    if (raise > 0.2) { const a = c01((raise - 0.2) / 0.5); g += `<ellipse cx="0" cy="-286" rx="${f(12 * a)}" ry="34" fill="#05060f" opacity="${a.toFixed(2)}"/>`; }
    const sp = raise * 14;
    g += `<path d="M 0 -332 C -62 -326 -66 -250 -56 -170 C -50 -110 -64 -50 -58 -6 C -40 -30 -26 -100 -22 -180 L -${f(6 + sp)} -270 Z" fill="${ink}"/><path d="M 0 -332 C 62 -326 66 -250 56 -170 C 50 -110 64 -50 58 -6 C 40 -30 26 -100 22 -180 L ${f(6 + sp)} -270 Z" fill="${ink}"/>`;
    g += `<path d="M -${f(6 + sp)} -270 L 0 -318 L ${f(6 + sp)} -270 L ${f(4 + sp * 0.4)} -236 L -${f(4 + sp * 0.4)} -236 Z" fill="${ink}" opacity="${(1 - raise * 0.9).toFixed(2)}"/>`;
    g += `<path d="M -56 -170 C -62 -110 -64 -60 -62 -${f(8 - hairW)}" stroke="${ink}" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M 56 -170 C 62 -110 64 -60 62 -${f(8 + hairW)}" stroke="${ink}" stroke-width="12" fill="none" stroke-linecap="round"/>`;
    g += `</g>`;
    if (raise > 0.5) { const a = c01((raise - 0.5) / 0.5); g += `<g opacity="${a.toFixed(2)}"><circle cx="-12" cy="-288" r="44" fill="url(#mxEyeCold)"/><circle cx="12" cy="-288" r="44" fill="url(#mxEyeCold)"/><ellipse cx="-12" cy="-288" rx="9" ry="4.6" fill="#e8fbff"/><ellipse cx="12" cy="-288" rx="9" ry="4.6" fill="#e8fbff"/></g>`; }
    return g + `</g>`;
  };

  MX.llorona = llorona;   // 2026-12-15: auch für Teil 3 (Park am Fluss) nutzbar
  // ---------- Fluss bei Nacht mit der weinenden Frau am Ufer ----------
  // o: raise (0..1 Kopf hebt sich), mx/my/mr, front
  MX.river = (lt, t, o = {}) => {
    const hz = 1000;
    let s = NK.defs() + MX.defs() + NK.sky(t, { mx: o.mx === undefined ? 760 : o.mx, my: o.my === undefined ? 470 : o.my, mr: o.mr || 280 });
    // ferne Ufer mit Ahuehuete-Bäumen
    s += `<path d="M -300 ${hz + 30} L -300 ${hz - 40} C 80 ${hz - 70} 160 ${hz - 40} 420 ${hz - 50} C 700 ${hz - 60} 900 ${hz - 30} 1400 ${hz - 60} L 1400 ${hz + 30} Z" fill="#070a24" ${S(6)}/>`;
    [[110, 190], [330, 150], [560, 210], [830, 170], [1010, 200]].forEach(([x, h], i) => {
      s += `<path d="M ${x - 14} ${hz - 30} L ${x - 10} ${hz - h * 0.45} L ${x + 10} ${hz - h * 0.45} L ${x + 14} ${hz - 30} Z" fill="#05061a"/><ellipse cx="${x}" cy="${hz - h * 0.75}" rx="${f(h * 0.62)}" ry="${f(h * 0.42)}" fill="#050719" ${S(6)}/><path d="M ${f(x - h * 0.55)} ${f(hz - h * 0.82)} Q ${x} ${f(hz - h * 1.12)} ${f(x + h * 0.55)} ${f(hz - h * 0.82)}" stroke="${C.rim}" stroke-width="4" fill="none" opacity="0.3"/>`;
      for (let j = 0; j < 4; j++) s += `<path d="M ${f(x - h * 0.5 + j * h * 0.33)} ${f(hz - h * 0.45)} L ${f(x - h * 0.5 + j * h * 0.33 + 4)} ${f(hz - h * 0.2 + 16 * Math.sin(t * 1.2 + j + i))}" stroke="#050719" stroke-width="6" stroke-linecap="round"/>`;
    });
    s += llorona(330, hz + 28, 1.0, t, o.raise || 0);
    // Wasser mit Mondsäule
    s += `<rect x="-300" y="${hz + 20}" width="1700" height="1000" fill="url(#mxWater)"/>`;
    const mxr = o.mx === undefined ? 760 : o.mx;
    for (let i = 0; i < 26; i++) { const y = hz + 40 + i * 34 + 6 * Math.sin(t * 1.6 + i), w = 20 + 150 * (1 - i / 30) * (0.55 + 0.45 * Math.sin(t * 2 + i * 1.7)), x = mxr + 18 * Math.sin(t * 1.1 + i * 0.9); s += `<rect x="${f(x - w / 2)}" y="${f(y)}" width="${f(w)}" height="${f(4 + i * 0.25)}" rx="3" fill="#cfe0ff" opacity="${(0.55 - i * 0.015).toFixed(2)}"/>`; }
    for (let i = 0; i < 14; i++) s += `<path d="M ${f(-100 + i * 100)} ${f(hz + 120 + (i % 5) * 80)} q 40 -10 80 0" stroke="#2c3d86" stroke-width="3" fill="none" opacity="0.45"/>`;
    // Nahufer: Schilf
    for (let i = 0; i < 26; i++) { const x = -40 + i * 44 + 14 * rnd(i, 2), h = 260 + 280 * rnd(i, 3), sw = 14 * Math.sin(t * 1.2 + i), y0 = 1960; s += `<path d="M ${f(x)} ${y0} Q ${f(x + sw * 0.4)} ${f(y0 - h * 0.6)} ${f(x + sw + 20 * (rnd(i, 4) - 0.5))} ${f(y0 - h)}" stroke="${ink}" stroke-width="${f(12 + 8 * rnd(i, 5))}" fill="none" stroke-linecap="round"/>`; }
    s += `<rect x="-300" y="${hz - 120}" width="1700" height="360" fill="url(#nkFog)" opacity="0.8"/><rect x="-300" y="${hz + 130}" width="1700" height="300" fill="url(#nkFog)" opacity="0.5"/>`;
    return s + (o.front || '');
  };

  // =================== helle Welt: die Fiesta ===================
  // Hintergrund: Sonnenstrahlen, Papel-picado-Girlanden, Sombrero-Publikum, Balken für die Schnur, Terrakotta-Boden
  // o: cheer (0..1), front, beam (Balken zeigen)
  MXB.fiesta = (lt, t, o = {}) => {
    const cheer = o.cheer === undefined ? 0.6 : o.cheer;
    let s = NK.defs() + NK.bdefs() + NK.burst(lt, { cx: 540, cy: 760, n: 26, spin: 4, c1: '#ff9d2e', c2: '#ffc65a' });
    s += `<rect x="-300" y="-300" width="1700" height="1500" fill="url(#nkBDot)" opacity="0.2" mask="url(#nkBEdgeM)"/>`;
    // Girlanden
    [[120, 40, '#fff'], [250, 80, '#fff']].forEach(([y0, sag], si) => {
      let d = ''; const pos = u => [lp(-60, 1140, u), y0 + sag * 4 * u * (1 - u) + 10 * Math.sin(u * 5 + si)];
      for (let j = 0; j <= 22; j++) d += (j ? ' L ' : 'M ') + pt(pos(j / 22));
      s += `<path d="${d}" fill="none" stroke="${ink}" stroke-width="6"/>`;
      for (let j = 0; j < 13; j++) { const p = pos((j + 0.5) / 13), sw = 8 * Math.sin(t * 5 + j * 1.3 + si), c = [B.pink, B.cyan, B.yellow, B.orange, '#8fe36a', B.purple2][(j + si * 2) % 6]; s += `<path d="M ${f(p[0] - 36)} ${f(p[1])} L ${f(p[0] + 36)} ${f(p[1])} L ${f(p[0] + 36 + sw)} ${f(p[1] + 82)} L ${f(p[0] + 18 + sw)} ${f(p[1] + 66)} L ${f(p[0] + sw)} ${f(p[1] + 86)} L ${f(p[0] - 18 + sw)} ${f(p[1] + 66)} L ${f(p[0] - 36 + sw)} ${f(p[1] + 82)} Z" fill="${c}" ${S(5)}/><circle cx="${f(p[0] + sw * 0.5)}" cy="${f(p[1] + 32)}" r="9" fill="#fff" opacity="0.8"/>`; }
    });
    // Publikum mit Sombreros
    [[1020, 0.82, '#2a1660'], [1092, 0.95, '#3c1f7a'], [1170, 1.08, '#52299b']].forEach(([y0, sc, col], r) => {
      for (let i = -1; i < 10; i++) {
        const x = i * 124 + (r % 2 ? 62 : 0) + 20 * rnd(i, r), bob = (7 + 18 * cheer) * Math.abs(Math.sin(t * 6.5 + i * 1.7 + r * 2.1)), y = y0 - bob, arms = rnd(i, r + 5) > 0.35 ? 1 : 0, hc = [B.pink, B.cyan, B.yellow, B.orange][(i + r) & 3];
        s += `<g transform="translate(${f(x)} ${f(y)}) scale(${sc})"><path d="M -52 90 C -56 30 -34 6 0 6 C 34 6 56 30 52 90 Z" fill="${col}" ${S(5)}/>`;
        if (arms) s += `<path d="M -40 40 L ${f(-72 - 10 * Math.sin(t * 7 + i))} ${f(-44 - 22 * cheer)} M 40 40 L ${f(72 + 10 * Math.sin(t * 7 + i + 1))} ${f(-44 - 22 * cheer)}" stroke="${ink}" stroke-width="22" stroke-linecap="round"/><path d="M -40 40 L ${f(-72 - 10 * Math.sin(t * 7 + i))} ${f(-44 - 22 * cheer)} M 40 40 L ${f(72 + 10 * Math.sin(t * 7 + i + 1))} ${f(-44 - 22 * cheer)}" stroke="${col}" stroke-width="14" stroke-linecap="round"/>`;
        s += `<circle cx="0" cy="-22" r="38" fill="${col}" ${S(5)}/><ellipse cx="0" cy="-54" rx="76" ry="15" fill="${hc}" ${S(5)}/><path d="M -34 -56 Q -30 -96 0 -98 Q 30 -96 34 -56 Z" fill="${hc}" ${S(5)}/><path d="M -34 -66 H 34" stroke="${ink}" stroke-width="5"/></g>`;
      }
    });
    // Terrakotta-Boden mit Kacheln
    s += `<path d="M -300 1250 L 1400 1250 L 1400 2300 L -300 2300 Z" fill="#d86a3a" ${S(8)}/>`;
    for (let i = -6; i <= 6; i++) s += `<path d="M ${540 + i * 36} 1250 L ${540 + i * 300} 2300" stroke="#8a2f1a" stroke-width="4" opacity="0.5"/>`;
    for (let z = 1, k = 0; k < 7; z *= 1.4, k++) s += `<path d="M -300 ${f(1250 + 60 * z)} L 1400 ${f(1250 + 60 * z)}" stroke="#8a2f1a" stroke-width="4" opacity="0.5"/>`;
    s += `<path d="M -300 1262 H 1400" stroke="#ffd9a8" stroke-width="10" opacity="0.8"/><rect x="-300" y="1250" width="1700" height="1050" fill="url(#nkBDotK)" opacity="0.08"/>`;
    // Balken oben für die Schnur
    if (o.beam !== false) s += `<path d="M -100 150 L 1180 150" stroke="${ink}" stroke-width="64" stroke-linecap="butt"/><path d="M -100 150 L 1180 150" stroke="#7a4a2a" stroke-width="48"/><path d="M -100 136 L 1180 136" stroke="#b07a48" stroke-width="8" opacity="0.8"/>`;
    return s + (o.front || '');
  };

  // ---------- Der Chupacabra als Piñata, albern ----------
  // Ursprung = Bauchmitte (Kopfspitze bei y ≈ −345 × k). o: x, y, k, rot, face ('cocky' | 'confused' | 'scared' | 'dizzy' | 'ko' | 'mange'), look [dx, dy],
  //   tongue, sweat (0..3), stars, wob (Zittern), fringe (0..1 Rest der Papierfransen), bald (0..1 Fell fällt aus, dünner Kojote mit Räude), sx/sy (Quetschen)
  MXB.sillyChupa = (lt, t, o = {}) => {
    const k = o.k || 1, face = o.face || 'cocky', fringe = o.fringe === undefined ? 1 : o.fringe, bald = c01(o.bald || 0), wob = o.wob || 0, shake = wob * 6 * Math.sin(lt * 53);
    const body = mix('#2fa39a', '#c4b1aa', bald), belly = mix('#8fe0d2', '#d9c9c0', bald), ears = mix('#1f7f78', '#a8958e', bald), snout = mix('#bfeee4', '#e0d2c8', bald);
    const thin = 1 - 0.2 * bald, lk = o.look || [0, 0.4];
    let g = `<g transform="translate(${f((o.x === undefined ? 540 : o.x) + shake)} ${f(o.y === undefined ? 900 : o.y)}) rotate(${o.rot || 0}) scale(${(k * (o.sx || 1)).toFixed(3)} ${(k * (o.sy || 1)).toFixed(3)})">`;
    // Arme und Beine (Nudeln)
    const dang = 5 * Math.sin(lt * 4.2 + 1) * (1 - 0.5 * wob);
    [-1, 1].forEach(sd => {
      g += TOON.limb([[sd * 112 * thin, -70], [sd * (158 + dang), 20], [sd * (150 + dang * 1.5), 110]], 30, 18, body, ink, 5);
      g += `<g transform="translate(${f(sd * (150 + dang * 1.5))} 116)"><ellipse cx="0" cy="0" rx="24" ry="20" fill="${body}" ${S(5)}/>` + [-1, 0, 1].map(j => `<path d="M ${j * 12} 10 L ${j * 14} 36 L ${j * 12 + 6} 12 Z" fill="#fff6d6" ${S(3)}/>`).join('') + `</g>`;
      g += TOON.limb([[sd * 56, 176], [sd * 64, 270], [sd * 52, 350]], 34, 20, body, ink, 5) + `<ellipse cx="${sd * 70}" cy="362" rx="50" ry="20" fill="${ears}" ${S(5)}/>`;
    });
    // Rumpf
    g += `<ellipse cx="0" cy="20" rx="${f(132 * thin)}" ry="196" fill="${body}" ${S(7)}/><ellipse cx="0" cy="50" rx="${f(86 * thin)}" ry="136" fill="${belly}" ${S(4)}/>`;
    if (bald < 0.6) {      // Fellflecken
      [[-92, -50, 40, 30], [80, 30, 36, 46], [-70, 120, 44, 34], [60, -90, 30, 24]].forEach(([x, y, rx, ry], i) => { g += `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#c98a3a" opacity="${(1 - bald / 0.6).toFixed(2)}" ${S(3)}/>`; });
    }
    if (bald > 0.3) {      // Räude: graue Schorfflecken, Rippen
      const a = c01((bald - 0.3) / 0.5);
      [[-80, -20, 26, 20], [70, 60, 22, 30], [-40, 130, 30, 18], [40, -100, 20, 16], [0, 40, 18, 22]].forEach(([x, y, rx, ry]) => { g += `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#8a7a78" opacity="${(0.8 * a).toFixed(2)}"/>`; });
      for (let i = 0; i < 4; i++) g += `<path d="M -${f(70 * thin)} ${-60 + i * 50} Q 0 ${-30 + i * 50} ${f(70 * thin)} ${-60 + i * 50}" stroke="#6a5a58" stroke-width="5" fill="none" opacity="${(0.7 * a).toFixed(2)}" stroke-linecap="round"/>`;
      g += `<path d="M 120 120 Q 200 110 210 190" stroke="${ink}" stroke-width="14" fill="none" stroke-linecap="round" opacity="0"/>`;
    }
    // Papierfransen (Piñata-Look), fallen mit den Schlägen ab
    if (fringe > 0.02) [[-40, B.pink], [40, B.yellow], [120, B.cyan]].forEach(([y0, col], r) => {
      for (let i = 0; i < 13; i++) {
        if (rnd(i + r * 20, 40) > fringe) continue;
        const u = i / 12, x = lp(-118, 118, u), yy = y0 + 22 * Math.sin(u * Math.PI) + 8 * Math.sin(t * 3 + i + r), w = 15;
        g += `<path d="M ${f(x - w)} ${f(yy)} L ${f(x + w)} ${f(yy)} L ${f(x + w * 0.6 + 4 * Math.sin(t * 4 + i))} ${f(yy + 44)} L ${f(x)} ${f(yy + 32)} L ${f(x - w * 0.6)} ${f(yy + 44)} Z" fill="${col}" ${S(3.5)}/>`;
      }
    });
    // Kopf
    const hy = -250;
    g += `<g transform="translate(0 ${hy})">`;
    // Ohren (hängen)
    [-1, 1].forEach(sd => { g += `<path d="M ${sd * 72} -52 Q ${sd * 190} -80 ${sd * 178} 56 Q ${sd * 120} 20 ${sd * 76} 14 Z" fill="${ears}" ${S(6)}/><path d="M ${sd * 96} -30 Q ${sd * 156} -46 ${sd * 152} 28 Q ${sd * 120} 4 ${sd * 98} 0 Z" fill="${mix('#ff7ab8', '#d6a8a4', bald)}" opacity="0.9"/>`; });
    // Kamm aus Papierstreifen (fällt mit dem Fell ab)
    const nc = Math.round(7 * (1 - bald));
    for (let i = 0; i < nc; i++) { const a = -Math.PI / 2 + (i - (nc - 1) / 2) * 0.34, bx = Math.cos(a) * 80, by = Math.sin(a) * 84 - 4, len = 80 + 26 * rnd(i, 12), dr = 0.4 * Math.sin(t * 3 + i); g += `<path d="M ${f(bx - 16)} ${f(by)} L ${f(bx + Math.cos(a + dr) * len)} ${f(by + Math.sin(a + dr) * len + 36)} L ${f(bx + 16)} ${f(by)} Z" fill="${[B.orange, B.pink, B.yellow][i % 3]}" ${S(5)}/>`; }
    g += `<ellipse cx="0" cy="0" rx="106" ry="92" fill="${body}" ${S(7)}/>`;
    g += `<path d="M -60 20 Q 0 90 60 20 Q 60 100 0 112 Q -60 100 -60 20 Z" fill="${snout}" ${S(6)}/><ellipse cx="0" cy="22" rx="30" ry="20" fill="${ink}"/><ellipse cx="-9" cy="16" rx="9" ry="4.5" fill="#fff" opacity="0.7"/>`;
    // Mund und Zunge
    const sad = face === 'mange';
    g += `<path d="M -36 70 Q 0 ${sad ? 58 : 92} 38 66" stroke="${ink}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
    if (!sad && !(face === 'cocky')) g += `<path d="M -4 78 L -6 100 L 12 100 L 12 78 Z" fill="#fff6d6" ${S(3)}/>`;
    if ((o.tongue || face === 'ko' || face === 'dizzy') && !sad) g += `<path d="M 6 74 Q 10 ${f(112 + 8 * Math.sin(lt * 9))} 26 ${f(106 + 8 * Math.sin(lt * 9))} Q 34 80 30 70 Z" fill="#ff6b8a" ${S(4)}/>`;
    // Augen
    [-1, 1].forEach(sd => {
      const ex = sd * 50, ey = -22;
      g += `<ellipse cx="${ex}" cy="${ey}" rx="36" ry="${face === 'scared' ? 44 : 38}" fill="#fff" ${S(6)}/>`;
      if (face === 'dizzy') { let d = 'M 0 0'; for (let i = 1; i <= 36; i++) { const a = i * 0.5 + lt * 14 * sd, r = i * 0.7; d += ` L ${f(Math.cos(a) * r)} ${f(Math.sin(a) * r)}`; } g += `<path transform="translate(${ex} ${ey})" d="${d}" stroke="${ink}" stroke-width="4" fill="none" stroke-linecap="round"/>`; }
      else if (face === 'ko') g += `<path d="M ${ex - 20} ${ey - 20} L ${ex + 20} ${ey + 20} M ${ex + 20} ${ey - 20} L ${ex - 20} ${ey + 20}" stroke="${ink}" stroke-width="9" stroke-linecap="round"/>`;
      else {
        let px = ex + lk[0] * 12, py = ey + lk[1] * 12, pr = 14;
        if (face === 'confused') { px = ex - sd * 14; py = ey + 10; }
        if (face === 'scared') { pr = 6.5; py = ey + 4; }
        if (sad) { pr = 11; py = ey + 14; }
        g += `<circle cx="${f(px)}" cy="${f(py)}" r="${pr}" fill="${ink}"/><circle cx="${f(px - 4)}" cy="${f(py - 5)}" r="${pr * 0.32}" fill="#fff"/>`;
        if (face === 'cocky') g += `<path d="M ${ex - 38} ${ey - 40} L ${ex + 38} ${ey - 40} L ${ex + 38} ${ey - 6} L ${ex - 38} ${ey - 14} Z" fill="${body}" ${S(6)}/>`;
        if (sad) g += `<path d="M ${ex - 38} ${ey - 34} L ${ex + 38} ${ey - 20} L ${ex + 38} ${ey - 40} L ${ex - 38} ${ey - 40} Z" fill="${body}" ${S(5)}/>`;
      }
      const up = face === 'scared' || face === 'confused' ? 1 : 0;
      if (face === 'cocky') g += `<path d="M ${ex - 40} ${ey - 52 - (sd > 0 ? 12 : 0)} L ${ex + 40} ${ey - 46 - (sd > 0 ? 0 : 12)}" stroke="${ink}" stroke-width="11" stroke-linecap="round"/>`;
      else if (face === 'dizzy' || face === 'ko') g += `<path d="M ${ex - 34} ${ey - 52} Q ${ex} ${ey - 66} ${ex + 34} ${ey - 52}" stroke="${ink}" stroke-width="8" fill="none" stroke-linecap="round"/>`;
      else if (sad) g += `<path d="M ${ex - 36} ${ey - 50 + (sd > 0 ? 0 : 10)} L ${ex + 36} ${ey - 50 + (sd > 0 ? 10 : 0)}" stroke="${ink}" stroke-width="9" stroke-linecap="round"/>`;
      else g += `<path d="M ${ex - 38} ${ey - 50 - 12 * up * (sd < 0 ? 1 : 0.4)} L ${ex + 38} ${ey - 54 - 20 * up * (sd < 0 ? 0.4 : 1)}" stroke="${ink}" stroke-width="10" stroke-linecap="round"/>`;
    });
    g += `</g>`;
    // Sternchen, Schweiß, Seil-Haken
    if (o.stars) for (let i = 0; i < 4; i++) { const a = lt * 5.5 + i * Math.PI / 2; g += NK.star(Math.cos(a) * 150, hy - 110 + Math.sin(a) * 34, 28, lt * 3 + i, '#ffe14a', 5); }
    for (let i = 0; i < (o.sweat || 0); i++) { const q = (lt * 1.4 + i * 0.33) % 1, sd = i % 2 ? 1 : -1; g += `<g transform="translate(${f(sd * (120 + 80 * q))} ${f(hy - 60 - 50 * Math.sin(q * 3) + 130 * q * q)}) scale(${(1.1 - 0.4 * q).toFixed(2)})" opacity="${(1 - q * q).toFixed(2)}"><path d="M 0 -26 C 18 -4 20 14 0 20 C -20 14 -18 -4 0 -26 Z" fill="#8fd8ff" ${S(4)}/><path d="M -6 -2 C -8 6 -4 11 1 12" stroke="#fff" stroke-width="4" fill="none"/></g>`; }
    return g + `</g>`;
  };

  // Schnur vom Balken zur Kopfspitze; die Figur pendelt nach Schlägen (hits: [[Zeit, Richtung ±1, Stärke], …])
  // o: cx (Aufhängepunkt), len (Seillänge bis zur Kopfspitze), sw (Grundschwung in Grad), hits, raven (Optionen für sillyChupa), y0 (y des Aufhängepunkts)
  MXB.hang = (lt, t, o = {}) => {
    const cx = o.cx === undefined ? 540 : o.cx, y0 = o.y0 === undefined ? 170 : o.y0, len = o.len || 330;
    let ang = (o.sw === undefined ? 3 : o.sw) * Math.sin(lt * 2.4);
    (o.hits || []).forEach(([th, dir, pw]) => { const q = lt - th; if (q >= 0) ang += dir * pw * 11 * Math.exp(-q * 1.7) * Math.cos(q * 8); });
    const R = Object.assign({ x: 0, y: 0 }, o.raven || {});
    return `<g transform="translate(${cx} ${y0}) rotate(${f(ang)})"><path d="M 0 0 L 0 ${len}" stroke="${ink}" stroke-width="14" stroke-linecap="round"/><path d="M 0 0 L 0 ${len}" stroke="#e8c98a" stroke-width="8" stroke-linecap="round"/>` +
      `<g transform="translate(0 ${len + 250 * (R.k || 1)})">${MXB.sillyChupa(lt, t, R)}</g></g>`;
  };

  // ---------- Bonbons ----------
  // Ein Bonbon: Form 0 Bonbon im Papier, 1 Lutscher, 2 Stern, 3 Kugel. (x, y) Mitte, r Größe, rot Grad, col Farbe
  const sweet = (x, y, r, rot, col, kind) => {
    let g = `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${(r / 22).toFixed(3)})">`;
    if (kind === 0) g += `<path d="M -22 0 L -40 -14 L -40 14 Z M 22 0 L 40 -14 L 40 14 Z" fill="${col}" ${S(4)}/><ellipse cx="0" cy="0" rx="24" ry="16" fill="${col}" ${S(5)}/><path d="M -12 -6 Q 0 -12 12 -6" stroke="#fff" stroke-width="4" fill="none" opacity="0.8" stroke-linecap="round"/>`;
    else if (kind === 1) g += `<path d="M 0 0 L 0 46" stroke="${ink}" stroke-width="9" stroke-linecap="round"/><path d="M 0 0 L 0 46" stroke="#fff" stroke-width="4" stroke-linecap="round"/><circle cx="0" cy="0" r="22" fill="${col}" ${S(5)}/><path d="M 0 0 m -2 0 a 4 4 0 1 1 8 0 a 9 9 0 1 1 -18 0 a 14 14 0 1 1 28 0" stroke="#fff" stroke-width="3.5" fill="none" opacity="0.85"/>`;
    else if (kind === 2) g += NK.star(0, 0, 24, 0, col, 4.5);
    else g += `<circle cx="0" cy="0" r="18" fill="${col}" ${S(5)}/><circle cx="-6" cy="-6" r="5" fill="#fff" opacity="0.8"/>`;
    return g + `</g>`;
  };
  const SWEET = [B.pink, B.yellow, B.cyan, B.orange, '#8fe36a', '#ff5a5a', B.purple2];
  // Bonbonschauer aus Schlägen: bursts = [[Zeit, x, y, Anzahl, Stärke 0..2], …]
  MXB.candy = (lt, bursts, o = {}) => {
    let s = '';
    bursts.forEach(([t0, x0, y0, n, pw], bi) => {
      const q = lt - t0; if (q < 0 || q > 2.4) return;
      for (let j = 0; j < n; j++) {
        const a = -Math.PI / 2 + (rnd(j + bi * 31, 51) - 0.5) * 3.1, v = (320 + 620 * rnd(j + bi * 31, 52)) * (0.55 + 0.45 * (pw || 1)), x = x0 + Math.cos(a) * v * q, y = y0 + Math.sin(a) * v * q + 0.5 * 1500 * q * q;
        s += `<g opacity="${(q > 1.8 ? (2.4 - q) / 0.6 : 1).toFixed(2)}">${sweet(x, y, 17 + 11 * rnd(j + bi * 31, 53), q * (380 * (rnd(j + bi * 31, 54) - 0.5)) + 360 * rnd(j, 55), SWEET[(j + bi) % SWEET.length], j % 4)}</g>`;
      }
    });
    return s;
  };
  // Bonbonregen von oben ab Zeit t0
  MXB.candyRain = (lt, t0, o = {}) => {
    let s = ''; const n = o.n || 46;
    for (let j = 0; j < n; j++) {
      const q = lt - t0 - 0.9 * rnd(j, 61); if (q < 0) continue;
      const x = -30 + 1140 * rnd(j, 62) + 30 * Math.sin(q * 3 + j), y = -80 + (520 + 300 * rnd(j, 63)) * q; if (y > 2050) continue;
      s += sweet(x, y, 18 + 12 * rnd(j, 64), q * 240 * (rnd(j, 65) - 0.5) + 300 * rnd(j, 66), SWEET[j % SWEET.length], j % 4);
    }
    return s;
  };

  // ---------- Haustür von Abuela Rosa (hell, türkis, mit Abuela im Türrahmen) ----------
  // o: open (0..1 Tür auf), spoon (Löffel schwingt), front
  MXB.abuela = (lt, t, o = {}) => {
    const op = c01(o.open || 0);
    let s = NK.defs() + NK.bdefs() + `<rect x="-300" y="-300" width="1700" height="2500" fill="url(#nkBSky)"/>` + NK.burst(lt, { cx: 540, cy: 300, n: 22, c1: '#ffb347', c2: '#ffcf70', spin: 3 }).replace(/<rect[^>]*\/>/, '');
    s += `<rect x="-200" y="330" width="1500" height="1700" fill="#2fb5ad" ${S(8)}/><rect x="-200" y="330" width="1500" height="1700" fill="url(#nkBDotK)" opacity="0.1"/>`;
    s += `<rect x="-200" y="1490" width="1500" height="560" fill="#ffb42e" ${S(8)}/>` + Array.from({ length: 12 }, (_, i) => `<path d="M ${-120 + i * 130} 1560 q 30 -50 60 0 q 30 50 60 0" stroke="#d6402f" stroke-width="9" fill="none" stroke-linecap="round"/>`).join('');
    for (let i = 0; i < 14; i++) s += `<path d="M ${-200 + i * 120} 330 a 60 60 0 0 0 120 0 Z" fill="#d4472f" ${S(6)}/>`;
    s += `<rect x="-200" y="240" width="1500" height="96" fill="#b8391f" ${S(8)}/>`;
    // Fenster mit blauen Läden und Blumenkästen
    [[-10, 600], [820, 600]].forEach(([x, y]) => { s += `<rect x="${x}" y="${y}" width="270" height="330" rx="10" fill="#2a1f12" ${S(8)}/><rect x="${x + 135}" y="${y}" width="125" height="330" fill="#ffd27a" opacity="0.6"/><path d="M ${x + 135} ${y} V ${y + 330} M ${x} ${y + 165} H ${x + 270}" stroke="${ink}" stroke-width="7"/><rect x="${x - 46}" y="${y}" width="56" height="330" rx="6" fill="#2b6bff" ${S(7)}/><rect x="${x + 260}" y="${y}" width="56" height="330" rx="6" fill="#2b6bff" ${S(7)}/><rect x="${x - 10}" y="${y + 330}" width="290" height="48" rx="8" fill="#7a4a2a" ${S(7)}/>` + [0, 1, 2, 3].map(i => `<circle cx="${x + 28 + i * 70}" cy="${y + 322 - 12 * (i % 2)}" r="28" fill="${[B.pink, '#ff5a5a', B.pink, '#ff5a5a'][i]}" ${S(5)}/>`).join(''); });
    // Tür mit Rahmen, dahinter warmes Licht und Abuela
    const dx = 540, dw = 300, dy = 760, dh = 740;
    s += `<rect x="${dx - dw / 2 - 30}" y="${dy - 40}" width="${dw + 60}" height="${dh + 40}" rx="14" fill="#fff" ${S(9)}/><rect x="${dx - dw / 2}" y="${dy}" width="${dw}" height="${dh}" fill="#ffd27a" ${S(8)}/>`;
    s += `<rect x="${dx - dw / 2}" y="${dy}" width="${dw}" height="${dh}" fill="url(#nkBGlow)" opacity="${(0.4 + 0.5 * op).toFixed(2)}"/>`;
    if (op > 0.25) {
      const a = c01((op - 0.25) / 0.5), sp = 14 * Math.sin(lt * 7) * (o.spoon === undefined ? 1 : o.spoon);
      s += `<g opacity="${a.toFixed(2)}" transform="translate(${dx + 20} ${dy + dh})"><path d="M -100 0 C -110 -130 -80 -300 0 -310 C 80 -300 110 -130 100 0 Z" fill="#3a1f4a" ${S(7)}/><path d="M -70 -150 H 70 L 80 0 H -80 Z" fill="#e8d8b0" ${S(5)}/>` +
        `<circle cx="0" cy="-352" r="58" fill="#8a5a3a" ${S(7)}/><circle cx="0" cy="-424" r="26" fill="#cfd3dd" ${S(6)}/><path d="M -58 -368 Q 0 -440 58 -368 Q 30 -392 0 -392 Q -30 -392 -58 -368 Z" fill="#cfd3dd" ${S(5)}/><circle cx="-20" cy="-352" r="5" fill="${ink}"/><circle cx="20" cy="-352" r="5" fill="${ink}"/><path d="M -22 -326 Q 0 -310 22 -326" stroke="${ink}" stroke-width="5" fill="none" stroke-linecap="round"/>` +
        `<g transform="translate(96 -250) rotate(${f(-30 + sp)})"><path d="M 0 0 L 0 -170" stroke="${ink}" stroke-width="22" stroke-linecap="round"/><path d="M 0 0 L 0 -170" stroke="#d6a25a" stroke-width="13" stroke-linecap="round"/><ellipse cx="0" cy="-190" rx="26" ry="34" fill="#d6a25a" ${S(6)}/></g><path d="M 80 -240 L 96 -250" stroke="${ink}" stroke-width="26" stroke-linecap="round"/></g>`;
    }
    const tw = dw * (1 - 0.86 * op);
    s += `<g><path d="M ${dx - dw / 2} ${dy} L ${f(dx - dw / 2 + tw)} ${f(dy - 22 * op)} L ${f(dx - dw / 2 + tw)} ${f(dy + dh + 18 * op)} L ${dx - dw / 2} ${dy + dh} Z" fill="#8a4f2a" ${S(8)}/>`;
    if (tw > 80) s += `<rect x="${f(dx - dw / 2 + tw * 0.14)}" y="${dy + 70}" width="${f(tw * 0.72)}" height="250" rx="10" fill="#6a3a1e" ${S(6)}/><rect x="${f(dx - dw / 2 + tw * 0.14)}" y="${dy + 380}" width="${f(tw * 0.72)}" height="270" rx="10" fill="#6a3a1e" ${S(6)}/><circle cx="${f(dx - dw / 2 + tw * 0.84)}" cy="${dy + 400}" r="18" fill="#ffd23f" ${S(5)}/>`;
    s += `</g>`;
    // Chili-Kette, Laterne, Fußmatte, Töpfe
    s += `<path d="M 150 700 L 150 700" stroke="${ink}" stroke-width="2"/>` + Array.from({ length: 7 }, (_, i) => `<g transform="translate(${f(820 + 6 * Math.sin(lt * 1.5 + i))} ${f(700 + i * 52)}) rotate(${f(8 * Math.sin(lt * 1.8 + i))})"><path d="M 0 -20 Q 18 20 -4 50 Q 22 20 8 -20 Z" fill="#e0212f" ${S(4)}/></g>`).join('');
    s += `<rect x="${dx - 190}" y="${dy + dh + 18}" width="380" height="90" rx="12" fill="#e0212f" ${S(7)}/>` + txt(dx, dy + dh + 63, 'BIENVENIDO', { size: 46, fill: '#fff', sw: 0, family: 'Montserrat', weight: 900, ls: 3 });
    [[110, 1], [980, -1]].forEach(([x]) => { s += `<path d="M ${x - 70} ${dy + dh} L ${x - 54} ${dy + dh - 110} L ${x + 54} ${dy + dh - 110} L ${x + 70} ${dy + dh} Z" fill="#d86a3a" ${S(7)}/>` + [-30, 0, 30].map((d2, i) => `<circle cx="${x + d2}" cy="${dy + dh - 150 - 24 * (i % 2)}" r="30" fill="${[B.pink, B.yellow, B.cyan][i]}" ${S(5)}/>`).join(''); });
    return s + (o.front || '');
  };
})();
