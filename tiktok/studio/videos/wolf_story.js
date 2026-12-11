// „Wolf“: tragisches Leben eines Wolfsjungen in Deutschland, auktoriale 3.-Person-Erzählung, Bilder aus der Ego-Perspektive des Jungen
// Look wie ego_fight (Anime, dunkles Blaugrün, Regen, Herzfrequenz-Anzeige, Serifen-Untertitel). EN + DE.
// Quellen: DBBW (Dokumentations- und Beratungsstelle des Bundes zum Thema Wolf)
const WV = 'wolf_v1/';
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
    sfx: [['whoosh', 1.2, 0.5], ['boom', 1.4, 0.4]],
    shake: [[1.3, 0.5, 14]],
  },
  { // 1 – Lkw
    dur: 4.5,
    cap: tr(['A truck thunders past.', 'He doesn\'t know the word *"car".* He only knows: it is bigger than anything *alive.*'],
      ['Ein Lkw donnert vorbei.', 'Das Wort *„Auto“* kennt er nicht. Er weiß nur: Es ist größer als alles *Lebendige.*']),
    capT: [0.1, 1.5],
    hud: HR(182, 196, 'PUP · FEAR', 'WELPE · ANGST'),
    shots: [{ at: 0, img: WV + '02_wind.jpg', z: [1.0, 1.25], pan: [0, 0, -30, 30] }],
    sfx: [['whoosh', 0.1, 0.6], ['boom', 0.2, 0.5]],
    shake: [[0.2, 0.7, 18]],
  },
  { // 2 – Mutter (auktorial: in ihren Kopf)
    dur: 4.5,
    cap: tr(['His mother has *counted the gaps* in the light a hundred times.', 'She knows what this road does to wolves.'],
      ['Seine Mutter hat die *Lücken im Licht* schon hundertmal gezählt.', 'Sie weiß, was diese Straße mit Wölfen macht.']),
    capT: [0.1, 2.5],
    hud: HR(170, 150, 'PUP · FEAR', 'WELPE · ANGST'),
    shots: [{ at: 0, img: WV + '03_mother.jpg', z: [1.02, 1.16], pan: [0, 10, 0, -20] }],
    sfx: [['thud', 2.5, 0.3]],
  },
  { // 3 – Überquerung
    dur: 4.5,
    cap: tr(['Now. They *run.*', 'Everyone makes it. *This time.*'], ['Jetzt. Sie *rennen.*', 'Alle schaffen es. *Diesmal.*']),
    capT: [0.1, 2.4],
    hud: HR(190, 210, 'PUP · RUNNING', 'WELPE · RENNT'),
    shots: [{ at: 0, img: WV + '04_cross.jpg', z: [1.0, 1.3], pan: [0, 0, 0, 40] }],
    sfx: [['whoosh', 0.2, 0.4], ['thud', 1.0, 0.3], ['thud', 1.4, 0.3], ['thud', 1.8, 0.3]],
    shake: [[0.1, 1.8, 10]],
  },
  { // 4 – Fakt 1 + Höhle
    dur: 5.5,
    cap: tr(['Wolves returned to Germany in the year *2000.*', 'Today, about *two hundred packs* live here.'],
      ['Im Jahr *2000* kehrten die Wölfe nach Deutschland zurück.', 'Heute leben hier rund *zweihundert Rudel.*']),
    capT: [0.1, 2.7],
    shots: [{ at: 0, img: WV + '05_den.jpg', z: [1.0, 1.16], pan: [0, 0, 0, -20] }],
    fx: SRCL('Source: DBBW, Federal Wolf Documentation Centre', 'Quelle: DBBW, Bundesstelle Wolf'),
  },
  { // 5 – Hunger
    dur: 5.5,
    cap: tr(['The forest should be a feast. It isn\'t.', 'Deer, boar, roe: they see him *first.* His stomach is *a stone.*'],
      ['Der Wald sollte ein Festmahl sein. Ist er nicht.', 'Reh, Hirsch, Wildschwein: Sie sehen ihn *zuerst.* Sein Magen ist *ein Stein.*']),
    capT: [0.1, 2.3],
    hud: HR(120, 140, 'PUP · HUNGER', 'WELPE · HUNGER'),
    shots: [{ at: 0, img: WV + '06_deer.jpg', z: [1.0, 1.2], pan: [0, 0, 20, 0] }],
    sfx: [['wind', 0, 0.2]],
  },
  { // 6 – Mutter erinnert sich
    dur: 5.5,
    cap: tr(['His mother remembers a *fence.* A flock. Meat that *can\'t run far.*', 'She feels *shame* and *hunger* at once.'],
      ['Seine Mutter erinnert sich an einen *Zaun.* Eine Herde. Fleisch, das *nicht weit läuft.*', 'Sie spürt *Scham* und *Hunger* zugleich.']),
    capT: [0.1, 3.0],
    shots: [{ at: 0, img: WV + '07_thought.jpg', z: [1.0, 1.18], pan: [0, 0, -20, 0] }],
    sfx: [['riser', 2.6, 0.5, 0.1]],
  },
  { // 7 – Dorf
    dur: 5.0,
    cap: tr(['Beyond the trees: *lights.* Humans.', 'Her one rule, taught without words: *stay away.*'],
      ['Hinter den Bäumen: *Lichter.* Menschen.', 'Ihre einzige Regel, ohne Worte gelehrt: *Halt dich fern.*']),
    capT: [0.1, 2.4],
    hud: HR(110, 130, 'PUP · WATCHING', 'WELPE · BEOBACHTET'),
    shots: [{ at: 0, img: WV + '08_village.jpg', z: [1.0, 1.2], pan: [0, 0, 0, -20] }],
  },
  { // 8 – Weide
    dur: 6.0,
    cap: tr(['But hunger is louder than rules.', 'He *smells wool.* He doesn\'t know what *"owned"* means. To him, it is only *food.*'],
      ['Doch der Hunger ist lauter als jede Regel.', 'Er *riecht Wolle.* Was *„Besitz“* ist, weiß er nicht. Für ihn ist es nur *Futter.*']),
    capT: [0.1, 2.2],
    hud: HR(130, 170, 'PUP · HUNTING', 'WELPE · JAGD'),
    shots: [{ at: 0, img: WV + '09_pasture.jpg', z: [1.0, 1.3], pan: [0, 0, 0, 30] }],
    sfx: [['thud', 0.3, 0.3], ['riser', 3.0, 0.4, 0.14]],
  },
  { // 9 – Entdeckt
    dur: 4.5,
    cap: tr(['A shout. A dog. *A beam of light.*', 'The pack *runs.*'], ['Ein Ruf. Ein Hund. *Ein Lichtstrahl.*', 'Das Rudel *rennt.*']),
    capT: [0.1, 2.5],
    hud: HR(190, 215, 'PUP · FLEEING', 'WELPE · FLUCHT'),
    shots: [{ at: 0, img: WV + '10_flash.jpg', z: [1.0, 1.3], pan: [0, 0, 0, 40] }],
    sfx: [['gasp', 0.1, 0.3], ['whoosh', 0.2, 0.4], ['thud', 1.2, 0.3], ['thud', 1.6, 0.3], ['thud', 2.0, 0.3]],
    shake: [[0.1, 2.4, 12]],
  },
  { // 10 – beide Seiten
    dur: 5.5,
    cap: tr(['By morning, the village will call it *a crime.*', 'The forest will call it *hunger.*', '*Both are true.*'],
      ['Am Morgen nennt das Dorf es *ein Verbrechen.*', 'Der Wald nennt es *Hunger.*', '*Beides ist wahr.*']),
    capT: [0.1, 2.0, 3.6],
    hud: HR(150, 100, 'PUP · HIDING', 'WELPE · VERSTECK'),
    shots: [{ at: 0, img: WV + '11_dawn.jpg', z: [1.0, 1.16], pan: [0, 0, 20, 0] }],
  },
  { // 11 – Fakt 2
    dur: 4.5,
    cap: tr(['In Germany, the leading cause of death for wolves is not the hunter.', '*It is the road.*'],
      ['In Deutschland ist die häufigste Todesursache für Wölfe nicht der Jäger.', '*Es ist die Straße.*']),
    capT: [0.1, 2.9],
    shots: [{ at: 0, img: WV + '04_cross.jpg', z: [1.3, 1.0], pan: [0, 0, 0, 0] }],
    sfx: [['boom', 2.9, 0.5]],
    shake: [[2.9, 0.4, 12]],
    fx: SRCL('Source: DBBW, Federal Wolf Documentation Centre', 'Quelle: DBBW, Bundesstelle Wolf'),
  },
  { // 12 – Ende
    dur: 6.0,
    cap: tr(['He is two years old now. *Time to leave.*', 'Between him and a new home: *one road.*'],
      ['Er ist jetzt zwei Jahre alt. *Zeit zu gehen.*', 'Zwischen ihm und einem neuen Zuhause: *eine Straße.*']),
    capT: [0.1, 3.2],
    hud: HR(95, 175, 'WOLF · ALONE', 'WOLF · ALLEIN'),
    shots: [{ at: 0, img: WV + '12_alone.jpg', z: [1.0, 1.3], pan: [0, 0, 0, 0] }],
    sfx: [['riser', 2.8, 2.6, 0.18], ['boom', 5.7, 0.7]],
    shake: [[5.7, 0.3, 14]],
  },
  { // 13 – Abspann
    dur: 3.5,
    cap: tr(['Follow for more *wild stories.*'], ['Folge mir für mehr *wilde Geschichten.*']),
    capT: [0.2],
    shots: [{ at: 0, img: WV + '03_mother.jpg', z: [1.0, 1.1] }],
    sfx: [['sparkle', 1.2, 0.2]],
    fx: FOLLOW,
  },
];

histVideo({
  rain: true, noPill: true, captionStyle: 'serif', grade: 0.42, handheld: 1.5,
  mix: { sfx: 0.8, vox: 0.75, music: 1.3, master: 0.7 },
  music(at) {
    const T = at(SCENES.length), M = [['drone', 0, T + 0.5, 55, 0.09], ['drone', 0, T + 0.5, 82.4, 0.04], ['pad', 0, T + 0.5, [110, 130.8, 164.8], 0.03], ['wind', 0, T + 0.5, 0.07]];
    SCENES.forEach((s, i) => {
      if (!s.hud) return;
      for (let lt = 0.1; lt < s.dur - 0.2;) {
        const bpm = lerp(s.hud.bpm[0], s.hud.bpm[1], lt / s.dur);
        M.push(['heart', at(i, lt), 0.3 + Math.min(0.35, (bpm - 60) / 300)]);
        lt += 60 / bpm;
      }
    });
    M.push(['pad', at(10), at(12) - at(10), [196, 246.9, 293.7], 0.05]);
    return M;
  },
  scenes: SCENES,
});
