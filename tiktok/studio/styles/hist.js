// =====================================================================
//  Geschichts-Kanal: KI-Standbilder mit Kamerafahrt, Untertitel, Musik – histVideo(cfg)
//  Bilder: tiktok/studio/assets/<ordner>/, erzeugt mit tiktok/studio/fal_gen.sh (Bild 9:16, 720x1280)
//  cfg: { pillar?, handle?, mix?, music(at)?, mute(at)? (Liste [[von, bis], …] in Videosekunden, dort harte Stille mit 4-ms-Rampen), voice?, embers? (schwebende Glut), handheld? (Wackeln, Standard 1), rain? (Regen), grade? (Stärke des dunklen Verlaufs, Standard 0.78), noPill? (kein Label oben), captionStyle? ('serif' = Stil der Referenz), scenes: [scene] }
//  scene: { dur, cap[], capT[], sfx[], shake[], trans?, fx(lt)?, hud?: { bpm:[von,bis], label },
//           shots: [{ at, img | tri:[{img, cx} x3], z:[von,bis], pan:[dx0,dy0,dx1,dy1] }] }
//  shot.over?(lokaleZeit, t) => SVG-Text, wird in Bildkoordinaten über das Standbild gelegt (z. B. blinkende Augen), bewegt sich mit der Kamera
//  shot.svg?(lokaleZeit, t) => SVG-Text statt Standbild (reine Vektorzeichnung, keine KI-Bilder; Helfer in styles/toon.js), Zeichenfläche 1080×1920 plus Rand für die Kamera
//  tri = drei Streifen nebeneinander (cx = Mitte der Hauptfigur im Bild, 0..1080), label: [3 Texte]
// =====================================================================
PILLARS.hist = { label: 'MEN OF HISTORY', de: 'MÄNNER DER GESCHICHTE', color: '#B8742A', icon: 'shield' };

function histVideo(cfg) {
  const A = 'assets/', GOLD = '#E0B25A';
  const img = (src, dx = 0, dy = 0) => {   // 8 % Rand: Platz für die Kamerafahrt, oben ausgerichtet (unten bleibt Reserve)
    const w = 1080 * 1.08, h = 1920 * 1.08;
    return `<image href="${A}${src}" x="${(1080 - w) / 2 + dx}" y="${dy}" width="${w}" height="${h}" preserveAspectRatio="xMidYMin slice"/>`;
  };
  const strip = (t, i) => `<clipPath id="hs${i}"><rect x="${i * 360}" y="0" width="360" height="1920"/></clipPath>` +
    `<g clip-path="url(#hs${i})"><image href="${A}${t.img}" x="${i * 360 + 180 - t.cx}" y="${t.dy || 0}" width="1080" height="1920" preserveAspectRatio="xMidYMin slice"/></g>`;
  const drawShot = sh => sh.tri
    ? sh.tri.map(strip).join('') + [360, 720].map(x => `<rect x="${x - 5}" y="0" width="10" height="1920" fill="${INK}"/><rect x="${x - 2}" y="0" width="4" height="1920" fill="${GOLD}"/>`).join('')
    : img(sh.img, sh.dx || 0, sh.dy || 0);
  const gb = cfg.grade === undefined ? 0.78 : cfg.grade, gv = cfg.grade === undefined ? 0.55 : cfg.grade * 0.75;
  const grade = `<defs><linearGradient id="hgb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="${gb}"/></linearGradient>` +
    `<radialGradient id="hgv" cx="0.5" cy="0.45" r="0.75"><stop offset="0.55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="${gv}"/></radialGradient></defs>` +
    `<rect x="0" y="980" width="1080" height="940" fill="url(#hgb)"/><rect width="1080" height="1920" fill="url(#hgv)"/>`;
  const embers = t => {   // schwebende Glut für den mystischen Look (cfg.embers: true)
    let o = '';
    for (let i = 0; i < 28; i++) {
      const sp = 40 + ((i * 37) % 50), x = (i * 131) % 1080 + Math.sin(t * 0.8 + i) * 30, y = 1920 - ((t * sp + (i * 97) % 1900) % 2000);
      o += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${2 + (i * 13) % 4}" fill="${cfg.embersColor || '#FFB347'}" opacity="${Math.max(0.1, 0.35 + 0.4 * Math.sin(t * 3 + i)).toFixed(2)}"/>`;
    }
    return o;
  };
  // Regen (cfg.rain): schräge Streifen, die schnell nach unten fallen
  const rain = t => {
    let o = '';
    for (let i = 0; i < 46; i++) {
      const sp = 1500 + ((i * 53) % 1100), len = 70 + ((i * 29) % 140), x = ((i * 97) % 1160) - 40 - t * 70, y = ((t * sp + i * 211) % 2300) - 200;
      o += `<line x1="${(((x % 1160) + 1160) % 1160 - 40).toFixed(1)}" y1="${y.toFixed(1)}" x2="${(((x % 1160) + 1160) % 1160 - 40 - len * 0.09).toFixed(1)}" y2="${(y + len).toFixed(1)}" stroke="#DCEEFF" stroke-width="${2 + (i % 3)}" stroke-linecap="round" opacity="${(0.10 + ((i * 7) % 10) / 55).toFixed(2)}"/>`;
    }
    return o;
  };
  // Reihen-Plakette (cfg.series = { label, part }): „HORROR-STORIES · TEIL 1“, oben mittig und durchgehend sichtbar, damit die Nummer auch im Cover-Bild steht
  const series = () => (!cfg.series || window.NO_SERIES) ? '' : cfg.series.light ?
    // helle Fassung für die Alltags-Folgen: gelbe Plakette mit dunkler Kontur (cfg.series.light = true)
    `<g><rect x="330" y="200" width="420" height="118" rx="22" fill="#ffcf3f" stroke="#05040b" stroke-width="8"/>` +
    txt(540, 234, cfg.series.label, { size: 26, family: 'Montserrat', weight: 900, fill: '#05040b', sw: 0, ls: 6 }) +
    txt(540, 286, `${tr('PART', 'TEIL')} ${cfg.series.part}`, { size: 58, family: 'Montserrat', weight: 900, fill: '#fff', stroke: '#05040b', sw: 9 }) + '</g>' :
    `<g opacity="0.94"><rect x="330" y="200" width="420" height="118" rx="16" fill="#0a070b" fill-opacity="0.74" stroke="#b3121c" stroke-width="5"/>` +
    txt(540, 234, cfg.series.label, { size: 26, family: 'Montserrat', weight: 800, fill: '#e9e2d4', sw: 0, ls: 6 }) +
    txt(540, 286, `${tr('PART', 'TEIL')} ${cfg.series.part}`, { size: 58, family: 'Montserrat', weight: 900, fill: '#fff', stroke: '#7a0008', sw: 7 }) + '</g>';
  // Herzfrequenz-Anzeige (scene.hud = { bpm: [von, bis], label }), Stil der Referenz
  const hud = (s, lt, t) => {
    if (!s.hud) return '';
    const bpm = Math.round(lerp(s.hud.bpm[0], s.hud.bpm[1], clamp(lt / s.dur))), ph = (t * bpm / 60) % 1, pulse = 1 + 0.045 * Math.exp(-ph * 9);
    return txt(70, 700, tr('HEART RATE', 'HERZFREQUENZ'), { size: 26, family: 'Montserrat', weight: 600, anchor: 'start', fill: 'rgba(255,255,255,0.88)', sw: 0, ls: 7 }) +
      `<g transform="translate(70 770) scale(${pulse.toFixed(3)}) translate(-70 -770)">${txt(70, 770, bpm + ' BPM', { size: 86, family: 'LibreBaskerville', weight: 400, anchor: 'start', fill: '#fff', stroke: 'rgba(0,0,0,0.5)', sw: 8 })}</g>` +
      txt(70, 836, s.hud.label, { size: 26, family: 'Montserrat', weight: 500, anchor: 'start', fill: 'rgba(255,255,255,0.78)', sw: 0, ls: 6 });
  };
  // Handkamera: minimales Wackeln (Pixel bzw. Grad), cfg.handheld = Stärke (0 = aus, 1 = Standard)
  const hh = cfg.handheld === undefined ? 1 : cfg.handheld;
  const jit = t => ({
    x: hh * (2.4 * Math.sin(t * 1.9 + 0.7) + 1.3 * Math.sin(t * 5.1)),
    y: hh * (2.2 * Math.sin(t * 1.5) + 1.2 * Math.sin(t * 4.3 + 1.1)),
    r: hh * (0.10 * Math.sin(t * 1.2 + 2) + 0.05 * Math.sin(t * 3.9)),
  });
  // Dauer-Vibration (schnell, spürbar): macht das Bild lebendiger. cfg.vibrate = Stärke (0 = aus, Standard 0,325 = Spitze ≈ 2,2 px; 1 = ≈ 7 px)
  const vb = cfg.vibrate === undefined ? 0.325 : cfg.vibrate;
  const vib = t => ({
    x: vb * (3.4 * Math.sin(t * 49.7 + 0.3) + 2.2 * Math.sin(t * 66.1 + 1.9) + 1.2 * Math.sin(t * 78.3)),
    y: vb * (3.4 * Math.sin(t * 53.3 + 2.2) + 2.2 * Math.sin(t * 71.9 + 0.6) + 1.2 * Math.sin(t * 81.7 + 1.4)),
    r: vb * 0.12 * Math.sin(t * 58.3 + 1.1),
  });
  // Takt-Puls: cfg.pulse = { bpm, amt, start } lässt die Kamera auf jedem Schlag kurz hineinzoomen und abklingen
  const pulseAt = t => { const P = cfg.pulse; if (!P || t < (P.start || 0)) return 0; const per = 60 / P.bpm; return P.amt * Math.exp(-(((t - (P.start || 0)) % per)) * 7); };
  const shotAt = (s, lt) => { let k = 0; s.shots.forEach((sh, i) => { if (lt >= sh.at) k = i; }); return k; };
  const scenes = cfg.scenes.map(s => {
    s.shots.forEach((sh, i) => { sh.end = i + 1 < s.shots.length ? s.shots[i + 1].at : s.dur; });
    return {
      dur: s.dur, cap: s.cap, capT: s.capT, sfx: s.sfx, shake: s.shake, trans: s.trans || 'flash', transColor: '#000', zoom: 0,
      draw(lt, t) { const sh = s.shots[shotAt(s, lt)]; return `<rect width="1080" height="1920" fill="#000"/>` + (sh.svg ? sh.svg(lt - sh.at, t) : drawShot(sh)) + (sh.over ? sh.over(lt - sh.at, t) : ''); },   // over: Zeichnung in Bildkoordinaten über dem Standbild (bewegt sich mit der Kamera)
      camera(lt, t) {
        const sh = s.shots[shotAt(s, lt)], p = ease.inOut(prog(lt, sh.at, sh.end - sh.at)), z = sh.z || [1.02, 1.12], pan = sh.pan || [0, 0, 0, 0], j = jit(t), v = vib(t);
        return { x: 540 + lerp(pan[0], pan[2], p) + j.x + v.x, y: 960 + lerp(pan[1], pan[3], p) + j.y + v.y, z: lerp(z[0], z[1], p) * (1 + 0.02 * Math.min(vb, 1.5)) * (1 + pulseAt(t)), r: j.r + v.r };
      },
      fx(lt, t) {
        const sh = s.shots[shotAt(s, lt)];
        const labels = sh.tri && sh.label ? sh.label.map((l, i) => txt(i * 360 + 180, 345, l, { size: 38, fill: '#fff', stroke: INK, sw: 8, op: clamp((lt - sh.at) * 4) })).join('') : '';
        return grade + (cfg.embers ? embers(t) : '') + (cfg.rain ? rain(t) : '') + labels + (cfg.hudAlpha === undefined ? hud(s, lt, t) : `<g opacity="${cfg.hudAlpha}">${hud(s, lt, t)}</g>`) + (s.fx ? s.fx(lt) : '') + series();
      },
    };
  });
  const urls = [];
  cfg.scenes.forEach(s => s.shots.forEach(sh => (sh.tri ? sh.tri.map(t => t.img) : sh.img ? [sh.img] : []).forEach(u => urls.push(A + u))));
  window.PRELOAD = () => Promise.all([...new Set(urls)].map(u => new Promise(r => { const i = new Image(); i.onload = () => (i.decode ? i.decode().then(r, r) : r()); i.onerror = r; i.src = u; })));
  VIDEO({
    pillar: cfg.pillar || 'hist',
    noPill: !!cfg.noPill,
    captionStyle: cfg.captionStyle,
    handle: cfg.handle || tr('Eye of the Animal', 'Auge des Tieres'),
    mix: cfg.mix || { sfx: 0.8, vox: 0.75, music: 1.3, master: 0.95 },
    music: cfg.music || (() => []),
    mute: cfg.mute,
    voice: cfg.voice || { pause: [0.5], firstWord: { 0: 0.2 } },
    scenes,
  });
}
