// Schach-Tipp 1 in 2D (Wunsch des Nutzers 2026-12-13: „Benutz das offizielle genau wie es hier aussieht“, Screenshot eines chess.com-Kurzvideos): flaches Brett von oben,
// grün-cremefarben, Koordinaten in den Randfeldern, gelbe Zugfelder, rotes Kreuz im Ring am Fehler, selbst gezeichnete Figuren (styles/chess2d.js), davor die dunklere Savanne.
// Reines Erklärvideo, ohne Stimme und Musik: nur die Zugsounds. KEINE Bildvibration. Zugfolge (mit python-chess geprüft): 1.e4 e5 2.Sf3 d6 3.Lc4 Lg4 4.Sc3 g6 5.Sxe5 Lxd1 6.Lxf7+ Ke7 7.Sd5#
const E = (x, a, b) => clamp((x - a) / (b - a), 0, 1);
const sm = x => x * x * (3 - 2 * x);
const camLerp = (A, B, u) => ({ fx: lerp(A.fx, B.fx, u), fy: lerp(A.fy, B.fy, u), z: lerp(A.z, B.z, u) });
const FEN0 = 'rn1qkbnr/ppp2ppp/3p4/4p3/2B1P1b1/2N2N2/PPPP1PPP/R1BQK2R';   // vor 4 … g6 (Läufer g4 hat den Springer f3 schon gefesselt)
const FB = 'rn1qkbnr/ppp2p1p/3p2p1/4p3/2B1P1b1/2N2N2/PPPP1PPP/R1BQK2R';    // nach 4 … g6, Weiß am Zug
const FD = 'rn1qkbnr/ppp2p1p/3p2p1/4N3/2B1P1b1/2N5/PPPP1PPP/R1BQK2R';      // nach 5. Sxe5
const FE = 'rn1qkbnr/ppp2p1p/3p2p1/4N3/2B1P3/2N5/PPPP1PPP/R1BbK2R';        // nach 5 … Lxd1
const FG = 'rn1q1bnr/ppp1kB1p/3p2p1/4N3/4P3/2N5/PPPP1PPP/R1BbK2R';         // nach 6. Lxf7+ Ke7
const FH = 'rn1q1bnr/ppp1kB1p/3p2p1/3NN3/4P3/8/PPPP1PPP/R1BbK2R';          // nach 7. Sd5#
const GOLD = '#f2b633', RED = '#d2452e', BLUE = '#8ea4cf';
// Kameras (2D): Fokuspunkt in Brettkoordinaten und Zoom; Überblick = ganzes Brett, Mitte bei (540, 1024)
const O = { fx: 540, fy: 1084, z: 1.0 };
const O2 = { fx: 560, fy: 1070, z: 1.06 };
const OL = { fx: 470, fy: 1190, z: 1.12 };
const OR = { fx: 650, fy: 1050, z: 1.12 };
const Z1 = { fx: 666, fy: 1320, z: 1.5 };      // Dame d1 und Läufer g4 näher
const Z2 = { fx: 666, fy: 910, z: 1.4 };       // Mitte, e5 und f7

// Stempel „MISTAKE“ (orange, schräg) und Quiz-Leiste „THE ▢▢▢▢▢ TRAP?“
const stamp = k => k <= 0 ? '' : `<g transform="translate(540 538) rotate(-5) scale(${(0.62 * (0.55 + 0.45 * Math.min(1, k * 1.3) + 0.08 * Math.sin(k * Math.PI))).toFixed(3)})" opacity="${Math.min(1, k * 3).toFixed(3)}">` +
  `<rect x="-250" y="-70" width="500" height="140" rx="14" fill="#e2792b" stroke="#fff" stroke-width="7"/>${txt(0, 30, tr('MISTAKE', 'FEHLER'), { size: 96, family: 'Montserrat', weight: 900, fill: '#fff', stroke: '#8a3d0c', sw: 4 })}</g>`;
const quiz = k => {
  if (k <= 0) return '';
  const y = 1700, q = tr('THE', 'DIE'), t2 = tr('TRAP?', '-FALLE?');
  let sq = ''; for (let i = 0; i < 5; i++) sq += `<rect x="${i * 74 - 185}" y="-46" width="62" height="86" rx="8" fill="#fff" stroke="#111" stroke-width="5" opacity="0.95"/>`;
  return `<g transform="translate(540 ${y + (1 - sm(k)) * 80})" opacity="${sm(k).toFixed(3)}"><rect x="-470" y="-100" width="940" height="270" rx="26" fill="#0e1014" opacity="0.88"/>` +
    `${txt(-212, 20, q, { size: 52, family: 'Montserrat', weight: 800, fill: '#fff', anchor: 'end' })}<g transform="translate(6 0)">${sq}</g>${txt(198, 20, t2, { size: 52, family: 'Montserrat', weight: 800, fill: '#fff', anchor: 'start' })}` +
    `${txt(0, 118, tr('Know the name of this trap? Comment below.', 'Kennst du den Namen? Schreib es unten.'), { size: 34, family: 'Montserrat', weight: 600, fill: '#e8e8e8' })}</g>`;
};
const pulse = (lt, f) => 0.55 + 0.45 * Math.sin(lt * f);

const SCENES = [
  { // 1 (0 – 4,2 s) Hook: Fesselung, „rette nicht deine Dame“
    dur: 4.2, trans: 'cut',
    cap: [tr('Next game,', 'Nächstes Spiel,'), tr('when he pins your knight,', 'wenn er den Springer fesselt,'), tr("don't save *your queen.*", 'rette *nicht* deine *Dame.*')],
    capT: [0.2, 1.2, 2.5],
    shots: [{ at: 0, z: [1, 1], pan: [0, 0, 0, 0],
      svg: lt => CH2D.svg({ bg: 'savanna', t: lt, fen: FEN0, moves: [{ from: 'g7', to: 'g6', t0: 0.25, t1: 0.8, lift: 0.3 }],
        marks: [{ type: 'hl', sq: 'g6', color: GOLD, a: 0.7 * E(lt, 0.8, 1.0) }, { type: 'hl', sq: 'g7', color: GOLD, a: 0.7 * E(lt, 0.8, 1.0) },
                { type: 'arrow', from: 'g4', to: 'd1', color: BLUE, w: 0.16, grow: sm(E(lt, 1.4, 2.2)), a: 0.9 },
                { type: 'tint', sq: 'd1', color: RED, k: 0.85 * sm(E(lt, 2.4, 3.0)) * pulse(lt, 7) }],
        cam: camLerp(O, O2, sm(E(lt, 0, 4.2))) }) }],
    fx: () => '',
    sfx: [['chessmove', 0.8, 0.7, 1]],
  },
  { // 2 (4,2 – 9,6 s) Aufbau: Fesselung erklärt
    dur: 5.4, trans: 'cut',
    cap: [tr('His bishop pins your knight.', 'Sein Läufer fesselt deinen Springer.'), tr('Everyone rushes to save the *queen.*', 'Alle wollen die *Dame* retten.')],
    capT: [0.2, 2.9],
    shots: [{ at: 0, z: [1, 1], pan: [0, 0, 0, 0],
      svg: lt => CH2D.svg({ bg: 'savanna', t: lt, fen: FB, moves: [],
        marks: [{ type: 'hl', sq: 'g4', color: GOLD, a: 0.65 * E(lt, 0.4, 0.8) }, { type: 'hl', sq: 'f3', color: GOLD, a: 0.65 * E(lt, 0.9, 1.3) },
                { type: 'arrow', from: 'g4', to: 'f3', color: BLUE, w: 0.14, grow: sm(E(lt, 0.3, 1.0)), a: 0.9 },
                { type: 'arrow', from: 'g4', to: 'd1', color: BLUE, w: 0.14, grow: sm(E(lt, 1.2, 2.0)), a: 0.9 },
                { type: 'tint', sq: 'd1', color: RED, k: 0.85 * sm(E(lt, 1.8, 2.4)) * pulse(lt, 6) }],
        cam: camLerp(OL, Z1, sm(E(lt, 0, 5.4))) }) }],
    fx: () => '', sfx: [],
  },
  { // 3 (9,6 – 14,5 s) Der Zug: Springer schlägt e5
    dur: 4.9, trans: 'cut',
    cap: [tr('Play *knight* takes *e5.*', 'Spiele *Springer* schlägt *e5.*'), tr('Now *f7* is attacked *twice.*', '*f7* wird *doppelt* angegriffen.')],
    capT: [0.2, 2.7],
    shots: [{ at: 0, z: [1, 1], pan: [0, 0, 0, 0],
      svg: lt => CH2D.svg({ bg: 'savanna', t: lt, fen: FB, moves: [{ from: 'f3', to: 'e5', t0: 1.1, t1: 1.8, lift: 0.6, fall: true }],
        marks: [{ type: 'arrow', from: 'f3', to: 'e5', knight: true, color: GOLD, w: 0.16, grow: sm(E(lt, 0.3, 1.0)), a: 0.9 * (1 - E(lt, 1.8, 2.1)) },
                { type: 'hl', sq: 'f3', color: GOLD, a: 0.7 * E(lt, 1.8, 2.0) }, { type: 'hl', sq: 'e5', color: GOLD, a: 0.7 * E(lt, 1.8, 2.0) },
                { type: 'arrow', from: 'c4', to: 'f7', color: BLUE, w: 0.14, grow: sm(E(lt, 3.0, 3.7)), a: 0.9 },
                { type: 'arrow', from: 'e5', to: 'f7', color: BLUE, w: 0.14, grow: sm(E(lt, 3.5, 4.2)), a: 0.9 }],
        cam: camLerp(Z2, OR, sm(E(lt, 0, 4.9))) }) }],
    fx: () => '',
    sfx: [['chesscapture', 1.8, 0.9]],
  },
  { // 4 (14,5 – 19,5 s) Der Köder: er nimmt die Dame
    dur: 5.0, trans: 'cut',
    cap: [tr('He takes your *queen.*', 'Er schlägt deine *Dame.*'), tr('Nobody refuses a free queen.', 'Wer lehnt Gratis-Damen ab?')],
    capT: [0.2, 2.4],
    shots: [{ at: 0, z: [1, 1], pan: [0, 0, 0, 0],
      svg: lt => CH2D.svg({ bg: 'savanna', t: lt, fen: FD, moves: [{ from: 'g4', to: 'd1', t0: 0.6, t1: 1.3, lift: 0.25, fall: true }],
        marks: [{ type: 'hl', sq: 'g4', color: GOLD, a: 0.7 * E(lt, 1.3, 1.5) }, { type: 'hl', sq: 'd1', color: GOLD, a: 0.7 * E(lt, 1.3, 1.5) }, { type: 'x', sq: 'd1', a: sm(E(lt, 1.5, 1.9)) }],
        cam: camLerp(Z1, O, sm(E(lt, 0, 5.0))) }) }],
    fx: lt => stamp(sm(E(lt, 1.7, 2.1))) + quiz(sm(E(lt, 3.2, 3.8))),
    sfx: [['chesscapture', 1.3, 0.9]],
  },
  { // 5 (19,5 – 25 s) Schach: Läufer schlägt f7, König hat einen Zug
    dur: 5.5, trans: 'cut',
    cap: [tr('Bishop takes *f7.* *Check.*', 'Läufer schlägt *f7.* *Schach.*'), tr('His king has *one* move.', 'Der König hat *einen* Zug.')],
    capT: [0.2, 2.5],
    shots: [{ at: 0, z: [1, 1], pan: [0, 0, 0, 0],
      svg: lt => CH2D.svg({ bg: 'savanna', t: lt, fen: FE, moves: [{ from: 'c4', to: 'f7', t0: 0.4, t1: 1.1, lift: 0.4, fall: true }, { from: 'e8', to: 'e7', t0: 3.9, t1: 4.5, lift: 0.25 }],
        marks: [{ type: 'hl', sq: 'c4', color: GOLD, a: 0.7 * E(lt, 1.1, 1.3) }, { type: 'hl', sq: 'f7', color: GOLD, a: 0.7 * E(lt, 1.1, 1.3) },
                { type: 'arrow', from: 'f7', to: 'e8', color: RED, w: 0.15, grow: sm(E(lt, 1.2, 1.8)), a: 0.9 * (1 - E(lt, 3.9, 4.2)) },
                { type: 'tint', sq: 'e8', color: RED, k: lt < 3.9 ? 0.9 * sm(E(lt, 1.1, 1.5)) : 0 },
                { type: 'hl', sq: 'e7', color: GOLD, a: 0.7 * E(lt, 3.0, 3.5) * (lt < 4.5 ? 1 : 0) }],
        cam: camLerp(OR, Z2, sm(E(lt, 0, 5.5))) }) }],
    fx: () => '',
    sfx: [['chesscapture', 1.1, 0.9], ['chesscheck', 1.15, 0.9], ['chessmove', 4.5, 0.7, 1]],
  },
  { // 6 (25 – 29 s) Matt: Springer nach d5
    dur: 4.0, trans: 'cut',
    cap: [tr('Knight to *d5.*', 'Springer nach *d5.*'), tr('*Checkmate.*', '*Schachmatt.*')],
    capT: [0.2, 1.7],
    shots: [{ at: 0, z: [1, 1], pan: [0, 0, 0, 0],
      svg: lt => CH2D.svg({ bg: 'savanna', t: lt, fen: FG, moves: [{ from: 'c3', to: 'd5', t0: 0.3, t1: 1.0, lift: 0.5 }],
        marks: [{ type: 'arrow', from: 'd5', to: 'e7', knight: true, color: RED, w: 0.15, grow: sm(E(lt, 1.0, 1.6)), a: 0.9 },
                { type: 'hl', sq: 'd5', color: GOLD, a: 0.7 * E(lt, 1.0, 1.2) },
                { type: 'hl', sq: 'd7', color: RED, a: 0.55 * E(lt, 2.0, 2.4) }, { type: 'hl', sq: 'e6', color: RED, a: 0.55 * E(lt, 2.1, 2.5) },
                { type: 'hl', sq: 'f6', color: RED, a: 0.55 * E(lt, 2.2, 2.6) }, { type: 'hl', sq: 'e8', color: RED, a: 0.55 * E(lt, 2.3, 2.7) },
                { type: 'tint', sq: 'e7', color: RED, k: 0.95 * sm(E(lt, 1.0, 1.4)) }],
        cam: camLerp(Z2, O, sm(E(lt, 0, 4.0))) }) }],
    fx: () => '',
    sfx: [['chessend', 1.0, 0.9]],
  },
  { // 7 (29 – 33,5 s) Lehre
    dur: 4.5, trans: 'cut',
    cap: [tr('Before you save your queen,', 'Bevor du die Dame rettest,'), tr('count every *check* and capture.', 'zähle jedes *Schach* und jeden Schlag.')],
    capT: [0.2, 2.2],
    shots: [{ at: 0, z: [1, 1], pan: [0, 0, 0, 0],
      svg: lt => CH2D.svg({ bg: 'savanna', t: lt, fen: FH, moves: [],
        marks: [{ type: 'hl', sq: 'f7', color: GOLD, a: 0.75 * E(lt, 2.4, 2.7) }, { type: 'hl', sq: 'd5', color: GOLD, a: 0.75 * E(lt, 2.8, 3.1) }, { type: 'hl', sq: 'e5', color: GOLD, a: 0.75 * E(lt, 3.2, 3.5) },
                { type: 'tint', sq: 'e7', color: RED, k: 0.9 }],
        cam: camLerp(O2, O, sm(E(lt, 0, 4.5))) }) }],
    fx: () => '',
    sfx: [['woodtap', 2.5, 0.4, 1.2], ['woodtap', 2.9, 0.4, 1.35], ['woodtap', 3.3, 0.4, 1.5]],
  },
  { // 8 (33,5 – 35,7 s) Schleife: wieder „Next game,“ auf derselben Stellung wie am Anfang
    dur: 2.2, trans: 'cut',
    cap: [tr('Next game,', 'Nächstes Spiel,')], capT: [0.2],
    shots: [{ at: 0, z: [1, 1], pan: [0, 0, 0, 0], svg: lt => CH2D.svg({ bg: 'savanna', t: lt, fen: FEN0, moves: [], marks: [], cam: O }) }],
    fx: () => '', sfx: [],
  },
];

histVideo({
  rain: false, embers: false, noPill: true, captionStyle: 'box', grade: 0, handheld: 0, vibrate: 0,
  // Erzähler (ElevenLabs, ein Take pro Sprache) bestimmt die Szenenlängen; Szene 4 behält 2,3 s Stille nach dem letzten Wort für die Quiz-Leiste
  voice: { pause: [0.5, 0.5, 0.5, 0.5, 0.6, 0.6, 0.5, 0], firstWord: { 0: 0.25 }, tail: { 3: 2.3 } },
  // leichte Musik (Groove: E-Piano, weicher Bass, Fingerschnipsen, Marimba) unter der Stimme; Glöckchen beim Auftauchen der Quiz-Leiste und beim Schachmatt
  music: at => [['groove', 0, at(8), { bpm: 100, intro: 1, hits: [[at(3, 3.3), 'ding', 0.8], [at(5, 1.75), 'sparkle', 0.9]] }]],
  mix: { sfx: 0.4, vox: 0, music: 0.5, master: 0.85, duckMusic: 0.35, voice: 0.75 },
  scenes: SCENES,
});
