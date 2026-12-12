// Volti Studio – Effekte und Musik für den komischen Bruch (Yusuf und der Nachtkrapp, 2026-12-12; Yusuf und der Chupacabra).
// Alles synthetisch, keine Fremd-Samples. Wird von sfx.js geladen: require('./sfx_comic')(SFX, MUSIC, { SR, TAU, noiseGen, add }).
//   SFX:   vinyl (Plattenkratzer), bellbox (Boxglocke), punch (Schlag), smack (Klatsch), keys (Schlüsselbund), door (Haustür),
//          cheer (Publikum jubelt), gasp (Publikum ächzt), tin (Blech klirrt), whack (Stockschlag auf Pappe), rattle (Süßigkeiten prasseln)
//   MUSIC: funk (alberner Funk-Groove: Bass, Schlagzeug, Clavinet-Stabs, Blech), mariachi (Trompeten, Gitarre, Bass im Polka-Takt)
module.exports = function (SFX, MUSIC, { SR, TAU, noiseGen, add }) {
  const norm = (tmp, vol) => { let pk = 0; for (let i = 0; i < tmp.length; i++) pk = Math.max(pk, Math.abs(tmp[i])); return vol / (pk || 1); };
  const mtof = m => 440 * Math.pow(2, (m - 69) / 12);

  Object.assign(SFX, {
    // Plattenkratzer: die Platte wird angehalten (Tonhöhe fällt), dann drei schnelle Scratch-Bewegungen
    vinyl(buf, t, vol = 0.45) {
      const s0 = Math.round(t * SR), n = Math.round(0.9 * SR), nz = noiseGen(Math.round(t * 977) + 3); let ph = 0, lp = 0;
      for (let i = 0; i < n; i++) {
        const tt = i / SR; let f, a;
        if (tt < 0.28) { const k = tt / 0.28; f = 780 * Math.pow(0.08, k); a = 1 - 0.35 * k; }
        else {
          const u = tt - 0.28, seg = Math.floor(u / 0.15), q = (u % 0.15) / 0.15;
          f = (seg % 2 ? 1250 - 1000 * q : 150 + 1000 * q * q) * (1 + 0.12 * seg);
          a = seg > 3 ? 0 : Math.sin(Math.PI * q) * (0.95 - 0.13 * seg);
        }
        ph += TAU * f / SR;
        let x = 0; for (let h = 1; h <= 7; h++) x += Math.sin(h * ph) / h;
        lp += (nz() - lp) * 0.25;
        add(buf, s0, i, vol * a * Math.min(1, i / 50) * (0.5 * x + 0.55 * lp + 0.06 * nz() * (tt > 0.28 ? 1 : 0)));
      }
    },
    // Boxglocke: schnelle, helle Schläge auf Metall (n Schläge)
    bellbox(buf, t, vol = 0.35, n = 3) {
      const P = [[1, 1, 0.5], [2.76, 0.6, 0.32], [5.4, 0.36, 0.18], [8.93, 0.2, 0.1]], f0 = 1180, nz = noiseGen(Math.round(t * 71) + 9);
      for (let j = 0; j < n; j++) {
        const s0 = Math.round((t + j * 0.135) * SR), len = Math.round(0.95 * SR);
        for (let i = 0; i < len; i++) {
          const tt = i / SR; let x = 0;
          for (const [m, a, tau] of P) x += a * Math.exp(-tt / tau) * Math.sin(TAU * f0 * m * tt + m);
          add(buf, s0, i, vol * (0.55 * x * Math.min(1, i / 10) + 0.5 * nz() * Math.exp(-tt / 0.0025)));
        }
      }
    },
    // Schlag mit dem Handschuh: dumpfer Körper, Klatschen, kurzer Knack. size > 1 = schwerer
    punch(buf, t, vol = 0.6, size = 1) {
      const s0 = Math.round(t * SR), n = Math.round(0.42 * SR), nz = noiseGen(Math.round(t * 313) + 11); let ph = 0, lp = 0;
      for (let i = 0; i < n; i++) {
        const tt = i / SR, f = 160 * size * Math.pow(0.25, Math.min(1, tt / 0.12)) + 36; ph += TAU * f / SR;
        const x = nz(); lp += (x - lp) * 0.3;
        add(buf, s0, i, vol * Math.min(1, i / 10) * (1.1 * Math.sin(ph) * Math.exp(-tt / 0.09) + 1.7 * lp * Math.exp(-tt / 0.02) + 0.8 * (x - lp) * Math.exp(-tt / 0.004)));
      }
    },
    // Klatschen (Ohrfeige, Schnabel trifft Handschuh): hell und kurz
    smack(buf, t, vol = 0.4) {
      const s0 = Math.round(t * SR), n = Math.round(0.18 * SR), nz = noiseGen(Math.round(t * 421) + 5); let lp = 0, ph = 0;
      for (let i = 0; i < n; i++) {
        const tt = i / SR, x = nz(); lp += (x - lp) * 0.55; ph += TAU * (900 * Math.exp(-tt * 18) + 300) / SR;
        add(buf, s0, i, vol * Math.min(1, i / 6) * (1.2 * (x - lp) * Math.exp(-tt / 0.016) + 0.6 * Math.sin(ph) * Math.exp(-tt / 0.03)));
      }
    },
    // Schlüsselbund: viele helle Metallklicks, die ausklingen
    keys(buf, t, vol = 0.22, dur = 0.9) {
      const nz = noiseGen(Math.round(t * 61) + 5), cnt = Math.round(dur * 20);
      for (let j = 0; j < cnt; j++) {
        const q = j / cnt, tj = t + dur * Math.pow(q, 1.25) + 0.012 * nz(), f = 2300 + 2600 * Math.abs(nz()), a = (0.35 + 0.65 * Math.abs(nz())) * (1 - 0.7 * q), tau = 0.05 + 0.07 * Math.abs(nz());
        const s0 = Math.round(tj * SR), len = Math.round(0.3 * SR);
        for (let i = 0; i < len; i++) { const tt = i / SR; add(buf, s0, i, vol * a * Math.exp(-tt / tau) * Math.min(1, i / 8) * (Math.sin(TAU * f * tt) + 0.5 * Math.sin(TAU * f * 2.32 * tt) * Math.exp(-tt / 0.03))); }
      }
    },
    // Haustür: Klinke klickt, dumpfer Holzschlag (zu)
    door(buf, t, vol = 0.45) {
      SFX.click(buf, t, vol * 0.8); SFX.click(buf, t + 0.075, vol * 0.55); SFX.thud(buf, t + 0.24, vol * 0.85);
      const s0 = Math.round((t + 0.24) * SR), n = Math.round(0.3 * SR), nz = noiseGen(Math.round(t * 17) + 3); let lp = 0;
      for (let i = 0; i < n; i++) { const tt = i / SR; lp += (nz() - lp) * 0.06; add(buf, s0, i, vol * 1.6 * lp * Math.exp(-tt / 0.07)); }
    },
    // Publikum jubelt: Rauschen durch zwei wandernde Vokal-Formanten, Klatschen und ein paar Pfiffe
    cheer(buf, t, dur = 2.2, vol = 0.25) {
      const s0 = Math.round(t * SR), n = Math.round(dur * SR), nz = noiseGen(Math.round(t * 29) + 8), tmp = new Float32Array(n);
      let l1 = 0, b1 = 0, l2 = 0, b2 = 0, am = 0, amT = 0;
      for (let i = 0; i < n; i++) {
        const tt = i / SR, x = nz();
        const f1 = 760 + 160 * Math.sin(TAU * 0.7 * tt), f2 = 1280 + 260 * Math.sin(TAU * 0.5 * tt + 1), g1 = 2 * Math.sin(Math.PI * f1 / SR), g2 = 2 * Math.sin(Math.PI * f2 / SR);
        l1 += g1 * b1; const h1 = x - l1 - 0.28 * b1; b1 += g1 * h1;
        l2 += g2 * b2; const h2 = x - l2 - 0.3 * b2; b2 += g2 * h2;
        if (i >= amT) { am = 0.55 + 0.45 * Math.abs(nz()); amT = i + Math.round((0.04 + 0.05 * Math.abs(nz())) * SR); }
        tmp[i] = (b1 + 0.8 * b2) * (0.55 + 0.45 * am) * Math.min(1, tt / 0.2) * Math.min(1, (dur - tt) / 0.7);
      }
      const g = norm(tmp, vol); for (let i = 0; i < n; i++) add(buf, s0, i, tmp[i] * g);
      for (let j = 0; j < 3; j++) {   // Pfiffe
        const ts = t + 0.15 + j * 0.31 + 0.1 * Math.abs(nz()), w0 = Math.round(ts * SR), len = Math.round(0.28 * SR); let ph = 0;
        for (let i = 0; i < len; i++) { const k = i / len; ph += TAU * (1500 + 900 * k + 300 * j) / SR; add(buf, w0, i, vol * 0.16 * Math.sin(Math.PI * k) * Math.sin(ph)); }
      }
    },
    // Publikum zieht scharf die Luft ein („Oooh!“)
    gasp(buf, t, vol = 0.25, dur = 0.7) {
      const s0 = Math.round(t * SR), n = Math.round(dur * SR), nz = noiseGen(Math.round(t * 37) + 2), tmp = new Float32Array(n); let l = 0, b = 0;
      for (let i = 0; i < n; i++) {
        const k = i / n, f = 520 + 900 * k, g = 2 * Math.sin(Math.PI * f / SR);
        l += g * b; const h = nz() - l - 0.3 * b; b += g * h;
        tmp[i] = b * Math.pow(Math.sin(Math.PI * Math.min(1, k * 1.1)), 1.5) * Math.min(1, (n - i) / 400);
      }
      const g = norm(tmp, vol); for (let i = 0; i < n; i++) add(buf, s0, i, tmp[i] * g);
    },
    // Blech klirrt (Krallen auf dem Dach, Mülleimer)
    tin(buf, t, vol = 0.3) {
      const s0 = Math.round(t * SR), n = Math.round(0.5 * SR), nz = noiseGen(Math.round(t * 83) + 4), P = [[520, 1, 0.16], [1190, 0.7, 0.12], [2330, 0.5, 0.08], [3710, 0.3, 0.05]];
      for (let i = 0; i < n; i++) {
        const tt = i / SR; let x = 0; for (const [f, a, tau] of P) x += a * Math.exp(-tt / tau) * Math.sin(TAU * f * tt);
        add(buf, s0, i, vol * (0.5 * x * Math.min(1, i / 8) + 0.9 * nz() * Math.exp(-tt / 0.004)));
      }
    },
    // Stockschlag auf Pappe (Piñata): hohles „Pock“ mit kurzem Nachklappern
    whack(buf, t, vol = 0.45) {
      const s0 = Math.round(t * SR), n = Math.round(0.3 * SR), nz = noiseGen(Math.round(t * 101) + 6); let ph = 0, lp = 0;
      for (let i = 0; i < n; i++) {
        const tt = i / SR, f = 340 * Math.pow(0.45, Math.min(1, tt / 0.08)) + 120; ph += TAU * f / SR; const x = nz(); lp += (x - lp) * 0.4;
        add(buf, s0, i, vol * Math.min(1, i / 8) * (1.0 * Math.sin(ph) * Math.exp(-tt / 0.05) + 1.3 * (x - lp) * Math.exp(-tt / 0.008) + 0.5 * lp * Math.exp(-tt / 0.03)));
      }
    },
    // Süßigkeiten prasseln auf den Boden
    rattle(buf, t, vol = 0.25, dur = 1.1) {
      const nz = noiseGen(Math.round(t * 55) + 7), cnt = Math.round(dur * 55);
      for (let j = 0; j < cnt; j++) {
        const q = j / cnt, tj = t + dur * (0.04 + 0.96 * q * (0.6 + 0.4 * Math.abs(nz()))), f = 1800 + 2600 * Math.abs(nz()), a = (0.3 + 0.7 * Math.abs(nz())) * (1 - 0.6 * q);
        const s0 = Math.round(tj * SR), len = Math.round(0.05 * SR);
        for (let i = 0; i < len; i++) { const tt = i / SR; add(buf, s0, i, vol * a * Math.exp(-tt / 0.012) * Math.sin(TAU * f * tt)); }
      }
    },
  });

  // ---------- Funk-Groove (albern, treibend) ----------
  // Ereignis ['funk', t, dauer, { bpm: 108, vol: 1, gain, hits: [[s, stärke], …] (Blechschläge), stop: s (letzter Schlag bei s, danach Stille), swing: 0..0.3 }]
  // Em-Pentatonik, zwei Takte: Slap-Bass, Kick auf 1, 1e, 3e, Snare auf 2 und 4, Hi-Hat in Sechzehnteln, Clavinet-Stabs, Blechsätze.
  const funk = (buf, t0, dur, o = {}) => {
    const bpm = o.bpm || 108, st = 60 / bpm / 4, N = Math.round(dur * SR), W = new Float32Array(N), sw = o.swing || 0;
    const nz = noiseGen(4242);
    const put = (t, len, fn) => { const a = Math.round(t * SR), n = Math.min(len, N - a); for (let i = 0; i < n; i++) if (a + i >= 0) W[a + i] += fn(i / SR, i); };
    const kick = (t, g) => { let ph = 0; put(t, Math.round(0.3 * SR), (tt, i) => { ph += TAU * (130 * Math.pow(0.3, Math.min(1, tt / 0.1)) + 44) / SR; return g * (Math.sin(ph) * Math.exp(-tt / 0.11) + 0.4 * nz() * Math.exp(-tt / 0.003)); }); };
    const snare = (t, g) => { let lp = 0; put(t, Math.round(0.28 * SR), (tt, i) => { const x = nz(); lp += (x - lp) * 0.45; return g * (0.9 * (x - lp * 0.6) * Math.exp(-tt / 0.07) + 0.6 * Math.sin(TAU * 190 * tt) * Math.exp(-tt / 0.05)); }); };
    const hat = (t, g, open) => { let lp = 0; put(t, Math.round((open ? 0.22 : 0.06) * SR), (tt) => { const x = nz(); lp += (x - lp) * 0.7; return g * (x - lp) * Math.exp(-tt / (open ? 0.08 : 0.016)); }); };
    const bass = (t, f, len, g) => {
      let ph = 0, lp = 0; const n = Math.round((len + 0.08) * SR);
      put(t, n, (tt, i) => {
        ph += TAU * f / SR; const saw = 2 * ((ph / TAU) % 1) - 1, sq = Math.sign(Math.sin(ph)), x = 0.6 * saw + 0.4 * sq;
        const fc = 260 + 1500 * Math.exp(-tt / 0.07), a = 1 - Math.exp(-TAU * fc / SR); lp += a * (x - lp);
        return g * (lp * 1.15 + 0.35 * Math.sin(ph)) * Math.min(1, i / 30) * Math.min(1, (n - i) / 600) * (tt < len ? 1 : Math.exp(-(tt - len) / 0.03));
      });
    };
    const stab = (t, notes, len, g) => {
      notes.forEach((m, j) => {
        const f = mtof(m); let ph = 0, ph2 = 0, lp = 0;
        put(t, Math.round((len + 0.05) * SR), (tt, i) => {
          ph += TAU * f / SR; ph2 += TAU * f * 1.006 / SR;
          const x = (2 * ((ph / TAU) % 1) - 1) + (2 * ((ph2 / TAU) % 1) - 1), fc = 700 + 2600 * Math.exp(-tt / 0.045), a = 1 - Math.exp(-TAU * fc / SR); lp += a * (x - lp);
          return g * 0.5 * lp * Math.exp(-tt / (len * 0.55)) * Math.min(1, i / 20);
        });
      });
    };
    const horn = (t, notes, len, g) => {
      notes.forEach(m => {
        const f = mtof(m); let ph = 0, lp = 0;
        put(t, Math.round((len + 0.06) * SR), (tt, i) => {
          ph += TAU * f * (1 + 0.004 * Math.sin(TAU * 6 * tt)) / SR; const x = 2 * ((ph / TAU) % 1) - 1, fc = 500 + 3200 * Math.min(1, tt / 0.05) * Math.exp(-tt / 0.2), a = 1 - Math.exp(-TAU * fc / SR); lp += a * (x - lp);
          return g * 0.5 * lp * Math.min(1, i / 120) * (tt < len ? 1 : Math.exp(-(tt - len) / 0.03));
        });
      });
    };
    const E2 = 40, G2 = 43, A2 = 45, B2 = 47, D3 = 50, E3 = 52;
    const BASS = [
      [[0, E2, 2], [3, E3, 0.5], [6, G2, 1], [8, A2, 1.5], [10, B2, 0.5], [11, A2, 0.5], [12, G2, 1], [14, E2, 1]],
      [[0, E2, 2], [3, E3, 0.5], [6, G2, 1], [8, D3, 1.5], [10, B2, 0.5], [11, A2, 0.5], [12, G2, 1], [14, A2, 1]],
    ];
    const KICK = [[0, 3, 10], [0, 3, 7, 10]], STAB = [[2, 5, 10], [2, 7, 10, 13]];
    const Em = [64, 67, 71, 74], Am = [57, 60, 64, 67];
    const steps = Math.floor(dur / st);
    for (let s = 0; s < steps; s++) {
      const bar = Math.floor(s / 16), k = s % 16, loop = bar % 2, t = s * st + (k % 2 ? sw * st : 0), g = o.vol === undefined ? 1 : o.vol;
      if (KICK[loop].includes(k)) kick(t, 0.9);
      if (k === 4 || k === 12) snare(t, 0.8); else if ((k === 7 && loop === 0) || (k === 15 && loop === 1)) snare(t, 0.22);
      hat(t, [0.5, 0.18, 0.3, 0.18][k % 4], false);
      if (k === 14) hat(t, 0.35, true);
      BASS[loop].forEach(([bk, m, len]) => { if (bk === k) bass(t, mtof(m), len * st * 0.92, 0.55); });
      if (STAB[loop].includes(k)) stab(t, loop && k >= 7 ? Am : Em, 0.13, 0.34);
      if (bar % 4 === 3 && (k === 12 || k === 14)) horn(t, [Em[0] - 12, Em[1] - 12, Em[2] - 12, Em[3] - 12], 0.14, 0.4);
    }
    (o.hits || []).forEach(([th, gh = 1]) => horn(th, [52, 59, 64, 67, 71], 0.3, 0.55 * gh));
    // Schluss: letzter Schlag und Stille
    const fo = Math.round((o.fade === undefined ? 0.06 : o.fade) * SR), stop = o.stop === undefined ? null : Math.round(o.stop * SR);
    const smp = []; for (let i = 0; i < N; i += 8) smp.push(Math.abs(W[i]));
    smp.sort((a, b) => a - b);
    const g = o.gain !== undefined ? o.gain : 0.3 * (o.vol === undefined ? 1 : o.vol) / Math.max(1e-6, smp[Math.floor(smp.length * 0.997)] || 1), s0 = Math.round(t0 * SR);
    for (let i = 0; i < N; i++) {
      let gg = i > N - fo ? (N - i) / fo : 1;
      if (stop !== null && i > stop) gg = 0;
      add(buf, s0, i, W[i] * g * gg);
    }
  };
  MUSIC.funk = funk;
};
