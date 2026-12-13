// Volti Studio – 3D-Schachspiel (Wunsch des Nutzers 2026-12-13: „von der Grafik soll es ein 3D-Schachspiel sein“).
// Echtes 3D mit three.js (vendor/three.min.js, von render.js vor den Styles geladen), gerendert per WebGL im Browser (SwiftShader, ohne Grafikkarte).
// Jedes Bild: CH3D.frame(spec) rendert die Szene und gibt eine JPEG-Data-URL zurück, CH3D.svg(spec) packt sie als <image> ins SVG der Engine
// (Zoom, Vibration, Untertitel und fx der Engine liegen darüber). render.js wartet über window.FRAME_WAIT, bis das Bild gezeichnet ist.
//
// Brett: Felder 1 × 1, a1 hinten links aus Sicht von Weiß unten: x = Linie − 3,5 (a bis h), z = 3,5 − Reihe (1 vorn, 8 hinten), Spielfläche bei y = 0,252.
// spec: {
//   t,                       // Zeit in Sekunden (nur für Bewegungen, Staub, Flackern)
//   fen,                     // Figurenstellung vor den Zügen, nur das erste FEN-Feld, z. B. 'rn1qkbnr/ppp2p1p/…'
//   moves: [{ from, to, t0, t1, lift, fall }],   // Züge nacheinander; während t0..t1 gleitet die Figur im Bogen (lift = Höhe), danach steht sie auf `to`;
//                                                // fall: true = die geschlagene Figur kippt um und fällt vom Brett
//   marks: [ { type: 'sq',   sq, color, a }                    // leuchtendes Feld
//          , { type: 'line', from, to, color, grow, a, w }     // leuchtendes Band auf dem Brett (grow 0..1 wächst vom Start)
//          , { type: 'arc',  from, to, color, grow, a, h }     // leuchtender Bogen über dem Brett (Springerweg)
//          , { type: 'glow', sq, color, k }                    // Figur glimmt (k 0..1)
//          , { type: 'light', sq, color, k } ],                // Punktlicht über dem Feld (höchstens zwei)
//   cam: { pos: [x, y, z], look: [x, y, z], fov, roll },
//   lamp,                    // Helligkeit der Lampe (Standard 1), flicker: 0..1 Flackern
//   moon,                    // Helligkeit des Mondlichts (Standard 1)
// }
(() => {
  const BY = 0.252;                                          // Höhe der Spielfläche
  const sqf = s => s.charCodeAt(0) - 97, sqr = s => +s[1] - 1;
  const sqx = s => sqf(s) - 3.5, sqz = s => 3.5 - sqr(s);
  const clamp01 = x => Math.max(0, Math.min(1, x));
  const ease = x => { x = clamp01(x); return x * x * (3 - 2 * x); };
  let R = null, used = false, lastKey = '', lastUrl = '';
  let BG = null;                                             // Ökosystem-Hintergrund (Name aus ECO.scenes), nur mit Theme 'bright': Szene statt Tisch, Brett schwebt mit Kontaktschatten
  let THEME = 'noir';                                        // 'noir' (dunkle Holzstimmung) oder 'bright' (helles grünes Brett wie chess.com, weiches Studiolicht)

  // Zufallszahlen mit festem Startwert (gleiche Bilder bei jedem Render)
  const rng = seed => { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; };

  // ---------- Texturen (alles gezeichnet, keine Dateien) ----------
  function brightBoardTexture() {                                             // grünes und cremefarbenes Brett (chess.com-Look), dunkle Felder mit feiner Schraffur
    const N = 2048, c = document.createElement('canvas'); c.width = c.height = N;
    const g = c.getContext('2d'), rnd = rng(23), q = N / 8;
    for (let j = 0; j < 8; j++) for (let i = 0; i < 8; i++) {
      const rank = 7 - j, dark = (i + rank) % 2 === 0, x0 = i * q, y0 = j * q;
      g.save(); g.beginPath(); g.rect(x0, y0, q, q); g.clip();
      g.fillStyle = dark ? '#7a9b69' : '#f0ead8'; g.fillRect(x0, y0, q, q);
      if (dark) { g.strokeStyle = 'rgba(255,255,255,0.07)'; g.lineWidth = 4; for (let k = -q; k < q * 2; k += 22) { g.beginPath(); g.moveTo(x0 + k, y0); g.lineTo(x0 + k + q, y0 + q); g.stroke(); } }
      for (let k = 0; k < 160; k++) { g.fillStyle = `rgba(${dark ? '20,40,10' : '120,100,60'},${0.02 + rnd() * 0.03})`; g.fillRect(x0 + rnd() * q, y0 + rnd() * q, 2 + rnd() * 4, 2 + rnd() * 4); }
      g.restore();
    }
    const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; t.anisotropy = 8; return t;
  }
  function brightFrameTexture() {                                             // schwarzer Rand mit Buchstaben A bis H vorn und Zahlen 1 bis 8 links
    const N = 2048, c = document.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d');
    g.fillStyle = '#101216'; g.fillRect(0, 0, N, N);
    const u = N / 9.2; g.fillStyle = 'rgba(228,234,244,0.62)'; g.font = '700 84px Montserrat, Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    for (let f = 0; f < 8; f++) g.fillText('ABCDEFGH'[f], N / 2 + (f - 3.5) * u, N - 0.3 * u);
    for (let r = 1; r <= 8; r++) g.fillText(String(r), 0.3 * u, N / 2 + (4.5 - r) * u);
    const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; t.anisotropy = 8; return t;
  }
  function boardTexture() {
    if (THEME === 'bright') return brightBoardTexture();
    const N = 2048, c = document.createElement('canvas'); c.width = c.height = N;
    const g = c.getContext('2d'), rnd = rng(11), q = N / 8;
    for (let j = 0; j < 8; j++) for (let i = 0; i < 8; i++) {
      const rank = 7 - j, dark = (i + rank) % 2 === 0;                       // a1 (i = 0, rank = 0) ist dunkel
      const base = dark ? [74, 40, 20] : [214, 176, 124], x0 = i * q, y0 = j * q;
      g.fillStyle = `rgb(${base[0]},${base[1]},${base[2]})`; g.fillRect(x0, y0, q, q);
      for (let k = 0; k < 70; k++) {                                          // Maserung: lange helle und dunkle Striche
        const y = y0 + rnd() * q, a = 0.05 + rnd() * 0.12, d = rnd() < 0.5 ? 1 : -1, len = q * (0.5 + rnd() * 0.5), xs = x0 + rnd() * (q - len);
        g.strokeStyle = d > 0 ? `rgba(255,235,200,${a})` : `rgba(30,12,0,${a * 1.4})`; g.lineWidth = 1 + rnd() * 3;
        g.beginPath(); g.moveTo(xs, y); g.bezierCurveTo(xs + len * 0.3, y + (rnd() - 0.5) * 14, xs + len * 0.7, y + (rnd() - 0.5) * 14, xs + len, y + (rnd() - 0.5) * 8); g.stroke();
      }
      for (let k = 0; k < 500; k++) { g.fillStyle = `rgba(${dark ? '20,8,0' : '255,240,210'},${0.03 + rnd() * 0.05})`; g.fillRect(x0 + rnd() * q, y0 + rnd() * q, 2 + rnd() * 3, 2 + rnd() * 3); }
      const gr = g.createLinearGradient(x0, y0, x0 + q, y0 + q);                // leichter Verlauf je Feld, damit es nicht flach wirkt
      gr.addColorStop(0, 'rgba(255,255,255,0.05)'); gr.addColorStop(1, 'rgba(0,0,0,0.08)'); g.fillStyle = gr; g.fillRect(x0, y0, q, q);
    }
    g.strokeStyle = 'rgba(20,8,0,0.35)'; g.lineWidth = 3;                       // feine Fugen
    for (let k = 0; k <= 8; k++) { g.beginPath(); g.moveTo(k * q, 0); g.lineTo(k * q, N); g.stroke(); g.beginPath(); g.moveTo(0, k * q); g.lineTo(N, k * q); g.stroke(); }
    const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; t.anisotropy = 8; return t;
  }
  function woodTexture(w, h, base, seed, repeat) {
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const g = c.getContext('2d'), rnd = rng(seed);
    g.fillStyle = `rgb(${base[0]},${base[1]},${base[2]})`; g.fillRect(0, 0, w, h);
    for (let k = 0; k < 260; k++) {
      const x = rnd() * w, a = 0.05 + rnd() * 0.15, dk = rnd() < 0.6;
      g.strokeStyle = dk ? `rgba(10,4,0,${a})` : `rgba(255,220,170,${a * 0.5})`; g.lineWidth = 1 + rnd() * 4;
      g.beginPath(); g.moveTo(x, 0); g.bezierCurveTo(x + (rnd() - 0.5) * 40, h * 0.3, x + (rnd() - 0.5) * 40, h * 0.7, x + (rnd() - 0.5) * 30, h); g.stroke();
    }
    const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat, repeat); t.anisotropy = 8; return t;
  }
  function softTexture() {                                                    // weicher Streifen (Rand läuft sanft aus) für die leuchtenden Bänder
    const c = document.createElement('canvas'); c.width = 256; c.height = 64; const g = c.getContext('2d');
    const gr = g.createLinearGradient(0, 0, 0, 64); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.35, 'rgba(255,255,255,0.85)'); gr.addColorStop(0.5, 'rgba(255,255,255,1)'); gr.addColorStop(0.65, 'rgba(255,255,255,0.85)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 256, 64);
    const t = new THREE.CanvasTexture(c); return t;
  }
  function squareGlowTexture() {
    const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
    const gr = g.createRadialGradient(64, 64, 4, 64, 64, 64); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.55, 'rgba(255,255,255,0.8)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c);
  }

  // ---------- Figuren ----------
  const lathe = (pts, seg = 56) => {
    const curve = new THREE.SplineCurve(pts.map(p => new THREE.Vector2(p[0], p[1])));
    return new THREE.LatheGeometry(curve.getPoints(pts.length * 9).map(v => new THREE.Vector2(Math.max(0, v.x), v.y)), seg);
  };
  const PROFILE = {
    P: [[0, 0], [0.36, 0], [0.37, 0.03], [0.33, 0.1], [0.22, 0.16], [0.15, 0.28], [0.125, 0.42], [0.2, 0.47], [0.22, 0.5], [0.12, 0.54], [0.05, 0.56]],
    R: [[0, 0], [0.4, 0], [0.41, 0.03], [0.37, 0.1], [0.26, 0.17], [0.2, 0.3], [0.2, 0.6], [0.3, 0.66], [0.33, 0.74], [0.33, 0.86], [0, 0.86]],
    B: [[0, 0], [0.39, 0], [0.4, 0.03], [0.36, 0.1], [0.25, 0.17], [0.17, 0.3], [0.13, 0.5], [0.19, 0.56], [0.21, 0.6], [0.14, 0.64], [0.1, 0.7], [0, 0.72]],
    Q: [[0, 0], [0.42, 0], [0.43, 0.03], [0.38, 0.11], [0.27, 0.19], [0.19, 0.36], [0.16, 0.6], [0.22, 0.68], [0.24, 0.72], [0.15, 0.77], [0.19, 0.95], [0.29, 1.24], [0.33, 1.38], [0.28, 1.4], [0, 1.4]],
    K: [[0, 0], [0.42, 0], [0.43, 0.03], [0.38, 0.11], [0.27, 0.19], [0.19, 0.36], [0.16, 0.6], [0.22, 0.68], [0.24, 0.72], [0.15, 0.77], [0.19, 0.95], [0.29, 1.2], [0.33, 1.32], [0.3, 1.34], [0, 1.34]],
    N: [[0, 0], [0.4, 0], [0.41, 0.03], [0.37, 0.1], [0.27, 0.17], [0.26, 0.2], [0, 0.2]],
  };
  function knightHead() {                                                     // Pferdekopf: Umriss, aufgeblasen mit Abschrägung
    const s = new THREE.Shape(), P = [[-0.24, 0], [-0.3, 0.22], [-0.28, 0.52], [-0.2, 0.8], [-0.08, 0.98], [0.0, 1.08], [0.07, 0.96], [0.12, 0.9], [0.3, 0.76], [0.42, 0.68], [0.45, 0.57], [0.39, 0.5], [0.26, 0.53], [0.15, 0.46], [0.22, 0.3], [0.26, 0.12], [0.24, 0]];
    s.moveTo(P[0][0], P[0][1]); P.slice(1).forEach(p => s.lineTo(p[0], p[1])); s.closePath();
    const g = new THREE.ExtrudeGeometry(s, { depth: 0.26, bevelEnabled: true, bevelThickness: 0.07, bevelSize: 0.07, bevelSegments: 5, curveSegments: 8 });
    g.computeBoundingBox(); g.translate(0, 0, -(g.boundingBox.max.z + g.boundingBox.min.z) / 2); g.computeVertexNormals(); return g;
  }
  const MATS = {
    w: () => THEME === 'bright' ? new THREE.MeshPhysicalMaterial({ color: 0xe9e0cb, roughness: 0.5, metalness: 0, clearcoat: 0.25, clearcoatRoughness: 0.4, emissive: 0x000000 })
      : new THREE.MeshPhysicalMaterial({ color: 0xece4d0, roughness: 0.34, metalness: 0, clearcoat: 0.5, clearcoatRoughness: 0.25, emissive: 0x000000 }),
    b: () => THEME === 'bright' ? new THREE.MeshPhysicalMaterial({ color: 0x0f0f14, roughness: 0.36, metalness: 0.1, clearcoat: 0.5, clearcoatRoughness: 0.25, emissive: 0x000000 })
      : new THREE.MeshPhysicalMaterial({ color: 0x0e0e15, roughness: 0.3, metalness: 0.25, clearcoat: 0.7, clearcoatRoughness: 0.2, emissive: 0x000000 }),
  };
  // Umriss (Wunsch des Nutzers 2026-12-13: Figuren, vor allem die weißen, mit stärkerer Kontur): „umgestülpte Hülle“, eine zweite Rückseiten-Hülle, entlang glatter Normalen nach außen geschoben
  function smoothNormals(g) {
    const pos = g.attributes.position, nor = g.attributes.normal, map = new Map(), key = i => Math.round(pos.getX(i) * 1e4) + ',' + Math.round(pos.getY(i) * 1e4) + ',' + Math.round(pos.getZ(i) * 1e4);
    for (let i = 0; i < pos.count; i++) { const k = key(i); let a = map.get(k); if (!a) { a = [0, 0, 0]; map.set(k, a); } a[0] += nor.getX(i); a[1] += nor.getY(i); a[2] += nor.getZ(i); }
    const out = new Float32Array(pos.count * 3);
    for (let i = 0; i < pos.count; i++) { const a = map.get(key(i)), l = Math.hypot(a[0], a[1], a[2]) || 1; out[i * 3] = a[0] / l; out[i * 3 + 1] = a[1] / l; out[i * 3 + 2] = a[2] / l; }
    g.setAttribute('normal', new THREE.BufferAttribute(out, 3)); return g;
  }
  const OUTLINE_W = { w: 0.05, b: 0.026 }, OUTLINE_COL = { w: 0x10131c, b: 0x2a2f3d };
  const outlineMat = (col, k, minY) => new THREE.ShaderMaterial({ side: THREE.BackSide, uniforms: { w: { value: OUTLINE_W[col] * k }, c: { value: new THREE.Color(OUTLINE_COL[col]) }, minY: { value: minY } },
    vertexShader: 'uniform float w; varying float vY; void main() { vY = position.y; vec3 p = position + normalize(normal) * w; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0); }',
    fragmentShader: 'uniform vec3 c; uniform float minY; varying float vY; void main() { if (vY < minY) discard; gl_FragColor = vec4(c, 1.0); }' });
  function makePiece(type, col) {
    const OLM = THEME === 'bright' ? { big: outlineMat(col, 1, 0.004), small: outlineMat(col, 0.45, -100) } : null;
    const grp = new THREE.Group(), mat = MATS[col](), add = (geo, x = 0, y = 0, z = 0, m = mat) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; grp.add(o);
      if (OLM && m === mat) { const big = geo.type === 'LatheGeometry' || geo.type === 'ExtrudeGeometry' || (geo.type === 'SphereGeometry' && geo.parameters.radius >= 0.18); const h = new THREE.Mesh(smoothNormals(geo.clone()), big ? OLM.big : OLM.small); h.castShadow = false; h.receiveShadow = false; o.add(h); }
      return o; };
    const dark = new THREE.MeshStandardMaterial({ color: 0x0a0a0c, roughness: 0.6 });
    add(lathe(PROFILE[type]));
    if (type === 'P') add(new THREE.SphereGeometry(0.19, 28, 20), 0, 0.68, 0);
    if (type === 'R') for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; const m = add(new THREE.BoxGeometry(0.15, 0.17, 0.13), Math.cos(a) * 0.255, 0.945, Math.sin(a) * 0.255); m.rotation.y = -a; }
    if (type === 'B') {
      const head = add(new THREE.SphereGeometry(0.2, 28, 20), 0, 0.93, 0); head.scale.set(1, 1.45, 1);
      add(new THREE.SphereGeometry(0.065, 16, 12), 0, 1.28, 0);
      const slit = add(new THREE.BoxGeometry(0.34, 0.035, 0.05), 0.02, 1.02, 0, dark); slit.rotation.z = 0.7; slit.castShadow = false;
    }
    if (type === 'Q' || type === 'K') {
      const top = type === 'Q' ? 1.4 : 1.34;
      if (type === 'Q') {
        for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; const sp = add(new THREE.ConeGeometry(0.05, 0.2, 10), Math.cos(a) * 0.27, top + 0.1, Math.sin(a) * 0.27); sp.rotation.z = -Math.cos(a) * 0.25; sp.rotation.x = Math.sin(a) * 0.25; add(new THREE.SphereGeometry(0.04, 10, 8), Math.cos(a) * 0.3, top + 0.2, Math.sin(a) * 0.3); }
        add(new THREE.SphereGeometry(0.1, 20, 16), 0, top + 0.1, 0);
      } else {
        add(new THREE.BoxGeometry(0.11, 0.4, 0.11), 0, top + 0.26, 0); add(new THREE.BoxGeometry(0.3, 0.1, 0.11), 0, top + 0.34, 0);
      }
    }
    if (type === 'N') {
      const head = add(knightHead(), 0, 0.17, 0); head.scale.set(0.82, 0.82, 0.9);
      const eye = (z) => add(new THREE.SphereGeometry(0.035, 10, 8), 0.21, 0.17 + 0.8 * 0.72, z, dark);
      eye(0.14); eye(-0.14);
    }
    grp.scale.setScalar(0.94);
    grp.userData = { type, col, mat, base: mat.color.getHex() };
    return grp;
  }

  // ---------- Szene ----------
  let bgCanvas = null, bgCtx = null, bgTex = null;
  function init() {
    if (R) return R;
    if (typeof THREE === 'undefined') throw new Error('three.js fehlt (render.js muss vendor/three.min.js laden)');
    const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: false, powerPreference: 'high-performance' });
    renderer.setPixelRatio(1); renderer.setSize(1080, 1920, false);
    renderer.outputEncoding = THREE.sRGBEncoding; renderer.toneMapping = THEME === 'bright' ? THREE.NoToneMapping : THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = THEME === 'bright' ? 1 : 0.8;
    renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    const scene = new THREE.Scene(); if (THEME === 'bright' && BG && window.ECO) { bgCanvas = document.createElement('canvas'); bgCanvas.width = ECO.W; bgCanvas.height = ECO.H; bgCtx = bgCanvas.getContext('2d'); bgTex = new THREE.CanvasTexture(bgCanvas); bgTex.encoding = THREE.sRGBEncoding; scene.background = bgTex; } else if (THEME === 'bright') scene.background = new THREE.Color(0x6e7fa0); else { scene.background = new THREE.Color(0x03040a); scene.fog = new THREE.FogExp2(0x03040a, 0.05); }
    const camera = new THREE.PerspectiveCamera(40, 1080 / 1920, 0.1, 80);

    // Licht: warme Lampe von rechts oben (Straßenlaterne), kaltes Mondlicht von links hinten, dazu zwei Punktlichter für Leuchtmarken
    let hemi, lamp, moon;
    if (THEME === 'bright') {                                                  // weiches Studiolicht: Himmelslicht, Hauptlicht von vorn oben, Aufheller von hinten
      hemi = new THREE.HemisphereLight(0xffffff, 0x8f98ac, 0.72); scene.add(hemi);
      lamp = new THREE.DirectionalLight(0xfff4e4, 1.0); lamp.position.set(3.5, 11, 7); lamp.target.position.set(0, 0, 0);
      lamp.castShadow = true; lamp.shadow.mapSize.set(2048, 2048); lamp.shadow.bias = -0.0004; lamp.shadow.radius = 4;
      Object.assign(lamp.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7, near: 2, far: 30 }); lamp.shadow.camera.updateProjectionMatrix();
      scene.add(lamp); scene.add(lamp.target);
      moon = new THREE.DirectionalLight(0xcfd8ff, 0.55); moon.position.set(-6, 5, -6); scene.add(moon);
    } else {
      hemi = new THREE.HemisphereLight(0x4a64a8, 0x120a06, 0.28); scene.add(hemi);
      lamp = new THREE.SpotLight(0xffb066, 1.5, 0, 0.62, 0.7, 1); lamp.position.set(4.5, 9.5, 5.5); lamp.target.position.set(0, 0, 0.3);
      lamp.castShadow = true; lamp.shadow.mapSize.set(2048, 2048); lamp.shadow.bias = -0.0003; lamp.shadow.radius = 4; lamp.shadow.camera.near = 3; lamp.shadow.camera.far = 30;
      scene.add(lamp); scene.add(lamp.target);
      moon = new THREE.DirectionalLight(0x86a8ff, 0.75); moon.position.set(-6, 6, -7); scene.add(moon);
    }
    const pl = [0, 1].map(() => { const l = new THREE.PointLight(0xff2030, 0, 5, 1.6); l.position.set(0, 1.4, 0); scene.add(l); return l; });

    // Tisch und Brett
    if (THEME === 'bright') {
      const table = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), bgTex ? new THREE.ShadowMaterial({ opacity: 0.38 }) : new THREE.MeshStandardMaterial({ color: 0x15171c, roughness: 0.85, metalness: 0 }));
      table.rotation.x = -Math.PI / 2; table.position.y = -0.002; table.receiveShadow = true; scene.add(table);
      const frame = new THREE.Mesh(new THREE.BoxGeometry(9.2, 0.25, 9.2), new THREE.MeshStandardMaterial({ color: 0x101216, roughness: 0.5 })); frame.position.y = 0.125; frame.castShadow = true; frame.receiveShadow = true; scene.add(frame);
      const fTop = new THREE.Mesh(new THREE.PlaneGeometry(9.2, 9.2), new THREE.MeshBasicMaterial({ map: brightFrameTexture() })); fTop.rotation.x = -Math.PI / 2; fTop.position.y = 0.2505; scene.add(fTop);
      const surf = new THREE.Mesh(new THREE.PlaneGeometry(8, 8), new THREE.MeshStandardMaterial({ map: boardTexture(), roughness: 0.62, metalness: 0 }));
      surf.rotation.x = -Math.PI / 2; surf.position.y = BY; surf.receiveShadow = true; scene.add(surf);
    } else {
    const table = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.MeshStandardMaterial({ map: woodTexture(1024, 1024, [34, 20, 10], 5, 5), roughness: 0.55, metalness: 0 }));
    table.rotation.x = -Math.PI / 2; table.position.y = -0.002; table.receiveShadow = true; scene.add(table);
    const frameMat = new THREE.MeshStandardMaterial({ map: woodTexture(512, 512, [46, 22, 9], 9, 2), roughness: 0.4, metalness: 0 });
    const frame = new THREE.Mesh(new THREE.BoxGeometry(9.1, 0.25, 9.1), frameMat); frame.position.y = 0.125; frame.castShadow = true; frame.receiveShadow = true; scene.add(frame);
    const lip = new THREE.Mesh(new THREE.BoxGeometry(8.16, 0.01, 8.16), new THREE.MeshStandardMaterial({ color: 0xb98a3a, roughness: 0.35, metalness: 0.6 })); lip.position.y = 0.2465; scene.add(lip);   // feine Messingeinfassung
    const surf = new THREE.Mesh(new THREE.PlaneGeometry(8, 8), new THREE.MeshStandardMaterial({ map: boardTexture(), roughness: 0.38, metalness: 0 }));
    surf.rotation.x = -Math.PI / 2; surf.position.y = BY; surf.receiveShadow = true; scene.add(surf);
    }

    // Figuren-Vorrat: je Art und Farbe genug Stücke, was nicht gebraucht wird, bleibt unsichtbar
    const pool = {}, need = { P: 8, R: 2, N: 2, B: 2, Q: 1, K: 1 };
    ['w', 'b'].forEach(col => Object.keys(need).forEach(tp => { pool[col + tp] = []; const extra = tp === 'Q' ? 1 : 0;
      for (let i = 0; i < need[tp] + extra; i++) { const p = makePiece(tp, col); p.visible = false; if (tp === 'N') p.userData.face = col === 'w' ? -1 : 1; scene.add(p); pool[col + tp].push(p); } }));

    // Marken: Feld-Leuchten, Bänder, Bögen
    const sqTex = squareGlowTexture(), softTex = softTexture();
    const glowSq = [0, 1, 2, 3].map(() => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 1.0), new THREE.MeshBasicMaterial({ map: sqTex, color: 0xff2030, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0 }));
      m.rotation.x = -Math.PI / 2; m.position.y = BY + 0.012; m.visible = false; scene.add(m); return m; });
    const ribbons = [0, 1, 2, 3].map(() => { const piv = new THREE.Group(); const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: softTex, color: 0xff2030, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0 }));
      m.rotation.x = -Math.PI / 2; piv.add(m); piv.position.y = BY + 0.02; piv.visible = false; scene.add(piv); return { piv, m }; });
    const arcs = {};
    const hl = [0, 1, 2, 3, 4, 5].map(() => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ color: 0xf2b633, transparent: true, opacity: 0.8, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.y = BY + 0.008; m.renderOrder = 1; m.visible = false; scene.add(m); return m; });
    const arrows = [0, 1, 2, 3].map(() => {
      const g = new THREE.Group(), mat = new THREE.MeshBasicMaterial({ color: 0xf2b633, transparent: true, opacity: 0.9, depthWrite: false, side: THREE.DoubleSide });
      const mk = geo => { const gg = new THREE.Group(), m = new THREE.Mesh(geo, mat); m.rotation.x = -Math.PI / 2; m.renderOrder = 3; gg.add(m); g.add(gg); return { g: gg, m }; };
      const segs = [mk(new THREE.PlaneGeometry(1, 1)), mk(new THREE.PlaneGeometry(1, 1))];
      const hs = new THREE.Shape(); hs.moveTo(0, 0); hs.lineTo(-0.5, 0.21); hs.lineTo(-0.5, -0.21); hs.closePath();
      const head = mk(new THREE.ShapeGeometry(hs)); g.visible = false; scene.add(g); return { g, mat, segs, head };
    });
    // Staubkörner im Lampenlicht
    const dn = 140, dg = new THREE.BufferGeometry(), dpos = new Float32Array(dn * 3), dr = rng(77);
    for (let i = 0; i < dn; i++) { dpos[i * 3] = (dr() - 0.5) * 14; dpos[i * 3 + 1] = 0.4 + dr() * 6; dpos[i * 3 + 2] = (dr() - 0.5) * 14; }
    dg.setAttribute('position', new THREE.BufferAttribute(dpos, 3));
    const dust = new THREE.Points(dg, new THREE.PointsMaterial({ color: 0xffd9a0, size: 0.045, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false })); dust.visible = THEME !== 'bright'; scene.add(dust);
    R = { renderer, scene, camera, lamp, moon, hemi, pl, pool, glowSq, ribbons, arcs, hl, arrows, dust, dpos0: dpos.slice(), THREE, bgTex, bgCtx, lampBase: THEME === 'bright' ? 1.0 : 1.5, moonBase: THEME === 'bright' ? 0.55 : 0.75 };
    return R;
  }

  function parseFen(fen) {
    const m = new Map();
    fen.split('/').forEach((row, j) => { let f = 0; for (const ch of row) { if (/\d/.test(ch)) f += +ch; else { m.set(String.fromCharCode(97 + f) + (8 - j), { col: ch === ch.toUpperCase() ? 'w' : 'b', type: ch.toUpperCase() }); f++; } } });
    return m;
  }
  const col3 = c => new THREE.Color(c);

  const HEAD = 0.5;                                                           // Länge der Pfeilspitze
  function drawArrow(o, ri, mk, a) {                                          // flacher Pfeil auf dem Brett; knight: true = L-Weg (erst die lange, dann die kurze Seite)
    const V = THREE.Vector2, P0 = new V(sqx(mk.from), sqz(mk.from)), P1 = new V(sqx(mk.to), sqz(mk.to)), pts = [P0];
    if (mk.knight) { const dx = P1.x - P0.x, dz = P1.y - P0.y; pts.push(Math.abs(dx) > Math.abs(dz) ? new V(P1.x, P0.y) : new V(P0.x, P1.y)); }
    pts.push(P1);
    const lens = []; let tot = 0; for (let i = 1; i < pts.length; i++) { const l = pts[i].distanceTo(pts[i - 1]); lens.push(l); tot += l; }
    const shown = ease(mk.grow === undefined ? 1 : mk.grow) * tot, shaft = Math.max(0, shown - HEAD), w = mk.w || 0.1;
    o.mat.color = col3(mk.color || '#f2b633'); o.mat.opacity = a; o.g.visible = true; o.g.position.y = BY + 0.03 + 0.004 * ri;
    let cum = 0;
    o.segs.forEach((sg, i) => {
      if (i >= lens.length) { sg.g.visible = false; return; }
      const l = Math.max(0, Math.min(lens[i], shaft - cum)), d = pts[i + 1].clone().sub(pts[i]);
      sg.g.visible = l > 0.001; sg.g.position.set(pts[i].x, 0, pts[i].y); sg.g.rotation.y = -Math.atan2(d.y, d.x); sg.m.scale.set(l, w, 1); sg.m.position.x = l / 2;
      cum += lens[i];
    });
    let acc = 0, tip = pts[0].clone(), ang = 0;
    for (let i = 0; i < lens.length; i++) {
      if (shown <= acc + lens[i] + 1e-6 || i === lens.length - 1) { const u = Math.max(0, Math.min(1, (shown - acc) / lens[i])), d = pts[i + 1].clone().sub(pts[i]); tip = pts[i].clone().add(d.clone().multiplyScalar(u)); ang = -Math.atan2(d.y, d.x); break; }
      acc += lens[i];
    }
    o.head.g.visible = shown > 0.25; o.head.g.position.set(tip.x, 0, tip.y); o.head.g.rotation.y = ang;
  }

  function frame(spec) {
    const key = JSON.stringify(spec);
    if (key === lastKey) return lastUrl;
    const r = init(), t = spec.t || 0, T = THREE;
    const st = parseFen(spec.fen), anim = [], falls = [];
    // Züge nacheinander anwenden
    for (const m of (spec.moves || [])) {
      const pc = st.get(m.from); if (!pc) continue;
      if (t >= m.t1) { const cap = st.get(m.to); if (cap && m.fall) falls.push({ pc: cap, m, q: t - m.t1 }); st.delete(m.from); st.set(m.to, pc); }
      else if (t >= m.t0) { st.delete(m.from); anim.push({ pc, m, u: ease((t - m.t0) / (m.t1 - m.t0)) }); }
    }
    // Figuren setzen
    const idx = {}; Object.values(r.pool).forEach(a => a.forEach(p => { p.visible = false; p.rotation.set(0, 0, 0); p.position.y = BY; p.userData.glow = 0; }));
    const place = (pc, x, y, z, rot) => {
      const k = pc.col + pc.type, i = idx[k] || 0; idx[k] = i + 1; const p = (r.pool[k] || [])[i]; if (!p) return null;
      p.visible = true; p.position.set(x, y, z);
      p.rotation.set(0, pc.type === 'N' ? (p.userData.face === -1 ? 0 : Math.PI) : (pc.col === 'b' ? Math.PI : 0), 0);   // Springer zeigen zur Seite (Profil von Weiß aus sichtbar): weiß nach rechts, schwarz nach links
      if (rot) { p.rotation.x += rot[0]; p.rotation.z += rot[2]; }
      return p;
    };
    const placed = {};
    st.forEach((pc, sq) => { placed[sq] = place(pc, sqx(sq), BY, sqz(sq)); });
    anim.forEach(({ pc, m, u }) => {
      const x = sqx(m.from) + (sqx(m.to) - sqx(m.from)) * u, z = sqz(m.from) + (sqz(m.to) - sqz(m.from)) * u, lift = (m.lift === undefined ? 0.45 : m.lift) * Math.sin(Math.PI * u);
      const p = place(pc, x, BY + lift, z); if (p) { placed['@' + m.from] = p; p.userData.moving = true; }
    });
    falls.forEach(({ pc, m, q }) => {
      const dx = sqx(m.to) - sqx(m.from), dz = sqz(m.to) - sqz(m.from), L = Math.hypot(dx, dz) || 1, ux = dx / L, uz = dz / L, a = Math.pow(clamp01(q / 0.5), 1.8) * 1.5, drop = clamp01((q - 0.45) / 0.6);
      const p = place(pc, sqx(m.to) + ux * (0.5 * a + 1.3 * drop), BY - 0.25 * drop, sqz(m.to) + uz * (0.5 * a + 1.3 * drop), [uz * a, 0, -ux * a]);
      if (p && q > 1.3) p.visible = false;
    });
    // Marken
    r.glowSq.forEach(m => { m.visible = false; }); r.hl.forEach(m => { m.visible = false; }); r.arrows.forEach(o => { o.g.visible = false; }); r.ribbons.forEach(o => { o.piv.visible = false; }); Object.values(r.arcs).forEach(a => { a.visible = false; });
    r.pl.forEach(l => { l.intensity = 0; });
    let gi = 0, ri = 0, li = 0, hi = 0, ai = 0;
    Object.values(r.pool).forEach(a => a.forEach(p => { p.userData.mat.color.setHex(p.userData.base); p.children.forEach(ch => { if (ch.material && ch.material.emissive) ch.material.emissive.setRGB(0, 0, 0); }); }));
    for (const mk of (spec.marks || [])) {
      const a = mk.a === undefined ? 1 : mk.a;
      if (mk.type === 'sq' && gi < r.glowSq.length && a > 0.001) {
        const m = r.glowSq[gi++]; m.visible = true; m.position.x = sqx(mk.sq); m.position.z = sqz(mk.sq); m.material.color = col3(mk.color || '#ff2030'); m.material.opacity = a; const s = mk.s || 1.25; m.scale.set(s, s, 1);
      } else if (mk.type === 'line' && ri < r.ribbons.length && (mk.grow === undefined ? 1 : mk.grow) > 0.001 && a > 0.001) {
        const o = r.ribbons[ri++], x0 = sqx(mk.from), z0 = sqz(mk.from), dx = sqx(mk.to) - x0, dz = sqz(mk.to) - z0, L = Math.hypot(dx, dz), g = ease(mk.grow === undefined ? 1 : mk.grow);
        o.piv.visible = true; o.piv.position.set(x0, BY + 0.02 + 0.003 * ri, z0); o.piv.rotation.y = -Math.atan2(dz, dx);
        o.m.scale.set(L * g, mk.w || 0.2, 1); o.m.position.x = L * g / 2; o.m.material.color = col3(mk.color || '#ff2030'); o.m.material.opacity = a;
      } else if (mk.type === 'arc' && a > 0.001 && (mk.grow === undefined ? 1 : mk.grow) > 0.001) {
        const k = mk.from + mk.to + (mk.h || 1.4);
        if (!r.arcs[k]) {
          const p0 = new T.Vector3(sqx(mk.from), BY + 0.5, sqz(mk.from)), p1 = new T.Vector3(sqx(mk.to), BY + 0.5, sqz(mk.to)), mid = p0.clone().add(p1).multiplyScalar(0.5); mid.y += mk.h || 1.4;
          const geo = new T.TubeGeometry(new T.QuadraticBezierCurve3(p0, mid, p1), 48, 0.045, 10, false);
          const mesh = new T.Mesh(geo, new T.MeshBasicMaterial({ color: 0xffc040, transparent: true, blending: T.AdditiveBlending, depthWrite: false, opacity: 0 })); r.scene.add(mesh); r.arcs[k] = mesh; mesh.userData.total = geo.index.count;
        }
        const mesh = r.arcs[k]; mesh.visible = true; mesh.material.color = col3(mk.color || '#ffc040'); mesh.material.opacity = a;
        mesh.geometry.setDrawRange(0, Math.floor(ease(mk.grow === undefined ? 1 : mk.grow) * mesh.userData.total / 60) * 60);
      } else if (mk.type === 'hl' && hi < r.hl.length && a > 0.001) {
        const m = r.hl[hi++]; m.visible = true; m.position.x = sqx(mk.sq); m.position.z = sqz(mk.sq); m.material.color = col3(mk.color || '#f2b633'); m.material.opacity = a;
      } else if (mk.type === 'arrow' && ai < r.arrows.length && a > 0.001 && (mk.grow === undefined ? 1 : mk.grow) > 0.001) {
        drawArrow(r.arrows[ai], ai, mk, a); ai++;
      } else if (mk.type === 'tint') {
        const p = placed[mk.sq]; if (p) p.userData.mat.color.set(p.userData.base).lerp(col3(mk.color || '#d2452e'), mk.k === undefined ? 1 : mk.k);
      } else if (mk.type === 'glow') {
        const p = placed[mk.sq]; if (p) p.children.forEach(ch => { if (ch.material && ch.material.emissive && ch.material.color.getHex() !== 0x0a0a0c) { const c = col3(mk.color || '#ff2030'); ch.material.emissive.setRGB(c.r * (mk.k || 0), c.g * (mk.k || 0), c.b * (mk.k || 0)); } });
      } else if (mk.type === 'light' && li < r.pl.length) {
        const l = r.pl[li++]; l.position.set(sqx(mk.sq), 1.5, sqz(mk.sq)); l.color = col3(mk.color || '#ff2030'); l.intensity = 14 * (mk.k || 0);
      }
    }
    // Licht und Kamera
    const fl = (spec.flicker || 0) * (0.5 * Math.sin(t * 23) + 0.3 * Math.sin(t * 37 + 1) + 0.2 * Math.sin(t * 61));
    r.lamp.intensity = r.lampBase * (spec.lamp === undefined ? 1 : spec.lamp) * (1 + 0.1 * fl); r.moon.intensity = r.moonBase * (spec.moon === undefined ? 1 : spec.moon);
    const cam = spec.cam || { pos: [0, 9, 11], look: [0, 0, 0.5], fov: 40 };
    r.camera.fov = cam.fov || 40; r.camera.position.set(...cam.pos); r.camera.up.set(0, 1, 0); r.camera.lookAt(...cam.look);
    if (cam.roll) r.camera.rotateZ(cam.roll);
    r.camera.updateProjectionMatrix();
    const dp = r.dust.geometry.attributes.position;
    for (let i = 0; i < dp.count; i++) { dp.array[i * 3] = r.dpos0[i * 3] + Math.sin(t * 0.3 + i) * 0.25; dp.array[i * 3 + 1] = r.dpos0[i * 3 + 1] + Math.sin(t * 0.21 + i * 1.7) * 0.2 - (t * 0.05) % 0.5; dp.array[i * 3 + 2] = r.dpos0[i * 3 + 2] + Math.cos(t * 0.27 + i) * 0.25; }
    dp.needsUpdate = true;
    if (r.bgTex) { ECO.draw(r.bgCtx, t, BG); r.bgTex.needsUpdate = true; }                  // Hintergrund bewegt sich mit der Zeit (Tiere atmen, Gras wiegt sich)
    r.renderer.render(r.scene, r.camera);
    lastUrl = r.renderer.domElement.toDataURL('image/jpeg', 0.92); lastKey = key;
    return lastUrl;
  }
  const svg = spec => { used = true; return `<image href="${frame(spec)}" x="0" y="0" width="1080" height="1920" preserveAspectRatio="none"/>`; };
  // render.js wartet nach jedem Bild darauf, dass der Browser das Bild gezeichnet hat
  window.FRAME_WAIT = () => { if (!used) return null; used = false; return new Promise(res => requestAnimationFrame(() => requestAnimationFrame(res))); };
  window.CH3D = { frame, svg, init, sqx, sqz, BY, setTheme: n => { THEME = n; }, setBackground: n => { BG = n; }, FEN: {
    A: 'rnbqkbnr/ppp2ppp/3p4/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R',      // nach 3. Lc4 (Schwarz am Zug)
    B: 'rn1qkbnr/ppp2p1p/3p2p1/4p3/2B1P1b1/2N2N2/PPPP1PPP/R1BQK2R',  // nach 4 … g6 (Weiß am Zug)
    C: 'rn1q1bnr/ppp1kB1p/3p2p1/4N3/4P3/2N5/PPPP1PPP/R1BbK2R',      // nach 6 … Ke7
  } };
})();
