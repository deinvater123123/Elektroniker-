---
tags: [technik, sicherheit]
updated: 2026-12-12
---
# Zugänge und Schlüssel (ohne Geheimnisse)

**In diese Notiz und ins Repository gehört nie ein Schlüssel, ein Passwort oder eine E-Mail-Adresse.** Das Repository ist öffentlich.

| Dienst | Zugang | Hinweise |
|---|---|---|
| **ElevenLabs** (Stimmen) | Connector, kein Schlüssel | [[Stimmen mit ElevenLabs]]. Schlüsselformular wurde abgelehnt, nicht erneut anfragen. |
| **Buffer** (Posten) | Connector | [[Kanäle und Posting]]. |
| **vidIQ** (Trends, Sounds) | Connector | [[vidIQ und Trends]]. |
| **fal.ai** (Bilder) | Network secret der Umgebung (Host `queue.fal.run`) | Nur für die Traum-Stil-Tiervideos; die Yusuf-Videos brauchen es nicht. [[Bildmodelle fal.ai]]. |
| **GitHub** | Zugriff über die Sitzung, Repo `deinvater123123/Elektroniker-` | Push nur auf den Arbeitsbranch. |

## Regeln
- **Schlüssel nie im Chat.** Der Nutzer ist Laie: Wenn ein Schlüssel nötig ist, das Formular `request_credential` benutzen (Eintrag landet als Network secret der Umgebung) oder auf die Umgebungs-Einstellungen verweisen und es in einfachen Worten erklären.
- Hat der Nutzer versehentlich einen Schlüssel in den Chat geschrieben, nicht benutzen, nicht wiederholen, nicht speichern und ihm raten, ihn zu löschen und einen neuen zu erzeugen.
- Netzwerk: Die Umgebung lässt nur bestimmte Hosts zu (GitHub, Paketquellen, `*.googleapis.com`, `*.amazonaws.com`, `elevenlabsusercontent.com` u. a.). Wikipedia und Wikimedia sind aus dem Container **nicht** erreichbar. Änderungen am Netz nur über die Freigabeaufforderung der Umgebung.
- Nichts Persönliches an externe Dienste schicken (kein Name, keine E-Mail in Anfragen, Headern oder URLs).
