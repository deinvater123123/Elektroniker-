// Volti Studio – große Filmmusik im Kino-Stil: Orgel, Streicher-Ostinato, tiefes Blech, Taiko, Klavier, Shepard-Ton, Kathedral-Hall.
// Alles wird synthetisch erzeugt (keine Fremd-Samples, keine Lizenzprobleme, keine KI-Dienste). Eigene Komposition, kein Nachbau eines bestimmten Stücks.
//
// Ein Ereignis ['epic', t, dauer, optionen] spielt das ganze Stück. Optionen:
//   bpm (96)        Tempo; 16tel-Noten = Herzschläge (96 bpm = 384 pro Minute, Rattenpuls)
//   arc             Spannungskurve [[sekunde, stufe 0..1], …] relativ zum Start; sie steuert, welche Schichten spielen
//   hits            große Schläge [[sekunde, stärke 0..1], …] (tiefes Blech + Taiko + Becken + Anschwellen davor)
//   sync            [sekunden, …]: dort beginnen Takt und Akkordfolge neu (große Schläge liegen so auf dem Taktanfang)
//   shepard         [von, bis] Sekunden: endlos steigender Ton (Spannung vor dem Höhepunkt); [] = aus
//   ending          'major' (warme Auflösung in Dur, Standard) | 'minor' | 'none'; endLen = Länge der Auflösung (s)
//   theme, piano    false schaltet die Melodie bzw. das Klavier ab
//   hall (0.55)     Hallanteil, rt (2.8) Nachhallzeit in Sekunden
//   vol (1)         Gesamtpegel (die Mischung normiert vorher auf p99,7 = 0,3)
//   eqLo (0.35), eqHi (0.7)  Tiefen unter 60 Hz senken bzw. Höhen ab 3,5 kHz anheben (0 = aus)
//   trans (0)       Halbtöne transponieren; mute: ['organ','strings',…] und gain (fester Faktor) zum Testen einzelner Schichten
module.exports = function installScore(MUSIC, { SR, TAU, noiseGen, add, SFX }) {
  const mtof = n => 440 * Math.pow(2, (n - 69) / 12);
  const c01 = x => Math.max(0, Math.min(1, x));
  const sm = (a, b, x) => { const k = c01((x - a) / (b - a)); return k * k * (3 - 2 * k); };
  const lpa = fc => 1 - Math.exp(-TAU * Math.min(fc, SR * 0.45) / SR);

  // Sinus-Tabelle (schnell) und bandbegrenzter Sägezahn (PolyBLEP, ohne Aliasing)
  const TB = 8192, SIN = new Float32Array(TB + 2);
  for (let i = 0; i < TB + 2; i++) SIN[i] = Math.sin(TAU * i / TB);
  const sn = ph => { const x = (ph - Math.floor(ph)) * TB, i = x | 0; return SIN[i] + (SIN[i + 1] - SIN[i]) * (x - i); };
  function blep(t, dt) {
    if (t < dt) { const x = t / dt; return x + x - x * x - 1; }
    if (t > 1 - dt) { const x = (t - 1) / dt; return x * x + x + x + 1; }
    return 0;
  }
  const saw = (ph, dt) => 2 * ph - 1 - blep(ph, dt);

  const I = {};

  // Orgel: Zugriegel-Obertöne, leichter Chor, Tremulant (breite, ernste Fläche)
  I.organ = function (buf, t, dur, freqs, vol = 0.1, att = 0.8) {
    const s0 = Math.round(t * SR), n = Math.round(dur * SR), vs = [];
    const H = [[1, 1], [2, 0.62], [3, 0.3], [4, 0.36], [5, 0.1], [6, 0.14], [8, 0.07]];
    freqs.forEach((f, k) => H.forEach(([h, a]) => {
      vs.push({ d: f * h / SR, a, ph: (k * 0.31 + h * 0.17) % 1 });
      if (h <= 2) vs.push({ d: f * h * 1.0021 / SR, a: a * 0.55, ph: (k * 0.53 + h * 0.29) % 1 });
    }));
    const nrm = vol / Math.sqrt(freqs.length) * 0.45;
    for (let i = 0; i < n; i++) {
      const tt = i / SR, tr = 1 + 0.03 * sn(5.4 * tt);
      let x = 0;
      for (const v of vs) { v.ph += v.d; x += v.a * sn(v.ph); }
      const e = Math.min(1, tt / att, (dur - tt) / 1.1);
      add(buf, s0, i, nrm * e * e * tr * x);
    }
  };

  // Streicher-Ensemble: drei leicht verstimmte Sägezähne je Ton, langsames Vibrato, Filter öffnet sich beim Anschwellen
  I.strings = function (buf, t, dur, freqs, vol = 0.1, bright = 0.5, att = 0.6) {
    const s0 = Math.round(t * SR), n = Math.round(dur * SR), vs = [];
    freqs.forEach((f, k) => [-8, 0, 8].forEach((c, j) => vs.push({ f: f * Math.pow(2, c / 1200), ph: (k * 0.37 + j * 0.23) % 1 })));
    const nrm = vol / vs.length * 2.4;
    let l1 = 0, l2 = 0, a = 0;
    for (let i = 0; i < n; i++) {
      const tt = i / SR, vib = 1 + 0.0032 * Math.min(1, tt / 0.9) * sn(5.2 * tt);
      if ((i & 63) === 0) a = lpa(450 + 3600 * bright * (0.3 + 0.7 * Math.min(1, tt / (att * 2))));
      let x = 0;
      for (const v of vs) { const dt = v.f * vib / SR; v.ph += dt; v.ph -= Math.floor(v.ph); x += saw(v.ph, dt); }
      l1 += a * (x - l1); l2 += a * (l1 - l2);
      const e = Math.min(1, tt / att, (dur - tt) / 0.9);
      add(buf, s0, i, nrm * e * e * l2);
    }
  };

  // Streicher kurz gestrichen (Spiccato), der treibende Puls
  I.spic = function (buf, t, f, dur = 0.24, vol = 0.1, bright = 0.5) {
    const s0 = Math.round(t * SR), n = Math.round((dur + 0.04) * SR), d1 = f / SR, d2 = f * 1.004 / SR;
    let p1 = 0, p2 = 0.37, l1 = 0, l2 = 0;
    for (let i = 0; i < n; i++) {
      const tt = i / SR;
      p1 += d1; p1 -= Math.floor(p1); p2 += d2; p2 -= Math.floor(p2);
      const x = saw(p1, d1) + saw(p2, d2), a = lpa(600 + 4200 * bright * Math.exp(-tt * 11));
      l1 += a * (x - l1); l2 += a * (l1 - l2);
      add(buf, s0, i, vol * Math.min(1, i / 260, (n - i) / 1700) * Math.exp(-tt / (dur * 0.45)) * l2 * 0.55);
    }
  };

  // Tiefes Blech zum Anschwellen (Posaunen und Tuben), mit leichter Sättigung für den Biss
  I.brass = function (buf, t, dur, f, vol = 0.1, bright = 0.6, att = 0.9) {
    const s0 = Math.round(t * SR), n = Math.round(dur * SR);
    const vs = [[1, 0, 1], [1.0035, 0.3, 0.8], [0.9965, 0.6, 0.8], [0.5, 0.1, 0.7]].map(([m, ph, a]) => ({ d: f * m / SR, ph, a }));
    let l1 = 0, l2 = 0, a = 0;
    for (let i = 0; i < n; i++) {
      const tt = i / SR;
      if ((i & 63) === 0) a = lpa(200 + (350 + 2500 * bright) * sm(0, att * 1.3, tt));
      let x = 0;
      for (const v of vs) { v.ph += v.d; v.ph -= Math.floor(v.ph); x += v.a * saw(v.ph, v.d); }
      l1 += a * (x - l1); l2 += a * (l1 - l2);
      const e = Math.min(1, tt / att, (dur - tt) / 0.8);
      add(buf, s0, i, vol * e * e * Math.tanh(1.1 * l2));
    }
  };

  // Der große Blech-Schlag (BRAAAM): helle Attacke, Anstieg im Ton, dann dunkler Ausklang
  I.braam = function (buf, t, f, vol = 0.3, dur = 3.2) {
    const s0 = Math.round(t * SR), n = Math.round(dur * SR);
    const vs = [[1, 1], [1.004, 0.9], [0.996, 0.9], [0.5, 1.0], [2.0, 0.3]].map(([m, a], k) => ({ m, a, ph: k * 0.19 }));
    let l1 = 0, l2 = 0, a = 0, sp = 0;
    for (let i = 0; i < n; i++) {
      const tt = i / SR, scoop = 1 + 0.08 * Math.exp(-tt / 0.07);
      if ((i & 31) === 0) a = lpa(320 + 3500 * Math.exp(-tt / 0.45));
      let x = 0;
      for (const v of vs) { const d = f * v.m * scoop / SR; v.ph += d; v.ph -= Math.floor(v.ph); x += v.a * saw(v.ph, d); }
      l1 += a * (x - l1); l2 += a * (l1 - l2);
      sp += f * 0.5 / SR;
      const env = Math.min(1, i / 200) * (0.5 + 0.5 * Math.exp(-tt / 0.3)) * Math.exp(-tt / 1.5) * Math.min(1, (n - i) / 4000);
      add(buf, s0, i, vol * (env * Math.tanh(0.75 * l2) + 0.45 * Math.exp(-tt / 1.8) * sn(sp)) * Math.min(1, i / 60));
    }
  };

  // Taiko: tiefer Körper mit fallender Tonhöhe, Fellanschlag, Sättigung (damit man ihn auch am Handy hört)
  I.taiko = function (buf, t, vol = 0.4, size = 1) {
    const s0 = Math.round(t * SR), n = Math.round(1.7 * SR), nz = noiseGen(Math.round(t * 977) + 11), fb = 52 / size;
    let ph = 0, ph2 = 0, l = 0;
    for (let i = 0; i < n; i++) {
      const tt = i / SR, f = fb * (1 + 0.95 * Math.exp(-tt / 0.06));
      ph += f / SR; ph2 += 1.58 * f / SR;
      const body = sn(ph) * Math.exp(-tt / 0.32) + 0.4 * sn(ph2) * Math.exp(-tt / 0.16);
      const x = nz(); l += 0.25 * (x - l);
      const slap = (x - l) * Math.exp(-tt / 0.018);
      add(buf, s0, i, vol * Math.min(1, i / 40) * Math.min(1, (n - i) / 2000) * (Math.tanh(1.7 * body) / 1.3 + 0.38 * slap));
    }
  };

  // Becken-Schlag (Metall-Rauschen mit Teiltönen) und umgekehrtes Anschwellen davor
  I.cymbal = function (buf, t, vol = 0.2, dur = 2.6) {
    const s0 = Math.round(t * SR), n = Math.round(dur * SR), nz = noiseGen(Math.round(t * 313) + 7);
    const ps = [3120, 4410, 5870, 7420, 9330].map((f, k) => ({ d: f / SR, ph: k * 0.21 }));
    let l = 0;
    for (let i = 0; i < n; i++) {
      const tt = i / SR, x = nz(); l += 0.38 * (x - l);
      let m = 0; for (const p of ps) { p.ph += p.d; m += sn(p.ph); }
      add(buf, s0, i, vol * Math.min(1, i / 120) * Math.exp(-tt / (dur * 0.28)) * Math.min(1, (n - i) / 3000) * ((x - l) * 0.8 + m * 0.07));
    }
  };
  I.swell = function (buf, t, dur, vol = 0.2) {
    const s0 = Math.round(t * SR), n = Math.round(dur * SR), nz = noiseGen(Math.round(t * 191) + 3);
    let l1 = 0, l2 = 0;
    for (let i = 0; i < n; i++) {
      const k = i / n, a = lpa(250 + 8500 * k * k), x = nz();
      l1 += a * (x - l1); l2 += a * (l1 - l2);
      add(buf, s0, i, vol * Math.pow(k, 2.2) * l2 * 2.4 * Math.min(1, (n - i) / 200));
    }
  };

  // Tiefer Bass: Grundton mit Obertönen, damit er auch auf kleinen Lautsprechern zu spüren ist
  I.sub = function (buf, t, dur, f, vol = 0.2) {
    const s0 = Math.round(t * SR), n = Math.round(dur * SR); let ph = 0;
    for (let i = 0; i < n; i++) {
      const tt = i / SR; ph += f / SR;
      add(buf, s0, i, vol * Math.min(1, tt / 0.02, (dur - tt) / 0.3) * (0.85 + 0.15 * Math.exp(-tt / 0.5)) * (sn(ph) + 0.38 * sn(2 * ph) + 0.16 * sn(3 * ph)));
    }
  };

  // Klavier (additiv): Teiltöne mit eigener Abklingzeit, zwei leicht verstimmte Saiten, Hammer-Geräusch
  I.piano = function (buf, t, f, vol = 0.12, dur = 3.4) {
    const s0 = Math.round(t * SR), n = Math.round(dur * SR), nH = f < 280 ? 9 : f < 600 ? 7 : 5, hs = [];
    for (let h = 1; h <= nH; h++) {
      const fh = f * h * Math.sqrt(1 + 0.0004 * h * h), a = Math.pow(h, -1.1) * (h === 2 ? 0.9 : 1), tau = (2.6 / (1 + 0.5 * h)) * (f > 600 ? 0.6 : 1);
      hs.push({ d: fh / SR, a, g: 1, k: Math.exp(-1 / (tau * SR)), ph: 0 }, { d: fh * 1.0011 / SR, a: a * 0.6, g: 1, k: Math.exp(-1 / (tau * 1.1 * SR)), ph: 0.2 });
    }
    const nz = noiseGen(Math.round(f * 7 + t * 100)); let hl = 0;
    for (let i = 0; i < n; i++) {
      const tt = i / SR; let x = 0;
      for (const h of hs) { h.ph += h.d; h.g *= h.k; x += h.a * h.g * sn(h.ph); }
      hl += 0.06 * (nz() - hl);
      add(buf, s0, i, vol * 0.5 * Math.min(1, i / 70, (n - i) / 3000) * (x + 3 * hl * Math.exp(-tt / 0.012)));
    }
  };

  // Shepard-Ton: scheinbar endlos steigende Tonhöhe, die Spannung vor dem Höhepunkt
  I.shepard = function (buf, t, dur, vol = 0.05, rate = 0.09, fmin = 40, ramp = 3) {
    const s0 = Math.round(t * SR), n = Math.round(dur * SR), K = 8, ph = new Float64Array(K), w = new Float64Array(K), d = new Float64Array(K);
    for (let j = 0; j < K; j++) ph[j] = j * 0.123;
    for (let i = 0; i < n; i++) {
      const tt = i / SR;
      if ((i & 63) === 0) {
        const p = rate * tt;
        for (let j = 0; j < K; j++) {
          const pos = ((j + p) % K + K) % K, z = (pos - K * 0.45) / (K * 0.17);
          w[j] = Math.exp(-0.5 * z * z); d[j] = fmin * Math.pow(2, pos) / SR;
        }
      }
      let x = 0;
      for (let j = 0; j < K; j++) { ph[j] += d[j]; x += w[j] * sn(ph[j]); }
      const k = tt / dur;
      add(buf, s0, i, vol * x * 0.35 * Math.min(1, tt / ramp, (dur - tt) / 0.35) * (0.3 + 0.7 * k * k));
    }
  };

  // ---------- Hall: Faltung mit einer künstlichen Kathedrale (FFT, Überlappen-Addieren) ----------
  function makeFFT(n) {
    const cosT = new Float64Array(n / 2), sinT = new Float64Array(n / 2), rev = new Uint32Array(n), bits = Math.log2(n);
    for (let i = 0; i < n / 2; i++) { cosT[i] = Math.cos(TAU * i / n); sinT[i] = Math.sin(TAU * i / n); }
    for (let i = 1; i < n; i++) { let r = 0; for (let b = 0; b < bits; b++) if (i & (1 << b)) r |= 1 << (bits - 1 - b); rev[i] = r; }
    return function fft(re, im, inv) {
      for (let i = 0; i < n; i++) { const j = rev[i]; if (j > i) { let x = re[i]; re[i] = re[j]; re[j] = x; x = im[i]; im[i] = im[j]; im[j] = x; } }
      for (let len = 2; len <= n; len <<= 1) {
        const half = len >> 1, step = n / len;
        for (let i = 0; i < n; i += len) {
          for (let j = 0, k = 0; j < half; j++, k += step) {
            const wr = cosT[k], wi = inv ? sinT[k] : -sinT[k], a = i + j, b = a + half;
            const xr = re[b] * wr - im[b] * wi, xi = re[b] * wi + im[b] * wr;
            re[b] = re[a] - xr; im[b] = im[a] - xi; re[a] += xr; im[a] += xi;
          }
        }
      }
      if (inv) for (let i = 0; i < n; i++) { re[i] /= n; im[i] /= n; }
    };
  }
  function makeIR(len, rt, seed) {
    const nz = noiseGen(seed), ir = new Float32Array(len), pre = Math.round(0.022 * SR), aLo = lpa(2600), aBass = lpa(150);
    let lp = 0, lb = 0;
    for (let i = pre; i < len; i++) {
      const tt = (i - pre) / SR, x = nz();
      lp += aLo * (x - lp);
      lb += aBass * (lp - lb);
      const lo = lp - lb, hi = x - lp;                       // tiefes Rauschen ohne Dröhnen, hohes Rauschen
      ir[i] = lo * Math.exp(-6.9 * tt / rt) + hi * 0.6 * Math.exp(-6.9 * tt / (rt * 0.45));
    }
    [[0.0, 1], [0.017, -0.6], [0.029, 0.5], [0.043, -0.42], [0.061, 0.34], [0.079, -0.28]].forEach(([tt, g]) => { const k = pre + Math.round(tt * SR); if (k < len) ir[k] += g * 0.05; });
    let e = 0; for (let i = 0; i < len; i++) e += ir[i] * ir[i];
    const nrm = 1 / Math.sqrt(e || 1), fade = Math.round(0.15 * SR);
    for (let i = 0; i < len; i++) ir[i] *= nrm * (i > len - fade ? (len - i) / fade : 1);
    return ir;
  }
  const FFTS = {}, IRC = {};
  function hall(x, rt = 2.8, seed = 77) {
    const NF = 1 << 18, LR = 1 << 17, B = 1 << 17, fft = FFTS[NF] || (FFTS[NF] = makeFFT(NF)), key = rt + ':' + seed;
    let H = IRC[key];
    if (!H) {
      const ir = makeIR(LR, rt, seed), hr = new Float64Array(NF), hi = new Float64Array(NF);
      for (let i = 0; i < LR; i++) hr[i] = ir[i];
      fft(hr, hi, false); H = IRC[key] = { hr, hi };
    }
    const out = new Float32Array(x.length), re = new Float64Array(NF), im = new Float64Array(NF);
    for (let s = 0; s < x.length; s += B) {
      re.fill(0); im.fill(0);
      const m = Math.min(B, x.length - s);
      for (let i = 0; i < m; i++) re[i] = x[s + i];
      fft(re, im, false);
      for (let i = 0; i < NF; i++) { const a = re[i], b = im[i]; re[i] = a * H.hr[i] - b * H.hi[i]; im[i] = a * H.hi[i] + b * H.hr[i]; }
      fft(re, im, true);
      const lim = Math.min(NF, x.length - s);
      for (let i = 0; i < lim; i++) out[s + i] += re[i];
    }
    return out;
  }

  // ---------- Die Komposition ----------
  // Akkordfolge in a-Moll, je zwei Takte: Am – F – C – G (r = Grundton fürs Blech, tones = Stimmführung für Streicher, Klavier, Orgel)
  const CH = [
    { r: 45, tones: [57, 60, 64] }, { r: 41, tones: [57, 60, 65] }, { r: 48, tones: [55, 60, 64] }, { r: 43, tones: [55, 59, 62] },
  ];
  // Melodie über den Akkorden: [Schlag, Note, Länge in Schlägen]
  const THEME = [
    [[0, 69, 3], [3, 72, 1], [4, 76, 4]], [[0, 77, 3], [3, 76, 1], [4, 72, 4]],
    [[0, 76, 3], [3, 79, 1], [4, 79, 4]], [[0, 74, 3], [3, 71, 1], [4, 71, 4]],
  ];

  MUSIC.epic = function (buf, t0, dur, o = {}) {
    const N = Math.round(dur * SR), bpm = o.bpm || 96, beat = 60 / bpm, bar = 4 * beat, chLen = 8 * beat, tr = o.trans || 0;
    const arc = (o.arc || [[0, 0.15], [dur * 0.5, 0.7], [dur * 0.62, 1], [dur * 0.85, 0.3], [dur, 0.1]]).slice().sort((a, b) => a[0] - b[0]);
    const lev = tt => {
      if (tt <= arc[0][0]) return arc[0][1];
      for (let i = 1; i < arc.length; i++) if (tt <= arc[i][0]) { const k = (tt - arc[i - 1][0]) / Math.max(1e-6, arc[i][0] - arc[i - 1][0]); return arc[i - 1][1] + (arc[i][1] - arc[i - 1][1]) * k; }
      return arc[arc.length - 1][1];
    };
    const ending = o.ending === undefined ? 'major' : o.ending;
    const endLen = ending === 'none' ? 0 : (o.endLen || Math.min(5, dur * 0.12)), tEnd = dur - endLen;
    const mute = o.mute || [], on = k => !mute.includes(k);
    const W = new Float32Array(N), D = new Float32Array(N);                    // W geht durch den Hall, D bleibt trocken
    const f = m => mtof(m + tr);
    // Pegel pro Schicht (gemessen mit stems.js; pro Video über o.mix = { ostinato: 1.3, … } änderbar)
    const G = { organ: 2.5, strings: 4, cello: 2, brass: 1.6, theme: 2.2, ostinato: 7, shepard: 5, sub: 1, piano: 1, taiko: 0.55, hits: 0.7, heart: 1, ending: 1.6, air: 3 };
    const gn = k => (G[k] || 1) * (o.mix && o.mix[k] !== undefined ? o.mix[k] : 1);

    // Höhepunkt und Standardwerte
    const maxL = Math.max(...arc.map(a => a[1])), tMax = (arc.find(a => a[1] >= maxL - 1e-9) || [dur * 0.6])[0];
    const hits = o.hits === undefined ? [[tMax, 1]] : o.hits;
    let sh = o.shepard;
    if (sh === undefined) { const a = arc.find(p => p[1] >= 0.3); sh = a && tMax - a[0] > 6 ? [a[0], tMax] : []; }

    // Abschnitte: bei jedem sync-Zeitpunkt beginnen Takt und Akkordfolge neu (so liegen große Schläge auf dem Taktanfang)
    const cuts = [0, ...(o.sync || []).filter(x => x > 0.5 && x < tEnd - 0.5).sort((a, b) => a - b), tEnd], segs = [];
    for (let i = 0; i + 1 < cuts.length; i++) segs.push([cuts[i], cuts[i + 1]]);
    const chordAt = tt => { const sg = segs.find(z => tt >= z[0] && tt < z[1]) || segs[segs.length - 1]; return CH[Math.floor((tt - sg[0]) / chLen + 1e-6) % 4]; };

    // 1. Akkord für Akkord: Flächen, Bass, Klavier
    for (const [sa, sb] of segs) for (let k = 0, tc = sa; tc < sb - 0.5; k++, tc += chLen) {
      const ch = CH[k % 4], len = Math.min(chLen, sb - tc), Lc = lev(tc + len / 2), d = len + 0.6;
      if (on('organ')) I.organ(W, tc, d, [ch.r, ...ch.tones].map(f), 0.13 * gn('organ') * (0.3 + 0.7 * Lc), 0.9);
      if (on('strings') && Lc >= 0.2) I.strings(W, tc, d, ch.tones.map(m => f(m + 12)), 0.11 * gn('strings') * sm(0.15, 0.4, Lc) * (0.3 + 0.7 * Lc), 0.2 + 0.6 * Lc, 0.8);
      if (on('air') && Lc >= 0.45) I.strings(W, tc, d, ch.tones.map(m => f(m + 24)), 0.06 * gn('air') * sm(0.45, 0.8, Lc), 1.0, 1.0);
      if (on('cello') && Lc >= 0.38) I.strings(W, tc, d, [f(ch.r), f(ch.r + 7)], 0.12 * gn('cello') * sm(0.35, 0.6, Lc), 0.15 + 0.4 * Lc, 0.7);
      if (on('brass') && Lc >= 0.5) {
        const g = 0.15 * gn('brass') * sm(0.5, 0.8, Lc);
        I.brass(W, tc, d, f(ch.r), g, 0.3 + 0.6 * Lc, 1.4); I.brass(W, tc, d, f(ch.r + 7), g * 0.8, 0.3 + 0.6 * Lc, 1.4);
        if (Lc >= 0.8) I.brass(W, tc, d, f(ch.r + 12), g * 0.7 * sm(0.8, 0.95, Lc), 0.8, 1.2);
      }
      if (on('sub')) I.sub(D, tc, len + 0.2, f(ch.r - 12), 0.2 * gn('sub') * (0.5 + 0.5 * Lc));
      const pg = (1 - sm(0.35, 0.65, Lc)) * 0.9;
      if (on('piano') && o.piano !== false && pg > 0.05) {
        [0, 1.5, 3, 4.5, 6].forEach((b, j) => {
          const tn = tc + b * beat; if (tn < tEnd) I.piano(W, tn, f(ch.tones[[0, 1, 2, 1, 0][j]] + 12), 0.2 * gn('piano') * pg, 3.2);
        });
      }
      if (on('theme') && o.theme !== false && Lc >= 0.7) {
        const g = 0.15 * gn('theme') * sm(0.7, 0.95, Lc);
        THEME[k % 4].forEach(([b, m, bl]) => {
          const tn = tc + b * beat; if (tn >= tEnd) return;
          I.strings(W, tn, bl * beat + 0.5, [f(m), f(m + 12)], g, 0.75, 0.15);
          if (Lc >= 0.9) I.brass(W, tn, bl * beat + 0.4, f(m - 12), g * 0.7, 0.8, 0.2);
        });
      }
      // Herzschlag-Puls, solange es ruhig ist (Viertel = Herzfrequenz / 4)
      if (on('heart') && SFX && SFX.heart) for (let b = 0; b < 8; b++) { const th = tc + b * beat, g = 1 - sm(0.25, 0.5, lev(th)); if (g > 0.05 && th < tEnd) SFX.heart(D, th, 0.3 * gn('heart') * g); }
    }

    // 2. Takt für Takt: Ostinato der Streicher und Taiko
    for (const [sa, sb] of segs) for (let tb = sa; tb < sb - 0.2; tb += bar) {
      const Lb = lev(tb), ch = chordAt(tb + 0.01), og = sm(0.18, 0.42, Lb);
      if (on('ostinato') && og >= 0.02) {
        const steps = Lb >= 0.72 ? 16 : 8, sd = bar / steps, pat = steps === 16 ? [0, 1, 2, 1] : [0, 1, 2, 1, 0, 1, 2, 1];
        for (let j = 0; j < steps; j++) {
          const ts = tb + j * sd; if (ts >= sb - 0.05) break;
          const m = ch.tones[pat[j % pat.length]], v = 0.17 * gn('ostinato') * og * (0.5 + 0.5 * Lb) * (j % (steps / 4) === 0 ? 1 : 0.68);
          I.spic(D, ts, f(m), sd * 0.9, v, 0.3 + 0.6 * Lb); I.spic(W, ts, f(m), sd * 0.9, v * 0.35, 0.3 + 0.6 * Lb);
          if (Lb >= 0.82) I.spic(D, ts, f(m + 12), sd * 0.9, v * 0.45, 0.5 + 0.4 * Lb);
        }
      }
      if (on('taiko') && Lb >= 0.33) {
        const g = (0.32 + 0.5 * sm(0.33, 0.7, Lb)) * gn('taiko'), hit = (b, v, sz = 1) => { const th = tb + b * beat; if (th < sb) { I.taiko(W, th, v * g, sz); I.taiko(D, th, v * g * 0.5, sz); } };
        hit(0, 1, 1.1);
        if (Lb >= 0.55) { hit(2, 0.7); hit(3.5, 0.5, 0.9); }
        if (Lb >= 0.82) { hit(1, 0.45, 0.85); hit(3, 0.45, 0.85); hit(3.25, 0.4, 0.8); hit(3.75, 0.5, 0.8); }
      }
    }

    // 3. Shepard-Ton und große Schläge
    if (on('shepard') && sh && sh.length === 2 && sh[1] - sh[0] > 1) I.shepard(W, sh[0], sh[1] - sh[0], 0.1 * gn('shepard'), o.shepardRate || 0.09, 40, 3);
    if (on('hits')) hits.forEach(([th, s0h]) => {
      if (th < 0 || th >= dur) return;
      const s = s0h * gn('hits');
      const r = th >= tEnd ? 45 : chordAt(th).r, pre = Math.min(1.4, th);
      I.swell(W, th - pre, pre, 0.32 * s);
      I.braam(W, th, f(r), 0.42 * s); I.braam(W, th, f(r + 12), 0.16 * s);
      I.taiko(W, th, 0.95 * s, 1.25); I.taiko(D, th, 0.5 * s, 1.25);
      I.sub(D, th, 1.9, f(r - 12), 0.5 * s); I.cymbal(W, th, 0.3 * s);
    });

    // 4. Auflösung: warmes Dur (Picardische Terz), Klavier und leise Streicher
    if (endLen > 0 && on('ending')) {
      const major = ending === 'major', tn = [57, major ? 61 : 60, 64], le = endLen + 0.4;
      I.organ(W, tEnd, le, [45, ...tn].map(f), 0.12 * gn('ending'), 1.2);
      I.strings(W, tEnd, le, tn.map(m => f(m + 12)), 0.12 * gn('ending'), 0.35, 1.3);
      I.sub(D, tEnd, le, f(33), 0.16 * gn('ending'));
      if (o.piano !== false) [69, major ? 73 : 72, 76, 81].forEach((m, j) => { const tp = tEnd + 0.25 + j * (endLen / 5); if (tp < dur - 0.3) I.piano(W, tp, f(m), 0.2 * gn('ending'), 3.4); });
    }

    // Hall, Mischung, Ausblenden, Normieren
    const wet = (o.hall === undefined ? 0.55 : o.hall) > 0 ? hall(W, o.rt || 2.8) : null, hw = o.hall === undefined ? 0.55 : o.hall;
    const out = new Float32Array(N), fo = Math.round(Math.min(1.2, Math.max(0.4, endLen * 0.3)) * SR);
    const a35 = lpa(35), a60 = lpa(60), a3k = lpa(3500), eqLo = o.eqLo === undefined ? 0.35 : o.eqLo, eqHi = o.eqHi === undefined ? 0.7 : o.eqHi;
    let l35 = 0, l60 = 0, l3k = 0;
    for (let i = 0; i < N; i++) {
      let x = D[i] + W[i] + (wet ? wet[i] * hw : 0);
      l35 += a35 * (x - l35); x -= l35;                       // Hochpass 35 Hz
      l60 += a60 * (x - l60); x -= eqLo * l60;                // Tiefen unter 60 Hz leiser (Standard etwa -3,7 dB)
      l3k += a3k * (x - l3k); x += eqHi * (x - l3k);          // Höhen ab 3,5 kHz lauter (Standard etwa +4,6 dB)
      out[i] = x * (i > N - fo ? (N - i) / fo : 1);
    }
    const smp = []; for (let i = 0; i < N; i += 8) smp.push(Math.abs(out[i]));
    smp.sort((a, b) => a - b);
    const g = o.gain !== undefined ? o.gain : 0.3 * (o.vol === undefined ? 1 : o.vol) / Math.max(1e-6, smp[Math.floor(smp.length * 0.997)] || 1), s0 = Math.round(t0 * SR);
    MUSIC.epic.lastGain = g;                                                   // zum Vergleichen einzelner Schichten (o.gain = fester Faktor)
    for (let i = 0; i < N; i++) add(buf, s0, i, out[i] * g);
  };

  // ---------- Finstere Jagdmusik (Horror) ----------
  // a-Moll mit Halbton und Tritonus statt Heldenakkorden: rastlose Spiccato-Sechzehntel (3+3+2), dissonante Streicher-Cluster,
  // tiefes Blech mit Tritonus, schwere Schläge, Shepard-Ton vor dem Höhepunkt. Ereignis ['dread', t, dauer, optionen]:
  //   bpm (96), arc [[s, Stufe 0..1], …] steuert, welche Schichten spielen, hits [[s, Stärke, Grundton-MIDI?], …] große Schläge,
  //   sync [s, …] Takt und Akkordfolge beginnen neu (Schläge liegen so auf dem Taktanfang), shepard [von, bis],
  //   gaps [[von, bis], …] harte Stille (Musik schaltet kurz auf null), mix { ostinato: 1.2, … }, rt, hall, vol, gain
  MUSIC.dread = function (buf, t0, dur, o = {}) {
    const N = Math.round(dur * SR), bpm = o.bpm || 96, beat = 60 / bpm, bar = 4 * beat;
    const arc = (o.arc || [[0, 0.5], [dur, 1]]).slice().sort((a, b) => a[0] - b[0]);
    const lev = tt => {
      if (tt <= arc[0][0]) return arc[0][1];
      for (let i = 1; i < arc.length; i++) if (tt <= arc[i][0]) { const k = (tt - arc[i - 1][0]) / Math.max(1e-6, arc[i][0] - arc[i - 1][0]); return arc[i - 1][1] + (arc[i][1] - arc[i - 1][1]) * k; }
      return arc[arc.length - 1][1];
    };
    const W = new Float32Array(N), D = new Float32Array(N);
    const G = { drone: 1, cluster: 4, air: 3, brass: 1.6, ostinato: 7, taiko: 0.55, hits: 0.7, shepard: 5 };
    const gn = k => (G[k] || 1) * (o.mix && o.mix[k] !== undefined ? o.mix[k] : 1);
    const ROOTS = [0, 0, 1, 6];                              // Grundton je Takt: A, A, B, Es (Halbton, dann Tritonus)
    const PAT = [0, 0, 1, 0, 0, 1, 0, 6, 0, 0, 1, 0, 0, 1, 6, 1], ACC = [0, 3, 6, 8, 11, 14];
    const cuts = [0, ...(o.sync || []).filter(x => x > 0.5 && x < dur - 0.5).sort((a, b) => a - b), dur], segs = [];
    for (let i = 0; i + 1 < cuts.length; i++) segs.push([cuts[i], cuts[i + 1]]);

    segs.forEach(([sa, sb], si) => {
      for (let b = 0, tb = sa; tb < sb - 0.15; b++, tb += bar) {
        const len = Math.min(bar, sb - tb), Lc = lev(tb + len / 2), R = ROOTS[(si + b) % 4], d = len + 0.5;
        // Bass-Grundton, tiefes Blech mit Tritonus
        I.sub(D, tb, len + 0.15, mtof(33 + R), 0.2 * gn('drone') * (0.5 + 0.5 * Lc));
        if (Lc >= 0.5) { const g = 0.15 * gn('brass') * sm(0.5, 0.8, Lc); I.brass(W, tb, d, mtof(45 + R), g, 0.3 + 0.6 * Lc, 1.0); I.brass(W, tb, d, mtof(51 + R), g * 0.8, 0.3 + 0.6 * Lc, 1.0); }
        // dissonanter Cluster (Halbtöne und Tritonus), schwillt in jedem Takt an
        if (Lc >= 0.06) I.strings(W, tb, d, [57, 58, 64, 65].map(m => mtof(m + R)), 0.11 * gn('cluster') * sm(0.05, 0.3, Lc) * (0.3 + 0.7 * Lc), 0.2 + 0.6 * Lc, Math.min(1.1, len * 0.45));
        if (Lc >= 0.5) I.strings(W, tb, d, [81, 82].map(m => mtof(m + R)), 0.06 * gn('air') * sm(0.5, 0.85, Lc), 1.0, 0.9);
        // Ostinato: 16 Sechzehntel je Takt
        const sd = bar / 16;
        for (let j = 0; j < 16; j++) {
          const ts = tb + j * sd; if (ts >= sb - 0.05) break;
          const Ls = lev(ts), og = sm(0.15, 0.4, Ls); if (og < 0.02) continue;
          const m = 57 + R + PAT[j], v = 0.17 * gn('ostinato') * og * (0.5 + 0.5 * Ls) * (ACC.includes(j) ? 1 : 0.62);
          I.spic(D, ts, mtof(m), sd * 0.9, v, 0.3 + 0.6 * Ls); I.spic(W, ts, mtof(m), sd * 0.9, v * 0.35, 0.3 + 0.6 * Ls);
          if (Ls >= 0.8) I.spic(D, ts, mtof(m + 12), sd * 0.9, v * 0.45, 0.5 + 0.4 * Ls);
        }
        // Taiko auf den Schlägen
        const th0 = (bt, v, sz = 1) => { const th = tb + bt * beat, Lh = lev(th); if (th >= sb - 0.05 || Lh < 0.33) return; const g = (0.32 + 0.5 * sm(0.33, 0.7, Lh)) * gn('taiko'); I.taiko(W, th, v * g, sz); I.taiko(D, th, v * g * 0.5, sz); };
        th0(0, 1, 1.1);
        if (lev(tb) >= 0.55) { th0(2, 0.7); th0(3.5, 0.5, 0.9); }
        if (lev(tb) >= 0.82) { th0(1, 0.45, 0.85); th0(3, 0.45, 0.85); th0(3.25, 0.4, 0.8); th0(3.75, 0.5, 0.8); }
      }
    });

    // Shepard-Ton: scheinbar endlos steigend
    const shs = !o.shepard ? [] : Array.isArray(o.shepard[0]) ? o.shepard : [o.shepard];
    shs.forEach(sh => { if (sh.length === 2 && sh[1] - sh[0] > 1) I.shepard(W, sh[0], sh[1] - sh[0], 0.1 * gn('shepard'), o.shepardRate || 0.09, 40, 3); });
    // Große Schläge: Anschwellen davor, Blechschlag auf Grundton und Tritonus, Taiko, Tiefbass, Becken
    (o.hits || []).forEach(([th, s0h, rm]) => {
      if (th < 0 || th >= dur) return;
      const s = s0h * gn('hits'), r = rm || 45, pre = Math.min(1.4, th);
      if (pre > 0.1) I.swell(W, th - pre, pre, 0.32 * s);
      I.braam(W, th, mtof(r), 0.42 * s); I.braam(W, th, mtof(r + 6), 0.22 * s); I.braam(W, th, mtof(r + 12), 0.14 * s);
      I.taiko(W, th, 0.95 * s, 1.25); I.taiko(D, th, 0.5 * s, 1.25); I.sub(D, th, 1.9, mtof(r - 12), 0.5 * s); I.cymbal(W, th, 0.3 * s);
    });

    // Hall, Klangregelung, Stille-Stellen, Normieren
    const hw = o.hall === undefined ? 0.55 : o.hall, wet = hw > 0 ? hall(W, o.rt || 3.2, 91) : null;
    const out = new Float32Array(N), fo = Math.round(0.3 * SR), gaps = (o.gaps || []).map(([a, b]) => [Math.round(a * SR), Math.round(b * SR)]), fd = Math.round(0.012 * SR);
    const a35 = lpa(35), a60 = lpa(60), a3k = lpa(3500), eqLo = o.eqLo === undefined ? 0.35 : o.eqLo, eqHi = o.eqHi === undefined ? 0.7 : o.eqHi;
    let l35 = 0, l60 = 0, l3k = 0;
    for (let i = 0; i < N; i++) {
      let x = D[i] + W[i] + (wet ? wet[i] * hw : 0);
      l35 += a35 * (x - l35); x -= l35;
      l60 += a60 * (x - l60); x -= eqLo * l60;
      l3k += a3k * (x - l3k); x += eqHi * (x - l3k);
      let gg = i > N - fo ? (N - i) / fo : 1;
      for (const [ga, gb] of gaps) if (i >= ga - fd && i < gb + fd) gg *= i < ga ? (ga - i) / fd : i >= gb ? (i - gb) / fd : 0;
      out[i] = x * gg;
    }
    const smp = []; for (let i = 0; i < N; i += 8) smp.push(Math.abs(out[i]));
    smp.sort((a, b) => a - b);
    const g = o.gain !== undefined ? o.gain : 0.3 * (o.vol === undefined ? 1 : o.vol) / Math.max(1e-6, smp[Math.floor(smp.length * 0.997)] || 1), s0 = Math.round(t0 * SR);
    for (let i = 0; i < N; i++) add(buf, s0, i, out[i] * g);
  };

  Object.assign(MUSIC, I);
  MUSIC._hall = hall;
};
