// Look-Probe: Tim Gioh (NK.tim, NK.timRunner) neben Akh Ahmed, drei Bilder (Läufer in der Gasse, Nahbild beider, Cover-Anordnung). Nur zum Ansehen, nicht für ein Video.
const NK = TOON.nk;
const ALLEY = { X0: 2.4, walk: false, lampX: 2.0, lamps: [[-1, 6], [1, 10], [-1, 15], [1, 21], [-1, 28]], endZ: 46, endLit: false, vy: 930, F: 760 };
const SCENES = [
  { dur: 3, trans: 'cut', cap: [], capT: [], shots: [{ at: 0, z: [1, 1], pan: [0, 0, 0, 0],
    svg: (lt, t) => NK.street(lt, t, { ...ALLEY, front: NK.raven(lt, t, { x: 540, y: 380, k: 0.9, flap: 1.3, eyes: 1, sack: true }) +
      NK.timRunner(lt, t, { x: 730, y: 1290, k: 2.0 }) + NK.runner(lt, t, { x: 380, y: 1330, k: 2.15 }) }) }] },
  { dur: 3, trans: 'cut', cap: [], capT: [], shots: [{ at: 0, z: [1, 1], pan: [0, 0, 0, 0],
    svg: (lt, t) => NK.defs() + NK.sky(t, { mx: 540, my: 560, mr: 400 }) +
      NK.yusuf(lt, t, { x: 300, y: 1020, k: 0.95, fear: 0, pant: 0.1, run: false, bag: false, grim: true, look: [20, -4] }) +
      NK.tim(lt, t, { x: 790, y: 1060, k: 0.95, mood: 'grim', look: [-18, -2] }) }] },
  { dur: 3, trans: 'cut', cap: [], capT: [], shots: [{ at: 0, z: [1, 1], pan: [0, 0, 0, 0],
    svg: (lt, t) => NK.defs() + NK.sky(t, { mx: 540, my: 560, mr: 400 }) +
      NK.tim(lt, t, { x: 540, y: 900, k: 1.5, mood: 'smirk', talk: 0.5 }) }] },
];
histVideo({
  rain: false, embers: false, noPill: true, captionStyle: 'toon', grade: 0.3, vibrate: 0,
  mix: { sfx: 1.0, vox: 0.8, music: 0.0, master: 0.95 },
  voice: { pause: [0, 0, 0], firstWord: {} },
  music() { return []; },
  scenes: SCENES,
});
