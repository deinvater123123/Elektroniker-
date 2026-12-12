// „Ratte in New York“, realistische Fassung im Traum-Stil (Vorschau der ersten 5 s, Stand 2026-12-12).
// Hook: Eine Ratte taucht in einer Toilette auf (selten, aber real). Dann der Schnitt nach unten: Familie aus etwa sechs Ratten in der Kanalisation.
// Bilder: assets/rat_dream/ (flux/dev, Stil wie Wolf: Indigo und Schwarz, Silhouetten mit Randlicht, Bernstein als Akzent; echte Braunratten).
// Grundlage „etwa sechs Ratten“: Corrigan (National Geographic 2019): „In a sewer I'll see a half dozen rats“.
const RV = 'rat_dream/';
const HR = (a, b, en, de) => ({ bpm: [a, b], label: tr(en, de) });

const SCENES = [
  { // 0 – Hook: Toilette, dann Schnitt zur Familie darunter
    dur: 5.0,
    cap: tr(['*New York.* Two a.m.', 'Below him: a *family of six.*'], ['*New York.* Zwei Uhr nachts.', 'Unter ihm: eine *Familie aus sechs.*']),
    capT: [0.1, 2.7],
    hud: HR(330, 390, 'RAT · SURFACING', 'RATTE · TAUCHT AUF'),
    shots: [
      { at: 0, img: RV + 'a_toilet.jpg', z: [1.0, 1.25], pan: [0, 0, 0, 0] },
      { at: 2.6, img: RV + 'c_family_ledge.jpg', z: [1.25, 1.45], pan: [0, 0, 0, 0] },
    ],
    sfx: [['drip', 0.2, 0.12], ['bubbles', 0.4, 1.8, 0.12], ['chitter', 1.5, 0.22, 2], ['splash', 2.2, 0.15], ['whoosh', 2.5, 0.18, 0.5],
      ['wind', 2.6, 2.4, 0.04], ['drip', 3.0, 0.1, 1500], ['patter', 3.5, 0.2], ['chitter', 4.0, 0.22, 4]],
    shake: [[2.5, 0.4, 5]],
  },
];

histVideo({
  rain: false, embers: true, embersColor: '#FFD9A0', hudAlpha: 0.62, noPill: true, captionStyle: 'serif', grade: 0.34, handheld: 1.5,
  mix: { sfx: 1.0, vox: 0.8, music: 1.9, master: 0.95, duckMusic: 0.45, narrReverb: 0.3 },
  voice: { pause: [0], firstWord: { 0: 0.2 } },
  music(at) {
    const T = at(SCENES.length), M = [];
    const riff = [55, 55, 65.41, 55];
    M.push(['drone', 0, T, 55, 0.05]);
    M.push(['pad', 0, T, [110, 130.8, 164.8], 0.045]);
    // Rhythmus im Tempo der Herzfrequenz: 16tel-Raster = ein Herzschlag, Viertel = Herzfrequenz / 4
    const s = SCENES[0];
    for (let lt = 0.05, n = 0; lt < s.dur - 0.1; n++) {
      const bpm = lerp(s.hud.bpm[0], s.hud.bpm[1], lt / s.dur), st = 60 / bpm, x = at(0, lt);
      if (n % 2 === 0) M.push(['nhat', x, 0.022]);
      if (n % 4 === 0) { M.push(['heart', x, 0.4]); M.push(['bass', x, riff[((n / 4) | 0) % 4], st * 3.2, 0.06]); }
      lt += st;
    }
    M.push(['boom', at(0, 2.6), 0.25]);
    return M;
  },
  scenes: SCENES,
});
