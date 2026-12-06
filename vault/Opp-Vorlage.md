# Opp-Vorlage („Your opp is a …“)

**Zweck:** Jede weitere Folge der Reihe kostet nur noch Gegner + Fakten + Texte, statt ein ganzes Video neu zu bauen. Grobe Schätzung: **8 bis 15 Folgen** zum Preis eines komplett neu gebauten Videos (wie das Huhn).

## Dateien
- `tiktok/studio/styles/opp.js`: `oppVideo(cfg)` baut die 10 Szenen, Musik, Effekte und Spielgrafik. Der Kopfkommentar listet **alle Config-Felder** (Pflicht und optional).
- `tiktok/studio/videos/trex_opp.js`: vollständiges Beispiel (nur noch Config). Das Bild ist byteidentisch zum früheren Video (27 Testbilder verglichen).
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
- **Fest (Standard-Gags):** Schaumstoff-Blaster wird verschluckt (Szene 6), Flucht durch die Straße (7), Zickzack (8), Grill und Burger (9), Musik (Chiptune), Stimmenpausen.
- **Per Config änderbar:** Gegner, alle Texte und Zahlen, Ausrüstung (Kacheln), Handy und Jahr (`stamp` oder eigenes `overlay`), Waffen und Schusseffekte (`round1.shot`, `round2.shot`), Vergleichsbilder, Töne des Gegners (`roar`, `step`, `bite`).
- **Ganze Szene ersetzen:** `scenes: { 6: (szene, hilfen) => neueSzene }`, wenn der Gag zum Gegner nicht passt.

## Regeln für diese Reihe
- Waffen nur als Spielzeug oder Nostalgie (Wasserpistole, Schaumstoff-Blaster, Feuerwerk) oder als Cartoon-Gadget. Keine echten oder illegalen Waffen, kein „YN“-Begriff.
- Tiere und Monster nur als Cartoon, kein Blut, kein Tierleid. Bei Tieren in Gefahr Hinweis im Abspann.
- KI-Label bei jedem Post. Kein Hinweis auf ElevenLabs im Beschreibungstext.
