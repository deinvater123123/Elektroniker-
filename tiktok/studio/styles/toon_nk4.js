// =====================================================================
//  Zeichenhelfer Teil 4 für „Yusuf und der Chupacabra“ (Mexiko, 2026-12-12): die dunkle Hälfte bis Sekunde 40.
//  Gleicher Tusche-Stil wie toon_nk.js (Death-Note-Look, Mondblau und Laternenorange, rote Augen), nur Vektoren, kein fal.ai.
//  Namespace TOON.nk.mx:
//    street     Dorfgasse in echter Perspektive: Lehmhäuser mit Flachdach, Papel-picado-Girlanden, Lichterketten, Kakteen, Kirchturm,
//               am Ende das Haus von Abuela Rosa
//    chupaFront Chupacabra von vorn (Stachelkamm, rote Augen, Fänge, Zunge, Maul öffnet sich), option shadow = nur Schattenriss
//    chupaSide  Chupacabra von der Seite (Sprung, Kauern, Landen), Stachelrücken, Schwanz
//    goats      Ziegenpferch bei Mondlicht (Ziegen stehen oder der Pferch ist leer, nur die Glocke liegt da)
//    cactusField  Kakteenfeld mit roten Augen dazwischen und fliegenden Stacheln
//  Verlauf- und Muster-IDs kommen aus NK.defs() (nk…), eigene beginnen mit mx.
// =====================================================================
(() => {
  const NK = TOON.nk, f = TOON.f, C = NK.C, ink = C.ink;
  const c01 = x => Math.max(0, Math.min(1, x));
  const lp = (a, b, k) => a + (b - a) * k;
  const rnd = (i, k = 0) => { const s = Math.sin(i * 127.1 + k * 311.7 + 17.3) * 43758.5453; return s - Math.floor(s); };
  const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
  const mix = (a, b, k) => { const A = hex(a), B = hex(b), q = c01(k); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * q).toString(16).padStart(2, '0')).join(''); };
  const S = n => `stroke="${ink}" stroke-width="${n}" stroke-linejoin="round" stroke-linecap="round"`;
  const pt = p => f(p[0]) + ' ' + f(p[1]);
  const MX = NK.mx = {};
  const WALLS = ['#1f2c63', '#1b3a5c', '#3a2a5c', '#2d3566', '#31305e'];
  const FLAG = ['#b0356a', '#2f95a6', '#e08f2e', '#7b58c4', '#3f9a5a', '#d9c23a'];

  MX.defs = () => `<defs>
<linearGradient id="mxWater" gradientUnits="userSpaceOnUse" x1="0" y1="900" x2="0" y2="1920"><stop offset="0" stop-color="#26356f"/><stop offset="0.35" stop-color="#0d1233"/><stop offset="1" stop-color="#03040d"/></linearGradient>
<linearGradient id="mxDust" gradientUnits="userSpaceOnUse" x1="0" y1="1000" x2="0" y2="1920"><stop offset="0" stop-color="#2a3166"/><stop offset="0.4" stop-color="#121a42"/><stop offset="1" stop-color="#05071a"/></linearGradient>
<radialGradient id="mxThroat" cx="0.5" cy="0.4" r="0.7"><stop offset="0" stop-color="#7a0f22"/><stop offset="0.55" stop-color="#2a0510"/><stop offset="1" stop-color="#0a0106"/></radialGradient>
</defs>`;

  // ---------- Kaktus (Saguaro oder Nopal) in Bildkoordinaten: Fuß (bx, by), Höhe h in Pixeln ----------
  const cactus = (bx, by, h, kind, rimSide = 1, seed = 0) => {
    const w = h * 0.13, col = '#0f2f36', hi = '#1b4a4c';
    const stroke = (pts, wd) => `<path d="M ${pts.map(pt).join(' L ')}" fill="none" stroke="${ink}" stroke-width="${f(wd + 7)}" stroke-linecap="round" stroke-linejoin="round"/><path d="M ${pts.map(pt).join(' L ')}" fill="none" stroke="${col}" stroke-width="${f(wd)}" stroke-linecap="round" stroke-linejoin="round"/>`;
    let g = '';
    if (kind === 'sag') {
      const a1 = [[bx, by - h * 0.28], [bx - h * 0.3, by - h * 0.28], [bx - h * 0.3, by - h * 0.62]], a2 = [[bx, by - h * 0.4], [bx + h * 0.27, by - h * 0.4], [bx + h * 0.27, by - h * 0.74]];
      g += stroke(a1, w * 0.8) + stroke(a2, w * 0.8) + stroke([[bx, by], [bx, by - h]], w);
      g += `<path d="M ${f(bx + rimSide * w * 0.34)} ${f(by - 4)} L ${f(bx + rimSide * w * 0.34)} ${f(by - h + w * 0.4)}" stroke="${C.rim}" stroke-width="${f(Math.max(2, w * 0.1))}" opacity="0.55" fill="none" stroke-linecap="round"/>`;
      for (let i = 1; i < 6; i++) g += `<path d="M ${f(bx - w * 0.2)} ${f(by - h * i / 6)} L ${f(bx - w * 0.2)} ${f(by - h * (i + 0.5) / 6)}" stroke="${hi}" stroke-width="${f(Math.max(1.5, w * 0.06))}" opacity="0.6" fill="none"/>`;
    } else {
      // Nopal: Blätter als Ellipsen übereinander
      const pads = [[0, 0, 0, 1], [-0.34, -0.5, -20, 0.8], [0.3, -0.62, 18, 0.78], [-0.1, -1.08, 4, 0.66], [0.52, -1.1, 30, 0.5]];
      pads.forEach(([dx, dy, rot, sc], i) => {
        const cx = bx + dx * h * 0.55, cy = by - h * 0.28 + dy * h * 0.5, rx = h * 0.2 * sc, ry = h * 0.29 * sc;
        g += `<g transform="translate(${f(cx)} ${f(cy)}) rotate(${rot})"><ellipse cx="0" cy="0" rx="${f(rx)}" ry="${f(ry)}" fill="${col}" ${S(Math.max(3, h * 0.03))}/><ellipse cx="${f(rimSide * rx * 0.6)}" cy="0" rx="${f(rx * 0.3)}" ry="${f(ry * 0.8)}" fill="${hi}" opacity="0.35"/>`;
        for (let j = 0; j < 7; j++) g += `<circle cx="${f((rnd(i * 7 + j, seed) - 0.5) * rx * 1.4)}" cy="${f((rnd(i * 7 + j, seed + 3) - 0.5) * ry * 1.5)}" r="${f(Math.max(1.4, h * 0.008))}" fill="#e9eefc" opacity="0.7"/>`;
        g += `<path d="M ${f(-rx * 0.8)} ${f(-ry * 0.2)} Q 0 ${f(-ry * 1.05)} ${f(rimSide * rx * 0.9)} ${f(-ry * 0.3)}" stroke="${C.rim}" stroke-width="${f(Math.max(2, h * 0.014))}" fill="none" opacity="0.5" stroke-linecap="round"/></g>`;
      });
    }
    return g;
  };
  MX.cactus = cactus;

  // ---------- Dorfgasse ----------
  // lt = Zeit im Bild, t = Videozeit. o: vy (Horizont, Standard 960), F (Brennweite), X0 (halbe Gassenbreite), mx/my/mr (Mond), behind/front (SVG),
  // endZ (Abstand des Hauses am Ende), endLit (Haus von Abuela hell), church (Kirchturm dahinter), strings (Liste {z, kind:'flags'|'bulbs'}), cacti, litRate, flicker
  MX.street = (lt, t, o = {}) => {
    const cam = { vx: 540, vy: o.vy === undefined ? 960 : o.vy, F: o.F || 800, h: o.h || 1.6 };
    const P = (x, y, z) => [cam.vx + cam.F * x / z, cam.vy - cam.F * (y - cam.h) / z];
    const lw = (m, z) => Math.max(1.1, cam.F * m / z);
    const quad = (a, fill, extra = '') => `<path d="M ${a.map(pt).join(' L ')} Z" fill="${fill}" ${extra}/>`;
    const line = (a, b, col, w, extra = '') => `<path d="M ${pt(a)} L ${pt(b)}" stroke="${col}" stroke-width="${f(w)}" fill="none" stroke-linecap="round" ${extra}/>`;
    const X0 = o.X0 || 4.2, zE = o.endZ || 54, litRate = o.litRate === undefined ? 0.3 : o.litRate;
    let s = NK.defs() + MX.defs() + NK.sky(t, { mx: o.mx, my: o.my, mr: o.mr }) + (o.behind || '');
    const glows = [];

    // Kirchturm hinter dem Haus am Ende (Glockenstube mit Bogenöffnungen, Kuppel, Kreuz)
    if (o.church !== false) {
      const zc = zE + 12, bx = 1.4, W = 1.7, wall = mix('#2a3470', C.plasterFar, 0.6);
      s += quad([P(bx - W, 0, zc), P(bx + W, 0, zc), P(bx + W, 9, zc), P(bx - W, 9, zc)], wall, `stroke="${ink}" stroke-width="${f(lw(0.14, zc))}"`);
      s += quad([P(bx - W - 0.2, 9, zc), P(bx + W + 0.2, 9, zc), P(bx + W + 0.2, 12.6, zc), P(bx - W - 0.2, 12.6, zc)], mix('#26306a', C.plasterFar, 0.5), `stroke="${ink}" stroke-width="${f(lw(0.14, zc))}"`);
      [-0.8, 0.8].forEach(dx => { const a = P(bx + dx - 0.5, 9.5, zc), b = P(bx + dx + 0.5, 11.9, zc); s += `<path d="M ${f(a[0])} ${f(b[1] + (a[1] - b[1]) * 0.3)} L ${f(a[0])} ${f(a[1])} L ${f(b[0])} ${f(a[1])} L ${f(b[0])} ${f(b[1] + (a[1] - b[1]) * 0.3)} Q ${f((a[0] + b[0]) / 2)} ${f(b[1] - (a[1] - b[1]) * 0.1)} ${f(a[0])} ${f(b[1] + (a[1] - b[1]) * 0.3)} Z" fill="#05061a" ${S(lw(0.08, zc))}/>`; });
      s += `<path d="M ${pt(P(bx - W - 0.4, 12.6, zc))} Q ${pt(P(bx, 17.2, zc))} ${pt(P(bx + W + 0.4, 12.6, zc))} Z" fill="#0b0f2e" stroke="${ink}" stroke-width="${f(lw(0.14, zc))}"/>`;
      s += line(P(bx, 15.6, zc), P(bx, 17.6, zc), ink, lw(0.16, zc)) + line(P(bx - 0.45, 16.9, zc), P(bx + 0.45, 16.9, zc), ink, lw(0.14, zc));
      const wl = P(bx, 5.2, zc); glows.push([wl[0], wl[1], cam.F * 1.6 / zc, 0.25]);
      s += quad([P(bx - 0.35, 4.2, zc), P(bx + 0.35, 4.2, zc), P(bx + 0.35, 6.0, zc), P(bx - 0.35, 6.0, zc)], '#ffb347', `stroke="${ink}" stroke-width="${f(lw(0.1, zc))}"`);
    }

    // Haus von Abuela Rosa am Ende der Gasse (türkis, warme Tür)
    const endHouse = (() => {
      const W = 3.3, He = 4.1, wall = mix('#1d6f78', C.plasterFar, 0.45);
      let g = quad([P(-W, 0, zE), P(W, 0, zE), P(W, He, zE), P(-W, He, zE)], wall, `stroke="${ink}" stroke-width="${f(lw(0.14, zE))}"`);
      g += quad([P(-W, He, zE), P(W, He, zE), P(W, He + 0.45, zE), P(-W, He + 0.45, zE)], mix(wall, '#000', 0.25), `stroke="${ink}" stroke-width="${f(lw(0.1, zE))}"`);
      g += line(P(-W, He + 0.45, zE), P(W, He + 0.45, zE), C.rim, lw(0.07, zE), 'opacity="0.55"');
      const lit = o.endLit !== false;
      g += `<path d="M ${pt(P(-0.75, 0, zE))} L ${pt(P(-0.75, 1.9, zE))} Q ${pt(P(0, 2.9, zE))} ${pt(P(0.75, 1.9, zE))} L ${pt(P(0.75, 0, zE))} Z" fill="${lit ? '#ffb347' : '#070a1c'}" stroke="${ink}" stroke-width="${f(lw(0.1, zE))}"/>`;
      [-2.3, 1.6].forEach((wx, k) => { g += quad([P(wx, 1.2, zE), P(wx + 0.8, 1.2, zE), P(wx + 0.8, 2.6, zE), P(wx, 2.6, zE)], lit && k === 0 ? '#ffb347' : '#070a1c', `stroke="${ink}" stroke-width="${f(lw(0.08, zE))}"`); });
      const gc = P(0, 1.4, zE);
      return (lit ? `<circle cx="${f(gc[0])}" cy="${f(gc[1])}" r="${f(cam.F * 4.8 / zE)}" fill="url(#nkLamp)" opacity="${(0.62 + 0.12 * Math.sin(t * 5)).toFixed(2)}"/>` : '') + g;
    })();
    s += endHouse;

    // Lehmhäuser mit Flachdach, Brüstung, Dachbalken und Wandsockel
    const house = (h, side) => {
      const X = side * X0, He = 3.7 + 1.1 * rnd(h.i, 2), Wd = 4 + 3 * rnd(h.i, 3), zc = (h.z0 + h.z1) / 2, d = h.z1 - h.z0;
      const far = c01((zc - 7) / 46), wall = mix(WALLS[h.i % WALLS.length], C.plasterFar, far * 0.8), simple = zc > 34;
      let g = quad([P(X, 0, h.z0), P(X + side * Wd, 0, h.z0), P(X + side * Wd, He + 0.45, h.z0), P(X, He + 0.45, h.z0)], mix(wall, '#000', 0.5), `stroke="${ink}" stroke-width="${f(lw(0.1, h.z0))}"`);
      g += quad([P(X, 0, h.z0), P(X, 0, h.z1), P(X, He, h.z1), P(X, He, h.z0)], wall);
      g += quad([P(X, 0, h.z0), P(X, 0, h.z1), P(X, 0.95, h.z1), P(X, 0.95, h.z0)], mix(wall, '#000', 0.32));                  // Sockel
      g += quad([P(X, 0, h.z0), P(X, 0, h.z1), P(X, 1.7, h.z1), P(X, 1.7, h.z0)], 'url(#nkH1)', `opacity="${(0.5 - 0.3 * far).toFixed(2)}"`);
      g += quad([P(X, He, h.z0), P(X, He, h.z1), P(X, He + 0.45, h.z1), P(X, He + 0.45, h.z0)], mix(wall, '#000', 0.15), `stroke="${ink}" stroke-width="${f(lw(0.1, zc))}" stroke-linejoin="round"`);
      g += line(P(X, He + 0.45, h.z0), P(X, He + 0.45, h.z1), C.rim, Math.max(1.4, lw(0.1, zc)), `opacity="${(0.75 - 0.35 * far).toFixed(2)}"`);
      g += line(P(X, 0, h.z0), P(X, He, h.z0), C.rim, Math.max(1, lw(0.07, zc)), 'opacity="0.35"');
      if (!simple) {
        for (let z = h.z0 + 0.5; z < h.z1 - 0.2; z += 0.95) g += line(P(X, He - 0.5, z), P(X - side * 0.32, He - 0.5, z), '#0a0c20', lw(0.15, z));       // Dachbalken
        // Fenster, Tür, Fenster
        const zp = u => h.z0 + d * u;
        [[0.1, 0.3, 0], [0.7, 0.9, 1]].forEach(([u0, u1, j]) => {
          const q = [P(X, 1.1, zp(u0)), P(X, 1.1, zp(u1)), P(X, 2.6, zp(u1)), P(X, 2.6, zp(u0))], lit = rnd(h.i * 5 + j, 31) < litRate;
          g += quad(q, lit ? '#ffb347' : '#070a1c', `stroke="${ink}" stroke-width="${f(lw(0.12, zc))}" stroke-linejoin="round"`);
          if (lit) { const cx = (q[0][0] + q[2][0]) / 2, cy = (q[0][1] + q[2][1]) / 2; glows.push([cx, cy, cam.F * 2.4 / zc, 0.5 + 0.2 * Math.sin(t * 3 + h.i + j)]); g += line(P(X, 1.85, zp(u0)), P(X, 1.85, zp(u1)), ink, lw(0.07, zc)) + line(P(X, 1.1, zp((u0 + u1) / 2)), P(X, 2.6, zp((u0 + u1) / 2)), ink, lw(0.07, zc)); }
          else g += line(P(X, 1.5, zp(u0 + 0.04)), P(X, 2.4, zp(u0 + 0.12)), '#6b86d8', lw(0.06, zc), 'opacity="0.5"');
        });
        const za = zp(0.42), zb = zp(0.6), dlit = rnd(h.i, 33) < litRate * 0.5;
        g += `<path d="M ${pt(P(X, 0, za))} L ${pt(P(X, 2.0, za))} Q ${pt(P(X, 2.8, (za + zb) / 2))} ${pt(P(X, 2.0, zb))} L ${pt(P(X, 0, zb))} Z" fill="${dlit ? '#e8a23c' : '#03030a'}" stroke="${ink}" stroke-width="${f(lw(0.12, zc))}" stroke-linejoin="round"/>`;
        if (dlit) { const c = P(X, 1.2, (za + zb) / 2); glows.push([c[0], c[1], cam.F * 2.8 / zc, 0.55]); }
      }
      return g;
    };
    const row = side => {
      const list = []; let z = 6.2, i = side > 0 ? 40 : 0;
      while (z < 70) { const d = 4.5 + 3 * rnd(i, 1); list.push({ z0: z, z1: z + d, i }); z += d; i++; }
      return list.reverse().map(h => house(h, side)).join('');
    };
    s += row(-1) + row(1);

    // Boden: Staubstraße mit Perspektive, Pflasterreihen, Mondspiegelung
    const zN = 0.9, zF = 90;
    s += quad([P(-X0, 0, zF), P(X0, 0, zF), P(X0, 0, zN), P(-X0, 0, zN)], 'url(#nkRoad)');
    s += quad([P(-0.5, 0, 80), P(0.5, 0, 80), P(1.9, 0, zN + 2), P(-1.9, 0, zN + 2)], 'url(#nkMoonRef)');
    for (let z = 6, k = 0; z < 70; z *= 1.12, k++) {
      const a = P(-X0 * 0.8, 0, z), b = P(X0 * 0.8, 0, z);
      s += `<path d="M ${pt(a)} L ${pt(b)}" stroke="#2c3d86" stroke-width="${f(Math.max(1, cam.F * 0.06 / z))}" fill="none" stroke-dasharray="${f(cam.F * (0.45 + 0.35 * (k % 3)) / z)} ${f(cam.F * 0.4 / z)}" opacity="0.4"/>`;
    }
    s += quad([P(-X0, 0, 7), P(X0, 0, 7), P(X0, 0, zN), P(-X0, 0, zN)], 'url(#nkH1)', 'opacity="0.3"');

    // Girlanden quer über die Gasse, von hinten nach vorn: Papel picado (Fähnchen) und Lichterketten
    const strings = o.strings || [{ z: 48, kind: 'bulbs' }, { z: 36, kind: 'flags' }, { z: 27, kind: 'bulbs' }, { z: 19, kind: 'flags' }, { z: 13, kind: 'bulbs' }, { z: 9, kind: 'flags' }];
    strings.forEach(({ z, kind }, si) => {
      const y0 = kind === 'flags' ? 3.55 : 3.95, sag = kind === 'flags' ? 0.5 : 0.7, nF = kind === 'flags' ? 11 : 9, far = c01((z - 7) / 46);
      const pos = u => { const x = -X0 + 2 * X0 * u, y = y0 - sag * 4 * u * (1 - u); return P(x, y, z); };
      let d = ''; for (let j = 0; j <= 20; j++) d += (j ? ' L ' : 'M ') + pt(pos(j / 20));
      s += `<path d="${d}" fill="none" stroke="${ink}" stroke-width="${f(Math.max(1.5, lw(0.05, z)))}" stroke-linecap="round"/>`;
      for (let j = 0; j < nF; j++) {
        const u = (j + 0.5) / nF, x = -X0 + 2 * X0 * u, y = y0 - sag * 4 * u * (1 - u);
        if (kind === 'flags') {
          const fw = 0.62, fh = 0.55, sw = 0.1 * Math.sin(t * 1.7 + j * 1.3 + z), col = mix(FLAG[(j + si) % FLAG.length], '#0a0e26', 0.35 + 0.35 * far);
          const q = [P(x - fw / 2, y, z), P(x + fw / 2, y, z), P(x + fw / 2 + sw, y - fh, z), P(x - fw / 2 + sw, y - fh, z)];
          s += quad(q, col, `stroke="${ink}" stroke-width="${f(Math.max(1, lw(0.04, z)))}" stroke-linejoin="round" opacity="0.92"`);
          const c = [(q[0][0] + q[2][0]) / 2, (q[0][1] + q[2][1]) / 2], r = lw(0.1, z);
          s += `<path d="M ${f(c[0])} ${f(c[1] - r)} L ${f(c[0] + r)} ${f(c[1])} L ${f(c[0])} ${f(c[1] + r)} L ${f(c[0] - r)} ${f(c[1])} Z" fill="${ink}" opacity="0.55"/>`;
          s += line(q[3], q[2], C.rim, Math.max(1, lw(0.03, z)), `opacity="${(0.55 - 0.3 * far).toFixed(2)}"`);
        } else {
          const b = P(x, y - 0.12, z), fl = 0.85 + 0.15 * Math.sin(t * 17 + j * 2.3 + si) * Math.sin(t * 5.3 + j) + (o.flicker && Math.sin(t * 41 + j) > 0.55 ? -0.35 : 0);
          s += `<circle cx="${f(b[0])}" cy="${f(b[1])}" r="${f(cam.F * 1.0 / z)}" fill="url(#nkLamp)" opacity="${(0.55 * fl).toFixed(2)}"/><circle cx="${f(b[0])}" cy="${f(b[1])}" r="${f(Math.max(2, lw(0.1, z)))}" fill="#ffe7a8" ${S(Math.max(1, lw(0.025, z)))}/>`;
        }
      }
      if (kind === 'bulbs') { const pl = P(0, 0, z); s += `<ellipse cx="${f(pl[0])}" cy="${f(pl[1])}" rx="${f(cam.F * 3.2 / z)}" ry="${f(cam.F * 0.75 / z)}" fill="url(#nkLamp)" opacity="${(0.4).toFixed(2)}"/>`; }
    });
    glows.forEach(([x, y, r, a]) => { s += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="url(#nkLamp)" opacity="${a.toFixed(2)}"/>`; });

    // Kakteen am Gassenrand (vorn zuletzt)
    const cacti = o.cacti || [[1, 33, 'sag', 3.4], [-1, 21, 'sag', 3.6], [-1, 14, 'nop', 1.5], [1, 8.8, 'nop', 1.7], [-1, 5.6, 'sag', 4.2]];
    cacti.sort((a, b) => b[1] - a[1]).forEach(([sd, z, kind, H], i) => { const b = P(sd * (X0 - 0.75), 0, z), tp = P(sd * (X0 - 0.75), H, z); s += cactus(b[0], b[1], b[1] - tp[1], kind, -sd, i); });

    // Nebel am Horizont und in Bodennähe
    s += `<rect x="-900" y="${f(cam.vy - 230)}" width="2900" height="360" fill="url(#nkFog)"/>`;
    s += `<rect x="-900" y="${f(cam.vy + 60 + 12 * Math.sin(t * 0.7))}" width="2900" height="520" fill="url(#nkFog)" opacity="0.45"/>`;
    return s + (o.front || '');
  };

  // ---------- Der Chupacabra von vorn ----------
  // Ursprung = Kopfmitte, Kopfbreite ≈ 340 × k. o: x, y, k, rot, mouth (0..1 Maul offen), tongue (0..1 Zunge), eyes (0..1), shadow (nur Schattenriss), rim (0..1)
  MX.chupaFront = (lt, t, o = {}) => {
    const k = o.k || 1, mouth = c01(o.mouth || 0), tongue = c01(o.tongue || 0), shadow = !!o.shadow, rimA = o.rim === undefined ? 1 : o.rim;
    const eyeA = (o.eyes === undefined ? 1 : o.eyes) * (0.88 + 0.12 * Math.sin(t * 23) * Math.sin(t * 7.1)), ea = Math.min(1, eyeA).toFixed(2);
    const FUR = shadow ? '#02030a' : '#0a0c19', HEAD = shadow ? '#02030a' : '#10152b', breathe = 1 + 0.012 * Math.sin(lt * 7);
    let g = `<g transform="translate(${f(o.x === undefined ? 540 : o.x)} ${f(o.y === undefined ? 900 : o.y)}) rotate(${o.rot || 0}) scale(${(k * breathe).toFixed(3)})">`;
    // Schultern: zackiges Fell
    const sp = [[-560, 1600], [-500, 700], [-430, 430], [-330, 306], [-170, 210], [0, 176], [170, 210], [330, 306], [430, 430], [500, 700], [560, 1600]];
    let sh = `M ${pt(sp[0])}`; for (let i = 1; i < sp.length; i++) { const a = sp[i - 1], b = sp[i]; if (i > 1 && i < sp.length - 1) for (let j = 0; j < 3; j++) { const u0 = (j + 0.55) / 3, u1 = (j + 1) / 3; sh += ` L ${f(lp(a[0], b[0], u0))} ${f(lp(a[1], b[1], u0) - 26 - 30 * rnd(i * 5 + j, 4))} L ${f(lp(a[0], b[0], u1))} ${f(lp(a[1], b[1], u1))}`; } else sh += ` L ${pt(b)}`; } sh += ' Z';
    g += `<path d="${sh}" fill="${FUR}" ${S(8)}/>`;
    if (!shadow) g += `<path d="${sh}" fill="url(#nkH1)" opacity="0.4"/><path d="M -330 300 L -170 205 L 0 172 L 170 205 L 330 300" stroke="${C.rim}" stroke-width="5" fill="none" opacity="${(0.4 * rimA).toFixed(2)}" stroke-linejoin="round"/>`;
    // Stachelkamm hinter dem Kopf
    for (let i = 0; i < 9; i++) {
      const a = (-168 + i * 17.2) * Math.PI / 180, bx = Math.cos(a) * 150, by = Math.sin(a) * 178 - 6, R = 360 + 100 * rnd(i, 5), tx = Math.cos(a) * R * 0.96 + 18 * (rnd(i, 6) - 0.5), ty = Math.sin(a) * R, nx = -Math.sin(a), ny = Math.cos(a), w = 34 + 8 * rnd(i, 7);
      g += `<path d="M ${f(bx - nx * w)} ${f(by - ny * w)} Q ${f((bx + tx) / 2 - nx * 8)} ${f((by + ty) / 2 - ny * 8)} ${f(tx)} ${f(ty)} Q ${f((bx + tx) / 2 + nx * 4)} ${f((by + ty) / 2 + ny * 4)} ${f(bx + nx * w)} ${f(by + ny * w)} Z" fill="${FUR}" ${S(6)}/>`;
      if (!shadow) g += `<path d="M ${f(bx + nx * w * 0.7)} ${f(by + ny * w * 0.7)} Q ${f((bx + tx) / 2 + nx * 5)} ${f((by + ty) / 2 + ny * 5)} ${f(tx)} ${f(ty)}" stroke="${C.rim}" stroke-width="4" fill="none" opacity="${(0.6 * rimA).toFixed(2)}" stroke-linecap="round"/>`;
    }
    // Ohren
    [-1, 1].forEach(sd => { g += `<path d="M ${sd * 70} -150 L ${sd * 168} -330 L ${sd * 188} -120 Z" fill="${HEAD}" ${S(7)}/>`; if (!shadow) g += `<path d="M ${sd * 96} -150 L ${sd * 160} -270 L ${sd * 168} -140 Z" fill="#3a0f24" opacity="0.8"/>`; });
    // Kopf
    const head = 'M 0 -190 C 110 -190 175 -120 170 -20 C 166 60 120 120 82 160 L 0 192 L -82 160 C -120 120 -166 60 -170 -20 C -175 -120 -110 -190 0 -190 Z';
    [-1, 1].forEach(sd => { for (let i = 0; i < 4; i++) { const y0 = -80 + i * 52, x0 = sd * (166 - 8 * i), len = 52 + 18 * rnd(i, 8 + (sd > 0 ? 1 : 0)); g += `<path d="M ${f(x0)} ${f(y0)} L ${f(x0 + sd * len)} ${f(y0 + 40 + 12 * i)} L ${f(x0 - sd * 6)} ${f(y0 + 40)} Z" fill="${HEAD}" ${S(5)}/>`; } });
    g += `<path d="${head}" fill="${HEAD}" ${S(8)}/>`;
    if (!shadow) {
      g += `<defs><clipPath id="mxFcL"><rect x="-300" y="-300" width="300" height="600"/></clipPath></defs><path d="${head}" fill="url(#nkH1)" opacity="0.42" clip-path="url(#mxFcL)"/>`;
      g += `<path d="M 118 -150 C 164 -118 176 -40 168 22" stroke="${C.rim}" stroke-width="6" fill="none" opacity="${(0.7 * rimA).toFixed(2)}" stroke-linecap="round"/><path d="M -118 -150 C -164 -118 -176 -40 -168 22" stroke="${C.warm}" stroke-width="5" fill="none" opacity="${(0.45 * rimA).toFixed(2)}" stroke-linecap="round"/>`;
      // Stirn und Nasenrücken
      g += `<path d="M 0 -180 L 0 -30 M -26 -150 L -10 -100 M 26 -150 L 10 -100" stroke="#050612" stroke-width="5" fill="none" stroke-linecap="round" opacity="0.8"/>`;
    }
    // Augen
    [-1, 1].forEach(sd => {
      const ex = sd * 76, ey = -52;
      if (!shadow) g += `<circle cx="${ex}" cy="${ey}" r="${f(96 * (0.6 + 0.4 * eyeA))}" fill="url(#nkEye)" opacity="${ea}"/>`;
      if (!shadow) g += `<g transform="translate(${ex} ${ey}) rotate(${-sd * 20})"><path d="M -46 4 Q 0 -32 48 -6 Q 4 26 -46 4 Z" fill="#ff2b2b" opacity="${(0.4 + 0.6 * Math.min(1, eyeA)).toFixed(2)}" ${S(4)}/><ellipse cx="0" cy="-2" rx="30" ry="9" fill="#ff7a68" opacity="${ea}"/><ellipse cx="${f(sd * 2)}" cy="-2" rx="5" ry="12" fill="${ink}"/></g>`;
      g += `<path d="M ${sd * 10} -62 L ${sd * 148} -126 L ${sd * 154} -98 L ${sd * 26} -44 Z" fill="${FUR}" ${S(6)}/>`;
    });
    // Schnauze
    g += `<path d="M -80 18 C -94 80 -80 128 -52 152 C -20 176 20 176 52 152 C 80 128 94 80 80 18 C 40 4 -40 4 -80 18 Z" fill="${shadow ? FUR : '#1a2142'}" ${S(7)}/>`;
    if (!shadow) {
      g += `<path d="M -80 18 C -94 80 -80 128 -52 152 L -52 20 Z" fill="url(#nkH1)" opacity="0.45"/>`;
      g += `<ellipse cx="0" cy="34" rx="36" ry="22" fill="${ink}"/><ellipse cx="-12" cy="28" rx="10" ry="5" fill="#4a5890" opacity="0.7"/><ellipse cx="-18" cy="40" rx="8" ry="5.5" fill="#000"/><ellipse cx="18" cy="40" rx="8" ry="5.5" fill="#000"/>`;
    }
    // Maul: Rachen, Fänge, Zunge
    const mh = 168 * mouth;
    if (mouth > 0.02) {
      g += `<path d="M -98 130 Q 0 166 98 130 L ${f(86 - 6 * mouth)} ${f(130 + mh)} Q 0 ${f(152 + mh * 1.08)} ${f(-86 + 6 * mouth)} ${f(130 + mh)} Z" fill="${shadow ? FUR : 'url(#mxThroat)'}" ${S(7)}/>`;
      if (tongue > 0.02 && !shadow) {
        const L = tongue * 360, y0 = 142 + mh * 0.5, L1 = [], R1 = [];
        for (let i = 0; i <= 16; i++) { const u = i / 16, cx = 28 * Math.sin(lt * 9 + u * 3.4) * u, wd = 24 * (1 - 0.42 * u), yy = y0 + L * u; L1.push([cx - wd, yy]); R1.push([cx + wd, yy]); }
        const cxe = 28 * Math.sin(lt * 9 + 3.4), ye = y0 + L;
        g += `<path d="M ${L1.map(pt).join(' L ')} L ${f(cxe - 28)} ${f(ye + 36)} L ${f(cxe)} ${f(ye + 6)} L ${f(cxe + 28)} ${f(ye + 36)} L ${R1.reverse().map(pt).join(' L ')} Z" fill="#c2304f" ${S(5)}/><path d="M 0 ${f(y0 + 6)} Q ${f(cxe * 0.6)} ${f(y0 + L * 0.5)} ${f(cxe)} ${f(ye)}" stroke="#7a1830" stroke-width="5" fill="none" stroke-linecap="round" opacity="0.8"/>`;
      }
    }
    const fang = (x, y, len, w, up = false) => { const dir = up ? -1 : 1; return `<path d="M ${f(x - w)} ${f(y)} Q ${f(x - w * 0.2)} ${f(y + dir * len * 0.6)} ${f(x + 2)} ${f(y + dir * len)} Q ${f(x + w * 0.5)} ${f(y + dir * len * 0.5)} ${f(x + w)} ${f(y)} Z" fill="${shadow ? FUR : '#ece7d6'}" ${S(5)}/>`; };
    const fl = 54 + 78 * mouth;
    g += fang(-46, 134, fl, 15) + fang(46, 134, fl, 15) + fang(-16, 142, 26 + 22 * mouth, 9) + fang(16, 142, 26 + 22 * mouth, 9) + fang(-74, 128, 30 + 24 * mouth, 10) + fang(74, 128, 30 + 24 * mouth, 10);
    if (mouth > 0.25) g += fang(-60, 130 + mh, 40 + 36 * mouth, 12, true) + fang(60, 130 + mh, 40 + 36 * mouth, 12, true) + fang(-26, 140 + mh, 24 + 14 * mouth, 8, true) + fang(26, 140 + mh, 24 + 14 * mouth, 8, true);
    if (!shadow && mouth > 0.4) for (let i = 0; i < 3; i++) { const q = (lt * 0.9 + i * 0.33) % 1; g += `<ellipse cx="${[-46, 46, 0][i]}" cy="${f(140 + mh * 0.5 + q * 130)}" rx="6" ry="${f(8 + 6 * q)}" fill="#cfe0ff" opacity="${(0.5 * (1 - q)).toFixed(2)}"/>`; }
    return g + `</g>`;
  };

  // ---------- Der Chupacabra von der Seite (blickt nach rechts, flip = −1 nach links) ----------
  // Ursprung = Körpermitte, Länge ≈ 640 × k. o: x, y, k, rot, flip, p (0 kauernd .. 1 gestreckter Sprung), mouth (0..1), tongue (0..1), eyes (0..1), shadow, rim
  MX.chupaSide = (lt, t, o = {}) => {
    const k = o.k || 1, p = c01(o.p === undefined ? 1 : o.p), mouth = c01(o.mouth || 0), tongue = c01(o.tongue || 0), shadow = !!o.shadow, rimA = o.rim === undefined ? 1 : o.rim, flip = o.flip || 1;
    const eyeA = (o.eyes === undefined ? 1 : o.eyes) * (0.88 + 0.12 * Math.sin(t * 23) * Math.sin(t * 7.1)), BODY = shadow ? '#02030a' : '#080a16', FAR = shadow ? '#02030a' : '#05060e';
    const A = [-175, -5], P1 = [-30, -140 + 30 * (1 - p)], Cn = [112, -52], q2 = u => [(1 - u) * (1 - u) * A[0] + 2 * u * (1 - u) * P1[0] + u * u * Cn[0], (1 - u) * (1 - u) * A[1] + 2 * u * (1 - u) * P1[1] + u * u * Cn[1]];
    let g = `<g transform="translate(${f(o.x === undefined ? 540 : o.x)} ${f(o.y === undefined ? 900 : o.y)}) rotate(${o.rot || 0}) scale(${(k * flip).toFixed(3)} ${k})">`;
    const legs = (dx, col) => {
      const fore = [[lp(100, 100, p) + dx, 28], [lp(120, 160, p) + dx, lp(78, 74, p)], [lp(160, 212, p) + dx, lp(106, 108, p)]], hind = [[-140 + dx, 30], [lp(-80, -212, p) + dx, lp(78, 70, p)], [lp(-132, -292, p) + dx, lp(106, 112, p)]];
      let s2 = TOON.limb(fore, 34, 15, col, ink, 5) + TOON.limb(hind, 44, 16, col, ink, 5);
      [fore[2], hind[2]].forEach((e, i) => { const dir = i ? -1 : 1; for (let j = -1; j <= 1; j++) s2 += `<path d="M ${f(e[0] + dir * 6)} ${f(e[1] + j * 7 - 3)} L ${f(e[0] + dir * 30)} ${f(e[1] + j * 9 + 4)} L ${f(e[0] + dir * 6)} ${f(e[1] + j * 7 + 5)} Z" fill="${shadow ? '#02030a' : '#d8d2c0'}" ${S(2.5)}/>`; });
      return s2;
    };
    g += legs(18, FAR);
    // Schwanz
    g += TOON.limb([[-170, -4], [-230, -32 - 20 * p], [-292, -62 - 34 * p]], 24, 5, BODY, ink, 4);
    // Rumpf
    const back = []; for (let i = 0; i <= 12; i++) back.push(q2(i / 12));
    g += `<path d="M ${back.map(pt).join(' L ')} L 170 -72 L 235 -80 L 330 -22 L ${f(318)} ${f(8 + 36 * mouth)} L 222 ${f(26 + 10 * mouth)} L 140 72 L 0 56 L -140 42 Z" fill="${BODY}" ${S(7)}/>`;
    if (!shadow) {
      g += `<path d="M -140 42 L 0 56 L 140 72 L 100 20 L -100 -10 Z" fill="url(#nkH1)" opacity="0.4"/>`;
      g += `<path d="M ${back.map(pt).join(' L ')}" stroke="${C.rim}" stroke-width="5" fill="none" opacity="${(0.65 * rimA).toFixed(2)}" stroke-linejoin="round"/>`;
    }
    // Stacheln am Rücken
    for (let i = 1; i < 12; i++) {
      const a = q2((i - 0.4) / 12), b = q2((i + 0.4) / 12), c = q2(i / 12), tx = b[0] - a[0], ty = b[1] - a[1], L = Math.hypot(tx, ty), nx = ty / L, ny = -tx / L, len = 36 + 30 * Math.sin(Math.PI * i / 12) + 10 * rnd(i, 9);
      g += `<path d="M ${pt(a)} L ${f(c[0] + nx * len - 14)} ${f(c[1] + ny * len - 6)} L ${pt(b)} Z" fill="${BODY}" ${S(4)}/>`;
    }
    // Kopf: Ohren, Kamm, Auge, Fänge, Zunge
    [[212, -76, 190, -156, 252, -86], [240, -80, 252, -160, 280, -70]].forEach(e => { g += `<path d="M ${e[0]} ${e[1]} L ${e[2]} ${e[3]} L ${e[4]} ${e[5]} Z" fill="${BODY}" ${S(5)}/>`; });
    [[150, -66, 118, -150, 178, -74], [176, -72, 160, -170, 204, -76]].forEach(e => { g += `<path d="M ${e[0]} ${e[1]} L ${e[2]} ${e[3]} L ${e[4]} ${e[5]} Z" fill="${BODY}" ${S(5)}/>`; });
    if (!shadow) {
      g += `<circle cx="262" cy="-50" r="${f(64 * (0.6 + 0.4 * Math.min(1, eyeA)))}" fill="url(#nkEye)" opacity="${Math.min(1, eyeA).toFixed(2)}"/><path d="M 244 -48 Q 264 -66 284 -50 Q 264 -38 244 -48 Z" fill="#ff2b2b" ${S(3)}/><ellipse cx="266" cy="-50" rx="3.4" ry="8" fill="${ink}"/>`;
      const fg = (x, y, l, up) => `<path d="M ${x - 9} ${y} L ${x + 2} ${y + (up ? -l : l)} L ${x + 9} ${y} Z" fill="#ece7d6" ${S(3)}/>`;
      g += fg(300, -2, 24 + 20 * mouth, false) + fg(280, 2, 18 + 14 * mouth, false);
      if (mouth > 0.2) g += fg(302, 8 + 36 * mouth, 22 + 12 * mouth, true) + `<path d="M 226 ${f(20 + 12 * mouth)} L 318 ${f(8 + 36 * mouth)}" stroke="#7a0f22" stroke-width="4" opacity="0.7"/>`;
      if (tongue > 0.02) { const L = 150 * tongue; g += `<path d="M 300 ${f(6 + 20 * mouth)} Q ${f(300 + L * 0.5)} ${f(6 + 20 * mouth + 14 * Math.sin(lt * 14))} ${f(300 + L)} ${f(30 + 40 * mouth + 10 * Math.sin(lt * 11))}" stroke="${ink}" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M 300 ${f(6 + 20 * mouth)} Q ${f(300 + L * 0.5)} ${f(6 + 20 * mouth + 14 * Math.sin(lt * 14))} ${f(300 + L)} ${f(30 + 40 * mouth + 10 * Math.sin(lt * 11))}" stroke="#c2304f" stroke-width="9" fill="none" stroke-linecap="round"/>`; }
    }
    g += legs(0, BODY);
    return g + `</g>`;
  };

  // ---------- Ziegenpferch bei Mondlicht ----------
  // o: n (Anzahl Ziegen 0..5), empty (leerer Pferch mit Glocke am Boden), eyes (rote Augen im Dunkeln hinter dem Zaun, 0..1), mx/my/mr (Mond), front
  // Ziege von der Seite (blickt nach rechts), Ursprung = Körpermitte, Füße bei y = +130 × k
  const goat = (x, y, k, flip, t, i) => {
    const hb = 4 * Math.sin(t * 1.3 + i * 2.1), ear = 12 * Math.max(0, Math.sin(t * 3.1 + i * 1.9)), col = '#2a3068', col2 = '#434d8c', sw = 1.2 * Math.sin(t * 1.1 + i);
    let g = `<g transform="translate(${f(x)} ${f(y)}) scale(${(k * flip).toFixed(3)} ${k})">`;
    // Beine hinten (dunkler), Schwanz
    g += TOON.limb([[-84, 8], [-100, 70], [-84, 128]], 30, 13, '#1d2250', ink, 4) + TOON.limb([[82, 18], [86, 76], [82, 128]], 26, 12, '#1d2250', ink, 4);
    g += `<path d="M -98 -44 L -122 -72 L -104 -32 Z" fill="${col}" ${S(4)}/>`;
    // Rumpf
    g += `<path d="M -98 -20 C -92 -60 -40 -68 10 -64 C 62 -62 98 -50 106 -18 C 110 20 80 44 20 46 C -34 48 -92 42 -102 8 Z" fill="${col}" ${S(7)}/>`;
    g += `<path d="M -98 -20 C -92 -60 -40 -68 10 -64 C 62 -62 98 -50 106 -18 C 110 20 80 44 20 46 C -34 48 -92 42 -102 8 Z" fill="url(#nkH1)" opacity="0.3"/><path d="M -70 22 C -20 52 40 52 88 24" stroke="${col2}" stroke-width="16" fill="none" stroke-linecap="round" opacity="0.6"/>`;
    g += `<path d="M -92 -44 C -50 -74 20 -74 88 -48" stroke="${C.rim}" stroke-width="5" fill="none" opacity="0.65" stroke-linecap="round"/>`;
    // Beine vorn und hinten (heller)
    g += TOON.limb([[-62, 14], [-74, 72], [-62, 128]], 30, 13, col, ink, 4) + TOON.limb([[62, 22], [64, 78], [62, 128]], 28, 12, col, ink, 4);
    [[-62, 128], [62, 128], [-84, 128], [82, 128]].forEach(([hx, hy]) => { g += `<ellipse cx="${hx}" cy="${hy + 4}" rx="13" ry="7" fill="#07081a" ${S(3)}/>`; });
    // Hals, Halsband mit Glocke
    g += TOON.limb([[80, -36], [112, -86 + hb], [132, -118 + hb]], 44, 28, col, ink, 5);
    g += `<path d="M 96 -64 Q 118 -58 128 -76" stroke="#7a5a2a" stroke-width="9" fill="none" stroke-linecap="round"/><circle cx="114" cy="-52" r="10" fill="#e0b050" ${S(3)}/><circle cx="111" cy="-55" r="3.4" fill="#fff3c0"/>`;
    // Kopf: Hörner, Ohr, Schnauze, Auge, Bart
    g += `<g transform="translate(0 ${f(hb)})"><path d="M 148 -138 C 128 -196 86 -204 54 -178" stroke="${ink}" stroke-width="19" fill="none" stroke-linecap="round"/><path d="M 148 -138 C 128 -196 86 -204 54 -178" stroke="#98a2d0" stroke-width="10" fill="none" stroke-linecap="round"/>` +
      `<g transform="translate(150 -126) rotate(20)"><path d="M -46 -2 L ${f(-92 - ear * 0.3)} ${f(-14 - ear)} L -34 18 Z" fill="${col}" ${S(5)}/><ellipse cx="0" cy="0" rx="44" ry="26" fill="${col}" ${S(6)}/><ellipse cx="38" cy="8" rx="24" ry="17" fill="${col2}" ${S(5)}/><ellipse cx="54" cy="8" rx="7" ry="5" fill="#05060f"/>` +
      `<ellipse cx="8" cy="-10" rx="8" ry="5" fill="#ffe9a0"/><ellipse cx="8" cy="-10" rx="6" ry="1.8" fill="${ink}"/><path d="M 30 26 L 36 56 L 20 30 Z" fill="#d0d6f2" ${S(3)}/></g></g>`;
    return g + `</g>`;
  };
  MX.goats = (lt, t, o = {}) => {
    const n = o.n === undefined ? 4 : o.n, empty = !!o.empty, mx = o.mx === undefined ? 780 : o.mx, my = o.my === undefined ? 600 : o.my, mr = o.mr || 300;
    let s = NK.defs() + MX.defs() + NK.sky(t, { mx, my, mr });
    // Hügel, Lehmmauer mit warmem Fenster in der Ferne
    s += `<path d="M -300 1060 C 100 940 260 990 520 1010 C 760 1030 920 950 1400 1000 L 1400 1300 L -300 1300 Z" fill="#0a0e2c" ${S(7)}/><path d="M -300 1060 C 100 940 260 990 520 1010 C 760 1030 920 950 1400 1000" stroke="${C.rim}" stroke-width="5" fill="none" opacity="0.45"/>`;
    s += `<rect x="-40" y="1000" width="330" height="170" fill="#232f66" ${S(7)}/><rect x="-40" y="988" width="330" height="26" fill="#2a3874" ${S(6)}/><rect x="80" y="1060" width="64" height="58" fill="#ffb347" ${S(5)}/><circle cx="112" cy="1090" r="130" fill="url(#nkLamp)" opacity="${(0.4 + 0.08 * Math.sin(t * 5)).toFixed(2)}"/>`;
    s += cactus(930, 1120, 330, 'sag', -1, 2) + cactus(1010, 1140, 190, 'nop', -1, 5);
    // Boden des Pferchs
    s += `<rect x="-300" y="1150" width="1700" height="900" fill="url(#mxDust)"/><rect x="-300" y="1150" width="1700" height="900" fill="url(#nkH1)" opacity="0.2"/>`;
    s += `<path d="M -100 1330 Q 540 1290 1180 1330" stroke="#3a4a98" stroke-width="3" fill="none" opacity="0.5" stroke-dasharray="24 34"/>`;
    // rote Augen im Dunkeln hinter dem Pferch
    if (o.eyes) s += NK.eyes(560, 1225, 120, 16, o.eyes, ((lt * 0.55) % 1) > 0.9 ? 0.15 : 1);
    if (!empty) [[150, 1400, 0.92, 1], [430, 1388, 0.86, -1], [710, 1406, 1.0, -1], [960, 1392, 0.9, 1], [560, 1352, 0.6, 1]].slice(0, n).sort((a, b) => a[1] - b[1]).forEach(([x, y, k, fl], i) => { s += goat(x, y + (o.gdy || 0), k, fl, t, i); });
    else {
      s += `<ellipse cx="610" cy="1520" rx="150" ry="30" fill="#02030a" opacity="0.4"/><path d="M 700 1470 Q 760 1450 830 1480 M 380 1500 L 300 1540 M 450 1460 L 380 1430" stroke="#2c3a86" stroke-width="6" fill="none" opacity="0.55" stroke-linecap="round"/>`;
      // Glocke und Strick am Boden
      s += `<g transform="translate(540 1470) rotate(-72)"><path d="M -34 40 C -34 8 -24 -20 -8 -34 L 8 -34 C 24 -20 34 8 34 40 Z" fill="#a5791e" ${S(6)}/><path d="M -22 34 C -22 10 -16 -10 -4 -24" stroke="#ffe08a" stroke-width="6" fill="none" stroke-linecap="round" opacity="0.9"/><circle cx="0" cy="46" r="10" fill="#4a3410" ${S(4)}/></g>`;
      s += `<circle cx="540" cy="1470" r="70" fill="url(#nkLamp)" opacity="0.25"/>`;
      s += `<path d="M 580 1490 Q 650 1520 700 1488 Q 750 1460 810 1500" stroke="${ink}" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M 580 1490 Q 650 1520 700 1488 Q 750 1460 810 1500" stroke="#c9a96a" stroke-width="7" fill="none" stroke-linecap="round" stroke-dasharray="12 7"/>`;
    }
    // Zaun: Pfosten und zwei Querlatten, ein Pfosten schief und gesplittert wenn leer
    for (let i = 0; i < 7; i++) {
      const x = -60 + i * 190, ht = 250, brk = empty && i === 3;
      s += `<g transform="translate(${x} 1790) rotate(${brk ? 16 : 0})"><path d="M -24 0 L -22 ${-ht} L 22 ${-ht - 12} L 26 0 Z" fill="#3a2f55" ${S(7)}/><path d="M -24 0 L -22 ${-ht} L 0 ${-ht - 4} L 0 0 Z" fill="url(#nkH1)" opacity="0.45"/><path d="M 22 ${-ht - 12} L 26 0" stroke="${C.rim}" stroke-width="4" opacity="0.6"/>${brk ? `<path d="M -20 ${-ht} L 0 ${-ht - 70} L 24 ${-ht - 12} Z" fill="#3a2f55" ${S(5)}/>` : ''}</g>`;
    }
    [1600, 1710].forEach(y => { s += `<path d="M -120 ${y} L 1200 ${y - 14}" stroke="${ink}" stroke-width="40" stroke-linecap="butt"/><path d="M -120 ${y} L 1200 ${y - 14}" stroke="#4a3d6e" stroke-width="28"/><path d="M -120 ${y - 8} L 1200 ${y - 22}" stroke="${C.rim}" stroke-width="5" opacity="0.45"/>`; });
    s += `<rect x="-300" y="1380" width="1700" height="420" fill="url(#nkFog)" opacity="0.4"/>`;
    return s + (o.front || '');
  };

  // ---------- Kakteenfeld mit roten Augen und fliegenden Stacheln ----------
  // o: eyes (0..1), eyeD (Augenabstand, wächst beim Annähern), needles (Zeit seit der Salve, −1 = keine), mx/my/mr, front
  MX.cactusField = (lt, t, o = {}) => {
    const mx = o.mx === undefined ? 330 : o.mx, my = o.my === undefined ? 560 : o.my, mr = o.mr || 280, ex = o.ex === undefined ? 560 : o.ex, ey = o.ey === undefined ? 1190 : o.ey;
    let s = NK.defs() + MX.defs() + NK.sky(t, { mx, my, mr });
    s += `<path d="M -300 1090 C 100 1030 300 1070 560 1060 C 800 1050 980 1020 1400 1070 L 1400 1400 L -300 1400 Z" fill="#0a0e2c" ${S(7)}/><path d="M -300 1090 C 100 1030 300 1070 560 1060 C 800 1050 980 1020 1400 1070" stroke="${C.rim}" stroke-width="5" fill="none" opacity="0.4"/>`;
    s += `<rect x="-300" y="1100" width="1700" height="900" fill="url(#mxDust)"/><rect x="-300" y="1100" width="1700" height="900" fill="url(#nkH1)" opacity="0.2"/>`;
    // ferne Kakteen, dann mittlere, dann vordere
    [[60, 1110, 150, 'sag'], [240, 1120, 120, 'nop'], [420, 1108, 170, 'sag'], [760, 1112, 140, 'nop'], [920, 1105, 190, 'sag'], [1040, 1120, 110, 'nop']].forEach(([x, y, h, kd], i) => { s += cactus(x, y, h, kd, 1, i); });
    [[110, 1240, 360, 'sag'], [260, 1275, 250, 'nop'], [880, 1265, 260, 'nop'], [990, 1250, 430, 'sag']].forEach(([x, y, h, kd], i) => { s += cactus(x, y, h, kd, 1, i + 8); });
    // dunkle Lücke mit den Augen (Gebüsch aus Nopal-Blättern davor)
    s += `<path d="M ${ex - 250} ${ey + 70} C ${ex - 200} ${ey - 40} ${ex - 90} ${ey - 80} ${ex} ${ey - 64} C ${ex + 90} ${ey - 84} ${ex + 210} ${ey - 30} ${ex + 260} ${ey + 70} Z" fill="#04051a" ${S(6)}/><path d="M ${ex - 200} ${ey - 30} C ${ex - 120} ${ey - 80} ${ex - 40} ${ey - 78} ${ex} ${ey - 64}" stroke="${C.rim}" stroke-width="4" fill="none" opacity="0.35"/>`;
    if (o.eyes) { const d = o.eyeD || 110; s += NK.eyes(ex, ey, d, 15 * (d / 110), o.eyes, ((lt * 0.6 + 0.3) % 1) > 0.9 ? 0.12 : 1); }
    s += cactus(130, 1500, 330, 'nop', 1, 12) + cactus(960, 1480, 300, 'nop', -1, 13);
    // Stachelsalve: Stacheln fliegen aus den Augen auf die Kamera zu
    const q = o.needles === undefined ? -1 : o.needles;
    if (q >= 0) for (let i = 0; i < 38; i++) {
      const d0 = 0.1 * rnd(i, 21), u = (q - d0) / 0.9; if (u <= 0 || u > 1.05) continue;
      const a = (rnd(i, 22) - 0.5) * 2.6 + (i % 2 ? 0.5 : -0.5) * 0.6, spread = 200 + 800 * rnd(i, 23), e = Math.pow(u, 1.5);
      const x1 = ex + Math.sin(a) * spread * 1.5 * e, y1 = ey + (rnd(i, 24) - 0.4) * spread * 1.1 * e + 700 * e * e * 0.3, len = 50 + 760 * e, w = 6 + 46 * e, ang = Math.atan2(y1 - ey, x1 - ex);
      const x0 = x1 - Math.cos(ang) * len, y0 = y1 - Math.sin(ang) * len, nx = -Math.sin(ang) * w, ny = Math.cos(ang) * w;
      s += `<path d="M ${f(x0)} ${f(y0)} L ${f(x1 + nx * 0.5)} ${f(y1 + ny * 0.5)} L ${f(x1 + Math.cos(ang) * w * 3)} ${f(y1 + Math.sin(ang) * w * 3)} L ${f(x1 - nx * 0.5)} ${f(y1 - ny * 0.5)} Z" fill="#e6edff" ${S(Math.max(2, w * 0.35))}/>`;
    }
    s += `<rect x="-300" y="1420" width="1700" height="420" fill="url(#nkFog)" opacity="0.35"/>`;
    return s + (o.front || '');
  };
})();
