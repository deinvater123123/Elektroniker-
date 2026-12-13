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
