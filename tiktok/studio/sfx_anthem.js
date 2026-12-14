// Volti Studio – Kampfmusik „Anthem“ für die Horror-Stories (2026-12-14, Wunsch des Nutzers: eindringliche, coole Musik mit Ohrwurmpotenzial,
// dauerhaft ab dem Bruch bei 40 s bis zum Schlussschlag). Alles synthetisch, keine Fremd-Samples.
// Wird von sfx.js geladen: require('./sfx_anthem')(SFX, MUSIC, { SR, TAU, noiseGen, add }).
//
// Ereignis ['anthem', t, dauer, { bpm: 140, vol: 1, hookBar: 2, ko: <Sekunde des Schlussschlags relativ zum Ereignis>, lock: <Sekunde, die auf einen Taktanfang fallen soll>,
//   hits: [[s, stärke], …] (Akzente: Tiefschlag + Becken), end: 'major'|'none', mix: {} }]
// Ohrwurm: ein zweitaktiges Motiv (Frage und Antwort) in A-Moll mit kleiner Sekunde und übermäßiger Sekunde (A, B, Cis, D, E, F: orientalisch-kaukasisch gefärbt),
//   wenige Töne, viele Wiederholungen, Echo auf punktierte Achtel. Es kehrt durchgehend wieder, ab Takt `hookBar` (Takte davor: Kick, Bass, Hi-Hat).
// Schichten: Kick (4 auf dem Boden), Clap auf 2 und 4, Hi-Hats, 808-Bass (vom Kick geduckt), Darbuka (Dum-Tek) ab dem 5. Takt, Pad, Lead mit Echo, Lead-Oktave ab dem 5. Takt,
//   vor dem Schlussschlag Riser und Snare-Wirbel, beim Schlussschlag Einschlag mit A-Dur-Akkord und Glockenarpeggio, danach warmer Pad-Ausklang.
// Lautheit: p99,7 = 0,3 * vol (wie die übrigen Filmmusiken).
module.exports = function (SFX, MUSIC, { SR, TAU, noiseGen, add }) {
  const mtof = m => 440 * Math.pow(2, (m - 69) / 12);

  MUSIC.anthem = (buf, t0, dur, o = {}) => {
    const N = Math.round(dur * SR), vol = o.vol === undefined ? 1 : o.vol;
    let bpm = o.bpm || 140;
    if (o.lock) { const bar = 240 / bpm, bars = Math.max(1, Math.round(o.lock / bar)); bpm = bpm * (bars * bar) / o.lock; }   // Tempo so anpassen, dass `lock` auf einen Taktanfang fällt
    const beat = 60 / bpm, st = beat / 4, barLen = beat * 4;
    const D = new Float32Array(N), B = new Float32Array(N), M = new Float32Array(N), Ld = new Float32Array(N);   // Schlagzeug, Bass+Pad (geduckt), Rest, Lead (bekommt Echo)
    const nz = noiseGen(7117);
    const put = (arr, t, len, fn) => { const a = Math.round(t * SR), n = Math.min(len, N - a); for (let i = 0; i < n; i++) if (a + i >= 0) arr[a + i] += fn(i / SR, i); };
    const saw = (ph, f) => { let y = 0; const h = Math.max(1, Math.min(16, Math.floor(7500 / f))); for (let k = 1; k <= h; k++) y += Math.sin(k * ph) / k; return y * 0.64; };
    const hookBar = o.hookBar === undefined ? 2 : o.hookBar, ko = o.ko === undefined ? Infinity : o.ko;
    const kos = isFinite(ko) ? Math.round(ko / st) : Infinity;                           // Schritt des Schlussschlags
    const kicks = [];

    // ---------- Stimmen ----------
    const kick = (t, g) => {
      kicks.push(t); let ph = 0;
      put(D, t, Math.round(0.4 * SR), tt => { ph += TAU * (46 + 170 * Math.exp(-tt / 0.018)) / SR; return g * (0.95 * Math.tanh(2.4 * Math.sin(ph)) * Math.exp(-tt / 0.18) + 0.3 * nz() * Math.exp(-tt / 0.003)); });
    };
    const clap = (t, g) => { let lp = 0; [0, 0.011, 0.022, 0.038].forEach((d, j) => put(D, t + d, Math.round(0.15 * SR), tt => { const x = nz(); lp += (x - lp) * 0.38; return g * (x - lp) * 2.4 * Math.exp(-tt / (j === 3 ? 0.07 : 0.012)); })); };
    const hat = (t, len, g) => { let lp = 0; put(D, t, Math.round(len * SR), tt => { const x = nz(); lp += (x - lp) * 0.7; return g * (x - lp) * Math.exp(-tt / (len * 0.3)); }); };
    const dum = (t, g) => { let ph = 0; put(D, t, Math.round(0.22 * SR), tt => { ph += TAU * (84 + 70 * Math.exp(-tt / 0.03)) / SR; return g * Math.sin(ph) * Math.exp(-tt / 0.09); }); };
    const tek = (t, g) => { let lp = 0, ph = 0; put(D, t, Math.round(0.08 * SR), tt => { const x = nz(); lp += (x - lp) * 0.55; ph += TAU * 470 / SR; return g * ((x - lp) * 1.6 + 0.4 * Math.sin(ph)) * Math.exp(-tt / 0.022); }); };
    const sub = (t, m, len, g) => {                                                          // 808-Bass: Sinus mit Anschlag, leicht übersteuert
      const f = mtof(m); let ph = 0;
      put(B, t, Math.round((len + 0.05) * SR), (tt, i) => {
        ph += TAU * f * (1 + 0.5 * Math.exp(-tt / 0.012)) / SR;
        return g * Math.tanh(1.9 * (Math.sin(ph) + 0.28 * saw(ph, f))) * Math.min(1, i / (0.003 * SR)) * (tt < len ? 1 : Math.exp(-(tt - len) / 0.03)) * (0.7 + 0.3 * Math.exp(-tt / 0.15));
      });
    };
    const pad = (t, notes, len, g) => notes.forEach(m => {
      const f = mtof(m), ph = [0, 1.7, 3.1], dt = [-0.006, 0, 0.006];
      put(B, t, Math.round((len + 0.4) * SR), (tt, i) => {
        let y = 0; for (let k = 0; k < 3; k++) { ph[k] += TAU * f * (1 + dt[k]) / SR; y += saw(ph[k], f); }
        return g * 0.18 * y * Math.min(1, tt / 0.25) * (tt < len ? 1 : Math.exp(-(tt - len) / 0.18));
      });
    });
    const lead = (t, m, len, g, arr = Ld) => {                                               // Lead: zwei verstimmte Sägen, schneller Anschlag
      const f = mtof(m), ph = [0, 2.2], dt = [-0.004, 0.004];
      put(arr, t, Math.round((len + 0.1) * SR), (tt, i) => {
        let y = 0; for (let k = 0; k < 2; k++) { ph[k] += TAU * f * (1 + dt[k]) * (1 + 0.003 * Math.sin(TAU * 5.5 * Math.max(0, tt - 0.12))) / SR; y += saw(ph[k], f); }
        return g * Math.tanh(1.5 * y) * Math.min(1, i / (0.003 * SR)) * (tt < len ? (0.78 + 0.22 * Math.exp(-tt / 0.1)) : Math.exp(-(tt - len) / 0.05));
      });
    };
    const bell = (t, m, g) => { const f = mtof(m); let ph = 0; put(M, t, Math.round(1.2 * SR), (tt, i) => { ph += TAU * f / SR; return g * (Math.sin(ph) + 0.33 * Math.sin(2.76 * ph) * Math.exp(-tt / 0.25)) * Math.exp(-tt / 0.5) * Math.min(1, i / (0.001 * SR)); }); };
    const crash = (t, g, len = 1.4) => { let lp = 0; put(M, t, Math.round(len * SR), tt => { const x = nz(); lp += (x - lp) * 0.8; return g * (x - lp) * Math.exp(-tt / (len * 0.3)); }); };
    const boom = (t, g) => { let ph = 0; put(M, t, Math.round(1.3 * SR), tt => { ph += TAU * (38 + 90 * Math.exp(-tt / 0.06)) / SR; return g * Math.tanh(2 * Math.sin(ph)) * Math.exp(-tt / 0.45); }); };
    const sweep = (t, len, g) => { let lp = 0; put(M, t, Math.round(len * SR), tt => { const x = nz(), a = 0.15 + 0.8 * (tt / len); lp += (x - lp) * a; return g * lp * 2.2 * Math.pow(tt / len, 2); }); };
    const roll = (t, len, g) => { let lp = 0; put(D, t, Math.round(len * SR), tt => { const x = nz(); lp += (x - lp) * 0.5; return g * (x - lp) * 2 * (0.3 + 0.7 * tt / len) * (((tt / (st / 2)) % 1) < 0.55 ? 1 : 0.15); }); };

    // ---------- Das Motiv (zwei Takte, in Sechzehnteln: [Schritt, MIDI, Länge]) ----------
    const FRAGE = [[0, 81, 2], [3, 81, 1], [4, 82, 2], [6, 81, 2], [8, 76, 4], [12, 77, 1], [13, 76, 1], [14, 73, 2]];       // A A B A  E.. F E Cis
    const ANTWORT = [[0, 81, 2], [3, 81, 1], [4, 82, 2], [6, 85, 2], [8, 86, 3], [12, 85, 1], [13, 82, 1], [14, 81, 2]];     // A A B Cis D.. Cis B A
    const BASS = [[0, 0, 3], [3, 0, 2], [6, 12, 1], [8, 0, 3], [11, 0, 2], [14, 0, 2]];                                         // [Schritt, Halbtöne über Grundton, Länge]
    const steps = Math.min(Math.floor(dur / st), isFinite(kos) ? kos : Infinity);

    for (let s = 0; s < steps; s++) {
      const t = s * st, bar = Math.floor(s / 16), k = s % 16, toKO = isFinite(kos) ? kos - s : Infinity, last = toKO <= 16;   // letzter Takt vor dem Schlussschlag
      if (k % 4 === 0 && !(last && toKO <= 4 && toKO > 0 && false)) kick(t, 0.95);
      if (k === 4 || k === 12) clap(t, 0.34);
      if (k % 4 === 2) hat(t, 0.15, 0.26); else if (k % 2 === 1) hat(t, 0.04, 0.09);
      if (bar % 4 === 3 && k >= 12) hat(t, 0.05, 0.16);                                                                          // Hi-Hat-Wirbel am Viertaktende
      const root = bar % 4 === 3 && k >= 14 ? 34 : 33;
      BASS.forEach(([bk, up, len]) => { if (bk === k) sub(t, root + up, st * len * 0.92, 0.6); });
      if (k === 0) pad(t, bar % 4 === 3 ? [46, 53, 58, 62] : [45, 52, 57, 61], barLen * 1.0, bar >= hookBar + 2 ? 0.7 : 0.4);   // A-Dur-Pad (Cis!), im Viertaktende B-Dur
      if (bar >= hookBar + 2) { if (k === 0) dum(t, 0.55); if (k === 4 || k === 12) tek(t, 0.4); if (k === 6 || k === 10) { tek(t, 0.3); } if (k === 8) dum(t, 0.4); }   // Dum-Tek
      if (bar >= hookBar) {
        const motiv = (bar - hookBar) % 2 === 0 ? FRAGE : ANTWORT;
        motiv.forEach(([mk, m, len]) => { if (mk === k) { lead(t, m, st * len * 0.95, 0.24); if (bar >= hookBar + 4) lead(t, m + 12, st * len * 0.95, 0.09); } });
      }
      if (last && toKO > 0) { if (k >= 12) roll(t, st, 0.5 * (0.4 + (k - 12) * 0.2)); }
    }
    if (isFinite(kos)) {                                                                                                          // Riser und Einschlag
      const tK = kos * st;
      sweep(Math.max(0, tK - barLen), barLen, 0.5);
      kick(tK, 1.1); boom(tK, 0.9); crash(tK, 0.5, 1.8);
      pad(tK, [33, 45, 52, 57, 61, 64], Math.max(1.5, dur - tK - 0.2), 0.8);                                                      // A-Dur: warme Auflösung
      lead(tK, 81, 1.2, 0.3); lead(tK + 0.02, 93, 1.0, 0.1);
      [81, 85, 88, 93].forEach((m, j) => bell(tK + 0.12 + j * 0.07, m, 0.2));
    }
    (o.hits || []).forEach(([th, g = 1]) => { boom(th, 0.5 * g); crash(th, 0.26 * g, 1.0); });

    // ---------- Echo auf dem Lead (punktierte Achtel), Kick-Ducking auf Bass und Pad ----------
    const dl = Math.round(st * 3 * SR);
    for (let i = dl; i < N; i++) Ld[i] += 0.42 * Ld[i - dl];
    const duck = new Float32Array(N).fill(1);
    kicks.forEach(tk => { const a = Math.round(tk * SR); for (let i = 0; i < Math.round(0.2 * SR) && a + i < N; i++) duck[a + i] = Math.min(duck[a + i], 1 - 0.75 * Math.exp(-i / SR / 0.07)); });
    const W = new Float32Array(N);
    for (let i = 0; i < N; i++) W[i] = D[i] + B[i] * duck[i] + M[i] + Ld[i];

    // ---------- Lautheit und Ein-/Ausblendung ----------
    const smp = []; for (let i = 0; i < N; i += 8) smp.push(Math.abs(W[i]));
    smp.sort((a, b) => a - b);
    const gain = o.gain !== undefined ? o.gain : 0.3 * vol / Math.max(1e-6, smp[Math.floor(smp.length * 0.997)] || 1);
    const fi = Math.round(0.02 * SR), fo = Math.round((o.fade === undefined ? 0.8 : o.fade) * SR), s0 = Math.round(t0 * SR);
    for (let i = 0; i < N; i++) add(buf, s0, i, W[i] * gain * Math.min(1, i / fi, (N - i) / fo));
  };
};
