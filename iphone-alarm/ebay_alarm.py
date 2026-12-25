#!/usr/bin/env python3
"""iPhone-Alarm für eBay.de

Fragt die offizielle eBay-Schnittstelle (Browse API) nach neuen
Sofort-Kaufen-Angeboten ab, liest den Zustand aus Titel und Beschreibung und
vergleicht mit den Clevertronic-Ankaufspreisen aus preise.csv. Lohnt es sich,
kommt eine Push-Nachricht über ntfy. Gekauft wird nichts.

    python ebay_alarm.py einrichten   Schlüssel eintragen, Push testen
    python ebay_alarm.py              Alarm starten (läuft, bis man ihn schließt)
    python ebay_alarm.py einmal       einmal suchen und Treffer nur anzeigen
    python ebay_alarm.py pushtest     nur eine Test-Nachricht schicken

Es werden keine eBay-Daten auf der Festplatte gespeichert. Was schon gemeldet
wurde, merkt sich das Programm nur, solange es läuft.
"""
import base64
import configparser
import csv
import html
import io
import json
import math
import os
import re
import secrets
import shutil
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from dataclasses import dataclass, field
from datetime import datetime, timezone
from decimal import Decimal, InvalidOperation
from pathlib import Path

ORDNER = Path(__file__).resolve().parent
PREISE = ORDNER / "preise.csv"
PREISE_BEISPIEL = ORDNER / "preise.beispiel.csv"
EINSTELLUNGEN = ORDNER / "einstellungen.ini"
GEHEIM = ORDNER / "geheim.json"

EBAY = "https://api.ebay.com"
NTFY = "https://ntfy.sh"
KATEGORIE_HANDYS = "9355"  # "Handys & Smartphones" auf eBay.de
CLEVERTRONIC = "https://www.clevertronic.de/verkaufen/handy-verkaufen/apple"

# eBay erlaubt standardmäßig 5.000 Abfragen am Tag.
SUCHEN_PRO_TAG = 4000
DETAILS_PRO_TAG = 900
DETAILS_PRO_RUNDE = 30     # je Modell, die aussichtsreichsten zuerst
MAX_EINZELMELDUNGEN = 5    # mehr neue Treffer auf einmal -> eine Übersicht
PREISE_ALT_NACH = 7 * 86400  # Clevertronic garantiert Preise 7 Tage

# Die Stufen von Clevertronic, von gut nach schlecht. "defekt" steht für
# "Beschädigt" und für "Einschränkungen vorhanden oder Akku unter 81 %".
STUFEN = {
    "neu": "Neu",
    "wie_neu": "Wie neu",
    "sehr_gut": "Sehr gut",
    "gut": "Gut",
    "gebraucht": "Gebraucht",
    "defekt": "beschädigt oder defekt",
}
REIHENFOLGE = list(STUFEN)


class Abbruch(Exception):
    """Fehler, den der Nutzer beheben muss. Der Text wird direkt angezeigt."""


class EbayFehler(Exception):
    """Vorübergehender Fehler. Der Alarm versucht es später wieder."""

    def __init__(self, text, pause=0):
        super().__init__(text)
        self.pause = pause


# ---------------------------------------------------------------- Titel lesen

def _norm(text):
    t = text.lower().replace("+", " plus ")
    t = re.sub(r"[^\w%.€äöüß]+", " ", t)
    t = re.sub(r"\bi phone", "iphone", t)
    t = re.sub(r"\bpro ?max\b", "pro max", t)
    return re.sub(r"\s+", " ", t).strip()


_MODELL = re.compile(
    r"iphone ?(?:"
    r"(?P<nr>\d{1,2})(?!\d)(?! ?(?:gb|tb))(?P<art>[sc]\b| ?e\b(?! ?sim))?"
    r"|(?P<name>xs max|xs|xr|x|se|air|ultra|fold|duo)\b)"
    r"(?: ?(?P<zusatz>pro max|pro|plus|mini|air|max|ultra)\b)?")
_WEITERE_NR = re.compile(
    r" ?(?:und |oder )?(?:1\d|2\d|[5-9])\b(?! ?(?:gb|tb|%|mp|zoll|monate|€|euro|\.))")
_SE_JAHR = (
    ("2022", r"2022|\b3\.? ?(?:gen|te|rd)|dritte"),
    ("2020", r"2020|\b2\.? ?(?:gen|te|nd)|zweite"),
    ("2016", r"2016|\b1\.? ?(?:gen|te|st)|erste"),
)


def _modell_aus_treffer(m, rest):
    if m["nr"]:
        modell = m["nr"] + (m["art"] or "").strip()
    else:
        modell = m["name"]
    if m["zusatz"]:
        modell = "air" if m["zusatz"] == "air" else f"{modell} {m['zusatz']}"
    if modell == "se":
        for jahr, muster in _SE_JAHR:
            if re.search(muster, rest[:30]):
                return f"se {jahr}"
    return modell


def lies_modell(titel):
    """Modell als Kurzform ("14 pro max") oder None, wenn es nicht eindeutig ist."""
    t = _norm(titel)
    gefunden = []
    for m in _MODELL.finditer(t):
        rest = t[m.end():]
        if _WEITERE_NR.match(rest):
            return None  # "iPhone 13 14 15" - Zubehör oder Auswahl
        gefunden.append(_modell_aus_treffer(m, rest))
    if not gefunden or len(set(gefunden)) > 1:
        return None
    return gefunden[0]


def lies_speicher(titel):
    """Alle im Titel genannten Speichergrößen in GB."""
    t = _norm(titel)
    groessen = {int(g) for g in re.findall(
        r"(?<!\d)(16|32|64|128|256|512|1024|2048) ?(?:gb|go|g)\b(?! ?ram)", t)}
    groessen |= {int(g) for g in re.findall(
        r"(?<!\d)(128|256|512)\b(?! ?(?:gb|go|g|zyklen|ladezyklen|€|euro|%))", t)}
    groessen |= {int(g) * 1024 for g in re.findall(r"(?<![\d.])([1248]) ?tb\b", t)}
    return groessen


_ZUBEHOER = re.compile(
    r"\b(?:für|fuer|for|passend) (?:das |dein |apple )*iphone"
    r"|\bdummy|\battrappe|\breplica|\bnachbau|\bfake\b"
    r"|\bleer(?:e|er|es|karton|box|verpackung)\b|\bnur (?:die |der )?(?:ovp|verpackung|karton|box)\b"
    r"|\bbox only\b|\bohne (?:iphone|handy|gerät|smartphone)\b"
    r"|\bmainboard|\blogicboard|\bplatine\b|^suche\b|\bankauf\b")


# ------------------------------------------------------------- Zustand erkennen

def _satz(text):
    """Klein geschrieben, Komma und Satzende bleiben als eigene Zeichen stehen."""
    t = re.sub(r"(?<=\d)[.,](?=\d)", "", text.lower())
    t = re.sub(r"[.;!?:\n\r|•*()–/]+", " . ", t)
    t = t.replace(",", " , ").replace("-", " ")
    t = re.sub(r"[^\w%.,äöüß]+", " ", t)
    return re.sub(r"\s+", " ", t).strip()


def html_zu_text(inhalt):
    t = re.sub(r"(?is)<(script|style)\b.*?</\1\s*>", " ", inhalt[:200_000])
    t = re.sub(r"(?i)<(?:br|/p|/li|/div|/tr|/h\d)[^>]*>", "\n", t)
    return html.unescape(re.sub(r"<[^>]+>", " ", t))[:20_000]


_MANGEL = (r"(?:\w*kratzer\w*|\w*spuren|risse?|sprünge|dellen?|macken?|kerben?|abplatzer|schäden|schaden"
           r"|beschädigung\w*|beschädigt|mängel|defekt\w*|bruch|displaybruch|displayschaden|wasserschaden"
           r"|glasbruch|gesprungen|kaputt)")
_VERNEINT = r"\b(?:keine?[nmrs]?|keinerlei|ohne|weder|nicht|nie|null)\b (?:\w+ ){0,2}?"
_VERNEINTE_MAENGEL = re.compile(
    _VERNEINT + _MANGEL + r"\b(?: ?,? ?(?:oder |und |noch |bzw |sowie )?(?:\w+ )?" + _MANGEL + r"\b)*")

_GESPERRT = (r"(?:icloud (?!nicht )(?:\w+ )?(?:gesperrt|sperre|lock|locked)|icloudsperre|aktivierungssperre"
             r"|activation lock|mdm)\b")
_SIMLOCK = r"(?:sim ?lock|net ?lock)\b"
_GETAUSCHT = re.compile(
    r"\b(?:display|bildschirm|akku|batterie|rückseite|backcover)\w* (?:\w+ ){0,3}?"
    r"(?:getauscht|ausgetauscht|gewechselt|erneuert|ersetzt)|\bnicht original|\bdrittanbieter")
_AKKU = re.compile(
    r"\b(?:akku|batterie|battery|kapazität|bh)\w*(?: (?!\d)\w+| \.){0,4} (\d{2,3}) ?%"
    r"|(\d{2,3}) ?% (?:\w+ )?(?:akku|batterie|battery|kapazität)")

_KLEINE_DELLE = re.compile(
    r"\b(?:klein|winzig|leicht|minimal)\w* (?:dellen?|macken?|kerben?)\b")
_DEFEKT = re.compile(
    r"\b(?:defekt\w*|bastler\w*|kaputt\w*|displaybruch|displayschaden|wasserschaden|glasbruch"
    r"|ersatzteil\w*|gesprungen\w*|gebrochen\w*|risse?|sprung|broken|(?:geht|startet) nicht"
    r"|funktioniert (?:\w+ )?nicht)\b")
_VIELE = re.compile(
    r"\b(?:stark|deutlich|viele|zahlreich|tief|heftig|grob|groß)\w* (?:\w+ ){0,2}?"
    r"(?:\w*kratzer\w*|\w*spuren|abnutzung\w*)"
    r"|\bstark (?:genutzt|gebraucht|beansprucht|abgenutzt)"
    r"|\b(?:dellen?|macken?|kerben?|abplatzer|verkratzt|zerkratzt)\b")
_MINIMAL = re.compile(
    r"\b(?:leicht|minimal|gering)\w* (?:\w+ )?(?:gebrauchs|nutzungs|trage)?spuren\b"
    r"|\b(?:kaum|minimal\w*|fein\w*|mikro|winzig\w*) (?:sichtbare\w* )?(?:\w*kratzer\w*|\w*spuren)\b"
    r"|\b(?:mikro|haar)kratzer\w*"
    r"|\b(?:sehr gut|super|top|best|hervorragend)\w* (?:\w+ )?zustand|\bbestzustand"
    r"|\bzustand (?:ist )?(?:sehr gut|super|top)\b|\bsehr gut erhalten")
_SPUERBAR = re.compile(
    r"\b\w*kratzer\w*|\b\w+spuren\b|\bgut(?:er|em|en)? (?:\w+ )?zustand|\bzustand (?:ist )?gut\b"
    r"|\bgut erhalten")
_WIE_NEU = re.compile(
    r"(?<!akku )(?<!batterie )\bwie neu\b|\bneuwertig\w*|\bmakellos\w*|\btadellos\w*"
    r"|\bunbenutzt\w*")
_VERSIEGELT = re.compile(r"(?<!nicht )(?<!nicht mehr )\b(?:original)?(?:versiegelt|verschweißt)\w*|(?<!nicht )\bungeöffnet\w*")
_EBAY_ZUSTAND = {
    "1000": "wie_neu", "1500": "wie_neu", "1750": "wie_neu",
    "2000": "sehr_gut", "2010": "sehr_gut", "2020": "sehr_gut",
    "2030": "gut", "2500": "gut", "7000": "defekt"}


def ist_gesperrt(text):
    t = _satz(text)
    return re.search(r"\b" + _GESPERRT, re.sub(_VERNEINT + _GESPERRT, " ", t)) is not None


def erkenne_zustand(text, ebay_nr=""):
    """(Stufe, Textstellen, Hinweise). Es zählt immer die schlechteste Angabe."""
    t = _satz(text)
    stufen, stellen, hinweise = [], [], []
    versiegelt = _VERSIEGELT.search(t)
    if versiegelt:
        # "Neu" zahlt Clevertronic nur für originalversiegelte Geräte.
        stufen.append("neu" if ebay_nr in ("", "1000") else "wie_neu")
        stellen.append(versiegelt[0])
    elif ebay_nr == "1000":
        hinweise.append("als neu verkauft, aber nichts von versiegelt geschrieben")
    if ebay_nr in _EBAY_ZUSTAND and not (versiegelt and ebay_nr == "1000"):
        stufen.append(_EBAY_ZUSTAND[ebay_nr])

    akku = _AKKU.search(t)
    neuware = stufen in (["neu"], ["wie_neu"]) and ebay_nr == "1000"
    if akku and 1 <= int(akku[1] or akku[2]) <= 100:
        prozent = int(akku[1] or akku[2])
        stellen.append(f"Akku {prozent} %")
        if prozent < 81:  # kauft Clevertronic nur als teildefekt oder defekt
            stufen.append("defekt")
            hinweise.append("Akku unter 81 %")
    elif not neuware:
        hinweise.append("Akkuzustand nicht angegeben")
    if re.search(r"\b" + _SIMLOCK, re.sub(_VERNEINT + _SIMLOCK, " ", t)):
        hinweise.append("SIM-Lock erwähnt")
    if _GETAUSCHT.search(t):
        hinweise.append("Teile getauscht oder nicht original")

    verneint = _VERNEINTE_MAENGEL.search(t)
    if verneint:
        stellen.append(verneint[0].strip(" ,"))
        t = _VERNEINTE_MAENGEL.sub(" . ", t)
    if m := _WIE_NEU.search(t):
        stufen.append("wie_neu")
        stellen.append(m[0])
    t = _KLEINE_DELLE.sub("kratzer", t)
    for stufe, muster in (("defekt", _DEFEKT), ("gebraucht", _VIELE),
                          ("sehr_gut", _MINIMAL), ("gut", _SPUERBAR)):
        if m := muster.search(t):
            stufen.append(stufe)
            stellen.append(m[0])
            t = muster.sub(" . ", t)
    if not stufen and verneint:
        # Nur "keine Kratzer" reicht nicht für die beste Stufe.
        stufen = ["sehr_gut"]
    if not stufen:
        stufen = ["gut"]
        hinweise.append("Zustand nicht beschrieben, vorsichtig geschätzt")
    return max(stufen, key=REIHENFOLGE.index), stellen, hinweise


# ------------------------------------------------------------------ Preisliste

@dataclass(frozen=True)
class Preis:
    """Eine Zeile der Preisliste: was Clevertronic je Stufe zahlt."""
    modell: str
    speicher: int
    ankauf: dict

    def fuer(self, stufe):
        """Preis der Stufe. Fehlt er, gilt der nächst schlechtere (oder None)."""
        for s in REIHENFOLGE[REIHENFOLGE.index(stufe):]:
            if s in self.ankauf:
                return self.ankauf[s]
        return None


def zahl(text):
    t = re.sub(r"[€\s]|eur", "", text.lower())
    if "," in t:
        t = t.replace(".", "").replace(",", ".")
    elif re.fullmatch(r"\d{1,3}(\.\d{3})+", t):
        t = t.replace(".", "")
    wert = Decimal(t)
    if not wert.is_finite():
        raise InvalidOperation
    return wert


def euro(wert):
    s = f"{wert:,.2f}".replace(",", "#").replace(".", ",").replace("#", ".")
    return s.removesuffix(",00") + " €"


def modellname(modell):
    teile = [w if re.match(r"\d", w) else w.upper() if w in ("x", "xs", "xr", "se")
             else w.capitalize() for w in modell.split()]
    return "iPhone " + " ".join(teile)


def lade_preise(pfad=None):
    pfad = pfad or PREISE
    if not pfad.exists():
        raise Abbruch(f"{pfad.name} fehlt. Bitte zuerst 'einrichten' ausführen.")
    roh = pfad.read_bytes()
    try:
        text = roh.decode("utf-8-sig")
    except UnicodeDecodeError:
        text = roh.decode("cp1252", errors="replace")  # so speichert Excel oft
    trenner = ";" if ";" in text else ","
    preise, fehler, gesehen = [], [], {}
    for nr, zeile in enumerate(csv.reader(io.StringIO(text), delimiter=trenner), 1):
        zellen = [z.strip() for z in zeile] + [""] * (2 + len(STUFEN))
        if not any(zellen) or zellen[0].startswith("#") or zellen[0].lower() == "modell":
            continue
        name, speicher = zellen[:2]
        try:
            modell = lies_modell(name if "phone" in name.lower() else "iPhone " + name)
            if not modell:
                raise ValueError(f"Modell '{name}' nicht erkannt")
            if modell == "se":
                raise ValueError("beim iPhone SE bitte das Jahr angeben, z. B. 'iPhone SE 2022'")
            groessen = lies_speicher(speicher if re.search("[a-z]", speicher.lower())
                                     else speicher + " GB")
            if len(groessen) != 1:
                raise ValueError(f"Speicher '{speicher}' nicht erkannt")
            try:
                ankauf = {s: zahl(z) for s, z in zip(STUFEN, zellen[2:]) if z}
            except InvalidOperation:
                raise ValueError("ein Preis ist keine Zahl") from None
            werte = list(ankauf.values())
            if not werte or min(werte) <= 0:
                raise ValueError("mindestens ein Preis über 0 wird gebraucht")
            if werte != sorted(werte, reverse=True):
                raise ValueError("ein schlechterer Zustand ist teurer als ein besserer, vertippt?")
            schluessel = (modell, groessen.pop())
            if schluessel in gesehen:
                raise ValueError(f"steht schon in Zeile {gesehen[schluessel]}")
            gesehen[schluessel] = nr
            preise.append(Preis(*schluessel, ankauf))
        except ValueError as e:
            fehler.append(f"  Zeile {nr}: {e}")
    if fehler:
        raise Abbruch(f"Fehler in {pfad.name}:\n" + "\n".join(fehler))
    if not preise:
        raise Abbruch(f"In {pfad.name} stehen noch keine Preise. Zeilen mit # am Anfang zählen nicht.")
    return preise


# --------------------------------------------------------------- Einstellungen

@dataclass
class Einstellungen:
    intervall: int = 180
    mindestgewinn: Decimal = Decimal(50)
    nebenkosten: Decimal = Decimal(0)
    mindestpreis: Decimal = Decimal(30)
    land: str = "DE"


def lade_einstellungen(pfad=None):
    pfad = pfad or EINSTELLUNGEN
    ini = configparser.ConfigParser()
    try:
        if pfad.exists():
            ini.read_string(pfad.read_text(encoding="utf-8-sig"))
        a = ini["alarm"] if ini.has_section("alarm") else {}
        return Einstellungen(
            intervall=max(60, int(a.get("intervall_sekunden", "180"))),
            mindestgewinn=zahl(a.get("mindestgewinn", "50")),
            nebenkosten=zahl(a.get("nebenkosten", "0")),
            mindestpreis=zahl(a.get("mindestpreis", "30")),
            land=a.get("land", "DE").strip().upper())
    except (configparser.Error, ValueError, InvalidOperation) as e:
        raise Abbruch(f"Fehler in {pfad.name}: {e}") from None


def lade_geheim():
    try:
        g = json.loads(GEHEIM.read_text(encoding="utf-8"))
        return g["app_id"], g["cert_id"], g["ntfy_thema"]
    except FileNotFoundError:
        raise Abbruch("Noch nicht eingerichtet. Bitte zuerst 'einrichten' ausführen.") from None
    except (ValueError, KeyError, TypeError):
        raise Abbruch(f"{GEHEIM.name} ist beschädigt. Bitte 'einrichten' neu ausführen.") from None


# -------------------------------------------------------------- Angebot prüfen

@dataclass
class Treffer:
    id: str
    titel: str
    link: str
    modell: str
    speicher: int
    gesamt: Decimal
    versand: object  # Decimal oder None, wenn unbekannt
    stufe: str
    ankauf: Decimal
    gewinn: Decimal
    alter: str = ""
    stellen: list = field(default_factory=list)
    hinweise: list = field(default_factory=list)


def _alter(datum, jetzt=None):
    try:
        t = datetime.fromisoformat(datum.replace("Z", "+00:00"))
    except (AttributeError, ValueError):
        return ""
    minuten = max(0, int(((jetzt or datetime.now(timezone.utc)) - t).total_seconds() // 60))
    if minuten < 60:
        return f"seit {minuten} Min. online"
    if minuten < 48 * 60:
        return f"seit {minuten // 60} Std. online"
    return f"seit {minuten // 1440} Tagen online"


def _versand(item):
    kosten = [Decimal(o["shippingCost"]["value"]) for o in item.get("shippingOptions") or []
              if (o.get("shippingCost") or {}).get("currency") == "EUR"]
    return min(kosten) if kosten else None


def _titel(item):
    return "".join(c for c in str(item.get("title", "")) if c.isprintable())


def _gesamt(item):
    return Decimal(item["price"]["value"]) + (_versand(item) or 0)


def bester_gewinn(item, zeilen, einst):
    """Gewinn im besten Fall, nur nach Titel und Preis. None = uninteressant.

    Damit werden die Beschreibungen nur bei Angeboten geladen, die sich
    überhaupt lohnen können.
    """
    titel = _titel(item)
    if "FIXED_PRICE" not in (item.get("buyingOptions") or []):
        return None  # bei Auktionen sagt der aktuelle Preis nichts aus
    if item.get("itemGroupType"):
        return None  # Händlerangebot mit Auswahl, der Preis gilt für die billigste Variante
    if (item.get("price") or {}).get("currency") != "EUR":
        return None
    if einst.land and (item.get("itemLocation") or {}).get("country") != einst.land:
        return None
    if lies_modell(titel) != zeilen[0].modell or _ZUBEHOER.search(_norm(titel)):
        return None
    groessen = lies_speicher(titel)
    if len(groessen) == 1:
        zeilen = [p for p in zeilen if p.speicher in groessen]
    if not zeilen:
        return None
    gewinn = max(max(p.ankauf.values()) for p in zeilen) - _gesamt(item) - einst.nebenkosten
    return gewinn if gewinn >= einst.mindestgewinn else None


def bewerte(item, details, zeilen, einst):
    """Treffer oder None. details ist None, wenn die Beschreibung nicht geladen wurde."""
    titel, d = _titel(item), details or {}
    text = "\n".join([titel, d.get("conditionDescription") or "",
                      html_zu_text(d.get("description") or "")])
    if ist_gesperrt(text):
        return None
    merkmale = {str(a.get("name", "")).lower(): str(a.get("value", ""))
                for a in d.get("localizedAspects") or []}

    groessen = lies_speicher(titel) or lies_speicher(merkmale.get("speicherkapazität", ""))
    stufe, stellen, hinweise = erkenne_zustand(text, str(item.get("conditionId") or ""))
    if len(groessen) == 1:
        zeilen = [p for p in zeilen if p.speicher in groessen]
    else:
        hinweise.append("Speicher unklar, mit dem kleinsten Preis gerechnet")
    moeglich = [(p.fuer(stufe), p) for p in zeilen if p.fuer(stufe) is not None]
    if not moeglich:
        return None
    ankauf, zeile = min(moeglich, key=lambda x: x[0])
    versand, gesamt = _versand(item), _gesamt(item)
    gewinn = ankauf - gesamt - einst.nebenkosten
    if gewinn < einst.mindestgewinn:
        return None

    if details is None:
        hinweise.append("Beschreibung nicht geprüft")
    if versand is None:
        hinweise.append("Versandkosten unbekannt oder nur Abholung")
    if gesamt < ankauf / 2:
        hinweise.append("auffällig billig, Betrug möglich")
    extra = re.findall(r"\b(?:pro|max|plus|mini)\b", _norm(titel))
    laut_merkmal = lies_modell(merkmale.get("modell", ""))
    if any(w not in zeile.modell.split() for w in extra) or (
            laut_merkmal and laut_merkmal.split()[0] != "se" and laut_merkmal != zeile.modell):
        hinweise.append("Modell genau prüfen")
    verkaeufer = item.get("seller") or {}
    try:
        if int(verkaeufer.get("feedbackScore", 0)) < 10:
            hinweise.append("Verkäufer hat unter 10 Bewertungen")
        elif float(verkaeufer.get("feedbackPercentage", 100)) < 97:
            hinweise.append(f"nur {verkaeufer['feedbackPercentage']} % positive Bewertungen")
    except (TypeError, ValueError):
        pass
    return Treffer(id=str(item["itemId"]), titel=titel, link=str(item.get("itemWebUrl") or ""),
                   modell=zeile.modell, speicher=zeile.speicher, gesamt=gesamt, versand=versand,
                   stufe=stufe, ankauf=ankauf, gewinn=gewinn,
                   alter=_alter(item.get("itemCreationDate")), stellen=stellen, hinweise=hinweise)


# ------------------------------------------------------------------------ eBay

def _anfrage(url, daten=None, kopf=None):
    req = urllib.request.Request(url, data=daten, headers={
        "User-Agent": "iphone-alarm/1.0", "Accept": "application/json", **(kopf or {})})
    with urllib.request.urlopen(req, timeout=30) as antwort:
        return json.loads(antwort.read().decode("utf-8"))


class Ebay:
    def __init__(self, app_id, cert_id):
        self._zugang = base64.b64encode(f"{app_id}:{cert_id}".encode()).decode()
        self._token, self._gueltig_bis = "", 0.0

    def token(self):
        if time.time() < self._gueltig_bis:
            return self._token
        daten = urllib.parse.urlencode({
            "grant_type": "client_credentials",
            "scope": "https://api.ebay.com/oauth/api_scope"}).encode()
        try:
            a = _anfrage(EBAY + "/identity/v1/oauth2/token", daten, {
                "Authorization": "Basic " + self._zugang,
                "Content-Type": "application/x-www-form-urlencoded"})
        except urllib.error.HTTPError as e:
            if e.code in (400, 401):
                raise Abbruch("eBay lehnt die Schlüssel ab. Bitte App ID und Cert ID aus der "
                              "Spalte 'Production' prüfen und 'einrichten' neu ausführen. "
                              "Steht dort 'disabled', muss der Zugang erst freigeschaltet werden "
                              "(siehe ANLEITUNG.md).") from None
            raise EbayFehler(f"Anmeldung bei eBay: Fehler {e.code}") from None
        except (OSError, ValueError) as e:
            raise EbayFehler(f"eBay nicht erreichbar: {e}") from None
        self._token = a["access_token"]
        self._gueltig_bis = time.time() + int(a.get("expires_in", 7200)) - 120
        return self._token

    def _hole(self, pfad):
        for versuch in (1, 2):
            try:
                return _anfrage(EBAY + "/buy/browse/v1/" + pfad, kopf={
                    "Authorization": "Bearer " + self.token(),
                    "X-EBAY-C-MARKETPLACE-ID": "EBAY_DE",
                    "X-EBAY-C-ENDUSERCTX": "contextualLocation=country%3DDE"})
            except urllib.error.HTTPError as e:
                if e.code == 401 and versuch == 1:
                    self._gueltig_bis = 0.0  # Token abgelaufen, einmal neu holen
                    continue
                if e.code == 404:
                    return {}
                if e.code == 429:
                    raise EbayFehler("Tageslimit bei eBay erreicht", pause=1800) from None
                if e.code == 403:
                    raise EbayFehler("eBay verweigert die Suche (403). Vielleicht ist dein "
                                     "Entwicklerzugang noch nicht freigegeben") from None
                raise EbayFehler(f"eBay-Abfrage: Fehler {e.code}") from None
            except (OSError, ValueError) as e:
                raise EbayFehler(f"eBay nicht erreichbar: {e}") from None

    def suche(self, modell, von, bis):
        return self._hole("item_summary/search?" + urllib.parse.urlencode({
            "q": modellname(modell), "category_ids": KATEGORIE_HANDYS,
            "filter": f"price:[{von}..{bis}],priceCurrency:EUR,buyingOptions:{{FIXED_PRICE}}",
            "sort": "newlyListed", "limit": "200"})).get("itemSummaries") or []

    def details(self, angebot_id):
        """Beschreibung und Merkmale. Leer, wenn das Angebot schon weg ist."""
        return self._hole("item/" + urllib.parse.quote(angebot_id, safe=""))


# ------------------------------------------------------------------------ Push

def ankauf_link(modell):
    """Ankaufseite des Modells bei Clevertronic, sonst die iPhone-Übersicht."""
    if re.match(r"\d|x", modell):
        return f"{CLEVERTRONIC}/iphone-{modell.replace(' ', '-')}"
    return CLEVERTRONIC


def sende_push(thema, titel, text, links=(), wichtig=False):
    """True, wenn ntfy die Nachricht angenommen hat. links = [(Beschriftung, Adresse)]"""
    nachricht = {"topic": thema, "title": titel, "message": text,
                 "tags": ["iphone"], "priority": 5 if wichtig else 3}
    links = [(name, url) for name, url in links if url.startswith("https://")]
    if links:
        nachricht["click"] = links[0][1]
        nachricht["actions"] = [{"action": "view", "label": n, "url": u} for n, u in links]
    try:
        _anfrage(NTFY, json.dumps(nachricht).encode(), {"Content-Type": "application/json"})
        return True
    except (OSError, ValueError) as e:
        print(f"  Push nicht zugestellt: {e}")
        return False


def _kopfzeile(t):
    gb = f"{t.speicher // 1024} TB" if t.speicher >= 1024 else f"{t.speicher} GB"
    return f"{modellname(t.modell)} {gb}: Gewinn ca. {euro(t.gewinn)}"


def _text(t):
    versand = "" if t.versand is None else " inkl. Versand" if t.versand else ", Versand kostenlos"
    zeilen = [t.titel, f"Kaufen: {euro(t.gesamt)}{versand}",
              f"Clevertronic: {euro(t.ankauf)} ({STUFEN[t.stufe]})"]
    if t.stellen:
        zeilen.append("Verkäufer schreibt: " + "; ".join(t.stellen))
    if t.hinweise:
        zeilen.append("Achtung: " + "; ".join(t.hinweise))
    if t.alter:
        zeilen.append(t.alter)
    return "\n".join(zeilen)


# ----------------------------------------------------------------------- Alarm

class Alarm:
    def __init__(self, ebay, thema, einst, push=sende_push):
        self.ebay, self.thema, self.einst, self.push = ebay, thema, einst, push
        # Alles nur im Arbeitsspeicher: Angebots-ID -> Gesamtpreis bei der Prüfung
        self.gemeldet, self.verworfen = {}, {}
        self.bekannt = set()  # Modelle, deren erste Runde schon durch ist
        self._tag, self._details = None, 0

    def _erledigt(self, angebot_id, gesamt):
        """Schon geprüft und seitdem nicht mindestens 5 € billiger geworden."""
        alt = self.gemeldet.get(angebot_id, self.verworfen.get(angebot_id))
        return alt is not None and gesamt > alt - 5

    def _lade_details(self, angebot_id):
        heute = datetime.now(timezone.utc).date()
        if heute != self._tag:
            self._tag, self._details = heute, 0
        if self._details >= DETAILS_PRO_TAG:
            return None
        self._details += 1
        return self.ebay.details(angebot_id)

    def finde(self, preise, modell):
        """Neue lohnende Angebote für ein Modell, bestes zuerst."""
        zeilen = [p for p in preise if p.modell == modell]
        bis = (max(max(p.ankauf.values()) for p in zeilen)
               - self.einst.mindestgewinn - self.einst.nebenkosten)
        if bis < self.einst.mindestpreis:
            return []
        moeglich = []
        for item in self.ebay.suche(modell, self.einst.mindestpreis, bis):
            gewinn = bester_gewinn(item, zeilen, self.einst)
            if gewinn is not None and not self._erledigt(item["itemId"], _gesamt(item)):
                moeglich.append((gewinn, item))
        moeglich.sort(key=lambda x: x[0], reverse=True)
        neu = []
        for _, item in moeglich[:DETAILS_PRO_RUNDE]:
            details = self._lade_details(item["itemId"])
            treffer = bewerte(item, details, zeilen, self.einst) if details != {} else None
            if treffer:
                neu.append(treffer)
            else:
                self.verworfen[item["itemId"]] = _gesamt(item)
        return sorted(neu, key=lambda t: t.gewinn, reverse=True)

    def runde(self, preise):
        """Sucht alle Modelle einmal ab und meldet Neues. Anzahl neuer Treffer."""
        anzahl = 0
        for modell in sorted({p.modell for p in preise}):
            neu = self.finde(preise, modell)
            anzahl += len(neu)
            for t in neu:
                print(f"\n{_kopfzeile(t)}\n{_text(t)}\n{t.link}")
            if len(neu) > MAX_EINZELMELDUNGEN or (neu and modell not in self.bekannt):
                if not self._uebersicht(modell, neu):
                    continue  # nicht zugestellt -> nächste Runde noch einmal
                self.gemeldet.update((t.id, t.gesamt) for t in neu)
            else:
                for t in neu:
                    if self.push(self.thema, _kopfzeile(t), _text(t), [
                            ("Angebot öffnen", t.link),
                            ("Clevertronic-Preis", ankauf_link(t.modell))], True):
                        self.gemeldet[t.id] = t.gesamt
            self.bekannt.add(modell)
        return anzahl

    def _uebersicht(self, modell, neu):
        zeilen = [f"{_kopfzeile(t)}\n{t.link}" for t in neu[:MAX_EINZELMELDUNGEN]]
        if len(neu) > MAX_EINZELMELDUNGEN:
            zeilen.append(f"... und {len(neu) - MAX_EINZELMELDUNGEN} weitere")
        wort = "lohnendes Angebot" if len(neu) == 1 else "lohnende Angebote"
        return self.push(self.thema, f"{modellname(modell)}: {len(neu)} {wort}",
                         "\n\n".join(zeilen), [("Bestes Angebot öffnen", neu[0].link),
                                               ("Clevertronic-Preis", ankauf_link(modell))], True)


def wartezeit(einst, anzahl_modelle):
    return max(einst.intervall, math.ceil(86400 * anzahl_modelle / SUCHEN_PRO_TAG))


def starte():
    app_id, cert_id, thema = lade_geheim()
    einst, preise = lade_einstellungen(), lade_preise()
    alarm = Alarm(Ebay(app_id, cert_id), thema, einst)
    stand, fehler_in_folge, gewarnt, erinnert = PREISE.stat().st_mtime, 0, False, None
    modelle = {p.modell for p in preise}
    print(f"Alarm läuft. Modelle: {len(modelle)}, Suche alle {wartezeit(einst, len(modelle))} "
          "Sekunden. Beenden mit Strg+C.")
    while True:
        try:
            if PREISE.stat().st_mtime != stand:
                stand = PREISE.stat().st_mtime
                preise = lade_preise()
                alarm.verworfen.clear()  # mit neuen Preisen kann sich Altes lohnen
                print("\nPreisliste neu geladen.")
        except (Abbruch, OSError) as e:
            print(f"\nNeue Preisliste nicht übernommen, die alte gilt weiter.\n{e}")
        if time.time() - stand > PREISE_ALT_NACH and erinnert != stand:
            print("\nDie Clevertronic-Preise sind älter als 7 Tage.")
            if sende_push(thema, "Clevertronic-Preise prüfen",
                          "Deine Preisliste ist älter als 7 Tage. Bitte auffrischen.",
                          [("Clevertronic öffnen", CLEVERTRONIC)]):
                erinnert = stand
        pause = wartezeit(einst, len({p.modell for p in preise}))
        try:
            neu = alarm.runde(preise)
            print(f"{datetime.now():%H:%M:%S}  {neu} neue Treffer")
            if gewarnt:
                sende_push(thema, "iPhone-Alarm läuft wieder", "Die Suche klappt wieder.")
            fehler_in_folge, gewarnt = 0, False
        except EbayFehler as e:
            fehler_in_folge += 1
            pause = max(pause, e.pause)
            print(f"{datetime.now():%H:%M:%S}  {e}. Nächster Versuch in {pause} Sekunden.")
            if (fehler_in_folge >= 5 or e.pause) and not gewarnt:
                gewarnt = sende_push(thema, "iPhone-Alarm: Suche gestört", str(e))
        time.sleep(pause)


def einmal():
    app_id, cert_id, _ = lade_geheim()
    preise = lade_preise()
    alarm = Alarm(Ebay(app_id, cert_id), "", lade_einstellungen(), push=lambda *a: True)
    print(f"\n{alarm.runde(preise)} lohnende Angebote gefunden.")


def pushtest(thema=None):
    if sende_push(thema or lade_geheim()[2], "iPhone-Alarm: Test",
                  "Wenn du das liest, funktioniert die Benachrichtigung."):
        print("Test-Nachricht verschickt. Sie sollte jetzt auf dem Handy erscheinen.")


def einrichten():
    print("Schlüssel aus developer.ebay.com, Spalte 'Production'. "
          "Sie bleiben auf diesem Rechner.\n")
    app_id = input("App ID (Client ID): ").strip()
    cert_id = input("Cert ID (Client Secret): ").strip()
    if not app_id or not cert_id:
        raise Abbruch("Beide Schlüssel werden gebraucht.")
    try:
        Ebay(app_id, cert_id).token()
        print("eBay hat die Schlüssel angenommen.")
    except EbayFehler as e:
        print(f"Schlüssel konnten nicht geprüft werden ({e}). Sie werden trotzdem gespeichert.")
    try:
        thema = lade_geheim()[2]
    except Abbruch:
        thema = "iphone-alarm-" + secrets.token_hex(10)
    zugriff = os.open(GEHEIM, os.O_WRONLY | os.O_CREAT | os.O_TRUNC, 0o600)
    with os.fdopen(zugriff, "w", encoding="utf-8") as f:
        json.dump({"app_id": app_id, "cert_id": cert_id, "ntfy_thema": thema}, f, indent=2)
    if not PREISE.exists():
        shutil.copyfile(PREISE_BEISPIEL, PREISE)
    print(f"\nHandy: ntfy-App installieren, auf + tippen und dieses Thema abonnieren:\n\n"
          f"    {thema}\n\nDas Thema ist wie ein Passwort: nicht weitergeben.")
    input("\nEnter drücken, wenn das Thema abonniert ist ... ")
    pushtest(thema)
    print(f"\nJetzt die Clevertronic-Preise in {PREISE.name} eintragen und den Alarm starten.")


def main():
    for strom in (sys.stdout, sys.stderr):
        if hasattr(strom, "reconfigure"):
            strom.reconfigure(errors="replace")
    befehle = {"start": starte, "einmal": einmal, "einrichten": einrichten, "pushtest": pushtest}
    name = sys.argv[1].lower() if len(sys.argv) > 1 else "start"
    if name not in befehle:
        print(__doc__)
        return 2
    try:
        befehle[name]()
    except (Abbruch, EbayFehler) as e:
        print(f"\n{e}")
        return 1
    except (KeyboardInterrupt, EOFError):
        print("\nBeendet.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
