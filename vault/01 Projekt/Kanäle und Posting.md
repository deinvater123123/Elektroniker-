---
tags: [kanal, buffer]
updated: 2026-12-13
---
# Kanäle und Posting

> **Neuer Stand (2026-12-13):** drei Konten (Schach DE, Schach EN, Ahmed DE) und der Affiliate-Weg, siehe [[Konten und Monetarisierung]]. Die Tierkanalnamen unten gelten nicht mehr.

## Kanäle
- **Bestehend:** TikTok „Explanation by me“ (@explanationbyme), **Buffer-Kanal-ID `6b15864e5ead0a865d33d2c0`**. Der Nutzer benennt ihn in ein paar Tagen in **„Eye of the Animal“** um (englischer Kanal). Bis dahin nur **englische** Videos dort. Auf diesem Kanal laufen noch frühere Tiervideo-Posts (Wolf gepostet, Katze für 2026-12-13 10:30 geplant), die nicht zur Yusuf-Serie gehören und unverändert bleiben. **Stand 2026-12-16:** Der Kanal ist seit 2026-12-15 das **Ahmed-Konto** mit deutschen Videos (siehe [[Konten und Monetarisierung]]), die Regel „bis dahin nur englische Videos“ gilt nicht mehr.
- **Deutscher Kanal:** „Auge des Tieres“ (noch nicht angelegt oder in Buffer verbunden). Der Buffer-Tarif erlaubt 3 Kanäle, einer ist belegt.
- **Für die Yusuf-Videos offen:** Der Name „Eye of the Animal“ passt nicht zu Monstergeschichten ([[Offene Fragen]]).

## Posten über den Buffer-Connector
- Buffer-Tools sind „deferred“: erst mit ToolSearch laden (`select:mcp__Buffer__create_post,mcp__Buffer__edit_post,…`).
- Video als **öffentlicher GitHub-Raw-Link mit Commit-SHA** (Format `https://raw.githubusercontent.com/deinvater123123/Elektroniker-/<SHA>/tiktok/videos/<datei>.mp4`), nicht mit dem Branchnamen, damit sich das Video nicht unter dem Link ändert. Vorher prüfen, dass der Link erreichbar ist.
- **KI-Label immer:** `metadata: {"tiktok": {"isAiGenerated": true}}`.
- Zeitpunkt als ISO 8601 mit Offset (Berlin, +01:00 im Winter), `mode: customScheduled`, `schedulingType: automatic`.
- **Beschreibung der Ahmed-Videos (Stand 2026-12-16):** deutsch, beginnt mit „POV: …“, enthält `#pov` und `#horrorstories`, nennt „Teil n der Horror-Stories“ und „Folge mir für Teil n+1“, **ohne** Satz „KI-generiert“ (Wunsch des Nutzers 2026-12-16, das KI-Label kommt nur über Buffer), **kurz** (etwa 150 Zeichen) und **mit dem Namen „Tim Gioh“** (Wunsch des Nutzers 2026-12-16, „Mach bitte die Bio kürzer und der Name Tim Gioh muss fallen“, gedeutet als: der Name wird genannt; löst die frühere eigene Vorgabe „ohne Tim Gioh“ ab), ohne den Namen des nächsten Monsters. Teil 2 (zuletzt um 11:10, wörtlich diktiert): „Akh Ahmed, Tim Gioh und der Chupacabra🌵 #timgioh #horrorstories #airfryer“ (ohne „POV:“ und ohne `#pov`, also eine Abweichung von der POV-Regel auf ausdrücklichen Wunsch, weil der Nutzer den Wortlaut selbst diktiert hat; ob die POV-Regel künftig weiter gilt, ist offen. `#airfryer` verrät das Ende, `#timgioh` nennt einen echten Menschen als Hashtag). Davor um 11:03: „POV: Du rennst mit Akh Ahmed und Tim Gioh vor dem Chupacabra weg. 🌵 Teil 2 der Horror-Stories. Folge mir für Teil 3. #pov #horrorstories #chupacabra“. Dass der Name eines echten Menschen in der Beschreibung steht, entscheidet der Nutzer; die Empfehlung, Tim Gioh vor dem Posten um sein Okay zu bitten, bleibt.
- **Nichts planen oder posten, solange der Nutzer es nicht verlangt.** Stand 2026-12-16 (jeweils auf ausdrückliche Anweisung): Teil 1 gepostet (2026-12-15), Teil 2 gesendet (2026-12-16 11:32), Teil 3 in Buffer geplant für 2026-12-17 09:30 ([[Ahmed-Reihe]]).

## TikTok-Regeln zu echten Personen und KI-Inhalten (selbst gelesen am 2026-12-14)
Quelle: TikTok Community Guidelines, Abschnitt „Edited Media and AI-Generated Content (AIGC)“ (Seitenversion „2026-H2“) und die Seite „Supporting responsible, transparent AI-generated content“. Die Hilfeseite `support.tiktok.com/…/ai-generated-content` lädt ohne JavaScript keinen Text. Dafür wurden die Hosts `www.tiktok.com` und `support.tiktok.com` in der Umgebung freigegeben (auf Wunsch des Nutzers, Genehmigung per Abfrage).
- **Begriffe:** AIGC umfasst auch „artistic styles, like anime, cartoons, or paintings“. Public Figures = „People 18 and older with a significant public role, such as a government official, politician, business leader, or celebrity“. Private Figures = alle unter 18 und Erwachsene, die keine Public Figures sind.
- **Kennzeichnen** muss man KI-Inhalte mit „realistic-looking people or scenes“. Nicht nötig bei „artistic styles, like anime“ und bei generischer TTS-Stimme. Nötig, wenn eine Stimme eine echte Person nachahmt. Wir setzen das KI-Label trotzdem immer (Regel des Nutzers).
- **Erlaubt:** „Humor or art, such as a spoof, meme, or TikTok dance“.
- **Nicht erlaubt:** Abbilder von Privatpersonen ohne Zustimmung, Abbilder unter 18, „A public figure being degraded, harassed, or linked to criminal behavior“, ein Prominenter, der Positionen vertritt, Produkte bewirbt oder sich äußert, was er nie getan hat (Werbung und Empfehlungen), erfundene politische Zustimmung, Inhalte, die gegen andere Regeln verstoßen (Impersonation, Falschinformation, Hass), auch wenn sie KI-erzeugt sind.
- **Geistiges Eigentum:** „We don't allow content that violates someone else's intellectual property (IP) rights“ (zum Beispiel fremde Musik).
- **Nicht geregelt auf diesen Seiten:** verstorbene Personen und die Zulassung zu Creator Rewards.
- **Folge für uns:** Erfundene Figuren (Akh Ahmed, Schach) sind unproblematisch. Eine echte Berühmtheit als Zeichnung ist als Kunst oder Humor möglich, aber nie mit Straftat-Bezug, nie als Werbefigur für Affiliate-Produkte, nie mit ihrer Stimme oder Musik.
