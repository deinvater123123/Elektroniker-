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
const MIX_DEFAULT = { sfx: 0.55, vox: 0.7, music: 0.9, master: 0.85 };

function renderAudio(events, total, mixOpt = null, narr = null) {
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
  const gn = 0.62 / (ns[Math.floor(ns.length * 0.997)] || 1);   // Stimme: lautestes Element
  for (let i = 0; i < N; i++) {
    const dk = Math.min(1, env[i] / eref);                         // 0 = keine Sprache, 1 = Sprache
    const bg = (sfx[i] * MX.sfx * (1 - 0.45 * dk) + v[i] * MX.vox * (1 - 0.5 * dk) + m[i] * MX.music * (1 - 0.6 * dk)) * g * MX.master * 0.8;
    mix[i] = 0.95 * Math.tanh(1.2 * (bg + (narr[i] || 0) * gn)) / sc;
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

module.exports = { renderAudio, wavBuffer, synthVoice, VOX, SR };
