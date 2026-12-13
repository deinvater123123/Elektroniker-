---
tags: [video, schach, entwurf]
status: Vollvideo als Schach-Tipp 1 gebaut (2026-12-13, 35,7 s, EN und DE, ohne Stimme), Regeln in Schach-Reihe; die alte Vorschau (dunkler Holz-Look, 10 s) bleibt im Repo
updated: 2026-12-13
---
# Schach-Versuch: die Légal-Falle (kleiner Test, ohne Stimme)

**Auftrag des Nutzers (2026-12-13):** „Mach mir bitte ein Video zu einem Schachmove, was man bei Schach in einer gewissen Situation machen sollte. Ohne Stimme erstmal.“ („ein kleiner Versuch“). Ablauf wie immer ([[Arbeitsablauf]]): erst Drehbuch ([[Story Loop]]), dann Bau erst nach Freigabe. Ohne Stimme heißt: Untertitel, Soundeffekte und Musik, ElevenLabs erst auf Wunsch.

## Die Stellung (mit der Bibliothek python-chess geprüft)
Zugfolge: 1. e4 e5 2. Sf3 d6 3. Lc4 Lg4 4. Sc3 g6? (Weiß am Zug), FEN `rn1qkbnr/ppp2p1p/3p2p1/4p3/2B1P1b1/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 0 5`.
- **5. Sxe5!** (der Springer fällt über den gefesselten Springer hinweg; die Dame auf d1 wird vom Läufer g4 angegriffen).
- **5 … Lxd1?** (der Köder) **6. Lxf7+ Ke7** (**einziger** legaler Zug, geprüft) **7. Sd5 matt.**
- Lehnt Schwarz ab, **5 … dxe5 6. Dxg4**: Weiß gewinnt einen Bauern (Springer gegen Bauer und Läufer). Die Falle funktioniert nur, wenn Schwarz auf die Dame hereinfällt; **sie ist also keine Garantie, sondern eine Chance** (im Video so sagen, nichts als sicher versprechen).
- Name „Légal-Falle“ oder „Légal-Matt“: wird auf einen französischen Spieler des 18. Jahrhunderts zurückgeführt; **vor einer Nennung im Video per Suche prüfen** (bisher nicht geprüft).

## Story-Loop-Gerüst
- **Stakes:** Der Gegner hat deinen Springer gefesselt und will deine Dame.
- **Big Question:** Warum lässt Weiß seine Dame einfach stehen?
- **Gepflanztes Detail:** die Diagonale des Läufers c4 auf f7 und das Feld d5 für den Springer.
- **Head Fake:** Erwartung A: Weiß verliert die Dame. Wirklichkeit B: Weiß setzt mit zwei Leichtfiguren matt.
- **Re-Hook:** Und wenn er die Dame nicht nimmt?
- **Lehre (Zuschauer-Nutzen):** Bevor du die Dame rettest, zähle alle Schachgebote.

## Szenen (etwa 55 s, 11 Szenen, ohne Stimme)
| Nr | Zeit (s) | Schritt | Bild | Text (Untertitel) | Ton |
|---|---|---|---|---|---|
| 1 | 0–4 | Stakes | Schachbrett im dunklen Raum, eine Lampe, Mondlicht; der schwarze Läufer rutscht auf g4, der weiße Springer f3 ist gefesselt | „Dein Gegner fesselt deinen *Springer.* Er will deine *Dame.*“ | Drone, Herzschlag, Holz-Klack |
| 2 | 4–9 | Big Question | Stellung nach 4 … g6, Weiß am Zug, die Dame auf d1 glimmt rot | „Fast jeder rettet jetzt die *Dame.* Doch es gibt einen Zug, der sie *opfert.*“ | Spannung steigt |
| 3 | 9–15 | Pflanzen | rote Linie vom Läufer c4 zu f7, Pfeil Sc3 nach d5 | „Merk dir diese *Diagonale.* Und dieses Feld: *d5.*“ | zwei Klack-Töne |
| 4 | 15–21 | Der Zug | 5. Sxe5: der Springer schlägt den Bauern, Bauer fällt | „Weiß spielt: *Springer schlägt e5.*“ | Klack, tiefer Schlag |
| 5 | 21–26 | Köder (A) | Lxd1: der schwarze Läufer nimmt die weiße Dame, sie kippt um | „Er nimmt die *Dame.* Du hast sie *verloren.*“ | Fallbeil, Stille |
| 6 | 26–27 | **Bruch** | Schwarz, 0,6 s völlige Stille | – | Stille |
| 7 | 27–33 | Schach | 6. Lxf7+ mit Strahlen, Ke7 als einziger Zug | „Läufer schlägt f7. *Schach.* Der König hat nur *ein* Feld.“ | Stinger |
| 8 | 33–38 | Matt | 7. Sd5#, Strahlen, Brett friert ein | „Springer nach d5. *Schachmatt.*“ | Boom, Heldenmusik (`epic`) |
| 9 | 38–44 | Lehre | Matt-Bild mit drei Figuren, keine Dame | „Drei Figuren. Keine *Dame.* Zähle erst alle *Schachgebote.*“ | warm |
| 10 | 44–50 | Re-Hook | zurück zur Stellung, der Läufer g4 zögert | „Und wenn er die Dame *nicht* nimmt?“ | dunkel, Herzschlag |
| 11 | 50–54 | Abspann | Schwarz, zwei Augen | „Folge mir für *Teil zwei.*“ | – |

## Bau (Stand 2026-12-13: Vorschau fertig)
**Wunsch des Nutzers (2026-12-13): „von der grafik soll es ein 3d schachspiel sein“.** Deshalb kein SVG-Comic, sondern echte 3D-Grafik mit **three.js** (r149, MIT, `tiktok/studio/vendor/three.min.js`), ohne fal.ai und ohne Bildkosten.
- **Datei:** `tiktok/studio/videos/chess_legal.js` → `tiktok/videos/chess_legal_de.mp4` (10,2 s, Szenen 1 bis 3 des Drehbuchs: Fesselung, Big Question, Diagonale und d5; ohne Stimme; −16,1 LUFS, Spitze −4,6 dBFS; 8,2 MB).
- **3D-Szene:** `tiktok/studio/styles/chess3d.js` (`CH3D.svg(spec)` liefert pro Bild ein gerendertes 3D-Bild als `<image>` für `shots[].svg`). Holzbrett mit Maserung, gedrechselte Figuren (Springer als aufgeblasener Pferdekopf), Elfenbein gegen fast schwarzen Lack, warme Lampe mit Schatten plus kaltes Mondlicht, Staub im Licht, rote Leuchtmarken als flache Bänder auf dem Brett, goldener Bogen für den Springerzug, Figur glimmt rot. Brett: Feld 1×1, Weiß unten.
- **Technik:** WebGL läuft im Container-Chromium über SwiftShader (Software), `render.js` lädt three.js und wartet pro Bild auf `window.FRAME_WAIT`. **Renderzeit ≈ 1,3 s pro Bild** (10 s ≈ 7 min, das Vollvideo von 55 s etwa 35 bis 40 min, im Hintergrund starten und mit einer Schleife warten).
- **Ton:** neue Effekte `woodslide` (Figur gleitet) und `woodtap` (Holz-Klack) in `tiktok/studio/sfx_chess.js`; später `Fallbeil` und ein Rollen/Kippen der geschlagenen Dame. Musik `dread` mit Spannungsbogen, im Matt `epic`.
- **Gelernt:** Die Messingeinfassung darf nicht als Platte über dem Brett liegen (verdeckte das Schachmuster). Springer zeigen zur Seite (weiß nach rechts, schwarz nach links), sonst sehen sie von hinten wie Platten aus. Kamera mindestens ≈ 9 Einheiten weit weg, weil das Hochformat nur etwa 2,3 Einheiten Breite je 5 Einheiten Abstand zeigt (Sichtfeld 40°). Figuren oberhalb von y ≈ 1300 halten (Untertitel).

## Offen
Freigabe der Vorschau fürs Vollvideo (11 Szenen, etwa 55 s, ohne Stimme), Länge (etwa 55 s statt 60 bis 70 s), Kanal, Spielfarbe (Weiß). Die Stilfrage ist entschieden: 3D.
