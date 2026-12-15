// Volti Studio – leichte Salsa-Tanzmusik als durchgehende Unterlage (MUSIC.salsa, 2026-12-15, Wunsch des Nutzers für Horror-Stories Teil 3: „leichte Salsa-Tanzmusik … die ganze Zeit“).
// Eigene Synthese, kein Sample und kein Nachbau eines Stücks. Wird von sfx.js geladen: require('./sfx_salsa')(SFX, MUSIC, { SR, TAU, noiseGen, add }).
//
// Ereignis ['salsa', t, dauer, { bpm: 176, vol: 1, arc: [[s, stufe 0..1], …], fade: 0.4, clave: 1, conga: 1, bass: 1, piano: 1, guiro: 1 }]
//   Takt = 4 Schläge = 16 Schritte (bpm = Viertel). Akkordfolge Am – Dm – E7 – Am (je ein Takt). Schichten: Clave 3–2 (Schritte 0, 6, 12 | 4, 8), Conga-Tumbao (Tap, Slap, offener Ton),
//   Bass-Tumbao (Wechsel auf „und“ der 2 und Vorwegnahme auf der 4), Klavier-Montuno (E-Piano, Arpeggio mit Betonung), Güiro (Rauschen auf jedem zweiten Schritt).
//   `arc`: Lautstärkestufen über der Zeit (Sekunden ab Start des Stücks), lineare Übergänge; ohne Angabe 1.
//   Die Lautstärke wird auf das 99,7-%-Perzentil = 0,3 * vol normiert (wie bei den anderen Musikstücken).
module.exports = function (SFX, MUSIC, { SR, TAU, noiseGen, add }) {
  const mtof = m => 440 * Math.pow(2, (m - 69) / 12);

  const salsa = (buf, t0, dur, o = {}) => {
    const bpm = o.bpm || 176, st = 60 / bpm / 4, N = Math.round(dur * SR), W = new Float32Array(N);
    const L = k => (o[k] === undefined ? 1 : o[k]);
    const nz = noiseGen(4747);
    const put = (t, len, fn) => { const a = Math.round(t * SR), n = Math.min(len, N - a); for (let i = 0; i < n; i++) if (a + i >= 0) W[a + i] += fn(i / SR, i); };

    // ---------- Stimmen ----------
    const clave = (t, g) => { let ph1 = 0, ph2 = 0; put(t, Math.round(0.12 * SR), (tt, i) => { ph1 += TAU * 2150 / SR; ph2 += TAU * 3260 / SR; return g * (Math.sin(ph1) + 0.5 * Math.sin(ph2)) * Math.exp(-tt / 0.028) * Math.min(1, i / (0.0006 * SR)); }); };
    const conga = (t, type, g) => {
      const f0 = type === 'tone' ? 232 : type === 'slap' ? 340 : 168, dec = type === 'tone' ? 0.16 : type === 'slap' ? 0.05 : 0.055;
      let ph = 0, lp = 0;
      put(t, Math.round((dec * 5 + 0.05) * SR), (tt, i) => {
        ph += TAU * f0 * (1 + 0.18 * Math.exp(-tt / 0.02)) / SR;
        const x = nz(); lp += (x - lp) * 0.5;
        const body = Math.sin(ph) * Math.exp(-tt / dec) + 0.3 * Math.sin(2.3 * ph) * Math.exp(-tt / (dec * 0.5));
        const slap = type === 'slap' ? 0.9 * (x - lp) * Math.exp(-tt / 0.012) : type === 'tap' ? 0.25 * (x - lp) * Math.exp(-tt / 0.008) : 0.2 * (x - lp) * Math.exp(-tt / 0.01);
        return g * (body + slap) * Math.min(1, i / (0.0008 * SR));
      });
    };
    const bass = (t, m, len, g) => { const f = mtof(m); let ph = 0; put(t, Math.round((len + 0.12) * SR), (tt, i) => { ph += TAU * f / SR; const y = Math.tanh(1.4 * Math.sin(ph)) * 0.8 + 0.18 * Math.sin(2 * ph); return g * y * Math.min(1, i / (0.004 * SR)) * Math.exp(-tt / (len * 0.9 + 0.05)) * (tt < len ? 1 : Math.exp(-(tt - len) / 0.04)); }); };
    const ep = (t, m, g) => {   // E-Piano: weicher Anschlag, Glocke im Obertonbereich
      const f = mtof(m); let ph = 0;
      put(t, Math.round(0.9 * SR), (tt, i) => { ph += TAU * f / SR; return g * (Math.sin(ph) + 0.45 * Math.sin(2 * ph) * Math.exp(-tt / 0.22) + 0.25 * Math.sin(3.01 * ph) * Math.exp(-tt / 0.1) + 0.12 * Math.sin(7.02 * ph) * Math.exp(-tt / 0.04)) * Math.exp(-tt / 0.3) * Math.min(1, i / (0.002 * SR)); });
    };
    const guiro = (t, g, long) => { let lp = 0; put(t, Math.round((long ? 0.11 : 0.05) * SR), (tt) => { const x = nz(); lp += (x - lp) * 0.8; return g * (x - lp) * Math.exp(-tt / (long ? 0.05 : 0.02)); }); };

    // ---------- Noten: Am – Dm – E7 – Am ----------
    const CH = [
      { root: 33, tones: [57, 60, 64, 69] },   // Am
      { root: 38, tones: [57, 62, 65, 69] },   // Dm
      { root: 40, tones: [56, 59, 62, 64] },   // E7
      { root: 33, tones: [57, 60, 64, 69] },   // Am
    ];
    const CLAVE = [0, 6, 12, 20, 24];                                    // 3–2-Clave über zwei Takte (32 Schritte)
    const CONGA = [[2, 'tap'], [3, 'tap'], [4, 'slap'], [6, 'tone'], [8, 'tap'], [10, 'tap'], [11, 'tap'], [12, 'slap'], [14, 'tone']];
    const ARP = [[2, 0], [5, 2], [8, 1], [10, 3], [13, 2]];              // [Schritt, Index im Akkord]
    const steps = Math.floor(dur / st), g = L('vol');
    for (let s = 0; s < steps; s++) {
      const bar = Math.floor(s / 16), k = s % 16, t = s * st, c = CH[bar % 4], nx = CH[(bar + 1) % 4], k32 = s % 32;
      if (L('clave') && CLAVE.includes(k32)) clave(t, 0.34 * L('clave') * g);
      if (L('conga')) CONGA.forEach(([ck, ty]) => { if (ck === k) conga(t, ty, (ty === 'tone' ? 0.5 : ty === 'slap' ? 0.46 : 0.26) * L('conga') * g); });
      if (L('bass')) {
        if (k === 6) bass(t, c.root, 5 * st, 0.8 * L('bass') * g);
        if (k === 12) bass(t, nx.root + (nx.root < 36 ? 12 : 0), 6 * st, 0.8 * L('bass') * g);
      }
      if (L('piano')) ARP.forEach(([pk, idx]) => { if (pk === k) ep(t, c.tones[idx] + (k === 8 ? 12 : 0), (k === 8 ? 0.2 : 0.14) * L('piano') * g); });
      if (L('guiro') && k % 2 === 0) guiro(t, (k % 8 === 0 ? 0.2 : 0.1) * L('guiro') * g, k % 8 === 6);
    }

    // ---------- Lautheit, Stufenverlauf und Ein-/Ausblendung ----------
    const smp = []; for (let i = 0; i < N; i += 8) smp.push(Math.abs(W[i]));
    smp.sort((a, b) => a - b);
    const gain = o.gain !== undefined ? o.gain : 0.3 * L('vol') / Math.max(1e-6, smp[Math.floor(smp.length * 0.997)] || 1);
    const arc = o.arc, lvl = sec => { if (!arc || !arc.length) return 1; if (sec <= arc[0][0]) return arc[0][1]; for (let j = 1; j < arc.length; j++) if (sec <= arc[j][0]) { const [a, va] = arc[j - 1], [b, vb] = arc[j]; return va + (vb - va) * (sec - a) / Math.max(1e-6, b - a); } return arc[arc.length - 1][1]; };
    const fi = Math.round(0.12 * SR), fo = Math.round((o.fade === undefined ? 0.4 : o.fade) * SR), s0 = Math.round(t0 * SR);
    for (let i = 0; i < N; i++) add(buf, s0, i, W[i] * gain * lvl(i / SR) * Math.min(1, i / fi, (N - i) / fo));
  };
  MUSIC.salsa = salsa;
};
