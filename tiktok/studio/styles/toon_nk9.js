// Tim Gioh, der Partner von Akh Ahmed („wie Batman und Robin“, Wunsch des Nutzers 2026-12-14), gezeichnet im Stil der Horror-Stories.
// Reine SVG-Vektoren, kein fal.ai. Es ist eine Cartoon-Figur mit den Merkmalen, die den Streamer ausmachen (kurzes Haar mit Fade, Kopfhörer mit orangefarbenem Band,
// graue Kapuzenjacke), kein Nachbau eines Fotos. Keine Marken, kein Sponsor-Logo.
//   NK.tim(lt, t, o)        Halbfigur im Nahbild (Ursprung = Kopfmitte, gleiche Maße wie NK.yusuf)
//   NK.timRunner(lt, t, o)  kleiner Läufer von vorn (Ursprung = Mitte zwischen den Füßen, Höhe etwa 182 Einheiten × k, gleiche Maße wie NK.runner)
// o (Nahbild): x, y, k, mood ('smirk' | 'grim' | 'shock'), fear (0..1), talk (0..1 Mundöffnung), look [dx, dy], run (Laufwippen), ph (Phase), nohood (true = ohne Oberkörper)
(() => {
  const NK = TOON.nk, f = TOON.f, C = NK.C, ink = C.ink;
  const c01 = x => Math.max(0, Math.min(1, x));
  const TC = { skin: '#e8c4a8', skinSh: '#94675a', hair: '#3d2b21', hairHi: '#6e523f', hood: '#7f8398', hoodSh: '#3f4254', band: '#ff8a1f', bandHi: '#ffc27a', cup: '#13141c', pants: '#1a1c2b' };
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
      g += `<g transform="translate(0 -48)"><path d="M -200 292 C -244 372 -170 432 -60 410 L 60 410 C 170 432 244 372 200 292 Z" fill="${TC.hoodSh}" ${S(6)}/>`;
      g += `<path d="M -350 1560 L -350 1100 C -372 760 -350 440 -176 340 C -96 304 96 304 176 340 C 350 440 372 760 350 1100 L 350 1560 Z" fill="${TC.hood}" ${S(7)}/>`;
      g += `<path d="M -350 1560 L -350 1100 C -372 760 -350 440 -176 340 C -110 316 -40 306 0 306 L 0 1560 Z" fill="url(#nkH1)" opacity="0.4"/>`;
      g += `<path d="M 0 396 L 0 1560" stroke="${ink}" stroke-width="6"/><path d="M 7 402 L 7 1560" stroke="#b9bdd0" stroke-width="3" stroke-dasharray="7 9"/>`;
      g += `<path d="M -38 400 Q -42 474 -32 546" stroke="#e4e6f2" stroke-width="7" fill="none" stroke-linecap="round" opacity="0.9"/><path d="M 42 402 Q 48 484 40 560" stroke="#e4e6f2" stroke-width="7" fill="none" stroke-linecap="round" opacity="0.9"/>`;
      g += `<path d="M -350 1560 L -350 1100 C -372 760 -350 440 -176 340" stroke="${C.rim}" stroke-width="5" fill="none" opacity="0.55"/><path d="M 350 1560 L 350 1100 C 372 760 350 440 176 340" stroke="${C.warm}" stroke-width="5" fill="none" opacity="0.6"/></g>`;
      g += `<path d="M -84 130 L -78 290 Q 0 330 78 290 L 84 130 Z" fill="${TC.skinSh}" ${S(6)}/><path d="M -84 130 L -78 290 Q -40 308 0 312 L 0 130 Z" fill="url(#nkH1)" opacity="0.5"/>`;
    }
    // Kopfhörer um den Hals (Standard): oranges Band unter dem Kinn, Muscheln auf der Brust. Mit phones: 'head' sitzen sie auf dem Kopf.
    if (hp === 'neck' && !o.nohood) g += `<path d="M -106 226 C -102 344 102 344 106 226" stroke="${ink}" stroke-width="38" fill="none" stroke-linecap="round"/><path d="M -106 226 C -102 344 102 344 106 226" stroke="${TC.band}" stroke-width="24" fill="none" stroke-linecap="round"/>` +
      [-1, 1].map(sd => `<g transform="translate(${sd * 124} 330) rotate(${sd * -8})"><ellipse cx="0" cy="0" rx="42" ry="58" fill="${TC.cup}" ${S(7)}/><ellipse cx="${sd * -6}" cy="0" rx="24" ry="38" fill="#242633" ${S(4)}/></g>`).join('');
    // Kopf: rund und voll, weiches Kinn
    const head = `M 0 -190 C 100 -190 166 -130 168 -36 C 170 44 158 112 116 158 C 86 190 42 208 0 210 C -42 208 -86 190 -116 158 C -158 112 -170 44 -168 -36 C -166 -130 -100 -190 0 -190 Z`;
    g += `<path d="${head}" fill="${TC.skin}" ${S(7)}/>`;
    g += `<path d="M 0 -190 C -100 -190 -166 -130 -168 -36 C -170 44 -158 112 -116 158 C -86 190 -42 208 0 210 L 0 40 C -30 10 -40 -60 -30 -150 Z" fill="url(#nkH1)" opacity="0.34"/>`;
    g += `<path d="M 0 -190 C 100 -190 166 -130 168 -36 C 170 44 158 112 116 158 C 86 190 42 208 0 210 Z" fill="#ff9a30" opacity="0.1"/>`;
    g += `<ellipse cx="-98" cy="62" rx="36" ry="26" fill="#ff8a7a" opacity="0.12"/><ellipse cx="98" cy="62" rx="36" ry="26" fill="#ff8a7a" opacity="0.12"/>`;   // runde, leicht gerötete Wangen
    g += `<path d="M -128 50 C -110 96 -86 128 -60 150 M 128 50 C 110 96 86 128 60 150" stroke="${TC.skinSh}" stroke-width="6" fill="none" stroke-linecap="round" opacity="0.5"/>`;
    // Augen
    [-1, 1].forEach(sd => {
      const ex = sd * 66, ey = -30, w = 40 + 6 * fear, h = ((grim ? 11 : 13) + 17 * fear) * blink, id = 'nkTe' + (sd < 0 ? 'L' : 'R');
      const eye = `M ${-w} 0 C ${-w * 0.55} ${-h * 1.3} ${w * 0.55} ${-h * 1.3} ${w} 0 C ${w * 0.55} ${h} ${-w * 0.55} ${h} ${-w} 0 Z`;
      g += `<defs><clipPath id="${id}"><path d="${eye}"/></clipPath></defs><g transform="translate(${ex} ${ey})"><path d="${eye}" fill="#e6e9f3"/><g clip-path="url(#${id})">` +
        `<circle cx="${f(px)}" cy="${f(py)}" r="${f(18 - 3 * fear)}" fill="#3a2418"/><circle cx="${f(px)}" cy="${f(py)}" r="${f(9 + 3 * fear)}" fill="#050409"/><circle cx="${f(px - 6)}" cy="${f(py - 7)}" r="4.4" fill="#fff" opacity="0.95"/>` +
        (grim ? '' : `<path d="M ${-w} ${f(-h * 0.2)} Q 0 ${f(-h * 0.7)} ${w} ${f(-h * 0.2)} L ${w} ${f(-h * 1.6)} L ${-w} ${f(-h * 1.6)} Z" fill="${TC.skin}" opacity="${(0.55 - 0.5 * fear).toFixed(2)}"/>`) +
        `</g><path d="${eye}" fill="none" ${S(6.5)}/><path d="M ${-w - 4} -2 Q ${-w * 0.5} ${f(-h * 1.5)} ${w * 0.4} ${f(-h * 1.32)}" stroke="${ink}" stroke-width="8" fill="none" stroke-linecap="round"/>` +
        `<path d="M ${-w * 0.7} ${f(h * 0.7)} Q 0 ${f(h * 1.3)} ${w * 0.7} ${f(h * 0.7)}" stroke="${TC.skinSh}" stroke-width="5" fill="none" opacity="0.8" stroke-linecap="round"/></g>`;
    });
    // Brauen: hell, schmal; schmunzelnd links höher, grimmig nach innen unten, Schreck beide hoch
    const brow = (sd, dy0, tilt) => TOON.limb([[sd * 112, -62 - dy0 + tilt], [sd * 70, -88 - dy0], [sd * 24, -84 - dy0 - tilt]], 24, 13, TC.hair, ink, 3);
    if (grim) g += brow(-1, -16, 20) + brow(1, -16, 20);
    else if (fear > 0.3) g += brow(-1, 26 * fear, -4) + brow(1, 26 * fear, -4);
    else g += brow(-1, 22, -4) + brow(1, 4, 6);
    // Nase und Mund
    g += `<path d="M -8 -8 C -12 28 -16 50 -22 66" stroke="${TC.skinSh}" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M -33 72 C -21 91 -6 91 0 82 C 6 91 21 91 33 72" stroke="${ink}" stroke-width="5.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` +
      `<ellipse cx="-15" cy="77" rx="6.5" ry="4" fill="${ink}"/><ellipse cx="15" cy="77" rx="6.5" ry="4" fill="${ink}"/>`;
    if (talk > 0.05) {
      const mh = 8 + 34 * talk;
      g += `<path d="M -50 116 C -24 104 24 104 50 116 C 44 ${f(116 + mh * 2)} -44 ${f(116 + mh * 2)} -50 116 Z" fill="#2a0a12" ${S(6)}/><path d="M -40 114 C -18 106 18 106 40 114 L 37 ${f(124)} C 18 ${f(118)} -18 ${f(118)} -37 ${f(124)} Z" fill="#e9e4d8" ${S(3)}/>`;
    } else if (grim) g += `<path d="M -44 124 C -20 118 20 118 44 124" stroke="${ink}" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M -92 76 C -90 112 -70 146 -44 164 M 92 76 C 90 112 70 146 44 164" stroke="${TC.skinSh}" stroke-width="7" fill="none" stroke-linecap="round" opacity="0.7"/>`;
    else g += `<path d="M -48 118 C -22 132 24 130 56 100" stroke="${ink}" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M 64 96 C 76 106 78 120 70 132" stroke="${TC.skinSh}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
    // Haare (nach dem Foto des Nutzers): kurz, dunkelbraun, Seiten ausrasiert, oben nach hinten links gekämmt, hohe Stirn
    const hairP = `M -164 -44 C -186 -160 -104 -234 0 -236 C 104 -234 186 -160 164 -44 C 158 -84 148 -112 132 -132 C 96 -160 46 -172 0 -170 C -48 -170 -100 -160 -126 -132 C -146 -110 -156 -80 -164 -44 Z`;
    g += `<defs><clipPath id="nkTimHair"><path d="${hairP}"/></clipPath></defs><path d="${hairP}" fill="${TC.hair}" ${S(7)}/><g clip-path="url(#nkTimHair)">`;
    for (let i = 0; i < 12; i++) { const x = -146 + i * 27, y = -176 - 30 * Math.sin((i / 11) * Math.PI); g += `<path d="M ${f(x + 24)} ${f(y + 64)} Q ${f(x + 12)} ${f(y + 12)} ${f(x - 20)} ${f(y - 32)}" stroke="${TC.hairHi}" stroke-width="5" fill="none" stroke-linecap="round" opacity="0.75"/>`; }
    g += `</g><path d="M -164 -44 L -156 30 L -142 -8 L -146 -62 Z M 164 -44 L 156 30 L 142 -8 L 146 -62 Z" fill="url(#nkH1)" opacity="0.7"/>`;
    g += `<path d="M -164 -44 C -176 -120 -146 -190 -84 -226" stroke="${C.rim}" stroke-width="5" fill="none" opacity="0.7" stroke-linecap="round"/><path d="M 164 -44 C 176 -120 146 -190 84 -226" stroke="${C.warm}" stroke-width="5" fill="none" opacity="0.6" stroke-linecap="round"/>`;
    // Kopfhörer: schwarze Muscheln, oranges Band über dem Kopf (sein Markenzeichen)
    if (hp === 'head') g += `<path d="M -176 -20 C -196 -280 196 -280 176 -20" stroke="${ink}" stroke-width="40" fill="none" stroke-linecap="round"/><path d="M -176 -20 C -196 -280 196 -280 176 -20" stroke="${TC.band}" stroke-width="26" fill="none" stroke-linecap="round"/>` +
      `<path d="M -166 -60 C -176 -250 -60 -268 0 -268" stroke="${TC.bandHi}" stroke-width="6" fill="none" stroke-linecap="round" opacity="0.8"/>`;
    if (hp === 'head') [-1, 1].forEach(sd => { g += `<g transform="translate(${sd * 172} 8)"><ellipse cx="0" cy="0" rx="46" ry="82" fill="${TC.cup}" ${S(7)}/><ellipse cx="${sd * -6}" cy="0" rx="26" ry="58" fill="#242633" ${S(4)}/><path d="M ${sd * -30} -52 Q ${sd * -44} 0 ${sd * -30} 52" stroke="${sd < 0 ? C.rim : C.warm}" stroke-width="5" fill="none" opacity="0.6" stroke-linecap="round"/></g>`; });
    return g + `</g>`;
  };

  // ---------- Tim klein, rennt von vorn auf die Kamera zu (Weitaufnahme), etwas kräftiger gebaut als Akh Ahmed ----------
  NK.timRunner = (lt, t, o = {}) => {
    const hp = o.phones === undefined ? 'neck' : o.phones, k = o.k || 1.8, ph = lt * Math.PI * 2 * 1.45 + (o.ph === undefined ? 1.1 : o.ph), bob = -6 * Math.abs(Math.sin(ph));
    let g = `<g transform="translate(${f(o.x || 540)} ${f(o.y || 1200)}) scale(${k})">`;
    g += `<ellipse cx="0" cy="2" rx="50" ry="9" fill="#02020a" opacity="0.55"/>`;
    const leg = sd => { const psi = ph + (sd > 0 ? Math.PI : 0), lift = Math.max(0, Math.sin(psi)); return [[sd * 15, -90 + bob], [sd * (20 + 7 * lift), -50 - 20 * lift + bob * 0.5], [sd * (18 + 4 * lift), -8 - 46 * lift]]; };
    [-1, 1].forEach(sd => { const L = leg(sd); g += TOON.limb(L, 21, 14, TC.pants, ink, 3) + `<ellipse cx="${f(L[2][0])}" cy="${f(L[2][1] - 2)}" rx="14" ry="7.5" fill="#dfe4f5" ${S(3)}/>`; });
    // Oberkörper: breiter als bei Akh Ahmed, graue Jacke
    g += `<path d="M -42 ${f(-154 + bob)} C -50 ${f(-128 + bob)} -40 ${f(-100 + bob)} -33 ${f(-86 + bob)} L 33 ${f(-86 + bob)} C 40 ${f(-100 + bob)} 50 ${f(-128 + bob)} 42 ${f(-154 + bob)} C 24 ${f(-164 + bob)} -24 ${f(-164 + bob)} -42 ${f(-154 + bob)} Z" fill="${TC.hood}" ${S(3.5)}/>`;
    g += `<path d="M -42 ${f(-154 + bob)} C -50 ${f(-128 + bob)} -40 ${f(-100 + bob)} -33 ${f(-86 + bob)} L 0 ${f(-86 + bob)} L 0 ${f(-160 + bob)} Z" fill="url(#nkH1)" opacity="0.4"/><path d="M 0 ${f(-158 + bob)} V ${f(-86 + bob)}" stroke="${ink}" stroke-width="2.5"/>`;
    [-1, 1].forEach(sd => { const psi = ph + (sd > 0 ? 0 : Math.PI), fy = -128 + 16 * Math.sin(psi) + bob; g += TOON.limb([[sd * 36, -148 + bob], [sd * (53 + 4 * Math.cos(psi)), -120 + 6 * Math.sin(psi) + bob], [sd * 38, fy]], 17, 13, TC.hood, ink, 3) + `<circle cx="${f(sd * 38)}" cy="${f(fy)}" r="8" fill="${TC.skin}" ${S(2.6)}/>`; });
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
