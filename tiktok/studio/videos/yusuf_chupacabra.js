// „Yusuf und der Chupacabra“ – komplettes Video (Deutsch, ≈ 66 s), Drehbuch: tiktok/scripts/yusuf_chupacabra_drehbuch.md (Folge 2 der Reihe), Neufassung 2026-12-12.
// Grafik nur als SVG-Zeichnung durch Claude, ohne fal.ai: dunkler Comic-Anime-Stil wie Death Note, Mexiko bei Nacht (styles/toon_nk.js, toon_nk2.js, toon_nk4.js, toon_nk5.js, toon_nk7.js)
// bis Sekunde 40, dann der Bruch: dasselbe Setting (die Sackgasse mit dem Tor), nur heller, Yusuf ist Ringer, gibt dem Chupacabra einen Suplex, grillt ihn und macht ein Sandwich daraus.
// Ton: finstere Jagdmusik (MUSIC.dread) bis 39,4 s, bei jeder Nennung von „Chupacabra“ leise, düstere mexikanische Gitarre und Trompete (MUSIC.mexdark),
// dann 0,6 s harte Stille, Plattenkratzer und Mariachi (MUSIC.mariachi), im Re-Hook wieder dread.
// Stimmen (ElevenLabs): Erzähler (Mike) bis 40 s und im Re-Hook, Yusuf (Timon) ab 40 s. Die Szenenlängen entsprechen der Stimme (align_voice.py),
// alle Zeiten in den Szenen sind Szenenzeiten in Sekunden und stehen gesammelt in D, C und T. Abspann ohne Kanalname (Kanal für diese Videos noch offen).
const NK = TOON.nk, MX = NK.mx, MXB = NK.mxb, bump = NK.bump, rays = NK.rays;
NK.item = 'boots';   // Yusuf ist Ringer: in der Tasche hängen Ringerstiefel statt Boxhandschuhe (gepflanztes Detail)
const wash = (col, a) => `<rect width="1080" height="1920" fill="${col}" opacity="${a.toFixed(3)}"/>`;
const NEG = `<rect width="1080" height="1920" fill="#fff" style="mix-blend-mode:difference"/>`;
const BLACK = '<rect x="-400" y="-400" width="1900" height="2700" fill="#000"/>';
const hits = (a, b, dt) => { const r = []; for (let x = a; x < b - 1e-6; x += dt) r.push(+x.toFixed(3)); return r; };
const steps = (a, b, dt, v0, v1) => hits(a, b, dt).map((x, i, A) => ['step', x, +(v0 + (v1 - v0) * i / Math.max(1, A.length - 1)).toFixed(3)]);
const hearts = (list, v0, v1) => list.map((x, i) => ['heart', x, +(v0 + (v1 - v0) * i / Math.max(1, list.length - 1)).toFixed(3)]);
const E = (x, a, b) => clamp((x - a) / (b - a), 0, 1);

// ---------- Zeiten: Szenenlängen (nach der Stimme), Satzanfänge der Untertitel und Schlüsselwörter (Szenenzeit) ----------
const D = [6.771, 4.807, 6.792, 5.135, 6.512, 5.072, 4.31, 0.6, 4.97, 3.37, 3.954, 3.92, 3.33, 2.66, 3.796];
const C = [[0.25, 2.41, 4.09], [0.3, 1.351, 3.071], [0.4, 2.04, 3.84], [0.45, 2.516], [0.451, 1.914, 3.007], [0.5, 1.25, 2.41], [0.401, 1.915, 3.395], [], [0.451, 2.611], [0.151], [0.201, 1.755], [0.201, 1.081, 2.201], [0.351, 1.871], [0.201], [0.401]];
const T = {
  chupa1: 5.13,                                  // S1: „Chupacabra“
  q2: 3.07,                                      // S2: „Schafft er es?“ (Wechsel zum nahenden Chupacabra)
  still3: 3.12, eyes3: 4.08,                     // S3: „verstummen“ (Ziegen verstummen), „Chupacabra“ (rote Augen)
  rustle4: 0.7, eyes4: 1.66, needles4: 3.02,     // S4: Rascheln, „Kakteen“ (Augen), „Stacheln“
  roof5: 3.01, jaw5: 3.99, leap5: 4.75,          // S5: „Doch“ (Dach), „wartete“ (Maul auf), Sprung (Landung 0,8 s später)
  gate6: 1.57, shadow6: 2.41,                    // S6: „Ausweg“ (Tor, Tasche fällt), „Heißer Atem“ (Schatten wächst)
  jaw7: 0.52, shut7: 1.93, then7: 3.52,          // S7: „Maul“, „Yusuf schloss die Augen“, „dann“
  ring9: 3.5,                                    // S9: „Jahren“ – die Fäuste stoßen zusammen
  sp10: { grab: 0.5, lift: 1.1, up: 1.55, slam: 1.95 },   // S10: Hände packen zu, „Suplex“ hebt ihn hoch (aus dem Bild), Aufprall am Ende des Wortes
  flip11: [1.19, 2.47],                          // S11: „Akh“ und „Gundi“ – die Zange wendet den Chupacabra auf dem Grill
  sw12: { tL: 0.5, tT: 0.78, tC: 1.1, tG: 1.44, tB: 2.0, lift: 2.3, crack: 2.52 },   // S12: Salat, Tomate, Chupacabra, Gummibärchen („Haribo“), oberes Brötchen, hochheben, „Rücken“ = es knackt
  door12: 1.3,                                   // S13: Tür geht auf
  chupa5: 3.27,                                  // S5: „Chupacabra“ (für die leise mexikanische Musik, Videozeit 26,78 s)
  wail13: 0.9, see13: 2.0,                       // S14: Weinen (ab „hörte“), Blick der Weinenden (bei „Weinen“)
};

// ---------- helle Welt: Staubwolke, Bodenschatten ----------
const INKC = NK.C.ink;
const dustCloud = (lt, t0, x, y, n = 9, spread = 430) => {
  const q = lt - t0; if (q < 0 || q > 1.2) return '';
  let o = '';
  for (let i = 0; i < n; i++) {
    const sd = i % 2 ? 1 : -1, u = (i + 1) / n, r = 34 + 70 * E(q, 0, 0.7) * (0.55 + u * 0.7), dx = sd * spread * u * ease.out(E(q, 0, 0.6)), dy = -40 * u - 70 * E(q, 0, 0.9);
    o += `<circle cx="${(x + dx).toFixed(1)}" cy="${(y + dy).toFixed(1)}" r="${r.toFixed(1)}" fill="#d8c9a8" stroke="${INKC}" stroke-width="5" opacity="${(0.92 * (1 - E(q, 0.35, 1.2))).toFixed(3)}"/>`;
  }
  return o;
};

const SCENES = [
  { // 1 Stakes: Yusuf rennt durch die Gasse, auf dem Dach rechts läuft der Chupacabra als Silhouette vor dem Mond (Füße auf dem Dach, er schwebt nicht); bei „Chupacabra“ Nahaufnahme mit Schlag
    dur: D[0],
    cap: ['Mexiko. *Mitternacht.*', 'Yusuf rannte um sein *Leben.*', 'Hinter ihm: der *Chupacabra.*'],
    capT: C[0],
    shots: [
      { at: 0, z: [1.0, 1.14], pan: [0, 0, 0, 60],
        svg: (lt, t) => MX.street(lt, t, { mx: 700, my: 460, mr: 300,
          front: MX.roofRun(lt, t, { x: lerp(1240, 800, E(lt, 0.2, T.chupa1)), k: 0.85, roofY: 604, mouth: 0.55, tongue: 0.5 }) +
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
  { // 9 Head Fake (Ego, hell): „Digga, der kann mir gar nichts. Ich ring schon seit zwei Jahren.“ Plattenkratzer, Mariachi; derselbe Chupacabra steht jetzt albern in der hellen Sackgasse, Yusufs Fäuste stoßen zusammen
    dur: D[8], trans: 'cut',
    cap: ['Digga, der kann *mir gar nichts.*', 'Ich ring schon seit *zwei Jahren.*'],
    capT: C[8],
    shots: [
      { at: 0, z: [1.1, 1.0], pan: [0, 0, 0, 0],
        svg: (lt, t) => {
          const bm = lt < T.ring9 ? ease.out(E(lt, T.ring9 - 0.65, T.ring9)) : E(-lt, -T.ring9 - 0.45, -T.ring9);
          const face = lt < 0.9 ? 'cocky' : lt < T.ring9 ? 'confused' : 'scared', back = lt > T.ring9 ? E(lt, T.ring9, T.ring9 + 0.3) : 0;
          return MXB.wallB(lt, t, { front:
            MXB.sillyChupa(lt, t, { x: 540, y: 960, k: 1.0 - 0.08 * back, face, fringe: 0, sweat: lt > 1.3 ? (lt > T.ring9 ? 3 : 1) : 0, look: lt < 1.6 ? [0, 0] : [0, 0.5], wob: lt > T.ring9 ? 1 : 0 }) +
            NK.fists(lt, t, { bump: bm }) });
        } },
    ],
    fx: lt => wash('#fff', 0.7 * Math.exp(-lt * 14)) + (lt >= T.ring9 && lt < T.ring9 + 0.06 ? NEG : '') + (lt >= T.ring9 + 0.04 && lt < T.ring9 + 0.4 ? rays(lt, 50, '#fff', 0.45 * (1 - (lt - T.ring9 - 0.04) / 0.36), 340) : '') + NK.pow(lt, T.ring9, 'KLONK!', 540, 600, { r: 240, rot: -6 }),
    sfx: [
      ['vinyl', 0, 0.5], ['gasp', 0.5, 0.2, 0.8],
      ['punch', T.ring9, 0.35, 0.8], ['gasp', T.ring9 + 0.1, 0.28, 0.9], ['boing', T.ring9 + 0.15, 0.25],
    ],
    shake: [[T.ring9, 0.35, 10]],
  },
  { // 10 Auflösung 1: „Das gibt einen Suplex!“ – die Hände packen zu, der Chupacabra fliegt nach oben aus dem Bild und kracht von oben auf den Boden
    dur: D[9], trans: 'cut',
    cap: ['Das gibt einen *Suplex!*'],
    capT: C[9],
    shots: [
      { at: 0, z: [1.0, 1.06], pan: [0, 0, 0, 0],
        svg: (lt, t) => {
          const SP = T.sp10, reach = E(lt, SP.grab - 0.3, SP.grab + 0.05), pull = 1 - E(lt, SP.up, SP.up + 0.3), ext = reach * pull;
          let y = 960, rot = 0, face = 'scared', k = 1.0, sx = 1, sy = 1, wob = 0, lying = false;
          if (lt >= SP.lift && lt < SP.slam) {
            const u = E(lt, SP.lift, SP.up), v = E(lt, SP.slam - 0.34, SP.slam);
            if (lt < SP.slam - 0.34) { y = 960 - 1700 * ease.in(u); rot = -200 * ease.in(u); }
            else { y = -740 + 1990 * v * v; rot = -200 - 70 * v; }
            face = 'scared';
          } else if (lt >= SP.slam) {
            const q = lt - SP.slam; lying = true;
            y = 1250 + 40 * Math.sin(Math.min(1, q * 7) * Math.PI) * Math.exp(-q * 5) * -1; rot = 90; face = 'ko';
            sy = 1 - 0.18 * Math.exp(-q * 14); sx = 1 + 0.12 * Math.exp(-q * 14);
          } else { wob = reach; }
          const shadow = lt >= SP.slam - 0.34 && lt < SP.slam ? `<ellipse cx="540" cy="1430" rx="${(120 + 340 * E(lt, SP.slam - 0.34, SP.slam)).toFixed(0)}" ry="${(30 + 50 * E(lt, SP.slam - 0.34, SP.slam)).toFixed(0)}" fill="#000" opacity="${(0.55 * E(lt, SP.slam - 0.34, SP.slam)).toFixed(2)}"/>` : '';
          const chupa = (lt >= SP.up && lt < SP.slam - 0.34) ? '' : MXB.sillyChupa(lt, t, { x: 540, y, k, rot, sx, sy, face, fringe: 0, stars: lying && lt > SP.slam + 0.1, tongue: lying, wob, sweat: lt < SP.lift ? 3 : 0 });
          return MXB.wallB(lt, t, { front: shadow + chupa + dustCloud(lt, SP.slam, 540, 1430) + NK.fists(lt, t, { L: ext, R: ext, guard: lt >= SP.slam ? 0.6 : 0.3 }) });
        } },
    ],
    fx: lt => {
      const SP = T.sp10;
      return (lt >= SP.slam && lt < SP.slam + 0.06 ? NEG : '') + (lt >= SP.slam + 0.02 && lt < SP.slam + 0.48 ? rays(lt, 64, '#fff', 0.5 * (1 - (lt - SP.slam - 0.02) / 0.46), 300) : '') +
        NK.pow(lt, SP.slam, 'RUMMS!', 540, 640, { r: 300, rot: -7, dur: 1.0, col: '#ffe14a', col2: '#ff3b3b' });
    },
    sfx: (() => {
      const SP = T.sp10;
      return [['whoosh', SP.grab - 0.12, 0.3, 0.3], ['gasp', SP.grab, 0.3, 0.8], ['whoosh', SP.lift, 0.5, 0.55], ['whoosh', SP.slam - 0.38, 0.4, 0.5],
        ['boom', SP.slam, 0.9], ['punch', SP.slam, 1.0, 2.6], ['smack', SP.slam + 0.02, 0.5], ['down', SP.slam + 0.2, 0.9, 0.12], ['boing', SP.slam + 0.55, 0.25]];
    })(),
    shake: [[T.sp10.slam, 0.7, 20]],
  },
  { // 11 Auflösung 2: „Ich bin doch ein Akh und das ist ein Gundi!“ – der Chupacabra liegt auf dem Grill, bei „Akh“ und „Gundi“ wendet ihn die Zange, große Flamme
    dur: D[10], trans: 'cut',
    cap: ['Ich bin doch ein *Akh*', 'und das ist ein *Gundi!*'],
    capT: C[10],
    shots: [
      { at: 0, z: [1.0, 1.06], pan: [0, 0, 0, 0],
        svg: (lt, t) => {
          const [f1, f2] = T.flip11, u1 = E(lt, f1, f1 + 0.42), u2 = E(lt, f2, f2 + 0.42);
          const hop = Math.sin(Math.PI * u1) * 250 * (u1 < 1 ? 1 : 0) + Math.sin(Math.PI * u2) * 330 * (u2 < 1 ? 1 : 0);
          const cook = 0.22 + 0.38 * u1 + 0.4 * u2, yC = 1218 - hop, rot = 90 + 180 * (ease.out(u1) + ease.out(u2));
          const face = lt >= f2 + 0.5 ? 'ko' : lt >= f1 ? 'dizzy' : 'scared';
          const chupa = MXB.cooked(MXB.sillyChupa(lt, t, { x: 540 + 8 * Math.sin(lt * 40) * (lt < f1 - 0.3 ? 1 : 0), y: yC, k: 0.7, rot, face, fringe: 0, sweat: lt < f1 ? 3 : 0, tongue: lt >= f1, stars: lt >= f2 + 0.5 }), cook);
          const w = f => E(lt, f - 0.38, f - 0.1) * (1 - E(lt, f + 0.34, f + 0.64)), pres = Math.max(w(f1), w(f2));
          const tongs = NK.tongs(lt, t, { x: 700, y: yC + 40 + 760 * (1 - pres), ang: -16, open: pres > 0.85 && lt < f1 + 0.1 || pres > 0.85 && lt >= f2 - 0.1 && lt < f2 + 0.1 ? 0.15 : 0.85, len: 1100 });
          return MXB.grill(lt, t, { flame: 0.55 + 0.25 * (u1 + u2) / 2, on: chupa, burst: lt >= f2 ? f2 : f1, smoke: 0.6, front: tongs });
        } },
    ],
    fx: lt => {
      const [f1, f2] = T.flip11;
      return (lt >= f1 && lt < f1 + 0.4 ? wash('#ff9a2e', 0.28 * (1 - (lt - f1) / 0.4)) : '') + (lt >= f2 && lt < f2 + 0.5 ? wash('#ff9a2e', 0.4 * (1 - (lt - f2) / 0.5)) : '') +
        NK.pow(lt, f2, 'ZISCH!', 540, 560, { r: 240, rot: -8, col: '#ffe14a', col2: '#ff6a1c' });
    },
    sfx: (() => {
      const [f1, f2] = T.flip11;
      return [['sizzle', 0, D[10] - 0.2, 0.16], ['whoosh', f1 - 0.1, 0.3, 0.3], ['smack', f1 + 0.2, 0.3], ['gasp', f1 + 0.05, 0.28, 0.8], ['whoosh', f2 - 0.1, 0.3, 0.4], ['boom', f2, 0.6],
        ['smack', f2 + 0.22, 0.4], ['boing', f2 + 0.3, 0.25], ['down', f2 + 0.5, 0.9, 0.1]];
    })(),
    shake: [[T.flip11[0], 0.2, 5], [T.flip11[1], 0.4, 11]],
  },
  { // 12 Auflösung 3: „Hart auf hart hol ich Haribo, mein Rücken!“ – Sandwich: Salat, Tomate, der gegrillte Chupacabra, Gummibärchen, oberes Brötchen, beim „Rücken“ hebt Yusuf es hoch, es knackt
    dur: D[11], trans: 'cut',
    cap: ['Hart auf *hart*', 'hol ich *Haribo,*', 'mein *Rücken!*'],
    capT: C[11],
    shots: [
      { at: 0, z: [1.0, 1.08], pan: [0, 0, 0, 0],
        svg: (lt, t) => {
          const S1 = T.sw12, lift = ease.out(E(lt, S1.lift, S1.lift + 0.28)) * (1 - 0.4 * E(lt, S1.crack + 0.5, S1.crack + 1.1));
          return MXB.sandwich(lt, t, { tL: S1.tL, tT: S1.tT, tC: S1.tC, tG: S1.tG, tB: S1.tB, lift, face: 'ko',
            front: NK.gummies(lt, S1.tG, { n: 22, x: 540, y: 1100, v: 900, spread: 2.6, seed: 5 }) + NK.fists(lt, t, { guard: 0.5, L: E(lt, S1.lift - 0.25, S1.lift) * 0.4, R: E(lt, S1.lift - 0.25, S1.lift) * 0.4 }) });
        } },
    ],
    fx: lt => {
      const S1 = T.sw12;
      return (lt >= S1.tB && lt < S1.tB + 0.07 ? NEG : '') + (lt >= S1.tG && lt < S1.tG + 0.2 ? wash('#ffe14a', 0.3 * (1 - (lt - S1.tG) / 0.2)) : '') +
        NK.pow(lt, S1.crack, 'KRACK!', 540, 600, { r: 270, rot: -6, dur: 0.9, col: '#ffe14a', col2: '#ff3b3b' });
    },
    sfx: (() => {
      const S1 = T.sw12;
      return [['pop', S1.tL + 0.12, 0.3], ['pop', S1.tT + 0.12, 0.3], ['thud', S1.tC + 0.1, 0.5], ['smack', S1.tC + 0.12, 0.35], ['sparkle', S1.tG + 0.1, 0.1], ['sparkle', S1.tG + 0.22, 0.1], ['sparkle', S1.tG + 0.34, 0.1],
        ['thud', S1.tB + 0.08, 0.7], ['boing', S1.tB + 0.14, 0.2], ['whoosh', S1.lift, 0.3, 0.3], ['crack', S1.crack, 0.9], ['crack', S1.crack + 0.12, 0.6], ['gasp', S1.crack + 0.1, 0.3, 0.8], ['ding', S1.crack + 0.5, 0.18]];
    })(),
    shake: [[T.sw12.tB, 0.25, 8], [T.sw12.crack, 0.6, 14]],
  },
  { // 13 Antwort auf die große Frage: Haus von Abuela Rosa bei Nacht, die Tür geht auf, warmes Licht, Yusuf lächelt
    dur: D[12], trans: 'cut',
    cap: ['Zweihundert Meter.', '*Geschafft.*'],
    capT: C[12],
    shots: [
      { at: 0, z: [1.0, 1.08], pan: [0, 0, 0, 0],
        svg: (lt, t) => MXB.abuelaNight(lt, t, { open: E(lt, T.door12, T.door12 + 0.5),
          front: NK.yusuf(lt, t, { x: 540, y: 1590, k: 1.05, fear: 0, pant: 0.25, run: false, smile: true, look: [0, 4], bag: true }) }) },
    ],
    fx: lt => (lt >= C[12][1] && lt < C[12][1] + 0.15 ? wash('#fff', 0.35 * (1 - (lt - C[12][1]) / 0.15)) : ''),
    sfx: [['keys', 0.5, 0.22, 1.2], ['sparkle', C[12][1], 0.1], ['door', T.door12, 0.45]],
    shake: [],
  },
  { // 14 Re-Hook: wieder dunkel, Fluss, Nebel, eine weiße Gestalt mit langem schwarzem Haar am Ufer hebt den Kopf – La Llorona
    dur: D[13], trans: 'cut',
    cap: ['Doch vom Fluss hörte man ein *Weinen.*'],
    capT: C[13],
    shots: [
      { at: 0, z: [1.0, 1.14], pan: [0, 0, 0, -20],
        svg: (lt, t) => MX.river(lt, t, { raise: E(lt, 0.6, T.see13) }) },
    ],
    fx: lt => NK.vignette(0.65) + (lt >= T.see13 && lt < T.see13 + 0.18 ? wash('#7fe0ff', 0.2 * (1 - (lt - T.see13) / 0.18)) : ''),
    sfx: [
      ['wind', 0, D[13], 0.1], ['wail', T.wail13, D[13] - T.wail13, 0.3], ...hearts(hits(0.3, T.see13, 0.4), 0.6, 0.8),
      ['stinger', T.see13, 1.5, 0.24], ['boom', T.see13, 0.7],
    ],
    shake: [[T.see13, 0.5, 8]],
  },
  { // 15 Abspann: Schwarz, zwei kalte Augen blinzeln langsam, Herzschlag; „Folge mir für Folge drei.“
    dur: D[14], trans: 'cut',
    cap: ['Folge mir für Folge *drei.*'],
    capT: C[14],
    shots: [{ at: 0, z: [1.0, 1.04], pan: [0, 0, 0, 0], svg: (lt, t) => BLACK + MX.eyesCold(540, 820, 360, 50, E(lt, 0, 0.4), ((lt * 0.55) % 1) > 0.88 ? 0.12 : 1) }],
    fx: () => NK.vignette(0.5),
    sfx: [['wind', 0, D[14], 0.06], ...hearts(hits(0.3, D[14] - 0.2, 0.8), 0.5, 0.45)],
    shake: [],
  },
];

histVideo({
  rain: false, embers: false, noPill: true, captionStyle: 'toon', grade: 0.4,
  mix: { sfx: 0.95, vox: 0.8, music: 2.0, master: 0.95, duckMusic: 0.45 },   // Stimme/Musik/Effekte im selben Verhältnis wie beim Nachtkrapp (Stems: Effekte −21,1, Musik −18,2, Stimme −14,7 LUFS)
  // Stimmen: Erzähler bis 40 s, Yusuf ab 40 s; Szene 8 (Index 7) ist stumm und fest verankert (39,4 s), Szene 9 beginnt bei 40,0 s
  voice: {
    pause: [0.35, 0.8, 1.3, 1.3, 1.5, 1.0, 0.2, 0, 0, 0, 0, 0, 0, 0, 0],
    firstWord: { 0: 0.25, 1: 0.3, 2: 0.4, 3: 0.45, 4: 0.45, 5: 0.5, 6: 0.4, 8: 0.45, 9: 0.15, 10: 0.2, 11: 0.2, 12: 0.35, 13: 0.2, 14: 0.4 },
    anchors: { 7: 39.4 },
    tail: { 8: 0.6, 9: 1.3, 10: 0.6, 11: 0.6, 12: 0.5, 13: 0.3 },
  },
  mute: at => [[at(7), at(8)]],     // 0,6 s völlige Stille vor dem Bruch
  music(at) {
    const a = i => at(i), T1 = a(7);
    const K1 = T.chupa1, P2 = a(1) + T.q2, STILL = a(2) + T.still3, EY = a(2) + T.eyes3, ND = a(3) + T.needles4, EY4 = a(3) + T.eyes4;
    const RF = a(4) + T.roof5, LP = a(4) + T.leap5, LD = a(4) + T.leap5 + 0.8, SH = a(5) + T.shadow6, TH = a(6) + T.then7;
    const FS = a(8) + 0.9, SL = a(9) + T.sp10.slam, FL1 = a(10) + T.flip11[0], FL2 = a(10) + T.flip11[1], TB = a(11) + T.sw12.tB, CR = a(11) + T.sw12.crack, FE = CR + 0.2;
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
      // leise, düstere mexikanische Gitarre und Trompete bei jeder Nennung von „Chupacabra“ (Wunsch des Nutzers: ganz leicht im Hintergrund, minimal, trotzdem bedrohlich)
      ['mexdark', a(0) + T.chupa1 - 0.1, 5.2, { vol: 0.42 }],
      ['mexdark', a(2) + T.eyes3 - 0.1, 5.0, { vol: 0.42 }],
      ['mexdark', a(4) + T.chupa5 - 0.1, 4.6, { vol: 0.42 }],
      ['mariachi', FS, FE - FS, {
        bpm: 116, vol: 1.1,
        hits: [[a(8) + T.ring9 - FS, 0.8], [SL - FS, 1], [FL1 - FS, 0.5], [FL2 - FS, 0.8], [TB - FS, 0.9], [CR - FS, 1]],
        stop: CR - FS,
      }],
      ['mariachi', a(12) + 0.05, 3.2, { bpm: 116, vol: 0.7, stop: 3.15 }],
      ['dread', a(13), a(14) - a(13), { bpm: 96, arc: [[0, 0.3], [T.see13 - 0.1, 0.5], [T.see13, 1], [a(14) - a(13), 1]], hits: [[T.see13, 1]], mix: {} }],
    ];
  },
  scenes: SCENES,
});
