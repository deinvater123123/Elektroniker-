// Tim Gioh, der Partner von Akh Ahmed („wie Batman und Robin“, Wunsch des Nutzers 2026-12-14), gezeichnet im Stil der Horror-Stories.
// Reine SVG-Vektoren, kein fal.ai. Es ist eine Cartoon-Figur mit den Merkmalen, die den Streamer ausmachen (kurzes Haar mit Fade, Kopfhörer mit orangefarbenem Band,
// dunkelgraue Kapuzenjacke), kein Nachbau eines Fotos. Keine Marken, kein Sponsor-Logo.
//   NK.tim(lt, t, o)        Halbfigur im Nahbild (Ursprung = Kopfmitte, gleiche Maße wie NK.yusuf)
//   NK.timRunner(lt, t, o)  kleiner Läufer von vorn (Ursprung = Mitte zwischen den Füßen, Höhe etwa 182 Einheiten × k, gleiche Maße wie NK.runner)
// o (Nahbild): x, y, k, mood ('smirk' | 'grim' | 'shock'), fear (0..1), talk (0..1 Mundöffnung), look [dx, dy], run (Laufwippen), ph (Phase), nohood (true = ohne Oberkörper)
(() => {
  const NK = TOON.nk, f = TOON.f, C = NK.C, ink = C.ink;
  const c01 = x => Math.max(0, Math.min(1, x));
  const lp = (a, b, k) => a + (b - a) * k;
  const TC = { skin: '#e8c4a8', skinSh: '#94675a', hair: '#3d2b21', hairHi: '#6e523f', hood: '#4b4d58', hoodSh: '#2a2b34', band: '#ff8a1f', bandHi: '#ffc27a', cup: '#13141c', pants: '#1a1c2b' };
  NK.TC = TC;
  const S = n => `stroke="${ink}" stroke-width="${n}" stroke-linejoin="round" stroke-linecap="round"`;

  NK.tim = (lt, t, o = {}) => {
    const hp = o.phones === undefined ? 'neck' : o.phones, k = o.k || 1, fear = o.fear === undefined ? 0 : o.fear, mood = o.mood || 'smirk', talk = c01(o.talk || 0), grim = mood === 'grim';
    const ph = lt * Math.PI * 2 * 1.2 + (o.ph || 0), bob = o.run ? 10 * Math.abs(Math.sin(ph)) : 0, sway = o.run ? 2 * Math.sin(ph) : 0;
    const tr = 2.2 * Math.sin(lt * 58) * fear, ty = 1.8 * Math.sin(lt * 64 + 1) * fear, lk = o.look || [4, -2];
    const px = lk[0] + 7 * Math.sin(lt * 4.7) * fear, py = lk[1] + 5 * Math.sin(lt * 3.9 + 1) * fear, blink = ((lt * 0.6 + 0.5) % 1) > 0.97 ? 0.1 : 1;
    let g = `<g transform="translate(${f((o.x || 540) + tr)} ${f((o.y || 760) + ty + bob)}) rotate(${f((o.rot || 0) + sway)}) scale(${k})">`;
    if (!o.nohood) {
      // Kapuzenjacke: Schultern, Körper, Reißverschluss, Schnüre, Randlicht
      g += `<g transform="translate(0 -84)"><path d="M -200 292 C -244 372 -170 432 -60 410 L 60 410 C 170 432 244 372 200 292 Z" fill="${TC.hoodSh}" ${S(6)}/>`;
      g += `<path d="M -350 1560 L -350 1100 C -372 760 -350 440 -176 340 C -96 304 96 304 176 340 C 350 440 372 760 350 1100 L 350 1560 Z" fill="${TC.hood}" ${S(7)}/>`;
      g += `<path d="M -350 1560 L -350 1100 C -372 760 -350 440 -176 340 C -110 316 -40 306 0 306 L 0 1560 Z" fill="url(#nkH1)" opacity="0.4"/>`;
      g += `<path d="M 0 396 L 0 1560" stroke="${ink}" stroke-width="6"/><path d="M 7 402 L 7 1560" stroke="#b9bdd0" stroke-width="3" stroke-dasharray="7 9"/>`;
      g += `<path d="M -38 400 Q -42 474 -32 546" stroke="#e4e6f2" stroke-width="7" fill="none" stroke-linecap="round" opacity="0.9"/><path d="M 42 402 Q 48 484 40 560" stroke="#e4e6f2" stroke-width="7" fill="none" stroke-linecap="round" opacity="0.9"/>`;
      g += `<path d="M -350 1560 L -350 1100 C -372 760 -350 440 -176 340" stroke="${C.rim}" stroke-width="5" fill="none" opacity="0.55"/><path d="M 350 1560 L 350 1100 C 372 760 350 440 176 340" stroke="${C.warm}" stroke-width="5" fill="none" opacity="0.6"/></g>`;
      g += `<path d="M -84 130 L -78 290 Q 0 330 78 290 L 84 130 Z" fill="${TC.skinSh}" ${S(6)}/><path d="M -84 130 L -78 290 Q -40 308 0 312 L 0 130 Z" fill="url(#nkH1)" opacity="0.5"/>`;
    }
    // Kopfhörer um den Hals (Standard): oranges Band unter dem Kinn, Muscheln auf der Brust. Mit phones: 'head' sitzen sie auf dem Kopf.
    if (hp === 'neck' && !o.nohood) g += `<path d="M -112 190 C -108 296 108 296 112 190" stroke="${ink}" stroke-width="38" fill="none" stroke-linecap="round"/><path d="M -112 190 C -108 296 108 296 112 190" stroke="${TC.band}" stroke-width="24" fill="none" stroke-linecap="round"/>` +
      [-1, 1].map(sd => `<g transform="translate(${sd * 130} 298) rotate(${sd * -8})"><ellipse cx="0" cy="0" rx="42" ry="58" fill="${TC.cup}" ${S(7)}/><ellipse cx="${sd * -6}" cy="0" rx="24" ry="38" fill="#242633" ${S(4)}/></g>`).join('');
    // Ohren (nach dem Vorbild: breiter Kopf, sitzt dicht auf den Schultern)
    [-1, 1].forEach(sd => { g += `<g transform="translate(${sd * 172} 14)"><ellipse cx="0" cy="0" rx="27" ry="42" fill="${TC.skin}" ${S(6)}/><path d="M ${sd * -4} -16 Q ${sd * 8} 0 ${sd * -2} 18" stroke="${TC.skinSh}" stroke-width="5" fill="none" stroke-linecap="round" opacity="0.7"/></g>`; });
    // Kopf: breit, rund und voll, weicher breiter Kiefer
    const head = `M 0 -186 C 96 -186 158 -140 164 -50 C 168 20 166 90 140 140 C 112 188 58 214 0 214 C -58 214 -112 188 -140 140 C -166 90 -168 20 -164 -50 C -158 -140 -96 -186 0 -186 Z`;
    g += `<path d="${head}" fill="${TC.skin}" ${S(7)}/>`;
    g += `<path d="M 0 -186 C -96 -186 -158 -140 -164 -50 C -168 20 -166 90 -140 140 C -112 188 -58 214 0 214 L 0 40 C -30 10 -40 -60 -30 -150 Z" fill="url(#nkH1)" opacity="0.2"/>`;
    g += `<path d="M 0 -186 C 96 -186 158 -140 164 -50 C 168 20 166 90 140 140 C 112 188 58 214 0 214 Z" fill="#ff9a30" opacity="0.1"/>`;
    g += `<ellipse cx="-104" cy="70" rx="38" ry="26" fill="#ff8a7a" opacity="0.12"/><ellipse cx="104" cy="70" rx="38" ry="26" fill="#ff8a7a" opacity="0.12"/>`;
    g += `<path d="M -62 196 C -30 214 30 214 62 196" stroke="${TC.skinSh}" stroke-width="5" fill="none" stroke-linecap="round" opacity="0.45"/>`;
    // Augen
    [-1, 1].forEach(sd => {
      const ex = sd * 68, ey = -26, w = 35 + 6 * fear, h = ((grim ? 9 : 11) + 17 * fear) * blink, id = 'nkTe' + (sd < 0 ? 'L' : 'R');
      const eye = `M ${-w} 0 C ${-w * 0.55} ${-h * 1.3} ${w * 0.55} ${-h * 1.3} ${w} 0 C ${w * 0.55} ${h} ${-w * 0.55} ${h} ${-w} 0 Z`;
      g += `<defs><clipPath id="${id}"><path d="${eye}"/></clipPath></defs><g transform="translate(${ex} ${ey})"><path d="${eye}" fill="#e6e9f3"/><g clip-path="url(#${id})">` +
        `<circle cx="${f(px)}" cy="${f(py)}" r="${f(15 - 2 * fear)}" fill="#3a2418"/><circle cx="${f(px)}" cy="${f(py)}" r="${f(7.5 + 2.5 * fear)}" fill="#050409"/><circle cx="${f(px - 6)}" cy="${f(py - 7)}" r="4.4" fill="#fff" opacity="0.95"/>` +
        (grim ? '' : `<path d="M ${-w} ${f(-h * 0.2)} Q 0 ${f(-h * 0.7)} ${w} ${f(-h * 0.2)} L ${w} ${f(-h * 1.6)} L ${-w} ${f(-h * 1.6)} Z" fill="${TC.skin}" opacity="${(0.22 - 0.2 * fear).toFixed(2)}"/>`) +
        `</g><path d="${eye}" fill="none" ${S(6.5)}/><path d="M ${-w - 4} -2 Q ${-w * 0.5} ${f(-h * 1.5)} ${w * 0.4} ${f(-h * 1.32)}" stroke="${ink}" stroke-width="5.5" fill="none" stroke-linecap="round"/>` +
        `<path d="M ${-w * 0.7} ${f(h * 0.7)} Q 0 ${f(h * 1.3)} ${w * 0.7} ${f(h * 0.7)}" stroke="${TC.skinSh}" stroke-width="5" fill="none" opacity="0.8" stroke-linecap="round"/></g>`;
    });
    // Brauen (nach dem Vorbild): kräftig, dunkel, fast gerade; schmunzelnd leicht gewölbt, grimmig nach innen unten, Schreck beide hoch
    const brow = (sd, yo, ym, yi) => TOON.limb([[sd * 114, yo], [sd * 72, ym], [sd * 26, yi]], 28, 17, TC.hair, ink, 3);
    if (grim) g += brow(-1, -82, -68, -48) + brow(1, -82, -68, -48);
    else if (fear > 0.3) g += brow(-1, -62 - 34 * fear, -70 - 38 * fear, -64 - 30 * fear) + brow(1, -62 - 34 * fear, -70 - 38 * fear, -64 - 30 * fear);
    else g += brow(-1, -62, -70, -62) + brow(1, -58, -74, -66);
    // Nase und Mund
    g += `<path d="M -8 -8 C -12 28 -16 50 -22 66" stroke="${TC.skinSh}" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M -33 72 C -21 91 -6 91 0 82 C 6 91 21 91 33 72" stroke="${ink}" stroke-width="5.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` +
      `<ellipse cx="-15" cy="77" rx="6.5" ry="4" fill="${ink}"/><ellipse cx="15" cy="77" rx="6.5" ry="4" fill="${ink}"/>`;
    if (talk > 0.05) {
      const mh = 8 + 34 * talk;
      g += `<path d="M -50 116 C -24 104 24 104 50 116 C 44 ${f(116 + mh * 2)} -44 ${f(116 + mh * 2)} -50 116 Z" fill="#2a0a12" ${S(6)}/><path d="M -40 114 C -18 106 18 106 40 114 L 37 ${f(124)} C 18 ${f(118)} -18 ${f(118)} -37 ${f(124)} Z" fill="#e9e4d8" ${S(3)}/>`;
    } else if (grim) g += `<path d="M -44 124 C -20 118 20 118 44 124" stroke="${ink}" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M -92 76 C -90 112 -70 146 -44 164 M 92 76 C 90 112 70 146 44 164" stroke="${TC.skinSh}" stroke-width="7" fill="none" stroke-linecap="round" opacity="0.7"/>`;
    else g += `<path d="M -48 118 C -22 132 24 130 56 100" stroke="${ink}" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M 64 96 C 76 106 78 120 70 132" stroke="${TC.skinSh}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
    // Haare (nach dem Vorbild): kurz, dunkelbraun, Seiten ausrasiert, oben hoch und nach rechts gekämmt, hohe Stirn
    const hairP = `M -166 -64 C -190 -110 -150 -196 -70 -232 C -26 -252 44 -262 100 -240 C 156 -216 190 -150 166 -64 C 160 -92 150 -116 128 -134 C 96 -148 50 -156 10 -154 C -40 -154 -92 -144 -126 -110 C -150 -96 -160 -80 -166 -64 Z`;
    g += `<defs><clipPath id="nkTimHair"><path d="${hairP}"/></clipPath></defs><path d="${hairP}" fill="${TC.hair}" ${S(7)}/><g clip-path="url(#nkTimHair)">`;
    [[-132, -126, -64, -190, 40, -238], [-100, -122, -22, -186, 84, -236], [-56, -136, 14, -184, 120, -224], [-10, -142, 60, -180, 150, -206], [40, -146, 100, -166, 160, -150], [-146, -96, -112, -170, -60, -222]].forEach(([x0, y0, cx, cy, x1, y1]) => {
      g += `<path d="M ${x0} ${y0} Q ${cx} ${cy} ${x1} ${y1}" stroke="${TC.hairHi}" stroke-width="7" fill="none" stroke-linecap="round" opacity="0.75"/><path d="M ${x0 + 14} ${y0 + 10} Q ${cx + 14} ${cy + 10} ${x1 + 10} ${y1 + 12}" stroke="${ink}" stroke-width="3" fill="none" stroke-linecap="round" opacity="0.55"/>`; });
    g += `</g><path d="M -166 -64 L -160 -6 L -146 -34 L -148 -84 Z M 166 -64 L 160 -6 L 146 -34 L 148 -84 Z" fill="url(#nkH1)" opacity="0.6"/>`;
    g += `<path d="M -166 -64 C -184 -128 -146 -194 -70 -228" stroke="${C.rim}" stroke-width="5" fill="none" opacity="0.7" stroke-linecap="round"/><path d="M 166 -64 C 184 -128 156 -194 100 -236" stroke="${C.warm}" stroke-width="5" fill="none" opacity="0.7" stroke-linecap="round"/>`;
    // Kopfhörer: schwarze Muscheln, oranges Band über dem Kopf (sein Markenzeichen)
    if (hp === 'head') g += `<path d="M -176 -20 C -196 -280 196 -280 176 -20" stroke="${ink}" stroke-width="40" fill="none" stroke-linecap="round"/><path d="M -176 -20 C -196 -280 196 -280 176 -20" stroke="${TC.band}" stroke-width="26" fill="none" stroke-linecap="round"/>` +
      `<path d="M -166 -60 C -176 -250 -60 -268 0 -268" stroke="${TC.bandHi}" stroke-width="6" fill="none" stroke-linecap="round" opacity="0.8"/>`;
    if (hp === 'head') [-1, 1].forEach(sd => { g += `<g transform="translate(${sd * 172} 8)"><ellipse cx="0" cy="0" rx="46" ry="82" fill="${TC.cup}" ${S(7)}/><ellipse cx="${sd * -6}" cy="0" rx="26" ry="58" fill="#242633" ${S(4)}/><path d="M ${sd * -30} -52 Q ${sd * -44} 0 ${sd * -30} 52" stroke="${sd < 0 ? C.rim : C.warm}" stroke-width="5" fill="none" opacity="0.6" stroke-linecap="round"/></g>`; });
    return g + `</g>`;
  };

  // ---------- Kralle des Nachtkrapp: Bein von oben, drei Krallenzehen, die eine Schulter packen (grip 0 = offen .. 1 = zugepackt) ----------
  // o: x, y (Mitte der Zehen), k, grip, from [x, y] (Ansatz des Beins oben), rise (Zug nach oben, Pixel)
  NK.talon = (lt, t, o = {}) => {
    const k = o.k || 1, gr = c01(o.grip === undefined ? 1 : o.grip), x = o.x === undefined ? 560 : o.x, y = (o.y === undefined ? 1730 : o.y) - (o.rise || 0), fr = o.from || [540, 960];
    const tremble = gr > 0.5 ? 3 * Math.sin(lt * 60) : 0, leg = [[fr[0], fr[1]], [lp(fr[0], x, 0.55) + 36, lp(fr[1], y, 0.55)], [x + tremble, y - 90 * k]];
    const arm = !!o.arm;   // arm = Fellarm des Chupacabra (dicker, fast schwarz, Fellzacken) statt Vogelbein
    let s = TOON.limb(leg, (arm ? 134 : 96) * k, (arm ? 80 : 56) * k, arm ? '#1a2250' : '#161830', ink, 7) + TOON.limb(leg, 22 * k, 14 * k, '#4a5486', null, 0).replace('<path ', '<path opacity="0.6" ') +
      `<path d="M ${f(leg[0][0] - 44 * k)} ${f(leg[0][1])} Q ${f(leg[1][0] - 40 * k)} ${f(leg[1][1])} ${f(leg[2][0] - 26 * k)} ${f(leg[2][1])}" stroke="#86a2ee" stroke-width="6" fill="none" opacity="0.8" stroke-linecap="round"/>`;
    if (arm) for (let i = 0; i < 5; i++) {
      const u = (i + 0.6) / 5.4, px = lp(leg[0][0], leg[2][0], u) + 66 * k * (1 - 0.35 * u), py = lp(leg[0][1], leg[2][1], u) + 6 * k;
      s += `<path d="M ${f(px)} ${f(py)} l ${f(40 * k)} ${f(-34 * k)} l ${f(-6 * k)} ${f(50 * k)} Z" fill="#1a2250" stroke="${ink}" stroke-width="5" stroke-linejoin="round"/>`;
    }
    [-1, 0, 1].forEach(i => {
      const bx = x + tremble + i * 30 * k, by = y - 80 * k, spread = (1 - gr) * 44 + 6, tx2 = bx + i * (spread + 24 * (1 - gr)) * k, ty2 = by + (96 + 34 * gr) * k;
      s += `<path d="M ${f(bx - 18 * k)} ${f(by)} C ${f(bx - 20 * k)} ${f(by + 50 * k)} ${f(tx2 - 14 * k)} ${f(ty2 - 30 * k)} ${f(tx2 - i * 22 * gr * k)} ${f(ty2)} C ${f(tx2 + 8 * k)} ${f(ty2 - 26 * k)} ${f(bx + 18 * k)} ${f(by + 40 * k)} ${f(bx + 18 * k)} ${f(by)} Z" fill="#161830" ${S(6)}/>`;
      s += `<path d="M ${f(tx2 - i * 22 * gr * k)} ${f(ty2)} l ${f(-i * 8 * k)} ${f(-24 * k)}" stroke="#dfe3f2" stroke-width="${f(5 * k)}" stroke-linecap="round" opacity="0.9"/>`;
    });
    return s;
  };

  // ---------- Tim klein, rennt von vorn auf die Kamera zu (Weitaufnahme), etwas kräftiger gebaut als Akh Ahmed ----------
  NK.timRunner = (lt, t, o = {}) => {
    const hp = o.phones === undefined ? 'neck' : o.phones, k = o.k || 1.8, ph = lt * Math.PI * 2 * 1.45 + (o.ph === undefined ? 1.1 : o.ph), bob = -6 * Math.abs(Math.sin(ph));
    let g = `<g transform="translate(${f(o.x || 540)} ${f(o.y || 1200)}) scale(${k})">`;
    g += `<ellipse cx="0" cy="2" rx="50" ry="9" fill="#02020a" opacity="0.55"/>`;
    const leg = sd => { const psi = ph + (sd > 0 ? Math.PI : 0), lift = Math.max(0, Math.sin(psi)); return [[sd * 15, -90 + bob], [sd * (20 + 7 * lift), -50 - 20 * lift + bob * 0.5], [sd * (18 + 4 * lift), -8 - 46 * lift]]; };
    [-1, 1].forEach(sd => { const L = leg(sd); g += TOON.limb(L, 21, 14, TC.pants, ink, 3) + `<ellipse cx="${f(L[2][0])}" cy="${f(L[2][1] - 2)}" rx="14" ry="7.5" fill="#dfe4f5" ${S(3)}/>`; });
    // Rucksack (gepflanztes Detail, Airfryer-Ende 2026-12-15): beult hinter den Schultern aus, ein dickes schwarzes Stromkabel mit weißem Stecker baumelt an der Seite
    if (o.pack) g += `<path d="M -54 ${f(-156 + bob)} C -60 ${f(-136 + bob)} -58 ${f(-106 + bob)} -50 ${f(-90 + bob)} L 50 ${f(-90 + bob)} C 58 ${f(-106 + bob)} 60 ${f(-136 + bob)} 54 ${f(-156 + bob)} Z" fill="#2a3052" ${S(3.5)}/><path d="M -54 ${f(-156 + bob)} C -60 ${f(-136 + bob)} -58 ${f(-106 + bob)} -50 ${f(-90 + bob)}" stroke="${C.rim}" stroke-width="2.6" fill="none" opacity="0.7"/>`;
    // Oberkörper: breiter als bei Akh Ahmed, graue Jacke
    g += `<path d="M -42 ${f(-154 + bob)} C -50 ${f(-128 + bob)} -40 ${f(-100 + bob)} -33 ${f(-86 + bob)} L 33 ${f(-86 + bob)} C 40 ${f(-100 + bob)} 50 ${f(-128 + bob)} 42 ${f(-154 + bob)} C 24 ${f(-164 + bob)} -24 ${f(-164 + bob)} -42 ${f(-154 + bob)} Z" fill="${TC.hood}" ${S(3.5)}/>`;
    g += `<path d="M -42 ${f(-154 + bob)} C -50 ${f(-128 + bob)} -40 ${f(-100 + bob)} -33 ${f(-86 + bob)} L 0 ${f(-86 + bob)} L 0 ${f(-160 + bob)} Z" fill="url(#nkH1)" opacity="0.4"/><path d="M 0 ${f(-158 + bob)} V ${f(-86 + bob)}" stroke="${ink}" stroke-width="2.5"/>`;
    [-1, 1].forEach(sd => { const psi = ph + (sd > 0 ? 0 : Math.PI), fy = -128 + 16 * Math.sin(psi) + bob; g += TOON.limb([[sd * 36, -148 + bob], [sd * (53 + 4 * Math.cos(psi)), -120 + 6 * Math.sin(psi) + bob], [sd * 38, fy]], 17, 13, TC.hood, ink, 3) + `<circle cx="${f(sd * 38)}" cy="${f(fy)}" r="8" fill="${TC.skin}" ${S(2.6)}/>`; });
    if (o.pack) {
      [-1, 1].forEach(sd => { g += `<path d="M ${sd * 24} ${f(-160 + bob)} C ${sd * 30} ${f(-140 + bob)} ${sd * 36} ${f(-118 + bob)} ${sd * 34} ${f(-94 + bob)}" stroke="${ink}" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M ${sd * 24} ${f(-160 + bob)} C ${sd * 30} ${f(-140 + bob)} ${sd * 36} ${f(-118 + bob)} ${sd * 34} ${f(-94 + bob)}" stroke="#1a1f38" stroke-width="5.5" fill="none" stroke-linecap="round"/>`; });
      const sw = 9 * Math.sin(ph * 0.5 + 0.6) + 5 * Math.sin(ph), cx1 = -64 + sw * 0.4, cx2 = -70 + sw, ey = -26 + 3 * Math.abs(Math.sin(ph + 0.4));
      g += `<path d="M -56 ${f(-112 + bob)} C ${f(cx1 - 14)} ${f(-96 + bob)} ${f(cx2 + 10)} ${f(-66 + bob)} ${f(cx2)} ${f(ey - 12)}" stroke="${ink}" stroke-width="7.5" fill="none" stroke-linecap="round"/><path d="M -56 ${f(-112 + bob)} C ${f(cx1 - 14)} ${f(-96 + bob)} ${f(cx2 + 10)} ${f(-66 + bob)} ${f(cx2)} ${f(ey - 12)}" stroke="#2c3560" stroke-width="3.6" fill="none" stroke-linecap="round"/>`;
      g += `<g transform="translate(${f(cx2)} ${f(ey)}) rotate(${f(sw * 1.2)})"><rect x="-8" y="-14" width="16" height="22" rx="4" fill="#f1f3fb" ${S(2.8)}/><path d="M -4 8 V 17 M 4 8 V 17" stroke="${ink}" stroke-width="3.2" stroke-linecap="round"/><path d="M -5 -9 V 2" stroke="#9aa3c8" stroke-width="2.2" stroke-linecap="round"/></g>`;
    }
    // Kopf mit Kopfhörern
    const hy = -174 + bob;
    if (hp === 'neck') g += `<path d="M -21 ${f(hy + 17)} C -22 ${f(hy + 42)} 22 ${f(hy + 42)} 21 ${f(hy + 17)}" stroke="${ink}" stroke-width="7.5" fill="none" stroke-linecap="round"/><path d="M -21 ${f(hy + 17)} C -22 ${f(hy + 42)} 22 ${f(hy + 42)} 21 ${f(hy + 17)}" stroke="${TC.band}" stroke-width="4.5" fill="none" stroke-linecap="round"/>` + [-1, 1].map(sd => `<ellipse cx="${sd * 22}" cy="${f(hy + 36)}" rx="6.5" ry="9" fill="${TC.cup}" ${S(2.4)}/>`).join('');
    g += `<rect x="-7" y="${f(hy + 12)}" width="14" height="6" fill="${TC.skinSh}"/><circle cx="0" cy="${f(hy)}" r="18.5" fill="${TC.skin}" ${S(3)}/>`;
    g += `<path d="M -17 ${f(hy - 4)} C -19 ${f(hy - 24)} 19 ${f(hy - 24)} 17 ${f(hy - 4)} C 13 ${f(hy - 11)} -13 ${f(hy - 11)} -17 ${f(hy - 4)} Z" fill="${TC.hair}" ${S(3)}/>`;
    g += `<circle cx="0" cy="${f(hy)}" r="18.5" fill="url(#nkH1)" opacity="0.18"/>`;
    [-1, 1].forEach(sd => { g += `<ellipse cx="${sd * 7.6}" cy="${f(hy + 1)}" rx="4.6" ry="4.4" fill="#e6e9f3" ${S(1.6)}/><circle cx="${f(sd * 7.6)}" cy="${f(hy + 1.4)}" r="2" fill="#050409"/><path d="M ${sd * 3} ${f(hy - 6.5)} L ${sd * 12.5} ${f(hy - 7.5 - (sd > 0 ? 1 : 0))}" stroke="${ink}" stroke-width="2.2" stroke-linecap="round"/>`; });
    g += `<path d="M -7 ${f(hy + 11)} C -2 ${f(hy + 14)} 5 ${f(hy + 13.5)} 8 ${f(hy + 9)}" stroke="${ink}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
    if (hp === 'head') g += `<path d="M -22 ${f(hy - 2)} C -24 ${f(hy - 34)} 24 ${f(hy - 34)} 22 ${f(hy - 2)}" stroke="${ink}" stroke-width="7.5" fill="none" stroke-linecap="round"/><path d="M -22 ${f(hy - 2)} C -24 ${f(hy - 34)} 24 ${f(hy - 34)} 22 ${f(hy - 2)}" stroke="${TC.band}" stroke-width="4.5" fill="none" stroke-linecap="round"/>`;
    if (hp === 'head') [-1, 1].forEach(sd => { g += `<ellipse cx="${sd * 21.5}" cy="${f(hy + 1)}" rx="6" ry="10" fill="${TC.cup}" ${S(2.4)}/>`; });
    return g + `</g>`;
  };
})();
