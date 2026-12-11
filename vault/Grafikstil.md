# Grafikstil (Anime-Ego-Look)

Der einzige Stil, den der Nutzer behalten will (Stand 2026-12-11): so wie das Video `ego_fight`. Alles andere im Vault wurde auf Wunsch des Nutzers gelöscht (Git-Verlauf hat es noch).

## Ego-Stil (Referenz „Simulation Universe“)
- Video: `tiktok/studio/videos/ego_fight.js` → `tiktok/videos/ego_fight_en.mp4` und `_de.mp4` (68,2 s, noch ohne Stimme). Sprechertexte: `tiktok/scripts/ego_fight_en.txt` / `_de.txt`.
- Look wie die Referenz, aber im **Anime-Stil** (Wunsch des Nutzers: weniger Comic/3D-Look, mehr Anime): dunkles Blaugrün, Regen, KI-Standbilder (Modell `fal-ai/flux/dev`, Stil-Zusatz: anime style illustration, high-quality cinematic anime film still, detailed painted background, clean line art with cel shading, dramatic lighting, dark teal and navy color palette, falling rain streaks, moody and dark, vertical composition, no text, no letters, no watermark, no signature), **Herzfrequenz-Anzeige** links (HEART RATE / BPM / Stichwort, Herzschlag-Ton im Tempo der Anzeige), **Serifen-Untertitel** (Libre Baskerville) mit **roten** Schlüsselwörtern, kein Label oben.
- Perspektive: Spartaner in der 3. Person; Kämpfer und Mann um drei Uhr nachts in der **Ich-Form und Ego-Perspektive** (Hände/Handschuhe im Bild). Der Kämpfer kämpft gegen einen Gegner (Auftritt, Angriff, Treffer, Runde drei am Boden, aufstehen).
- Technik: `hist.js` kann jetzt `rain`, `grade`, `noPill`, `captionStyle: 'serif'` und pro Szene `hud: { bpm: [von, bis], label }`. Schriften (Libre Baskerville, Montserrat) liegen in `tiktok/studio/fonts/` (OFL).
- Bilder: `tiktok/studio/assets/ego_v3/` (15 Stück, Anime). Es gab auch einen 3D-Versuch (`ego_v1`, entfernt, im Git-Verlauf). Einige Prompts liefern ein schwarzes Bild (Sicherheitsfilter), dann den Prompt umformulieren. Hinweis: fal.ai lehnt Anfragen mit „bare chest“ ab (Fehler `images`), Kleidung im Prompt nennen.
- Älterer Entwurf im Illustrations-Stil bleibt als `videos/spartan_story.js` (EN + DE, Ich-Form) erhalten.

## Immer gleich
- Erzähler in der Ich-Form oder Du-Form, Ego-Perspektive (Hände im Bild), dunkler, mystischer Look, minimales Handkamera-Wackeln, schwebende Glut oder Regen.
- Kein Gesicht echter Personen per KI: Anime-Figuren oder Silhouetten. Quellen für Fakten, Legende als Legende kennzeichnen. KI-Label setzen.
- Bilder per `bash tiktok/studio/fal_gen.sh <out.jpg> "<prompt>" 720 1280 fal-ai/flux/dev`. Stimme: Nutzer erzeugt MP3 bei ElevenLabs, Einbau mit `add_voice.sh` (Wortzeiten nur Englisch).

## Traum-Stil (Wunsch des Nutzers 2026-12-11, löst den Regen-Anime-Look für neue Folgen ab)
- Anime, leicht gemalt, dunkel, minimal abstrakt, wie ein Traum / leichte Kunst. Gewählte Vorlage: Stil „D“ (flache dunkelblaue Farbfelder, Silhouetten, ein heller Mond, wenige Lichtpunkte) mit sichtbarem Pinselstrich nur in den Lichtern (wie „C“).
- Prompt-Zusatz (fal-ai/flux/dev): minimalist abstract anime background painting in a dreamlike fine-art style, large flat fields of deep indigo and black with soft gouache gradients, almost no detail, grainy paper texture, visible thick palette-knife brush strokes only in the glowing lights and reflections, shapes reduced to simple silhouettes, quiet weightless mood, no text, no letters, no watermark
- Technik: `videos/wolf_dream.js` (erste 4 Szenen von „Wolf“, 20 s, EN + DE) als Vorlage. hist.js-Optionen: `rain:false, embers:true, embersColor:'#CFE3FF'` (weiche helle Schwebeteilchen), `hudAlpha:0.62` (dezentere Herzfrequenz-Anzeige), `grade:0.34`.
- Tonspur wie bei „Wolf“: Regen-Bett, Lkw, Hupe, Pfoten, Hecheln, Heulen (neue Effekte in `sfx.js`).
- **Fertige Folge im Traum-Stil: „Wolf“** (`videos/wolf_pup.js`, 14 Szenen, ca. 74 s, EN + DE, Ort ohne Land, Erzähler 3. Person ganz nah am Welpen). Bilder `assets/wolf_pup/` (14 Stück). Prompt-Zusatz für den Wolf: `dark grey-black wolf, pale grey muzzle, wolf not a fox, not a dog, not white, not orange` (sonst werden es Füchse oder weiße Wölfe). Flux zeichnet trotz „first-person“ meist eine Außensicht mit Silhouette, echte Ego-Sicht mit Pfoten im Bild gelingt selten.
- Quellen der zwei Fakten im Video: Revier „oft Hunderte Quadratkilometer“ (DBBW; Mattisson et al. 2013: 259 bis 1.676 km² in Skandinavien) und „In vielen Regionen gehört der Straßenverkehr zu den häufigsten Todesursachen“ (Leibniz-IZW 2024: etwa drei Viertel der obduzierten Wölfe in Deutschland; Sunde et al. 2021). Ein Hinweis aus der Suche: Verkehrsopfer werden leichter gefunden, das kann ihren Anteil in Studien erhöhen, deshalb bleibt die Formulierung vorsichtig.
- Quellenzeile (24 px, `SRCL`) liegt bei y = 1500. Lange Faktsätze in zwei Untertitelzeilen teilen, sonst überlappen sie die Quellenzeile (deutscher Text ist länger).

## Katze (Traum-Stil, kalt, Albtraum)
- `videos/cat_shelter.js`, Bilder `assets/cat_shelter/` (13 Stück, flux/dev). Prompt-Zusatz: minimalist abstract anime painting in a dreamlike nightmare fine-art style, large flat fields of deep green-black and cold grey, sickly flickering fluorescent green-white light, soft gouache gradients, grainy paper texture, thick palette-knife brush strokes only in the lights, shapes reduced to simple silhouettes, oppressive eerie quiet mood, vertical composition, no text, no letters, no watermark. Katze: a small grey tabby cat with huge glowing amber eyes. Menschen immer gesichtslos als Silhouetten.
- Ton: neuer Effekt `buzz` (flackernde Leuchtstoffröhre), Musik mit Drohnen, Halbton-Cluster, Tritonus-Glocken, Schlägen, Herzschlag; ab der Berührung warmes Dur-Pad. `grade 0.38`, `handheld 1.5`, `embersColor #BFEFD8`.
