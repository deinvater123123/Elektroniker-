// Volti Studio – Effekte für das 3D-Schachvideo (Légal-Falle, 2026-12-13). Alles synthetisch, keine Fremd-Samples.
// Wird von sfx.js geladen: require('./sfx_chess')(SFX, MUSIC, { SR, TAU, noiseGen, add }).
//   SFX: woodslide (t, dauer, vol)   Figur gleitet über das Holzbrett (Schleifen, tiefes Reiben, leises Klopfen am Ende)
//        woodtap   (t, vol, pitch)   Figur wird abgesetzt: Holz-Klack mit dumpfem Körper (pitch > 1 = heller und kleiner)
module.exports = function (SFX, MUSIC, { SR, TAU, noiseGen, add }) {
  Object.assign(SFX, {
    woodslide(buf, t, dur = 0.8, vol = 0.35) {
      const s0 = Math.round(t * SR), n = Math.round(dur * SR), nz = noiseGen(Math.round(t * 613) + 5);
      let lp1 = 0, lp2 = 0, ph = 0;
      for (let i = 0; i < n; i++) {
        const k = i / n, tt = i / SR;
        const env = Math.min(1, i / (0.05 * SR)) * Math.min(1, (n - i) / (0.12 * SR)) * (0.65 + 0.35 * Math.sin(k * Math.PI));
        const w = nz();
        lp1 += (w - lp1) * 0.12; lp2 += (lp1 - lp2) * 0.2;                       // weiches Reiben (tiefe Anteile)
        const grit = (nz() - 0.5) * (0.35 + 0.25 * Math.sin(TAU * 31 * tt));     // rauhe Körnung mit leichtem Zittern
        ph += TAU * (110 + 40 * k) / SR;
        add(buf, s0, i, vol * env * (1.6 * lp2 + 0.35 * grit + 0.05 * Math.sin(ph)));
      }
      const e0 = s0 + n - Math.round(0.02 * SR);                                  // am Ende ein leiser Klack
      const nz2 = noiseGen(Math.round(t * 211) + 1), len = Math.round(0.14 * SR);
      for (let i = 0; i < len; i++) { const tt = i / SR; add(buf, e0, i, vol * 0.5 * (Math.exp(-tt / 0.045) * Math.sin(TAU * 210 * tt) + 0.5 * nz2() * Math.exp(-tt / 0.004))); }
    },
    woodtap(buf, t, vol = 0.5, pitch = 1) {
      const s0 = Math.round(t * SR), len = Math.round(0.32 * SR), nz = noiseGen(Math.round(t * 977) + 17);
      const modes = [[1, 1, 0.07], [1.9, 0.55, 0.045], [3.1, 0.3, 0.028], [4.6, 0.16, 0.018]], f0 = 190 * pitch;   // Holzkörper: gedämpfte Eigenschwingungen
      let lp = 0;
      for (let i = 0; i < len; i++) {
        const tt = i / SR; let x = 0;
        for (const [m, a, tau] of modes) x += a * Math.exp(-tt / tau) * Math.sin(TAU * f0 * m * tt + m * 0.7);
        lp += (nz() - lp) * 0.5;
        add(buf, s0, i, vol * (0.75 * x + 0.5 * (nz() - lp) * Math.exp(-tt / 0.0022) + 0.35 * lp * Math.exp(-tt / 0.006)));   // Klack aus hellem Rauschen
      }
    },
  });
};
