// „Spartaner, Käfigkämpfer, Mann um drei Uhr nachts“ – ganzes Video (ca. 70 s), Englisch
// Quelle für die Fakten: Herodot, Historien, Buch 7 (Thermopylen: 300 Spartaner, Verbündete, drei Tage)
const SP = 'hist_spartan_v3/';
const SRC = lt => `<g opacity="${clamp(lt * 2) * 0.9}">${txt(540, 1690, 'Source: Herodotus, Histories, Book 7', { size: 28, fill: '#fff', stroke: INK, sw: 6 })}</g>`;
const FOLLOW = lt => {
  const k = clamp((lt - 1.4) * 3);
  return `<g opacity="${k}" transform="translate(0 ${(1 - k) * 30})">${card(290, 1560, 500, 100, '#fff', { rx: 50, shadow: 7, sw: 7 })}${txt(540, 1613, '@explanationbyme', { size: 42, fill: INK, sw: 0 })}` +
    `${card(380, 1690, 320, 96, '#B8742A', { rx: 48, shadow: 7, sw: 7 })}${txt(540, 1740, '+ FOLLOW', { size: 46, fill: '#fff', stroke: INK, sw: 6 })}</g>`;
};
histVideo({
  embers: true,
  mix: { sfx: 0.8, vox: 0.75, music: 1.3, master: 0.7 },
  music(at) {
    const T = at(12), M = [['drone', 0, T + 0.5, 55, 0.09], ['drone', 0, T + 0.5, 82.4, 0.04], ['pad', 0, T + 0.5, [110, 130.8, 164.8], 0.03], ['riser', at(0, 3.9), 1.0, 0.16]];
    const drums = (a, b, v = 1, step = 0.75) => { for (let x = a, i = 0; x < b - 0.2; x += step, i++) { M.push(['doum', x, (i % 4 === 0 ? 0.26 : 0.16) * v]); if (i % 2 === 1) M.push(['tek', x + step / 2, 0.05 * v]); } };
    const beat = (a, b, step, v) => { for (let x = a; x < b - 0.3; x += step) M.push(['heart', x, v]); };
    beat(at(0, 2.8), at(0, 5.0), 0.9, 0.45);
    drums(at(0, 5.0), at(5));                   // Spartaner: Kriegstrommeln
    beat(at(5), at(7), 0.62, 0.5);              // Kämpfer: schneller Herzschlag
    beat(at(7), at(8), 1.1, 0.35);              // Mann: langsam und einsam
    M.push(['pad', at(8), at(10) - at(8), [196, 246.9, 293.7], 0.05], ['riser', at(9, 1.8), 1.4, 0.18]);
    drums(at(9, 3.6), at(12), 0.9);             // Stärke: die Trommeln kehren zurück
    return M;
  },
  scenes: [
    { // 1 – HOOK
      dur: 7.0,
      cap: ['A *Spartan.*', 'A *cage fighter.*', 'A man alone at *three in the morning.*', 'They all fight the *same enemy.*'],
      capT: [0.15, 1.45, 2.9, 5.0],
      shots: [
        { at: 0, img: SP + '1_spartan.jpg', z: [1.02, 1.12], pan: [0, 0, 0, -40] },
        { at: 1.3, img: SP + '2_fighter.jpg', dy: -70, z: [1.06, 1.18], pan: [0, 20, 0, -30] },
        { at: 2.8, img: SP + '3_man.jpg', z: [1.0, 1.14], pan: [0, 0, 0, -50] },
        { at: 5.0, tri: [{ img: SP + '1_spartan.jpg', cx: 500 }, { img: SP + '2_fighter.jpg', cx: 540, dy: -45 }, { img: SP + '3_man.jpg', cx: 640 }], label: ['THE SPARTAN', 'THE FIGHTER', 'THE MAN'], z: [1.0, 1.06] },
      ],
      sfx: [['thud', 1.3, 0.5], ['thud', 2.8, 0.5], ['boom', 5.0, 0.7], ['whoosh', 1.2, 0.3], ['whoosh', 2.7, 0.3]],
      shake: [[1.3, 0.25, 10], [2.8, 0.25, 10], [5.0, 0.4, 16]],
    },
    { // 2 – Thermopylen
      dur: 4.6,
      cap: ['*Thermopylae.* A narrow pass.', 'Leonidas holds it against a *vast Persian army.*'],
      capT: [0.1, 1.9],
      shots: [{ at: 0, img: SP + '4_phalanx.jpg', z: [1.0, 1.16], pan: [0, 0, -30, 40] }],
      sfx: [['wind', 0, 4.6, 0.18], ['thud', 1.9, 0.4]],
    },
    { // 3 – Leonidas schickt die Verbündeten heim
      dur: 3.4,
      cap: ['He sends most of his allies home.', '*And he stays.*'],
      capT: [0.1, 2.2],
      shots: [{ at: 0, img: SP + '5_leonidas.jpg', z: [1.02, 1.14], pan: [0, 0, 20, -30] }],
      sfx: [['wind', 0, 3.4, 0.14], ['boom', 2.2, 0.6]],
      shake: [[2.2, 0.35, 12]],
    },
    { // 4 – drei Tage
      dur: 6.5,
      cap: ['Three hundred Spartans stay, with a few hundred allies.', 'The battle lasts *three days.*'],
      capT: [0.1, 3.3],
      shots: [{ at: 0, img: SP + '6_shieldwall.jpg', z: [1.0, 1.16], pan: [0, 0, 0, 30] }],
      sfx: [['thud', 0, 0.5], ['thud', 3.3, 0.5]],
      fx: SRC,
    },
    { // 5 – er bleibt
      dur: 4.5,
      cap: ['He could have left.', 'He chose to *stand.*'],
      capT: [0.1, 2.0],
      shots: [{ at: 0, img: SP + '1_spartan.jpg', z: [1.04, 1.18], pan: [0, 0, 0, -30] }],
      sfx: [['boom', 2.0, 0.6]],
      shake: [[2.0, 0.3, 10]],
    },
    { // 6 – der Kämpfer im Käfig
      dur: 6.5,
      cap: ['Now the cage.', 'The crowd is loud.', 'His heart is *louder.*'],
      capT: [0.1, 1.7, 3.9],
      shots: [{ at: 0, img: SP + '7_cage.jpg', z: [1.0, 1.16], pan: [0, 40, 0, -20] }],
      sfx: [['whoosh', 0, 0.3], ['thud', 3.9, 0.5]],
    },
    { // 7 – Training
      dur: 6.5,
      cap: ['But this fight was won long before tonight, in a thousand quiet mornings.', '*Discipline* is doing it when you don\'t want to.'],
      capT: [0.1, 3.7],
      shots: [{ at: 0, img: SP + '8_training.jpg', z: [1.0, 1.16], pan: [0, 0, 0, -20] }],
      sfx: [['thud', 0.5, 0.3], ['thud', 1.4, 0.3], ['thud', 2.3, 0.3], ['thud', 3.7, 0.5]],
    },
    { // 8 – drei Uhr nachts: die Gedanken
      dur: 7.0,
      cap: ['Three in the morning. No crowd. Nobody watching.', 'Just his own thoughts, telling him he is *weak.*'],
      capT: [0.1, 3.4],
      shots: [
        { at: 0, img: SP + '3_man.jpg', z: [1.0, 1.12], pan: [0, 0, 0, -30] },
        { at: 3.4, img: SP + '9_thoughts.jpg', z: [1.02, 1.16], pan: [0, 0, 0, 30] },
      ],
      sfx: [['wind', 0, 7.0, 0.12], ['boom', 3.4, 0.4]],
    },
    { // 9 – er geht nach innen
      dur: 6.5,
      cap: ['So he goes *inward.*', 'He sits with the fear.', 'And remembers who he *really is.*'],
      capT: [0.1, 1.7, 3.3],
      shots: [
        { at: 0, img: SP + '10_inward.jpg', z: [1.0, 1.14] },
        { at: 3.2, img: SP + '11_shadow.jpg', z: [1.0, 1.14], pan: [0, 0, 0, -30] },
      ],
      sfx: [['whoosh', 3.1, 0.3], ['sparkle', 3.3, 0.2]],
    },
    { // 10 – aus Stärke gemacht
      dur: 5.5,
      cap: ['Built from every hard day he already survived.', 'He was never weak.', 'He is *made of strength.*'],
      capT: [0.1, 2.3, 3.6],
      trans: 'flash', transColor: '#E0B25A',
      shots: [{ at: 0, img: SP + '12_stand.jpg', z: [1.0, 1.15], pan: [0, 0, 0, -30] }],
      sfx: [['riser', 0.5, 1.8, 0.2], ['boom', 3.6, 0.45]],
      shake: [[3.6, 0.4, 14]],
    },
    { // 11 – Lektion
      dur: 6.5,
      cap: ['Three men. Three different fears.', 'Courage isn\'t having no fear. It\'s *staying anyway.*'],
      capT: [0.1, 2.3],
      shots: [{ at: 0, tri: [{ img: SP + '1_spartan.jpg', cx: 500 }, { img: SP + '2_fighter.jpg', cx: 540, dy: -45 }, { img: SP + '12_stand.jpg', cx: 620 }], label: ['THE SPARTAN', 'THE FIGHTER', 'THE MAN'], z: [1.0, 1.06] }],
      sfx: [['boom', 0, 0.5], ['thud', 2.3, 0.5]],
    },
    { // 12 – Aufforderung
      dur: 5.0,
      cap: ['If you want to learn about the *greatest men* in history, *follow.*'],
      capT: [0.2],
      shots: [{ at: 0, img: SP + '13_silhouette.jpg', z: [1.0, 1.12] }],
      sfx: [['wind', 0, 5.0, 0.12], ['sparkle', 1.4, 0.2]],
      fx: FOLLOW,
    },
  ],
});
