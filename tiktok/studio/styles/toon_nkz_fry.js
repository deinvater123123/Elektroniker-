// Zeichenhelfer für das Airfryer-Ende des Chupacabra-Videos (Wunsch des Nutzers 2026-12-15): Airfryer, Papptelle mit dem frittierten Gericht, Feuertonne und freundliche Menschen
// an der Feuertonne (Obdachlose, würdevoll gezeichnet). Reine SVG-Vektoren, kein fal.ai, keine Marken oder Logos. Geladen nach toon_nk9.js (alphabetisch).
//   NK.fry(lt, t, o)       Airfryer von vorn. Ursprung = Mitte der Standfläche, Höhe ≈ 400 × k, Breite ≈ 350 × k.
//                          o: x, y, k, rot, open (0..1 Korb herausgezogen), part ('all' | 'back' | 'front': 'back' = Gerät, Fach und Korbinneres, 'front' = Korbblende, Griff, Dampf;
//                          dazwischen kann man etwas „in den Korb“ zeichnen), glow (0..1 orangefarbener Schein), steam (0..1 Dampf), press (0..1 Startknopf leuchtet),
//                          shake (0..1 Zittern), disp { temp, time, lit }, cable { end: [dx, dy] } (Kabel mit weißem Stecker, Ende in Gerätekoordinaten), ding (0..1 Aufblitzen der Anzeige)
//   NK.fryClip(id, x0, y0, x1, y1)   <defs> mit einem clipPath (Rechteck in Bildkoordinaten); Inhalt mit <g clip-path="url(#id)"> beschneiden (Monster verschwindet im Korb)
//   NK.plate(lt, t, o)     Papptelle (Stapel) mit goldbraunen, knusprigen Stücken. o: x, y, k, rot, n (Teller im Stapel), food (0..1), steam (0..1)
//   NK.barrel(lt, t, o)    Feuertonne mit Flammen, Funken und warmem Schein. Ursprung = Mitte des Bodens, Höhe ≈ 190 × k. o: x, y, k, glow (0..1)
//   NK.person(lt, t, o)    freundlicher Mensch als Halbfigur von vorn (Ursprung = Kopfmitte, Kopfbreite ≈ 116 × k). o: x, y, k, skin, coat, hat ('beanie' | 'cap' | 'shawl' | 'none'),
//                          hatCol, hair, beard (true), glasses (true), scarf (Farbe), mood ('calm' | 'smile' | 'laugh'), thumb (0..1 Daumen hoch), plate (0..1 Teller in der Hand), look [dx, dy], fire (0..1 Feuerschein von unten)
(() => {
  const NK = TOON.nk, f = TOON.f, C = NK.C, ink = C.ink;
  const c01 = x => Math.max(0, Math.min(1, x)), lp = (a, b, k) => a + (b - a) * k;
  const S = n => `stroke="${ink}" stroke-width="${n}" stroke-linejoin="round" stroke-linecap="round"`;
  const rr = (x, y, w, h, r, fill, sw = 7, extra = '') => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${r}" fill="${fill}" ${S(sw)} ${extra}/>`;

  // ---------- Airfryer ----------
  NK.fry = (lt, t, o = {}) => {
    const k = o.k || 1, op = c01(o.open || 0), part = o.part || 'all', glow = c01(o.glow || 0), steam = c01(o.steam || 0), press = c01(o.press || 0), ding = c01(o.ding || 0);
    const sh = o.shake || 0, sx = sh * 6 * Math.sin(lt * 71), sy = sh * 4 * Math.sin(lt * 83 + 1), disp = Object.assign({ temp: '200', time: '12:00', lit: 1 }, o.disp || {});
    const BODY = '#b3bee3', PANEL = '#14172b', FACE = '#8f9bcc', HANDLE = '#0d0f1f';
    const back = part === 'all' || part === 'back', front = part === 'all' || part === 'front';
    let g = `<g transform="translate(${f((o.x === undefined ? 540 : o.x) + sx)} ${f((o.y === undefined ? 1300 : o.y) + sy)}) rotate(${o.rot || 0}) scale(${k})">`;
    if (back) {
      if (glow > 0) g += `<ellipse cx="0" cy="-190" rx="470" ry="440" fill="url(#nkLamp)" opacity="${(0.7 * glow).toFixed(2)}"/>`;
      g += `<ellipse cx="0" cy="6" rx="230" ry="26" fill="#02020a" opacity="0.6"/>`;
      if (glow > 0) g += `<ellipse cx="0" cy="10" rx="${f(180 + 140 * glow)}" ry="${f(20 + 24 * glow)}" fill="#ff9b3d" opacity="${(0.38 * glow).toFixed(2)}"/>`;
      // Kabel mit Stecker (hinten rechts heraus, hängt oder liegt)
      if (o.cable) {
        const e = o.cable.end || [300, -6], sw = (o.cable.sway || 0) * Math.sin(lt * 2.4), ex = e[0] + sw, ey = e[1];
        const d = `M 170 -90 C ${f(170 + 70)} -90 ${f(ex - 30)} ${f(ey - 130)} ${f(ex)} ${f(ey - 24)}`;
        g += `<path d="${d}" stroke="${ink}" stroke-width="22" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#2d3566" stroke-width="10" fill="none" stroke-linecap="round"/>`;
        g += `<g transform="translate(${f(ex)} ${f(ey)}) rotate(${f(sw * 0.15)})"><rect x="-19" y="-30" width="38" height="52" rx="9" fill="#f1f3fb" ${S(6)}/><path d="M -9 22 V 46 M 9 22 V 46" stroke="${ink}" stroke-width="8" stroke-linecap="round"/><path d="M -10 -20 V 8" stroke="#9aa3c8" stroke-width="5" stroke-linecap="round"/></g>`;
      }
      // Gehäuse
      g += `<path d="M -176 0 L -176 -318 Q -176 -402 -92 -402 L 92 -402 Q 176 -402 176 -318 L 176 0 Z" fill="${BODY}" ${S(8)}/>`;
      g += `<path d="M -176 0 L -176 -318 Q -176 -402 -92 -402 L 0 -402 L 0 0 Z" fill="url(#nkH1)" opacity="0.26"/>`;
      g += `<path d="M -176 -300 Q -176 -402 -92 -402" stroke="${C.rim}" stroke-width="6" fill="none" opacity="0.8" stroke-linecap="round"/><path d="M 176 -300 Q 176 -402 92 -402" stroke="${C.warm}" stroke-width="6" fill="none" opacity="${(0.5 + 0.4 * glow).toFixed(2)}" stroke-linecap="round"/>`;
      // Bedienfeld: Anzeige, Tasten, Startknopf
      g += `<path d="M -176 -318 Q -176 -402 -92 -402 L 92 -402 Q 176 -402 176 -318 L 176 -296 L -176 -296 Z" fill="${PANEL}" ${S(7)}/>`;
      g += rr(-150, -384, 196, 64, 12, '#04050c', 5);
      const li = c01(disp.lit) * (0.9 + 0.1 * Math.sin(lt * 40));
      g += `<g opacity="${li.toFixed(2)}" font-family="Montserrat, 'Arial Black', sans-serif" font-weight="900" font-size="34"><text x="-138" y="-340" fill="none" stroke="#ff7a1a" stroke-width="7" opacity="0.4">${disp.temp}°</text><text x="-138" y="-340" fill="#ffb061">${disp.temp}°</text>` +
        `<text x="-34" y="-340" fill="none" stroke="#ff7a1a" stroke-width="7" opacity="0.4">${disp.time}</text><text x="-34" y="-340" fill="#ffb061">${disp.time}</text></g>`;
      if (ding > 0) g += rr(-150, -384, 196, 64, 12, '#fff6d0', 0, `opacity="${(0.85 * ding).toFixed(2)}"`);
      [[70, -366], [70, -340]].forEach(([x, y]) => { g += `<circle cx="${x}" cy="${y}" r="9" fill="#2b3052" ${S(3.5)}/>`; });
      g += `<circle cx="132" cy="-352" r="26" fill="#242949" ${S(6)}/><circle cx="132" cy="-352" r="15" fill="${press > 0.05 ? '#ff8a1f' : '#3a4170'}" ${S(4)}/>`;
      if (press > 0.05) g += `<circle cx="132" cy="-352" r="46" fill="url(#nkLamp)" opacity="${(0.9 * press).toFixed(2)}"/>`;
      // Fach: dunkle Öffnung hinter dem Korb
      g += rr(-150, -290, 300, 268, 12, '#05060f', 6);
      if (op > 0.02) {
        const ry = 12 + 36 * op, cy = -238;
        g += `<ellipse cx="0" cy="${f(cy)}" rx="140" ry="${f(ry)}" fill="#0b0d1c" ${S(5)}/><ellipse cx="0" cy="${f(cy + 4)}" rx="122" ry="${f(Math.max(4, ry - 12))}" fill="#02030a"/>`;
        for (let i = -4; i <= 4; i++) g += `<path d="M ${i * 28} ${f(cy - ry * 0.7)} L ${i * 28} ${f(cy + ry * 0.7)}" stroke="#2a3052" stroke-width="3" opacity="0.7"/>`;
        if (glow > 0) g += `<ellipse cx="0" cy="${f(cy)}" rx="120" ry="${f(Math.max(3, ry - 10))}" fill="#ff8a1f" opacity="${(0.25 * glow).toFixed(2)}"/>`;
      }
    }
    if (front) {
      // Korbblende mit Griff (gleitet beim Öffnen nach vorn und unten)
      const oy = 122 * op, sc = 1 + 0.2 * op;
      g += `<g transform="translate(0 ${f(oy + 20 * (sc - 1))}) scale(${sc.toFixed(3)})">`;
      g += rr(-150, -290, 300, 268, 14, FACE, 7);
      g += `<path d="M -150 -290 L 0 -290 L 0 -22 L -150 -22 Z" fill="url(#nkH1)" opacity="0.28"/>`;
      g += `<path d="M -136 -276 L 136 -276" stroke="${C.rim}" stroke-width="4" opacity="0.7" stroke-linecap="round"/>`;
      for (let i = 0; i < 5; i++) g += `<path d="M ${-92 + i * 46} -64 L ${-76 + i * 46} -64" stroke="${ink}" stroke-width="7" stroke-linecap="round" opacity="0.75"/>`;
      g += rr(-98, -318, 196, 40, 16, HANDLE, 7) + `<path d="M -84 -306 L 84 -306" stroke="#4b5588" stroke-width="4" opacity="0.8" stroke-linecap="round"/>`;
      if (glow > 0 && op < 0.1) g += `<path d="M -150 -290 L 150 -290 L 150 -22 L -150 -22 Z" stroke="#ff9b3d" stroke-width="6" fill="none" opacity="${(0.85 * glow).toFixed(2)}"/>` + `<path d="M -150 -290 L 150 -290" stroke="#ffe3a0" stroke-width="3" opacity="${(0.9 * glow).toFixed(2)}"/>`;
      g += `</g>`;
      // Dampf
      if (steam > 0) for (let i = 0; i < 9; i++) {
        const ph = (lt * 0.75 + i * 0.311) % 1, x0 = -150 + i * 38 + 16 * Math.sin(lt * 2.6 + i * 1.7), y0 = -400 - ph * (260 + 40 * (i % 3)), r = 20 + 46 * ph;
        { const a = (0.2 * steam * Math.sin(Math.PI * ph)).toFixed(3); g += `<circle cx="${f(x0)}" cy="${f(y0)}" r="${f(r)}" fill="#eef2ff" opacity="${a}"/><circle cx="${f(x0 + r * 0.35)}" cy="${f(y0 - r * 0.3)}" r="${f(r * 0.7)}" fill="#eef2ff" opacity="${a}"/>`; }
      }
    }
    return g + `</g>`;
  };

  // ---------- Faust und Arm ----------
  // NK.fist(x, y, sc, rot, o): Faust mit Handgelenk. o.band (true = weißes Handgelenkband mit rotem Streifen wie bei Akh Ahmed), o.skin
  NK.fist = (x, y, sc = 1, rot = 0, o = {}) => {
    const skin = o.skin || C.skin, sh = o.skinSh || C.skinSh;
    return `<g transform="translate(${f(x)} ${f(y)}) rotate(${rot}) scale(${sc})"><rect x="-20" y="14" width="40" height="44" rx="8" fill="${o.band === false ? skin : '#f1efe6'}" ${S(5)}/>` + (o.band === false ? '' : `<path d="M -20 42 H 20" stroke="#d01a2c" stroke-width="7"/>`) +
      `<rect x="-34" y="-40" width="68" height="62" rx="20" fill="${skin}" ${S(6)}/><path d="M -22 -24 H 22 M -22 -8 H 22 M -22 8 H 20" stroke="${sh}" stroke-width="3.6" stroke-linecap="round" opacity="0.8"/><rect x="-44" y="-18" width="22" height="46" rx="11" fill="${skin}" ${S(5)} transform="rotate(-14 -33 5)"/></g>`;
  };
  // NK.armHold(lt, t, o): Arm von einem Punkt (meist am Bildrand) bis zur Faust. o: from [x, y], to [x, y], w (Dicke), sleeve (Farbe), bare (true = Ringerfaust mit Band), bend (Ausbuchtung)
  NK.armHold = (lt, t, o = {}) => {
    const a = o.from || [300, 1960], b = o.to || [620, 1000], w = o.w || 92, sl = o.sleeve || C.hood, bend = o.bend === undefined ? 40 : o.bend;
    const mid = [lp(a[0], b[0], 0.5) - bend, lp(a[1], b[1], 0.5) + bend * 0.5], ang = Math.atan2(b[0] - mid[0], mid[1] - b[1]) * 180 / Math.PI;
    return TOON.limb([a, mid, [b[0], b[1] + 24]], w, w * 0.66, sl, ink, 6) + TOON.limb([a, mid, [b[0], b[1] + 24]], w * 0.3, w * 0.2, C.hoodSh, null, 0).replace('<path ', '<path opacity="0.5" ') + NK.fist(b[0], b[1], (o.sc || 1) * w / 92, o.rot === undefined ? ang * 0.4 : o.rot, { band: o.band, skin: o.skin });
  };
  NK.fryClip = (id, x0, y0, x1, y1) => `<defs><clipPath id="${id}"><rect x="${f(x0)}" y="${f(y0)}" width="${f(x1 - x0)}" height="${f(y1 - y0)}"/></clipPath></defs>`;

  // ---------- Papptelle mit dem goldbraunen Gericht ----------
  NK.plate = (lt, t, o = {}) => {
    const k = o.k || 1, n = o.n === undefined ? 1 : o.n, food = c01(o.food === undefined ? 1 : o.food), steam = c01(o.steam || 0);
    let g = `<g transform="translate(${f(o.x === undefined ? 540 : o.x)} ${f(o.y === undefined ? 1300 : o.y)}) rotate(${o.rot || 0}) scale(${k})">`;
    for (let i = n - 1; i >= 0; i--) {
      const y = -i * 8;
      g += `<ellipse cx="0" cy="${y + 6}" rx="132" ry="36" fill="#02020a" opacity="0.4"/><ellipse cx="0" cy="${y}" rx="130" ry="34" fill="#eef0fa" ${S(6)}/><ellipse cx="0" cy="${y - 2}" rx="94" ry="22" fill="#d6dcf0" ${S(3.5)}/>`;
      if (i === 0) g += `<path d="M -130 0 C -120 -22 120 -22 130 0" stroke="${C.rim}" stroke-width="4" fill="none" opacity="0.7"/>`;
    }
    const top = -(n - 1) * 8;
    if (food > 0.01) {
      const bits = [[-52, -4, 34, 20, -18], [-6, -12, 40, 22, 8], [44, -2, 36, 20, 24], [-22, 6, 30, 17, 14], [24, 8, 30, 16, -12]];
      bits.forEach(([x, y, rx, ry, rot], i) => {
        const a = c01(food * 5 - i * 0.7);
        if (a <= 0) return;
        g += `<g transform="translate(${x} ${f(top + y - 6 * a)}) rotate(${rot}) scale(${a.toFixed(2)})"><ellipse cx="0" cy="0" rx="${rx}" ry="${ry}" fill="#c9862a" ${S(4.5)}/><ellipse cx="-6" cy="-5" rx="${f(rx * 0.55)}" ry="${f(ry * 0.4)}" fill="#f2c25a" opacity="0.9"/>` +
          `<circle cx="${f(rx * 0.35)}" cy="2" r="2.6" fill="#7a4a14"/><circle cx="${f(-rx * 0.4)}" cy="5" r="2.2" fill="#7a4a14"/><circle cx="4" cy="-3" r="2" fill="#7a4a14"/></g>`;
      });
    }
    if (steam > 0) for (let i = 0; i < 4; i++) {
      const ph = (lt * 0.8 + i * 0.27) % 1;
      g += `<circle cx="${f(-50 + i * 34 + 8 * Math.sin(lt * 3 + i))}" cy="${f(top - 20 - ph * 110)}" r="${f(14 + 26 * ph)}" fill="#eef2ff" opacity="${(0.4 * steam * Math.sin(Math.PI * ph)).toFixed(3)}"/>`;
    }
    return g + `</g>`;
  };

  // ---------- Feuertonne ----------
  NK.barrel = (lt, t, o = {}) => {
    const k = o.k || 1, glow = c01(o.glow === undefined ? 1 : o.glow), fl = 0.88 + 0.12 * Math.sin(lt * 17) * Math.sin(lt * 5.3);
    let g = `<g transform="translate(${f(o.x === undefined ? 540 : o.x)} ${f(o.y === undefined ? 1300 : o.y)}) scale(${k})">`;
    g += `<circle cx="0" cy="-200" r="${f(560 * fl)}" fill="url(#nkLamp)" opacity="${(0.8 * glow).toFixed(2)}"/><ellipse cx="0" cy="4" rx="120" ry="18" fill="#02020a" opacity="0.5"/>`;
    g += `<path d="M -84 0 L -92 -176 L 92 -176 L 84 0 Q 0 22 -84 0 Z" fill="#2b3150" ${S(7)}/><path d="M -84 0 L -92 -176 L 0 -176 L 0 14 Q -40 12 -84 0 Z" fill="url(#nkH1)" opacity="0.35"/>`;
    [-120, -56].forEach(y => { g += `<path d="M ${y === -120 ? -90 : -86} ${y} Q 0 ${y + 16} ${y === -120 ? 90 : 86} ${y}" stroke="${ink}" stroke-width="7" fill="none"/>`; });
    g += `<path d="M -92 -176 L -84 0" stroke="${C.rim}" stroke-width="4" opacity="0.6"/><path d="M 92 -176 L 84 0" stroke="#ff9b3d" stroke-width="5" opacity="0.8"/>`;
    g += `<ellipse cx="0" cy="-176" rx="92" ry="22" fill="#14172b" ${S(7)}/><ellipse cx="0" cy="-176" rx="76" ry="15" fill="#ff8a1f" opacity="${(0.9 * fl).toFixed(2)}"/>`;
    for (let i = 0; i < 6; i++) {
      const x = -58 + i * 23, hh = 70 + 46 * Math.abs(Math.sin(lt * (6 + i * 1.3) + i)) + (i === 2 || i === 3 ? 40 : 0), sway = 9 * Math.sin(lt * (8 + i) + i * 2);
      g += `<path d="M ${x - 15} -176 Q ${x - 18 + sway * 0.4} ${f(-176 - hh * 0.5)} ${f(x + sway)} ${f(-176 - hh)} Q ${x + 18 + sway * 0.4} ${f(-176 - hh * 0.5)} ${x + 15} -176 Z" fill="#ff7a1a" opacity="0.92"/>` +
        `<path d="M ${x - 8} -176 Q ${x - 9 + sway * 0.3} ${f(-176 - hh * 0.4)} ${f(x + sway * 0.8)} ${f(-176 - hh * 0.66)} Q ${x + 9 + sway * 0.3} ${f(-176 - hh * 0.4)} ${x + 8} -176 Z" fill="#ffd45a"/>`;
    }
    for (let i = 0; i < 7; i++) { const ph = (lt * 0.7 + i * 0.19) % 1; g += `<circle cx="${f(-60 + i * 20 + 20 * Math.sin(lt * 2 + i))}" cy="${f(-190 - ph * 230)}" r="${f(3.4 - 2 * ph)}" fill="#ffd45a" opacity="${(1 - ph).toFixed(2)}"/>`; }
    return g + `</g>`;
  };

  // ---------- freundlicher Mensch (Halbfigur) ----------
  NK.person = (lt, t, o = {}) => {
    const k = o.k || 1, skin = o.skin || '#a9744f', skinSh = o.skinSh || '#5f3b26', coat = o.coat || '#4a3b52', coatSh = o.coatSh || '#251d30', hat = o.hat || 'beanie', hatCol = o.hatCol || '#b8442f', hair = o.hair || '#2a1c14';
    const mood = o.mood || 'smile', thumb = c01(o.thumb || 0), plate = c01(o.plate || 0), fire = c01(o.fire === undefined ? 0.7 : o.fire), lk = o.look || [0, 0];
    const bob = 3 * Math.sin(lt * 2.3 + (o.ph || 0)), blink = ((lt * 0.5 + (o.ph || 0)) % 1) > 0.96 ? 0.1 : 1;
    let g = `<g transform="translate(${f(o.x === undefined ? 540 : o.x)} ${f((o.y === undefined ? 900 : o.y) + bob)}) rotate(${o.rot || 0}) scale(${k})">`;
    // Arme (hinter dem Körper beginnend): Daumen hoch rechts, Teller links
    const fist = (x, y, sc) => `<g transform="translate(${f(x)} ${f(y)}) scale(${sc})"><rect x="-7" y="-52" width="17" height="38" rx="8.5" transform="rotate(-6)" fill="${skin}" ${S(5)}/><rect x="-26" y="-18" width="54" height="44" rx="16" fill="${skin}" ${S(5.5)}/><path d="M -14 -6 H 20 M -14 6 H 20 M -14 17 H 18" stroke="${skinSh}" stroke-width="3.4" stroke-linecap="round" opacity="0.8"/></g>`;
    const shoulderR = [100, 160], handR = [lp(170, 150, thumb), lp(400, 230, thumb)], shoulderL = [-100, 160], handL = [lp(-150, -130, plate), lp(400, 262, plate)];
    // Rumpf (Mantel) mit Schal
    g += `<path d="M -150 420 C -156 300 -140 200 -100 150 C -70 128 -40 118 0 116 C 40 118 70 128 100 150 C 140 200 156 300 150 420 Z" fill="${coat}" ${S(7)}/>`;
    g += `<path d="M -150 420 C -156 300 -140 200 -100 150 C -70 128 -40 118 0 116 L 0 420 Z" fill="url(#nkH1)" opacity="0.4"/><path d="M 0 150 L 0 420" stroke="${ink}" stroke-width="5"/>`;
    g += `<path d="M -100 150 C -140 200 -156 300 -150 420" stroke="${C.rim}" stroke-width="5" fill="none" opacity="0.6"/><path d="M 100 150 C 140 200 156 300 150 420" stroke="${C.warm}" stroke-width="5" fill="none" opacity="0.7"/>`;
    if (o.scarf) g += `<path d="M -62 110 C -50 150 50 150 62 110 C 70 140 60 168 40 176 C 10 186 -10 186 -40 176 C -60 168 -70 140 -62 110 Z" fill="${o.scarf}" ${S(6)}/><path d="M -30 150 Q 0 168 30 150" stroke="${ink}" stroke-width="3.5" fill="none" opacity="0.6"/>`;
    else g += `<path d="M -34 100 L -38 130 Q 0 146 38 130 L 34 100 Z" fill="${skinSh}" ${S(5)}/>`;
    if (thumb > 0.02) g += TOON.limb([shoulderR, [lp(150, 190, thumb), lp(300, 210, thumb)], handR], 56, 44, coat, ink, 6) + fist(handR[0], handR[1] - 8, lp(0.7, 1, thumb));
    // Teller in der linken Hand (vom Betrachter aus links)
    if (plate > 0.02) {
      g += TOON.limb([shoulderL, [lp(-150, -130, plate), lp(300, 330, plate)], handL], 56, 44, coat, ink, 6);
      g += `<g transform="translate(${f(handL[0] - 6)} ${f(handL[1] - 4)}) scale(0.5)">${NK.plate(lt, t, { x: 0, y: 0, k: 1, n: 1, food: plate, steam: plate * 0.7 }).replace(/<g transform="translate\([^)]*\) rotate\([^)]*\) scale\([^)]*\)">/, '<g>')}</g>`;
    }
    // Kopf
    g += `<ellipse cx="-58" cy="4" rx="11" ry="20" fill="${skin}" ${S(5)}/><ellipse cx="58" cy="4" rx="11" ry="20" fill="${skin}" ${S(5)}/>`;
    g += `<ellipse cx="0" cy="0" rx="57" ry="66" fill="${skin}" ${S(7)}/><path d="M -57 0 C -57 -40 -30 -66 0 -66 L 0 66 C -30 62 -57 40 -57 0 Z" fill="url(#nkH1)" opacity="0.25"/>`;
    if (o.beard) g += `<path d="M -56 6 C -58 50 -30 84 0 90 C 30 84 58 50 56 6 C 50 30 30 36 0 38 C -30 36 -50 30 -56 6 Z" fill="${hair}" ${S(5)}/><path d="M -56 6 C -58 50 -30 84 0 90" stroke="${C.rim}" stroke-width="3" fill="none" opacity="0.5"/>`;
    // Gesicht
    const e = (sd) => {
      const ex = sd * 23, ey = -2;
      if (mood === 'laugh') return `<path d="M ${ex - 11} ${ey + 3} Q ${ex} ${ey - 11} ${ex + 11} ${ey + 3}" stroke="${ink}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
      return `<ellipse cx="${ex}" cy="${ey}" rx="11" ry="${f(10 * blink)}" fill="#f2f4fb" ${S(3.5)}/><circle cx="${f(ex + lk[0])}" cy="${f(ey + lk[1])}" r="${f(5.4 * Math.min(1, blink * 1.4))}" fill="#150d0a"/><circle cx="${f(ex + lk[0] + 1.8)}" cy="${f(ey + lk[1] - 2)}" r="1.8" fill="#fff"/>`;
    };
    g += e(-1) + e(1);
    const br = mood === 'calm' ? 0 : -4;
    g += `<path d="M -36 ${-22 + br} Q -22 ${-30 + br} -9 ${-22 + br}" stroke="${o.hair ? hair : '#1b130e'}" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M 9 ${-22 + br} Q 22 ${-30 + br} 36 ${-22 + br}" stroke="${o.hair ? hair : '#1b130e'}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
    g += `<path d="M 3 6 Q 15 22 2 28" stroke="${skinSh}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
    if (mood === 'calm') g += `<path d="M -16 42 Q 0 50 16 42" stroke="${ink}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
    else if (mood === 'smile') g += `<path d="M -22 38 Q 0 60 22 38" stroke="${ink}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
    else g += `<path d="M -24 36 Q 0 70 24 36 Z" fill="#3a1218" ${S(4.5)}/><path d="M -19 38 Q 0 49 19 38 L 17 43 Q 0 53 -17 43 Z" fill="#f5f3ee"/>`;
    g += `<ellipse cx="-36" cy="26" rx="10" ry="6" fill="#ff7b6b" opacity="0.22"/><ellipse cx="36" cy="26" rx="10" ry="6" fill="#ff7b6b" opacity="0.22"/>`;
    if (o.glasses) g += `<circle cx="-23" cy="-2" r="17" fill="#cfe0ff" fill-opacity="0.12" ${S(4)}/><circle cx="23" cy="-2" r="17" fill="#cfe0ff" fill-opacity="0.12" ${S(4)}/><path d="M -6 -4 Q 0 -8 6 -4" stroke="${ink}" stroke-width="4" fill="none"/>`;
    // Kopfbedeckung
    if (hat === 'beanie') {
      g += `<path d="M -62 -26 C -66 -96 66 -96 62 -26 C 40 -34 -40 -34 -62 -26 Z" fill="${hatCol}" ${S(6)}/><path d="M -64 -24 C -40 -36 40 -36 64 -24 L 62 -8 C 40 -20 -40 -20 -62 -8 Z" fill="${hatCol}" ${S(6)}/><path d="M -64 -24 C -40 -36 40 -36 64 -24" stroke="#ffffff" stroke-opacity="0.18" stroke-width="5" fill="none"/>`;
      for (let i = -3; i <= 3; i++) g += `<path d="M ${i * 16} -22 L ${i * 16} -10" stroke="${ink}" stroke-width="3" opacity="0.5"/>`;
      g += `<path d="M -62 -60 C -52 -90 -10 -98 20 -92" stroke="${C.rim}" stroke-width="4" fill="none" opacity="0.5"/>`;
    } else if (hat === 'cap') {
      g += `<path d="M -60 -22 C -60 -84 60 -84 60 -22 C 36 -32 -36 -32 -60 -22 Z" fill="${hatCol}" ${S(6)}/><path d="M -40 -24 C -10 -16 60 -16 86 -34 C 84 -22 60 -4 20 -6 C -10 -8 -34 -14 -40 -24 Z" fill="${hatCol}" ${S(6)}/>`;
    } else if (hat === 'shawl') {
      g += `<path d="M -66 30 C -76 -40 -52 -88 0 -90 C 52 -88 76 -40 66 30 C 62 -2 40 -32 0 -34 C -40 -32 -62 -2 -66 30 Z" fill="${hatCol}" ${S(6)}/><path d="M -66 30 C -62 70 -50 96 -30 104 L -42 60 Z" fill="${hatCol}" ${S(5)}/><path d="M 66 30 C 62 70 50 96 30 104 L 42 60 Z" fill="${hatCol}" ${S(5)}/>`;
      g += `<path d="M -52 -50 C -30 -78 20 -84 46 -62" stroke="${C.rim}" stroke-width="4" fill="none" opacity="0.5"/>`;
    } else {
      g += `<path d="M -58 -18 C -62 -84 62 -84 58 -18 C 40 -48 -40 -48 -58 -18 Z" fill="${hair}" ${S(6)}/>`;
    }
    if (fire > 0) g += `<ellipse cx="0" cy="40" rx="62" ry="64" fill="#ff8a2a" opacity="${(0.14 * fire).toFixed(2)}"/><path d="M -150 420 C -156 300 -140 200 -100 150 C -70 128 -40 118 0 116 C 40 118 70 128 100 150 C 140 200 156 300 150 420 Z" fill="#ff8a2a" opacity="${(0.1 * fire).toFixed(2)}"/>`;
    return g + `</g>`;
  };
})();
