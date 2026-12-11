// „Katze“ im Traum-Stil (kalter Albtraum): die Tierheimkatze, die jeder übersieht. Auktorial, ganz nah an der Katze, Ende offen und hoffnungsvoll.
// Bilder: assets/cat_shelter/ (flux/dev, grün-schwarz, flackerndes Neonlicht). Kein Erzähler eingebaut (Stimme folgt über ElevenLabs).
// Quelle der Faktzeile: Kry & Casey, 2007, Animal Welfare 16 (Versteckmöglichkeit senkt Stress bei Tierheimkatzen; später u. a. RCT in PLoS ONE 2019)
const CV = 'cat_shelter/';
const SRCL = (en, de) => lt => `<g opacity="${clamp(lt * 2) * 0.85}">${txt(540, 1500, tr(en, de), { size: 24, family: 'Montserrat', weight: 500, fill: '#fff', stroke: 'rgba(0,0,0,.7)', sw: 5 })}</g>`;
const FOLLOW = lt => {
  const k = clamp((lt - 1.2) * 3);
  return `<g opacity="${k}" transform="translate(0 ${(1 - k) * 30})">${card(290, 1440, 500, 100, '#fff', { rx: 50, shadow: 7, sw: 7 })}${txt(540, 1493, tr('Eye of the Animal', 'Auge des Tieres'), { size: 42, fill: INK, sw: 0 })}` +
    `${card(380, 1560, 320, 96, '#C23B2E', { rx: 48, shadow: 7, sw: 7 })}${txt(540, 1610, tr('+ FOLLOW', '+ FOLGEN'), { size: 46, fill: '#fff', stroke: INK, sw: 6 })}</g>`;
};
const HR = (a, b, en, de) => ({ bpm: [a, b], label: tr(en, de) });

const SCENES = [
  { // 0 – Hook: Nacht im Tierheim
    dur: 5.5,
    cap: tr(['*Night* in the shelter. The lights *buzz.*', 'Her heart is *racing.*'],
      ['*Nacht* im Tierheim. Das Licht *summt.*', 'Ihr Herz *rast.*']),
    capT: [0.1, 2.8],
    hud: HR(110, 150, 'CAT · FEAR', 'KATZE · ANGST'),
    shots: [{ at: 0, img: CV + '14_hook.jpg', z: [1.3, 1.4], pan: [0, 230, 0, 230] }, { at: 2.1, img: CV + '01_cage.jpg', z: [1.05, 1.22], pan: [0, 0, 0, -20] }],
    sfx: [['buzz', 0, 5.5, 0.16], ['clunk', 1.4, 0.2], ['tick', 2.6, 0.12], ['tick', 3.9, 0.1], ['vox', 4.2, 'whimper', 0.14]],
  },
  { // 1 – Käfig an Käfig
    dur: 4.5,
    cap: tr(['Cage after cage. Every day, people *walk past.*'], ['Käfig an Käfig. Jeden Tag gehen Menschen *vorbei.*']),
    capT: [0.2],
    hud: HR(150, 140, 'CAT · FEAR', 'KATZE · ANGST'),
    shots: [{ at: 0, img: CV + '02_corridor.jpg', z: [1.0, 1.28], pan: [0, 0, 0, 0] }],
    sfx: [['buzz', 0, 4.5, 0.15], ['step', 0.5, 0.2], ['step', 1.3, 0.2], ['step', 2.1, 0.2], ['step', 2.9, 0.2], ['clunk', 3.2, 0.12], ['whoosh', 3.4, 0.6, 0.2]],
  },
  { // 2 – Menschen zeigen auf die Kätzchen
    dur: 5.0,
    cap: tr(['They look. They smile. They point at the *kittens.*'], ['Sie schauen. Sie lächeln. Sie zeigen auf die *Kätzchen.*']),
    capT: [0.2],
    hud: HR(140, 170, 'CAT · UNSEEN', 'KATZE · UNGESEHEN'),
    shots: [{ at: 0, img: CV + '03_legs.jpg', z: [1.0, 1.22], pan: [0, 20, 0, -20] }],
    sfx: [['buzz', 0, 5, 0.14], ['step', 0.4, 0.3], ['step', 1.2, 0.3], ['whoosh', 2.0, 0.7, 0.3], ['thud', 3.4, 0.25], ['riser', 3.0, 2.0, 0.14]],
    shake: [[3.4, 0.5, 8]],
  },
  { // 3 – Ecke: klein, still, sicher
    dur: 6.0,
    cap: tr(['She doesn\'t understand.', 'She only knows: *be small.* *Be quiet.* *Be safe.*'],
      ['Sie versteht es nicht.', 'Sie weiß nur: *klein sein.* *Still sein.* *Sicher sein.*']),
    capT: [0.1, 1.9],
    hud: HR(170, 150, 'CAT · HIDING', 'KATZE · VERSTECK'),
    shots: [{ at: 0, img: CV + '04_corner.jpg', z: [1.0, 1.3], pan: [0, 0, 0, 0] }],
    sfx: [['buzz', 0, 6, 0.1], ['pant', 0.3, 5.0, 0.07, 3.2], ['vox', 3.2, 'whimper', 0.16], ['riser', 3.4, 2.6, 0.1]],
  },
  { // 4 – Erinnerung: Fenster, Hand, die losließ
    dur: 6.0,
    cap: tr(['Once there was a *window.* A warm lap. A hand that *let go.*'],
      ['Einst gab es ein *Fenster.* Einen warmen Schoß. Eine Hand, die *losließ.*']),
    capT: [0.2],
    hud: HR(95, 80, 'CAT · MEMORY', 'KATZE · ERINNERUNG'),
    shots: [{ at: 0, img: CV + '05_window.jpg', z: [1.04, 1.0], pan: [0, 20, 0, 0] }],
    sfx: [['wind', 0, 4, 0.06], ['sparkle', 1.0, 0.15], ['sparkle', 2.2, 0.12], ['whoosh', 4.1, 0.8, 0.12], ['thud', 4.9, 0.18]],
  },
  { // 5 – Tür fällt zu, Auto, Käfig
    dur: 5.0,
    cap: tr(['Then a *slammed door.* A car. A cage.'], ['Dann eine *zuschlagende Tür.* Ein Auto. Ein Käfig.']),
    capT: [0.2],
    hud: HR(120, 190, 'CAT · PANIC', 'KATZE · PANIK'),
    shots: [{ at: 0, img: CV + '06_car.jpg', z: [1.0, 1.3], pan: [0, 0, 0, 30] }],
    sfx: [['boom', 0.1, 0.5], ['clunk', 0.15, 0.5], ['truck', 0.8, 0.3, 2.6], ['pant', 0.9, 4.0, 0.14, 4.0], ['vox', 1.6, 'scream', 0.18], ['clunk', 3.4, 0.4], ['boom', 3.5, 0.3]],
    shake: [[0.1, 0.8, 18], [0.9, 3.4, 10]],
  },
  { // 6 – Verstecken hielt sie am Leben
    dur: 6.0,
    cap: tr(['So she hides.', 'Not because she is shy. Because *hiding kept her alive.*'],
      ['Also versteckt sie sich.', 'Nicht, weil sie scheu ist. Sondern weil Verstecken sie *am Leben hielt.*']),
    capT: [0.1, 1.8],
    hud: HR(180, 110, 'CAT · HIDING', 'KATZE · VERSTECK'),
    shots: [{ at: 0, img: CV + '07_blanket.jpg', z: [1.0, 1.28], pan: [0, 0, 0, 0] }],
    sfx: [['buzz', 0, 6, 0.1], ['pant', 0.1, 3.0, 0.1, 3.4], ['vox', 3.2, 'whimper', 0.2], ['tick', 4.6, 0.1]],
    shake: [[0, 6, 5]],
  },
  { // 7 – Faktzeile
    dur: 6.0,
    cap: tr(['Studies in shelters suggest:', 'cats with *a place to hide* cope with stress *better.*'],
      ['Studien in Tierheimen deuten darauf hin:', 'Katzen mit *Versteck* kommen mit Stress *besser* zurecht.']),
    capT: [0.1, 2.0],
    shots: [{ at: 0, img: CV + '08_hide.jpg', z: [1.0, 1.18], pan: [0, 0, 0, -20] }],
    sfx: [['buzz', 0, 4, 0.08], ['sparkle', 2.6, 0.1], ['vox', 4.4, 'phew', 0.1]],
    fx: SRCL('Source: Kry & Casey, 2007, Animal Welfare', 'Quelle: Kry & Casey, 2007, Animal Welfare'),
  },
  { // 8 – Besucher bleibt stehen
    dur: 5.0,
    cap: tr(['Today, someone *stops.* Longer than the others.'], ['Heute bleibt jemand *stehen.* Länger als die anderen.']),
    capT: [0.2],
    hud: HR(110, 135, 'CAT · WATCHING', 'KATZE · BEOBACHTET'),
    shots: [{ at: 0, img: CV + '09_visitor.jpg', z: [1.0, 1.24], pan: [0, 0, 0, 20] }],
    sfx: [['buzz', 0, 5, 0.12], ['step', 0.3, 0.25], ['step', 0.9, 0.25], ['clunk', 1.5, 0.15], ['riser', 2.2, 2.8, 0.14], ['thud', 4.7, 0.2]],
  },
  { // 9 – Hand am Gitter, Zögern
    dur: 5.5,
    cap: tr(['She wants to go. And she is *terrified.* Both at once.'], ['Sie will hin. Und sie hat *Angst.* Beides zugleich.']),
    capT: [0.2],
    hud: HR(135, 165, 'CAT · TORN', 'KATZE · HIN UND HER'),
    shots: [{ at: 0, img: CV + '10_hand.jpg', z: [1.0, 1.26], pan: [0, 0, 0, 0] }],
    sfx: [['pant', 0.1, 4.0, 0.1, 3.6], ['tick', 1.6, 0.14], ['tick', 2.5, 0.14], ['tick', 3.3, 0.14], ['riser', 2.4, 3.0, 0.16], ['vox', 4.6, 'whimper', 0.14]],
    shake: [[2.4, 3, 6]],
  },
  { // 10 – Pfote berührt Fingerspitze
    dur: 5.0,
    cap: tr(['One paw. One finger. The *first touch* in a long time.'], ['Eine Pfote. Ein Finger. Die *erste Berührung* seit langem.']),
    capT: [0.2],
    hud: HR(165, 90, 'CAT · CALM', 'KATZE · RUHIG'),
    shots: [{ at: 0, img: CV + '11_touch.jpg', z: [1.0, 1.2], pan: [0, 0, 0, -10] }],
    sfx: [['wind', 0, 3, 0.05], ['sparkle', 2.2, 0.2], ['sparkle', 3.0, 0.14], ['vox', 3.6, 'mmm', 0.12]],
  },
  { // 11 – Offene Tür, Licht
    dur: 6.5,
    cap: tr(['Behind the door: *light.*', 'She doesn\'t know what comes next. But she *steps forward.*'],
      ['Hinter der Tür: *Licht.*', 'Sie weiß nicht, was kommt. Aber sie *geht los.*']),
    capT: [0.2, 2.6],
    hud: HR(90, 105, 'CAT · HOPE', 'KATZE · HOFFNUNG'),
    shots: [{ at: 0, img: CV + '12_door.jpg', z: [1.0, 1.32], pan: [0, 0, 0, 0] }],
    sfx: [['wind', 0, 4, 0.07], ['step', 3.2, 0.12], ['step', 3.9, 0.12], ['step', 4.6, 0.12], ['sparkle', 4.9, 0.2]],
  },
  { // 12 – Abspann
    dur: 3.5,
    cap: tr(['Follow for more *wild stories.*'], ['Folge mir für mehr *wilde Geschichten.*']),
    capT: [0.2],
    shots: [{ at: 0, img: CV + '13_moon.jpg', z: [1.0, 1.1] }],
    sfx: [['sparkle', 0.4, 0.2], ['sparkle', 1.4, 0.16], ['vox', 0.3, 'mmm', 0.1]],
    fx: FOLLOW,
  },
];

histVideo({
  rain: false, embers: true, embersColor: '#BFEFD8', hudAlpha: 0.62, noPill: true, captionStyle: 'serif', grade: 0.38, handheld: 1.5,
  mix: { sfx: 0.95, vox: 0.8, music: 1.6, master: 0.95, duckMusic: 0.5, narrReverb: 0.45 },   // Musik+Effekte etwa 3 LU unter der Stimme (ohne Stimme war Musik 3,3, zu laut gegen die Stimme)
  voice: { pause: [0.15, 0.15, 0.15, 0.15, 0.15, 0.15, 0.15, 0.15, 0.15, 0.15, 0.15, 0.3, 0], firstWord: { 0: 0.2 } },
  music(at) {
    const T = at(SCENES.length), M = [], A = at(10);   // ab Szene 10: Wärme, Hoffnung
    // Bett: tiefe Drohnen, Halbton-Cluster, kaltes Pad: dunkel und bedrohlich bis zur Berührung
    M.push(['drone', 0, A, 41.2, 0.13], ['drone', 0, A, 55, 0.09], ['drone', 0, A, 82.4, 0.04], ['pad', 0, A, [110, 116.5, 164.8, 174.6], 0.06]);
    // Spannungsspirale: Szenen 5 und 8 (Panik, Besucher) mit zusätzlichem Cluster und Schlägen
    M.push(['pad', at(5), at(7) - at(5), [138.6, 146.8, 207.7], 0.06], ['pad', at(8), at(10) - at(8), [123.5, 130.8, 185], 0.07]);
    // Dunkle Glocken auf dem Tritonus, unregelmäßig, werden dichter
    const bells = [[1.6, 220], [3.2, 311.1], [6.5, 220], [9.1, 311.1], [12, 233], [15.4, 329.6], [19.3, 220], [23.8, 311.1], [27.5, 233], [31, 329.6], [34.2, 220], [38.6, 311.1], [41.5, 233], [44, 329.6], [47.4, 311.1], [50.2, 220], [52.6, 329.6]];
    bells.forEach(([x, f]) => { if (x < A) M.push(['bell', x, f, 0.07]); });
    // Schläge an Wendepunkten
    [[2, 0.5], [3, 0.45], [5, 0.7], [8, 0.55]].forEach(([i, v]) => M.push(['boom', at(i), v]));
    // Wind in den ruhigen Momenten
    M.push(['wind', at(4), 4, 0.05], ['wind', at(7), 4, 0.05]);
    // Herzschlag im Tempo der Anzeige
    SCENES.forEach((s, i) => {
      if (!s.hud) return;
      for (let lt = 0.1; lt < s.dur - 0.2;) {
        const bpm = lerp(s.hud.bpm[0], s.hud.bpm[1], lt / s.dur);
        M.push(['heart', at(i, lt), 0.3 + Math.min(0.4, (bpm - 60) / 280)]);
        lt += 60 / bpm;
      }
    });
    // Berührung und Ausgang: warmes Pad, hoffnungsvolle Glocken (Dur), Drohnen klingen aus
    M.push(['pad', A, T - A, [196, 246.9, 293.7], 0.07], ['pad', at(11), T - at(11), [261.6, 329.6, 392, 523.3], 0.07], ['drone', A, T - A, 55, 0.05]);
    [[at(10, 2.2), 523.3], [at(10, 3.2), 659.3], [at(11, 4.8), 784], [at(11, 5.6), 523.3], [at(12, 0.4), 659.3], [at(12, 1.4), 784]].forEach(([x, f]) => M.push(['bell', x, f, 0.07]));
    return M;
  },
  scenes: SCENES,
});
