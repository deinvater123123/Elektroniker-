// ARCHIV: 10-s-Vorschau (Stand 2026-12-12), der Vollbau steht in yusuf_nachtkrapp.js.
// „Yusuf und der Nachtkrapp“ – 10-s-Vorschau (Deutsch), Drehbuch: tiktok/scripts/yusuf_nachtkrapp_drehbuch.md (Szenen 1 bis 3, auf 10 s gerafft).
// Grafik nur als SVG-Zeichnung durch Claude (styles/toon_nk.js), ohne fal.ai: dunkler Comic-Anime-Stil wie Death Note
// (dicke Tuschelinien, Schraffur, Halbton-Punkte), Farben nur aus Straßenlaternen (warmes Orange) und Mondlicht (kaltes Blauweiß), rote Augen.
// Bildvibration: Standard (0,325), Wunsch des Nutzers wie bei Katze und Wolf. Ton: eigene finstere Jagdmusik (MUSIC.dread), kein ElevenLabs.
const NK = TOON.nk;

// Strahlen zum Bildmittelpunkt (Konzentrationslinien wie im Anime), flackern alle ~0,07 s
function rays(lt, n, col, alpha, r0) {
  const seed = Math.floor(lt * 14); let o = '';
  const rnd = (a, b) => { const h = Math.sin(seed * a + b * 78.233) * 43758.5453; return h - Math.floor(h); };
  for (let i = 0; i < n; i++) {
    const r1 = rnd(12.9898, i), r2 = rnd(39.346, i + 0.5);
    const a = (i + r1 * 0.8) / n * Math.PI * 2, w = (0.003 + r2 * 0.011) * Math.PI * 2, R = 1500, rr = r0 + r2 * 240;
    o += `<path d="M ${(540 + Math.cos(a) * rr).toFixed(1)} ${(960 + Math.sin(a) * rr).toFixed(1)} L ${(540 + Math.cos(a - w) * R).toFixed(1)} ${(960 + Math.sin(a - w) * R).toFixed(1)} L ${(540 + Math.cos(a + w) * R).toFixed(1)} ${(960 + Math.sin(a + w) * R).toFixed(1)} Z" fill="${col}" opacity="${alpha.toFixed(3)}"/>`;
  }
  return o;
}
const wash = (col, a) => `<rect width="1080" height="1920" fill="${col}" opacity="${a.toFixed(3)}"/>`;

const SCENES = [
  { // 1 (0 – 3,4 s) Hook: Yusuf rennt, über ihm der Nachtkrapp; bei 1,85 s Nahaufnahme mit Schlag
    dur: 3.4,
    cap: ['Yusuf rannte um sein *Leben.*', 'Hinter ihm: der *Nachtkrapp.*'],
    capT: [0.15, 1.9],
    shots: [
      { at: 0, z: [1.0, 1.14], pan: [0, 0, 0, 60],
        svg: (lt, t) => NK.street(lt, t, {
          front: NK.raven(lt, t, { x: 540 + 30 * Math.sin(lt * 1.7), y: 400, k: 0.98, flap: 1.35, eyes: 1, sack: true }) +
            NK.runner(lt, t, { x: 540, y: 1330, k: 2.15 }),
        }) },
      { at: 1.85, z: [1.4, 1.1], pan: [0, -40, 0, 20],
        svg: (lt, t) => NK.defs() + NK.sky(t, { mx: 760, my: 520, mr: 340 }) +
          NK.raven(lt, t, { x: 540, y: 900, k: 1.85, wing: 0.5, mouth: 0.3 + 0.7 * clamp(lt / 0.25, 0, 1), eyes: 1, sack: false }) },
    ],
    fx: lt => {
      let o = NK.vignette(0.55);
      if (lt >= 1.85 && lt < 1.92) o += `<rect width="1080" height="1920" fill="#fff" style="mix-blend-mode:difference"/>`;   // Schlag-Bild: Negativ
      if (lt >= 1.92 && lt < 2.5) o += rays(lt, 70, '#fff', 0.42 * (1 - (lt - 1.92) / 0.58), 560);
      if (lt >= 1.92 && lt < 2.2) o += wash('#ff1020', 0.3 * Math.exp(-(lt - 1.92) * 9));
      if (lt >= 1.92 && lt < 2.1) o += wash('#fff', 0.5 * Math.exp(-(lt - 1.92) * 18));
      return o;
    },
    sfx: [
      ['crickets', 0, 1.8, 0.08], ['wind', 0, 3.4, 0.09],
      ['pant', 0, 1.8, 0.1, 3.2], ['flaps', 0.05, 1.8, 0.22, 1.35],
      ['step', 0.2, 0.22], ['step', 0.54, 0.22], ['step', 0.89, 0.24], ['step', 1.23, 0.24], ['step', 1.58, 0.26],
      ['heart', 0.35, 0.5], ['heart', 0.85, 0.55], ['heart', 1.25, 0.6], ['heart', 1.6, 0.65],
      ['caw', 0.8, 0.3, 1.8], ['riser', 0.9, 0.95, 0.22],
      ['whoosh', 1.78, 0.35, 0.4],
      ['boom', 1.85, 0.62], ['stinger', 1.85, 1.7, 0.2], ['caws', 1.88, 2, 0.7, 1.6], ['roar', 1.9, 1.4, 0.3], ['thud', 1.85, 0.45],
      ['heart', 2.2, 0.6], ['heart', 2.55, 0.65], ['heart', 2.85, 0.7], ['heart', 3.1, 0.72], ['flaps', 2.2, 1.2, 0.2, 1.5],
    ],
    shake: [[1.85, 0.6, 12]],
  },
  { // 2 (3,4 – 6,8 s) Big Question: Yusuf mit Angstgesicht, Tasche mit Boxhandschuhen (gepflanzt), Blick die Straße hinunter zur Haustür
    dur: 3.4, trans: 'cut',          // harter Schnitt auf den Schlag (kein Schwarz-Übergang)
    cap: ['Noch *zweihundert* Meter bis zur Haustür.', 'Schafft er *es?*'],
    capT: [0.15, 1.85],
    shots: [
      { at: 0, z: [1.0, 1.1], pan: [0, 0, 0, 30],
        svg: (lt, t) => NK.street(lt, t, { vy: 760, mx: 220, my: 540, mr: 260, endZ: 60,
          front: NK.yusuf(lt, t, { x: 560, y: 690, k: 0.92, fear: 1, pant: 1, look: [-10, -6], red: 0.9 }) }) },
      { at: 1.75, z: [1.0, 1.35], pan: [0, 0, 0, 0],
        svg: (lt, t) => NK.street(lt, t, { endZ: 34, endLit: true, litRate: 0.5,
          front: NK.raven(lt, t, { x: 540, y: 470 + 20 * Math.sin(lt * 2), k: 1.05, flap: 1.5, eyes: 1, sack: false }) }) },
    ],
    fx: lt => NK.vignette(0.55) + (lt >= 1.75 && lt < 1.95 ? rays(lt, 40, '#fff', 0.16 * (1 - (lt - 1.75) / 0.2), 700) : ''),
    sfx: [
      ['wind', 0, 3.4, 0.09], ['pant', 0, 1.75, 0.16, 3.6],
      ['step', 0.0, 0.26], ['step', 0.34, 0.26], ['step', 0.69, 0.28], ['step', 1.03, 0.28], ['step', 1.38, 0.3],
      ['heart', 0.1, 0.7], ['heart', 0.45, 0.72], ['heart', 0.8, 0.75], ['heart', 1.13, 0.78], ['heart', 1.45, 0.8],
      ['whoosh', 1.68, 0.3, 0.35], ['flaps', 1.75, 1.65, 0.34, 1.5], ['caw', 2.3, 0.4, 1.6],
      ['riser', 1.9, 1.5, 0.26],
      ['heart', 1.85, 0.8], ['heart', 2.15, 0.82], ['heart', 2.42, 0.85], ['heart', 2.67, 0.88], ['heart', 2.9, 0.9], ['heart', 3.1, 0.92],
    ],
    shake: [[1.75, 0.25, 6]],
  },
  { // 3 (6,8 – 10 s) Oma sagte immer …: Kirchturm, Uhr springt auf 00:01, Glockenschlag, Krähen fliegen auf, Nachtkrapp vor dem Mond mit roten Augen
    dur: 3.2,
    cap: ['Oma sagte *immer:*', 'Wer nachts noch draußen ist,', 'den holt der *Nachtkrapp.*'],
    capT: [0.15, 1.0, 2.0],
    shots: [
      { at: 0, z: [1.0, 1.1], pan: [0, 30, 0, -40],
        svg: (lt, t) => {
          const q = clamp((lt - 1.3) / 1.2, 0, 1), e = (1 - q) * (1 - q);
          return NK.tower(lt, t, { tick: 0.45, bell: 1.1,
            behind: NK.raven(lt, t, { x: 820 + 900 * e, y: 400 - 60 * e, k: 0.55 + 0.45 * q, flap: 1.6, eyes: clamp((lt - 1.9) / 0.5, 0, 1), sack: false }) });
        } },
    ],
    fx: lt => NK.vignette(0.6) + (lt >= 2.3 && lt < 2.45 ? wash('#ff1020', 0.2 * (1 - (lt - 2.3) / 0.15)) : ''),
    sfx: [
      ['wind', 0, 3.2, 0.08], ['crickets', 0, 1.1, 0.05],
      ['clocktick', 0.45, 0.5],
      ['churchbell', 1.1, 0.75, 98, 5.5], ['thud', 1.1, 0.35],
      ['crows', 1.15, 1.6, 0.5],
      ['riser', 1.3, 1.2, 0.22], ['flaps', 1.7, 1.5, 0.3, 1.6],
      ['boom', 2.5, 0.6], ['stinger', 2.5, 1.5, 0.22], ['caws', 2.52, 2, 0.7, 1.7], ['roar', 2.55, 1.2, 0.28],
    ],
    shake: [[1.1, 0.5, 6], [2.5, 0.55, 11]],
  },
];

histVideo({
  rain: false, embers: false, noPill: true, captionStyle: 'toon', grade: 0.4,
  mix: { sfx: 0.8, vox: 0.8, music: 2.4, master: 0.95, duckMusic: 0.45 },   // Musik etwa 1 LU über den Effekten (gemessen: Musik allein −14,4, Effekte allein −15,7 LUFS)
  voice: { pause: [0], firstWord: { 0: 0.2 } },
  music(at) {
    const T = at(SCENES.length), a1 = at(1), a2 = at(2), R = 1.85, P = a1 + 1.75, BELL = a2 + 1.1, FIN = a2 + 2.5;
    return [
      ['dread', 0, T, {
        bpm: 96,
        arc: [[0, 0.55], [R - 0.05, 0.62], [R, 0.92], [a1 - 0.05, 0.78], [a1, 0.6], [P - 0.05, 0.72], [P, 0.82], [a2 - 0.1, 0.96], [a2, 0.1], [BELL - 0.1, 0.15], [BELL + 0.05, 0.6], [FIN, 1], [T, 1]],
        sync: [R, a1, P, a2, BELL + 0.05],
        hits: [[0, 0.5], [R, 1], [a1, 0.5], [BELL, 0.45], [FIN, 1]],
        shepard: [[P, a2 - 0.1], [BELL + 0.1, FIN + 0.1]],
        gaps: [[a2 - 0.03, a2 + 0.45]],
        mix: {},
      }],
    ];
  },
  scenes: SCENES,
});
