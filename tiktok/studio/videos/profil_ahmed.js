// Profilbild für den Ahmed-Kanal (2026-12-15): Akh Ahmed und Tim Gioh vor dem großen Mond, quadratisch zuschneidbar (TikTok schneidet einen Kreis aus).
// NO_SERIES=1 node tiktok/studio/render.js profil_ahmed --lang de --frames 1.0 → Bild in tiktok/studio/out/, dann auf 1080 × 1080 aus der Mitte zuschneiden (y 420 bis 1500).
const NK = TOON.nk;
const SCENES = [
  { dur: 3, trans: 'cut', cap: [], capT: [], shots: [{ at: 0, z: [1, 1], pan: [0, 0, 0, 0],
    svg: (lt, t) => NK.defs() + NK.sky(t, { mx: 540, my: 880, mr: 400 }) +
      `<rect x="-300" y="1330" width="1700" height="700" fill="#04061a"/>` +
      NK.tim(lt, t, { x: 770, y: 1010, k: 1.2, mood: 'smirk', look: [-20, -2] }) +
      NK.yusuf(lt, t, { x: 310, y: 990, k: 1.3, fear: 0, pant: 0, run: false, bag: false, grim: true, look: [20, -4], red: 0.5 }) +
      NK.vignette(0.55) }],
    fx: () => '', sfx: [], shake: [] },
];
histVideo({
  rain: false, embers: false, noPill: true, captionStyle: 'toon', grade: 0.4, vibrate: 0,
  mix: { sfx: 1.0, vox: 0.8, music: 0.0, master: 0.95 },
  voice: { pause: [0], firstWord: {} },
  music() { return []; },
  scenes: SCENES,
});
