// „Yusuf und die Monster“, Probe der ersten 5 s als reine SVG-Vektorzeichnung (Wunsch des Nutzers 2026-12-12: „ohne fal.ai“).
// Gleicher Look wie das Referenzvideo (flache 2D-Figuren, dünne dunkle Konturen, riesiger weißer Mond, tiefes Marineblau,
// warme Laterne als einziger warmer Akzent, Monster als schwarze Silhouette mit roten Augen), aber alles per Code gezeichnet
// (styles/toon.js): keine Bildkosten, gleiche Figuren in jeder Einstellung, echte Bewegung (Zittern, Rennen, Augen, Mantel).
// Plan: Deutsch zuerst. Bis etwa Sekunde 40 gruselig (Monster jagen den Jungen Yusuf), dann Bruch: Yusuf lässt die Monster dumm aussehen.
// Dieselben Untertitel, Effekte und Soundeffekte wie videos/yusuf_ref.js (fal-Fassung bleibt im Repo).
const SCENES = [
  { // 0 – Straße mit Augen im Dunkeln, Yusuf blickt zurück, Monster auf dem Dach (Schlag bei 3,3 s)
    dur: 5.0,
    cap: tr(['Yusuf was being *hunted.*', 'He *turned around…*', 'And *it* was huge.'],
      ['Yusuf wurde *gejagt.*', 'Er *drehte* sich um…', 'Und *es* war riesig.']),
    capT: [0.15, 1.8, 3.4],
    shots: [
      { at: 0, svg: (lt, t) => TOON.street(lt, t), z: [1.0, 1.24], pan: [0, 0, 0, 170] },
      { at: 1.7, svg: (lt, t) => TOON.yusufScene(lt, t), z: [1.05, 1.18], pan: [0, 40, 0, 90] },
      { at: 3.3, svg: (lt, t) => TOON.roofScene(lt, t, 3.3), z: [1.45, 1.15], pan: [-120, -320, -60, 0] },     // Zoom-Schlag: erst ganz nah am Kopf, dann zurück
      { at: 3.55, svg: (lt, t) => TOON.roofScene(lt, t, 3.3), z: [1.15, 1.25], pan: [-60, 0, -40, -60] },       // danach langsames Heranfahren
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
