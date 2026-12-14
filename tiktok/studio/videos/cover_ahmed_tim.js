// Cover-Standbilder für die Horror-Stories mit Akh Ahmed und Tim Gioh (Teil 1 Nachtkrapp, Teil 2 Chupacabra). Nur Standbilder, kein Video:
// NO_SERIES=1 node tiktok/studio/render.js cover_ahmed_tim --lang de --frames 1.0,4.0 → Bilder in tiktok/studio/out/, dann cover_ahmed.js
const NK = TOON.nk, MX = NK.mx;
const heroes = (lt, t) => NK.tim(lt, t, { x: 790, y: 745, k: 1.15, mood: 'grim', look: [-20, -4] }) +
  NK.yusuf(lt, t, { x: 320, y: 725, k: 1.25, fear: 0, pant: 0.1, run: false, bag: false, grim: true, look: [20, -6], red: 0.85 });
const SCENES = [
  { dur: 3, trans: 'cut', cap: [], capT: [], shots: [{ at: 0, z: [1, 1], pan: [0, 0, 0, 0],
    svg: (lt, t) => NK.deadend(lt, t, { lamp: 1.1 }) + NK.raven(lt, t, { x: 540, y: 400, k: 1.5, flap: 1.3, wing: 0.5, eyes: 1, mouth: 0.5, sack: false }) + heroes(lt, t) + NK.vignette(0.5) }],
    fx: () => '', sfx: [], shake: [] },
  { dur: 3, trans: 'cut', cap: [], capT: [], shots: [{ at: 0, z: [1, 1], pan: [0, 0, 0, 0],
    svg: (lt, t) => MX.wall(lt, t, { front: MX.chupaFront(lt, t, { x: 540, y: 440, k: 1.45, mouth: 0.5, tongue: 0.3, eyes: 1 }) + heroes(lt, t) }) }],
    fx: () => '', sfx: [], shake: [] },
];
histVideo({
  rain: false, embers: false, noPill: true, captionStyle: 'toon', grade: 0.4, vibrate: 0,
  mix: { sfx: 1.0, vox: 0.8, music: 0.0, master: 0.95 },
  voice: { pause: [0, 0], firstWord: {} },
  music() { return []; },
  scenes: SCENES,
});
