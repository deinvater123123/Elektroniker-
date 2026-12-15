// Akh Ahmed und Tim Gioh: ALLTAG, Folge 1 „1000 Liegestütze“ (Wunsch des Nutzers 2026-12-15). Vorschau der ersten 10 s, ohne Stimme (Drehbuch: vault/04 Videos/Alltag 1 – 1000 Liegestütze.md).
// Neuer Look nach Wunsch des Nutzers: Grafik wie bisher, aber heller, weniger duster, mit Akzenten, „wie die echte Welt in deinem Comic-Stil“. Alles SVG, ohne fal.ai.
// Szene 1 Traum (0–4,57 s, 2 Takte), Szene 2 Aufwachen im Zimmer (1 Takt), Szene 3 Tim fragt nach der Binnit (1 Takt und etwas Luft). Musik: MUSIC.vibe, 105 bpm.
const NK = TOON.nk, AT = NK.at, P = AT.P;
const E = (x, a, b) => clamp((x - a) / (b - a), 0, 1);
const sm = x => x * x * (3 - 2 * x);
const wash = (col, a) => `<rect width="1080" height="1920" fill="${col}" opacity="${a.toFixed(3)}"/>`;
const BAR = 60 / 105 * 4;                       // ein Takt in Sekunden (2,286 s)
const D1 = 2 * BAR, D2 = BAR, D3 = 10 - D1 - D2;
const ink = NK.C.ink;

// ---------- Szene 1: der Traum ----------
const dream = (lt, t) => {
  const pop = (a) => sm(E(lt, a, a + 0.18));
  let g = NK.defs() + AT.defs() + AT.dream(lt, t, { sx: 520 });
  // Mädchen im Hintergrund, lachen und zeigen auf Ahmed
  g += AT.girl(lt, t, { x: 190, y: 600, k: 0.6, style: 'long', hair: '#3a2418', coat: '#ff7eb6', ph: 0, point: [0.45, 1] });
  g += AT.girl(lt, t, { x: 560, y: 700, k: 0.56, style: 'pig', hair: '#e2ae3c', skin: '#f6d2b4', coat: '#ffd23f', ph: 1.7, point: [-0.55, 1] });
  g += AT.girl(lt, t, { x: 890, y: 590, k: 0.6, style: 'bob', hair: '#a8452a', skin: '#c68a5e', skinSh: '#8a5a3a', coat: '#3ec6b6', ph: 3.1, point: [-0.5, 1] });
  // Ahmed klein und schmal, Tim groß neben ihm
  g += NK.yusuf(lt, t, { x: 320, y: 1025, k: 0.34, fear: 0.22, pant: 0, run: false, dry: true, bag: false, look: [-10, 12] });
  g += NK.tim(lt, t, { x: 700, y: 930, k: 0.56, mood: 'smirk', look: [-3, 3] });
  g += AT.dreamFog(lt);
  // Lach-Blasen poppen nacheinander auf
  [[0.35, 330, 380, -8, 'HAHA', '#fff3a0', 0], [0.7, 770, 500, 6, 'HAHAHA', '#ffffff', 1.3], [1.05, 880, 330, -5, 'HAHA', '#ffd0e6', 2.4]].forEach(([a, x, y, r, txt, col, ph]) => {
    const s = pop(a); if (s > 0) g += AT.haha(x, y, 0.62 * s, r, txt, col, ph, lt);
  });
  return g;
};

// ---------- Szene 2 und 3: das helle Zimmer ----------
const lying = (lt, t) => {
  const j = lt < 0.5 ? Math.sin(Math.PI * clamp(lt / 0.5, 0, 1)) : 0;                    // Zucken beim Aufschrecken
  const settle = lt >= 0.5 ? 1.6 * Math.exp(-(lt - 0.5) * 7) * Math.sin((lt - 0.5) * 30) : 0;
  const X = 190, Y = 1385 - 34 * j, K = 0.5, ROT = -90 + 14 * j + settle, Y0 = 930, Y1 = 1370;
  let g = `<ellipse cx="560" cy="1556" rx="520" ry="30" fill="#000" opacity="0.2"/>` + AT.lyingClip('atLy', X, Y, K, ROT, Y0) + `<g clip-path="url(#atLy)">` + NK.yusuf(lt, t, { x: X, y: Y, k: K, rot: ROT, run: false, fear: 0.12 + 0.5 * j, pant: 1, shut: j > 0.1 ? 0.1 : 0.72, bag: false, look: [10, 8] }) + `</g>`;
  g += `<g transform="translate(${X} ${TOON.f(Y)}) rotate(${TOON.f(ROT)}) scale(${K})">${AT.pants(Y0, Y1)}`;
  // oberer Arm liegt locker auf der Seite, Hand mit Schweißband
  g += TOON.limb([[200, 330], [290, 600], [190, 880]], 76, 60, NK.C.hood, ink, 7) + `<ellipse cx="186" cy="930" rx="48" ry="56" fill="${NK.C.skin}" stroke="${ink}" stroke-width="7"/><rect x="140" y="868" width="92" height="26" rx="10" fill="${P.coral}" stroke="${ink}" stroke-width="6"/>`;
  return g + `</g>`;
};
const roomShot = (lt, t, o) => NK.defs() + AT.defs() + AT.room(lt, t, {}) + o;

const scene2 = (lt, t) => {
  let g = NK.defs() + AT.defs() + AT.room(lt, t, {});
  g += `<clipPath id="atTimClip"><rect x="-300" y="-300" width="1700" height="1515"/></clipPath><g clip-path="url(#atTimClip)">` + NK.tim(lt, t, { x: 840, y: 770, k: 0.6, mood: 'smirk', look: [-5, 4], phones: 'neck' }) + `</g>`;
  g += AT.beanbag(850, 1215, 1.1);
  g += lying(lt, t);
  const bs = lt < 0.25 ? sm(E(lt, 0.05, 0.25)) * 1.15 : 1 + 0.04 * Math.sin(lt * 10);
  g += `<g transform="translate(400 570) scale(${bs.toFixed(3)}) translate(-400 -570)">${AT.burst(400, 570, 160, '19', { sub: 'LIEGESTÜTZE', lt, rot: lt * 0.4 })}</g>`;
  return g;
};
const scene3 = (lt, t) => {
  const talk = lt > 0.3 && lt < 2.6 ? 0.5 + 0.5 * Math.abs(Math.sin(lt * 11)) : 0;
  let g = NK.defs() + AT.defs() + AT.room(lt, t, {}) + wash(P.wall, 0.35);
  g += NK.tim(lt, t, { x: 540, y: 985, k: 1.05, mood: 'smirk', look: [0, 5], talk, phones: 'neck' });
  return g;
};

const SCENES = [
  {
    dur: D1, trans: 'cut',
    cap: ['Hahaha, er ist so *viel besser* als du.'], capT: [0.5],
    shots: [{ at: 0, z: [1.0, 1.06], pan: [0, 0, 0, 0], svg: (lt, t) => dream(lt, t) }],
    fx: lt => NK.vignette(0.18),
    sfx: [['wind', 0, D1, 0.03], ['sparkle', 0.15, 0.12], ['pop', 0.35, 0.3], ['pop', 0.7, 0.3], ['pop', 1.05, 0.3], ['sparkle', 2.2, 0.1]],
  },
  {
    dur: D2, trans: 'cut',
    shots: [{ at: 0, z: [1.0, 1.04], pan: [0, 0, 0, 0], svg: (lt, t) => scene2(lt, t) }],
    fx: lt => (lt < 0.18 ? wash('#ffffff', 0.7 * (1 - lt / 0.18)) : '') + NK.vignette(0.12),
    sfx: [['whoosh', 0, 0.3, 0.3], ['vox', 0.05, 'gasp', 0.22], ['thud', 0.5, 0.5], ['pant', 0.65, 1.5, 0.07, 1.2]],
    shake: [[0, 0.5, 9]],
  },
  {
    dur: D3, trans: 'cut',
    cap: ['Akh, hör mal zu. Was war mit dieser einen *Binnit?*'], capT: [0.3],
    shots: [{ at: 0, z: [1.0, 1.07], pan: [0, 0, 0, 0], svg: (lt, t) => scene3(lt, t) }],
    fx: lt => NK.vignette(0.1),
    sfx: [['pop', 0.3, 0.2]],
  },
];

histVideo({
  series: { label: 'ALLTAG', part: 1, light: true },
  rain: false, embers: false, noPill: true, captionStyle: 'toon', grade: 0.25,
  mix: { sfx: 0.9, vox: 0.8, music: 1.7, master: 0.95, duckMusic: 0.5 },
  voice: { pause: [0, 0, 0], firstWord: { 0: 0.5, 2: 0.3 } },
  music(at) {
    return [['vibe', 0, 10, { bpm: 105, intro: 1, hits: [[D1, 1], [D1 + D2, 0.6]], swells: [D1], end: true, pump: 0.45 }]];
  },
  scenes: SCENES,
});
