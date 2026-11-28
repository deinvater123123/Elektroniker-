// Volti Studio – synthetische Soundeffekte (keine Fremd-Samples, keine Lizenzprobleme)
const SR = 44100;

function noiseGen(seed) {
  let s = (seed >>> 0) || 1;
  return () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296 * 2 - 1; };
}
function add(buf, s0, i, v) { const k = s0 + i; if (k >= 0 && k < buf.length) buf[k] += v; }
const TAU = Math.PI * 2;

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
  ticks(buf, t, dur = 1.5, vol = 0.12) {
    for (let x = 0, i = 0; x < dur; x += 0.065, i++) SFX.tick(buf, t + x, vol, 1600 + i * 25);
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
    for (let i = 0; i < n; i++) { const k = i / n; ph += TAU * 180 / SR; add(buf, s0, i, vol * Math.exp(-k * 6) * (0.6 * Math.sign(Math.sin(ph)) * 0.5 + 0.5 * nz() * Math.exp(-k * 20))); }
  },
  click(buf, t, vol = 0.3) {
    const s0 = Math.round(t * SR), n = Math.round(0.012 * SR), nz = noiseGen(77);
    for (let i = 0; i < n; i++) add(buf, s0, i, vol * (1 - i / n) * nz());
    SFX.tick(buf, t, vol * 0.6, 3000);
  },
  sparkle(buf, t, vol = 0.15) {
    [2093, 2637, 3136, 4186].forEach((f, i) => {
      const s0 = Math.round((t + i * 0.07) * SR), n = Math.round(0.6 * SR);
      for (let j = 0; j < n; j++) { const tt = j / SR; add(buf, s0, j, vol * Math.exp(-tt * 6) * Math.min(1, j / 20) * Math.sin(TAU * f * tt)); }
    });
  },
  crickets(buf, t, dur = 3, vol = 0.03) {
    const s0 = Math.round(t * SR), n = Math.round(dur * SR);
    for (let i = 0; i < n; i++) {
      const tt = i / SR, cp = tt % 0.85;
      if (cp > 0.24) continue;
      const pulse = Math.max(0, Math.sin(TAU * 30 * cp)), env = Math.min(1, tt * 3, (dur - tt) * 3);
      add(buf, s0, i, vol * env * pulse * Math.sin(TAU * 4600 * tt));
    }
  },
};

function renderAudio(events, total) {
  const buf = new Float32Array(Math.ceil(total * SR));
  for (const ev of events) if (SFX[ev.type]) SFX[ev.type](buf, ev.t, ...ev.args);
  let peak = 0;
  for (const v of buf) peak = Math.max(peak, Math.abs(v));
  const g = peak > 0 ? 0.8 / peak : 1;
  for (let i = 0; i < buf.length; i++) buf[i] *= g;
  return buf;
}

function wavBuffer(samples) {
  const n = samples.length, b = Buffer.alloc(44 + n * 2);
  b.write('RIFF', 0); b.writeUInt32LE(36 + n * 2, 4); b.write('WAVE', 8); b.write('fmt ', 12);
  b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(SR, 24);
  b.writeUInt32LE(SR * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(n * 2, 40);
  for (let i = 0; i < n; i++) b.writeInt16LE(Math.round(Math.max(-1, Math.min(1, samples[i])) * 32767), 44 + i * 2);
  return b;
}

module.exports = { renderAudio, wavBuffer };
