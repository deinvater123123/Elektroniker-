// „Ego-Kampf“: Spartaner (3. Person), Käfigkämpfer und Mann um drei Uhr nachts (Ich-Form, Ego-Perspektive)
// Look wie die Referenz „Simulation Universe“: dunkles Blaugrün, 3D-Optik, Herzfrequenz-Anzeige, Serifen-Untertitel mit roten Schlüsselwörtern
// Englisch + Deutsch (tr(en, de)). Quelle der Fakten: Herodot, Historien, Buch 7 (300 Spartaner, Verbündete, drei Tage)
const EG = 'ego_v1/';
const SRC = lt => `<g opacity="${clamp(lt * 2) * 0.85}">${txt(540, 1500, tr('Source: Herodotus, Histories, Book 7', 'Quelle: Herodot, Historien, Buch 7'), { size: 24, family: 'Montserrat', weight: 500, fill: '#fff', stroke: 'rgba(0,0,0,0.6)', sw: 6, ls: 2 })}</g>`;
const FOLLOW = lt => {
  const k = clamp((lt - 1.2) * 3);
  return `<g opacity="${k}" transform="translate(0 ${(1 - k) * 30})">${card(290, 1440, 500, 100, '#fff', { rx: 50, shadow: 7, sw: 7 })}${txt(540, 1493, '@explanationbyme', { size: 42, fill: INK, sw: 0 })}` +
    `${card(380, 1560, 320, 96, '#C23B2E', { rx: 48, shadow: 7, sw: 7 })}${txt(540, 1610, tr('+ FOLLOW', '+ FOLGEN'), { size: 46, fill: '#fff', stroke: INK, sw: 6 })}</g>`;
};
const TRI = [{ img: EG + '01_spartan.jpg', cx: 540 }, { img: EG + '02_fighter.jpg', cx: 540 }, { img: EG + '03_man.jpg', cx: 600, dy: -60 }];
const TRI_LABEL = tr(['THE SPARTAN', 'THE FIGHTER', 'THE MAN'], ['DER SPARTANER', 'DER KÄMPFER', 'DER MANN']);
const HR = (a, b, en, de) => ({ bpm: [a, b], label: tr(en, de) });

const SCENES = [
  { // 0 – HOOK
    dur: 5.4,
    cap: tr(['A *Spartan.*', 'A *cage fighter.*', 'A man alone at *three in the morning.*', 'They all fight the *same enemy.*'],
      ['Ein *Spartaner.*', 'Ein *Käfigkämpfer.*', 'Ein Mann allein, *drei Uhr nachts.*', 'Alle kämpfen gegen *denselben Feind.*']),
    capT: [0.1, 1.05, 2.2, 3.8],
    shots: [
      { at: 0, img: EG + '01_spartan.jpg', z: [1.02, 1.12], pan: [0, 0, 0, -30] },
      { at: 1.0, img: EG + '02_fighter.jpg', z: [1.04, 1.16], pan: [0, 10, 0, -30] },
      { at: 2.1, img: EG + '03_man.jpg', dy: -40, z: [1.0, 1.14], pan: [0, 0, 0, -40] },
      { at: 3.7, tri: TRI, label: TRI_LABEL, z: [1.0, 1.06] },
    ],
    sfx: [['thud', 1.0, 0.5], ['thud', 2.1, 0.5], ['boom', 3.7, 0.7], ['whoosh', 0.9, 0.3], ['whoosh', 2.0, 0.3]],
    shake: [[1.0, 0.25, 10], [2.1, 0.25, 10], [3.7, 0.4, 16]],
  },
  { // 1 – Thermopylen
    dur: 4.0,
    cap: tr(['*Thermopylae.* A narrow pass.', 'Leonidas holds it against a *vast Persian army.*'],
      ['*Thermopylen.* Ein enger Pass.', 'Leonidas hält ihn gegen ein *riesiges Perserheer.*']),
    capT: [0.1, 1.5],
    shots: [{ at: 0, img: EG + '04_pass.jpg', z: [1.0, 1.16], pan: [0, 0, -20, 50] }],
    sfx: [['thud', 1.5, 0.4]],
  },
  { // 2 – Leonidas schickt die Verbündeten heim
    dur: 3.0,
    cap: tr(['He sends most of his allies home.', '*And he stays.*'], ['Er schickt die meisten Verbündeten heim.', '*Und er bleibt.*']),
    capT: [0.1, 1.9],
    shots: [{ at: 0, img: EG + '05_leonidas.jpg', z: [1.02, 1.14], pan: [0, 0, 20, -30] }],
    sfx: [['boom', 1.9, 0.6]],
    shake: [[1.9, 0.35, 12]],
  },
  { // 3 – drei Tage
    dur: 4.2,
    cap: tr(['Three hundred Spartans and their allies hold for *three days.*'], ['Dreihundert Spartaner und ihre Verbündeten halten *drei Tage* durch.']),
    capT: [0.1],
    shots: [{ at: 0, img: EG + '06_shieldwall.jpg', z: [1.0, 1.16], pan: [0, 0, 0, 30] }],
    sfx: [['thud', 0.1, 0.5], ['thud', 2.0, 0.4]],
    fx: SRC,
  },
  { // 4 – Auftritt im Käfig (Ego-Perspektive)
    dur: 5.4,
    cap: tr(['Now I\'m in the cage. *Same fear.*', 'The crowd is loud.', 'My heart is *louder.*'],
      ['Jetzt bin ich im Käfig. *Dieselbe Angst.*', 'Die Menge tobt.', 'Mein Herz ist *lauter.*']),
    capT: [0.1, 2.0, 3.4],
    hud: HR(102, 122, 'WALK-OUT', 'AUFTRITT'),
    shots: [{ at: 0, img: EG + '07_walkout.jpg', z: [1.0, 1.2], pan: [0, 30, 0, -20] }],
    sfx: [['whoosh', 0, 0.25]],
  },
  { // 5 – er geht auf mich los
    dur: 3.0,
    cap: tr(['He comes *straight at me.*'], ['Er geht *direkt auf mich los.*']),
    capT: [0.1],
    hud: HR(126, 142, 'ROUND ONE', 'RUNDE EINS'),
    shots: [{ at: 0, img: EG + '08_charge.jpg', z: [1.0, 1.32], pan: [0, 0, 0, 40] }],
    sfx: [['whoosh', 0.3, 0.4], ['thud', 2.4, 0.4]],
    shake: [[2.3, 0.4, 12]],
  },
  { // 6 – Treffer
    dur: 3.0,
    cap: tr(['One hit. My *ears ring.*'], ['Ein Treffer. Mir *dröhnen die Ohren.*']),
    capT: [0.5],
    hud: HR(146, 172, 'IMPACT', 'TREFFER'),
    trans: 'flash', transColor: '#fff',
    shots: [{ at: 0, img: EG + '09_hit.jpg', z: [1.3, 1.0], pan: [0, -20, 0, 10] }],
    sfx: [['thud', 0.05, 0.9], ['boom', 0.05, 0.6], ['whoosh', 0.02, 0.3]],
    shake: [[0.05, 0.7, 26]],
  },
  { // 7 – Runde drei, erschöpft (am Boden, Ego)
    dur: 4.6,
    cap: tr(['Round three. I\'m *exhausted.*', 'Every part of me wants to *quit.*'], ['Runde drei. Ich bin *erschöpft.*', 'Alles in mir will *aufgeben.*']),
    capT: [0.1, 2.4],
    hud: HR(170, 176, 'ROUND THREE', 'RUNDE DREI'),
    shots: [{ at: 0, img: EG + '10_knee.jpg', z: [1.0, 1.14], pan: [0, 0, 0, 50] }],
    sfx: [['gasp', 0.2, 0.5], ['thud', 2.4, 0.5]],
  },
  { // 8 – tausend stille Morgen
    dur: 6.0,
    cap: tr(['But I won this fight long before tonight, in a thousand quiet mornings.', '*Discipline* is doing it when you don\'t want to.'],
      ['Doch diesen Kampf habe ich lange vorher gewonnen, in tausend stillen Morgen.', '*Disziplin* heißt: es tun, wenn du keine Lust hast.']),
    capT: [0.1, 3.4],
    hud: HR(76, 70, 'A THOUSAND MORNINGS', 'TAUSEND MORGEN'),
    shots: [{ at: 0, img: EG + '11_bag.jpg', z: [1.0, 1.14], pan: [0, 0, 0, -20] }],
    sfx: [['thud', 0.4, 0.35], ['thud', 1.2, 0.35], ['thud', 2.0, 0.35], ['thud', 2.8, 0.35], ['thud', 3.4, 0.5]],
    shake: [[0.4, 0.15, 6], [1.2, 0.15, 6], [2.0, 0.15, 6], [2.8, 0.15, 6]],
  },
  { // 9 – ich stehe auf
    dur: 3.8,
    cap: tr(['I get up.', 'And I *stay in the fight.*'], ['Ich stehe auf.', 'Und ich *bleibe im Kampf.*']),
    capT: [0.1, 1.5],
    hud: HR(148, 164, 'STILL IN THE FIGHT', 'NOCH IM KAMPF'),
    shots: [{ at: 0, img: EG + '12_rise.jpg', z: [1.14, 1.0], pan: [0, 70, 0, -30] }],
    sfx: [['gasp', 0.1, 0.4], ['boom', 1.5, 0.5]],
    shake: [[1.5, 0.3, 10]],
  },
  { // 10 – drei Uhr nachts
    dur: 5.4,
    cap: tr(['Three in the morning. No crowd. Nobody watching.', 'Just my own thoughts, telling me I\'m *weak.*'],
      ['Drei Uhr nachts. Keine Menge. Niemand sieht zu.', 'Nur meine Gedanken, die mir sagen, ich sei *schwach.*']),
    capT: [0.1, 2.7],
    hud: HR(88, 94, '3:00 A.M.', '3:00 UHR'),
    shots: [{ at: 0, img: EG + '13_bed.jpg', z: [1.0, 1.14], pan: [0, 0, 0, -30] }],
    sfx: [['boom', 2.7, 0.35]],
  },
  { // 11 – nach innen
    dur: 5.4,
    cap: tr(['So I go *inward.*', 'I sit with the fear.', 'And remember who I *really am.*'],
      ['Also gehe ich *nach innen.*', 'Ich stelle mich der Angst.', 'Und erinnere mich, wer ich *wirklich bin.*']),
    capT: [0.1, 1.6, 3.2],
    hud: HR(94, 64, 'GOING INWARD', 'NACH INNEN'),
    shots: [{ at: 0, img: EG + '14_chest.jpg', z: [1.0, 1.25], pan: [0, 0, 0, -70] }],
    sfx: [['sparkle', 3.2, 0.2]],
  },
  { // 12 – aus Stärke gemacht
    dur: 5.0,
    cap: tr(['Built from every hard day I already survived.', 'I was never weak.', 'I am *made of strength.*'],
      ['Geformt aus jedem harten Tag, den ich überlebt habe.', 'Ich war nie schwach.', 'Ich bin *aus Stärke gemacht.*']),
    capT: [0.1, 2.0, 3.1],
    hud: HR(62, 58, 'MADE OF STRENGTH', 'AUS STÄRKE GEMACHT'),
    trans: 'flash', transColor: '#E0B25A',
    shots: [{ at: 0, img: EG + '14_chest.jpg', z: [1.25, 1.5], pan: [0, -70, 0, -150] }],
    sfx: [['riser', 0.2, 1.8, 0.2], ['boom', 3.1, 0.5]],
    shake: [[3.1, 0.4, 12]],
  },
  { // 13 – Lektion
    dur: 5.5,
    cap: tr(['Three men. Three different fears.', 'Courage isn\'t having no fear. It\'s *staying anyway.*'],
      ['Drei Männer. Drei verschiedene Ängste.', 'Mut heißt nicht, keine Angst zu haben. Mut heißt, *trotzdem zu bleiben.*']),
    capT: [0.1, 2.1],
    shots: [{ at: 0, tri: TRI, label: TRI_LABEL, z: [1.0, 1.06] }],
    sfx: [['boom', 0, 0.5], ['thud', 2.1, 0.5]],
  },
  { // 14 – Aufforderung
    dur: 4.5,
    cap: tr(['If you want to learn about the *greatest men* in history, *follow.*'], ['Wenn du von den *größten Männern* der Geschichte lernen willst, *folge mir.*']),
    capT: [0.2],
    shots: [{ at: 0, img: EG + '15_silhouette.jpg', z: [1.0, 1.12] }],
    sfx: [['sparkle', 1.2, 0.2]],
    fx: FOLLOW,
  },
];

histVideo({
  rain: true, noPill: true, captionStyle: 'serif', grade: 0.42, handheld: 1.5,
  mix: { sfx: 0.8, vox: 0.75, music: 1.3, master: 0.7 },
  music(at) {
    const T = at(SCENES.length), M = [['drone', 0, T + 0.5, 55, 0.09], ['drone', 0, T + 0.5, 82.4, 0.04], ['pad', 0, T + 0.5, [110, 130.8, 164.8], 0.03], ['wind', 0, T + 0.5, 0.07]];
    // Kriegstrommeln nur im Spartaner-Teil
    for (let x = at(0, 3.7), i = 0; x < at(4) - 0.2; x += 0.75, i++) { M.push(['doum', x, i % 4 === 0 ? 0.26 : 0.16]); if (i % 2 === 1) M.push(['tek', x + 0.375, 0.05]); }
    M.push(['riser', at(0, 2.6), 1.0, 0.16]);
    // Herzschlag im Tempo der Anzeige (BPM) in allen Szenen mit Herzfrequenz
    SCENES.forEach((s, i) => {
      if (!s.hud) return;
      for (let lt = 0.1; lt < s.dur - 0.2;) {
        const bpm = lerp(s.hud.bpm[0], s.hud.bpm[1], lt / s.dur);
        M.push(['heart', at(i, lt), 0.3 + Math.min(0.35, (bpm - 60) / 300)]);
        lt += 60 / bpm;
      }
    });
    M.push(['pad', at(10), at(13) - at(10), [196, 246.9, 293.7], 0.05]);
    for (let x = at(13), i = 0; x < at(14) - 0.2; x += 0.75, i++) M.push(['doum', x, i % 4 === 0 ? 0.24 : 0.14]);
    return M;
  },
  scenes: SCENES,
});
