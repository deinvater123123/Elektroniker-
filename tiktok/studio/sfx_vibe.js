// Volti Studio – moderne, leichte Hintergrundmusik für die Alltags-Folgen von Akh Ahmed und Tim Gioh (MUSIC.vibe, 2026-12-15).
// Wunsch des Nutzers: „eine Musik im Hintergrund wie hier“ (Referenzvideo, Bildschirmaufnahme eines TikToks; Messung: Bass-Puls etwa 105 bpm, −17,5 LUFS mit Sprecher).
// Eigene Synthese, kein Sample und kein Nachbau eines Stücks. Wird von sfx.js geladen: require('./sfx_vibe')(SFX, MUSIC, { SR, TAU, noiseGen, add }).
//
// Ereignis ['vibe', t, dauer, { bpm: 105, vol: 1, swing: 0.06, intro: 1, drums: 1, sub: 1, pad: 1, keys: 1, pump: 0.45, hits: [[s, stärke], …], swells: [s, …], end: true }]
//   Akkordfolge Am – F – C – G (je ein Takt). Schichten: warmer Pad-Akkord (verstimmte Sägezähne, Tiefpass) mit Sidechain-Pumpen auf jedem Kick, trockener Kick,
//   Klatschen auf 2 und 4, rollende Hi-Hats, 808-Bass mit Tonhöhengleiten (Sättigung, damit er auch auf dem Handy zu hören ist), Glocken-Plucks als Melodie.
//   `intro`: Takte nur mit Pad und Hi-Hat. `hits`: Schläge (Kick + Sub-Boom + Rauschen) auf Szenenwechseln (Sekunden ab Start der Musik).
//   `swells`: Zeiten, VOR denen ein 0,9 s langer Riser (steigendes Rauschen) aufläuft, zum Beispiel vor einem Schlag. `end`: Schlussakkord 1,6 s vor dem Ende.
//   Die Lautstärke wird auf das 99,7-%-Perzentil = 0,3 * vol normiert (wie bei den anderen Musikstücken).
module.exports = function (SFX, MUSIC, { SR, TAU, noiseGen, add }) {
  const mtof = m => 440 * Math.pow(2, (m - 69) / 12);

  const vibe = (buf, t0, dur, o = {}) => {
    const bpm = o.bpm || 105, st = 60 / bpm / 4, N = Math.round(dur * SR), W = new Float32Array(N), P = new Float32Array(N);   // P = Pad (wird vom Kick gepumpt)
    const sw = o.swing === undefined ? 0.06 : o.swing, intro = o.intro === undefined ? 1 : o.intro;
    const L = k => (o[k] === undefined ? 1 : o[k]);
    const nz = noiseGen(2929);
    const put = (t, len, fn, A = W) => { const a = Math.round(t * SR), n = Math.min(len, N - a); for (let i = 0; i < n; i++) if (a + i >= 0) A[a + i] += fn(i / SR, i); };
    const kicks = [];                                                   // Zeiten aller Kicks, für das Sidechain-Pumpen des Pads

    // ---------- Stimmen ----------
    const kick = (t, g) => { kicks.push(t); let ph = 0; put(t, Math.round(0.3 * SR), (tt) => { ph += TAU * (44 + 90 * Math.exp(-tt / 0.028)) / SR; return g * (Math.sin(ph) * Math.exp(-tt / 0.13) + 0.35 * nz() * Math.exp(-tt / 0.004)); }); };
    const clap = (t, g) => { let lp1 = 0, lp2 = 0; put(t, Math.round(0.26 * SR), (tt) => {
      const x = nz(); lp1 += (x - lp1) * 0.55; lp2 += (lp1 - lp2) * 0.55;
      const burst = [0, 0.011, 0.022].reduce((s, d) => s + (tt >= d ? Math.exp(-(tt - d) / 0.006) : 0), 0);
      return g * (lp1 - lp2) * 3.4 * (burst * 0.5 + 0.7 * Math.exp(-tt / 0.07));
    }); };
    const hat = (t, g, open) => { let lp = 0; put(t, Math.round((open ? 0.2 : 0.06) * SR), (tt) => { const x = nz(); lp += (x - lp) * 0.78; return g * (x - lp) * Math.exp(-tt / (open ? 0.07 : 0.012)); }); };
    const sub = (t, m, len, g) => {                                     // 808: Gleiten von einer Quinte darüber, gesättigt
      const f = mtof(m); let ph = 0;
      put(t, Math.round((len + 0.2) * SR), (tt, i) => {
        ph += TAU * f * (1 + 0.5 * Math.exp(-tt / 0.035)) / SR;
        const y = Math.tanh(1.8 * Math.sin(ph)) * 0.8 + 0.2 * Math.sin(2 * ph) * Math.exp(-tt / 0.2);
        return g * y * Math.min(1, i / (0.003 * SR)) * Math.exp(-tt / (len * 0.55 + 0.08)) * (tt < len ? 1 : Math.exp(-(tt - len) / 0.05));
      });
    };
    const pad = (t, notes, len, g) => notes.forEach((m, j) => {          // warm: drei verstimmte Sägezähne, einfacher Tiefpass, langsames Ein- und Ausschwingen
      const f = mtof(m); const ph = [0, 0, 0]; let y1 = 0;
      put(t, Math.round((len + 0.5) * SR), (tt, i) => {
        let s = 0;
        [0.996, 1, 1.004].forEach((d, q) => { ph[q] = (ph[q] + f * d / SR) % 1; s += 2 * ph[q] - 1; });
        y1 += (s / 3 - y1) * (0.05 + 0.04 * Math.sin(tt * 0.9 + j));
        return g * y1 * Math.min(1, tt / 0.12) * (tt < len ? 1 : Math.exp(-(tt - len) / 0.2));
      }, P);
    });
    const bell = (t, m, g) => {                                         // Glocken-Pluck
      const f = mtof(m); let ph = 0;
      put(t, Math.round(1.1 * SR), (tt, i) => {
        ph += TAU * f / SR;
        return g * (Math.sin(ph) + 0.3 * Math.sin(2.76 * ph) * Math.exp(-tt / 0.25) + 0.12 * Math.sin(5.4 * ph) * Math.exp(-tt / 0.1)) * Math.exp(-tt / 0.4) * Math.min(1, i / (0.001 * SR));
      });
    };
    const riser = (tEnd, len, g) => { let lp = 0; put(tEnd - len, Math.round(len * SR), (tt) => { const k = tt / len, x = nz(); lp += (x - lp) * (0.02 + 0.6 * k * k); return g * (x - lp * 0.6) * k * k; }); };

    // ---------- Noten ----------
    const CH = [   // Am, F, C, G: Pad-Akkord, Basston, Melodie als [Schritt, MIDI]
      { pad: [57, 60, 64], root: 33, mel: [[0, 81], [3, 76], [8, 79], [11, 76], [14, 72]] },
      { pad: [53, 57, 60], root: 29, mel: [[0, 77], [3, 81], [8, 84], [11, 81], [14, 77]] },
      { pad: [55, 60, 64], root: 36, mel: [[0, 79], [3, 84], [8, 86], [11, 84], [14, 79]] },
      { pad: [55, 59, 62], root: 31, mel: [[0, 79], [3, 83], [8, 86], [11, 83], [14, 74]] },
    ];
    const KICK = [0, 7, 10], SUB = [[0, 6], [7, 2], [10, 4]];            // [Schritt, Länge in Schritten]
    const endT = o.end === false ? Infinity : dur - 1.6, steps = Math.floor(dur / st), g = L('vol');
    for (let s = 0; s < steps; s++) {
      const bar = Math.floor(s / 16), k = s % 16, t = s * st + (k % 2 ? sw * st : 0);
      if (t >= endT) break;
      const c = CH[bar % 4];
      if (k === 0 && L('pad')) pad(t, c.pad, 16 * st, 0.2 * L('pad') * g);
      if (L('drums')) {
        if (k % 2 === 0) hat(t, (k % 4 === 0 ? 0.42 : 0.26) * g); else if (bar % 4 === 3 && k >= 13) hat(t, 0.2 * g); else hat(t, 0.07 * g);
        if (k === 6 && bar % 2) hat(t, 0.25 * g, true);
      }
      if (bar >= intro) {
        if (L('drums')) {
          if (KICK.includes(k)) kick(t, (k === 7 ? 0.5 : 0.85) * g);
          if (k === 4 || k === 12) clap(t, 0.55 * g);
        }
        if (L('sub')) SUB.forEach(([bk, len]) => { if (bk === k) sub(t, c.root + (k === 7 ? 12 : 0), len * st, (k === 7 ? 0.5 : 0.8) * L('sub') * g); });
      }
      if (bar >= intro && L('keys')) c.mel.forEach(([mk, m]) => { if (mk === k) bell(t, m, 0.2 * L('keys') * g); });
    }
    // ---------- Schluss: Akkord mit Auflösung ----------
    if (endT < Infinity) {
      pad(endT, [57, 60, 64, 69], 1.1, 0.26 * g); sub(endT, 33, 1.0, 0.8 * g); kick(endT, 0.85 * g);
      [81, 84, 88].forEach((m, j) => bell(endT + j * 0.09, m, 0.22 * g));
    }
    // ---------- Akzente und Riser ----------
    (o.swells || []).forEach(ts => riser(ts, 0.9, 0.22 * g));
    (o.hits || []).forEach(([th, gh = 1]) => { kick(th, 0.9 * gh * g); sub(th, 33, 0.9, 0.9 * gh * g); let lp = 0; put(th, Math.round(0.6 * SR), (tt) => { const x = nz(); lp += (x - lp) * 0.3; return 0.3 * gh * g * (x - lp) * Math.exp(-tt / 0.22); }); });

    // ---------- Sidechain-Pumpen: nur das Pad weicht jedem Kick (kurzer Einbruch, dann Rückkehr), danach zur Mischung addieren ----------
    const pump = o.pump === undefined ? 0.45 : o.pump;
    kicks.forEach(tk => { const a = Math.round(tk * SR), n = Math.round(0.22 * SR); for (let i = 0; i < n && a + i < N; i++) if (a + i >= 0) P[a + i] *= 1 - pump * Math.exp(-i / (0.08 * SR)); });
    for (let i = 0; i < N; i++) W[i] += P[i];

    // ---------- Lautheit und Ein-/Ausblendung ----------
    const smp = []; for (let i = 0; i < N; i += 8) smp.push(Math.abs(W[i]));
    smp.sort((a, b) => a - b);
    const gain = o.gain !== undefined ? o.gain : 0.3 * L('vol') / Math.max(1e-6, smp[Math.floor(smp.length * 0.997)] || 1);
    const fi = Math.round(0.12 * SR), fo = Math.round((o.fade === undefined ? 0.4 : o.fade) * SR), s0 = Math.round(t0 * SR);
    for (let i = 0; i < N; i++) add(buf, s0, i, W[i] * gain * Math.min(1, i / fi, (N - i) / fo));
  };
  MUSIC.vibe = vibe;
};
