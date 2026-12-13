// Erklärvideo für den Erklär-Kanal (Wunsch des Nutzers 2026-12-13): „Was passiert, wenn man 100 Tage lang 100 Liegestütze macht?“, 30 s, Story-Loop,
// Erzähler und Musik. Look nach drei Referenzvideos (Anime-Anatomie mit roten Muskelgruppen, Cartoon mit Anzeige-Balken und Quellenzeile, Plank-Video mit Tag-Zähler),
// nur als Stil-Vorbild: eigene weiße gesichtslose Figur in Schwarz mit roten Muskeln, drei Orte (Gym, NYC-Calisthenics-Park, Wohnzimmer), Bilder in assets/pushups/
// (fal-ai/nano-banana/edit, Skript fal_ref.sh). Einblendungen als SVG: Tag-Zähler, Wachstumskurve, Gewohnheits-Ring, Herz, Quellenzeile. KEINE Bildvibration.
// Quellen: Lally et al. 2009/2010 (66 Tage im Mittel), Yang et al. 2019 JAMA Netw Open (40 Liegestütze), Netzwerk-Metaanalyse 2021 (PubMed 33433148).
const E = (x, a, b) => clamp((x - a) / (b - a), 0, 1);
const sm = x => x * x * (3 - 2 * x);
const PV = 'pushups/';
const RED = '#e03a2b', CREAM = '#fff4e0', DARK = '#15110c';
const F = 'Montserrat';

// großer roter Tag-Zähler oben („TAG 1“) mit weißem Rand
const counter = (label, lt, t0 = 0.15) => {
  const k = sm(E(lt, t0, t0 + 0.3)); if (k <= 0) return '';
  return `<g transform="translate(540 1560) scale(${(0.8 + 0.2 * k + 0.08 * Math.sin(k * Math.PI)).toFixed(3)})" opacity="${k.toFixed(3)}">${txt(0, 0, label, { size: 150, family: F, weight: 900, fill: RED, stroke: '#fff', sw: 20 })}</g>`;
};
// kleine Überschrift über dem Zähler
const kicker = (s, lt, t0 = 0.1) => { const k = sm(E(lt, t0, t0 + 0.3)); return k <= 0 ? '' : txt(540, 250, s, { size: 54, family: F, weight: 800, fill: '#fff', sw: 12, op: k }); };

// Kasten mit Kurve: Wachstum steigt erst steil, dann flacher
const growthChart = (lt, mode) => {
  const k = sm(E(lt, 0.1, 0.5)); if (k <= 0) return '';
  const x0 = 520, y0 = 790, w = 440, h = 170, pts = [];
  const prog = E(lt, 0.4, mode === 'rise' ? 2.6 : 2.2);
  const fcur = u => mode === 'rise' ? 1 - Math.pow(1 - u, 1.6) * 1 : 0.62 + 0.18 * (1 - Math.pow(1 - u, 2));  // rise: 0..1, flat: 0,62..0,8
  const n = 40; for (let i = 0; i <= n; i++) { const u = i / n * prog; pts.push(`${(x0 + (i / n) * w * prog).toFixed(1)},${(y0 + h - fcur(u) * h).toFixed(1)}`); }
  return `<g opacity="${k.toFixed(3)}"><rect x="${x0 - 50}" y="${y0 - 100}" width="${w + 100}" height="${h + 190}" rx="26" fill="#fff" stroke="${DARK}" stroke-width="8" opacity="0.95"/>` +
    txt(x0 + w / 2, y0 - 55, tr('MUSCLE GROWTH', 'MUSKELWACHSTUM'), { size: 34, family: F, weight: 800, fill: DARK, sw: 0 }) +
    `<line x1="${x0}" y1="${y0 + h}" x2="${x0 + w}" y2="${y0 + h}" stroke="#bbb" stroke-width="5"/>` +
    `<polyline points="${pts.join(' ')}" fill="none" stroke="${RED}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>` +
    txt(x0 + w / 2, y0 + h + 48, mode === 'rise' ? tr('train close to failure', 'nah ans Limit gehen') : tr('same 100 every day', 'immer dieselben 100'), { size: 27, family: F, weight: 700, fill: '#555', sw: 0 }) + `</g>`;
};
// Ring: füllt sich bis Tag 66 (Gewohnheit)
const habitRing = lt => {
  const k = sm(E(lt, 0.1, 0.45)); if (k <= 0) return '';
  const u = sm(E(lt, 0.4, 2.8)), R = 115, C = 2 * Math.PI * R, day = Math.round(66 * u);
  return `<g transform="translate(800 820)" opacity="${k.toFixed(3)}"><circle r="${R + 30}" fill="#fff" opacity="0.94" stroke="${DARK}" stroke-width="8"/><circle r="${R}" fill="none" stroke="#e5dccb" stroke-width="20"/>` +
    `<circle r="${R}" fill="none" stroke="${RED}" stroke-width="20" stroke-linecap="round" stroke-dasharray="${(C * u).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90)"/>` +
    txt(0, -6, String(day), { size: 100, family: F, weight: 900, fill: DARK, sw: 0 }) + txt(0, 64, tr('DAYS', 'TAGE'), { size: 32, family: F, weight: 800, fill: '#555', sw: 0 }) + `</g>`;
};
// Herz, schlägt im Takt
const heart = (lt, cx, cy, s) => {
  const k = sm(E(lt, 0.1, 0.4)); if (k <= 0) return '';
  const beat = Math.pow(Math.max(0, Math.sin(lt * Math.PI * 2 / 0.8)), 4), sc = s * (1 + 0.16 * beat) * k;
  return `<g transform="translate(${cx} ${cy}) scale(${sc.toFixed(3)})"><path d="M 0 60 C -150 -30 -90 -120 0 -50 C 90 -120 150 -30 0 60 Z" fill="${RED}" stroke="#fff" stroke-width="14" stroke-linejoin="round"/></g>`;
};
const source = (s, lt, t0 = 0.5) => { const k = sm(E(lt, t0, t0 + 0.4)); return k <= 0 ? '' : txt(540, 1500, s, { size: 30, family: F, weight: 600, fill: '#fff', sw: 7, op: 0.9 * k }); };
// aufsteigende Funken (in Bildkoordinaten) auf der beanspruchten Muskelgruppe
const sparks = (lt, cx, cy) => { let o = ''; for (let i = 0; i < 26; i++) { const ph = ((lt * 0.9 + i * 0.137) % 1), sx = cx + Math.sin(i * 12.9) * 110, sy = cy - ph * 230 + Math.cos(i * 7.7) * 40; o += `<circle cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="${(3 + (i % 4) * 2.2).toFixed(1)}" fill="#ffb347" opacity="${(0.9 * (1 - ph)).toFixed(2)}"/>`; } return `<g>${o}</g>`; };

const SCENES = [
  { // 1 Hook (Gym): Einsatz
    dur: 3.5, trans: 'cut',
    cap: [tr('100 push-ups a day.', '100 Liegestütze am Tag.'), tr('*100 days.*', '*100 Tage.*')], capT: [0.2, 1.9],
    shots: [{ at: 0, img: PV + 'gym_push.jpg', z: [1.0, 1.1], pan: [0, 0, -20, 20] }],
    fx: lt => counter(tr('DAY 1', 'TAG 1'), lt), sfx: [['whoosh', 0.1, 0.5], ['thud', 0.4, 0.7]],
  },
  { // 2 Big Question + gepflanzte Zahl 40
    dur: 4.0, trans: 'cut',
    cap: [tr('10,000 reps. Strong or *broken?*', '10.000 Wiederholungen. Stark oder *kaputt?*'), tr('Remember one number: *40.*', 'Merk dir eine Zahl: *40.*')], capT: [0.2, 2.2],
    shots: [{ at: 0, img: PV + 'gym_face.jpg', z: [1.0, 1.1], pan: [0, 0, 0, -20] }],
    fx: lt => { const k = sm(E(lt, 2.4, 2.8)); return k <= 0 ? '' : `<g transform="translate(540 1540) scale(${(0.8 + 0.3 * k).toFixed(3)})" opacity="${k.toFixed(3)}">${txt(0, 0, '40', { size: 240, family: F, weight: 900, fill: '#f2b633', stroke: DARK, sw: 26 })}</g>`; },
    sfx: [['boom', 0.2, 0.5], ['ding', 2.5, 0.7]],
  },
  { // 3 Woche eins: Muskelkater
    dur: 4.0, trans: 'cut',
    cap: [tr('Week one: sore chest and triceps.', 'Woche eins: Muskelkater in Brust und Trizeps.')], capT: [0.2],
    shots: [{ at: 0, img: PV + 'gym_push.jpg', z: [1.25, 1.4], pan: [-120, 60, -150, 80],
      over: lt => sparks(lt, 690, 1050) }],
    fx: lt => counter(tr('DAY 7', 'TAG 7'), lt), sfx: [['thud', 0.3, 0.6], ['sizzle', 0.7, 0.35]],
  },
  { // 4 Muskeln wachsen auch mit leichter Last
    dur: 4.0, trans: 'cut',
    cap: [tr('Light reps still build muscle, if you train close to *failure.*', 'Auch leichte Wiederholungen bauen Muskeln, wenn du nah ans *Limit* gehst.')], capT: [0.2],
    shots: [{ at: 0, img: PV + 'park_push.jpg', z: [1.0, 1.08], pan: [0, 0, 20, 0] }, { at: 2.1, img: PV + 'park_flex.jpg', z: [1.0, 1.1], pan: [0, 0, 0, 0] }],
    fx: lt => growthChart(lt, 'rise'), sfx: [['pop', 0.2, 0.5], ['riser', 0.4, 0.3]],
  },
  { // 5 Head Fake: größte Änderung ist die Gewohnheit
    dur: 4.2, trans: 'cut',
    cap: [tr("Around day 66, the biggest change isn't your chest.", 'Um Tag 66 ist die größte Änderung nicht deine Brust,'), tr("It's your *habit.*", 'sondern deine *Gewohnheit.*')], capT: [0.2, 2.6],
    shots: [{ at: 0, img: PV + 'home_push.jpg', z: [1.0, 1.12], pan: [0, 0, -20, 10] }],
    fx: lt => habitRing(lt) + counter(tr('DAY 66', 'TAG 66'), lt), sfx: [['ticks', 0.3, 0.4], ['ding', 3.0, 0.7]],
  },
  { // 6 Gepflanzte Zahl kehrt zurück: Herzrisiko
    dur: 4.8, trans: 'cut',
    cap: [tr('And that *40?* Men who managed more than 40 had a far lower heart risk.', 'Und die *40?* Männer mit mehr als 40 hatten ein viel geringeres Herzrisiko.'), tr('Not proof, but a *signal.*', 'Kein Beweis, aber ein *Hinweis.*')], capT: [0.2, 3.1],
    shots: [{ at: 0, img: PV + 'home_stand.jpg', z: [1.12, 1.0], pan: [0, 0, 0, 0] }],
    fx: lt => heart(lt, 860, 800, 0.8) + source(tr('Yang et al., JAMA Netw Open 2019 (observational)', 'Yang et al., JAMA Netw Open 2019 (Beobachtungsstudie)'), lt),
    sfx: [['heart', 0.3, 0.7], ['heart', 1.1, 0.7], ['heart', 1.9, 0.7], ['heart', 2.7, 0.7], ['heart', 3.5, 0.7], ['heart', 4.3, 0.7], ['heart', 5.1, 0.6], ['heart', 5.9, 0.5]],
  },
  { // 7 Re-Hook + Aufforderung
    dur: 3.3, trans: 'cut',
    cap: [tr('Day 100: you showed up 100 times.', 'Tag 100: du bist 100 Mal erschienen.'), tr('And day 101? *Follow.*', 'Und Tag 101? *Folge mir.*')], capT: [0.2, 1.9],
    shots: [{ at: 0, img: PV + 'home_stand.jpg', z: [1.0, 1.2], pan: [0, 0, 0, -40] }],
    fx: lt => counter(tr('DAY 100', 'TAG 100'), lt), sfx: [['thud', 0.3, 0.7], ['sparkle', 1.0, 0.6]],
  },
];

histVideo({
  rain: false, embers: false, noPill: true, captionStyle: 'box', grade: 0, handheld: 0, vibrate: 0,
  voice: { pause: [0, 0, 0, 0, 0, 0, 0], firstWord: { 0: 0.2 } },
  music: at => [['groove', 0, at(7), { bpm: 112, intro: 1, hits: [[at(1, 2.5), 'ding', 0.7], [at(4, 3.0), 'ding', 0.7], [at(6, 1.0), 'sparkle', 0.8]] }]],
  mix: { sfx: 0.5, vox: 0, music: 0.5, master: 0.85, duckMusic: 0.35, voice: 0.75 },
  scenes: SCENES,
});
