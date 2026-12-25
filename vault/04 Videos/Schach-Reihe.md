---
tags: [video, schach, regeln]
status: Reihe läuft, Tipp 1 (Légal-Falle) gebaut, wartet auf Rückmeldung des Nutzers
updated: 2026-12-13
---
# Schach-Reihe (Regeln des Nutzers, 2026-12-13)

**Unabhängig von den Ahmed-Regeln.** Für Schach-Videos gelten **nicht** die Anforderungen der Yusuf-Videos (Story-Loop, Bildvibration, Ahmed-Stimmen, dunkler Look). Der Nutzer hat das ausdrücklich verlangt.

## Was die Reihe ist
- **Nur auf TikTok** (nicht YouTube, nicht Instagram). Konto-Aufteilung siehe [[Konten und Monetarisierung]].
- **Reine Erklärvideos, keine Geschichte.** Drei Arten: (1) ganz kurze Tipps, um ein besserer Spieler zu werden, (2) ein bestimmtes Szenario („wenn der Gegner so spielt, tu das“), (3) ein bestimmtes Opening erklären.
- **Möglichst kurz**, aber so lang, wie der Zug zum Erklären braucht.
- **Immer ein Hook-Satz am Anfang** (nicht der Name des Openings): „So verlierst du nicht das nächste Mal“, „So gewinnst du Schach“, „So täuschst du deinen Gegner“ und ähnlich, spannend.
- **Erzählweise wie im Beispielvideo** (Ablauf, Tempo, kurze Sätze in der zweiten Person, Quiz-Leiste „Kennst du den Namen?“, Schleife am Ende mit „Next game,“ bzw. „Nächstes Spiel,“). Das Beispielvideo gehört einem fremden Konto und liegt **nicht** im Repo, nur Muster abgeleitet, nichts kopiert.
- **Bei jedem Zug ein kleiner Klack** wie bei chess.com (`chessmove`, `chesscapture`, `chesscheck`, `chessend` in `sfx_chess.js`).
- **Keine Bildvibration** (`vibrate: 0`, `handheld: 0`, `grade: 0`).
- Grafik **ohne fal.ai, nur von Claude** (three.js für das Brett, Canvas für den Hintergrund).
- Das **erste Video ohne Ton** (gedeutet: ohne Stimme und Musik, nur die Zugsounds). Später mit Stimme nur auf Wunsch.
- Zwei Sprachen: dieselben Videos auf Englisch und Deutsch (`tr(en, de)`).

## Look (Mischung aus zwei Beispielvideos, Wunsch des Nutzers)
- **Vordergrund:** helles 3D-Brett im chess.com-Stil (Theme `bright`: grün-cremefarbenes Brett, Elfenbein- und Schwarz-Figuren, schwarzer Rahmen mit Koordinaten), schräge Kamera mit ständiger Kamerafahrt.
- **2D-Look wie im Beispiel-Screenshot (Wunsch des Nutzers, 2026-12-13: „Benutz das offizielle genau wie es hier aussieht“, danach „Doch übernehm es“, gilt ab jetzt als Standard der Schach-Reihe):** flaches Brett von oben im chess.com-Stil (grün `#769656` und creme `#eeeed2`, Koordinaten in den Randfeldern, kräftig gelbe Zugfelder, rotes Kreuz im Ring mit Eckklammern am Fehler, rotes Leuchten am König bei Schach, Pfeile), dahinter weiter der **gedämpfte Ökosystem-Hintergrund** (`ECO.dim`). Technik: `styles/chess2d.js` (`CH2D.svg({ t, fen, moves, marks, cam, bg })`, Figuren als eigene SVG-Pfade, Hintergrund als JPEG pro Bild), Beispiel `videos/chess_tip1_2d.js` (`tiktok/videos/chess_tip1_2d_en.mp4` und `_de.mp4`). **Die echten offiziellen chess.com-Grafiken sind urheberrechtlich geschützt und aus dem Container nicht abrufbar (chess.com steht nicht auf der Netzliste).** Die Figuren kamen zuerst als eigene Zeichnungen; **seit 2026-12-13 auf Wunsch des Nutzers („Cburnett will ich“) der freie Satz „cburnett“ von Colin M. L. Burnett** (Standardsatz von Lichess, Quelle `lichess-org/lila`, `public/piece/cburnett`, Lizenz laut deren `COPYING.md`: **GPLv2+**; unverändert in `styles/chess2d_pieces.js`, Skalierung `PK = 3.0`, keine Spiegelung der Springer). **Namensnennung in jede TikTok-Beschreibung eines Schach-Videos: „Chess pieces: cburnett (Colin M. L. Burnett), GPLv2+“.** Ob die GPL für Bilder in einem Video Auflagen (Copyleft) auslöst, ist nicht geklärt; Claude hat dem Nutzer vorher die unproblematischeren Sätze `chessnut` (Apache 2.0) und `rhosgfx` (CC0) empfohlen, er hat `cburnett` trotzdem gewählt. Die Sätze mit „NC“-Lizenz (CC BY-NC-SA) sind wegen der Einnahmen (Affiliate) tabu. Die Dateien aus dem Beispielvideo dürfen nicht ins Repo. Renderzeit nur etwa 3 Minuten für beide Sprachen zusammen (3D: etwa 20 Minuten). Die 3D-Fassung (`chess3d.js`, `chess_tip1_en/de.mp4`) bleibt im Repo.
- **Brett größer und Figuren mit Kontur (Wunsch des Nutzers, 2026-12-13, danach beibehalten):** Das Brett füllt im Überblick fast die ganze Breite (Kamera `O` in `chess_tip1.js`: Abstand etwa 22,7 statt 26,7). **Alle Figuren haben eine dunkle Kontur, besonders kräftig die weißen** (`chess3d.js`: umgestülpte Hülle als Rückseiten-Hülle, die entlang geglätteter Normalen 0,05 nach außen geschoben wird, Farbe `#10131c`; schwarze Figuren 0,026 in `#2a2f3d`; kleine Teile wie Zinnen, Kreuz und Kronenspitzen 45 % davon; der Boden der Hülle wird verworfen, damit kein Ring unter der Figur liegt). Weiße Figuren sind etwas dunkler (`#e9e0cb`), damit sie weniger ausbrennen.
- **Untertitel:** oben, jedes Wort in einem schwarzen Kasten (`captionStyle: 'box'`), Schlüsselwörter gold (`*wort*`), orange (`#wort`), grün (`+wort`).
- **Markierungen:** gelbe Zugfelder, Pfeile (blaugrau = Drohung, Springer als L-Pfeil), roter König bei Schach, oranger Stempel „MISTAKE“/„FEHLER“, Quiz-Leiste mit fünf verdeckten Buchstaben.
- **Hintergrund = Ökosystem (Wunsch des Nutzers, 2026-12-13):** nicht Schwarz, sondern eine gemalte Naturszene, ungefähr wie im zweiten Beispielvideo (dort Steampunk-Stadt oben und Zahnräder unten). **In jedem Video-Hintergrund immer mehrere Tiere und mehrere Pflanzen, die zu EINEM Lebensraum gehören, ein ganzes Ökosystem mit allen Teilnehmern, Tiere und Pflanzen bewegen sich minimal.** Jedes Video bekommt einen anderen Lebensraum (z. B. Savanne, Ozean mit Haien und Fischen, Regenwald, Arktis, Korallenriff …).
  - **Savanne (Video 1):** Löwe, Löwin und Junges, Giraffen, Elefanten mit Kalb, Zebras, Gnus, Geier, Flusspferd, Krokodil, Flamingos, Erdmännchen; Akazien, Baobab, Gras, Blumen, Kilimandscharo, Sonnenuntergang.
  - Technik: `styles/eco.js` (`ECO.scenes.<name>`, Canvas 2D, 1080 × 1920, Horizont bei y = 470), Einbau über `CH3D.setBackground('savanna')` neben `CH3D.setTheme('bright')`. Neue Lebensräume als weitere Funktion in `ECO.scenes` schreiben (Ozean, Regenwald …).
  - **Hintergrund zurückhaltend (Wunsch des Nutzers, 2026-12-13: „etwas dunkler und weniger hervorstechend“):** `ECO.dim = { desat: 0.42, dark: 0.33, tint: '#0b1020' }` entsättigt und dunkelt jede Szene am Ende von `ECO.draw` ab, damit Brett und Figuren im Vordergrund stehen. Die Tiere bleiben erkennbar. Gilt für alle künftigen Lebensräume (Wert in `eco.js`, auf `null` setzen schaltet es aus).
  - Das Brett **schwebt** vor der Szene und wirft einen weichen Schatten (`ShadowMaterial`). Die Kamera schaut so, dass das Brett die Mitte füllt und oben (Untertitel) und unten (Vordergrund, Wasserloch) die Szene sichtbar bleibt.

## Videos
| Nr. | Thema | Datei | Stand |
|---|---|---|---|
| 1 | Légal-Falle (Dame opfern, wenn der Springer gefesselt ist) | `videos/chess_tip1.js` → `tiktok/videos/chess_tip1_en.mp4`, `chess_tip1_de.mp4` | siehe [[Schach-Versuch Légal-Falle]] |

**Messwerte Tipp 1 (2026-12-13):** 35,7 s, 8 Szenen, 1080 × 1920, 30 Bilder pro Sekunde, je 32 MB, keine schwarzen Bilder. Ton: nur Zug-Klacks, `mix: { raw: true, … master: 0.58 }`, **−23,8 LUFS und Spitze −2,9 dBFS (bewusst nicht auf −16 LUFS normiert**, sonst würden die Klacks sehr laut). Der Modus `raw` in `sfx.js` umgeht die Lautheitsnormierung auf das 99,7-%-Perzentil, die bei dünnen Klack-Spuren alles übersteuert hätte. Das Quiz-Leistenproblem (Text lief aus dem Kasten) und das größere Brett samt Umrissen sind in der letzten Fassung vollständig neu gerendert (beide Sprachen parallel etwa 20 min). Trick, wenn nur ein Overlay (`fx`) falsch ist: nur die betroffenen Bilder mit `--frames` neu rendern und per ffmpeg-Overlay einsetzen. Hören und Bewegung kann Claude nicht prüfen, nur messen.

Offen: Länge (Tipp 1 ist 35,7 s, die Monetarisierungs-Notiz empfahl für Creator Rewards über 60 s, der Nutzer wünscht aber „möglichst kurz“), Kanalnamen der Schach-Konten, Stimme.


**2D-Fassung Tipp 1 (2026-12-13):** gleiche 8 Szenen, gleiche Texte und Zugsounds wie die 3D-Fassung, 35,7 s, 1080 × 1920, je 16 MB, keine schwarzen Bilder, **−23,8 LUFS, Spitze −2,9 dBFS**. Gestempeltes „MISTAKE“/„FEHLER“ und Quiz-Leiste wie in der 3D-Fassung.

**2D-Fassung mit cburnett (2026-12-13):** `tiktok/videos/chess_tip1_2d_en.mp4` und `_de.mp4` neu gerendert (35,7 s, je 16 MB, −23,8 LUFS, Spitze −2,9 dBFS, keine schwarzen Bilder, Rendern etwa 5 Minuten für beide Sprachen).

**Brett heller (Wunsch des Nutzers, 2026-12-13: „Mach das Feld heller“):** `LIGHT = '#f7f7e6'`, `DARK = '#93bf6e'` in `styles/chess2d.js` (vorher `#eeeed2` und `#769656`); gilt für alle künftigen Schach-Videos. Videos `chess_tip1_2d_en/de.mp4` neu gerendert.

**Erzähler und Musik (Wunsch des Nutzers, 2026-12-13: „mach jetzt beide bitte mit Sound und mit einem Song … leichte Musik … leichter Bass … ein guter Erzähler jeweils“, gilt ab jetzt für die Schach-Reihe, die Regel „ohne Stimme erstmal“ gilt nicht mehr):**
- **Stimmen (ElevenLabs, `eleven_v4`, ein Take pro Sprache, ohne Tags):** Englisch „Mike Mills – Engaging Social Media“ (`x2Mp3WLNhBEjiIBi4a4f`, energisch und natürlich, für TikTok), Deutsch „Timon – Energetic & Clear“ (`0i5UT3fATBWphA0jBZug`, junge deutsche Stimme für Erklärvideos). Kosten Tipp 1: 194 Credits (EN) und 215,5 Credits (DE), zusammen ≈ 8,2 ¢, je ein Aufruf. Aufnahmen `tiktok/voice/chess_tip1_2d_en.mp3` und `_de.mp3`, Ausrichtung `chess_tip1_2d_<lang>.json`.
- **Sprechtext = Untertitel** (Wortzahl muss stimmen): Zugnamen im Aufnahmetext ausgeschrieben („e-five“, „f-seven“, „d-five“ bzw. „e-fünf“ …), im Untertitel `e5`, `f7`, `d5`. Die **Wortzeiten stehen schon im Ergebnis von `creative_get_flow_run_status`** (`words` mit start und end), `creative_transcribe_audio` ist nicht nötig. Als Wortliste `[[Text, Start, Ende], …]` speichern; Wörter mit Bindestrich („Gratis-Damen“) in zwei Wörter teilen, damit die Zahl zum Untertitel passt. Dann wie bei den Yusuf-Videos: `dump_captions.js`, Aufnahme mit `dynaudnorm` auf 16 kHz, `WORDS_JSON=<Wortliste> python3 -I align_voice.py …` (Ziel-Länge 34,5 s EN und 32,5 s DE, `voice: { pause, firstWord, tail: { 3: 2.3 } }` in der Video-Datei, Szene 4 behält Stille für die Quiz-Leiste).
- **Musik: eigene Synthese `MUSIC.groove`** (`tiktok/studio/sfx_groove.js`, ohne ElevenLabs): 100 bpm, leichter Swing, Akkordfolge C – Am – F – G, E-Piano auf den Zwischenschlägen, weicher runder Bass (leicht und mit Obertönen, damit er auf dem Handy zu hören ist), Kick ohne Wucht, Fingerschnipsen statt Snare, Hi-Hat, Marimba-Melodie ab dem zweiten Takt, Glöckchen bei der Quiz-Leiste und beim Schachmatt, Auflösung nach C-Dur am Ende. Ereignis `['groove', t, dauer, { bpm, intro, hits: [[s, 'ding'|'sparkle', stärke]] }]`. Ich kann die Musik nicht hören, nur messen (Frequenzanteile geprüft).
- **Mischung:** `mix: { sfx: 0.4, vox: 0, music: 0.5, master: 0.85, duckMusic: 0.35, voice: 0.75 }`, die Musik liegt etwa 9 LU unter der Stimme, die Zug-Klacks etwa 4 dB unter den Stimmspitzen. Danach wie bei allen Story-Videos auf −16 LUFS: `bash tiktok/studio/loudnorm.sh in out`.
- **Ergebnis Tipp 1 mit Sound (2026-12-13):** `tiktok/videos/chess_tip1_2d_en.mp4` (34,6 s) und `chess_tip1_2d_de.mp4` (32,6 s), je etwa 16 MB, −16,2 LUFS, Spitze −1,6 dBFS, keine schwarzen Bilder. Sprechtext Englisch: „Next game, when he pins your knight, don't save your queen. … Before you save your queen, count every check and capture. Next game,“.

## Morgen-Vorschläge 2026-12-14 (nächstes Schach-Video, noch nicht gewählt)
Alle Zugfolgen mit python-chess geprüft.
- **Schäfermatt stoppen:** 1.e4 e5 2.Dh5 Sc6 3.Lc4 Sf6?? 4.Dxf7# (Matt bestätigt), Abwehr 3...g6. Hook: „Dieser Anfängerfehler kostet dich in vier Zügen das Spiel.“ Etwa 30 s. Lebensraum: Korallenriff mit Haien.
- **Italienische Eröffnung, ein Plan:** 1.e4 e5 2.Sf3 Sc6 3.Lc4 Lc5 4.c3 Sf6 5.d4 exd4 6.cxd4 Lb4+. Hook: „Spiel diese vier Züge, und du kennst deinen Plan bis Zug 10.“ Etwa 40 s. Lebensraum: Regenwald.
- **Elefantenfalle (du spielst Schwarz):** 1.d4 d5 2.c4 e6 3.Sc3 Sf6 4.Lg5 Sbd7 5.cxd5 exd5 6.Sxd5? Sxd5 7.Lxd8 Lb4+ 8.Dd2 Lxd2+ 9.Kxd2 Kxd8, danach hat Schwarz eine Figur gegen einen Bauern mehr. Funktioniert nur, wenn der Gegner hereinfällt. Hook: „Greif diesen Bauern an, und du verlierst deine Dame.“ Etwa 35 s. Lebensraum: Arktis.

## Morgen-Vorschläge 2026-12-15 (nächstes Schach-Video, noch nicht gewählt)
Die drei vom 2026-12-14 (Schäfermatt, Italienische, Elefantenfalle) sind weiter offen, diese sind neu. Alle Zugfolgen mit python-chess geprüft (legal, Matt bestätigt).
- **Narrenmatt:** 1.f3 e5 2.g4 Dh4# (Matt bestätigt). Hook: „So verlierst du in nur zwei Zügen.“ Etwa 20 s. Lebensraum: Alpen (Steinbock, Murmeltier, Steinadler, Gämse, Edelweiß, Enzian, Latschenkiefer).
- **Blackburne-Shilling-Falle (du spielst Schwarz):** 1.e4 e5 2.Sf3 Sc6 3.Lc4 Sd4 4.Sxe5? Dg5 5.Sxf7 Dxg2 6.Tf1 Dxe4+ 7.Le2 Sf3# (Matt bestätigt). Funktioniert nur, wenn Weiß 4.Sxe5 spielt, nach 4.Sxd4 exd4 gibt es keine Falle (Bewertung nicht geprüft). Hook: „Er schlägt den Bauern, und du setzt in sieben Zügen matt.“ Etwa 35 s. Lebensraum: Mangrovensumpf (Alligator, Reiher, Seekuh, Schlammspringer, Krabben, Mangroven).
- **Londoner System (du spielst Weiß):** 1.d4 d5 2.Lf4 Sf6 3.e3 e6 4.Sf3 Ld6 5.Lg3 O-O 6.Sbd2 c5 7.c3 Sc6 8.Ld3 (Folge ist legal, der Gegner kann anders ziehen). Hook: „Mit diesem Aufbau musst du fast nichts auswendig lernen.“ Etwa 40 s. Lebensraum: Taiga (Elch, Wolf, Luchs, Braunbär, Eule, Fichten, Birken, Moos).

## Morgen-Vorschläge 2026-12-16 (nächstes Schach-Video, noch nicht gewählt)
Die sechs vom 2026-12-14 und 2026-12-15 sind weiter offen, diese drei sind neu. Alle Zugfolgen und Stellungen mit python-chess geprüft (legal, Matt bestätigt, wo angegeben). Lebensräume neu: nicht Savanne (Tipp 1), nicht die sechs früher vorgeschlagenen.
- **Grundreihenmatt verhindern (Tipp):** Beispielstellung, selbst gebaut und keine Partie: Weiß Kg1, Bauern f2 g2 h2, Turm d1; Schwarz Kg8, Bauern f7 g7 h7. Weiß am Zug setzt mit 1.Td8# matt (bestätigt). Hat Schwarz vorher h6 gespielt, entkommt der König nach 1.Td8+ Kh7 (bestätigt, kein Matt). Hook: „Ein einziger Bauernzug rettet dich vor einem klassischen Matt.“ Etwa 20 bis 25 s. Lebensraum: Wattenmeer (Seehund, Austernfischer, Strandkrabbe, Wattwurm, Silbermöwe, Queller).
- **Caro-Kann-Falle (du spielst Weiß):** 1.e4 c6 2.d4 d5 3.Sc3 dxe4 4.Sxe4 Sd7 5.De2 Sgf6?? 6.Sd6# (Matt bestätigt; der e-Bauer kann nicht schlagen, weil die Dame auf e2 die e-Linie hält). Funktioniert nur nach 5...Sgf6, andere Antworten nicht bewertet. Hook: „Mit einem Springerzug setzt du matt, wenn dein Gegner diesen Fehler macht.“ Etwa 30 s. Lebensraum: Sonora-Wüste (Kojote, Wegekuckuck, Gila-Krustenechse, Klapperschlange, Saguaro, Ocotillo).
- **Arche-Noah-Falle (Spanisch, du spielst Schwarz):** 1.e4 e5 2.Sf3 Sc6 3.Lb5 a6 4.La4 d6 5.d4 b5 6.Lb3 Sxd4 7.Sxd4 exd4 8.Dxd4? c5 9.Dd5 Le6 10.Dc6+ Ld7 11.Dd5 c4 (legal). Der Läufer auf b3 hat kein sicheres Feld (c4 und a4 sind gedeckt). Nach 12.Lxc4 bxc4 13.Dxc4 bekommt Weiß nur zwei Bauern für den Läufer, der Vorteil ist klein (Material 32 gegen 33), Bewertung nicht per Motor geprüft; die Falle funktioniert nur, wenn Weiß 8.Dxd4 spielt. Name nach meinem Wissen, nicht geprüft. Hook: „Mit drei Bauern fängst du den Läufer deines Gegners ein.“ Etwa 40 s. Lebensraum: Kelpwald (Seeotter, Seelöwe, Garibaldi, Seeigel, Seestern, Riesentang).

## Vorschläge 2026-12-19 (mit python-chess geprüft, Matt bestätigt)
- **Angelfalle (du spielst Schwarz):** 1.e4 e5 2.Sf3 Sc6 3.Lb5 Sf6 4.O-O Sg4 5.h3 h5 6.hxg4 hxg4 7.Sxe5? Dh4 8.Sxc6 Dh1#. Klappt nur, wenn Weiß den Springer schlägt. Lebensraum: Kanadischer Seenwald (Biber, Elch, Seetaucher, Hecht, Fischadler, Seerosen).
- **Englund-Gambit-Falle (du spielst Schwarz):** 1.d4 e5 2.dxe5 Sc6 3.Sf3 De7 4.Lf4 Db4+ 5.Ld2 Dxb2 6.Lc3 Lb4 7.Dd2 Lxc3 8.Dxc3 Dc1#. Lebensraum: Korallenriff (Clownfisch, Meeresschildkröte, Rochen, Riffhai, Seeanemone).
- **Kieninger-Falle (Budapester Gambit, du spielst Schwarz):** 1.d4 Sf6 2.c4 e5 3.dxe5 Sg4 4.Lf4 Sc6 5.Sf3 Lb4+ 6.Sbd2 De7 7.a3 Sgxe5 8.axb4?? Sd3#. Lebensraum: Regenwald am Amazonas (Jaguar, Tukan, Faultier, Pfeilgiftfrosch, Riesenseerose).

## Vorschläge 2026-12-20 (mit python-chess geprüft)
- **Sibirische Falle (Smith-Morra, du spielst Schwarz):** 1.e4 c5 2.d4 cxd4 3.c3 dxc3 4.Sxc3 Sc6 5.Sf3 e6 6.Lc4 Dc7 7.O-O Sf6 8.De2 Sg4 9.h3?? Sd4 10.Sxd4 Dh2# (Matt bestätigt). Lebensraum: Sibirische Tundra (Rentier, Polarfuchs, Schneeeule, Lemming, Moose, Flechten).
- **Lasker-Falle (Albin-Gegengambit, du spielst Schwarz):** 1.d4 d5 2.c4 e5 3.dxe5 d4 4.e3 Lb4+ 5.Ld2 dxe3 6.Lxb4 exf2+ 7.Ke2 fxg1=S+ 8.Txg1 Lg4+ (legal, danach greift der Läufer die weiße Dame an, gewinnt die Dame). Lebensraum: Gebirgsbach im Himalaya (Schneeleopard, Blauschaf, Bartgeier, Rhododendron).
- **Stafford-Gambit-Falle (du spielst Schwarz):** 1.e4 e5 2.Sf3 Sf6 3.Sxe5 Sc6 4.Sxc6 dxc6 5.d3 Lc5 6.Lg5?? Sxe4 7.Lxd8 Lxf2+ 8.Ke2 Lg4# (Matt bestätigt). Lebensraum: Steppe der Mongolei (Przewalski-Pferd, Steppenadler, Murmeltier, Federgras).

## Vorschläge 2026-12-21 (mit python-chess geprüft)
- **Petrow-Damenfalle (du spielst Weiß):** 1.e4 e5 2.Sf3 Sf6 3.Sxe5 Sxe4?? 4.De2 Sf6?? 5.Sc6+ (Abzugsschach, die schwarze Dame auf d8 hängt; geprüft). Lebensraum: Nordsee-Felsküste (Papageitaucher, Basstölpel, Kegelrobbe, Grasnelke).
- **Owen-Falle (du spielst Weiß):** 1.e4 b6 2.d4 Lb7 3.Ld3 f5 4.exf5 Lxg2 5.Dh5+ g6 6.fxg6 Sf6 7.gxh7+ Sxh5 8.Lg6# (Matt bestätigt). Lebensraum: Afrikanischer Bergnebelwald (Berggorilla, Goldmeerkatze, Chamäleon, Baumfarn).
- **Magnus-Smith-Falle (Sizilianisch, du spielst Weiß):** 1.e4 c5 2.Sf3 d6 3.d4 cxd4 4.Sxd4 Sf6 5.Sc3 Sc6 6.Lc4 g6 7.Sxc6 bxc6 8.e5 dxe5?? 9.Lxf7+ Kxf7 10.Dxd8 (Damengewinn, legal). Lebensraum: Lavendel- und Olivenhain am Mittelmeer (Wiedehopf, Smaragdeidechse, Zikade, Steinkauz).

## Vorschläge 2026-12-22 (mit python-chess geprüft)
- **Ersticktes Matt (Tipp):** selbst gebaute Stellung Weiß Kg1, Dc4, Sg5, Bauern f2 g2 h2; Schwarz Kh8, Ta8, Tf8, Bauern g7 h7. 1.Sf7+ Kg8 2.Sh6+ (Doppelschach) Kh8 3.Dg8+ Txg8 4.Sf7# (Matt bestätigt). Lebensraum: Flussdelta der Okavango (Flusspferd, Elefant, Schreiseeadler, Papyrus).
- **Mortimer-Falle (Spanisch, du spielst Schwarz):** 1.e4 e5 2.Sf3 Sc6 3.Lb5 Sf6 4.d3 Se7 5.Sxe5? c6 6.Lc4? Da5+ (Schach und Angriff auf den Springer e5; legal geprüft, Springergewinn nicht per Motor bewertet). Lebensraum: Antarktis (Kaiserpinguin, Seeleopard, Weddellrobbe, Krill).
- **Quadratregel (Tipp, Bauernendspiel):** Beispielstellung Weiß Kf2, Schwarz Ka1, Bauer a5 (gültig). Regel: Erreicht der König das Quadrat des Bauern, holt er ihn ein. Allgemeines Schachwissen, nicht per Endspieldatenbank geprüft. Lebensraum: Galapagos (Riesenschildkröte, Meerechse, Blaufußtölpel, Opuntie).

## Vorschläge 2026-12-23 (mit python-chess geprüft)
- **Damenopfer mit Doppelschach (Caro-Kann, du spielst Weiß):** 1.e4 c6 2.d4 d5 3.Sc3 dxe4 4.Sxe4 Sf6 5.Dd3 e5 6.dxe5 Da5+ 7.Ld2 Dxe5 8.O-O-O Sxe4?? 9.Dd8+ Kxd8 10.Lg5+ Kc7 11.Ld8# (Matt bestätigt; bekannt aus Réti gegen Tartakower 1910). Lebensraum: Schottisches Hochland (Rothirsch, Steinadler, Hochlandrind, Heidekraut).
- **From-Gambit-Falle (du spielst Schwarz):** 1.f4 e5 2.fxe5 d6 3.exd6 Lxd6 4.Sc3?? Dh4+ 5.g3 Dxg3+ 6.hxg3 Lxg3# (Matt bestätigt). Lebensraum: Australisches Outback (Känguru, Emu, Dingo, Eukalyptus).
- **Opposition (Tipp, Bauernendspiel):** Beispiel Weiß Ke4, Be3, Schwarz Ke6 (gültig). Allgemeines Schachwissen, nicht per Endspieldatenbank geprüft. Lebensraum: Nordischer Fjord (Orca, Seeadler, Papageitaucher).

## Vorschläge 2026-12-24 (mit python-chess geprüft)
- **Tarrasch-Falle (Spanisch, offene Variante, du spielst Weiß):** 1.e4 e5 2.Sf3 Sc6 3.Lb5 a6 4.La4 Sf6 5.O-O Sxe4 6.d4 b5 7.Lb3 d5 8.dxe5 Le6 9.c3 Le7 10.Te1 O-O 11.Sd4 Dd7?? 12.Sxe6 fxe6 13.Txe4 dxe4?? 14.Lxe6+ (Schach, danach fällt die Dame d7; legal geprüft). Lebensraum: Japanischer Ahornwald im Herbst (Japanmakak, Mandarinente, Kranich).
- **Wiener Springerausflug (du spielst Weiß):** 1.e4 e5 2.Sc3 Sf6 3.Lc4 Sxe4 4.Dh5 Sd6 5.Lb3 Sc6 6.Sb5 g6 7.Df3 f5 8.Dd5 De7 9.Sxc7+ Kd8 10.Sxa8 (Turmgewinn, legal geprüft; die Stellung danach ist scharf, nicht per Motor bewertet). Lebensraum: Nil-Ufer (Nilkrokodil, Ibis, Nilpferd, Papyrus).
- **Springergabel (Tipp):** Beispiel Weiß Kg1, Sb5; Schwarz Ke8, Ta8: 1.Sc7+ greift König und Turm an (geprüft). Lebensraum: Wüste Namib (Oryx, Wüstenfuchs, Welwitschia, Dünen).

## Vorschläge 2026-12-25 (Mattbilder, Stellungen selbst gebaut, mit python-chess geprüft)
- **Arabisches Matt (Turm und Springer):** Weiß Kg1, Ta7, Sf6; Schwarz Kh8. 1.Th7# (Matt bestätigt). Lebensraum: Arabische Wüste mit Oase (Dromedar, Arabische Oryx, Wüstenfuchs, Dattelpalme).
- **Anastasias Matt:** Weiß Kg1, Tb5, Se7; Schwarz Kh7, Bauer g7. 1.Th5# (Matt bestätigt). Lebensraum: Seychellen-Strand (Riesenschildkröte, Fregattvogel, Palmen).
- **Bodens Matt (zwei Läufer):** Weiß Kg1, Lf4, Le2; Schwarz Kc8, Td8, Sd7, Bauer a7. 1.La6# (Matt bestätigt). Lebensraum: Patagonien (Guanako, Kondor, Puma, Südbuche).
