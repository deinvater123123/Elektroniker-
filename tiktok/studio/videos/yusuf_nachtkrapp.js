// „Yusuf und der Nachtkrapp“ – komplettes Video (Deutsch, ≈ 68 s), Drehbuch: tiktok/scripts/yusuf_nachtkrapp_drehbuch.md (15 Szenen).
// Grafik nur als SVG-Zeichnung durch Claude, ohne fal.ai: dunkler Comic-Anime-Stil wie Death Note (styles/toon_nk.js, toon_nk2.js)
// bis Sekunde 40, dann der Bruch (zweite Neufassung 2026-12-13, Wunsch des Nutzers): dieselbe dunkle Sackgasse, nur minimal heller, der Nachtkrapp sieht unverändert aus,
// der Held heißt jetzt „Akh Ahmed“ und ist ein Macher: er besiegt ihn in der **dritten Person** (Blick über seine Schulter, styles/toon_nk8.js, kein Ego-Blick mehr), ernst, kein Boxring, nichts Komisches. Bildvibration: Standard (0,325).
// Ton: eigene finstere Jagdmusik (MUSIC.dread) bis 39,4 s, dann 0,6 s harte Stille, danach dread leise weiter und MUSIC.epic als Heldenmusik dahinter (Höhepunkt beim Schlussschlag), im Re-Hook wieder dread.
// Stimmen (ElevenLabs): Erzähler (Mike) im ganzen Video, **ab 40 s in der dritten Person (er/sie)**, dazu Yusufs Zeilen mit der tieferen Stimme (Elias); Szenenlängen und Untertitelzeiten stammen aus der Ausrichtung (align_voice.py),
// die Zeiten in den Szenen sind Szenenzeiten in Sekunden, die Zeiten der dritten Person stehen in T. Abspann ohne Kanalname (Kanal für diese Videos noch offen).
const NK = TOON.nk, bump = NK.bump, rays = NK.rays, MX = NK.mx;
// Tim Gioh (Partner von Akh Ahmed, „wie Batman und Robin“, Wunsch des Nutzers 2026-12-14): von Anfang an dabei, im Nahbild rechts hinter Akh Ahmed, in den Weitaufnahmen als zweiter Läufer
const TIMHAIR = '#4a3426';
const timB = (lt, t, o) => NK.hero(lt, t, Object.assign({ x: 800, y: 1610, k: 0.86, bare: true, tim: true, hair: TIMHAIR }, o));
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

// ---------- dritte Person ab 40 s (Fassung 2026-12-13): Zeiten in Szenenzeit, aus der Ausrichtung der Stimmen ----------
const T = {
  dive0: 1.41, clap: 2.98,               // S10: Sturz des Nachtkrapp, die Fäuste klatschen bei „bin“ (3,51 s)
  face0: 0.68, face1: 1.52,                // S11: Gesicht in Nahaufnahme von „Ich komm von“ bis kurz vor „Sparring“
  p1: 1.67, p2: 2.16, p3: 2.39,            // S11: drei Schläge bei „Sparring“ (3,68), „Tim“ (4,44), „Gioh“ (4,64)
  q1: 1.84, q2: 2.03, q3: 2.22, ko: 2.8,    // S12: Schlaghagel bei „hau“, „den“, „weg“, Schlussschlag bei „Eins!“ (1,35)
  lak0: 2.23,                            // S10b: Akh Ahmed „Lak Tim, du bist doch mein Rücken.“ (Heranfahren)
  non0: 0.5,                              // S10b: Tim sagt „deinen Rücken, Ahmed.“ (Nahaufnahme von Tim)
  non2: 7.2,                              // S12: „Tim Gioh war nonchalant.“ nach dem Kampf (Nahaufnahme von Tim)
  mx0: 4.25,                             // Teaser: die roten Augen öffnen sich in Mexiko bei „Augen“ (Wort bei 4,28 s)
};
const TH10 = [[T.p2, 'L', 1.8], [T.p3, 'R', 3]];                       // Tims Schläge in Szene 11 (zweiter und dritter Schlag)
const TH11 = [[T.q1 + 0.08, 'R'], [T.q2 + 0.05, 'L'], [T.q3 + 0.1, 'R'], [T.ko, 'L']];   // Tims Schläge in Szene 12, Schlussschlag gemeinsam
// Schläge (Szenenzeit, Hand, Stärke, Lautmalerei)
const H10 = [[T.p1, 'R', 1.5, ''], [T.p2, 'L', 1.8, ''], [T.p3, 'R', 3, '']];
const H11 = [[T.q1, 'R', 2, ''], [T.q2, 'L', 2.4, ''], [T.q3, 'R', 2.6, ''], [T.ko, 'L', 4, '']];
// Szene 11 (Blick über Yusufs Schulter): Fäuste heben, drei Schläge, der Nachtkrapp fliegt gegen die Wand und rutscht zu Boden (s = Szenenzeit)
const ots10 = (s, t) => {
  const r = react(s, H10), h = hands(s, H10), q = s - T.p3 - 0.0, gone = q >= 0, p = ease.out(E(q, 0, 0.5)), sl = ease.in(E(q, 0.5, 1.2));
  const dk = H10.reduce((a, [tp, , pw]) => a - (s >= tp && !gone ? 0.04 * pw * Math.exp(-(s - tp) * 7) : 0), 0);
  const x = gone ? 540 + 150 * p : 540 + r.dx, y = gone ? lerp(900, 740, p) + 600 * sl : 900 + r.dy, k = gone ? lerp(1.5, 0.78, p) + 0.07 * sl : 1.5 + dk;
  const rot = gone ? lerp(0, 60, p) + 20 * sl : r.rot;
  const eyes = gone && q > 0.5 ? 0.55 + 0.25 * Math.sin(s * 30) : 1, wing = gone ? lerp(0.4, -0.9, E(q, 0, 0.6)) : undefined;
  return NK.deadend(s, t, { lamp: 1.12, flicker: gone && q > 0.45 && q < 0.65 }) +
    NK.raven(s, t, { x, y, k, rot, flap: 0.3, wing: gone ? wing : -0.9 + 0.04 * Math.sin(s * 3), eyes, mouth: gone ? (q < 0.5 ? 0.8 : 0.2) : 0.15, sack: false }) +
    (gone ? NK.feathers(q, t, { n: 9, t0: 0, k: 1.1, seed: 11 }) : '') +
    timB(s, t, { L: hands(s, TH10).L, R: hands(s, TH10).R, rise: E(s, 0.1, 0.8), guard: gone && q > 1.0 ? 0.5 : 1, shake: gone && q > 0.5 && q < 0.8 ? 1 : 0, target: [560, 980] }) +
    NK.hero(s, t, { L: h.L, R: h.R, rise: E(s, 0.2, 0.9), guard: gone && q > 1.0 ? 0.5 : 1, shake: gone && q > 0.5 && q < 0.8 ? 1 : 0 });
};

// Szene 12 (Blick über Yusufs Schulter): der Nachtkrapp steht auf, Schlaghagel, Schlussschlag bei „Eins!“, er fliegt weg und bleibt liegen (lt = Szenenzeit)
const act12 = (lt, t) => {
          const r = react(lt, H11), h = hands(lt, H11), up = E(lt, 0, 0.3), sm = up * up * (3 - 2 * up), q = lt - T.ko, ko = lt >= T.ko;
          const fall = ease.in(E(q, 0.35, 0.9)), flight = ease.out(E(q, 0, 0.45));
          const dk = H11.reduce((a, [tp, , pw]) => a - (lt >= tp && !ko ? 0.05 * pw * Math.exp(-(lt - tp) * 7) : 0), 0);
          const x = 540 + (ko ? 120 * flight : r.dx), y = ko ? lerp(960, 1080, flight) + 130 * fall : (lt < 0.3 ? lerp(1250, 940, sm) : 940 + r.dy);
          const k = ko ? lerp(1.5, 1.1, flight) : (lt < 0.3 ? lerp(0.9, 1.5, sm) : 1.5 + dk);
          const rot = ko ? lerp(0, 38, flight) + 40 * fall : (lt < 0.3 ? lerp(70, 0, sm) : r.rot);
          const wing = ko ? lerp(-0.9, -1.0, E(q, 0, 0.4)) : -0.9 + 0.04 * Math.sin(lt * 3);   // hängende Flügel, kein Flügelschlagen
          const eyes = ko ? Math.max(0, 1 - E(q, 0.05, 0.5)) * (0.7 + 0.3 * Math.sin(lt * 36)) : 0.85;
          const mouth = ko ? lerp(0.6, 0, E(q, 0, 0.4)) : 0.15;
          return NK.deadend(lt, t, { lamp: 1.15, flicker: ko && q < 0.3 }) + NK.raven(lt, t, { x, y, k, rot, wing, eyes, mouth, sack: false }) +
            (lt >= T.q3 && lt < T.ko + 0.4 ? NK.feathers(lt - T.q3, t, { n: 8, t0: 0, k: 1.2, seed: 5 }) : '') +
            timB(lt, t, { L: hands(lt, TH11).L, R: hands(lt, TH11).R, guard: q > 1.2 ? 0.4 : 1, rise: 1, shake: ko && q < 0.3 ? 1 : 0, target: [560, 980] }) +
            NK.hero(lt, t, { L: h.L, R: h.R, guard: q > 1.2 ? 0.4 : 1, rise: 1, shake: ko && q < 0.3 ? 1 : 0 });
};

// Szene 10b (Blick über Akh Ahmeds Schulter, Tim rechts neben ihm): der Nachtkrapp wehrt sich nicht (Wunsch des Nutzers 2026-12-14): er erstarrt, die Flügel hängen, der Schnabel bleibt zu, die Augen flackern, Akh Ahmed tritt ruhig vor (lt = Szenenzeit)
const act10b = (lt, t) => {
  const c = ease.out(E(lt, 0.2, 1.6)), st = E(lt, 0.4, 2.2), tr = Math.sin(lt * 31) * (0.6 + 0.4 * c);
  return NK.deadend(lt, t, { lamp: 1.12 }) +
    NK.raven(lt, t, { x: 540 + 3.5 * tr, y: 900 + 70 * c, k: lerp(1.5, 1.36, c), rot: 1.2 * tr, wing: -0.9 + 0.04 * Math.sin(lt * 3), eyes: 0.72 + 0.18 * Math.sin(lt * 17), mouth: 0.12, sack: false }) +
    timB(lt, t, { rise: E(lt, 0, 0.6), guard: 1, target: [560, 980] }) +
    NK.hero(lt, t, { y: 1560 - 60 * st, guard: 1, rise: E(lt, 0, 0.6) });
};

const SCENES = [
  { // 1 (0 – 6,29 s) Stakes: Akh Ahmed und Tim rennen, über ihnen der Nachtkrapp; bei 4,69 s Nahaufnahme mit Schlag („Nachtkrapp“ 4,84 s, +0,64 s durch „und Tim Gioh“)
    dur: 6.59,
    cap: ['Akh Ahmed und Tim Gioh rannten um ihr *Leben.*', 'Hinter ihnen: der *Nachtkrapp.*'],
    capT: [0.25, 3.66],
    shots: [
      { at: 0, z: [1.0, 1.14], pan: [0, 0, 0, 60],
        svg: (lt, t) => NK.street(lt, t, {
          front: NK.raven(lt, t, { x: 540 + 30 * Math.sin(lt * 1.7), y: 400, k: 0.98, flap: 1.35, eyes: 1, sack: true }) +
            NK.timRunner(lt, t, { x: 700, y: 1318, k: 2.0, ph: 2.2 }) + NK.runner(lt, t, { x: 410, y: 1330, k: 2.15 }),
        }) },
      { at: 4.76, z: [1.4, 1.1], pan: [0, -40, 0, 20],
        svg: (lt, t) => NK.defs() + NK.sky(t, { mx: 760, my: 520, mr: 340 }) +
          NK.raven(lt, t, { x: 540, y: 900, k: 1.85, wing: 0.5, mouth: 0.3 + 0.7 * clamp(lt / 0.25, 0, 1), eyes: 1, sack: false }) },
    ],
    fx: lt => {
      const K = 4.76, q = lt - K; let o = NK.vignette(0.55);
      if (q >= 0 && q < 0.07) o += NEG;                                                    // Schlag-Bild: Negativ
      if (q >= 0.07 && q < 0.65) o += rays(lt, 70, '#fff', 0.42 * (1 - (q - 0.07) / 0.58), 560);
      if (q >= 0.07 && q < 0.35) o += wash('#ff1020', 0.3 * Math.exp(-(q - 0.07) * 9));
      if (q >= 0.07 && q < 0.25) o += wash('#fff', 0.5 * Math.exp(-(q - 0.07) * 18));
      return o;
    },
    sfx: [
      ['crickets', 0, 4.67, 0.08], ['wind', 0, 6.29, 0.09], ['pant', 0, 4.67, 0.1, 3.2], ['flaps', 0.05, 4.62, 0.22, 1.35],
      ...steps(0.2, 4.57, 0.345, 0.22, 0.28), ...hearts([0.35, 0.9, 1.4, 1.85, 2.25, 2.6, 2.92, 3.2, 3.45, 3.67, 3.87, 4.05, 4.22, 4.38, 4.52], 0.5, 0.72),
      ['caw', 1.4, 0.3, 1.8], ['caw', 2.7, 0.3, 1.9], ['riser', 3.4, 1.27, 0.22], ['whoosh', 4.62, 0.35, 0.4],
      ['boom', 4.76, 0.62], ['stinger', 4.76, 1.6, 0.2], ['caws', 4.79, 2, 0.7, 1.6], ['roar', 4.81, 1.4, 0.3], ['thud', 4.76, 0.45],
      ...hearts([5.07, 5.42, 5.72, 5.99, 6.22], 0.6, 0.72), ['flaps', 5.02, 1.2, 0.2, 1.5],
    ],
    shake: [[4.76, 0.6, 12]],
  },
  { // 2 (5,69 – 10,13 s) Big Question: Yusuf mit Angstgesicht, Tasche mit Boxhandschuhen (gepflanzt), dann der Nachtkrapp holt auf
    dur: 4.41, trans: 'cut',
    cap: ['Noch *zweihundert* Meter bis zur Haustür.', 'Schaffen sie *es?*'],
    capT: [0.3, 2.4],
    shots: [
      { at: 0, z: [1.0, 1.1], pan: [0, 0, 0, 30],
        svg: (lt, t) => NK.street(lt, t, { vy: 760, mx: 220, my: 540, mr: 260, endZ: 60,
          front: NK.tim(lt, t, { x: 745, y: 716, k: 0.8, mood: 'shock', fear: 1, look: [-10, -4] }) + NK.yusuf(lt, t, { x: 430, y: 690, k: 0.92, fear: 1, pant: 1, look: [-10, -6], red: 0.9 }) }) },
      { at: 2.35, z: [1.0, 1.35], pan: [0, 0, 0, 0],
        svg: (lt, t) => NK.street(lt, t, { endZ: 34, endLit: true, litRate: 0.5,
          front: NK.raven(lt, t, { x: 540, y: 470 + 20 * Math.sin(lt * 2) + 120 * E(lt, 0, 2.2), k: 1.05 + 0.5 * E(lt, 0, 2.2), flap: 1.5, eyes: 1, sack: false }) }) },
    ],
    fx: lt => NK.vignette(0.55) + (lt >= 2.35 && lt < 2.55 ? rays(lt, 40, '#fff', 0.16 * (1 - (lt - 2.35) / 0.2), 700) : ''),
    sfx: [
      ['wind', 0, 4.44, 0.09], ['pant', 0, 2.35, 0.16, 3.6], ...steps(0.0, 2.3, 0.34, 0.26, 0.3),
      ...hearts([0.1, 0.45, 0.8, 1.13, 1.45, 1.75, 2.05, 2.3], 0.7, 0.8),
      ['whoosh', 2.28, 0.3, 0.35], ['flaps', 2.35, 2.2, 0.34, 1.5], ['caw', 2.9, 0.4, 1.6], ['riser', 2.4, 2.1, 0.26],
      ...hearts([2.4, 2.7, 2.95, 3.17, 3.37, 3.55, 3.72, 3.88, 4.03, 4.17, 4.3, 4.42], 0.8, 0.95),
    ],
    shake: [[2.35, 0.25, 6]],
  },
  { // 3 (10,13 – 16,58 s) Oma sagte immer …: Kirchturm, Uhr springt auf 00:01, Glockenschlag, Krähen fliegen auf, Nachtkrapp vor dem Mond, stürzt auf die Kamera zu
    dur: 6.23,
    cap: ['Oma sagte *immer:*', 'Wer nachts noch draußen ist,', 'den holt der *Nachtkrapp.*'],
    capT: [0.4, 1.71, 3.39],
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
      ['wind', 0, 6.45, 0.08], ['crickets', 0, 1.7, 0.05],
      ['clocktick', 1.0, 0.5],
      ['churchbell', 1.75, 0.75, 98, 5.5], ['thud', 1.75, 0.35],
      ['crows', 1.85, 1.6, 0.5],
      ['riser', 2.3, 1.7, 0.22], ['flaps', 2.9, 1.5, 0.3, 1.6],
      ['boom', 3.95, 0.6], ['stinger', 3.95, 1.5, 0.22], ['caws', 3.98, 2, 0.7, 1.7], ['roar', 4.0, 1.2, 0.28],
      ['whoosh', 4.45, 0.4, 0.4], ['flaps', 4.5, 2.2, 0.34, 1.8], ...hearts([4.6, 4.95, 5.25, 5.5, 5.72, 5.92, 6.1, 6.27, 6.43], 0.7, 0.9),
    ],
    shake: [[1.75, 0.5, 6], [3.95, 0.55, 11], [4.5, 0.3, 7]],
  },
  { // 4 (16,58 – 21,62 s) Mini-Schleife „Was raschelt?“: Yusuf blickt zur Hecke, rote Augen im Laub, Federn fallen, riesiger Schatten fliegt über die Straße
    dur: 4.81, trans: 'cut',
    cap: ['Etwas raschelte in der Hecke.', 'Dann fielen *Federn.*'],
    capT: [0.45, 2.13],
    shots: [
      { at: 0, z: [1.0, 1.12], pan: [0, 0, -10, 0],
        svg: (lt, t) => NK.street(lt, t, { vy: 800, mx: 860, my: 480, mr: 250, endZ: 50,
          front: NK.tim(lt, t, { x: 760, y: 790, k: 0.92, mood: 'shock', fear: 0.7, look: [-24, 2] }) + NK.yusuf(lt, t, { x: 400, y: 760, k: 1.0, fear: 0.8, pant: 1, run: false, look: [-24, 2] }) }) },
      { at: 1.25, z: [1.0, 1.15], pan: [0, 0, -30, 10],
        svg: (lt, t) => NK.hedge(lt, t, { rustle: 1, eyes: [{ x: 350, y: 920, d: 96, r: 18, at: 0.35 }, { x: 770, y: 1000, d: 72, r: 14, at: 0.62 }] }) +
          NK.feathers(lt - 0.8, t, { n: 6, t0: 0, k: 1.2, seed: 2 }) },
      { at: 3.0, z: [1.0, 1.1], pan: [0, 0, 0, 0],
        svg: (lt, t) => NK.street(lt, t, { vy: 980, flicker: true, mx: 300, my: 470, mr: 280, litRate: 0.1,
          front: NK.raven(lt, t, { x: 3200 - 5400 * E(lt, 0.9, 2.1), y: 330, k: 2.3, flap: 1.4, eyes: 1, sack: false, rim: 0.6 }) + NK.feathers(lt + 1.0, t, { n: 10, t0: 0, k: 1.5, seed: 3 }) }) },
    ],
    fx: lt => NK.vignette(0.58) + (lt >= 3.9 && lt < 4.15 ? wash('#000', 0.45 * bump(lt - 3.9, 0.08, 0.17)) : ''),
    sfx: [
      ['wind', 0, 5.03, 0.08], ['crickets', 0, 1.25, 0.05], ['pant', 0, 1.25, 0.14, 3.4], ...hearts([0.05, 0.35, 0.62, 0.88, 1.12], 0.7, 0.8),
      ['rustle', 1.3, 1.5, 0.22], ['stinger', 1.6, 1.2, 0.16], ['caw', 2.3, 0.25, 2.0],
      ['flaps', 3.0, 0.8, 0.18, 1.4], ['whoosh', 3.85, 0.5, 0.4], ['flaps', 3.9, 1.4, 0.38, 1.6], ['roar', 3.9, 1.0, 0.2],
      ...hearts([1.5, 1.8, 2.1, 2.4, 2.7, 3.0, 3.3, 3.6, 3.9, 4.2, 4.5, 4.8], 0.7, 0.9),
    ],
    shake: [[1.6, 0.3, 5], [3.9, 0.4, 6]],
  },
  { // 5 (21,62 – 28,42 s) Mini-Schleife „Wohin?“: Abkürzung durch die Gasse, der Nachtkrapp wartet auf dem Dach, stürzt herab
    dur: 6.59, trans: 'cut',
    cap: ['Sie bogen in eine Gasse ab.', 'Eine Abkürzung.', 'Doch der Nachtkrapp *wartete* schon.'],
    capT: [0.45, 1.97, 3.14],
    shots: [
      { at: 0, z: [1.0, 1.2], pan: [0, 0, 0, 20],
        svg: (lt, t) => { const q = E(lt, 0, 3.0); return NK.street(lt, t, Object.assign({}, ALLEY, { front: NK.timRunner(lt, t, { x: 540 + 30 * Math.sin(lt * 1.3) + lerp(34, 150, q), y: lerp(1016, 1330, q), k: lerp(0.86, 2.2, q), ph: 2.0 }) + NK.runner(lt, t, { x: 540 + 30 * Math.sin(lt * 1.3) - lerp(34, 130, q), y: lerp(1020, 1340, q), k: lerp(0.9, 2.3, q) }) })); } },
      { at: 3.05, z: [1.0, 1.35], pan: [0, 0, -70, -60],
        svg: (lt, t) => NK.defs() + NK.sky(t, { mx: 700, my: 560, mr: 330 }) +
          NK.raven(lt, t, { x: 700, y: 722, k: 0.82, wing: -1, eyes: E(lt, 0.98, 1.1), sack: false }) + roofRidge() },
      { at: 5.65, z: [1.0, 1.12], pan: [0, 0, 0, 0],
        svg: (lt, t) => NK.defs() + NK.sky(t, { mx: 700, my: 560, mr: 330 }) + roofRidge(80 * E(lt, 0, 0.6)) +
          NK.raven(lt, t, { x: lerp(700, 540, E(lt, 0, 1.4)), y: lerp(722, 960, ease.in(E(lt, 0, 1.4))), k: lerp(0.82, 2.2, ease.in(E(lt, 0, 1.4))), flap: 1.9, eyes: 1, mouth: 0.6 * E(lt, 0.4, 1.2), sack: false }) },
    ],
    fx: lt => NK.vignette(0.58) + (lt >= 5.65 && lt < 5.85 ? rays(lt, 40, '#fff', 0.15 * (1 - (lt - 5.65) / 0.2), 700) : '') + (lt >= 6.4 && lt < 6.55 ? wash('#fff', 0.3 * (1 - (lt - 6.4) / 0.15)) : ''),
    sfx: [
      ['wind', 0, 6.79, 0.07], ['pant', 0, 3.0, 0.14, 3.4], ...steps(0.3, 3.0, 0.33, 0.24, 0.3), ['drip', 1.0, 0.18], ['drip', 2.3, 0.14, 1500],
      ...hearts([0.1, 0.6, 1.1, 1.55, 2.0, 2.4, 2.75, 3.1], 0.6, 0.75),
      ['riser', 3.2, 2.4, 0.22], ['thud', 4.03, 0.3], ['stinger', 4.03, 1.3, 0.16], ['caw', 4.1, 0.4, 2.0],
      ...hearts([3.5, 3.95, 4.4, 4.8, 5.15, 5.45], 0.7, 0.85),
      ['whoosh', 5.55, 0.4, 0.4], ['flaps', 5.6, 1.1, 0.4, 1.9], ['roar', 5.7, 1.2, 0.24],
      ['boom', 6.4, 0.5], ['thud', 6.4, 0.6], ['scratch', 6.45, 0.2, 6], ['crash', 6.4, 0.18],
    ],
    shake: [[5.65, 0.2, 5], [6.4, 0.5, 11]],
  },
  { // 6 (28,42 – 33,87 s) Mini-Schleife „Und jetzt?“: Sackgasse, Tasche fällt, Handschuhe blitzen, der Schatten wächst
    dur: 5.28, trans: 'cut',
    cap: ['Sackgasse.', 'Kein *Ausweg.*', 'Sein Atem im Nacken.'],
    capT: [0.5, 1.47, 2.63],
    shots: [
      { at: 0, z: [1.0, 1.1], pan: [0, 0, 0, 0],
        svg: (lt, t) => NK.deadend(lt, t, { flicker: true, front: NK.tim(lt, t, { x: 770, y: 940, k: 0.84, mood: 'shock', fear: 1, look: [-14, 4] }) + NK.yusuf(lt, t, { x: 380, y: 920, k: 0.9, fear: 1, pant: 1, bag: false, run: false, red: 0.3 }) +
          NK.bag(lt, t, { x: 540, y: 1560, k: 0.9, fall: 1.5, ground: 1760 }) + NK.glint(480, 1735, 100, (lt - 1.78) / 0.45) }) },
      { at: 2.55, z: [1.0, 1.2], pan: [0, 0, 0, -20],
        svg: (lt, t) => NK.deadend(lt, t, { lamp: 0.6 - 0.3 * E(lt, 0, 2.5), flicker: true, front: NK.wingShadow(lt, t, { a: E(lt, 0, 2.6), y: 560 }) +
          NK.tim(lt, t, { x: 800, y: 1070, k: 1.2, mood: 'shock', fear: 1, look: [-10, -6] }) + NK.yusuf(lt, t, { x: 370, y: 1040, k: 1.3, fear: 1, pant: 1, bag: false, run: false, red: 1 }) }) },
    ],
    fx: lt => NK.vignette(0.6) + (lt >= 2.55 ? wash('#ff1020', 0.05 + 0.05 * Math.sin(lt * 9)) : ''),
    sfx: [
      ['wind', 0, 5.45, 0.07], ['pant', 0, 5.45, 0.2, 3.4],
      ...hearts(hits(0.2, 5.25, 0.22), 0.6, 0.95),
      ['thud', 1.5, 0.35], ['clunk', 1.62, 0.3], ['sparkle', 1.78, 0.12],
      ['roar', 2.6, 2.8, 0.22], ['riser', 2.6, 3.0, 0.26], ['hiss', 2.6, 2.6, 0.07], ['flaps', 3.0, 2.5, 0.16, 1.0],
    ],
    shake: [[1.5, 0.2, 6]],
  },
  { // 7 (33,87 – 39,40 s) Höhepunkt: Schnabel öffnet sich, Yusufs Augen mit roter Spiegelung, Lider zu, der Schnabel rast auf die Kamera zu; harter Schnitt auf Schwarz
    dur: 5.49, trans: 'cut',
    cap: ['Der Schnabel öffnete sich.', 'Akh Ahmed schloss die Augen.', 'Und *dann…*'],
    capT: [0.4, 2.48, 4.48],
    shots: [
      { at: 0, z: [1.0, 1.15], pan: [0, 0, 0, 0],
        svg: (lt, t) => NK.defs() + NK.sky(t, { mx: 540, my: 360, mr: 300 }) +
          NK.raven(lt, t, { x: 540, y: 1000, k: 3.3 + 0.5 * E(lt, 0, 2.45), wing: 0.3, mouth: E(lt, 0.35, 1.85), eyes: 1, sack: false }) },
      { at: 2.45, z: [1.0, 1.12], pan: [0, 0, 0, 0],
        svg: (lt, t) => NK.eyeClose(lt, t, { shut: E(lt, 0.75, 0.97), red: 1 }) },
      { at: 4.4, z: [1.0, 1.0], pan: [0, 0, 0, 0],
        svg: (lt, t) => NK.defs() + NK.sky(t, { mx: 540, my: 360, mr: 300 }) +
          NK.raven(lt, t, { x: 540, y: 1000, k: 3.8 + 8 * Math.pow(E(lt, 0, 1.0), 2.2), wing: 0.3, mouth: 1, eyes: 1, sack: false }) },
    ],
    fx: lt => NK.vignette(0.62) + (lt >= 2.45 && lt < 4.4 ? wash('#ff1020', 0.06 + 0.05 * Math.sin(lt * 14)) : '') + (lt >= 4.4 ? rays(lt, 60, '#fff', 0.2 * E(lt, 4.4, 5.2), 500) : ''),
    sfx: [
      ['wind', 0, 5.52, 0.06], ...hearts(hits(0.1, 5.4, 0.2), 0.75, 1.0),
      ['riser', 0.2, 4.2, 0.3], ['roar', 0.8, 2.4, 0.3], ['hiss', 0.4, 1.6, 0.08],
      ['stinger', 4.4, 0.9, 0.22], ['boom', 4.42, 0.7], ['caws', 4.45, 2, 0.8, 2.2],
    ],
    shake: [[0.4, 0.5, 5], [4.4, 1.0, 9]],
  },
  { // 8 (39,40 – 40,00 s) Bruch: Schwarz, völlige Stille (harte Stille per cfg.mute)
    dur: 0.6, trans: 'cut', cap: [], capT: [],
    shots: [{ at: 0, z: [1, 1], svg: () => BLACK }],
    fx: () => '', sfx: [],
  },
  { // 9 (nach der Streichung der Szene „Augen öffnen“, Wunsch des Nutzers 2026-12-14) (43,23 – 47,82 s) Bruch (dritte Person, Blick über Yusufs Schulter, dieselbe Sackgasse, minimal heller): „Dieser dumme Gundi. Der weiß nicht, dass ich Remo bin.“ Der Nachtkrapp stürzt heran, bei „bin“ klatschen die Fäuste zusammen, er zuckt zurück
    dur: 3.83, trans: 'cut',
    cap: ['Dieser dumme *Gundi.*', 'Der weiß nicht,', 'dass ich *Remo* bin.'],
    capT: [0.15, 1.62, 2.16],
    shots: [
      { at: 0, z: [1.04, 1.0], pan: [0, 0, 0, 0],
        svg: (lt, t) => {
          const dive = ease.in(E(lt, T.dive0, T.clap)), after = ease.out(E(lt, T.clap, T.clap + 0.6)), q = lt - T.clap;
          const k = lt < T.clap ? 1.3 + 0.12 * E(lt, 0, 1.2) + 0.45 * dive : lerp(1.87, 1.5, after);
          const y = lt < T.clap ? 860 + 30 * E(lt, 0, 1.2) + 90 * dive : lerp(980, 880, after);
          const mouth = lt < T.clap ? 0.25 + 0.3 * E(lt, 0.3, 1.2) + 0.45 * E(lt, T.dive0, T.clap) + 0.08 * Math.sin(lt * 9) : lerp(0.9, 0.2, E(lt, T.clap, T.clap + 0.5));
          const eyes = lt < T.clap ? 1 : 0.3 + 0.7 * E(lt, T.clap + 0.15, T.clap + 0.5);
          const rot = lt < T.clap ? 2 * Math.sin(lt * 1.3) : 6 * Math.sin(q * 22) * Math.exp(-q * 5);
          const bm = ease.out(E(lt, T.clap - 0.32, T.clap)) * (1 - E(lt, T.clap + 0.7, T.clap + 1.2));
          return NK.deadend(lt, t, { lamp: 1.12, flicker: lt >= T.clap && lt < T.clap + 0.25 }) +
            NK.raven(lt, t, { x: 540 + 22 * Math.sin(lt * 1.6), y, k, flap: 1.3, eyes, mouth, rot, sack: false }) +
            (lt >= T.clap ? NK.feathers(lt - T.clap, t, { n: 7, t0: 0, k: 1.0, seed: 7 }) : '') +
            NK.hero(lt, t, { bump: bm, rise: E(lt, 0, 0.5), shake: lt >= T.clap && lt < T.clap + 0.3 ? 1 : 0 });
        } },
    ],
    fx: lt => NK.vignette(0.5) + wash('#cfe0ff', 0.4 * Math.exp(-lt * 9)) + wash('#9db6ff', 0.045 + 0.02 * E(lt, 0, 1.5)) +
      (lt >= T.clap && lt < T.clap + 0.1 ? wash('#fff', 0.25 * (1 - (lt - T.clap) / 0.1)) : '') + (lt >= T.clap && lt < T.clap + 0.4 ? rays(lt, 46, '#fff', 0.2 * (1 - (lt - T.clap) / 0.4), 380) : ''),
    sfx: [
      ['whoosh', 0, 0.35, 0.22], ['sparkle', 0.08, 0.1],
      ['wind', 0, 3.83, 0.06], ['flaps', 0, T.clap, 0.24, 1.3], ['roar', 0.4, 2.6, 0.2], ['riser', T.clap - 1.3, 1.3, 0.2],
      ...hearts(hits(0.25, T.clap, 0.5), 0.55, 0.85),
      ['whoosh', T.clap - 0.2, 0.25, 0.3], ['smack', T.clap, 0.5], ['thud', T.clap, 0.45], ['caw', T.clap + 0.12, 0.3, 1.5], ['flaps', T.clap + 0.1, 0.65, 0.18, 1.0],
      ...hearts([T.clap + 0.3, T.clap + 0.8], 0.5, 0.4),
    ],
    shake: [[T.clap, 0.4, 9]],
  },
  { // 10b (geändert 2026-12-14, Wunsch des Nutzers): Der Nachtkrapp wehrt sich nicht – er erstarrt, die Flügel hängen, Akh Ahmed dominiert ihn; Tim: „Ich hab deinen Rücken, Ahmed.“
    dur: 4.92, trans: 'cut',
    cap: ['Ich hab *deinen Rücken,* Ahmed.', 'Lak Tim, du bist doch mein *Rücken.*'],
    capT: [0.2, 2.23],
    shots: [
      { at: 0, z: [1.04, 1.0], pan: [0, 0, 0, 0], svg: (lt, t) => act10b(lt, t) },
      { at: T.non0, z: [1.0, 1.06], pan: [0, 0, 0, 0],       // Tim sagt „… deinen Rücken, Ahmed.“ – Nahaufnahme, kaum ein Lächeln, während der Nachtkrapp erstarrt
        svg: (lt, t) => NK.deadend(lt, t, { lamp: 1.12 }) + NK.tim(lt, t, { x: 540, y: 1010, k: 1.7, mood: 'smirk', look: [14, 2] }) },
      { at: T.lak0, z: [1.0, 1.05], pan: [0, 0, 0, 0], svg: (lt, t) => act10b(lt + T.lak0, t) },   // Akh Ahmed: „Lak Tim, du bist doch mein Rücken.“ – langsames Heranfahren auf die beiden
    ],
    fx: lt => NK.vignette(0.5) + wash('#9db6ff', 0.05),
    sfx: [
      ['wind', 0, 4.92, 0.06], ['whoosh', 0.1, 0.35, 0.2], ['caw', 0.9, 0.2, 1.8],
      ...hearts(hits(0.3, T.non0, 0.7), 0.5, 0.4),
    ],
  },
  { // 11 (47,82 – 54,11 s) „Er ballte die Fäuste.“ – Yusuf hebt die Fäuste, dann im Gesicht entschlossen (rote Augen im Spiegelbild), „Ich komm von zehn Runden Sparring mit Tim Gioh.“ – drei Schläge, der Nachtkrapp fliegt gegen die Wand und rutscht zu Boden
    dur: 3.77, trans: 'cut',
    cap: ['Ich komm von *zehn Runden*', '*Sparring* mit Tim Gioh.'],
    capT: [0.6, 1.6],
    shots: [
      { at: 0, z: [1.0, 1.05], pan: [0, 0, 0, 0], svg: (lt, t) => ots10(lt, t) },
      { at: T.face0, z: [1.0, 1.1], pan: [0, 0, 0, 0],
        svg: (lt, t) => NK.deadend(lt + T.face0, t, { lamp: 1.1 }) + NK.tim(lt, t, { x: 800, y: 930, k: 1.45, mood: 'grim', look: [-20, -4] }) + NK.yusuf(lt, t, { x: 380, y: 900, k: 1.6, fear: 0, pant: 0.1, run: false, bag: false, grim: true, look: [20 + 3 * Math.sin(lt * 3), -6], red: 0.85 }) },
      { at: T.face1, z: [1.0, 1.05], pan: [0, 0, 0, 0], svg: (lt, t) => ots10(lt + T.face1, t) },
    ],
    fx: lt => NK.vignette(0.5) + wash('#9db6ff', 0.06) + impacts(lt, H10) + (lt >= T.p3 + 0.5 && lt < T.p3 + 0.62 ? wash('#fff', 0.3 * (1 - (lt - T.p3 - 0.5) / 0.12)) : ''),
    sfx: [
      ['wind', 0, 3.77, 0.06], ['whoosh', 0.3, 0.3, 0.2],
      ...hearts(hits(0.2, T.face1, 0.5), 0.55, 0.8),
      ['whoosh', T.p1 - 0.09, 0.3, 0.25], ['whoosh', T.p2 - 0.09, 0.3, 0.3], ['whoosh', T.p3 - 0.1, 0.3, 0.35],
      ['punch', T.p1, 0.5, 1], ['punch', T.p2, 0.6, 1.3], ['punch', T.p3, 0.95, 2.4], ['smack', T.p1 + 0.02, 0.3], ['smack', T.p2 + 0.02, 0.3], ['smack', T.p3 + 0.02, 0.4],
      ['caw', T.p3 + 0.07, 0.4, 1.7], ['whoosh', T.p3 + 0.07, 0.5, 0.4], ['thud', T.p3 + 0.5, 0.7], ['crash', T.p3 + 0.5, 0.15], ['thud', T.p3 + 1.1, 0.35],
    ],
    shake: [[T.p1, 0.15, 5], [T.p2, 0.15, 6], [T.p3, 0.5, 15], [T.p3 + 0.5, 0.35, 10]],
  },
  { // 12 (54,11 – 59,89 s) „Ich hau den weg wie ne Eins!“ – der Nachtkrapp rappelt sich auf, Yusuf packt zu, Schlaghagel, Schlussschlag bei „Eins!“; „Ein Schlag. Dann war es still.“ – die roten Augen erlöschen
    dur: 9.54, trans: 'cut',
    cap: ['Zusammen, *Bruder.*', 'Ich hau den *weg*', 'wie ne *Eins!*', 'Zwei Fäuste.', 'Dann war es *still.*', 'Tim Gioh war *nonchalant.*'],
    capT: [0, 1.74, 2.4, 3.83, 5.51, 7.2],
    shots: [
      { at: 0, z: [1.0, 1.08], pan: [0, 0, 0, 0], svg: (lt, t) => act12(lt, t) },
      { at: 3.77, z: [1.0, 1.06], pan: [0, 0, 0, 0],      // „Zwei Fäuste.“ – die roten Augen flackern im Dunkeln und erlöschen
        svg: (lt, t) => BLACK + NK.defs() + NK.eyes(540, 960, 330, 48, 1 - E(lt, 0.45, 1.25), (0.7 + 0.3 * Math.sin(lt * 31)) * (1 - 0.8 * E(lt, 0.9, 1.25))) },
      { at: 5.47, z: [1.0, 1.1], pan: [0, 0, 0, 0],      // „Dann war es still.“ – Yusuf mit gesenkten Fäusten, der Nachtkrapp liegt reglos
        svg: (lt, t) => act12(lt + 5.47, t) },
      { at: T.non2, z: [1.0, 1.06], pan: [0, 0, 0, 0],      // „Tim Gioh war nonchalant.“ (der Erzähler spricht erst nach dem Kampf wieder) – Tim ganz ruhig, kaum ein Lächeln
        svg: (lt, t) => NK.deadend(lt, t, { lamp: 1.12 }) + NK.tim(lt, t, { x: 540, y: 1010, k: 1.7, mood: 'smirk', look: [14, 2] }) },
    ],
    fx: lt => NK.vignette(0.5) + wash('#9db6ff', 0.06 + 0.03 * E(lt, 1.2, 3.0)) + impacts(lt, H11),
    sfx: [
      ['wind', 0, 9.54, 0.06], ['thud', 0.1, 0.4], ['whoosh', 0.05, 0.4, 0.2],
      ['whoosh', T.q1 - 0.1, 0.3, 0.3], ['whoosh', T.q2 - 0.1, 0.3, 0.35], ['whoosh', T.q3 - 0.1, 0.3, 0.35], ['whoosh', T.ko - 0.1, 0.3, 0.45],
      ['punch', T.q1, 0.7, 1.5], ['punch', T.q2, 0.8, 1.8], ['punch', T.q3, 0.9, 2.0], ['smack', T.q1 + 0.02, 0.3], ['smack', T.q2 + 0.02, 0.35], ['smack', T.q3 + 0.02, 0.35],
      ['punch', T.ko, 1.0, 2.6], ['smack', T.ko + 0.02, 0.4], ['boom', T.ko, 0.7], ['caw', T.ko + 0.1, 0.5, 0.9], ['thud', T.ko + 0.65, 0.6],
      ...hearts(hits(0.2, T.ko - 0.1, 0.55), 0.6, 0.8), ...hearts([T.ko + 0.45, T.ko + 1.0, T.ko + 1.6, T.ko + 2.3, T.ko + 3.0, T.ko + 3.8], 0.4, 0.3),
    ],
    shake: [[T.q1, 0.2, 8], [T.q2, 0.25, 10], [T.q3, 0.3, 11], [T.ko, 0.7, 18], [T.ko + 0.65, 0.3, 8]],
  },
  { // 13 (59,89 – 63,28 s) Antwort auf die große Frage: Yusuf an der Haustür (dieselbe Nacht, Mond), Schlüssel, Tür geht auf
    dur: 2.89, trans: 'cut',
    cap: ['Zweihundert Meter.', '*Geschafft.*'],
    capT: [0.35, 1.68],
    shots: [
      { at: 0, z: [1.0, 1.08], pan: [0, 0, 0, 0],
        svg: (lt, t) => NK.doorNight(lt, t, { open: E(lt, 1.93, 2.43), keys: 0.83,
          front: NK.tim(lt, t, { x: 690, y: 1112, k: 0.56, mood: 'smirk', look: [12, 4] }) + NK.yusuf(lt, t, { x: 905, y: 1090, k: 0.62, fear: 0, pant: 0.25, run: false, smile: true, look: [-12, 4], bag: true }) }) },
    ],
    fx: lt => (lt >= 1.68 && lt < 1.83 ? wash('#fff', 0.35 * (1 - (lt - 1.68) / 0.15)) : ''),
    sfx: [['crickets', 0, 2.96, 0.05], ['keys', 0.83, 0.22, 1.2], ['sparkle', 1.68, 0.1], ['door', 1.93, 0.45]],
    shake: [],
  },
  { // 14 (neu) Teaser auf Teil 2: Mexiko, Kakteenfeld bei Nacht, zwei rote Augen öffnen sich in der Dunkelheit (leise mexikanische Musik)
    dur: 5.17, trans: 'cut',
    cap: ['Doch weit weg, in *Mexiko,*', 'öffneten sich zwei rote *Augen.*'],
    capT: [0.2, 2.68],
    shots: [
      { at: 0, z: [1.0, 1.12], pan: [0, 0, 0, -20],
        svg: (lt, t) => MX.cactusField(lt, t, { eyes: E(lt, T.mx0, T.mx0 + 0.3), eyeD: 210 }) },
    ],
    fx: lt => NK.vignette(0.62) + (lt >= T.mx0 && lt < T.mx0 + 0.18 ? wash('#ff1020', 0.2 * (1 - (lt - T.mx0) / 0.18)) : ''),
    sfx: [
      ['wind', 0, 5.0, 0.09], ['crickets', 0, T.mx0, 0.06], ...hearts([0.4, 0.95, 1.4, 2.2, 2.9, 3.5], 0.5, 0.7),
      ['stinger', T.mx0, 1.5, 0.24], ['boom', T.mx0, 0.7], ['roar', T.mx0 + 0.05, 1.4, 0.24],
    ],
    shake: [[T.mx0, 0.5, 9]],
  },
  { // 15 (73,55 – 76,80 s) Abspann: Schwarz, zwei rote Augen blinzeln langsam, Herzschlag; „Folge mir für Teil zwei.“ (ohne den Namen des Monsters, Wunsch des Nutzers 2026-12-14)
    dur: 3.28, trans: 'cut',
    cap: ['Folge mir für Teil *zwei.*'],
    capT: [0.4],
    shots: [{ at: 0, z: [1.0, 1.04], pan: [0, 0, 0, 0], svg: (lt, t) => BLACK + NK.defs() + NK.eyes(540, 820, 360, 50, E(lt, 0, 0.4), ((lt * 0.55) % 1) > 0.88 ? 0.12 : 1) }],
    fx: () => NK.vignette(0.5),
    sfx: [['wind', 0, 2.9, 0.06], ...hearts([0.3, 1.1, 1.9, 2.7], 0.5, 0.45)],
    shake: [],
  },
];

histVideo({
  series: { label: 'HORROR-STORIES', part: 1 },   // Reihen-Nummer im Bild (Wunsch des Nutzers 2026-12-14)
  rain: false, embers: false, noPill: true, captionStyle: 'toon', grade: 0.4,
  mix: { sfx: 0.8, vox: 0.8, music: 2.4, master: 0.95, duckMusic: 0.45 },   // Musik etwa 1 LU über den Effekten (Vorschau: Musik allein −14,4, Effekte allein −15,7 LUFS)
  // Stimmen: Erzähler bis 40 s, Yusuf ab 40 s; Szene 8 (Index 7) ist stumm und fest verankert (39,4 s), Szene 9 beginnt bei 40,0 s
  voice: {
    pause: [0.35, 0.8, 1.3, 1.3, 1.5, 1.0, 0.2, 0, 0, 0, 0, 0, 0, 0, 0],
    firstWord: { 0: 0.25, 1: 0.3, 2: 0.4, 3: 0.45, 4: 0.45, 5: 0.5, 6: 0.4, 8: 0.15, 9: 0.2, 10: 0.6, 11: 0.0, 12: 0.35, 13: 0.2, 14: 0.4 },
    anchors: { 7: 39.4 },
    tail: { 8: 0.6, 9: 0.6, 10: 0.85, 11: 0.5, 12: 0.4, 13: 0.25 },
  },
  mute: at => [[at(7), at(8)]],     // 0,6 s völlige Stille vor dem Bruch
  music(at) {
    const a = i => at(i), T1 = a(8), R1 = 4.76, P2 = a(1) + 2.35, BELL = a(2) + 1.75, REV = a(2) + 3.95, R5 = a(4) + 4.03, F5 = a(4) + 5.65, L5 = a(4) + 6.4, D6 = a(5) + 1.5, S6 = a(5) + 2.55, B7 = a(6) + 4.4;
    const CLAP = a(8) + T.clap, WALL = a(10) + T.p3 + 0.5, KO = a(11) + T.ko, EE = a(13) - 0.3, M0 = a(13), MD = a(14) + 3.28 - a(13), r = x => +(x - T1).toFixed(3);   // r(): Zeit relativ zum Beginn der Heldenmusik
    return [
      // Grusel: unverändert bis 40 s, danach leise weiter unter der Heldenmusik und beim Schlussschlag abgeschnitten
      ['dread', 0, KO + 0.25 - 0, {
        bpm: 96,
        arc: [[0, 0.55], [R1 - 0.05, 0.62], [R1, 0.92], [a(1) - 0.05, 0.8], [a(1), 0.62], [P2 - 0.05, 0.72], [P2, 0.82], [a(2) - 0.12, 0.96], [a(2) - 0.03, 0.1], [BELL - 0.45, 0.15], [BELL, 0.6],
          [REV - 0.05, 0.8], [REV, 1], [a(3) - 0.02, 0.9], [a(3), 0.7], [a(3) + 1.6, 0.78], [a(3) + 2.2, 0.82], [a(4), 0.62], [a(4) + 3.0, 0.68], [R5 - 0.05, 0.7], [R5, 0.92], [F5, 0.92], [L5, 1],
          [a(5), 0.85], [S6, 0.92], [a(6), 0.96], [B7, 1], [a(7) - 0.02, 1], [a(7) + 0.05, 0.12], [CLAP, 0.12], [WALL, 0.14], [KO - 0.05, 0.15], [KO + 0.2, 0.1]],
        sync: [R1, a(1), P2, BELL + 0.05, REV, a(3), R5, L5, a(5), a(6), B7],
        hits: [[0, 0.5], [R1, 1], [a(1), 0.5], [P2, 0.5], [BELL, 0.45], [REV, 1], [a(3), 0.4], [a(3) + 1.6, 0.5], [R5, 0.7], [F5, 0.6], [L5, 0.9], [a(5), 0.6], [S6, 0.6], [a(6), 0.7], [B7, 1]],
        shepard: [[P2, a(2) - 0.12], [BELL + 0.1, REV + 0.1], [a(4) + 3.2, L5], [S6, a(7) - 0.05]],
        gaps: [[a(2) - 0.03, a(2) + 1.3]],
        mix: {},
      }],
      // Eigenes Thema des Nachtkrapp (Wunsch des Nutzers 2026-12-14: deutsch klingend, eindringlich, läutet bei jeder Nennung und Sichtung): Orgel und Glocken über der Jagdmusik, ab 40 s nur noch die Glocken
      ['nkTheme', 0, KO + 1.2, {
        vol: 0.5, bell: 98,
        arc: [[0, 0.55], [a(7) - 0.05, 0.8], [a(7) + 0.05, 0.1], [KO + 1.2, 0.1]],
        hits: [[R1, 1], [P2, 0.8], [REV, 1], [a(4) + 3.43, 0.4], [R5, 0.7], [F5, 0.6], [L5, 0.9], [S6, 0.6], [B7, 1],
          [a(8) + T.dive0, 0.5], [a(9) + 0.44, 0.4], [KO, 1]],
      }],
      // Tuba-Gebläse (Wunsch des Nutzers 2026-12-14: unter der Musik, leicht, tief, eindringlich): folgt den Grundtönen der Jagdmusik Takt für Takt (gleiche bpm und sync wie dread) und verstummt beim Bruch
      ['tuba', 0, KO + 0.25, {
        bpm: 96, vol: 1.32, until: a(7) + 0.05,
        arc: [[0, 0.5], [R1, 0.85], [a(1), 0.65], [P2, 0.8], [a(2) - 0.12, 0.95], [REV, 1], [a(3), 0.7], [a(4), 0.6], [R5, 0.9], [L5, 1], [a(5), 0.85], [B7, 1], [a(7) - 0.02, 0.9], [a(7) + 0.05, 0]],
        sync: [R1, a(1), P2, BELL + 0.05, REV, a(3), R5, L5, a(5), a(6), B7],
        gaps: [[a(2) - 0.03, a(2) + 1.3]],
      }],
      // Geigen zur Tuba (Wunsch des Nutzers 2026-12-14: in derselben Lautstärke ungefähr): gleiche Töne, Zeiten und Stufen wie die Tuba, Pegel per A/B abgeglichen
      ['violins', 0, KO + 0.25, {
        bpm: 96, vol: 1.05, until: a(7) + 0.05,
        arc: [[0, 0.5], [R1, 0.85], [a(1), 0.65], [P2, 0.8], [a(2) - 0.12, 0.95], [REV, 1], [a(3), 0.7], [a(4), 0.6], [R5, 0.9], [L5, 1], [a(5), 0.85], [B7, 1], [a(7) - 0.02, 0.9], [a(7) + 0.05, 0]],
        sync: [R1, a(1), P2, BELL + 0.05, REV, a(3), R5, L5, a(5), a(6), B7],
        gaps: [[a(2) - 0.03, a(2) + 1.3]],
      }],
      // Kampfmusik „Anthem“ (Wunsch des Nutzers 2026-12-14: eindringlich, cool, Ohrwurm): ab dem Bruch dauerhaft bis zum Schlussschlag (KO liegt auf einem Taktanfang), danach warme Auflösung
      ['anthem', T1, EE - T1, { bpm: 140, vol: 1, hookBar: 2, ko: r(KO), lock: r(KO), hits: [[r(CLAP), 0.5], [r(a(9) + T.non0), 0.4], [r(a(10) + T.p3), 0.8], [r(a(11) + T.q1), 0.5], [r(a(11) + T.q3), 0.6]], mix: {} }],
      // Tuba unter der Kampfmusik: pro Takt ein Ton (A, A, A, B), beim Schlussschlag ein langer Ton auf A (gleiche bpm, lock und ko wie anthem)
      ['tuba', T1, EE - T1, { mode: 'fight', bpm: 140, lock: r(KO), ko: r(KO), vol: 1.1 }],
      // Geigen zur Tuba (Wunsch des Nutzers 2026-12-14: in derselben Lautstärke ungefähr): gleiche Töne, Zeiten und Stufen wie die Tuba, Pegel per A/B abgeglichen
      ['violins', T1, EE - T1, { mode: 'fight', bpm: 140, lock: r(KO), ko: r(KO), vol: 0.84 }],
      // Teaser auf Teil 2 (Wunsch des Nutzers 2026-12-14): die eindringliche Musik des Nachtkrapp (Orgel und Glocken, dahinter leise die Jagdmusik) zusammen mit dem mexikanischen Lied;
      // die roten Augen öffnen sich bei T.mx0, dazu schlägt die große Glocke; im Abspann läutet sie noch einmal leise
      ['mexdark', M0, MD, { vol: 0.5, intense: 0.8, arc: [[0, 0.6], [T.mx0 - 0.3, 0.85], [T.mx0, 1], [MD, 0.8]], hits: [[T.mx0, 1]] }],
      ['nkTheme', M0, MD, { vol: 0.5, bell: 98, arc: [[0, 0.5], [T.mx0 - 0.3, 0.8], [T.mx0, 1], [MD, 0.7]], hits: [[T.mx0, 1], [a(14) - M0 + 0.1, 0.5]] }],
      ['tuba', M0, MD, { bpm: 96, vol: 1.32, arc: [[0, 0.5], [T.mx0 - 0.1, 0.75], [T.mx0, 1], [MD, 0.6]] }],
      // Geigen zur Tuba (Wunsch des Nutzers 2026-12-14: in derselben Lautstärke ungefähr): gleiche Töne, Zeiten und Stufen wie die Tuba, Pegel per A/B abgeglichen
      ['violins', M0, MD, { bpm: 96, vol: 0.94, arc: [[0, 0.5], [T.mx0 - 0.1, 0.75], [T.mx0, 1], [MD, 0.6]] }],
      ['dread', M0, MD, { bpm: 96, arc: [[0, 0.3], [T.mx0 - 0.1, 0.5], [T.mx0, 1], [MD, 0.55]], hits: [[T.mx0, 1]], mix: {} }],
    ];
  },
  scenes: SCENES,
});
