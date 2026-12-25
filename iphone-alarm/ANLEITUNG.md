# iPhone-Alarm für eBay

Das Programm sucht auf eBay.de alle paar Minuten nach neuen iPhones mit
Sofort-Kaufen, liest den Zustand aus Titel und Beschreibung und vergleicht mit
den Ankaufspreisen von Clevertronic. Bleiben mindestens 50 € Gewinn, kommt eine
Nachricht aufs Handy. Gekauft wird nichts, das machst du selbst.

Es läuft auf deinem Computer, solange er an ist und das Fenster offen bleibt.

## Einrichten

1. **Python installieren:** <https://www.python.org/downloads/>
2. **eBay-Zugang holen:** Auf <https://developer.ebay.com> registrieren und unter
   „Application Keys“ einen Schlüsselsatz für **Production** anlegen. eBay
   verlangt vorher eine Angabe zur „Marketplace Account Deletion“. Dieses
   Programm speichert keine eBay-Daten auf der Festplatte, dafür gibt es dort die
   Auswahl „Not persisting eBay data“. Ob eBay das annimmt, entscheidet eBay.
3. **App „ntfy“** auf dem Handy installieren (App Store oder Google Play).
4. **Starten:** Auf dem Mac `start.command` doppelklicken, unter Windows
   `start.bat`. Beim ersten Mal fragt das Programm nach App ID und Cert ID und
   zeigt dir das Thema für die ntfy-App an.
5. **Preise prüfen:** In `preise.csv` steht pro Modell und Speicher eine Zeile
   (siehe unten).
6. **Noch einmal starten.** Ab jetzt läuft der Alarm.

**Mac:** Blockiert macOS die Datei beim ersten Öffnen, erlaube sie unter
Systemeinstellungen > Datenschutz & Sicherheit mit „Dennoch öffnen“. Meldet das
Programm einen Fehler mit „CERTIFICATE_VERIFY_FAILED“, öffne im Ordner
Programme > Python einmal „Install Certificates.command“. Das MacBook muss
aufgeklappt bleiben, zugeklappt schläft es ein.

## Preisliste

Clevertronic lässt automatische Abrufe nicht durch (Sicherheitsabfrage auf der
Seite). Die Preise musst du deshalb selbst von
<https://www.clevertronic.de/verkaufen/handy-verkaufen/apple> übernehmen. Die
Spalten heißen wie die Zustände dort:

| Spalte | Zustand bei Clevertronic |
|---|---|
| `neu` | Neu: originalversiegelt in Originalverpackung |
| `wie_neu` | Wie neu: keine Gebrauchsspuren |
| `sehr_gut` | Sehr gut: Display höchstens minimale Spuren, Rahmen und Rückseite vereinzelt Kratzer |
| `gut` | Gut: sichtbare Gebrauchsspuren |
| `gebraucht` | Gebraucht: deutliche Spuren wie Kratzer oder Dellen |
| `defekt` | der niedrigere Preis aus „Beschädigt“ und „Nein – Einschränkungen vorhanden oder Akku unter 81 %“ |

- „Gebraucht“ lag im Dezember 2026 bei allen 15 geprüften Geräten bei 80 % von „Gut“.
- Ist `defekt` leer, meldet das Programm keine defekten Geräte.
- Leere Spalten sind erlaubt. Dann zählt der nächst schlechtere Preis.
- Änderungen gelten sofort, das Programm muss nicht neu starten.
- Nach 7 Tagen erinnert dich das Programm daran, die Preise aufzufrischen.

## So wird der Zustand bestimmt

- Es zählt immer die schlechteste Angabe. „Sehr guter Zustand, Rahmen hat
  Dellen“ gilt als `gebraucht`.
- `neu` gilt nur, wenn der Verkäufer „versiegelt“ oder „ungeöffnet“ schreibt.
- Akku unter 81 %, Risse oder Funktionsfehler gelten als `defekt`.
- Steht nichts zum Zustand da, rechnet das Programm mit `gut`.
- Geräte mit iCloud-Sperre, Auktionen, Hüllen und leere Kartons fallen raus.

Das Programm liest nur Text, keine Fotos. Schau dir vor dem Kauf die Bilder an
und tippe in der Nachricht auf „Clevertronic-Preis“, um den aktuellen Preis zu
prüfen.

## Regeln bei Clevertronic

- Der Preis gilt 7 Tage, und das Gerät muss in dieser Zeit ankommen. Starte den
  Verkauf also erst, wenn du das iPhone in der Hand hast.
- Mehr als zwei Geräte vom selben Typ in 14 Tagen darf Clevertronic ablehnen oder
  schlechter bezahlen. Für Firmen gibt es <https://www.clevertronic.de/b2b>.
- Bewertet Clevertronic den Zustand schlechter, kommt ein neues Angebot. Ohne
  Antwort gilt es nach 14 Tagen als angenommen.

Stand Dezember 2026, ohne Gewähr. Es gelten die AGB: <https://www.clevertronic.de/agb>

## Gut zu wissen

- Gewinngrenze und Suchabstand stehen in `einstellungen.ini`.
- `geheim.json` (Schlüssel) und `preise.csv` bleiben auf deinem Rechner und
  werden nicht auf GitHub hochgeladen. Gib sie nicht weiter.
- `python ebay_alarm.py einmal` sucht einmal und zeigt Treffer nur an.
- `python ebay_alarm.py pushtest` schickt eine Test-Nachricht.
