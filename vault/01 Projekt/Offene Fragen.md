---
tags: [offen]
updated: 2026-12-13
---
# Offene Fragen an den Nutzer

Immer nur **eine** Frage am Ende einer Antwort stellen, die anderen hier sammeln.

## Yusuf-Serie
0. **Erledigt (2026-12-13):** Beide Videos sind nach der neuen Regel umgebaut (ernst, dieselbe Szene minimal heller, Monster unverändert, Yusuf besiegt es, Heldenmusik hinter dem Grusel, Yusuf tiefer, Haribo raus, Akh und Gundi bleiben). **Eine Entscheidung von Claude:** Der **Grill** und das Sandwich im Chupacabra-Video sind gestrichen, weil sie die Szene wechseln und komisch sind. Soll der Grill ernst zurück (zum Beispiel „Akh“ und „Gundi“ als zwei Griffe am Boden), oder bleibt der Schmetterwurf?
0b. **Zweite und dritte Absprache (2026-12-13):** Nachtkrapp und Chupacabra sind umgebaut (Akh Ahmed, dritte Person, Erzähler ab 40 s, neue Zeilen). Offen: ① soll „Ich bin doch ein Akh und das ist ein Gundi“ **zusätzlich** zurück (sie ist in den neuen Zeilen beider Videos nicht mehr enthalten)? ② „Tim Gioh“ (Nachtkrapp) und „Suplex“, „Hundebraten“ und „Gundi“ (Chupacabra) wurden wörtlich gesprochen/geschrieben, die Aussprache hat Claude nicht gehört; ③ „Remo“ ist im Nachtkrapp wörtlich übernommen; ④ „Ich mach Hundebraten aus dem.“ wurde als vollständiger Satz gedeutet („aus dem“ = „aus ihm“), der Satz des Nutzers kam eventuell abgeschnitten an.
1. **Kanal:** Auf welchem Kanal laufen die Yusuf-Videos? (Bestehender Kanal wird „Eye of the Animal“, passt nicht zu Monstern; Buffer-Tarif erlaubt 3 Kanäle.)
2. **Kanalname im Abspann** und **„POV“ in der Beschreibung**: Bisher Abspann ohne Kanalname, „POV“ weggelassen.
3. **„Akh“ und „Gundi“:** Der Nutzer sagte „Ich bin doch ein Ach, A-N-C-H“ und „ich hau diesen Gundi fertig tot“, später korrigierte er: „**Akh**, schreibt man so“. Die Bedeutung ist weiter unklar (mögliche Deutungen: ein Wort wie „Akhi/Achi“ oder „Macher“, „Gundi“ als Spottname für das Monster). Gebaut wurde **wörtlich**; die Zeilen von Yusuf liegen als **eigene kurze Clips**, damit nur dieser Clip neu erzeugt werden muss. Austausch später: neuer Clip, `--audio-only` (nur Tonspur, kein neuer Bildrender, wenn sich die Länge nicht ändert).
3b. **„Hart auf hart hol ich Haribo, mein Rücken“ / „Tim Gioh seinen Rücken“:** Auf Wunsch des Nutzers vom 2026-12-13 **gestrichen** („macht das mit Haribo raus“). Früher wörtlich gebaut (Gummibärchen, Sandwich), Fassung im Git-Verlauf.
4. **„tot“:** Im Text „fertig tot“ wurde „tot“ weggelassen (TikTok-sicherer, Monster ist ein Vogel). Auf Wunsch einsetzen.
5. **Sound beim Bruch:** Der Satz des Nutzers („auf einmal kommt ein Sound, der macht so …“) kam abgeschnitten an. Seit 2026-12-13: Stille, dann leise `dread` mit wachsender Heldenmusik (`epic`), kein Plattenkratzer, Funk oder Boxglocke mehr. Falls der Nutzer einen bestimmten Klang meinte, bitte beschreiben.
6. **Aussehen des Nachtkrapp:** Im Netz keine eindeutige Abbildung gefunden (Wikipedia und Wikimedia sind aus dem Container nicht erreichbar), der Look ist eine eigene Zeichnung (Rabe mit Klingenfedern, Sack).

## Technik
11. Länge: „1 Minute“ als 60 bis 61 s geplant, die Vollvideos sind **69,9 s (Nachtkrapp)** und **68,2 s (Chupacabra), jeweils nach der zweiten Absprache,** lang, weil die Stimme etwas länger braucht. Strikt 60 s ginge nur mit kürzeren Sätzen.
12. **Rückmeldung zu Ton und Bewegung:** Claude kann beides nicht hören oder sehen, nur messen (−16 LUFS, Spitzen, Stille, Pegel je Abschnitt). Ob die Heldenmusik hinter dem Grusel, Yusufs tiefere Stimme („Ach“ für „Akh“), die Musik bei „Chupacabra“ und die Vibration (Standard 0,325) passen, kann nur der Nutzer sagen.
13. **Folge 3:** Das Chupacabra-Video teasert La Llorona (Weinende am Fluss) an. Nicht beauftragt, nur bauen, wenn der Nutzer es will.
14. **Dateigröße:** Beide mp4 sind etwa 50 bis 60 MB (GitHub warnt ab 50 MB, harte Grenze 100 MB). Für Buffer wird der öffentliche Raw-Link benutzt; bei noch größeren Videos wäre ein anderer Weg nötig.
