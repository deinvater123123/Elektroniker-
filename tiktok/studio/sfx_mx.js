// Volti Studio – Effekte und Musik für „Yusuf und der Chupacabra“ (Mexiko), 2026-12-12. Alles synthetisch, keine Fremd-Samples.
// Wird von sfx.js geladen: require('./sfx_mx')(SFX, MUSIC, { SR, TAU, noiseGen, add }).
//   SFX:   goat (Ziegenmeckern), wail (Klagegesang der weinenden Frau), thwip (ein Stachel pfeift), needles (Stachelhagel),
//          claws (Krallen auf Stein oder Ziegeln), trumpet (Trompetenstoß), maracas (Rassel)
//   MUSIC: mariachi (Polka-Takt in D-Dur: Guitarrón, Vihuela, zwei Trompeten in Terzen, Rassel)
//          Ereignis ['mariachi', t, dauer, { bpm: 116, vol: 1, gain, hits: [[s, stärke], …] (Trompetenstöße), stop: s (letzter Schlag bei s, danach Stille) }]
//          mexdark (a-Moll, leise: Nylongitarre, ferne Trompete, Güiro; Ereignis ['mexdark', t, dauer, { bpm: 84, vol: 0.4 }])
module.exports = function (SFX, MUSIC, { SR, TAU, noiseGen, add }) {
  const mtof = m => 440 * Math.pow(2, (m - 69) / 12);
  // Biquad-Bandpass (Formantfilter), Zustand je Aufruf
  const bp = (fc, q) => {
    const w = TAU * fc / SR, al = Math.sin(w) / (2 * q), a0 = 1 + al, a1 = -2 * Math.cos(w), a2 = 1 - al; let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
    return x => { const y = (al * x - al * x2 - a1 * y1 - a2 * y2) / a0; x2 = x1; x1 = x; y2 = y1; y1 = y; return y; };
  };
  // eine Trompetennote (Sägezahn, „Anblasen“ von unten, Vibrato, öffnender Filter)
  const brassNote = (put, t, m, len, g, det = 1) => {
    const f = mtof(m); let ph = 0, lp = 0;
    put(t, Math.round((len + 0.09) * SR), (tt, i) => {
      const scoop = tt < 0.05 ? Math.pow(2, -1.2 / 12 * (1 - tt / 0.05)) : 1, vib = tt > 0.12 ? 1 + 0.006 * Math.sin(TAU * 5.6 * tt) * Math.min(1, (tt - 0.12) / 0.2) : 1;
      ph += TAU * f * det * scoop * vib / SR;
      const x = (2 * ((ph / TAU) % 1) - 1) + 0.5 * Math.sin(2 * ph), fc = 900 + 3800 * Math.min(1, tt / 0.04) * Math.exp(-tt / 0.5), a = 1 - Math.exp(-TAU * fc / SR);
      lp += a * (x - lp);
      return g * lp * Math.min(1, i / 160) * (tt < len ? 1 : Math.exp(-(tt - len) / 0.04));
    });
  };
  const SC = [2, 4, 6, 7, 9, 11, 1];                                   // D-Dur: d e fis g a h cis
  const below = m => { let x = m; for (let k = 0; k < 2; k++) { x--; while (!SC.includes(((x % 12) + 12) % 12)) x--; } return x; };   // Terz darunter (in der Tonleiter)

  Object.assign(SFX, {
    // Ziegenmeckern: nasaler, zitternder Ton (Amplitudenzittern 27 Hz), Tonhöhe hebt und senkt sich
    goat(buf, t, vol = 0.4, pitch = 1, len = 0.75) {
      const s0 = Math.round(t * SR), n = Math.round(len * SR), nz = noiseGen(Math.round(t * 313) + 5), f1 = bp(900, 5), f2 = bp(1900, 6), f3 = bp(480, 3); let ph = 0;
      for (let i = 0; i < n; i++) {
        const tt = i / SR, q = tt / len, f0 = 330 * pitch * (1 + 0.32 * Math.sin(Math.PI * Math.min(1, q * 1.15)) - 0.1 * q) * (1 + 0.025 * Math.sin(TAU * 31 * tt));
        ph += TAU * f0 / SR;
        let x = 0; for (let h = 1; h <= 10; h++) x += Math.sin(h * ph) / h * (h % 2 ? 1 : 0.7);
        const am = 0.55 + 0.45 * Math.sin(TAU * 27 * tt + 1), env = Math.min(1, tt / 0.04) * (q < 0.75 ? 1 : (1 - q) / 0.25);
        add(buf, s0, i, vol * env * ((1.2 * f1(x) + 0.9 * f2(x) + 0.7 * f3(x)) * am + 0.05 * nz()));
      }
    },
    // Klagegesang (La Llorona): dünner, schwebender „Aah“-Ton mit Vibrato, gleitet hoch und wieder herunter, dazu Atem.
    // 2026-12-15 (Wunsch des Nutzers: viel lauter und eindringlicher): drei Stimmen (Grundton, leicht verstimmt, Quinte darüber), schnellerer Einsatz,
    // weiter Tonsprung bis zu einem Schrei, stärkeres Vibrato, Obertonglanz bei hoher Stufe (inten), weiche Sättigung und drei Echos (Hall).
    //   wail(buf, t, dur, vol, inten = 1): inten 0 = wie früher, 1 = Standard, 1,5 = Schrei
    wail(buf, t, dur = 2.4, vol = 0.35, inten = 1) {
      const s0 = Math.round(t * SR), n = Math.round(dur * SR), tail = Math.round(0.9 * SR), tmp = new Float32Array(n + tail), nz = noiseGen(Math.round(t * 191) + 3);
      const f1 = bp(750, 7), f2 = bp(1250, 8), f3 = bp(2900, 9), f4 = bp(4300, 6); let ph = 0, ph2 = 0, ph3 = 0, br = 0;
      for (let i = 0; i < n; i++) {
        const tt = i / SR, q = tt / dur;
        const glide = q < 0.3 ? 480 + 440 * (q / 0.3) : q < 0.62 ? 920 + 150 * ((q - 0.3) / 0.32) : 1070 - 590 * ((q - 0.62) / 0.38);
        const vib = 1 + (0.02 + 0.03 * q) * Math.sin(TAU * (5.4 + 1.1 * q) * tt) + 0.005 * Math.sin(TAU * 11.3 * tt);
        ph += TAU * glide * vib / SR; ph2 += TAU * glide * 1.006 * vib / SR; ph3 += TAU * glide * 1.5 * vib / SR;
        let x = 0; for (let h = 1; h <= 18; h++) x += (Math.sin(h * ph) + 0.9 * Math.sin(h * ph2) + 0.45 * Math.sin(h * ph3)) / (h * 1.15);
        br += (nz() - br) * 0.35;
        const scream = inten * Math.sin(Math.PI * Math.min(1, Math.max(0, (q - 0.25) / 0.5)));   // Spitze mitten im Klagen
        const env = Math.min(1, tt / 0.16) * (q > 0.85 ? (1 - q) / 0.15 : 1) * (0.82 + 0.18 * Math.sin(TAU * 2.6 * tt));
        const body = 0.9 * f1(x) + 0.75 * f2(x) + 0.5 * f3(x) + 0.32 * scream * f4(x) + 0.2 * br * (0.6 + scream);
        tmp[i] = vol * env * Math.tanh(body * (1 + 0.5 * inten) * 0.9) * 2.7;   // 2,7 = etwa +6,7 dB gegenüber dem alten Heulen bei gleichem vol
      }
      for (let i = 0; i < n + tail; i++) {   // Echos (0,19 s, 0,37 s, 0,56 s)
        let v = tmp[i]; [[0.19, 0.5], [0.37, 0.3], [0.56, 0.18]].forEach(([d, a]) => { const k = i - Math.round(d * SR * (inten > 0 ? 1 : 0)); if (k >= 0) v += a * tmp[k]; });
        add(buf, s0, i, v * (inten > 0 ? 0.8 : 1));
      }
    },
    // ein Stachel pfeift vorbei
    thwip(buf, t, vol = 0.3) {
      const s0 = Math.round(t * SR), n = Math.round(0.12 * SR), nz = noiseGen(Math.round(t * 997) + 1); let ph = 0, lp = 0;
      for (let i = 0; i < n; i++) { const tt = i / SR; ph += TAU * (5200 * Math.exp(-tt / 0.035) + 1500) / SR; lp += (nz() - lp) * 0.6; add(buf, s0, i, vol * Math.exp(-tt / 0.03) * (0.7 * Math.sin(ph) + 0.5 * (nz() - lp)) * Math.min(1, i / 8)); }
    },
    // Stachelhagel: n Stacheln kurz hintereinander
    needles(buf, t, n = 6, vol = 0.3) { for (let j = 0; j < n; j++) SFX.thwip(buf, t + j * 0.07 + 0.03 * Math.sin(j * 5.1), vol * (0.6 + 0.4 * (((j * 37) % 10) / 10))); },
    // Krallen auf Stein oder Ziegeln: unregelmäßiges, schnelles Ticken (rate = Schritte pro Sekunde)
    claws(buf, t, dur = 2, vol = 0.25, rate = 11) {
      const nz = noiseGen(Math.round(t * 131) + 7); let tj = 0;
      while (tj < dur) {
        const s0 = Math.round((t + tj) * SR), len = Math.round(0.04 * SR), fr = 2200 + 2200 * Math.abs(nz()), a = 0.6 + 0.4 * Math.abs(nz());
        for (let i = 0; i < len; i++) { const tt = i / SR; add(buf, s0, i, vol * a * Math.exp(-tt / 0.008) * (0.6 * Math.sin(TAU * fr * tt) + 0.6 * nz())); }
        tj += (1 / rate) * (0.6 + 0.8 * Math.abs(nz()));
      }
    },
    // Trompetenstoß: ein Akkord (Standard D-Dur) kurz und hell
    trumpet(buf, t, vol = 0.5, notes = [66, 69, 74, 78, 81], len = 0.32) {
      const put = (t1, n1, fn) => { const a = Math.round(t1 * SR), n = n1; for (let i = 0; i < n; i++) add(buf, a, i, fn(i / SR, i)); };
      notes.forEach(m => brassNote(put, t, m, len, vol * 0.35));
    },
    // Rassel: schnelle, helle Schläge (dur Sekunden, bpm Takt)
    maracas(buf, t, dur = 2, vol = 0.3, bpm = 116) {
      const nz = noiseGen(Math.round(t * 41) + 2), st = 60 / bpm / 2; let lp = 0;
      for (let j = 0; j * st < dur; j++) {
        const s0 = Math.round((t + j * st) * SR), len = Math.round(0.05 * SR), g = vol * (j % 2 ? 1 : 0.6);
        for (let i = 0; i < len; i++) { const x = nz(); lp += (x - lp) * 0.75; add(buf, s0, i, g * (x - lp) * Math.exp(-(i / SR) / 0.014)); }
      }
    },
  });

  // ---------- Mariachi (Polka-Takt) ----------
  // D-Dur, Folge D – G – A7 – D, je Takt vier Achtel. Guitarrón auf 1 und 2, Vihuela-Schläge auf den Zwischenachteln, Rassel auf jedem Achtel,
  // zwei Trompeten (Terzen), alle acht Takte ein Lauf nach oben. Schluss: letzter Stoß bei `stop`, danach Stille.
  const mariachi = (buf, t0, dur, o = {}) => {
    const bpm = o.bpm || 116, eb = 60 / bpm / 2, N = Math.round(dur * SR), W = new Float32Array(N), nz = noiseGen(777);
    const put = (t, len, fn) => { const a = Math.round(t * SR), n = Math.min(len, N - a); for (let i = 0; i < n; i++) if (a + i >= 0) W[a + i] += fn(i / SR, i); };
    const pluck = (t, f, len, g) => {
      const L = Math.max(2, Math.round(SR / f)), b = new Float32Array(L); for (let i = 0; i < L; i++) b[i] = nz(); let k = 0;
      put(t, Math.round(len * SR), (tt, i) => { const y = 0.9965 * 0.5 * (b[k] + b[(k + 1) % L]); b[k] = y; k = (k + 1) % L; return g * y * Math.min(1, i / 8) * Math.exp(-tt / (len * 0.45)); });
    };
    const strum = (t, notes, g) => notes.forEach((m, j) => pluck(t + j * 0.006, mtof(m), 0.3, g));
    const thump = (t, f, len, g) => { let ph = 0; put(t, Math.round((len + 0.1) * SR), (tt, i) => { ph += TAU * f / SR; return g * Math.exp(-tt / 0.16) * (Math.sin(ph) + 0.55 * Math.sin(2 * ph) + 0.25 * Math.sin(3 * ph) + 0.3 * nz() * Math.exp(-tt / 0.01)) * Math.min(1, i / 20); }); };
    const shake = (t, g) => { let lp = 0; put(t, Math.round(0.05 * SR), tt => { const x = nz(); lp += (x - lp) * 0.75; return g * (x - lp) * Math.exp(-tt / 0.014); }); };
    const CH = { D: [62, 66, 69, 74], G: [62, 67, 71, 74], A: [61, 64, 67, 73] }, BS = { D: [38, 45], G: [43, 50], A: [45, 52] }, PROG = ['D', 'G', 'A', 'D'];
    const MEL = [
      [[0, 78, 1], [1, 78, 1], [2, 81, 1], [3, 78, 1]],
      [[0, 79, 1], [1, 79, 1], [2, 83, 1], [3, 79, 1]],
      [[0, 81, 1], [1, 81, 1], [2, 85, 1], [3, 81, 1]],
      [[0, 78, 2], [2, 74, 1], [3, 74, 1]],
    ];
    const RUN = [[0, 74, 0.5], [0.5, 76, 0.5], [1, 78, 0.5], [1.5, 79, 0.5], [2, 81, 0.5], [2.5, 83, 0.5], [3, 85, 1]];
    const steps = Math.floor(dur / eb), g = o.vol === undefined ? 1 : o.vol;
    for (let s = 0; s < steps; s++) {
      const bar = Math.floor(s / 4), k = s % 4, ch = PROG[bar % 4], t = s * eb;
      if (k === 0) thump(t, mtof(BS[ch][0]), eb * 1.6, 0.55);
      if (k === 2) thump(t, mtof(BS[ch][1]), eb * 1.6, 0.45);
      if (k === 1 || k === 3) strum(t, CH[ch], 0.5);
      shake(t, k % 2 ? 0.34 : 0.2);
      const mel = bar % 8 === 7 && bar % 4 === 3 ? RUN : MEL[bar % 4];
      mel.forEach(([e, m, l]) => { if (Math.floor(e) === k) { const tt = t + (e - k) * eb; brassNote(put, tt, m, l * eb * 0.9, 0.5); brassNote(put, tt, below(m), l * eb * 0.9, 0.42, 1.003); } });
    }
    (o.hits || []).forEach(([th, gh = 1]) => [66, 69, 74, 78, 81, 86].forEach(m => brassNote(put, th, m, 0.34, 0.34 * gh)));
    const fo = Math.round((o.fade === undefined ? 0.06 : o.fade) * SR), stop = o.stop === undefined ? null : Math.round(o.stop * SR);
    const smp = []; for (let i = 0; i < N; i += 8) smp.push(Math.abs(W[i]));
    smp.sort((a, b) => a - b);
    const gain = o.gain !== undefined ? o.gain : 0.3 * g / Math.max(1e-6, smp[Math.floor(smp.length * 0.997)] || 1), s0 = Math.round(t0 * SR);
    for (let i = 0; i < N; i++) {
      let gg = i > N - fo ? (N - i) / fo : 1;
      if (stop !== null && i > stop) gg = 0;
      add(buf, s0, i, W[i] * gain * gg);
    }
  };
  MUSIC.mariachi = mariachi;

  // ---------- düstere mexikanische Begleitung (ganz leise im Hintergrund, bei jeder Nennung von „Chupacabra“) ----------
  // a-Moll, andalusische Kadenz Am – G – F – E, je Takt sechs Achtel (3 + 3). Nylongitarre (Karplus-Strong) im Arpeggio, tiefer Guitarrón-Zupfer auf der Eins,
  // gedämpfte, ferne Trompete mit langsamem Anblasen und Halbtonfall (b – a, dann e), leises Güiro-Schaben. Sanfter Einsatz (0,35 s), langes Ausklingen (1,6 s).
  // Ereignis ['mexdark', t, dauer, { bpm: 84, vol: 0.4, gain, intense: 0..1, arc: [[s, stufe], …], hits: [[s, stärke], …] }]; vol 1 = Spitze 0,3 (wie die anderen Musikstücke), also deutlich leiser wählen.
  //   intense (2026-12-14, Wunsch des Nutzers: „eigene Musik, eindringlich und mexikanisch“): 0 = wie bisher, 1 = Gitarre im Tremolo (Rasgueado), Trompete laut und hell, Pauke auf der Eins; arc = Pegelkurve über die Zeit; hits = Trompetenstöße (a-Moll).
  const mexdark = (buf, t0, dur, o = {}) => {
    const bpm = o.bpm || 84, eb = 60 / bpm / 2, N = Math.round(dur * SR), W = new Float32Array(N), nz = noiseGen(4242);
    const put = (t, len, fn) => { const a = Math.round(t * SR), n = Math.min(len, N - a); for (let i = 0; i < n; i++) if (a + i >= 0) W[a + i] += fn(i / SR, i); };
    const pluck = (t, f, len, g) => {
      const L = Math.max(2, Math.round(SR / f)), b = new Float32Array(L); for (let i = 0; i < L; i++) b[i] = nz(); let k = 0, lp = 0;
      put(t, Math.round(len * SR), (tt, i) => { const y = 0.9972 * 0.5 * (b[k] + b[(k + 1) % L]); b[k] = y; k = (k + 1) % L; lp += (y - lp) * 0.55; return g * lp * Math.min(1, i / 10) * Math.exp(-tt / (len * 0.5)); });
    };
    // gedämpfte Trompete: Sägezahn, Tiefpass, langsames Anblasen, Vibrato erst nach dem Einsatz, zweiter Ton fällt einen Halbton
    const IN = o.intense || 0, arcL = o.arc || null;
    const lev = t => { if (!arcL) return 1; for (let i = 1; i < arcL.length; i++) if (t <= arcL[i][0]) { const a = arcL[i - 1], b = arcL[i]; return a[1] + (b[1] - a[1]) * (t - a[0]) / Math.max(1e-6, b[0] - a[0]); } return arcL[arcL.length - 1][1]; };
    const horn = (t, m, len, g, from) => {
      const f = mtof(m), f0 = from ? mtof(from) : f; let ph = 0, lp = 0;
      put(t, Math.round((len + 0.5) * SR), (tt, i) => {
        const slide = from ? (tt < 0.35 ? f0 + (f - f0) * (tt / 0.35) : f) : f, vib = 1 + 0.01 * Math.sin(TAU * 5.2 * tt) * Math.min(1, tt / 0.6);
        ph += TAU * slide * vib / SR;
        const x = (2 * ((ph / TAU) % 1) - 1) + 0.4 * Math.sin(2 * ph), fc = 500 + (900 + 2400 * IN) * Math.min(1, tt / 0.5), a = 1 - Math.exp(-TAU * fc / SR); lp += a * (x - lp);
        return g * lp * Math.min(1, tt / 0.28) * (tt < len ? 1 : Math.exp(-(tt - len) / 0.18));
      });
    };
    // Güiro: kurzes gefiltertes Rauschen, zwei, drei schnelle Schaber
    const guiro = (t, g) => { let lp = 0; for (let j = 0; j < 3; j++) put(t + j * 0.045, Math.round(0.04 * SR), tt => { const x = nz(); lp += (x - lp) * 0.6; return g * (x - lp) * Math.exp(-tt / 0.012); }); };
    const CH = { Am: [45, 52, 57, 60, 64], G: [43, 50, 55, 59, 62], F: [41, 48, 53, 57, 60], E: [40, 47, 52, 56, 59] }, PROG = ['Am', 'G', 'F', 'E'];
    const PAT = [0, 2, 3, 1, 3, 4];
    const steps = Math.floor(dur / eb);
    // Pauke (Fell und Stoß) auf der Eins, nur bei intense
    const timp = (t, f, g) => { let ph = 0; put(t, Math.round(0.5 * SR), (tt, i) => { ph += TAU * f * (1 + 0.5 * Math.exp(-tt / 0.05)) / SR; return g * Math.exp(-tt / 0.16) * (Math.sin(ph) + 0.3 * nz() * Math.exp(-tt / 0.02)); }); };
    for (let s = 0; s < steps; s++) {
      const bar = Math.floor(s / 6), k = s % 6, ch = PROG[bar % 4], t = s * eb, L = lev(t);
      pluck(t, mtof(CH[ch][PAT[k]]), 0.9, (k === 0 ? 0.9 : 0.55) * L);
      if (k === 0) pluck(t, mtof(CH[ch][0] - 12), 1.3, 0.8 * L);
      if (k === 2 || k === 5) guiro(t + eb * 0.5, (k === 2 ? 0.25 : 0.16) * (1 + IN) * L);
      if (IN > 0) {                               // Rasgueado: schneller Abschlag über die Akkordtöne, Pauke auf der Eins
        [0, 2, 3, 4].forEach((j, q) => pluck(t + q * 0.012, mtof(CH[ch][j] + 12), 0.35, 0.5 * IN * L));
        if (k === 0) timp(t, mtof(CH[ch][0] - 12), 0.9 * IN * L);
      }
    }
    horn(0.55, 69, 0.9, 0.5 * (1 + 0.8 * IN), 70);                 // b → a (Halbtonfall)
    horn(2.05, 64, Math.max(0.4, Math.min(dur, 12) - 3.7), 0.42 * (1 + 0.8 * IN));   // e, lang gehalten
    // wiederkehrendes Horn-Motiv (a – c – h – a) bei intense, danach jeweils zwei Takte Pause
    if (IN > 0) for (let q = 0; q * 4 * eb * 6 + 4 < dur; q++) { const tq = 4 + q * 4 * eb * 6, L = lev(tq); [[69, 0], [72, 0.9], [71, 1.5], [69, 2.2]].forEach(([m, dt], j) => horn(tq + dt, m, j === 3 ? 1.6 : 0.7, 0.5 * IN * L)); }
    (o.hits || []).forEach(([th, st = 1]) => [57, 60, 64, 69].forEach(m => horn(th, m, 0.55, 0.62 * (0.6 + 0.4 * st) * (1 + IN))));
    const fi = Math.round(0.35 * SR), fo = Math.round(1.6 * SR);
    const smp = []; for (let i = 0; i < N; i += 8) smp.push(Math.abs(W[i]));
    smp.sort((a, b) => a - b);
    const g = o.vol === undefined ? 1 : o.vol, gain = o.gain !== undefined ? o.gain : 0.3 * g / Math.max(1e-6, smp[Math.floor(smp.length * 0.997)] || 1), s0 = Math.round(t0 * SR);
    for (let i = 0; i < N; i++) add(buf, s0, i, W[i] * gain * Math.min(1, i / fi) * Math.min(1, (N - i) / fo));
  };
  MUSIC.mexdark = mexdark;
};
