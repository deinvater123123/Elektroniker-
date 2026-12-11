// „Wolf“: tragisches Leben eines Wolfsjungen in Deutschland, auktoriale 3.-Person-Erzählung, Bilder aus der Ego-Perspektive des Jungen
// Look wie ego_fight (Anime, dunkles Blaugrün, Regen, Herzfrequenz-Anzeige, Serifen-Untertitel). EN + DE.
// Quellen: DBBW (Dokumentations- und Beratungsstelle des Bundes zum Thema Wolf)
const WV = 'wolf_v2/';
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
  { // 4 – Fakt 1 + Höhle
    dur: 5.5,
    cap: tr(['Wolves returned to Germany in the year *2000.*', 'Today, about *two hundred packs* live here.'],
      ['Im Jahr *2000* kehrten die Wölfe nach Deutschland zurück.', 'Heute leben hier rund *zweihundert Rudel.*']),
    capT: [0.1, 2.7],
    shots: [{ at: 0, img: WV + '05_den.jpg', z: [1.0, 1.16], pan: [0, 0, 0, -20] }],
    sfx: [['howl', 0.3, 3.4, 0.5], ['vox', 3.0, 'whimper', 0.14], ['vox', 3.9, 'whimper', 0.12]],
    fx: SRCL('Source: DBBW, Federal Wolf Documentation Centre', 'Quelle: DBBW, Bundesstelle Wolf'),
  },
  { // 5 – Hunger
    dur: 6.0,
    cap: tr(['The forest should be a feast. It isn\'t.', 'Deer, boar, roe: they see him *first.* His stomach is *a stone.*'],
      ['Der Wald sollte ein Festmahl sein. Ist er nicht.', 'Reh, Hirsch, Wildschwein: Sie sehen ihn *zuerst.* Sein Magen ist *ein Stein.*']),
    capT: [0.1, 2.5],
    hud: HR(120, 140, 'PUP · HUNGER', 'WELPE · HUNGER'),
    shots: [{ at: 0, img: WV + '06_deer.jpg', z: [1.0, 1.2], pan: [0, 0, 20, 0] }],
    sfx: [['wind', 0, 3, 0.1], ['step', 0.6, 0.18], ['step', 1.2, 0.18], ['crack', 1.7, 0.4], ['whoosh', 1.75, 0.3, 0.3], ['steps', 1.9, 1.2, 0.2, 0.09], ['vox', 4.3, 'whimper', 0.24]],
  },
  { // 6 – Mutter erinnert sich
    dur: 6.0,
    cap: tr(['His mother remembers a *fence.* A flock. Meat that *can\'t run far.*', 'She feels *shame* and *hunger* at once.'],
      ['Seine Mutter erinnert sich an einen *Zaun.* Eine Herde. Fleisch, das *nicht weit läuft.*', 'Sie spürt *Scham* und *Hunger* zugleich.']),
    capT: [0.1, 3.4],
    shots: [{ at: 0, img: WV + '07_thought.jpg', z: [1.0, 1.18], pan: [0, 0, -20, 0] }],
    sfx: [['wind', 0, 3, 0.07], ['vox', 2.2, 'bark', 0.1], ['tick', 3.9, 0.1], ['tick', 4.9, 0.1], ['riser', 3.2, 2.6, 0.13]],
  },
  { // 7 – Dorf
    dur: 5.0,
    cap: tr(['Beyond the trees: *lights.* Humans.', 'Her one rule, taught without words: *stay away.*'],
      ['Hinter den Bäumen: *Lichter.* Menschen.', 'Ihre einzige Regel, ohne Worte gelehrt: *Halt dich fern.*']),
    capT: [0.1, 2.6],
    hud: HR(110, 130, 'PUP · WATCHING', 'WELPE · BEOBACHTET'),
    shots: [{ at: 0, img: WV + '08_village.jpg', z: [1.0, 1.2], pan: [0, 0, 0, -20] }],
    sfx: [['wind', 0, 3, 0.08], ['vox', 1.6, 'bark', 0.09], ['vox', 2.0, 'bark', 0.08], ['vox', 3.7, 'bark', 0.07]],
  },
  { // 8 – Weide
    dur: 6.5,
    cap: tr(['But hunger is louder than rules.', 'He *smells wool.* He doesn\'t know what *"owned"* means. To him, it is only *food.*'],
      ['Doch der Hunger ist lauter als jede Regel.', 'Er *riecht Wolle.* Was *„Besitz“* ist, weiß er nicht. Für ihn ist es nur *Futter.*']),
    capT: [0.1, 2.4],
    hud: HR(130, 175, 'PUP · HUNTING', 'WELPE · JAGD'),
    shots: [{ at: 0, img: WV + '09_pasture.jpg', z: [1.0, 1.3], pan: [0, 0, 0, 30] }],
    sfx: [['step', 0.4, 0.2], ['step', 1.1, 0.2], ['step', 1.8, 0.2], ['tick', 0.9, 0.16], ['tick', 2.0, 0.16], ['tick', 3.1, 0.16], ['tick', 4.2, 0.16], ['tick', 5.3, 0.16],
      ['pant', 2.4, 3.6, 0.1, 2.2], ['riser', 3.2, 3.2, 0.16], ['thud', 5.4, 0.3]],
  },
  { // 9 – Entdeckt
    dur: 4.5,
    cap: tr(['A shout. A dog. *A beam of light.*', 'The pack *runs.*'], ['Ein Ruf. Ein Hund. *Ein Lichtstrahl.*', 'Das Rudel *rennt.*']),
    capT: [0.1, 2.7],
    hud: HR(190, 215, 'PUP · FLEEING', 'WELPE · FLUCHT'),
    shots: [{ at: 0, img: WV + '10_flash.jpg', z: [1.0, 1.3], pan: [0, 0, 0, 40] }],
    sfx: [['click', 0.05, 0.4], ['vox', 0.1, 'bark', 0.55], ['vox', 0.45, 'bark', 0.5], ['vox', 0.85, 'bark', 0.45], ['gasp', 0.3, 0.3], ['whoosh', 0.3, 0.4, 0.5],
      ['steps', 0.7, 3.4, 0.34, 0.15], ['pant', 0.7, 3.6, 0.2, 3.8], ['crack', 1.3, 0.35], ['crack', 2.1, 0.3], ['vox', 2.0, 'bark', 0.3], ['vox', 2.8, 'bark', 0.22]],
    shake: [[0.1, 3.2, 14]],
  },
  { // 10 – beide Seiten
    dur: 5.5,
    cap: tr(['By morning, the village will call it *a crime.*', 'The forest will call it *hunger.*', '*Both are true.*'],
      ['Am Morgen nennt das Dorf es *ein Verbrechen.*', 'Der Wald nennt es *Hunger.*', '*Beides ist wahr.*']),
    capT: [0.1, 2.1, 3.7],
    hud: HR(150, 100, 'PUP · HIDING', 'WELPE · VERSTECK'),
    shots: [{ at: 0, img: WV + '11_dawn.jpg', z: [1.0, 1.16], pan: [0, 0, 20, 0] }],
    sfx: [['pant', 0, 1.8, 0.1, 2.0], ['wind', 0.5, 3.5, 0.07], ['vox', 3.0, 'whimper', 0.2], ['howl', 3.4, 2.0, 0.28]],
  },
  { // 11 – Fakt 2
    dur: 4.5,
    cap: tr(['In Germany, the leading cause of death for wolves is not the hunter.', '*It is the road.*'],
      ['In Deutschland ist die häufigste Todesursache für Wölfe nicht der Jäger.', '*Es ist die Straße.*']),
    capT: [0.1, 3.0],
    shots: [{ at: 0, img: WV + '04_cross.jpg', z: [1.3, 1.0], pan: [0, 0, 0, 0] }],
    sfx: [['truck', 0.6, 0.35, 3.6], ['whoosh', 2.6, 0.5, 0.4], ['boom', 3.0, 0.6]],
    shake: [[3.0, 0.4, 14]],
    fx: SRCL('Source: DBBW, Federal Wolf Documentation Centre', 'Quelle: DBBW, Bundesstelle Wolf'),
  },
  { // 12 – Ende: Scheinwerfer, dann Stille
    dur: 6.0, cutAt: 5.1,
    cap: tr(['He is two years old now. *Time to leave.*', 'Between him and a new home: *one road.*'],
      ['Er ist jetzt zwei Jahre alt. *Zeit zu gehen.*', 'Zwischen ihm und einem neuen Zuhause: *eine Straße.*']),
    capT: [0.1, 3.0],
    hud: HR(95, 175, 'WOLF · ALONE', 'WOLF · ALLEIN'),
    shots: [{ at: 0, img: WV + '12_alone.jpg', z: [1.0, 1.3], pan: [0, 0, 0, 0] }],
    sfx: [['step', 0.5, 0.2], ['step', 1.2, 0.2], ['step', 1.9, 0.2], ['truck', 2.2, 0.5, 5.4, 2.9], ['riser', 2.0, 3.1, 0.2], ['horn', 3.6, 0.7, 1.5], ['skid', 4.2, 0.35, 0.9]],
    shake: [[3.9, 1.2, 14]],
  },
  { // 13 – Abspann
    dur: 3.5,
    cap: tr(['Follow for more *wild stories.*'], ['Folge mir für mehr *wilde Geschichten.*']),
    capT: [0.2],
    shots: [{ at: 0, img: WV + '03_mother.jpg', z: [1.0, 1.1] }],
    sfx: [['howl', 0.2, 2.6, 0.3], ['sparkle', 1.4, 0.2]],
    fx: FOLLOW,
  },
];

histVideo({
  rain: true, noPill: true, captionStyle: 'serif', grade: 0.42, handheld: 1.5,
  mix: { sfx: 0.85, vox: 0.75, music: 1.2, master: 0.7 },
  music(at) {
    const T = at(SCENES.length), CUT = at(12, 5.1), M = [];
    // Bett: Regen, Drohnen, Wind laufen bis zum Aufprall, dann Stille
    M.push(['rain', 0, CUT, 0.06], ['drone', 0, CUT, 55, 0.09], ['drone', 0, CUT, 82.4, 0.04], ['pad', 0, CUT, [110, 130.8, 164.8], 0.03], ['wind', 0, 4, 0.05]);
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
    M.push(['pad', at(13), 3.5, [146.8, 174.6, 220], 0.04], ['drone', at(13), 3.5, 55, 0.05]);
    return M;
  },
  scenes: SCENES,
});
