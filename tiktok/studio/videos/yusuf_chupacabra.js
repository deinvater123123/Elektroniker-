// „Yusuf und der Chupacabra“ – komplettes Video (Deutsch, ≈ 64 s), Drehbuch: tiktok/scripts/yusuf_chupacabra_drehbuch.md (14 Szenen, Folge 2 der Reihe).
// Grafik nur als SVG-Zeichnung durch Claude, ohne fal.ai: dunkler Comic-Anime-Stil wie Death Note, Mexiko bei Nacht (styles/toon_nk.js, toon_nk2.js, toon_nk4.js, toon_nk5.js)
// bis Sekunde 40, dann der Bruch in die grelle, komische Fiesta aus Yusufs Sicht (styles/toon_nk3.js, toon_nk5.js). Bildvibration: Standard (0,325).
// Ton: finstere Jagdmusik (MUSIC.dread) bis 39,4 s, dann 0,6 s harte Stille, Plattenkratzer und Mariachi (MUSIC.mariachi), im Re-Hook wieder dread.
// Stimmen (ElevenLabs): Erzähler (Mike) bis 40 s und im Re-Hook, Yusuf (Timon) ab 40 s. Die Szenenlängen entsprechen der Stimme (align_voice.py),
// alle Zeiten in den Szenen sind Szenenzeiten in Sekunden und stehen gesammelt in D, C und T. Abspann ohne Kanalname (Kanal für diese Videos noch offen).
const NK = TOON.nk, MX = NK.mx, MXB = NK.mxb, bump = NK.bump, rays = NK.rays;
const wash = (col, a) => `<rect width="1080" height="1920" fill="${col}" opacity="${a.toFixed(3)}"/>`;
const NEG = `<rect width="1080" height="1920" fill="#fff" style="mix-blend-mode:difference"/>`;
const BLACK = '<rect x="-400" y="-400" width="1900" height="2700" fill="#000"/>';
const hits = (a, b, dt) => { const r = []; for (let x = a; x < b - 1e-6; x += dt) r.push(+x.toFixed(3)); return r; };
const steps = (a, b, dt, v0, v1) => hits(a, b, dt).map((x, i, A) => ['step', x, +(v0 + (v1 - v0) * i / Math.max(1, A.length - 1)).toFixed(3)]);
const hearts = (list, v0, v1) => list.map((x, i) => ['heart', x, +(v0 + (v1 - v0) * i / Math.max(1, list.length - 1)).toFixed(3)]);
const E = (x, a, b) => clamp((x - a) / (b - a), 0, 1);

// ---------- Zeiten: Szenenlängen (nach der Stimme), Satzanfänge der Untertitel und Schlüsselwörter (Szenenzeit) ----------
const D = [6.771, 4.807, 6.792, 5.135, 6.512, 5.072, 4.31, 0.6, 3.77, 3.78, 6.8, 3.33, 2.66, 3.76];
const C = [[0.25, 2.41, 4.09], [0.3, 1.351, 3.071], [0.4, 2.04, 3.84], [0.45, 2.516], [0.451, 1.914, 3.007], [0.5, 1.25, 2.41], [0.401, 1.915, 3.395], [], [0.451, 1.891], [0.151, 2.151], [0.201, 1.881, 3.868], [0.351, 1.871], [0.201], [0.401]];
const T = {
  chupa1: 5.13,                                  // S1: „Chupacabra“
  q2: 3.07,                                      // S2: „Schafft er es?“ (Wechsel zum nahenden Chupacabra)
  still3: 3.12, eyes3: 4.08,                     // S3: „verstummen“ (Ziegen verstummen), „Chupacabra“ (rote Augen)
  rustle4: 0.7, eyes4: 1.66, needles4: 3.02,     // S4: Rascheln, „Kakteen“ (Augen), „Stacheln“
  roof5: 3.01, jaw5: 3.99, leap5: 4.75,          // S5: „Doch“ (Dach), „wartete“ (Maul auf), Sprung (Landung 0,8 s später)
  gate6: 1.57, shadow6: 2.41,                    // S6: „Ausweg“ (Tor, Tasche fällt), „Heißer Atem“ (Schatten wächst)
  jaw7: 0.52, shut7: 1.93, then7: 3.52,          // S7: „Maul“, „Yusuf schloss die Augen“, „dann“
  box9: 2.57,                                    // S9: „Boxen“ – die Fäuste stoßen zusammen
  // S10: Schläge [Zeit, Hand, Stärke, Text] auf den betonten Silben („hau“, „Piñata“, „Bonbons“, „raus“)
  h10: [[0.34, 'R', 1, 'PAFF!'], [0.78, 'L', 1, 'PAFF!'], [1.2, 'R', 2.2, 'BAM!'], [1.8, 'L', 1, 'PAFF!'], [2.2, 'R', 1.2, 'PAFF!'], [2.5, 'L', 1.6, 'WUMMS!'], [2.98, 'R', 3, 'BOOM!']],
  koj11: 2.48, h11: [3.95, 4.3, 4.68, 5.3],      // S11: „Kojote“ (Kostüm fällt ab), Schlagfolge „Zwei Jahre Boxen, mein Freund“, K.O. bei „Freund“
  door12: 2.2,                                   // S12: Tür geht auf
  wail13: 0.9, see13: 2.0,                       // S13: Weinen (ab „hörte“), Blick der Weinenden (bei „Weinen“)
};

// ---------- helle Welt: Schläge, Rückstoß, Einschlagbilder ----------
// hits: [Zeit, 'L' | 'R', Stärke, Text]; holds: [[von, bis, Streckung]] = beide Fäuste packen zu
function hands(lt, H, holds = []) {
  let L = 0, R = 0;
  H.forEach(([tp, h]) => { const e = bump(lt - (tp - 0.08), 0.08, 0.17); if (h === 'L') L = Math.max(L, e); else R = Math.max(R, e); });
  holds.forEach(([a, b, am]) => { const e = am * E(lt, a, a + 0.12) * E(-lt, -b, -b + 0.12); L = Math.max(L, e); R = Math.max(R, e); });
  return { L, R };
}
function react(lt, H) {
  let sx = 1, sy = 1, wob = 0;
  H.forEach(([tp, h, pw]) => {
    const q = lt - tp; if (q < 0) return;
    sx *= 1 - 0.1 * pw * Math.exp(-q * 16); sy *= 1 + 0.1 * pw * Math.exp(-q * 16); wob = Math.max(wob, Math.exp(-q * 5));
  });
  return { sx, sy, wob };
}
function impacts(lt, H) {
  let o = '';
  H.forEach(([tp, h, pw, txt]) => {
    const q = lt - tp; if (q < 0 || q > 0.6) return;
    if (pw >= 2 && q < 0.06) o += NEG;
    if (pw >= 2 && q > 0.04 && q < 0.4) o += rays(lt, 56, '#fff', 0.5 * (1 - q / 0.4), 300 + 60 * pw);
    if (txt) o += NK.pow(lt, tp, txt, h === 'L' ? 330 : 750, 560 + 40 * (txt.length % 3), { r: 150 + 36 * pw, rot: h === 'L' ? -10 : 9, seed: Math.round(tp * 10) });
  });
  return o;
}
// die Schnur-Figur an der Fiesta-Schnur; Schläge lassen sie pendeln, quetschen und Bonbons regnen
const FIG = (lt, t, H, extra) => {
  const r = react(lt, H);
  return MXB.hang(lt, t, { y0: 160, len: 490, sw: 3, hits: H.map(([tp, h, pw]) => [tp, h === 'L' ? -1 : 1, pw]), raven: Object.assign({ k: 1.1, sx: r.sx, sy: r.sy, wob: r.wob }, extra) });
};
const BURSTS = H => H.map(([tp, h, pw]) => [tp, 540 + (h === 'L' ? 60 : -60), 860, Math.round(8 + 9 * pw), pw]);

const SCENES = [
  { // 1 Stakes: Yusuf rennt durch die Gasse, über ihm springt der Chupacabra als Silhouette; bei „Chupacabra“ Nahaufnahme mit Schlag
    dur: D[0],
    cap: ['Mexiko. *Mitternacht.*', 'Yusuf rannte um sein *Leben.*', 'Hinter ihm: der *Chupacabra.*'],
    capT: C[0],
    shots: [
      { at: 0, z: [1.0, 1.14], pan: [0, 0, 0, 60],
        svg: (lt, t) => MX.street(lt, t, { mx: 700, my: 460, mr: 300,
          front: MX.chupaSide(lt, t, { x: lerp(950, 380, E(lt, 0.4, T.chupa1)), y: 470 - 40 * Math.sin(E(lt, 0.4, T.chupa1) * Math.PI), k: 0.9, rot: -14, p: 1, mouth: 0.6, tongue: 0.5 }) +
            NK.runner(lt, t, { x: 540, y: 1330, k: 2.15 }) }) },
      { at: T.chupa1, z: [1.4, 1.1], pan: [0, -40, 0, 20],
        svg: (lt, t) => NK.defs() + NK.sky(t, { mx: 760, my: 520, mr: 340 }) +
          MX.chupaFront(lt, t, { x: 540, y: 900, k: 1.0 + 0.3 * E(lt, 0, 1.2), mouth: 0.3 + 0.7 * clamp(lt / 0.25, 0, 1), tongue: E(lt, 0.2, 0.7) }) },
    ],
    fx: lt => {
      const q = lt - T.chupa1; let o = NK.vignette(0.55);
      if (q >= 0 && q < 0.07) o += NEG;
      if (q >= 0.07 && q < 0.65) o += rays(lt, 70, '#fff', 0.42 * (1 - (q - 0.07) / 0.58), 560);
      if (q >= 0.07 && q < 0.35) o += wash('#ff1020', 0.3 * Math.exp(-(q - 0.07) * 9));
      if (q >= 0.07 && q < 0.25) o += wash('#fff', 0.5 * Math.exp(-(q - 0.07) * 18));
      return o;
    },
    sfx: [
      ['crickets', 0, T.chupa1, 0.08], ['wind', 0, D[0], 0.09], ['pant', 0, T.chupa1, 0.1, 3.2],
      ...steps(0.2, T.chupa1 - 0.05, 0.345, 0.22, 0.28), ...hearts(hits(0.35, T.chupa1, 0.42), 0.5, 0.72),
      ['riser', 2.2, T.chupa1 - 2.2, 0.22], ['whoosh', T.chupa1 - 0.07, 0.35, 0.4],
      ['boom', T.chupa1, 0.62], ['stinger', T.chupa1, 1.7, 0.2], ['roar', T.chupa1 + 0.05, 1.4, 0.3], ['thud', T.chupa1, 0.45],
      ...hearts([T.chupa1 + 0.4, T.chupa1 + 0.75, T.chupa1 + 1.0], 0.6, 0.72),
    ],
    shake: [[T.chupa1, 0.6, 12]],
  },
  { // 2 Big Question: Yusuf von vorn mit Angstgesicht, Tasche mit roten Boxhandschuhen (gepflanzt), am Ende der Gasse Abuelas Haus; der Chupacabra holt auf
    dur: D[1], trans: 'cut',
    cap: ['Noch *zweihundert* Meter', 'bis zum Haus von Abuela Rosa.', 'Schafft er *es?*'],
    capT: C[1],
    shots: [
      { at: 0, z: [1.0, 1.1], pan: [0, 0, 0, 30],
        svg: (lt, t) => MX.street(lt, t, { vy: 760, mx: 220, my: 540, mr: 260, endZ: 60, endLit: true,
          front: NK.yusuf(lt, t, { x: 560, y: 690, k: 0.92, fear: 1, pant: 1, look: [-10, -6], red: 0.9 }) }) },
      { at: T.q2, z: [1.0, 1.3], pan: [0, 0, 0, 0],
        svg: (lt, t) => MX.street(lt, t, { endZ: 34, endLit: true, litRate: 0.5,
          front: MX.chupaFront(lt, t, { x: 540, y: lerp(640, 760, E(lt, 0, 1.8)), k: 0.4 + 0.7 * E(lt, 0, 1.8), mouth: 0.2, tongue: 0.3 }) }) },
    ],
    fx: lt => NK.vignette(0.55) + (lt >= T.q2 && lt < T.q2 + 0.2 ? rays(lt, 40, '#fff', 0.16 * (1 - (lt - T.q2) / 0.2), 700) : ''),
    sfx: [
      ['wind', 0, D[1], 0.09], ['pant', 0, T.q2, 0.16, 3.6], ...steps(0.0, T.q2 - 0.05, 0.34, 0.26, 0.3),
      ...hearts(hits(0.1, T.q2, 0.35), 0.7, 0.8),
      ['whoosh', T.q2 - 0.07, 0.3, 0.35], ['roar', T.q2, 1.8, 0.16], ['riser', T.q2 + 0.1, D[1] - T.q2 - 0.1, 0.26],
      ...hearts(hits(T.q2 + 0.1, D[1] - 0.1, 0.19), 0.8, 0.95),
    ],
    shake: [[T.q2, 0.25, 6]],
  },
  { // 3 Kontext, Mini-Frage „Wo sind die Ziegen?“: Ziegen im Mond, bei „verstummen“ ist der Pferch leer, nur die Glocke liegt da, rote Augen im Dunkeln
    dur: D[2],
    cap: ['Abuela sagte *immer:*', 'Wenn nachts die Ziegen *verstummen,*', 'ist der *Chupacabra* nah.'],
    capT: C[2],
    shots: [
      { at: 0, z: [1.0, 1.14], pan: [0, 0, 0, 30],
        svg: (lt, t) => MX.goats(lt, t, { n: 4, gdy: -250 }) },
      { at: T.still3, z: [1.0, 1.1], pan: [0, 0, 0, 0],
        svg: (lt, t) => MX.goats(lt, t, { empty: true, eyes: E(lt, T.eyes3 - T.still3, T.eyes3 - T.still3 + 0.25) }) },
    ],
    fx: lt => NK.vignette(0.6) + (lt >= T.eyes3 && lt < T.eyes3 + 0.18 ? wash('#ff1020', 0.2 * (1 - (lt - T.eyes3) / 0.18)) : '') + (lt >= T.eyes3 && lt < T.eyes3 + 0.25 ? rays(lt, 46, '#fff', 0.2 * (1 - (lt - T.eyes3) / 0.25), 640) : ''),
    sfx: [
      ['wind', 0, D[2], 0.07], ['crickets', 0, T.still3, 0.06],
      ['goat', 0.5, 0.34, 1.0, 0.8], ['goat', 1.3, 0.3, 1.18, 0.7], ['goat', 2.15, 0.32, 0.92, 0.85], ['goat', 2.6, 0.22, 1.1, 0.45],
      ['clunk', T.still3 + 0.1, 0.28], ['rustle', T.still3 + 0.5, 0.5, 0.1],
      ['riser', T.still3 + 0.3, T.eyes3 - T.still3, 0.18],
      ['stinger', T.eyes3, 1.5, 0.22], ['boom', T.eyes3, 0.6], ['roar', T.eyes3 + 0.05, 1.2, 0.26],
      ...hearts([T.eyes3 + 0.4, T.eyes3 + 0.8, T.eyes3 + 1.1, T.eyes3 + 1.35], 0.6, 0.8),
    ],
    shake: [[T.eyes3, 0.55, 10]],
  },
  { // 4 Mini-Schleife „Was raschelt?“: Kakteenfeld, rote Augen zwischen den Pflanzen, Stachelsalve fliegt auf die Kamera zu
    dur: D[3], trans: 'cut',
    cap: ['Etwas raschelte zwischen den *Kakteen.*', 'Dann flogen *Stacheln.*'],
    capT: C[3],
    shots: [
      { at: 0, z: [1.0, 1.18], pan: [0, 0, 0, 0],
        svg: (lt, t) => MX.cactusField(lt, t, { eyes: E(lt, T.eyes4, T.eyes4 + 0.2), needles: lt >= T.needles4 ? lt - T.needles4 : -1 }) },
    ],
    fx: lt => NK.vignette(0.58) + (lt >= T.needles4 && lt < T.needles4 + 0.35 ? wash('#000', 0.35 * bump(lt - T.needles4, 0.08, 0.27)) : ''),
    sfx: [
      ['wind', 0, D[3], 0.08], ['crickets', 0, T.rustle4, 0.05],
      ['rustle', T.rustle4, 1.4, 0.22], ['stinger', T.eyes4, 1.2, 0.16],
      ...hearts(hits(T.eyes4, D[3] - 0.1, 0.27), 0.7, 0.9),
      ['whoosh', T.needles4 - 0.05, 0.5, 0.4], ['needles', T.needles4, 6, 0.3], ['thwip', T.needles4 + 0.18, 0.34], ['thwip', T.needles4 + 0.32, 0.3], ['thwip', T.needles4 + 0.5, 0.3], ['roar', T.needles4, 1.0, 0.2],
    ],
    shake: [[T.eyes4, 0.3, 5], [T.needles4, 0.4, 7]],
  },
  { // 5 Mini-Schleife „Wohin?“: Dorfplatz mit der riesigen Piñata (gepflanzt), Abkürzung, der Chupacabra lauert auf dem Dach und springt herab
    dur: D[4], trans: 'cut',
    cap: ['Er rannte über den Dorfplatz.', 'Eine Abkürzung.', 'Doch der Chupacabra *wartete* schon.'],
    capT: C[4],
    shots: [
      { at: 0, z: [1.0, 1.16], pan: [0, 0, 0, 30],
        svg: (lt, t) => { const q = E(lt, 0, T.roof5); return MX.plaza(lt, t, { front: NK.runner(lt, t, { x: lerp(900, 240, q), y: lerp(1320, 1400, q), k: lerp(1.5, 2.0, q) }) }); } },
      { at: T.roof5, z: [1.0, 1.25], pan: [0, 0, 0, -30],
        svg: (lt, t) => MX.roofPeek(lt, t, { rise: ease.out(E(lt, 0, 0.8)), mouth: E(lt, T.jaw5 - T.roof5, T.jaw5 - T.roof5 + 0.6), tongue: E(lt, T.jaw5 - T.roof5 + 0.2, T.jaw5 - T.roof5 + 0.8), eyes: E(lt, 0.2, 0.4) }) },
      { at: T.leap5, z: [1.0, 1.1], pan: [0, 0, 0, 0],
        svg: (lt, t) => { const q = E(lt, 0, 0.9); return NK.defs() + NK.sky(t, { mx: 700, my: 560, mr: 330 }) + MX.chupaFront(lt, t, { x: 540, y: lerp(800, 980, ease.in(q)), k: lerp(0.9, 2.6, ease.in(q)), mouth: 0.6 * E(lt, 0.3, 1.0), tongue: 0.5 * E(lt, 0.3, 1.0) }); } },
    ],
    fx: lt => NK.vignette(0.58) + (lt >= T.leap5 && lt < T.leap5 + 0.2 ? rays(lt, 40, '#fff', 0.15 * (1 - (lt - T.leap5) / 0.2), 700) : '') + (lt >= T.leap5 + 0.8 && lt < T.leap5 + 0.95 ? wash('#fff', 0.3 * (1 - (lt - T.leap5 - 0.8) / 0.15)) : ''),
    sfx: [
      ['wind', 0, D[4], 0.07], ['pant', 0, T.roof5, 0.14, 3.4], ...steps(0.3, T.roof5 - 0.1, 0.33, 0.24, 0.3),
      ...hearts(hits(0.1, T.roof5, 0.45), 0.6, 0.75),
      ['riser', 2.2, T.leap5 - 2.2, 0.22], ['claws', T.roof5 + 0.05, 1.9, 0.22, 11], ['thud', T.roof5 + 0.45, 0.3], ['stinger', T.roof5 + 0.45, 1.3, 0.16], ['roar', T.jaw5, 1.4, 0.24],
      ...hearts(hits(T.roof5 + 0.4, T.leap5, 0.4), 0.7, 0.88),
      ['whoosh', T.leap5 - 0.1, 0.4, 0.4], ['boom', T.leap5 + 0.8, 0.5], ['thud', T.leap5 + 0.8, 0.6], ['crash', T.leap5 + 0.8, 0.18],
    ],
    shake: [[T.roof5 + 0.4, 0.25, 6], [T.leap5, 0.2, 5], [T.leap5 + 0.8, 0.5, 11]],
  },
  { // 6 Mini-Schleife „Und jetzt?“: Lehmmauer, verriegeltes Tor, die Tasche fällt, die Handschuhe blitzen, ein Stachel-Schatten wächst über Yusuf
    dur: D[5], trans: 'cut',
    cap: ['Eine *Mauer.*', 'Kein *Ausweg.*', 'Heißer Atem im Nacken.'],
    capT: C[5],
    shots: [
      { at: 0, z: [1.0, 1.1], pan: [0, 0, 0, 0],
        svg: (lt, t) => MX.wall(lt, t, { front: NK.yusuf(lt, t, { x: 540, y: 1180, k: 1.0, fear: 1, pant: 1, bag: false, run: false, red: 0.3 }) +
          NK.bag(lt, t, { x: 700, y: 1480, k: 0.9, fall: T.gate6, ground: 1760 }) + NK.glint(640, 1735, 100, (lt - T.gate6 - 0.28) / 0.45) }) },
      { at: T.shadow6, z: [1.0, 1.2], pan: [0, 0, 0, -20],
        svg: (lt, t) => MX.wall(lt, t, { shadow: lerp(0.55, 1.9, E(lt, 0, D[5] - T.shadow6)), sy: 980,
          front: NK.yusuf(lt, t, { x: 540, y: 1290, k: 1.5, fear: 1, pant: 1, bag: false, run: false, red: 1 }) }) },
    ],
    fx: lt => NK.vignette(0.6) + (lt >= T.shadow6 ? wash('#ff1020', 0.05 + 0.05 * Math.sin(lt * 9)) : ''),
    sfx: [
      ['wind', 0, D[5], 0.07], ['pant', 0, D[5], 0.2, 3.4],
      ...hearts(hits(0.2, D[5] - 0.1, 0.22), 0.6, 0.95),
      ['thud', T.gate6, 0.35], ['clunk', T.gate6 + 0.12, 0.3], ['sparkle', T.gate6 + 0.28, 0.12],
      ['roar', T.shadow6 + 0.05, D[5] - T.shadow6, 0.22], ['riser', T.shadow6 + 0.05, D[5] - T.shadow6, 0.26], ['hiss', T.shadow6, D[5] - T.shadow6, 0.07],
    ],
    shake: [[T.gate6, 0.2, 6]],
  },
  { // 7 Höhepunkt: das Maul öffnet sich, Yusufs Augen mit roter Spiegelung, Lider zu, das Maul rast auf die Kamera zu; harter Schnitt auf Schwarz
    dur: D[6], trans: 'cut',
    cap: ['Das *Maul* öffnete sich.', 'Yusuf schloss die *Augen.*', 'Und *dann…*'],
    capT: C[6],
    shots: [
      { at: 0, z: [1.0, 1.15], pan: [0, 0, 0, 0],
        svg: (lt, t) => NK.defs() + NK.sky(t, { mx: 540, my: 360, mr: 300 }) +
          MX.chupaFront(lt, t, { x: 540, y: 1000, k: 2.5 + 0.5 * E(lt, 0, T.shut7 - 0.05), mouth: E(lt, 0.35, T.shut7 - 0.33), tongue: 0.8 * E(lt, 0.8, 1.8) }) },
      { at: T.shut7 - 0.03, z: [1.0, 1.12], pan: [0, 0, 0, 0],
        svg: (lt, t) => NK.eyeClose(lt, t, { shut: E(lt, 0.5, 0.85), red: 1 }) },
      { at: T.then7 - 0.08, z: [1.0, 1.0], pan: [0, 0, 0, 0],
        svg: (lt, t) => NK.defs() + NK.sky(t, { mx: 540, my: 360, mr: 300 }) +
          MX.chupaFront(lt, t, { x: 540, y: 1000, k: 3.0 + 8 * Math.pow(E(lt, 0, 1.0), 2.2), mouth: 1, tongue: 1 }) },
    ],
    fx: lt => NK.vignette(0.62) + (lt >= T.shut7 && lt < T.then7 ? wash('#ff1020', 0.06 + 0.05 * Math.sin(lt * 14)) : '') + (lt >= T.then7 ? rays(lt, 60, '#fff', 0.2 * E(lt, T.then7, T.then7 + 0.8), 500) : ''),
    sfx: [
      ['wind', 0, D[6], 0.06], ...hearts(hits(0.1, D[6] - 0.1, 0.2), 0.75, 1.0),
      ['riser', 0.2, D[6] - 0.4, 0.3], ['roar', T.jaw7 + 0.3, 2.4, 0.3], ['hiss', 0.4, 1.6, 0.08],
      ['stinger', T.then7, 0.9, 0.22], ['boom', T.then7 + 0.02, 0.7],
    ],
    shake: [[T.jaw7, 0.5, 5], [T.then7, 1.0, 9]],
  },
  { // 8 Bruch: Schwarz, völlige Stille (harte Stille per cfg.mute)
    dur: D[7], trans: 'cut', cap: [], capT: [],
    shots: [{ at: 0, z: [1, 1], svg: () => BLACK }],
    fx: () => '', sfx: [],
  },
  { // 9 Head Fake (Ego, grell): „Ey… ich mach seit zwei Jahren Boxen.“ Plattenkratzer, Mariachi; der Chupacabra hängt als Piñata an der Schnur, die Fäuste stoßen zusammen
    dur: D[8], trans: 'cut',
    cap: ['Ey… ich mach seit', '*zwei Jahren* Boxen.'],
    capT: C[8],
    shots: [
      { at: 0, z: [1.12, 1.0], pan: [0, 0, 0, 0],
        svg: (lt, t) => {
          const bm = lt < T.box9 ? ease.out(E(lt, T.box9 - 0.65, T.box9)) : E(-lt, -T.box9 - 0.45, -T.box9);
          const face = lt < 0.45 ? 'cocky' : lt < T.box9 ? 'confused' : 'scared';
          return MXB.fiesta(lt, t, { cheer: 0.3 }) + FIG(lt, t, lt >= T.box9 ? [[T.box9, 'R', 1.4]] : [], { face, sweat: lt > 1.0 ? (lt > T.box9 ? 3 : 1) : 0, look: lt < 1.2 ? [0, 0] : [0, 0.5], wob: lt > T.box9 ? 1 : 0 }) +
            NK.gloves(lt, t, { bump: bm });
        } },
    ],
    fx: lt => wash('#fff', 0.7 * Math.exp(-lt * 14)) + (lt >= T.box9 && lt < T.box9 + 0.06 ? NEG : '') + (lt >= T.box9 + 0.04 && lt < T.box9 + 0.4 ? rays(lt, 50, '#fff', 0.45 * (1 - (lt - T.box9 - 0.04) / 0.36), 340) : '') + NK.pow(lt, T.box9, 'KLONK!', 540, 600, { r: 240, rot: -6 }),
    sfx: [
      ['vinyl', 0, 0.5], ['cheer', 0.9, 2.6, 0.1], ['gasp', 0.5, 0.2, 0.8],
      ['bellbox', T.box9, 0.3, 1], ['punch', T.box9, 0.35, 0.8], ['gasp', T.box9 + 0.1, 0.28, 0.9], ['boing', T.box9 + 0.15, 0.25],
    ],
    shake: [[T.box9, 0.35, 10]],
  },
  { // 10 Auflösung 1: „Ich hau dich wie eine Piñata! Alle Bonbons raus!“ – Schläge, bei jedem fliegen Bonbons, bei „Bonbons“ Bonbonregen
    dur: D[9], trans: 'cut',
    cap: ['Ich hau dich wie eine *Piñata!*', 'Alle *Bonbons* raus!'],
    capT: C[9],
    shots: [
      { at: 0, z: [1.0, 1.06], pan: [0, 0, 0, 0],
        svg: (lt, t) => {
          const H = T.h10, c = H[2][0], bb = H[5][0], h = hands(lt, H), face = lt < H[0][0] ? 'scared' : lt < c ? 'confused' : 'dizzy';
          return MXB.fiesta(lt, t, { cheer: 0.8 }) + FIG(lt, t, H, { face, fringe: lt < c ? 1 : lt < bb ? 0.7 : 0.4, tongue: lt > c, stars: lt > c, sweat: lt < c ? 2 : 0 }) +
            MXB.candy(lt, BURSTS(H)) + MXB.candyRain(lt, bb + 0.05, { n: 40 }) + NK.gloves(lt, t, { L: h.L, R: h.R });
        } },
    ],
    fx: lt => impacts(lt, T.h10),
    sfx: (() => {
      const H = T.h10, out = [['cheer', H[2][0] - 0.4, 2.0, 0.12]];
      H.forEach(([tp, , pw]) => out.push(['whoosh', tp - 0.09, 0.3, 0.25 + 0.05 * pw], ['punch', tp, 0.5 + 0.2 * pw, pw], ['rattle', tp + 0.03, 0.18, 0.7], ['sparkle', tp + 0.12, 0.1]));
      out.push(['smack', H[2][0] + 0.02, 0.3], ['smack', H[6][0] + 0.02, 0.35], ['boing', H[0][0] + 0.03, 0.22], ['boing', H[2][0] + 0.07, 0.25], ['gasp', H[2][0] + 0.07, 0.28, 0.8], ['whoosh', H[6][0] + 0.1, 0.6, 0.4], ['rattle', H[6][0] + 0.2, 0.6, 0.7]);
      return out;
    })(),
    shake: T.h10.map(([x, , pw]) => [x, pw >= 3 ? 0.55 : pw >= 2 ? 0.4 : 0.15, pw >= 3 ? 16 : pw >= 2 ? 13 : 5]),
  },
  { // 11 Auflösung 2: „Ey, Chupacabra? Du bist doch nur ein Kojote mit Räude! Zwei Jahre Boxen, mein Freund!“ – das Kostüm fällt ab, ein dünner Kojote, Hagel von Schlägen, K.O.
    dur: D[10], trans: 'cut',
    cap: ['Ey, Chupacabra?', 'Du bist doch nur ein *Kojote* mit Räude!', 'Zwei Jahre *Boxen,* mein Freund!'],
    capT: C[10],
    shots: [
      { at: 0, z: [1.0, 1.08], pan: [0, 0, 0, 0],
        svg: (lt, t) => {
          const H = T.h11.map((x, i, A) => [x, i % 2 ? 'L' : 'R', i === A.length - 1 ? 4 : 1.2, i === A.length - 1 ? 'K.O.!' : 'PAFF!']), ko = T.h11[T.h11.length - 1], q = lt - ko, fly = E(q, 0, 0.14);
          const bald = E(lt, T.koj11, T.koj11 + 0.7), h = hands(lt, H);
          const face = lt >= ko ? 'ko' : lt >= T.koj11 + 0.5 ? 'mange' : 'dizzy';
          return MXB.fiesta(lt, t, { cheer: 1 }) + FIG(lt, t, H, { face, fringe: 0.4 * (1 - bald), bald, stars: lt < T.koj11 || lt >= ko, sweat: face === 'mange' ? 1 : 0, tongue: lt < T.koj11, k: 1.1 * (1 - 0.1 * fly) }) +
            MXB.candy(lt, BURSTS(H.slice(0, -1)).concat([[ko, 540, 840, 30, 3]])) + MXB.candyRain(lt, ko + 0.1, { n: 44 }) +
            NK.gloves(lt, t, { L: h.L, R: h.R, guard: lt >= ko ? 0.6 : 1 });
        } },
    ],
    fx: lt => {
      const ko = T.h11[T.h11.length - 1], H = T.h11.map((x, i, A) => [x, i % 2 ? 'L' : 'R', i === A.length - 1 ? 4 : 1.2, i === A.length - 1 ? '' : 'PAFF!']);
      return impacts(lt, H) + (lt >= ko && lt < ko + 0.06 ? NEG : '') + (lt >= ko + 0.02 && lt < ko + 0.48 ? rays(lt, 64, '#fff', 0.5 * (1 - (lt - ko - 0.02) / 0.46), 280) : '') + NK.pow(lt, ko, 'K.O.!', 540, 640, { r: 330, rot: -7, dur: 1.0, col: '#ffe14a', col2: '#ff3b3b' });
    },
    sfx: (() => {
      const ko = T.h11[T.h11.length - 1], out = [['cheer', 0.2, D[10] - 0.4, 0.14], ['down', T.koj11, 0.9, 0.12], ['boing', T.koj11 + 0.05, 0.25], ['gasp', T.koj11 + 0.2, 0.3, 0.8], ['cheer', T.koj11 + 0.4, 1.4, 0.2]];
      T.h11.forEach((tp, i) => out.push(['whoosh', tp - 0.09, 0.3, i === T.h11.length - 1 ? 0.45 : 0.25], ['punch', tp, i === T.h11.length - 1 ? 1.0 : 0.5, i === T.h11.length - 1 ? 2.6 : 1.1], ['sparkle', tp + 0.1, 0.1]));
      out.push(['smack', ko + 0.02, 0.4], ['bellbox', ko + 0.06, 0.35, 3], ['trumpet', ko + 0.1, 0.5], ['cheer', ko + 0.15, 2.2, 0.26], ['boing', ko + 0.6, 0.2]);
      return out;
    })(),
    shake: [...T.h11.map((x, i, A) => [x, i === A.length - 1 ? 0.7 : 0.14, i === A.length - 1 ? 18 : 5]), [T.koj11, 0.25, 6]],
  },
  { // 12 Antwort auf die große Frage: Haus von Abuela Rosa, die Tür geht auf, warmes Licht, Abuela mit Kochlöffel, Yusuf lächelt
    dur: D[11], trans: 'cut',
    cap: ['Zweihundert Meter.', '*Geschafft.*'],
    capT: C[11],
    shots: [
      { at: 0, z: [1.0, 1.08], pan: [0, 0, 0, 0],
        svg: (lt, t) => MXB.abuela(lt, t, { open: E(lt, T.door12, T.door12 + 0.5),
          front: NK.yusuf(lt, t, { x: 540, y: 1590, k: 1.05, fear: 0, pant: 0.25, run: false, smile: true, look: [0, 4], bag: true }) }) },
    ],
    fx: lt => (lt >= C[11][1] && lt < C[11][1] + 0.15 ? wash('#fff', 0.35 * (1 - (lt - C[11][1]) / 0.15)) : ''),
    sfx: [['keys', 0.75, 0.22, 1.2], ['sparkle', C[11][1], 0.1], ['door', T.door12, 0.45], ['cheer', 2.0, 1.2, 0.1]],
    shake: [],
  },
  { // 13 Re-Hook: wieder dunkel, Fluss, Nebel, eine weiße Gestalt mit langem schwarzem Haar am Ufer hebt den Kopf – La Llorona
    dur: D[12], trans: 'cut',
    cap: ['Doch vom Fluss hörte man ein *Weinen.*'],
    capT: C[12],
    shots: [
      { at: 0, z: [1.0, 1.14], pan: [0, 0, 0, -20],
        svg: (lt, t) => MX.river(lt, t, { raise: E(lt, 0.6, T.see13) }) },
    ],
    fx: lt => NK.vignette(0.65) + (lt >= T.see13 && lt < T.see13 + 0.18 ? wash('#7fe0ff', 0.2 * (1 - (lt - T.see13) / 0.18)) : ''),
    sfx: [
      ['wind', 0, D[12], 0.1], ['wail', T.wail13, D[12] - T.wail13, 0.3], ...hearts(hits(0.3, T.see13, 0.4), 0.6, 0.8),
      ['stinger', T.see13, 1.5, 0.24], ['boom', T.see13, 0.7],
    ],
    shake: [[T.see13, 0.5, 8]],
  },
  { // 14 Abspann: Schwarz, zwei kalte Augen blinzeln langsam, Herzschlag; „Folge mir für Folge drei.“
    dur: D[13], trans: 'cut',
    cap: ['Folge mir für Folge *drei.*'],
    capT: C[13],
    shots: [{ at: 0, z: [1.0, 1.04], pan: [0, 0, 0, 0], svg: (lt, t) => BLACK + MX.eyesCold(540, 820, 360, 50, E(lt, 0, 0.4), ((lt * 0.55) % 1) > 0.88 ? 0.12 : 1) }],
    fx: () => NK.vignette(0.5),
    sfx: [['wind', 0, D[13], 0.06], ...hearts(hits(0.3, D[13] - 0.2, 0.8), 0.5, 0.45)],
    shake: [],
  },
];

histVideo({
  rain: false, embers: false, noPill: true, captionStyle: 'toon', grade: 0.4,
  mix: { sfx: 0.95, vox: 0.8, music: 2.0, master: 0.95, duckMusic: 0.45 },   // Stimme/Musik/Effekte im selben Verhältnis wie beim Nachtkrapp (Stems: Effekte −21,1, Musik −18,2, Stimme −14,7 LUFS)
  // Stimmen: Erzähler bis 40 s, Yusuf ab 40 s; Szene 8 (Index 7) ist stumm und fest verankert (39,4 s), Szene 9 beginnt bei 40,0 s
  voice: {
    pause: [0.35, 0.8, 1.3, 1.3, 1.5, 1.0, 0.2, 0, 0, 0, 0, 0, 0, 0],
    firstWord: { 0: 0.25, 1: 0.3, 2: 0.4, 3: 0.45, 4: 0.45, 5: 0.5, 6: 0.4, 8: 0.45, 9: 0.15, 10: 0.2, 11: 0.35, 12: 0.2, 13: 0.4 },
    anchors: { 7: 39.4 },
    tail: { 8: 0.6, 9: 0.35, 10: 1.0, 11: 0.5, 12: 0.3 },
  },
  mute: at => [[at(7), at(8)]],     // 0,6 s völlige Stille vor dem Bruch
  music(at) {
    const a = i => at(i), T1 = a(7);
    const K1 = T.chupa1, P2 = a(1) + T.q2, STILL = a(2) + T.still3, EY = a(2) + T.eyes3, ND = a(3) + T.needles4, EY4 = a(3) + T.eyes4;
    const RF = a(4) + T.roof5, LP = a(4) + T.leap5, LD = a(4) + T.leap5 + 0.8, SH = a(5) + T.shadow6, TH = a(6) + T.then7;
    const FS = a(8) + 0.9, KO = a(10) + T.h11[T.h11.length - 1], FE = KO + 0.2;
    return [
      ['dread', 0, T1, {
        bpm: 96,
        arc: [[0, 0.55], [K1 - 0.05, 0.62], [K1, 0.92], [a(1) - 0.05, 0.8], [a(1), 0.62], [P2 - 0.05, 0.72], [P2, 0.82], [a(2) - 0.12, 0.96], [a(2) - 0.03, 0.1],
          [STILL - 0.1, 0.18], [STILL, 0.08], [EY - 0.05, 0.3], [EY, 1], [a(3) - 0.02, 0.9], [a(3), 0.6], [EY4, 0.66], [ND - 0.05, 0.72], [ND, 0.95], [a(4), 0.7], [RF, 0.85], [LP - 0.05, 0.9], [LP, 0.95], [LD, 1], [a(5) - 0.05, 0.9], [a(5), 0.85], [SH, 0.92], [a(6), 0.96], [TH, 1], [T1, 1]],
        sync: [K1, a(1), P2, EY, a(3), ND, RF, LD, a(5), a(6), TH],
        hits: [[0, 0.5], [K1, 1], [a(1), 0.5], [P2, 0.5], [EY, 1], [a(3), 0.4], [ND, 0.8], [RF, 0.6], [LP, 0.5], [LD, 1], [a(5), 0.6], [SH, 0.6], [a(6), 0.7], [TH, 1]],
        shepard: [[P2, a(2) - 0.12], [STILL + 0.3, EY + 0.1], [a(4) + 1.2, LD], [SH, T1 - 0.3]],
        gaps: [[a(2) - 0.03, a(2) + 0.35], [STILL - 0.1, STILL + 0.9]],
        mix: {},
      }],
      ['mariachi', FS, FE - FS, {
        bpm: 116, vol: 1.1,
        hits: [[a(8) + T.box9 - FS, 0.8], ...T.h10.map(x => [a(9) + x[0] - FS, x[2] >= 3 ? 1 : x[2] >= 2 ? 0.9 : 0.5]), [a(10) + T.koj11 - FS, 0.7], [KO - FS, 1]],
        stop: KO - FS,
      }],
      ['mariachi', a(11) + 0.05, 3.2, { bpm: 116, vol: 0.7, stop: 3.15 }],
      ['dread', a(12), a(13) - a(12), { bpm: 96, arc: [[0, 0.3], [T.see13 - 0.1, 0.5], [T.see13, 1], [a(13) - a(12), 1]], hits: [[T.see13, 1]], mix: {} }],
    ];
  },
  scenes: SCENES,
});
