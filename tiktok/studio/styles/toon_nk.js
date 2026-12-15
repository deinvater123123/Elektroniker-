// =====================================================================
//  Dunkle Toon-Fassung für „Yusuf und der Nachtkrapp“ (Wunsch des Nutzers 2026-12-12): Comic-Anime, düster wie Death Note,
//  nur Farben von Straßenlaternen (warmes Orange) und Mondlicht (kaltes Blauweiß), rote Augen als einziger Alarm.
//  Reine SVG-Vektoren, kein fal.ai, keine Bildkosten. Benutzt in histVideo über shot.svg(lt, t). Namespace TOON.nk,
//  Zeichenfläche 1080×1920, großzügig über den Rand zeichnen (Zoom, Schwenk und Vibration dürfen keine Leere zeigen).
//  Stilmittel: dicke schwarze Tusche-Konturen, Schraffur (<pattern>) für Schatten, Halbton-Punkte, Mondstrahlen,
//  Fachwerkhäuser in echter Perspektive (Fluchtpunkt), Randlicht in Mondblau und Laternenorange.
// =====================================================================
TOON.nk = (() => {
  const f = TOON.f, NK = {};
  const c01 = x => Math.max(0, Math.min(1, x));
  const rnd = (i, k = 0) => { const s = Math.sin(i * 127.1 + k * 311.7 + 17.3) * 43758.5453; return s - Math.floor(s); };
  const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
  const mix = (a, b, k) => { const A = hex(a), B = hex(b), q = c01(k); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * q).toString(16).padStart(2, '0')).join(''); };
  const C = {
    ink: '#05040b', moon: '#f2f6ff', rim: '#86a2ee', warm: '#ffb24a', red: '#ff1f2e',
    plaster: '#1d2755', plasterFar: '#3a4b88', roof: '#080a1c', win: '#ffb347',
    skin: '#a9744f', skinSh: '#5f3b26', hair: '#06050b', hood: '#272c40', hoodSh: '#12151f', pants: '#14161f', glove: '#d01a2c', gloveHi: '#ff6f7e',
  };
  NK.C = C;
  const pt = p => f(p[0]) + ' ' + f(p[1]);

  // Muster und Verläufe, in jedem Bild einmal einbinden (IDs beginnen mit nk)
  NK.defs = () => `<defs>
<pattern id="nkH1" patternUnits="userSpaceOnUse" width="12" height="12" patternTransform="rotate(-36)"><line x1="0" y1="0" x2="0" y2="12" stroke="#03030a" stroke-width="3.6"/></pattern>
<pattern id="nkH2" patternUnits="userSpaceOnUse" width="12" height="12" patternTransform="rotate(-36)"><path d="M0 0V12M0 0H12" stroke="#03030a" stroke-width="3.2" fill="none"/></pattern>
<pattern id="nkDot" patternUnits="userSpaceOnUse" width="18" height="18" patternTransform="rotate(28)"><circle cx="4.5" cy="4.5" r="2.9" fill="#03030a"/><circle cx="13.5" cy="13.5" r="2.9" fill="#03030a"/></pattern>
<radialGradient id="nkEye"><stop offset="0" stop-color="#ff2a2a" stop-opacity="0.9"/><stop offset="0.4" stop-color="#ff1f2e" stop-opacity="0.32"/><stop offset="1" stop-color="#ff1f2e" stop-opacity="0"/></radialGradient>
<radialGradient id="nkHalo"><stop offset="0.4" stop-color="#cfe0ff" stop-opacity="0.62"/><stop offset="0.6" stop-color="#8fb0ff" stop-opacity="0.2"/><stop offset="1" stop-color="#7f9fff" stop-opacity="0"/></radialGradient>
<radialGradient id="nkLamp"><stop offset="0" stop-color="#ffe3a0" stop-opacity="0.95"/><stop offset="0.25" stop-color="#ffb24a" stop-opacity="0.45"/><stop offset="1" stop-color="#ff9a30" stop-opacity="0"/></radialGradient>
<linearGradient id="nkSky" gradientUnits="userSpaceOnUse" x1="0" y1="-300" x2="0" y2="1100"><stop offset="0" stop-color="#010208"/><stop offset="0.5" stop-color="#060a1e"/><stop offset="1" stop-color="#17214f"/></linearGradient>
<linearGradient id="nkFog" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7f9cf0" stop-opacity="0"/><stop offset="0.55" stop-color="#8aa6f5" stop-opacity="0.32"/><stop offset="1" stop-color="#7f9cf0" stop-opacity="0"/></linearGradient>
<linearGradient id="nkRoad" gradientUnits="userSpaceOnUse" x1="0" y1="900" x2="0" y2="1950"><stop offset="0" stop-color="#1c2757"/><stop offset="0.45" stop-color="#0b1030"/><stop offset="1" stop-color="#040510"/></linearGradient>
<linearGradient id="nkMoonRef" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9cdff" stop-opacity="0.04"/><stop offset="0.5" stop-color="#b9cdff" stop-opacity="0.22"/><stop offset="1" stop-color="#b9cdff" stop-opacity="0.05"/></linearGradient>
</defs>`;

  // Rotes Augenpaar mit Schein (x, y = Mitte, d = Abstand, r = Radius), hier nur für kleine Augen in Hecken usw.
  NK.eyes = (x, y, d, r, a, blink = 1) => {
    if (a <= 0.01) return '';
    const ry = Math.max(0.6, r * 0.6 * blink);
    const e = cx => `<circle cx="${f(cx)}" cy="${f(y)}" r="${f(r * 3.4)}" fill="url(#nkEye)"/><ellipse cx="${f(cx)}" cy="${f(y)}" rx="${f(r)}" ry="${f(ry)}" fill="#ff2b2b"/><ellipse cx="${f(cx)}" cy="${f(y)}" rx="${f(r * 0.4)}" ry="${f(ry * 0.45)}" fill="#ffd2c8"/>`;
    return `<g opacity="${Math.min(1, a).toFixed(2)}">${e(x - d / 2)}${e(x + d / 2)}</g>`;
  };

  // ---------- Himmel mit riesigem Mond, Strahlen, Wolkenfetzen ----------
  NK.sky = (t, o = {}) => {
    const mx = o.mx === undefined ? 540 : o.mx, my = o.my === undefined ? 520 : o.my, mr = o.mr || 300;
    let s = `<rect x="-1400" y="-1500" width="3900" height="3700" fill="url(#nkSky)"/>`;
    for (let i = 0; i < 38; i++) {
      const x = ((i * 389) % 1700) - 300, y = ((i * 223 + 71) % 1000) - 250;
      if (Math.hypot(x - mx, y - my) < mr * 1.5) continue;
      s += `<circle cx="${x}" cy="${y}" r="${(1.3 + (i % 3) * 0.8).toFixed(1)}" fill="#dfe9ff" opacity="${(0.22 + 0.4 * Math.abs(Math.sin(t * 1.1 + i * 1.7))).toFixed(2)}"/>`;
    }
    s += `<circle cx="${mx}" cy="${my}" r="${f(mr * 2.5)}" fill="url(#nkHalo)"/>`;
    [[1.12, 0.16], [1.28, 0.1], [1.5, 0.06]].forEach(([k, a]) => { s += `<circle cx="${mx}" cy="${my}" r="${f(mr * k)}" fill="#a9c0ff" opacity="${a}"/>`; });   // gestufter Schein (Cel-Look)
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2 + t * 0.03, w = 0.035 + 0.02 * rnd(i, 4), R = 2100;
      s += `<path d="M ${f(mx)} ${f(my)} L ${f(mx + Math.cos(a - w) * R)} ${f(my + Math.sin(a - w) * R)} L ${f(mx + Math.cos(a + w) * R)} ${f(my + Math.sin(a + w) * R)} Z" fill="#9db6ff" opacity="${(0.03 + 0.03 * rnd(i, 5)).toFixed(3)}"/>`;
    }
    s += `<circle cx="${mx}" cy="${my}" r="${mr}" fill="${C.moon}"/>`;
    [[-0.38, -0.3, 0.2], [0.32, -0.42, 0.13], [0.46, 0.12, 0.2], [-0.22, 0.4, 0.22], [0.04, -0.04, 0.1], [-0.56, 0.1, 0.1], [0.22, 0.58, 0.12]].forEach(([dx, dy, r]) => {
      s += `<circle cx="${f(mx + dx * mr)}" cy="${f(my + dy * mr)}" r="${f(r * mr)}" fill="#aebfe4" opacity="0.3"/>`;
    });
    s += `<circle cx="${mx}" cy="${my}" r="${mr}" fill="url(#nkDot)" opacity="0.05"/>`;
    // Wolkenfetzen ziehen langsam vor dem Mond vorbei (zerfaserte Tusche-Streifen mit Mondrand)
    [[-300, my - 95, 880, 34, 8, 1], [300, my + 120, 700, 26, -6, 2]].forEach(([x0, y0, w, h, sp, sd]) => {
      const x = x0 + t * sp; let top = `M ${f(x)} ${f(y0)}`, bot = '';
      for (let k = 1; k <= 13; k++) { const u = k / 13, hh = h * (0.5 + 0.9 * rnd(sd * 9 + k, 6)) * Math.pow(Math.sin(Math.PI * u), 0.55); top += ` L ${f(x + w * u)} ${f(y0 - hh)}`; bot = ` L ${f(x + w * u)} ${f(y0 + hh * 0.55 * (0.6 + rnd(sd * 9 + k, 7)))}` + bot; }
      s += `<path d="${top}${bot} Z" fill="#04061a" opacity="0.8"/><path d="${top}" fill="none" stroke="#b7c9ff" stroke-width="3" opacity="0.28" stroke-linejoin="round"/>`;
    });
    return s;
  };

  // ---------- Straße mit Fachwerkhäusern in echter Perspektive ----------
  // lt = Zeit im Bild, t = Videozeit. o: vy (Höhe des Horizonts, Standard 960), F (Brennweite), mx/my/mr (Mond), behind (SVG zwischen Mond und Häusern),
  // front (SVG über allem, z. B. Figur), lamps (Flackern an), end (Haus am Ende der Straße)
  NK.street = (lt, t, o = {}) => {
    const cam = { vx: 540, vy: o.vy === undefined ? 960 : o.vy, F: o.F || 800, h: o.h || 1.6 };
    const P = (x, y, z) => [cam.vx + cam.F * x / z, cam.vy - cam.F * (y - cam.h) / z];
    const lw = (m, z) => Math.max(1.1, cam.F * m / z);
    const pts = a => a.map(pt).join(' L ');
    const quad = (a, fill, extra = '') => `<path d="M ${pts(a)} Z" fill="${fill}" ${extra}/>`;
    const line = (a, b, col, w, extra = '') => `<path d="M ${pt(a)} L ${pt(b)}" stroke="${col}" stroke-width="${f(w)}" fill="none" stroke-linecap="round" ${extra}/>`;
    const X0 = o.X0 || 5.0, CW = o.walk === false ? X0 : 3.1, LX = o.lampX || 3.55;   // X0 = halbe Breite (Gasse: 2,4), walk:false = ohne Gehwege
    let s = NK.defs() + NK.sky(t, { mx: o.mx, my: o.my, mr: o.mr }) + (o.behind || '');
    const glows = [];            // warme Fensterlichter, später über den Häusern gemalt

    // Haus an einer Seite (side −1 links, +1 rechts), von z0 bis z1
    const house = (h, side) => {
      const X = side * X0, He = 5.4 + 1.5 * rnd(h.i, 2), Hr = He + 1.7 + 0.9 * rnd(h.i, 3), Hf = 2.8, zc = (h.z0 + h.z1) / 2;
      const far = c01((zc - 7) / 46), wall = mix(C.plaster, C.plasterFar, far), simple = zc > 30;
      let g = quad([P(X, 0, h.z0), P(X, 0, h.z1), P(X, He, h.z1), P(X, He, h.z0)], wall);
      // Schatten am Boden: Schraffur, nach oben ausdünnend
      g += quad([P(X, 0, h.z0), P(X, 0, h.z1), P(X, Hf * 0.8, h.z1), P(X, Hf * 0.8, h.z0)], 'url(#nkH1)', `opacity="${(0.55 - 0.3 * far).toFixed(2)}"`);
      const tw = (m) => lw(m, zc), tcol = C.ink;
      const n = Math.max(2, Math.round((h.z1 - h.z0) / 1.7)), zp = j => h.z0 + (h.z1 - h.z0) * j / n;
      if (!simple) {
        // Balken: Schwelle, Geschossbalken, Dachbalken, Pfosten, Streben
        g += line(P(X, 0.05, h.z0), P(X, 0.05, h.z1), tcol, tw(0.3));
        g += line(P(X, Hf, h.z0), P(X, Hf, h.z1), tcol, tw(0.4));
        g += line(P(X, He - 0.1, h.z0), P(X, He - 0.1, h.z1), tcol, tw(0.4));
        for (let j = 0; j <= n; j++) g += line(P(X, 0, zp(j)), P(X, He, zp(j)), tcol, tw(j === 0 || j === n ? 0.38 : 0.24));
        for (let j = 0; j < n; j++) {
          if (rnd(h.i, 10 + j) > 0.45) g += line(P(X, Hf, zp(j)), P(X, 0.1, zp(j + 1)), tcol, tw(0.18));
          if (rnd(h.i, 20 + j) > 0.5) g += line(P(X, He - 0.1, zp(j + 1)), P(X, Hf, zp(j)), tcol, tw(0.18));
          // Fenster unten und oben
          [[0.8, 2.1, 0], [3.4, 4.7, 1]].forEach(([y0, y1, fl]) => {
            const za = zp(j) + (zp(j + 1) - zp(j)) * 0.27, zb = zp(j + 1) - (zp(j + 1) - zp(j)) * 0.27, q = [P(X, y0, za), P(X, y0, zb), P(X, y1, zb), P(X, y1, za)];
            const lit = rnd(h.i * 7 + j, 30 + fl) < (o.litRate === undefined ? 0.2 : o.litRate);
            g += quad(q, lit ? '#ffb347' : '#070a1c', `stroke="${C.ink}" stroke-width="${f(tw(0.12))}" stroke-linejoin="round"`);
            if (lit) {
              const cx = (q[0][0] + q[2][0]) / 2, cy = (q[0][1] + q[2][1]) / 2;
              glows.push([cx, cy, cam.F * 2.6 / zc, 0.5 + 0.2 * Math.sin(t * 3 + h.i + j)]);
              g += line(P(X, (y0 + y1) / 2, za), P(X, (y0 + y1) / 2, zb), C.ink, tw(0.07)) + line(P(X, y0, (za + zb) / 2), P(X, y1, (za + zb) / 2), C.ink, tw(0.07));
            } else g += line(P(X, y0 + (y1 - y0) * 0.2, za + (zb - za) * 0.2), P(X, y0 + (y1 - y0) * 0.75, za + (zb - za) * 0.45), '#6b86d8', tw(0.07), 'opacity="0.55"');
          });
        }
        if (rnd(h.i, 40) > 0.4) {   // Haustür
          const jd = Math.floor(rnd(h.i, 41) * n), za = zp(jd) + (zp(jd + 1) - zp(jd)) * 0.3, zb = zp(jd + 1) - (zp(jd + 1) - zp(jd)) * 0.3;
          g += quad([P(X, 0, za), P(X, 0, zb), P(X, 2.4, zb), P(X, 2.4, za)], '#03030a', `stroke="${C.ink}" stroke-width="${f(tw(0.1))}"`);
        }
      }
      // Dach: schräge Fläche zur Straße, Schindelreihen, Mondrand am Rand
      const xr = X - side * 2.0, roof = [P(X, He, h.z0), P(X, He, h.z1), P(xr, Hr, h.z1), P(xr, Hr, h.z0)];
      g += quad(roof, C.roof, `stroke="${C.ink}" stroke-width="${f(tw(0.16))}" stroke-linejoin="round"`);
      if (!simple) for (let k = 1; k < 5; k++) { const a = k / 5; g += line([roof[0][0] + (roof[3][0] - roof[0][0]) * a, roof[0][1] + (roof[3][1] - roof[0][1]) * a], [roof[1][0] + (roof[2][0] - roof[1][0]) * a, roof[1][1] + (roof[2][1] - roof[1][1]) * a], '#1c2a60', tw(0.08), 'opacity="0.7"'); }
      g += quad(roof, 'url(#nkH1)', `opacity="${(0.4 - 0.2 * far).toFixed(2)}"`);
      g += line(roof[3], roof[2], C.rim, Math.max(1.4, tw(0.14)), `opacity="${(0.75 - 0.35 * far).toFixed(2)}"`);
      g += line(roof[0], roof[1], C.rim, Math.max(1, tw(0.08)), 'opacity="0.35"');
      if (rnd(h.i, 50) > 0.45) {   // Schornstein
        const zq = h.z0 + (h.z1 - h.z0) * (0.2 + 0.5 * rnd(h.i, 51)), xq = X - side * 1.4, Hq = He + (Hr - He) * 0.6;
        g += quad([P(xq, Hq - 0.3, zq), P(xq, Hq - 0.3, zq + 0.7), P(xq, Hq + 1.9, zq + 0.7), P(xq, Hq + 1.9, zq)], '#0d1233', `stroke="${C.ink}" stroke-width="${f(tw(0.1))}"`);
      }
      return g;
    };
    const row = side => {
      const list = []; let z = 6.8, i = side > 0 ? 40 : 0;
      while (z < 66) { const d = 4.4 + 3.6 * rnd(i, 1); list.push({ z0: z, z1: z + d, i }); z += d; i++; }
      return list.reverse().map(h => house(h, side)).join('');
    };

    // Ende der Straße: Yusufs Haus (warm beleuchtet) quer vor der Straße
    const zE = o.endZ || 52, endHouse = (() => {
      const W = 3.4, He = 6.2, Hr = 10.2, wall = mix(C.plaster, C.plasterFar, 0.55);
      let g = quad([P(-W, 0, zE), P(W, 0, zE), P(W, He, zE), P(-W, He, zE)], wall, `stroke="${C.ink}" stroke-width="${f(lw(0.14, zE))}"`);
      g += `<path d="M ${pt(P(-W - 0.5, He, zE))} L ${pt(P(0, Hr, zE))} L ${pt(P(W + 0.5, He, zE))} Z" fill="${C.roof}" stroke="${C.ink}" stroke-width="${f(lw(0.14, zE))}" stroke-linejoin="round"/>`;
      g += quad([P(-0.6, 0, zE), P(0.6, 0, zE), P(0.6, 2.4, zE), P(-0.6, 2.4, zE)], '#ffb347', `stroke="${C.ink}" stroke-width="${f(lw(0.1, zE))}"`);
      [[-2.4, 3.4], [1.4, 3.4], [-2.4, 0.9], [1.4, 0.9]].forEach(([wx, wy], k) => { if (k < 2 || o.endLit !== false) g += quad([P(wx, wy, zE), P(wx + 1, wy, zE), P(wx + 1, wy + 1.5, zE), P(wx, wy + 1.5, zE)], k === 0 || k === 3 ? '#ffb347' : '#070a1c', `stroke="${C.ink}" stroke-width="${f(lw(0.08, zE))}"`); });
      const gc = P(0, 1.4, zE);
      return `<circle cx="${f(gc[0])}" cy="${f(gc[1])}" r="${f(cam.F * 4.5 / zE)}" fill="url(#nkLamp)" opacity="${(0.6 + 0.12 * Math.sin(t * 5)).toFixed(2)}"/>` + g;
    })();

    s += endHouse + row(-1) + row(1);

    // Boden: Straße und Gehwege mit Perspektive, Pflasterreihen, Mondspiegelung
    const zN = 0.9, zF = 90;
    s += quad([P(-X0, 0, zF), P(X0, 0, zF), P(X0, 0, zN), P(-X0, 0, zN)], 'url(#nkRoad)');
    if (o.walk !== false) [-1, 1].forEach(sd => { s += quad([P(sd * 3.1, 0, zF), P(sd * X0, 0, zF), P(sd * X0, 0, zN), P(sd * 3.1, 0, zN)], '#1a2556', 'opacity="0.55"') + line(P(sd * 3.1, 0, zF), P(sd * 3.1, 0, zN), C.ink, 4, 'opacity="0.8"'); });
    s += quad([P(-0.5, 0, 80), P(0.5, 0, 80), P(1.9, 0, zN + 2), P(-1.9, 0, zN + 2)], 'url(#nkMoonRef)');
    for (let z = 6, k = 0; z < 70; z *= 1.11, k++) {
      const a = P(-CW, 0, z), b = P(CW, 0, z);
      s += `<path d="M ${pt(a)} L ${pt(b)}" stroke="#2c3d86" stroke-width="${f(Math.max(1, cam.F * 0.07 / z))}" fill="none" stroke-dasharray="${f(cam.F * (0.5 + 0.3 * (k % 3)) / z)} ${f(cam.F * 0.35 / z)}" opacity="0.5"/>`;
    }
    s += quad([P(-X0, 0, 7), P(X0, 0, 7), P(X0, 0, zN), P(-X0, 0, zN)], 'url(#nkH1)', 'opacity="0.35"');

    // Laternen mit warmem Licht (Flackern)
    const lamps = o.lamps || [[-1, 7.2], [1, 12.5], [-1, 19], [1, 27], [-1, 38]];
    lamps.forEach(([sd, z], k) => {
      const fl = 0.86 + 0.14 * Math.sin(t * 17 + k * 2.3) * Math.sin(t * 5.3 + k) + (o.flicker && Math.sin(t * 41 + k) > 0.55 ? -0.35 : 0), base = P(sd * LX, 0, z), top = P(sd * LX, 3.9, z), gl = cam.F * 3.4 / z;
      const pool = P(sd * (LX - 1.25), 0, z);
      s += `<ellipse cx="${f(pool[0])}" cy="${f(pool[1])}" rx="${f(cam.F * 3.4 / z)}" ry="${f(cam.F * 0.8 / z)}" fill="url(#nkLamp)" opacity="${(0.55 * fl).toFixed(2)}"/>`;
      s += `<circle cx="${f(top[0])}" cy="${f(top[1])}" r="${f(gl * 1.35)}" fill="url(#nkLamp)" opacity="${(0.28 * fl).toFixed(2)}"/>`;
      [[0.8, 0.07], [0.5, 0.1], [0.27, 0.17]].forEach(([k, a]) => { s += `<circle cx="${f(top[0] - sd * cam.F * 0.2 / z)}" cy="${f(top[1] + cam.F * 0.2 / z)}" r="${f(gl * k)}" fill="#ffb24a" opacity="${(a * fl).toFixed(3)}"/>`; });   // gestufter Schein (Cel-Look)
      s += line(base, top, C.ink, lw(0.16, z)) + line(top, [top[0] - sd * cam.F * 0.2 / z, top[1] - cam.F * 0.04 / z], C.ink, lw(0.1, z));
      const hd = [top[0] - sd * cam.F * 0.2 / z, top[1]];
      s += `<path d="M ${f(hd[0] - cam.F * 0.22 / z)} ${f(hd[1] - cam.F * 0.1 / z)} L ${f(hd[0] + cam.F * 0.22 / z)} ${f(hd[1] - cam.F * 0.1 / z)} L ${f(hd[0] + cam.F * 0.15 / z)} ${f(hd[1] + cam.F * 0.5 / z)} L ${f(hd[0] - cam.F * 0.15 / z)} ${f(hd[1] + cam.F * 0.5 / z)} Z" fill="#ffe7a8" stroke="${C.ink}" stroke-width="${f(lw(0.07, z))}" opacity="${Math.min(1, fl + 0.1).toFixed(2)}"/>`;
      s += `<circle cx="${f(hd[0])}" cy="${f(hd[1] + cam.F * 0.2 / z)}" r="${f(gl * 0.8)}" fill="url(#nkLamp)" opacity="${fl.toFixed(2)}"/>`;
    });
    glows.forEach(([x, y, r, a]) => { s += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="url(#nkLamp)" opacity="${a.toFixed(2)}"/>`; });

    // Nebel am Horizont und in Bodennähe
    s += `<rect x="-900" y="${f(cam.vy - 230)}" width="2900" height="360" fill="url(#nkFog)"/>`;
    s += `<rect x="-900" y="${f(cam.vy + 60 + 12 * Math.sin(t * 0.7))}" width="2900" height="520" fill="url(#nkFog)" opacity="0.45"/>`;
    return s + (o.front || '');
  };

  // ---------- Der Nachtkrapp ----------
  // Riesiger Rabenvogel im Anflug, von vorn gesehen: Flügel aus Klingenfedern („Eisenflügel“, Sage aus Norddeutschland), schwerer Schnabel mit Zähnen,
  // glühende rote Augen unter dicken Brauen, Krallen, die einen Sack halten (Sage: er steckt Kinder in einen Sack). Eigene Zeichnung, kein Nachbau.
  // o: x, y = Mitte des Körpers, k = Maßstab (1 ≈ Spannweite 1300 px), flap = Flügelschläge pro Sekunde, ph = Phase, wing = feste Stellung −1 (unten) bis 1 (oben),
  //    eyes = Helligkeit der Augen 0..1, mouth = Schnabel offen 0..1, sack = Sack in den Krallen, rot = Neigung in Grad, rim = Randlicht 0..1
  NK.raven = (lt, t, o = {}) => {
    const k = o.k || 1, ph = (o.ph || 0) + lt * (o.flap === undefined ? 1.7 : o.flap) * Math.PI * 2, fixedWing = o.wing !== undefined;
    const a = fixedWing ? o.wing : Math.sin(ph), cs = fixedWing ? 0 : Math.cos(ph), rim = o.rim === undefined ? 1 : o.rim;
    const eyeA = (o.eyes === undefined ? 1 : o.eyes) * (0.88 + 0.12 * Math.sin(t * 23) * Math.sin(t * 7.1)), bob = fixedWing ? 0 : -16 * Math.sin(ph + 1.2);
    const ink = C.ink, sw = n => `stroke="${ink}" stroke-width="${n}" stroke-linejoin="round"`, mouth = c01(o.mouth || 0), ea = Math.min(1, eyeA).toFixed(2);
    // Klingenfeder entlang +x: Länge L, Breite w, Winkel ang (rad), Ansatz (ox, oy)
    const blade = (L, w, ang, ox, oy, fill = '#0b0a16') => {
      const top = `M 0 ${f(-w / 2)} C ${f(L * 0.35)} ${f(-w * 0.62)} ${f(L * 0.8)} ${f(-w * 0.3)} ${f(L)} 0`, body = `${top} C ${f(L * 0.8)} ${f(w * 0.34)} ${f(L * 0.4)} ${f(w * 0.55)} 0 ${f(w / 2)} Z`;
      return `<g transform="translate(${f(ox)} ${f(oy)}) rotate(${f(ang * 57.2958)})"><path d="${body}" fill="${fill}" ${sw(4)}/><path d="${body}" fill="url(#nkH1)" opacity="0.24"/>` +
        `<path d="M ${f(L * 0.06)} 0 L ${f(L * 0.94)} 0" stroke="#2b3668" stroke-width="2.5" opacity="0.55" fill="none"/>` +
        `<path d="${top}" fill="none" stroke="${C.rim}" stroke-width="3" opacity="${(0.5 * rim).toFixed(2)}" stroke-linecap="round"/></g>`;
    };
    const wing = () => {
      const thUp = -0.95, thDn = 0.62, th = thDn + (thUp - thDn) * (a + 1) / 2, S0 = [78, -62], th1 = th * 0.85, th2 = th + 0.12 * cs, th3 = th + 0.34 * cs;
      const E = [S0[0] + 215 * Math.cos(th1), S0[1] + 215 * Math.sin(th1)], W = [E[0] + 235 * Math.cos(th2), E[1] + 235 * Math.sin(th2)];
      const on = (m, n) => { const u = (m + 0.5) / n * 2, up = u < 1; return up ? [lerp(S0[0], E[0], u), lerp(S0[1], E[1], u), th1] : [lerp(E[0], W[0], u - 1), lerp(E[1], W[1], u - 1), th2]; };
      let g = '';
      for (let m = 0; m < 9; m++) { const [bx, by, ba] = on(m, 9); g += blade(165 + 10 * m, 42, ba + 1.05 - 0.03 * m, bx, by); }   // Armschwingen, hinten
      const L = [390, 440, 482, 492, 472, 430, 380, 328];   // Handschwingen, die langen Klingen
      for (let i = 0; i < 8; i++) g += blade(L[i], 48, th3 + (i - 3.5) * 0.085, W[0], W[1]);
      g += TOON.limb([S0, E, W], 84, 46, '#0d0c19', ink, 5);
      for (let m = 0; m < 11; m++) { const [bx, by, ba] = on(m, 11); g += blade(104 - 4 * m, 36, ba + 0.9, bx, by, '#0f0e1c'); }   // Deckfedern auf dem Arm
      g += `<path d="M ${f(S0[0])} ${f(S0[1] - 44)} L ${f(E[0])} ${f(E[1] - 38)} L ${f(W[0])} ${f(W[1] - 26)}" stroke="${C.rim}" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="${(0.55 * rim).toFixed(2)}"/>`;
      return g;
    };
    let g = `<g transform="translate(${f(o.x || 540)} ${f((o.y || 600) + bob * k)}) rotate(${o.rot || 0}) scale(${k})">`;
    g += wing() + `<g transform="scale(-1 1)">${wing()}</g>`;
    // Sack und Krallen (unter dem Körper)
    if (o.sack !== false) {
      const wob = Math.sin(t * 7.3) * 14, wob2 = Math.sin(t * 9.1 + 1) * 8, sk = `M -58 306 C -92 350 -100 420 -58 468 C -28 496 28 496 58 468 C 100 420 92 350 58 306 C 28 294 -28 294 -58 306 Z`;
      g += `<path d="${sk}" fill="#2a2218" ${sw(6)}/><path d="${sk}" fill="url(#nkH2)" opacity="0.3"/>` +
        `<ellipse cx="${f(wob)}" cy="${f(392 + wob2)}" rx="28" ry="22" fill="#3a2e20" opacity="0.85" ${sw(3)}/>` +
        `<path d="M -58 330 C -78 366 -82 410 -66 448" stroke="${C.rim}" stroke-width="3" fill="none" opacity="${(0.4 * rim).toFixed(2)}"/>` +
        `<ellipse cx="0" cy="308" rx="44" ry="11" fill="#3b2d1c" ${sw(4)}/><path d="M -38 312 Q 0 330 38 312" stroke="#5c4a30" stroke-width="5" fill="none"/>`;
    }
    [-1, 1].forEach(sd => {
      g += `<ellipse cx="${sd * 44}" cy="156" rx="40" ry="66" fill="#0d0c19" ${sw(5)}/>` + TOON.limb([[sd * 40, 200], [sd * 44, 240], [sd * 44, 282]], 24, 16, '#1c1a28', ink, 4);
      [[-1.0, 78], [-0.1, 92], [0.8, 72]].forEach(([dx, dl]) => {
        const x0 = sd * 44, ex = x0 + sd * dx * dl * 0.85, ey = 282 + dl * 0.62;
        g += TOON.limb([[x0, 282], [x0 + (ex - x0) * 0.5, 282 + (ey - 282) * 0.35], [ex, ey]], 17, 4, '#14121e', ink, 3) +
          `<path d="M ${f(ex)} ${f(ey)} q ${f(-sd * dx * 12)} 14 ${f(-sd * dx * 26)} 16" stroke="#b5bedc" stroke-width="6" stroke-linecap="round" fill="none" opacity="0.85"/>`;
      });
    });
    // Körper: breite Brust, kurz (stürzt auf die Kamera zu), Schattenhälfte schraffiert, Brustfedern
    const bd = `M -64 -100 C -130 -52 -124 60 -86 130 C -66 164 -40 200 0 246 C 40 200 66 164 86 130 C 124 60 130 -52 64 -100 C 36 -120 -36 -120 -64 -100 Z`;
    g += `<path d="${bd}" fill="#0d0c19" ${sw(6)}/><path d="M 0 -118 C 36 -120 64 -100 64 -100 C 130 -52 124 60 86 130 C 66 164 40 200 0 246 Z" fill="url(#nkH1)" opacity="0.5"/>`;
    for (let r = 0; r < 5; r++) { const y = -52 + r * 40, w = 84 - r * 9; g += `<path d="M ${-w} ${y} L 0 ${y + 28} L ${w} ${y}" stroke="#2f3b72" stroke-width="3.5" fill="none" opacity="0.55" stroke-linejoin="round"/>`; }
    g += `<path d="M -64 -100 C -130 -52 -124 60 -90 124" stroke="${C.rim}" stroke-width="4" fill="none" opacity="${(0.55 * rim).toFixed(2)}"/><path d="M 64 -100 C 130 -52 124 60 90 124" stroke="${C.rim}" stroke-width="4" fill="none" opacity="${(0.55 * rim).toFixed(2)}"/>`;
    // Halskrause: Klingenfedern rund um den Hals
    [-1, 1].forEach(sd => { for (let j = 0; j < 6; j++) g += blade(88 + 8 * j, 28, sd > 0 ? 0.2 + 0.14 * j : Math.PI - 0.2 - 0.14 * j, sd * (46 + 6 * j), -112 + 14 * j); });
    // Kopf
    g += `<ellipse cx="0" cy="-142" rx="68" ry="68" fill="#0d0c19" ${sw(6)}/><ellipse cx="0" cy="-142" rx="68" ry="68" fill="url(#nkH1)" opacity="0.22"/>` +
      `<path d="M -52 -190 C -30 -206 30 -206 52 -190" stroke="${C.rim}" stroke-width="4" fill="none" opacity="${(0.55 * rim).toFixed(2)}"/>`;
    // Schnabel: Rachen mit Zähnen und Zunge, Unterschnabel, Oberschnabel
    const drop = 58 * mouth;
    if (mouth > 0.02) {
      g += `<path d="M -30 -62 L 30 -62 L 22 ${f(-62 + drop + 8)} L -22 ${f(-62 + drop + 8)} Z" fill="#3a0610" ${sw(3)}/><path d="M -11 -56 L 11 -56 L 0 ${f(-56 + drop * 0.85)} Z" fill="#a31e2e"/>`;
      if (mouth > 0.3) for (let q = -3; q <= 3; q++) g += `<path d="M ${q * 8 - 4} -62 L ${q * 8} ${f(-62 + 14 * mouth)} L ${q * 8 + 4} -62 Z" fill="#ece6d6" ${sw(1.6)}/><path d="M ${q * 7 - 4} ${f(-54 + drop)} L ${q * 7} ${f(-54 + drop - 12 * mouth)} L ${q * 7 + 4} ${f(-54 + drop)} Z" fill="#ece6d6" ${sw(1.6)}/>`;
      g += `<path d="M -24 ${f(-52 + drop)} C -20 ${f(-28 + drop)} -9 ${f(-8 + drop)} 0 ${f(drop)} C 9 ${f(-8 + drop)} 20 ${f(-28 + drop)} 24 ${f(-52 + drop)} Z" fill="#13111d" ${sw(4)}/>`;
    } else g += `<path d="M -24 -56 C -20 -30 -9 -10 0 0 C 9 -10 20 -30 24 -56 Z" fill="#0f0d19" ${sw(4)}/>`;
    g += `<path d="M -38 -128 C -46 -90 -30 -54 -4 -22 L 0 -10 L 4 -22 C 30 -54 46 -90 38 -128 C 16 -140 -16 -140 -38 -128 Z" fill="#1a1824" ${sw(5)}/>` +
      `<path d="M 0 -134 L 0 -24" stroke="#7184cc" stroke-width="3.5" opacity="${(0.6 * rim).toFixed(2)}" stroke-linecap="round"/>` +
      `<path d="M -38 -128 C -46 -90 -30 -54 -4 -22 L 0 -10 L 0 -134 Z" fill="url(#nkH1)" opacity="0.35"/>` +
      `<ellipse cx="-14" cy="-110" rx="3.4" ry="9" transform="rotate(14 -14 -110)" fill="${ink}"/><ellipse cx="14" cy="-110" rx="3.4" ry="9" transform="rotate(-14 14 -110)" fill="${ink}"/>`;
    // Augen unter schweren Brauen (Schein nur um die Augen, der Kopf bleibt schwarz)
    [-1, 1].forEach(sd => {
      const ex = sd * 41, ey = -160;
      g += `<circle cx="${ex}" cy="${ey}" r="${f(46 * (0.6 + 0.4 * eyeA))}" fill="url(#nkEye)" opacity="${ea}"/>` +
        `<g transform="translate(${ex} ${ey}) rotate(${-sd * 17})"><path d="M -27 0 Q 0 -20 27 -3 Q 0 15 -27 0 Z" fill="#ff2b2b" opacity="${(0.35 + 0.65 * Math.min(1, eyeA)).toFixed(2)}" ${sw(3)}/>` +
        `<ellipse cx="0" cy="-1" rx="14" ry="6.5" fill="#ff7a68" opacity="${ea}"/><ellipse cx="0" cy="-1" rx="7" ry="3.4" fill="#ffe2d6" opacity="${ea}"/><ellipse cx="${f(sd * 2)}" cy="-1" rx="2.6" ry="9" fill="${ink}"/></g>` +
        `<path d="M ${sd * 8} -176 L ${sd * 78} -198 L ${sd * 72} -166 L ${sd * 30} -158 Z" fill="${ink}"/>`;
    });
    return g + `</g>`;
  };

  // ---------- Yusuf (20, junger Mann): Halbtotale mit Angstgesicht, Sporttasche mit roten Boxhandschuhen ----------
  // Ursprung = Kopfmitte. o: x, y, k (Maßstab), rot, fear (0..1, Schreck), pant (0..1, Atmen), red (0..1, rotes Spiegelbild des Nachtkrapp in den Augen),
  //    look = [dx, dy] Blickrichtung der Pupillen, run = Laufwippen an, bag = Tasche mit Handschuhen im Bild
  NK.yusuf = (lt, t, o = {}) => {
    const k = o.k || 1, fear = o.fear === undefined ? 1 : o.fear, pant = o.pant === undefined ? 1 : o.pant, run = o.run !== false, ink = C.ink, f1 = n => f(n);
    const ph = lt * Math.PI * 2 * 1.45, bob = run ? 12 * Math.abs(Math.sin(ph)) : 0, sway = run ? 2.4 * Math.sin(ph) : 0, br = Math.sin(lt * 15) * pant;
    const tr = 2.6 * Math.sin(lt * 61) * fear, ty = 2 * Math.sin(lt * 67 + 1) * fear, lk = o.look || [-6, -8];
    const px = lk[0] + 9 * Math.sin(lt * 5.3) * fear, py = lk[1] + 6 * Math.sin(lt * 4.1 + 1) * fear;
    const S = n => `stroke="${ink}" stroke-width="${n}" stroke-linejoin="round" stroke-linecap="round"`, blink = o.shut !== undefined ? 1 - 0.92 * o.shut : (((lt * 0.7 + 0.2) % 1) > 0.97 ? 0.1 : 1);
    let g = `<g transform="translate(${f1((o.x || 540) + tr)} ${f1((o.y || 760) + ty + bob)}) rotate(${f1((o.rot || 0) + sway)}) scale(${k})">`;
    let bagSvg = '';
    // Tasche an der rechten Hüfte mit roten Boxhandschuhen (gepflanztes Detail), vor dem Körper, Handschuhe hängen unter die Untertitel
    if (o.bag !== false) {
      const sw1 = 11 * Math.sin(ph + 0.8) - (run ? 4 : 0), g1 = 15 * Math.sin(ph + 1.5), g2 = 15 * Math.sin(ph + 2.2);
      const glove = (ang, dx) => NK.item === 'boots' && NK.boot ? `<g transform="translate(${dx} 0) rotate(${f1(ang)})"><path d="M 0 0 L 0 52" stroke="#10121b" stroke-width="5"/><g transform="translate(0 52)">${NK.boot(1)}</g></g>` : `<g transform="translate(${dx} 0) rotate(${f1(ang)})"><path d="M 0 0 L 0 52" stroke="#10121b" stroke-width="5"/><g transform="translate(0 52)"><path d="M -26 -6 L 26 -6 L 22 -34 L -22 -34 Z" fill="#171821" ${S(4)}/><path d="M -24 -16 L 24 -16" stroke="#dfe4f5" stroke-width="5"/>` +
        `<path d="M -34 -4 C -54 28 -48 78 -20 96 C 4 108 36 96 46 70 C 58 36 44 0 26 -6 Z" fill="${C.glove}" ${S(5)}/><ellipse cx="-30" cy="46" rx="17" ry="30" transform="rotate(-14 -30 46)" fill="#9c1020" ${S(4)}/>` +
        `<path d="M -12 12 C 6 2 26 8 34 26" stroke="${C.gloveHi}" stroke-width="5" fill="none" stroke-linecap="round" opacity="0.8"/></g></g>`;
      bagSvg = `<g transform="translate(196 ${f1(850)}) rotate(${f1(sw1)} 0 -70)"><rect x="-96" y="-70" width="192" height="200" rx="34" fill="#10121b" ${S(6)}/><path d="M -84 -30 L 84 -30" stroke="#262a3c" stroke-width="6"/><rect x="-96" y="-70" width="192" height="200" rx="34" fill="url(#nkH1)" opacity="0.35"/>` +
        `<path d="M -90 -50 C -90 -66 -70 -66 -66 -66" stroke="${C.rim}" stroke-width="4" fill="none" opacity="0.5"/>${glove(g1, -50)}${glove(g2, 40)}</g>`;
    }
    // Kapuzenpullover: Schultern, Kapuze im Nacken, Schnüre, Reißverschluss; Tragegurt quer über die Brust
    g += `<g transform="translate(0 -48)"><path d="M -190 292 C -230 366 -160 424 -60 404 L 60 404 C 160 424 230 366 190 292 Z" fill="${C.hoodSh}" ${S(6)}/>`;
    g += `<path d="M -330 1560 L -330 1100 C -350 760 -330 440 -168 340 C -90 304 90 304 168 340 C 330 440 350 760 330 1100 L 330 1560 Z" fill="${C.hood}" ${S(7)}/>`;
    g += `<path d="M -330 1560 L -330 1100 C -350 760 -330 440 -168 340 C -110 316 -40 306 0 306 L 0 1560 Z" fill="url(#nkH1)" opacity="0.4"/>`;
    g += `<path d="M 0 394 L 0 1560" stroke="${ink}" stroke-width="6"/><path d="M 6 400 L 6 1560" stroke="#3a4062" stroke-width="3" stroke-dasharray="7 9"/>`;
    g += `<path d="M -36 396 Q -40 470 -30 540" stroke="#cfd3e6" stroke-width="7" fill="none" stroke-linecap="round" opacity="0.85"/><path d="M 40 398 Q 46 480 38 556" stroke="#cfd3e6" stroke-width="7" fill="none" stroke-linecap="round" opacity="0.85"/>`;
    g += `<path d="M -240 344 L 150 920" stroke="${ink}" stroke-width="64" stroke-linecap="butt"/><path d="M -240 344 L 150 920" stroke="#1b1e2c" stroke-width="52" stroke-linecap="butt"/><path d="M -226 336 L 160 906" stroke="#3b4264" stroke-width="5" opacity="0.7"/>`;
    g += `<path d="M -330 1560 L -330 1100 C -350 760 -330 440 -168 340" stroke="${C.rim}" stroke-width="5" fill="none" opacity="0.55"/><path d="M 330 1560 L 330 1100 C 350 760 330 440 168 340" stroke="${C.warm}" stroke-width="5" fill="none" opacity="0.6"/></g>`;
    g += bagSvg;
    // Hals (im Schatten unter dem Kinn)
    g += `<path d="M -78 140 L -72 286 Q 0 322 72 286 L 78 140 Z" fill="${C.skinSh}" ${S(6)}/><path d="M -78 140 L -72 286 Q -36 304 0 308 L 0 140 Z" fill="url(#nkH1)" opacity="0.5"/>`;
    // Ohren, Kopf
    g += `<ellipse cx="-148" cy="-6" rx="21" ry="40" fill="${C.skin}" ${S(6)}/><ellipse cx="148" cy="-6" rx="21" ry="40" fill="${C.skin}" ${S(6)}/><path d="M -150 -26 Q -138 -6 -150 18 M 150 -26 Q 138 -6 150 18" stroke="${C.skinSh}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
    const head = `M 0 -196 C 86 -196 142 -140 146 -50 C 148 20 132 92 96 146 C 70 184 34 214 0 218 C -34 214 -70 184 -96 146 C -132 92 -148 20 -146 -50 C -142 -140 -86 -196 0 -196 Z`;
    g += `<path d="${head}" fill="${C.skin}" ${S(7)}/>`;
    g += `<path d="M 0 -196 C -86 -196 -142 -140 -146 -50 C -148 20 -132 92 -96 146 C -70 184 -34 214 0 218 L 0 40 C -30 10 -40 -60 -30 -150 Z" fill="url(#nkH1)" opacity="0.38"/>`;                // Schattenseite
    g += `<path d="M 0 -196 C 86 -196 142 -140 146 -50 C 148 20 132 92 96 146 C 70 184 34 214 0 218 Z" fill="#ff9a30" opacity="0.1"/>`;     // warmes Laternenlicht von rechts
    // Wangen, Kiefer, Bartschatten
    g += `<path d="M -120 40 C -96 70 -80 100 -60 130" stroke="${C.skinSh}" stroke-width="6" fill="none" stroke-linecap="round" opacity="0.7"/><path d="M 120 40 C 96 70 80 100 60 130" stroke="${C.skinSh}" stroke-width="6" fill="none" stroke-linecap="round" opacity="0.5"/>`;
    for (let i = 0; i < 46; i++) { const a = rnd(i, 70) * Math.PI * 0.9 + 0.1, r0 = 70 + 36 * rnd(i, 71); const x = Math.cos(a) * r0 * (rnd(i, 72) > 0.5 ? 1 : -1) * 0.9, y = 40 + Math.sin(a) * 150 * 0.8 + 20; if (y > 70) g += `<circle cx="${f1(x)}" cy="${f1(y)}" r="1.9" fill="${ink}" opacity="0.5"/>`; }
    // Augen: weit aufgerissen, Weiß rundum sichtbar (Schreck), kleine wandernde Pupillen, Randlicht, rotes Spiegelbild
    [-1, 1].forEach(sd => {
      const ex = sd * 64, ey = -38, h = (30 + 12 * fear - (o.grim ? 9 : 0)) * blink, w = 50 + 6 * fear, id = 'nkYe' + (sd < 0 ? 'L' : 'R'), eye = `M ${-w} 0 C ${-w * 0.55} ${-h * 1.35} ${w * 0.55} ${-h * 1.35} ${w} 0 C ${w * 0.55} ${h} ${-w * 0.55} ${h} ${-w} 0 Z`;
      g += `<defs><clipPath id="${id}"><path d="${eye}"/></clipPath></defs><g transform="translate(${ex} ${ey})"><path d="${eye}" fill="#e6e9f3"/><g clip-path="url(#${id})">` +
        `<circle cx="${f1(px)}" cy="${f1(py)}" r="${f1(25 - 3 * fear)}" fill="#2b1b12"/><circle cx="${f1(px)}" cy="${f1(py)}" r="${f1(12 + 4 * fear)}" fill="#050409"/>` +
        `<circle cx="${f1(px - 8)}" cy="${f1(py - 9)}" r="5.5" fill="#fff" opacity="0.95"/>` + (o.red ? `<circle cx="${f1(px + 8)}" cy="${f1(py + 7)}" r="5" fill="#ff2b2b" opacity="${(0.55 + 0.45 * o.red).toFixed(2)}"/>` : '') +
        `<path d="${eye}" fill="url(#nkH1)" opacity="0.18"/></g><path d="${eye}" fill="none" ${S(7)}/><path d="M ${-w - 6} -2 Q ${-w * 0.6} ${-h * 1.5} ${w * 0.2} ${-h * 1.36}" stroke="${ink}" stroke-width="9" fill="none" stroke-linecap="round"/>` +
        `<path d="M ${-w * 0.8} ${h * 0.55} Q 0 ${h * 1.2} ${w * 0.8} ${h * 0.55}" stroke="${C.skinSh}" stroke-width="5" fill="none" opacity="0.8" stroke-linecap="round"/></g>`;
    });
    // Brauen: hoch und zusammengezogen, innen oben (Angst)
    g += o.grim ? TOON.limb([[-128, -96], [-82, -92], [-18, -64]], 28, 14, C.hair, ink, 3) + TOON.limb([[128, -96], [82, -92], [18, -64]], 28, 14, C.hair, ink, 3)
      : TOON.limb([[-124, -66 - 8 * fear], [-80, -108 - 18 * fear], [-22, -108 - 34 * fear]], 24, 12, C.hair, ink, 3) + TOON.limb([[124, -66 - 8 * fear], [80, -108 - 18 * fear], [22, -108 - 34 * fear]], 24, 12, C.hair, ink, 3);
    // Nase
    g += `<path d="M -12 -24 C -16 20 -24 52 -30 68" stroke="${C.skinSh}" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M -36 74 C -24 90 -8 90 0 82 C 8 90 24 90 36 74" stroke="${ink}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` +
      `<ellipse cx="-17" cy="78" rx="7" ry="4.5" fill="${ink}"/><ellipse cx="17" cy="78" rx="7" ry="4.5" fill="${ink}"/>`;
    // Mund: offen, schwer atmend (Mundhöhe folgt dem Atem)
    const mh = 16 + 20 * pant * (0.55 + 0.45 * (0.5 + 0.5 * br)) + 8 * fear;
    if (o.grim) g += `<path d="M -52 134 C -26 124 26 124 52 134" stroke="${ink}" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M -96 70 C -92 112 -70 150 -44 170 M 96 70 C 92 112 70 150 44 170" stroke="${C.skinSh}" stroke-width="7" fill="none" stroke-linecap="round" opacity="0.8"/>`;
    else if (o.smile) g += `<path d="M -66 112 C -36 196 36 196 66 112 C 30 134 -30 134 -66 112 Z" fill="#2a0a12" ${S(6)}/><path d="M -54 120 C -28 140 28 140 54 120 L 49 144 C 26 156 -26 156 -49 144 Z" fill="#e9e4d8" ${S(3)}/><path d="M -36 168 C -14 150 14 150 36 168 C 20 186 -20 186 -36 168 Z" fill="#a33a4a"/><path d="M -84 100 C -96 112 -98 128 -90 140 M 84 100 C 96 112 98 128 90 140" stroke="${C.skinSh}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
    else g += `<path d="M -54 128 C -30 106 30 106 54 128 C 46 ${f1(128 + mh * 2.1)} -46 ${f1(128 + mh * 2.1)} -54 128 Z" fill="#2a0a12" ${S(6)}/>` +
      `<path d="M -44 126 C -20 112 20 112 44 126 L 40 ${f1(126 + 14)} C 20 ${f1(126 + 6)} -20 ${f1(126 + 6)} -40 ${f1(126 + 14)} Z" fill="#e9e4d8" ${S(3)}/>` +
      `<ellipse cx="0" cy="${f1(128 + mh * 1.5)}" rx="26" ry="${f1(6 + mh * 0.2)}" fill="#8a2c3a"/>`;
    // Schweiß (o.dry = ohne Schweiß, für ruhige Bilder)
    if (!o.dry) [[-128, -118, 0.0], [134, -70, 0.45], [-120, 20, 0.7]].forEach(([dx, dy, p0]) => { const q = (lt * 0.95 + p0) % 1; g += `<g transform="translate(${dx} ${f1(dy + q * 130)}) scale(${(1 - 0.3 * q).toFixed(2)})" opacity="${(1 - q * q).toFixed(2)}"><path d="M 0 -26 C 13 -8 20 6 13 18 C 6 29 -6 29 -13 18 C -20 6 -13 -8 0 -26 Z" fill="#b6e2ff" ${S(3)}/></g>`; });
    // Haare: kurz, schwarz, Seiten ausrasiert (Schraffur), Strähnen mit Mondrand
    g += `<defs><clipPath id="nkHairClip"><path d="M -150 -52 C -168 -170 -92 -246 0 -248 C 92 -246 168 -170 150 -52 C 142 -92 134 -134 112 -156 C 72 -184 30 -180 0 -160 C -30 -180 -72 -184 -112 -156 C -134 -134 -142 -92 -150 -52 Z"/></clipPath></defs><path d="M -150 -52 C -168 -170 -92 -246 0 -248 C 92 -246 168 -170 150 -52 C 142 -92 134 -134 112 -156 C 72 -184 30 -180 0 -160 C -30 -180 -72 -184 -112 -156 C -134 -134 -142 -92 -150 -52 Z" fill="${C.hair}" ${S(7)}/><g clip-path="url(#nkHairClip)">`;
    for (let i = 0; i < 11; i++) { const x = -130 + i * 26, y = -190 - 30 * Math.sin((i / 10) * Math.PI); g += `<path d="M ${x} ${f1(y + 50)} Q ${f1(x + 6)} ${f1(y)} ${f1(x + 22)} ${f1(y - 42)}" stroke="#2c3252" stroke-width="4.5" fill="none" stroke-linecap="round" opacity="0.8"/>`; }
    g += `</g>`;
    g += `<path d="M -146 -50 C -156 -120 -130 -190 -70 -226" stroke="${C.rim}" stroke-width="5" fill="none" opacity="0.7" stroke-linecap="round"/><path d="M 146 -50 C 156 -120 130 -190 70 -226" stroke="${C.warm}" stroke-width="5" fill="none" opacity="0.6" stroke-linecap="round"/>`;
    g += `<path d="M -150 -52 L -142 30 L -128 -8 L -132 -70 Z M 150 -52 L 142 30 L 128 -8 L 132 -70 Z" fill="url(#nkH1)" opacity="0.7"/>`;
    return g + `</g>`;
  };

  // ---------- Yusuf klein, rennt von vorn auf die Kamera zu (Weitaufnahme) ----------
  // Ursprung = Mitte zwischen den Füßen, Höhe 182 Einheiten × k. o: x, y, k, ph
  NK.runner = (lt, t, o = {}) => {
    const k = o.k || 1.8, ph = lt * Math.PI * 2 * 1.45 + (o.ph || 0), bob = -7 * Math.abs(Math.sin(ph)), ink = C.ink, S = n => `stroke="${ink}" stroke-width="${n}" stroke-linejoin="round" stroke-linecap="round"`;
    let g = `<g transform="translate(${f(o.x || 540)} ${f(o.y || 1200)}) scale(${k})">`;
    g += `<ellipse cx="0" cy="2" rx="46" ry="9" fill="#02020a" opacity="0.55"/>`;
    const leg = sd => { const psi = ph + (sd > 0 ? Math.PI : 0), lift = Math.max(0, Math.sin(psi)); return [[sd * 14, -90 + bob], [sd * (19 + 7 * lift), -50 - 20 * lift + bob * 0.5], [sd * (17 + 4 * lift), -8 - 46 * lift]]; };
    [-1, 1].forEach(sd => { const L = leg(sd); g += TOON.limb(L, 19, 13, C.pants, ink, 3) + `<ellipse cx="${f(L[2][0])}" cy="${f(L[2][1] - 2)}" rx="13" ry="7" fill="#dfe4f5" ${S(3)}/>`; });
    // Tasche am Gurt mit zwei roten Handschuhen
    const sw1 = 14 * Math.sin(ph + 0.8);
    g += `<path d="M -30 ${f(-150 + bob)} L 40 ${f(-92 + bob)}" stroke="${ink}" stroke-width="9"/><path d="M -30 ${f(-150 + bob)} L 40 ${f(-92 + bob)}" stroke="#1b1e2c" stroke-width="5.5"/>`;
    g += `<g transform="translate(46 ${f(-84 + bob)}) rotate(${f(sw1)} 0 -12)"><rect x="-20" y="-14" width="40" height="28" rx="6" fill="#10121b" ${S(3)}/>` +
      [[-8, 1.4], [10, 2.1]].map(([dx, p]) => `<g transform="translate(${dx} 10) rotate(${f(16 * Math.sin(ph + p))})"><path d="M 0 0 L 0 14" stroke="#10121b" stroke-width="2"/><ellipse cx="0" cy="23" rx="10.5" ry="12" fill="${C.glove}" ${S(2.4)}/><path d="M -4 17 q 5 -3 9 1" stroke="${C.gloveHi}" stroke-width="2" fill="none"/></g>`).join('') + `</g>`;
    // Oberkörper
    g += `<path d="M -35 ${f(-154 + bob)} C -42 ${f(-128 + bob)} -32 ${f(-100 + bob)} -27 ${f(-88 + bob)} L 27 ${f(-88 + bob)} C 32 ${f(-100 + bob)} 42 ${f(-128 + bob)} 35 ${f(-154 + bob)} C 20 ${f(-164 + bob)} -20 ${f(-164 + bob)} -35 ${f(-154 + bob)} Z" fill="${C.hood}" ${S(3.5)}/>`;
    g += `<path d="M -35 ${f(-154 + bob)} C -42 ${f(-128 + bob)} -32 ${f(-100 + bob)} -27 ${f(-88 + bob)} L 0 ${f(-88 + bob)} L 0 ${f(-160 + bob)} Z" fill="url(#nkH1)" opacity="0.4"/><path d="M 0 ${f(-158 + bob)} V ${f(-88 + bob)}" stroke="${ink}" stroke-width="2.5"/>`;
    g += `<path d="M -30 ${f(-150 + bob)} L 40 ${f(-92 + bob)}" stroke="#1b1e2c" stroke-width="5.5"/>`;
    // Arme (angewinkelt, pumpend)
    [-1, 1].forEach(sd => { const psi = ph + (sd > 0 ? 0 : Math.PI), fy = -128 + 16 * Math.sin(psi) + bob; g += TOON.limb([[sd * 30, -148 + bob], [sd * (46 + 4 * Math.cos(psi)), -120 + 6 * Math.sin(psi) + bob], [sd * 33, fy]], 15, 12, C.hood, ink, 3) + `<circle cx="${f(sd * 33)}" cy="${f(fy)}" r="7.5" fill="${C.skin}" ${S(2.6)}/>`; });
    // Kopf: Hals, Gesicht mit großen Augen, kurzes Haar
    const hy = -172 + bob;
    g += `<rect x="-6" y="${f(hy + 12)}" width="12" height="6" fill="#5f3b26"/><circle cx="0" cy="${f(hy)}" r="16.5" fill="${C.skin}" ${S(3)}/><path d="M -15 ${f(hy - 4)} C -17 ${f(hy - 22)} 17 ${f(hy - 22)} 15 ${f(hy - 4)} C 11 ${f(hy - 11)} -11 ${f(hy - 11)} -15 ${f(hy - 4)} Z" fill="${C.hair}" ${S(3)}/>`;
    g += `<circle cx="0" cy="${f(hy)}" r="16.5" fill="url(#nkH1)" opacity="0.18"/><path d="M -15 ${f(hy - 4)} C -17 ${f(hy - 22)} -6 ${f(hy - 27)} 6 ${f(hy - 23)}" stroke="${C.rim}" stroke-width="2.6" fill="none" opacity="0.8"/>`;
    [-1, 1].forEach(sd => { g += `<ellipse cx="${sd * 7.2}" cy="${f(hy + 1)}" rx="4.6" ry="5.6" fill="#e6e9f3" ${S(1.6)}/><circle cx="${f(sd * 7.2 - 0.6)}" cy="${f(hy + 1.6)}" r="2.1" fill="#050409"/><path d="M ${sd * 3} ${f(hy - 7)} L ${sd * 12} ${f(hy - 9.5)}" stroke="${ink}" stroke-width="2.4" stroke-linecap="round"/>`; });
    g += `<ellipse cx="0" cy="${f(hy + 10.5)}" rx="4.4" ry="${f(3 + 1.5 * Math.abs(Math.sin(ph)))}" fill="#2a0a12" ${S(1.6)}/>`;
    return g + `</g>`;
  };

  // ---------- Kirchturm mit beleuchteter Uhr (Blick von der Straße steil nach oben) ----------
  // o: tick = Zeit im Bild, zu der der Minutenzeiger auf 00:01 springt (Standard 0,5), bell = Zeit des Glockenschlags (Standard 1,2), behind = SVG zwischen Mond und Turm (Nachtkrapp), crows = Krähenschwarm nach dem Schlag
  NK.tower = (lt, t, o = {}) => {
    const cxAt = y => 470 + (1900 - y) * 0.03, hw = y => 262 - (1900 - y) * 0.058, tk = o.tick === undefined ? 0.5 : o.tick, bt = o.bell === undefined ? 1.2 : o.bell;
    const mx = 810, my = 420, mr = 300, ink = C.ink, y0 = 1900, yB = 770, yS = 560, ccx = cxAt(1030), ccy = 1030, cr = 128;
    let s = NK.defs() + NK.sky(t, { mx, my, mr }) + (o.behind || '');
    // Turmschaft mit Quaderreihen, Schattenseite links schraffiert, Mondrand rechts
    const L = y => cxAt(y) - hw(y), R = y => cxAt(y) + hw(y);
    s += `<path d="M ${f(L(y0))} ${y0} L ${f(L(yB))} ${yB} L ${f(R(yB))} ${yB} L ${f(R(y0))} ${y0} Z" fill="#1c2553" stroke="${ink}" stroke-width="9" stroke-linejoin="round"/>`;
    s += `<path d="M ${f(L(y0))} ${y0} L ${f(L(yB))} ${yB} L ${f(cxAt(yB))} ${yB} L ${f(cxAt(y0))} ${y0} Z" fill="url(#nkH1)" opacity="0.5"/>`;
    for (let y = yB + 40, i = 0; y < y0; y += 66, i++) {
      s += `<path d="M ${f(L(y))} ${y} L ${f(R(y))} ${y}" stroke="#0a0e2b" stroke-width="3.2" opacity="0.85"/>`;
      for (let x = L(y) + (i % 2 ? 70 : 20); x < R(y); x += 118) s += `<path d="M ${f(x)} ${y} L ${f(x + 2)} ${y + 66}" stroke="#0a0e2b" stroke-width="2.6" opacity="0.7"/>`;
    }
    s += `<path d="M ${f(R(y0))} ${y0} L ${f(R(yB))} ${yB}" stroke="${C.rim}" stroke-width="6" opacity="0.75"/>`;
    // Spitzbogen-Schlitzfenster über der Uhr
    [-1, 1].forEach(sd => { const x = cxAt(880) + sd * 72; s += `<path d="M ${f(x - 20)} 930 L ${f(x - 20)} 830 Q ${f(x)} 790 ${f(x + 20)} 830 L ${f(x + 20)} 930 Z" fill="#05061a" stroke="${ink}" stroke-width="5"/><path d="M ${f(x - 12)} 922 L ${f(x - 12)} 836" stroke="#ffb24a" stroke-width="3" opacity="${sd > 0 ? 0.7 : 0.25}"/>`; });
    // Uhr: Schein, Ring, Zifferblatt, Striche, römische Ziffern, Zeiger
    const fl = 0.9 + 0.1 * Math.sin(t * 13) * Math.sin(t * 4.1);
    s += `<circle cx="${f(ccx)}" cy="${ccy}" r="${cr * 3}" fill="url(#nkLamp)" opacity="${(0.36 * fl).toFixed(2)}"/>`;
    s += `<circle cx="${f(ccx)}" cy="${ccy}" r="${cr + 20}" fill="${ink}"/><circle cx="${f(ccx)}" cy="${ccy}" r="${cr + 10}" fill="#2a335f"/><circle cx="${f(ccx)}" cy="${ccy}" r="${cr}" fill="#f3e4ab"/>`;
    s += `<circle cx="${f(ccx)}" cy="${ccy}" r="${cr}" fill="none" stroke="#c99a4a" stroke-width="10" opacity="0.5"/><path d="M ${f(ccx - cr * 0.8)} ${ccy + cr * 0.6} A ${cr} ${cr} 0 0 0 ${f(ccx + cr * 0.6)} ${ccy + cr * 0.8}" stroke="#a87a30" stroke-width="12" fill="none" opacity="0.35"/>`;
    for (let i = 0; i < 60; i++) { const a = i * Math.PI / 30, big = i % 5 === 0, r1 = cr - (big ? 22 : 12), r2 = cr - 5; s += `<path d="M ${f(ccx + Math.sin(a) * r1)} ${f(ccy - Math.cos(a) * r1)} L ${f(ccx + Math.sin(a) * r2)} ${f(ccy - Math.cos(a) * r2)}" stroke="${ink}" stroke-width="${big ? 5 : 2}"/>`; }
    [['XII', 0], ['III', 90], ['VI', 180], ['IX', 270]].forEach(([n, d]) => { const a = d * Math.PI / 180, r = cr - 48; s += txt(ccx + Math.sin(a) * r, ccy - Math.cos(a) * r, n, { size: n.length > 2 ? 24 : 28, family: 'LibreBaskerville', weight: 700, fill: '#1a1308', sw: 0 }); });
    const dtk = lt - tk, minA = lt < tk ? 0 : 6 + 3.2 * Math.exp(-dtk * 7) * Math.sin(dtk * 38), hr = 0.5;
    s += `<g transform="translate(${f(ccx + 4)} ${ccy + 5}) rotate(${f(hr)})" opacity="0.4"><path d="M 0 0 L -8 -16 L -6 -54 L 0 -80 L 6 -54 L 8 -16 Z" fill="#000"/></g>`;
    s += `<g transform="translate(${f(ccx + 4)} ${ccy + 5}) rotate(${f(minA)})" opacity="0.4"><path d="M 0 0 L -6 -14 L -4 -84 L 0 -112 L 4 -84 L 6 -14 Z" fill="#000"/></g>`;
    s += `<g transform="translate(${f(ccx)} ${ccy}) rotate(${f(hr)})"><path d="M 0 0 L -8 -16 L -6 -54 L 0 -80 L 6 -54 L 8 -16 Z" fill="${ink}"/></g>`;
    s += `<g transform="translate(${f(ccx)} ${ccy}) rotate(${f(minA)})"><path d="M 0 0 L -6 -14 L -4 -84 L 0 -112 L 4 -84 L 6 -14 Z" fill="${ink}"/></g><circle cx="${f(ccx)}" cy="${ccy}" r="9" fill="${ink}"/>`;
    // Glockenstube: Kasten mit zwei Spitzbogen-Öffnungen, Lamellen, schwingende Glocke
    const bw = hw(yB) + 20, bx = cxAt(yB);
    s += `<path d="M ${f(bx - bw)} ${yB} L ${f(bx - bw + 6)} ${yS} L ${f(bx + bw - 6)} ${yS} L ${f(bx + bw)} ${yB} Z" fill="#202a5c" stroke="${ink}" stroke-width="9" stroke-linejoin="round"/>`;
    s += `<path d="M ${f(bx - bw)} ${yB} L ${f(bx - bw + 6)} ${yS} L ${f(bx)} ${yS} L ${f(bx)} ${yB} Z" fill="url(#nkH1)" opacity="0.5"/><path d="M ${f(bx + bw)} ${yB} L ${f(bx + bw - 6)} ${yS}" stroke="${C.rim}" stroke-width="6" opacity="0.75"/>`;
    s += `<path d="M ${f(bx - bw - 10)} ${yB} L ${f(bx + bw + 10)} ${yB}" stroke="${ink}" stroke-width="14"/>`;
    const sinceBell = lt - bt, swing = sinceBell < 0 ? 0 : 17 * Math.exp(-sinceBell * 1.1) * Math.sin(sinceBell * 8.5);
    [-1, 1].forEach(sd => {
      const x = bx + sd * (bw * 0.46), w = 62;
      s += `<path d="M ${f(x - w)} ${yB - 12} L ${f(x - w)} ${yS + 80} Q ${f(x)} ${yS + 20} ${f(x + w)} ${yS + 80} L ${f(x + w)} ${yB - 12} Z" fill="#04051a" stroke="${ink}" stroke-width="6"/>`;
      for (let yy = yS + 110; yy < yB - 16; yy += 22) s += `<path d="M ${f(x - w + 5)} ${yy} L ${f(x + w - 5)} ${yy + 8}" stroke="#1b2556" stroke-width="4" opacity="0.9"/>`;
      if (sd < 0) s += `<g transform="translate(${f(x)} ${yS + 70}) rotate(${f(swing)})"><path d="M 0 0 L 0 18" stroke="#3a2c14" stroke-width="6"/><path d="M -30 112 C -30 80 -22 40 -8 22 L 8 22 C 22 40 30 80 30 112 Z" fill="#7a5a22" stroke="${ink}" stroke-width="5"/><path d="M -20 106 C -20 80 -14 50 -4 30" stroke="#ffd98a" stroke-width="5" fill="none" opacity="0.8"/><circle cx="0" cy="118" r="8" fill="#3a2c14"/></g>`;
    });
    // Turmhelm: steile Spitze (oben angeschnitten), Schindeln, Mondrand, kleine Gauben
    const sb = hw(yS) + 26, sx = cxAt(yS);
    s += `<path d="M ${f(sx - sb)} ${yS} L ${f(sx + 36)} -240 L ${f(sx + sb)} ${yS} Z" fill="#0a0d24" stroke="${ink}" stroke-width="9" stroke-linejoin="round"/>`;
    s += `<path d="M ${f(sx - sb)} ${yS} L ${f(sx + 36)} -240 L ${f(sx + 36)} ${yS} Z" fill="url(#nkH1)" opacity="0.5"/>`;
    for (let k = 1; k < 14; k++) { const yy = yS - k * 60, a = (yy + 240) / (yS + 240), x1 = sx + 36 - (36 + sb) * a, x2 = sx + 36 + (sb - 36) * a; s += `<path d="M ${f(x1)} ${yy} Q ${f((x1 + x2) / 2)} ${yy + 12} ${f(x2)} ${yy}" stroke="#26336f" stroke-width="3" fill="none" opacity="0.65"/>`; }
    s += `<path d="M ${f(sx + sb)} ${yS} L ${f(sx + 36)} -240" stroke="${C.rim}" stroke-width="6" opacity="0.8"/>`;
    s += `<path d="M ${f(sx - 44)} 330 L ${f(sx)} 262 L ${f(sx + 44)} 330 Z" fill="#12183c" stroke="${ink}" stroke-width="6"/><rect x="${f(sx - 18)}" y="298" width="36" height="32" fill="#ffb347" stroke="${ink}" stroke-width="4"/>`;
    // Krähen fliegen beim Glockenschlag auf
    if (o.crows !== false && sinceBell > 0) for (let i = 0; i < 12; i++) {
      const d0 = i * 0.07, q = sinceBell - d0; if (q < 0) continue;
      const ang = -Math.PI / 2 + (rnd(i, 80) - 0.5) * 2.4, sp = 260 + 220 * rnd(i, 81), x = bx + Math.cos(ang) * sp * q + (i % 2 ? 40 : -40), y = yS + 120 + Math.sin(ang) * sp * q - 40 * q * q, fp = Math.sin(q * 22 + i * 2), sz = 0.8 + 0.7 * rnd(i, 82);
      s += `<g transform="translate(${f(x)} ${f(y)}) scale(${sz.toFixed(2)})"><path d="M -24 4 Q -12 ${f(-20 * fp)} 0 0 Q 12 ${f(-20 * fp)} 24 4" stroke="${ink}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="0" cy="4" rx="7" ry="5" fill="${ink}"/></g>`;
    }
    // Vordergrund: Dächer, Laterne, Nebel
    s += `<path d="M -240 1930 L -240 1700 L 180 1540 L 520 1720 L 560 1930 Z" fill="#05071a" stroke="${ink}" stroke-width="8" stroke-linejoin="round"/><path d="M 180 1540 L 520 1720" stroke="${C.rim}" stroke-width="5" opacity="0.6"/>`;
    s += `<path d="M 600 1930 L 640 1760 L 940 1580 L 1320 1740 L 1320 1930 Z" fill="#05071a" stroke="${ink}" stroke-width="8" stroke-linejoin="round"/><path d="M 940 1580 L 1320 1740" stroke="${C.rim}" stroke-width="5" opacity="0.6"/><rect x="760" y="1700" width="46" height="62" fill="#ffb347" stroke="${ink}" stroke-width="5"/>`;
    s += `<circle cx="70" cy="1500" r="240" fill="url(#nkLamp)" opacity="${(0.5 * fl).toFixed(2)}"/><path d="M 70 1930 L 70 1540" stroke="${ink}" stroke-width="16"/><path d="M 38 1536 L 102 1536 L 92 1486 L 48 1486 Z" fill="#ffe7a8" stroke="${ink}" stroke-width="6"/>`;
    s += `<rect x="-300" y="1380" width="1700" height="420" fill="url(#nkFog)" opacity="0.6"/>`;
    return s;
  };

  // Tusche-Vignette für fx (Bildschirm-Koordinaten): Schraffur in den Bildecken, dunkelt den Rand wie ein Comic-Panel
  NK.vignette = (a = 0.65) => NK.defs() + `<defs><radialGradient id="nkVg" cx="0.5" cy="0.5" r="0.78"><stop offset="0.52" stop-color="#000"/><stop offset="1" stop-color="#fff"/></radialGradient><mask id="nkVm"><rect width="1080" height="1920" fill="url(#nkVg)"/></mask></defs>` +
    `<rect width="1080" height="1920" fill="url(#nkH2)" mask="url(#nkVm)" opacity="${a}"/>`;

  return NK;
})();
