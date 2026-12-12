---
tags: [regeln]
updated: 2026-12-12
---
# Regeln des Nutzers (gelten immer, solange der Nutzer nichts anderes sagt)

Jede Regel hat ein Datum. Ältere Regeln gelten weiter, wenn sie nicht ausdrücklich abgelöst wurden.

## Umgang
- **Antworten auf Deutsch.** Kurz, konkret, ehrlich; Tabellen sind willkommen.
- **Laie bei API und Technik** (2026-12-12): einfache Worte, keine Fachwörter ohne Erklärung.
- **Diktat:** Der Nutzer diktiert. Verhörtes (z. B. „Nachtkrab“, „Ach“, „Gundi“, „falai im“) nicht still raten: Deutung nennen, so bauen, dass der Austausch billig ist, am Ende **eine** Rückfrage in eigener Zeile.
- **Credits sparen** (immer): erst kleine Probe (z. B. 5 oder 10 Sekunden), Preise nennen, nichts doppelt erzeugen.
- Wenn der Nutzer „stop“ sagt: nur die eigenen Prozesse beenden, den Zustand melden.

## Ablauf
- **Für jede Idee** (2026-12-12, immer beibehalten): erst **Drehbuch**, dann **Preview**, dann **komplettes Video mit ElevenLabs**, jeweils nach Freigabe. Details: [[Arbeitsablauf]].
- **Ausnahme 2026-12-12:** Für „Yusuf und der Nachtkrapp“ (Vollvideo, 60 s) und „Yusuf und der Chupacabra“ (60 s) hat der Nutzer ausdrücklich verlangt, sie **direkt fertig** mit ElevenLabs zu bauen, mit zwei Stimmen (Erzähler und Yusuf), nach dem Story-Loop-Protokoll.
- Vor jedem neuen Drehbuch den Skill **story-loop** benutzen ([[Story Loop]]).
- **Deutsch zuerst** (Yusuf-Serie). Zweite Sprache nur auf Wunsch.
- **Referenzen nie 1:1 kopieren**, nur Muster ableiten ([[Referenzvideo]]).

## Look
- **Yusuf-Videos: Grafik nur als SVG-Zeichnung durch Claude, kein fal.ai** (2026-12-12: „und kein fal. ai“, „mach es ohne falai im“). Look: duster, Comic-Anime wie Death Note, Farben nur von Straßenlaternen (warmes Orange) und Mondlicht (kaltes Blauweiß), Monster sehr gruselig mit roten Augen ([[Yusuf-Stil Nachtkrapp]]).
- **Bildvibration immer** (2026-12-11, zuletzt auf 0,325 reduziert): `cfg.vibrate`, Standard in `histVideo`. Bei den Yusuf-Videos nicht abschalten.
- Der Nutzer hat den Look des Nachtkrapp-Previews freigegeben („Genauso gefällt mir das super von der Grafik“, 2026-12-12).
- **Yusuf ist 20** (junger Mann, nicht Kind). Beim Bruch spricht er in **Ich-Form und Ego-Perspektive** (Hände in roten Boxhandschuhen im Bild).

## Ton
- **Bis Sekunde 40: sehr laute, finstere, eindringliche Musik** (eigene Filmmusik `dread`), danach ein deutlicher **Sound-Bruch** auf dem Höhepunkt der Spannung: Stille, Plattenkratzer, Funk-Beat, Boxglocke ([[Ton und Musik]]).
- **Musik ohne ElevenLabs** (2026-12-12: „das schaffst du auch so“): eigene Synthese in `tiktok/studio/score.js`.
- **Lautstärke:** als letzter Schritt auf **−16 LUFS**, Spitze höchstens −1,5 dBFS (2026-12-11, 20 % weniger eindringlich als früher). Verhältnis Stimme zu Musik bleibt wie in `mix`.
- **Stimmen:** Erzähler = ElevenLabs-Stimme des Nutzers (Voice-ID in [[Stimmen mit ElevenLabs]]), zweite Stimme für Yusuf aus der Stimmenliste.

## Inhalt der Yusuf-Videos
- **Bruch bei etwa Sekunde 40**, wenn die Spannung am höchsten ist; sie fällt komplett ab, weil Yusuf keine Angst mehr hat.
- Yusuf sagt (Wortlaut des Nutzers, 2026-12-12): „Ey, ich mache seit 2 Jahren Boxen, ich hau den fertig, ich hau den kaputt.“ und „Ich bin doch ein **Anch** (A-N-C-H), ich hau diesen **Gundi** fertig … und ich mache seit 2 Jahren Boxen.“ Dann greift er an und macht das Monster fertig. Bedeutung von „Anch“ und „Gundi“ ist offen: [[Offene Fragen]].
- Serie: am Ende ein **Re-Hook** (nächstes Monster), danach Aufforderung zum Folgen.
- Länge **1 Minute**.

## Posten und Kanal
- **Nichts posten ohne Auftrag.** Die Yusuf-Videos sind weder geplant noch gepostet.
- Bis zur Umbenennung des Kanals in „Eye of the Animal“ werden nur **englische** Videos auf dem bestehenden Kanal gepostet, deutsche warten auf „Auge des Tieres“.
- Tiervideos: Abspann mit Kanalname (EN „Eye of the Animal“, DE „Auge des Tieres“); Beschreibung beginnt mit „POV: …“ und enthält `#pov`; auf das Video selbst kein „POV“. Für die Yusuf-Videos offen ([[Offene Fragen]]).
- KI-Label in Buffer immer setzen ([[Kanäle und Posting]]).

## Sicherheit
- **Schlüssel nie im Chat** und nie ins Repo. Der Nutzer hat früher fal.ai-Schlüssel in den Chat geschrieben; sie wurden nicht benutzt, gespeichert oder wiederholt ([[Zugänge und Schlüssel]]).
- Kein ElevenLabs-API-Schlüssel hinterlegt, **nicht erneut anfragen**; der Connector funktioniert ohne.
- Das Repository ist öffentlich: keine fremden Videos oder Bildschirmaufnahmen, keine Referenzbilder, keine persönlichen Daten (E-Mail, Name) committen oder an externe Dienste schicken.
- Fremde Plugins und Skills nicht ungeprüft installieren ([[Fremde Tools und Plugins]]).
