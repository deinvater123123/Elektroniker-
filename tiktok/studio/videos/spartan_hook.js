// Probefolge „Spartaner, Käfigkämpfer, Mann um drei Uhr nachts“ – die ersten 15 Sekunden (Hook + Thermopylen)
const SP = 'hist_spartan_v2/';
histVideo({
  embers: true,
  mix: { sfx: 0.8, vox: 0.75, music: 1.3, master: 0.8 },
  music(at) {
    const M = [['drone', 0, 16, 55, 0.09], ['drone', 0, 16, 82.4, 0.04], ['pad', 0, 16, [110, 130.8, 164.8], 0.035], ['riser', at(0, 3.9), 1.0, 0.16]];
    for (let x = at(0, 2.8), b = 0; x < at(0, 5.0) - 0.3; x += 0.9, b++) M.push(['heart', x, 0.45]);
    for (let x = at(0, 5.0), b = 0; x < at(3) - 0.2; x += 0.75, b++) { M.push(['doum', x, b % 4 === 0 ? 0.26 : 0.16]); if (b % 2 === 1) M.push(['tek', x + 0.375, 0.05]); }
    return M;
  },
  scenes: [
    { // 1 – HOOK: drei Männer, ein Feind
      dur: 7.0,
      cap: ['A *Spartan.*', 'A *cage fighter.*', 'A man alone at *three in the morning.*', 'They all fight the *same enemy.*'],
      capT: [0.15, 1.45, 2.9, 5.0],
      shots: [
        { at: 0, img: SP + '1_spartan.jpg', z: [1.02, 1.12], pan: [0, 0, 0, -40] },
        { at: 1.3, img: SP + '2_fighter.jpg', dy: -70, z: [1.06, 1.18], pan: [0, 20, 0, -30] },
        { at: 2.8, img: SP + '3_man.jpg', z: [1.0, 1.14], pan: [0, 0, 0, -50] },
        { at: 5.0, tri: [{ img: SP + '1_spartan.jpg', cx: 420 }, { img: SP + '2_fighter.jpg', cx: 540, dy: -45 }, { img: SP + '3_man.jpg', cx: 640 }], label: ['THE SPARTAN', 'THE FIGHTER', 'THE MAN'], z: [1.0, 1.06] },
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
  ],
});
