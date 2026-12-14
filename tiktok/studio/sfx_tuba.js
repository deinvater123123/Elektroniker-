// Volti Studio – Tuba-Gebläse (MUSIC.tuba, 2026-12-14, Wunsch des Nutzers: unter die Musik beider Ahmed-Videos ein leichtes, tiefes, eindringliches Tuba-Gebläse).
// Alles synthetisch, keine Fremd-Samples. Wird von sfx.js geladen: require('./sfx_tuba')(SFX, MUSIC, { SR, TAU, noiseGen, add }).
//
// Ereignis ['tuba', t, dauer, { mode: 'dread'|'fight', bpm, vol: 0.45, arc: [[s, stufe 0..1], …], gaps: [[von, bis], …], sync: [s, …], until: s, fade: 0.6,
//   lock: <Sekunde, die auf einen Taktanfang fallen soll>, ko: <Sekunde des Schlussschlags> }]
//   mode 'dread' (Standard): folgt den Grundtönen der Gruselmusik `dread` (Takt für Takt A, A, B, Es: Halbton, dann Tritonus). Gleiche `bpm` und gleiche `sync`-Liste wie das dread-Ereignis nehmen,
//     dann fallen die Tonwechsel auf dieselben Takte. Gleiche Grundtöne in aufeinanderfolgenden Takten werden zu einem langen Ton verbunden (langsames Anschwellen = „Gebläse“).
//   mode 'fight': folgt der Kampfmusik `anthem` (140 bpm): pro Takt ein Ton auf A, im vierten Takt B; gleiche `bpm`, `lock` und `ko` wie das anthem-Ereignis nehmen.
//     Beim Schlussschlag ein langer Ton auf A, der warm ausklingt.
// Klang: Obertonreiche Säge, die mit der Lautstärke heller wird (Blech), kleine Tonhöhen-Rutscher beim Ansatz, spätes langsames Vibrato, dazu Atemrauschen („Gebläse“), Formant um 280 Hz.
// Lautheit: p99,7 = 0,3 * vol (wie die übrigen Filmmusiken). Der Standardwert 0,45 hält die Tuba „leicht“, etwa 3 bis 4 dB unter der Musik.
module.exports = function (SFX, MUSIC, { SR, TAU, noiseGen, add }) {
  const mtof = m => 440 * Math.pow(2, (m - 69) / 12);

  MUSIC.tuba = (buf, t0, dur, o = {}) => {
    const N = Math.round(dur * SR), vol = o.vol === undefined ? 0.45 : o.vol, mode = o.mode || 'dread';
    let bpm = o.bpm || (mode === 'fight' ? 140 : 96);
    if (o.lock) { const bar = 240 / bpm, bars = Math.max(1, Math.round(o.lock / bar)); bpm = bpm * (bars * bar) / o.lock; }   // wie bei MUSIC.anthem
    const beat = 60 / bpm, bar = 4 * beat, st = beat / 4;
    const W = new Float32Array(N), nz = noiseGen(4423);
    const arc = (o.arc || [[0, 1], [dur, 1]]).slice().sort((a, b) => a[0] - b[0]);
    const lev = tt => {
      if (tt <= arc[0][0]) return arc[0][1];
      for (let i = 1; i < arc.length; i++) if (tt <= arc[i][0]) { const k = (tt - arc[i - 1][0]) / Math.max(1e-6, arc[i][0] - arc[i - 1][0]); return arc[i - 1][1] + (arc[i][1] - arc[i - 1][1]) * k; }
      return arc[arc.length - 1][1];
    };

    // ---------- ein Ton: Beginn t, Länge len (bis die Luft ausgeht), MIDI-Note m, Lautstärke g, Anblasen att, Ausklang rel, Helligkeit br (0..1) ----------
    const horn = (t, len, m, g, att, rel, br) => {
      const f0 = mtof(m), a0 = Math.round(t * SR), n = Math.min(Math.round((len + rel * 3) * SR), N - a0);
      if (n <= 0) return;
      const H = Math.max(6, Math.min(26, Math.floor(1800 / f0)));
      let ph = 0, lp = 0;
      for (let i = 0; i < n; i++) {
        const tt = i / SR;
        let env = tt < att ? Math.pow(Math.sin(Math.PI / 2 * tt / att), 2) : 1;                         // weiches Anblasen
        if (tt > len) env *= Math.exp(-(tt - len) / (rel * 0.45));                                        // Luft geht aus
        const swell = 0.8 + 0.2 * Math.sin(Math.PI * Math.min(1, tt / Math.max(0.2, len)));            // langsames Anschwellen und Abschwellen
        const vib = 1 + 0.0035 * Math.sin(TAU * 4.6 * tt) * Math.min(1, Math.max(0, (tt - 0.6) / 1.0)); // spätes, leichtes Vibrato
        const scoop = 1 - 0.022 * Math.exp(-tt / 0.07);                                                  // Ansatz rutscht kurz von unten an
        ph += TAU * f0 * vib * scoop / SR;
        const bright = br * env * swell, hc = 2.2 + 8.5 * Math.pow(bright, 1.4);                         // Helligkeit folgt der Lautstärke (Blech)
        let y = 0;
        for (let k = 1; k <= H; k++) {
          let w = Math.pow(k, -0.8) * (k <= hc ? 1 : Math.exp(-(k - hc) * 0.85));
          const fk = k * f0; w *= 1 + 0.55 * Math.exp(-Math.pow((fk - 280) / 170, 2));                  // Tuba-Formant
          y += w * Math.sin(k * ph);
        }
        const x = nz(); lp += (x - lp) * 0.11;                                                           // Atemrauschen, etwa unter 800 Hz
        const breath = lp * (0.35 * Math.exp(-tt / 0.3) + 0.11 + 0.05 * swell);
        W[a0 + i] += g * (0.5 * y + 1.9 * breath) * env * swell;
      }
    };

    // ---------- Töne setzen ----------
    const until = o.until === undefined ? Infinity : o.until;
    if (mode === 'fight') {
      const ko = o.ko === undefined ? Infinity : o.ko, kos = isFinite(ko) ? Math.round(ko / st) : Infinity, steps = Math.min(Math.floor(dur / st), kos), bars = Math.ceil(steps / 16);
      for (let b = 0; b < bars; b++) {
        const tb = b * bar; if (tb >= until || (isFinite(ko) && tb >= ko - 0.05)) break;
        const m = b % 4 === 3 ? 34 : 33;                                                                   // A, A, A, B (wie die Pads der Kampfmusik)
        horn(tb, bar * 0.92, m, 1, 0.16, 0.3, 0.8);
      }
      if (isFinite(ko)) horn(ko, Math.max(1.5, dur - ko - 0.4), 33, 1.25, 0.12, 1.2, 1.0);                // Schlussschlag: langer Ton auf A
    } else {
      const ROOTS = [0, 0, 1, 6];                                                                          // wie MUSIC.dread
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
        horn(nt.t, nt.len + 0.15, 33 + nt.R, 1, Math.min(1.0, 0.25 + nt.len * 0.2), 0.9, 0.7);
      });
    }

    // ---------- Stufenkurve, Pausen, Lautheit, Ein- und Ausblendung ----------
    const gaps = o.gaps || [], ramp = 0.12;
    for (let i = 0; i < N; i++) {
      const tt = i / SR; let g = lev(tt);
      for (const [a, b] of gaps) { if (tt > a - ramp && tt < b + ramp) g *= tt < a ? (a - tt) / ramp : tt > b ? (tt - b) / ramp : 0; }   // Pause: kurz ausblenden, still, kurz einblenden
      W[i] *= g;
    }
    const smp = []; for (let i = 0; i < N; i += 8) smp.push(Math.abs(W[i]));
    smp.sort((a, b) => a - b);
    const gain = o.gain !== undefined ? o.gain : 0.3 * vol / Math.max(1e-6, smp[Math.floor(smp.length * 0.997)] || 1);
    const fi = Math.round(0.02 * SR), fo = Math.round((o.fade === undefined ? 0.6 : o.fade) * SR), s0 = Math.round(t0 * SR);
    for (let i = 0; i < N; i++) add(buf, s0, i, W[i] * gain * Math.min(1, i / fi, (N - i) / fo));
  };
};
