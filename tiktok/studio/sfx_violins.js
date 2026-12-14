// Volti Studio – Geigen (MUSIC.violins, 2026-12-14, Wunsch des Nutzers: „Füge bitte zur Tuba außerdem noch in derselben Lautstärke ungefähr Geigen hinzu“).
// Alles synthetisch, keine Fremd-Samples. Wird von sfx.js geladen: require('./sfx_violins')(SFX, MUSIC, { SR, TAU, noiseGen, add }).
//
// Ereignis ['violins', t, dauer, { mode, bpm, vol, arc, gaps, sync, until, lock, ko, fade }] mit denselben Optionen wie MUSIC.tuba (sfx_tuba.js):
//   gleiche `bpm`, `sync`, `until`, `gaps` (Jagd) bzw. `bpm`, `lock`, `ko` (Kampf) nehmen wie bei der Tuba, dann spielen Geigen und Tuba auf denselben Grundtönen.
//   mode 'dread' (Standard): lange gestrichene Töne in hoher Lage (Grundton, Quinte, Oktave) auf den Grundtönen von `dread` (A, A, B, Es), langsam an- und abschwellend;
//     bei hoher Stufe (arc > 0,75) kommt ein schnelles Streicher-Tremolo dazu (Spannung).
//   mode 'fight': pro Takt ein Akkord (A, A, A, B) in heldenhafter Lage, beim Schlussschlag ein langer A-Dur-Akkord, der warm ausklingt.
// Klang: je Ton eine kleine Gruppe von 4 verstimmten Geigen (±10 Cent), jede mit eigenem Vibrato, obertonreicher gestrichener Ton, der mit der Stufe heller wird,
//   Körper-Resonanzen um 300, 500 und 2800 Hz, Streichergeräusch im Ansatz, weiches Anstreichen.
// Lautheit: p99,7 = 0,3 * vol (wie die übrigen Filmmusiken). Den Pegel gegen die Tuba per A/B abgleichen (siehe vault/05 Technik/Ton und Musik).
module.exports = function (SFX, MUSIC, { SR, TAU, noiseGen, add }) {
  const mtof = m => 440 * Math.pow(2, (m - 69) / 12);

  MUSIC.violins = (buf, t0, dur, o = {}) => {
    const N = Math.round(dur * SR), vol = o.vol === undefined ? 1 : o.vol, mode = o.mode || 'dread';
    let bpm = o.bpm || (mode === 'fight' ? 140 : 96);
    if (o.lock) { const bar0 = 240 / bpm, bars0 = Math.max(1, Math.round(o.lock / bar0)); bpm = bpm * (bars0 * bar0) / o.lock; }   // wie bei MUSIC.anthem und MUSIC.tuba
    const beat = 60 / bpm, bar = 4 * beat, st = beat / 4;
    const W = new Float32Array(N), nz = noiseGen(7129);
    const arc = (o.arc || [[0, 1], [dur, 1]]).slice().sort((a, b) => a[0] - b[0]);
    const lev = tt => {
      if (tt <= arc[0][0]) return arc[0][1];
      for (let i = 1; i < arc.length; i++) if (tt <= arc[i][0]) { const k = (tt - arc[i - 1][0]) / Math.max(1e-6, arc[i][0] - arc[i - 1][0]); return arc[i - 1][1] + (arc[i][1] - arc[i - 1][1]) * k; }
      return arc[arc.length - 1][1];
    };
    const CENTS = [-10, -3.5, 4, 10.5], VIBR = [5.1, 5.6, 5.9, 5.35], VIBP = [0, 1.7, 3.1, 4.4];

    // ---------- ein Ton der Geigengruppe: Beginn t, Länge len, MIDI-Note m, Lautstärke g, Anstreichen att, Ausklang rel, Helligkeit br (0..1), tremolo (0/1: Tremolo bei hoher Stufe) ----------
    const bow = (t, len, m, g, att, rel, br, trem) => {
      const f0 = mtof(m), a0 = Math.round(t * SR), n = Math.min(Math.round((len + rel * 3) * SR), N - a0);
      if (n <= 0) return;
      const H = Math.max(4, Math.min(22, Math.floor(6200 / f0))), nv = CENTS.length;
      const ph = new Float64Array(nv); let lp = 0;
      for (let v = 0; v < nv; v++) ph[v] = nz() * 6.28;
      for (let i = 0; i < n; i++) {
        const tt = i / SR;
        let env = tt < att ? Math.pow(Math.sin(Math.PI / 2 * tt / att), 1.6) : 1;                        // Anstreichen
        if (tt > len) env *= Math.exp(-(tt - len) / (rel * 0.45));                                        // Bogen wird abgesetzt
        const swell = 0.78 + 0.22 * Math.sin(Math.PI * Math.min(1, tt / Math.max(0.2, len)));            // An- und Abschwellen
        const L = lev(t + tt);
        const bright = br * env * swell * (0.6 + 0.4 * L), hc = 3 + 12 * Math.pow(bright, 1.2);           // Helligkeit folgt Lautstärke und Stufe (Bogendruck)
        const vdep = 0.0045 * Math.min(1, Math.max(0, (tt - 0.25) / 0.6));                                // Vibrato setzt spät ein
        let y = 0;
        for (let v = 0; v < nv; v++) {
          const f = f0 * Math.pow(2, CENTS[v] / 1200) * (1 + vdep * Math.sin(TAU * VIBR[v] * tt + VIBP[v]));
          ph[v] += TAU * f / SR;
          let yy = 0;
          for (let k = 1; k <= H; k++) {
            const fk = k * f * 1;
            let w = Math.pow(k, -1.05) * (k <= hc ? 1 : Math.exp(-(k - hc) * 0.7));
            w *= 1 + 0.9 * Math.exp(-Math.pow((fk - 300) / 160, 2)) + 0.7 * Math.exp(-Math.pow((fk - 500) / 220, 2)) + 0.6 * Math.exp(-Math.pow((fk - 2800) / 900, 2));   // Körper-Resonanzen
            yy += w * Math.sin(k * ph[v]);
          }
          y += yy;
        }
        const x = nz(); lp += (x - lp) * 0.35;
        const scratch = (x - lp) * (0.5 * Math.exp(-tt / 0.08) + 0.03 + 0.02 * L);                       // Streichergeräusch (Ansatz und leise dauernd)
        let tr = 1;
        if (trem) { const amt = Math.min(1, Math.max(0, (L - 0.72) / 0.2)) * 0.55; tr = 1 - amt * (0.5 - 0.5 * Math.cos(TAU * 11.5 * tt)); }   // Tremolo erst bei hoher Stufe
        W[a0 + i] += g * (y / nv * 0.6 + scratch * 0.8) * env * swell * tr;
      }
    };
    const chord = (t, len, m, g, att, rel, br, trem, notes) => notes.forEach(([dm, gg]) => bow(t, len, m + dm, g * gg, att, rel, br, trem));

    // ---------- Töne setzen ----------
    const until = o.until === undefined ? Infinity : o.until;
    if (mode === 'fight') {
      const ko = o.ko === undefined ? Infinity : o.ko, kos = isFinite(ko) ? Math.round(ko / st) : Infinity, steps = Math.min(Math.floor(dur / st), kos), bars = Math.ceil(steps / 16);
      for (let b = 0; b < bars; b++) {
        const tb = b * bar; if (tb >= until || (isFinite(ko) && tb >= ko - 0.05)) break;
        const m = b % 4 === 3 ? 70 : 69;                                                                   // A, A, A, B (wie die Tuba und die Pads der Kampfmusik)
        chord(tb, bar * 0.95, m, 1, 0.14, 0.35, 0.85, false, [[0, 1], [7, 0.8], [12, 0.6]]);               // Grundton, Quinte, Oktave
      }
      if (isFinite(ko)) chord(ko, Math.max(1.5, dur - ko - 0.4), 69, 1.1, 0.12, 1.3, 1.0, false, [[0, 1], [4, 0.7], [7, 0.85], [12, 0.7]]);   // Schlussschlag: langer A-Dur-Akkord
    } else {
      const ROOTS = [0, 0, 1, 6];                                                                          // wie MUSIC.dread und MUSIC.tuba
      const cuts = [0, ...(o.sync || []).filter(x => x > 0.5 && x < dur - 0.5).sort((a, b) => a - b), dur], notes = [];
      for (let i = 0; i + 1 < cuts.length; i++) {
        const sa = cuts[i], sb = cuts[i + 1]; let cur = null;
        for (let b = 0, tb = sa; tb < sb - 0.15; b++, tb += bar) {
          const len = Math.min(bar, sb - tb), R = ROOTS[(i + b) % 4];
          if (cur && cur.R === R) cur.len += len; else { if (cur) notes.push(cur); cur = { t: tb, len, R }; }
        }
        if (cur) notes.push(cur);
      }
      notes.forEach(nt => {
        if (nt.t >= until || nt.len < 0.45) return;
        chord(nt.t, nt.len + 0.15, 69 + nt.R, 1, Math.min(1.0, 0.3 + nt.len * 0.2), 0.9, 0.7, true, [[0, 1], [7, 0.7], [12, 0.5]]);   // Grundton, Quinte, Oktave
      });
    }

    // ---------- Stufenkurve, Pausen, Lautheit, Ein- und Ausblendung ----------
    const gaps = o.gaps || [], ramp = 0.12;
    for (let i = 0; i < N; i++) {
      const tt = i / SR; let g = lev(tt);
      for (const [a, b] of gaps) { if (tt > a - ramp && tt < b + ramp) g *= tt < a ? (a - tt) / ramp : tt > b ? (tt - b) / ramp : 0; }
      W[i] *= g;
    }
    const smp = []; for (let i = 0; i < N; i += 8) smp.push(Math.abs(W[i]));
    smp.sort((a, b) => a - b);
    const gain = o.gain !== undefined ? o.gain : 0.3 * vol / Math.max(1e-6, smp[Math.floor(smp.length * 0.997)] || 1);
    const fi = Math.round(0.02 * SR), fo = Math.round((o.fade === undefined ? 0.6 : o.fade) * SR), s0 = Math.round(t0 * SR);
    for (let i = 0; i < N; i++) add(buf, s0, i, W[i] * gain * Math.min(1, i / fi, (N - i) / fo));
  };
};
