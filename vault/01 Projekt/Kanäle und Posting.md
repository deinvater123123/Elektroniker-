---
tags: [kanal, buffer]
updated: 2026-12-13
---
# Kanäle und Posting

> **Neuer Stand (2026-12-13):** drei Konten (Schach DE, Schach EN, Ahmed DE) und der Affiliate-Weg, siehe [[Konten und Monetarisierung]]. Die Tierkanalnamen unten gelten nicht mehr.

## Kanäle
- **Bestehend:** TikTok „Explanation by me“ (@explanationbyme), **Buffer-Kanal-ID `6b15864e5ead0a865d33d2c0`**. Der Nutzer benennt ihn in ein paar Tagen in **„Eye of the Animal“** um (englischer Kanal). Bis dahin nur **englische** Videos dort. Auf diesem Kanal laufen noch frühere Tiervideo-Posts (Wolf gepostet, Katze für 2026-12-13 10:30 geplant), die nicht zur Yusuf-Serie gehören und unverändert bleiben.
- **Deutscher Kanal:** „Auge des Tieres“ (noch nicht angelegt oder in Buffer verbunden). Der Buffer-Tarif erlaubt 3 Kanäle, einer ist belegt.
- **Für die Yusuf-Videos offen:** Der Name „Eye of the Animal“ passt nicht zu Monstergeschichten ([[Offene Fragen]]).

## Posten über den Buffer-Connector
- Buffer-Tools sind „deferred“: erst mit ToolSearch laden (`select:mcp__Buffer__create_post,mcp__Buffer__edit_post,…`).
- Video als **öffentlicher GitHub-Raw-Link mit Commit-SHA** (Format `https://raw.githubusercontent.com/deinvater123123/Elektroniker-/<SHA>/tiktok/videos/<datei>.mp4`), nicht mit dem Branchnamen, damit sich das Video nicht unter dem Link ändert. Vorher prüfen, dass der Link erreichbar ist.
- **KI-Label immer:** `metadata: {"tiktok": {"isAiGenerated": true}}`.
- Zeitpunkt als ISO 8601 mit Offset (Berlin, +01:00 im Winter), `mode: customScheduled`, `schedulingType: automatic`.
- Beschreibung der Yusuf-Videos: noch nicht festgelegt.
- **Nichts planen oder posten, solange der Nutzer es nicht verlangt.** Die Yusuf-Videos sind weder geplant noch gepostet.
