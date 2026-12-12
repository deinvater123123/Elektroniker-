---
tags: [kanal, buffer]
updated: 2026-12-12
---
# Kanäle und Posting

## Kanäle
- **Bestehend:** TikTok „Explanation by me“ (@explanationbyme), **Buffer-Kanal-ID `6b15864e5ead0a865d33d2c0`**. Der Nutzer benennt ihn in ein paar Tagen in **„Eye of the Animal“** um (englischer Kanal). Bis dahin nur **englische** Videos dort.
- **Deutscher Kanal:** „Auge des Tieres“ (noch nicht angelegt oder in Buffer verbunden). Der Buffer-Tarif erlaubt 3 Kanäle, einer ist belegt.
- **Für die Yusuf-Videos offen:** Der Name „Eye of the Animal“ passt nicht zu Monstergeschichten ([[Offene Fragen]]).
- **Profilbild** (Tiervideos): blaues Wolfsauge mit orangefarbener Iris, `tiktok/channel/profilbild_eye_of_the_animal.png` (1024 × 1024). Hochladen muss der Nutzer selbst in der TikTok-App. Ob der deutsche Kanal dasselbe Bild bekommt (oder das grüne Katzenauge), ist offen.

## Posten über den Buffer-Connector
- Buffer-Tools sind „deferred“: erst mit ToolSearch laden (`select:mcp__Buffer__create_post,mcp__Buffer__edit_post,…`).
- Video als **öffentlicher GitHub-Raw-Link mit Commit-SHA** (Format `https://raw.githubusercontent.com/deinvater123123/Elektroniker-/<SHA>/tiktok/videos/<datei>.mp4`), nicht mit dem Branchnamen, damit sich das Video nicht unter dem Link ändert. Vorher prüfen, dass der Link erreichbar ist.
- **KI-Label immer:** `metadata: {"tiktok": {"isAiGenerated": true}}`.
- Zeitpunkt als ISO 8601 mit Offset (Berlin, +01:00 im Winter), `mode: customScheduled`, `schedulingType: automatic`.
- Beschreibung der Tiervideos: beginnt mit „POV: …“, enthält `#pov`, Hinweis „AI-generated art“ und Quelle. Für die Yusuf-Videos noch nicht festgelegt.
- **Nichts planen oder posten, solange der Nutzer es nicht verlangt.**

## Stand der Posts (2026-12-12)
| Video | Sprache | Status |
|---|---|---|
| Wolf | EN | gepostet am 2026-12-12 um 08:31 (Post `6b1c514b8f298016c65bb911`) |
| Katze Tierheim | EN | geplant für Sonntag 2026-12-13 10:30 (Post `6b1c652aa005c256b612023c`) |
| Wolf, Katze | DE | nicht geplant, warten auf „Auge des Tieres“ |
| Yusuf-Videos | DE | nicht geplant |
| Capybara (Opp) | EN | war für 2026-12-08 14:00 geplant |
