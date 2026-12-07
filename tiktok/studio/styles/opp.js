// =====================================================================
//  VORLAGE „Your opp is a …“ – Story-Format (~65 s, Retro-Game-Look): Gusto + 4 Homies gegen einen Gegner.
//  Benutzung: videos/<name>.js enthält nur  oppVideo({ …Config… });   Beispiel: videos/trex_opp.js
//  Anleitung (Schritte, Beat-Plan, neuen Gegner zeichnen): vault/Opp-Vorlage.md
//
//  Gegner = Zeichenfunktion draw(o) mit derselben Schnittstelle wie trex() (styles/squad.js):
//    o = { x, y, s, rot, sx, sy, flip, t, walk, jaw, eye: 'blank'|'angry'|'dizzy'|'happy', look: [x, y], tail, armWave, bob }
//    Er schaut nach LINKS (zu den Homies), flip = nach rechts. s = 0.6 ist die Standardgröße (K = yard.s / 0.6 skaliert alles mit).
//
//  Config (* = Pflicht, sonst Standard in Klammern):
//   opp:     { name*, draw*, yard*: {x, y, s}, roar ('roar'), step ('stomp'), bite ('chomp'), anchor: { mouth, eat, star8, star9 }, shift: { szene: [dx, dy] } }
//   hook:    { cap*, capT, headline ('YOUR OPP: <NAME>') }
//   loadout: { cap*, items*: [[t => svg, 'LABEL'] ×4], tag*, stamp* (oder overlay: t => svg), phone: (x, y, s, t) => svg, sfx }
//   scout:   { cap*, rows*: [[label, wert] ×4], measure*, compare*: (x, y, s) => svg, banner* }
//   round1:  { cap*, hold*: [() => svg, () => svg], shot: (k, t, lt) => svg, eye: lt => 'blank'|'happy'|'angry'|'dizzy' ('blank') }
//   round2:  { cap*, mad ('HE MAD'), shot: (lt, t) => svg, sfx: [...] (Feuerwerk-Sounds) }
//   fact1:   { cap*, title*, value*, source*, cmp*: () => svg, camera: lt => ({x, y, z}) }
//   fact2:   { cap*, title*, value*, sub*, source*, twist ('PLOT TWIST'), chase: lt => x des Gegners (60), pace: Lauftempo (5.2), steps: [Schrittzeiten] }
//   fact3:   { cap*, source* }
//   win:     { cap*, prop: (t, smoke) => svg (Grill), food: (x, y, t) => svg (Burger), sfx: [...] (Grill-Sounds), label ('OPP: DEFEATED') }
//   outro:   { cap*, food: t => svg (Burger am Maul), note: 'kleiner Hinweistext' }
//   hp: [0.99, 0.97, 0.9] (HP-Stand nach Runde 1, Runde 2, Fakt 3)      dmg: ['-1', '-2', '-7'] (Schadenszahlen dazu)
//   scenes:  { 6: (szene, hilfen) => szene }   ersetzt eine Szene komplett
//   pillar, handle, mix, music, voice: optional (Standard wie im T-Rex-Video)
//  cap = Untertitel-Teile (Sternchen = Hervorhebung), capT = ihr Start in Sekunden. Gleich viele Teile wie die Szene Takte hat.
// =====================================================================
function oppVideo(cfg) {
  const need = (...ps) => ps.forEach(p => { if (p.split('.').reduce((o, k) => (o == null ? o : o[k]), cfg) == null) throw new Error('oppVideo: Pflichtfeld fehlt: ' + p); });
  need('opp.name', 'opp.draw', 'opp.yard', 'hook.cap', 'loadout.cap', 'loadout.items', 'loadout.tag', 'scout.cap', 'scout.rows', 'scout.measure', 'scout.compare', 'scout.banner',
    'round1.cap', 'round1.hold', 'round2.cap', 'fact1.cap', 'fact1.title', 'fact1.value', 'fact1.source', 'fact1.cmp', 'fact2.cap', 'fact2.title', 'fact2.value', 'fact2.sub',
    'fact2.source', 'fact3.cap', 'fact3.source', 'win.cap', 'outro.cap');
  if (!cfg.loadout.stamp && !cfg.loadout.overlay) need('loadout.stamp');
  const P = PILLARS[cfg.pillar || 'science'];
  const ORDER = ['tay', 'mikey', 'gusto', 'dre', 'sam'];
  const XS = [100, 250, 400, 550, 700];
  const GMAP = { hype: 'gusta', happy: 'gusta', shock: 'shock', scared: 'scream', cooked: 'worried', smirk: 'think' };

  function squad(t, o = {}) {
    const { y = 1180, s = 0.33, mood = 'happy', jit = false, poses = {}, xs = XS } = o;
    let out = '';
    ORDER.forEach((w, i) => {
      const q = poses[w] || {}, j = jit ? Math.sin(t * 40 + i * 1.7) * 5 : 0;
      const base = { x: xs[i] + j + (q.dx || 0), y: y + (q.dy || 0), s, t, armL: q.armL ?? 12, armR: q.armR ?? 12, legL: q.legL ?? 4, legR: q.legR ?? 4,
        look: q.look || [0, 0], prop: q.prop || '', rot: q.rot || 0, handL: q.handL || null, handR: q.handR || null };
      out += w === 'gusto' ? gusto({ ...base, mood: q.mood ? (GMAP[q.mood] || q.mood) : GMAP[mood] }) : homie({ ...base, who: w, mood: q.mood || mood });
    });
    return out;
  }
  const youTag = (x, y, k = 1) => scaleAt(x, y, k, labelTag(x - 52, y - 26, 'YOU', P.color, '#fff') + `<path d="M ${x - 12} ${y + 28} L ${x} ${y + 46} L ${x + 12} ${y + 28} Z" fill="${P.color}" stroke="${LN}" stroke-width="4"/>`);
  const dmg = (x, y, text, k) => k > 0 && k < 1 ? pixelText(x, y - k * 90, text, { size: 54, fill: '#FF2E4D', sw: 10, op: 1 - k * k }) : '';
  const source = (text, op = 1) => txt(540, 1268, text, { size: 26, fill: '#fff', stroke: LN, sw: 6, op });
  const YARD = cfg.opp.yard, K = YARD.s / 0.6, NAME = cfg.opp.name, LAB = 'OPP: ' + NAME;
  const ROAR = cfg.opp.roar || 'roar', STEP = cfg.opp.step || 'stomp', BITE = cfg.opp.bite || 'chomp';
  // Ankerpunkte, die vom Körperbau des Gegners abhängen (Standardwerte = T-Rex bei s 0.6)
  const A = { mouth: [480, 700], eat: [-385, -110], star8: [500, 620], star9: [-280, -260], ...(cfg.opp.anchor || {}) };
  const opp = o => cfg.opp.draw(o);
  const HP = cfg.hp || [0.99, 0.97, 0.9], DMG = cfg.dmg || ['-1', '-2', '-7'];
  const PROP = cfg.win.prop || ((t, smoke) => grill(560, 1060, 0.85, t, smoke));
  const FOOD = cfg.win.food || ((x, y, t) => burger(x + A.eat[0], y + A.eat[1] + 6 * Math.sin(t * 12), 0.5) + burger(450, 1150, 0.5) + burger(620, 1180, 0.5));
  const FOOD10 = (cfg.outro || {}).food || (t => burger(430, 748 + 6 * Math.sin(t * 12), 0.5));
  const PACE = cfg.fact2.pace || 5.2;
  const SH = n => (cfg.opp.shift || {})[n] || [0, 0];   // Feinschliff der festen Gegner-Positionen pro Szene
  const OVERLAY = cfg.loadout.overlay || (t => camcorder(t, cfg.loadout.stamp)), PHONE = cfg.loadout.phone || flipPhone;
  const cp = (sec, def, n) => {
    const capT = sec.capT || def;
    if (Array.isArray(sec.cap) && sec.cap.length !== capT.length) throw new Error(`oppVideo: Szene ${n}: cap hat ${sec.cap.length} Teile, capT ${capT.length}`);
    return { cap: sec.cap, capT };
  };
  const run = (t, ph) => ({ legL: 34 * Math.sin(t * 14 + ph), legR: -34 * Math.sin(t * 14 + ph), armL: 60 + 50 * Math.sin(t * 14 + ph), armR: 60 - 50 * Math.sin(t * 14 + ph) });

  // ---------- Chiptune-Musik ----------
  function chill(M, t0, t1) {
    const e = 60 / 96 / 2, CH = [[261.63, 329.63, 392, 493.88], [220, 261.63, 329.63, 392], [174.61, 220, 261.63, 329.63], [196, 246.94, 293.66, 329.63]], PAT = [0, 1, 2, 3, 2, 1, 2, 3];
    for (let x = t0, b = 0; x < t1 - 0.05; x += e, b++) {
      const ch = CH[Math.floor(b / 8) % 4];
      M.push(['chip', x, ch[PAT[b % 8]] * 2, 0.2, 0.03, 0.25]);
      if (b % 2 === 0) M.push(['tri', x, ch[0] / 2, 0.28, 0.06]);
      if (b % 2 === 1) M.push(['nhat', x, 0.012]);
    }
  }
  function tension(M, t0, t1) {
    const e = 60 / 100 / 2;
    for (let x = t0, b = 0; x < t1 - 0.05; x += e, b++) {
      M.push(['tri', x, b % 8 === 7 ? 58.27 : 55, 0.2, 0.08]);
      if (b % 2 === 0) M.push(['chip', x, [440, 523.25, 659.25, 523.25][(b / 2) % 4], 0.12, 0.02, 0.125]);
    }
  }
  function boss(M, t0, t1, vol = 1) {
    const s16 = 60 / 150 / 4, BASS = [55, 55, 65.41, 55, 73.42, 55, 82.41, 49];
    const LEAD = [440, 523.25, 587.33, 659.25, 783.99, 659.25, 587.33, 523.25, 440, 440, 392, 440, 523.25, 587.33, 659.25, 0];
    for (let x = t0, i = 0; x < t1 - 0.03; x += s16, i++) {
      const st = i % 16;
      if (st === 0 || st === 6 || st === 8) M.push(['nkick', x, 0.13 * vol]);
      if (st === 4 || st === 12) M.push(['nsnare', x, 0.065 * vol]);
      if (st % 2 === 0) M.push(['nhat', x, 0.016 * vol]);
      if (st % 2 === 0) M.push(['tri', x, BASS[(st / 2) % 8], s16 * 1.8, 0.08 * vol]);
      if (st % 2 === 0) { const f = LEAD[((Math.floor(i / 16) % 2) * 8 + st / 2) % 16]; if (f) M.push(['chip', x, f, s16 * 1.6, 0.026 * vol, 0.5]); }
    }
  }
  function victory(M, t0, t1, vol = 1) {
    const e = 60 / 132 / 2, ARP = [523.25, 659.25, 783.99, 1046.5, 783.99, 659.25, 880, 783.99];
    for (let x = t0, b = 0; x < t1 - 0.05; x += e, b++) {
      M.push(['chip', x, ARP[b % 8], 0.16, 0.026 * vol, 0.25]);
      if (b % 2 === 0) M.push(['tri', x, [130.81, 98, 110, 87.31][Math.floor(b / 8) % 4], 0.3, 0.07 * vol]);
      if (b % 4 === 0) M.push(['nkick', x, 0.09 * vol]);
      if (b % 2 === 1) M.push(['nhat', x, 0.014 * vol]);
    }
  }
  // at(szene, sekunde) = Zeitpunkt im fertigen Video (Szenenlängen passen sich der Erzählerstimme an, das Tempo bleibt)
  function musicEvents(at) {
    const M = [['tri', 0.0, 41.2, 2.6, 0.09], ['tri', 0.0, 55, 2.6, 0.05], ['riser', at(1) - 1.6, 1.6, 0.16]];
    boss(M, at(0, 2.4), at(1), 0.75); chill(M, at(1), at(2)); tension(M, at(2), at(3)); boss(M, at(3), at(5)); boss(M, at(5), at(6), 0.6); boss(M, at(6), at(8));
    victory(M, at(8, 1.5), at(9)); victory(M, at(9), at(10), 0.7);
    return M;
  }

  const spec = {
    pillar: cfg.pillar || 'science',
    handle: cfg.handle || '@explanationbyme',
    mix: cfg.mix || { sfx: 0.7, vox: 0.75, music: 1.25, master: 0.95 },
    music: cfg.music || musicEvents,
    // Erzählerstimme (align_voice.py): Zusatzpause nach jeder Szene (Gewicht) und Abstand Szenenstart -> erstes Wort
    voice: cfg.voice || { pause: [0.2, 0.4, 0.5, 0.8, 1.0, 0.5, 0.7, 0.9, 1.4, 0.6], firstWord: { 0: 0.3 } },
    scenes: [
      { // 1 – HOOK: dein neuer Opp ist ein T-Rex
        dur: 6.0, ...cp(cfg.hook, [0.15, 2.5, 3.6], 1),
        shake: [[0.5, 1.6, 16]],
        sfx: [['boom', 0, 0.35], [STEP, 0.15, 0.6], [ROAR, 0.5, 1.7, 0.85], ['vox', 0.7, 'scream2', 0.45], ['hit8', 2.8, 0.12], ['power8', 3.0, 0.1]],
        camera(lt) { return { x: 560, y: 960, z: 1.06 - 0.04 * prog(lt, 0, 6) }; },
        draw(lt, t) {
          const rise = ease.out(prog(lt, 0, 0.5)), roar = lt > 0.5 && lt < 2.2;
          return backyard(t) + opp({ ...YARD, y: lerp(1350, YARD.y, rise), t, jaw: roar ? 32 + 4 * Math.sin(t * 40) : 6, eye: roar ? 'angry' : 'blank', look: [-0.7, 0.4], tail: 6 * Math.sin(t * 2), armWave: 12 * Math.sin(t * 9) }) +
            squad(t, { mood: lt < 0.55 ? 'happy' : 'scared', jit: lt > 0.55 && lt < 2.6 });
        },
        fx(lt) {
          return headline(lt, cfg.hook.headline || 'YOUR OPP: ' + NAME, 'EXPLAINED', P.color) + (lt > 2.9 ? scaleAt(540, 370, popIn(lt, 2.9, 0.35), hpBar(170, 350, 740, LAB, 1)) : '') +
            (lt > 3.6 ? youTag(400, 1060, popIn(lt, 3.6, 0.35)) : '');
        },
      },
      { // 2 – Sommer 2007, Loadout
        dur: 6.5, ...cp(cfg.loadout, [0.1, 2.0, 3.4], 2),
        sfx: cfg.loadout.sfx || [['beep', 0.05, 0.1], ['lowbat', 0.6], ['lowbat', 1.4], ['hit8', 2.0, 0.08], ['coin8', 3.45], ['coin8', 3.85], ['coin8', 4.25], ['coin8', 4.65], ['vox', 2.3, 'hm', 0.4]],
        draw(lt, t) {
          let s = backyard(t) + `<rect x="-300" y="-300" width="1680" height="2520" fill="#FFB347" opacity="0.12"/>`;
          s += opp({ x: 1290 + SH(2)[0], y: 1110 + SH(2)[1], s: 0.6 * K, t, eye: 'blank', look: [-1, 0] });
          s += squad(t, { mood: lt < 2.0 ? 'hype' : 'smirk', poses: { gusto: { armR: 150, prop: lt < 2.2 ? PHONE(150, -20, 0.9, t) : '' }, tay: { armR: 160 }, sam: { armL: 160 } } });
          return s;
        },
        fx(lt, t) {
          let s = OVERLAY(t);
          if (lt < 2.0) s += scaleAt(540, 760, popIn(lt, 0.3, 0.4), PHONE(540, 760, 2.2, t));
          const kw = popIn(lt, 2.0, 0.4);
          if (lt >= 2.0) {
            let w = `<rect x="130" y="440" width="820" height="560" rx="10" fill="#1B1F4A" stroke="#fff" stroke-width="8"/>` + pixelText(540, 500, 'LOADOUT', { size: 46, fill: '#FFE16B' });
            const items = cfg.loadout.items.map(([f, label]) => [f(t), label]);
            items.forEach(([icon, label], i) => {
              const cx = 330 + (i % 2) * 420, cy = 640 + Math.floor(i / 2) * 210, k = popIn(lt, 3.4 + i * 0.4, 0.35);
              w += `<rect x="${cx - 190}" y="${cy - 90}" width="380" height="180" rx="8" fill="#2E3A6E" stroke="#fff" stroke-width="5"/>`;
              if (k > 0) w += scaleAt(cx, cy - 15, k, `<g transform="translate(${cx} ${cy - 25}) scale(0.7)">${icon}</g>` + pixelText(cx, cy + 62, label, { size: 22, sw: 6 }));
            });
            if (lt > 2.4) w += pixelBanner(cfg.loadout.tag, popIn(lt, 2.4, 0.3), '#FF2E4D', 980, 60);
            s += scaleAt(540, 720, kw, w);
          }
          return s;
        },
      },
      { // 3 – Scouting Report: Bus mit Zähnen
        dur: 6.0, ...cp(cfg.scout, [0.1, 3.0], 3),
        sfx: [['beep', 0.3, 0.08, 1200, 0.05], ['beep', 0.8, 0.08, 1200, 0.05], ['beep', 1.3, 0.08, 1200, 0.05], ['beep', 1.8, 0.08, 1200, 0.05], ['whoosh', 2.9, 0.3, 0.5], ['ding', 3.4, 0.2]],
        draw(lt, t) {
          let s = `<rect x="-300" y="-300" width="1680" height="2520" fill="#1E1446"/>`;
          for (let i = 0; i < 40; i++) s += `<circle cx="${rnd(i) * 1080}" cy="${rnd(i + 9) * 800}" r="${1.5 + rnd(i + 2) * 2.5}" fill="#FFF2B0" opacity="0.6"/>`;
          s += `<rect x="-300" y="900" width="1680" height="1200" fill="#2B1660"/>`;
          for (let i = -10; i <= 10; i++) s += lineP(`M ${540 + i * 40} 900 L ${540 + i * 260} 1950`, 3, '#FF5CC8');
          for (let j = 0; j < 9; j++) { const y = 900 + Math.pow(j / 8, 2) * 1000 + ((t * 120) % 125) * (j / 8); s += lineP(`M -300 ${y} H 1380`, 3, '#FF5CC8'); }
          s += opp({ x: 770 + SH(3)[0], y: 1090 + SH(3)[1], s: 0.42 * K, t, eye: 'blank', look: [-1, 0], walk: 0, tail: 4 * Math.sin(t * 2) });
          const bx = lerp(-500, 260, ease.out(prog(lt, 2.9, 0.6)));
          s += cfg.scout.compare(bx, 1140, 0.5);
          if (lt > 1.3) s += lineP('M 470 860 H 1010', 6, '#FFE16B') + lineP('M 470 840 V 880 M 1010 840 V 880', 6, '#FFE16B') + pixelText(740, 820, cfg.scout.measure, { size: 26, fill: '#FFE16B', sw: 6 });
          return s;
        },
        fx(lt) {
          let w = `<rect x="150" y="380" width="780" height="360" rx="10" fill="#1B1F4A" stroke="#fff" stroke-width="8"/>` + pixelText(540, 435, 'BOSS: ' + NAME, { size: 44, fill: '#FF2E4D' });
          const rows = cfg.scout.rows;
          rows.forEach(([a, b], i) => { if (lt > 0.3 + i * 0.5) w += pixelText(200, 515 + i * 60, a, { size: 28, anchor: 'start', sw: 6 }) + pixelText(880, 515 + i * 60, b, { size: 28, anchor: 'end', sw: 6, fill: b === '???' ? '#8FD8FF' : '#FFE16B' }); });
          return scaleAt(540, 560, popIn(lt, 0, 0.4), w) + (lt > 3.2 ? pixelBanner(cfg.scout.banner, popIn(lt, 3.2, 0.35), '#FFE16B', 1240, 40) : '');
        },
      },
      { // 4 – Runde 1: Wasserpistolen
        dur: 6.0, ...cp(cfg.round1, [0.1, 2.0, 3.8], 4),
        sfx: [['hit8', 0.05, 0.12], ['vox', 0.55, 'ayy', 0.45], ['squirt', 0.6, 1.4, 0.3], ['squirt', 0.75, 1.3, 0.25], ['hit8', 2.05, 0.1], ['vox', 3.9, 'ugh', 0.45]],
        draw(lt, t) {
          const aim = lt > 0.5 && lt < 2.6, gunT = cfg.round1.hold[0](), gunM = cfg.round1.hold[1]();
          let s = backyard(t) + opp({ ...YARD, t, eye: cfg.round1.eye ? cfg.round1.eye(lt) : 'blank', look: [-0.8, 0.3], tail: 5 * Math.sin(t * 2) });
          s += squad(t, { mood: lt < 3.7 ? 'hype' : 'cooked', poses: { tay: aim ? { armR: 95, prop: gunT } : {}, mikey: aim ? { armR: 95, prop: gunM } : {} } });
          if (aim) { const k = prog(lt, 0.55, 0.4); s += cfg.round1.shot ? cfg.round1.shot(k, t, lt) : waterArc(100 + 130, 1180 + 50, 600, 700, k, t) + waterArc(250 + 130, 1180 + 50, 640, 730, k, t + 0.2); }
          return s;
        },
        fx(lt) {
          return pixelBanner('ROUND 1', lt < 1.1 ? popIn(lt, 0, 0.3) : 1 - prog(lt, 1.1, 0.2)) + hpBar(170, 350, 740, LAB, lt < 2.05 ? 1 : HP[0], '#E84855', lt > 2.05 && lt < 2.3 ? 1 : 0) +
            dmg(640, 640, DMG[0], prog(lt, 2.05, 0.9));
        },
      },
      { // 5 – Runde 2: Feuerwerk -> er ist sauer
        dur: 6.0, ...cp(cfg.round2, [0.1, 2.2, 3.3], 5),
        shake: [[2.2, 1.4, 18], [3.6, 0.2, 10], [4.2, 0.2, 10], [4.8, 0.2, 10], [5.4, 0.2, 10]],
        sfx: cfg.round2.sfx || [['hit8', 0.05, 0.12], ['firework', 0.6, 0.5], ['firework', 0.85, 0.45], ['hit8', 1.45, 0.1], ['vox', 2.25, 'gasp', 0.5], [ROAR, 2.2, 1.6, 0.9], ['vox', 2.6, 'scream2', 0.4],
          [STEP, 3.6, 0.6], [STEP, 4.2, 0.6], [STEP, 4.8, 0.6], [STEP, 5.4, 0.6]],
        draw(lt, t) {
          const angry = lt > 2.1, roar = lt > 2.2 && lt < 3.5, step = prog(lt, 3.5, 2.5);
          let s = backyard(t);
          s += opp({ ...YARD, x: lerp(YARD.x, 780, step), y: YARD.y + lerp(0, 60, step), s: lerp(0.6 * K, 0.66 * K, step), t, walk: lt > 3.5 ? (lt - 3.5) * 5.2 : 0, jaw: roar ? 34 + 4 * Math.sin(t * 40) : angry ? 10 : 0, eye: angry ? 'angry' : 'blank', look: [-0.8, 0.4], tail: 8 * Math.sin(t * 3) });
          if (cfg.round2.shot) s += cfg.round2.shot(lt, t); else for (const [x0, d, col] of [[550, 0, '#FF5C8A'], [700, 0.25, '#FFE16B']]) {
            const k = prog(lt, 0.6 + d, 0.6);
            if (k > 0 && k < 1) s += rocket(lerp(x0 + 40, 600 + d * 160, k), lerp(1150, 640, k), 0.8, -20 + d * 60);
            s += fireworkBurst(600 + d * 160, 620, 220, prog(lt, 1.25 + d, 0.8), col);
          }
          s += squad(t, { mood: lt < 2.1 ? 'hype' : 'scared', jit: lt > 2.2 });
          return s;
        },
        fx(lt) {
          return pixelBanner('ROUND 2', lt < 1.1 ? popIn(lt, 0, 0.3) : 1 - prog(lt, 1.1, 0.2)) + hpBar(170, 350, 740, LAB, lt < 1.45 ? HP[0] : HP[1], '#E84855', lt > 1.45 && lt < 1.7 ? 1 : 0) +
            dmg(640, 600, DMG[1], prog(lt, 1.45, 0.9)) + (lt > 2.3 && lt < 3.4 ? pixelBanner((cfg.round2.mad || 'HE MAD'), popIn(lt, 2.3, 0.3), '#FF2E4D', 1000, 64) : '');
        },
      },
      { // 6 – Beißkraft: Elefant auf einem Zahn
        dur: 7.0, ...cp(cfg.fact1, [0.1, 3.9], 6),
        shake: [[0.85, 0.4, 20]],
        sfx: [['whoosh', 0.3, 0.3, 0.5], [BITE, 0.85, 0.75], ['vox', 1.0, 'gasp', 0.45], ['ticks', 1.8, 1.4, 0.06, 0.07], ['hit8', 3.25, 0.12], [STEP, 3.95, 0.5]],
        camera(lt) { if (cfg.fact1.camera) return cfg.fact1.camera(lt); const k = ease.inOut(prog(lt, 1.5, 0.8)); return { x: lerp(560, 600, k), y: lerp(700, 760, k), z: lerp(1.75, 1.3, k) }; },
        draw(lt, t) {
          const jaw = lt < 0.85 ? 32 * ease.out(prog(lt, 0.1, 0.4)) : lt < 1.0 ? 32 * (1 - prog(lt, 0.85, 0.12)) : 6 + 4 * Math.sin(t * 10);
          let s = backyard(t) + opp({ ...YARD, t, jaw, eye: 'angry', look: [-0.6, 0.6], tail: 5 * Math.sin(t * 2) });
          const fk = prog(lt, 0.3, 0.55);
          if (fk > 0 && fk < 1) s += foamBlaster(lerp(300, A.mouth[0] - 10, fk), lerp(1050, A.mouth[1] - 10, fk) - Math.sin(fk * Math.PI) * 120, 0.55, fk * 360);
          if (lt > 0.87) for (let i = 0; i < 8; i++) { const k = prog(lt, 0.87, 0.9); if (k < 1) s += `<rect x="${A.mouth[0] + Math.cos(i) * k * 220}" y="${A.mouth[1] + Math.sin(i * 1.7) * k * 160 + k * k * 200}" width="26" height="18" rx="4" fill="${i % 2 ? '#FF9F1C' : '#FFE16B'}" stroke="${LN}" stroke-width="3" opacity="${1 - k}"/>`; }
          return s + squad(t, { mood: 'shock' });
        },
        fx(lt) {
          if (lt < 1.6) return '';
          const k = popIn(lt, 1.6, 0.4), fill = ease.out(prog(lt, 1.8, 1.4));
          let w = `<rect x="110" y="880" width="860" height="360" rx="10" fill="#1B1F4A" stroke="#fff" stroke-width="8"/>` + pixelText(540, 930, cfg.fact1.title, { size: 40, fill: '#FF2E4D' });
          w += `<rect x="150" y="980" width="500" height="56" fill="${LN}" stroke="#fff" stroke-width="5"/><rect x="160" y="990" width="${480 * fill}" height="36" fill="${fill > 0.97 ? '#FF2E4D' : '#FFE16B'}"/>`;
          w += pixelText(400, 1080, cfg.fact1.value, { size: 26, fill: '#FFE16B', sw: 6 }) + (fill > 0.97 ? pixelText(400, 1140, 'MAX!', { size: 34, fill: '#FF2E4D', sw: 8 }) : '');
          if (lt > 3.9) w += scaleAt(810, 1090, popIn(lt, 3.9, 0.4), cfg.fact1.cmp());
          return scaleAt(540, 1060, k, w) + source(cfg.fact1.source, prog(lt, 2, 0.4) * 0.9);
        },
      },
      { // 7 – Lauf! T-Rex kann nicht richtig rennen
        dur: 7.0, ...cp(cfg.fact2, [0.1, 1.3, 4.6], 7),
        sfx: [['vox', 0.15, 'scream2', 0.45], ['whoosh', 0.1, 0.3, 0.5], ...(cfg.fact2.steps || [0.4, 1.0, 1.6, 2.2, 2.8, 3.4, 4.0, 4.6, 5.2, 5.8, 6.4]).map(x => [STEP, x, 0.45]), ['hit8', 1.35, 0.1], ['power8', 4.65, 0.1]],
        draw(lt, t) {
          let s = streetScroll(t, lt * 900);
          s += opp({ x: (cfg.fact2.chase ? cfg.fact2.chase(lt) : 60) + SH(7)[0], y: 1110 + SH(7)[1], s: 0.55 * K, flip: true, t, walk: t * PACE, jaw: 14 + 6 * Math.sin(t * 6), eye: 'angry', look: [0.8, 0.2], bob: 6 * Math.sin(t * PACE * 2), tail: 6 * Math.sin(t * 5) });
          const xs = [560, 680, 800, 920, 1010];
          ORDER.forEach((w, i) => {
            const r = run(t, i * 1.3), y = 1180 + Math.abs(Math.sin(t * 14 + i * 1.3)) * -14;
            s += w === 'gusto' ? gusto({ x: xs[i] - 40, y, s: 0.3, t, mood: 'scream', ...r, look: [-0.8, 0] }) : homie({ x: xs[i] - 40, y, s: 0.3, t, who: w, mood: 'scared', ...r, look: [-0.8, 0] });
          });
          for (let i = 0; i < 6; i++) { const y = 980 + i * 50, x = wrap(rnd(i) * 1080 - t * 1600, 1300, 100); s += lineP(`M ${x} ${y} H ${x + 120}`, 5, '#fff').replace('<path', '<path opacity="0.5"'); }
          return s;
        },
        fx(lt) {
          let s = lt > 1.3 && lt < 2.5 ? pixelBanner((cfg.fact2.twist || 'PLOT TWIST'), popIn(lt, 1.3, 0.3), '#FFE16B', 560, 60) : '';
          if (lt > 4.6) {
            const w = `<rect x="200" y="420" width="680" height="230" rx="10" fill="#1B1F4A" stroke="#fff" stroke-width="8"/>` + pixelText(540, 470, cfg.fact2.title, { size: 32, fill: '#FF2E4D' }) +
              pixelText(540, 545, cfg.fact2.value, { size: 56, fill: '#FFE16B', sw: 10 }) + pixelText(540, 612, cfg.fact2.sub, { size: 26, sw: 6 });
            s += scaleAt(540, 535, popIn(lt, 4.6, 0.35), w) + source(cfg.fact2.source, 0.9);
          }
          return s;
        },
      },
      { // 8 – Zickzack: großer Körper, langsame Drehung
        dur: 6.0, ...cp(cfg.fact3, [0.1, 2.8, 4.4], 8),
        sfx: [...[2.8, 3.25, 3.7, 4.15, 4.6, 5.05].map(x => ['whoosh', x, 0.22, 0.35]), ['vox', 3.2, 'woo', 0.45], ['hit8', 4.45, 0.12], ['power8', 4.5, 0.1], [STEP, 0.5, 0.5], [STEP, 1.6, 0.5]],
        draw(lt, t) {
          let s = backyard(t);
          const turn = lt < 2.8 ? Math.cos(lt * 1.1) : Math.cos(2.8 * 1.1 + (lt - 2.8) * 2.4);
          const dizzy = lt > 4.3;
          s += opp({ x: 700, y: 930 + (dizzy ? 10 * Math.sin(t * 5) : 0), s: 0.58 * K, sx: Math.max(0.15, Math.abs(turn)), flip: turn > 0 ? false : true, t, eye: dizzy ? 'dizzy' : 'angry', jaw: dizzy ? 18 : 8, rot: dizzy ? 6 * Math.sin(t * 4) : 0, look: [-0.5, 0.2] });
          if (dizzy) s += dizzyStars(A.star8[0], A.star8[1], t);
          ORDER.forEach((w, i) => {
            const zig = lt > 2.8 ? Math.sin((lt - 2.8) * 4.2 + i * 1.2) : 0, x = (lt > 2.8 ? 540 + zig * 380 : XS[i]) , y = 1180 + (i % 2) * 30;
            const r = lt > 2.8 ? run(t, i) : {};
            const o = { x, y, s: 0.33, t, ...r, look: [zig > 0 ? 1 : -1, 0] };
            s += w === 'gusto' ? gusto({ ...o, mood: lt > 2.8 ? 'gusta' : 'worried' }) : homie({ ...o, who: w, mood: lt > 2.8 ? 'hype' : 'cooked' });
          });
          return s;
        },
        fx(lt) {
          return hpBar(170, 350, 740, LAB, lt < 4.45 ? HP[1] : HP[2], '#E84855', lt > 4.45 && lt < 4.7 ? 1 : 0) + (lt > 3.4 ? pixelBanner('COMBO x5', popIn(lt, 3.4, 0.3), '#2EE6A6', 560, 64) : '') +
            dmg(540, 640, DMG[2], prog(lt, 4.45, 0.9)) + source(cfg.fact3.source, prog(lt, 0.3, 0.4) * 0.9);
        },
      },
      { // 9 – Sieg: Grill + Burger = W
        dur: 8.5, ...cp(cfg.win, [0.1, 2.6, 5.4], 9),
        shake: [[1.35, 0.5, 22]],
        sfx: cfg.win.sfx || [[STEP, 0.3, 0.55], [STEP, 0.75, 0.55], ['crash', 1.35, 0.55], ['vox', 1.5, 'gasp', 0.4], ['sizzle', 2.4, 5.5, 0.12], [BITE, 2.9, 0.4], [BITE, 3.6, 0.4], [BITE, 4.3, 0.4],
          ['vox', 3.0, 'mmm', 0.5], ['coin8', 3.0, 0.1], ['fanfare', 5.4, 0.09], ['vox', 5.6, 'woo', 0.45], ['vox', 6.1, 'ayy', 0.45], [BITE, 6.8, 0.35]],
        draw(lt, t) {
          let s = backyard(t) + PROP(t, lt < 1.3);
          const walkK = prog(lt, 0, 1.0), fall = ease.in(prog(lt, 1.0, 0.35)), up = ease.out(prog(lt, 2.4, 0.6));
          const rot = -32 * fall + 24 * up, x = lerp(900, 760, walkK), y = YARD.y + 90 * fall - 50 * up;
          const eating = lt > 2.6, chew = eating ? 10 + 10 * Math.sin(t * 12) : 0;
          s += opp({ x, y, s: YARD.s, rot, t, walk: lt < 1.0 ? lt * 6 : 0, jaw: lt < 1.0 ? 6 : lt < 2.4 ? 20 : chew, eye: lt < 1.3 ? 'angry' : lt < 2.4 ? 'dizzy' : 'happy', tail: 10 * Math.sin(t * (eating ? 6 : 2)) });
          if (lt > 1.3 && lt < 2.4) s += dizzyStars(x + A.star9[0], y + A.star9[1], t);
          s += dust(620, 1110, prog(lt, 1.3, 1.0));
          if (eating) s += FOOD(x, y, t);
          const party = lt > 5.4;
          ORDER.forEach((w, i) => {
            const hop = party ? -Math.abs(Math.sin(t * 8 + i)) * 40 : 0;
            const o = { x: XS[i] - 60, y: 1190 + hop, s: 0.33, t, armL: party ? 160 : 12, armR: party ? 160 : 12 };
            s += w === 'gusto' ? gusto({ ...o, mood: party ? 'gusta' : lt > 1.3 ? 'shock' : 'worried' }) : homie({ ...o, who: w, mood: party ? 'hype' : lt > 1.3 ? 'shock' : 'scared' });
          });
          return s + (party ? confetti(t) : '');
        },
        fx(lt) {
          const pct = lt < 3.0 ? HP[2] : 0;
          let s = hpBar(170, 350, 740, lt < 3.0 ? LAB : (cfg.win.label || 'OPP: DEFEATED'), pct, '#E84855', lt > 3.0 && lt < 3.25 ? 1 : 0);
          if (lt > 5.4) s += pixelBanner('STAGE CLEAR!', popIn(lt, 5.4, 0.35), '#FFE16B', 560, 62) + scaleAt(540, 700, popIn(lt, 6.0, 0.35), pixelText(540, 700, '+1000 AURA', { size: 50, fill: '#2EE6A6', sw: 10 }));
          return s;
        },
      },
      { // 10 – W or L? + ganz kurzer Abo-Aufruf
        dur: 6.0, ...cp(cfg.outro, [0.2, 2.9], 10),
        sfx: [['coin8', 0.25], ['coin8', 0.5], ['pop', 2.95], ['pop', 3.3], ['click', 4.6], ['ding', 4.65], ['vox', 1.2, 'mmm', 0.35]],
        draw(lt, t) {
          let s = backyard(t) + PROP(t, true);
          s += opp({ x: 820 + SH(10)[0], y: 860 + SH(10)[1], s: YARD.s, rot: -8, t, jaw: 10 + 10 * Math.sin(t * 12), eye: 'happy', tail: 10 * Math.sin(t * 6) }) + FOOD10(t);
          return s + squad(t, { mood: 'happy', xs: [60, 190, 320, 450, 580] });
        },
        fx(lt) {
          const k = popIn(lt, 0.2, 0.4);
          const btn = (x, label, col) => `<rect x="${x - 120}" y="420" width="240" height="200" rx="16" fill="${col}" stroke="${LN}" stroke-width="8"/>` + pixelText(x, 525, label, { size: 110, sw: 12 });
          return scaleAt(540, 520, k, btn(360, 'W', '#2EC27E') + btn(720, 'L', '#E84855') + pixelText(540, 525, 'OR', { size: 40, sw: 8 })) +
            (lt > 2.9 ? followCTA(lt - 2.9, P.color, SPEC.handle, 'FOLLOW', 'FOLLOWING', 1.7) : '') + ((cfg.outro || {}).note ? txt(540, 350, cfg.outro.note, { size: 34, fill: '#fff', stroke: LN, sw: 7, op: 0.95 }) : '');
        },
      },
    ],
  };
  // Einzelne Szenen ersetzen: scenes: { 6: (szene, hilfen) => neueSzene }
  Object.entries(cfg.scenes || {}).forEach(([n, f]) => { spec.scenes[n - 1] = f(spec.scenes[n - 1], { P, opp, squad, ORDER, XS, YARD, K, NAME, LAB, A, run, dmg, source, youTag, HP, DMG }); });
  VIDEO(spec);
}
