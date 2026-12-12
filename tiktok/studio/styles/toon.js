// =====================================================================
//  Toon-Horror in reinen SVG-Vektoren (Wunsch des Nutzers 2026-12-12: „ohne fal.ai“, Look des Referenzvideos).
//  Keine KI-Bilder, keine Kosten, Figuren bleiben auf jedem Bild gleich und können sich wirklich bewegen.
//  Look der Referenz (nur Stil, Figuren und Geschichte sind neu): flache 2D-Flächen, dünne dunkle Konturen, kaum Schattierung,
//  riesiger weißer Mond mit weichem Schein, tiefes Marineblau, warme Laterne als einziger warmer Akzent,
//  Monster als fast schwarze Silhouette mit roten Augen.
//  Benutzt in histVideo über shot.svg(lt, t). Alle Namen beginnen mit TOON. Zeichenfläche 1080×1920, großzügig über den Rand gezeichnet,
//  damit Kamerafahrten (Zoom, Schwenk, Vibration) nie Leere zeigen.
// =====================================================================
const TOON = {};
TOON.f = v => +v.toFixed(1);
TOON.P = {
  ink: '#130c14', win: '#ffd36b', house: '#131a3c', roof: '#0e1431', hedge: '#0a1b2b',
  skin: '#e3aa84', skinShade: '#c88862', hood: '#ea8231', hoodShade: '#b8601c', hair: '#14101d',
  mon: '#07040c', monRim: '#3a4a9a', red: '#ff2b2b',
};

// Verlauf für den Augenschein, einmal pro Bild einbinden
TOON.defs = `<defs><radialGradient id="tnEg"><stop offset="0" stop-color="#FF2A1F" stop-opacity="0.78"/><stop offset="0.45" stop-color="#FF2A1F" stop-opacity="0.26"/><stop offset="1" stop-color="#FF2A1F" stop-opacity="0"/></radialGradient></defs>`;

TOON.sky = (hy = 1290, low = '#22377c') =>
  `<defs><linearGradient id="tnSky" gradientUnits="userSpaceOnUse" x1="0" y1="-200" x2="0" y2="${hy}"><stop offset="0" stop-color="#03071a"/><stop offset="0.55" stop-color="#0a1438"/><stop offset="1" stop-color="${low}"/></linearGradient></defs>` +
  `<rect x="-900" y="-1200" width="2900" height="${hy + 1200}" fill="url(#tnSky)"/>`;

TOON.stars = (t, avoid) => {
  let o = '';
  for (let i = 0; i < 46; i++) {
    const x = ((i * 397) % 1500) - 200, y = ((i * 211 + 53) % 1100) - 200;
    if (avoid && Math.hypot(x - avoid[0], y - avoid[1]) < avoid[2]) continue;
    o += `<circle cx="${x}" cy="${y}" r="${(1.2 + (i % 3) * 0.7).toFixed(1)}" fill="#dfe9ff" opacity="${(0.3 + 0.4 * Math.abs(Math.sin(t * 1.3 + i))).toFixed(2)}"/>`;
  }
  return o;
};

// Riesiger weißer Mond mit weichem Schein und ganz leichten Kratern
TOON.moon = (cx, cy, r, craters = true) => {
  const C = [[-0.38, -0.28, 0.2, 0.17], [0.3, -0.42, 0.14, 0.12], [0.45, 0.1, 0.22, 0.19], [-0.2, 0.38, 0.25, 0.2], [0.05, -0.05, 0.12, 0.1], [-0.55, 0.12, 0.1, 0.09], [0.2, 0.55, 0.13, 0.1]];
  return `<defs><radialGradient id="tnHalo"><stop offset="0.45" stop-color="#c4d8ff" stop-opacity="0.6"/><stop offset="0.62" stop-color="#9ab8ff" stop-opacity="0.2"/><stop offset="1" stop-color="#8fb0ff" stop-opacity="0"/></radialGradient></defs>` +
    `<circle cx="${cx}" cy="${cy}" r="${r * 2.15}" fill="url(#tnHalo)"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="#f7faff"/>` +
    (craters ? C.map(([dx, dy, rx, ry]) => `<ellipse cx="${TOON.f(cx + dx * r)}" cy="${TOON.f(cy + dy * r)}" rx="${TOON.f(rx * r)}" ry="${TOON.f(ry * r)}" fill="#dbe6f8" opacity="0.42"/>`).join('') : '');
};

// Rotes Augenpaar mit Schein (x, y = Mitte, d = Abstand, r = Radius, a = Helligkeit, blink 1 = offen)
TOON.eyes = (x, y, d, r, a, blink = 1) => {
  if (a <= 0.01) return '';
  const ry = Math.max(0.6, r * 0.62 * blink), f = TOON.f;
  const e = cx => `<circle cx="${f(cx)}" cy="${f(y)}" r="${f(r * 3.4)}" fill="url(#tnEg)"/><ellipse cx="${f(cx)}" cy="${f(y)}" rx="${f(r)}" ry="${f(ry)}" fill="#FF2B2B"/><ellipse cx="${f(cx)}" cy="${f(y)}" rx="${f(r * 0.4)}" ry="${f(ry * 0.45)}" fill="#FFD8C8"/>`;
  return `<g opacity="${Math.min(1, a).toFixed(2)}">${e(x - d / 2)}${e(x + d / 2)}</g>`;
};

// Glatte Kurve durch Punkte (Catmull-Rom) und ein Band mit wechselnder Breite entlang der Kurve (Arme, Geweih, Finger)
TOON.spline = (pts, n = 8) => {
  const out = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
    for (let k = 0; k < n; k++) {
      const u = k / n, u2 = u * u, u3 = u2 * u, c = j => 0.5 * ((2 * p1[j]) + (-p0[j] + p2[j]) * u + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * u2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * u3);
      out.push([c(0), c(1)]);
    }
  }
  out.push(pts[pts.length - 1]);
  return out;
};
TOON.limb = (pts, w0, w1, fill, stroke, sw, n = 7) => {
  const s = TOON.spline(pts, n), L = [], R = [];
  s.forEach((p, i) => {
    const a = s[Math.max(0, i - 1)], b = s[Math.min(s.length - 1, i + 1)];
    let dx = b[0] - a[0], dy = b[1] - a[1]; const m = Math.hypot(dx, dy) || 1; dx /= m; dy /= m;
    const w = lerp(w0, w1, i / (s.length - 1)) / 2;
    L.push([p[0] - dy * w, p[1] + dx * w]); R.push([p[0] + dy * w, p[1] - dx * w]);
  });
  const poly = L.concat(R.reverse());
  return `<path d="M ${poly.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' L ')} Z" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"` : ''}/>`;
};

// ---------- Straßenszene ----------
// Haus von vorn: x = linke Kante, base = Boden, w = Breite. o.lit = [oben links, oben rechts, unten links, unten rechts] (1 = Licht an)
TOON.house = (x, base, w, o = {}) => {
  const P = TOON.P, f = TOON.f, h = w * (o.h || 0.7), rh = w * (o.rh || 0.34), sw = Math.max(1.3, w * 0.011), y0 = base - h, lit = o.lit || [1, 0, 0, 1];
  let s = `<g stroke="${P.ink}" stroke-width="${f(sw)}" stroke-linejoin="round">`;
  s += `<rect x="${f(x + w * 0.66)}" y="${f(y0 - rh * 1.1)}" width="${f(w * 0.1)}" height="${f(rh * 0.95)}" fill="${o.col || P.house}"/>`;
  s += `<rect x="${f(x)}" y="${f(y0)}" width="${f(w)}" height="${f(h)}" fill="${o.col || P.house}"/>`;
  s += `<path d="M ${f(x - w * 0.06)} ${f(y0)} L ${f(x + w * (o.peak || 0.5))} ${f(y0 - rh)} L ${f(x + w * 1.06)} ${f(y0)} Z" fill="${P.roof}"/>`;
  const win = (fx, fy, on) => {
    const wx = x + w * fx, wy = y0 + h * fy, ww = w * 0.2, wh = h * 0.27;
    return (on ? `<rect x="${f(wx - ww * 0.25)}" y="${f(wy - wh * 0.2)}" width="${f(ww * 1.5)}" height="${f(wh * 1.4)}" fill="#ffb84d" opacity="0.2" stroke="none"/>` : '') +
      `<rect x="${f(wx)}" y="${f(wy)}" width="${f(ww)}" height="${f(wh)}" fill="${on ? P.win : '#18214a'}"/>` +
      (on && ww > 18 ? `<path d="M ${f(wx + ww / 2)} ${f(wy)} V ${f(wy + wh)} M ${f(wx)} ${f(wy + wh / 2)} H ${f(wx + ww)}" stroke="#8a5a1c" stroke-width="${f(sw * 0.7)}" fill="none"/>` : '');
  };
  s += win(0.12, 0.14, lit[0]) + win(0.68, 0.14, lit[1]) + win(0.12, 0.56, lit[2]) + win(0.68, 0.56, lit[3]);
  s += `<rect x="${f(x + w * 0.41)}" y="${f(base - h * 0.5)}" width="${f(w * 0.18)}" height="${f(h * 0.5)}" fill="#0b1030"/>`;
  return s + '</g>';
};

// Hecke / Busch (dunkle flache Form)
TOON.bush = (cx, base, w, h) => {
  const f = TOON.f, l = cx - w / 2, r = cx + w / 2;
  return `<path d="M ${f(l)} ${f(base)} C ${f(l - w * 0.02)} ${f(base - h * 0.75)} ${f(cx - w * 0.3)} ${f(base - h * 1.05)} ${f(cx - w * 0.1)} ${f(base - h * 0.95)} C ${f(cx + w * 0.02)} ${f(base - h * 1.2)} ${f(cx + w * 0.26)} ${f(base - h * 1.05)} ${f(cx + w * 0.32)} ${f(base - h * 0.85)} C ${f(r)} ${f(base - h * 0.85)} ${f(r + w * 0.02)} ${f(base - h * 0.3)} ${f(r)} ${f(base)} Z" fill="${TOON.P.hedge}" stroke="#060d16" stroke-width="${f(Math.max(1.2, w * 0.012))}"/>`;
};

// Straßenlaterne mit Bogen (dir: −1 Bogen nach links, +1 nach rechts); k = Maßstab
TOON.streetLamp = (x, base, k, t, dir, a = 1) => {
  const f = TOON.f, P = TOON.P, top = base - 900 * k, ax = x + dir * 200 * k, fl = 0.93 + 0.07 * Math.sin(t * 21 + x) * Math.sin(t * 6.1);
  return `<defs><radialGradient id="tnSl${Math.round(x)}"><stop offset="0" stop-color="#ffd98a" stop-opacity="0.8"/><stop offset="0.3" stop-color="#ffb04a" stop-opacity="0.34"/><stop offset="1" stop-color="#ff9a30" stop-opacity="0"/></radialGradient></defs>` +
    `<g opacity="${a}"><circle cx="${f(ax)}" cy="${f(top + 20 * k)}" r="${f(330 * k)}" fill="url(#tnSl${Math.round(x)})" opacity="${fl.toFixed(2)}"/>` +
    `<defs><radialGradient id="tnSp${Math.round(x)}"><stop offset="0" stop-color="#ffb04a" stop-opacity="0.38"/><stop offset="1" stop-color="#ffb04a" stop-opacity="0"/></radialGradient></defs>` +
    `<ellipse cx="${f(ax)}" cy="${f(base + 8 * k)}" rx="${f(330 * k)}" ry="${f(70 * k)}" fill="url(#tnSp${Math.round(x)})" opacity="${fl.toFixed(2)}"/>` +
    TOON.limb([[x, base], [x, top + 120 * k], [x + dir * 14 * k, top + 20 * k], [x + dir * 90 * k, top - 28 * k], [ax - dir * 30 * k, top - 14 * k]], 22 * k, 9 * k, '#1b2250', P.ink, Math.max(1.2, 2.4 * k)) +
    `<rect x="${f(ax - 56 * k)}" y="${f(top - 20 * k)}" width="${f(112 * k)}" height="${f(30 * k)}" rx="${f(10 * k)}" fill="#1d2552" stroke="${P.ink}" stroke-width="${f(Math.max(1.2, 2.4 * k))}"/>` +
    `<ellipse cx="${f(ax)}" cy="${f(top + 12 * k)}" rx="${f(46 * k)}" ry="${f(10 * k)}" fill="#fff0bd"/></g>`;
};

// Klassische Laterne auf Pfosten (warmer Akzent); x = Mitte, base = Fuß, k = Maßstab
TOON.lantern = (x, base, k, t, h = 520) => {
  const f = TOON.f, ink = TOON.P.ink, top = base - h * k, fl = 0.9 + 0.1 * Math.sin(t * 19) * Math.sin(t * 7.3 + 1), sw = f(Math.max(1.5, 3.2 * k));
  return `<defs><radialGradient id="tnLg"><stop offset="0" stop-color="#ffd98a" stop-opacity="0.9"/><stop offset="0.32" stop-color="#ffb04a" stop-opacity="0.4"/><stop offset="1" stop-color="#ff9a30" stop-opacity="0"/></radialGradient>` +
    `<linearGradient id="tnLp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff0b8"/><stop offset="1" stop-color="#ffb347"/></linearGradient></defs>` +
    `<circle cx="${f(x)}" cy="${f(top - 70 * k)}" r="${f(400 * k)}" fill="url(#tnLg)" opacity="${fl.toFixed(2)}"/>` +
    `<path d="M ${f(x - 26 * k)} ${f(base)} Q ${f(x - 10 * k)} ${f(base - 60 * k)} ${f(x - 9 * k)} ${f(top + 50 * k)} L ${f(x + 9 * k)} ${f(top + 50 * k)} Q ${f(x + 10 * k)} ${f(base - 60 * k)} ${f(x + 26 * k)} ${f(base)} Z" fill="#7a5524" stroke="${ink}" stroke-width="${sw}"/>` +
    `<rect x="${f(x - 17 * k)}" y="${f(top + 10 * k)}" width="${f(34 * k)}" height="${f(48 * k)}" rx="${f(5 * k)}" fill="#8a6128" stroke="${ink}" stroke-width="${sw}"/>` +
    `<path d="M ${f(x - 36 * k)} ${f(top + 12 * k)} L ${f(x + 36 * k)} ${f(top + 12 * k)} L ${f(x + 50 * k)} ${f(top - 120 * k)} L ${f(x - 50 * k)} ${f(top - 120 * k)} Z" fill="url(#tnLp)" stroke="${ink}" stroke-width="${sw}" stroke-linejoin="round"/>` +
    `<path d="M ${f(x - 16 * k)} ${f(top + 12 * k)} L ${f(x - 22 * k)} ${f(top - 120 * k)} M ${f(x + 16 * k)} ${f(top + 12 * k)} L ${f(x + 22 * k)} ${f(top - 120 * k)}" stroke="#3a2410" stroke-width="${f(Math.max(1.2, 2.6 * k))}" fill="none"/>` +
    `<path d="M ${f(x - 60 * k)} ${f(top - 120 * k)} L ${f(x + 60 * k)} ${f(top - 120 * k)} L ${f(x + 9 * k)} ${f(top - 176 * k)} L ${f(x - 9 * k)} ${f(top - 176 * k)} Z" fill="#7a5524" stroke="${ink}" stroke-width="${sw}" stroke-linejoin="round"/>` +
    `<circle cx="${f(x)}" cy="${f(top - 184 * k)}" r="${f(9 * k)}" fill="#7a5524" stroke="${ink}" stroke-width="${sw}"/>`;
};

// Ganze Straße im Blick nach vorn (Fluchtpunkt in der Mitte), mit blinkenden roten Augen in den Hecken
TOON.EYES = [   // [Seite, Tiefe s, Start, Phase]
  [1, 0.22, 0.10, 0.0], [-1, 0.34, 0.25, 0.7], [-1, 0.2, 0.40, 1.3], [1, 0.46, 0.55, 0.4], [-1, 0.56, 0.70, 1.9],
  [1, 0.33, 0.85, 2.4], [-1, 0.68, 1.00, 0.9], [1, 0.66, 1.15, 1.6], [1, 0.14, 1.30, 2.9], [-1, 0.44, 1.45, 0.2],
];
TOON.street = (lt, t) => {
  const P = TOON.P, f = TOON.f, VPx = 540, VPy = 1290, S = 630, Y = s => VPy + S * s, X = (side, k, s) => VPx + side * k * s;
  let o = TOON.defs + TOON.sky(VPy, '#22377c') + TOON.stars(t, [540, 520, 340]) + TOON.moon(540, 520, 240);
  // Baumreihe am Horizont
  let tl = `M -900 ${VPy + 20}`;
  for (let x = -900; x < 1980; x += 90) tl += ` Q ${x + 45} ${f(VPy - 30 - 40 * Math.abs(Math.sin(x * 0.07)) - 25 * Math.abs(Math.sin(x * 0.19)))} ${x + 90} ${VPy + 10}`;
  o += `<path d="${tl} L 1980 ${VPy + 60} L -900 ${VPy + 60} Z" fill="#0a1330"/>`;
  o += `<rect x="-900" y="${VPy}" width="2900" height="1700" fill="#0a1330"/>`;
  // Häuser, von weit nach nah
  const HL = [[0.07, [0, 1, 0, 0]], [0.11, [1, 0, 1, 0]], [0.17, [0, 1, 0, 1]], [0.26, [1, 0, 0, 1]], [0.4, [1, 1, 0, 0]], [0.62, [0, 1, 1, 0]]];
  const HR = [[0.09, [1, 0, 0, 1]], [0.15, [0, 1, 0, 0]], [0.23, [1, 0, 1, 0]], [0.36, [0, 0, 1, 1]], [0.55, [1, 0, 0, 1]], [0.82, [1, 1, 0, 0]]];
  const drawH = (list, side) => list.forEach(([s, lit], i) => {
    const w = 660 * s, edge = X(side, 600, s);
    o += TOON.house(side < 0 ? edge - w : edge, Y(s), w, { lit, h: 0.62 + 0.08 * (i % 2), rh: 0.3 + 0.06 * (i % 3), peak: 0.4 + 0.1 * (i % 3) });
  });
  drawH(HL, -1); drawH(HR, 1);
  // Boden: Gehweg und Straße mit Perspektive
  const quad = (k0, k1, side, c) => `<path d="M ${f(X(side, k0, 0))} ${Y(0)} L ${f(X(side, k1, 0))} ${Y(0)} L ${f(X(side, k1, 2.3))} ${f(Y(2.3))} L ${f(X(side, k0, 2.3))} ${f(Y(2.3))} Z" fill="${c}"/>`;
  o += `<defs><linearGradient id="tnRd" gradientUnits="userSpaceOnUse" x1="0" y1="${VPy}" x2="0" y2="1920"><stop offset="0" stop-color="#1c2a5e"/><stop offset="1" stop-color="#090e2a"/></linearGradient>` +
    `<linearGradient id="tnWk" gradientUnits="userSpaceOnUse" x1="0" y1="${VPy}" x2="0" y2="1920"><stop offset="0" stop-color="#22326b"/><stop offset="1" stop-color="#101840"/></linearGradient></defs>`;
  o += quad(400, 575, -1, 'url(#tnWk)') + quad(400, 575, 1, 'url(#tnWk)');
  o += `<path d="M ${VPx} ${VPy} L ${f(X(1, 400, 2.3))} ${f(Y(2.3))} L ${f(X(-1, 400, 2.3))} ${f(Y(2.3))} Z" fill="url(#tnRd)"/>`;
  o += [-1, 1].map(sd => `<path d="M ${VPx} ${VPy} L ${f(X(sd, 400, 2.3))} ${f(Y(2.3))}" stroke="#34437f" stroke-width="3" fill="none"/>`).join('');
  [[0.05, 0.09], [0.13, 0.2], [0.27, 0.41], [0.55, 0.82], [1.1, 1.7]].forEach(([a, b]) => {
    o += `<path d="M ${f(VPx - 8 * a)} ${f(Y(a))} L ${f(VPx + 8 * a)} ${f(Y(a))} L ${f(VPx + 8 * b)} ${f(Y(b))} L ${f(VPx - 8 * b)} ${f(Y(b))} Z" fill="#4b5c9c" opacity="0.55"/>`;
  });
  // Hecken, darin die Augen
  const hedgeS = [[-1, 0.07], [1, 0.09], [-1, 0.11], [1, 0.12]].concat(TOON.EYES.map(e => [e[0], e[1]]), [[-1, 0.8], [1, 0.82]]).sort((a, b) => a[1] - b[1]);
  hedgeS.forEach(([sd, s]) => { o += TOON.bush(X(sd, 598, s) + sd * 80 * s, Y(s) + 4 * s, 250 * s, 120 * s); });
  // Bäume zwischen den Häusern
  [[-1, 0.28], [1, 0.34], [-1, 0.52], [1, 0.7]].forEach(([sd, s]) => {
    const x = X(sd, 640, s) + sd * 40 * s;
    o += `<rect x="${f(x - 12 * s)}" y="${f(Y(s) - 260 * s)}" width="${f(24 * s)}" height="${f(260 * s)}" fill="#0c1424"/><ellipse cx="${f(x)}" cy="${f(Y(s) - 330 * s)}" rx="${f(150 * s)}" ry="${f(150 * s)}" fill="#0a1a26" stroke="#060d16" stroke-width="${f(Math.max(1.2, 3 * s))}"/>`;
  });
  // Nebelband am Horizont
  o += `<defs><linearGradient id="tnFog" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7f9cf0" stop-opacity="0"/><stop offset="0.5" stop-color="#7f9cf0" stop-opacity="0.26"/><stop offset="1" stop-color="#7f9cf0" stop-opacity="0"/></linearGradient></defs><rect x="-900" y="${VPy - 120}" width="2900" height="320" fill="url(#tnFog)"/>`;
  // Laternen
  o += TOON.streetLamp(X(-1, 580, 0.24), Y(0.24), 0.24, t, 1) + TOON.streetLamp(X(1, 575, 0.17), Y(0.17), 0.17, t, -1) + TOON.streetLamp(X(1, 590, 0.5), Y(0.5), 0.5, t, -1);
  // Augen
  TOON.EYES.forEach(([sd, s, t0, ph]) => {
    if (lt < t0) return;
    const k = Math.min(1, (lt - t0) / 0.25), blink = ((lt * 0.9 + ph) % 1) > 0.93 ? 0.15 : 1;
    o += TOON.eyes(X(sd, 598, s) + sd * 80 * s, Y(s) - 66 * s, 46 * s + 12, 5 + 10 * s, k * (0.85 + 0.15 * Math.sin(lt * 7 + ph * 5)), blink);
  });
  return o;
};

// ---------- Yusuf (Junge in orangefarbenem Kapuzenpulli) ----------
// Koordinaten relativ zur Kopfmitte; o = { x, y, rot } setzt die Figur ins Bild. Bewegung: Zittern, Rennen (Wippen, Armschwung), Atmen, Pupillen wandern, Schweiß.
TOON.boy = (lt, t, o = {}) => {
  const P = TOON.P, f = TOON.f, ink = P.ink, sw = 5, S = `stroke="${ink}" stroke-width="${sw}" stroke-linejoin="round"`;
  const tx = 3.2 * Math.sin(lt * 61), ty = 2.2 * Math.sin(lt * 67 + 1), bob = 8 * Math.sin(lt * 14.5), breath = 1 + 0.012 * Math.sin(lt * 11);
  const blink = ((lt * 0.8 + 0.3) % 1) > 0.965 ? 0.12 : 1, px = -21 + 5 * Math.sin(lt * 9), py = -17 + 3 * Math.sin(lt * 7.3);
  const swing = 9 * Math.sin(lt * 14.5), mouth = 1 + 0.06 * Math.sin(lt * 18), fear = Math.sin(lt * 33) * 1.6;
  let s = `<g transform="translate(${f((o.x || 0) + tx)} ${f((o.y || 0) + bob + ty)}) rotate(${o.rot === undefined ? -8 : o.rot}) scale(${breath.toFixed(3)})">`;
  // Kapuze im Nacken, Körper
  s += `<path d="M -175 225 C -255 300 -195 450 -60 450 L 165 450 C 265 430 275 290 215 215 Z" fill="${P.hoodShade}" ${S}/>`;
  s += `<path d="M -255 640 C -290 490 -255 372 -125 330 C -60 310 85 310 155 335 C 285 372 350 490 350 640 L 350 1100 L -255 1100 Z" fill="${P.hood}" ${S}/>`;
  s += `<path d="M -120 820 Q 45 770 205 820" fill="none" stroke="${P.hoodShade}" stroke-width="7" stroke-linecap="round"/><path d="M 45 770 V 1100" stroke="${P.hoodShade}" stroke-width="6" fill="none"/>`;
  // Hals und Kragen
  s += `<path d="M -52 195 L -48 332 Q 20 374 92 337 L 90 195 Z" fill="${P.skinShade}" ${S}/>`;
  s += `<path d="M -128 332 Q 22 424 164 337" fill="none" stroke="${ink}" stroke-width="36" stroke-linecap="round"/><path d="M -128 332 Q 22 424 164 337" fill="none" stroke="${P.hoodShade}" stroke-width="27" stroke-linecap="round"/>`;
  [[-8, 398, -22, 505], [46, 404, 60, 512]].forEach(([a, b, c, d]) => { s += `<path d="M ${a} ${b} L ${c} ${d}" stroke="${ink}" stroke-width="14" stroke-linecap="round" fill="none"/><path d="M ${a} ${b} L ${c} ${d}" stroke="#f3e6c9" stroke-width="8" stroke-linecap="round" fill="none"/>`; });
  // Arm im Laufen: Oberarm nach unten, Unterarm angewinkelt nach vorn oben, Faust (bleibt im Bild)
  s += `<g transform="rotate(${f(swing)} 245 410)">` +
    TOON.limb([[245, 405], [292, 520], [318, 592]], 124, 108, P.hood, ink, sw) +
    `<g transform="rotate(${f(-swing * 0.8)} 318 592)">` + TOON.limb([[318, 592], [372, 520], [412, 432]], 104, 90, P.hood, ink, sw) +
    `<path d="M 372 478 L 440 432" stroke="${P.hoodShade}" stroke-width="22" stroke-linecap="round"/>` +
    `<circle cx="446" cy="388" r="50" fill="${P.skin}" ${S}/><path d="M 418 366 Q 446 386 472 366 M 412 392 Q 446 414 480 392" fill="none" stroke="${P.skinShade}" stroke-width="5" stroke-linecap="round"/>` +
    TOON.limb([[418, 360], [398, 340], [388, 308]], 24, 18, P.skin, ink, 4) + `</g></g>`;
  // Kopf
  s += `<g>` +
    `<ellipse cx="-228" cy="10" rx="30" ry="48" fill="${P.skin}" ${S}/><ellipse cx="228" cy="10" rx="30" ry="48" fill="${P.skin}" ${S}/>` +
    `<path d="M -232 0 Q -214 10 -230 40 M 232 0 Q 214 10 230 40" fill="none" stroke="${P.skinShade}" stroke-width="5" stroke-linecap="round"/>` +
    `<path d="M 0 -250 C 132 -250 226 -150 228 -20 C 230 100 150 252 0 262 C -150 252 -230 100 -228 -20 C -226 -150 -132 -250 0 -250 Z" fill="${P.skin}" ${S}/>` +
    `<ellipse cx="-140" cy="86" rx="40" ry="22" fill="#e85a5a" opacity="0.3"/><ellipse cx="140" cy="86" rx="40" ry="22" fill="#e85a5a" opacity="0.3"/>`;
  // Haare: schwarz, wuschelig, spitzer Pony; liegt auf dem Schädel auf (ohne Dutt)
  s += `<path d="M -238 -10 C -254 -120 -222 -214 -150 -266 L -128 -298 L -100 -262 L -64 -318 L -30 -270 L 8 -332 L 44 -276 L 90 -320 L 120 -268 L 166 -296 L 184 -236 C 236 -190 252 -100 238 -10 C 232 -60 216 -100 200 -124 L 170 -168 L 134 -134 L 96 -194 L 60 -140 L 18 -200 L -22 -142 L -62 -198 L -102 -140 L -140 -184 L -176 -130 L -206 -100 C -224 -70 -234 -40 -238 -10 Z" fill="${P.hair}" ${S}/>` ;
  // Augen: riesig, kleine wandernde Pupillen (Schreck), Brauen hochgezogen und schief
  [-84, 84].forEach(ex => {
    s += `<ellipse cx="${ex}" cy="-4" rx="60" ry="${f(76 * blink)}" fill="#fffdf6" ${S}/>`;
    if (blink > 0.5) s += `<circle cx="${f(ex + px + fear)}" cy="${f(-4 + py)}" r="25" fill="#5a3522"/><circle cx="${f(ex + px + fear)}" cy="${f(-4 + py)}" r="13" fill="#0e0a12"/><circle cx="${f(ex + px - 7 + fear)}" cy="${f(-4 + py - 9)}" r="6" fill="#fff"/>`;
  });
  s += `<path d="M -152 -92 Q -100 -132 -34 -150" fill="none" stroke="${ink}" stroke-width="15" stroke-linecap="round"/><path d="M 34 -150 Q 100 -132 152 -92" fill="none" stroke="${ink}" stroke-width="15" stroke-linecap="round"/>`;
  s += `<path d="M 0 56 Q -10 74 8 78" fill="none" stroke="${P.skinShade}" stroke-width="6" stroke-linecap="round"/>`;
  // Mund: erschrocken offen (schmales „Oh“, kein Lächeln), kleine Zunge, zittert beim Atmen
  s += `<g transform="translate(0 160) scale(${(1 + 0.03 * Math.sin(lt * 18)).toFixed(3)} ${mouth.toFixed(3)}) translate(0 -160)"><path d="M -44 128 Q -2 98 44 126 Q 56 196 2 208 Q -54 198 -44 128 Z" fill="#3a0f1c" ${S}/>` +
    `<path d="M -36 132 Q -2 108 36 130 L 34 146 Q -2 126 -34 148 Z" fill="#fffdf4" stroke="${ink}" stroke-width="3" stroke-linejoin="round"/><ellipse cx="2" cy="192" rx="24" ry="11" fill="#d6566e"/></g>`;
  // Schweißtropfen
  [[-218, -110, 0.0], [222, -40, 0.4]].forEach(([dx, dy, ph]) => {
    const k = (lt * 0.9 + ph) % 1;
    s += `<g transform="translate(${dx} ${f(dy + k * 120)}) scale(${(1 - 0.3 * k).toFixed(2)})" opacity="${(1 - k * k).toFixed(2)}"><path d="M 0 -30 C 14 -8 22 6 14 20 C 6 32 -6 32 -14 20 C -22 6 -14 -8 0 -30 Z" fill="#a9dcff" stroke="${ink}" stroke-width="3"/></g>`;
  });
  return s + `</g></g>`;
};

// ---------- Monster (fast schwarze Silhouette, Geweih, rote Augen) ----------
// Ursprung = Füße; o = { x, y, k, t0 } (t0: Zeitpunkt des Auftauchens, Augen flackern danach kurz)
TOON.monster = (lt, t, o = {}) => {
  const P = TOON.P, f = TOON.f, M = P.mon, rim = P.monRim, k = o.k || 1, sw = Math.sin(t * 1.7), sw2 = Math.sin(t * 2.3 + 1);
  const rimS = `stroke="${rim}" stroke-width="2.4" stroke-opacity="0.75" stroke-linejoin="round"`;
  let s = `<g transform="translate(${f(o.x)} ${f(o.y)}) scale(${k})">`;
  // Arme
  const arm = (m, v) => {
    const x = (a, b = 0) => m * a + (b ? sw2 * b : 0);
    const pts = [[x(100), -772], [x(176 + 6 * v, 5), -600], [x(196 - 12 * v, 7), -420], [x(170 + 30 * v, 6), -250], [x(186 + 14 * v, 9), -84]];
    const ex = pts[4][0], ey = pts[4][1];
    return TOON.limb(pts, 36, 12, M, rim, 2.2) +
      [[[ex, ey], [ex + m * 26, ey + 44], [ex + m * 20, ey + 86]], [[ex, ey], [ex + m * 2, ey + 52], [ex - m * 10, ey + 100]], [[ex, ey], [ex - m * 22, ey + 44], [ex - m * 38, ey + 80]]].map(p => TOON.limb(p, 13, 2, M, null, 0)).join('');
  };
  s += arm(-1, 0) + arm(1, 1);
  // Mantel mit zerfetztem Saum
  let d = 'M -30 -820 L -42 -806 L -122 -776 L -112 -690 Q -100 -560 -78 -470 Q -112 -250 -150 -6';
  const n = 9;
  for (let i = 1; i <= n; i++) d += ` L ${f(-146 + (292 * i) / n + 7 * Math.sin(t * 2 + i))} ${f(i % 2 ? -40 - 24 * Math.abs(Math.sin(t * 2.2 + i)) : 6)}`;
  d += ' Q 112 -250 78 -470 Q 100 -560 112 -690 L 122 -776 L 42 -806 L 30 -820 Z';
  s += `<path d="${d}" fill="${M}" ${rimS}/>`;
  s += `<rect x="-17" y="-870" width="34" height="62" fill="${M}"/>`;
  // Kopf mit Geweih
  const hx = 4 * sw, hy = -930 + 3 * Math.sin(t * 2.1);
  s += `<g transform="translate(${f(hx)} ${f(hy)}) rotate(${f(3 * Math.sin(t * 1.3))})">`;
  const ant = (m, v) => {
    const Yv = b => b * (1 - 0.06 * v);
    const L = [[[-24, -78], [-62, -140], [-102, -218], [-112, -304], [-150, -392]], [[-62, -140], [-112, -158], [-156, -146]], [[-102, -218], [-158, -252], [-196, -246]], [[-112, -304], [-78, -340], [-62, -396]], [[-128, -350], [-172, -338], [-210, -352]]];
    return L.map((p, i) => TOON.limb(p.map(q => [m * -q[0] * (1 + 0.05 * v), Yv(q[1])]), i ? 11 : 21, i ? 3 : 5, M, null, 0)).join('');
  };
  s += ant(-1, 0) + ant(1, 1);
  s += `<path d="M 0 -92 C 40 -92 68 -62 68 -24 C 68 6 54 22 48 44 C 44 62 46 86 36 104 L 24 124 L 11 108 L 0 126 L -11 108 L -24 124 L -36 104 C -46 86 -44 62 -48 44 C -54 22 -68 6 -68 -24 C -68 -62 -40 -92 0 -92 Z" fill="${M}" ${rimS}/>`;
  s += `<path d="M -36 80 L -28 96 L -20 80 L -11 98 L 0 80 L 11 98 L 20 80 L 28 96 L 36 80" fill="none" stroke="#d9d3c9" stroke-width="2.6" stroke-linejoin="round" opacity="0.7"/>`;
  const l = t - (o.t0 || 0), a = l < 0.35 ? (Math.sin(l * 90) > 0 ? 1 : 0.3) : 0.65 + 0.3 * Math.sin(l * 5);
  s += TOON.eyes(0, -22, 54, 11, a) + `</g>`;
  return s + `</g>`;
};

// ---------- Szene: Yusuf blickt zurück (Nahaufnahme, Mond, Laterne, Häuser) ----------
TOON.yusufScene = (lt, t) => {
  const f = TOON.f;
  let o = TOON.defs + TOON.sky(1500, '#111d4c') + TOON.stars(t, [560, 430, 360]) + TOON.moon(560, 430, 250);
  // Treeline und Häuser hinten
  let tl = 'M -900 1330';
  for (let x = -900; x < 1980; x += 100) tl += ` Q ${x + 50} ${f(1260 - 50 * Math.abs(Math.sin(x * 0.05)) - 30 * Math.abs(Math.sin(x * 0.17)))} ${x + 100} 1320`;
  o += `<path d="${tl} L 1980 1500 L -900 1500 Z" fill="#0a1330"/>`;
  [[-260, 330, [1, 0, 0, 1]], [100, 360, [0, 1, 1, 0]], [520, 340, [1, 0, 0, 0]], [900, 380, [1, 1, 0, 1]]].forEach(([x, w, lit], i) => { o += TOON.house(x, 1480, w, { lit, h: 0.62 + 0.06 * (i % 2), rh: 0.3 }); });
  o += `<rect x="-900" y="1480" width="2900" height="1400" fill="#0b1432"/>`;
  o += `<path d="M -900 1560 H 1980 V 1640 H -900 Z" fill="#16204a"/><path d="M -900 1560 H 1980" stroke="#2c3a7a" stroke-width="4"/>`;   // Gehweg
  [[40, 1490, 230, 110], [330, 1492, 200, 90], [760, 1488, 240, 120], [1020, 1490, 220, 100]].forEach(([x, b, w, h]) => { o += TOON.bush(x, b, w, h); });
  o += TOON.lantern(930, 1580, 1.0, t, 560);
  o += TOON.boy(lt, t, { x: 470, y: 880 });
  return o;
};

// ---------- Szene: Monster auf dem Dach vor dem riesigen Mond ----------
TOON.roofScene = (lt, t, t0 = 0) => {
  const f = TOON.f, ink = TOON.P.ink, ry = 1490;
  let o = TOON.defs + TOON.sky(1500, '#111d4c') + TOON.stars(t, [560, 640, 560]) + TOON.moon(560, 640, 360);
  o += TOON.monster(lt, t, { x: 400, y: ry, k: 1, t0 });
  // Schornstein mit kleinem Begleiter
  o += TOON.imp(865, 1175, t);
  o += `<rect x="800" y="1180" width="130" height="320" fill="#1d1426" stroke="${ink}" stroke-width="4"/>`;
  let br = '';
  for (let y = 1214; y < 1500; y += 34) { br += `M 800 ${y} H 930 `; for (let x = 800 + ((y / 34) % 2 ? 22 : 54); x < 930; x += 64) br += `M ${x} ${y} V ${y + 34} `; }
  o += `<path d="${br}" stroke="#34233f" stroke-width="3" fill="none"/><rect x="788" y="1160" width="154" height="30" fill="#2a1c34" stroke="${ink}" stroke-width="4"/>`;
  // Dach
  o += `<rect x="-900" y="${ry}" width="2900" height="1400" fill="#0d1331"/>`;
  let d = '';
  for (let r = 0; r < 13; r++) { const y = ry + 40 + r * (44 + r * 4), hgt = 44 + r * 4; d += `M -900 ${y} H 1980 `; for (let x = -900 + (r % 2) * 60; x < 1980; x += 120) d += `M ${x} ${y} V ${y + hgt} `; }
  o += `<path d="${d}" stroke="#1a2455" stroke-width="3" fill="none"/><rect x="-900" y="${ry - 20}" width="2900" height="36" fill="#1d2858" stroke="${ink}" stroke-width="4"/>`;
  o += TOON.lantern(690, 1990, 1.0, t, 380);
  return o;
};

// Kleiner Begleiter (Imp) auf dem Schornstein: schwarze Silhouette mit Hörnern, blinzelnden roten Augen
TOON.imp = (x, base, t) => {
  const M = TOON.P.mon, f = TOON.f, blink = ((t * 0.9) % 1) > 0.92 ? 0.15 : 1, bob = 2 * Math.sin(t * 2.6);
  return `<g transform="translate(${x} ${f(base + bob)})"><ellipse cx="0" cy="-38" rx="30" ry="40" fill="${M}"/><circle cx="0" cy="-92" r="26" fill="${M}"/>` +
    `<path d="M -18 -108 L -34 -140 L -8 -114 Z M 18 -108 L 34 -140 L 8 -114 Z" fill="${M}"/>` +
    TOON.limb([[-26, -60], [-46, -34], [-44, -4]], 11, 5, M, null, 0) + TOON.limb([[26, -60], [46, -34], [44, -4]], 11, 5, M, null, 0) +
    `<path d="M -30 0 Q -34 12 -20 14 M 30 0 Q 34 12 20 14" stroke="${M}" stroke-width="8" fill="none" stroke-linecap="round"/>` +
    TOON.eyes(0, -92, 24, 5, 0.9, blink) + `</g>`;
};
