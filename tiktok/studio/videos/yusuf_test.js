// „Yusuf und die Monster“, Probe der ersten 5 s im neuen Toon-Horror-Stil (Stand 2026-12-12).
// Plan des Nutzers: Deutsch zuerst. Bis etwa Sekunde 40 gruselig und dramatisch (Monster jagen den Jungen Yusuf), dann Bruch:
// Yusuf lässt die Monster einfach nur dumm aussehen. Stilvorbild: 2D-Cartoon mit Nachtstimmung, riesigem Mond, warmen Laternen,
// leuchtend roten Monsteraugen, dicke weiße Untertitel mit schwarzem Rand und roten Schlüsselwörtern (nur Muster, nichts kopiert).
// Bilder: assets/yusuf_test/ (flux/dev). Hier nur als Standbilder mit Kamerafahrt; echte Figurenbewegung wäre ein späterer Ausbau.
const YV = 'yusuf_test/';

const SCENES = [
  { // 0 – Straße mit Augen im Dunkeln, Yusuf blickt zurück, Monster auf dem Dach (Knall bei 3,3 s)
    dur: 5.0,
    cap: tr(['Yusuf was being *hunted.*', 'He *turned around…*', 'And *it* was huge.'],
      ['Yusuf wurde *gejagt.*', 'Er *drehte* sich um…', 'Und *es* war riesig.']),
    capT: [0.15, 1.8, 3.4],
    shots: [
      { at: 0, img: YV + 'a_street.jpg', z: [1.0, 1.24], pan: [0, 0, 0, 170] },
      { at: 1.7, img: YV + 'b_yusuf.jpg', z: [1.05, 1.22], pan: [0, 0, 110, -50] },
      { at: 3.3, img: YV + 'c_monster.jpg', z: [1.0, 1.18], pan: [0, 40, 0, -120] },
    ],
    // Blitz beim Auftauchen des Monsters (weißer Schlag, klingt in 0,3 s ab)
    fx: lt => (lt >= 3.3 && lt < 3.62) ? `<rect width="1080" height="1920" fill="#fff" opacity="${(0.75 * Math.exp(-(lt - 3.3) * 13)).toFixed(3)}"/>` : '',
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
    // Leise Bedrohung unter der Szene: tiefer Brummton mit kleiner Sekunde (reibt), enger Klangteppich; nach dem Knall nur noch der Brummton
    const T = at(SCENES.length);
    return [
      ['drone', 0, T, 55, 0.1], ['drone', 0, 3.3, 58.27, 0.07],
      ['pad', 0, 3.3, [110, 116.54, 164.81], 0.03],
    ];
  },
  scenes: SCENES,
});
