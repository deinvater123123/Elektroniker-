---
tags: [ablauf]
updated: 2026-12-12
---
# Arbeitsablauf

## Die Stufen (Regel des Nutzers, [[Regeln des Nutzers]])
1. **Drehbuch** nach dem Skill `story-loop` (Modus A, [[Story Loop]]): Datei `tiktok/scripts/<name>_drehbuch.md`, dem Nutzer die Szenentabelle kurz zeigen. Keine Bilder, keine Stimme erzeugen.
2. **Preview** (erste 5 bis 10 Sekunden, ohne Stimme). Bei SVG-Grafik kostet das nichts außer Rechenzeit. Dem Nutzer Video und Probebild (Kontaktbogen mit mehreren Momenten) schicken, ehrlich sagen, was noch nicht überzeugt.
3. **Vollvideo** mit ElevenLabs-Stimme(n), Musik, Effekten, 60 bis 70 s. Vorher den Preis nennen (`estimate_only`).
   - **Ausnahme 2026-12-12:** Nachtkrapp-Vollvideo und Chupacabra-Video sollen auf Wunsch des Nutzers direkt fertig gebaut werden (mit ElevenLabs, zwei Stimmen).
4. **Abgabe:** Video(s) per `SendUserFile` schicken, dazu ein Probebild mit Standbildern. Bericht auf Deutsch:
   - was zu sehen und zu hören ist (Zeiten, Untertitel, Musik, Effekte),
   - **Messwerte** (Länge, LUFS, Spitze) und was Claude **nicht** beurteilen kann (hören, Bewegung sehen),
   - Kosten (fal.ai, ElevenLabs),
   - Grenzen und offene Punkte,
   - am Ende **eine** Frage in einem eigenen Absatz.
5. **Posten** nur auf Ansage ([[Kanäle und Posting]]).

## Bauen eines Videos im Studio
1. Szenen und Texte festlegen, Text in Sprechtakte pro Szene teilen (Untertitel-Blöcke, `cap` + `capT`).
2. Stimmen erzeugen ([[Stimmen mit ElevenLabs]]), Wortzeiten holen, `tiktok/voice/<video>_de.json` schreiben.
3. Szenen zeichnen/konfigurieren in `tiktok/studio/videos/<video>.js` ([[Studio-Engine]], [[Zeichenhelfer toon_nk]]).
4. Testbilder: `node tiktok/studio/render.js <video> --lang de --frames t1,t2,…` und ansehen (Read-Tool auf die PNGs in `tiktok/studio/out/`), Kontaktbogen mit PIL.
5. Ton prüfen ohne Video-Render: `--wav-only`, Pegel messen ([[Ton und Musik]]).
6. Rendern, Lautheit auf −16 LUFS, Messwerte, Standbilder aus dem fertigen Video prüfen ([[Rendern und Prüfen]]).
7. Commit und Push, Dateien an den Nutzer.

## Git
- Arbeitsbranch `claude/funny-mendel-6k8gim`. Push: `for i in 1 2 3 4; do git push -q -u origin claude/funny-mendel-6k8gim && echo pushed && break; sleep $((i*3)); done`.
- Ein **Stop-Hook** verlangt einen sauberen Arbeitsbaum: am Ende alles committen und pushen. Keine halb fertigen mp4-Dateien committen (vorher aus dem Render entfernen oder `git checkout --`).
- Jede Commit-Nachricht endet mit den Zeilen aus dem System-Hinweis (Co-Authored-By und Claude-Session). Kein Modellname in Commit-Nachrichten, Code-Kommentaren oder Dateien.
- `tiktok/studio/out/` ist per `.gitignore` ausgeschlossen (Testbilder, WAVs).
- Rendern dauert: 10 s Video ≈ 90 s, 60 s ≈ 9 Minuten (4 CPUs). Lange Renders im Hintergrund starten und auf das Log warten, nicht abbrechen, ohne dass der Nutzer es sagt.

## Werkzeugregeln
- Keine Unter-Agenten ohne Wunsch des Nutzers.
- Nur Prozesse beenden, die Claude selbst gestartet hat.
- Dateien für den Nutzer in den Arbeitsordner oder den Scratchpad legen (die App öffnet nur diese).

## Tagesrhythmus (2026-12-13, Wunsch des Nutzers: „jeden Tag ein Schach auf beiden Sprachen und ein Akh-Ahmed-Video“)
- **Jeden Tag zwei Videos:** (1) ein Schach-Video in Englisch **und** Deutsch (dieselbe Vorlage, nur Stimme und Untertitel wechseln) für die beiden Schach-Kanäle, (2) ein Akh-Ahmed-Video (nur Deutsch) für den Ahmed-Kanal.
- **Vorrat, fertig und ungepostet:** Schach-Tipp 1 (EN, DE), Nachtkrapp, Chupacabra. Neue Folgen kommen dazu.
- **Credits (Schätzung aus früheren Videos, nicht gemessen):** Schach etwa 410 pro Tag (194 EN + 215 DE), Ahmed etwa 500 bis 700 (zwei Stimmen). Zusammen etwa 900 bis 1.100 pro Tag, also etwa 27.000 bis 33.000 im Monat bei 40.000 im Tarif. Bilder entfallen (Schach und Ahmed ohne fal.ai).
- **Engpass:** Neue Ahmed-Folgen brauchen neue gezeichnete Szenen und Monster, das ist die meiste Arbeit. Die Drehbuch-Freigabe pro Video bremst. Vorschlag: eine Wochenliste von Drehbüchern auf einmal freigeben, danach täglich bauen.
- **Posten** weiter nur auf ausdrücklichen Wunsch, Kanalnamen und Buffer-Verbindung des deutschen Kanals sind noch offen.

## Morgen-Ablauf (2026-12-13, Wunsch des Nutzers, ersetzt die Wochenliste)
- **Jeden Morgen um etwa 08:10 Uhr (Berlin)** schickt ein geplanter Auftrag (`trig_01QP1CTJNLqNJtfwP2WsLuHQ`, feuert in die laufende Sitzung, mit `update_trigger` änderbar) 3 Monster-Vorschläge für die Ahmed-Reihe ([[Ahmed-Reihe]]) und 3 Schach-Themen. Der Nutzer wählt aus, daraufhin kommt das Drehbuch zur Freigabe, danach wird gebaut.
- **Drei Videos pro Tag:** Schach EN, Schach DE (Schach-Qualität wie [[Schach-Reihe]]) und Ahmed DE (Ahmed-Qualität wie [[Yusuf und der Nachtkrapp]]).
- **Teaser-Regel:** Das Monster der nächsten Ahmed-Folge steht schon vorher fest, damit es am Ende der Folge davor angeteasert werden kann. Nächstes Monster: La Llorona.
- Der Nutzer sagte „8-Minuten-Video“. Gelesen als „Ahmed-Video“ (Spracheingabe), Länge bleibt 60 bis 70 s. Falls wirklich 8 Minuten gemeint sind, wäre das ein ganz anderes Projekt.
