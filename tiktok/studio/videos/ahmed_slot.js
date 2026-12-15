// Look-Probe „Horror-Slot“ für die Ahmed-Reihe (Wunsch des Nutzers 2026-12-15: „Bau mir mal bitte einen Slot-Apparat zu Ahmed, wie das ausschauen könnte“).
// Idee aus der vidIQ-Recherche (Glücksrad oder Slot-Automat wählt das Monster), eigene Umsetzung im Stil der Horror-Stories, kein Nachbau.
// Ohne fal.ai und ohne Stimme: Akh Ahmed und Tim stehen vor einem Spielautomaten, der Hebel geht runter, drei Walzen drehen sich und bleiben auf dem Chupacabra stehen.
const NK = TOON.nk, MX = NK.mx, rays = NK.rays;
const E = (x, a, b) => clamp((x - a) / (b - a), 0, 1);
const sm = x => x * x * (3 - 2 * x);
const wash = (col, a) => `<rect width="1080" height="1920" fill="${col}" opacity="${a.toFixed(3)}"/>`;
const ink = NK.C.ink, GOLD = '#d9a441', GOLD2 = '#ffe08a', RED = '#5a0f1c', RED2 = '#8e1a2c';
const S = n => `stroke="${ink}" stroke-width="${n}" stroke-linejoin="round" stroke-linecap="round"`;

const PULL = 0.35, SPIN = 0.65, STOPS = [2.0, 2.7, 3.5], WIN = STOPS[2], DUR = 6.0;
const SYMS = ['nk', 'chupa', 'mystery', 'ahmed'], TARGET = 1;      // Reihenfolge der Bilder auf jeder Walze, Ziel: Chupacabra
const P0 = [0.4, 2.3, 3.1];                                        // Startstellung der drei Walzen

// ---------- ein Bild auf der Walze (eigene Zeichnung, per viewBox in das Fenster eingepasst) ----------
const symbol = (name, lt, t, glow) => {
  if (name === 'chupa') return `<svg x="-120" y="-150" width="240" height="300" viewBox="230 470 620 760" preserveAspectRatio="xMidYMid slice">${MX.chupaFront(lt, t, { x: 540, y: 900, k: 1, mouth: 0.25 + 0.5 * glow, tongue: 0.3 * glow, eyes: 1 })}</svg>`;
  if (name === 'nk') return `<svg x="-120" y="-150" width="240" height="300" viewBox="190 250 700 860" preserveAspectRatio="xMidYMid slice">${NK.raven(lt, t, { x: 540, y: 900, k: 0.9, wing: 0.4, eyes: 1, mouth: 0.3 })}</svg>`;
  if (name === 'ahmed') return `<svg x="-120" y="-150" width="240" height="300" viewBox="300 520 480 590" preserveAspectRatio="xMidYMid slice">${NK.yusuf(lt, t, { x: 540, y: 800, k: 1, fear: 0, pant: 0, run: false, smile: true, dry: true, look: [0, 2], bag: false })}</svg>`;
  // Fragezeichen: das Monster der nächsten Folge, nur zwei kalte Augen im Dunkeln
  return `<rect x="-120" y="-150" width="240" height="300" fill="#05060f"/>` + MX.eyesCold(0, -70, 70, 22, 0.9, 1) +
    `<text x="0" y="110" text-anchor="middle" font-family="Montserrat, 'Arial Black', sans-serif" font-weight="900" font-size="170" fill="#e8ecff" stroke="${ink}" stroke-width="8" paint-order="stroke">?</text>`;
};

// Stellung einer Walze zur Zeit lt (in Bildern; ganzzahlig = ein Bild genau in der Mitte)
const reelPos = (r, lt) => {
  const s0 = SPIN + r * 0.08, s1 = STOPS[r], v = 11, L = v * (s1 - s0);
  const end = TARGET + 4 * Math.round((P0[r] + L - TARGET) / 4);
  if (lt <= s0) return { p: P0[r], v: 0 };
  if (lt >= s1) { const q = lt - s1; return { p: end - 0.12 * Math.sin(q * 26) * Math.exp(-q * 7), v: 0 }; }
  const u = (lt - s0) / (s1 - s0), k = 1 - Math.pow(1 - u, 2.4);
  return { p: P0[r] + (end - P0[r]) * k, v: 2.4 * Math.pow(1 - u, 1.4) * (end - P0[r]) / (s1 - s0) };
};

// ---------- der Automat ----------
const machine = (lt, t) => {
  const win = lt >= WIN, wq = lt - WIN, blinkFast = win ? (Math.floor(lt * 10) % 2) : (Math.floor(lt * 3) % 2);
  let g = '';
  // Schein hinter dem Automaten
  g += `<ellipse cx="540" cy="820" rx="620" ry="760" fill="url(#nkLamp)" opacity="${(0.35 + (win ? 0.35 * Math.exp(-wq * 1.5) : 0)).toFixed(2)}"/>`;
  // Gehäuse
  g += `<path d="M 130 1290 L 130 520 Q 130 330 320 330 L 760 330 Q 950 330 950 520 L 950 1290 Z" fill="${RED}" ${S(10)}/>`;
  g += `<path d="M 130 1290 L 130 520 Q 130 330 320 330 L 540 330 L 540 1290 Z" fill="url(#nkH1)" opacity="0.3"/>`;
  g += `<path d="M 160 1260 L 160 520 Q 160 360 320 360 L 760 360 Q 920 360 920 520 L 920 1260" stroke="${GOLD}" stroke-width="9" fill="none" opacity="0.9"/>`;
  // Leuchtschild mit Glühbirnen
  g += `<rect x="200" y="390" width="680" height="190" rx="34" fill="#12040a" ${S(8)}/>`;
  for (let i = 0; i < 18; i++) {
    const a = i / 18, x = 210 + 660 * a + 10, on = (i + (win ? Math.floor(lt * 12) : Math.floor(lt * 4))) % 2 === 0;
    [[x, 400], [x, 570]].forEach(([bx, by]) => { g += `<circle cx="${bx.toFixed(1)}" cy="${by}" r="9" fill="${on ? GOLD2 : '#5a3a14'}" ${S(3)}/>` + (on ? `<circle cx="${bx.toFixed(1)}" cy="${by}" r="20" fill="${GOLD2}" opacity="0.25"/>` : ''); });
  }
  g += `<text x="540" y="470" text-anchor="middle" font-family="Montserrat, 'Arial Black', sans-serif" font-weight="900" font-size="46" letter-spacing="8" fill="${GOLD2}" stroke="${ink}" stroke-width="7" paint-order="stroke">HORROR-SLOT</text>`;
  g += `<text x="540" y="540" text-anchor="middle" font-family="Montserrat, 'Arial Black', sans-serif" font-weight="900" font-size="${win ? 54 : 34}" fill="${win ? '#ff3b3b' : '#e8ecff'}" stroke="${ink}" stroke-width="7" paint-order="stroke">${win ? 'TEIL 2: CHUPACABRA' : 'WER IST ES HEUTE?'}</text>`;
  // Walzen
  g += `<rect x="180" y="630" width="720" height="380" rx="26" fill="#0a0b16" ${S(8)}/>`;
  const X = [300, 540, 780], CY = 820, H = 320;
  X.forEach((cx, r) => {
    const { p, v } = reelPos(r, lt), stopped = lt >= STOPS[r], blur = Math.min(1, Math.abs(v) / 14);
    g += `<defs><clipPath id="slotW${r}"><rect x="${cx - 112}" y="${CY - 170}" width="224" height="340" rx="16"/></clipPath></defs>`;
    g += `<rect x="${cx - 112}" y="${CY - 170}" width="224" height="340" rx="16" fill="#efe6d2"/>`;
    let cells = '';
    const base = Math.floor(p);
    for (let i = base - 1; i <= base + 2; i++) {
      const name = SYMS[((i % 4) + 4) % 4], y = CY + (i - p) * H, gl = stopped && win && name === 'chupa' ? 0.5 + 0.5 * Math.sin(lt * 8) : 0;
      cells += `<g transform="translate(${cx} ${y.toFixed(1)}) scale(0.9 ${(0.9 * (1 + 0.35 * blur)).toFixed(3)})" opacity="${(1 - 0.45 * blur).toFixed(2)}">${symbol(name, lt, t, gl)}</g>`;
    }
    if (blur > 0.05) for (let j = 0; j < 6; j++) cells += `<path d="M ${cx - 90 + j * 36} ${CY - 170} L ${cx - 90 + j * 36} ${CY + 170}" stroke="#fff" stroke-width="10" opacity="${(0.12 * blur).toFixed(2)}"/>`;
    g += `<g clip-path="url(#slotW${r})">${cells}<rect x="${cx - 112}" y="${CY - 170}" width="224" height="60" fill="#000" opacity="0.35"/><rect x="${cx - 112}" y="${CY + 110}" width="224" height="60" fill="#000" opacity="0.35"/></g>`;
    g += `<rect x="${cx - 112}" y="${CY - 170}" width="224" height="340" rx="16" fill="none" stroke="${GOLD}" stroke-width="8"/>`;
    if (stopped) { const q = lt - STOPS[r]; if (q < 0.25) g += `<rect x="${cx - 112}" y="${CY - 170}" width="224" height="340" rx="16" fill="#fff" opacity="${(0.5 * (1 - q / 0.25)).toFixed(2)}"/>`; }
  });
  // Gewinnlinie
  g += `<path d="M 170 ${CY} L 910 ${CY}" stroke="#ff2b2b" stroke-width="${win ? 8 : 4}" opacity="${win ? (0.6 + 0.4 * blinkFast).toFixed(2) : 0.5}" stroke-dasharray="${win ? 'none' : '18 14'}"/>`;
  // Münzschlitz und Schale
  g += `<rect x="250" y="1060" width="580" height="90" rx="20" fill="#2a0810" ${S(7)}/><rect x="500" y="1080" width="80" height="14" rx="7" fill="#000"/>`;
  g += `<path d="M 230 1290 L 260 1180 L 820 1180 L 850 1290 Z" fill="#1a050b" ${S(7)}/><path d="M 260 1180 L 820 1180" stroke="${GOLD}" stroke-width="6"/>`;
  // Hebel rechts (wird gezogen und schnellt zurück)
  const pull = sm(E(lt, PULL, PULL + 0.22)) * (1 - sm(E(lt, PULL + 0.4, PULL + 0.75))), ang = -10 + 62 * pull;
  g += `<rect x="940" y="760" width="60" height="120" rx="18" fill="#2b2f50" ${S(7)}/>`;
  g += `<g transform="translate(985 820) rotate(${ang.toFixed(1)})"><path d="M 0 0 L 0 -300" stroke="${ink}" stroke-width="24" stroke-linecap="round"/><path d="M 0 0 L 0 -300" stroke="#c8cde6" stroke-width="12" stroke-linecap="round"/>` +
    `<circle cx="0" cy="-320" r="46" fill="#d1162c" ${S(7)}/><circle cx="-14" cy="-334" r="14" fill="#ff8f9b" opacity="0.8"/></g>`;
  return g;
};

const scene = (lt, t) => {
  const win = lt >= WIN, wq = lt - WIN;
  return NK.defs() + MX.defs() + NK.sky(t, { mx: 190, my: 230, mr: 190 }) +
    `<rect x="-300" y="1290" width="1700" height="900" fill="#0c0f26"/><path d="M -300 1290 L 1400 1290" stroke="${ink}" stroke-width="10"/>` +
    machine(lt, t) +
    (win ? rays(wq, 40, GOLD2, 0.12 * Math.exp(-wq * 1.2), 300, 540, 820) : '') +
    NK.yusuf(lt, t, { x: 300, y: 1710, k: 0.95, fear: 0, pant: 0, run: false, dry: true, smile: lt >= WIN + 0.3, look: [6, -10], bag: false }) +
    NK.tim(lt, t, { x: 790, y: 1720, k: 0.95, mood: 'smirk', look: [-6, -10] });
};

const SCENES = [
  {
    dur: DUR,
    cap: ['Welches Monster kommt *heute?*', '*Chupacabra.*'],
    capT: [0.2, WIN + 0.15],
    shots: [{ at: 0, z: [1.0, 1.06], pan: [0, 0, 0, 0], svg: (lt, t) => scene(lt, t) }],
    fx: lt => NK.vignette(0.45) + (lt >= WIN && lt < WIN + 0.15 ? wash('#fff6d0', 0.45 * (1 - (lt - WIN) / 0.15)) : '') + (lt >= WIN ? wash('#ff2b2b', 0.05 * Math.exp(-(lt - WIN) * 2)) : ''),
    sfx: [
      ['wind', 0, DUR, 0.05], ['thud', PULL + 0.2, 0.35], ['tin', PULL + 0.2, 0.15],
      ...[0.65, 0.8, 0.95, 1.1, 1.25, 1.4, 1.55, 1.7, 1.85, 2.0, 2.15, 2.3, 2.45, 2.6, 2.8, 3.0, 3.2, 3.4].map(x => ['clocktick', x, 0.07]),
      ...STOPS.map(x => ['thud', x, 0.3]), ...STOPS.map(x => ['tin', x + 0.01, 0.12]),
      ['gdong', WIN + 0.02, 0.25], ['stinger', WIN, 1.5, 0.22], ['boom', WIN, 0.6], ['sparkle', WIN + 0.1, 0.15],
    ],
    shake: [[WIN, 0.35, 7]],
  },
];

histVideo({
  series: { label: 'HORROR-STORIES', part: 2 },
  rain: false, embers: false, noPill: true, captionStyle: 'toon', grade: 0.4,
  mix: { sfx: 0.95, vox: 0.8, music: 2.0, master: 0.95, duckMusic: 0.45 },
  voice: { pause: [0], firstWord: { 0: 0.2 } },
  music(at) {
    return [
      ['dread', 0, WIN + 0.3, { bpm: 96, arc: [[0, 0.4], [SPIN, 0.6], [WIN - 0.1, 0.95], [WIN + 0.2, 0.1]], hits: [[0, 0.4]], mix: {} }],
      ['mexdark', WIN, DUR - WIN, { vol: 0.6, intense: 0.9, arc: [[0, 1], [DUR - WIN, 0.8]], hits: [[0, 1]] }],
    ];
  },
  scenes: SCENES,
});
