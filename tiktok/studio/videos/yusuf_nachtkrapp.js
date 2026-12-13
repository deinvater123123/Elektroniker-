// „Yusuf und der Nachtkrapp“ – komplettes Video (Deutsch, ≈ 64 s), Drehbuch: tiktok/scripts/yusuf_nachtkrapp_drehbuch.md (14 Szenen).
// Grafik nur als SVG-Zeichnung durch Claude, ohne fal.ai: dunkler Comic-Anime-Stil wie Death Note (styles/toon_nk.js, toon_nk2.js)
// bis Sekunde 40, dann der Bruch (Neufassung 2026-12-13, Wunsch des Nutzers): dieselbe dunkle Sackgasse, nur minimal heller, der Nachtkrapp sieht unverändert aus,
// Yusuf ist ein Macher und besiegt ihn mit Ego-Fäusten (styles/toon_nk3.js), ernst, kein Boxring, nichts Komisches. Bildvibration: Standard (0,325).
// Ton: eigene finstere Jagdmusik (MUSIC.dread) bis 39,4 s, dann 0,6 s harte Stille, danach dread leise weiter und MUSIC.epic als Heldenmusik dahinter (Höhepunkt beim Schlussschlag), im Re-Hook wieder dread.
// Stimmen (ElevenLabs): Erzähler (Mike) bis 40 s und im Re-Hook, Yusuf (Elias, tiefer) ab 40 s. Die Szenenlängen entsprechen der Stimme (align_voice.py),
// die Zeiten in den Szenen sind Szenenzeiten in Sekunden. Abspann ohne Kanalname (Kanal für diese Videos noch offen).
const NK = TOON.nk, bump = NK.bump, rays = NK.rays;
const wash = (col, a) => `<rect width="1080" height="1920" fill="${col}" opacity="${a.toFixed(3)}"/>`;
const NEG = `<rect width="1080" height="1920" fill="#fff" style="mix-blend-mode:difference"/>`;
const BLACK = '<rect x="-400" y="-400" width="1900" height="2700" fill="#000"/>';
const hits = (a, b, dt) => { const r = []; for (let x = a; x < b - 1e-6; x += dt) r.push(+x.toFixed(3)); return r; };
const steps = (a, b, dt, v0, v1) => hits(a, b, dt).map((x, i, A) => ['step', x, +(v0 + (v1 - v0) * i / Math.max(1, A.length - 1)).toFixed(3)]);
const hearts = (list, v0, v1) => list.map((x, i) => ['heart', x, +(v0 + (v1 - v0) * i / Math.max(1, list.length - 1)).toFixed(3)]);
const E = (x, a, b) => clamp((x - a) / (b - a), 0, 1);

// ---------- helle Welt: Schläge, Rückstoß, Einschlagbilder ----------
// hits: [Zeit, 'L' | 'R', Stärke, Text]; holds: [[von, bis, Streckung]] = beide Fäuste packen zu
function hands(lt, H, holds = []) {
  let L = 0, R = 0;
  H.forEach(([tp, h]) => { const e = bump(lt - (tp - 0.08), 0.08, 0.17); if (h === 'L') L = Math.max(L, e); else R = Math.max(R, e); });
  holds.forEach(([a, b, am]) => { const e = am * E(lt, a, a + 0.12) * E(-lt, -b, -b + 0.12); L = Math.max(L, e); R = Math.max(R, e); });
  return { L, R };
}
function react(lt, H, holds = []) {
  let dx = 0, dy = 0, rot = 0, sx = 1, sy = 1, wob = 0;
  H.forEach(([tp, h, pw]) => {
    const q = lt - tp; if (q < 0) return; const dir = h === 'L' ? 1 : -1, e = Math.exp(-q * 8);
    dx += dir * pw * 46 * e * Math.cos(q * 26); rot += dir * pw * 6 * e * Math.cos(q * 22); dy += -pw * 16 * Math.abs(Math.sin(q * 20)) * e;
    sx *= 1 - 0.1 * pw * Math.exp(-q * 16); sy *= 1 + 0.1 * pw * Math.exp(-q * 16); wob = Math.max(wob, Math.exp(-q * 5));
  });
  holds.forEach(([a, b]) => { if (lt > a && lt < b) { dy -= 46 * E(lt, a, a + 0.15); wob = 1; dx += 14 * Math.sin(lt * 31); } });
  return { dx, dy, rot, sx, sy, wob };
}
const MON = (lt, t, r, extra) => NK.sillyRaven(lt, t, Object.assign({ x: 540 + r.dx, y: 930 + r.dy, k: 1.5, rot: r.rot, sx: r.sx, sy: r.sy, wob: r.wob, sack: 1 }, extra));
function impacts(lt, H) {
  let o = '';
  H.forEach(([tp, h, pw, txt]) => {
    const q = lt - tp; if (q < 0 || q > 0.6) return;
    if (pw >= 2 && q < 0.06) o += NEG;
    if (pw >= 2 && q > 0.04 && q < 0.4) o += rays(lt, 56, '#fff', 0.34 * (1 - q / 0.4), 300 + 60 * pw);
    if (txt) o += NK.pow(lt, tp, txt, h === 'L' ? 330 : 750, 560 + 40 * (txt.length % 3), { r: 150 + 36 * pw, rot: h === 'L' ? -10 : 9, seed: Math.round(tp * 10) });
  });
  return o;
}
const launch = q => q < 0 ? 0 : q < 0.4 ? -1700 * ease.out(q / 0.4) : q < 0.62 ? -1700 : q < 0.92 ? lerp(-1700, 0, ease.in((q - 0.62) / 0.3)) : 0;
const spin = q => q < 0 ? 0 : q < 0.62 ? 720 * ease.out(Math.min(1, q / 0.4)) : q < 0.92 ? 720 + 360 * ease.in((q - 0.62) / 0.3) : 0;

// ---------- Straße, Gasse, Dach ----------
const ALLEY = { X0: 2.4, walk: false, lampX: 2.0, lamps: [[-1, 6], [1, 10], [-1, 15], [1, 21], [-1, 28]], endZ: 46, endLit: false, vy: 930, F: 760 };
const roofRidge = (hh = 0) => `<path d="M -300 ${1000 + hh} L 1400 ${920 + hh} L 1400 2100 L -300 2100 Z" fill="#080a1c" stroke="#05040b" stroke-width="9" stroke-linejoin="round"/>` +
  `<path d="M -300 ${1000 + hh} L 1400 ${920 + hh}" stroke="#86a2ee" stroke-width="6" opacity="0.7" fill="none"/>` +
  [0, 1, 2, 3, 4, 5, 6].map(i => `<path d="M -300 ${1090 + i * 110 + hh} L 1400 ${1010 + i * 110 + hh}" stroke="#1c2553" stroke-width="4" opacity="0.8"/>`).join('') +
  `<path d="M 60 1010 L 60 800 L 250 800 L 250 990 Z" fill="#0d1233" stroke="#05040b" stroke-width="8" stroke-linejoin="round"/><path d="M 40 800 L 270 800" stroke="#86a2ee" stroke-width="6" opacity="0.6"/>` +
  `<path d="M -300 ${1000 + hh} L 1400 ${920 + hh} L 1400 2100 L -300 2100 Z" fill="url(#nkH1)" opacity="0.35"/>`;

// Schläge der Auflösung (Szenenzeit, Hand, Stärke, Lautmalerei); HD = Haltephasen (beide Fäuste packen zu)
const H10 = [[0.36, 'R', 1.3, ''], [0.72, 'L', 1.6, ''], [1.08, 'R', 3, '']];
const H11 = [[2.45, 'R', 2, ''], [2.7, 'L', 2.4, ''], [2.95, 'R', 2.6, ''], [3.25, 'L', 4, '']];
const HD11 = [[0.95, 2.4, 0.85]];

const SCENES = [
  { // 1 (0 – 5,03 s) Stakes: Yusuf rennt, über ihm der Nachtkrapp; bei 3,32 s Nahaufnahme mit Schlag
    dur: 5.034,
    cap: ['Yusuf rannte um sein *Leben.*', 'Hinter ihm: der *Nachtkrapp.*'],
    capT: [0.25, 2.43],
    shots: [
      { at: 0, z: [1.0, 1.14], pan: [0, 0, 0, 60],
        svg: (lt, t) => NK.street(lt, t, {
          front: NK.raven(lt, t, { x: 540 + 30 * Math.sin(lt * 1.7), y: 400, k: 0.98, flap: 1.35, eyes: 1, sack: true }) +
            NK.runner(lt, t, { x: 540, y: 1330, k: 2.15 }),
        }) },
      { at: 3.32, z: [1.4, 1.1], pan: [0, -40, 0, 20],
        svg: (lt, t) => NK.defs() + NK.sky(t, { mx: 760, my: 520, mr: 340 }) +
          NK.raven(lt, t, { x: 540, y: 900, k: 1.85, wing: 0.5, mouth: 0.3 + 0.7 * clamp(lt / 0.25, 0, 1), eyes: 1, sack: false }) },
    ],
    fx: lt => {
      let o = NK.vignette(0.55);
      if (lt >= 3.32 && lt < 3.39) o += NEG;                                                    // Schlag-Bild: Negativ
      if (lt >= 3.39 && lt < 3.97) o += rays(lt, 70, '#fff', 0.42 * (1 - (lt - 3.39) / 0.58), 560);
      if (lt >= 3.39 && lt < 3.67) o += wash('#ff1020', 0.3 * Math.exp(-(lt - 3.39) * 9));
      if (lt >= 3.39 && lt < 3.57) o += wash('#fff', 0.5 * Math.exp(-(lt - 3.39) * 18));
      return o;
    },
    sfx: [
      ['crickets', 0, 3.3, 0.08], ['wind', 0, 5.03, 0.09], ['pant', 0, 3.3, 0.1, 3.2], ['flaps', 0.05, 3.25, 0.22, 1.35],
      ...steps(0.2, 3.2, 0.345, 0.22, 0.28), ...hearts([0.35, 0.9, 1.4, 1.85, 2.25, 2.6, 2.92, 3.2], 0.5, 0.72),
      ['caw', 1.4, 0.3, 1.8], ['riser', 2.0, 1.3, 0.22], ['whoosh', 3.25, 0.35, 0.4],
      ['boom', 3.32, 0.62], ['stinger', 3.32, 1.7, 0.2], ['caws', 3.35, 2, 0.7, 1.6], ['roar', 3.37, 1.4, 0.3], ['thud', 3.32, 0.45],
      ...hearts([3.7, 4.05, 4.35, 4.62, 4.85], 0.6, 0.72), ['flaps', 3.65, 1.35, 0.2, 1.5],
    ],
    shake: [[3.32, 0.6, 12]],
  },
  { // 2 (5,03 – 9,66 s) Big Question: Yusuf mit Angstgesicht, Tasche mit Boxhandschuhen (gepflanzt), dann der Nachtkrapp holt auf
    dur: 4.629, trans: 'cut',
    cap: ['Noch *zweihundert* Meter bis zur Haustür.', 'Schafft er *es?*'],
    capT: [0.30, 2.39],
    shots: [
      { at: 0, z: [1.0, 1.1], pan: [0, 0, 0, 30],
        svg: (lt, t) => NK.street(lt, t, { vy: 760, mx: 220, my: 540, mr: 260, endZ: 60,
          front: NK.yusuf(lt, t, { x: 560, y: 690, k: 0.92, fear: 1, pant: 1, look: [-10, -6], red: 0.9 }) }) },
      { at: 2.35, z: [1.0, 1.35], pan: [0, 0, 0, 0],
        svg: (lt, t) => NK.street(lt, t, { endZ: 34, endLit: true, litRate: 0.5,
          front: NK.raven(lt, t, { x: 540, y: 470 + 20 * Math.sin(lt * 2) + 120 * E(lt, 0, 2.2), k: 1.05 + 0.5 * E(lt, 0, 2.2), flap: 1.5, eyes: 1, sack: false }) }) },
    ],
    fx: lt => NK.vignette(0.55) + (lt >= 2.35 && lt < 2.55 ? rays(lt, 40, '#fff', 0.16 * (1 - (lt - 2.35) / 0.2), 700) : ''),
    sfx: [
      ['wind', 0, 4.63, 0.09], ['pant', 0, 2.35, 0.16, 3.6], ...steps(0.0, 2.3, 0.34, 0.26, 0.3),
      ...hearts([0.1, 0.45, 0.8, 1.13, 1.45, 1.75, 2.05, 2.3], 0.7, 0.8),
      ['whoosh', 2.28, 0.3, 0.35], ['flaps', 2.35, 2.2, 0.34, 1.5], ['caw', 2.9, 0.4, 1.6], ['riser', 2.4, 2.1, 0.26],
      ...hearts([2.4, 2.7, 2.95, 3.17, 3.37, 3.55, 3.72, 3.88, 4.03, 4.17, 4.3, 4.42, 4.54], 0.8, 0.95),
    ],
    shake: [[2.35, 0.25, 6]],
  },
  { // 3 (9,66 – 16,42 s) Oma sagte immer …: Kirchturm, Uhr springt auf 00:01, Glockenschlag, Krähen fliegen auf, Nachtkrapp vor dem Mond, stürzt auf die Kamera zu
    dur: 6.76,
    cap: ['Oma sagte *immer:*', 'Wer nachts noch draußen ist,', 'den holt der *Nachtkrapp.*'],
    capT: [0.40, 1.71, 3.39],
    shots: [
      { at: 0, z: [1.0, 1.1], pan: [0, 30, 0, -40],
        svg: (lt, t) => {
          const q = E(lt, 2.6, 3.95), e = (1 - q) * (1 - q);
          return NK.tower(lt, t, { tick: 1.0, bell: 1.75,
            behind: NK.raven(lt, t, { x: 820 + 900 * e, y: 400 - 60 * e, k: 0.55 + 0.45 * q, flap: 1.6, eyes: E(lt, 3.4, 3.95), sack: false }) });
        } },
      { at: 4.5, z: [1.0, 1.15], pan: [0, 0, 0, 20],
        svg: (lt, t) => NK.defs() + NK.sky(t, { mx: 760, my: 520, mr: 340 }) +
          NK.raven(lt, t, { x: 540, y: 760 + 160 * E(lt, 0, 2.2), k: 1.3 + 1.4 * E(lt, 0, 2.25), flap: 1.9, eyes: 1, mouth: 0.6 * E(lt, 0.9, 2.0), sack: false }) },
    ],
    fx: lt => NK.vignette(0.6) + (lt >= 3.95 && lt < 4.1 ? wash('#ff1020', 0.2 * (1 - (lt - 3.95) / 0.15)) : '') + (lt >= 4.5 && lt < 4.75 ? rays(lt, 46, '#fff', 0.22 * (1 - (lt - 4.5) / 0.25), 640) : ''),
    sfx: [
      ['wind', 0, 6.76, 0.08], ['crickets', 0, 1.7, 0.05],
      ['clocktick', 1.0, 0.5],
      ['churchbell', 1.75, 0.75, 98, 5.5], ['thud', 1.75, 0.35],
      ['crows', 1.85, 1.6, 0.5],
      ['riser', 2.3, 1.7, 0.22], ['flaps', 2.9, 1.5, 0.3, 1.6],
      ['boom', 3.95, 0.6], ['stinger', 3.95, 1.5, 0.22], ['caws', 3.98, 2, 0.7, 1.7], ['roar', 4.0, 1.2, 0.28],
      ['whoosh', 4.45, 0.4, 0.4], ['flaps', 4.5, 2.2, 0.34, 1.8], ...hearts([4.6, 4.95, 5.25, 5.5, 5.72, 5.92, 6.1, 6.27, 6.43, 6.58], 0.7, 0.9),
    ],
    shake: [[1.75, 0.5, 6], [3.95, 0.55, 11], [4.5, 0.3, 7]],
  },
  { // 4 (16,42 – 21,77 s) Mini-Schleife „Was raschelt?“: Yusuf blickt zur Hecke, rote Augen im Laub, Federn fallen, riesiger Schatten fliegt über die Straße
    dur: 5.343, trans: 'cut',
    cap: ['Etwas raschelte in der Hecke.', 'Dann fielen *Federn.*'],
    capT: [0.45, 2.13],
    shots: [
      { at: 0, z: [1.0, 1.12], pan: [0, 0, -10, 0],
        svg: (lt, t) => NK.street(lt, t, { vy: 800, mx: 860, my: 480, mr: 250, endZ: 50,
          front: NK.yusuf(lt, t, { x: 540, y: 760, k: 1.05, fear: 0.8, pant: 1, run: false, look: [-24, 2] }) }) },
      { at: 1.25, z: [1.0, 1.15], pan: [0, 0, -30, 10],
        svg: (lt, t) => NK.hedge(lt, t, { rustle: 1, eyes: [{ x: 350, y: 920, d: 96, r: 18, at: 0.35 }, { x: 770, y: 1000, d: 72, r: 14, at: 0.62 }] }) +
          NK.feathers(lt - 0.8, t, { n: 6, t0: 0, k: 1.2, seed: 2 }) },
      { at: 3.0, z: [1.0, 1.1], pan: [0, 0, 0, 0],
        svg: (lt, t) => NK.street(lt, t, { vy: 980, flicker: true, mx: 300, my: 470, mr: 280, litRate: 0.1,
          front: NK.raven(lt, t, { x: 3200 - 5400 * E(lt, 0.9, 2.1), y: 330, k: 2.3, flap: 1.4, eyes: 1, sack: false, rim: 0.6 }) + NK.feathers(lt + 1.0, t, { n: 10, t0: 0, k: 1.5, seed: 3 }) }) },
    ],
    fx: lt => NK.vignette(0.58) + (lt >= 3.9 && lt < 4.15 ? wash('#000', 0.45 * bump(lt - 3.9, 0.08, 0.17)) : ''),
    sfx: [
      ['wind', 0, 5.34, 0.08], ['crickets', 0, 1.25, 0.05], ['pant', 0, 1.25, 0.14, 3.4], ...hearts([0.05, 0.35, 0.62, 0.88, 1.12], 0.7, 0.8),
      ['rustle', 1.3, 1.5, 0.22], ['stinger', 1.6, 1.2, 0.16], ['caw', 2.3, 0.25, 2.0],
      ['flaps', 3.0, 0.8, 0.18, 1.4], ['whoosh', 3.85, 0.5, 0.4], ['flaps', 3.9, 1.4, 0.38, 1.6], ['roar', 3.9, 1.0, 0.2],
      ...hearts([1.5, 1.8, 2.1, 2.4, 2.7, 3.0, 3.3, 3.6, 3.9, 4.2, 4.5, 4.8, 5.1], 0.7, 0.9),
    ],
    shake: [[1.6, 0.3, 5], [3.9, 0.4, 6]],
  },
  { // 5 (21,77 – 28,91 s) Mini-Schleife „Wohin?“: Abkürzung durch die Gasse, der Nachtkrapp wartet auf dem Dach, stürzt herab
    dur: 7.148, trans: 'cut',
    cap: ['Er bog in eine Gasse ab.', 'Eine Abkürzung.', 'Doch der Nachtkrapp *wartete* schon.'],
    capT: [0.45, 1.91, 3.09],
    shots: [
      { at: 0, z: [1.0, 1.2], pan: [0, 0, 0, 20],
        svg: (lt, t) => { const q = E(lt, 0, 3.0); return NK.street(lt, t, Object.assign({}, ALLEY, { front: NK.runner(lt, t, { x: 540 + 30 * Math.sin(lt * 1.3), y: lerp(1020, 1340, q), k: lerp(0.9, 2.3, q) }) })); } },
      { at: 3.05, z: [1.0, 1.35], pan: [0, 0, -70, -60],
        svg: (lt, t) => NK.defs() + NK.sky(t, { mx: 700, my: 560, mr: 330 }) +
          NK.raven(lt, t, { x: 700, y: 722, k: 0.82, wing: -1, eyes: E(lt, 0.98, 1.1), sack: false }) + roofRidge() },
      { at: 5.65, z: [1.0, 1.12], pan: [0, 0, 0, 0],
        svg: (lt, t) => NK.defs() + NK.sky(t, { mx: 700, my: 560, mr: 330 }) + roofRidge(80 * E(lt, 0, 0.6)) +
          NK.raven(lt, t, { x: lerp(700, 540, E(lt, 0, 1.4)), y: lerp(722, 960, ease.in(E(lt, 0, 1.4))), k: lerp(0.82, 2.2, ease.in(E(lt, 0, 1.4))), flap: 1.9, eyes: 1, mouth: 0.6 * E(lt, 0.4, 1.2), sack: false }) },
    ],
    fx: lt => NK.vignette(0.58) + (lt >= 5.65 && lt < 5.85 ? rays(lt, 40, '#fff', 0.15 * (1 - (lt - 5.65) / 0.2), 700) : '') + (lt >= 6.4 && lt < 6.55 ? wash('#fff', 0.3 * (1 - (lt - 6.4) / 0.15)) : ''),
    sfx: [
      ['wind', 0, 7.15, 0.07], ['pant', 0, 3.0, 0.14, 3.4], ...steps(0.3, 3.0, 0.33, 0.24, 0.3), ['drip', 1.0, 0.18], ['drip', 2.3, 0.14, 1500],
      ...hearts([0.1, 0.6, 1.1, 1.55, 2.0, 2.4, 2.75, 3.1], 0.6, 0.75),
      ['riser', 3.2, 2.4, 0.22], ['thud', 4.03, 0.3], ['stinger', 4.03, 1.3, 0.16], ['caw', 4.1, 0.4, 2.0],
      ...hearts([3.5, 3.95, 4.4, 4.8, 5.15, 5.45], 0.7, 0.85),
      ['whoosh', 5.55, 0.4, 0.4], ['flaps', 5.6, 1.1, 0.4, 1.9], ['roar', 5.7, 1.2, 0.24],
      ['boom', 6.4, 0.5], ['thud', 6.4, 0.6], ['scratch', 6.45, 0.2, 6], ['crash', 6.4, 0.18],
    ],
    shake: [[5.65, 0.2, 5], [6.4, 0.5, 11]],
  },
  { // 6 (28,91 – 34,61 s) Mini-Schleife „Und jetzt?“: Sackgasse, Tasche fällt, Handschuhe blitzen, der Schatten wächst
    dur: 5.691, trans: 'cut',
    cap: ['Sackgasse.', 'Kein *Ausweg.*', 'Sein Atem im Nacken.'],
    capT: [0.50, 1.47, 2.63],
    shots: [
      { at: 0, z: [1.0, 1.1], pan: [0, 0, 0, 0],
        svg: (lt, t) => NK.deadend(lt, t, { flicker: true, front: NK.yusuf(lt, t, { x: 540, y: 920, k: 0.9, fear: 1, pant: 1, bag: false, run: false, red: 0.3 }) +
          NK.bag(lt, t, { x: 700, y: 1560, k: 0.9, fall: 1.5, ground: 1760 }) + NK.glint(640, 1735, 100, (lt - 1.78) / 0.45) }) },
      { at: 2.55, z: [1.0, 1.2], pan: [0, 0, 0, -20],
        svg: (lt, t) => NK.deadend(lt, t, { lamp: 0.6 - 0.3 * E(lt, 0, 2.5), flicker: true, front: NK.wingShadow(lt, t, { a: E(lt, 0, 2.6), y: 560 }) +
          NK.yusuf(lt, t, { x: 540, y: 1040, k: 1.5, fear: 1, pant: 1, bag: false, run: false, red: 1 }) }) },
    ],
    fx: lt => NK.vignette(0.6) + (lt >= 2.55 ? wash('#ff1020', 0.05 + 0.05 * Math.sin(lt * 9)) : ''),
    sfx: [
      ['wind', 0, 5.69, 0.07], ['pant', 0, 5.69, 0.2, 3.4],
      ...hearts(hits(0.2, 5.5, 0.22), 0.6, 0.95),
      ['thud', 1.5, 0.35], ['clunk', 1.62, 0.3], ['sparkle', 1.78, 0.12],
      ['roar', 2.6, 2.8, 0.22], ['riser', 2.6, 3.0, 0.26], ['hiss', 2.6, 2.6, 0.07], ['flaps', 3.0, 2.5, 0.16, 1.0],
    ],
    shake: [[1.5, 0.2, 6]],
  },
  { // 7 (34,61 – 39,40 s) Höhepunkt: Schnabel öffnet sich, Yusufs Augen mit roter Spiegelung, Lider zu, der Schnabel rast auf die Kamera zu; harter Schnitt auf Schwarz
    dur: 4.795, trans: 'cut',
    cap: ['Der Schnabel öffnete sich.', 'Yusuf schloss die Augen.', 'Und *dann…*'],
    capT: [0.40, 2.18, 3.78],
    shots: [
      { at: 0, z: [1.0, 1.15], pan: [0, 0, 0, 0],
        svg: (lt, t) => NK.defs() + NK.sky(t, { mx: 540, my: 360, mr: 300 }) +
          NK.raven(lt, t, { x: 540, y: 1000, k: 3.3 + 0.5 * E(lt, 0, 2.1), wing: 0.3, mouth: E(lt, 0.35, 1.85), eyes: 1, sack: false }) },
      { at: 2.15, z: [1.0, 1.12], pan: [0, 0, 0, 0],
        svg: (lt, t) => NK.eyeClose(lt, t, { shut: E(lt, 0.42, 0.64), red: 1 }) },
      { at: 3.7, z: [1.0, 1.0], pan: [0, 0, 0, 0],
        svg: (lt, t) => NK.defs() + NK.sky(t, { mx: 540, my: 360, mr: 300 }) +
          NK.raven(lt, t, { x: 540, y: 1000, k: 3.8 + 8 * Math.pow(E(lt, 0, 1.0), 2.2), wing: 0.3, mouth: 1, eyes: 1, sack: false }) },
    ],
    fx: lt => NK.vignette(0.62) + (lt >= 2.15 && lt < 3.7 ? wash('#ff1020', 0.06 + 0.05 * Math.sin(lt * 14)) : '') + (lt >= 3.7 ? rays(lt, 60, '#fff', 0.2 * E(lt, 3.7, 4.5), 500) : ''),
    sfx: [
      ['wind', 0, 4.79, 0.06], ...hearts(hits(0.1, 4.7, 0.2), 0.75, 1.0),
      ['riser', 0.2, 4.5, 0.3], ['roar', 0.8, 2.4, 0.3], ['hiss', 0.4, 1.6, 0.08],
      ['stinger', 3.7, 0.9, 0.22], ['boom', 3.72, 0.7], ['caws', 3.75, 2, 0.8, 2.2],
    ],
    shake: [[0.4, 0.5, 5], [3.7, 1.0, 9]],
  },
  { // 8 (39,40 – 40,00 s) Bruch: Schwarz, völlige Stille (harte Stille per cfg.mute)
    dur: 0.6, trans: 'cut', cap: [], capT: [],
    shots: [{ at: 0, z: [1, 1], svg: () => BLACK }],
    fx: () => '', sfx: [],
  },
  { // 9 (40,0 – 44,81 s) Bruch (Ego, dieselbe Sackgasse, minimal heller): Der Nachtkrapp stürzt heran, Yusuf bleibt stehen („Digga, der kann mir gar nichts. Ich box schon seit zwei Jahren.“), bei „zwei“ klatschen die Fäuste zusammen, der Nachtkrapp zuckt zurück
    dur: 4.81, trans: 'cut',
    cap: ['Digga, der kann *mir gar nichts.*', 'Ich box schon seit *zwei Jahren.*'],
    capT: [0.45, 2.53],
    shots: [
      { at: 0, z: [1.06, 1.0], pan: [0, 0, 0, 0],
        svg: (lt, t) => {
          const dive = ease.in(E(lt, 2.3, 3.3)), after = ease.out(E(lt, 3.3, 3.9)), q = lt - 3.3;
          const k = lt < 3.3 ? 1.35 + 0.15 * E(lt, 0, 1.0) + 0.55 * dive : lerp(2.05, 1.55, after);
          const y = lt < 3.3 ? 880 + 40 * E(lt, 0, 1.0) + 90 * dive : lerp(1010, 900, after);
          const mouth = lt < 3.3 ? 0.25 + 0.3 * E(lt, 0.3, 1.2) + 0.45 * E(lt, 2.3, 3.2) + 0.08 * Math.sin(lt * 9) : lerp(0.9, 0.2, E(lt, 3.3, 3.8));
          const eyes = lt < 3.3 ? 1 : 0.3 + 0.7 * E(lt, 3.45, 3.8);
          const rot = lt < 3.3 ? 2 * Math.sin(lt * 1.3) : 6 * Math.sin(q * 22) * Math.exp(-q * 5);
          const bm = ease.out(E(lt, 3.0, 3.3)) * (1 - E(lt, 4.15, 4.55));
          return NK.deadend(lt, t, { lamp: 1.12, flicker: lt >= 3.3 && lt < 3.55 }) +
            NK.raven(lt, t, { x: 540 + 22 * Math.sin(lt * 1.6), y, k, flap: 1.3, eyes, mouth, rot, sack: false }) +
            (lt >= 3.3 ? NK.feathers(lt - 3.3, t, { n: 7, t0: 0, k: 1.0, seed: 7 }) : '') +
            NK.gloves(lt, t, { bump: bm, bumpY: 1010, L: 0.12 * E(lt, 0.8, 1.6), R: 0.12 * E(lt, 0.8, 1.6) });
        } },
    ],
    fx: lt => NK.vignette(0.5) + wash('#cfe0ff', 0.4 * Math.exp(-lt * 9)) + wash('#9db6ff', 0.045 + 0.02 * E(lt, 0, 1.5)) +
      (lt >= 3.3 && lt < 3.4 ? wash('#fff', 0.25 * (1 - (lt - 3.3) / 0.1)) : '') + (lt >= 3.3 && lt < 3.7 ? rays(lt, 46, '#fff', 0.2 * (1 - (lt - 3.3) / 0.4), 380) : ''),
    sfx: [
      ['wind', 0, 4.81, 0.06], ['flaps', 0, 3.3, 0.24, 1.3], ['roar', 0.5, 2.6, 0.2], ['riser', 2.0, 1.3, 0.2],
      ...hearts([0.25, 0.8, 1.35, 1.85, 2.3, 2.7, 3.05], 0.55, 0.85),
      ['whoosh', 3.12, 0.25, 0.3], ['smack', 3.3, 0.5], ['thud', 3.3, 0.45], ['caw', 3.42, 0.3, 1.5], ['flaps', 3.4, 1.4, 0.18, 1.0],
      ...hearts([3.6, 4.1, 4.6], 0.5, 0.4),
    ],
    shake: [[3.3, 0.4, 9]],
  },
  { // 10 (44,81 – 47,25 s) „Ich hau den weg!“ – drei Schläge, der Nachtkrapp fliegt nach hinten gegen die Wand und rutscht zu Boden
    dur: 2.44, trans: 'cut',
    cap: ['Ich hau den *weg!*'],
    capT: [0.15],
    shots: [
      { at: 0, z: [1.0, 1.06], pan: [0, 0, 0, 0],
        svg: (lt, t) => {
          const r = react(lt, H10), h = hands(lt, H10), q = lt - 1.08, gone = q >= 0, p = ease.out(E(q, 0, 0.5)), s = ease.in(E(q, 0.5, 1.2));
          const dk = H10.reduce((a, [tp, , pw]) => a - (lt >= tp && !gone ? 0.04 * pw * Math.exp(-(lt - tp) * 7) : 0), 0);
          const x = gone ? 540 + 150 * p : 540 + r.dx, y = gone ? lerp(900, 740, p) + 600 * s : 900 + r.dy, k = gone ? lerp(1.55, 0.78, p) + 0.07 * s : 1.55 + dk;
          const rot = gone ? lerp(0, 60, p) + 20 * s : r.rot;
          const eyes = gone && q > 0.5 ? 0.55 + 0.25 * Math.sin(lt * 30) : 1, wing = gone ? lerp(0.4, -0.9, E(q, 0, 0.6)) : undefined;
          return NK.deadend(lt, t, { lamp: 1.12, flicker: lt > 1.55 && lt < 1.75 }) +
            NK.raven(lt, t, { x, y, k, rot, flap: 1.3, wing, eyes, mouth: gone ? (q < 0.5 ? 0.8 : 0.2) : 0.5, sack: false }) +
            (gone ? NK.feathers(lt - 1.08, t, { n: 9, t0: 0, k: 1.1, seed: 11 }) : '') + NK.gloves(lt, t, { L: h.L, R: h.R });
        } },
    ],
    fx: lt => NK.vignette(0.5) + wash('#9db6ff', 0.065) + impacts(lt, H10) + (lt >= 1.58 && lt < 1.7 ? wash('#fff', 0.3 * (1 - (lt - 1.58) / 0.12)) : ''),
    sfx: [
      ['whoosh', 0.27, 0.3, 0.25], ['whoosh', 0.63, 0.3, 0.3], ['whoosh', 0.98, 0.3, 0.35],
      ['punch', 0.36, 0.5, 1], ['punch', 0.72, 0.6, 1.3], ['punch', 1.08, 0.95, 2.4], ['smack', 0.38, 0.3], ['smack', 0.74, 0.3], ['smack', 1.1, 0.4],
      ['caw', 1.15, 0.4, 1.7], ['whoosh', 1.15, 0.5, 0.4], ['thud', 1.58, 0.7], ['crash', 1.58, 0.15], ['thud', 2.2, 0.35],
    ],
    shake: [[0.36, 0.15, 5], [0.72, 0.15, 6], [1.08, 0.5, 15], [1.58, 0.35, 10]],
  },
  { // 11 (47,25 – 51,72 s) „Ich bin doch ein Akh und das ist ein Gundi.“ – der Nachtkrapp rappelt sich auf, Yusuf packt zu, Schlaghagel, Schlussschlag bei „Gundi“, die roten Augen erlöschen
    dur: 4.47, trans: 'cut',
    cap: ['Ich bin doch ein *Akh*', 'und das ist ein *Gundi.*'],
    capT: [0.15, 1.43],
    shots: [
      { at: 0, z: [1.0, 1.08], pan: [0, 0, 0, 0],
        svg: (lt, t) => {
          const r = react(lt, H11, HD11), h = hands(lt, H11, HD11), up = E(lt, 0.2, 0.95), sm = up * up * (3 - 2 * up), q = lt - 3.25, ko = lt >= 3.25;
          const hold = lt >= 0.95 && lt < 2.45, fall = ease.in(E(q, 0.35, 0.9)), flight = ease.out(E(q, 0, 0.45));
          const dk = H11.reduce((a, [tp, , pw]) => a - (lt >= tp && !ko ? 0.05 * pw * Math.exp(-(lt - tp) * 7) : 0), 0);
          let x = 540 + (ko ? 0 : r.dx), y = ko ? lerp(1000, 1150, flight) + 230 * fall : (lt < 0.95 ? lerp(1330, 1000, sm) : 1000 + r.dy);
          let k = ko ? lerp(1.5, 1.2, flight) : (lt < 0.95 ? lerp(0.88, 1.5, sm) : 1.5 + dk);
          let rot = ko ? lerp(0, 40, flight) + 45 * fall : (lt < 0.95 ? lerp(70, 0, sm) : r.rot + (hold ? 7 * Math.sin(lt * 17) : 0));
          const wing = ko ? lerp(0.5, -0.9, E(q, 0, 0.4)) : (lt < 0.95 ? lerp(-0.9, 0.5, sm) : 0.5 + 0.5 * Math.sin((lt - 0.95) * 20));
          const eyes = ko ? Math.max(0, 1 - E(q, 0.05, 0.5)) * (0.7 + 0.3 * Math.sin(lt * 36)) : (lt < 0.4 ? 0.6 : 1);
          const mouth = ko ? lerp(0.6, 0, E(q, 0, 0.4)) : (hold ? 0.5 + 0.3 * Math.sin(lt * 11) : 0.55);
          return NK.deadend(lt, t, { lamp: 1.15, flicker: ko && lt < 3.5 }) + NK.raven(lt, t, { x, y, k, rot, wing, eyes, mouth, sack: false }) +
            (lt >= 2.95 && lt < 3.4 ? NK.feathers(lt - 2.95, t, { n: 8, t0: 0, k: 1.2, seed: 5 }) : '') +
            NK.gloves(lt, t, { L: h.L, R: h.R, guard: lt > 3.9 ? 0.6 : 1 });
        } },
    ],
    fx: lt => NK.vignette(0.5) + wash('#9db6ff', 0.07 + 0.03 * E(lt, 2.4, 4.0)) + impacts(lt, H11),
    sfx: [
      ['wind', 0, 4.47, 0.06], ['flaps', 0.25, 0.75, 0.2, 0.9], ['roar', 0.6, 0.9, 0.22],
      ['thud', 0.95, 0.5], ['smack', 0.97, 0.35], ['flaps', 1.0, 1.5, 0.3, 3.0], ['caws', 1.0, 1.4, 0.6, 1.6],
      ['whoosh', 2.35, 0.3, 0.3], ['whoosh', 2.6, 0.3, 0.35], ['whoosh', 2.85, 0.3, 0.35], ['whoosh', 3.15, 0.3, 0.45],
      ['punch', 2.45, 0.7, 1.5], ['punch', 2.7, 0.8, 1.8], ['punch', 2.95, 0.9, 2.0], ['smack', 2.47, 0.3], ['smack', 2.72, 0.35], ['smack', 2.97, 0.35],
      ['punch', 3.25, 1.0, 2.6], ['smack', 3.27, 0.4], ['boom', 3.25, 0.7], ['caw', 3.35, 0.5, 0.9], ['thud', 3.9, 0.6],
      ...hearts([0.3, 0.9, 1.5, 2.1], 0.6, 0.8), ...hearts([3.7, 4.2], 0.4, 0.35),
    ],
    shake: [[0.95, 0.3, 7], [2.45, 0.2, 8], [2.7, 0.25, 10], [2.95, 0.3, 11], [3.25, 0.7, 18], [3.9, 0.3, 8]],
  },
  { // 12 (51,72 – 55,21 s) Antwort auf die große Frage: Yusuf an der Haustür (dieselbe Nacht, Mond), Schlüssel, Tür geht auf
    dur: 3.49, trans: 'cut',
    cap: ['Zweihundert Meter.', '*Geschafft.*'],
    capT: [0.35, 1.95],
    shots: [
      { at: 0, z: [1.0, 1.08], pan: [0, 0, 0, 0],
        svg: (lt, t) => NK.doorNight(lt, t, { open: E(lt, 2.2, 2.7), keys: 0.75,
          front: NK.yusuf(lt, t, { x: 905, y: 1090, k: 0.62, fear: 0, pant: 0.25, run: false, smile: true, look: [-12, 4], bag: true }) }) },
    ],
    fx: lt => (lt >= 1.95 && lt < 2.1 ? wash('#fff', 0.35 * (1 - (lt - 1.95) / 0.15)) : ''),
    sfx: [['crickets', 0, 3.49, 0.05], ['keys', 0.75, 0.22, 1.2], ['sparkle', 1.95, 0.1], ['door', 2.2, 0.45]],
    shake: [],
  },
  { // 13 (55,21 – 57,99 s) Re-Hook: wieder dunkel, ein Schatten schiebt sich vor den Mond, zwei viel größere rote Augen auf dem Dach
    dur: 2.78, trans: 'cut',
    cap: ['Doch auf dem Dach saß schon der *Nächste.*'],
    capT: [0.2],
    shots: [
      { at: 0, z: [1.0, 1.12], pan: [0, 0, 0, -20],
        svg: (lt, t) => NK.giantEyes(lt, t, { open: E(lt, 1.3, 1.52), k: 0.92 + 0.06 * E(lt, 0, 2.7),
          front: `<path d="M -300 1760 L 300 1620 L 640 1700 L 1400 1580 L 1400 2100 L -300 2100 Z" fill="#05040b" stroke="#05040b" stroke-width="8"/><path d="M -300 1760 L 300 1620 L 640 1700 L 1400 1580" stroke="#86a2ee" stroke-width="5" opacity="0.5" fill="none"/>` }) },
    ],
    fx: lt => NK.vignette(0.65) + (lt >= 1.72 && lt < 1.9 ? wash('#ff1020', 0.22 * (1 - (lt - 1.72) / 0.18)) : '') + (lt >= 1.72 && lt < 2.0 ? rays(lt, 50, '#fff', 0.15 * (1 - (lt - 1.72) / 0.28), 560) : ''),
    sfx: [
      ['wind', 0, 2.78, 0.1], ...hearts([0.3, 0.75, 1.15, 1.5], 0.6, 0.8),
      ['stinger', 1.72, 1.5, 0.26], ['boom', 1.72, 0.7], ['roar', 1.75, 1.4, 0.3], ['caws', 1.78, 2, 0.8, 2.4],
    ],
    shake: [[1.72, 0.6, 10]],
  },
  { // 14 (57,99 – 61,80 s) Abspann: Schwarz, zwei rote Augen blinzeln langsam, Herzschlag; „Folge mir für Folge zwei.“
    dur: 3.81, trans: 'cut',
    cap: ['Folge mir für Folge *zwei.*'],
    capT: [0.4],
    shots: [{ at: 0, z: [1.0, 1.04], pan: [0, 0, 0, 0], svg: (lt, t) => BLACK + NK.defs() + NK.eyes(540, 820, 360, 50, E(lt, 0, 0.4), ((lt * 0.55) % 1) > 0.88 ? 0.12 : 1) }],
    fx: () => NK.vignette(0.5),
    sfx: [['wind', 0, 3.88, 0.06], ...hearts([0.3, 1.1, 1.9, 2.7], 0.5, 0.45)],
    shake: [],
  },
];

histVideo({
  rain: false, embers: false, noPill: true, captionStyle: 'toon', grade: 0.4,
  mix: { sfx: 0.8, vox: 0.8, music: 2.4, master: 0.95, duckMusic: 0.45 },   // Musik etwa 1 LU über den Effekten (Vorschau: Musik allein −14,4, Effekte allein −15,7 LUFS)
  // Stimmen: Erzähler bis 40 s, Yusuf ab 40 s; Szene 8 (Index 7) ist stumm und fest verankert (39,4 s), Szene 9 beginnt bei 40,0 s
  voice: {
    pause: [0.35, 0.8, 1.3, 1.3, 1.5, 1.0, 0.2, 0, 0, 0, 0, 0, 0, 0],
    firstWord: { 0: 0.25, 1: 0.3, 2: 0.4, 3: 0.45, 4: 0.45, 5: 0.5, 6: 0.4, 8: 0.45, 9: 0.15, 10: 0.15, 11: 0.35, 12: 0.2, 13: 0.4 },
    anchors: { 7: 39.4 },
    tail: { 8: 0.6, 9: 0.85, 10: 1.2, 11: 0.5, 12: 0.3 },
  },
  mute: at => [[at(7), at(8)]],     // 0,6 s völlige Stille vor dem Bruch
  music(at) {
    const a = i => at(i), T1 = a(8), R1 = 3.32, P2 = a(1) + 2.35, BELL = a(2) + 1.75, REV = a(2) + 3.95, R5 = a(4) + 4.03, F5 = a(4) + 5.65, L5 = a(4) + 6.4, D6 = a(5) + 1.5, S6 = a(5) + 2.55, B7 = a(6) + 3.7;
    const CLAP = a(8) + 3.3, WALL = a(9) + 1.58, KO = a(10) + 3.25, EE = a(11) + 3.2, r = x => +(x - T1).toFixed(3);   // r(): Zeit relativ zum Beginn der Heldenmusik
    return [
      // Grusel: unverändert bis 40 s, danach leise weiter unter der Heldenmusik und beim Schlussschlag abgeschnitten
      ['dread', 0, KO + 0.25 - 0, {
        bpm: 96,
        arc: [[0, 0.55], [R1 - 0.05, 0.62], [R1, 0.92], [a(1) - 0.05, 0.8], [a(1), 0.62], [P2 - 0.05, 0.72], [P2, 0.82], [a(2) - 0.12, 0.96], [a(2) - 0.03, 0.1], [BELL - 0.45, 0.15], [BELL, 0.6],
          [REV - 0.05, 0.8], [REV, 1], [a(3) - 0.02, 0.9], [a(3), 0.7], [a(3) + 1.6, 0.78], [a(3) + 2.2, 0.82], [a(4), 0.62], [a(4) + 3.0, 0.68], [R5 - 0.05, 0.7], [R5, 0.92], [F5, 0.92], [L5, 1],
          [a(5), 0.85], [S6, 0.92], [a(6), 0.96], [B7, 1], [a(7) - 0.02, 1], [a(7) + 0.05, 0.3], [CLAP, 0.34], [WALL, 0.4], [KO - 0.05, 0.42], [KO + 0.2, 0.1]],
        sync: [R1, a(1), P2, BELL + 0.05, REV, a(3), R5, L5, a(5), a(6), B7],
        hits: [[0, 0.5], [R1, 1], [a(1), 0.5], [P2, 0.5], [BELL, 0.45], [REV, 1], [a(3), 0.4], [a(3) + 1.6, 0.5], [R5, 0.7], [F5, 0.6], [L5, 0.9], [a(5), 0.6], [S6, 0.6], [a(6), 0.7], [B7, 1]],
        shepard: [[P2, a(2) - 0.12], [BELL + 0.1, REV + 0.1], [a(4) + 3.2, L5], [S6, a(7) - 0.05]],
        gaps: [[a(2) - 0.03, a(2) + 1.3]],
        mix: {},
      }],
      // Heldenmusik hinter dem Grusel: wächst ab dem Bruch, Höhepunkt beim Schlussschlag (KO) auf einem Taktanfang, danach warme Auflösung in Dur an der Haustür
      ['epic', T1, EE - T1, {
        bpm: 96, vol: 0.85,
        arc: [[0, 0.08], [r(T1 + 2.0), 0.2], [r(CLAP - 0.05), 0.28], [r(CLAP), 0.5], [r(a(9)), 0.4], [r(a(9) + 1.0), 0.55], [r(a(9) + 1.1), 0.8], [r(a(10)), 0.55],
          [r(a(10) + 0.9), 0.7], [r(a(10) + 2.4), 0.85], [r(KO - 0.05), 0.95], [r(KO), 1], [r(KO + 1.2), 0.6], [EE - T1, 0.4]],
        hits: [[r(CLAP), 0.5], [r(a(9) + 1.08), 0.8], [r(a(10) + 0.95), 0.5], [r(a(10) + 2.7), 0.6], [r(KO), 1]],
        sync: [r(KO)],
        ending: 'major', endLen: +(EE - KO - 0.25).toFixed(2), mix: {},
      }],
      ['dread', a(12), a(13) - a(12), { bpm: 96, arc: [[0, 0.3], [1.5, 0.45], [1.7, 1], [2.78, 1]], hits: [[1.72, 1]], mix: {} }],
    ];
  },
  scenes: SCENES,
});
