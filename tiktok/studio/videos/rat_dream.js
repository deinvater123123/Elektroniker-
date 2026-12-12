// „Ratte in New York“, realistische Fassung im Traum-Stil (Vorschau der ersten 5 s, Stand 2026-12-12).
// Wunsch des Nutzers: keine Familie. Er ist immer mit zwei oder drei Ratten zusammen, nur wenn er aus der Toilette kommt, ist er allein.
// Hook: Er taucht allein in einer Toilette auf (selten, aber real). Dann der Schnitt nach unten: Ego-Blick am Kanal, zwei Ratten vor ihm.
// Bilder: assets/rat_dream/ (flux/dev, Stil wie Wolf: Indigo und Schwarz, Silhouetten mit Randlicht, Bernstein als Akzent; echte Braunratten).
const RV = 'rat_dream/';
const HR = (a, b, en, de) => ({ bpm: [a, b], label: tr(en, de) });

const SCENES = [
  { // 0 – Hook: allein in der Toilette, dann Schnitt zu ihm mit zwei Ratten im Kanal
    dur: 5.0,
    cap: tr(['*New York.* Two a.m.', 'He is *never alone.* Except tonight.', 'Below, *two or three others* stay close.'],
      ['*New York.* Zwei Uhr nachts.', 'Er ist *nie allein.* Außer heute Nacht.', 'Unten bleiben *zwei oder drei andere* ganz nah.']),
    capT: [0.1, 1.4, 3.4],
    hud: HR(330, 390, 'RAT · SURFACING', 'RATTE · TAUCHT AUF'),
    shots: [
      { at: 0, img: RV + 'a_toilet.jpg', z: [1.0, 1.25], pan: [0, 0, 0, 0] },
      { at: 3.3, img: RV + 'd_family_ego.jpg', z: [1.0, 1.1], pan: [0, 60, 0, 140] },
    ],
    sfx: [['drip', 0.2, 0.12], ['bubbles', 0.4, 1.8, 0.12], ['chitter', 1.2, 0.2, 1], ['splash', 3.0, 0.15], ['whoosh', 3.25, 0.18, 0.5],
      ['wind', 3.3, 1.7, 0.04], ['drip', 3.6, 0.1, 1500], ['patter', 3.8, 0.2], ['patter', 4.3, 0.2], ['chitter', 4.5, 0.22, 4]],
    shake: [[3.2, 0.4, 5]],
  },
];

histVideo({
  rain: false, embers: true, embersColor: '#FFD9A0', hudAlpha: 0.62, noPill: true, captionStyle: 'serif', grade: 0.34, handheld: 1.5,
  mix: { sfx: 1.0, vox: 0.8, music: 0.6, master: 0.95, duckMusic: 0.45, narrReverb: 0.3 },   // Musik 0,6: nach dem Schlag etwa 4 LU über den Effekten, im ruhigen Anfang etwas darunter
  voice: { pause: [0], firstWord: { 0: 0.2 } },
  music(at) {
    // Eigene Filmmusik (score.js, Ereignis 'epic', ohne KI-Dienst): ruhiger Anfang mit Klavier und Herzschlag, beim Schnitt nach unten (3,3 s) der große Schlag,
    // danach treibende Streicher, Blech und Taiko. 16tel-Noten bei 96 bpm = 384 Schläge pro Minute, im Bereich des Rattenpulses.
    const T = at(SCENES.length);
    return [['epic', 0, T, { bpm: 96, arc: [[0, 0.16], [2.9, 0.17], [3.3, 0.7], [T, 0.75]], hits: [[3.3, 0.8]], sync: [3.3], shepard: [], ending: 'none' }]];
  },
  scenes: SCENES,
});
