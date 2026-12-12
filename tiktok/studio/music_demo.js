// Hörprobe der Filmmusik (score.js, Ereignis 'epic'): node tiktok/studio/music_demo.js <ausgabe.wav> [optionen-json]
// Die Spannungskurve folgt der geplanten Ratten-Geschichte (70 s): ruhiger Anfang, Aufbau mit Streicher-Puls, Taiko, Blech und Shepard-Ton,
// großer Schlag bei 40 s, Senke (Jäger) ab 52 s, zweiter Schlag bei 62 s, warme Auflösung in A-Dur.
const { renderAudio, wavBuffer } = require('./sfx.js');
const fs = require('fs');
const T = 70;
const base = {
  arc: [[0, 0.16], [5, 0.2], [10, 0.38], [15, 0.52], [20, 0.62], [25, 0.72], [30, 0.82], [37, 0.95], [40, 1], [50, 1], [52, 0.55], [60, 0.6], [62, 0.85], [64, 0.3], [70, 0.1]],
  shepard: [14, 40], hits: [[40, 1], [62, 0.7]], sync: [40, 62], ending: 'major', endLen: 6,
};
const opts = Object.assign({}, base, process.argv[3] ? JSON.parse(process.argv[3]) : {});
const t0 = Date.now();
const mix = renderAudio([{ type: 'epic', t: 0, args: [T, opts] }], T, { music: 1, master: 0.7 });
fs.writeFileSync(process.argv[2] || 'musik_demo.wav', wavBuffer(mix));
console.log('Musikprobe fertig in', ((Date.now() - t0) / 1000).toFixed(1), 's');
