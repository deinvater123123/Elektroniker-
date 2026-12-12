// „Ratte in New York“ im Traum-Stil: wie Ratten dort leben (Gruppe, Bau, Kanalisation, nachts auf Futtersuche, Jäger, Toilette).
// Erzähler 3. Person, auktorial und ganz nah an der Ratte (Ego-Blick), Englisch. Länge ca. 72 s ohne Stimme.
// Bilder: assets/rat_nyc/ (flux/dev, Traum-Stil, Nacht-Blau mit Bernstein). Kein Erzähler eingebaut (Stimme folgt über ElevenLabs).
// Quellen der Fakten (alle vorsichtig formuliert):
//  - Ratten leben in Gruppen, Bauen: NYC Health Department; Wikipedia „Rats in New York City“; Scientific American 2025 (Gruppen bis 20 Jungtiere)
//  - „etwa zwei Millionen“: Auerbach 2014 (Significance), Schätzung; niemand kennt die Zahl genau
//  - Bau mit drei Eingängen (Haupteingang + zwei Fluchtlöcher): B. Corrigan in National Geographic 2019 (andere Quellen: zwei oder drei)
//  - Kanalisation nur „manchmal“: Corrigan: Kanäle sind nicht voller Ratten, Ratten nutzen auch Keller, Wände, Rohre
//  - Nachts aktiv: NYC Health Department („most active at night“)
//  - Loch von der Größe einer 25-Cent-Münze: NYC Health Department (laut CBS New York)
//  - Terrier-Jäger: Ryders Alley Trencher-fed Society (CBS News/AP, FOX 5 NY, Wikipedia); Rotschwanzbussard: WildlifeNYC (Mehrheit der Nahrung Ratten und Mäuse)
//  - Toilette: selten, aber real (National Geographic 2015; King County Public Health; Terminix)
const RV = 'rat_nyc/';
const SRCL = (en, de) => lt => `<g opacity="${clamp(lt * 2) * 0.85}">${txt(540, 1500, tr(en, de), { size: 24, family: 'Montserrat', weight: 500, fill: '#fff', stroke: 'rgba(0,0,0,.7)', sw: 5 })}</g>`;
const FOLLOW = lt => {
  const k = clamp((lt - 1.2) * 3);
  return `<g opacity="${k}" transform="translate(0 ${(1 - k) * 30})">${card(290, 1440, 500, 100, '#fff', { rx: 50, shadow: 7, sw: 7 })}${txt(540, 1493, tr('Eye of the Animal', 'Auge des Tieres'), { size: 42, fill: INK, sw: 0 })}` +
    `${card(380, 1560, 320, 96, '#C23B2E', { rx: 48, shadow: 7, sw: 7 })}${txt(540, 1610, tr('+ FOLLOW', '+ FOLGEN'), { size: 46, fill: '#fff', stroke: INK, sw: 6 })}</g>`;
};
const HR = (a, b, en, de) => ({ bpm: [a, b], label: tr(en, de) });

const SCENES = [
  { // 0 – Hook: Straße in New York, überall Ratten
    dur: 5.5,
    cap: tr(['*New York.* Two a.m.', 'And this rat has *never been alone.*'], ['*New York.* Zwei Uhr nachts.', 'Und diese Ratte war *noch nie allein.*']),
    capT: [0.1, 2.4],
    hud: HR(300, 330, 'RAT · NEVER ALONE', 'RATTE · NIE ALLEIN'),
    shots: [{ at: 0, img: RV + '01_street.jpg', z: [1.0, 1.2], pan: [0, 20, 0, 90] }],
    sfx: [['hiss', 0, 5.5, 0.05], ['wind', 0, 4.5, 0.04], ['truck', 0.8, 0.2, 2.8], ['horn', 2.4, 0.08, 0.5], ['patter', 3.2, 0.22], ['patter', 3.9, 0.2], ['chitter', 4.3, 0.35, 3]],
  },
  { // 1 – Ego-Blick mitten zwischen den Ratten
    dur: 5.0,
    cap: tr(['Rats live in *groups.*', 'Wherever he turns: whiskers, tails, *family.*'], ['Ratten leben in *Gruppen.*', 'Wohin er sich dreht: Schnurrhaare, Schwänze, *Familie.*']),
    capT: [0.1, 1.9],
    hud: HR(310, 300, 'RAT · SURROUNDED', 'RATTE · UMRINGT'),
    shots: [{ at: 0, img: RV + '02_crowd.jpg', z: [1.0, 1.25], pan: [0, 0, 0, 40] }],
    sfx: [['hiss', 0, 5, 0.03], ['patter', 0.2, 0.25], ['patter', 0.8, 0.25], ['chitter', 1.2, 0.4, 4], ['patter', 1.6, 0.22], ['scratch', 2.2, 0.08, 4], ['patter', 2.6, 0.2], ['chitter', 3.4, 0.3, 3]],
  },
  { // 2 – Wie viele? Fakt mit Quelle
    dur: 6.0,
    cap: tr(['Nobody knows how many live in New York.', 'One estimate says about *two million.*'], ['Niemand weiß, wie viele in New York leben.', 'Eine Schätzung sagt: etwa *zwei Millionen.*']),
    capT: [0.1, 2.5],
    hud: HR(300, 290, 'RAT · COUNTING', 'RATTE · ZÄHLT'),
    shots: [{ at: 0, img: RV + '03_eyes.jpg', z: [1.0, 1.3], pan: [0, 0, 0, 60] }],
    sfx: [['wind', 0, 6, 0.04], ['chitter', 1.0, 0.3, 3], ['chitter', 2.6, 0.3, 4], ['patter', 3.4, 0.2], ['drip', 4.6, 0.1]],
    fx: SRCL('Estimate: Auerbach, 2014, Significance', 'Schätzung: Auerbach, 2014, Significance'),
  },
  { // 3 – Zuhause: unter der Erde
    dur: 6.0,
    cap: tr(['His home is *underground:* burrows, basements, hidden pipes.', 'Sometimes the *sewers* themselves.'],
      ['Sein Zuhause liegt *unter der Erde:* Erdbauten, Keller, Rohre.', 'Manchmal die *Kanalisation* selbst.']),
    capT: [0.1, 3.4],
    hud: HR(280, 270, 'RAT · AT HOME', 'RATTE · ZUHAUSE'),
    shots: [{ at: 0, img: RV + '04_burrow.jpg', z: [1.0, 1.25], pan: [0, 0, 0, 30] }],
    sfx: [['wind', 0, 6, 0.035], ['drip', 0.6, 0.12], ['drip', 2.9, 0.1, 1500], ['drip', 4.8, 0.1, 1900], ['chitter', 1.4, 0.16, 2], ['pant', 0.3, 5.0, 0.04, 2.0]],
  },
  { // 4 – Drei Türen
    dur: 5.0,
    cap: tr(['Most burrows have *three doors:*', 'one main entrance, two *emergency exits.*'], ['Die meisten Baue haben *drei Türen:*', 'einen Haupteingang, zwei *Notausgänge.*']),
    capT: [0.1, 2.0],
    hud: HR(270, 280, 'RAT · CHOOSING A DOOR', 'RATTE · WÄHLT EINE TÜR'),
    shots: [{ at: 0, img: RV + '05_doors.jpg', z: [1.0, 1.08], pan: [0, 0, 0, 0] }],
    sfx: [['wind', 0, 5, 0.03], ['drip', 0.5, 0.1], ['tick', 2.0, 0.12], ['tick', 2.5, 0.12], ['tick', 3.0, 0.12], ['sparkle', 3.3, 0.1]],
    fx: SRCL('Source: B. Corrigan, National Geographic, 2019', 'Quelle: B. Corrigan, National Geographic, 2019'),
  },
  { // 5 – Tagsüber schlafen sie
    dur: 5.0,
    cap: tr(['By day, most of them *sleep.*', 'The city above belongs to *humans.*'], ['Tagsüber schlafen die meisten.', 'Die Stadt darüber gehört den *Menschen.*']),
    capT: [0.1, 2.2],
    hud: HR(240, 230, 'RAT · ASLEEP', 'RATTE · SCHLÄFT'),
    shots: [{ at: 0, img: RV + '06_sleep.jpg', z: [1.0, 1.22], pan: [0, 0, 0, 0] }],
    sfx: [['wind', 0, 5, 0.03], ['truck', 0.4, 0.3, 3.6], ['thud', 0.6, 0.12], ['pant', 0.2, 4.6, 0.05, 1.6]],
    shake: [[0.4, 3.4, 4]],
  },
  { // 6 – Nachts wechselt die Schicht
    dur: 5.5,
    cap: tr(['At night, the *shifts change.*', 'The humans go home. The *rats go to work.*'], ['Nachts wechselt die *Schicht.*', 'Die Menschen gehen heim. Die *Ratten gehen zur Arbeit.*']),
    capT: [0.1, 2.3],
    hud: HR(300, 360, 'RAT · SHIFT STARTS', 'RATTE · SCHICHT BEGINNT'),
    shots: [{ at: 0, img: RV + '07_sewer.jpg', z: [1.0, 1.28], pan: [0, 0, 0, 20] }],
    sfx: [['drip', 0.3, 0.12], ['clunk', 1.4, 0.12], ['patter', 1.8, 0.25], ['patter', 2.5, 0.3], ['chitter', 3.0, 0.3, 4], ['patter', 3.8, 0.3], ['riser', 3.2, 2.2, 0.1]],
  },
  { // 7 – Durch Kanal, Rohr, Gitter nach draußen
    dur: 7.0,
    cap: tr(['Through the sewer, up a pipe, under a grate.', 'A hole the size of a *quarter* is a *door* for him.'],
      ['Durch die Kanalisation, ein Rohr hoch, unter einem Gitter durch.', 'Ein Loch von der Größe einer *25-Cent-Münze* ist für ihn eine *Tür.*']),
    capT: [0.1, 3.4],
    hud: HR(340, 380, 'RAT · CLIMBING', 'RATTE · KLETTERT'),
    shots: [{ at: 0, img: RV + '08_pipe.jpg', z: [1.0, 1.3], pan: [0, 0, 0, 0] }],
    sfx: [['scratch', 0.4, 0.14, 6], ['scratch', 1.6, 0.14, 6], ['scratch', 2.8, 0.14, 6], ['drip', 1.0, 0.1], ['drip', 3.6, 0.1], ['whoosh', 5.6, 0.18, 0.5], ['clunk', 6.2, 0.2], ['riser', 4.0, 2.4, 0.1]],
    shake: [[5.6, 0.6, 8]],
    fx: SRCL('Source: NYC Health Department', 'Quelle: NYC Health Department'),
  },
  { // 8 – Draußen: Müllsäcke, Fünf-Sterne-Restaurant
    dur: 7.0,
    cap: tr(['His *nose* is his map.', 'On the curb, garbage bags wait. For a rat, that\'s a *five-star restaurant.*'],
      ['Seine *Nase* ist seine Karte.', 'Am Randstein warten Müllsäcke. Für eine Ratte ein *Fünf-Sterne-Restaurant.*']),
    capT: [0.1, 2.0],
    hud: HR(360, 340, 'RAT · FORAGING', 'RATTE · SUCHT FUTTER'),
    shots: [{ at: 0, img: RV + '09_street_pov.jpg', z: [1.0, 1.2], pan: [0, 0, 0, 30] }, { at: 3.6, img: RV + '10_feast.jpg', z: [1.0, 1.2], pan: [0, 0, 0, 30] }],
    sfx: [['truck', 0.2, 0.12, 2.4], ['rustle', 1.0, 1.2, 0.18], ['chitter', 2.2, 0.28, 3], ['patter', 3.4, 0.25], ['sparkle', 3.7, 0.12], ['rustle', 3.6, 1.6, 0.25], ['crumble', 4.2, 0.8, 0.2]],
  },
  { // 9 – Die Stadt jagt zurück
    dur: 6.0,
    cap: tr(['But the city *hunts back:*', 'hunters with *terriers* at night, *hawks* by day.'], ['Aber die Stadt *jagt zurück:*', 'nachts Jäger mit *Terriern,* tagsüber *Bussarde.*']),
    capT: [0.1, 2.2],
    hud: HR(440, 480, 'RAT · ALERT', 'RATTE · ALARM'),
    shots: [{ at: 0, img: RV + '11_hunters.jpg', z: [1.0, 1.22], pan: [0, 0, 0, 20] }, { at: 3.4, img: RV + '12_hawk.jpg', z: [1.0, 1.2], pan: [0, 0, 0, 0] }],
    sfx: [['click', 0.3, 0.3], ['step', 0.7, 0.2], ['step', 1.3, 0.2], ['step', 1.9, 0.2], ['vox', 1.6, 'bark', 0.1], ['riser', 1.0, 2.4, 0.15], ['boom', 3.4, 0.3], ['whoosh', 3.5, 0.25, 0.5], ['flaps', 3.7, 1.2, 0.2, 5]],
    shake: [[0.3, 0.4, 6]],
    fx: SRCL('Sources: CBS News (R.A.T.S.), WildlifeNYC', 'Quellen: CBS News (R.A.T.S.), WildlifeNYC'),
  },
  { // 10 – Theoretisch: durch die Rohre bis zur Toilette
    dur: 7.0,
    cap: tr(['And in theory? A rat can *swim up the pipes*', 'and surface in a *toilet.* Rare. But *real.*'], ['Und theoretisch? Eine Ratte kann *die Rohre hochschwimmen*', 'und in einer *Toilette* auftauchen. Selten. Aber *echt.*']),
    capT: [0.1, 3.2],
    hud: HR(340, 400, 'RAT · EXPLORING', 'RATTE · ERKUNDET'),
    shots: [{ at: 0, img: RV + '13_pipe_toilet.jpg', z: [1.0, 1.3], pan: [0, 0, 0, 0] }],
    sfx: [['wind', 0, 6, 0.04], ['bubbles', 0.3, 2.0, 0.12], ['drip', 1.2, 0.12], ['drip', 2.6, 0.12], ['riser', 3.0, 3.0, 0.1], ['splash', 5.6, 0.2]],
    fx: SRCL('Sources: National Geographic, 2015; King County Public Health', 'Quellen: National Geographic, 2015; King County Public Health'),
  },
  { // 11 – Pointe: Schlaf gut, New York
    dur: 3.5,
    cap: tr(['Sleep well, *New York.*'], ['Schlaf gut, *New York.*']),
    capT: [0.3],
    hud: HR(400, 330, 'RAT · PEEKING', 'RATTE · SPÄHT'),
    shots: [{ at: 0, img: RV + '14_toilet.jpg', z: [1.0, 1.2], pan: [0, 0, 0, 0] }],
    sfx: [['bubbles', 0.1, 1.4, 0.1], ['sparkle', 1.0, 0.14], ['chitter', 1.6, 0.2, 2]],
  },
  { // 12 – Abspann
    dur: 3.5,
    cap: tr(['Follow for more *wild stories.*'], ['Folge mir für mehr *wilde Geschichten.*']),
    capT: [0.2],
    shots: [{ at: 0, img: RV + '15_moon.jpg', z: [1.0, 1.1] }],
    sfx: [['sparkle', 0.4, 0.2], ['sparkle', 1.4, 0.16], ['chitter', 2.2, 0.15, 2]],
    fx: FOLLOW,
  },
];

histVideo({
  rain: false, embers: true, embersColor: '#FFD9A0', hudAlpha: 0.62, noPill: true, captionStyle: 'serif', grade: 0.34, handheld: 1.5,
  mix: { sfx: 1.0, vox: 0.8, music: 1.9, master: 0.95, duckMusic: 0.45, narrReverb: 0.3 },
  voice: { pause: [0.15, 0.15, 0.15, 0.15, 0.15, 0.15, 0.15, 0.15, 0.15, 0.15, 0.15, 0.2, 0], firstWord: { 0: 0.2 } },
  music(at) {
    const T = at(SCENES.length), M = [];
    const riff = [55, 55, 65.41, 55, 49, 49, 61.74, 55];          // A1-Riff in a-Moll: A A C A G G B A
    const groove = [1, 1, 1, 0, 0, 0, 2, 2, 2, 3, 0, 0, 0];       // 0 = nur Herzschlag, 1 = leichter Puls, 2 = Groove (Nacht), 3 = Jagd
    // Bett: tiefer Grundton und Pads je Abschnitt
    M.push(['drone', 0, T, 55, 0.05]);
    M.push(['pad', 0, at(3), [110, 130.8, 164.8], 0.045]);                         // Intro: a-Moll
    M.push(['pad', at(3), at(6) - at(3), [98, 123.5, 146.8], 0.05]);               // Zuhause: ruhiger
    M.push(['pad', at(6), at(9) - at(6), [110, 130.8, 164.8, 220], 0.05]);         // Nachtschicht
    M.push(['pad', at(9), at(10) - at(9), [116.5, 138.6, 174.6], 0.06]);           // Jagd: Halbton-Spannung
    M.push(['pad', at(10), at(11) - at(10), [87.3, 103.8, 130.8], 0.05]);          // Rohr: unheimlich
    M.push(['pad', at(11), T - at(11), [196, 246.9, 293.7], 0.06]);                // Pointe und Abspann: warm
    // Rhythmus im Tempo der Herzfrequenz: 16tel-Raster = ein Herzschlag, Viertel = Herzfrequenz / 4
    SCENES.forEach((s, i) => {
      if (!s.hud) return;
      const g = groove[i];
      for (let lt = 0.05, n = 0; lt < s.dur - 0.1; n++) {
        const bpm = lerp(s.hud.bpm[0], s.hud.bpm[1], lt / s.dur), st = 60 / bpm, x = at(i, lt);
        if (g === 0) { if (n % 4 === 0) M.push(['heart', x, 0.3 + Math.min(0.3, (bpm - 200) / 500)]); }
        else {
          if (n % 2 === 0) M.push(['nhat', x, g === 1 ? 0.018 : 0.026]);
          if (n % 4 === 0) M.push(['bass', x, riff[((n / 4) + i) % riff.length | 0], st * 3.2, g === 1 ? 0.05 : 0.08]);
          if (g >= 2 && n % 8 === 0) M.push(['nkick', x, 0.15]);
          if (g >= 2 && n % 8 === 4) M.push(['nsnare', x, g === 3 ? 0.08 : 0.05]);
          if (g === 3 && n % 2 === 1) M.push(['shaker', x, 0.03]);
          if (g >= 2 && n % 8 === 2) M.push(['pluck', x, 440, 0.04]);
          if (g >= 2 && n % 8 === 5) M.push(['pluck', x, 523.3, 0.04]);
        }
        lt += st;
      }
    });
    // Wendepunkte: Schläge
    [[6, 0.35], [9, 0.6], [10, 0.3]].forEach(([i, v]) => M.push(['boom', at(i), v]));
    // Pointe und Abspann: helle Glocken
    [[at(11, 1.0), 784], [at(11, 1.6), 659.3], [at(12, 0.4), 523.3], [at(12, 1.2), 659.3], [at(12, 2.0), 784]].forEach(([x, f]) => M.push(['bell', x, f, 0.06]));
    return M;
  },
  scenes: SCENES,
});
