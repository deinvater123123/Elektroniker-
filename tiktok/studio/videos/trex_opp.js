// =====================================================================
//  "Your opp is a T-Rex" – Story-Format (65 s, EN), Säule 2: SCIENCE & SPACE
//  Du (Gusto) + 4 Homies vs. T-Rex. Retro-Game-Look, Sommer-2007-Camcorder, Gen-Z-Slang.
//  Nutzt die Vorlage styles/opp.js (oppVideo). Anleitung für neue Gegner: vault/Opp-Vorlage.md
//  Fakten (im Video als Studien gekennzeichnet):
//   - Biss: 35.000–57.000 N, stärkster geschätzter Biss eines Landtiers (Bates & Falkingham 2012)
//   - Tempo: wohl nur Gehen, max. ~5 m/s ≈ 18 km/h ≈ 11 mph (Sellers et al. 2017)
//   - Wenden: eine Studie (Hutchinson et al. 2007) schätzt 1–2 s für 45°; umstritten (Snively et al. 2019)
//   - Größe: ~12 m (40 ft), ~8 t
// =====================================================================
oppVideo({
  opp: { name: 'T-REX', draw: trex, yard: { x: 880, y: 900, s: 0.6 } },
  hook: { cap: ["You and your four homies just got a brand new opp...", "...a *T-REX.*", "Can the squad actually *take him down?*"] },
  loadout: {
    cap: ["Summer 2007. Flip phones on 2%...", "...and the loadout is *mid:*", "two water guns, a foam blaster, and leftover fireworks."],
    stamp: 'JUL 05 2007  7:42 PM', tag: 'MID',
    items: [[() => waterGun(0, 0, 1.15, '#3A86FF'), 'WATER GUN x2'], [() => foamBlaster(0, 0, 1.0), 'FOAM BLASTER'],
      [() => rocket(0, -20, 1.2, 20) + rocket(40, -10, 1.2, 35), 'FIREWORKS'], [t => flipPhone(0, 0, 0.7, t), 'PHONE 2%']],
  },
  scout: {
    cap: ["Scouting report: forty feet long, eight tons.", "Bro is literally a *bus with teeth.*"],
    rows: [['LENGTH', '~12 M (40 FT)'], ['WEIGHT', '~8 TONS'], ['BITE', '???'], ['SPEED', '???']],
    measure: '~12 M / 40 FT', compare: bus, banner: 'BUS WITH TEETH',
  },
  round1: { cap: ["Round one: *water guns.*", "He didn't even blink.", "We're so *cooked.*"], hold: [() => waterGun(240, 150, 1.0, '#3A86FF'), () => waterGun(240, 150, 1.0, '#E84855')] },
  round2: { cap: ["Round two: *fireworks.*", "Big mistake.", "Now he's *mad,* and he's coming for y'all."] },
  fact1: {
    cap: ["Real talk: T-Rex had the *strongest bite* of any land animal ever estimated.", "Like an *elephant* pressing down on one tooth."],
    title: 'BITE FORCE', value: '35,000-57,000 N', source: 'Bates & Falkingham, 2012',
    cmp: () => `<path d="M 750 1200 L 810 1070 L 870 1200 Z" fill="#fff" stroke="${LN}" stroke-width="6" stroke-linejoin="round"/>` + elephant(810, 1010, 0.42),
  },
  fact2: {
    cap: ["So you *run.*", "Plot twist: one study says T-Rex *couldn't really run.*", "Max speed? Around *eleven miles an hour.*"],
    title: 'T-REX MAX SPEED', value: '~11 MPH', sub: '(~18 KM/H)', source: 'Sellers et al., 2017',
  },
  fact3: { cap: ["And one study says that big body *turned slow.*", "So the gang *zigzags*...", "...and bro gets *dizzy.*"], source: 'One study: Hutchinson et al., 2007' },
  win: { cap: ["He trips over the *barbecue grill*...", "...and starts eating the *burgers* instead.", "Opp defeated. *Massive W.*"] },
  outro: { cap: ["*W or L?* Comment below.", "*Follow* for more."] },
});
