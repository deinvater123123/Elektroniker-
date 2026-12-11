// „Wolf“ im Traum-Stil: tragisches Leben eines Wolfsjungen, Ort bewusst ohne Land, Blick ganz nah am Welpen (auktoriale 3.-Person-Erzählung)
// Stil D (flache dunkelblaue Farbfelder, Silhouetten, Mond), Herzfrequenz-Anzeige, Serifen-Untertitel. EN + DE.
// Quellen der zwei Fakten: Revier (DBBW; Mattisson et al. 2013), Straßenverkehr als Todesursache (Leibniz-IZW 2024; Sunde et al. 2021)
const WV = 'wolf_pup/';
const SRCL = (en, de) => lt => `<g opacity="${clamp(lt * 2) * 0.85}">${txt(540, 1500, tr(en, de), { size: 24, family: 'Montserrat', weight: 500, fill: '#fff', stroke: 'rgba(0,0,0,.7)', sw: 5 })}</g>`;
const FOLLOW = lt => {
  const k = clamp((lt - 1.2) * 3);
  return `<g opacity="${k}" transform="translate(0 ${(1 - k) * 30})">${card(290, 1440, 500, 100, '#fff', { rx: 50, shadow: 7, sw: 7 })}${txt(540, 1493, tr('Eye of the Animal', 'Auge des Tieres'), { size: 42, fill: INK, sw: 0 })}` +
    `${card(380, 1560, 320, 96, '#C23B2E', { rx: 48, shadow: 7, sw: 7 })}${txt(540, 1610, tr('+ FOLLOW', '+ FOLGEN'), { size: 46, fill: '#fff', stroke: INK, sw: 6 })}</g>`;
};
const HR = (a, b, en, de) => ({ bpm: [a, b], label: tr(en, de) });

const SCENES = [
  { // 0 – Hook: die Straße
    dur: 5.5,
    cap: tr(['*Two a.m.* Wet grass. His heart is *racing.*', 'Ahead of him: a road, *wide as a river.*'],
      ['*Zwei Uhr nachts.* Nasses Gras. Sein Herz *rast.*', 'Vor ihm: eine Straße, *breit wie ein Fluss.*']),
    capT: [0.1, 2.6],
    hud: HR(150, 182, 'PUP · FEAR', 'WELPE · ANGST'),
    shots: [{ at: 0, img: WV + '01_road.jpg', z: [1.0, 1.2], pan: [0, 0, 20, -20] }],
    sfx: [['truck', 0.5, 0.3, 3.2], ['boom', 1.9, 0.3], ['vox', 4.0, 'whimper', 0.22], ['pant', 3.2, 2.2, 0.08, 2.8]],
    shake: [[1.9, 0.6, 12]],
  },
  { // 1 – Lkw
    dur: 5.0,
    cap: tr(['A light. Then *a roar.*', 'Something *huge* tears past him. The wind presses him into the grass.'],
      ['Ein Licht. Dann ein *Donnern.*', 'Etwas *Riesiges* rast an ihm vorbei. Der Wind drückt ihn ins Gras.']),
    capT: [0.1, 1.8],
    hud: HR(182, 196, 'PUP · FEAR', 'WELPE · ANGST'),
    shots: [{ at: 0, img: WV + '02_truck.jpg', z: [1.0, 1.25], pan: [0, 0, -30, 30] }],
    sfx: [['truck', 0, 0.42, 3.4], ['boom', 0.9, 0.5], ['whoosh', 0.8, 0.6, 0.5], ['gasp', 0.95, 0.3]],
    shake: [[0.9, 0.9, 20]],
  },
  { // 2 – Mutter wartet
    dur: 5.0,
    cap: tr(['His mother stands completely still. She is *waiting.*', 'For what, he doesn\'t understand. *Not yet.*'],
      ['Seine Mutter steht ganz still. Sie *wartet.*', 'Worauf, versteht er nicht. *Noch nicht.*']),
    capT: [0.1, 2.6],
    hud: HR(170, 150, 'PUP · FEAR', 'WELPE · ANGST'),
    shots: [{ at: 0, img: WV + '03_mother.jpg', z: [1.02, 1.16], pan: [0, 10, 0, -20] }],
    sfx: [['whoosh', 0.6, 0.5, 0.18], ['whoosh', 1.5, 0.5, 0.2], ['whoosh', 2.4, 0.5, 0.22], ['thud', 3.0, 0.25], ['riser', 3.4, 1.4, 0.1]],
  },
  { // 3 – Überquerung
    dur: 5.5,
    cap: tr(['Then she *runs.* He runs after her.', 'Asphalt under his paws, *cold and hard.* They make it. *This time.*'],
      ['Dann *rennt* sie. Er rennt hinterher.', 'Asphalt unter den Pfoten, *kalt und hart.* Sie schaffen es. *Diesmal.*']),
    capT: [0.1, 2.5],
    hud: HR(190, 210, 'PUP · RUNNING', 'WELPE · RENNT'),
    shots: [{ at: 0, img: WV + '04_cross.jpg', z: [1.0, 1.3], pan: [0, 0, 0, 40] }],
    sfx: [['steps', 0.1, 3.2, 0.3, 0.16], ['pant', 0.2, 3.6, 0.16, 3.4], ['truck', 1.8, 0.4, 2.6], ['horn', 2.3, 0.55, 0.7], ['boom', 2.4, 0.35], ['vox', 4.6, 'whimper', 0.14]],
    shake: [[0.1, 3.0, 10], [2.3, 0.4, 16]],
  },
  { // 4 – Fakt 1: das große Revier
    dur: 5.5,
    cap: tr(['His territory is vast, often *hundreds of square kilometres.*', 'And *roads* cut through all of it.'],
      ['Sein Revier ist riesig, oft *Hunderte Quadratkilometer.*', 'Und überall schneiden *Straßen* hindurch.']),
    capT: [0.1, 3.0],
    shots: [{ at: 0, img: WV + '05_land.jpg', z: [1.0, 1.16], pan: [0, 0, 0, -20] }],
    sfx: [['wind', 0, 3, 0.1], ['howl', 0.4, 3.6, 0.38], ['vox', 4.0, 'whimper', 0.12]],
    fx: SRCL('Source: DBBW; Mattisson et al., 2013', 'Quelle: DBBW; Mattisson et al., 2013'),
  },
  { // 5 – Hunger
    dur: 5.8,
    cap: tr(['In the forest he smells a deer.', 'It hears him *first,* and it\'s gone. His stomach is *a stone.*'],
      ['Im Wald riecht er ein Reh.', 'Es hört ihn *zuerst* und ist weg. Sein Magen ist *ein Stein.*']),
    capT: [0.1, 2.3],
    hud: HR(120, 140, 'PUP · HUNGER', 'WELPE · HUNGER'),
    shots: [{ at: 0, img: WV + '06_deer.jpg', z: [1.0, 1.2], pan: [0, 0, 20, 0] }],
    sfx: [['wind', 0, 3, 0.1], ['step', 0.6, 0.18], ['step', 1.2, 0.18], ['crack', 1.7, 0.4], ['whoosh', 1.75, 0.3, 0.3], ['steps', 1.9, 1.2, 0.2, 0.09], ['vox', 4.5, 'whimper', 0.24]],
  },
  { // 6 – Witterung
    dur: 5.8,
    cap: tr(['His mother lifts her nose into the wind.', 'He smells it too: *smoke. Wool.* Meat that *can\'t run far.*'],
      ['Seine Mutter hebt die Nase in den Wind.', 'Er riecht es auch: *Rauch. Wolle.* Fleisch, das *nicht weit läuft.*']),
    capT: [0.1, 2.6],
    hud: HR(120, 135, 'PUP · SCENT', 'WELPE · WITTERUNG'),
    shots: [{ at: 0, img: WV + '07_scent.jpg', z: [1.0, 1.18], pan: [0, 0, -20, 0] }],
    sfx: [['wind', 0, 3, 0.07], ['vox', 2.2, 'bark', 0.1], ['tick', 3.9, 0.1], ['tick', 4.9, 0.1], ['riser', 3.2, 2.4, 0.13]],
  },
  { // 7 – Dorf
    dur: 4.5,
    cap: tr(['Between the trees: *lights.* Humans.', 'Her look tells him: *stay away.*'],
      ['Zwischen den Bäumen: *Lichter.* Menschen.', 'Ihr Blick sagt ihm: *Halt dich fern.*']),
    capT: [0.1, 2.3],
    hud: HR(110, 130, 'PUP · WATCHING', 'WELPE · BEOBACHTET'),
    shots: [{ at: 0, img: WV + '08_lights.jpg', z: [1.0, 1.2], pan: [0, 0, 0, -20] }],
    sfx: [['wind', 0, 3, 0.08], ['vox', 1.6, 'bark', 0.09], ['vox', 2.0, 'bark', 0.08], ['vox', 3.7, 'bark', 0.07]],
  },
  { // 8 – Weide
    dur: 6.5,
    cap: tr(['But *hunger* is louder.', 'The fence hums softly. Behind it: *wool, warmth, food.*', 'For him there is no *mine* and *yours.*'],
      ['Aber der *Hunger* ist lauter.', 'Der Zaun summt leise. Dahinter: *Wolle, Wärme, Futter.*', 'Für ihn gibt es kein *Mein* und *Dein.*']),
    capT: [0.1, 1.9, 4.2],
    hud: HR(130, 175, 'PUP · HUNTING', 'WELPE · JAGD'),
    shots: [{ at: 0, img: WV + '09_fence.jpg', z: [1.0, 1.3], pan: [0, 0, 0, 30] }],
    sfx: [['step', 0.4, 0.2], ['step', 1.1, 0.2], ['step', 1.8, 0.2], ['tick', 0.9, 0.16], ['tick', 2.0, 0.16], ['tick', 3.1, 0.16], ['tick', 4.2, 0.16], ['tick', 5.3, 0.16],
      ['pant', 2.4, 3.6, 0.1, 2.2], ['riser', 3.2, 3.2, 0.16], ['thud', 5.4, 0.3]],
  },
  { // 9 – Entdeckt
    dur: 4.5,
    cap: tr(['A shout. A dog. *A beam of light.*', 'He *runs,* and the forest *spins.*'],
      ['Ein Ruf. Ein Hund. *Ein Lichtstrahl.*', 'Er *rennt,* und der Wald *dreht sich.*']),
    capT: [0.1, 2.5],
    hud: HR(190, 215, 'PUP · FLEEING', 'WELPE · FLUCHT'),
    shots: [{ at: 0, img: WV + '10_flash.jpg', z: [1.0, 1.3], pan: [0, 0, 0, 40] }],
    sfx: [['click', 0.05, 0.4], ['vox', 0.1, 'bark', 0.55], ['vox', 0.45, 'bark', 0.5], ['vox', 0.85, 'bark', 0.45], ['gasp', 0.3, 0.3], ['whoosh', 0.3, 0.4, 0.5],
      ['steps', 0.7, 3.4, 0.34, 0.15], ['pant', 0.7, 3.6, 0.2, 3.8], ['crack', 1.3, 0.35], ['crack', 2.1, 0.3], ['vox', 2.0, 'bark', 0.3], ['vox', 2.8, 'bark', 0.22]],
    shake: [[0.1, 3.2, 14]],
  },
  { // 10 – Versteck, Wut der Menschen
    dur: 6.0,
    cap: tr(['By morning he lies *trembling* in the thicket.', 'Voices echo from the village. He doesn\'t understand them. Only their *anger.*'],
      ['Am Morgen liegt er *zitternd* im Dickicht.', 'Aus dem Dorf hallen Stimmen. Er versteht sie nicht, nur ihre *Wut.*']),
    capT: [0.1, 2.4],
    hud: HR(150, 100, 'PUP · HIDING', 'WELPE · VERSTECK'),
    shots: [{ at: 0, img: WV + '11_thicket.jpg', z: [1.0, 1.16], pan: [0, 0, 20, 0] }],
    sfx: [['pant', 0, 1.8, 0.1, 2.0], ['wind', 0.5, 3.5, 0.07], ['vox', 3.0, 'whimper', 0.2], ['howl', 3.9, 1.9, 0.22]],
  },
  { // 11 – Fakt 2: Straßenverkehr
    dur: 4.5,
    cap: tr(['In many regions, *traffic* is among', 'the *leading causes of death* for wolves.'],
      ['In vielen Regionen gehört der *Straßenverkehr*', 'zu den *häufigsten Todesursachen* von Wölfen.']),
    capT: [0.1, 1.9],
    shots: [{ at: 0, img: WV + '12_pack.jpg', z: [1.3, 1.0], pan: [0, 0, 0, 0] }],
    sfx: [['truck', 0.6, 0.35, 3.6], ['whoosh', 2.6, 0.5, 0.4], ['boom', 3.0, 0.6]],
    shake: [[3.0, 0.4, 14]],
    fx: SRCL('Source: Leibniz-IZW, 2024; Sunde et al., 2021', 'Quelle: Leibniz-IZW, 2024; Sunde et al., 2021'),
  },
  { // 12 – Ende: Scheinwerfer, dann Stille
    dur: tr(8.085, 7.926), cutAt: tr(7.0, 7.44),   // Zeiten nach der jeweiligen Stimme (Aufprall kurz nach dem letzten Wort „light“/„Licht“, danach Stille)
    cap: tr(['He is *two years old* now. The pack has *no room* left for him.', 'Ahead of him: another *road.* Another *light.*'],
      ['Er ist jetzt *zwei.* Das Rudel hat *keinen Platz* mehr für ihn.', 'Vor ihm: wieder eine *Straße.* Wieder *dieses Licht.*']),
    capT: tr([0.3, 3.86], [0.3, 3.81]),
    hud: HR(95, 175, 'WOLF · ALONE', 'WOLF · ALLEIN'),
    shots: [{ at: 0, img: WV + '13_alone.jpg', z: [1.0, 1.3], pan: [0, 0, 0, 0] }],
    sfx: [['step', 0.5, 0.2], ['step', 1.4, 0.2], ['step', 2.3, 0.2], ['step', 3.2, 0.2], ['truck', tr(4.0, 4.4), 0.5, 5.4, 2.9], ['riser', tr(3.8, 4.2), 3.1, 0.2], ['horn', tr(6.0, 6.44), 0.7, 1.0], ['skid', tr(6.1, 6.54), 0.35, 0.9]],
    shake: [[tr(5.8, 6.24), 1.2, 14]],
  },
  { // 13 – Abspann
    dur: 3.5,
    cap: tr(['Follow for more *wild stories.*'], ['Folge mir für mehr *wilde Geschichten.*']),
    capT: [0.2],
    shots: [{ at: 0, img: WV + '14_moon.jpg', z: [1.0, 1.1] }],
    sfx: [['howl', 0.2, 2.6, 0.3], ['sparkle', 1.4, 0.2]],
    fx: FOLLOW,
  },
];

histVideo({
  rain: false, embers: true, embersColor: '#CFE3FF', hudAlpha: 0.62, noPill: true, captionStyle: 'serif', grade: 0.34, handheld: 1.2,
  mix: { sfx: 1.15, vox: 0.95, music: 2.7, master: 0.95, duckMusic: 0.4, narrReverb: 0.45 },   // Musik +7 LU lauter und weniger abgesenkt, leichter Hall auf der Stimme (mystischer)
  voice: { pause: [0.12, 0.12, 0.12, 0.12, 0.12, 0.12, 0.12, 0.12, 0.12, 0.12, 0.12, 0.25, 1, 0], firstWord: { 0: 0.2 } },   // Zusatzpause nach jeder Szene (Luft für die Stimmung), nach der Fakten-Zeile etwas mehr, nach Szene 13 die Stille nach dem Aufprall
  music(at) {
    const T = at(SCENES.length), CUT = at(12, tr(7.0, 7.44)), M = [];
    // Bett: Regen, Drohnen, Wind laufen bis zum Aufprall, dann Stille
    M.push(['rain', 0, CUT, 0.05], ['drone', 0, CUT, 55, 0.09], ['drone', 0, CUT, 82.4, 0.04], ['pad', 0, CUT, [110, 130.8, 164.8], 0.03], ['wind', 0, 4, 0.05]);
    for (let x = 4; x < CUT - 3; x += 4) M.push(['wind', x, 4, 0.05]);
    // Herzschlag im Tempo der Anzeige
    SCENES.forEach((s, i) => {
      if (!s.hud) return;
      const end = s.cutAt || s.dur - 0.2;
      for (let lt = 0.1; lt < end;) {
        const bpm = lerp(s.hud.bpm[0], s.hud.bpm[1], lt / s.dur);
        M.push(['heart', at(i, lt), 0.3 + Math.min(0.35, (bpm - 60) / 300)]);
        lt += 60 / bpm;
      }
    });
    M.push(['pad', at(10), at(12) - at(10), [196, 246.9, 293.7], 0.05]);
    // nach der Stille: leiser Nachklang
    M.push(['pad', at(13), T - at(13), [146.8, 174.6, 220], 0.04], ['drone', at(13), T - at(13), 55, 0.05]);
    return M;
  },
  scenes: SCENES,
});
