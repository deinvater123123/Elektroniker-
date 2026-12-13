// „Die Légal-Falle“ – 3D-Schachvideo (kleiner Versuch, ohne Stimme), Drehbuch: vault/04 Videos/Schach-Versuch Légal-Falle.md
// Grafik (Wunsch des Nutzers 2026-12-13: „ein 3D-Schachspiel“): echtes 3D mit three.js (styles/chess3d.js), dunkle Stimmung wie die Yusuf-Videos:
// warme Lampe von rechts oben, kaltes Mondlicht von links hinten, Staub im Licht, rote Leuchtmarken für Gefahr, Gold für den Plan.
// VORSCHAU (erste 10 s): Szenen 1 bis 3 des Drehbuchs auf 10 s gerafft: (1) Fesselung, (2) die Frage, (3) die gepflanzte Diagonale und das Feld d5.
// Stellung: 1. e4 e5 2. Sf3 d6 3. Lc4 Lg4 4. Sc3 g6? (Weiß am Zug, geprüft mit python-chess). Zeiten in den Szenen sind Szenenzeiten in Sekunden.
const NK = TOON.nk;
const wash = (col, a) => `<rect width="1080" height="1920" fill="${col}" opacity="${a.toFixed(3)}"/>`;
const E = (x, a, b) => clamp((x - a) / (b - a), 0, 1);
const sm = x => x * x * (3 - 2 * x);
const mixv = (a, b, u) => a.map((v, i) => v + (b[i] - v) * u);
const camLerp = (A, B, u) => ({ pos: mixv(A.pos, B.pos, u), look: mixv(A.look, B.look, u), fov: lerp(A.fov || 34, B.fov || 34, u) });
const hits = (a, b, dt) => { const r = []; for (let x = a; x < b - 1e-6; x += dt) r.push(+x.toFixed(3)); return r; };
const hearts = (list, v0, v1) => list.map((x, i) => ['heart', x, +(v0 + (v1 - v0) * i / Math.max(1, list.length - 1)).toFixed(3)]);
const FEN = CH3D.FEN;

// Szene 1: Der schwarze Läufer rutscht von c8 nach g4 und fesselt den Springer f3, die Dame d1 steht dahinter
const C1a = { pos: [-1.0, 7.0, 12.5], look: [0.2, 0, -0.6], fov: 40 }, C1b = { pos: [1.0, 5.4, 10.8], look: [1.0, 0.3, 1.7], fov: 40 };
// Szene 2: Stellung nach 4 … g6, hoch von der Seite von Weiß, dann näher an die Dame
const C2a = { pos: [0, 9.5, 11.5], look: [0, 0, 0.2], fov: 40 }, C2b = { pos: [-1.2, 3.2, 8.4], look: [-0.5, 0.5, 3.0], fov: 40 };
// Szene 3: Diagonale c4 → f7 und Feld d5, Kamera kreist leicht
const C3a = { pos: [-6.5, 6.0, 8.5], look: [0.3, 0, 0.2], fov: 40 }, C3b = { pos: [-3.0, 7.5, 9.0], look: [0.4, 0, 0], fov: 40 };
const vig = a => `<defs><radialGradient id="cvg" cx="0.5" cy="0.46" r="0.78"><stop offset="0.5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="${a}"/></radialGradient></defs><rect width="1080" height="1920" fill="url(#cvg)"/>`;

const SCENES = [
  { // 1 (0 – 3,6 s) Stakes: „Dein Gegner fesselt deinen Springer. Er will deine Dame.“
    dur: 3.6, trans: 'cut',
    cap: ['Dein Gegner fesselt deinen *Springer.*', 'Er will deine *Dame.*'],
    capT: [0.3, 2.15],
    shots: [{ at: 0, z: [1.0, 1.05], pan: [0, 0, 0, 0],
      svg: (lt, t) => CH3D.svg({ t: lt, fen: FEN.A, flicker: 0.5,
        moves: [{ from: 'c8', to: 'g4', t0: 0.55, t1: 1.4, lift: 0.12 }],
        marks: [{ type: 'line', from: 'g4', to: 'd1', color: '#ff2030', grow: E(lt, 1.55, 2.3), a: 0.9, w: 0.2 * (1 + 0.15 * Math.sin(lt * 9)) },
                { type: 'sq', sq: 'd1', color: '#ff2030', a: sm(E(lt, 2.2, 2.8)) * (0.7 + 0.3 * Math.sin(lt * 8)) },
                { type: 'light', sq: 'd1', color: '#ff2030', k: sm(E(lt, 2.2, 2.8)) * (0.7 + 0.3 * Math.sin(lt * 8)) }],
        cam: camLerp(C1a, C1b, sm(E(lt, 0, 3.6))), lamp: 1 }) }],
    fx: lt => vig(0.7) + wash('#000', 0.5 * (1 - E(lt, 0, 0.5))),
    sfx: [['woodslide', 0.55, 0.85, 0.35], ['woodtap', 1.4, 0.55], ['heart', 1.6, 0.5], ['riser', 1.5, 1.8, 0.2], ['heart', 2.2, 0.6], ['heart', 2.9, 0.7]],
    shake: [[1.4, 0.3, 3]],
  },
  { // 2 (3,6 – 7,4 s) Big Question: „Fast jeder rettet jetzt die Dame. Doch es gibt einen Zug, der sie opfert.“
    dur: 3.8, trans: 'cut',
    cap: ['Fast jeder rettet jetzt die *Dame.*', 'Doch es gibt einen Zug, der sie *opfert.*'],
    capT: [0.2, 1.85],
    shots: [{ at: 0, z: [1.0, 1.04], pan: [0, 0, 0, 0],
      svg: (lt, t) => CH3D.svg({ t: lt, fen: FEN.B, flicker: 0.3, moves: [],
        marks: [{ type: 'sq', sq: 'd1', color: '#ff2030', a: 0.55 + 0.35 * Math.sin(lt * 7) },
                { type: 'glow', sq: 'd1', color: '#ff2030', k: 0.35 + 0.25 * Math.sin(lt * 7) },
                { type: 'light', sq: 'd1', color: '#ff2030', k: 0.6 + 0.3 * Math.sin(lt * 7) }],
        cam: camLerp(C2a, C2b, sm(E(lt, 0, 3.8))), lamp: 1 }) }],
    fx: lt => vig(0.6),
    sfx: [['heart', 0.3, 0.6], ['heart', 1.0, 0.65], ['riser', 1.6, 2.1, 0.22], ['heart', 1.7, 0.7], ['heart', 2.4, 0.75], ['heart', 3.1, 0.8]],
    shake: [],
  },
  { // 3 (7,4 – 10,2 s) gepflanzt: „Merk dir diese Diagonale. Und dieses Feld: d5.“
    dur: 2.8, trans: 'cut',
    cap: ['Merk dir diese *Diagonale.*', 'Und dieses Feld: *d5.*'],
    capT: [0.2, 1.5],
    shots: [{ at: 0, z: [1.0, 1.04], pan: [0, 0, 0, 0],
      svg: (lt, t) => CH3D.svg({ t: lt, fen: FEN.B, flicker: 0.2, moves: [],
        marks: [{ type: 'line', from: 'c4', to: 'f7', color: '#ff2030', grow: E(lt, 0.25, 1.1), a: 0.85 },
                { type: 'arc', from: 'c3', to: 'd5', color: '#ffc040', grow: E(lt, 1.5, 2.3), a: 0.95, h: 1.5 },
                { type: 'sq', sq: 'd5', color: '#ffc040', a: sm(E(lt, 2.2, 2.7)) * 0.85 }],
        cam: camLerp(C3a, C3b, sm(E(lt, 0, 2.8))), lamp: 1 }) }],
    fx: lt => vig(0.6),
    sfx: [['woodtap', 0.35, 0.3, 1.2], ['woodtap', 1.5, 0.3, 1.4], ['woodtap', 2.3, 0.4, 1.6]],
    shake: [],
  },
];

histVideo({
  rain: false, embers: false, noPill: true, captionStyle: 'toon', grade: 0.4,
  mix: { sfx: 0.9, vox: 0.8, music: 2.0, master: 0.95, duckMusic: 0.6 },
  music(at) {
    const a = i => at(i);
    return [['dread', 0, a(3), { bpm: 96, arc: [[0, 0.3], [a(1) - 0.1, 0.42], [a(1), 0.35], [a(2) - 0.1, 0.55], [a(2), 0.5], [a(3), 0.75]],
      sync: [0, a(1), a(2)], hits: [[0, 0.5], [a(1), 0.4], [a(2), 0.5]], mix: {} }]];
  },
  scenes: SCENES,
});
