// Volti Studio – leichte, unterhaltsame Musik für die Schach-Erklärvideos (Groove, 2026-12-13). Alles synthetisch, keine Fremd-Samples.
// Wird von sfx.js geladen: require('./sfx_groove')(SFX, MUSIC, { SR, TAU, noiseGen, add }).
//
// Ereignis ['groove', t, dauer, { bpm: 100, vol: 1, swing: 0.12, intro: 1, bass: 1, melody: 1, drums: 1, hits: [[s, 'ding'|'sparkle', stärke], …], end: true }]
//   Akkordfolge C – Am – F – G (je ein Takt), Tempo 100 bpm, leichter Swing.
//   Schichten: E-Piano (FM) mit Akkorden auf den Zwischenschlägen, weicher runder Bass (Sinus mit Obertönen, damit er auch auf dem Handy zu hören ist),
//   Kick ohne Wucht, Fingerschnipsen statt Snare, Hi-Hat, Marimba-Melodie ab dem zweiten Takt, optional Glöckchen-Akzente (`hits`, Sekunden ab Start der Musik).
//   `intro`: Anzahl der Takte nur mit E-Piano und Hi-Hat. `end`: letzter Akkord mit Auflösung 1,9 s vor dem Ende, danach Ausklang.
//   Die Lautstärke wird auf das 99,7-%-Perzentil = 0,3 * vol normiert (wie bei den anderen Musikstücken).
module.exports = function (SFX, MUSIC, { SR, TAU, noiseGen, add }) {
  const mtof = m => 440 * Math.pow(2, (m - 69) / 12);

  const groove = (buf, t0, dur, o = {}) => {
    const bpm = o.bpm || 100, st = 60 / bpm / 4, N = Math.round(dur * SR), W = new Float32Array(N);
    const sw = o.swing === undefined ? 0.12 : o.swing, intro = o.intro === undefined ? 1 : o.intro;
    const L = k => (o[k] === undefined ? 1 : o[k]);
    const nz = noiseGen(1717);
    const put = (t, len, fn) => { const a = Math.round(t * SR), n = Math.min(len, N - a); for (let i = 0; i < n; i++) if (a + i >= 0) W[a + i] += fn(i / SR, i); };

    // ---------- Stimmen ----------
    const kick = (t, g) => { let ph = 0; put(t, Math.round(0.25 * SR), (tt) => { ph += TAU * (46 + 70 * Math.exp(-tt / 0.03)) / SR; return g * (Math.sin(ph) * Math.exp(-tt / 0.1) + 0.5 * nz() * Math.exp(-tt / 0.004)); }); };
    const snap = (t, g) => { let lp1 = 0, lp2 = 0; put(t, Math.round(0.14 * SR), (tt) => { const x = nz(); lp1 += (x - lp1) * 0.5; lp2 += (lp1 - lp2) * 0.5; return g * ((lp1 - lp2) * 3.2 * Math.exp(-tt / 0.03) + 0.35 * Math.sin(TAU * 1250 * tt) * Math.exp(-tt / 0.012)); }); };
    const hat = (t, g) => { let lp = 0; put(t, Math.round(0.06 * SR), (tt) => { const x = nz(); lp += (x - lp) * 0.75; return g * (x - lp) * Math.exp(-tt / 0.014); }); };
    const bass = (t, m, len, g) => {
      const f = mtof(m); let ph = 0;
      put(t, Math.round((len + 0.15) * SR), (tt, i) => {
        ph += TAU * f / SR;
        const y = 0.75 * Math.sin(ph) + 0.62 * Math.sin(2 * ph) * Math.exp(-tt / 0.3) + 0.3 * Math.sin(3 * ph) * Math.exp(-tt / 0.15);
        return g * y * Math.min(1, i / (0.006 * SR)) * (tt < len ? 1 : Math.exp(-(tt - len) / 0.04)) * (0.65 + 0.35 * Math.exp(-tt / 0.18));
      });
    };
    const keys = (t, notes, len, g) => notes.forEach((m, j) => {          // E-Piano: FM mit abklingendem Index
      const f = mtof(m); let ph = 0;
      put(t + j * 0.007, Math.round((len + 0.6) * SR), (tt, i) => {
        ph += TAU * f / SR;
        const y = Math.sin(ph + (0.8 + 2.0 * Math.exp(-tt / 0.1)) * Math.sin(ph)) + 0.22 * Math.sin(2 * ph + 0.7 * Math.sin(2 * ph)) * Math.exp(-tt / 0.2);
        return g * y * Math.exp(-tt / 0.6) * Math.min(1, i / (0.002 * SR)) * (tt < len ? 1 : Math.exp(-(tt - len) / 0.1));
      });
    });
    const pluck = (t, m, g) => {                                         // Marimba: kurzer heller Anschlag, schneller Abfall
      const f = mtof(m); let ph = 0;
      put(t, Math.round(0.7 * SR), (tt, i) => {
        ph += TAU * f / SR;
        return g * (Math.sin(ph) + 0.4 * Math.sin(4 * ph) * Math.exp(-tt / 0.05) + 0.12 * Math.sin(9.2 * ph) * Math.exp(-tt / 0.02)) * Math.exp(-tt / 0.17) * Math.min(1, i / (0.0015 * SR));
      });
    };
    const bell = (t, m, g) => {                                          // Glöckchen
      const f = mtof(m); let ph = 0;
      put(t, Math.round(1.4 * SR), (tt, i) => {
        ph += TAU * f / SR;
        return g * (Math.sin(ph) + 0.33 * Math.sin(2.76 * ph) * Math.exp(-tt / 0.3) + 0.14 * Math.sin(5.4 * ph) * Math.exp(-tt / 0.15)) * Math.exp(-tt / 0.55) * Math.min(1, i / (0.001 * SR));
      });
    };

    // ---------- Noten ----------
    const CH = [   // Takt 1 bis 4: C, Am, F, G (Akkord für das E-Piano, Basston, Melodie als [Schritt, MIDI])
      { keys: [55, 59, 64, 67], root: 48, mel: [[0, 76], [3, 79], [6, 84], [8, 83], [10, 79], [12, 76]] },
      { keys: [57, 60, 64, 67], root: 45, mel: [[0, 81], [3, 76], [6, 72], [8, 76], [10, 81], [12, 84]] },
      { keys: [53, 57, 60, 64], root: 41, mel: [[0, 77], [3, 81], [6, 84], [8, 81], [10, 77], [12, 72]] },
      { keys: [55, 59, 62, 65], root: 43, mel: [[0, 79], [3, 83], [6, 86], [8, 83], [10, 79], [12, 74]] },
    ];
    const BASSP = [[0, 0, 3], [3, 12, 1.5], [6, 7, 2], [8, 0, 2.5], [11, 7, 1.5]];   // [Schritt, Halbtöne über dem Grundton, Länge in Schritten]
    const COMP = [[0, 0.55, 3.2], [6, 0.8, 1.6], [10, 0.8, 1.6], [14, 0.6, 1.2]];    // [Schritt, Stärke, Länge in Schritten]
    const endT = o.end === false ? Infinity : dur - 1.9;
    const steps = Math.floor(dur / st);
    for (let s = 0; s < steps; s++) {
      const bar = Math.floor(s / 16), k = s % 16, t = s * st + (k % 2 ? sw * st : 0);
      if (t >= endT) break;
      const c = CH[bar % 4], g = L('vol');
      COMP.forEach(([ck, a, len]) => { if (ck === k) keys(t, c.keys, len * st, 0.15 * a * g); });
      if (k % 2 === 0 && L('drums')) hat(t, (k % 4 === 0 ? 0.5 : 0.3) * g); else if (L('drums')) hat(t, 0.1 * g);
      if (bar >= intro) {
        if (L('drums')) {
          if (k === 0 || k === 8 || (k === 14 && bar % 2)) kick(t, (k === 14 ? 0.18 : 0.3) * g);
          if (k === 4 || k === 12) snap(t, 0.5 * g);
        }
        if (L('bass')) BASSP.forEach(([bk, semi, len]) => { if (bk === k) bass(t, c.root + semi, len * st * 0.9, 0.3 * g); });
      }
      if (bar >= intro + 1 && L('melody')) c.mel.forEach(([mk, m]) => { if (mk === k) pluck(t, m, 0.34 * g); });
    }
    // ---------- Schluss: Auflösung nach C-Dur ----------
    if (endT < Infinity) {
      const g = L('vol');
      keys(endT, [52, 55, 60, 64, 67], 1.3, 0.2 * g);
      bass(endT, 48, 1.1, 0.35 * g); kick(endT, 0.3 * g);
      [72, 76, 79, 84].forEach((m, j) => pluck(endT + j * 0.085, m, 0.22 * g));
      bell(endT + 0.34, 96, 0.12 * g);
    }
    // ---------- Akzente ----------
    (o.hits || []).forEach(([th, kind = 'ding', gh = 1]) => {
      if (kind === 'sparkle') [84, 88, 91, 96].forEach((m, j) => bell(th + j * 0.07, m, 0.17 * gh * L('vol')));
      else bell(th, 91, 0.2 * gh * L('vol'));
    });

    // ---------- Lautheit und Ein-/Ausblendung ----------
    const smp = []; for (let i = 0; i < N; i += 8) smp.push(Math.abs(W[i]));
    smp.sort((a, b) => a - b);
    const gain = o.gain !== undefined ? o.gain : 0.3 * L('vol') / Math.max(1e-6, smp[Math.floor(smp.length * 0.997)] || 1);
    const fi = Math.round(0.12 * SR), fo = Math.round((o.fade === undefined ? 0.5 : o.fade) * SR), s0 = Math.round(t0 * SR);
    for (let i = 0; i < N; i++) add(buf, s0, i, W[i] * gain * Math.min(1, i / fi, (N - i) / fo));
  };
  MUSIC.groove = groove;
};
