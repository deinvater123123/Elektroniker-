---
tags: [regeln]
updated: 2026-12-13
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
- **Yusuf ist 20** (junger Mann, nicht Kind). Beim Bruch spricht er in **Ich-Form und Ego-Perspektive** (Hände im Bild).

## Ton
- **Bis Sekunde 40: sehr laute, finstere, eindringliche Musik** (eigene Filmmusik `dread`), danach ein deutlicher **Sound-Bruch** auf dem Höhepunkt der Spannung: erst Stille (39,4 bis 40,0 s), danach läuft `dread` leise weiter und dahinter kommt **heldenhaftere Musik** (`epic`, Wunsch des Nutzers 2026-12-13: „ein bisschen heldenhaftere Musik hinter der gruseligen Musik“) ([[Ton und Musik]]). Plattenkratzer, Funk-Beat und Boxglocke sind seit 2026-12-13 nicht mehr im Video.
- **Musik ohne ElevenLabs** (2026-12-12: „das schaffst du auch so“): eigene Synthese in `tiktok/studio/score.js`.
- **Lautstärke:** als letzter Schritt auf **−16 LUFS**, Spitze höchstens −1,5 dBFS (2026-12-11). Verhältnis Stimme zu Musik bleibt wie in `mix`.
- **Stimmen:** Erzähler = ElevenLabs-Stimme des Nutzers (Voice-ID in [[Stimmen mit ElevenLabs]]), zweite Stimme für Yusuf aus der Stimmenliste.

## Inhalt der Yusuf-Videos
- **NEUE REGEL zum Bruch (2026-12-13, ersetzt „Bruch ins Helle und Komische“ und „Yusuf lässt die Monster dumm aussehen“):** Der Nutzer: „Es soll nicht komisch bleiben, es soll trotzdem so noch die Story beibehalten. Aber Yusuf ist auf einmal ein Macher geworden und wird jetzt das Monster besiegen. Es soll kein kompletter Cut sein. Also, die Szene bleibt dieselbe. Das Licht wird minimal heller, ein bisschen heller, aber nicht viel. Und das Monster sieht auch immer noch gleich aus, wird aber nun von Yusuf fertig gemacht.“ Das heißt für jeden Bau:
  - Nach dem Bruch **nicht komisch**: keine albernen Monstergesichter, keine Gags als Grundton, die Geschichte bleibt ernst.
  - **Dieselbe Szene** wie davor (gleicher Ort, kein Wechsel in einen Boxring, keinen hellen Comic-Hintergrund).
  - **Licht nur minimal heller**, nicht viel (Mond und Laternen bleiben, keine neue grelle Palette).
  - **Das Monster bleibt gleich** (schwarz, rote Augen, gruselig) und wird von Yusuf **fertig gemacht**.
  - **Yusuf ist ein Macher geworden**: kein Angst mehr, er packt zu und gewinnt.
- **Bruch bei etwa Sekunde 40**, wenn die Spannung am höchsten ist; Yusufs Angst fällt komplett ab. Länge **1 Minute**. Am Ende ein **Re-Hook** (nächstes Monster), danach Aufforderung zum Folgen.
- **Wortlaut seit 2026-12-13** (Wunsch des Nutzers: „Die Grafik lässt du genauso, wie sie jetzt war … der Umschwung bei der 40. Sekunde macht ihn ernsthafter … Yusuf soll eine tiefere Stimme bekommen. Und macht das mit Haribo raus … Und ja, ich bin ein Akh und das ist ein Gundi. Das lässt du so drin.“): Yusuf sagt „Digga, der kann mir gar nichts. Ich box schon seit zwei Jahren. Ich hau den weg. Ich bin doch ein Akh und das ist ein Gundi.“ (Nachtkrapp). Chupacabra: dasselbe, nur **Yusuf ist Ringer** („Ich ring schon seit zwei Jahren“, „Das gibt einen Suplex!“). **Raus:** „Hart auf hart hol ich Haribo, mein Rücken“ (auch „Tim Gioh seinen Rücken“), Gummibärchen, Sandwich und, weil komisch und mit Szenenwechsel, auch der Grill. Der Chupacabra schwebt am Anfang **nicht in der Luft**, bei **jeder Nennung von „Chupacabra“** ganz leise, minimale, leicht mexikanische, trotzdem bedrohliche Musik (`MUSIC.mexdark`, [[Ton und Musik]]). **Die Grafik bleibt wie sie ist, so wird jedes Yusuf-Video von der Grafik her sein.** Yusufs Stimme: tiefer („Elias – Deep“, [[Stimmen mit ElevenLabs]]).
- **ZWEITE ABSPRACHE (2026-12-13, Nachtkrapp und danach Chupacabra):** Der Nutzer: „nenn ihn akh ahmed und er sagt ab sekunde 40, dieser dumme gundi, der weiß nicht dass ich remo bin, ich komm von zehn runden sparring mit tim gioh, ich hau den weg wie ne eins“; „mach es bitte bei beiden nichtmehr aus der ego perpektiv und auch mit einem er sie erzähler ab sekunde 40“; „mach aber nur das video mit dem nachtkrapp fertig“. Das heißt: Der Held heißt **Akh Ahmed** (Sprechtext „Ach Ahmed“); ab Sekunde 40 **keine Ego-Perspektive** mehr (dritte Person, Blick über die Schulter), dazu ein **Erzähler (er/sie)**; die neuen Zeilen stehen wörtlich im Video; zuerst wurde **nur der Nachtkrapp** umgebaut. **Dritte Absprache (2026-12-13, Wortlaut des Nutzers):** „Überarbeite genauso noch das Video jetzt mit dem Chupacabra auf dieselbe Weise bitte. Und Ahmed sagt, im Chupacabra wieder, dieser Hund, dieser Gundi. Was will der mir? Ich geb dem Suplex. Ich mach hundebraten aus dem“. Danach wurde auch der **Chupacabra** so umgebaut (Akh Ahmed, dritte Person, Erzähler ab 40 s, genau diese Zeilen; „Hundebraten“ nur als gesprochene Drohung, Grill und Sandwich bleiben gestrichen). „Remo“, „Tim Gioh“ und „Ich ring schon seit zwei Jahren“ stehen dort nicht, weil sie nicht diktiert wurden. Die frühere Regel „Beim Bruch Ich-Form und Ego-Perspektive“ ist damit für die Bildsicht ersetzt, Yusuf spricht weiter in der Ich-Form.

## Posten und Kanal
- **Nichts posten ohne Auftrag.** Stand 2026-12-16, jeweils auf ausdrückliche Anweisung: Teil 1 gepostet (2026-12-15), Teil 2 gesendet (2026-12-16 11:32), Teil 3 für 2026-12-17 09:30 geplant (Auftrag: „Poste Teil drei morgen um 9:30“).
- Der Kanal „Explanation by Me“ ist seit 2026-12-15 das Ahmed-Konto mit deutschen Videos ([[Konten und Monetarisierung]], [[Kanäle und Posting]]); die frühere Regel „bis zur Umbenennung nur englische Videos“ gilt nicht mehr.
- Für die Ahmed-Videos offen: Kanalname im Abspann ([[Offene Fragen]]). „POV“ steht in jeder Beschreibung.
- KI-Label in Buffer immer setzen, aber **keinen Satz „KI-generiert“ in die Beschreibung schreiben** (Wunsch des Nutzers 2026-12-16).
- Beschreibungen **kurz** halten und in der Ahmed-Reihe **„Tim Gioh“ nennen** (Wunsch des Nutzers 2026-12-16, „Mach bitte die Bio kürzer und der Name Tim Gioh muss fallen“, gedeutet als: der Name wird genannt). Den Namen des nächsten Monsters nicht verraten. Teil 2 ist so geändert (siehe [[Ahmed-Reihe]], Abschnitt „Gepostet“).
- Für Teil 2 hat der Nutzer danach den **Wortlaut selbst diktiert** (2026-12-16, 11:10): „Akh Ahmed, Tim Gioh und der Chupacabra🌵 #timgioh #horrorstories #airfryer“, ohne „POV:“ und ohne `#pov`. Das weicht von der POV-Regel ab; offen, ob sie künftig weiter gilt.

## Sicherheit
- **Schlüssel nie im Chat** und nie ins Repo. Der Nutzer hat früher fal.ai-Schlüssel in den Chat geschrieben; sie wurden nicht benutzt, gespeichert oder wiederholt ([[Zugänge und Schlüssel]]).
- Kein ElevenLabs-API-Schlüssel hinterlegt, **nicht erneut anfragen**; der Connector funktioniert ohne.
- Das Repository ist öffentlich: keine fremden Videos oder Bildschirmaufnahmen, keine Referenzbilder, keine persönlichen Daten (E-Mail, Name) committen oder an externe Dienste schicken.
- Fremde Plugins und Skills nicht ungeprüft installieren.

## Ablage
- **Alles Speicherwürdige kommt in den Vault** (2026-12-13), `CLAUDE.md` bleibt kurz und verweist hierher (schnellerer Zugriff, weniger Token für den Nutzer).
- **Nur die Yusuf-Geschichten bleiben im Vault** (2026-12-13, Auftrag des Nutzers: „lösch alles, was nicht mit den Yusuf-Geschichten zu tun hat“). Notizen zu Tiervideos, Traum-Stil, fal.ai, vidIQ und Plugin-Recherche wurden gelöscht.

## Stimmen, Musik und Chupacabra-Zeilen (2026-12-14)
- Die Stimmen der Ahmed-Videos sollen **rauer** sein. Akh Ahmed spricht mit Marek, der Erzähler wird ebenfalls ausgetauscht (Wahl offen).
- Ab dem Bruch bei etwa 40 s läuft in beiden Videos **dauerhaft eindringliche, coole Musik mit Ohrwurmpotenzial** (`MUSIC.anthem`).
- Chupacabra: Das Wort „Suplex“ wird nicht mehr gesprochen. Neue Zeilen: „Ich war zwei, drei Jahre in Dagestan. Ich putz mit dem den Boden. Dieser Scheißhund, dann frittier ich den.“

## Tim Gioh als Partner, Kampf statt Bruch, Monsterthemen (2026-12-14)
- Tim Gioh (G-I-O-H) ist in beiden Ahmed-Videos von Anfang an dabei („wie Batman und Robin“) und wird einmal beim Namen genannt. Auf beiden Covern sind Akh Ahmed und Tim Gioh.
- Ab 40 s kein komplettes Umkippen: es bleibt ernst, die Spannung bleibt, es ist ein Kampf, beide besiegen das Monster.
- Nachtkrapp-Video endet mit Teaser auf den Chupacabra. Chupacabra bekommt eine eigene eindringliche mexikanische Musik (auch beim Teaser), der Nachtkrapp eine eigene eindringliche, deutscher klingende Musik, die bei Nennung und Sichtung des Nachtkrapp läutet.

## Erzähler spricht im Plural (2026-12-14, gilt für alle Ahmed-Folgen)
„Hinter ihnen“, „Schaffen sie es?“, „Sie bogen …“: Der Erzähler spricht von Akh Ahmed und Tim Gioh **immer im Plural** (nie „er“, „ihm“, „hinter ihn“). In jedem Video sagt er außerdem **einmal** „Tim Gioh war nonchalant.“ (Kampfszene). Technik und Szenenstelle: [[Ahmed-Reihe]], Abschnitt „Änderung 2026-12-14 (später)“.

## Tuba-Gebläse unter der Musik (2026-12-14)
Der Nutzer wünscht unter der Musik beider Ahmed-Videos (Teil 1 Nachtkrapp, Teil 2 Chupacabra) ein **leichtes, tiefes, eindringliches Tuba-Gebläse**. Umgesetzt mit `MUSIC.tuba`, Details in [[Ahmed-Reihe]] und [[Ton und Musik]]. Ob es für künftige Folgen gilt, ist offen (Vorschlag: ja, bis er etwas anderes sagt).

## Das Monster wehrt sich nicht, Ahmed redet deutlich schneller (2026-12-14, gilt für alle künftigen Ahmed-Folgen)
Wunsch des Nutzers: „Mach immer so. Wenn dann Ahmed gegen den Nachtkrab kämpft oder auch gegen den Chupacabra, der Chupacabra wehrt sich nicht. Ahmed dominiert ihn einfach komplett und macht, dass Ahmed deutlich schneller redet danach und tu das so beibehalten, wie er redet, aber deutlich schneller.“
- Ab dem Bruch bei 40 s schlägt das Monster **nicht mehr zurück** (keine Kralle, kein Fellarm, kein Zappeln, Flattern oder Brüllen). Der Erzähler sagt: „Der Nachtkrapp wehrte sich nicht.“ bzw. „Der Chupacabra wehrte sich nicht.“ Akh Ahmed (und Tim) beherrschen den Kampf von Anfang an.
- Alle Zeilen von **Akh Ahmed** (Marek) sind schneller als vom Sprecher gesprochen, die Stimme und die Betonung bleiben (Tonhöhe unverändert). **Stand 2026-12-14 später: Faktor 1,2** (1,4 klang laut Nutzer robotisch, siehe unten). Tims Zeilen und der Erzähler bleiben im alten Tempo. Technik: [[Stimmen mit ElevenLabs]], Abschnitt „Akh Ahmed schneller“.
- Tim schlägt weiter mit zu und sagt „Ich hab deinen Rücken, Ahmed.“ Ob Tims Schläge ebenfalls raus sollen, ist nicht gesagt (Deutung: bleiben). Ablauf und Szenen: [[Ahmed-Reihe]].

## Ahmed antwortet Tim, Tuba lauter (2026-12-14, gilt für beide Videos)
Wunsch des Nutzers: „Und mach die Tuba lauter. Wenn Tim Gio sagt, ich hab deinen Rücken, Ahmed, sagt Ahmed: Lak Tim, du bist doch mein Rücken.“
- Nach Tims Zeile „Ich hab deinen Rücken, Ahmed.“ sagt **Akh Ahmed: „Lak Tim, du bist doch mein Rücken.“** (Szene 10b, beide Videos, Marek, im neuen Tempo 1,4-mal schneller, Untertitel „Lak Tim, du bist doch mein *Rücken.*“). Die Schreibweise „Lak“ stammt vom Nutzer.
- Die **Tuba** unter der Musik ist jetzt etwa 2,2-mal so laut (Pegelfaktor, `vol` 1,32 / 1,1 / 1,32 statt 0,6 / 0,5 / 0,6). Details: [[Ton und Musik]], [[Ahmed-Reihe]].

## Erzähler schweigt im Kampf, Tempo 1,2, Geigen zur Tuba (2026-12-14 später, gilt für alle künftigen Ahmed-Folgen)
Wunsch des Nutzers: „So wie du es jetzt beschleunigt hast, die Stimme hört sich kacke an. Das hört sich robotisch an, also mach es wieder etwas schneller. Außerdem, sobald Ahmed und der Nachtkrab kämpfen, sagt der Erzähler einfach nichts mehr über den Kampf, was passiert, sondern Ahmed redet nur. Nachdem der Kampf vorbei ist, erzählt der Erzähler ganz normal weiter, aber währenddessen nichts. Füge bitte zur Tuba außerdem noch in derselben Lautstärke ungefähr Geigen hinzu.“
- **Tempo:** Deutung „wieder etwas schneller“ = nur noch **etwas** schneller als das Original: Akh Ahmeds Zeilen laufen mit Faktor **1,2** statt 1,4 (aus den Original-Clips neu gestreckt). Ob das noch robotisch klingt, kann nur der Nutzer hören.
- **Erzähler im Kampf:** Ab dem Bruch bei 40 s bis zum Schlussschlag spricht **nur Ahmed** (und Tim mit seinen zwei Zeilen). Der Erzähler sagt in dieser Zeit nichts (weg: „Der Nachtkrapp/Chupacabra wehrte sich nicht.“, „Sie ballten die Fäuste.“). Nach dem Schlussschlag erzählt er normal weiter: „Zwei Fäuste. Dann war es still.“ (Nachtkrapp) bzw. „Ein Wurf. Dann war es still.“ (Chupacabra), dann **„Tim Gioh war nonchalant.“** (verschoben aus dem Kampf, die frühere Regel „einmal pro Video“ bleibt), danach Ahmeds „Zweihundert Meter. Geschafft.“ und der Teaser.
- **Geigen:** Zusätzlich zur Tuba spielen Geigen in etwa **derselben Lautstärke** (`MUSIC.violins`, `sfx_violins.js`), auf denselben Grundtönen. Details: [[Ton und Musik]], [[Ahmed-Reihe]].

## Airfryer-Ende im Chupacabra (2026-12-14, Entwurf, wartet auf Freigabe)
Wunsch des Nutzers: Im Chupacabra-Video kämpfen Akh Ahmed und Tim Gioh nicht gegen das Monster, Tim holt einen Airfryer heraus, sie packen den Chupacabra hinein, frittieren ihn und verteilen ihn an Obdachlose; der Erzähler sagt „Tim Gioh war mal wieder nonchalant.“ Bewusste komische Ausnahme **nur für den Chupacabra**, Szenen bis 40 s und der Nachtkrapp bleiben. Drehbuch in [[Yusuf und der Chupacabra]].
