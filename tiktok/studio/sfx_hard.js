// Volti Studio – Hardstyle für die Erklärvideos (2026-12-13, Wunsch des Nutzers: „eine Art Hardstyle-Musik“). Alles synthetisch, keine Fremd-Samples.
// Wird von sfx.js geladen: require('./sfx_hard')(SFX, MUSIC, { SR, TAU, noiseGen, add }).
//
// Ereignis ['hardstyle', t, dauer, { bpm: 150, vol: 1, intro: 1, kick: 1, bass: 1, stabs: 1, lead: 1, hats: 1, hits: [[s, 'ding'|'sparkle', stärke], …], end: true }]
//   Akkordfolge Am – F – C – G (je ein Takt, 4 Schläge), Tempo 150 bpm, Vierviertel-Kick.
//   Schichten: verzerrter Kick mit langem Sub-Ausklang (Tonhöhe fällt schnell), „rollender“ Bass auf den drei Sechzehnteln nach jedem Kick (Säge, übersteuert,
//   vom Kick geduckt), Clap auf 2 und 4, offene Hi-Hat auf den Zwischenschlägen, Euphoric-Stabs (verstimmte Sägen) auf den Zwischenschlägen,
//   hohe Lead-Melodie ab dem zweiten Takt nach dem Intro. `intro`: Takte nur mit Hi-Hat, Akkord und Snare-Wirbel (Aufbau). `end`: letzter Akkord mit Kick 1,2 s vor dem Ende.
//   Die Lautstärke wird auf p99,7 = 0,3 * vol normiert.
module.exports = function (SFX, MUSIC, { SR, TAU, noiseGen, add }) {
  const mtof = m => 440 * Math.pow(2, (m - 69) / 12);

  MUSIC.hardstyle = (buf, t0, dur, o = {}) => {
    const bpm = o.bpm || 150, beat = 60 / bpm, st = beat / 4, N = Math.round(dur * SR), W = new Float32Array(N);
    const intro = o.intro === undefined ? 1 : o.intro, L = k => (o[k] === undefined ? 1 : o[k]);
    const nz = noiseGen(4242);
    const put = (t, len, fn) => { const a = Math.round(t * SR), n = Math.min(len, N - a); for (let i = 0; i < n; i++) if (a + i >= 0) W[a + i] += fn(i / SR, i); };
    const saw = (ph, f) => { let y = 0; const h = Math.max(1, Math.min(14, Math.floor(7000 / f))); for (let k = 1; k <= h; k++) y += Math.sin(k * ph) / k; return y * 0.64; };

    // ---------- Stimmen ----------
    const kick = (t, g) => {                                              // Kick: Tonhöhe fällt von 200 auf 48 Hz, übersteuert, langer Sub-Ausklang
      let ph = 0;
      put(t, Math.round(0.42 * SR), tt => {
        ph += TAU * (48 + 160 * Math.exp(-tt / 0.02)) / SR;
        const body = Math.tanh(2.6 * Math.sin(ph)) * Math.exp(-tt / 0.2);
        return g * (0.95 * body + 0.35 * nz() * Math.exp(-tt / 0.003));
      });
    };
    const clap = (t, g) => { let lp = 0, ph = 0; [0, 0.012, 0.024, 0.04].forEach((d, j) => put(t + d, Math.round(0.16 * SR), tt => { const x = nz(); lp += (x - lp) * 0.35; ph = x - lp; return g * ph * 2.4 * Math.exp(-tt / (j === 3 ? 0.07 : 0.01)); })); };
    const hat = (t, len, g) => { let lp = 0; put(t, Math.round(len * SR), tt => { const x = nz(); lp += (x - lp) * 0.7; return g * (x - lp) * Math.exp(-tt / (len * 0.28)); }); };
    const roll = (t, len, g) => { let lp = 0; put(t, Math.round(len * SR), (tt, i) => { const x = nz(); lp += (x - lp) * 0.5; return g * (x - lp) * 2 * (0.25 + 0.75 * tt / len) * (((tt * 1 / st * 2) % 1) < 0.5 ? 1 : 0.2); }); };
    const rbass = (t, m, len, g) => {                                      // rollender Bass: Säge, stark verzerrt, schneller Abfall
      const f = mtof(m); let ph = 0;
      put(t, Math.round((len + 0.03) * SR), (tt, i) => {
        ph += TAU * f / SR;
        const y = Math.tanh(2.4 * (saw(ph, f) + 0.6 * Math.sin(ph)));
        return g * y * Math.min(1, i / (0.003 * SR)) * (tt < len ? 1 : Math.exp(-(tt - len) / 0.012)) * (0.5 + 0.5 * Math.exp(-tt / 0.07));
      });
    };
    const stab = (t, notes, len, g) => notes.forEach(m => {                // Euphoric-Stab: fünf verstimmte Sägen
      const f = mtof(m), ph = [0, 1, 2, 3, 4].map(k => k * 1.3), dt = [-0.012, -0.005, 0, 0.005, 0.012];
      put(t, Math.round((len + 0.12) * SR), (tt, i) => {
        let y = 0; for (let k = 0; k < 5; k++) { ph[k] += TAU * f * (1 + dt[k]) / SR; y += saw(ph[k], f); }
        return g * 0.2 * y * Math.min(1, i / (0.004 * SR)) * (tt < len ? 1 : Math.exp(-(tt - len) / 0.05)) * (0.55 + 0.45 * Math.exp(-tt / 0.12));
      });
    });
    const lead = (t, m, len, g) => {                                       // hohe Lead-Säge mit Vibrato
      const f = mtof(m); let ph = 0;
      put(t, Math.round((len + 0.15) * SR), (tt, i) => {
        ph += TAU * f * (1 + 0.004 * Math.sin(TAU * 5.5 * tt)) / SR;
        return g * Math.tanh(1.6 * saw(ph, f)) * Math.min(1, i / (0.004 * SR)) * (tt < len ? 1 : Math.exp(-(tt - len) / 0.06));
      });
    };
    const bell = (t, m, g) => {
      const f = mtof(m); let ph = 0;
      put(t, Math.round(1.1 * SR), (tt, i) => { ph += TAU * f / SR; return g * (Math.sin(ph) + 0.33 * Math.sin(2.76 * ph) * Math.exp(-tt / 0.25)) * Math.exp(-tt / 0.45) * Math.min(1, i / (0.001 * SR)); });
    };

    // ---------- Noten ----------
    const CH = [   // Am, F, C, G: Stab-Akkord, Bass-Grundton, Lead (Schritt, MIDI)
      { stab: [57, 60, 64, 69], root: 45, lead: [[0, 81], [3, 84], [6, 88], [8, 84], [11, 81], [14, 76]] },
      { stab: [53, 57, 60, 65], root: 41, lead: [[0, 84], [3, 81], [6, 77], [8, 81], [11, 84], [14, 89]] },
      { stab: [55, 60, 64, 67], root: 48, lead: [[0, 79], [3, 84], [6, 88], [8, 91], [11, 88], [14, 84]] },
      { stab: [55, 59, 62, 67], root: 43, lead: [[0, 86], [3, 83], [6, 79], [8, 83], [11, 86], [14, 91]] },
    ];
    const steps = Math.floor(dur / st), endT = o.end ? dur - 1.2 : Infinity;
    for (let s = 0; s < steps; s++) {
      const t = s * st, bar = Math.floor(s / 16), k = s % 16, c = CH[bar % 4], g = L('vol');
      if (t >= endT) break;
      if (bar < intro) {                                                    // Aufbau: Hi-Hat, Akkord, Snare-Wirbel im letzten Schlag
        if (L('hats') && k % 4 === 2) hat(t, 0.12, 0.2 * g);
        if (k === 0) stab(t, c.stab, beat * 3.6, 0.5 * g);
        if (k >= 12) roll(t, st, 0.5 * g * (0.4 + (k - 12) * 0.2));
        continue;
      }
      if (k % 4 === 0 && L('kick')) kick(t, 0.9 * g);
      if (k === 4 || k === 12) clap(t, 0.35 * g);
      if (L('hats')) { if (k % 4 === 2) hat(t, 0.16, 0.28 * g); else if (k % 2 === 1) hat(t, 0.04, 0.08 * g); }
      if (L('bass') && k % 4 !== 0) rbass(t, c.root + (k % 4 === 3 ? 12 : 0), st * 0.85, 0.55 * g);
      if (L('stabs') && (k === 2 || k === 6 || k === 10 || k === 14)) stab(t, c.stab, st * 3, 0.5 * g);
      if (bar >= intro + 1 && L('lead')) c.lead.forEach(([mk, m]) => { if (mk === k) lead(t, m, st * 2.6, 0.2 * g); });
    }
    if (endT < Infinity) { const g = L('vol'); kick(endT, 1.0 * g); stab(endT, [57, 60, 64, 69], 1.0, 0.6 * g); rbass(endT, 33, 0.8, 0.6 * g); [81, 84, 88, 93].forEach((m, j) => bell(endT + j * 0.06, m, 0.18 * g)); }
    (o.hits || []).forEach(([th, kind = 'ding', gh = 1]) => {
      if (kind === 'sparkle') [84, 88, 91, 96].forEach((m, j) => bell(th + j * 0.06, m, 0.2 * gh * L('vol')));
      else bell(th, 91, 0.24 * gh * L('vol'));
    });

    // ---------- Lautheit und Ein-/Ausblendung ----------
    const smp = []; for (let i = 0; i < N; i += 8) smp.push(Math.abs(W[i]));
    smp.sort((a, b) => a - b);
    const gain = o.gain !== undefined ? o.gain : 0.3 * L('vol') / Math.max(1e-6, smp[Math.floor(smp.length * 0.997)] || 1);
    const fi = Math.round(0.05 * SR), fo = Math.round((o.fade === undefined ? 0.4 : o.fade) * SR), s0 = Math.round(t0 * SR);
    for (let i = 0; i < N; i++) add(buf, s0, i, W[i] * gain * Math.min(1, i / fi, (N - i) / fo));
  };
};
