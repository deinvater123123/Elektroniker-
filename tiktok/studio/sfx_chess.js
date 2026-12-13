// Volti Studio – Effekte für das 3D-Schachvideo (Légal-Falle, 2026-12-13). Alles synthetisch, keine Fremd-Samples.
// Wird von sfx.js geladen: require('./sfx_chess')(SFX, MUSIC, { SR, TAU, noiseGen, add }).
//   SFX: woodslide (t, dauer, vol)   Figur gleitet über das Holzbrett (Schleifen, tiefes Reiben, leises Klopfen am Ende)
//        woodtap   (t, vol, pitch)   Figur wird abgesetzt: Holz-Klack mit dumpfem Körper (pitch > 1 = heller und kleiner)
//        chessmove (t, vol, pitch) / chesscapture (t, vol) / chesscheck (t, vol) / chessend (t, vol)   Zugsounds wie bei Online-Schach (Zug, Schlagen, Schach, Matt)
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
    // --- Zugsounds im Stil der Online-Schachbretter (Wunsch des Nutzers 2026-12-13): bei jedem Zug ein kleiner Klack ---
    // chessmove: trockenes, helles Holz-Klopfen (Figur wird abgesetzt); pitch verschiebt die Tonhöhe leicht, damit sich Züge nicht wie Maschinengewehr anhören
    chessmove(buf, t, vol = 0.5, pitch = 1) {
      const s0 = Math.round(t * SR), len = Math.round(0.16 * SR), nz = noiseGen(Math.round(t * 811) + 29);
      let lp = 0;
      for (let i = 0; i < len; i++) {
        const tt = i / SR;
        const body = Math.exp(-tt / 0.022) * Math.sin(TAU * 430 * pitch * tt + 0.4) + 0.55 * Math.exp(-tt / 0.012) * Math.sin(TAU * 1180 * pitch * tt) + 0.25 * Math.exp(-tt / 0.008) * Math.sin(TAU * 2300 * pitch * tt);
        lp += (nz() - lp) * 0.6;
        add(buf, s0, i, vol * (0.7 * body + 0.5 * (nz() - lp) * Math.exp(-tt / 0.0016)));
      }
    },
    // chesscapture: Schlagen = lauterer, tieferer Doppelklack (die Figur trifft, die geschlagene wird weggenommen)
    chesscapture(buf, t, vol = 0.65) {
      SFX.chessmove(buf, t, vol, 0.85);
      SFX.chessmove(buf, t + 0.052, vol * 0.8, 1.15);
      const s0 = Math.round(t * SR), len = Math.round(0.2 * SR);
      for (let i = 0; i < len; i++) { const tt = i / SR; add(buf, s0, i, vol * 0.45 * Math.exp(-tt / 0.05) * Math.sin(TAU * 150 * tt) * Math.min(1, i / 40)); }   // kurzer dumpfer Körper darunter
    },
    // chesscheck: Zug mit hellem Metall-Ping obendrauf (Schach)
    chesscheck(buf, t, vol = 0.65) {
      SFX.chessmove(buf, t, vol, 1.05);
      const s0 = Math.round((t + 0.02) * SR), len = Math.round(0.45 * SR);
      for (let i = 0; i < len; i++) { const tt = i / SR; add(buf, s0, i, vol * 0.32 * Math.exp(-tt / 0.14) * (Math.sin(TAU * 1568 * tt) + 0.4 * Math.sin(TAU * 2349 * tt)) * Math.min(1, i / 30)); }
    },
    // chessend: Partie zu Ende (Matt): Schlagen, tiefer Schlag und weiches Glockenspiel mit drei Tönen
    chessend(buf, t, vol = 0.7) {
      SFX.chesscapture(buf, t, vol);
      const s0 = Math.round(t * SR), len = Math.round(0.5 * SR);
      for (let i = 0; i < len; i++) { const tt = i / SR; add(buf, s0, i, vol * 0.7 * Math.exp(-tt / 0.16) * Math.sin(TAU * 62 * tt) * Math.min(1, i / 60)); }
      [[0.12, 659], [0.3, 784], [0.48, 1047]].forEach(([d, f]) => {
        const b0 = Math.round((t + d) * SR), bl = Math.round(0.9 * SR);
        for (let i = 0; i < bl; i++) { const tt = i / SR; add(buf, b0, i, vol * 0.3 * Math.exp(-tt / 0.28) * (Math.sin(TAU * f * tt) + 0.3 * Math.sin(TAU * f * 2.01 * tt)) * Math.min(1, i / 60)); }
      });
    },
  });
};
