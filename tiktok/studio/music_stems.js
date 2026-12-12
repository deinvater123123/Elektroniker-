// Pegel jeder Schicht der Filmmusik einzeln (alle anderen stumm, fester Faktor wie die Gesamtmischung, ohne Hall): node tiktok/studio/music_stems.js
// Ausgabe: RMS in dBFS für ruhig (2-8 s), mittel (22-28 s) und Höhepunkt (42-50 s). Damit lässt sich die Balance ohne Hören abgleichen (Tabelle G in score.js).
const { MUSIC, SR } = require('./sfx.js');
const T = 70, layers = ['organ', 'strings', 'cello', 'brass', 'sub', 'piano', 'theme', 'heart', 'ostinato', 'taiko', 'shepard', 'air', 'hits', 'ending'];
const base = { arc: [[0, 0.16], [5, 0.2], [10, 0.38], [15, 0.52], [20, 0.62], [25, 0.72], [30, 0.82], [37, 0.95], [40, 1], [50, 1], [52, 0.55], [60, 0.6], [62, 0.85], [64, 0.3], [70, 0.1]],
  shepard: [14, 40], hits: [[40, 1], [62, 0.7]], sync: [40, 62], ending: 'major', endLen: 6, hall: 0 };
const rms = (b, a, z) => { let s = 0, n = 0; for (let i = Math.round(a * SR); i < Math.round(z * SR); i++) { s += b[i] * b[i]; n++; } return 10 * Math.log10(s / n + 1e-12); };
const run = o => { const b = new Float32Array(T * SR); MUSIC.epic(b, 0, T, Object.assign({}, base, o)); return b; };
const all = run({}), g = MUSIC.epic.lastGain;
const row = (n, b) => console.log(n.padEnd(10), [rms(b, 2, 8), rms(b, 22, 28), rms(b, 42, 50)].map(v => v.toFixed(1).padStart(7)).join(' '));
console.log('Schicht      ruhig  mittel  Gipfel   (RMS dBFS, ohne Hall, fester Faktor ' + g.toFixed(3) + ')');
row('GESAMT', all);
for (const l of layers) row(l, run({ gain: g, mute: layers.filter(x => x !== l) }));
