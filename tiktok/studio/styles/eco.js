// Volti Studio – gezeichnete Ökosystem-Hintergründe für die Schach-Videos (Wunsch des Nutzers 2026-12-13): hinter dem 3D-Brett steht statt Schwarz
// eine Naturszene mit mehreren Tieren und Pflanzen, die zu EINEM Lebensraum gehören (Savanne, später Ozean, Regenwald …). Die Tiere bewegen sich minimal
// (Atmen, Schwanzschlag, Ohrenwackeln, Gras im Wind, kreisende Geier, Wolken). Alles per Canvas 2D gezeichnet, keine Bilder, kein fal.ai.
// Benutzung: ECO.draw(ctx, t, 'savanna') zeichnet 1080 × 1920 Pixel (Horizont bei y ≈ 470, oberer Streifen = Ferne, unterer Streifen = Vordergrund).
(() => {
  const TAU = Math.PI * 2, W = 1080, H = 1920, HZ = 470;
  const rng = seed => { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; };
  const sw = (t, f, p = 0) => Math.sin(t * f + p);
  const mix = (a, b, u) => a + (b - a) * u;

  // ---------- Zeichenhelfer ----------
  const ell = (c, x, y, rx, ry, col, rot = 0) => { c.save(); c.translate(x, y); c.rotate(rot); c.beginPath(); c.ellipse(0, 0, Math.max(0.01, rx), Math.max(0.01, ry), 0, 0, TAU); c.fillStyle = col; c.fill(); c.restore(); };
  const poly = (c, pts, col) => { c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.closePath(); c.fillStyle = col; c.fill(); };
  const ln = (c, x0, y0, x1, y1, w, col) => { c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.lineWidth = w; c.lineCap = 'round'; c.strokeStyle = col; c.stroke(); };
  const bez = (c, x0, y0, x1, y1, x2, y2, x3, y3, w, col) => { c.beginPath(); c.moveTo(x0, y0); c.bezierCurveTo(x1, y1, x2, y2, x3, y3); c.lineWidth = w; c.lineCap = 'round'; c.strokeStyle = col; c.stroke(); };
  const at = (c, x, y, s, flip, fn) => { c.save(); c.translate(x, y); c.scale(flip ? -s : s, s); fn(); c.restore(); };

  // ---------- Tiere (Blick nach rechts, Füße bei y = 0, Maße in Pixeln bei s = 1) ----------
  const lion = (c, t, ph) => {
    const br = 1 + 0.018 * sw(t, 1.6, ph), tail = 0.25 * sw(t, 2.1, ph);
    ln(c, -50, -52, -78 + 8 * tail, -34 + 12 * tail, 7, '#c48a3c'); ell(c, -82 + 8 * tail, -30 + 12 * tail, 7, 9, '#4a2c12');           // Schwanz mit Quaste
    [[-36, 0.4], [-26, 0], [28, 0], [38, 0.4]].forEach(([x, sh]) => { ln(c, x, -42, x + sh * 5, -8, 13, '#c48a3c'); ell(c, x + sh * 5 + 3, -4, 11, 6, '#b27a30'); });
    c.save(); c.translate(0, -50); c.scale(1, br); ell(c, 0, 0, 56, 27, '#dba452'); ell(c, 4, 10, 46, 13, '#efc47c'); c.restore();
    ell(c, 66, -76, 36, 34, '#7b4a1c', 0); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; ell(c, 66 + Math.cos(a) * 34, -76 + Math.sin(a) * 32, 11, 11, i % 2 ? '#6a3d16' : '#8a5622'); }   // Mähne
    ell(c, 70, -72, 22, 20, '#e7b868'); ell(c, 88, -66, 11, 8, '#f1cf9b'); ell(c, 96, -68, 4, 3, '#3a2314');                             // Gesicht, Schnauze, Nase
    ell(c, 76, -80, 3.4, 3.4, '#2a1a0c'); ell(c, 56, -92, 7, 8, '#b8802f');                                                              // Auge, Ohr
  };
  const lioness = (c, t, ph) => {                                                                                                         // liegend, Kopf gehoben
    const br = 1 + 0.03 * sw(t, 1.3, ph), tail = 0.3 * sw(t, 1.7, ph);
    ln(c, -62, -16, -92, -8 + 10 * tail, 6, '#c48a3c'); ell(c, -96, -8 + 10 * tail, 6, 8, '#4a2c12');
    c.save(); c.translate(0, -26); c.scale(1, br); ell(c, 0, 0, 66, 24, '#dba452'); ell(c, 0, 10, 56, 11, '#efc47c'); c.restore();
    ell(c, 44, -4, 24, 9, '#c48a3c'); ell(c, 60, -2, 14, 8, '#b27a30');                                                                  // Vorderpfoten
    ell(c, 62, -56, 22, 20, '#e0aa5a'); ell(c, 78, -50, 11, 8, '#f1cf9b'); ell(c, 86, -52, 4, 3, '#3a2314'); ell(c, 66, -62, 3.2, 3.2, '#2a1a0c'); ell(c, 50, -72, 6, 8, '#b8802f');
  };
  const cub = (c, t, ph) => { c.save(); c.scale(0.55, 0.55); lioness(c, t, ph); c.restore(); };
  const giraffe = (c, t, ph) => {
    const sway = 3 * sw(t, 0.9, ph), nx = 74 + sway;
    ln(c, -44, -120, -52, -34, 11, '#d99834'); ln(c, -30, -120, -32, -34, 11, '#cc8c2c'); ln(c, 30, -122, 36, -34, 11, '#d99834'); ln(c, 44, -122, 46, -34, 11, '#cc8c2c');
    [[-52, 34, 36, 46]].forEach(() => 0); [-52, -32, 36, 46].forEach(x => ell(c, x + 1, -28, 8, 6, '#5a3a18'));
    bez(c, -46, -150, -56, -140, -60, -130, -58, -118, 6, '#b0762a');                                                                    // Schwanz
    ell(c, 0, -150, 54, 28, '#e3a642', -0.06);
    bez(c, 34, -168, 40, -230, 52, -270, nx, -318, 26, '#e3a642'); bez(c, 34, -168, 40, -230, 52, -270, nx, -318, 12, '#eab85c');           // Hals
    ell(c, nx + 14, -326, 25, 12, '#e3a642', -0.35); ell(c, nx + 34, -318, 8, 6, '#c4863a'); ell(c, nx + 8, -332, 3.2, 3.2, '#2a1a0c');
    ln(c, nx - 2, -340, nx - 6, -356, 3, '#6a4220'); ell(c, nx - 6, -358, 4, 4, '#6a4220'); ln(c, nx + 10, -342, nx + 12, -358, 3, '#6a4220'); ell(c, nx + 12, -360, 4, 4, '#6a4220');
    ell(c, nx - 12, -332, 6, 11, '#d99834', 0.5);
    const r = rng(5); for (let i = 0; i < 12; i++) { const px = -36 + i * 7 + (r() - 0.5) * 6, py = -156 + (r() - 0.5) * 34; poly(c, [[px - 7, py - 3], [px - 1, py - 8], [px + 7, py - 3], [px + 6, py + 6], [px - 4, py + 7]], '#a9682a'); }
    for (let i = 0; i < 6; i++) { const u = i / 5, px = mix(36, nx - 6, u) + 4 + (i % 2) * 6, py = mix(-180, -310, u); ell(c, px, py, 5, 7, '#a9682a', 0.3); }
  };
  const elephant = (c, t, ph) => {
    const ear = 1 + 0.06 * sw(t, 2.4, ph), tr = 6 * sw(t, 1.1, ph);
    [[-56, '#7a7581'], [-22, '#6f6a76'], [26, '#7a7581'], [60, '#6f6a76']].forEach(([x, col]) => { ln(c, x, -70, x, -10, 30, col); ell(c, x, -6, 17, 9, '#5d5864'); });
    ell(c, -4, -100, 84, 52, '#8f8a96'); ell(c, -4, -76, 70, 22, '#9c97a3');
    ln(c, -86, -108, -96, -56, 5, '#6f6a76'); ell(c, -97, -52, 5, 9, '#4a4650');
    ell(c, 86, -112, 42, 40, '#8f8a96'); c.save(); c.translate(60, -112); c.scale(ear, 1); ell(c, 0, 0, 30, 44, '#827d89', 0.1); ell(c, 4, 4, 20, 32, '#a39ea9', 0.1); c.restore();
    bez(c, 116, -104, 138 + tr, -88, 140 + tr, -48, 128 + tr * 1.4, -16, 22, '#8f8a96'); bez(c, 116, -104, 138 + tr, -88, 140 + tr, -48, 128 + tr * 1.4, -16, 10, '#a39ea9');   // Rüssel
    ln(c, 112, -84, 138, -62, 6, '#f0ead8'); ell(c, 100, -122, 4.4, 4.4, '#1f1d24');
  };
  const zebra = (c, t, ph) => {
    const tail = 0.3 * sw(t, 2.3, ph);
    [[-30, 0.2], [-20, 0], [24, 0], [34, 0.2]].forEach(([x, sh]) => { ln(c, x, -42, x + sh * 4, -8, 7, '#efeae0'); ell(c, x + sh * 4 + 2, -4, 5, 4, '#1c1c20'); });
    bez(c, -44, -58, -54, -52 + 8 * tail, -56, -40, -54, -30, 5, '#1c1c20');
    c.save(); c.beginPath(); c.ellipse(0, -52, 46, 22, 0, 0, TAU); c.clip(); ell(c, 0, -52, 46, 22, '#f3efe6'); for (let i = -6; i < 7; i++) { c.beginPath(); c.moveTo(i * 8 - 8, -80); c.lineTo(i * 8 + 4, -24); c.lineWidth = 4.4; c.strokeStyle = '#1c1c20'; c.stroke(); } c.restore();
    ln(c, 34, -62, 54, -92, 17, '#f3efe6'); for (let i = 0; i < 4; i++) ln(c, 38 + i * 4.4, -66 - i * 7, 44 + i * 4.4, -62 - i * 7, 3.6, '#1c1c20');
    ell(c, 64, -98, 17, 9, '#f3efe6', -0.5); ell(c, 74, -94, 7, 6, '#2a2a30'); ell(c, 58, -106, 3.4, 5, '#1c1c20', 0.2); ell(c, 62, -99, 2.4, 2.4, '#111');
    poly(c, [[52, -110], [60, -128], [66, -108]], '#1c1c20');
  };
  const antelope = (c, t, ph) => {                                                                                                          // Gnu: dunkles Fell, Hörner
    [[-26], [-16], [22], [32]].forEach(([x]) => { ln(c, x, -38, x, -6, 6, '#3d3b45'); });
    ell(c, 0, -46, 40, 19, '#55535d'); ell(c, 36, -48, 14, 16, '#55535d'); ell(c, 50, -34, 11, 19, '#3d3b45', 0.2); ell(c, 54, -20, 8, 9, '#2a2830');
    bez(c, 56, -50, 62, -62, 68, -58, 66, -48, 3.6, '#d9d4c2'); ln(c, -38, -52, -50, -30 + 3 * sw(t, 2, ph), 4, '#2a2830');
  };
  const vulture = (c, t, ph) => {
    const f = sw(t, 4.2, ph);
    bez(c, 0, 0, -22, -10 - 8 * f, -46, -4 - 12 * f, -70, 6 - 14 * f, 7, '#2e2a33'); bez(c, 0, 0, 22, -10 - 8 * f, 46, -4 - 12 * f, 70, 6 - 14 * f, 7, '#2e2a33');
    ell(c, 0, 2, 9, 5, '#3a343f'); ell(c, 11, 1, 4, 3.4, '#c98a6a');
  };
  const flamingo = (c, t, ph) => {                                                                                                          // für das Wasserloch
    ln(c, 0, 0, 2, -52, 3, '#e87a8a'); ell(c, 0, -64, 17, 10, '#f19aa7'); bez(c, 10, -66, 22, -86, 14, -102, 20, -112, 5, '#f19aa7'); ell(c, 24, -114, 6, 4, '#f4b0ba'); ln(c, 28, -113, 36, -108, 3, '#262228');
  };
  const hippo = (c, t, ph) => {                                                                                                             // im Wasser: Kopf mit Ohren und Nüstern
    const bob = 2 * sw(t, 1.2, ph);
    ell(c, 0, -10 + bob, 52, 28, '#7b6f80'); ell(c, 40, -14 + bob, 30, 20, '#857989'); ell(c, 64, -10 + bob, 18, 13, '#91859a'); ell(c, 70, -16 + bob, 4, 3, '#2a2530'); ell(c, 76, -16 + bob, 4, 3, '#2a2530');
    ell(c, 32, -36 + bob, 6, 8, '#6c6071'); ell(c, 50, -34 + bob, 6, 8, '#6c6071'); ell(c, 42, -30 + bob, 4, 4, '#1d1a22');
  };
  const croc = (c, t, ph) => {
    ln(c, -60, 0, -8, -4, 13, '#586b46'); ln(c, -8, -4, 56, -6, 9, '#62774e'); ell(c, 58, -6, 14, 5, '#586b46');
    for (let i = 0; i < 6; i++) ell(c, -52 + i * 18, -10, 5, 4, '#47593a'); ell(c, 8, -10, 3, 3, '#e8d24a'); ell(c, 17, -10, 3, 3, '#e8d24a');
  };
  const meerkat = (c, t, ph) => { ell(c, 0, -22, 8, 16, '#c8a272'); ell(c, 0, -42, 7, 8, '#d6b484'); ell(c, 2, -42, 3, 5, '#5a4128'); ell(c, 5, -44, 1.6, 1.6, '#111'); ln(c, -4, -8, -12, 0, 3, '#c8a272'); };

  // ---------- Pflanzen ----------
  const acacia = (c, t, ph, col = '#2f3b2a', rim = '#8a9a3e') => {
    const s = 2.4 * sw(t, 0.7, ph);
    bez(c, 0, 0, -4, -50, -20, -80, -50 + s, -120, 14, '#3a2a30'); bez(c, 0, 0, 6, -60, 14, -90, 38 + s, -124, 12, '#3a2a30'); bez(c, 0, -30, 0, -70, -2, -100, -4 + s, -128, 10, '#3a2a30');
    [[-62 + s, -128, 80, 18], [40 + s, -132, 76, 17], [-8 + s, -150, 96, 20]].forEach(([x, y, rx, ry]) => { ell(c, x, y + 6, rx, ry, col); ell(c, x, y - 5, rx * 0.92, ry * 0.7, rim); ell(c, x, y - 2, rx * 0.8, ry * 0.5, col); });
  };
  const baobab = (c, t, ph) => {
    const s = 1.6 * sw(t, 0.6, ph);
    poly(c, [[-32, 0], [-24, -90], [-34, -170], [-18, -190], [18, -190], [34, -170], [24, -90], [32, 0]], '#6f5360'); ell(c, 0, -2, 38, 6, '#5a4350');
    for (let i = 0; i < 6; i++) { const a = -0.9 + i * 0.36; ln(c, Math.cos(a - 1.57) * 8, -186, Math.cos(a - 1.57) * 70 + s, -186 + Math.sin(a - 1.57) * 60 - 20, 7, '#5a4350'); ell(c, Math.cos(a - 1.57) * 74 + s, -186 + Math.sin(a - 1.57) * 62 - 26, 16, 9, '#43553a'); }
  };
  const bush = (c, t, ph, col = '#566a3a') => { const s = 1.2 * sw(t, 1, ph); ell(c, -22, -12, 26, 16, col); ell(c, 8 + s, -20, 30, 20, col); ell(c, 34, -10, 22, 14, col); ell(c, 4 + s, -26, 22, 10, '#7a8c44'); };
  const mound = (c) => { poly(c, [[-34, 0], [-24, -40], [-14, -76], [-4, -100], [6, -78], [16, -44], [34, 0]], '#9a6a3c'); ln(c, -14, -50, 12, -46, 2, '#7d5230'); ln(c, -20, -24, 18, -20, 2, '#7d5230'); ln(c, -6, -78, 6, -70, 2, '#7d5230'); };
  const blades = (c, t, x0, x1, y, hMin, hMax, count, seed, cols, windA = 1) => {
    const r = rng(seed);
    for (let i = 0; i < count; i++) {
      const x = mix(x0, x1, r()), h = mix(hMin, hMax, r()), w = 3 + r() * 5, ph = r() * TAU, col = cols[Math.floor(r() * cols.length)];
      const sway = windA * (6 + h * 0.07) * (sw(t, 1.1, x * 0.012 + ph * 0.2) + 0.35 * sw(t, 2.6, ph));
      c.beginPath(); c.moveTo(x - w, y); c.quadraticCurveTo(x - 1 + sway * 0.4, y - h * 0.6, x + sway, y - h); c.quadraticCurveTo(x + 2 + sway * 0.4, y - h * 0.58, x + w, y); c.closePath(); c.fillStyle = col; c.fill();
    }
  };
  const flowers = (c, t, x0, x1, y, count, seed) => {
    const r = rng(seed), cols = ['#f4d34a', '#f08a4b', '#fff3d4', '#e0507a'];
    for (let i = 0; i < count; i++) { const x = mix(x0, x1, r()), h = 40 + r() * 46, ph = r() * TAU, sx = 5 * sw(t, 1.2, ph) * (h / 60); ln(c, x, y, x + sx, y - h, 3, '#4f6a2e'); const col = cols[i % 4]; for (let k = 0; k < 5; k++) ell(c, x + sx + Math.cos(k * 1.256) * 7, y - h + Math.sin(k * 1.256) * 7, 5, 5, col); ell(c, x + sx, y - h, 3.6, 3.6, '#7a4a18'); }
  };

  // ---------- Szene: Savanne am Abend (Afrika) ----------
  function savanna(c, t) {
    // Himmel mit Abendfarben
    const sky = c.createLinearGradient(0, 0, 0, HZ + 10); sky.addColorStop(0, '#2c3a86'); sky.addColorStop(0.32, '#a34f93'); sky.addColorStop(0.62, '#f2874e'); sky.addColorStop(1, '#ffd27d');
    c.fillStyle = sky; c.fillRect(0, 0, W, HZ + 10);
    // Sonne mit Schein und weichen Strahlen
    const SX = 760, SY = 440, glow = c.createRadialGradient(SX, SY, 20, SX, SY, 360); glow.addColorStop(0, 'rgba(255,244,190,0.95)'); glow.addColorStop(0.3, 'rgba(255,196,110,0.5)'); glow.addColorStop(1, 'rgba(255,150,80,0)');
    c.fillStyle = glow; c.fillRect(0, 0, W, HZ + 40); ell(c, SX, SY, 92 + 1.5 * sw(t, 0.8), 92 + 1.5 * sw(t, 0.8), '#fff2b8');
    c.save(); c.globalAlpha = 0.09; for (let i = 0; i < 7; i++) { const a = -2.8 + i * 0.36 + 0.03 * sw(t, 0.3, i); poly(c, [[SX, SY], [SX + Math.cos(a - 0.07) * 1300, SY + Math.sin(a - 0.07) * 1300], [SX + Math.cos(a + 0.07) * 1300, SY + Math.sin(a + 0.07) * 1300]], '#fff0b0'); } c.restore();
    // Wolken
    [[120, 120, 170, 18, 5], [440, 210, 220, 22, 7], [880, 90, 150, 14, 4], [660, 300, 190, 16, 6]].forEach(([x, y, rx, ry, sp], i) => { const xx = (x + t * sp) % (W + 400) - 200; ell(c, xx, y, rx, ry, 'rgba(255,170,150,0.5)'); ell(c, xx + 40, y - 8, rx * 0.6, ry * 0.7, 'rgba(255,214,190,0.5)'); });
    // Kilimandscharo und ferne Hügel
    poly(c, [[-20, HZ], [60, 410], [180, 350], [250, 316], [300, 332], [420, 392], [560, HZ]], '#7a5a98'); poly(c, [[230, 332], [250, 316], [276, 326], [262, 338], [246, 332]], '#f6e6f0');
    poly(c, [[500, HZ], [640, 430], [800, 416], [960, 438], [1100, HZ]], '#8d6a9a');
    c.fillStyle = 'rgba(255,190,120,0.35)'; c.fillRect(0, HZ - 36, W, 40);
    // ferne Herde (Gnus und Zebras als kleine Punkte) und Geier am Himmel
    for (let i = 0; i < 16; i++) { const x = 40 + i * 64 + (i % 3) * 14, y = HZ + 2 + (i % 4) * 3; at(c, x, y, 0.2 + (i % 3) * 0.03, i % 2, () => (i % 3 ? antelope : zebra)(c, t, i)); }
    for (let i = 0; i < 4; i++) { const a = t * 0.35 + i * 1.7, x = 330 + Math.cos(a) * 210 + i * 60, y = 120 + i * 46 + Math.sin(a * 1.3) * 28; at(c, x, y, 0.35 + i * 0.05, Math.cos(a + 1.57) < 0, () => vulture(c, t, i)); }
    // Boden
    const gr = c.createLinearGradient(0, HZ, 0, H); gr.addColorStop(0, '#d9a24a'); gr.addColorStop(0.18, '#b98a38'); gr.addColorStop(0.6, '#7d6128'); gr.addColorStop(1, '#3f3318');
    c.fillStyle = gr; c.fillRect(0, HZ, W, H - HZ);
    // Akazien und Baobab am Horizont
    at(c, 90, HZ + 4, 0.8, 0, () => acacia(c, t, 1)); at(c, 520, HZ + 2, 0.62, 0, () => acacia(c, t, 2)); at(c, 900, HZ + 6, 0.9, 1, () => acacia(c, t, 3)); at(c, 330, HZ + 2, 0.5, 0, () => baobab(c, t, 1));
    // Zwischenebene (y 520 bis 620, zwischen Untertitel und Schachbrett gut sichtbar): Giraffen, Elefanten, Zebras, Gnus, Löwen auf dem Felsen
    const DY = HZ + 118;
    at(c, 190, DY + 6, 1.08, 0, () => giraffe(c, t, 0)); at(c, 300, DY + 14, 0.92, 1, () => giraffe(c, t, 2));
    at(c, 650, DY + 6, 0.9, 0, () => elephant(c, t, 0)); at(c, 760, DY + 16, 0.7, 0, () => elephant(c, t, 2)); at(c, 830, DY + 24, 0.42, 0, () => elephant(c, t, 4));
    at(c, 975, DY + 10, 0.85, 1, () => zebra(c, t, 1)); at(c, 1050, DY + 22, 0.72, 1, () => zebra(c, t, 3)); at(c, 440, DY + 6, 0.78, 0, () => antelope(c, t, 1)); at(c, 520, DY + 16, 0.66, 1, () => antelope(c, t, 3));
    // Felsen mit Löwenrudel (Löwe, Löwin, Junges)
    c.save(); c.translate(0, 78);
    poly(c, [[780, HZ + 52], [800, HZ + 12], [860, HZ - 6], [920, HZ + 8], [944, HZ + 52]], '#80604a'); poly(c, [[800, HZ + 12], [860, HZ - 6], [880, HZ + 4], [820, HZ + 16]], '#a07c5a');
    at(c, 880, HZ - 4, 0.82, 1, () => lion(c, t, 0)); at(c, 822, HZ + 14, 0.54, 0, () => lioness(c, t, 2)); at(c, 912, HZ + 6, 0.58, 0, () => cub(c, t, 1));
    c.restore();
    at(c, 40, HZ + 150, 0.8, 0, () => mound(c)); at(c, 90, HZ + 150, 0.55, 0, () => bush(c, t, 2)); at(c, 560, HZ + 150, 0.7, 0, () => bush(c, t, 4, '#4f6336'));
    // Vordergrund: dichtes Gras in drei Reihen, Blumen, Wasserloch mit Hippo, Krokodil und Flamingos
    blades(c, t, -20, W + 20, 1580, 60, 120, 70, 11, ['#a8842f', '#b8963a', '#93732a'], 0.7);
    // Wasserloch unten rechts
    const wy = 1760, wg = c.createLinearGradient(0, wy - 60, 0, wy + 90); wg.addColorStop(0, '#f0a96a'); wg.addColorStop(0.5, '#a56a8e'); wg.addColorStop(1, '#4a4a7e');
    c.save(); c.beginPath(); c.ellipse(760, wy, 380, 84, 0, 0, TAU); c.fillStyle = wg; c.fill(); c.clip();
    for (let i = 0; i < 4; i++) { const k = ((t * 0.25 + i * 0.25) % 1); c.beginPath(); c.ellipse(690 + i * 40, wy + 10 + i * 6, 14 + k * 62, 5 + k * 20, 0, 0, TAU); c.strokeStyle = `rgba(255,236,200,${0.5 * (1 - k)})`; c.lineWidth = 3; c.stroke(); }
    at(c, 640, wy + 16, 1.4, 0, () => hippo(c, t, 1)); at(c, 880, wy + 28, 1.5, 1, () => croc(c, t, 0)); c.restore();
    at(c, 470, wy + 30, 0.9, 0, () => flamingo(c, t, 0)); at(c, 520, wy + 40, 0.8, 1, () => flamingo(c, t, 2)); at(c, 1040, wy + 20, 0.7, 1, () => flamingo(c, t, 4));
    // Löwin und Junges im Vordergrund links, Erdmännchen
    at(c, 150, 1760, 1.5, 0, () => lioness(c, t, 0)); at(c, 300, 1790, 1.4, 0, () => cub(c, t, 1)); at(c, 60, 1880, 1.2, 0, () => meerkat(c, t, 2));
    blades(c, t, -20, W + 20, 1900, 90, 190, 70, 21, ['#7a5f22', '#8d6f2a', '#6a521c'], 1);
    flowers(c, t, 20, 1060, 1900, 12, 8);
    blades(c, t, -20, W + 20, 1960, 120, 250, 46, 31, ['#5b4719', '#6b5320', '#4a3a14'], 1.2);
    // Schärfentiefe: oben und unten sanft abdunkeln
    const vg = c.createLinearGradient(0, 0, 0, H); vg.addColorStop(0, 'rgba(0,0,0,0.16)'); vg.addColorStop(0.3, 'rgba(0,0,0,0)'); vg.addColorStop(0.75, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.3)'); c.fillStyle = vg; c.fillRect(0, 0, W, H);
  }

  // Hintergrund zurückhaltend (Wunsch des Nutzers 2026-12-13: „etwas dunkler und weniger hervorstechend“): Farben teilweise entsättigt und abgedunkelt, damit Brett und Figuren im Vordergrund stehen
  const DIM = { desat: 0.42, dark: 0.33, tint: '#0b1020' };
  window.ECO = { scenes: { savanna }, dim: DIM, W, H, HZ,
    draw: (c, t, name = 'savanna') => {
      c.save(); c.clearRect(0, 0, W, H); (window.ECO.scenes[name] || savanna)(c, t); c.restore();
      const D = window.ECO.dim; if (!D) return;
      c.save(); c.globalCompositeOperation = 'saturation'; c.globalAlpha = D.desat; c.fillStyle = '#808080'; c.fillRect(0, 0, W, H);
      c.globalCompositeOperation = 'source-over'; c.globalAlpha = D.dark; c.fillStyle = D.tint; c.fillRect(0, 0, W, H); c.restore();
    } };
})();
