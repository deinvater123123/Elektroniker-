// Volti Studio – eigenes Thema des Nachtkrapp (deutsch klingend, eindringlich), 2026-12-14, Wunsch des Nutzers: „eine eigene Musik, die etwas deutscher klingt und sehr eindringlich ist,
// die immer läutet, wenn der Nachtkrapp erwähnt wird oder wenn man ihn sieht“. Alles synthetisch, keine Fremd-Samples.
// Wird von sfx.js geladen: require('./sfx_nk')(SFX, MUSIC, { SR, TAU, noiseGen, add }).
//   MUSIC.nkTheme: Kirchenorgel (a-Moll, Choralfolge Am – Dm – E – Am, Prinzipal- und Mixturregister mit Tremulant und „Chiff“) als lang gehaltener Teppich,
//   dazu bei jeder Nennung oder Sichtung ein Glockenschlag (SFX.churchbell) mit Orgelschlag; starke Stöße bekommen die große Glocke und einen Akkordblock aus der Tiefe.
//   Ereignis ['nkTheme', t, dauer, { vol: 0.55, arc: [[s, stufe 0..1], …], hits: [[s, stärke 0..1], …], bell: 98 }]
//     hits: Stärke < 0,6 = leiser Schlag (Nennung), ab 0,6 = großer Schlag (Sichtung)
module.exports = function (SFX, MUSIC, { SR, TAU, noiseGen, add }) {
  const mtof = m => 440 * Math.pow(2, (m - 69) / 12);
  const CH = [[45, 52, 57, 60, 64], [50, 57, 62, 65, 69], [40, 47, 56, 59, 64], [45, 52, 57, 60, 64]];   // Am, Dm, E (mit gis), Am
  const nkTheme = (buf, t0, dur, o = {}) => {
    const N = Math.round(dur * SR), W = new Float32Array(N), nz = noiseGen(2468), arc = o.arc || [[0, 1], [dur, 1]], hits = o.hits || [];
    const lev = t => { for (let i = 1; i < arc.length; i++) if (t <= arc[i][0]) { const a = arc[i - 1], b = arc[i]; return a[1] + (b[1] - a[1]) * (t - a[0]) / Math.max(1e-6, b[0] - a[0]); } return arc[arc.length - 1][1]; };
    const put = (t, len, fn) => { const a = Math.round(t * SR), n = Math.min(len, N - a); for (let i = 0; i < n; i++) if (a + i >= 0) W[a + i] += fn(i / SR, i); };
    // Orgelnote: Prinzipal (1, 2, 3, 4, 6, 8), leichter Tremulant, Chiff (kurzes Rauschen zu Beginn), weiches Anblasen und Abblasen
    const organ = (t, m, len, g, bright = 0.6) => {
      const f = mtof(m); let ph = 0;
      put(t, Math.round((len + 0.5) * SR), (tt, i) => {
        ph += TAU * f * (1 + 0.0035 * Math.sin(TAU * 5.1 * tt)) / SR;
        let x = 0; [[1, 1], [2, 0.6], [3, 0.4 * bright], [4, 0.45], [6, 0.2 * bright], [8, 0.12 * bright]].forEach(([h, a]) => { x += a * Math.sin(h * ph); });
        const chiff = tt < 0.06 ? 0.25 * nz() * (1 - tt / 0.06) : 0;
        return g * (x * (0.85 + 0.15 * Math.sin(TAU * 5.1 * tt + 1)) + chiff) * Math.min(1, tt / 0.12) * (tt < len ? 1 : Math.exp(-(tt - len) / 0.25));
      });
    };
    // Teppich: je Akkord vier Sekunden, tiefer Orgelpunkt, Terz und Quinte darüber, hohe Lage nach dem Pegel `arc`
    const barLen = 4;
    for (let b = 0; b * barLen < dur; b++) {
      const ch = CH[b % CH.length], t = b * barLen, L = lev(t + barLen / 2);
      organ(t, ch[0] - 12, barLen + 0.3, 0.55, 0.3);
      organ(t, ch[0], barLen + 0.3, 0.5, 0.4);
      organ(t, ch[1], barLen + 0.2, 0.34 * (0.4 + 0.6 * L), 0.5);
      organ(t, ch[2], barLen + 0.2, 0.3 * (0.4 + 0.6 * L), 0.5);
      if (L > 0.5) { organ(t, ch[3], barLen + 0.2, 0.26 * L, 0.7); organ(t, ch[4], barLen + 0.2, 0.24 * L, 0.7); }
    }
    // Schläge: Orgelblock (Cluster mit kleiner Sekunde nur bei großer Stärke) im Rhythmus der Glocke
    hits.forEach(([th, st = 1]) => {
      const big = st >= 0.6, ch = CH[Math.floor(th / barLen) % CH.length];
      [ch[0] - 12, ch[0], ch[1], ch[2], ch[3]].forEach((m, j) => organ(th, m, big ? 1.4 : 0.7, (big ? 0.7 : 0.32) * (0.7 + 0.3 * st), 0.9));
      if (big) organ(th, ch[0] + 1, 0.5, 0.3 * st, 0.9);
    });
    const smp = []; for (let i = 0; i < N; i += 8) smp.push(Math.abs(W[i]));
    smp.sort((a, b) => a - b);
    const g = o.vol === undefined ? 1 : o.vol, gain = o.gain !== undefined ? o.gain : 0.3 * g / Math.max(1e-6, smp[Math.floor(smp.length * 0.997)] || 1), s0 = Math.round(t0 * SR), fi = Math.round(0.8 * SR), fo = Math.round(1.2 * SR);
    for (let i = 0; i < N; i++) add(buf, s0, i, W[i] * gain * Math.min(1, i / fi) * Math.min(1, (N - i) / fo));
    // die Glocke läutet zu jedem Schlag (nicht im Pegel des Teppichs normiert, damit sie durchkommt)
    hits.forEach(([th, st = 1]) => SFX.churchbell(buf, t0 + th, (st >= 0.6 ? 0.5 : 0.26) * g * (0.7 + 0.3 * st), (o.bell || 98) * (st >= 0.6 ? 1 : 1.5), st >= 0.6 ? 4.5 : 3));
  };
  MUSIC.nkTheme = nkTheme;
};
