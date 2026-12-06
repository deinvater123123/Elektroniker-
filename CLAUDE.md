# Projekt-Gedächtnis

Der Nutzer spricht **Deutsch**. Antworte auf Deutsch.

Dieses Repository enthält zwei Dinge:
1. Lernmaterial für die Elektroniker-Ausbildung (z. B. `basketballkoerbe-logo.html`)
2. Ein **TikTok-Kanal-Projekt**: Claude erstellt Cartoon-Erklärvideos, mit denen der Nutzer Geld verdienen will (Ziel: 1.000 € netto im Monat)

**Kanal:** „Explanation by me“ (@explanationbyme) auf TikTok. Posten über den Buffer-Connector (Videos als öffentlicher GitHub-Raw-Link mit Commit-SHA, KI-Label setzen).

## Bevor du am Kanal arbeitest, lies den Vault
- `vault/Kanal-Konzept.md`: Idee, Sprachen (Deutsch + Englisch), Hauptfigur Gusto, Format, Stil-Leitfaden, Regeln
- `vault/Finanzplan.md`: Annahmen, Szenarien (schlecht bis überragend), Skalierung, Steuern; echte Zahlen dort nachtragen
- `vault/Themensaeulen.md`: die 5 Themensäulen (Body & Mind, Science & Space, Tech & Build, Money, Crime & Court) mit Themenideen und Pflichtregeln für Säule 5
- `vault/Opp-Vorlage.md`: Vorlage für die Reihe „Your opp is a …“ (Config statt neu bauen, Beat-Plan, Ablauf)
- `vault/Fortschritt.md`: fertige Videos, Entscheidungen und nächste Schritte. **Nach jedem neuen Video aktualisieren.**

## Video-Generator
- `tiktok/studio/`: SVG-Cartoon-Engine (`lib.js`), Videos als Szenen-Dateien in `tiktok/studio/videos/`
- **Aktueller Stil:** Hauptfigur Gusto (Me-Gusta-Gesicht) im Flat-Cartoon-Stil (`tiktok/studio/styles/flat.js`, `props.js`); **Vorlage Story-Format:** `tiktok/studio/videos/hypnic_jerk_story.js`
- **Opp-Vorlage:** `tiktok/studio/styles/opp.js` (`oppVideo(cfg)`), Beispiel `videos/trex_opp.js`; neue Folge = Config + ggf. neue Gegner-Zeichnung (Anleitung `vault/Opp-Vorlage.md`)
- Zwei Sprachen: `node tiktok/studio/render.js <name> --lang en,de` (Sprechertexte landen in `tiktok/scripts/`)
- Rendern: `node tiktok/studio/render.js <name>` → `tiktok/videos/<name>.mp4` (Chromium via Playwright, ffmpeg)
- Testbilder: `node tiktok/studio/render.js <name> --frames 1.5,6,12` → PNGs in `tiktok/studio/out/`
- **Erzählerstimme:** Der Nutzer erzeugt sie auf der ElevenLabs-Website (Voice-ID `zfc8CJQpe8Kqyl0vvCzo`) und lädt die MP3 hoch. Einbauen mit `bash tiktok/studio/add_voice.sh <video> <lang> <mp3> 65` (Wortzeiten offline per PocketSphinx, nur Englisch; vorher `pip install pocketsphinx`)
- Kein ElevenLabs-API-Schlüssel hinterlegt (das Formular wurde abgelehnt; nicht erneut anfragen). Schlüssel nie im Chat
- **Direkt per API**, sobald der Nutzer den Schlüssel selbst als Network secret eingetragen hat (Host `api.elevenlabs.io`, Header `xi-api-key`): `bash tiktok/studio/eleven_tts.sh <video> en` schickt den Sprechertext an ElevenLabs und baut die Stimme ein. Pausen pro Video: `voice: { pause, firstWord }` in der Video-Datei. Stimmen aus der Voice Library gehen per API nur im Bezahl-Tarif
- Alle TikTok-Dateien liegen auf dem Branch `claude/funny-mendel-6k8gim` (der Standard-Branch hat nur das Lernmaterial)
