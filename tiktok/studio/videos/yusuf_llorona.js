// „Yusuf Teil 3: La Llorona“ (Deutsch, ≈ 72 s), Drehbuch: vault/04 Videos/Horror Teil 3 – La Llorona.md (Folge 3 der Reihe HORROR-STORIES), gebaut 2026-12-15.
// Grafik nur als SVG-Zeichnung durch Claude, ohne fal.ai (styles/toon_nk*.js, toon_nkz_park.js): Calisthenics-Park am Fluss bei Nacht, Laternen und Mond.
// Ablauf: Akh Ahmed trainiert an der Stange, Tim Gioh steht daneben, beide wollen die Latina Binnits beeindrucken. Dann das Weinen (La Llorona). Bruch bei 40 s wie in den Folgen davor
// (Stille 39,4 bis 40,0 s, dieselbe Szene minimal heller), danach nimmt Tim die Glizzy (schwarzes Spielzeug, nie „Wasserpistole“ genannt), 30 Schuss in 2 s, der Erzähler sagt
// ausnahmsweise im Kampf „Tim Gioh war komplett nonchalant.“, verkauft sie auf Vinted (nur gesprochen, ohne Logo), Akh Ahmed trainiert weiter. Teaser auf Teil 4 ohne Namen.
// Stimmen (ElevenLabs): Erzähler Mike, Akh Ahmed Marek (Tempo 1,2), Tim Timon; Clips in tiktok/voice/yusuf_llorona_de_*.mp3, Zeiten in D, C und T aus align_voice.py.
const NK = TOON.nk, MX = NK.mx, PK = NK.pk, rays = NK.rays;
const TIMHAIR = '#4a3426';
const timB = (lt, t, o) => NK.hero(lt, t, Object.assign({ x: 800, y: 1610, k: 0.86, bare: true, tim: true, hair: TIMHAIR }, o));
const wash = (col, a) => `<rect width="1080" height="1920" fill="${col}" opacity="${a.toFixed(3)}"/>`;
const NEG = `<rect width="1080" height="1920" fill="#fff" style="mix-blend-mode:difference"/>`;
const BLACK = '<rect x="-400" y="-400" width="1900" height="2700" fill="#000"/>';
const hits = (a, b, dt) => { const r = []; for (let x = a; x < b - 1e-6; x += dt) r.push(+x.toFixed(3)); return r; };
const steps = (a, b, dt, v0, v1) => hits(a, b, dt).map((x, i, A) => ['step', x, +(v0 + (v1 - v0) * i / Math.max(1, A.length - 1)).toFixed(3)]);
const hearts = (list, v0, v1) => list.map((x, i) => ['heart', x, +(v0 + (v1 - v0) * i / Math.max(1, list.length - 1)).toFixed(3)]);
const E = (x, a, b) => clamp((x - a) / (b - a), 0, 1);
const sm = x => x * x * (3 - 2 * x);

// ---------- Zeiten: Szenenlängen (nach der Stimme), Satzanfänge der Untertitel und Schlüsselwörter (Szenenzeit) ----------
const D = [4.983, 6.97, 3.657, 5.693, 6.954, 4.446, 6.697, 0.6, 3.967, 2.22, 3.18, 4.78, 5.46, 4.363, 4.91, 3.72];
const C = [[0.25, 1.85], [0.3, 2.831], [0.4], [0.45, 2.126], [0.449, 3.489], [0.5, 2.1], [0.4, 2.8, 5.32], [], [0.15, 1.56], [0.2], [0.2], [0.2, 2.92], [0.2, 3.68], [0.2, 1.2, 2.13], [0.35, 3.23], [0.4]];
const T = {
  bin1: 2.89,                                    // S1: „Binnits“ (die Mädchen drehen sich um)
  cnt2: 1.23, tim2: 2.83,                        // S2: „dreißig“ (Zähler springt auf 30), Tims Zeile beginnt
  weep3: 1.9,                                    // S3: das Weinen setzt ein („es“)
  tim4: 2.12,                                    // S4: Tims Zeile „Mein Akh, das ist kein Wind.“
  appear5: 0.9, search5: 3.4, react5: 5.8,       // S5: sie taucht am Ufer auf, „Seitdem sucht sie“, Schnitt auf die Gruppe
  glide6: 0.3, huddle6: 3.1,                     // S6: sie gleitet heran, Schnitt auf die Gruppe
  face7: 0.4, girls7: 2.8, groupAt7: 5.32,         // S7: Gesicht („Hinter ihnen: La Llorona.“), „Die Binnits hatten riesengroße Angst.“ (Mädchen in Panik), „Doch dann…“ (beide Gesichter)
  rush9: 0.0, hit9: 3.3,                         // S9: sie stürmt heran
  rise10: 0.2,                                   // S10: die Glizzy steigt ins Bild
  fire11: 0.35, fireEnd11: 2.35, face11: 1.15, melt11: 1.9,   // S11: 30 Schuss von 0,35 bis 2,35 s, Nahaufnahme Tim, sie löst sich auf
  still12: 2.9,                                  // S12: „Der Fluss war still.“
  sold13: 2.61, kaum13: 3.56,                     // S13: „Vinted“ (VERKAUFT-Stempel), „Kaum benutzt.“
  cnt14a: 0.25, cnt14b: 3.3,                     // S14: Zähler läuft von 30 auf 80
  walk15: 0, alps15: 1.7, chain15: 3.2, eyes15: 4.2,   // S15: beide gehen, Schnitt auf die Alpen, Ketten, rote Augen
};

// ---------- Hilfen ----------
// Weitaufnahme des Parks: Mädchen auf der Bank, Akh Ahmed an der Stange, Tim steht daneben
const wide = (lt, t, o = {}) => {
  const up = o.up === undefined ? 0.5 - 0.5 * Math.cos(lt * 2.6) : o.up;
  return PK.park(lt, t, { lamps: o.lamps, flick: o.flick, fog: o.fog, mx: o.mx, my: o.my, mid: o.mid, front:
    PK.girls(lt, t, { turn: o.turn, clap: o.clap, hop: o.hop }) + PK.ahmedBar(lt, t, { x: 620, y: 760, k: 1, up }) +
    NK.timRunner(0, t, { x: 960, y: 1298, k: 2.0 }) + (o.post || '') });
};
// Flussansicht ohne Stange: La Llorona am Ufer (x, k, raise, a = Deckkraft, sy = Schrumpfen von unten)
const river = (lt, t, o = {}) => {
  const L = o.llorona;
  const ll = L ? `<g opacity="${(L.a === undefined ? 1 : L.a).toFixed(3)}" transform="translate(${L.x} ${L.y}) scale(1 ${(L.sy === undefined ? 1 : L.sy).toFixed(3)}) translate(${-L.x} ${-L.y})">${MX.llorona(L.x, L.y, L.k, t, L.raise || 0)}</g>` : '';
  return PK.park(lt, t, { bar: false, bench: false, lamps: o.lamps, flick: o.flick, fog: o.fog, mx: o.mx, my: o.my, mid: ll + (o.mid || ''), front: o.front });
};
const counter = (n, total, pop, label) => PK.count(n, total, { pop, label });

const SCENES = [
  { // 1 Stakes: Akh Ahmed macht Klimmzüge, Tim steht daneben, drei Mädchen auf der Bank; bei „Binnits“ Nahaufnahme der Bank
    dur: D[0], trans: 'cut',
    cap: ['Akh Ahmed und Tim Gioh', 'wollten die Latina Binnits *beeindrucken.*'],
    capT: C[0],
    shots: [
      { at: 0, z: [1.0, 1.1], pan: [0, 0, 20, 20], svg: (lt, t) => wide(lt, t, { turn: 0.2 }) },
      { at: T.bin1 - 0.5, z: [1.65, 1.8], pan: [-340, 190, -310, 180], svg: (lt, t) => wide(lt, t, { turn: E(lt + 2.4, 2.4, 3.4) }) },
    ],
    fx: lt => NK.vignette(0.5),
    sfx: [['crickets', 0, D[0], 0.05], ['wind', 0, D[0], 0.04], ['pop', T.bin1, 0.1], ['sparkle', T.bin1 + 0.05, 0.08]],
  },
  { // 2 Ahmed „dreißig Klimmzüge“, Zähler 30 von 80; Tim: „Sagt man Chai, trotzdem kriegst du keine Binnits.“
    dur: D[1], trans: 'cut',
    cap: ['Lak Tim Gioh, *dreißig* Klimmzüge.', 'Sagt man Chai, trotzdem kriegst du keine *Binnits.*'],
    capT: C[1],
    shots: [
      { at: 0, z: [1.7, 1.85], pan: [80, -50, 80, -40], svg: (lt, t) => wide(lt, t, { up: 0.5 - 0.5 * Math.cos(lt * 5.2), turn: 0.5 }) },
      { at: T.tim2 - 0.1, z: [1.0, 1.0], pan: [0, 0, 0, 0],
        svg: (lt, t) => PK.park(lt, t, { bar: false, bench: false, flick: 0, front: NK.tim(lt, t, { x: 540, y: 1000, k: 1.7, mood: 'smirk', look: [18, 4], talk: lt + T.tim2 - 0.1 < 6.15 ? 0.35 + 0.35 * Math.abs(Math.sin(lt * 13)) : 0 }) }) },
      { at: 6.3, z: [1.0, 1.1], pan: [0, 0, 10, 10], svg: (lt, t) => wide(lt, t, { up: 0.04, turn: 0 }) },
    ],
    fx: lt => NK.vignette(0.5) + (lt < 0.1 ? '' : counter(lt < T.cnt2 ? Math.min(29, Math.floor(1 + 28 * E(lt, 0.1, T.cnt2))) : 30, 80, lt >= T.cnt2 && lt < T.cnt2 + 0.25 ? 1 - (lt - T.cnt2) / 0.25 : 0)),
    sfx: [['crickets', 0, D[1], 0.04], ['wind', 0, D[1], 0.04], ...hits(0.2, T.cnt2, 0.24).map(x => ['pop', x, 0.05]), ['ding', T.cnt2, 0.12], ['pop', T.tim2 + 2.2, 0.08]],
  },
  { // 3 „Doch dann hörten sie es.“: Laternen flackern, die Grillen verstummen, das Weinen setzt ein
    dur: D[2], trans: 'cut',
    cap: ['Doch dann hörten sie *es.*'],
    capT: C[2],
    shots: [
      { at: 0, z: [1.0, 1.16], pan: [0, 0, -90, 20], svg: (lt, t) => wide(lt, t, { up: 0.62, turn: 1, flick: E(lt, 0.2, 2.0), lamps: 1 - 0.3 * E(lt, 2.2, 4), fog: 0.1 + 0.5 * E(lt, 0, 4) }) },
    ],
    fx: lt => NK.vignette(0.55) + wash('#9db6ff', 0.04),
    sfx: [['crickets', 0, 0.45, 0.05], ['wind', 0, D[2], 0.06], ['riser', 0.4, D[2] - 0.5, 0.12], ['wail', T.weep3, 2.2, 0.16], ...hearts(hits(0.3, D[2], 0.5), 0.4, 0.75)],
  },
  { // 4 Ahmed: „Das ist nur der Wind.“ – Tim: „Mein Akh, das ist kein Wind.“
    dur: D[3], trans: 'cut',
    cap: ['Das ist nur der *Wind.*', 'Mein Akh, das ist kein *Wind.*'],
    capT: C[3],
    shots: [
      { at: 0, z: [1.0, 1.06], pan: [0, 0, 0, 0],
        svg: (lt, t) => PK.park(lt, t, { bar: false, bench: false, flick: 0.5, fog: 0.5, front: NK.yusuf(lt, t, { x: 540, y: 1000, k: 1.5, fear: 0.2, pant: 0.3, run: false, bag: false, look: [-16, -4] }) }) },
      { at: T.tim4 - 0.1, z: [1.0, 1.08], pan: [0, 0, 0, 0],
        svg: (lt, t) => PK.park(lt, t, { bar: false, bench: false, flick: 0.6, fog: 0.6, front: NK.tim(lt, t, { x: 540, y: 1000, k: 1.7, mood: 'grim', fear: 0.3, look: [-18, 2], talk: 0.35 + 0.35 * Math.abs(Math.sin(lt * 13)) * (lt < 2.5 ? 1 : 0) }) }) },
      { at: 4.8, z: [1.0, 1.14], pan: [0, 0, -120, 30], svg: (lt, t) => river(lt, t, { flick: 0.5, fog: 0.9, llorona: { x: 250, y: 1212, k: 1.0, raise: 0, a: 0.5 * E(lt, 0.4, 1.4) } }) },
    ],
    fx: lt => NK.vignette(0.55) + wash('#9db6ff', 0.04),
    sfx: [['wind', 0, D[3], 0.08], ['wail', 0.2, 2.6, 0.2], ['wail', 3.6, 2.6, 0.26], ...hearts(hits(0.3, D[3], 0.45), 0.5, 0.9)],
  },
  { // 5 „Der Legende nach ertränkte sie ihre Kinder. Seitdem sucht sie am Wasser nach ihnen.“ – sie taucht am Ufer auf
    dur: D[4], trans: 'cut',
    cap: ['Der Legende nach ertränkte sie ihre *Kinder.*', 'Seitdem sucht sie am *Wasser* nach ihnen.'],
    capT: C[4],
    shots: [
      { at: 0, z: [1.0, 1.15], pan: [0, 0, 10, 20], svg: (lt, t) => river(lt, t, { flick: 0.3, fog: 0.7, llorona: { x: 330, y: 1212, k: 1.3, raise: E(lt, T.appear5, T.appear5 + 1.6), a: E(lt, 0.2, T.appear5 + 0.4) } }) },
      { at: T.search5, z: [1.5, 1.7], pan: [-160, 40, -110, 60], svg: (lt, t) => river(lt, t, { flick: 0.3, fog: 0.7, llorona: { x: lerp(260, 400, E(lt, 0, 2.4)), y: 1212, k: 1.3, raise: 0.1 } }) },
      { at: T.react5, z: [1.0, 1.1], pan: [0, 0, -30, 0], svg: (lt, t) => wide(lt, t, { up: 0.1, turn: 1, flick: 0.4, fog: 0.8, lamps: 0.75 }) },
    ],
    fx: lt => NK.vignette(0.55) + wash('#9db6ff', 0.05),
    sfx: [['wind', 0, D[4], 0.07], ['wail', 0.4, 3.2, 0.26], ['stinger', T.appear5 + 0.7, 1.4, 0.12], ['wail', 4.4, 2.8, 0.22], ['drip', 5.2, 0.1], ...hearts(hits(0.4, D[4], 0.6), 0.4, 0.7)],
  },
  { // 6 „Und sie nimmt jeden mit, der ihr Weinen hört.“ – sie gleitet über den Rasen heran, die Gruppe drängt sich zusammen
    dur: D[5], trans: 'cut',
    cap: ['Und sie nimmt jeden mit,', 'der ihr *Weinen* hört.'],
    capT: C[5],
    shots: [
      { at: 0, z: [1.0, 1.12], pan: [0, 0, 0, 0], svg: (lt, t) => river(lt, t, { flick: 0.5, fog: 0.9, llorona: { x: lerp(300, 600, sm(E(lt, T.glide6, 3.0))), y: lerp(1212, 1290, sm(E(lt, T.glide6, 3.0))), k: lerp(1.2, 2.1, sm(E(lt, T.glide6, 3.0))), raise: 0.7 } }) },
      { at: T.huddle6, z: [1.2, 1.4], pan: [-230, 120, -180, 100], svg: (lt, t) => wide(lt, t, { up: 0, turn: 1, hop: 0.6, flick: 0.8, fog: 0.9, lamps: 0.7 }) },
    ],
    fx: lt => NK.vignette(0.6) + wash('#9db6ff', 0.05),
    sfx: [['wind', 0, D[5], 0.1], ['wail', 0, 3.0, 0.3, 1.2], ['riser', 0.2, D[5] - 0.3, 0.2], ...hearts(hits(0.2, D[5], 0.35), 0.6, 1.0)],
    shake: [[T.huddle6, 0.8, 4]],
  },
  { // 7 „Hinter ihnen: La Llorona. Die Binnits hatten riesengroße Angst. Doch dann …“ – ihr Gesicht, die Mädchen in Panik (sie steht hinter ihnen), dann beide Gesichter; hart auf Schwarz
    dur: D[6], trans: 'cut',
    cap: ['Hinter ihnen: *La Llorona.*', 'Die Binnits hatten *riesengroße Angst.*', 'Doch dann…'],
    capT: C[6],
    shots: [
      { at: 0, z: [1.0, 1.12], pan: [0, 0, 0, 0], svg: (lt, t) => river(lt, t, { flick: 0.7, fog: 1, mx: 540, my: 400, front: MX.llorona(540, 1715, 3.2, t, E(lt, T.face7, 1.8)) }) },
      { at: T.girls7 - 0.05, z: [1.6, 1.9], pan: [-330, 190, -290, 170],
        svg: (lt, t) => wide(lt, t, { up: 0, turn: 1, hop: 0.9, flick: 0.8, fog: 1, lamps: 0.6, mid: MX.llorona(500, 1110, 1.2, t, 1) }) },
      { at: T.groupAt7 - 0.05, z: [1.0, 1.1], pan: [0, 0, 0, 0],
        svg: (lt, t) => PK.park(lt, t, { bar: false, bench: false, flick: 0.8, fog: 0.9, front: NK.yusuf(lt, t, { x: 300, y: 1000, k: 1.0, fear: 1, pant: 1, run: false, bag: false, look: [10, -4] }) + NK.tim(lt, t, { x: 790, y: 1000, k: 1.05, mood: 'shock', fear: 1, look: [-12, -2] }) }) },
    ],
    fx: lt => NK.vignette(0.65) + (lt >= T.face7 && lt < T.face7 + 0.3 ? wash('#fff', 0.35 * (1 - (lt - T.face7) / 0.3)) : '') + (lt >= T.girls7 - 0.05 && lt < T.girls7 + 0.2 ? wash('#fff', 0.28 * (1 - (lt - T.girls7 + 0.05) / 0.25)) : '') + (lt >= T.face7 + 0.9 ? wash('#ff1020', 0.05 + 0.04 * Math.sin(lt * 14)) : ''),
    sfx: [['wind', 0, D[6], 0.08], ['boom', T.face7, 0.6], ['stinger', T.face7, 1.6, 0.2], ['wail', T.face7 + 0.1, T.girls7 - T.face7 + 0.2, 0.34, 1.2],
      ['stinger', T.girls7, 1.4, 0.16], ['wail', T.girls7, D[6] - T.girls7, 0.34, 1.5], ['riser', 1.0, D[6] - 1.1, 0.25], ...hearts(hits(0.2, D[6] - 0.1, 0.22), 0.7, 1.0)],
    shake: [[T.face7, 0.7, 8], [T.girls7, 0.5, 7]],
  },
  { // 8 Bruch: Schwarz, völlige Stille (harte Stille per cfg.mute)
    dur: D[7], trans: 'cut', cap: [], capT: [],
    shots: [{ at: 0, z: [1, 1], svg: () => BLACK }],
    fx: () => '', sfx: [],
  },
  { // 9 Bruch: dieselbe Szene, minimal heller; La Llorona stürmt heran, Akh Ahmed: „Diese Heulsuse. Ich muss noch fünfzig Klimmzüge machen.“
    dur: D[8], trans: 'cut',
    cap: ['Diese *Heulsuse.*', 'Ich muss noch fünfzig Klimmzüge machen.'],
    capT: C[8],
    shots: [
      { at: 0, z: [1.04, 1.0], pan: [0, 0, 0, 0],
        svg: (lt, t) => { const r = ease.in(E(lt, 0.1, 3.4)); return river(lt, t, { flick: 0, fog: 0.3, lamps: 1.0, mid: '', llorona: { x: lerp(560, 560, r), y: lerp(1212, 1330, r), k: lerp(1.4, 2.5, r), raise: 1 },
          front: timB(lt, t, { rise: E(lt, 0, 0.5), guard: 1, target: [620, 1000] }) + NK.hero(lt, t, { bare: true, rise: E(lt, 0, 0.5), guard: 1, target: [540, 1000] }) }); } },
    ],
    fx: lt => NK.vignette(0.5) + wash('#cfe0ff', 0.4 * Math.exp(-lt * 9)) + wash('#9db6ff', 0.04),
    sfx: [['whoosh', 0, 0.35, 0.22], ['sparkle', 0.08, 0.1], ['wind', 0, D[8], 0.06], ['wail', 0.3, 3.4, 0.24, 1.3], ['riser', 1.0, 2.4, 0.2], ...hearts(hits(0.3, D[8] - 0.2, 0.5), 0.5, 0.9)],
    shake: [[0, 0.3, 6]],
  },
  { // 10 Tim holt die Glizzy hervor: „Zeit für die Glizzy.“
    dur: D[9], trans: 'cut',
    cap: ['Zeit für die *Glizzy.*'],
    capT: C[9],
    shots: [
      { at: 0, z: [1.0, 1.08], pan: [0, 0, 0, 0],
        svg: (lt, t) => PK.park(lt, t, { bar: false, bench: false, flick: 0, fog: 0.3, front: NK.tim(lt, t, { x: 520, y: 880, k: 1.5, mood: 'smirk', look: [20, 6], talk: lt > 0.2 && lt < 1.75 ? 0.3 + 0.3 * Math.abs(Math.sin(lt * 13)) : 0 }) +
          PK.glizzy(lerp(930, 780, sm(E(lt, T.rise10, 1.0))), lerp(1860, 1330, sm(E(lt, T.rise10, 1.0))), 1.5, lerp(30, -12, sm(E(lt, T.rise10, 1.0))), { water: 0.9, flip: false }) }) },
    ],
    fx: lt => NK.vignette(0.5) + wash('#cfe0ff', 0.1 * Math.exp(-lt * 6)),
    sfx: [['whoosh', T.rise10, 0.3, 0.3], ['clunk', 0.9, 0.3], ['sparkle', 0.95, 0.12], ['click', 1.3, 0.2]],
  },
  { // 11 30 Schuss in 2 s: Rückenansicht, dann Tim ganz ruhig im Gesicht (nonchalant), dann löst sie sich auf; der Erzähler sagt „Tim Gioh war komplett nonchalant.“
    dur: D[10], trans: 'cut',
    cap: ['Tim Gioh war komplett *nonchalant.*'],
    capT: C[10],
    shots: [
      { at: 0, z: [1.0, 1.06], pan: [0, 0, 0, 0],
        svg: (lt, t) => { const aim = E(lt, 0, 0.3), fromP = [532, 806];
          return river(lt, t, { flick: 0, fog: 0.25, llorona: { x: 540, y: 1330, k: 2.5 - 0.1 * E(lt, 0.3, 1.1), raise: 1, a: 1 },
            front: PK.jets(lt, T.fire11, T.fireEnd11 - T.fire11, 30, fromP, [540, 680], { spread: 105, arc: 24, life: 0.38, w: 22 }) +
              timB(lt, t, { R: aim, guard: 0.5, target: [600, 1000] }) + PK.glizzy(632, 985, 0.9, -112, { water: 0.8, flash: lt > T.fire11 ? 0.5 + 0.5 * Math.sin(lt * 90) : 0 }) +
              NK.hero(lt, t, { bare: true, x: 330, guard: 0.5, L: 0, R: 0, target: [540, 1040] }) }); } },
      { at: T.face11, z: [1.0, 1.1], pan: [0, 0, 0, 0],
        svg: (lt, t) => { const fl = 0.5 + 0.5 * Math.sin((lt + T.face11) * 90);
          return PK.park(lt, t, { bar: false, bench: false, flick: 0, fog: 0.2, front: NK.tim(lt, t, { x: 540, y: 1000, k: 1.7, mood: 'smirk', look: [24, 2], talk: 0 }) + `<rect width="1080" height="1920" fill="#bfe8ff" opacity="${(0.1 * fl).toFixed(3)}"/>` +
            hits(0, 1.2, 0.07).map((x, i) => `<circle cx="${(180 + 780 * ((i * 0.37) % 1)).toFixed(0)}" cy="${(700 + 560 * ((i * 0.61) % 1)).toFixed(0)}" r="${(5 + (i % 4) * 3)}" fill="#cfeaff" opacity="0.6"/>`).join('')}); } },
      { at: T.melt11, z: [1.0, 1.0], pan: [0, 0, 0, 0],
        svg: (lt, t) => river(lt, t, { flick: 0, fog: 0.3, llorona: { x: 540, y: 1330, k: 2.4, raise: 1, a: 1 - E(lt, 0, 0.9), sy: 1 - 0.85 * E(lt, 0, 0.9) },
          front: PK.puddle(lt, t, { x: 540, y: 1262, a: E(lt, 0.2, 1.1), k: 1.2 }) }) },
    ],
    fx: lt => NK.vignette(0.5) + counter(Math.min(30, Math.max(0, Math.round(30 * E(lt, T.fire11, T.fireEnd11)))), 30, 0, 'SCHUSS'),
    sfx: [['wind', 0, D[10], 0.05], ...hits(T.fire11, T.fireEnd11, (T.fireEnd11 - T.fire11) / 30).map(x => ['squirt', x, 0.18, 0.1]), ['jet', T.fire11, 0.25], ['wail', 0.3, 1.6, 0.3, 1.3], ['splash', T.melt11 + 0.1, 0.5], ['splash', T.melt11 + 0.45, 0.35], ['riser', 0.2, 1.6, 0.14]],
    shake: [[T.fire11, T.fireEnd11 - T.fire11, 2.5]],
  },
  { // 12 „Zwei Sekunden. Dreißig Schuss. Der Fluss war still.“ – Pfütze, ruhiges Wasser, beide stehen klein am Ufer
    dur: D[11], trans: 'cut',
    cap: ['Zwei Sekunden. *Dreißig* Schuss.', 'Der Fluss war *still.*'],
    capT: C[11],
    shots: [
      { at: 0, z: [1.0, 1.1], pan: [0, 0, 0, 0], svg: (lt, t) => wide(lt, t, { up: 0.04, turn: 0.2, flick: 0, fog: 0.2, mid: PK.puddle(lt, t, { x: 560, y: 1262, a: 1, k: 0.9 }) }) },
      { at: T.still12, z: [1.2, 1.35], pan: [-150, 10, -120, 0], svg: (lt, t) => river(lt, t, { flick: 0, fog: 0.15, front: PK.puddle(lt, t, { x: 540, y: 1262, a: 1, k: 1.1 }) }) },
    ],
    fx: lt => NK.vignette(0.45) + wash('#9db6ff', 0.03),
    sfx: [['crickets', 0.2, D[11] - 0.2, 0.05], ['wind', 0, D[11], 0.03], ['drip', 1.0, 0.18], ['drip', 2.4, 0.15], ['drip', 3.7, 0.15]],
  },
  { // 13 „Und Tim Gioh verkaufte La Llorona auf Vinted.“ – Handy mit Anzeige (ohne Logo) und La Llorona im Foto, VERKAUFT; Tim: „Kaum benutzt.“
    dur: D[12], trans: 'cut',
    cap: ['Und Tim Gioh verkaufte *La Llorona* auf *Vinted.*', '*Kaum* benutzt.'],
    capT: C[12],
    shots: [
      { at: 0, z: [1.0, 1.06], pan: [0, 0, 0, 0],
        svg: (lt, t) => PK.park(lt, t, { bar: false, bench: false, flick: 0, fog: 0.2, front: NK.tim(lt, t, { x: 330, y: 930, k: 1.35, mood: 'smirk', look: [20, 6], talk: 0 }) +
          PK.phone(lt, t, { x: 730, y: 930, k: 1.04, rot: -5, item: 'llorona', sold: E(lt, T.sold13, T.sold13 + 0.5) }) }) },
      { at: T.kaum13 - 0.05, z: [1.0, 1.08], pan: [0, 0, 0, 0],
        svg: (lt, t) => PK.park(lt, t, { bar: false, bench: false, flick: 0, fog: 0.2, front: NK.tim(lt, t, { x: 540, y: 1000, k: 1.7, mood: 'smirk', look: [0, 4], talk: 0.3 + 0.3 * Math.abs(Math.sin(lt * 13)) * (lt < 1.4 ? 1 : 0) }) }) },
    ],
    fx: lt => NK.vignette(0.45),
    sfx: [['click', 0.3, 0.2], ...hits(0.4, 2.2, 0.35).map(x => ['tick', x, 0.12]), ['stamp', T.sold13, 0.5], ['ding', T.sold13 + 0.1, 0.2], ['pop', T.kaum13 + 0.1, 0.1]],
    shake: [[T.sold13, 0.3, 5]],
  },
  { // 14 Akh Ahmed trainiert weiter, Zähler läuft auf 80 von 80, die Mädchen klatschen: „Egal was ist. Ihr müsst trainieren, oder euer Onkel hat ein Eierkopf.“
    dur: D[13], trans: 'cut',
    cap: ['Egal was ist.', 'Ihr müsst *trainieren,*', 'oder euer Onkel hat ein *Eierkopf.*'],
    capT: C[13],
    shots: [
      { at: 0, z: [1.0, 1.12], pan: [0, 0, 20, 10], svg: (lt, t) => wide(lt, t, { up: 0.5 - 0.5 * Math.cos(lt * 4.4), turn: 1, clap: E(lt, T.cnt14b - 0.4, T.cnt14b), hop: E(lt, T.cnt14b, T.cnt14b + 0.3) * 0.5, flick: 0, fog: 0.15 }) },
    ],
    fx: lt => NK.vignette(0.45) + counter(Math.min(80, 30 + Math.round(50 * E(lt, T.cnt14a, T.cnt14b))), 80, lt >= T.cnt14b && lt < T.cnt14b + 0.3 ? 1 - (lt - T.cnt14b) / 0.3 : 0),
    sfx: [['crickets', 0, D[13], 0.04], ...hits(0.3, T.cnt14b, 0.1).map(x => ['pop', x, 0.04]), ['ding', T.cnt14b, 0.16], ['sparkle', T.cnt14b, 0.12], ...hits(T.cnt14b, D[13] - 0.2, 0.16).map(x => ['pop', x, 0.1])],
  },
  { // 15 Teaser: beide gehen heim, Schnitt auf die Alpen, Schnee, Ketten rasseln (kein Name des nächsten Monsters)
    dur: D[14], trans: 'cut',
    cap: ['Doch weit weg, im Schnee der Alpen,', 'rasselten *Ketten.*'],
    capT: C[14],
    shots: [
      { at: 0, z: [1.0, 1.08], pan: [0, 0, 0, 0], svg: (lt, t) => PK.park(lt, t, { bar: false, bench: false, flick: 0, fog: 0.15, front: PK.walkers(lt, t, { u: E(lt, 0, T.alps15) }) }) },
      { at: T.alps15, z: [1.0, 1.25], pan: [0, 120, 0, -40], svg: (lt, t) => PK.alps(lt, t, { rattle: E(lt + T.alps15, T.chain15, T.chain15 + 0.4) * 1.3, eyes: E(lt + T.alps15, T.eyes15, T.eyes15 + 0.5) }) },
    ],
    fx: lt => NK.vignette(0.5),
    sfx: [['wind', 0, D[14], 0.06], ...steps(0.2, T.alps15, 0.32, 0.12, 0.08), ['riser', T.alps15 - 0.3, 1.6, 0.14], ...hits(T.chain15, D[14] - 0.3, 0.17).map((x, i) => ['clunk', x, 0.1 + 0.05 * (i % 3)]), ['stinger', T.eyes15, 0.9, 0.14]],
  },
  { // 16 Abspann: dunkle Alpen, zwei rote Augen, am Ende Schwarz: „Folge mir für Teil vier.“
    dur: D[15], trans: 'cut',
    cap: ['Folge mir für Teil *vier.*'],
    capT: C[15],
    shots: [
      { at: 0, z: [1.2, 1.3], pan: [0, -30, 0, -60], svg: (lt, t) => (lt > D[15] - 0.35 ? BLACK : PK.alps(lt + 6, t, { rattle: 0.6, eyes: 1 })) },
    ],
    fx: lt => NK.vignette(0.6),
    sfx: [['wind', 0, D[15] - 0.4, 0.06], ['stinger', 0.1, 1.2, 0.12]],
  },
];

histVideo({
  series: { label: 'HORROR-STORIES', part: 3 },
  rain: false, embers: false, noPill: true, captionStyle: 'toon', grade: 0.4,
  mix: { sfx: 1.37, vox: 0.8, music: 1.62, master: 0.95, duckMusic: 0.45, duckSfx: 0.64 },   // sfx 0,95 -> 1,37 und music 1,12 -> 1,62 (2026-12-15): das viel lautere Heulen (+6,7 dB) senkt über die Normierung sonst Musik und die anderen Effekte um 3,2 dB   // music 1,12 -> 1,97 (2026-12-15): das lautere Heulen senkt über die Normierung sonst Musik und Effekte um etwa 5 dB
  // Stimmen: Erzähler bis 40 s und im Teaser, Akh Ahmed und Tim je mit eigener Stimme; Szene 8 (Index 7) ist stumm und fest verankert (39,4 s), Szene 9 beginnt bei 40,0 s
  voice: {
    pause: [0.35, 0.8, 1.3, 1.3, 1.5, 1.0, 0.2, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    firstWord: { 0: 0.25, 1: 0.3, 2: 0.4, 3: 0.45, 4: 0.45, 5: 0.5, 6: 0.4, 8: 0.15, 9: 0.2, 10: 0.2, 11: 0.2, 12: 0.2, 13: 0.2, 14: 0.35, 15: 0.4 },
    anchors: { 7: 39.4 },
    tail: { 8: 0.6, 9: 0.5, 10: 0.5, 11: 0.5, 12: 0.5, 13: 0.5, 14: 0.4, 15: 0.3 },
  },
  mute: at => [[at(7), at(8)]],     // 0,6 s völlige Stille vor dem Bruch
  // Musik: leichte Salsa-Tanzmusik durchgehend (Wunsch des Nutzers), darunter ab dem Weinen finstere Jagdmusik (dread) mit Tuba und Geigen ein wenig im Hintergrund,
  // ab dem Bruch die Kampfmusik (anthem) mit Tuba und Geigen bis zum Auflösen von La Llorona, danach nur Salsa; im Teaser wieder dread mit Tuba und Geigen
  music(at) {
    const a = i => at(i), T1 = a(7), E0 = a(8), END = a(15) + D[15];
    const r = x => +(x - E0).toFixed(3), KO = a(10) + T.melt11 + 0.3, FIRE = a(10) + T.fire11;
    const W3 = a(2) + T.weep3, W5 = a(4) + T.appear5, LF = a(6) + T.face7, GI = a(6) + T.girls7, SH = a(6) + T.groupAt7;
    const SCW = [W3, a(3) + T.tim4, W5, a(5) + T.glide6, LF];
    const sc = (A, f) => A.map(([x, v]) => [x, +(v * f).toFixed(3)]);
    const TEAS = a(14), EY = a(14) + T.eyes15;
    return [
      // Salsa vor dem Bruch (192 bpm = doppelt so schnell wie dread, gleiches Raster), gedämpft, sobald das Weinen beginnt
      ['salsa', 0, T1 + 0.05, { bpm: 192, vol: 1.4,
        arc: [[0, 1], [W3 - 0.1, 1], [W3 + 0.6, 0.5], [a(3), 0.42], [W5, 0.36], [LF - 0.1, 0.3], [LF, 0.12], [T1 - 0.02, 0.12], [T1 + 0.05, 0]] }],
      // Salsa nach dem Bruch (140 bpm = Tempo der Kampfmusik): leise unter dem Kampf, danach wieder voll bis zum Teaser
      ['salsa', E0, a(14) - E0 + 0.6, { bpm: 140, vol: 1.3,
        arc: [[0, 0.3], [KO - E0 - 0.3, 0.32], [KO - E0 + 0.5, 0.7], [a(11) - E0, 1], [a(13) - E0, 1], [a(14) - E0 - 0.2, 0.9], [a(14) - E0 + 0.6, 0]] }],
      // finstere Jagdmusik ab dem Weinen
      ['dread', a(2), T1 - a(2) + 0.05, { bpm: 96,
        arc: [[0, 0.1], [W3 - a(2) - 0.05, 0.12], [W3 - a(2), 0.5], [a(3) - a(2), 0.45], [W5 - a(2), 0.7], [a(5) - a(2), 0.8], [LF - a(2), 1], [T1 - a(2) - 0.02, 1], [T1 - a(2) + 0.05, 0.1]],
        sync: [W3 - a(2), W5 - a(2), a(5) - a(2), LF - a(2), GI - a(2), SH - a(2)], hits: [[W3 - a(2), 0.5], [W5 - a(2), 0.6], [LF - a(2), 1], [GI - a(2), 0.8], [SH - a(2), 0.6]],
        gaps: [[W3 - a(2) - 0.05, W3 - a(2) + 0.1]], mix: {} }],
      // Tuba und Geigen im Hintergrund (Wunsch des Nutzers: ein bisschen hören)
      ['tuba', a(2), T1 - a(2) + 0.05, { bpm: 96, vol: 0.95, until: T1 + 0.05,
        arc: [[0, 0.2], [W3 - a(2), 0.8], [W5 - a(2), 0.85], [LF - a(2), 1], [T1 - a(2) - 0.02, 0.9], [T1 - a(2) + 0.05, 0]], sync: [W3 - a(2), W5 - a(2), a(5) - a(2), LF - a(2), SH - a(2)] }],
      ['violins', a(2), T1 - a(2) + 0.05, { bpm: 96, vol: 0.78, until: T1 + 0.05,
        arc: [[0, 0.2], [W3 - a(2), 0.8], [W5 - a(2), 0.85], [LF - a(2), 1], [T1 - a(2) - 0.02, 0.9], [T1 - a(2) + 0.05, 0]], sync: [W3 - a(2), W5 - a(2), a(5) - a(2), LF - a(2), SH - a(2)] }],
      // Kampfmusik „Anthem“ ab dem Bruch bis zum Auflösen von La Llorona (KO auf einem Taktanfang), warmer A-Dur-Akkord danach
      ['anthem', E0, KO + 2.4 - E0, { bpm: 140, vol: 0.9, hookBar: 2, ko: r(KO), lock: r(KO), hits: [[r(a(9)), 0.6], [r(FIRE), 0.8]], mix: {} }],
      ['tuba', E0, KO + 2.4 - E0, { mode: 'fight', bpm: 140, lock: r(KO), ko: r(KO), vol: 0.9 }],
      ['violins', E0, KO + 2.4 - E0, { mode: 'fight', bpm: 140, lock: r(KO), ko: r(KO), vol: 0.72 }],
      // Teaser: dread mit Tuba und Geigen unter der Salsa, bei den roten Augen am stärksten
      ['dread', TEAS, END - TEAS, { bpm: 96, arc: [[0, 0.3], [EY - TEAS - 0.1, 0.5], [EY - TEAS, 1], [END - TEAS, 1]], hits: [[EY - TEAS, 1]], mix: {} }],
      ['tuba', TEAS, END - TEAS, { bpm: 96, vol: 0.95, arc: [[0, 0.45], [EY - TEAS - 0.1, 0.7], [EY - TEAS, 1], [END - TEAS, 0.7]] }],
      ['violins', TEAS, END - TEAS, { bpm: 96, vol: 0.78, arc: [[0, 0.45], [EY - TEAS - 0.1, 0.7], [EY - TEAS, 1], [END - TEAS, 0.7]] }],
    ];
  },
  scenes: SCENES,
});
