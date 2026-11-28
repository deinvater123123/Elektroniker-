# Kanal-Konzept

## Idee
Ein **internationaler Erklär-Kanal** (Sprache: **Englisch**) mit Cartoon-Videos zu vielen Themen.
**Die Nische ist das Format, nicht das Thema.** Die Zuschauer folgen dem Maskottchen und dem Stil.
Die Themen sind in 5 Säulen geordnet → siehe [[Themensaeulen]].

Plattformen: TikTok, YouTube Shorts und Instagram Reels (gleiches Video überall).
Später möglich: dieselben Videos auf Deutsch oder Spanisch als zusätzliche Kanäle.

## Maskottchen: Volti
- Eine Glühbirne = Symbol für die Idee und den „Aha-Moment“.
- Neugierig, freundlich, ein bisschen tollpatschig.
- Leuchtet hell, wenn es etwas versteht; gedimmt, wenn es schläft oder traurig ist.
- Hat Arme, Beine mit roten Schuhen und kann Hüte tragen (z. B. Schlafmütze).

## Kanalname (noch offen)
Vorschlag: **Volti Explains** (`@volti.explains`). Alternativen: „Ask Volti“, „Lightbulb Moment“, „Why Though?“.
Verfügbarkeit auf TikTok, YouTube und Instagram vorher prüfen.

## Format jedes Videos
1. **Hook (0 bis 2 s):** eine Frage oder ein Bild, das sofort neugierig macht.
2. **Erklärung in 3 Schritten**, mit Cartoon-Szenen.
3. **Überraschender Fakt** oder eine Zahl.
4. **Call-to-Action:** „Follow for a new WHY every day!“

Titelmuster:
- „Why…?“
- „What happens if…?“
- „How does … actually work?“

## Stil-Leitfaden
- Format 9:16, 1080×1920, 30 fps
- Schrift: **Fredoka** (fett, rund)
- Konturfarbe `#1E1B2E`, Volti-Gelb `#FFD23F`, Schuhe `#FF5A5F`
- Jede Säule hat eine eigene Farbe (Label oben, Wort-Markierung in den Untertiteln, Übergänge)
- Untertitel eingebrannt, Wort-für-Wort-Markierung, wichtige Wörter gelb
- Harte Cartoon-Schatten statt weicher Schatten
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
- Neues Video = neue Datei in `tiktok/studio/videos/` mit Szenen, Untertiteln und Sounds
- Rendern: `node tiktok/studio/render.js <name>` → `tiktok/videos/<name>.mp4`
