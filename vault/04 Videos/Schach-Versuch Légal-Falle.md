---
tags: [video, schach, entwurf]
status: Drehbuch-Entwurf, wartet auf Freigabe (nichts gebaut)
updated: 2026-12-13
---
# Schach-Versuch: die Légal-Falle (kleiner Test, ohne Stimme)

**Auftrag des Nutzers (2026-12-13):** „Mach mir bitte ein Video zu einem Schachmove, was man bei Schach in einer gewissen Situation machen sollte. Ohne Stimme erstmal.“ („ein kleiner Versuch“). Ablauf wie immer ([[Arbeitsablauf]]): erst Drehbuch ([[Story Loop]]), dann Bau erst nach Freigabe. Ohne Stimme heißt: Untertitel, Soundeffekte und Musik, ElevenLabs erst auf Wunsch.

## Die Stellung (mit der Bibliothek python-chess geprüft)
Zugfolge: 1. e4 e5 2. Sf3 d6 3. Lc4 Lg4 4. Sc3 g6? (Weiß am Zug), FEN `rn1qkbnr/ppp2p1p/3p2p1/4p3/2B1P1b1/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 0 5`.
- **5. Sxe5!** (der Springer fällt über den gefesselten Springer hinweg; die Dame auf d1 wird vom Läufer g4 angegriffen).
- **5 … Lxd1?** (der Köder) **6. Lxf7+ Ke7** (**einziger** legaler Zug, geprüft) **7. Sd5 matt.**
- Lehnt Schwarz ab, **5 … dxe5 6. Dxg4**: Weiß gewinnt einen Bauern (Springer gegen Bauer und Läufer). Die Falle funktioniert nur, wenn Schwarz auf die Dame hereinfällt; **sie ist also keine Garantie, sondern eine Chance** (im Video so sagen, nichts als sicher versprechen).
- Name „Légal-Falle“ oder „Légal-Matt“: wird auf einen französischen Spieler des 18. Jahrhunderts zurückgeführt; **vor einer Nennung im Video per Suche prüfen** (bisher nicht geprüft).

## Story-Loop-Gerüst
- **Stakes:** Der Gegner hat deinen Springer gefesselt und will deine Dame.
- **Big Question:** Warum lässt Weiß seine Dame einfach stehen?
- **Gepflanztes Detail:** die Diagonale des Läufers c4 auf f7 und das Feld d5 für den Springer.
- **Head Fake:** Erwartung A: Weiß verliert die Dame. Wirklichkeit B: Weiß setzt mit zwei Leichtfiguren matt.
- **Re-Hook:** Und wenn er die Dame nicht nimmt?
- **Lehre (Zuschauer-Nutzen):** Bevor du die Dame rettest, zähle alle Schachgebote.

## Szenen (etwa 55 s, 11 Szenen, ohne Stimme)
| Nr | Zeit (s) | Schritt | Bild | Text (Untertitel) | Ton |
|---|---|---|---|---|---|
| 1 | 0–4 | Stakes | Schachbrett im dunklen Raum, eine Lampe, Mondlicht; der schwarze Läufer rutscht auf g4, der weiße Springer f3 ist gefesselt | „Dein Gegner fesselt deinen *Springer.* Er will deine *Dame.*“ | Drone, Herzschlag, Holz-Klack |
| 2 | 4–9 | Big Question | Stellung nach 4 … g6, Weiß am Zug, die Dame auf d1 glimmt rot | „Fast jeder rettet jetzt die *Dame.* Doch es gibt einen Zug, der sie *opfert.*“ | Spannung steigt |
| 3 | 9–15 | Pflanzen | rote Linie vom Läufer c4 zu f7, Pfeil Sc3 nach d5 | „Merk dir diese *Diagonale.* Und dieses Feld: *d5.*“ | zwei Klack-Töne |
| 4 | 15–21 | Der Zug | 5. Sxe5: der Springer schlägt den Bauern, Bauer fällt | „Weiß spielt: *Springer schlägt e5.*“ | Klack, tiefer Schlag |
| 5 | 21–26 | Köder (A) | Lxd1: der schwarze Läufer nimmt die weiße Dame, sie kippt um | „Er nimmt die *Dame.* Du hast sie *verloren.*“ | Fallbeil, Stille |
| 6 | 26–27 | **Bruch** | Schwarz, 0,6 s völlige Stille | – | Stille |
| 7 | 27–33 | Schach | 6. Lxf7+ mit Strahlen, Ke7 als einziger Zug | „Läufer schlägt f7. *Schach.* Der König hat nur *ein* Feld.“ | Stinger |
| 8 | 33–38 | Matt | 7. Sd5#, Strahlen, Brett friert ein | „Springer nach d5. *Schachmatt.*“ | Boom, Heldenmusik (`epic`) |
| 9 | 38–44 | Lehre | Matt-Bild mit drei Figuren, keine Dame | „Drei Figuren. Keine *Dame.* Zähle erst alle *Schachgebote.*“ | warm |
| 10 | 44–50 | Re-Hook | zurück zur Stellung, der Läufer g4 zögert | „Und wenn er die Dame *nicht* nimmt?“ | dunkel, Herzschlag |
| 11 | 50–54 | Abspann | Schwarz, zwei Augen | „Folge mir für *Teil zwei.*“ | – |

## Bau (nach Freigabe)
Alles als SVG im Studio (kein fal.ai, keine Bildkosten): Brett in Schrägsicht, flache Figuren, Zug als Gleiten, Schlagen mit Staub und Strahlen; gleicher dunkler Comic-Look wie die Yusuf-Videos ([[Yusuf-Stil Nachtkrapp]]), neue Effekte `Holz-Klack` und `Fallbeil`. Vorschau der ersten 10 s, dann das ganze Video, ohne Stimme.

## Offen
Freigabe des Drehbuchs, Länge (etwa 55 s statt 60 bis 70 s), Kanal, Spielfarbe (Weiß), Stilfrage (dunkler Comic wie Yusuf oder heller Lehrstil).
