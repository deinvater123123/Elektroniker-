"""Tests: python -m unittest   (im Ordner iphone-alarm)"""
import json
import tempfile
import threading
import unittest
import urllib.parse
from decimal import Decimal as D
from http.server import BaseHTTPRequestHandler, HTTPServer
from pathlib import Path

import ebay_alarm as ea

EINST = ea.Einstellungen()
P14 = [ea.Preis("14 pro", 128, dict(zip(ea.STUFEN, map(D, (500, 400, 380, 350, 300, 150))))),
       ea.Preis("14 pro", 256, dict(zip(ea.STUFEN, map(D, (550, 450, 430, 400, 340, 170)))))]


def angebot(titel="Apple iPhone 14 Pro 128GB", preis="250.00", nr="1", **mehr):
    return {"itemId": f"v1|{nr}|0", "title": titel, "price": {"value": preis, "currency": "EUR"},
            "buyingOptions": ["FIXED_PRICE"], "conditionId": "3000",
            "itemLocation": {"country": "DE"},
            "shippingOptions": [{"shippingCost": {"value": "5.00", "currency": "EUR"}}],
            "seller": {"username": "geheimer-name", "feedbackScore": 120, "feedbackPercentage": "100.0"},
            "itemWebUrl": f"https://www.ebay.de/itm/{nr}", **mehr}


class Titel(unittest.TestCase):
    def test_modell(self):
        for titel, soll in {
            "Apple iPhone 14 Pro Max 256GB Space Black": "14 pro max",
            "iPhone 14 ProMax 1TB": "14 pro max",
            "iPhone14 128 GB blau": "14",
            "I Phone 13 mini": "13 mini",
            "Apple iPhone 14+ 128GB": "14 plus",
            "Apple iPhone 14 Plus": "14 plus",
            "iPhone 11 64 GB schwarz": "11",
            "iPhone 16e 128GB": "16e",
            "iPhone 16 eSIM 128GB": "16",
            "iPhone 16 e-SIM": "16",
            "iPhone XS Max 64GB": "xs max",
            "iPhone XR": "xr",
            "iPhone Air 256GB": "air",
            "Apple iPhone Duo 512GB": "duo",
            "iPhone 17 Air 256GB": "air",
            "Apple iPhone SE 2020 64GB": "se 2020",
            "Apple iPhone SE (3. Generation) 128GB": "se 2022",
            "Apple iPhone SE 64GB": "se",
            "iPhone 13 14 15 Auswahl": None,
            "iPhone 13/14": None,
            "Tausche iPhone 13 gegen iPhone 14": None,
            "Samsung Galaxy S23 128GB": None,
        }.items():
            with self.subTest(titel):
                self.assertEqual(ea.lies_modell(titel), soll)

    def test_speicher(self):
        for titel, soll in {
            "iPhone 14 Pro 128GB": {128}, "iPhone 11 64 GB": {64}, "iPhone 14 1TB": {1024},
            "iPhone 13 128 schwarz": {128}, "iPhone 13": set(), "iPhone 13 128/256 GB": {128, 256},
            "iPhone 15 Pro 8GB RAM 256GB": {256}, "iPhone 13 256 Zyklen": set(),
        }.items():
            with self.subTest(titel):
                self.assertEqual(ea.lies_speicher(titel), soll)


class Zustand(unittest.TestCase):
    def test_stufen(self):
        for text, soll in {
            "Das Handy ist wie neu.": "wie_neu",
            "Zustand neuwertig, keine Kratzer oder Dellen": "wie_neu",
            "Keine Kratzer, Risse oder Dellen vorhanden.": "sehr_gut",
            "Sehr guter Zustand": "sehr_gut",
            "Leichte Gebrauchsspuren am Rahmen, Display ohne Kratzer": "sehr_gut",
            "Wie neu, nur minimale Gebrauchsspuren": "sehr_gut",
            "Guter Zustand mit normalen Gebrauchsspuren": "gut",
            "Leichte Kratzer auf dem Display": "gut",
            "Eine kleine Macke am Rahmen": "gut",
            "Keine Kratzer auf dem Display, aber der Rahmen hat Kratzer": "gut",
            "Ohne OVP, Kratzer am Rahmen": "gut",
            "Starke Gebrauchsspuren": "gebraucht",
            "Viele tiefe Kratzer": "gebraucht",
            "Rahmen hat Dellen, sonst sehr guter Zustand": "gebraucht",
            "Display hat einen Riss": "defekt",
            "Face ID funktioniert leider nicht": "defekt",
            "Für Bastler": "defekt",
            "Sehr guter Zustand, Akku 78%": "defekt",
            "Voll funktionsfähig, kein Defekt, sehr guter Zustand": "sehr_gut",
            "Nicht defekt. Wie neu!": "wie_neu",
            "Akku wie neu, Gehäuse mit Kratzern": "gut",
            "Verkaufe mein iPhone": "gut",
        }.items():
            with self.subTest(text):
                self.assertEqual(ea.erkenne_zustand(text)[0], soll)

    def test_ebay_zustand_zaehlt_mit(self):
        for text, nr, soll in (
                ("iPhone 14", "1000", "wie_neu"), ("Neu und versiegelt", "1000", "neu"),
                ("Originalverschweißt", "", "neu"), ("ungeöffnet", "1000", "neu"),
                ("Neu, nicht mehr versiegelt", "1000", "wie_neu"), ("unversiegelt", "1000", "wie_neu"),
                ("war versiegelt, leichte Kratzer", "3000", "gut"),
                ("versiegelt", "3000", "wie_neu"), ("Display hat einen Riss", "1000", "defekt")):
            with self.subTest(text, nr=nr):
                self.assertEqual(ea.erkenne_zustand(text, nr)[0], soll)
        self.assertEqual(ea.erkenne_zustand("wie neu", "7000")[0], "defekt")

    def test_akku(self):
        for text, soll in {
            "Batteriekapazität: 87%": "Akku 87 %", "Akku 90 %": "Akku 90 %", "92% Akku": "Akku 92 %",
            "Maximale Kapazität liegt bei 100 %": "Akku 100 %",
        }.items():
            with self.subTest(text):
                self.assertIn(soll, ea.erkenne_zustand(text)[1])
        self.assertIn("Akkuzustand nicht angegeben", ea.erkenne_zustand("Wie neu")[2])

    def test_sperren(self):
        for text, soll in {
            "iCloud gesperrt": True, "mit iCloud-Sperre": True, "Aktivierungssperre aktiv": True,
            "Keine iCloud Sperre": False, "iCloud nicht gesperrt": False,
            "iCloud ist abgemeldet": False, "ohne Simlock und ohne iCloud-Sperre": False,
        }.items():
            with self.subTest(text):
                self.assertEqual(ea.ist_gesperrt(text), soll)
        self.assertIn("SIM-Lock erwähnt", ea.erkenne_zustand("Vodafone SIM-Lock")[2])
        self.assertNotIn("SIM-Lock erwähnt", ea.erkenne_zustand("Ohne Simlock")[2])

    def test_html(self):
        t = ea.html_zu_text("<style>.kratzer{}</style><p>Sehr guter Zustand</p><b>Akku&nbsp;88%</b>")
        self.assertNotIn("kratzer", t)
        self.assertEqual(ea.erkenne_zustand(t)[0], "sehr_gut")


class Bewertung(unittest.TestCase):
    def pruefe(self, item, text="Sehr guter Zustand, Akku 90%", **details):
        if ea.bester_gewinn(item, P14, EINST) is None:
            return None
        return ea.bewerte(item, {"description": text, **details}, P14, EINST)

    def test_treffer(self):
        t = self.pruefe(angebot())
        self.assertEqual((t.gesamt, t.ankauf, t.gewinn), (D(255), D(380), D(125)))

    def test_grenze_50_euro(self):
        self.assertEqual(self.pruefe(angebot(preis="325.00")).gewinn, D(50))
        self.assertIsNone(self.pruefe(angebot(preis="325.01")))

    def test_beschreibung_entscheidet(self):
        self.assertIsNone(self.pruefe(angebot(), "Display gesprungen"))
        self.assertIsNone(self.pruefe(angebot(), "iCloud gesperrt"))

    def test_speicher_aus_merkmalen(self):
        item = angebot("Apple iPhone 14 Pro")
        t = self.pruefe(item, localizedAspects=[{"name": "Speicherkapazität", "value": "256 GB"}])
        self.assertEqual(t.speicher, 256)
        t = self.pruefe(item)
        self.assertEqual(t.speicher, 128)  # unklar -> kleinster Preis
        self.assertTrue(any("Speicher unklar" in h for h in t.hinweise))

    def test_aussortiert(self):
        for name, item in {
            "anderes Modell": angebot("iPhone 14 128GB"),
            "anderer Speicher": angebot("iPhone 14 Pro 512GB"),
            "Hülle": angebot("Hülle für iPhone 14 Pro 128GB"),
            "Karton": angebot("iPhone 14 Pro 128GB nur OVP"),
            "Auktion": angebot(buyingOptions=["AUCTION"]),
            "Auswahl": angebot(itemGroupType="SELLER_DEFINED_VARIATIONS"),
            "Ausland": angebot(itemLocation={"country": "CN"}),
            "Dollar": angebot(price={"value": "100", "currency": "USD"}),
        }.items():
            with self.subTest(name):
                self.assertIsNone(self.pruefe(item))

    def test_warnungen(self):
        t = self.pruefe(angebot(preis="90", seller={"feedbackScore": 2}, shippingOptions=[]))
        self.assertIn("auffällig billig, Betrug möglich", t.hinweise)
        self.assertIn("Verkäufer hat unter 10 Bewertungen", t.hinweise)
        self.assertIn("Versandkosten unbekannt oder nur Abholung", t.hinweise)

    def test_push_nennt_keinen_verkaeufernamen(self):
        t = self.pruefe(angebot())
        self.assertNotIn("geheimer-name", ea._kopfzeile(t) + ea._text(t))


class Preisliste(unittest.TestCase):
    def lade(self, zeilen, kodierung="utf-8"):
        with tempfile.TemporaryDirectory() as d:
            p = Path(d) / "preise.csv"
            p.write_bytes(("modell;speicher;neu\n" + zeilen).encode(kodierung))
            return ea.lade_preise(p)

    def test_laden(self):
        a, b = self.lade("iPhone 14 Pro;128 GB;1.099,50 €;400;350;300;200;150\n"
                         "# Notiz ü\n13 mini;256;;200;;;\n", "cp1252")
        self.assertEqual((a.modell, a.speicher, a.fuer("neu")), ("14 pro", 128, D("1099.50")))
        self.assertEqual(b.fuer("neu"), D(200))  # nächst schlechtere Stufe
        self.assertIsNone(b.fuer("sehr_gut"))

    def test_fehler(self):
        for zeile, text in {
            "Galaxy S23;128;300": "nicht erkannt", "iPhone SE;64;50": "Jahr",
            "iPhone 14;;300": "Speicher", "iPhone 14;128;abc": "keine Zahl",
            "iPhone 14;128;": "mindestens ein Preis", "iPhone 14;128;100;300": "vertippt",
            "iPhone 14;128;300\niPhone 14;128GB;200": "steht schon", "": "noch keine Preise",
        }.items():
            with self.subTest(zeile), self.assertRaisesRegex(ea.Abbruch, text):
                self.lade(zeile + "\n")

    def test_mitgelieferte_dateien(self):
        with self.assertRaisesRegex(ea.Abbruch, "noch keine Preise"):
            ea.lade_preise(ea.PREISE_BEISPIEL)
        self.assertEqual(ea.lade_einstellungen(), ea.Einstellungen())


class FalschesEbay(BaseHTTPRequestHandler):
    """Ersetzt eBay und ntfy, damit der ganze Ablauf ohne Internet testbar ist."""
    def log_message(self, *a):
        pass

    def _antwort(self, code, inhalt):
        self.send_response(code)
        self.end_headers()
        self.wfile.write(json.dumps(inhalt).encode())

    def do_POST(self):
        s = self.server
        daten = self.rfile.read(int(self.headers["Content-Length"]))
        if self.path.endswith("/oauth2/token"):
            s.tokens += 1
            return self._antwort(s.token_code, {"access_token": f"t{s.tokens}", "expires_in": 7200})
        if s.push_kaputt:
            return self._antwort(500, {})
        s.pushes.append(json.loads(daten))
        self._antwort(200, {})

    def do_GET(self):
        s = self.server
        if s.code != 200:
            return self._antwort(s.code, {})
        if self.headers["Authorization"] != f"Bearer t{s.tokens}" or s.tokens < s.min_token:
            return self._antwort(401, {})
        url = urllib.parse.urlparse(self.path)
        if url.path.endswith("/search"):
            s.suchen.append(urllib.parse.parse_qs(url.query))
            return self._antwort(200, {"itemSummaries": s.items})
        s.details.append(urllib.parse.unquote(url.path.rsplit("/", 1)[1]))
        self._antwort(200, {"description": s.text})


class Ablauf(unittest.TestCase):
    def setUp(self):
        s = self.s = HTTPServer(("127.0.0.1", 0), FalschesEbay)
        s.items, s.pushes, s.suchen, s.details = [], [], [], []
        s.tokens, s.min_token, s.token_code, s.code, s.push_kaputt = 0, 0, 200, 200, False
        s.text = "<p>Sehr guter Zustand, Akku 90%</p>"
        threading.Thread(target=s.serve_forever, daemon=True).start()
        alt = ea.EBAY, ea.NTFY
        ea.EBAY = ea.NTFY = f"http://127.0.0.1:{s.server_port}"
        self.addCleanup(lambda: (setattr(ea, "EBAY", alt[0]), setattr(ea, "NTFY", alt[1]),
                                 s.shutdown(), s.server_close()))
        self.alarm = ea.Alarm(ea.Ebay("a", "b"), "thema", EINST)

    def test_neues_angebot_wird_einmal_gemeldet(self):
        self.assertEqual(self.alarm.runde(P14), 0)
        self.assertEqual(self.s.pushes, [])
        self.s.items = [angebot(), angebot("iPhone 14 Pro 128GB", "340.00", "2")]
        self.assertEqual(self.alarm.runde(P14), 1)
        push = self.s.pushes[0]
        self.assertEqual(push["title"], "iPhone 14 Pro 128 GB: Gewinn ca. 125 €")
        self.assertEqual(push["click"], "https://www.ebay.de/itm/1")
        self.assertEqual(push["actions"][1]["url"], ea.CLEVERTRONIC + "/iphone-14-pro")
        self.assertEqual(self.alarm.runde(P14), 0)
        self.assertEqual(len(self.s.pushes), 1)
        self.assertEqual(self.s.details.count("v1|1|0"), 1)  # Beschreibung nur einmal geladen
        self.s.items[0]["price"]["value"] = "230.00"
        self.assertEqual(self.alarm.runde(P14), 1)  # billiger geworden

    def test_suche_ist_richtig_gefiltert(self):
        self.alarm.runde(P14)
        q = self.s.suchen[0]
        self.assertEqual(q["filter"], ["price:[30..500],priceCurrency:EUR,buyingOptions:{FIXED_PRICE}"])
        self.assertEqual((q["sort"], q["q"]), (["newlyListed"], ["iPhone 14 Pro"]))

    def test_viele_treffer_werden_zusammengefasst(self):
        self.s.items = [angebot(nr=str(i)) for i in range(8)]
        self.alarm.runde(P14)
        self.assertEqual(len(self.s.pushes), 1)
        self.assertIn("8 lohnende Angebote", self.s.pushes[0]["title"])
        self.assertIn("3 weitere", self.s.pushes[0]["message"])
        self.assertLess(len(self.s.pushes[0]["message"].encode()), 4096)

    def test_push_fehler_wird_nachgeholt(self):
        self.alarm.runde(P14)
        self.s.items, self.s.push_kaputt = [angebot()], True
        self.alarm.runde(P14)
        self.s.push_kaputt = False
        self.alarm.runde(P14)
        self.assertEqual(len(self.s.pushes), 1)

    def test_abgelaufener_token(self):
        self.s.min_token = 2
        self.assertEqual(self.alarm.runde(P14), 0)
        self.assertEqual(self.s.tokens, 2)

    def test_fehler(self):
        for code, text in ((429, "Tageslimit"), (403, "freigegeben"), (500, "Fehler 500")):
            with self.subTest(code), self.assertRaisesRegex(ea.EbayFehler, text):
                self.s.code = code
                self.alarm.runde(P14)
        self.s.token_code = 401
        with self.assertRaisesRegex(ea.Abbruch, "lehnt die Schlüssel ab"):
            ea.Alarm(ea.Ebay("a", "b"), "x", EINST).runde(P14)

    def test_detail_limit(self):
        self.alarm.runde(P14)
        self.alarm._lade_details("v1|0|0")  # startet den Tageszähler
        self.s.details.clear()
        self.alarm._details = ea.DETAILS_PRO_TAG
        self.s.items = [angebot("iPhone 14 Pro 128GB wie neu")]
        self.alarm.runde(P14)
        self.assertEqual(self.s.details, [])
        self.assertIn("Beschreibung nicht geprüft", self.s.pushes[0]["message"])

    def test_tageslimit_reicht(self):
        for n in (1, 8, 9, 40):
            self.assertLessEqual(86400 / ea.wartezeit(EINST, n) * n, ea.SUCHEN_PRO_TAG)


if __name__ == "__main__":
    unittest.main()
