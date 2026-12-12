// =====================================================================
//  Zeichenhelfer Teil 2 für „Yusuf und der Nachtkrapp“ (Vollbau, 2026-12-12), erweitert TOON.nk aus toon_nk.js.
//  Teil A (dunkel): hedge (Hecke mit roten Augen), feathers (fallende Federn), deadend (Sackgasse mit Schild und Wandlampe),
//    bag (Sporttasche mit Handschuhen, fällt und prallt ab), glint (Blitzstern), eyeClose (Augen-Nahaufnahme mit roter Spiegelung),
//    wingShadow (riesiger Flügelschatten), giantEyes (Re-Hook: riesige rote Augen über dem Dach).
//  Teil B (hell, grell, komisch – der Bruch bei 40 s): bdefs, ring (Boxring mit Sonnenstrahlen, Publikum, Seilen, Hängelampe),
//    gloves (Yusufs rote Handschuhe in Ego-Sicht), sillyRaven (der Nachtkrapp als Witzfigur), pow (Comic-Lautmalerei),
//    impact (Schlag-Bild), doorScene (Haustür), sackHang (Sack an der Lampe).
//  Reine SVG-Vektoren, kein fal.ai. Zeichenfläche 1080×1920, großzügig über den Rand zeichnen.
// =====================================================================
(() => {
  const NK = TOON.nk, f = TOON.f, C = NK.C, ink = C.ink;
  const c01 = x => Math.max(0, Math.min(1, x));
  const lp = (a, b, k) => a + (b - a) * k;
  const rnd = (i, k = 0) => { const s = Math.sin(i * 127.1 + k * 311.7 + 17.3) * 43758.5453; return s - Math.floor(s); };
  const S = n => `stroke="${ink}" stroke-width="${n}" stroke-linejoin="round" stroke-linecap="round"`;
  const pt = p => f(p[0]) + ' ' + f(p[1]);
  const bump = (q, up, down) => q < 0 ? 0 : q < up ? q / up : q < up + down ? 1 - (q - up) / down : 0;   // Beule 0..1..0
  NK.bump = bump;

  // ---------- eine Feder entlang +x (Länge L, Breite w) mit Kiel, Fahnen und Mondrand ----------
  const feather = (L, w, col = '#0b0a16', rim = 0.7) => {
    const vane = `M 0 0 C ${f(L * 0.22)} ${f(-w * 0.95)} ${f(L * 0.7)} ${f(-w * 0.85)} ${f(L)} 0 C ${f(L * 0.7)} ${f(w * 0.85)} ${f(L * 0.22)} ${f(w * 0.95)} 0 0 Z`;
    let g = `<path d="${vane}" fill="${col}" ${S(4)}/>`;
    for (let j = 1; j < 7; j++) { const x = L * j / 7.4, h = w * 0.72 * Math.sin(Math.PI * Math.pow(j / 7.4, 0.8)); g += `<path d="M ${f(x)} 0 L ${f(x + L * 0.07)} ${f(-h)} M ${f(x)} 0 L ${f(x + L * 0.07)} ${f(h)}" stroke="#1b2250" stroke-width="2.4" fill="none" stroke-linecap="round"/>`; }
    g += `<path d="M ${f(-L * 0.14)} 0 L ${f(L * 0.97)} 0" stroke="#4a58a0" stroke-width="3.4" fill="none" stroke-linecap="round"/>`;
    if (rim > 0) g += `<path d="M ${f(L * 0.12)} ${f(-w * 0.6)} C ${f(L * 0.32)} ${f(-w * 0.92)} ${f(L * 0.7)} ${f(-w * 0.82)} ${f(L * 0.96)} 0" stroke="${C.rim}" stroke-width="3" fill="none" opacity="${rim}" stroke-linecap="round"/>`;
    return g;
  };
  NK.feather = feather;

  // Fallende schwarze Federn (Bildkoordinaten). o: n, t0 (Beginn), x0/x1 (Streuung), y0/y1 (Start-/Endhöhe), fall (px/s), k (Maßstab), seed
  NK.feathers = (lt, t, o = {}) => {
    const n = o.n || 7, t0 = o.t0 || 0, x0 = o.x0 === undefined ? 80 : o.x0, x1 = o.x1 === undefined ? 1000 : o.x1, y0 = o.y0 === undefined ? -260 : o.y0, fall = o.fall || 560, k = o.k || 1, sd = o.seed || 1;
    let g = '';
    for (let i = 0; i < n; i++) {
      const q = lt - t0 - i * (o.gap === undefined ? 0.2 : o.gap) - rnd(i, sd) * 0.15; if (q < 0) continue;
      const y = y0 + q * fall * (0.8 + 0.4 * rnd(i, sd + 1)), x = lp(x0, x1, rnd(i, sd + 2)) + 80 * Math.sin(q * 2.1 + i * 1.9), rot = 80 + 60 * Math.sin(q * 2.5 + i * 1.3), sc = k * (0.75 + 0.85 * rnd(i, sd + 3));
      if (y > 2100) continue;
      g += `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${sc.toFixed(2)})">${feather(150, 34)}</g>`;
    }
    return g;
  };

  // ---------- Hecke (Nahaufnahme, nachts) mit roten Augenpaaren im Laub ----------
  // o: rustle (0..1 Stärke des Raschelns), eyes: [{ x, y, d, r, at }] (at = Zeit im Bild, ab der das Paar aufleuchtet und blinzelt), mx/my/mr (Mond), flicker (Laterne flackert)
  NK.hedge = (lt, t, o = {}) => {
    const amp = o.rustle === undefined ? 1 : o.rustle, eyes = o.eyes || [];
    let s = NK.defs() + NK.sky(t, { mx: o.mx === undefined ? 200 : o.mx, my: o.my === undefined ? 360 : o.my, mr: o.mr || 200 });
    // Hauswand und Dächer im Hintergrund
    s += `<path d="M -300 760 L -300 560 L 120 480 L 120 700 L 360 640 L 360 520 L 780 600 L 780 720 L 1400 660 L 1400 1500 L -300 1500 Z" fill="#0b1030" ${S(6)}/>`;
    s += `<path d="M -300 560 L 120 480 M 360 520 L 780 600" stroke="${C.rim}" stroke-width="4" opacity="0.5" fill="none"/>`;
    [[60, 820], [420, 800], [900, 840]].forEach(([wx, wy], i) => { const lit = i === 1; s += `<rect x="${wx}" y="${wy}" width="130" height="170" rx="6" fill="${lit ? '#ffb347' : '#070a1c'}" ${S(6)}/>` + (lit ? `<circle cx="${wx + 65}" cy="${wy + 85}" r="260" fill="url(#nkLamp)" opacity="0.4"/><path d="M ${wx + 65} ${wy} V ${wy + 170} M ${wx} ${wy + 85} H ${wx + 130}" stroke="${ink}" stroke-width="5"/>` : ''); });
    // Laterne rechts
    const fl = 0.88 + 0.12 * Math.sin(t * 17) * Math.sin(t * 5.3) + (o.flicker && Math.sin(t * 41) > 0.5 ? -0.35 : 0), lx = 880, ly = 380;
    s += `<path d="M ${lx} 1500 L ${lx} ${ly + 40}" stroke="${ink}" stroke-width="22"/><path d="M ${lx - 40} ${ly + 40} L ${lx + 40} ${ly + 40} L ${lx + 30} ${ly - 30} L ${lx - 30} ${ly - 30} Z" fill="#ffe7a8" ${S(8)}/>`;
    s += `<circle cx="${lx}" cy="${ly}" r="${f(420 * fl)}" fill="url(#nkLamp)" opacity="${(0.7 * fl).toFixed(2)}"/>`;
    // Hecke: Reihen von Laubklumpen, hinten dunkel, vorn heller, Mondrand oben
    const cols = ['#050b1c', '#08122a', '#0b1832', '#0e1d3c', '#122448', '#172c56'];
    const row = r => {
      let g = ''; const y = 820 + r * 150, n = 11;
      for (let i = 0; i < n; i++) {
        const rr = 88 + 30 * rnd(i, r), x = -90 + i * 124 + (r % 2 ? 60 : 0) + 24 * rnd(i, r + 9), near = 1 + (eyes.length ? Math.max(...eyes.map(e => 1 / (1 + Math.hypot(x - e.x, y - e.y) / 260))) * 1.4 : 0);
        const dx = amp * near * 7 * Math.sin(t * 21 + i * 1.7 + r), dy = amp * near * 5 * Math.sin(t * 17 + i * 2.3 + r * 3);
        g += `<circle cx="${f(x + dx)}" cy="${f(y + dy)}" r="${f(rr)}" fill="${cols[r]}" ${S(6)}/>`;
        g += `<path d="M ${f(x + dx - rr * 0.5)} ${f(y + dy + rr * 0.25)} q ${f(rr * 0.5)} ${f(-rr * 0.75)} ${f(rr)} 0 M ${f(x + dx - rr * 0.2)} ${f(y + dy + rr * 0.6)} q ${f(rr * 0.3)} ${f(-rr * 0.5)} ${f(rr * 0.6)} 0" stroke="#1d3a6c" stroke-width="3.4" fill="none" stroke-linecap="round" opacity="0.8"/>`;
        if (r <= 2) g += `<path d="M ${f(x + dx - rr * 0.78)} ${f(y + dy - rr * 0.55)} A ${f(rr)} ${f(rr)} 0 0 1 ${f(x + dx + rr * 0.55)} ${f(y + dy - rr * 0.82)}" stroke="${C.rim}" stroke-width="4" fill="none" opacity="0.6" stroke-linecap="round"/>`;
        g += `<circle cx="${f(x + dx)}" cy="${f(y + dy)}" r="${f(rr)}" fill="url(#nkH1)" opacity="${(0.34 - 0.04 * r).toFixed(2)}"/>`;
      }
      return g;
    };
    for (let r = 0; r < 4; r++) s += row(r);
    // dunkle Höhlung im Laub, darin die Augen
    eyes.forEach((e, i) => {
      const q = lt - e.at; if (q < 0) return;
      const a = c01(q / 0.18), cyc = (q * 0.62 + i * 0.37) % 1, bl = cyc > 0.9 ? 0.15 : 1, sc = 0.6 + 0.4 * c01(q / 0.5);
      s += `<ellipse cx="${e.x}" cy="${e.y}" rx="${f(e.d * 1.15 * sc)}" ry="${f(e.r * 4.6 * sc)}" fill="#02030a" opacity="${a.toFixed(2)}"/>` + NK.eyes(e.x, e.y, e.d, e.r, a, bl);
    });
    for (let r = 4; r < 6; r++) s += row(r);
    // Laternenlicht auf die rechte Hälfte der Hecke, Nebel
    s += `<ellipse cx="${lx - 60}" cy="1180" rx="520" ry="520" fill="url(#nkLamp)" opacity="${(0.38 * fl).toFixed(2)}"/>`;
    s += `<rect x="-300" y="1380" width="1700" height="420" fill="url(#nkFog)" opacity="0.5"/>`;
    return s + (o.front || '');
  };

  // ---------- Blitzstern (vier Spitzen), x/y = Mitte, r = Radius, q = 0..1 Verlauf ----------
  NK.glint = (x, y, r, q) => {
    if (q <= 0 || q >= 1) return '';
    const e = Math.sin(Math.PI * q), R = r * e, w = r * 0.12 * e;
    return `<path d="M ${f(x)} ${f(y - R)} L ${f(x + w)} ${f(y - w)} L ${f(x + R)} ${f(y)} L ${f(x + w)} ${f(y + w)} L ${f(x)} ${f(y + R)} L ${f(x - w)} ${f(y + w)} L ${f(x - R)} ${f(y)} L ${f(x - w)} ${f(y - w)} Z" fill="#fff" opacity="${(0.4 + 0.6 * e).toFixed(2)}"/>` +
      `<circle cx="${f(x)}" cy="${f(y)}" r="${f(R * 0.35)}" fill="#fff" opacity="${(0.5 * e).toFixed(2)}"/>`;
  };

  // ---------- Sporttasche mit zwei roten Handschuhen (gepflanztes Detail) ----------
  // o: x, y (Mitte der Tasche), k, rot, fall (Zeit im Bild, ab der sie fällt), ground (Boden-y), sway (Pendeln an der Hüfte)
  const gloveBox = (k = 1) => `<g transform="scale(${k})"><path d="M -22 -4 L 22 -4 L 19 -30 L -19 -30 Z" fill="#171821" ${S(4)}/>` +
    `<path d="M -30 -2 C -50 28 -44 74 -18 90 C 6 100 34 90 42 66 C 52 34 40 0 24 -4 Z" fill="${C.glove}" ${S(5)}/><ellipse cx="-27" cy="42" rx="15" ry="27" transform="rotate(-14 -27 42)" fill="#9c1020" ${S(4)}/>` +
    `<path d="M -11 12 C 6 3 24 9 31 25" stroke="${C.gloveHi}" stroke-width="5" fill="none" stroke-linecap="round" opacity="0.85"/></g>`;
  const glove = (k = 1) => (NK.item === 'boots' && NK.boot ? NK.boot(k) : gloveBox(k));   // NK.item = 'boots': Ringerstiefel statt Boxhandschuhe (Chupacabra-Video)
  NK.glove = glove;
  NK.bag = (lt, t, o = {}) => {
    const k = o.k || 1, tf = o.fall === undefined ? 1e9 : o.fall, x0 = o.x === undefined ? 700 : o.x, y0 = o.y === undefined ? 1500 : o.y, gy = o.ground === undefined ? 1700 : o.ground, G = 4300;
    let x = x0, y = y0, rot = o.rot || 0, landed = false, tl = 0;
    const q = lt - tf;
    if (q > 0) {
      const t1 = Math.sqrt(2 * (gy - y0) / G), v1 = G * t1;
      if (q < t1) { y = y0 + 0.5 * G * q * q; rot += 120 * q; x = x0 + 40 * q; }
      else {
        const q2 = q - t1, vb = 0.34 * v1, tb = 2 * vb / G; landed = true; tl = q - t1;
        const yb = q2 < tb ? vb * q2 - 0.5 * G * q2 * q2 : 0; y = gy - yb; rot += 120 * t1 + 40 * Math.min(q2, tb); x = x0 + 40 * t1 + 90 * Math.min(q2, tb);
        if (q2 > tb) { const q3 = q2 - tb, vb2 = 0.35 * vb, tb2 = 2 * vb2 / G; if (q3 < tb2) y = gy - (vb2 * q3 - 0.5 * G * q3 * q3); }
      }
    } else rot += (o.sway === false ? 0 : 11 * Math.sin(lt * 9 + 0.8));
    const sw1 = landed ? 8 * Math.exp(-tl * 4) * Math.sin(tl * 22) : 16 * Math.sin(lt * 9 + 1.5);
    let g = `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${k})">`;
    g += `<ellipse cx="0" cy="${f(gy - y + 150)}" rx="110" ry="16" fill="#02020a" opacity="${landed ? 0.5 : 0}"/>`;
    g += `<g transform="translate(-52 70) rotate(${f(sw1)})">${glove(1.15)}</g><g transform="translate(40 70) rotate(${f(-sw1 * 0.8)})">${glove(1.15)}</g>`;
    g += `<rect x="-96" y="-100" width="192" height="200" rx="34" fill="#10121b" ${S(6)}/><path d="M -84 -60 L 84 -60" stroke="#262a3c" stroke-width="6"/><rect x="-96" y="-100" width="192" height="200" rx="34" fill="url(#nkH1)" opacity="0.4"/>`;
    g += `<path d="M -90 -80 C -90 -96 -70 -96 -66 -96" stroke="${C.rim}" stroke-width="4" fill="none" opacity="0.5"/><rect x="-60" y="-118" width="120" height="30" rx="14" fill="none" ${S(6)}/><path d="M -20 -60 H 20" stroke="#cfd3e6" stroke-width="5" opacity="0.7"/>`;
    return g + `</g>`;
  };

  // ---------- Sackgasse: Backsteinwand mit blauem Schild, Wandlampe, Pflaster ----------
  // o: flicker (Lampe flackert), lamp (0..1 Helligkeit), front (SVG davor)
  NK.deadend = (lt, t, o = {}) => {
    let s = NK.defs();
    s += `<rect x="-500" y="-400" width="2100" height="2700" fill="#1a2250"/>`;
    for (let r = 0; r < 30; r++) {
      const y = -300 + r * 74; s += `<path d="M -500 ${y} H 1600" stroke="#0a0e2b" stroke-width="5" opacity="0.9"/>`;
      for (let x = -500 + (r % 2 ? 90 : 0); x < 1600; x += 180) s += `<path d="M ${x} ${y} V ${y + 74}" stroke="#0a0e2b" stroke-width="4" opacity="0.8"/>`;
      if (r % 3 === 0) for (let x = -440 + (r * 137) % 400; x < 1500; x += 430) s += `<rect x="${x}" y="${y + 6}" width="170" height="62" fill="#2a3677" opacity="0.5"/>`;
    }
    s += `<rect x="-500" y="-400" width="2100" height="2700" fill="url(#nkH1)" opacity="0.12"/>`;
    s += `<path d="M -500 -400 L 1100 -400 L -500 1100 Z" fill="#9db6ff" opacity="0.1"/>`;                       // Mondlicht von links oben
    // Sackgasse-Schild (Verkehrszeichen 357): blaues Quadrat, weißer Balken, roter Querbalken oben
    const sx = 210, sy = 560;
    s += `<path d="M ${sx} ${sy + 120} V 1700" stroke="${ink}" stroke-width="30"/><path d="M ${sx} ${sy + 120} V 1700" stroke="#79809e" stroke-width="16"/>`;
    s += `<rect x="${sx - 135}" y="${sy - 135}" width="270" height="270" rx="22" fill="#fff" ${S(8)}/><rect x="${sx - 118}" y="${sy - 118}" width="236" height="236" rx="12" fill="#1b4fb4"/>`;
    s += `<rect x="${sx - 21}" y="${sy - 70}" width="42" height="170" fill="#fff"/><rect x="${sx - 74}" y="${sy - 86}" width="148" height="34" fill="#d01a2c"/>`;
    s += `<path d="M ${sx - 125} ${sy - 112} L ${sx + 112} ${sy - 112}" stroke="${C.rim}" stroke-width="5" opacity="0.6"/>`;
    // Wandlampe rechts mit Lichtkegel
    const fl = 0.86 + 0.14 * Math.sin(t * 17) * Math.sin(t * 5.3) + (o.flicker && Math.sin(t * 41) > 0.5 ? -0.4 : 0), lx = 880, ly = 330, lamp = o.lamp === undefined ? 1 : o.lamp;
    s += `<path d="M ${lx} ${ly + 30} L ${lx - 330} 1500 L ${lx + 330} 1500 Z" fill="#ffb24a" opacity="${(0.12 * fl * lamp).toFixed(3)}"/>`;
    s += `<path d="M ${lx + 90} ${ly} L ${lx + 10} ${ly}" stroke="${ink}" stroke-width="14"/><path d="M ${lx - 44} ${ly - 20} L ${lx + 44} ${ly - 20} L ${lx + 32} ${ly + 56} L ${lx - 32} ${ly + 56} Z" fill="#ffe7a8" ${S(8)}/>`;
    s += `<circle cx="${lx}" cy="${ly + 20}" r="${f(460 * fl * lamp)}" fill="url(#nkLamp)" opacity="${(0.75 * fl).toFixed(2)}"/>`;
    // Pflaster mit Lichtpfütze
    s += `<path d="M -500 1560 L 1600 1560 L 1600 2300 L -500 2300 Z" fill="url(#nkRoad)"/><path d="M -500 1560 H 1600" stroke="${ink}" stroke-width="8"/>`;
    for (let r = 0; r < 7; r++) { const y = 1560 + r * 70 + r * r * 4; s += `<path d="M -500 ${y} H 1600" stroke="#2c3d86" stroke-width="3" opacity="0.5"/>`; for (let x = -500 + (r % 2) * 70; x < 1600; x += 140) s += `<path d="M ${x} ${y} L ${x - r * 10} ${y + 74 + r * 4}" stroke="#2c3d86" stroke-width="3" opacity="0.4"/>`; }
    s += `<ellipse cx="${lx - 120}" cy="1640" rx="520" ry="110" fill="url(#nkLamp)" opacity="${(0.5 * fl * lamp).toFixed(2)}"/>`;
    s += `<rect x="-500" y="1380" width="2100" height="320" fill="url(#nkFog)" opacity="0.4"/>`;
    return s + (o.front || '');
  };

  // ---------- Flügelschatten des Nachtkrapp auf der Wand (wächst von unten ins Bild) ----------
  // o: a (0..1 Wachstum), flap (Flügelschläge pro s), x, y
  NK.wingShadow = (lt, t, o = {}) => {
    const a = c01(o.a === undefined ? 1 : o.a), k = lp(0.5, 2.1, a), flap = Math.sin(lt * (o.flap || 1.2) * Math.PI * 2);
    return `<g opacity="${(0.55 + 0.4 * a).toFixed(2)}">` + NK.raven(lt, t, { x: o.x === undefined ? 540 : o.x, y: o.y === undefined ? 520 : o.y, k, wing: 0.15 + 0.35 * flap, eyes: 0, sack: false, rim: 0 }) + `</g>`;
  };

  // ---------- Yusufs Augen in Nahaufnahme (Höhepunkt): weit aufgerissen, rote Spiegelung, Lider schließen sich ----------
  // o: shut (0 offen .. 1 zu), red (0..1 rote Spiegelung), look = [dx, dy]
  NK.eyeClose = (lt, t, o = {}) => {
    const shut = c01(o.shut || 0), red = o.red === undefined ? 1 : o.red, lk = o.look || [-4, -6], tr = 3.2 * Math.sin(lt * 63), ty = 2.4 * Math.sin(lt * 71 + 1);
    let s = NK.defs() + `<rect x="-400" y="-400" width="1900" height="2700" fill="${C.skin}"/>`;
    s += `<rect x="-400" y="-400" width="1900" height="2700" fill="url(#nkH1)" opacity="0.22"/>`;
    s += `<rect x="-400" y="-400" width="560" height="2700" fill="url(#nkH2)" opacity="0.26"/>`;                          // Schattenseite links
    s += `<path d="M 470 560 C 440 800 470 1020 430 1180 L 650 1180 C 610 1020 640 800 610 560 Z" fill="${C.skinSh}" opacity="0.5"/>`;   // Nasenrücken
    s += `<rect x="760" y="-400" width="900" height="2700" fill="#ff9a30" opacity="0.07"/>`;                                // Laternenlicht rechts
    const eye = (cx, sd) => {
      const w = 205, h = 118, top = lp(-h * 1.42, h * 0.1, shut), id = 'nkEc' + (sd < 0 ? 'L' : 'R');
      const lens = `M ${-w} 0 C ${-w * 0.5} ${f(top)} ${w * 0.5} ${f(top)} ${w} 0 C ${w * 0.55} ${f(h * 1.05 * (1 - 0.8 * shut))} ${-w * 0.55} ${f(h * 1.05 * (1 - 0.8 * shut))} ${-w} 0 Z`;
      const px = lk[0] + 12 * Math.sin(lt * 5.3), py = lk[1] + 8 * Math.sin(lt * 4.1 + 1);
      let g = `<defs><clipPath id="${id}"><path d="${lens}"/></clipPath></defs><g transform="translate(${f(cx + tr)} ${f(1010 + ty)})">`;
      g += `<path d="${lens}" fill="#e6e9f3"/><g clip-path="url(#${id})">`;
      g += `<circle cx="${f(px)}" cy="${f(py)}" r="84" fill="#2b1b12"/><circle cx="${f(px)}" cy="${f(py)}" r="${f(36 + 8 * (1 - red))}" fill="#050409"/>`;
      g += `<circle cx="${f(px - 26)}" cy="${f(py - 30)}" r="15" fill="#fff" opacity="0.95"/>`;
      if (red > 0) g += `<circle cx="${f(px + 22)}" cy="${f(py + 14)}" r="${f(40 * red)}" fill="url(#nkEye)"/><ellipse cx="${f(px + 18)}" cy="${f(py + 10)}" rx="${f(16 * red)}" ry="${f(9 * red)}" fill="#ff2b2b" opacity="0.95"/><ellipse cx="${f(px + 18)}" cy="${f(py + 10)}" rx="${f(6 * red)}" ry="${f(3.4 * red)}" fill="#ffd8cf"/>` +
        `<ellipse cx="${f(px - 30)}" cy="${f(py + 40)}" rx="${f(11 * red)}" ry="${f(6 * red)}" fill="#ff2b2b" opacity="0.8"/>`;
      g += `<path d="${lens}" fill="url(#nkH1)" opacity="0.16"/></g>`;
      g += `<path d="${lens}" fill="none" ${S(11)}/>`;
      g += `<path d="M ${-w - 14} -4 C ${-w * 0.6} ${f(top * 1.12 - 14)} ${w * 0.6} ${f(top * 1.12 - 14)} ${w + 14} -4" stroke="${ink}" stroke-width="12" fill="none" stroke-linecap="round" opacity="${(0.6 + 0.4 * shut).toFixed(2)}"/>`;   // Lidrand dick
      g += `<path d="M ${-w * 0.8} ${f(top * 1.3 - 40)} C ${-w * 0.3} ${f(top * 1.45 - 60)} ${w * 0.4} ${f(top * 1.45 - 60)} ${w * 0.85} ${f(top * 1.25 - 36)}" stroke="${C.skinSh}" stroke-width="9" fill="none" stroke-linecap="round" opacity="0.8"/>`;   // Lidfalte
      g += `<path d="M ${-w * 0.7} ${f(h * 0.7 * (1 - 0.8 * shut) + 14)} Q 0 ${f(h * 1.3 * (1 - 0.8 * shut) + 24)} ${w * 0.7} ${f(h * 0.7 * (1 - 0.8 * shut) + 14)}" stroke="${C.skinSh}" stroke-width="7" fill="none" stroke-linecap="round" opacity="0.8"/>`;   // Tränensack
      // Braue: hoch und zusammengezogen
      g += TOON.limb([[sd * w * 1.15, -h * 1.7], [sd * w * 0.35, -h * 2.4], [-sd * w * 0.5, -h * 3.0]], 40, 78, C.hair, ink, 5) + `</g>`;
      return g;
    };
    s += eye(300, -1) + eye(780, 1);
    // Schweißperlen
    [[150, 640, 0.0], [930, 700, 0.4], [560, 520, 0.7], [880, 1320, 0.2]].forEach(([x, y, p0]) => { const q = (lt * 0.7 + p0) % 1; s += `<g transform="translate(${x} ${f(y + q * 200)}) scale(${(1.4 - 0.4 * q).toFixed(2)})" opacity="${(1 - q * q).toFixed(2)}"><path d="M 0 -20 C 14 -2 16 12 0 16 C -16 12 -14 -2 0 -20 Z" fill="#cfe6ff" ${S(3)}/><path d="M -5 -2 C -7 5 -4 9 0 10" stroke="#fff" stroke-width="3" fill="none"/></g>`; });
    return s + (o.front || '');
  };

  // ---------- Re-Hook: riesige rote Augen über dem Dach (Nacht, Yusufs Haus unten warm) ----------
  // o: open (0..1 Augen offen), x/y (Mitte der Augen), k (Größe), mx/my/mr (Mond)
  NK.giantEyes = (lt, t, o = {}) => {
    const op = c01(o.open === undefined ? 1 : o.open), cx = o.x === undefined ? 540 : o.x, cy = o.y === undefined ? 520 : o.y, k = o.k || 1;
    let s = NK.defs() + NK.sky(t, { mx: o.mx === undefined ? 540 : o.mx, my: o.my === undefined ? 520 : o.my, mr: o.mr || 300 });
    // riesiger Schatten schiebt sich vor den Mond: Kopf des nächsten Nachtkrapp, Federkamm, Schnabel oben angeschnitten
    s += `<g transform="translate(${cx} ${cy}) scale(${k})"><path d="M -620 -600 C -640 -200 -560 160 -380 330 C -200 480 200 480 380 330 C 560 160 640 -200 620 -600 Z" fill="#05050c" ${S(10)}/>`;
    for (let i = 0; i < 9; i++) { const x = -520 + i * 130; s += `<path d="M ${x} -600 L ${x + 40} -690 L ${x + 90} -600" fill="#05050c" ${S(8)}/>`; }
    s += `<path d="M -620 -600 C -640 -200 -560 160 -380 330" stroke="${C.rim}" stroke-width="7" fill="none" opacity="0.45"/><path d="M 620 -600 C 640 -200 560 160 380 330" stroke="${C.rim}" stroke-width="7" fill="none" opacity="0.3"/>`;
    s += `<path d="M -90 120 C -60 260 -20 360 0 430 C 20 360 60 260 90 120 Z" fill="#0f0d19" ${S(8)}/></g>`;
    [-1, 1].forEach(sd => {
      const ex = cx + sd * 250 * k, ey = cy - 20 * k, w = 190 * k, h = 78 * k * (0.12 + 0.88 * op), fl = 0.9 + 0.1 * Math.sin(t * 19);
      s += `<circle cx="${f(ex)}" cy="${f(ey)}" r="${f(440 * k * op)}" fill="url(#nkEye)" opacity="${(0.9 * fl * op).toFixed(2)}"/>`;
      s += `<g transform="translate(${f(ex)} ${f(ey)}) rotate(${-sd * 15})"><path d="M ${-w} 0 Q 0 ${f(-h * 1.7)} ${w} ${f(-h * 0.2)} Q 0 ${f(h * 1.15)} ${-w} 0 Z" fill="#ff2b2b" ${S(8)} opacity="${(0.25 + 0.75 * op).toFixed(2)}"/>` +
        `<ellipse cx="0" cy="${f(-h * 0.1)}" rx="${f(w * 0.56)}" ry="${f(h * 0.62)}" fill="#ff8a70" opacity="${op.toFixed(2)}"/><ellipse cx="0" cy="${f(-h * 0.1)}" rx="${f(w * 0.28)}" ry="${f(h * 0.42)}" fill="#ffe8de" opacity="${op.toFixed(2)}"/>` +
        `<ellipse cx="${f(sd * 6 * k)}" cy="${f(-h * 0.1)}" rx="${f(w * 0.08)}" ry="${f(h * 0.8)}" fill="${ink}" opacity="${op.toFixed(2)}"/></g>`;
      s += `<path d="M ${f(ex + sd * 20 * k)} ${f(ey - 130 * k)} L ${f(ex + sd * 290 * k)} ${f(ey - 200 * k)} L ${f(ex + sd * 260 * k)} ${f(ey - 90 * k)} L ${f(ex - sd * 120 * k)} ${f(ey - 70 * k)} Z" fill="${ink}"/>`;   // schwere Braue
    });
    return s + (o.front || '');
  };
})();
