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
4. **`start.bat` doppelklicken.** Beim ersten Mal fragt das Programm nach App ID
   und Cert ID und zeigt dir das Thema für die ntfy-App an.
   Auf Mac und Linux: `python3 ebay_alarm.py einrichten`
5. **Preise eintragen:** `preise.csv` öffnen und pro Modell und Speicher eine
   Zeile ausfüllen (siehe unten).
6. **`start.bat` noch einmal starten.** Ab jetzt läuft der Alarm.
   Auf Mac und Linux: `python3 ebay_alarm.py`

## Preisliste

Clevertronic sperrt Programme aus. Die Preise musst du deshalb selbst von
<https://www.clevertronic.de/verkaufen/handy-verkaufen/apple> übernehmen. Wähle
dort Modell und Speicher und klicke die Zustände einmal durch (Akku ab 81 %,
alles funktioniert):

| Spalte | Display bei Clevertronic | Gehäuse bei Clevertronic |
|---|---|---|
| `ohne_spuren` | Keine Schäden | keine Gebrauchsspuren |
| `minimale_spuren` | Einzelne minimale Schäden | Einzelne minimale Gebrauchsspuren |
| `spuerbare_spuren` | Einzelne spürbare Schäden | Viele minimale / einzelne spürbare Gebrauchsspuren |
| `viele_spuren` | Viele spürbare Kratzer | Viele spürbare Gebrauchsspuren |
| `defekt` | Preis für ein defektes Gerät | |

- Leere Spalten sind erlaubt. Dann zählt der nächst schlechtere Preis.
- Änderungen gelten sofort, das Programm muss nicht neu starten.
- Nach 7 Tagen erinnert dich das Programm daran, die Preise aufzufrischen.

## So wird der Zustand bestimmt

- Es zählt immer die schlechteste Angabe. „Sehr guter Zustand, Rahmen hat
  Dellen“ gilt als `viele_spuren`.
- Akku unter 81 %, Risse oder Funktionsfehler gelten als `defekt`.
- Steht nichts zum Zustand da, rechnet das Programm mit `spuerbare_spuren`.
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
