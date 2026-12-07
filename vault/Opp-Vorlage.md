# Opp-Vorlage („Your opp is a …“)

**Zweck:** Jede weitere Folge der Reihe kostet nur noch Gegner + Fakten + Texte, statt ein ganzes Video neu zu bauen. Grobe Schätzung: **8 bis 15 Folgen** zum Preis eines komplett neu gebauten Videos (wie das Huhn).

## Dateien
- `tiktok/studio/styles/opp.js`: `oppVideo(cfg)` baut die 10 Szenen, Musik, Effekte und Spielgrafik. Der Kopfkommentar listet **alle Config-Felder** (Pflicht und optional).
- `tiktok/studio/videos/trex_opp.js`: vollständiges Beispiel (nur noch Config). Das Bild ist byteidentisch zum früheren Video (27 Testbilder verglichen, auch nach den neuen Hooks).
- `tiktok/studio/videos/capybara_opp.js` + `styles/capybara.js`: zweites Beispiel mit einer **Herde** (17 Tiere) statt Einzelgegner, eigener Zwischenszene (Teich) und eigenen Requisiten.
- Fehlt ein Pflichtfeld oder passen `cap` und `capT` nicht zusammen, bricht das Rendern mit einer lesbaren Meldung ab.

## Ablauf für eine neue Folge (z. B. „Your opp is a Gorilla“)
1. **Gegner und 3 Fakten mit Quelle** recherchieren (wie beim T-Rex: Kraft, Tempo, Wendigkeit). Pflicht: Studie nennen, Unsicheres kennzeichnen. Daraus werden Szene 6, 7 und 8.
2. **Gegner zeichnen**, falls es ihn noch nicht gibt: eine Funktion `gorilla(o)` in `tiktok/studio/styles/<gegner>.js` mit der Schnittstelle von `trex()` (`x, y, s, rot, sx, flip, t, walk, jaw, eye, look, tail, armWave, bob`, schaut nach links). Etwa 40 bis 60 Zeilen, das ist der größte Posten.
3. **Config schreiben:** `cp tiktok/studio/videos/trex_opp.js tiktok/studio/videos/<name>_opp.js`, dann Gegner, Texte, Zahlen, Quellen, Waffen ersetzen.
4. **Testbilder** `node tiktok/studio/render.js <name>_opp --frames 1,8,17,31,36,45,55` ansehen, besonders Szene 6, 8 und 9. Sitzen Mund, Schwindelsterne oder Burger falsch, in der Config `opp.anchor` anpassen (`mouth`, `eat`, `star8`, `star9`).
5. **Sprechertext** mit `--lang en` rendern (landet in `tiktok/scripts/<name>_opp_en.txt`), Stimme auf der ElevenLabs-Website erzeugen, dann `bash tiktok/studio/add_voice.sh <name>_opp en <mp3> 65`.
6. Rendern, prüfen, committen, pushen, Buffer-Post (Raw-Link mit Commit-SHA, KI-Label). Fortschritt aktualisieren.

## Beat-Plan: so viele Untertitel-Teile pro Szene (`capT` in Sekunden)
| Nr | Szene | Takte | Was im Bild passiert |
|---|---|---|---|
| 1 | Hook | 0.15 / 2.5 / 3.6 | Gegner taucht auf und brüllt (0.5 bis 2.2), HP-Balken 2.9, YOU-Marke 3.6 |
| 2 | Ausrüstung | 0.1 / 2.0 / 3.4 | Handy groß bis 2.0, LOADOUT-Tafel 2.0, vier Kacheln 3.4 / 3.8 / 4.2 / 4.6 |
| 3 | Scouting | 0.1 / 3.0 | Werte-Tabelle (Zeilen 0.3 bis 1.8), Vergleichsobjekt fährt ein 2.9, Banner 3.2 |
| 4 | Runde 1 | 0.1 / 2.0 / 3.8 | Schüsse 0.55 bis 1.5, Treffer −1 bei 2.05, Pointe 3.8 |
| 5 | Runde 2 | 0.1 / 2.2 / 3.3 | Schüsse ab 0.6, Gegner wird sauer 2.2, kommt näher ab 3.5 |
| 6 | Fakt 1 (Kraft) | 0.1 / 3.9 | Angriff 0.85, Messbalken ab 1.6, Vergleichsbild 3.9 |
| 7 | Fakt 2 (Tempo) | 0.1 / 1.3 / 4.6 | Flucht, PLOT TWIST 1.3, Zahlentafel 4.6 |
| 8 | Fakt 3 (Wenden) | 0.1 / 2.8 / 4.4 | Gegner dreht langsam, Zickzack ab 2.8, schwindlig 4.4 (−7) |
| 9 | Sieg | 0.1 / 2.6 / 5.4 | Gegner stolpert über den Grill 1.0 bis 1.35, isst Burger ab 2.6, STAGE CLEAR 5.4 |
| 10 | Schluss | 0.2 / 2.9 | W-/L-Knöpfe, Follow-Knopf 2.9 |

Die Sätze müssen zu diesen Takten passen (erster Satz = Aufbau, zweiter = Reaktion, dritter = Pointe). Anzahl der Teile pro Szene gleich lassen.

## Was in der Vorlage fest ist und was sich ändern lässt
- **Fest (Standard-Gags):** Schaumstoff-Blaster wird verschluckt (Szene 6), Flucht durch die Straße (7), Zickzack (8), Grill und Burger (9), Musik (Chiptune), Stimmenpausen. Jeder Gag lässt sich über die Hooks unten austauschen.
- **Per Config änderbar:** Gegner, alle Texte und Zahlen, Ausrüstung (Kacheln), Handy und Jahr (`stamp` oder eigenes `overlay`), Waffen und Schusseffekte (`round1.shot`, `round2.shot`), Vergleichsbilder, Töne des Gegners (`roar`, `step`, `bite`).
- **Ganze Szene ersetzen:** `scenes: { 6: (szene, hilfen) => neueSzene }`, wenn der Gag zum Gegner nicht passt. `hilfen` enthält `P, opp, squad, ORDER, XS, YARD, K, NAME, LAB, A, run, dmg, source, youTag, HP, DMG`; Beispiel: Szene 8 im Capybara-Video (Herde rennt in den Teich).

## Zusätzliche Hooks (alle optional, Standard = T-Rex-Verhalten)
| Hook | Wirkung |
|---|---|
| `hp: [0.99, 0.97, 0.9]`, `dmg: ['-1', '-2', '-7']` | HP-Stand nach Runde 1, Runde 2, Fakt 3 und die Schadenszahlen dazu (Capybaras: `[1, 0.99, 0.99]`, `['-0', '-1', '-0']`) |
| `round1.eye: lt => 'blank'\|'happy'\|'angry'\|'dizzy'` | Augen des Gegners in Szene 4 (z. B. glücklich nach dem Wasserstrahl) |
| `round2.sfx: [...]` | eigene Sounds statt Feuerwerk (Szene 5); dazu `round2.shot` für die Bilder |
| `fact1.camera: lt => ({x, y, z})` | Kamerafahrt in Szene 6, wenn der Mund nicht oben im Bild sitzt |
| `fact2.chase: lt => x`, `fact2.pace`, `fact2.steps: [Zeiten]` | Verfolger-Position, Lauftempo und Schrittgeräusche in Szene 7 (schneller Gegner holt auf) |
| `win.prop: (t, smoke) => svg`, `win.food: (x, y, t) => svg`, `win.sfx: [...]`, `win.label` | statt Grill und Burger (Szene 9 und 10), eigener Sieg-Text im HP-Balken |
| `outro.food: t => svg`, `outro.note: 'Text'` | Essen am Maul in Szene 10 und Hinweis oben im Abspann (z. B. „Cartoon. No real capybaras were harmed.“) |
| `opp.shift: { 3: [0, -110] }` | verschiebt den Gegner in den Szenen mit fester Position (2, 3, 7, 10) |

## Herde oder Gruppe als Gegner (Lehren aus der Capybara-Folge)
- Eine Gruppe ist nur eine Zeichenfunktion mit derselben Schnittstelle (`capyHerd(o)`). Der Ursprung liegt wie beim T-Rex auf Hüfthöhe (Füße bei y +150 bis +262), dann passen die festen Positionen in den Szenen.
- Die Herde besteht aus 3 Reihen (6 + 6 + 5), von links nach rechts gezeichnet, damit jeder Kopf sichtbar bleibt. `row` zeichnet nur eine Reihe, dadurch lassen sich Wasserlinien dazwischen legen (Teich-Szene).
- `rot` kippt jedes Tier etwas verschieden (Domino-Effekt), `jaw` und `eye` gelten für alle, `walk` bekommt pro Tier einen Phasenversatz.
- **Anker neu rechnen:** `opp.anchor.mouth` = Maul des vordersten Tiers (für den Blaster-Gag), `star9` = über dessen Kopf. Quick-Check mit Testbild 31 s.
- Ablauf der Capybara-Folge: Hook, Ausrüstung (Melone statt Feuerwerk), Scouting (Meerschweinchen-Vergleich), Wasserpistolen wirken nicht („moisturized“), Wasserballons und Schaumpfeile machen sie wütend, Fakt Gewicht, Fakt Tempo (Herde holt auf), **Twist: sie rennen gar nicht zu euch, sondern in den Teich** (Fakt Wasser), Wassermelone, „Opp befriended“.
- Für Tiere gilt: nur harmloses Spielzeug (Wasser, Schaum, Melone), nie Feuerwerk oder Lärm gegen Tiere; im Abspann der Hinweis „Cartoon. No real <Tier> were harmed.“

## Regeln für diese Reihe
- Waffen nur als Spielzeug oder Nostalgie (Wasserpistole, Schaumstoff-Blaster, Feuerwerk) oder als Cartoon-Gadget. Keine echten oder illegalen Waffen, kein „YN“-Begriff.
- Tiere und Monster nur als Cartoon, kein Blut, kein Tierleid. Bei Tieren in Gefahr Hinweis im Abspann.
- KI-Label bei jedem Post. Kein Hinweis auf ElevenLabs im Beschreibungstext.
