// „Yusuf und die Monster“, Probe der ersten 5 s im Stil des Referenzvideos (Wunsch des Nutzers 2026-12-12: „genauso will ich das haben“).
// Plan: Deutsch zuerst. Bis etwa Sekunde 40 gruselig und dramatisch (Monster jagen den Jungen Yusuf), dann Bruch: Yusuf lässt die Monster dumm aussehen.
// Look der Referenz (TikTok von LittleTimmy, nur Stil, Figuren und Geschichte sind neu): flache 2D-Vektor-Figuren mit dünnen dunklen Konturen und
// kaum Schattierung, riesiger weißer Mond mit weichem Schein, tiefes Marineblau, warme Laterne als einziger warmer Akzent, Monster als fast
// schwarze Silhouette mit roten Augen, dicke weiße Untertitel mit schwarzem Rand und roten Schlüsselwörtern.
// Bilder: assets/yusuf_ref/ (fal-ai/nano-banana/edit mit zwei zugeschnittenen Referenz-Einzelbildern als Stil-Vorbild, Skript fal_ref.sh).
// Die Anime-Fassung (videos/yusuf_anime.js) und die weichere erste Fassung (videos/yusuf_test.js) bleiben im Repo.
const YV = 'yusuf_ref/';

// Strahlen zum Bildmittelpunkt (Konzentrationslinien wie im Anime). Alle ~0,07 s neue Strahlen, damit sie flackern.
function rays(lt, n, col, alpha, r0) {
  const seed = Math.floor(lt * 14); let o = '';
  const rnd = (a, b) => { const h = Math.sin(seed * a + b * 78.233) * 43758.5453; return h - Math.floor(h); };
  for (let i = 0; i < n; i++) {
    const r1 = rnd(12.9898, i), r2 = rnd(39.346, i + 0.5);
    const a = (i + r1 * 0.8) / n * Math.PI * 2, w = (0.003 + r2 * 0.011) * Math.PI * 2, R = 1500, rr = r0 + r2 * 240;
    o += `<path d="M ${(540 + Math.cos(a) * rr).toFixed(1)} ${(960 + Math.sin(a) * rr).toFixed(1)} L ${(540 + Math.cos(a - w) * R).toFixed(1)} ${(960 + Math.sin(a - w) * R).toFixed(1)} L ${(540 + Math.cos(a + w) * R).toFixed(1)} ${(960 + Math.sin(a + w) * R).toFixed(1)} Z" fill="${col}" opacity="${alpha}"/>`;
  }
  return o;
}

// Rotes Augenpaar mit Schein, in Bildkoordinaten (x, y = Mitte, d = Abstand der Augen, r = Augenradius, a = Helligkeit, blink 1 = offen)
const EG = `<defs><radialGradient id="eg"><stop offset="0" stop-color="#FF2A1F" stop-opacity="0.75"/><stop offset="0.45" stop-color="#FF2A1F" stop-opacity="0.25"/><stop offset="1" stop-color="#FF2A1F" stop-opacity="0"/></radialGradient></defs>`;
function eyePair(x, y, d, r, a, blink = 1) {
  if (a <= 0.01) return '';
  const ry = Math.max(0.6, r * 0.62 * blink);
  const eye = cx => `<circle cx="${cx.toFixed(1)}" cy="${y}" r="${(r * 3.4).toFixed(1)}" fill="url(#eg)"/>` +
    `<ellipse cx="${cx.toFixed(1)}" cy="${y}" rx="${r}" ry="${ry.toFixed(2)}" fill="#FF2B2B"/><ellipse cx="${cx.toFixed(1)}" cy="${y}" rx="${(r * 0.4).toFixed(2)}" ry="${(ry * 0.45).toFixed(2)}" fill="#FFD8C8"/>`;
  return `<g opacity="${Math.min(1, a).toFixed(2)}">${eye(x - d / 2)}${eye(x + d / 2)}</g>`;
}
// Augenpaare auf der Straße: [x, y, Abstand, Größe, Start, Phase]; die ersten fünf liegen auf den winzigen Augen im Bild selbst
const EYES = [
  [768, 1514, 24, 1.0, 0.10, 0.0], [310, 1534, 26, 1.1, 0.30, 0.7], [178, 1554, 23, 1.2, 0.50, 1.3], [87, 1569, 26, 1.3, 0.70, 0.4], [928, 1578, 23, 1.2, 0.90, 1.9],
  [560, 1545, 22, 0.9, 1.10, 2.4], [430, 1592, 26, 1.0, 1.30, 0.9], [850, 1602, 28, 1.2, 1.50, 1.6],
];
const streetEyes = lt => EG + EYES.map(([x, y, d, s, t0, ph]) => {
  if (lt < t0) return '';
  const k = Math.min(1, (lt - t0) / 0.25), blink = ((lt * 0.9 + ph) % 1) > 0.93 ? 0.15 : 1;
  return eyePair(x, y, d, 7 * s, k * (0.8 + 0.2 * Math.sin(lt * 7 + ph * 5)), blink);
}).join('');
// Monsteraugen: beim Auftauchen (3,3 s) flackern sie hell, danach pulsieren sie; kleiner Begleiter auf dem Schornstein blinzelt
const monsterEyes = t => {
  const l = t - 3.3, a = l < 0.35 ? (Math.sin(l * 90) > 0 ? 1 : 0.3) : 0.6 + 0.3 * Math.sin(l * 5);
  return EG + eyePair(343, 604, 57, 11, a) + eyePair(807, 1183, 25, 5, 0.85, ((t * 0.9) % 1) > 0.92 ? 0.15 : 1);
};

const SCENES = [
  { // 0 – Straße mit Augen im Dunkeln, Yusuf blickt zurück, Monster auf dem Dach (Schlag bei 3,3 s)
    dur: 5.0,
    cap: tr(['Yusuf was being *hunted.*', 'He *turned around…*', 'And *it* was huge.'],
      ['Yusuf wurde *gejagt.*', 'Er *drehte* sich um…', 'Und *es* war riesig.']),
    capT: [0.15, 1.8, 3.4],
    shots: [
      { at: 0, img: YV + 'a_street.jpg', z: [1.0, 1.24], pan: [0, 0, 0, 170], over: lt => streetEyes(lt) },
      { at: 1.7, img: YV + 'b_yusuf.jpg', z: [1.2, 1.34], pan: [0, 290, 40, 320] },    // Gesicht über der Untertitelzeile halten (unterer Bildrand bleibt im Bild)
      { at: 3.3, img: YV + 'c_monster.jpg', z: [1.45, 1.15], pan: [-170, -110, -60, 0], over: (lt, t) => monsterEyes(t) },   // Zoom-Schlag: erst ganz nah, dann zurück
      { at: 3.55, img: YV + 'c_monster.jpg', z: [1.15, 1.25], pan: [-60, 0, -40, -60], over: (lt, t) => monsterEyes(t) },   // danach langsames Heranfahren
    ],
    fx: lt => {
      let o = '';
      if (lt >= 1.7 && lt < 3.3) o += rays(lt, 48, '#fff', 0.13, 780);                                        // leichte Konzentrationslinien beim Rennen
      if (lt >= 3.3 && lt < 3.37) o += `<rect width="1080" height="1920" fill="#fff" style="mix-blend-mode:difference"/>`;   // Schlag-Bild: Negativ
      if (lt >= 3.37 && lt < 3.95) o += rays(lt, 70, '#fff', 0.5 * (1 - (lt - 3.37) / 0.58), 560);          // Linien beim Auftauchen, klingen ab
      if (lt >= 3.37 && lt < 3.62) o += `<rect width="1080" height="1920" fill="#fff" opacity="${(0.6 * Math.exp(-(lt - 3.37) * 14)).toFixed(3)}"/>`;
      return o;
    },
    sfx: [
      ['crickets', 0, 3.2, 0.09], ['wind', 0, 5, 0.07],
      ['roar', 0.75, 1.1, 0.16], ['scratch', 1.3, 0.1, 5],                       // fernes Knurren und Krallen auf dem Asphalt
      ['heart', 1.0, 0.45], ['heart', 1.6, 0.5], ['heart', 2.15, 0.55], ['heart', 2.65, 0.6], ['heart', 3.08, 0.65],
      ['whoosh', 1.62, 0.3, 0.4],                                                 // Schnitt zu Yusuf
      ['pant', 1.7, 1.6, 0.14, 3.4],
      ['step', 1.8, 0.2], ['step', 2.03, 0.2], ['step', 2.26, 0.22], ['step', 2.49, 0.22], ['step', 2.72, 0.24], ['step', 2.95, 0.24],
      ['riser', 2.35, 0.9, 0.25],
      ['boom', 3.3, 0.62], ['stinger', 3.3, 1.7, 0.2], ['roar', 3.34, 1.6, 0.4], ['thud', 3.3, 0.45],
    ],
    shake: [[3.3, 0.6, 10]],
  },
];

histVideo({
  rain: false, embers: false, noPill: true, captionStyle: 'toon', grade: 0.3,
  mix: { sfx: 1.0, vox: 0.8, music: 1.0, master: 0.95, duckMusic: 0.45 },
  voice: { pause: [0], firstWord: { 0: 0.2 } },
  music(at) {
    // Leise Bedrohung unter der Szene: tiefer Brummton mit kleiner Sekunde (reibt), enger Klangteppich; nach dem Schlag nur noch der Brummton
    const T = at(SCENES.length);
    return [
      ['drone', 0, T, 55, 0.1], ['drone', 0, 3.3, 58.27, 0.07],
      ['pad', 0, 3.3, [110, 116.54, 164.81], 0.03],
    ];
  },
  scenes: SCENES,
});
