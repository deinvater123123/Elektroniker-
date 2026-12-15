// Zeichenhelfer für die Alltags-Folgen von Akh Ahmed und Tim Gioh (Wunsch des Nutzers 2026-12-15: „ein bisschen heller, weniger duster, ein paar Akzente, soll wie die echte Welt
// aussehen, nur in deinem Comic-Stil, ohne fal.ai“). Reine SVG-Vektoren. Gleicher Strich wie die Horror-Stories (dicke dunkle Konturen, Schraffur), aber Tageslicht,
// warme Wände und bunte Akzente (Teal, Gelb, Koralle, Flieder). Ahmed und Tim kommen weiter aus NK.yusuf und NK.tim. Geladen nach toon_nk9.js (alphabetisch vor toon_nkz_fry.js).
//   AT.defs()                     Verläufe (IDs beginnen mit at), in jedem Bild einmal einbinden, zusätzlich NK.defs()
//   AT.room(lt, t, o)             helles Zimmer als Hintergrund (Fenster mit Sonnenstrahl, Teal-Paneel, Poster, Pflanze, Stehlampe, Holzboden). Bodenkante y = 1190. o: sun (0..1)
//   AT.beanbag(x, y, k)           Sitzsack (Ursprung = Mitte der Unterkante)
//   AT.dream(lt, t, o)            Traumhintergrund (Flieder bis Rosa, Sterne, Scheinwerferkegel mit Staub, Wolkenboden ab y ≈ 1180). o: sx (Mitte des Kegels)
//   AT.girl(lt, t, o)             lachendes Mädchen als Halbfigur. o: x, y, k, style ('long' | 'pig' | 'bob'), hair, skin, coat, laugh (0..1), point [dx, dy] (zeigt mit dem Finger), ph
//   AT.haha(x, y, k, rot, txt, col, ph, lt)   Comic-Sprechblase mit Lachtext („HAHA“), wippt
//   AT.burst(x, y, r, txt, o)     gelbe Comic-Zacken mit großer Zahl (Zähler). o: sub (kleine Zeile darunter), rot, col, lt
//   AT.pants(...)                 Hosenbein und Schuh für den am Boden liegenden Ahmed (im Bild um 90° gedreht gezeichnet)
(() => {
  const NK = TOON.nk, f = TOON.f, C = NK.C, ink = C.ink;
  const AT = NK.at = {};
  const c01 = x => Math.max(0, Math.min(1, x));
  const S = n => `stroke="${ink}" stroke-width="${n}" stroke-linejoin="round" stroke-linecap="round"`;
  const FONT = "Montserrat, 'Arial Black', sans-serif";
  const P = AT.P = { wall: '#f6e7c8', wallSh: '#e4cfa3', teal: '#38b6b0', tealDk: '#1f8e89', floor: '#d19a63', floorDk: '#b8814c', sky: '#bfe8ff', coral: '#ff6f61', lilac: '#8a78e0', yellow: '#ffcf3f', green: '#4cb06b', greenDk: '#2f8a4d', white: '#fbf8f0' };
  const rnd = (i, k = 0) => { const s = Math.sin(i * 127.1 + k * 311.7 + 17.3) * 43758.5453; return s - Math.floor(s); };

  AT.defs = () => `<defs>
<linearGradient id="atSun" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff6c0" stop-opacity="0.8"/><stop offset="1" stop-color="#fff6c0" stop-opacity="0"/></linearGradient>
<linearGradient id="atDream" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b2f8e"/><stop offset="0.5" stop-color="#9a6fe0"/><stop offset="1" stop-color="#ffbad6"/></linearGradient>
<linearGradient id="atBeam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffbe0" stop-opacity="0.92"/><stop offset="1" stop-color="#fff1c2" stop-opacity="0.16"/></linearGradient>
<linearGradient id="atFog" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffcfe6" stop-opacity="0"/><stop offset="1" stop-color="#ffcfe6" stop-opacity="1"/></linearGradient>
<linearGradient id="atFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e3b077"/><stop offset="1" stop-color="#b8814c"/></linearGradient>
<radialGradient id="atGlow"><stop offset="0" stop-color="#fff8d0" stop-opacity="0.9"/><stop offset="1" stop-color="#fff8d0" stop-opacity="0"/></radialGradient>
</defs>`;

  // ---------- Zimmer ----------
  AT.room = (lt, t, o = {}) => {
    const sun = o.sun === undefined ? 1 : o.sun, FY = 1190;
    let g = `<rect x="-300" y="-300" width="1680" height="${FY + 300}" fill="${P.wall}"/>`;
    g += `<path d="M -300 -300 H 1380 V ${FY} H -300 Z" fill="url(#nkH1)" opacity="0.05"/>`;
    // Teal-Paneel unten an der Wand mit Leiste
    g += `<rect x="-300" y="860" width="1680" height="${FY - 860}" fill="${P.teal}" ${S(7)}/><path d="M -300 860 H 1380" stroke="${P.white}" stroke-width="16"/><path d="M -300 868 H 1380" stroke="${ink}" stroke-width="6"/>`;
    for (let x = -240; x < 1400; x += 220) g += `<rect x="${x + 20}" y="900" width="180" height="240" rx="10" fill="${P.tealDk}" opacity="0.55" ${S(5)}/>`;
    g += `<rect x="-300" y="${FY - 26}" width="1680" height="26" fill="${P.white}" ${S(6)}/>`;
    // Fenster links: Himmel, Wolken, Skyline, Baum
    g += `<g><rect x="70" y="220" width="420" height="560" rx="18" fill="${P.sky}" ${S(9)}/>`;
    g += `<clipPath id="atWin"><rect x="78" y="228" width="404" height="544" rx="12"/></clipPath><g clip-path="url(#atWin)">`;
    g += `<circle cx="400" cy="320" r="${f(54 + 3 * Math.sin(lt * 1.2))}" fill="#fff3a0"/><circle cx="400" cy="320" r="120" fill="url(#atGlow)"/>`;
    const cx = (lt * 10) % 520;
    g += `<g transform="translate(${f(cx - 120)} 0)"><ellipse cx="160" cy="420" rx="90" ry="30" fill="#fff"/><ellipse cx="220" cy="400" rx="60" ry="30" fill="#fff"/></g>`;
    g += `<path d="M 78 640 H 150 V 540 H 210 V 600 H 260 V 500 H 330 V 610 H 400 V 560 H 482 V 772 H 78 Z" fill="#8fb5d8" ${S(5)}/>`;
    g += `<path d="M 78 700 H 482 V 772 H 78 Z" fill="${P.green}" ${S(5)}/><circle cx="170" cy="640" r="62" fill="${P.green}" ${S(6)}/><circle cx="215" cy="610" r="48" fill="${P.greenDk}" ${S(6)}/></g>`;
    g += `<path d="M 280 220 V 780 M 70 500 H 490" stroke="${ink}" stroke-width="9"/><path d="M 280 220 V 780 M 70 500 H 490" stroke="${P.white}" stroke-width="4"/>`;
    g += `<rect x="52" y="780" width="456" height="26" rx="8" fill="${P.white}" ${S(7)}/></g>`;
    // Vorhänge in Koralle
    g += `<path d="M 24 200 C 70 230 80 500 40 800 L -40 800 L -40 200 Z" fill="${P.coral}" ${S(7)}/><path d="M 536 200 C 490 230 480 500 520 800 L 600 800 L 600 200 Z" fill="${P.coral}" ${S(7)}/>`;
    g += `<path d="M 24 200 C 70 230 80 500 40 800 L 10 800 C 40 500 36 240 -10 200 Z" fill="url(#nkH1)" opacity="0.18"/><path d="M -40 200 H 600" stroke="${ink}" stroke-width="10"/><rect x="-60" y="186" width="680" height="18" rx="9" fill="${P.yellow}" ${S(6)}/>`;
    // Poster rechts: Hantel auf Gelb
    g += `<g transform="translate(790 470) rotate(-3)"><rect x="-150" y="-190" width="300" height="380" rx="10" fill="${P.yellow}" ${S(9)}/><rect x="-126" y="-166" width="252" height="332" rx="4" fill="${P.white}" ${S(5)}/>`;
    g += `<rect x="-90" y="-16" width="180" height="22" rx="8" fill="#6b7396" ${S(6)}/><rect x="-118" y="-54" width="34" height="98" rx="10" fill="${P.coral}" ${S(6)}/><rect x="84" y="-54" width="34" height="98" rx="10" fill="${P.coral}" ${S(6)}/><rect x="-142" y="-34" width="22" height="58" rx="8" fill="#6b7396" ${S(6)}/><rect x="120" y="-34" width="22" height="58" rx="8" fill="#6b7396" ${S(6)}/>`;
    g += `<text x="0" y="-100" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="46" fill="${ink}">NO PAIN</text><text x="0" y="-62" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="46" fill="${P.coral}">NO GAIN</text>`;
    g += `<text x="0" y="120" text-anchor="middle" font-family="${FONT}" font-weight="800" font-size="30" fill="#6b7396">TAG 1 / 10</text></g>`;
    // Stehlampe rechts
    g += `<path d="M 1000 1180 V 640" stroke="${ink}" stroke-width="16" stroke-linecap="round"/><path d="M 1000 1180 V 640" stroke="#6b7396" stroke-width="8" stroke-linecap="round"/><ellipse cx="1000" cy="1182" rx="60" ry="14" fill="#6b7396" ${S(6)}/>`;
    g += `<path d="M 940 650 L 1060 650 L 1030 560 L 970 560 Z" fill="${P.yellow}" ${S(7)}/><ellipse cx="1000" cy="660" rx="90" ry="44" fill="url(#atGlow)" opacity="0.8"/>`;
    // Pflanze links unten (vor dem Teal-Paneel)
    g += `<g transform="translate(62 ${FY})"><path d="M -54 0 L -42 -120 L 42 -120 L 54 0 Z" fill="${P.coral}" ${S(7)}/><path d="M -54 0 L -42 -120 L 0 -120 L 0 0 Z" fill="url(#nkH1)" opacity="0.2"/><rect x="-50" y="-130" width="100" height="24" rx="8" fill="#ff8d80" ${S(6)}/>`;
    for (let i = 0; i < 6; i++) {
      const a = -80 + i * 32, sw = 3 * Math.sin(lt * 1.6 + i);
      g += `<path d="M 0 -120 C ${f(Math.sin((a + sw) / 57) * 60)} -190 ${f(Math.sin((a + sw) / 57) * 130)} -250 ${f(Math.sin((a + sw) / 57) * 170)} -${f(300 - Math.abs(a) * 0.9)}" stroke="${ink}" stroke-width="30" fill="none" stroke-linecap="round"/>` +
        `<path d="M 0 -120 C ${f(Math.sin((a + sw) / 57) * 60)} -190 ${f(Math.sin((a + sw) / 57) * 130)} -250 ${f(Math.sin((a + sw) / 57) * 170)} -${f(300 - Math.abs(a) * 0.9)}" stroke="${i % 2 ? P.green : P.greenDk}" stroke-width="20" fill="none" stroke-linecap="round"/>`;
    }
    g += `</g>`;
    // Holzboden mit Fluchtlinien, Sonnenfleck und Schatten
    g += `<rect x="-300" y="${FY}" width="1680" height="1100" fill="url(#atFloor)" ${S(8)}/>`;
    for (let x = -1200; x <= 2300; x += 190) g += `<path d="M ${f(540 + (x - 540) * 0.5)} ${FY} L ${x} 2300" stroke="${ink}" stroke-width="4" opacity="0.3"/>`;
    [1262, 1360, 1500, 1700, 1960].forEach((y, i) => { g += `<path d="M -300 ${y} H 1380" stroke="${ink}" stroke-width="${3 + i}" opacity="0.22"/>`; });
    if (sun > 0) {
      g += `<polygon points="100,${FY + 20} 470,${FY + 20} 840,1620 280,1620" fill="url(#atSun)" opacity="${(0.55 * sun).toFixed(2)}"/>`;
      for (let i = 0; i < 12; i++) { const ph = (lt * 0.05 * (1 + (i % 3)) + i * 0.083) % 1, dx = 150 + 330 * ph + 40 * Math.sin(lt * 0.9 + i * 2), dy = 330 + 420 * ph; g += `<circle cx="${f(dx)}" cy="${f(dy + 700)}" r="${(2 + i % 3).toFixed(1)}" fill="#fff" opacity="${(0.25 + 0.3 * Math.abs(Math.sin(lt + i))).toFixed(2)}"/>`; }
    }
    return g;
  };

  AT.beanbag = (x, y, k = 1, col) => {
    col = col || P.lilac;
    return `<g transform="translate(${f(x)} ${f(y)}) scale(${k})"><ellipse cx="0" cy="6" rx="210" ry="22" fill="#000" opacity="0.18"/>` +
      `<path d="M -200 0 C -230 -80 -170 -190 -70 -230 C -10 -250 60 -246 110 -214 C 190 -170 230 -70 200 0 Z" fill="${col}" ${S(8)}/>` +
      `<path d="M -200 0 C -230 -80 -170 -190 -70 -230 C -10 -250 -10 -60 -10 0 Z" fill="url(#nkH1)" opacity="0.22"/><path d="M -120 -190 C -60 -226 20 -232 80 -214" stroke="#fff" stroke-width="7" fill="none" opacity="0.4" stroke-linecap="round"/>` +
      `<path d="M 40 -240 C 60 -150 40 -60 60 0" stroke="${ink}" stroke-width="5" fill="none" opacity="0.4"/></g>`;
  };

  // ---------- Traum ----------
  AT.dream = (lt, t, o = {}) => {
    const sx = o.sx === undefined ? 520 : o.sx, flick = 0.94 + 0.06 * Math.sin(lt * 7.3) * Math.sin(lt * 3.1);
    let g = `<rect x="-300" y="-300" width="1680" height="2500" fill="url(#atDream)"/>`;
    for (let i = 0; i < 46; i++) {
      const x = rnd(i, 1) * 1400 - 160, y = rnd(i, 2) * 1050 - 80, r = 3 + rnd(i, 3) * 6, tw = 0.35 + 0.65 * Math.abs(Math.sin(lt * (1.2 + rnd(i, 4) * 2) + i));
      g += i % 5 === 0 ? `<path d="M ${f(x)} ${f(y - r * 2.4)} L ${f(x + r * 0.7)} ${f(y - r * 0.7)} L ${f(x + r * 2.4)} ${f(y)} L ${f(x + r * 0.7)} ${f(y + r * 0.7)} L ${f(x)} ${f(y + r * 2.4)} L ${f(x - r * 0.7)} ${f(y + r * 0.7)} L ${f(x - r * 2.4)} ${f(y)} L ${f(x - r * 0.7)} ${f(y - r * 0.7)} Z" fill="${P.yellow}" opacity="${tw.toFixed(2)}"/>`
        : `<circle cx="${f(x)}" cy="${f(y)}" r="${r.toFixed(1)}" fill="#fff" opacity="${(0.5 * tw).toFixed(2)}"/>`;
    }
    // Mond
    g += `<circle cx="900" cy="470" r="120" fill="url(#atGlow)" opacity="0.5"/>`;
    // Scheinwerferkegel von oben auf die beiden
    g += `<polygon points="${sx - 70},-200 ${sx + 70},-200 ${sx + 520},1250 ${sx - 520},1250" fill="url(#atBeam)" opacity="${(0.5 * flick).toFixed(2)}"/>`;
    g += `<ellipse cx="${sx}" cy="1230" rx="560" ry="70" fill="#fffbe0" opacity="${(0.55 * flick).toFixed(2)}"/>`;
    for (let i = 0; i < 26; i++) {
      const ph = (lt * (0.06 + rnd(i, 5) * 0.08) + rnd(i, 6)) % 1, y = -100 + ph * 1300, half = 70 + (y + 200) / 1450 * 450, x = sx + (rnd(i, 7) * 2 - 1) * half * 0.85 + 14 * Math.sin(lt * 1.3 + i);
      g += `<circle cx="${f(x)}" cy="${f(y)}" r="${(2 + rnd(i, 8) * 3).toFixed(1)}" fill="#fff" opacity="${(0.55 * Math.abs(Math.sin(lt * 0.9 + i))).toFixed(2)}"/>`;
    }
    return g;
  };
  // Wolkenboden und Nebel über den Beinen der Figuren (nach den Figuren zeichnen)
  AT.dreamFog = (lt) => {
    let g = `<rect x="-300" y="1130" width="1680" height="140" fill="url(#atFog)"/><rect x="-300" y="1268" width="1680" height="900" fill="#ffcfe6"/>`;
    for (let i = 0; i < 9; i++) { const x = -80 + i * 150 + 20 * Math.sin(lt * 0.5 + i), y = 1250 + 24 * Math.sin(i * 1.7), r = 90 + 30 * rnd(i, 9); g += `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(r * 1.3)}" ry="${f(r * 0.45)}" fill="#fff0f7" ${S(5)}/>`; }
    return g;
  };

  // ---------- Mädchen ----------
  AT.girl = (lt, t, o = {}) => {
    const k = o.k || 1, x = o.x === undefined ? 540 : o.x, y = o.y === undefined ? 600 : o.y, ph = o.ph || 0, lf = o.laugh === undefined ? 1 : o.laugh;
    const hair = o.hair || '#3a2418', style = o.style || 'long', skin = o.skin || '#f0c4a0', skinSh = o.skinSh || '#b9805b', coat = o.coat || '#ff7eb6';
    const sh = 5 * lf * Math.sin(lt * 17 + ph * 3), tilt = 5 * lf * Math.sin(lt * 9 + ph), by = 6 * lf * Math.abs(Math.sin(lt * 8.5 + ph));
    const T = `translate(${f(x + sh)} ${f(y - by)}) rotate(${f(tilt)}) scale(${k})`;
    let g = `<g transform="${T}">`;
    // Haare hinten
    if (style === 'long') g += `<path d="M -84 -30 C -96 -122 96 -122 84 -30 L 104 250 C 70 272 -70 272 -104 250 Z" fill="${hair}" ${S(7)}/>`;
    else if (style === 'bob') g += `<path d="M -82 -30 C -92 -118 92 -118 82 -30 L 90 96 C 56 110 -56 110 -90 96 Z" fill="${hair}" ${S(7)}/>`;
    else g += `<g>${[-1, 1].map(sd => `<path d="M ${sd * 70} -30 C ${sd * 130} -10 ${sd * 150} 70 ${sd * 120} 190 C ${sd * 96} 206 ${sd * 70} 190 ${sd * 74} 110 Z" fill="${hair}" ${S(6)}/><circle cx="${sd * 80}" cy="-34" r="26" fill="${coat}" ${S(5)}/>`).join('')}<path d="M -80 -30 C -90 -118 90 -118 80 -30 Z" fill="${hair}" ${S(7)}/></g>`;
    g += `</g>`;
    g += NK.person(lt, t, { x: x + sh, y: y - by, rot: tilt, k, hat: 'none', hair, skin, skinSh, coat, coatSh: '#7a2f55', mood: 'laugh', fire: 0, look: [0, 0] });
    // Strähnen vorn
    g += `<g transform="${T}">`;
    g += `<path d="M -64 -46 C -86 20 -86 110 -76 200 C -60 214 -50 196 -52 140 C -52 70 -50 0 -34 -52 Z" fill="${hair}" ${S(5)}/><path d="M 64 -46 C 86 20 86 110 76 200 C 60 214 50 196 52 140 C 52 70 50 0 34 -52 Z" fill="${hair}" ${S(5)}/>`;
    g += `<path d="M -58 -50 C -30 -92 30 -92 58 -50 C 30 -66 -30 -66 -58 -50 Z" fill="${hair}" ${S(5)}/><path d="M -20 -66 C -8 -84 14 -84 26 -66" stroke="#fff" stroke-width="4" fill="none" opacity="0.35" stroke-linecap="round"/>`;
    // Zeigefinger
    if (o.point) {
      const d = o.point, L = Math.hypot(d[0], d[1]) || 1, ux = d[0] / L, uy = d[1] / L, sd = ux >= 0 ? 1 : -1, s0 = [sd * 98, 170], h = [s0[0] + ux * 250, s0[1] + uy * 250], m = [s0[0] + ux * 120 + uy * 26 * sd, s0[1] + uy * 120 - ux * 26 * sd];
      g += TOON.limb([s0, m, h], 52, 40, coat, ink, 6);
      g += `<g transform="translate(${f(h[0])} ${f(h[1])}) rotate(${f(Math.atan2(uy, ux) * 57.3)})"><ellipse cx="0" cy="0" rx="30" ry="26" fill="${skin}" ${S(5)}/><path d="M 20 -6 L 70 -6" stroke="${ink}" stroke-width="22" stroke-linecap="round"/><path d="M 20 -6 L 70 -6" stroke="${skin}" stroke-width="12" stroke-linecap="round"/></g>`;
    }
    return g + `</g>`;
  };

  AT.haha = (x, y, k, rot, txt, col, ph, lt) => {
    const sc = 1 + 0.07 * Math.sin(lt * 9 + ph * 2), wob = rot + 3 * Math.sin(lt * 7 + ph), w = txt.length * 31 + 14;
    return `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(wob)}) scale(${f(k * sc)})"><path d="M ${-w} -34 C ${-w} -84 ${w} -84 ${w} -34 C ${w + 10} 22 ${w - 30} 62 ${w - 76} 58 L ${w - 64} 104 L ${w - 130} 62 C -60 74 ${-w} 62 ${-w} -34 Z" fill="${col}" ${S(8)}/>` +
      `<text x="0" y="20" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="68" fill="${ink}" letter-spacing="2">${txt}</text></g>`;
  };

  AT.burst = (x, y, r, txt, o = {}) => {
    const lt = o.lt || 0, col = o.col || P.yellow, n = 16, pts = [];
    for (let i = 0; i < n * 2; i++) { const a = i / (n * 2) * Math.PI * 2 + (o.rot || 0), rr = i % 2 ? r * 0.78 : r * (1 + 0.04 * Math.sin(lt * 14 + i)); pts.push(f(x + Math.cos(a) * rr) + ' ' + f(y + Math.sin(a) * rr)); }
    let g = `<polygon points="${pts.join(' ')}" fill="${col}" ${S(9)}/><circle cx="${f(x)}" cy="${f(y)}" r="${f(r * 0.66)}" fill="${P.white}" opacity="0.28"/>`;
    g += `<text x="${f(x)}" y="${f(y + r * 0.3)}" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="${f(r * 0.95)}" fill="${ink}">${txt}</text>`;
    if (o.sub) { const w = o.sub.length * r * 0.13 + 36; g += `<rect x="${f(x - w)}" y="${f(y + r * 0.84)}" width="${f(2 * w)}" height="${f(r * 0.34)}" rx="${f(r * 0.17)}" fill="${P.coral}" ${S(7)}/><text x="${f(x)}" y="${f(y + r * 1.08)}" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="${f(r * 0.22)}" fill="#fff" letter-spacing="2">${o.sub}</text>`; }
    return g;
  };

  // Hose und Sneaker für den liegenden Ahmed: gezeichnet im Koordinatensystem von NK.yusuf (Ursprung Kopfmitte, +y = Körperrichtung), ab dem Hoodie-Saum y0 bis y1,
  // danach der Schuh. Der Hoodie selbst wird vorher bei y0 abgeschnitten (clipPath im selben Koordinatensystem, siehe AT.lyingClip).
  AT.pants = (y0, y1) => {
    let g = `<rect x="-215" y="${y0}" width="430" height="${y1 - y0}" rx="26" fill="#8e96b4" ${S(7)}/><rect x="-215" y="${y0}" width="215" height="${y1 - y0}" fill="url(#nkH1)" opacity="0.25"/>`;
    g += `<path d="M -215 ${y0 + 70} H 215" stroke="${P.coral}" stroke-width="14"/><path d="M 0 ${y0 + 20} V ${y1 - 10}" stroke="${ink}" stroke-width="5" opacity="0.5"/>`;
    g += `<path d="M -330 ${y0 - 30} H 330 V ${y0 + 20} Q 0 ${y0 + 42} -330 ${y0 + 20} Z" fill="#1b1f33" ${S(7)}/>`;
    g += `<path d="M -190 ${y1 - 6} H 190 L 214 ${y1 + 150} Q 0 ${y1 + 190} -214 ${y1 + 150} Z" fill="${P.white}" ${S(7)}/><path d="M -214 ${y1 + 120} Q 0 ${y1 + 160} 214 ${y1 + 120} V ${y1 + 150} Q 0 ${y1 + 190} -214 ${y1 + 150} Z" fill="${P.teal}" ${S(6)}/><path d="M -120 ${y1 + 40} H 120" stroke="${P.coral}" stroke-width="12" stroke-linecap="round"/>`;
    return g;
  };
  AT.lyingClip = (id, X, Y, K, ROT, y0) => `<clipPath id="${id}"><rect x="-500" y="-500" width="1000" height="${y0 + 500}" transform="translate(${f(X)} ${f(Y)}) rotate(${f(ROT)}) scale(${K})"/></clipPath>`;
})();
