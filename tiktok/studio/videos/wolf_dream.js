// VORLAGE Traum-Stil (erste 4 Szenen von „Wolf“): tragisches Leben eines Wolfsjungen in Deutschland, auktoriale 3.-Person-Erzählung, Bilder aus der Ego-Perspektive des Jungen
// Look wie ego_fight (Anime, dunkles Blaugrün, Regen, Herzfrequenz-Anzeige, Serifen-Untertitel). EN + DE.
// Quellen: DBBW (Dokumentations- und Beratungsstelle des Bundes zum Thema Wolf)
const WV = 'wolf_dream/';
const SRCL = (en, de) => lt => `<g opacity="${clamp(lt * 2) * 0.85}">${txt(540, 1500, tr(en, de), { size: 24, family: 'Montserrat', weight: 500, fill: '#fff', stroke: 'rgba(0,0,0,.7)', sw: 5 })}</g>`;
const FOLLOW = lt => {
  const k = clamp((lt - 1.2) * 3);
  return `<g opacity="${k}" transform="translate(0 ${(1 - k) * 30})">${card(290, 1440, 500, 100, '#fff', { rx: 50, shadow: 7, sw: 7 })}${txt(540, 1493, '@explanationbyme', { size: 42, fill: INK, sw: 0 })}` +
    `${card(380, 1560, 320, 96, '#C23B2E', { rx: 48, shadow: 7, sw: 7 })}${txt(540, 1610, tr('+ FOLLOW', '+ FOLGEN'), { size: 46, fill: '#fff', stroke: INK, sw: 6 })}</g>`;
};
const HR = (a, b, en, de) => ({ bpm: [a, b], label: tr(en, de) });

const SCENES = [
  { // 0 – Hook: die Straße
    dur: 5.5,
    cap: tr(['Germany. *2 a.m.* A four-lane road.', 'Five wolves in the wet grass. The youngest is *shaking.*'],
      ['Deutschland. *2 Uhr nachts.* Eine vierspurige Straße.', 'Fünf Wölfe im nassen Gras. Der Jüngste *zittert.*']),
    capT: [0.1, 2.3],
    hud: HR(150, 182, 'PUP · FEAR', 'WELPE · ANGST'),
    shots: [{ at: 0, img: WV + '01_road.jpg', z: [1.0, 1.2], pan: [0, 0, 20, -20] }],
    sfx: [['truck', 0.5, 0.3, 3.2], ['boom', 1.9, 0.3], ['vox', 4.0, 'whimper', 0.22], ['pant', 3.2, 2.2, 0.08, 2.8]],
    shake: [[1.9, 0.6, 12]],
  },
  { // 1 – Lkw
    dur: 5.0,
    cap: tr(['A truck thunders past.', 'He doesn\'t know the word *"car".* He only knows: it is bigger than anything *alive.*'],
      ['Ein Lkw donnert vorbei.', 'Das Wort *„Auto“* kennt er nicht. Er weiß nur: Es ist größer als alles *Lebendige.*']),
    capT: [0.1, 1.6],
    hud: HR(182, 196, 'PUP · FEAR', 'WELPE · ANGST'),
    shots: [{ at: 0, img: WV + '02_wind.jpg', z: [1.0, 1.25], pan: [0, 0, -30, 30] }],
    sfx: [['truck', 0, 0.42, 3.4], ['boom', 0.9, 0.5], ['whoosh', 0.8, 0.6, 0.5], ['gasp', 0.95, 0.3]],
    shake: [[0.9, 0.9, 20]],
  },
  { // 2 – Mutter (auktorial: in ihren Kopf)
    dur: 5.0,
    cap: tr(['His mother has *counted the gaps* in the light a hundred times.', 'She knows what this road does to wolves.'],
      ['Seine Mutter hat die *Lücken im Licht* schon hundertmal gezählt.', 'Sie weiß, was diese Straße mit Wölfen macht.']),
    capT: [0.1, 2.7],
    hud: HR(170, 150, 'PUP · FEAR', 'WELPE · ANGST'),
    shots: [{ at: 0, img: WV + '03_mother.jpg', z: [1.02, 1.16], pan: [0, 10, 0, -20] }],
    sfx: [['whoosh', 0.6, 0.5, 0.18], ['whoosh', 1.5, 0.5, 0.2], ['whoosh', 2.4, 0.5, 0.22], ['thud', 3.0, 0.25], ['riser', 3.4, 1.4, 0.1]],
  },
  { // 3 – Überquerung
    dur: 4.5,
    cap: tr(['Now. They *run.*', 'Everyone makes it. *This time.*'], ['Jetzt. Sie *rennen.*', 'Alle schaffen es. *Diesmal.*']),
    capT: [0.1, 2.4],
    hud: HR(190, 210, 'PUP · RUNNING', 'WELPE · RENNT'),
    shots: [{ at: 0, img: WV + '04_cross.jpg', z: [1.0, 1.3], pan: [0, 0, 0, 40] }],
    sfx: [['steps', 0.1, 2.0, 0.3, 0.16], ['pant', 0.2, 2.6, 0.16, 3.4], ['truck', 1.6, 0.4, 2.6], ['horn', 2.1, 0.55, 0.7], ['boom', 2.2, 0.35]],
    shake: [[0.1, 2.0, 10], [2.1, 0.4, 16]],
  },
];

histVideo({
  rain: false, embers: true, embersColor: '#CFE3FF', hudAlpha: 0.62, noPill: true, captionStyle: 'serif', grade: 0.34, handheld: 1.2,
  mix: { sfx: 0.85, vox: 0.75, music: 1.2, master: 0.7 },
  music(at) {
    const T = at(SCENES.length), M = [];
    M.push(['rain', 0, T, 0.05], ['drone', 0, T + 0.4, 55, 0.09], ['drone', 0, T + 0.4, 82.4, 0.04], ['pad', 0, T + 0.4, [110, 130.8, 164.8], 0.03], ['wind', 0, 4, 0.05]);
    for (let x = 4; x < T - 1; x += 4) M.push(['wind', x, 4, 0.05]);
    SCENES.forEach((s, i) => {
      if (!s.hud) return;
      for (let lt = 0.1; lt < s.dur - 0.2;) {
        const bpm = lerp(s.hud.bpm[0], s.hud.bpm[1], lt / s.dur);
        M.push(['heart', at(i, lt), 0.3 + Math.min(0.35, (bpm - 60) / 300)]);
        lt += 60 / bpm;
      }
    });
    return M;
  },
  scenes: SCENES,
});
