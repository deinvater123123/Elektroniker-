# Projekt-Gedächtnis

Der Nutzer spricht **Deutsch**. Antworte auf Deutsch.

Dieses Repository enthält zwei Dinge:
1. Lernmaterial für die Elektroniker-Ausbildung (z. B. `basketballkoerbe-logo.html`)
2. Ein **TikTok-Kanal-Projekt**: Claude erstellt Cartoon-Erklärvideos, mit denen der Nutzer Geld verdienen will (Ziel: 1.000 € netto im Monat)

**Kanal:** „Explanation by me“ (@explanationbyme) auf TikTok. Posten über den Buffer-Connector (Videos als öffentlicher GitHub-Raw-Link mit Commit-SHA, KI-Label setzen).

## Bevor du am Kanal arbeitest, lies den Vault
- `vault/Grafikstil.md`: die behaltenen Looks (Anime-Ego-Stil und Traum-Stil, Prompts, Technik). Alle anderen Vault-Dateien wurden am 2026-12-11 auf Wunsch des Nutzers gelöscht (Git-Verlauf hat sie noch).
- **Nische (Stand 2026-12-11, Wunsch des Nutzers): nur noch Tiervideos**, wahre oder belegte Tiergeschichten mit Quelle, Fakten hedgen, nichts erfinden. Fertige Folgen: Capybara (Opp-Format), Huhn, T-Rex, **Wolf** (`videos/wolf_pup.js`, Traum-Stil, Ego-Blick eines Wolfsjungen, EN + DE, noch ohne Stimme und nicht gepostet).

## Video-Generator
- `tiktok/studio/`: SVG-Cartoon-Engine (`lib.js`), Videos als Szenen-Dateien in `tiktok/studio/videos/`
- **Aktueller Stil: Traum-Stil** mit KI-Standbildern (`tiktok/studio/styles/hist.js`, `histVideo(cfg)`), **Vorlage: `tiktok/studio/videos/wolf_pup.js`** (14 Szenen, Herzfrequenz-Anzeige, Serifen-Untertitel, Sounddesign mit Regen, Lkw, Pfoten, Herzschlag, am Ende Stille). Bilder erzeugt `bash tiktok/studio/fal_gen.sh <out.jpg> "<prompt>" 720 1280 fal-ai/flux/dev` (fal.ai-Schlüssel liegt als Network secret, nie im Chat). Stil-Prompt in `vault/Grafikstil.md`
- Ältere Formate bleiben im Code: Flat-Cartoon mit Gusto (`styles/flat.js`, `props.js`, `videos/hypnic_jerk_story.js`) und Opp-Vorlage (`styles/opp.js`, `oppVideo(cfg)`, Beispiele `videos/trex_opp.js`, `videos/capybara_opp.js`)
- **Recherche:** vidIQ-Connector (Trends auf TikTok; `vidiq_instagram_tiktok_outlier_search` mit `sort: "views"`, nicht nach Outlier-Score, 5 Credits pro Suche, Kontingent 150 im Monat). Die vidIQ-Videos von anderen Konten nie kopieren, nur Muster ableiten
- Zwei Sprachen: `node tiktok/studio/render.js <name> --lang en,de` (Sprechertexte landen in `tiktok/scripts/`)
- Rendern: `node tiktok/studio/render.js <name>` → `tiktok/videos/<name>.mp4` (Chromium via Playwright, ffmpeg)
- Testbilder: `node tiktok/studio/render.js <name> --frames 1.5,6,12` → PNGs in `tiktok/studio/out/`
- **Erzählerstimme:** Der Nutzer erzeugt sie auf der ElevenLabs-Website (Voice-ID `zfc8CJQpe8Kqyl0vvCzo`) und lädt die MP3 hoch. Einbauen mit `bash tiktok/studio/add_voice.sh <video> <lang> <mp3> 65` (Wortzeiten offline per PocketSphinx, nur Englisch; vorher `pip install pocketsphinx`)
- Kein ElevenLabs-API-Schlüssel hinterlegt (das Formular wurde abgelehnt; nicht erneut anfragen). Schlüssel nie im Chat
- **Direkt per API**, sobald der Nutzer den Schlüssel selbst als Network secret eingetragen hat (Host `api.elevenlabs.io`, Header `xi-api-key`): `bash tiktok/studio/eleven_tts.sh <video> en` schickt den Sprechertext an ElevenLabs und baut die Stimme ein. Pausen pro Video: `voice: { pause, firstWord }` in der Video-Datei. Stimmen aus der Voice Library gehen per API nur im Bezahl-Tarif
- Alle TikTok-Dateien liegen auf dem Branch `claude/funny-mendel-6k8gim` (der Standard-Branch hat nur das Lernmaterial)
