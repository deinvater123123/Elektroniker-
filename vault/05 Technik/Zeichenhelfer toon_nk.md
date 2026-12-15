---
tags: [technik, svg, toon_nk]
updated: 2026-12-12
---
# Zeichenhelfer `TOON.nk` (`tiktok/studio/styles/toon_nk.js`)

Alles liefert **SVG-Text** zurück und wird in `shots[].svg` oder `front`/`behind` der Straße zusammengesetzt. Look: [[Yusuf-Stil Nachtkrapp]]. Palette `NK.C = { ink, moon, rim, warm, red, plaster, plasterFar, roof, win, skin, skinSh, hair, hood, hoodSh, pants, glove, gloveHi, … }`.

| Funktion | Zweck und wichtige Parameter |
|---|---|
| `NK.defs()` | Verläufe, Schraffur-Muster, Punkte-Raster (`nkH1`, `nkH2`, `nkDot`, `nkEye`, `nkHalo`, `nkLamp`, `nkSky`, `nkFog`, `nkRoad`, `nkMoonRef`). **Pro Shot einmal einbinden** (steckt in `NK.street`). |
| `NK.sky(t, {mx, my, mr})` | Himmel mit riesigem Strahlen-Mond (Position, Radius) |
| `NK.street(lt, t, {vy, F, h, mx, my, mr, behind, front, endZ, endLit, litRate, flicker})` | Fachwerk-Gasse in echter Perspektive mit 5 Laternen; `behind`/`front` = SVG hinter/vor der Straße (Figuren), `endZ` = Tiefe des Straßenendes, `endLit` = Haus am Ende beleuchtet |
| `NK.raven(lt, t, {x, y, k, flap, ph, wing, eyes, mouth, sack, rot, rim})` | Nachtkrapp: `k` = Größe (1 ≈ 1300 px Spannweite), `flap` = Flügelschlagfrequenz, `wing` = feste Flügelhaltung −1..1, `eyes` = Augenleuchten 0..1, `mouth` = Schnabelöffnung 0..1, `sack` = Sack in den Krallen |
| `NK.yusuf(lt, t, {x, y, k, rot, fear, pant, red, look, run, bag})` | Halbfigur: `fear` 0..1 (Angstgesicht), `pant` = Atmen/Schweiß, `red` = rote Spiegelung in den Augen, `look` = Pupillenversatz, `bag` = Tasche mit Handschuhen |
| `NK.runner(lt, t, {x, y, k})` | kleiner Läufer (Ganzfigur) |
| `NK.tower(lt, t, {tick, bell, behind, crows})` | Kirchturm mit Uhr, springt zur Zeit `tick` auf 00:01, Glocke schwingt ab `bell`, Krähen fliegen auf |
| `NK.vignette(a)` | Tusche-Schraffur in den Ecken, in der Szenen-`fx` zu verwenden |
| `NK.eyes` | Augenpaar mit Schein (Hilfsfunktion) |

## Hilfsfunktionen in den Video-Dateien
- `rays(lt, n, farbe, alpha, r0)`: Konzentrationslinien zum Bildmittelpunkt, flackern alle 0,07 s.
- `wash(farbe, a)`: Farbfläche (Blitz, Rotschimmer).
- Schlag-Bild: `<rect fill="#fff" style="mix-blend-mode:difference"/>` für zwei Frames in der Szenen-`fx`.
- `clamp`, `prog`, `ease` kommen aus `lib.js`.

## Regeln beim Zeichnen
- Untertitelzone bei 70 % der Höhe frei halten (Lampen, Gesichter).
- Figuren in `front` (volle Spannweite sichtbar), Zeichenfläche über den Rand, Namen mit `TOON` beginnen, IDs eindeutig.
- Frisur nach der Stirn zeichnen, Brauen nach den Haaren, Hoodie nach Tasche und Händen, damit nichts verdeckt wird. Tasche und Handschuhe werden **nach** dem Hoodie gezeichnet.

## Weitere Dateien der Reihe (alle erweitern `TOON.nk`, Ladereihenfolge ist alphabetisch)
`render.js` lädt `lib.js`, dann **alle** `styles/*.js` in alphabetischer Reihenfolge, dann `videos/<name>.js`. Style-Dateien stehen in `(() => { … })();`; neue Dateien, die `TOON.nk` erweitern, müssen **nach** `toon_nk.js` einsortiert werden (`toon_nk2.js` … `toon_nk7.js`). Verlauf-IDs eindeutig halten (Präfix `nk`, `mx`).

| Datei | Inhalt |
|---|---|
| `toon_nk2.js` | `NK.bump(q, auf, ab)` (Impulskurve), `feathers`, `hedge` (Hecke mit Augenpaaren), `glint(x, y, r, q)` (Blitzstern), `glove`, `bag(lt, t, {x, y, k, fall, ground})` (Tasche mit Handschuhen, fällt und springt), `deadend` (Sackgasse), `wingShadow`, `eyeClose(lt, t, {shut, red})` (Yusufs Augen in Nahaufnahme, Lider schließen sich), `giantEyes` (Re-Hook über dem Dach) |
| `toon_nk3.js` | **helle Welt** (`NK.B`-Palette): `bdefs`, `burst` (Sonnenstrahlen), `star`, `rays`, `pow(lt, t0, 'PAFF!', x, y, {…})` (Zackenstern mit Lautmalerei), `ring` (Boxring mit Publikum), `gloves(lt, t, {L, R, bump, guard})` (Ego-Handschuhe), `sillyRaven` (alberner Nachtkrapp), `sackHang`, `doorScene` (Haustür mit Schlüssel) |
| `toon_nk4.js` | **Mexiko dunkel** (`TOON.nk.mx`): `street` (Lehmhäuser, Papel picado, Lichterketten, Kirche, Abuelas türkises Haus am Ende), `chupaFront`, `chupaSide(p 0 Lauern … 1 Sprung)`, `goats` (stehende Ziegen mit Glocken, `gdy` verschiebt nur die Tiere, `empty` zeigt den leeren Pferch mit Glocke und Strick), `cactusField` (rote Augen, Stachelsalve: `needles` = Zeit seit der Salve), `cactus` |
| `toon_nk5.js` | Mexiko dunkel: `plaza` (Dorfplatz mit riesiger Piñata), `pinata`, `roofPeek` (Chupacabra über der Dachkante), `wall` (Sackgasse, Tor, wachsender Schatten), `river` (La Llorona am Ufer, `raise` hebt den Kopf, kalte Augen), `eyesCold`. **Mexiko hell** (`TOON.nk.mxb`): `fiesta` (Sonne, Papel picado, Sombrero-Publikum, Terrakotta-Boden), `hang` + `sillyChupa` (Piñata-Chupacabra an der Schnur; Gesichter `cocky`, `confused`, `scared`, `dizzy`, `ko`, `mange`; `fringe` = Papierfransen, `bald` = Kostüm fällt ab, dünner Kojote mit Räude), `candy` (Bonbons bei Schlägen), `candyRain`, `abuela` (Tür geht auf, Abuela mit Kochlöffel) |
| `toon_nk6.js` | Nachtkrapp-Neufassung (Wunsch des Nutzers: dasselbe Setting, nur heller): `NK.deadendB(lt, t, {lift, lamp, flicker, beam, front})` (die Sackgasse aus `NK.deadend`, Farben nach oben gezogen, Mond- und Laternenschein, optional Eisenstange für den Sack), `NK.doorNight` (Haustür bei Nacht mit Mond und Sternen), `NK.gummies(lt, t0, {n, x, y, v, g, spread, k, seed})` (Gummibärchen-Regen), `NK.bear` (ein Gummibärchen) |
| `toon_nk7.js` | Chupacabra-Neufassung: `MX.roofRun(lt, t, {x, k, roofY, mouth, tongue})` (Dach mit rennendem Chupacabra, **Füße auf dem Dach**), `NK.boot` (rote Ringerstiefel an der Tasche; wird benutzt, wenn **`NK.item = 'boots'`** gesetzt ist, sonst Boxhandschuhe), `NK.fists(lt, t, {L, R, bump, bumpY, guard, k})` (Ringer-Fäuste in Ego-Sicht, Haut und Handgelenkbänder), `NK.tongs` (Grillzange), `MXB.wallB(lt, t, {front, lift, shadow, sy})` (die helle Sackgasse mit Tor), `MXB.grill(lt, t, {flame, on, burst, smoke, front})` (Ölfass-Grill mit Flammen, Rost und Rauch), `MXB.cooked(svg, cook)` (Gargrad: Türkis → Goldbraun), `MXB.sandwich(lt, t, {tL, tT, tC, tG, tB, lift, face, front})` (Tisch, Brötchen, Salat, Tomate, Chupacabra, Gummibärchen, Deckel mit Fallanimation), `MXB.abuelaNight` (Abuelas Haustür bei Nacht) |

**Namen in der Video-Datei:** Die Seite lädt `lib.js` global. Eigene Hilfsnamen dürfen nicht `INK`, `dust`, `puff` heißen (existieren schon, Fehler „Identifier … has already been declared“, Render bricht ab).

## Zeichenregeln, die sich bewährt haben
- Wirkung der Figur in der **Untertitelzone** (bei 70 % der Höhe, y ≈ 1290 bis 1430) nicht verstecken: Ziegen und Gesichter oberhalb halten.
- Große, einfache Formen und dicke Kontur: dünne Details (Stacheln, Konturen) sehen im Daumenbild wie Kratzer aus. Effekte wie die Stachelsalve brauchen Länge 700+ px und Breite 40+ px.
- Gesichter: Brauen hoch und schief, riesige Augen mit kleinen wandernden Pupillen, schmales „Oh“ als Mund (ein breiter offener Mund wirkt wie Lachen).
- Nach jedem Umbau Probebilder ziehen (`--frames`) und ein Übersichtsblatt bauen, bevor das Video gerendert wird.

## Stand 2026-12-13 (ernste Neufassung)
- **`bumpY`:** `NK.gloves(…, {bump, bumpY})` (`toon_nk3.js`) und `NK.fists(…, {bump, bumpY})` (`toon_nk7.js`) setzen die Höhe, auf die die Fäuste beim Klatschen hochfahren (Standard 1330). Mit `bumpY: 1010` klatschen sie **über** der Untertitelzeile, damit der Schlag nicht hinter dem Text verschwindet.
- **Benutzt in den ernsten Fassungen:** `NK.deadend` (dunkle Sackgasse), `NK.raven` (unverändert), `NK.gloves`, `NK.feathers`, `NK.impacts`/`rays` (Schlagstrahlen, Alpha 0,34), `NEG` (Negativ-Blitz), `NK.doorNight`, `MX.wall` + `MX.chupaFront` (Chupacabra, unverändert), `NK.fists`, `MXB.abuelaNight`, `impactDust` (dunkler Staub, nicht `dust`).
- **Im Code, aber nicht mehr benutzt:** die komischen und hellen Helfer `NK.deadendB`, `sillyRaven`, `gummies`, `sackHang`, `NK.ring`, `MXB.wallB`, `MXB.grill`, `MXB.cooked`, `MXB.sandwich`, `NK.tongs`, `pow` mit Lautmalerei.

## Dritte Person ab 40 s (2026-12-13, zweite Absprache)
- **`NK.hero(lt, t, {x, y, k, L, R, bump, guard, rise, target, shake, fade, bare})`** (`toon_nk8.js`; `bare: true` = bloße Ringer-Fäuste mit Tape und rotem Handgelenkband statt Boxhandschuhen, im Chupacabra-Video): Yusuf **von hinten** (Kapuzenpullover, Kopf mit Haar und Ohren, ausrasierter Nacken, Mond- und Laternenrand), zwei Arme per `TOON.limb`, rote Boxhandschuhe. `L`/`R` = Schlag 0..1 (aus `hands(lt, H, holds)`), `bump` = beide Fäuste klatschen zusammen, `guard` = Deckung, `rise` = Fäuste fahren von unten in die Deckung. Standard kopf bei (330, 1560), Zieleinstellung `target` [540, 1040]. Der Kopf sitzt knapp unter der Untertitelzeile (70 % Bildhöhe), die Fäuste ragen darüber.
- **`NK.yusuf(…, {grim: true})`** (`toon_nk.js`): ernstes Gesicht ohne Angst: Augen etwas schmaler, Brauen nach innen unten, geschlossener Mund (Linie) mit Kiefermuskeln. Benutzt für die Gesichts-Nahaufnahme in Szene 11.
- **Szenenaufbau Nachtkrapp ab 40 s:** `T` (Zeiten in Szenenzeit, aus der Wortausrichtung), `ots10` und `act12` (Blick über die Schulter mit Schlägen, Rückstoß und Raben-KO), Schnitt auf `NK.eyes` in Schwarz (erlöschende Augen), Schlussbild mit Yusuf und liegendem Nachtkrapp.

## Tim Gioh und Kampf zu zweit (2026-12-14)
- **`NK.tim`** (Nahbild), **`NK.timRunner`** (Läufer) in `styles/toon_nk9.js`, `NK.hero` mit Optionen `tim` und `hair` (`styles/toon_nk8.js`): Tim von hinten rechts neben Akh Ahmed (`timB` = `NK.hero({x: 800, y: 1610, k: 0.86, bare: true, tim: true, hair: '#4a3426'})`), Akh Ahmed steht links (`NK.hero` hat Standard `x` 330).
- **`NK.talon(lt, t, {x, y, k, grip, rise, from, arm})`:** Kralle, die eine Schulter packt. Mit `arm: true` ein **Fellarm des Chupacabra** (dicker, helleres Blau `#1a2250` wegen des Kontrasts zum dunklen Fell, Fellzacken), er kommt am besten von der Seite (`from: [-80, 760 + …]`), **nicht aus dem Maul**.
- **Cover:** `videos/cover_ahmed_tim.js` zeichnet beide Helden vorn und das Monster dahinter, Aufruf `NO_SERIES=1 node tiktok/studio/render.js cover_ahmed_tim --lang de --frames 1.0,4.0`, dann `cover_ahmed.js`. Die Köpfe müssen oberhalb von y ≈ 1000 liegen, darunter deckt der Verlauf des Covers ab.

## Airfryer-Ende (2026-12-15, `styles/toon_nkz_fry.js`, lädt nach `toon_nk9.js`)
- **`NK.fry(lt, t, o)`** Airfryer von vorn (Standfläche-Mitte als Ursprung, Höhe ≈ 400 × k). Optionen `open`, `part` ('back' | 'front': dazwischen kann man etwas „in den Korb“ zeichnen), `glow`, `steam`, `press`, `shake`, `disp { temp, time, lit }`, `cable`, `ding`. **`NK.fryClip(id, x0, y0, x1, y1)`** beschneidet ein Bild, damit etwas im Korb verschwindet.
- **`NK.fist`**, **`NK.armHold`** (Arm vom Bildrand zur Faust, `sleeve`, `band`, `skin`), **`NK.plate`**, **`NK.barrel`** (Feuertonne), **`NK.person`** (freundliche Halbfigur mit Mütze, Kappe, Kopftuch, Bart, Brille, Schal, `plate`, `thumb`). Alles Vektoren, keine Marken.
- **Kleiner Chupacabra:** `MX.chupaFront` hat einen Körper, der 1600 × k nach unten reicht. Für ein hundegroßes Wesen `k` ≈ 0,5 und unten mit einer SVG-Maske (Verlauf in Bildkoordinaten) ausblenden, siehe `chupaLimp` in `videos/yusuf_chupacabra.js`.
- **Rucksack mit Kabel:** `NK.timRunner(…, { pack: true })` und `NK.hero(…, { tim: true })` (Rückenansicht) zeichnen Tims Rucksack mit Stromkabel.

## Alltags-Look (`styles/toon_nkz_alltag.js`, 2026-12-15)
`NK.at` (Kurzform `AT`): `defs()` (zusätzlich zu `NK.defs()`), `room(lt, t, {sun})` helles Zimmer (Bodenkante y = 1190), `beanbag(x, y, k)`, `dream(lt, t, {sx})` und `dreamFog(lt)` (nach den Figuren zeichnen), `girl(lt, t, {x, y, k, style: long|pig|bob, hair, skin, coat, laugh, point:[dx,dy], ph})`, `haha(x, y, k, rot, txt, col, ph, lt)`, `burst(x, y, r, txt, {sub, lt, rot})`, `pants(y0, y1)` und `lyingClip(id, X, Y, K, ROT, y0)` für den liegenden Ahmed. Palette in `AT.P`. Stolpersteine: In Video-Dateien gibt es kein `f`, dort `TOON.f` nehmen; `NK.tim` mit `look` höchstens ±6, sonst verschwinden die Pupillen aus den schmalen Augen; Figuren, die hinter etwas sitzen, mit einem `clipPath` an der Kante abschneiden, sonst ragt der lange Hoodie darunter hervor.

## Park und Glizzy (2026-12-15, `styles/toon_nkz_park.js`, Teil 3 La Llorona, lädt nach `toon_nkz_fry.js`)
`NK.pk.park(lt, t, {lamps, flick, fog, bar, bench, mid, front})` Park am Fluss mit Laternen und Stange; `ahmedBar` (Akh Ahmed von hinten an der Stange, `up` 0..1), `girls` (drei Mädchen von hinten auf der Bank, `turn`, `clap`, `hop`), `girlRun`, `glizzy(x, y, k, rot, {water, flash, flip})` (schwarzes Spielzeug, orange Düse, Wassertank), `jets(lt, t0, dur, n, from, to, {spread, arc, life, w})`, `puddle`, `phone` (Verkaufsanzeige ohne Logo, `sold`), `count(n, total, {label, pop})` (gelber Zähler unter der Plakette, y 470), `alps` (Schnee, Berge, Ketten, rote Augen), `walkers`. `MX.llorona(x, y, k, t, raise)` ist jetzt aus `toon_nk5.js` herausgeführt. Kamera in `histVideo`: `pan` verschiebt die **Mitte** der Kamera (nicht das Bild), `z` ist der Zoom.
