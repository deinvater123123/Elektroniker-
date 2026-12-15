// Volti Studio – Tonspur: Soundeffekte, Figuren-Geräusche (Formant-Stimme) und Filmmusik.
// Alles wird synthetisch erzeugt: keine Fremd-Samples, keine Lizenzprobleme.
const SR = 44100;
const TAU = Math.PI * 2;

function noiseGen(seed) {
  let s = (seed >>> 0) || 1;
  return () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296 * 2 - 1; };
}
function add(buf, s0, i, v) { const k = s0 + i; if (k >= 0 && k < buf.length) buf[k] += v; }
const clamp01 = x => Math.max(0, Math.min(1, x));
const envAR = (k, a, r) => Math.max(0, Math.min(1, k / a, (1 - k) / r));

// =====================================================================
//  Soundeffekte
// =====================================================================
const SFX = {
  pop(buf, t, vol = 0.35) {
    const s0 = Math.round(t * SR), n = Math.round(0.11 * SR); let ph = 0;
    for (let i = 0; i < n; i++) { const k = i / n, f = 1100 * Math.pow(0.3, k * 1.6) + 180; ph += TAU * f / SR; add(buf, s0, i, vol * Math.min(1, i / 60) * Math.exp(-k * 6) * Math.sin(ph)); }
  },
  whoosh(buf, t, vol = 0.4, dur = 0.5) {
    const s0 = Math.round(t * SR), n = Math.round(dur * SR), nz = noiseGen(Math.round(t * 1000) + 7); let y1 = 0, y2 = 0;
    for (let i = 0; i < n; i++) {
      const k = i / n, fc = 250 + 2600 * Math.pow(Math.sin(Math.PI * k), 2), a = 1 - Math.exp(-TAU * fc / SR);
      y1 += a * (nz() - y1); y2 += a * (y1 - y2);
      add(buf, s0, i, vol * Math.pow(Math.sin(Math.PI * k), 1.6) * y2 * 2.4);
    }
  },
  ding(buf, t, vol = 0.25, f = 1318.5) {
    const s0 = Math.round(t * SR), n = Math.round(1.4 * SR);
    for (let i = 0; i < n; i++) {
      const tt = i / SR, env = Math.exp(-tt * 3.2) * Math.min(1, i / 30);
      add(buf, s0, i, vol * env * 0.6 * (Math.sin(TAU * f * tt) + 0.45 * Math.sin(TAU * 2.01 * f * tt) * Math.exp(-tt * 5) + 0.25 * Math.sin(TAU * 3.98 * f * tt) * Math.exp(-tt * 8)));
    }
  },
  thud(buf, t, vol = 0.6) {
    const s0 = Math.round(t * SR), n = Math.round(0.4 * SR), nz = noiseGen(99); let ph = 0, lp = 0;
    for (let i = 0; i < n; i++) {
      const k = i / n, f = 120 * Math.pow(0.35, k) + 38; ph += TAU * f / SR; lp += 0.08 * (nz() - lp);
      add(buf, s0, i, vol * (Math.exp(-k * 7) * Math.min(1, i / 40) * Math.sin(ph) + Math.exp(-k * 25) * lp * 1.5));
    }
  },
  boing(buf, t, vol = 0.3) {
    const s0 = Math.round(t * SR), n = Math.round(0.7 * SR); let ph = 0;
    for (let i = 0; i < n; i++) {
      const tt = i / SR, f = 210 * (1 + 0.45 * Math.sin(TAU * 11 * tt) * Math.exp(-tt * 4)) * (1 + tt * 0.6); ph += TAU * f / SR;
      add(buf, s0, i, vol * 0.7 * Math.exp(-tt * 4.5) * Math.min(1, i / 100) * (Math.sin(ph) + 0.3 * Math.sin(2 * ph)));
    }
  },
  alarm(buf, t, dur = 3, vol = 0.1) {
    const s0 = Math.round(t * SR), n = Math.round(dur * SR); let ph = 0;
    for (let i = 0; i < n; i++) {
      const tt = i / SR, f = Math.floor(tt / 0.28) % 2 ? 660 : 880; ph += TAU * f / SR;
      add(buf, s0, i, vol * Math.min(1, tt * 20, (dur - tt) * 10) * 0.7 * (Math.sin(ph) + 0.3 * Math.sin(3 * ph)));
    }
  },
  whistle(buf, t, dur = 3, vol = 0.14) {
    const s0 = Math.round(t * SR), n = Math.round(dur * SR); let ph = 0;
    for (let i = 0; i < n; i++) {
      const k = i / n, f = 1900 * Math.pow(380 / 1900, k) * (1 + 0.012 * Math.sin(TAU * 6 * i / SR)); ph += TAU * f / SR;
      add(buf, s0, i, vol * Math.min(1, k * 12) * Math.min(1, (1 - k) * 6) * Math.sin(ph));
    }
  },
  zap(buf, t, vol = 0.3) {
    const s0 = Math.round(t * SR), n = Math.round(0.6 * SR), nz = noiseGen(1234); let ph = 0;
    for (let i = 0; i < n; i++) {
      const k = i / n, tt = i / SR, f = 2400 * Math.pow(0.08, k) + 90; ph += TAU * f / SR;
      const buzz = Math.sign(Math.sin(TAU * 95 * tt)) * 0.5, env = Math.exp(-k * 5) * Math.min(1, i / 30);
      add(buf, s0, i, vol * env * (0.5 * Math.sin(ph) + 0.35 * nz() * (0.5 + 0.5 * Math.sin(TAU * 60 * tt)) + 0.25 * buzz));
    }
  },
  tick(buf, t, vol = 0.15, f = 2200) {
    const s0 = Math.round(t * SR), n = Math.round(0.03 * SR);
    for (let i = 0; i < n; i++) add(buf, s0, i, vol * Math.exp(-i / n * 8) * Math.sin(TAU * f * i / SR));
  },
  ticks(buf, t, dur = 1.5, vol = 0.12, step = 0.065) {
    for (let x = 0, i = 0; x < dur; x += step, i++) SFX.tick(buf, t + x, vol, 1600 + i * 25);
  },
  ticktock(buf, t, dur = 3, vol = 0.1, step = 1) {
    for (let x = 0, i = 0; x < dur; x += step, i++) SFX.tick(buf, t + x, vol, i % 2 ? 1500 : 2300);
  },
  blip(buf, t, vol = 0.12) {
    const s0 = Math.round(t * SR), n = Math.round(0.08 * SR);
    for (let i = 0; i < n; i++) add(buf, s0, i, vol * Math.min(1, i / 40) * Math.min(1, (n - i) / 200) * Math.sin(TAU * (i < n / 2 ? 1200 : 1600) * i / SR));
  },
  down(buf, t, dur = 2.5, vol = 0.06) {
    const s0 = Math.round(t * SR), n = Math.round(dur * SR); let ph = 0;
    for (let i = 0; i < n; i++) { const k = i / n, f = 700 * Math.pow(250 / 700, k); ph += TAU * f / SR; add(buf, s0, i, vol * Math.min(1, k * 10) * Math.min(1, (1 - k) * 5) * Math.sin(ph)); }
  },
  clunk(buf, t, vol = 0.4) {
    const s0 = Math.round(t * SR), n = Math.round(0.09 * SR), nz = noiseGen(55); let ph = 0;
    for (let i = 0; i < n; i++) { const k = i / n; ph += TAU * 180 / SR; add(buf, s0, i, vol * Math.exp(-k * 6) * (0.3 * Math.sign(Math.sin(ph)) + 0.5 * nz() * Math.exp(-k * 20))); }
  },
  click(buf, t, vol = 0.3) {
    const s0 = Math.round(t * SR), n = Math.round(0.012 * SR), nz = noiseGen(77);
    for (let i = 0; i < n; i++) add(buf, s0, i, vol * (1 - i / n) * nz());
    SFX.tick(buf, t, vol * 0.6, 3000);
  },
  sparkle(buf, t, vol = 0.15) {
    [2093, 2637, 3136, 4186].forEach((f, j) => {
      const s0 = Math.round((t + j * 0.07) * SR), n = Math.round(0.6 * SR);
      for (let i = 0; i < n; i++) { const tt = i / SR; add(buf, s0, i, vol * Math.exp(-tt * 6) * Math.min(1, i / 20) * Math.sin(TAU * f * tt)); }
    });
  },
  crickets(buf, t, dur = 3, vol = 0.03) {
    const s0 = Math.round(t * SR), n = Math.round(dur * SR);
    for (let i = 0; i < n; i++) {
      const tt = i / SR, cp = tt % 0.85;
      if (cp > 0.24) continue;
      add(buf, s0, i, vol * Math.min(1, tt * 3, (dur - tt) * 3) * Math.max(0, Math.sin(TAU * 30 * cp)) * Math.sin(TAU * 4600 * tt));
    }
  },
  boom(buf, t, vol = 0.7) {
    const s0 = Math.round(t * SR), n = Math.round(1.4 * SR), nz = noiseGen(4242); let ph = 0, hp = 0;
    for (let i = 0; i < n; i++) {
      const tt = i / SR, f = 75 * Math.pow(0.43, tt / 1.2); ph += TAU * f / SR;
      const x = nz(); hp += (x - hp) * 0.25;
      add(buf, s0, i, vol * (Math.exp(-tt * 2.6) * Math.min(1, i / 30) * Math.sin(ph) + 0.45 * Math.exp(-tt * 5) * (x - hp)));
    }
  },
  heart(buf, t, vol = 0.6) {
    for (const [dt, f0, f1, d, g] of [[0, 64, 42, 0.14, 1], [0.19, 74, 50, 0.11, 0.7]]) {
      const s0 = Math.round((t + dt) * SR), n = Math.round(d * SR); let ph = 0;
      for (let i = 0; i < n; i++) { const k = i / n; ph += TAU * (f0 + (f1 - f0) * k) / SR; add(buf, s0, i, vol * g * Math.sin(Math.PI * Math.min(1, k * 4)) * Math.exp(-k * 3) * Math.sin(ph)); }
    }
  },
  crickets(buf, t, dur = 4, vol = 0.05) {   // Grillen in der Nacht: drei Tiere, kurze Zirp-Gruppen aus je drei hohen Pulsen
    const s0 = Math.round(t * SR), n = Math.round(dur * SR);
    const voices = [[4300, 0.0, 3.1], [4650, 0.37, 2.6], [4050, 0.71, 3.7]];   // [Frequenz, Phase, Gruppen pro Sekunde]
    for (let i = 0; i < n; i++) {
      const tt = i / SR; let x = 0;
      for (const [f, ph, rate] of voices) {
        const g = (tt * rate + ph) % 1; let e = 0;
        if (g < 0.5) { const q = (g / 0.5 * 3) % 1; e = Math.pow(Math.sin(Math.PI * q), 2); }
        x += e * Math.sin(TAU * f * tt + 0.4 * Math.sin(TAU * 30 * tt));
      }
      add(buf, s0, i, vol * Math.min(1, tt / 0.6, (dur - tt) / 0.6) * x / voices.length);
    }
  },
  stinger(buf, t, dur = 1.6, vol = 0.3) {   // Schreck-Akkord: eng beieinanderliegende hohe Streicher, kurzes Gleiten nach oben, harter Einsatz
    const s0 = Math.round(t * SR), n = Math.round(dur * SR), nz = noiseGen(777);
    const fs = [740, 784, 1109, 1175, 1568], ph = fs.map(() => 0); let lp = 0;
    for (let i = 0; i < n; i++) {
      const tt = i / SR, glide = 1 + 0.045 * Math.min(1, tt / 0.12), vib = 1 + 0.006 * Math.sin(TAU * 6.2 * tt);
      let x = 0;
      fs.forEach((f, j) => { ph[j] += f * glide * vib / SR; if (ph[j] >= 1) ph[j] -= 1; x += 2 * ph[j] - 1; });
      lp += (x - lp) * 0.25;
      add(buf, s0, i, vol * Math.min(1, i / 60) * Math.exp(-tt * 2.1) * (lp / fs.length * 2.2 + 0.2 * nz() * Math.exp(-tt * 18)));
    }
  },
  crack(buf, t, vol = 0.5) {
    const nz = noiseGen(31);
    for (let j = 0; j < 10; j++) {
      const s0 = Math.round((t + j * 0.06 + Math.abs(nz()) * 0.04) * SR), n = Math.round(0.008 * SR), a = 0.4 + 0.6 * Math.abs(nz()); let prev = 0;
      for (let i = 0; i < n; i++) { const x = nz(); add(buf, s0, i, vol * a * (x - prev) * (1 - i / n)); prev = x; }
    }
    SFX.thud(buf, t + 0.05, vol * 0.5);
  },
  crumble(buf, t, dur = 1.2, vol = 0.45) {
    const s0 = Math.round(t * SR), n = Math.round(dur * SR), nz = noiseGen(808); let lp = 0, g = 0, ph = 0;
    for (let i = 0; i < n; i++) {
      const k = i / n; if (i % 900 === 0) g = 0.3 + 0.7 * Math.abs(nz());
      lp += (nz() - lp) * 0.06; ph += TAU * 42 / SR;
      add(buf, s0, i, vol * envAR(k, 0.05, 0.4) * (lp * 1.8 * g + 0.4 * Math.sin(ph)));
    }
  },
  // ---- Wolf-Folge: Regen, Verkehr, Pfoten, Atem, Heulen ----
  rain(buf, t, dur = 5, vol = 0.1) {
    const s0 = Math.round(t * SR), n = Math.round(dur * SR), nz = noiseGen(909); let a = 0, b = 0;
    for (let i = 0; i < n; i++) {
      const x = nz(); a += (x - a) * 0.35; b += (a - b) * 0.02;
      add(buf, s0, i, vol * Math.min(1, i / (0.6 * SR), (n - i) / (0.6 * SR)) * (a - b) * (0.85 + 0.15 * Math.sin(TAU * 0.33 * i / SR)) * 2);
    }
  },
  // Lkw-Vorbeifahrt: Motor mit Doppler, Straßen- und Reifenrauschen; cut = harter Abbruch nach so vielen Sekunden
  truck(buf, t, vol = 0.6, dur = 3, cut = 99) {
    const s0 = Math.round(t * SR), n = Math.round(Math.min(dur, cut) * SR), nz = noiseGen(2024); let ph = 0, lp = 0, hp = 0, sub = 0;
    for (let i = 0; i < n; i++) {
      const k = i / (dur * SR), tt = i / SR, env = Math.exp(-Math.pow((k - 0.45) / 0.22, 2));
      const dop = 1.1 - 0.22 * clamp01((k - 0.35) / 0.25), f = 46 * dop; ph += TAU * f / SR; sub += TAU * 29 * dop / SR;
      let eng = 0; for (let h = 1; h <= 6; h++) eng += Math.sin(h * ph + 0.3 * h) / h;
      const x = nz(); lp += (x - lp) * 0.1; hp += (x - hp) * 0.5;
      add(buf, s0, i, vol * Math.min(1, tt * 8) * (env * (0.55 * eng + 0.5 * Math.sin(sub) + 1.3 * lp) + env * env * 0.55 * (x - hp)));
    }
  },
  horn(buf, t, vol = 0.3, dur = 0.9) {
    const s0 = Math.round(t * SR), n = Math.round(dur * SR); let p1 = 0, p2 = 0;
    for (let i = 0; i < n; i++) {
      const k = i / n, d = 1 - 0.1 * k; p1 += TAU * 349 * d / SR; p2 += TAU * 440 * d / SR;
      const v = Math.sin(p1) + Math.sin(p2) + 0.5 * Math.sign(Math.sin(p1)) + 0.4 * Math.sign(Math.sin(p2));
      add(buf, s0, i, vol * 0.4 * Math.min(1, i / 300, (n - i) / 400) * Math.tanh(1.4 * v));
    }
  },
  skid(buf, t, vol = 0.25, dur = 0.8) {
    const s0 = Math.round(t * SR), n = Math.round(dur * SR), nz = noiseGen(77), r = res();
    for (let i = 0; i < n; i++) {
      const k = i / n; setRes(r, 2300 - 900 * k + 120 * Math.sin(TAU * 28 * i / SR), 380);
      add(buf, s0, i, vol * Math.min(1, i / 600, (1 - k) * 4) * runRes(r, nz()) * (0.7 + 0.3 * Math.sin(TAU * 17 * i / SR)) * 0.9);
    }
  },
  step(buf, t, vol = 0.25) {
    const s0 = Math.round(t * SR), n = Math.round(0.1 * SR), nz = noiseGen(Math.round(t * 1000) + 5); let ph = 0, lp = 0;
    for (let i = 0; i < n; i++) {
      const k = i / n; ph += TAU * (85 - 40 * k) / SR; lp += (nz() - lp) * 0.22;
      add(buf, s0, i, vol * (Math.exp(-k * 7) * Math.sin(ph) * 0.9 + Math.exp(-k * 12) * lp * 1.6));
    }
  },
  steps(buf, t, dur = 2, vol = 0.22, rate = 0.22) {
    const nz = noiseGen(31337);
    for (let x = 0; x < dur; x += rate) SFX.step(buf, t + x + 0.02 * nz(), vol * (0.7 + 0.3 * Math.abs(nz())));
  },
  pant(buf, t, dur = 2, vol = 0.12, rate = 2.4) {
    const s0 = Math.round(t * SR), n = Math.round(dur * SR), nz = noiseGen(66), r = res(); setRes(r, 2400, 2200);
    for (let i = 0; i < n; i++) {
      const ph = (i / SR * rate) % 1, e = Math.pow(Math.sin(Math.PI * Math.min(1, ph / 0.8)), 2) * (ph < 0.8 ? 1 : 0);
      add(buf, s0, i, vol * Math.min(1, i / 2000, (n - i) / 2000) * e * runRes(r, nz()) * 3);
    }
  },
  howl(buf, t, dur = 3, vol = 0.2) {
    const s0 = Math.round(t * SR), n = Math.round(dur * SR), nz = noiseGen(404); let p1 = 0, p2 = 0, lp = 0, br = 0;
    for (let i = 0; i < n; i++) {
      const k = i / n, tt = i / SR;
      const base = k < 0.35 ? 380 + 250 * Math.pow(k / 0.35, 0.8) : k < 0.7 ? 630 - 80 * ((k - 0.35) / 0.35) : 550 - 170 * Math.pow((k - 0.7) / 0.3, 1.3);
      const f = base * (1 + 0.014 * Math.sin(TAU * 5.4 * tt) * clamp01((k - 0.3) * 4));
      p1 += TAU * f / SR; p2 += TAU * f * 1.012 / SR;
      const v = Math.sin(p1) + 0.5 * Math.sin(2 * p1) + 0.22 * Math.sin(3 * p1) + 0.6 * (Math.sin(p2) + 0.4 * Math.sin(2 * p2));
      br += (nz() - br) * 0.3;
      const y = vol * envAR(k, 0.14, 0.3) * (v * 0.5 + 0.05 * br);
      lp += (y - lp) * 0.3;  // dumpf = weit entfernt
      add(buf, s0, i, lp);
    }
  },
  // Leuchtstoffröhre: 100-Hz-Brummen mit Oberwellen und unregelmäßigem Flackern (Tierheim, Katzen-Folge)
  buzz(buf, t, dur = 4, vol = 0.1) {
    const s0 = Math.round(t * SR), n = Math.round(dur * SR), nz = noiseGen(909); let fl = 1, tgt = 1, hold = 0;
    for (let i = 0; i < n; i++) {
      const tt = i / SR;
      if (--hold <= 0) { tgt = nz() > 0.55 ? 0.15 : 1; hold = Math.round((tgt < 1 ? 0.03 + 0.05 * Math.abs(nz()) : 0.25 + 0.9 * Math.abs(nz())) * SR); }
      fl += (tgt - fl) * 0.02;
      const x = Math.sin(TAU * 100 * tt) + 0.6 * Math.sin(TAU * 200 * tt + 0.7) + 0.35 * Math.sin(TAU * 300 * tt + 1.9) + 0.12 * nz();
      add(buf, s0, i, vol * Math.min(1, tt / 0.15, (dur - tt) / 0.3) * (0.35 + 0.65 * fl) * x * 0.5);
    }
  },
  wind(buf, t, dur = 4, vol = 0.22) {
    const s0 = Math.round(t * SR), n = Math.round(dur * SR), nz = noiseGen(515); let y1 = 0, y2 = 0;
    for (let i = 0; i < n; i++) {
      const k = i / n, tt = i / SR, fc = 300 + 1100 * k + 250 * Math.sin(TAU * 0.7 * tt), a = 1 - Math.exp(-TAU * fc / SR);
      y1 += a * (nz() - y1); y2 += a * (y1 - y2);
      add(buf, s0, i, vol * Math.min(1, k * 4) * Math.min(1, (1 - k) * 12) * (0.4 + 0.6 * k) * y2 * 3);
    }
  },
  riser(buf, t, dur = 1.5, vol = 0.2) {
    const s0 = Math.round(t * SR), n = Math.round(dur * SR), nz = noiseGen(616); let a1 = 0, a2 = 0, ph = 0;
    for (let i = 0; i < n; i++) {
      const k = i / n, fc = 300 + 4500 * k * k, c = 1 - Math.exp(-TAU * fc / SR), x = nz();
      a1 += c * (x - a1); a2 += (c * 0.25) * (x - a2); ph += TAU * (200 + 1000 * k * k) / SR;
      add(buf, s0, i, vol * k * k * ((a1 - a2) * 1.5 + 0.25 * Math.sin(ph)));
    }
  },
  rewind(buf, t, dur = 1.2, vol = 0.25) {
    const nz = noiseGen(717);
    for (let x = 0; x < dur; x += 0.03) {
      const s0 = Math.round((t + x) * SR), n = Math.round(0.018 * SR), f = 900 + 1300 * (1 - x / dur) + 300 * nz(); let ph = 0;
      for (let i = 0; i < n; i++) { ph += TAU * f / SR; add(buf, s0, i, vol * 0.6 * Math.sin(Math.PI * i / n) * Math.sin(ph)); }
    }
    const s0 = Math.round(t * SR), n = Math.round(dur * SR); let prev = 0;
    for (let i = 0; i < n; i++) { const x = nz(); add(buf, s0, i, vol * 0.25 * envAR(i / n, 0.05, 0.1) * (x - prev)); prev = x; }
  },
  stamp(buf, t, vol = 0.55) {
    SFX.thud(buf, t, vol * 0.7);
    const s0 = Math.round(t * SR), n = Math.round(0.03 * SR), nz = noiseGen(919); let lp = 0;
    for (let i = 0; i < n; i++) { const x = nz(); lp += (x - lp) * 0.3; add(buf, s0, i, vol * (1 - i / n) * (x - lp)); }
  },
  slurp(buf, t, vol = 0.35, dur = 0.65) {
    const s0 = Math.round(t * SR), n = Math.round(dur * SR), nz = noiseGen(1313), r = res(); let am = 1;
    for (let i = 0; i < n; i++) {
      const k = i / n; if (i % 600 === 0) { am = 0.2 + 0.8 * Math.abs(nz()); setRes(r, 400 + 1100 * k, 120); }
      add(buf, s0, i, vol * envAR(k, 0.1, 0.25) * am * runRes(r, nz()) * 2.5);
    }
  },
};

// =====================================================================
//  Figuren-Geräusche: Formant-Synthese (Kehlkopf-Pulse -> Mundraum-Resonanzen)
// =====================================================================
function res() { return { a: 0, b: 0, c: 0, y1: 0, y2: 0 }; }
function setRes(r, F, BW) { const e = Math.exp(-Math.PI * BW / SR); r.c = -e * e; r.b = 2 * e * Math.cos(TAU * F / SR); r.a = 1 - r.b - r.c; }
function runRes(r, x) { const y = r.a * x + r.b * r.y1 + r.c * r.y2; r.y2 = r.y1; r.y1 = y; return y; }
function glottal(p) {
  if (p < 0.4) return 0.5 * (1 - Math.cos(Math.PI * p / 0.4));
  if (p < 0.56) return Math.cos(0.5 * Math.PI * (p - 0.4) / 0.16);
  return 0;
}
const VOW = { a: [800, 1200, 2700], ae: [700, 1650, 2600], e: [520, 1850, 2550], i: [300, 2250, 3000], o: [480, 820, 2600],
  u: [330, 820, 2350], uh: [640, 1190, 2390], m: [270, 1050, 2250], er: [500, 1350, 1700] };
const vmix = (A, B, k) => A.map((x, j) => x + (B[j] - x) * clamp01(k));
const ASP = 0.012;  // Pegel Hauch-Rauschen relativ zur Stimme (gemessen: Hauch = Stimme bei breath ≈ 0.5–1)

function synthVoice(dur, ctl, seed = 1, normalize = true) {
  const n = Math.round(dur * SR), out = new Float32Array(n), nz = noiseGen(seed), R = [res(), res(), res(), res()];
  let ph = 0, gPrev = 0, slow = 0, nas = 0, hp = 0, P = null;
  for (let i = 0; i < n; i++) {
    if ((i & 31) === 0) {
      P = ctl(i / n, i / SR);
      const BW = P.bw || [80, 100, 150];
      setRes(R[0], P.F[0], BW[0]); setRes(R[1], P.F[1], BW[1]); setRes(R[2], P.F[2], BW[2]); setRes(R[3], 3400, 260);
    }
    slow += (nz() - slow) * 0.004;
    const vib = (P.vib || 0) * Math.sin(TAU * (P.vibRate || 5.5) * i / SR);
    const f0 = Math.max(30, P.f0 * (1 + 0.012 * slow * 6 * (P.jitter ?? 1) + vib + (P.rough || 0) * nz() * 0.4));
    ph += f0 / SR; if (ph >= 1) ph -= 1;
    const g = glottal(ph), dg = (g - gPrev) * SR / f0 * 0.02; gPrev = g;
    const asp = nz() * (P.breath || 0) * (0.35 + 0.65 * g) * ASP;
    let y = dg * (P.voiced ?? 1) * 0.02 + asp;
    for (const r of R) y = runRes(r, y);
    if (P.nasal) { nas += (y - nas) * 0.06; y = y * (1 - P.nasal) + nas * P.nasal * 1.6; }
    if (P.fric) { const x = nz(); hp += (x - hp) * 0.5; y += (x - hp) * P.fric * 0.004; }
    out[i] = y * P.amp;
  }
  if (!normalize) return out;
  let pk = 0;
  for (const v of out) pk = Math.max(pk, Math.abs(v));
  if (pk > 0) for (let i = 0; i < n; i++) out[i] /= pk;
  return out;
}

const VOX = {
  sigh: [1.3, k => ({ f0: 165 - 70 * k, F: vmix(VOW.ae, VOW.uh, k), amp: envAR(k, 0.12, 0.5), breath: 0.7 + 0.3 * k, voiced: k < 0.1 ? 0 : 0.8 - 0.4 * k })],
  yawn: [1.7, k => ({ f0: k < 0.4 ? 125 + 120 * (k / 0.4) : 245 - 135 * ((k - 0.4) / 0.6),
    F: k < 0.25 ? vmix(VOW.uh, VOW.a, k / 0.25) : k < 0.72 ? VOW.a : vmix(VOW.a, VOW.o, (k - 0.72) / 0.28),
    amp: envAR(k, 0.15, 0.3), breath: 0.4, vib: 0.015, nasal: k > 0.9 ? (k - 0.9) / 0.1 : 0 })],
  snore: [1.5, (k, tt) => k < 0.45
    ? { f0: 58 + 6 * Math.sin(tt * 40), F: VOW.uh, amp: envAR(k / 0.45, 0.25, 0.25), breath: 0.9, voiced: 0.8, rough: 0.5, jitter: 3 }
    : { f0: 90, F: vmix(VOW.o, VOW.u, (k - 0.45) / 0.55), amp: envAR((k - 0.45) / 0.55, 0.2, 0.6) * 0.5, breath: 1, voiced: 0.05 }],
  gasp: [0.5, k => ({ f0: 300 + 140 * k, F: vmix(VOW.uh, VOW.a, k), amp: k < 0.85 ? Math.pow(k / 0.85, 1.4) : (1 - k) / 0.15, breath: 1, voiced: k > 0.55 ? 0.7 : 0.05 })],
  huh: [0.6, k => k < 0.12 ? { f0: 150, F: VOW.uh, amp: k / 0.12 * 0.5, breath: 1, voiced: 0 }
    : { f0: 150 + 190 * Math.pow((k - 0.12) / 0.88, 1.6), F: VOW.uh, amp: envAR(k, 0.15, 0.22), breath: 0.25, voiced: 1 }],
  hm: [0.45, k => ({ f0: 125 + 95 * k, F: VOW.m, amp: envAR(k, 0.2, 0.3), breath: 0.05, nasal: 0.9 })],
  scream: [3.6, (k, tt) => {
    const dip = k > 0.47 && k < 0.53;
    const f0 = k < 0.47 ? 380 + 90 * Math.min(1, k / 0.12) - 40 * k : 430 + 60 * Math.min(1, (k - 0.53) / 0.08) - 170 * Math.max(0, (k - 0.6) / 0.4);
    return { f0, F: vmix(VOW.a, VOW.ae, 0.3), amp: dip ? 0.15 : envAR(k, 0.04, 0.12) * (0.85 + 0.15 * Math.sin(tt * 30)), breath: dip ? 1 : 0.35, voiced: dip ? 0.1 : 1, vib: 0.03, vibRate: 7, rough: 0.05 };
  }],
  whimper: [0.75, (k, tt) => ({ f0: 235 - 45 * k + 12 * Math.sin(TAU * 9 * tt), F: vmix(VOW.m, VOW.uh, 0.35), amp: envAR(k, 0.2, 0.35), breath: 0.3, nasal: 0.6 })],
  ugh: [0.75, k => ({ f0: 100 - 30 * k, F: vmix(VOW.uh, VOW.er, k), amp: envAR(k, 0.12, 0.4), breath: 0.35, rough: 0.35, jitter: 3 })],
  mmm: [0.95, k => ({ f0: k < 0.35 ? 120 + 65 * (k / 0.35) : 185 - 45 * ((k - 0.35) / 0.65), F: VOW.m, amp: envAR(k, 0.15, 0.3), breath: 0.05, nasal: 0.95, vib: 0.012 })],
  phew: [0.95, k => k < 0.06 ? { f0: 150, F: VOW.u, amp: 1, breath: 0, voiced: 0, fric: 1 }
    : { f0: 150 - 50 * k, F: vmix(VOW.u, VOW.uh, k), amp: envAR((k - 0.06) / 0.94, 0.08, 0.5), breath: 1, voiced: 0.35 }],
  ooh: [0.75, k => ({ f0: 140 + 110 * Math.sin(Math.PI * Math.min(1, k * 1.3)), F: vmix(VOW.o, VOW.u, k), amp: envAR(k, 0.12, 0.3), breath: 0.15, vib: 0.02 })],
  eek: [0.5, k => ({ f0: 650 + 260 * k, F: VOW.i, amp: envAR(k, 0.05, 0.3), breath: 0.2, vib: 0.03, vibRate: 9 })],
  byawn: [1.2, k => ({ f0: k < 0.4 ? 230 + 160 * (k / 0.4) : 390 - 200 * ((k - 0.4) / 0.6),
    F: k < 0.7 ? vmix(VOW.uh, VOW.a, k / 0.7) : vmix(VOW.a, VOW.o, (k - 0.7) / 0.3), amp: envAR(k, 0.15, 0.3), breath: 0.3, vib: 0.02 })],
};
function voxEvent(buf, t, name, vol = 0.5) {
  const [dur, ctl] = VOX[name];
  const v = synthVoice(dur, ctl, Math.round(t * 997) + 3), s0 = Math.round(t * SR);
  for (let i = 0; i < v.length; i++) add(buf, s0, i, v[i] * vol);
}

// =====================================================================
//  Filmmusik
// =====================================================================
const MUSIC = {
  pad(buf, t, dur, freqs, vol = 0.05) {
    const s0 = Math.round(t * SR), n = Math.round(dur * SR);
    const voices = []; freqs.forEach(f => voices.push([f * 0.9965, Math.random()], [f * 1.0035, Math.random()]));
    let l1 = 0, l2 = 0; const a = 1 - Math.exp(-TAU * 900 / SR);
    for (let i = 0; i < n; i++) {
      let x = 0;
      for (const v of voices) { v[1] += v[0] / SR; if (v[1] >= 1) v[1] -= 1; x += 2 * v[1] - 1; }
      l1 += a * (x - l1); l2 += a * (l1 - l2);
      const tt = i / SR; add(buf, s0, i, vol * Math.min(1, tt / 0.8, (dur - tt) / 1.0) * l2 / voices.length * 2);
    }
  },
  pluck(buf, t, f, vol = 0.06) {
    const s0 = Math.round(t * SR), N = Math.max(2, Math.round(SR / f)), n = Math.round(0.9 * SR), nz = noiseGen(Math.round(f * 13 + t * 101));
    const d = new Float32Array(N); for (let i = 0; i < N; i++) d[i] = nz();
    let idx = 0, lp = 0;
    for (let i = 0; i < n; i++) {
      const cur = d[idx], nxt = d[(idx + 1) % N]; d[idx] = 0.5 * (cur + nxt) * 0.996; idx = (idx + 1) % N;
      lp += (cur - lp) * 0.5; add(buf, s0, i, vol * lp * Math.min(1, (n - i) / 2000));
    }
  },
  bell(buf, t, f, vol = 0.06) {
    const s0 = Math.round(t * SR), n = Math.round(1.8 * SR);
    for (let i = 0; i < n; i++) { const tt = i / SR, idx = 1.3 * Math.exp(-tt * 6); add(buf, s0, i, vol * Math.exp(-tt * 2.2) * Math.min(1, i / 40) * Math.sin(TAU * f * tt + idx * Math.sin(TAU * f * 3.01 * tt))); }
  },
  bass(buf, t, f, dur = 0.4, vol = 0.07) {
    const s0 = Math.round(t * SR), n = Math.round(dur * SR);
    for (let i = 0; i < n; i++) { const tt = i / SR; add(buf, s0, i, vol * Math.min(1, i / 200, (n - i) / 2000) * (Math.sin(TAU * f * tt) + 0.25 * Math.sin(TAU * 2 * f * tt))); }
  },
  shaker(buf, t, vol = 0.02) {
    const s0 = Math.round(t * SR), n = Math.round(0.05 * SR), nz = noiseGen(Math.round(t * 1777)); let lp = 0;
    for (let i = 0; i < n; i++) { const x = nz(); lp += (x - lp) * 0.2; add(buf, s0, i, vol * Math.exp(-i / n * 4) * (x - lp)); }
  },
  drone(buf, t, dur, f, vol = 0.05) {
    const s0 = Math.round(t * SR), n = Math.round(dur * SR); let ph = 0, l1 = 0, l2 = 0;
    for (let i = 0; i < n; i++) {
      const k = i / n, tt = i / SR; ph += f / SR; if (ph >= 1) ph -= 1;
      const a = 1 - Math.exp(-TAU * (200 + 1300 * k) / SR), x = 2 * ph - 1 + 0.6 * Math.sin(TAU * f * 0.5 * tt);
      l1 += a * (x - l1); l2 += a * (l1 - l2);
      add(buf, s0, i, vol * Math.min(1, tt / 1.0, (dur - tt) / 0.4) * l2);
    }
  },
};

// =====================================================================
//  Retro- & Action-Sounds: 8-Bit-Instrumente, Dino, Feuerwerk, Grill ...
// =====================================================================
Object.assign(MUSIC, {
  chip(buf, t, f, dur = 0.2, vol = 0.05, duty = 0.5) {
    const s0 = Math.round(t * SR), n = Math.round(dur * SR); let ph = 0;
    for (let i = 0; i < n; i++) { ph += f / SR; ph -= Math.floor(ph); add(buf, s0, i, vol * Math.min(1, i / 60, (n - i) / 400) * (ph < duty ? 1 : -1)); }
  },
  tri(buf, t, f, dur = 0.2, vol = 0.08) {
    const s0 = Math.round(t * SR), n = Math.round(dur * SR); let ph = 0;
    for (let i = 0; i < n; i++) { ph += f / SR; ph -= Math.floor(ph); add(buf, s0, i, vol * Math.min(1, i / 60, (n - i) / 400) * (4 * Math.abs(ph - 0.5) - 1)); }
  },
  nhat(buf, t, vol = 0.03) {
    const s0 = Math.round(t * SR), n = Math.round(0.035 * SR), nz = noiseGen(Math.round(t * 977)); let lp = 0;
    for (let i = 0; i < n; i++) { const x = nz(); lp += (x - lp) * 0.3; add(buf, s0, i, vol * (1 - i / n) * (x - lp)); }
  },
  nkick(buf, t, vol = 0.14) {
    const s0 = Math.round(t * SR), n = Math.round(0.16 * SR); let ph = 0;
    for (let i = 0; i < n; i++) { const k = i / n; ph += TAU * (150 * Math.pow(0.3, k)) / SR; add(buf, s0, i, vol * (1 - k) * Math.sin(ph)); }
  },
  nsnare(buf, t, vol = 0.07) {
    const s0 = Math.round(t * SR), n = Math.round(0.13 * SR), nz = noiseGen(Math.round(t * 499)); let ph = 0;
    for (let i = 0; i < n; i++) { const k = i / n; ph += TAU * 190 / SR; add(buf, s0, i, vol * Math.pow(1 - k, 2) * (nz() * 0.8 + 0.4 * Math.sin(ph))); }
  },
});
Object.assign(SFX, {
  roar(buf, t, dur = 1.6, vol = 0.8) {
    const v = synthVoice(dur, (k, tt) => ({ f0: 95 - 40 * k + 10 * Math.sin(tt * 18), F: vmix(VOW.a, VOW.uh, k), amp: envAR(k, 0.08, 0.35), breath: 0.9, voiced: 0.9, rough: 0.9, jitter: 5, bw: [160, 200, 260] }), Math.round(t * 131) + 9);
    const s0 = Math.round(t * SR), nz = noiseGen(Math.round(t * 71) + 5); let lp = 0, ph = 0;
    for (let i = 0; i < v.length; i++) {
      const k = i / v.length; lp += (nz() - lp) * 0.05; ph += TAU * (55 - 15 * k) / SR;
      add(buf, s0, i, vol * (Math.tanh(2.2 * v[i]) * 0.75 + lp * 1.4 * envAR(k, 0.05, 0.4) + 0.35 * Math.sin(ph) * envAR(k, 0.1, 0.4)));
    }
  },
  stomp(buf, t, vol = 0.7) {
    SFX.thud(buf, t, vol);
    const s0 = Math.round(t * SR), n = Math.round(0.5 * SR); let ph = 0;
    for (let i = 0; i < n; i++) { const k = i / n; ph += TAU * 42 / SR; add(buf, s0, i, vol * 0.6 * Math.exp(-k * 5) * Math.sin(ph)); }
  },
  squirt(buf, t, dur = 0.7, vol = 0.3) {
    const s0 = Math.round(t * SR), n = Math.round(dur * SR), nz = noiseGen(Math.round(t * 313)), r = res(); setRes(r, 2600, 900);
    for (let i = 0; i < n; i++) { const k = i / n, am = 0.6 + 0.4 * Math.sin(TAU * 22 * i / SR); add(buf, s0, i, vol * envAR(k, 0.05, 0.3) * am * runRes(r, nz()) * 3); }
  },
  dart(buf, t, vol = 0.35) {
    const s0 = Math.round(t * SR), n = Math.round(0.12 * SR), nz = noiseGen(Math.round(t * 211)); let ph = 0, lp = 0;
    for (let i = 0; i < n; i++) { const k = i / n; ph += TAU * (320 - 170 * k) / SR; lp += (nz() - lp) * 0.2; add(buf, s0, i, vol * (1 - k) * (0.6 * Math.sin(ph) + lp)); }
  },
  firework(buf, t, vol = 0.5) {
    const s0 = Math.round(t * SR), n = Math.round(0.6 * SR); let ph = 0;
    for (let i = 0; i < n; i++) { const k = i / n; ph += TAU * (700 + 1700 * k) / SR; add(buf, s0, i, vol * 0.25 * Math.min(1, k * 8) * Math.sin(ph)); }
    SFX.boom(buf, t + 0.62, vol * 0.7);
    const nz = noiseGen(Math.round(t * 17) + 3);
    for (let j = 0; j < 18; j++) { const c0 = Math.round((t + 0.8 + Math.abs(nz()) * 0.9) * SR), m = Math.round(0.006 * SR), a = 0.3 + 0.7 * Math.abs(nz()); let pv = 0; for (let i = 0; i < m; i++) { const x = nz(); add(buf, c0, i, vol * 0.5 * a * (x - pv)); pv = x; } }
  },
  chomp(buf, t, vol = 0.6) {
    const nz = noiseGen(Math.round(t * 41) + 2);
    for (let j = 0; j < 3; j++) { const c0 = Math.round((t + j * 0.07) * SR), m = Math.round(0.05 * SR); let lp = 0; for (let i = 0; i < m; i++) { lp += (nz() - lp) * 0.25; add(buf, c0, i, vol * (1 - i / m) * lp * 2.2); } }
    SFX.thud(buf, t, vol * 0.6);
  },
  coin8(buf, t, vol = 0.12) { MUSIC.chip(buf, t, 988, 0.07, vol, 0.5); MUSIC.chip(buf, t + 0.07, 1319, 0.25, vol, 0.5); },
  hit8(buf, t, vol = 0.15) {
    const s0 = Math.round(t * SR), n = Math.round(0.18 * SR), nz = noiseGen(Math.round(t * 61)); let ph = 0;
    for (let i = 0; i < n; i++) { const k = i / n; ph += (800 * Math.pow(0.12, k)) / SR; ph -= Math.floor(ph); add(buf, s0, i, vol * (1 - k) * ((ph < 0.5 ? 1 : -1) * 0.7 + nz() * 0.3)); }
  },
  power8(buf, t, vol = 0.12) { [523, 659, 784, 1047, 1319].forEach((f, i) => MUSIC.chip(buf, t + i * 0.05, f, 0.06, vol, 0.25)); },
  sizzle(buf, t, dur = 2, vol = 0.12) {
    const s0 = Math.round(t * SR), n = Math.round(dur * SR), nz = noiseGen(Math.round(t * 89)); let lp = 0;
    for (let i = 0; i < n; i++) { const k = i / n, x = nz(); lp += (x - lp) * 0.6; const pop = Math.abs(nz()) > 0.9985 ? 3 : 1; add(buf, s0, i, vol * envAR(k, 0.1, 0.2) * (x - lp) * pop); }
  },
  beep(buf, t, vol = 0.1, f = 2000, dur = 0.12) { MUSIC.chip(buf, t, f, dur, vol, 0.5); },
  lowbat(buf, t, vol = 0.1) { MUSIC.chip(buf, t, 1400, 0.1, vol); MUSIC.chip(buf, t + 0.14, 900, 0.16, vol); },
  fanfare(buf, t, vol = 0.08) { [[523, 0, 0.12], [659, 0.13, 0.12], [784, 0.26, 0.12], [1047, 0.39, 0.3], [784, 0.72, 0.12], [1047, 0.86, 0.6]].forEach(([f, d, l]) => { MUSIC.chip(buf, t + d, f, l, vol, 0.25); MUSIC.tri(buf, t + d, f / 2, l, vol * 1.2); }); },
  crash(buf, t, vol = 0.45) {
    const s0 = Math.round(t * SR), n = Math.round(1.2 * SR), nz = noiseGen(Math.round(t * 53)); let lp = 0;
    for (let i = 0; i < n; i++) { const k = i / n, x = nz(); lp += (x - lp) * 0.35; add(buf, s0, i, vol * Math.exp(-k * 4) * (x - lp)); }
    SFX.thud(buf, t, vol);
  },
});
Object.assign(VOX, {
  scream2: [1.8, (k, tt) => { const p = VOX.scream[1](Math.min(1, k * 0.5), tt); return { ...p, f0: p.f0 * 1.3, amp: envAR(k, 0.05, 0.2) * 0.95 }; }],
  woo: [0.9, k => ({ f0: 260 + 160 * Math.sin(Math.PI * Math.min(1, k * 1.2)), F: vmix(VOW.u, VOW.o, k), amp: envAR(k, 0.08, 0.3), breath: 0.25, vib: 0.03, vibRate: 6 })],
  ayy: [0.6, k => ({ f0: 200 + 120 * k, F: vmix(VOW.ae, VOW.i, k), amp: envAR(k, 0.08, 0.3), breath: 0.25 })],
});

// ---------- Huhn, Flügel, Wasser, Darbuka ----------
Object.assign(VOX, {
  bawk: [0.72, k => k < 0.3
    ? { f0: 520 + 160 * (k / 0.3), F: vmix(VOW.uh, VOW.a, k / 0.3), amp: envAR(k / 0.3, 0.12, 0.35) * 0.75, breath: 0.2, nasal: 0.3, rough: 0.12 }
    : k < 0.38 ? { f0: 600, F: VOW.a, amp: 0, breath: 0 }
      : { f0: 1050 - 420 * ((k - 0.38) / 0.62), F: vmix(VOW.ae, VOW.a, (k - 0.38) / 0.62), amp: envAR((k - 0.38) / 0.62, 0.05, 0.4), breath: 0.25, rough: 0.28, jitter: 2.5, nasal: 0.2 }],
  cluck: [0.2, k => ({ f0: 360 - 110 * k, F: vmix(VOW.uh, VOW.o, k), amp: envAR(k, 0.08, 0.55), breath: 0.15, nasal: 0.4, rough: 0.1 })],
  squawk: [1.1, (k, tt) => ({ f0: 880 + 240 * Math.sin(tt * 17) - 260 * k, F: vmix(VOW.ae, VOW.a, 0.5), amp: envAR(k, 0.03, 0.18) * (0.72 + 0.28 * Math.sin(tt * 31)),
    breath: 0.3, rough: 0.35, jitter: 3, vib: 0.05, vibRate: 12, nasal: 0.15 })],
  bok: [0.34, k => ({ f0: 300 + 140 * Math.sin(Math.PI * k), F: vmix(VOW.o, VOW.uh, k), amp: envAR(k, 0.1, 0.4), breath: 0.1, nasal: 0.35 })],
  pant: [0.9, k => ({ f0: 420, F: VOW.uh, amp: Math.max(0, Math.sin(Math.PI * ((k * 3) % 1))) * 0.7, breath: 1, voiced: 0.15 })],
});
Object.assign(SFX, {
  flap(buf, t, vol = 0.3) {   // ein Flügelschlag ("fwump")
    const s0 = Math.round(t * SR), n = Math.round(0.16 * SR), nz = noiseGen(Math.round(t * 911) + 5); let lp = 0, lp2 = 0;
    for (let i = 0; i < n; i++) { const k = i / n, x = nz(); lp += (x - lp) * 0.12; lp2 += (lp - lp2) * 0.3; add(buf, s0, i, vol * Math.min(1, k * 25) * Math.exp(-k * 5) * lp2 * 4); }
  },
  flaps(buf, t, dur = 1.5, vol = 0.25, rate = 6) { for (let x = 0; x < dur; x += 1 / rate) SFX.flap(buf, t + x, vol * (0.8 + 0.2 * Math.sin(x * 9))); },
  splash(buf, t, vol = 0.6) {
    const s0 = Math.round(t * SR), n = Math.round(1.3 * SR), nz = noiseGen(2024); let a1 = 0, a2 = 0;
    for (let i = 0; i < n; i++) { const tt = i / SR, x = nz(); a1 += (x - a1) * 0.35; a2 += (a1 - a2) * 0.08; add(buf, s0, i, vol * Math.exp(-tt * 3.2) * Math.min(1, i / 60) * (a1 - a2 * 0.7) * 1.6); }
    SFX.thud(buf, t, vol * 0.7); SFX.bubbles(buf, t + 0.25, 1.4, vol * 0.35);
  },
  bubbles(buf, t, dur = 1.5, vol = 0.15) {
    const nz = noiseGen(Math.round(t * 333) + 1);
    for (let j = 0; j < dur * 14; j++) {
      const s0 = Math.round((t + Math.abs(nz()) * dur) * SR), n = Math.round(0.07 * SR), f0 = 500 + Math.abs(nz()) * 900; let ph = 0;
      for (let i = 0; i < n; i++) { const k = i / n; ph += TAU * f0 * (1 + 1.2 * k) / SR; add(buf, s0, i, vol * Math.sin(Math.PI * k) * Math.sin(ph) * 0.6); }
    }
  },
  fountain(buf, t, dur = 3, vol = 0.2) {   // rauschende Wassersäulen
    const s0 = Math.round(t * SR), n = Math.round(dur * SR), nz = noiseGen(7070); let hp = 0, lp = 0;
    for (let i = 0; i < n; i++) {
      const k = i / n, tt = i / SR, x = nz(); hp += (x - hp) * 0.5; lp += ((x - hp) - lp) * 0.6;
      add(buf, s0, i, vol * Math.min(1, k * 6, (1 - k) * 4) * (0.65 + 0.35 * Math.sin(TAU * 1.3 * tt)) * lp * 1.3);
    }
  },
  jet(buf, t, vol = 0.3) {   // eine Fontäne schießt hoch
    const s0 = Math.round(t * SR), n = Math.round(0.9 * SR), nz = noiseGen(Math.round(t * 77) + 3); let a = 0;
    for (let i = 0; i < n; i++) { const k = i / n, x = nz(), c = 0.05 + 0.5 * k; a += c * (x - a); add(buf, s0, i, vol * Math.sin(Math.PI * Math.min(1, k * 1.2)) * (x - a) * 1.4); }
  },
  gust(buf, t, dur = 2.5, vol = 0.32) { SFX.wind(buf, t, dur, vol); SFX.whoosh(buf, t, vol * 0.8, Math.min(1.2, dur)); },
});
Object.assign(MUSIC, {
  doum(buf, t, vol = 0.12) {   // Darbuka tief
    const s0 = Math.round(t * SR), n = Math.round(0.45 * SR); let ph = 0;
    for (let i = 0; i < n; i++) { const tt = i / SR, f = 62 + 70 * Math.exp(-tt * 18); ph += TAU * f / SR; add(buf, s0, i, vol * Math.exp(-tt * 7) * Math.min(1, i / 40) * Math.sin(ph)); }
  },
  tek(buf, t, vol = 0.05) {   // Darbuka hell
    const s0 = Math.round(t * SR), n = Math.round(0.06 * SR), nz = noiseGen(Math.round(t * 2711) + 9); let lp = 0;
    for (let i = 0; i < n; i++) { const k = i / n, x = nz(); lp += (x - lp) * 0.5; add(buf, s0, i, vol * Math.exp(-k * 6) * ((x - lp) * 1.4 + 0.5 * Math.sin(TAU * 1250 * i / SR))); }
  },
  oud(buf, t, f, vol = 0.07) { MUSIC.pluck(buf, t, f, vol); MUSIC.pluck(buf, t + 0.004, f * 2.001, vol * 0.25); },
});

// ---------- Hall (Schroeder) ----------
function reverb(inp, wet = 0.2) {
  const out = new Float32Array(inp.length), combs = [1557, 1617, 1491, 1422].map(d => ({ b: new Float32Array(d), i: 0, lp: 0 }));
  const aps = [225, 556].map(d => ({ b: new Float32Array(d), i: 0 }));
  for (let n = 0; n < inp.length; n++) {
    let s = 0;
    for (const c of combs) { const y = c.b[c.i]; c.lp = y * 0.8 + c.lp * 0.2; c.b[c.i] = inp[n] + c.lp * 0.78; c.i = (c.i + 1) % c.b.length; s += y; }
    s *= 0.25;
    for (const a of aps) { const y = a.b[a.i]; const v = s + y * 0.5; a.b[a.i] = v; a.i = (a.i + 1) % a.b.length; s = y - v * 0.5; }
    out[n] = inp[n] + s * wet;
  }
  return out;
}

// Lautstärke-Balance: Soundeffekte, Figurengeräusche, Musik und Gesamtpegel (pro Video über SPEC.mix änderbar)
// duckMusic: wie stark die Musik unter der Erzählerstimme absinkt (0 bis 1), voice: Pegel der Stimme, narrReverb: Hall auf der Stimme (0 = aus)
const MIX_DEFAULT = { sfx: 0.55, vox: 0.7, music: 0.9, master: 0.85, duckMusic: 0.6, voice: 1, narrReverb: 0 };

function renderAudio(events, total, mixOpt = null, narr = null) {
  const out = renderAudioInner(events, total, mixOpt, narr), MU = (mixOpt && mixOpt.mute) || [], fd = Math.round(0.004 * SR);
  for (const [a, b] of MU) {   // harte Stille im Fenster [a, b] Sekunden, 4-ms-Rampen innen
    const i0 = Math.max(0, Math.floor(a * SR)), i1 = Math.min(out.length, Math.ceil(b * SR));
    for (let i = i0; i < i1; i++) out[i] *= 1 - Math.min(1, (i - i0) / fd, (i1 - 1 - i) / fd);
  }
  return out;
}
function renderAudioInner(events, total, mixOpt = null, narr = null) {
  const MX = { ...MIX_DEFAULT, ...(mixOpt || {}) };
  const N = Math.ceil(total * SR), sfx = new Float32Array(N), vox = new Float32Array(N), mus = new Float32Array(N);
  for (const ev of events) {
    if (ev.type === 'vox') voxEvent(vox, ev.t, ...ev.args);
    else if (MUSIC[ev.type]) MUSIC[ev.type](mus, ev.t, ...ev.args);
    else if (SFX[ev.type]) SFX[ev.type](sfx, ev.t, ...ev.args);
  }
  const v = reverb(vox, 0.18), m = reverb(mus, 0.3), mix = new Float32Array(N);
  let peak = 0;
  for (let i = 0; i < N; i++) { mix[i] = sfx[i] + v[i] + m[i]; peak = Math.max(peak, Math.abs(mix[i])); }
  // Lautheit: auf das 99,7-%-Perzentil normalisieren, seltene Spitzen (Knall) weich begrenzen
  const smp = [];
  for (let i = 0; i < N; i += 16) smp.push(Math.abs(mix[i]));
  smp.sort((a, b) => a - b);
  const p997 = smp[Math.floor(smp.length * 0.997)] || peak;
  const g = Math.min(0.8 / Math.max(p997, 1e-6), 3 / Math.max(peak, 1e-6)), sc = Math.tanh(1.2);
  // mix.raw: keine Lautheitsnormierung (für sehr dünne Spuren wie die Zug-Klacks der Schach-Videos, sonst würden sie auf das 99,7-%-Perzentil hochgezogen und übersteuern)
  if (MX.raw) { for (let i = 0; i < N; i++) mix[i] = Math.tanh((sfx[i] * MX.sfx + v[i] * MX.vox + m[i] * MX.music) * MX.master); return mix; }
  // Referenzpegel aus der ungewichteten Mischung, dann Busse einzeln absenken
  if (!narr) {
    for (let i = 0; i < N; i++) mix[i] = 0.95 * Math.tanh(1.2 * (sfx[i] * MX.sfx + v[i] * MX.vox + m[i] * MX.music) * g * MX.master) / sc;
    return mix;
  }
  // Mit Erzählerstimme: Hüllkurve der Stimme -> Musik, Effekte und Figurengeräusche ducken sich
  const env = new Float32Array(N), att = 1 - Math.exp(-1 / (0.012 * SR)), rel = 1 - Math.exp(-1 / (0.4 * SR));
  let e = 0;
  for (let i = 0; i < N; i++) { const a = Math.abs(narr[i] || 0); e += (a > e ? att : rel) * (a - e); env[i] = e; }
  const es = []; for (let i = 0; i < N; i += 32) if (env[i] > 1e-4) es.push(env[i]);
  es.sort((x, y) => x - y);
  const eref = es[Math.floor(es.length * 0.5)] || 1;
  const ns = []; for (let i = 0; i < N; i += 16) { const a = Math.abs(narr[i] || 0); if (a > 1e-4) ns.push(a); }
  ns.sort((x, y) => x - y);
  const gn = 0.62 / (ns[Math.floor(ns.length * 0.997)] || 1) * MX.voice;   // Stimme: lautestes Element
  const nv = MX.narrReverb ? reverb(narr, MX.narrReverb) : narr;           // optional: Hall auf der Stimme (mystischer)
  for (let i = 0; i < N; i++) {
    const dk = Math.min(1, env[i] / eref);                         // 0 = keine Sprache, 1 = Sprache
    const bg = (sfx[i] * MX.sfx * (1 - (MX.duckSfx === undefined ? 0.45 : MX.duckSfx) * dk) + v[i] * MX.vox * (1 - 0.5 * dk) + m[i] * MX.music * (1 - MX.duckMusic * dk)) * g * MX.master * 0.8;
    mix[i] = 0.95 * Math.tanh(1.2 * (bg + (nv[i] || 0) * gn)) / sc;
  }
  return mix;
}

function wavBuffer(samples) {
  const n = samples.length, b = Buffer.alloc(44 + n * 2);
  b.write('RIFF', 0); b.writeUInt32LE(36 + n * 2, 4); b.write('WAVE', 8); b.write('fmt ', 12);
  b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(SR, 24);
  b.writeUInt32LE(SR * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(n * 2, 40);
  for (let i = 0; i < n; i++) b.writeInt16LE(Math.round(Math.max(-1, Math.min(1, samples[i])) * 32767), 44 + i * 2);
  return b;
}


// ---------- Capybaras: Quieken, Bellen, Pfoten ----------
Object.assign(VOX, {
  squeak: [0.26, k => ({ f0: 1500 + 800 * Math.sin(Math.PI * Math.min(1, k * 1.4)) - 150 * k, F: vmix(VOW.i, VOW.e, k), amp: envAR(k, 0.08, 0.5), breath: 0.1, vib: 0.04, vibRate: 14, nasal: 0.1 })],
  bark: [0.3, k => ({ f0: 240 - 80 * k, F: vmix(VOW.a, VOW.o, k), amp: envAR(k, 0.04, 0.45), breath: 0.35, rough: 0.35, jitter: 2 })],
});
Object.assign(SFX, {
  squeaks(buf, t, dur = 1.6, vol = 0.8) {   // die Herde quiekt im Chor
    const nz = noiseGen(Math.round(t * 97) + 5), n = Math.max(3, Math.round(dur * 7));
    for (let i = 0; i < n; i++) voxEvent(buf, t + (i / n) * dur * 0.85 + Math.abs(nz()) * 0.08, i % 4 === 3 ? 'bark' : 'squeak', vol * (0.35 + 0.25 * Math.abs(nz())));
  },
  patter(buf, t, vol = 0.5) {   // viele kleine Pfoten
    const nz = noiseGen(Math.round(t * 131) + 7);
    for (let j = 0; j < 7; j++) {
      const s0 = Math.round((t + j * 0.045 + Math.abs(nz()) * 0.02) * SR), n = Math.round(0.07 * SR), f = 70 + 50 * Math.abs(nz()); let ph = 0, lp = 0;
      for (let i = 0; i < n; i++) { const k = i / n; ph += TAU * f / SR; lp += (nz() - lp) * 0.2; add(buf, s0, i, vol * 0.5 * Math.exp(-k * 6) * (Math.sin(ph) + 0.5 * lp)); }
    }
  },
});

// ---------- Ratten-Folge: Kanalisation, Müllsäcke, Krallen, Dampf ----------
Object.assign(SFX, {
  drip(buf, t, vol = 0.2, f = 1700) {   // Wassertropfen mit Echo (Kanalisation, Bau)
    for (const [dt, g] of [[0, 1], [0.21, 0.35], [0.43, 0.14]]) {
      const s0 = Math.round((t + dt) * SR), n = Math.round(0.16 * SR); let ph = 0;
      for (let i = 0; i < n; i++) { const k = i / n; ph += TAU * (f * (1.35 - 0.5 * Math.exp(-k * 10))) / SR; add(buf, s0, i, vol * g * Math.min(1, i / 30) * Math.exp(-k * 7) * Math.sin(ph)); }
    }
  },
  rustle(buf, t, dur = 0.8, vol = 0.2) {   // knisternde Müllsack-Folie
    const s0 = Math.round(t * SR), n = Math.round(dur * SR), nz = noiseGen(Math.round(t * 311) + 11); let hp = 0, am = 0, tg = 0, hold = 0;
    for (let i = 0; i < n; i++) {
      if (--hold <= 0) { tg = Math.abs(nz()) > 0.35 ? Math.abs(nz()) : 0.05; hold = Math.round((0.01 + 0.04 * Math.abs(nz())) * SR); }
      am += (tg - am) * 0.01;
      const x = nz(); hp += (x - hp) * 0.45;
      add(buf, s0, i, vol * envAR(i / n, 0.1, 0.25) * am * (x - hp) * 1.6);
    }
  },
  scratch(buf, t, vol = 0.15, count = 5) {   // Krallen auf Beton oder Metall
    const nz = noiseGen(Math.round(t * 233) + 3); let x0 = 0;
    for (let j = 0; j < count; j++) {
      const s0 = Math.round((t + x0) * SR), n = Math.round(0.022 * SR); let hp = 0; x0 += 0.05 + 0.03 * Math.abs(nz());
      for (let i = 0; i < n; i++) { const x = nz(); hp += (x - hp) * 0.3; add(buf, s0, i, vol * (0.5 + 0.5 * Math.abs(nz())) * Math.sin(Math.PI * i / n) * (x - hp)); }
    }
  },
  hiss(buf, t, dur = 3, vol = 0.08) {   // Dampf zischt aus einem Rohr
    const s0 = Math.round(t * SR), n = Math.round(dur * SR), nz = noiseGen(Math.round(t * 71) + 5); let lp = 0;
    for (let i = 0; i < n; i++) { const tt = i / SR, x = nz(); lp += (x - lp) * 0.12; add(buf, s0, i, vol * Math.min(1, tt / 0.3, (dur - tt) / 0.5) * (0.75 + 0.25 * Math.sin(tt * 3.1)) * (x - lp)); }
  },
  chitter(buf, t, vol = 0.5, count = 4) {   // schnelles Rattenquieken (nur Quieken, kein Bellen)
    const nz = noiseGen(Math.round(t * 57) + 9);
    for (let j = 0; j < count; j++) voxEvent(buf, t + j * (0.1 + 0.05 * Math.abs(nz())), 'squeak', vol * (0.5 + 0.5 * Math.abs(nz())));
  },
});

// ---------- Yusuf und der Nachtkrapp: Rabenschrei, Krähenschwarm, Kirchenglocke, Turmuhr ----------
Object.assign(SFX, {
  caw(buf, t, vol = 0.5, size = 1) {   // heiseres „Kraah“; size 1 = Rabe, kleiner = Krähe (höher), größer = riesiger Nachtkrapp (tiefer, länger)
    const dur = 0.42 + 0.3 * size, s = 1 / size, seed = Math.round(t * 131) + 17;
    const v = synthVoice(dur, (k, tt) => ({ f0: (470 - 180 * k + 30 * Math.sin(tt * 38)) * s, F: vmix(VOW.ae, VOW.a, k).map(x => x * (0.92 + 0.16 * s)), amp: envAR(k, 0.05, 0.4), breath: 0.7, voiced: 1, rough: 0.9, jitter: 6, bw: [220, 300, 420] }), seed);
    const s0 = Math.round(t * SR), nz = noiseGen(seed + 5); let lp = 0;
    for (let i = 0; i < v.length; i++) { const k = i / v.length; lp += (nz() - lp) * 0.3; add(buf, s0, i, vol * (Math.tanh(2.6 * v[i]) * 0.8 + 0.22 * (nz() - lp) * envAR(k, 0.05, 0.5))); }
  },
  caws(buf, t, n = 3, vol = 0.5, size = 1) { for (let j = 0; j < n; j++) SFX.caw(buf, t + j * (0.3 + 0.12 * size), vol * (1 - 0.12 * j), size * (1 - 0.04 * j)); },
  crows(buf, t, dur = 1.4, vol = 0.4) {   // Krähenschwarm fliegt auf: viele kleine Schreie und Flügelschläge
    const nz = noiseGen(Math.round(t * 53) + 4);
    for (let j = 0; j < 9; j++) SFX.caw(buf, t + Math.abs(nz()) * dur * 0.7, vol * (0.25 + 0.3 * Math.abs(nz())), 0.5 + 0.35 * Math.abs(nz()));
    SFX.flaps(buf, t, dur, vol * 0.5, 9);
  },
  churchbell(buf, t, vol = 0.5, f = 98, dur = 5.5) {   // tiefe Kirchenglocke: unharmonische Teiltöne (Prim, kleine Terz, Quinte, Oktave …), Schwebung, Klöppel-Anschlag
    const s0 = Math.round(t * SR), n = Math.round(dur * SR), nz = noiseGen(Math.round(t * 17) + 5);
    const P = [[0.5, 1.0, 5.5], [1, 0.9, 4.6], [1.19, 0.75, 3.8], [1.5, 0.6, 3.0], [2.0, 0.55, 2.6], [2.51, 0.35, 1.8], [3.0, 0.3, 1.4], [4.07, 0.22, 1.0], [5.43, 0.14, 0.7]], ps = [];
    P.forEach(([m, a, tau], j) => { [[0, 1], [0.45 + 0.3 * j, 0.6]].forEach(([df, g]) => ps.push({ d: TAU * (f * m + df) / SR, a: a * g, k: Math.exp(-1 / (tau * SR)), g: 1, ph: j * 0.7 + df })); });
    const tmp = new Float32Array(n); let lp = 0, pk = 0;
    for (let i = 0; i < n; i++) {
      const tt = i / SR; let x = 0;
      for (const p of ps) { p.ph += p.d; p.g *= p.k; x += p.a * p.g * Math.sin(p.ph); }
      lp += (nz() - lp) * 0.35;
      x = (x + 1.4 * (nz() - lp) * Math.exp(-tt / 0.012)) * Math.min(1, i / 25) * Math.min(1, (n - i) / 8000);
      tmp[i] = x; pk = Math.max(pk, Math.abs(x));
    }
    for (let i = 0; i < n; i++) add(buf, s0, i, vol * tmp[i] / (pk || 1));
  },
  clocktick(buf, t, vol = 0.3) {   // Turmuhr springt eine Minute weiter: metallisches „Klack“
    const s0 = Math.round(t * SR), n = Math.round(0.35 * SR), nz = noiseGen(Math.round(t * 91) + 2); let ph = 0, ph2 = 0, hp = 0;
    for (let i = 0; i < n; i++) {
      const tt = i / SR; ph += TAU * 1450 / SR; ph2 += TAU * 610 / SR; const x = nz(); hp += (x - hp) * 0.4;
      add(buf, s0, i, vol * (Math.exp(-tt / 0.004) * (x - hp) * 1.6 + 0.5 * Math.exp(-tt / 0.03) * Math.sin(ph) + 0.4 * Math.exp(-tt / 0.12) * Math.sin(ph2)));
    }
  },
});

// Große Filmmusik (Orgel, Streicher-Ostinato, Blech, Taiko, Klavier, Shepard-Ton, Hall): Ereignis ['epic', t, dauer, optionen], siehe score.js
require('./score')(MUSIC, { SR, TAU, noiseGen, add, SFX });

// Effekte und Musik für den komischen Bruch (Plattenkratzer, Boxglocke, Schläge, Funk-Groove), siehe sfx_comic.js
require('./sfx_comic')(SFX, MUSIC, { SR, TAU, noiseGen, add });
// Effekte und Musik für die Mexiko-Folge (Ziegen, Klagegesang, Stacheln, Krallen, Trompeten, Mariachi), siehe sfx_mx.js
require('./sfx_mx')(SFX, MUSIC, { SR, TAU, noiseGen, add });

// Effekte für das 3D-Schachvideo (Holz-Rutschen, Holz-Klack), siehe sfx_chess.js
require('./sfx_chess')(SFX, MUSIC, { SR, TAU, noiseGen, add });

// Leichte, unterhaltsame Musik für die Schach-Erklärvideos (MUSIC.groove), siehe sfx_groove.js
require('./sfx_groove')(SFX, MUSIC, { SR, TAU, noiseGen, add });
require('./sfx_hard')(SFX, MUSIC, { SR, TAU, noiseGen, add });
require('./sfx_anthem')(SFX, MUSIC, { SR, TAU, noiseGen, add });
// Leichtes, tiefes Tuba-Gebläse unter der Musik der Ahmed-Videos (MUSIC.tuba), siehe sfx_tuba.js
require('./sfx_tuba')(SFX, MUSIC, { SR, TAU, noiseGen, add });
// Leichte Salsa-Tanzmusik für Horror-Stories Teil 3 (MUSIC.salsa), siehe sfx_salsa.js
require('./sfx_salsa')(SFX, MUSIC, { SR, TAU, noiseGen, add });
// Moderne Hintergrundmusik der Alltags-Folgen (MUSIC.vibe), siehe sfx_vibe.js
require('./sfx_vibe')(SFX, MUSIC, { SR, TAU, noiseGen, add });
// Geigen unter der Musik der Ahmed-Videos (MUSIC.violins), zusammen mit der Tuba, siehe sfx_violins.js
require('./sfx_violins')(SFX, MUSIC, { SR, TAU, noiseGen, add });
require('./sfx_nk')(SFX, MUSIC, { SR, TAU, noiseGen, add });   // Thema des Nachtkrapp (MUSIC.nkTheme), siehe sfx_nk.js
require('./sfx_fry')(SFX, MUSIC, { SR, TAU, noiseGen, add });   // Effekte des Airfryer-Endes (airhum, basket, btn, gdong), siehe sfx_fry.js

module.exports = { renderAudio, wavBuffer, synthVoice, VOX, SFX, MUSIC, SR };
