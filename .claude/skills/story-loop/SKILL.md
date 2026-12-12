---
name: story-loop
description: Dramaturgie für TikTok-Kurzvideos nach dem Story Loop in vier Schritten (Stakes, Big Question, Head Fake, Re-Hook). Schreibt ein Drehbuch-Gerüst oder prüft ein vorhandenes Drehbuch auf Spannung. Benutzen, wenn ein neues Video geplant, ein Drehbuch geschrieben oder ein Skript verbessert wird (zum Beispiel das Yusuf-Monstervideo), und zwar bevor Bilder oder Stimme erzeugt werden.
argument-hint: "[Idee, Drehbuch-Text oder Pfad zu einer Skript-Datei]"
---

# Story Loop: Spannung in vier Schritten

**1 Stakes → 2 Big Question → 3 Head Fake → 4 Re-Hook.** Ein Video ist eine Schleife: Der Zuschauer will wissen, wie sie ausgeht, wird einmal überrascht, und bekommt sofort die nächste Frage.

Herkunft und Grenzen:
- Die Methode stammt aus einem TikTok-Erklärvideo (Bildschirmaufnahme des Nutzers, 2026-12-12). Dessen eigener Skill lag nicht vor. Diese Datei ist eine **eigene Fassung** nach dem dort erklärten Ablauf, ergänzt um die Abschnitte für unser Studio.
- Die Wirkung ist eine **Arbeitshypothese**. Die im Video genannte Studie (Fiorillo, Tobler & Schultz, Science 2003) misst Dopamin-Nervenzellen, keine Zuschauer. „Unmöglich wegzuwischen“ ist die Behauptung des Video-Erstellers. Nach dem Posten an echten Zahlen prüfen (Wiedergabedauer in Prozent, Anteil, der nach 3 Sekunden noch schaut).
- Fremde Videos nie kopieren, nur Muster ableiten (Regel aus `CLAUDE.md`).

## Vorgehen

1. Eingabe lesen. Eine **Idee** → Modus A (Gerüst schreiben). Ein **Drehbuch oder eine Datei** → Modus B (prüfen, Verbesserungen vorschlagen, nicht ungefragt umschreiben).
2. **Keine Bilder (fal.ai) und keine Stimme (ElevenLabs) erzeugen.** Erst das Drehbuch, dann die Freigabe des Nutzers, dann eine Probe. Seine Credits sind knapp.
3. Fehlen Angaben (Länge, Sprache, Figur), die Standardwerte aus `CLAUDE.md` nehmen (Deutsch zuerst, 60 bis 70 Sekunden) und als Annahme nennen, statt zu fragen.
4. Auf Deutsch antworten, mit Tabelle und kurzem Befund.

## Die vier Schritte

**1. Stakes (Einsatz).** Der Zuschauer muss sich in den ersten Sekunden kümmern. Drei Dinge gehören dazu: ① eine Figur, der man die Daumen drückt, ② etwas steht auf dem Spiel, ③ Dringlichkeit (Frist, Gefahr kommt näher). Es muss nicht um Leben und Tod gehen, aber für den Zuschauer persönlich relevant sein.
*Prüffrage:* Weiß ein Fremder nach 3 Sekunden, wer da ist, was auf dem Spiel steht und warum jetzt? Fehler: Erklärung vor dem Einsatz, Figur ohne Gefahr, Einsatz erst nach Sekunde 10.

**2. Big Question (große Frage).** Gerade genug Kontext, damit **eine** klare Frage entsteht, die erst am Ende beantwortet wird. In diesem Schritt auch ein Detail pflanzen, das später zurückkommt („Merk dir diese Karte“).
*Prüffrage:* Lässt sich die Frage in einem Satz sagen („Schafft Yusuf es nach Hause?“)? Steht sie bis etwa Sekunde 10 im Raum? Bleibt sie bis zur Auflösung offen? Fehler: mehrere Fragen gleichzeitig, Frage zu früh beantwortet.

**3. Head Fake (Finte).** Stakes und Frage lenken den Zuschauer zu Erwartung **A**. Dann kippt die Geschichte nach **B**. Der Kontrast macht es schwer wegzuschauen.
*Prüffrage:* Glaubt der Zuschauer A wirklich (sonst keine Überraschung)? Ist B fair, also durch ein gepflanztes Detail vorbereitet? Wechseln Bild **und** Ton mit, nicht nur der Text? Fehler: vorhersehbare Wendung, Wendung aus dem Nichts, Wechsel verpufft, weil Bild und Sound gleich bleiben.

**4. Re-Hook.** Direkt nach der Auflösung (innerhalb von 1 bis 2 Sekunden) eine **neue Frage** öffnen, bevor der Zuschauer abspringt. Das Casino teilt die nächste Hand sofort aus. Das Re-Hook ist der Einsatz der nächsten Schleife. Varianten: ① neue Bedrohung oder Frage im letzten Bild, ② Schluss-Bild, das den Anfang neu deutet und zum Zurückspulen einlädt, ③ Teaser auf die nächste Folge (Serie).
*Prüffrage:* Bleibt am Ende etwas offen, das man nur mit dem nächsten Video oder durch erneutes Ansehen klärt? Die Aufforderung zum Folgen kommt **nach** dem Re-Hook, nicht statt seiner.

**Verschachtelte Schleifen.** Eine gute Geschichte hat eine Schleife von Anfang bis Ende, eine große mehrere. Die große Frage trägt das ganze Video, dazu kommt etwa alle 10 bis 15 Sekunden eine kleine („Was ist in der Hecke?“), die sich öffnet und schließt, bevor die nächste beginnt. Jede Szene endet mit einer Mini-Frage oder einem Mini-Re-Hook.

## Zeitgerüst für 60 bis 70 Sekunden

| Zeit | Schritt | Was passiert |
|---|---|---|
| 0–3 s | Stakes (Hook) | Figur, Gefahr und Dringlichkeit schon im ersten Bild und im ersten Satz |
| 3–12 s | Big Question | Kontext, die eine Frage steht im Raum, ein Detail wird gepflanzt |
| 12–38 s | Aufbau | Steigerung in Mini-Schleifen, die Gefahr rückt näher |
| ≈ 38–42 s | Head Fake | Bruch in Bild, Ton und Stimmung |
| 42–58 s | Auflösung | B wird gezeigt, die große Frage ist beantwortet, Pointe |
| 58–63 s | Re-Hook | neue Frage, neuer Einsatz |
| 63–70 s | Abspann | Aufforderung zum Folgen, Kanalname nach den Regeln in `CLAUDE.md` |

Der Bruch bei etwa Sekunde 40 passt zum Wunsch des Nutzers für das Yusuf-Video. Textmenge mit Stimme: Sekunden × 2,6 Wörter (ElevenLabs-Tempo laut `CLAUDE.md`), also 65 s ≈ 170 Wörter. Nur mit Untertiteln: Zeilen von höchstens 2 Wörtern pro Sekunde, jede 2,5 bis 4 Sekunden lang.

## Modus A: Gerüst schreiben

Ausgabe in dieser Reihenfolge:
1. Vier Zeilen: **Stakes** (Figur, Einsatz, Dringlichkeit), **Big Question** (ein Satz), **Head Fake** (Erwartung A → Wirklichkeit B), **Re-Hook** (neue Frage).
2. Szenentabelle: Nr | Zeit | Schritt | Bild | Text (DE, EN) | Ton | offene Frage am Szenenende.
3. Das gepflanzte Detail und wo es zurückkommt.
4. Annahmen und offene Punkte (kurz).

Bei Faktenvideos gilt zusätzlich: Fakten hedgen, nichts erfinden, Quelle nennen.

## Modus B: Prüfbericht

Tabelle: Schritt | Fundstelle (Sekunde oder Szene) | erfüllt (ja, teils, nein) | Verbesserung. Danach die **drei wichtigsten Änderungen** in Reihenfolge und ein Gesamturteil in ein bis zwei Sätzen. Typische Lücken:
- Einsatz fehlt oder kommt nach Sekunde 3
- mehr als eine große Frage, der Zuschauer weiß nicht, worauf er wartet
- Frage zu früh beantwortet
- Wendung vorhersehbar, unfair oder nur im Text
- kein Re-Hook, das Video endet mit Pointe und Abspann
- mehr als 15 Sekunden ohne offene Frage

## Im Studio umsetzen

Vorlage: `tiktok/studio/videos/yusuf_toon.js`, Zeichenhelfer in `tiktok/studio/styles/toon.js`, Technik in `CLAUDE.md`.
- Zeiten der Schritte → `at` der Shots in `histVideo` und `capT` der Untertitel.
- Schlüsselwort im Untertitel in `*…*` (rot im Stil `toon`): immer das Wort, das Einsatz oder Frage trägt („gejagt“).
- **Head Fake:** kurz vor dem Bruch den Ton wegnehmen (0,5 bis 0,9 s Stille wie beim Wolf), dann `stinger` oder `boom`, `shake`, ein Schlagbild per `fx` (Negativ-Frame, Blitz) und Wechsel der Palette (Marineblau → hell). Ab da kippt auch der Ton: Grillen und Drone raus, Effekte mit Humor rein.
- **Re-Hook:** letzte Einstellung vor dem Abspann mit neuer Bedrohung (rote Augen im Dunkeln per `over` oder `svg`), tiefer `stinger`, dann hart auf den Abspann schneiden.
- **Pflanzen und Zurückholen:** ein Requisit im Aufbau deutlich ins Bild setzen und in der Auflösung wieder benutzen.
- **Rhythmus:** neues Bild alle 3 bis 5 Sekunden, harte Wechsel auf Satz- oder Gedankenanfängen, dazwischen immer Bewegung (Zoom, Schwenk, Figuren). Untertitel in Blöcken von 2 bis 4 Wörtern.

## Beispiel: Yusuf und die Monster (Entwurf, nicht freigegeben)

- **Stakes:** Yusuf rennt nachts durch seine Straße, hinter ihm Monster mit roten Augen, sie sind schon in der Hecke. Auf dem Spiel steht, ob sie ihn kriegen.
- **Big Question:** Schafft Yusuf es nach Hause?
- **Gepflanztes Detail:** ein auffälliger Gegenstand im Aufbau (zum Beispiel Taschenlampe oder Fahrrad am Zaun), der in der Auflösung gebraucht wird.
- **Mini-Schleifen:** Straße (Augen in der Hecke) → Gasse (Schritte hinter ihm) → Dach (das große Monster zeigt sich).
- **Head Fake bei etwa 0:40:** Erwartung A: Yusuf wird gefangen. Wirklichkeit B: Das Setting wird hell, Yusuf bleibt stehen, und die Monster sehen dumm aus.
- **Re-Hook bei etwa 0:58:** Die Monster rufen jemanden, der noch viel größer ist, oder ein Schatten schiebt sich vor den Mond.

## Messwerte aus dem Tutorial-Video

Nur zur Orientierung. Es ist ein Erklärvideo, kein Geschichtenrhythmus. Gemessen mit ffmpeg (Szenenwechsel, Schwelle 0,22, ohne TikTok-Oberfläche) und Texterkennung der Untertitel (5 Bilder pro Sekunde), Genauigkeit etwa ±0,2 s.
- **Länge und Aufbau (118 s):** Hook 0–6 s (Versprechen und Name der Methode im ersten Satz), Warum 6–13, Überblick 13–19, Stakes 19–43, Big Question 43–59, Head Fake 59–82, Re-Hook 82–92, Schleifen und Fazit 92–100, Werbung für den Skill des Erstellers 100–117.
- **Es nutzt die eigene Methode:** Bei 17 s wird versprochen, dass Schritt drei am stärksten hakt. Bei 57 s heißt es „Merk dir diese Karte“, und bei 85 s kommt das Blackjack-Beispiel im Re-Hook zurück.
- **Tempo:** etwa 3,9 Wörter pro Sekunde (aus den Untertiteln gezählt, Näherungswert) und damit deutlich schneller als unsere 2,6.
- **Untertitel:** 2 bis 4 Wörter pro Block, das gesprochene Wort weiß hinterlegt, der Rest grau. Pro Schritt eine Titelkarte („STEP 4 – THE RE-HOOK“) und ein Maskottchen (orange Pixelfigur), das in den meisten Szenen vorkommt.
- **Bildwechsel:** 27 harte Wechsel in 118 s (im Schnitt alle 4,5 s). Die 16, die ich gegen die Untertitel geprüft habe, liegen alle auf einem Satz- oder Schrittanfang (zum Beispiel 19,3 s „Step one“, 42,5 s „Step two“, 59,1 s „Step three“, 81,9 s „Step four“). Dazwischen ständige Bewegung.

Quelle der Studie: Fiorillo CD, Tobler PN, Schultz W (2003): Discrete coding of reward probability and uncertainty by dopamine neurons. Science 299(5614):1898–1902, https://pubmed.ncbi.nlm.nih.gov/12649484/. Dass die anhaltende Aktivität bei einer Wahrscheinlichkeit von 0,5 am höchsten ist, steht in einem Kommentar in Nature Reviews Neuroscience, das Originaldiagramm habe ich nicht geprüft.
