// „Yusuf und der Chupacabra“ – komplettes Video (Deutsch, ≈ 66 s), Drehbuch: tiktok/scripts/yusuf_chupacabra_drehbuch.md (Folge 2 der Reihe), Neufassung 2026-12-12.
// Grafik nur als SVG-Zeichnung durch Claude, ohne fal.ai: dunkler Comic-Anime-Stil wie Death Note, Mexiko bei Nacht (styles/toon_nk.js, toon_nk2.js, toon_nk4.js, toon_nk5.js, toon_nk7.js)
// bis Sekunde 40, dann der Bruch (Neufassung 2026-12-13, Wunsch des Nutzers): dieselbe dunkle Mauer mit dem Tor, nur minimal heller, der Chupacabra sieht unverändert aus, Yusuf ist Ringer,
// ernst, nichts Komisches (Grill, Sandwich und Haribo-Zeile entfallen). Zweite Absprache 2026-12-13 (wie beim Nachtkrapp): der Held heißt „Akh Ahmed“, ab 40 s keine Ego-Sicht mehr
// (Blick über die Schulter, NK.hero mit bloßen Fäusten) und ein Erzähler (er/sie); seine Zeilen: „Dieser Hund, dieser Gundi. Was will der mir? Ich war zwei, drei Jahre in Dagestan. Ich putz mit dem den Boden. Dieser Scheißhund, dann frittier ich den.“ (Stimme Marek)
// Suplex-Bild bei „Dagestan“, Wurf bei „den“ (15 Szenen).
// Ton: finstere Jagdmusik (MUSIC.dread) bis 39,4 s, bei jeder Nennung von „Chupacabra“ leise, düstere mexikanische Gitarre und Trompete (MUSIC.mexdark),
// dann 0,6 s harte Stille, danach dread leise weiter und MUSIC.epic als Heldenmusik dahinter, im Re-Hook wieder dread.
// Stimmen (ElevenLabs): Erzähler (Mike) bis 40 s und im Re-Hook, Yusuf (Elias, tiefer) ab 40 s. Die Szenenlängen entsprechen der Stimme (align_voice.py),
// alle Zeiten in den Szenen sind Szenenzeiten in Sekunden und stehen gesammelt in D, C und T. Abspann ohne Kanalname (Kanal für diese Videos noch offen).
// Neufassung 2026-12-14 (Wunsch des Nutzers): Tim Gioh ist von Anfang an dabei (Batman und Robin), wird einmal beim Namen genannt (Erzähler: „Neben ihm stand Tim Gioh.“),
// ab 40 s kein Umbruch ins Komische, sondern ein ernster Kampf zu zweit: der Chupacabra schlägt mit den Krallen zurück, Tim schlägt sie los („Ich hab deinen Rücken, Ahmed.“),
// beide schlagen zu („Zusammen, Bruder.“). Eigene mexikanische Musik (MUSIC.mexdark, intense) trägt die Jagd bis zum Bruch. Szene 10b ist neu (16 Szenen).
const NK = TOON.nk, MX = NK.mx, MXB = NK.mxb, bump = NK.bump, rays = NK.rays;
const TIMHAIR = '#4a3426';
const timB = (lt, t, o) => NK.hero(lt, t, Object.assign({ x: 800, y: 1610, k: 0.86, bare: true, tim: true, hair: TIMHAIR }, o));
NK.item = 'boots';   // Yusuf ist Ringer: in der Tasche hängen Ringerstiefel statt Boxhandschuhe (gepflanztes Detail)
const wash = (col, a) => `<rect width="1080" height="1920" fill="${col}" opacity="${a.toFixed(3)}"/>`;
const NEG = `<rect width="1080" height="1920" fill="#fff" style="mix-blend-mode:difference"/>`;
const BLACK = '<rect x="-400" y="-400" width="1900" height="2700" fill="#000"/>';
const hits = (a, b, dt) => { const r = []; for (let x = a; x < b - 1e-6; x += dt) r.push(+x.toFixed(3)); return r; };
const steps = (a, b, dt, v0, v1) => hits(a, b, dt).map((x, i, A) => ['step', x, +(v0 + (v1 - v0) * i / Math.max(1, A.length - 1)).toFixed(3)]);
const hearts = (list, v0, v1) => list.map((x, i) => ['heart', x, +(v0 + (v1 - v0) * i / Math.max(1, list.length - 1)).toFixed(3)]);
const E = (x, a, b) => clamp((x - a) / (b - a), 0, 1);

// ---------- Zeiten: Szenenlängen (nach der Stimme), Satzanfänge der Untertitel und Schlüsselwörter (Szenenzeit) ----------
const D = [8.45, 4.71, 6.19, 4.53, 5.88, 4.61, 5.04, 0.6, 3.89, 4.92, 3.63, 11.14, 2.89, 2.61, 3.73];
const C = [[0.25, 2.36, 5.76], [0.3, 1.35, 3.16], [0.4, 2.04, 3.84], [0.45, 2.52], [0.45, 1.98, 3.07], [0.5, 1.25, 2.41], [0.4, 2.13, 4.13], [], [0.15, 2.22], [0.2, 2.23], [0.7], [0.0, 1.74, 3.21, 4.32, 5.75, 7.19, 8.8], [0.35, 1.69], [0.2], [0.4]];
const T = {
  chupa1: 6.89,                                  // S1: „Chupacabra“ (+0,62 s durch „und Tim Gioh“)
  q2: 3.16,                                      // S2: „Schaffen sie es?“ (Wechsel zum nahenden Chupacabra)
  still3: 3.12, eyes3: 4.08,                     // S3: „verstummen“ (Ziegen verstummen), „Chupacabra“ (rote Augen)
  rustle4: 0.7, eyes4: 1.66, needles4: 3.02,     // S4: Rascheln, „Kakteen“ (Augen), „Stacheln“
  roof5: 3.07, jaw5: 4.05, leap5: 4.81,          // S5: „Doch“ (Dach), „wartete“ (Maul auf), Sprung (Landung 0,8 s später)
  gate6: 1.57, shadow6: 2.41,                    // S6: „Ausweg“ (Tor, Tasche fällt), „Heißer Atem“ (Schatten wächst)
  jaw7: 0.52, shut7: 2.15, then7: 4.33,            // S7: „Maul“, „Akh Ahmed schloss die Augen“, „dann“
  dive0: 1.65, catch10: 3.34,                      // S10: Sturz des Chupacabra, Akh Ahmed fängt ihn nach „mir?“ ab
  lak0: 2.23,                                       // S10b: Akh Ahmed „Lak Tim, du bist doch mein Rücken.“ (Heranfahren)
  non0: 0.5,                                        // S10b: Tim sagt „deinen Rücken, Ahmed.“ (Nahaufnahme von Tim)
  non2: 8.8,                                        // S12: „Tim Gioh war nonchalant.“ nach dem Kampf (Nahaufnahme von Tim)
  face0: 0.62, face1: 1.83,                        // S11: Gesicht in Nahaufnahme von „Ich war zwei, drei Jahre in“ bis kurz vor „Dagestan“
  sp11: { squeeze: 0.45, lift: 1.96, up: 2.33, slam: 2.75 },   // S11: „packte“ (Griff), „Dagestan“ hebt ihn hoch (aus dem Bild), Aufprall am Ende des Wortes
  eyes12: 5.71, last12: 7.16,                     // S12: Schnitt auf die erlöschenden Augen („Ein Wurf.“), Schlussbild („Dann war es still.“)
  f12: { grab: 1.95, top: 2.83, p1: 3.65, p2: 4.4, slam: 5.08 },       // S12: er steht auf, Griff bei „putz“, Wurf, Aufprall bei „den“
  door13: 0.93,                                   // S13: Tür geht auf
  chupa5: 3.33,                                  // S5: „Chupacabra“ (für die leise mexikanische Musik)
  wail14: 0.9, see14: 2.0,                       // S14: Weinen (ab „hörte“), Blick der Weinenden (bei „Weinen“)
};

// ---------- Staub beim Aufprall (dunkel, ohne Konturen) ----------
const impactDust = (lt, t0, x, y, n = 8, spread = 420) => {
  const q = lt - t0; if (q < 0 || q > 1.2) return '';
  let o = '';
  for (let i = 0; i < n; i++) {
    const sd = i % 2 ? 1 : -1, u = (i + 1) / n, r = 40 + 80 * E(q, 0, 0.8) * (0.55 + u * 0.7), dx = sd * spread * u * ease.out(E(q, 0, 0.6)), dy = -30 * u - 60 * E(q, 0, 0.9);
    o += `<circle cx="${(x + dx).toFixed(1)}" cy="${(y + dy).toFixed(1)}" r="${r.toFixed(1)}" fill="#6a78b4" opacity="${(0.4 * (1 - E(q, 0.3, 1.2))).toFixed(3)}"/>`;
  }
  return o;
};

// ---------- dritte Person ab 40 s: Blick über Akh Ahmeds Schulter auf den Chupacabra (s = Szenenzeit) ----------
// Szene 11: Griff (er hält ihn fest), bei „Suplex“ hebt er ihn hoch (aus dem Bild), dann der Aufprall von oben
const ots11 = (s, t) => {
  const P = T.sp11, v = E(s, P.slam - 0.34, P.slam), u = ease.in(E(s, P.lift, P.up));
  let y = 1010, rot = 0, lying = false, hide = false;
  if (s >= P.lift && s < P.slam) {
    if (s < P.slam - 0.34) { y = 1010 - 1750 * u; rot = -200 * u; hide = s >= P.up; }
    else { y = -740 + 2000 * v * v; rot = -200 - 70 * v; }
  } else if (s >= P.slam) { const q = s - P.slam; lying = true; y = 1250 - 40 * Math.sin(Math.min(1, q * 7) * Math.PI) * Math.exp(-q * 5); rot = 90; }
  const hold = s < P.lift, wob = 0;   // er hängt schlaff im Griff (wehrt sich nicht, Wunsch des Nutzers 2026-12-14)
  const ext = s < P.up ? 1 : 1 - E(s, P.up, P.up + 0.3), ty = clamp(y + 130, 380, 1100);
  const shadow = s >= P.slam - 0.34 && s < P.slam ? `<ellipse cx="540" cy="1430" rx="${(120 + 340 * v).toFixed(0)}" ry="${(30 + 50 * v).toFixed(0)}" fill="#000" opacity="${(0.55 * v).toFixed(2)}"/>` : '';
  const chupa = hide ? '' : MX.chupaFront(s, t, { x: 540 + 8 * Math.sin(s * 40) * wob, y, k: 1.7, rot, mouth: lying ? 0.7 : 0.15, tongue: lying ? 0.8 : 0.2,
    eyes: lying ? Math.max(0.15, 1 - E(s - P.slam, 0.1, 0.5)) : 1 });
  return MX.wall(s, t, { front: shadow + chupa + impactDust(s, P.slam, 540, 1430) + timB(s, t, { rise: 1, guard: 1, R: bump(s - (P.slam - 0.14), 0.08, 0.17), target: [600, 980], shake: s >= P.slam && s < P.slam + 0.25 ? 1 : 0 }) + NK.hero(s, t, { bare: true, L: ext, R: ext, target: [540, ty], rise: 1, guard: s >= P.slam ? 0.6 : 0.3, shake: s >= P.squeeze && s < P.squeeze + 0.25 ? 1 : 0 }) });
};
// Szene 12: der Chupacabra steht auf, Akh Ahmed packt zu, hebt ihn hoch und schmettert ihn bei „dem“ auf den Boden, die roten Augen erlöschen
const act12 = (lt, t) => {
  const F = T.f12, up = E(lt, 0.05, F.grab), sm = up * up * (3 - 2 * up), lift = ease.in(E(lt, F.grab + 0.15, F.top)), ko = lt >= F.slam, q = lt - F.slam, hold = lt >= F.grab && lt < F.slam - 0.3;
  const fall = ease.in(E(q, 0, 0.18));
  const y = lt < F.grab ? lerp(1250, 1000, sm) : (!ko ? lerp(1000, 380, lift) : lerp(380, 1250, fall));
  const rot = lt < F.grab ? lerp(90, 0, sm) : (!ko ? 0 : lerp(0, 90, fall));
  const k = lt < F.grab ? lerp(1.4, 1.7, sm) : (!ko ? lerp(1.7, 2.0, lift) : lerp(2.0, 1.7, fall));
  const ext = E(lt, F.grab - 0.15, F.grab + 0.05) * (1 - E(q, 0.05, 0.3)), ty = clamp(y + 130, 380, 1100);
  const eyes = ko ? Math.max(0, 1 - E(q, 0.1, 0.55)) * (0.7 + 0.3 * Math.sin(lt * 36)) : 0.85, mouth = ko ? 0.7 : 0.15;
  return MX.wall(lt, t, { front: MX.chupaFront(lt, t, { x: 540, y, k, rot, mouth, tongue: ko ? 0.8 : 0.2, eyes }) + impactDust(lt, F.slam, 540, 1430) +
    timB(lt, t, { rise: 1, guard: ko && q > 0.9 ? 0.4 : 1, L: Math.max(bump(lt - (F.grab - 0.1), 0.08, 0.17), bump(lt - (F.p1 - 0.08), 0.08, 0.17), bump(lt - (F.slam - 0.1), 0.08, 0.17)), R: Math.max(bump(lt - (F.top - 0.1), 0.08, 0.17), bump(lt - (F.p2 - 0.08), 0.08, 0.17), bump(lt - (F.slam - 0.1), 0.08, 0.17)), target: [600, 980], shake: ko && q < 0.3 ? 1 : 0 }) +
    NK.hero(lt, t, { bare: true, L: ext, R: ext, target: [540, ty], rise: 1, guard: ko && q > 0.9 ? 0.4 : 0.8, shake: ko && q < 0.3 ? 1 : 0 }) });
};

// Szene 10b (Blick über Akh Ahmeds Schulter, Tim rechts neben ihm): der Chupacabra wehrt sich nicht (Wunsch des Nutzers 2026-12-14): er erstarrt, der Kiefer bleibt zu, die Augen flackern, Akh Ahmed tritt ruhig vor (lt = Szenenzeit)
const act10b = (lt, t) => {
  const c = ease.out(E(lt, 0.2, 1.6)), st = E(lt, 0.4, 2.2), tr = Math.sin(lt * 31) * (0.6 + 0.4 * c);
  return MX.wall(lt, t, { front: MX.chupaFront(lt, t, { x: 540 + 3.5 * tr, y: 900 + 90 * c, k: lerp(1.55, 1.45, c), rot: 1.2 * tr, mouth: 0.12, tongue: 0.1, eyes: 0.72 + 0.18 * Math.sin(lt * 17) }) +
    timB(lt, t, { rise: E(lt, 0, 0.6), guard: 1, target: [560, 980] }) +
    NK.hero(lt, t, { bare: true, y: 1560 - 60 * st, guard: 1, rise: E(lt, 0, 0.6) }) });
};

const SCENES = [
  { // 1 Stakes: Yusuf rennt durch die Gasse, auf dem Dach rechts läuft der Chupacabra als Silhouette vor dem Mond (Füße auf dem Dach, er schwebt nicht); bei „Chupacabra“ Nahaufnahme mit Schlag
    dur: D[0],
    cap: ['Mexiko. *Mitternacht.*', 'Akh Ahmed und Tim Gioh rannten um ihr *Leben.*', 'Hinter ihnen: der *Chupacabra.*'],
    capT: C[0],
    shots: [
      { at: 0, z: [1.0, 1.14], pan: [0, 0, 0, 60],
        svg: (lt, t) => MX.street(lt, t, { mx: 700, my: 460, mr: 300,
          front: MX.roofRun(lt, t, { x: lerp(1240, 800, E(lt, 0.2, T.chupa1)), k: 0.85, roofY: 604, mouth: 0.55, tongue: 0.5 }) +
            NK.timRunner(lt, t, { x: 700, y: 1318, k: 2.0, ph: 2.2 }) + NK.runner(lt, t, { x: 410, y: 1330, k: 2.15 }) }) },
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
    cap: ['Noch *zweihundert* Meter', 'bis zum Haus von Abuela Rosa.', 'Schaffen sie *es?*'],
    capT: C[1],
    shots: [
      { at: 0, z: [1.0, 1.1], pan: [0, 0, 0, 30],
        svg: (lt, t) => MX.street(lt, t, { vy: 760, mx: 220, my: 540, mr: 260, endZ: 60, endLit: true,
          front: NK.tim(lt, t, { x: 745, y: 716, k: 0.8, mood: 'shock', fear: 1, look: [-10, -4] }) + NK.yusuf(lt, t, { x: 430, y: 690, k: 0.92, fear: 1, pant: 1, look: [-10, -6], red: 0.9 }) }) },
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
    cap: ['Sie rannten über den Dorfplatz.', 'Eine Abkürzung.', 'Doch der Chupacabra *wartete* schon.'],
    capT: C[4],
    shots: [
      { at: 0, z: [1.0, 1.16], pan: [0, 0, 0, 30],
        svg: (lt, t) => { const q = E(lt, 0, T.roof5); return MX.plaza(lt, t, { front: NK.timRunner(lt, t, { x: lerp(1040, 400, q), y: lerp(1306, 1386, q), k: lerp(1.4, 1.9, q), ph: 2.0 }) + NK.runner(lt, t, { x: lerp(900, 240, q), y: lerp(1320, 1400, q), k: lerp(1.5, 2.0, q) }) }); } },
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
        svg: (lt, t) => MX.wall(lt, t, { front: NK.tim(lt, t, { x: 790, y: 1200, k: 0.95, mood: 'shock', fear: 1, look: [-14, 4] }) + NK.yusuf(lt, t, { x: 380, y: 1180, k: 1.0, fear: 1, pant: 1, bag: false, run: false, red: 0.3 }) +
          NK.bag(lt, t, { x: 600, y: 1480, k: 0.9, fall: T.gate6, ground: 1760 }) + NK.glint(540, 1735, 100, (lt - T.gate6 - 0.28) / 0.45) }) },
      { at: T.shadow6, z: [1.0, 1.2], pan: [0, 0, 0, -20],
        svg: (lt, t) => MX.wall(lt, t, { shadow: lerp(0.55, 1.9, E(lt, 0, D[5] - T.shadow6)), sy: 980,
          front: NK.tim(lt, t, { x: 800, y: 1300, k: 1.35, mood: 'shock', fear: 1, look: [-10, -6] }) + NK.yusuf(lt, t, { x: 370, y: 1290, k: 1.45, fear: 1, pant: 1, bag: false, run: false, red: 1 }) }) },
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
    cap: ['Das *Maul* öffnete sich.', 'Akh Ahmed schloss die *Augen.*', 'Und *dann…*'],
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
  { // 9 (nach der Streichung der Szene „Augen öffnen“, Wunsch des Nutzers 2026-12-14) Bruch (dritte Person, Blick über Akh Ahmeds Schulter, dieselbe dunkle Mauer mit Tor, minimal heller): „Dieser Hund, dieser Gundi. Was will der mir?“ Der Chupacabra stürzt heran, nach „mir?“ fängt Akh Ahmed ihn mit beiden Händen ab
    dur: D[8], trans: 'cut',
    cap: ['Dieser Hund, dieser *Gundi.*', 'Was will der *mir?*'],
    capT: C[8],
    shots: [
      { at: 0, z: [1.06, 1.0], pan: [0, 0, 0, 0],
        svg: (lt, t) => {
          const D0 = T.dive0, C0 = T.catch10, dive = ease.in(E(lt, D0, C0)), caught = lt >= C0, q = lt - C0;
          const k = 1.5 + 0.1 * E(lt, 0, 1.0) + 0.5 * dive, y = 900 + 30 * E(lt, 0, 1.0) + 80 * dive;
          const mouth = caught ? lerp(0.9, 0.5, E(q, 0, 0.4)) : 0.2 + 0.3 * E(lt, 0.3, 1.2) + 0.5 * E(lt, D0, C0) + 0.06 * Math.sin(lt * 9);
          const rot = caught ? 7 * Math.sin(q * 24) * Math.exp(-q * 3) : 2 * Math.sin(lt * 1.3), ext = E(lt, C0 - 0.4, C0);
          return MX.wall(lt, t, { front: MX.chupaFront(lt, t, { x: 540 + (caught ? 0 : 18 * Math.sin(lt * 1.6)), y, k, rot, mouth, tongue: 0.3 * mouth, eyes: 1 }) +
            timB(lt, t, { rise: E(lt, 0, 0.5), guard: 1, target: [620, y + 120], shake: caught && q < 0.3 ? 1 : 0 }) +
            NK.hero(lt, t, { bare: true, L: ext, R: ext, target: [540, y + 120], rise: E(lt, 0, 0.5), shake: caught && q < 0.3 ? 1 : 0 }) });
        } },
    ],
    fx: lt => NK.vignette(0.5) + wash('#cfe0ff', 0.4 * Math.exp(-lt * 9)) + wash('#9db6ff', 0.045 + 0.02 * E(lt, 0, 1.5)) +
      (lt >= T.catch10 && lt < T.catch10 + 0.1 ? wash('#fff', 0.25 * (1 - (lt - T.catch10) / 0.1)) : '') + (lt >= T.catch10 && lt < T.catch10 + 0.4 ? rays(lt, 46, '#fff', 0.2 * (1 - (lt - T.catch10) / 0.4), 380) : ''),
    sfx: [
      ['whoosh', 0, 0.35, 0.22], ['sparkle', 0.08, 0.1],
      ['wind', 0, D[8], 0.06], ['roar', 0.4, T.catch10 - 0.4, 0.2], ['hiss', 0.4, 2.4, 0.07], ['riser', 1.9, T.catch10 - 1.9, 0.2],
      ...hearts(hits(0.25, T.catch10, 0.5), 0.55, 0.85),
      ['whoosh', T.catch10 - 0.2, 0.25, 0.3], ['smack', T.catch10, 0.5], ['thud', T.catch10, 0.45], ['hiss', T.catch10 + 0.1, 0.4, 0.1],
    ],
    shake: [[T.catch10, 0.4, 9]],
  },
  { // 10b (geändert 2026-12-14, Wunsch des Nutzers): Der Chupacabra wehrt sich nicht – er erstarrt, Akh Ahmed dominiert ihn; Tim: „Ich hab deinen Rücken, Ahmed.“
    dur: D[9], trans: 'cut',
    cap: ['Ich hab *deinen Rücken,* Ahmed.', 'Lak Tim, du bist doch mein *Rücken.*'],
    capT: C[9],
    shots: [
      { at: 0, z: [1.0, 1.06], pan: [0, 0, 0, 0], svg: (lt, t) => act10b(lt, t) },
      { at: T.non0, z: [1.0, 1.06], pan: [0, 0, 0, 0],       // Tim sagt „… deinen Rücken, Ahmed.“ – Nahaufnahme, kaum ein Lächeln, während der Chupacabra erstarrt
        svg: (lt, t) => MX.wall(lt, t, {}) + NK.tim(lt, t, { x: 540, y: 1010, k: 1.7, mood: 'smirk', look: [14, 2] }) },
      { at: T.lak0, z: [1.0, 1.05], pan: [0, 0, 0, 0], svg: (lt, t) => act10b(lt + T.lak0, t) },   // Akh Ahmed: „Lak Tim, du bist doch mein Rücken.“ – langsames Heranfahren auf die beiden
    ],
    fx: lt => NK.vignette(0.5) + wash('#9db6ff', 0.05),
    sfx: [
      ['wind', 0, D[9], 0.06], ['whoosh', 0.1, 0.35, 0.2], ['hiss', 0.7, 0.8, 0.05],
      ...hearts(hits(0.3, T.non0, 0.7), 0.5, 0.4),
    ],
  },
  { // 11 Auflösung 1: „Er packte zu.“ – Griff; „Ich war zwei, drei Jahre in Dagestan.“ – Nahaufnahme von Akh Ahmeds Gesicht, bei „Dagestan“ hebt er ihn hoch, der Chupacabra fliegt nach oben aus dem Bild und kracht von oben auf den Boden (ernst, dieselbe Mauer)
    dur: D[10], trans: 'cut',
    cap: ['Ich war zwei, drei Jahre in *Dagestan.*'],
    capT: C[10],
    shots: [
      { at: 0, z: [1.0, 1.05], pan: [0, 0, 0, 0], svg: (lt, t) => ots11(lt, t) },
      { at: T.face0, z: [1.0, 1.1], pan: [0, 0, 0, 0],
        svg: (lt, t) => MX.wall(lt + T.face0, t, {}) + NK.tim(lt, t, { x: 800, y: 930, k: 1.45, mood: 'grim', look: [-20, -4] }) + NK.yusuf(lt, t, { x: 380, y: 900, k: 1.6, fear: 0, pant: 0.1, run: false, bag: false, grim: true, look: [20 + 3 * Math.sin(lt * 3), -6], red: 0.85 }) },
      { at: T.face1, z: [1.0, 1.05], pan: [0, 0, 0, 0], svg: (lt, t) => ots11(lt + T.face1, t) },
    ],
    fx: lt => {
      const P = T.sp11;
      return NK.vignette(0.5) + wash('#9db6ff', 0.065) + (lt >= P.slam && lt < P.slam + 0.06 ? NEG : '') + (lt >= P.slam + 0.02 && lt < P.slam + 0.48 ? rays(lt, 64, '#fff', 0.34 * (1 - (lt - P.slam - 0.02) / 0.46), 300) : '');
    },
    sfx: (() => {
      const P = T.sp11;
      return [['wind', 0, D[10], 0.06], ['thud', P.squeeze, 0.5], ['smack', P.squeeze + 0.02, 0.35], ['whoosh', P.lift - 0.1, 0.5, 0.55],
        ['whoosh', P.slam - 0.38, 0.4, 0.5], ['boom', P.slam, 0.9], ['punch', P.slam, 1.0, 2.6], ['smack', P.slam + 0.02, 0.5], ['crash', P.slam, 0.15], ['thud', P.slam + 0.4, 0.3],
        ...hearts(hits(0.2, P.lift, 0.5), 0.55, 0.85), ...hearts([P.slam + 0.4, P.slam + 0.9], 0.45, 0.4)];
    })(),
    shake: [[T.sp11.squeeze, 0.3, 7], [T.sp11.slam, 0.7, 18]],
  },
  { // 12 Auflösung 2: „Ich putz mit dem den Boden. Dieser Scheißhund, dann frittier ich den.“ – er steht auf, Akh Ahmed packt zu, hebt ihn hoch und schmettert ihn bei „den“ auf den Boden; „Ein Wurf. Dann war es still.“ – die roten Augen erlöschen im Dunkeln, dann das Schlussbild
    dur: D[11], trans: 'cut',
    cap: ['Zusammen, *Bruder.*', 'Ich putz mit dem den *Boden.*', 'Dieser *Scheißhund,*', 'dann frittier ich *den.*', 'Ein Wurf.', 'Dann war es *still.*', 'Tim Gioh war *nonchalant.*'],
    capT: C[11],
    shots: [
      { at: 0, z: [1.0, 1.08], pan: [0, 0, 0, 0], svg: (lt, t) => act12(lt, t) },
      { at: T.eyes12, z: [1.0, 1.06], pan: [0, 0, 0, 0],      // „Ein Wurf.“ – die roten Augen flackern im Dunkeln und erlöschen
        svg: (lt, t) => BLACK + NK.defs() + NK.eyes(540, 960, 330, 48, 1 - E(lt, 0.45, 1.25), (0.7 + 0.3 * Math.sin(lt * 31)) * (1 - 0.8 * E(lt, 0.9, 1.25))) },
      { at: T.last12, z: [1.0, 1.1], pan: [0, 0, 0, 0],       // „Dann war es still.“ – Akh Ahmed mit gesenkten Fäusten, der Chupacabra liegt reglos
        svg: (lt, t) => act12(lt + T.last12, t) },
      { at: T.non2, z: [1.0, 1.06], pan: [0, 0, 0, 0],       // „Tim Gioh war nonchalant.“ (der Erzähler spricht erst nach dem Kampf wieder) – Tim ganz ruhig, kaum ein Lächeln
        svg: (lt, t) => MX.wall(lt, t, {}) + NK.tim(lt, t, { x: 540, y: 1010, k: 1.7, mood: 'smirk', look: [14, 2] }) },
    ],
    fx: lt => NK.vignette(0.5) + wash('#9db6ff', 0.06 + 0.03 * E(lt, 1.2, 3.0)) + (lt >= T.f12.slam && lt < T.f12.slam + 0.06 ? NEG : '') + (lt >= T.f12.slam + 0.02 && lt < T.f12.slam + 0.48 ? rays(lt, 64, '#fff', 0.34 * (1 - (lt - T.f12.slam - 0.02) / 0.46), 300) : ''),
    sfx: (() => {
      const F = T.f12;
      return [['wind', 0, D[11], 0.06], ['thud', F.grab, 0.5], ['smack', F.grab + 0.02, 0.35], ['whoosh', F.grab + 0.15, 0.9, 0.4],
        ['whoosh', F.slam - 0.3, 0.35, 0.5], ['boom', F.slam, 0.9], ['punch', F.slam, 1.0, 2.6], ['smack', F.slam + 0.02, 0.5], ['crash', F.slam, 0.15], ['thud', F.slam + 0.45, 0.3],
        ...hearts(hits(0.2, F.slam - 0.1, 0.55), 0.6, 0.8), ...hearts([F.slam + 0.6, F.slam + 1.2, F.slam + 1.9, F.slam + 2.6, F.slam + 3.4], 0.4, 0.3)];
    })(),
    shake: [[T.f12.grab, 0.3, 7], [T.f12.slam, 0.7, 18]],
  },
  { // 13 Antwort auf die große Frage: Haus von Abuela Rosa bei Nacht, die Tür geht auf, warmes Licht, Yusuf lächelt
    dur: D[12], trans: 'cut',
    cap: ['Zweihundert Meter.', '*Geschafft.*'],
    capT: C[12],
    shots: [
      { at: 0, z: [1.0, 1.08], pan: [0, 0, 0, 0],
        svg: (lt, t) => MXB.abuelaNight(lt, t, { open: E(lt, T.door13, T.door13 + 0.5),
          front: NK.tim(lt, t, { x: 740, y: 1612, k: 0.96, mood: 'smirk', look: [10, 4] }) + NK.yusuf(lt, t, { x: 380, y: 1590, k: 1.0, fear: 0, pant: 0.25, run: false, smile: true, look: [0, 4], bag: true }) }) },
    ],
    fx: lt => (lt >= C[12][1] && lt < C[12][1] + 0.15 ? wash('#fff', 0.35 * (1 - (lt - C[12][1]) / 0.15)) : ''),
    sfx: [['keys', 0.5, 0.22, 1.2], ['sparkle', C[12][1], 0.1], ['door', T.door13, 0.45]],
    shake: [],
  },
  { // 14 Re-Hook: wieder dunkel, Fluss, Nebel, eine weiße Gestalt mit langem schwarzem Haar am Ufer hebt den Kopf – La Llorona
    dur: D[13], trans: 'cut',
    cap: ['Doch vom Fluss hörte man ein *Weinen.*'],
    capT: C[13],
    shots: [
      { at: 0, z: [1.0, 1.14], pan: [0, 0, 0, -20],
        svg: (lt, t) => MX.river(lt, t, { raise: E(lt, 0.6, T.see14) }) },
    ],
    fx: lt => NK.vignette(0.65) + (lt >= T.see14 && lt < T.see14 + 0.18 ? wash('#7fe0ff', 0.2 * (1 - (lt - T.see14) / 0.18)) : ''),
    sfx: [
      ['wind', 0, D[13], 0.1], ['wail', T.wail14, D[13] - T.wail14, 0.3], ...hearts(hits(0.3, T.see14, 0.4), 0.6, 0.8),
      ['stinger', T.see14, 1.5, 0.24], ['boom', T.see14, 0.7],
    ],
    shake: [[T.see14, 0.5, 8]],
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
  series: { label: 'HORROR-STORIES', part: 2 },   // Reihen-Nummer im Bild (Wunsch des Nutzers 2026-12-14)
  rain: false, embers: false, noPill: true, captionStyle: 'toon', grade: 0.4,
  mix: { sfx: 0.95, vox: 0.8, music: 2.0, master: 0.95, duckMusic: 0.45 },   // Stimme/Musik/Effekte im selben Verhältnis wie beim Nachtkrapp (Stems: Effekte −21,1, Musik −18,2, Stimme −14,7 LUFS)
  // Stimmen: Erzähler bis 40 s, Yusuf ab 40 s; Szene 8 (Index 7) ist stumm und fest verankert (39,4 s), Szene 9 beginnt bei 40,0 s
  voice: {
    pause: [0.35, 0.8, 1.3, 1.3, 1.5, 1.0, 0.2, 0, 0, 0, 0, 0, 0, 0, 0],
    firstWord: { 0: 0.25, 1: 0.3, 2: 0.4, 3: 0.45, 4: 0.45, 5: 0.5, 6: 0.4, 8: 0.15, 9: 0.2, 10: 0.7, 11: 0.0, 12: 0.35, 13: 0.2, 14: 0.4 },
    anchors: { 7: 39.4 },
    tail: { 8: 0.6, 9: 0.6, 10: 0.85, 11: 0.5, 12: 0.4, 13: 0.25 },
  },
  mute: at => [[at(7), at(8)]],     // 0,6 s völlige Stille vor dem Bruch
  music(at) {
    const a = i => at(i), T1 = a(7);
    const K1 = T.chupa1, P2 = a(1) + T.q2, STILL = a(2) + T.still3, EY = a(2) + T.eyes3, ND = a(3) + T.needles4, EY4 = a(3) + T.eyes4;
    const RF = a(4) + T.roof5, LP = a(4) + T.leap5, LD = a(4) + T.leap5 + 0.8, SH = a(5) + T.shadow6, TH = a(6) + T.then7;
    const CLAP = a(8) + T.catch10, TPN = a(9) + T.non0, SL = a(10) + T.sp11.slam, KO = a(11) + T.f12.slam, EE = a(13) - 0.3, E0 = a(8), r = x => +(x - E0).toFixed(3);   // r(): Zeit relativ zum Beginn der Heldenmusik
    const sc = (A, f) => A.map(([x, v]) => [x, +(v * f).toFixed(3)]);
    return [
      ['dread', 0, KO + 0.25, {
        bpm: 96,
        arc: sc([[0, 0.55], [K1 - 0.05, 0.62], [K1, 0.92], [a(1) - 0.05, 0.8], [a(1), 0.62], [P2 - 0.05, 0.72], [P2, 0.82], [a(2) - 0.12, 0.96], [a(2) - 0.03, 0.1],
          [STILL - 0.1, 0.18], [STILL, 0.08], [EY - 0.05, 0.3], [EY, 1], [a(3) - 0.02, 0.9], [a(3), 0.6], [EY4, 0.66], [ND - 0.05, 0.72], [ND, 0.95], [a(4), 0.7], [RF, 0.85], [LP - 0.05, 0.9], [LP, 0.95], [LD, 1], [a(5) - 0.05, 0.9], [a(5), 0.85], [SH, 0.92], [a(6), 0.96], [TH, 1], [T1 - 0.02, 1], [T1 + 0.05, 0.12], [CLAP, 0.12], [SL, 0.14], [KO - 0.05, 0.15], [KO + 0.2, 0.1]], 0.8),
        sync: [K1, a(1), P2, EY, a(3), ND, RF, LD, a(5), a(6), TH],
        hits: [[0, 0.5], [K1, 1], [a(1), 0.5], [P2, 0.5], [EY, 1], [a(3), 0.4], [ND, 0.8], [RF, 0.6], [LP, 0.5], [LD, 1], [a(5), 0.6], [SH, 0.6], [a(6), 0.7], [TH, 1]],
        shepard: [[P2, a(2) - 0.12], [STILL + 0.3, EY + 0.1], [a(4) + 1.2, LD], [SH, T1 - 0.3]],
        gaps: [[a(2) - 0.03, a(2) + 0.35], [STILL - 0.1, STILL + 0.9]],
        mix: {},
      }],
      // eigene Musik des Chupacabra (Wunsch des Nutzers 2026-12-14: eindringlich und mexikanisch): durchgehend bis zum Bruch, Gitarre im Tremolo, laute Trompete, Pauke; stärker bei jeder Nennung und Sichtung des Chupacabra
      ['mexdark', 0, T1 + 0.05, { vol: 0.6, intense: 0.85,
        arc: [[0, 0.5], [K1 - 0.05, 0.6], [K1, 1], [a(1) - 0.05, 0.85], [a(1), 0.6], [P2, 0.85], [a(2) - 0.12, 0.95], [a(2) - 0.03, 0.2], [STILL, 0.2], [EY - 0.05, 0.4], [EY, 1], [a(3), 0.75], [ND, 0.95], [a(4), 0.7], [a(4) + T.chupa5 - 0.1, 0.95], [RF, 0.9], [LP, 1], [a(5), 0.85], [SH, 0.95], [a(6), 0.95], [TH, 1], [T1 - 0.02, 1], [T1 + 0.05, 0.05]],
        hits: [[K1, 1], [EY, 1], [a(4) + T.chupa5, 0.9], [LD, 0.8], [TH, 1]] }],
      // Tuba-Gebläse (Wunsch des Nutzers 2026-12-14: unter der Musik, leicht, tief, eindringlich): folgt den Grundtönen der Jagdmusik Takt für Takt (gleiche bpm und sync wie dread) und verstummt beim Bruch
      ['tuba', 0, KO + 0.25, {
        bpm: 96, vol: 1.32, until: T1 + 0.05,
        arc: [[0, 0.5], [K1, 0.85], [a(1), 0.6], [P2, 0.8], [a(2) - 0.12, 0.9], [EY, 1], [a(3), 0.65], [ND, 0.9], [a(4), 0.7], [RF, 0.85], [LD, 1], [a(5), 0.85], [SH, 0.9], [a(6), 0.9], [TH, 1], [T1 - 0.02, 0.9], [T1 + 0.05, 0]],
        sync: [K1, a(1), P2, EY, a(3), ND, RF, LD, a(5), a(6), TH],
        gaps: [[a(2) - 0.03, a(2) + 0.35], [STILL - 0.1, STILL + 0.9]],
      }],
      // Geigen zur Tuba (Wunsch des Nutzers 2026-12-14: in derselben Lautstärke ungefähr): gleiche Töne, Zeiten und Stufen wie die Tuba, Pegel per A/B abgeglichen
      ['violins', 0, KO + 0.25, {
        bpm: 96, vol: 1.05, until: T1 + 0.05,
        arc: [[0, 0.5], [K1, 0.85], [a(1), 0.6], [P2, 0.8], [a(2) - 0.12, 0.9], [EY, 1], [a(3), 0.65], [ND, 0.9], [a(4), 0.7], [RF, 0.85], [LD, 1], [a(5), 0.85], [SH, 0.9], [a(6), 0.9], [TH, 1], [T1 - 0.02, 0.9], [T1 + 0.05, 0]],
        sync: [K1, a(1), P2, EY, a(3), ND, RF, LD, a(5), a(6), TH],
        gaps: [[a(2) - 0.03, a(2) + 0.35], [STILL - 0.1, STILL + 0.9]],
      }],
      // Kampfmusik „Anthem“ (Wunsch des Nutzers 2026-12-14: eindringlich, cool, Ohrwurm): ab dem Bruch dauerhaft bis zum Schlussschlag (KO liegt auf einem Taktanfang), danach warme Auflösung
      ['anthem', E0, EE - E0, { bpm: 140, vol: 1, hookBar: 2, ko: r(KO), lock: r(KO), hits: [[r(CLAP), 0.5], [r(TPN), 0.8], [r(SL), 0.8], [r(a(11) + T.f12.grab), 0.5]], mix: {} }],
      // Tuba unter der Kampfmusik: pro Takt ein Ton (A, A, A, B), beim Schlussschlag ein langer Ton auf A (gleiche bpm, lock und ko wie anthem)
      ['tuba', E0, EE - E0, { mode: 'fight', bpm: 140, lock: r(KO), ko: r(KO), vol: 1.1 }],
      // Geigen zur Tuba (Wunsch des Nutzers 2026-12-14: in derselben Lautstärke ungefähr): gleiche Töne, Zeiten und Stufen wie die Tuba, Pegel per A/B abgeglichen
      ['violins', E0, EE - E0, { mode: 'fight', bpm: 140, lock: r(KO), ko: r(KO), vol: 0.84 }],
      ['tuba', a(13), a(14) - a(13), { bpm: 96, vol: 1.32, arc: [[0, 0.45], [T.see14 - 0.1, 0.7], [T.see14, 1], [a(14) - a(13), 0.7]] }],
      // Geigen zur Tuba (Wunsch des Nutzers 2026-12-14: in derselben Lautstärke ungefähr): gleiche Töne, Zeiten und Stufen wie die Tuba, Pegel per A/B abgeglichen
      ['violins', a(13), a(14) - a(13), { bpm: 96, vol: 0.94, arc: [[0, 0.45], [T.see14 - 0.1, 0.7], [T.see14, 1], [a(14) - a(13), 0.7]] }],
      ['dread', a(13), a(14) - a(13), { bpm: 96, arc: [[0, 0.3], [T.see14 - 0.1, 0.5], [T.see14, 1], [a(13) - a(12), 1]], hits: [[T.see14, 1]], mix: {} }],
    ];
  },
  scenes: SCENES,
});
