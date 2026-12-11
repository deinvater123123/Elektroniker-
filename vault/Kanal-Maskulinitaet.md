# Neuer Kanal: Maskulinität an historischen Beispielen

Entscheidung vom 2026-12-11. Eigenes TikTok-Konto, getrennt von „Explanation by me“. Ziel wie im `vault/Finanzplan.md`.

## Idee
Geschichtsvideos über Disziplin, Mut, Führung und Durchhaltevermögen an echten historischen Beispielen. Jede Folge endet mit einer Lektion („was wir daraus lernen“).

## Offen (vom Nutzer zu klären)
- Sprache: Deutsch oder Englisch (Empfehlung: mit einer Sprache starten)
- Kanalname und TikTok-Konto anlegen, in Buffer verbinden (nur der Nutzer kann das)

## Produktion
- Bilder: KI-Standbilder über fal.ai (Gemälde- oder Comic-Stil), Zoom, Untertitel, Stimme mit der vorhandenen Engine in `tiktok/studio/`
- fal.ai-Zugang: Network secret für Host `queue.fal.run`, Header `Authorization`, Präfix `Key`. Schlüssel nie im Chat
- Anfrage mit `"sync_mode": true`: das Bild kommt als Data-URI in der Antwort. Der Download-Host `fal.media` ist in dieser Umgebung gesperrt
- Modell zum Testen: `fal-ai/flux/schnell` (Bruchteile eines Cents pro Bild)
- Vorlage: `tiktok/studio/styles/hist.js` (`histVideo(cfg)`: Standbilder mit Kamerafahrt, Schnitte, Dreier-Bild `tri`, Musik), Beispiel `videos/spartan_hook.js`. Bilder in `tiktok/studio/assets/<ordner>/`, erzeugt mit `bash tiktok/studio/fal_gen.sh <datei.jpg> "<prompt>"` (720x1280, Stil-Zusatz: epic cinematic digital painting, graphic novel look, dramatic rim lighting, bronze and teal color grading)
- Bildfehler beachten: die KI malt manchmal winzige Schrift oder Signaturen ins Bild; unten ist ein Rand abgeschnitten
- Stimme: ElevenLabs-Website, MP3 hochladen, `bash tiktok/studio/add_voice.sh` (wie bei den anderen Videos)
- KI-Label bei jedem Post, Posting über Buffer

## Regeln
- Jede Folge mit Quelle; belegt und Legende klar trennen
- Keine Verherrlichung von Gewalt, keine brutalen Bilder
- Kein NS-, Wehrmacht- oder Extremistenstoff
- Keine Abwertung von Frauen oder Gruppen
- Historische Details der KI-Bilder prüfen (Uniformen, Waffen, Kleidung)
- Aktuelle Personen und Betrugsfälle sind nicht Teil dieses Kanals

## Folgenideen
1. Shackleton und die „Endurance“-Expedition 1914 bis 1916 (alle 28 Männer überlebten)
2. Thermopylen: Was Herodot schreibt und was der Film erfunden hat
3. Wie ein römischer Legionär ausgebildet wurde
4. Theodore Roosevelt 1912: angeschossen und trotzdem eine Rede gehalten
5. Marcus Aurelius und seine Selbstdisziplin

## Status
Probe (nur die ersten 15 s, ohne Stimme): `tiktok/videos/spartan_hook_en.mp4` („Spartan, cage fighter, man alone at three in the morning“, dann Thermopylen). Kosten: 5 Bilder über fal.ai (Cent-Bereich). Nutzer entscheidet, ob das ganze 1:10-Video gebaut wird. Folge danach: Shackleton.
