// =====================================================================
//  Zeichenhelfer Teil 3 für „Yusuf und der Nachtkrapp“: der grelle, komische Bruch ab Sekunde 40 (Ego-Sicht von Yusuf).
//  Alles Vektoren, kein fal.ai. Benutzt auch das Chupacabra-Video (Faust, Lautmalerei, Schlag-Bild).
//  bdefs · burst (Sonnenstrahlen) · ring (Boxring) · gloves (Ego-Handschuhe) · sillyRaven (Witz-Nachtkrapp) · pow (Lautmalerei)
//  rays (Schlaglinien) · sackHang (Sack an der Lampe) · doorScene (Haustür) · star
// =====================================================================
(() => {
  const NK = TOON.nk, f = TOON.f, C = NK.C, ink = C.ink;
  const c01 = x => Math.max(0, Math.min(1, x));
  const lp = (a, b, k) => a + (b - a) * k;
  const rnd = (i, k = 0) => { const s = Math.sin(i * 127.1 + k * 311.7 + 17.3) * 43758.5453; return s - Math.floor(s); };
  const S = n => `stroke="${ink}" stroke-width="${n}" stroke-linejoin="round" stroke-linecap="round"`;
  const B = { glove: '#e8202f', gloveSh: '#a8101e', gloveHi: '#ff9aa4', yellow: '#ffd23f', yellow2: '#ffec8a', pink: '#ff2e93', cyan: '#35d0ff', blue: '#2b6bff', purple: '#3c1f7a', purple2: '#6a3fd0', orange: '#ff9d2e', tape: '#efeadf', sleeve: '#272c40', sleeveHi: '#4a5586' };
  NK.B = B;

  // Muster und Verläufe der hellen Welt (IDs beginnen mit nkB)
  NK.bdefs = () => `<defs>
<pattern id="nkBDot" patternUnits="userSpaceOnUse" width="26" height="26" patternTransform="rotate(20)"><circle cx="6.5" cy="6.5" r="4.8" fill="#ff2e93"/><circle cx="19.5" cy="19.5" r="4.8" fill="#ff2e93"/></pattern>
<pattern id="nkBDotK" patternUnits="userSpaceOnUse" width="14" height="14" patternTransform="rotate(-25)"><circle cx="3.5" cy="3.5" r="2.4" fill="#14102a"/><circle cx="10.5" cy="10.5" r="2.4" fill="#14102a"/></pattern>
<radialGradient id="nkBGlow"><stop offset="0" stop-color="#fff" stop-opacity="0.95"/><stop offset="0.5" stop-color="#fff6c0" stop-opacity="0.35"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
<radialGradient id="nkBEdge" cx="0.5" cy="0.45" r="0.75"><stop offset="0.5" stop-color="#000"/><stop offset="1" stop-color="#fff"/></radialGradient>
<mask id="nkBEdgeM"><rect x="-200" y="-200" width="1500" height="2400" fill="url(#nkBEdge)"/></mask>
<linearGradient id="nkBFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#58b0ff"/><stop offset="1" stop-color="#1f5fd0"/></linearGradient>
<linearGradient id="nkBSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff7ac8"/><stop offset="0.5" stop-color="#ffb347"/><stop offset="1" stop-color="#ffe27a"/></linearGradient>
<linearGradient id="nkBCone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffbe0" stop-opacity="0.55"/><stop offset="1" stop-color="#fffbe0" stop-opacity="0.04"/></linearGradient>
</defs>`;

  // Sonnenstrahlen (Sunburst) um (cx, cy), n Strahlen, drehen langsam
  NK.burst = (lt, o = {}) => {
    const cx = o.cx === undefined ? 540 : o.cx, cy = o.cy === undefined ? 720 : o.cy, n = o.n || 24, R = 2600, rot = (o.rot || 0) + lt * (o.spin === undefined ? 5 : o.spin) * Math.PI / 180, c1 = o.c1 || B.yellow, c2 = o.c2 || B.yellow2;
    let s = `<rect x="-800" y="-800" width="2700" height="3500" fill="${c1}"/>`;
    for (let i = 0; i < n; i += 1) {
      const a0 = rot + i * 2 * Math.PI / n, a1 = a0 + Math.PI / n;
      s += `<path d="M ${f(cx)} ${f(cy)} L ${f(cx + Math.cos(a0) * R)} ${f(cy + Math.sin(a0) * R)} L ${f(cx + Math.cos(a1) * R)} ${f(cy + Math.sin(a1) * R)} Z" fill="${c2}"/>`;
    }
    return s + `<circle cx="${cx}" cy="${cy}" r="820" fill="url(#nkBGlow)" opacity="0.8"/>`;
  };

  // Fünfzackiger Stern (Sternchen um den Kopf, Schlag-Funken)
  NK.star = (x, y, r, rot = 0, fill = '#ffe14a', sw = 5) => {
    const p = []; for (let i = 0; i < 10; i++) { const a = rot + i * Math.PI / 5 - Math.PI / 2, rr = i % 2 ? r * 0.42 : r; p.push(f(x + Math.cos(a) * rr) + ' ' + f(y + Math.sin(a) * rr)); }
    return `<path d="M ${p.join(' L ')} Z" fill="${fill}" ${S(sw)}/>`;
  };

  // Schlaglinien (Konzentrationslinien) zu (cx, cy), flackern alle ~0,07 s (Bildschirmkoordinaten)
  NK.rays = (lt, n, col, alpha, r0, cx = 540, cy = 960) => {
    const seed = Math.floor(lt * 14); let o = '';
    const rr = (a, b) => { const h = Math.sin(seed * a + b * 78.233) * 43758.5453; return h - Math.floor(h); };
    for (let i = 0; i < n; i++) {
      const r1 = rr(12.9898, i), r2 = rr(39.346, i + 0.5), a = (i + r1 * 0.8) / n * Math.PI * 2, w = (0.003 + r2 * 0.011) * Math.PI * 2, R = 1500, ri = r0 + r2 * 240;
      o += `<path d="M ${f(cx + Math.cos(a) * ri)} ${f(cy + Math.sin(a) * ri)} L ${f(cx + Math.cos(a - w) * R)} ${f(cy + Math.sin(a - w) * R)} L ${f(cx + Math.cos(a + w) * R)} ${f(cy + Math.sin(a + w) * R)} Z" fill="${col}" opacity="${alpha.toFixed(3)}"/>`;
    }
    return o;
  };

  // Comic-Lautmalerei in einem Zackenstern: NK.pow(lt, t0, 'PAFF!', x, y, { r, rot, dur, col, tcol })
  NK.pow = (lt, t0, text, x, y, o = {}) => {
    const q = lt - t0, dur = o.dur || 0.55; if (q < 0 || q > dur) return '';
    const R = (o.r || 230), pop = q < 0.09 ? 0.4 + 0.75 * (q / 0.09) : q < 0.16 ? 1.15 - 0.15 * ((q - 0.09) / 0.07) : 1, fade = q > dur - 0.15 ? (dur - q) / 0.15 : 1, n = 13, seed = o.seed || 1;
    const out = [], inn = [];
    for (let i = 0; i < n * 2; i++) { const a = i * Math.PI / n, rr = i % 2 ? R * (0.58 + 0.1 * rnd(i, seed)) : R * (0.95 + 0.18 * rnd(i, seed + 3)); out.push(f(Math.cos(a) * rr) + ' ' + f(Math.sin(a) * rr)); inn.push(f(Math.cos(a) * rr * 0.74) + ' ' + f(Math.sin(a) * rr * 0.74)); }
    const sz = o.size || Math.min(120, R * 0.7 * 2.6 / Math.max(3, text.length));
    return `<g transform="translate(${f(x)} ${f(y)}) rotate(${o.rot || -8}) scale(${(pop * (o.scale || 1)).toFixed(3)})" opacity="${fade.toFixed(2)}">` +
      `<path d="M ${out.join(' L ')} Z" fill="${o.col || '#ffe14a'}" ${S(9)}/><path d="M ${inn.join(' L ')} Z" fill="${o.col2 || '#ff3b3b'}" ${S(5)}/>` +
      `<text x="0" y="0" font-family="Montserrat" font-weight="900" font-size="${f(sz)}" text-anchor="middle" dominant-baseline="central" fill="${o.tcol || '#fff'}" stroke="${ink}" stroke-width="${f(sz * 0.13)}" stroke-linejoin="round" paint-order="stroke" letter-spacing="1">${text}</text></g>`;
  };

  // ---------- Boxring: Sonnenstrahlen, Publikum, drei Seile, Eckpfosten, blaue Matte, Hängelampe ----------
  // o: cheer (0..1 Publikum jubelt), lamp (Hängelampe zeigen), hue (Strahlen-Farbpaar), spin
  NK.ring = (lt, t, o = {}) => {
    const cheer = o.cheer === undefined ? 0.5 : o.cheer;
    let s = NK.defs() + NK.bdefs() + NK.burst(lt, { cx: 540, cy: 640, n: 26, spin: o.spin === undefined ? 5 : o.spin, c1: o.c1, c2: o.c2 });
    s += `<rect x="-300" y="-300" width="1700" height="1500" fill="url(#nkBDot)" opacity="0.42" mask="url(#nkBEdgeM)"/>`;
    // Publikum: drei Reihen dunkler Silhouetten, Arme hoch, wippen im Takt
    [[980, 0.82, '#2a1660'], [1052, 0.95, '#3c1f7a'], [1130, 1.08, '#52299b']].forEach(([y0, sc, col], r) => {
      for (let i = -1; i < 10; i++) {
        const x = i * 124 + (r % 2 ? 62 : 0) + 20 * rnd(i, r), bob = (7 + 18 * cheer) * Math.abs(Math.sin(t * 6.5 + i * 1.7 + r * 2.1)), y = y0 - bob, arms = rnd(i, r + 5) > 0.35 ? 1 : 0;
        s += `<g transform="translate(${f(x)} ${f(y)}) scale(${sc})"><path d="M -52 90 C -56 30 -34 6 0 6 C 34 6 56 30 52 90 Z" fill="${col}" ${S(5)}/>`;
        if (arms) s += `<path d="M -40 40 L ${f(-72 - 10 * Math.sin(t * 7 + i))} ${f(-44 - 22 * cheer)} M 40 40 L ${f(72 + 10 * Math.sin(t * 7 + i + 1))} ${f(-44 - 22 * cheer)}" stroke="${ink}" stroke-width="22" stroke-linecap="round"/><path d="M -40 40 L ${f(-72 - 10 * Math.sin(t * 7 + i))} ${f(-44 - 22 * cheer)} M 40 40 L ${f(72 + 10 * Math.sin(t * 7 + i + 1))} ${f(-44 - 22 * cheer)}" stroke="${col}" stroke-width="14" stroke-linecap="round"/>`;
        s += `<circle cx="0" cy="-22" r="38" fill="${col}" ${S(5)}/><path d="M -30 -34 A 36 36 0 0 1 14 -58" stroke="#a98bff" stroke-width="4" fill="none" opacity="0.7" stroke-linecap="round"/></g>`;
      }
    });
    // Seile (von hinten nach vorn: oberes zuerst), leicht durchhängend
    [[1010, B.pink], [1100, '#f4f4f4'], [1190, B.cyan]].forEach(([y, col], i) => {
      const sag = 18 + 4 * i;
      s += `<path d="M -120 ${y} Q 540 ${y + sag} 1200 ${y}" stroke="${ink}" stroke-width="34" fill="none" stroke-linecap="round"/><path d="M -120 ${y} Q 540 ${y + sag} 1200 ${y}" stroke="${col}" stroke-width="22" fill="none" stroke-linecap="round"/>`;
      s += `<path d="M -120 ${y - 6} Q 540 ${y + sag - 6} 1200 ${y - 6}" stroke="#fff" stroke-width="5" fill="none" opacity="0.55" stroke-linecap="round"/>`;
    });
    // Eckpfosten links und rechts mit Polstern
    [[28, 1], [1052, -1]].forEach(([x]) => { s += `<rect x="${x - 34}" y="880" width="68" height="640" rx="20" fill="#e0212f" ${S(8)}/><rect x="${x - 34}" y="880" width="68" height="640" rx="20" fill="url(#nkBDotK)" opacity="0.2"/>` + [1010, 1100, 1190].map(y => `<rect x="${x - 44}" y="${y - 24}" width="88" height="48" rx="14" fill="#fff" ${S(6)}/>`).join(''); });
    // Matte
    s += `<path d="M -300 1250 L 1400 1250 L 1400 2300 L -300 2300 Z" fill="url(#nkBFloor)" ${S(8)}/>`;
    for (let i = -6; i <= 6; i++) s += `<path d="M ${540 + i * 36} 1250 L ${540 + i * 300} 2300" stroke="#fff" stroke-width="4" opacity="0.2"/>`;
    s += `<path d="M -300 1262 H 1400" stroke="#fff" stroke-width="10" opacity="0.8"/><rect x="-300" y="1250" width="1700" height="1050" fill="url(#nkBDotK)" opacity="0.08"/>`;
    // Hängelampe mit Lichtkegel
    if (o.lamp !== false) s += `<path d="M 470 -300 L 470 150 M 610 -300 L 610 150" stroke="${ink}" stroke-width="10"/><path d="M 440 150 L 640 150 L 760 290 L 320 290 Z" fill="#c9ced8" ${S(8)}/><ellipse cx="540" cy="292" rx="220" ry="26" fill="#fffbe0" ${S(6)}/>` +
      `<path d="M 330 296 L 750 296 L 1000 1260 L 80 1260 Z" fill="url(#nkBCone)"/>`;
    return s + (o.front || '');
  };

  // ---------- Yusufs Boxhandschuhe in Ego-Sicht ----------
  // o: L, R (0..1 Streckung des linken/rechten Arms, 1 = voll ausgestreckt), bump (0..1 beide Fäuste vor der Brust zusammen), guard (Wippen 0..1), k
  const gloveBody = '<path d="M -96 78 C -132 -2 -112 -118 -40 -148 C 18 -170 104 -146 116 -62 C 126 2 108 56 94 78 Z"';
  const gloveSvg = (sd, ext = 0) => { const fl = 110 + 520 * ext, YB = 2300; return `<path d="M -84 150 L 96 150 L ${96 + fl} ${YB} L ${-84 - fl} ${YB} Z" fill="${B.sleeve}" ${S(8)}/><path d="M -84 150 L 6 150 L 6 ${YB} L ${-84 - fl} ${YB} Z" fill="url(#nkH1)" opacity="0.4"/>` +
    `<path d="M 96 150 L ${96 + fl} ${YB}" stroke="${B.sleeveHi}" stroke-width="6" opacity="0.7" fill="none"/>` +
    `<path d="M -92 76 L 98 76 L 104 156 L -90 156 Z" fill="${B.tape}" ${S(7)}/><path d="M -88 100 L 100 100 M -89 128 L 102 128" stroke="#b7b09c" stroke-width="5" fill="none"/>` +
    `${gloveBody} fill="${B.glove}" ${S(8)}/>` +
    `<ellipse cx="-100" cy="14" rx="36" ry="66" transform="rotate(-24 -100 14)" fill="${B.gloveSh}" ${S(7)}/>` +
    `<path d="M -50 -118 C -10 -142 52 -136 84 -92" stroke="${B.gloveHi}" stroke-width="12" fill="none" stroke-linecap="round" opacity="0.9"/>` +
    `<path d="M 20 -130 C 28 -60 24 10 14 60" stroke="${B.gloveSh}" stroke-width="6" fill="none" stroke-linecap="round" opacity="0.8"/>` +
    `${gloveBody} fill="url(#nkBDotK)" opacity="0.14"/>`; };
  NK.gloves = (lt, t, o = {}) => {
    const k = o.k || 1, g = o.guard === undefined ? 1 : o.guard, bump = c01(o.bump || 0);
    const one = (sd, ext) => {
      const bob = g * (9 * Math.sin(lt * 5.2 + (sd > 0 ? 1.1 : 0)) + 3 * Math.sin(lt * 17)), bx = 540 + sd * 232, by = 1640 + bob, ex = 540 + sd * 52, ey = 1020;
      let x = lp(bx, ex, ext), y = lp(by, ey, ext), sc = lp(1, 0.6, ext), rot = lp(sd * -12, 0, ext);
      x = lp(x, 540 + sd * 70, bump); y = lp(y, o.bumpY === undefined ? 1330 : o.bumpY, bump); sc = lp(sc, 0.82, bump); rot = lp(rot, sd * -22, bump);
      return `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${(sc * k).toFixed(3)}) scale(${sd < 0 ? 1 : -1} 1)">${gloveSvg(sd, Math.max(ext, bump * 0.5))}</g>`;
    };
    return one(-1, c01(o.L || 0)) + one(1, c01(o.R || 0));
  };

  // ---------- Der Nachtkrapp als Witzfigur ----------
  // o: x, y (Körpermitte), k, rot, sx/sy (Quetschen und Strecken), face ('cocky' | 'confused' | 'scared' | 'dizzy' | 'ko' | 'smug'), look [dx, dy],
  //    beak (0..1 Schnabel offen), beakRot (schiefer Schnabel), wing (−1 unten .. 1 oben, sonst flattert er), sack (0 keiner, 1 um die Beine verheddert, 3 ganz im Sack mit Loch fürs Gesicht),
  //    stars (Sternchen kreisen), sweat (0..3 Schweißtropfen), wob (Zittern), tongue
  NK.sillyRaven = (lt, t, o = {}) => {
    const k = o.k || 1, face = o.face || 'cocky', open = c01(o.beak || 0), sack = o.sack || 0, wob = o.wob || 0, bodyC = '#3a2d78', bellyC = '#6a58c4', wingC = '#2b2160';
    const wa = o.wing === undefined ? Math.sin(lt * 11) * 0.8 : o.wing, shake = wob * 6 * Math.sin(lt * 53), headDy = sack === 3 ? 196 : 0;
    const blade = (L, w, ang, ox, oy, fill) => `<g transform="translate(${f(ox)} ${f(oy)}) rotate(${f(ang)})"><path d="M 0 ${f(-w / 2)} C ${f(L * 0.35)} ${f(-w * 0.66)} ${f(L * 0.8)} ${f(-w * 0.32)} ${f(L)} 0 C ${f(L * 0.8)} ${f(w * 0.36)} ${f(L * 0.4)} ${f(w * 0.58)} 0 ${f(w / 2)} Z" fill="${fill}" ${S(5)}/><path d="M ${f(L * 0.08)} 0 L ${f(L * 0.92)} 0" stroke="#9a8ae8" stroke-width="3" opacity="0.55" fill="none"/></g>`;
    let g = `<g transform="translate(${f((o.x === undefined ? 540 : o.x) + shake)} ${f(o.y === undefined ? 900 : o.y)}) rotate(${o.rot || 0}) scale(${(k * (o.sx || 1)).toFixed(3)} ${(k * (o.sy || 1)).toFixed(3)})">`;
    // Schwanzfedern und Beine
    [78, 90, 102].forEach((a, i) => { g += blade(150 - 12 * Math.abs(i - 1), 40, a, (i - 1) * 40, 150, wingC); });
    if (sack !== 3) [-1, 1].forEach(sd => {
      g += `<path d="M ${sd * 52} 168 L ${sd * 62} 250" stroke="${ink}" stroke-width="24" stroke-linecap="round"/><path d="M ${sd * 52} 168 L ${sd * 62} 250" stroke="${B.orange}" stroke-width="14" stroke-linecap="round"/>`;
      [-1, 0, 1].forEach(j => { g += `<path d="M ${sd * 62} 250 L ${f(sd * 62 + j * 24 + sd * 6)} 276" stroke="${ink}" stroke-width="18" stroke-linecap="round"/><path d="M ${sd * 62} 250 L ${f(sd * 62 + j * 24 + sd * 6)} 276" stroke="${B.orange}" stroke-width="9" stroke-linecap="round"/>`; });
    });
    // Flügel: je sechs Klingenfedern, ein kaputt geknickter dabei
    [-1, 1].forEach(sd => {
      const base = lp(78, -52, (wa + 1) / 2);
      for (let i = 0; i < 6; i++) { const ang = sd > 0 ? base - i * 11 : 180 - (base - i * 11); g += blade(230 - 14 * i, 52, ang + (i === 3 && sd > 0 ? 24 : 0), sd * 118, -56, wingC); }
    });
    // Körper (bei sack 3 verdeckt der Sack ihn)
    if (sack !== 3) {
      g += `<ellipse cx="0" cy="0" rx="150" ry="185" fill="${bodyC}" ${S(8)}/><ellipse cx="0" cy="0" rx="150" ry="185" fill="url(#nkH1)" opacity="0.22"/>`;
      g += `<ellipse cx="0" cy="40" rx="96" ry="130" fill="${bellyC}" ${S(5)}/>`;
      for (let r = 0; r < 4; r++) g += `<path d="M ${-70 + r * 6} ${-20 + r * 44} Q 0 ${20 + r * 44} ${70 - r * 6} ${-20 + r * 44}" stroke="#4b3c96" stroke-width="5" fill="none" stroke-linecap="round" opacity="0.8"/>`;
    }
    // Sack
    if (sack === 1) g += `<path d="M -150 90 C -180 170 -150 270 -80 290 C -20 305 60 305 112 282 C 176 250 154 160 134 90 Z" fill="#8a6a3a" ${S(7)}/>` +
      `<path d="M -150 90 C -180 170 -150 270 -80 290 L -20 296 L -20 90 Z" fill="url(#nkH1)" opacity="0.3"/><path d="M -130 130 H 120 M -140 180 H 130 M -130 230 H 118" stroke="#6a4f28" stroke-width="4" opacity="0.7"/>` +
      `<path d="M -145 96 Q 0 150 140 96" stroke="#e8c98a" stroke-width="14" fill="none" stroke-linecap="round"/><path d="M -145 96 Q 0 150 140 96" stroke="${ink}" stroke-width="3" fill="none"/>`;
    if (sack === 3) {
      g += `<path d="M -150 -150 C -190 -40 -190 140 -150 250 C -90 320 90 320 150 250 C 190 140 190 -40 150 -150 C 70 -190 -70 -190 -150 -150 Z" fill="#8a6a3a" ${S(8)}/>` +
        `<path d="M -150 -150 C -190 -40 -190 140 -150 250 C -90 320 -20 320 -20 300 L -20 -180 C -70 -186 -110 -176 -150 -150 Z" fill="url(#nkH1)" opacity="0.32"/>` +
        `<path d="M -140 -40 H 140 M -160 60 H 160 M -150 160 H 150 M -120 250 H 120" stroke="#6a4f28" stroke-width="4" opacity="0.7"/><path d="M -60 -150 V 320 M 60 -150 V 320" stroke="#6a4f28" stroke-width="3" opacity="0.4"/>` +
        `<path d="M -26 -176 C -20 -230 20 -230 26 -176" fill="none" stroke="#e8c98a" stroke-width="16" stroke-linecap="round"/><path d="M -150 -150 Q 0 -110 150 -150" stroke="#e8c98a" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M -150 -150 Q 0 -110 150 -150" stroke="${ink}" stroke-width="3" fill="none"/>` +
        `<path d="M 40 150 L 70 190 L 20 200 Z" fill="#6a4f28" ${S(4)}/>`;   // Flicken
    }
    // Kopf
    g += `<g transform="translate(0 ${headDy})">`;
    if (sack === 3) g += `<ellipse cx="0" cy="-240" rx="150" ry="134" fill="#1a1008" ${S(7)}/>`;                     // Loch im Sack
    g += `<circle cx="0" cy="-240" r="112" fill="${bodyC}" ${S(8)}/><circle cx="0" cy="-240" r="112" fill="url(#nkH1)" opacity="0.2"/>`;
    g += `<path d="M -40 -340 C -50 -380 -20 -400 0 -372 C 14 -406 52 -390 36 -340" fill="${wingC}" ${S(6)}/>`;        // Schopf
    // Augen
    const lk = o.look || [0, 0];
    [-1, 1].forEach(sd => {
      const ex = sd * 54, ey = -250;
      g += `<ellipse cx="${ex}" cy="${ey}" rx="42" ry="48" fill="#fff" ${S(6)}/>`;
      if (face === 'dizzy') { let d = 'M 0 0'; for (let i = 1; i <= 40; i++) { const a = i * 0.5 + lt * 14 * sd, r = i * 0.7; d += ` L ${f(Math.cos(a) * r)} ${f(Math.sin(a) * r)}`; } g += `<path transform="translate(${ex} ${ey})" d="${d}" stroke="${ink}" stroke-width="4" fill="none" stroke-linecap="round"/>`; }
      else if (face === 'ko') g += `<path d="M ${ex - 24} ${ey - 24} L ${ex + 24} ${ey + 24} M ${ex + 24} ${ey - 24} L ${ex - 24} ${ey + 24}" stroke="${ink}" stroke-width="10" stroke-linecap="round"/>`;
      else {
        let px = ex + lk[0] * 14, py = ey + lk[1] * 14, pr = 15;
        if (face === 'confused') { px = ex - sd * 16; py = ey + 14; }
        if (face === 'scared') { pr = 7; px = ex + lk[0] * 10; py = ey + 4; }
        g += `<circle cx="${f(px)}" cy="${f(py)}" r="${pr}" fill="${ink}"/><circle cx="${f(px - 4)}" cy="${f(py - 5)}" r="${pr * 0.32}" fill="#fff"/>`;
        if (face === 'cocky' || face === 'smug') g += `<path d="M ${ex - 44} ${ey - 52} L ${ex + 44} ${ey - 52} L ${ex + 44} ${ey - 6} L ${ex - 44} ${ey - 14} Z" fill="${bodyC}" ${S(6)}/>`;   // halb geschlossene Lider
      }
      // Brauen
      const up = face === 'scared' || face === 'confused' ? 1 : 0;
      if (face === 'cocky' || face === 'smug') g += `<path d="M ${ex - 40} ${ey - 64 - (sd > 0 ? 14 : 0)} L ${ex + 40} ${ey - 56 - (sd > 0 ? 0 : 14)}" stroke="${ink}" stroke-width="12" stroke-linecap="round"/>`;
      else if (face === 'dizzy' || face === 'ko') g += `<path d="M ${ex - 36} ${ey - 62} Q ${ex} ${ey - 78} ${ex + 36} ${ey - 62}" stroke="${ink}" stroke-width="9" fill="none" stroke-linecap="round"/>`;
      else g += `<path d="M ${ex - 40} ${ey - 56 - 14 * up * (sd < 0 ? 1 : 0.4)} L ${ex + 40} ${ey - 62 - 24 * up * (sd < 0 ? 0.4 : 1)}" stroke="${ink}" stroke-width="11" stroke-linecap="round" transform="rotate(${sd * -8 * up} ${ex} ${ey - 60})"/>`;
    });
    // Schnabel (schief, groß), Unterschnabel, Mund, Zunge
    const dropy = 52 * open + (face === 'ko' ? 30 : 0), br = o.beakRot === undefined ? 7 : o.beakRot;
    g += `<g transform="rotate(${br} 0 -214)">`;
    if (open > 0.02 || face === 'ko') {
      g += `<path d="M -50 -206 C -40 -170 -20 ${f(-150 + dropy)} 0 ${f(-126 + dropy)} C 20 ${f(-150 + dropy)} 40 -170 50 -206 Z" fill="${B.orange}" ${S(6)}/>`;
      g += `<path d="M -44 -204 L 44 -204 L 22 ${f(-170 + dropy)} L -22 ${f(-170 + dropy)} Z" fill="#7a0f1e" ${S(5)}/>`;
      if (o.tongue || face === 'ko' || open > 0.6) g += `<path d="M -14 -190 C -22 ${f(-150 + dropy)} -10 ${f(-120 + dropy)} 0 ${f(-114 + dropy)} C 12 ${f(-120 + dropy)} 22 ${f(-150 + dropy)} 14 -190 Z" fill="#ff6b8a" ${S(5)}/>`;
    }
    g += `<path d="M -66 -226 C -46 -194 -22 -152 0 -108 C 22 -152 46 -194 66 -226 C 30 -244 -30 -244 -66 -226 Z" fill="${B.orange}" ${S(8)}/>` +
      `<path d="M -34 -236 C -26 -204 -14 -176 0 -150" stroke="#ffd27a" stroke-width="10" fill="none" stroke-linecap="round" opacity="0.9"/><ellipse cx="-14" cy="-206" rx="6" ry="9" fill="${ink}"/><ellipse cx="14" cy="-206" rx="6" ry="9" fill="${ink}"/>`;
    g += `</g></g>`;
    // Sternchen und Schweiß
    if (o.stars) for (let i = 0; i < 4; i++) { const a = lt * 5.5 + i * Math.PI / 2, x = Math.cos(a) * 150, y = -372 + headDy + Math.sin(a) * 34; g += NK.star(x, y, 30, lt * 3 + i, '#ffe14a', 5); }
    for (let i = 0; i < (o.sweat || 0); i++) { const q = (lt * 1.4 + i * 0.33) % 1, sd = i % 2 ? 1 : -1; g += `<g transform="translate(${f(sd * (130 + 90 * q))} ${f(-300 + headDy - 60 * Math.sin(q * 3) + 140 * q * q)}) scale(${(1.1 - 0.4 * q).toFixed(2)})" opacity="${(1 - q * q).toFixed(2)}"><path d="M 0 -26 C 18 -4 20 14 0 20 C -20 14 -18 -4 0 -26 Z" fill="#8fd8ff" ${S(4)}/><path d="M -6 -2 C -8 6 -4 11 1 12" stroke="#fff" stroke-width="4" fill="none"/></g>`; }
    return g + `</g>`;
  };

  // ---------- Sack an der Ring-Lampe (der Nachtkrapp steckt drin, nur Gesicht und Schnabel schauen aus dem Loch) ----------
  // o: sw (Pendelstärke), cx/cy (Aufhängepunkt), len (Seillänge)
  NK.sackHang = (lt, t, o = {}) => {
    const cx = o.cx === undefined ? 540 : o.cx, cy = o.cy === undefined ? 296 : o.cy, len = o.len || 430, ang = (o.sw === undefined ? 1 : o.sw) * 14 * Math.exp(-lt * 0.35) * Math.sin(lt * 3.1);
    return `<g transform="translate(${cx} ${cy}) rotate(${f(ang)})"><path d="M 0 0 L 0 ${len}" stroke="${ink}" stroke-width="14" stroke-linecap="round"/><path d="M 0 0 L 0 ${len}" stroke="#e8c98a" stroke-width="8" stroke-linecap="round"/>` +
      `<g transform="translate(0 ${len + 170})">${NK.sillyRaven(lt, t, Object.assign({ x: 0, y: 0, k: 0.82, sack: 3, wing: -0.2, stars: true, face: 'dizzy', beak: 0.5, tongue: true, beakRot: -10 }, o.raven || {})).replace(/^<g transform="translate\([^)]*\)/, '<g transform="translate(0 0)')}</g></g>`;
  };

  // ---------- Haustür (hell, flach, komisch) ----------
  // o: open (0..1 Tür offen), keys (Zeit im Bild, ab der der Schlüsselbund klimpert, sonst 0)
  NK.doorScene = (lt, t, o = {}) => {
    const op = c01(o.open || 0);
    let s = NK.defs() + NK.bdefs() + `<rect x="-300" y="-300" width="1700" height="2500" fill="url(#nkBSky)"/>` + NK.burst(lt, { cx: 540, cy: 300, n: 22, c1: '#ffb347', c2: '#ffcf70', spin: 3 }).replace(/<rect[^>]*\/>/, '');
    // Hauswand, Dach, Fenster
    s += `<rect x="-200" y="320" width="1500" height="1700" fill="#ffcf6b" ${S(8)}/><rect x="-200" y="320" width="1500" height="1700" fill="url(#nkBDotK)" opacity="0.1"/>`;
    s += `<path d="M -260 330 L 540 -80 L 1340 330 Z" fill="#d4472f" ${S(10)}/><path d="M -200 330 L 540 -50 L 760 60" stroke="#ff9a7a" stroke-width="8" fill="none" opacity="0.7"/>`;
    [[-30, 560], [830, 560]].forEach(([x, y]) => { s += `<rect x="${x}" y="${y}" width="270" height="330" rx="12" fill="#8fe0ff" ${S(8)}/><path d="M ${x + 135} ${y} V ${y + 330} M ${x} ${y + 165} H ${x + 270}" stroke="${ink}" stroke-width="8"/><path d="M ${x + 18} ${y + 22} L ${x + 80} ${y + 22} L ${x + 18} ${y + 90} Z" fill="#fff" opacity="0.7"/><rect x="${x - 20}" y="${y + 330}" width="310" height="34" rx="8" fill="#c0392b" ${S(7)}/>`; });
    // Tür mit Rahmen, Interieur dahinter
    const dx = 540, dw = 290, dy = 780, dh = 760;
    s += `<rect x="${dx - dw / 2 - 30}" y="${dy - 40}" width="${dw + 60}" height="${dh + 40}" rx="14" fill="#fff" ${S(9)}/><rect x="${dx - dw / 2}" y="${dy}" width="${dw}" height="${dh}" fill="#ffd27a" ${S(8)}/>`;
    s += `<rect x="${dx - dw / 2}" y="${dy}" width="${dw}" height="${dh}" fill="url(#nkBGlow)" opacity="${(0.4 + 0.5 * op).toFixed(2)}"/><path d="M ${dx - 60} ${dy + 100} V ${dy + 300} M ${dx - 100} ${dy + 130} H ${dx - 20} M ${dx + 40} ${dy + 110} L ${dx + 90} ${dy + 280}" stroke="#a8742a" stroke-width="12" opacity="${op.toFixed(2)}" stroke-linecap="round"/>`;
    const tw = dw * (1 - 0.86 * op);
    s += `<g><path d="M ${dx - dw / 2} ${dy} L ${f(dx - dw / 2 + tw)} ${f(dy - 22 * op)} L ${f(dx - dw / 2 + tw)} ${f(dy + dh + 18 * op)} L ${dx - dw / 2} ${dy + dh} Z" fill="#2d6bd8" ${S(8)}/>`;
    if (tw > 80) s += `<rect x="${f(dx - dw / 2 + tw * 0.14)}" y="${dy + 70}" width="${f(tw * 0.72)}" height="250" rx="10" fill="#1d4fb0" ${S(6)}/><rect x="${f(dx - dw / 2 + tw * 0.14)}" y="${dy + 380}" width="${f(tw * 0.72)}" height="270" rx="10" fill="#1d4fb0" ${S(6)}/><circle cx="${f(dx - dw / 2 + tw * 0.84)}" cy="${dy + 400}" r="18" fill="#ffd23f" ${S(5)}/>`;
    s += `</g>`;
    s += `<rect x="${dx + 190}" y="${dy + 170}" width="86" height="64" rx="10" fill="#fff" ${S(6)}/>` + txt(dx + 233, dy + 203, '17', { size: 46, fill: ink, sw: 0, family: 'Montserrat', weight: 900 });
    // Fußmatte, Blumentöpfe, Boden
    s += `<rect x="-200" y="${dy + dh}" width="1500" height="700" fill="#9a8466" ${S(8)}/><rect x="${dx - 170}" y="${dy + dh + 20}" width="340" height="86" rx="12" fill="#c0392b" ${S(7)}/>` + txt(dx, dy + dh + 63, 'ZUHAUSE', { size: 46, fill: '#fff', sw: 0, family: 'Montserrat', weight: 900, ls: 4 });
    [[100, 1], [980, -1]].forEach(([x]) => { s += `<path d="M ${x - 70} ${dy + dh} L ${x - 54} ${dy + dh - 110} L ${x + 54} ${dy + dh - 110} L ${x + 70} ${dy + dh} Z" fill="#d86a3a" ${S(7)}/>` + [-30, 0, 30].map((dx2, i) => `<circle cx="${x + dx2}" cy="${dy + dh - 150 - 24 * (i % 2)}" r="30" fill="${[B.pink, B.yellow, B.cyan][i]}" ${S(5)}/>`).join(''); });
    // Schlüsselbund am Schloss
    if (o.keys) { const q = lt - o.keys, sw1 = q > 0 ? 18 * Math.exp(-q * 1.4) * Math.sin(q * 26) : 0; s += `<g transform="translate(${dx + 130} ${dy + 400}) rotate(${f(sw1)})"><circle cx="0" cy="0" r="22" fill="none" stroke="#c9ced8" stroke-width="9"/>` + [[-26, 44, -18], [4, 60, 4], [30, 46, 22]].map(([kx, ky, a]) => `<g transform="translate(${kx} ${ky}) rotate(${a})"><path d="M 0 0 L 0 52" stroke="${ink}" stroke-width="16" stroke-linecap="round"/><path d="M 0 0 L 0 52" stroke="#ffd23f" stroke-width="9" stroke-linecap="round"/><circle cx="0" cy="-4" r="12" fill="#ffd23f" ${S(4)}/><path d="M 0 40 h 14 M 0 52 h 10" stroke="#ffd23f" stroke-width="8"/></g>`).join('') + `</g>`; }
    return s + (o.front || '');
  };
})();
