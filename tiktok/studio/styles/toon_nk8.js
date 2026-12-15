// Yusuf („Akh Ahmed“) in der dritten Person: Blick von hinten über seine Schulter auf den Nachtkrapp (Fassung 2026-12-13, kein Ego-Blick mehr)
(() => {
  const NK = TOON.nk, f = TOON.f, C = NK.C, ink = C.ink;
  const c01 = x => Math.max(0, Math.min(1, x));
  const lp = (a, b, k) => a + (b - a) * k;
  const S = n => `stroke="${ink}" stroke-width="${n}" stroke-linejoin="round" stroke-linecap="round"`;

  // roter Handschuh (Fäuste nach oben), Ursprung = Mitte der Faust, sc = Maßstab, rot = Drehung in Grad
  const glove = (x, y, sc, rot = 0) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${sc.toFixed(3)})">` +
    `<path d="M -42 40 C -60 6 -54 -50 -18 -64 C 12 -74 52 -62 56 -24 C 60 4 52 28 46 40 Z" fill="${C.glove}" ${S(6)}/>` +
    `<ellipse cx="-36" cy="-2" rx="14" ry="27" transform="rotate(-18 -36 -2)" fill="#9c1020" ${S(4)}/>` +
    `<path d="M -22 -52 C -4 -64 26 -60 42 -40" stroke="${C.gloveHi}" stroke-width="7" fill="none" stroke-linecap="round" opacity="0.85"/>` +
    `<path d="M -44 36 L 48 36 L 52 70 L -42 70 Z" fill="#d9d4c3" ${S(5)}/><path d="M -43 49 L 50 49 M -42 61 L 51 61" stroke="#8c8672" stroke-width="3"/></g>`;

  // bloße Ringer-Faust (Haut, Fingerlinien, weißes Tape, rotes Handgelenkband), gleiche Maße wie glove()
  const fist = (x, y, sc, rot = 0) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${sc.toFixed(3)})">` +
    `<path d="M -42 40 C -60 6 -54 -50 -18 -64 C 12 -74 52 -62 56 -24 C 60 4 52 28 46 40 Z" fill="${C.skin}" ${S(6)}/>` +
    `<path d="M -42 40 C -60 6 -54 -50 -18 -64 C -4 -56 -8 0 -4 40 Z" fill="${C.skinSh}" opacity="0.55"/>` +
    [-28, -6, 16, 38].map(x => `<path d="M ${x} -60 L ${x} -18" stroke="${ink}" stroke-width="4" opacity="0.75" stroke-linecap="round"/>`).join('') +
    `<path d="M 22 -66 C 40 -62 54 -44 56 -24" stroke="#d9a47c" stroke-width="6" fill="none" stroke-linecap="round" opacity="0.7"/>` +
    `<path d="M -44 34 L 48 34 L 52 64 L -42 64 Z" fill="#f2efe4" ${S(5)}/><path d="M -43 46 L 50 46" stroke="#c9c4b2" stroke-width="3"/>` +
    `<path d="M -42 62 L 52 62 L 54 82 L -40 82 Z" fill="#d01a2c" ${S(5)}/><path d="M -40 70 L 52 70" stroke="#ff7a86" stroke-width="4" opacity="0.7"/></g>`;

  // Yusuf von hinten (Kopf, Kapuzenpullover, zwei Arme mit Boxhandschuhen oder, mit o.bare, bloßen Ringer-Fäusten). Ursprung der Maße = Kopfmitte.
  // o: x, y (Kopfmitte), k (Maßstab), L, R (0..1 Schlag mit links/rechts), bump (0..1 beide Fäuste vor der Brust zusammen), guard (Wippen 0..1),
  //    rise (0..1 Fäuste von unten in die Deckung heben), target [x, y] Ziel der Schläge in Bildkoordinaten, shake (Zittern), fade (0..1 dunkler, z. B. im Schatten),
  //    bare (true = bloße Ringer-Fäuste statt Boxhandschuhe, Chupacabra-Video), hair (Haarfarbe), tim (true = Tim Gioh von hinten: Haarschwung, oranges Kopfhörerband)
  NK.hero = (lt, t, o = {}) => {
    const k = o.k || 1, rise = o.rise === undefined ? 1 : c01(o.rise), g = o.guard === undefined ? 1 : o.guard, L = c01(o.L || 0), R = c01(o.R || 0), bump = c01(o.bump || 0), tgt = o.target || [540, 1040];
    const bob = g * (5 * Math.sin(lt * 4.4) + 1.6 * Math.sin(lt * 15)), x0 = (o.x === undefined ? 330 : o.x) + (o.shake || 0) * 3 * Math.sin(lt * 70), y0 = (o.y === undefined ? 1560 : o.y) + bob;
    const lean = (R - L) * 2.2 + 1.2 * Math.sin(lt * 3.1) * g, P = (dx, dy) => [x0 + dx * k, y0 + dy * k];
    const arm = (sd, ext) => {
      const [sx, sy] = P(sd * 245, 205), gx0 = x0 + sd * (150 - 50 * (1 - rise)) * k, gy0 = y0 - 60 * k + 230 * (1 - rise) * k + 7 * g * Math.sin(lt * 5.2 + (sd > 0 ? 1.1 : 0));
      let gx = lp(gx0, tgt[0] + sd * 28, ext), gy = lp(gy0, tgt[1], ext), sc = lp(0.9 * k, 0.5 * k, ext), rot = lp(sd * -10, 0, ext);
      gx = lp(gx, 540 + sd * 56, bump); gy = lp(gy, y0 - 215 * k, bump); sc = lp(sc, 0.78 * k, bump); rot = lp(rot, sd * -24, bump);
      const wx = gx - sd * 6 * sc, wy = gy + 50 * sc, ex = lp(sx, wx, 0.5) + sd * (90 - 60 * Math.max(ext, bump)) * k, ey = lp(sy, wy, 0.5) + (70 - 30 * Math.max(ext, bump)) * k;
      const w0 = 84 * k, w1 = 54 * sc;
      const limb = TOON.limb([[sx, sy], [ex, ey], [wx, wy]], w0, w1, C.hood, ink, 6) +
        TOON.limb([[sx, sy], [ex, ey], [wx, wy]], w0 * 0.34, w1 * 0.3, C.hoodSh, null, 0).replace('<path ', '<path opacity="0.5" ') +
        `<path d="M ${f(sx + sd * 18 * k)} ${f(sy - 10 * k)} Q ${f(ex + sd * 30 * k)} ${f(ey - 26 * k)} ${f(wx + sd * 14 * sc)} ${f(wy - 6 * sc)}" stroke="${sd < 0 ? C.rim : C.warm}" stroke-width="5" fill="none" opacity="0.5" stroke-linecap="round"/>`;
      return { limb, glove: o.bare ? fist(gx, gy, sc, rot) : glove(gx, gy, sc, rot) };
    };
    const aL = arm(-1, Math.max(L, 0)), aR = arm(1, Math.max(R, 0));
    let s = `<g opacity="${(1 - 0.5 * c01(o.fade || 0)).toFixed(2)}">`;
    // Oberkörper (leicht gedreht beim Schlag)
    s += `<g transform="rotate(${f(lean)} ${f(x0)} ${f(y0 + 700 * k)})">`;
    const tx = (a, b) => `${f(x0 + a * k)} ${f(y0 + b * k)}`;
    s += `<path d="M ${tx(-250, 200)} C ${tx(-242, 150)} ${tx(-170, 126)} ${tx(-60, 118)} L ${tx(60, 118)} C ${tx(170, 126)} ${tx(242, 150)} ${tx(250, 200)} C ${tx(292, 340)} ${tx(322, 520)} ${tx(334, 760)} L ${tx(-334, 760)} C ${tx(-322, 520)} ${tx(-292, 340)} ${tx(-250, 200)} Z" fill="${C.hood}" ${S(7)}/>`;
    s += `<path d="M ${tx(-250, 200)} C ${tx(-242, 150)} ${tx(-170, 126)} ${tx(-60, 118)} L ${tx(0, 118)} L ${tx(0, 760)} L ${tx(-334, 760)} C ${tx(-322, 520)} ${tx(-292, 340)} ${tx(-250, 200)} Z" fill="url(#nkH1)" opacity="0.42"/>`;
    s += `<path d="M ${tx(0, 200)} L ${tx(0, 760)}" stroke="${ink}" stroke-width="${f(6 * k)}"/><path d="M ${tx(-250, 200)} C ${tx(-292, 340)} ${tx(-322, 520)} ${tx(-334, 760)}" stroke="${C.rim}" stroke-width="${f(5 * k)}" fill="none" opacity="0.6"/><path d="M ${tx(250, 200)} C ${tx(292, 340)} ${tx(322, 520)} ${tx(334, 760)}" stroke="${C.warm}" stroke-width="${f(5 * k)}" fill="none" opacity="0.5"/>`;
    if (o.tim && o.pack !== false) {   // Tims Rucksack (Airfryer-Ende 2026-12-15): sitzt auf dem Rücken, ein schwarzes Stromkabel mit weißem Stecker hängt aus der Seitentasche
      s += `<path d="M ${tx(-205, 232)} C ${tx(-215, 330)} ${tx(-214, 520)} ${tx(-200, 700)} L ${tx(200, 700)} C ${tx(214, 520)} ${tx(215, 330)} ${tx(205, 232)} C ${tx(150, 206)} ${tx(-150, 206)} ${tx(-205, 232)} Z" fill="#242a4a" ${S(7)}/>`;
      s += `<path d="M ${tx(-205, 232)} C ${tx(-215, 330)} ${tx(-214, 520)} ${tx(-200, 700)} L ${tx(0, 700)} L ${tx(0, 210)} C ${tx(-90, 210)} ${tx(-160, 214)} ${tx(-205, 232)} Z" fill="url(#nkH1)" opacity="0.4"/>`;
      s += `<path d="M ${tx(-130, 250)} C ${tx(-60, 270)} ${tx(60, 270)} ${tx(130, 250)}" stroke="${ink}" stroke-width="${f(5 * k)}" fill="none"/><path d="M ${tx(-150, 300)} L ${tx(150, 300)}" stroke="#46507f" stroke-width="${f(5 * k)}" stroke-dasharray="${f(14 * k)} ${f(10 * k)}"/>`;
      s += `<path d="M ${tx(-205, 232)} C ${tx(-215, 330)} ${tx(-214, 520)} ${tx(-200, 700)}" stroke="${C.rim}" stroke-width="${f(5 * k)}" fill="none" opacity="0.6"/><path d="M ${tx(205, 232)} C ${tx(215, 330)} ${tx(214, 520)} ${tx(200, 700)}" stroke="${C.warm}" stroke-width="${f(5 * k)}" fill="none" opacity="0.6"/>`;
      const cw = 14 * Math.sin(lt * 1.7 + 0.5);
      s += `<path d="M ${tx(168, 232)} C ${tx(250, 250 + cw)} ${tx(236, 292)} ${tx(222 + cw * 0.4, 346)}" stroke="${ink}" stroke-width="${f(28 * k)}" fill="none" stroke-linecap="round"/><path d="M ${tx(168, 232)} C ${tx(250, 250 + cw)} ${tx(236, 292)} ${tx(222 + cw * 0.4, 346)}" stroke="#2d3566" stroke-width="${f(14 * k)}" fill="none" stroke-linecap="round"/>`;
      s += `<g transform="translate(${f(x0 + (222 + cw * 0.4) * k)} ${f(y0 + 346 * k)}) rotate(${f(cw * 0.8)}) scale(${k})"><rect x="-22" y="-8" width="44" height="64" rx="10" fill="#f1f3fb" ${S(6)}/><path d="M -11 56 V 86 M 11 56 V 86" stroke="${ink}" stroke-width="9" stroke-linecap="round"/><path d="M -12 2 V 36" stroke="#9aa3c8" stroke-width="6" stroke-linecap="round"/></g>`;
    }
    // Hals und Kapuzenwulst
    s += `<path d="M ${tx(-54, 60)} L ${tx(-60, 150)} L ${tx(60, 150)} L ${tx(54, 60)} Z" fill="${C.skinSh}" ${S(6)}/>`;
    s += `<path d="M ${tx(-130, 150)} C ${tx(-110, 106)} ${tx(110, 106)} ${tx(130, 150)} C ${tx(150, 232)} ${tx(-150, 232)} ${tx(-130, 150)} Z" fill="${C.hoodSh}" ${S(6)}/><path d="M ${tx(-104, 160)} C ${tx(-70, 214)} ${tx(70, 214)} ${tx(104, 160)}" stroke="#3a4062" stroke-width="${f(4 * k)}" fill="none" opacity="0.7"/>`;
    s += `</g>`;
    // Kopf von hinten: Ohren, kurzes schwarzes Haar, ausrasierter Nacken, Mondrand links, Laternenrand rechts
    s += `<g transform="rotate(${f(lean * 0.6)} ${f(x0)} ${f(y0 + 80 * k)})">`;
    s += `<ellipse cx="${f(x0 - 104 * k)}" cy="${f(y0 + 12 * k)}" rx="${f(17 * k)}" ry="${f(31 * k)}" fill="${C.skin}" ${S(5)}/><ellipse cx="${f(x0 + 104 * k)}" cy="${f(y0 + 12 * k)}" rx="${f(17 * k)}" ry="${f(31 * k)}" fill="${C.skin}" ${S(5)}/>`;
    const head = `M ${tx(0, -116)} C ${tx(80, -116)} ${tx(110, -54)} ${tx(108, 20)} C ${tx(106, 80)} ${tx(68, 114)} ${tx(0, 118)} C ${tx(-68, 114)} ${tx(-106, 80)} ${tx(-108, 20)} C ${tx(-110, -54)} ${tx(-80, -116)} ${tx(0, -116)} Z`;
    s += `<path d="${head}" fill="${o.hair || C.hair}" ${S(7)}/><path d="${head}" fill="url(#nkH1)" opacity="0.35"/>`;
    s += `<path d="M ${tx(-92, 42)} C ${tx(-70, 100)} ${tx(-30, 116)} ${tx(0, 118)} C ${tx(30, 116)} ${tx(70, 100)} ${tx(92, 42)} C ${tx(60, 64)} ${tx(-60, 64)} ${tx(-92, 42)} Z" fill="#2a1c14" opacity="0.85"/>`;
    for (let i = 0; i < 9; i++) { const a = -150 + i * 36, b = -96 + 8 * Math.sin(i * 1.7); s += `<path d="M ${tx(a * 0.55, 30)} Q ${tx(a * 0.62, b * 0.4)} ${tx(a * 0.7, b)}" stroke="#2c3252" stroke-width="${f(4 * k)}" fill="none" stroke-linecap="round" opacity="0.8"/>`; }
    s += `<path d="M ${tx(-108, 20)} C ${tx(-112, -54)} ${tx(-80, -116)} ${tx(0, -116)}" stroke="${C.rim}" stroke-width="${f(6 * k)}" fill="none" stroke-linecap="round" opacity="0.8"/><path d="M ${tx(108, 20)} C ${tx(110, -54)} ${tx(80, -116)} ${tx(10, -116)}" stroke="${C.warm}" stroke-width="${f(5 * k)}" fill="none" stroke-linecap="round" opacity="0.55"/>`;
    if (o.tim) {   // Tim Gioh von hinten: Haarschwung oben, oranges Kopfhörerband im Nacken
      s += `<path d="M ${tx(-106, -40)} C ${tx(-100, -150)} ${tx(10, -198)} ${tx(112, -80)} C ${tx(104, -58)} ${tx(80, -84)} ${tx(40, -104)} C ${tx(0, -116)} ${tx(-60, -106)} ${tx(-106, -40)} Z" fill="${o.hair || C.hair}" ${S(7)}/>`;
      s += `<path d="M ${tx(-60, -112)} Q ${tx(-10, -170)} ${tx(70, -150)} M ${tx(-30, -100)} Q ${tx(30, -150)} ${tx(90, -122)}" stroke="#7a5a44" stroke-width="${f(6 * k)}" fill="none" stroke-linecap="round" opacity="0.7"/>`;
      s += `<path d="M ${tx(-100, 84)} Q ${tx(0, 150)} ${tx(100, 84)}" stroke="${ink}" stroke-width="${f(34 * k)}" fill="none" stroke-linecap="round"/><path d="M ${tx(-100, 84)} Q ${tx(0, 150)} ${tx(100, 84)}" stroke="#ff8a1f" stroke-width="${f(20 * k)}" fill="none" stroke-linecap="round"/>`;
    }
    s += `</g>`;
    // Arme und Handschuhe vor dem Körper (der Schlagarm über dem anderen)
    const first = L >= R ? aR : aL, second = L >= R ? aL : aR;
    s += first.limb + second.limb + first.glove + second.glove + `</g>`;
    return s;
  };
})();
