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
- Vorlage: `tiktok/studio/styles/hist.js` (`histVideo(cfg)`: Standbilder mit Kamerafahrt, minimalem Handkamera-Wackeln (`handheld`, Standard 1, 0 = aus), Schnitte, Dreier-Bild `tri`, Glut `embers`, Musik), Beispiel `videos/spartan_story.js`. Bilder in `tiktok/studio/assets/<ordner>/`, erzeugt mit `bash tiktok/studio/fal_gen.sh <datei.jpg> "<prompt>"` (720x1280). Stil-Zusatz für ein einheitliches Aussehen: stylized dark fantasy animated series illustration, painterly cel-shaded look with bold clean outlines, expressive faces, not photorealistic, mystical fog and drifting embers, deep indigo and violet shadows with glowing amber highlights, moonlight, moody and dark, vertical composition, no text, no letters, no watermark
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
Test-Video (ganz, 59,8 s, Englisch, noch ohne Stimme): `tiktok/videos/spartan_story_en.mp4`, Sprechertext in `tiktok/scripts/spartan_story_en.txt`. Ablauf: Hook (Spartaner, Käfigkämpfer, Mann um drei Uhr nachts, „same enemy“), Thermopylen nach Herodot (Historien, Buch 7: 300 Spartaner plus Verbündete, drei Tage; bewusst kurz, nach etwa 17 s ist der Kämpfer im Bild, auf Wunsch des Nutzers), Kämpfer (Disziplin), Mann um drei Uhr nachts geht nach innen und erkennt, dass er aus Stärke besteht, Lektion „Courage isn't having no fear. It's staying anyway.“, Schluss ohne Frage als Aufforderung: „If you want to learn about the greatest men in history, follow.“ Bilder: `assets/hist_spartan_v3/` (13 Stück, Kosten über fal.ai im Cent-Bereich). Nächster Schritt: Stimme (ElevenLabs-MP3 → `add_voice.sh spartan_story en <mp3> 60`), danach Posten erst nach Entscheidung zu Kanal und Sprache. Folge danach: Shackleton.

## Ego-Stil (neu, Wunsch des Nutzers nach Referenzvideo „Simulation Universe“)
- Video: `tiktok/studio/videos/ego_fight.js` → `tiktok/videos/ego_fight_en.mp4` und `_de.mp4` (68,2 s, noch ohne Stimme). Sprechertexte: `tiktok/scripts/ego_fight_en.txt` / `_de.txt`.
- Look wie die Referenz, aber im **Anime-Stil** (Wunsch des Nutzers: weniger Comic/3D-Look, mehr Anime): dunkles Blaugrün, Regen, KI-Standbilder (Modell `fal-ai/flux/dev`, Stil-Zusatz: anime style illustration, high-quality cinematic anime film still, detailed painted background, clean line art with cel shading, dramatic lighting, dark teal and navy color palette, falling rain streaks, moody and dark, vertical composition, no text, no letters, no watermark, no signature), **Herzfrequenz-Anzeige** links (HEART RATE / BPM / Stichwort, Herzschlag-Ton im Tempo der Anzeige), **Serifen-Untertitel** (Libre Baskerville) mit **roten** Schlüsselwörtern, kein Label oben.
- Perspektive: Spartaner in der 3. Person; Kämpfer und Mann um drei Uhr nachts in der **Ich-Form und Ego-Perspektive** (Hände/Handschuhe im Bild). Der Kämpfer kämpft gegen einen Gegner (Auftritt, Angriff, Treffer, Runde drei am Boden, aufstehen).
- Technik: `hist.js` kann jetzt `rain`, `grade`, `noPill`, `captionStyle: 'serif'` und pro Szene `hud: { bpm: [von, bis], label }`. Schriften (Libre Baskerville, Montserrat) liegen in `tiktok/studio/fonts/` (OFL).
- Bilder: `tiktok/studio/assets/ego_v3/` (15 Stück, Anime). Es gab auch einen 3D-Versuch (`ego_v1`, entfernt, im Git-Verlauf). Einige Prompts liefern ein schwarzes Bild (Sicherheitsfilter), dann den Prompt umformulieren. Hinweis: fal.ai lehnt Anfragen mit „bare chest“ ab (Fehler `images`), Kleidung im Prompt nennen.
- Älterer Entwurf im Illustrations-Stil bleibt als `videos/spartan_story.js` (EN + DE, Ich-Form) erhalten.

