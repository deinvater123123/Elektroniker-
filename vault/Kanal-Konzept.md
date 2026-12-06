# Kanal-Konzept

## Idee
Ein Erklär-Kanal mit Cartoon-Videos zu vielen Themen, **in zwei Sprachen: Deutsch und Englisch** (Entscheidung vom 2026-11-28).
**Die Nische ist das Format, nicht das Thema.** Die Zuschauer folgen der Hauptfigur und dem Stil.
Die Themen sind in 5 Säulen geordnet → siehe [[Themensaeulen]].

## Sprachen und Plattformen
- Jedes Video entsteht aus **einem Skript in zwei Versionen** (Deutsch + Englisch). Es ändern sich nur Untertitel und Stimme.
- **TikTok Deutsch = Hauptkanal:** Ein deutsches Konto bekommt beim Start vor allem deutsches Publikum, und es gibt wenig Konkurrenz.
- **Englisch:** YouTube Shorts (dort zählt der Standort weniger) und optional ein zweites TikTok-Konto.
- Jedes Video zusätzlich auf Instagram Reels (Reichweite, kein Mehraufwand).
- Nach 4 Wochen vergleichen und auf die stärkere Version konzentrieren.
- Kein VPN und keine falsche Länderangabe (Regelverstoß, Auszahlungen können gesperrt werden).
- Rechnung und Szenarien: [[Finanzplan]]

## Hauptfigur: Gusto (seit 2026-11-28, Wunsch des Nutzers)
- Figur mit dem **„Me Gusta“-Meme-Gesicht** (als Vektorgrafik nachgezeichnet): Glubschaugen mit schweren Lidern, große Nase, gespitzte Lippen.
- Kleiner Körper mit großem Kopf: grünes T-Shirt mit gelbem Blitz, dunkelblaue Hose, weiße Sneaker mit roten Streifen.
- Gesichtsausdrücke: `gusta` (Standard, „Me gusta“), `sleep`, `shock`, `scared`, `think`.
- Kann eine Schlafmütze tragen. Nebenfigur: das Gehirn (rosa, Kontrollraum im Kopf).
- **Rechte-Hinweis:** Das Meme-Gesicht gehört nicht uns, der Urheber ist unbekannt. Bei anderen Memes (z. B. Trollface) hat der Urheber später Lizenzgebühren verlangt.
  Folgen: Das Gesicht lässt sich nicht als Marke schützen, andere dürfen es ebenfalls nutzen, und ein Restrisiko bleibt.
  Plan B, falls der Kanal groß wird: eine eigene Figur mit ähnlichem Ausdruck.
- Altes Maskottchen **Volti** (Glühbirne) bleibt im Generator als Alternative (`volti()` in `lib.js`).

## Profilbild
- Drei Varianten in `tiktok/branding/` (1080 × 1080, für runden Zuschnitt): `profilbild_sonne.png` (Empfehlung: gelb mit Strahlen, passt zum Abspann), `profilbild_pink.png`, `profilbild_nacht.png`
- Neu erzeugen oder anpassen: `node tiktok/studio/profile_pic.js`

## Kanalname: Explanation by me
- Name: **Explanation by me**, Handle **@explanationbyme** (TikTok, verbunden mit Buffer)
- Steht im Abspann jedes Videos (`handle` in der Video-Datei)
- Profilbild: `tiktok/branding/profilbild_sonne.png`

## Format jedes Videos: Story-Format (seit 2026-11-28)
- **Länge: 1:05 Minuten (65 s).** Damit ist das Video länger als 1 Minute und zählt fürs Creator Rewards Program.
- **Schlagzeile am Anfang:** „<THEMA> EXPLAINED“, deutsch „<THEMA> ERKLÄRT“ (z. B. „HYPNIC JERK – EXPLAINED“). Sie knallt in den ersten 0,3 s rein, bleibt ca. 3 s stehen und fliegt dann raus; die Geschichte läuft dabei schon. Funktion: `headline()` in `tiktok/studio/styles/props.js`.
- **Das erste gesprochene Wort ist „You“**, in der deutschen Version „Du“.
- **Du-Perspektive:** Der Zuschauer schlüpft in die Haut der Figur. Ein personal-auktorialer Erzähler spricht ihn direkt als die Figur an und erzählt das Thema anhand ihres Lebens.
  Beispiel: „You crawl into bed after the longest day of your life…“
- **Ablauf:**
  1. Hook: eine Alltagssituation der Figur, sofort mit Spannung
  2. Das Phänomen passiert der Figur (dramatischer Höhepunkt)
  3. Erklärung, was im Körper oder in der Welt passiert (z. B. der Kontrollraum im Kopf), mit Zahl und Quelle
  4. Rückbezug auf das Leben der Figur (z. B. „Denk an deinen Tag: …“)
  5. Auflösung
  6. **Ganz kurzer Abo-Aufruf** am Ende: „Follow for more.“ bzw. „Folgen für mehr.“
- **Spannend und filmisch:** Kamerafahrten, Zooms, Licht-Stimmungen, Kinobalken, Comic-Effekte („BAM!“), Rückblenden, Comic-Panels
- **Die Figur macht Geräusche wie ein Schauspieler, aber keine echten Wörter:** Seufzen, Gähnen, Schnarchen, Schreien, Keuchen, „Huh?!“, „Hm?“, „Mmm“, „Puh“, „Ooh“
- **Tonspur:** Erzählerstimme (ElevenLabs), Figurengeräusche, Soundeffekte und leise Filmmusik. Soundeffekte und Figurengeräusche bewusst **etwas leiser** (Standard in `tiktok/studio/sfx.js` → `MIX_DEFAULT`, pro Video über `mix: { sfx, vox, music, master }` anpassbar)
- Der Erzählertext steht als Untertitel im Video und als Skript mit Zeitmarken in `tiktok/scripts/` (zum Einsprechen)

Titel fürs Posting:
- „Why…?“
- „What happens if…?“
- „How does … actually work?“

## Stil-Leitfaden
- **Flat-Cartoon-Stil**, angelehnt an moderne TV-Cartoons wie „Willkommen bei den Louds“: dünne schwarze Konturen (`#1A1A1A`), flache Farben ohne Verläufe, Pastell-Kulissen, große Köpfe.
  Wir übernehmen nur den Stil, **keine Figuren, Orte oder Logos** aus fremden Serien.
- Format 9:16, 1080×1920, 30 fps
- Schrift: **Fredoka** (fett, rund)
- Jede Säule hat eine eigene Farbe (Label oben, Wort-Markierung in den Untertiteln, Übergänge)
- Untertitel eingebrannt, Wort-für-Wort-Markierung, wichtige Wörter gelb
- Übergänge: Iris-Blende in Säulenfarbe mit Whoosh-Sound
- **TikTok-Safe-Zones:** oben ca. 200 px frei, unten ca. 420 px frei, rechts ca. 160 px frei

## Länge
- Probevideos: unter 1 Minute
- Videos zum Geldverdienen: **mehr als 1 Minute** (Ziel 61 bis 75 s), sonst kein Creator Rewards Program

## Stimme
- **ElevenLabs**: für kommerzielle Nutzung mindestens Starter-Plan
- Der API-Schlüssel wird nur über das sichere Formular hinterlegt, **nie im Chat**
- Bis dahin: TikTok- oder CapCut-„Text-zu-Sprache“

## Regeln für jedes Video
- Jeden Fakt prüfen und die Quelle unten im Video-Eintrag notieren
- Theorien als Theorien kennzeichnen („One theory…“)
- In TikTok das Label **„KI-generierte Inhalte“** aktivieren
- Keine urheberrechtlich geschützte Musik; Sounds aus der TikTok-Bibliothek nutzen
- Kein Inhalt, der gefährliches Nachmachen anleitet (z. B. Arbeiten am Stromnetz)

## Technik
- Generator: `tiktok/studio/` (SVG-Cartoons → Chromium/Playwright → ffmpeg, Soundeffekte werden synthetisch erzeugt)
- Flat-Stil und Gusto: `tiktok/studio/styles/flat.js` (`gusto()`, `brainFlat()`, `bedroomFlat()`, `controlRoomFlat()`, `skyFlat()`)
- **Vorlage für neue Videos (Story-Format):** `tiktok/studio/videos/hypnic_jerk_story.js`
- Rendern in beiden Sprachen: `node tiktok/studio/render.js <name> --lang en,de` → `tiktok/videos/<name>_en.mp4` + `_de.mp4` und Sprechertexte in `tiktok/scripts/`
- Nur Ton neu erzeugen: zusätzlich `--audio-only`
- **Erzählerstimme einbauen:** `bash tiktok/studio/add_voice.sh <video> en <stimme.mp3> 65`. Ein Programm ermittelt die Wortzeiten (offline, PocketSphinx, Englisch) und passt Szenenlängen und Untertitel an die Stimme an; die Musik duckt sich unter die Stimme. Die Dateien liegen in `tiktok/voice/`.
- ElevenLabs-Stimme: „Lucan Rook – Energetic Male“, Voice-ID `zfc8CJQpe8Kqyl0vvCzo`
- Kulissen und Effekte: `tiktok/studio/styles/props.js`; Figurengeräusche und Musik: `tiktok/studio/sfx.js`
- Neues Video = neue Datei in `tiktok/studio/videos/` mit Szenen, Untertiteln und Sounds
- Rendern: `node tiktok/studio/render.js <name>` → `tiktok/videos/<name>.mp4`
