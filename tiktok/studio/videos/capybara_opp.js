// =====================================================================
//  "Your opp: 17 capybaras" – Story-Format (~65 s, EN), Säule 2: SCIENCE & SPACE
//  Du (Gusto) + 4 Homies vs. eine Herde aus 17 Capybaras. Retro-Game-Look, Sommer-2007-Camcorder, Gen-Z-Slang + Memes.
//  Nutzt die Vorlage styles/opp.js (oppVideo), Zeichnung styles/capybara.js. Anleitung: vault/Opp-Vorlage.md
//  Fakten (im Video mit Quelle):
//   - Gewicht: erwachsene Tiere ca. 35-66 kg (bis ~145 lb), größtes lebendes Nagetier; 17 Tiere = bis ca. 1,1 t (Animal Diversity Web, Univ. of Michigan)
//   - Länge: ca. 1,1-1,3 m (~4 ft); Meerschweinchen-Verwandte (Familie Caviidae)
//   - Tempo: Zoo-Angaben ca. 35 km/h (22 mph), nur kurze Sprints, keine begutachtete Messung (Edinburgh Zoo, Sydney Zoo)
//   - Wasser: fliehen bei Gefahr ins Wasser, bis ca. 5 Minuten unter Wasser (Rainforest Alliance, San Diego Zoo)
//   KEIN Beißkraft-Wert: für Capybaras gibt es keine Messung (die "1.400 N" gehören zu einem ausgestorbenen Riesen-Nager).
//   Tierschutz: nur harmloses Spielzeug (Wasser, Schaum, Wasserballons, Melone), keine Feuerwerkskörper; Hinweis "No real capybaras were harmed".
// =====================================================================
oppVideo({
  opp: {
    name: '17 CAPYBARAS', draw: capyHerd, yard: { x: 800, y: 880, s: 0.6 }, roar: 'squeaks', step: 'patter',
    anchor: { mouth: [332, 1106], star9: [-417, 100] },
    shift: { 3: [0, -110] },
  },
  hp: [1, 0.99, 0.99], dmg: ['-0', '-1', '-0'],
  hook: { cap: ["You and your four homies just got a brand new opp...", "...*seventeen capybaras.*", "What happens if you fight them *all out, one hundred percent?*"] },
  loadout: {
    cap: ["Summer 2007. Flip phones on 2%...", "...and the loadout is *mid:*", "two water guns, a foam blaster, and *one watermelon.*"],
    stamp: 'AUG 12 2007  3:15 PM', tag: 'MID',
    items: [[() => waterGun(0, 0, 1.15, '#3A86FF'), 'WATER GUN x2'], [() => foamBlaster(0, 0, 1.0), 'FOAM BLASTER'],
      [() => watermelon(0, 5, 0.8), 'WATERMELON'], [t => flipPhone(0, 0, 0.7, t), 'PHONE 2%']],
  },
  scout: {
    cap: ["Scouting report: seventeen capybaras, each about *four feet long.*", "Bro is literally *a guinea pig the size of a big dog.*"],
    rows: [['COUNT', '17'], ['LENGTH', '~1.2 M (4 FT)'], ['WEIGHT', '???'], ['SPEED', '???']],
    measure: 'HERD OF 17', compare: guineaPig, banner: 'GUINEA PIG XXL',
  },
  round1: {
    cap: ["Round one: *water guns.*", "*Zero damage.* They're *moisturized.*", "We're so *cooked.*"],
    hold: [() => waterGun(240, 150, 1.0, '#3A86FF'), () => waterGun(240, 150, 1.0, '#E84855')],
    eye: lt => (lt > 2.05 && lt < 3.7 ? 'happy' : 'blank'),
    shot: (k, t) => waterArc(230, 1230, 620, 1050, k, t) + waterArc(380, 1230, 670, 1090, k, t + 0.2),
  },
  round2: {
    cap: ["Round two: *all out.* Foam darts and water balloons.", "Big mistake.", "Now the whole herd is *alarmed,* and they're coming for y'all."],
    mad: 'THEY MAD',
    shot: (lt, t) => {
      let s = '';
      for (const [x0, d, col, tx, ty] of [[560, 0, '#FF5C8A', 560, 1050], [700, 0.25, '#3A86FF', 690, 1010], [430, 0.5, '#FFE16B', 470, 1090]]) {
        const k = prog(lt, 0.5 + d, 0.5);
        if (k > 0 && k < 1) s += balloon(lerp(x0, tx, k), lerp(1130, ty, k) - Math.sin(k * Math.PI) * 160, 0.55, col);
        s += splat(tx, ty, prog(lt, 1.0 + d, 0.6), col);
      }
      for (const [d, ty] of [[0.1, 1100], [0.4, 1040], [0.7, 1070]]) {
        const k = prog(lt, 0.55 + d, 0.28);
        if (k > 0 && k < 1) s += foamDart(lerp(400, 600, k), lerp(1130, ty, k) - Math.sin(k * Math.PI) * 40, 0.7, -20 + 40 * k);
      }
      return s;
    },
    sfx: [['hit8', 0.05, 0.12], ['whoosh', 0.55, 0.3, 0.4], ['whoosh', 0.8, 0.3, 0.4], ['dart', 0.9, 0.35], ['dart', 1.2, 0.35], ['splash', 1.05, 0.5], ['splash', 1.3, 0.5], ['splash', 1.55, 0.5],
      ['hit8', 1.45, 0.1], ['vox', 2.25, 'gasp', 0.5], ['squeaks', 2.2, 1.6, 0.9], ['vox', 2.6, 'scream2', 0.4], ['patter', 3.6, 0.6], ['patter', 4.2, 0.6], ['patter', 4.8, 0.6], ['patter', 5.4, 0.6]],
  },
  fact1: {
    cap: ["Real talk: they're the *biggest rodents alive.*", "Up to *a hundred and forty-five pounds* each.", "Seventeen? *Up to a ton.*"], capT: [0.1, 2.2, 3.9],
    title: 'ADULT WEIGHT', value: '35-66 KG EACH', source: 'Animal Diversity Web, Univ. of Michigan',
    cmp: () => pixelText(810, 985, 'UP TO', { size: 26, fill: '#FFE16B', sw: 6 }) + tonWeight(810, 1120, 0.95),
    camera: lt => { const k = ease.inOut(prog(lt, 1.5, 0.8)); return { x: lerp(520, 600, k), y: lerp(1250, 1230, k), z: lerp(1.6, 1.2, k) }; },
  },
  fact2: {
    cap: ["So you *run.*", "Plot twist: capybaras are *fast.* Seriously fast.", "Zoos say *twenty-two miles an hour.*"],
    title: 'CAPYBARA TOP SPEED', value: '~22 MPH', sub: '(~35 KM/H, SHORT BURSTS)', source: 'Zoo estimate (Edinburgh Zoo), not measured',
    chase: lt => lerp(-380, 140, ease.inOut(prog(lt, 0.2, 4.8))), pace: 9,
    steps: Array.from({ length: 22 }, (_, i) => +(0.3 + i * 0.3).toFixed(2)),
  },
  fact3: { cap: ["Wait... they're *not chasing you.*", "Scared capybaras *run for the water.*", "They hold their breath *up to five minutes.*"], source: 'Rainforest Alliance' },
  win: {
    cap: ["So you roll out *the watermelon...*", "...and the whole herd *forgets the fight.*", "Opp *befriended.* Massive W."],
    label: 'OPP: BEFRIENDED',
    prop: () => melonPile(330, 1040, 0.8),
    food: (x, y, t) => melonSlice(x - 460, y + 228 + 6 * Math.sin(t * 12), 0.42, 10) + melonSlice(265, 1185, 0.4, -10) + melonSlice(415, 1190, 0.4, 8),
    sfx: [['patter', 0.3, 0.5], ['patter', 0.75, 0.5], ['crash', 1.35, 0.55], ['vox', 1.5, 'gasp', 0.4], ['chomp', 2.9, 0.4], ['chomp', 3.6, 0.4], ['chomp', 4.3, 0.4],
      ['vox', 3.0, 'mmm', 0.5], ['coin8', 3.0, 0.1], ['squeaks', 3.4, 1.2, 0.5], ['fanfare', 5.4, 0.09], ['vox', 5.6, 'woo', 0.45], ['vox', 6.1, 'ayy', 0.45], ['chomp', 6.8, 0.35]],
  },
  outro: { cap: ["*W or L?* Comment below.", "*Follow* for more."], food: t => melonSlice(350, 1100 + 6 * Math.sin(t * 12), 0.4, 12), note: 'Cartoon. No real capybaras were harmed.' },
  scenes: {
    // 8 – Zwischen-Twist: die Herde rennt gar nicht zu euch, sondern in den Teich (nur Augen und Nasen schauen heraus)
    8: (sc, H) => {
      const { squad, ORDER, LAB, HP, source } = H, lookR = {};
      ORDER.forEach(w => { lookR[w] = { look: [1, 0.2] }; });
      return {
        ...sc,
        sfx: [['vox', 0.2, 'gasp', 0.4], ...[0.3, 0.6, 0.9, 1.2, 1.5, 1.8, 2.1, 2.4, 2.7].map(x => ['patter', x, 0.45]), ['whoosh', 0.9, 0.3, 0.6], ['splash', 2.75, 0.7], ['splash', 3.0, 0.6], ['splash', 3.25, 0.5],
          ['vox', 3.0, 'woo', 0.35], ['bubbles', 3.6, 2.2, 0.16], ['hit8', 4.45, 0.1]],
        draw(lt, t) {
          const go = ease.inOut(prog(lt, 0, 3.1)), O = { x: lerp(-470, 800, go), y: 860 + 14 * prog(lt, 3.0, 0.8), s: 0.55, flip: true, t };
          let s = backyard(t) + capyPond(780, 1050, 400, 125, t);
          [0, 6, 12].forEach((first, r) => {
            s += capyHerd({ ...O, row: r, walk: lt < 3.2 ? t * 12 : 0, look: [-0.8, 0.1] });
            const a = capyAbs(O, first), wl = a.y - 150 * a.sc;
            s += capyWater(wl) + capyRipples(O, r, wl, t);
          });
          s += capySpray(540, 1110, prog(lt, 2.6, 0.8)) + capySpray(640, 1060, prog(lt, 2.85, 0.8), 100);
          return s + squad(t, { mood: lt < 3.4 ? 'shock' : 'happy', poses: lookR });
        },
        fx(lt) {
          return hpBar(170, 350, 740, LAB, HP[1], '#E84855', 0) + (lt > 2.8 && lt < 4.3 ? pixelBanner('FLEE TO WATER!', popIn(lt, 2.8, 0.3), '#FFE16B', 560, 60) : '') +
            (lt > 4.4 ? pixelBanner('HOLDS BREATH: ~5 MIN', popIn(lt, 4.4, 0.35), '#8FD8FF', 560, 50) : '') + source('Rainforest Alliance', prog(lt, 0.3, 0.4) * 0.9);
        },
      };
    },
  },
});
