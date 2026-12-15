// Volti Studio – Effekte für das Airfryer-Ende des Chupacabra-Videos (2026-12-15, Wunsch des Nutzers). Alles synthetisch, keine Fremd-Samples.
// Wird von sfx.js geladen: require('./sfx_fry')(SFX, MUSIC, { SR, TAU, noiseGen, add }).
//   SFX: airhum (Heißluft-Gebläse: tiefer Motorton mit Luftrauschen, Tonhöhe steigt von `from` auf `to`; ['airhum', t, dauer, vol, from, to]),
//        basket (Korb gleitet auf oder zu: Metall-Schaben und Klack am Ende; ['basket', t, vol, closing]),
//        btn (Startknopf: Klick und kurzer Piepton; ['btn', t, vol]),
//        gdong (warmes Aufblitzen nach dem „Ding“: kurzer Akkord aus drei Glöckchen; ['gdong', t, vol])
module.exports = function (SFX, MUSIC, { SR, TAU, noiseGen, add }) {
  Object.assign(SFX, {
    airhum(buf, t, dur, vol = 0.12, from = 1, to = 1.6) {
      const s0 = Math.round(t * SR), n = Math.round(dur * SR), nz = noiseGen(Math.round(t * 313) + 5); let ph = 0, ph2 = 0, lp = 0, lp2 = 0;
      for (let i = 0; i < n; i++) {
        const k = i / n, tt = i / SR, r = from + (to - from) * k * k, env = Math.min(1, tt / 0.25, (n - i) / (0.12 * SR));
        ph += TAU * 92 * r / SR; ph2 += TAU * 1180 * r / SR;
        const x = nz(); lp += (x - lp) * 0.16; lp2 += (x - lp2) * 0.5;
        const motor = Math.sin(ph) + 0.5 * Math.sin(2 * ph + 0.6) + 0.28 * Math.sin(3 * ph), whine = 0.1 * Math.sin(ph2) * (0.5 + 0.5 * k), air = (lp2 - lp) * 1.4;
        add(buf, s0, i, vol * env * (0.5 * motor + whine + 0.55 * air) * (0.85 + 0.15 * Math.sin(TAU * 11 * tt)));
      }
    },
    basket(buf, t, vol = 0.3, closing = false) {
      const s0 = Math.round(t * SR), n = Math.round(0.5 * SR), nz = noiseGen(Math.round(t * 191) + 11); let lp = 0;
      for (let i = 0; i < n; i++) {
        const k = i / n, tt = i / SR, a = Math.pow(Math.sin(Math.PI * Math.min(1, k * 1.1)), 1.5) * 0.5 * (1 - 0.3 * k), x = nz(), c = 0.1 + 0.3 * (closing ? 1 - k : k);
        lp += (x - lp) * c;
        add(buf, s0, i, vol * a * (x - lp) * 1.6);
      }
      // Klack am Ende des Weges (Einrasten bzw. Anschlag)
      const te = Math.round((closing ? 0.46 : 0.42) * SR), m = Math.round(0.12 * SR); let ph = 0;
      for (let i = 0; i < m; i++) { const tt = i / SR; ph += TAU * (closing ? 760 : 540) / SR; add(buf, s0 + te, i, vol * 0.9 * Math.exp(-tt / 0.02) * (Math.sin(ph) + 0.6 * nz() * Math.exp(-tt / 0.004))); }
    },
    btn(buf, t, vol = 0.3) {
      const s0 = Math.round(t * SR), nz = noiseGen(Math.round(t * 71) + 3); let ph = 0;
      for (let i = 0; i < Math.round(0.03 * SR); i++) add(buf, s0, i, vol * nz() * Math.exp(-i / SR / 0.006));
      const b0 = s0 + Math.round(0.05 * SR), nb = Math.round(0.11 * SR);
      for (let i = 0; i < nb; i++) { ph += TAU * 2480 / SR; add(buf, b0, i, vol * 0.5 * Math.sin(ph) * Math.min(1, i / 30, (nb - i) / 200)); }
    },
    gdong(buf, t, vol = 0.2) {
      [1318.5, 1661.2, 1975.5].forEach((f, j) => {
        const s0 = Math.round((t + j * 0.05) * SR), n = Math.round(1.6 * SR);
        for (let i = 0; i < n; i++) { const tt = i / SR; add(buf, s0, i, vol * Math.exp(-tt * 2.6) * Math.min(1, i / 24) * (Math.sin(TAU * f * tt) + 0.3 * Math.sin(TAU * 2.76 * f * tt) * Math.exp(-tt * 6))); }
      });
    },
  });
};
