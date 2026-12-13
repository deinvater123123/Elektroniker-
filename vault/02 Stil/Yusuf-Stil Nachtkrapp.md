---
tags: [stil, svg, yusuf]
updated: 2026-12-13
---
# Yusuf-Stil „Nachtkrapp“ (aktueller Look, nur SVG)

**Vom Nutzer freigegeben** am 2026-12-12 nach der 10-s-Preview („Genauso gefällt mir das super von der Grafik“). Code: `tiktok/studio/styles/toon_nk.js` ([[Zeichenhelfer toon_nk]]), Vorlage `tiktok/studio/videos/yusuf_nachtkrapp.js`. **Kein fal.ai, keine KI-Bilder**, alles per Code gezeichnet, Bildvibration 0,325.

## Wunsch des Nutzers
Duster, Comic-Anime ein bisschen wie **Death Note**, Farben **nur** von Straßenlaternen (warmes Orange) und Mondlicht (kaltes Blauweiß), das Monster sehr gruselig mit roten Augen. Das Setting und die Animation sollen so aussehen.

## Palette und Mittel
- **Tusche** `#05040b` (dicke Konturen), **Mond** `#f2f6ff`, Randlicht `#86a2ee`, **Laterne** `#ffb24a`, **Rot** `#ff1f2e` nur für Augen, Boxhandschuhe (`#d01a2c`) und Schlüsselwörter der Untertitel.
- Schraffur per `<pattern>` (`nkH1`, `nkH2`), Halbton-Punkte (`nkDot`) im Mond, gestufte Lichthöfe (Cel-Look), Strahlen-Mond, **Tusche-Vignette** in den Bildecken (`NK.vignette`, in der Szenen-`fx`), echte Perspektive für die Fachwerk-Gasse (`P(x,y,z) = [540 + F·x/z, vy − F·(y − h)/z]`).
- Haut `#a9744f`, Schatten `#5f3b26`. Hoodie dunkel, Sporttasche mit **roten Boxhandschuhen** (gepflanztes Detail, [[Story Loop]]).

## Figuren
- **Nachtkrapp** (`NK.raven`): riesiger Rabe mit **Klingenfedern** („Eisenflügel“, Norddeutsche Variante), **Zähnen**, roten Schlitzaugen und einem **Sack in den Krallen** (Sage: er steckt Kinder in einen Sack). Eigene Zeichnung, im Netz keine eindeutige Abbildung gefunden.
- **Yusuf** (`NK.yusuf`): 20 Jahre, Halbfigur, orange Kapuzenpulli (Hoodie), schwarze Haare als spitze Zacken, Angstgesicht (Brauen hoch und schief, riesige Augen mit kleinen wandernden Pupillen, schmaler „Oh“-Mund; ein breiter Mund mit Zähnen sieht wie Lachen aus), Schweiß, Sporttasche mit Handschuhen.
- **Läufer** (`NK.runner`): kleine Gesamtfigur beim Rennen (etwas klobig).
- **Kirchturm** (`NK.tower`): Uhr springt auf **00:01**, Glocke schwingt, Krähen fliegen auf.

## Bewegung (gratis, ohne Animationsprogramm)
Zittern, Wippen beim Rennen (14 Hz), Armschwung, Atmen, Blinzeln, Flügelschlag, flackernde Augen und Laternen, Kamera (Zoom `z`, Schwenk `pan`), Vibration, Schlag-Bilder (Negativ-Frame per `mix-blend-mode:difference`, Konzentrationslinien `rays`, Blitz, Zoom-Schlag).

## Der Bruch bei 40 s
**Neue Regel (2026-12-13, [[Regeln des Nutzers]]):** kein kompletter Cut und nicht komisch. Dieselbe Szene wie davor, das Licht nur **minimal heller** (Mond und Laternen bleiben, keine neue grelle Palette), das Monster **unverändert** (schwarz, rote Augen, gruselig) und von Yusuf fertig gemacht, der jetzt ein Macher ist. Die Fassung unten entstand davor und ist **noch nicht** angepasst.

### Bisherige Fassung (2026-12-12, `toon_nk6.js`, vor der neuen Regel)
**Dasselbe Setting, nur heller** (Wunsch des Nutzers: „soll sich ein bisschen heller werden, aber es soll nicht auf einmal in einen Boxring kommen“): die Sackgasse mit dem Tor bleibt (`NK.deadendB`, Farben nach oben gezogen, Mond und Laternenschein bleiben), dazu **grelle Comic-Effekte** (Gelb, Magenta, Cyan, Halbton-Raster, Sonnenstrahlen, Negativ-Blitz). **Ego-Perspektive:** Yusufs rote Handschuhe groß im Bild unten, der Nachtkrapp wird dumm (schielt, Schnabel schief, verheddert im eigenen Sack, Sternchen kreisen). Schlagwörter als Comic-Schriftzug („KLONK!“, „PAFF!“, „BOOM!“); bei „Haribo“ regnen Gummibärchen. Am Ende die Haustür bei Nacht (`NK.doorNight`). Danach zurück ins Dunkle für den Re-Hook. Der alte Boxring (`NK.ring` in `toon_nk3.js`) wird nicht mehr benutzt.

## Mexiko-Look (Video 2, [[Yusuf und der Chupacabra]])
Gleicher Tusche-Stil wie hier (Mondblau, Laternenorange, rote Augen), nur Vektoren. **Dunkel:** Dorfgasse mit Lehmhäusern, Papel-picado-Girlanden und Lichterketten, Kakteen, Kirchturm, am Ende das Haus von Abuela Rosa; Dorfplatz mit der riesigen Piñata; Fluss mit der weinenden Frau (La Llorona) und kalten Augen. Der **Chupacabra** hat Stachelkamm und Stachelrücken, rote Augen, Fänge und lange Zunge (von vorn, von der Seite oder nur als Schattenriss). **Hell nach dem Bruch (bisherige Fassung 2026-12-12, vor der neuen Regel vom 2026-12-13):** dieselbe Sackgasse mit dem Tor, nur heller (`MXB.wallB`, Mond und Laternen bleiben); der Chupacabra wird zur albernen türkisen Figur (`MXB.sillyChupa`, ohne Piñata-Fransen) mit wechselnden Gesichtern; Yusuf ist Ringer (Ego-Fäuste `NK.fists`, Ringerstiefel an der Tasche), gibt ihm einen **Suplex** (Chupacabra fliegt aus dem Bild und kracht von oben auf den Boden, Staub), **grillt** ihn (Ölfass-Grill mit Flammen, Zange, Chupacabra wird goldbraun) und macht ein **Sandwich** daraus (Tisch, Brötchen, Salat, Tomate, Gummibärchen). Die erste Fassung mit Fiesta, Piñata und Kojote ist abgelöst.

## Lehren aus dem Bauen
- Zeichenfläche 1080×1920 **großzügig über den Rand** zeichnen (Zoom, Schwenk, Vibration dürfen keine Leere zeigen). Verlauf-IDs eindeutig halten, Funktionsnamen mit `TOON` beginnen lassen.
- Untertitel liegen bei **70 % der Bildhöhe** (y ≈ 1344 bis 1440): Gesichter und Lampen aus dieser Zone halten.
- Rabe in `front` (volle Flügelspannweite) statt zwischen Dächern; Bauch und Sack von unten sehen wie ein Ei aus. Riesige Nahaufnahmen mit Zähnen und Negativ-Blitz wirken als Schreckmoment.
- Harter Schnitt (`trans: 'cut'`) auf Schlagmomente, sonst nimmt das Schwarz-Dip (0,35 s) die Wirkung.
- **Grenzen:** Figuren sind Standbilder mit Kamera und Effekten; Look sauberer und flacher als echtes Death Note; Figuren bewegen ihre Posen nicht wie Zeichentrick.
