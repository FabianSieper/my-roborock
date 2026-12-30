# Architektur — Projektvergleich und Architekturentscheidung (A02)

Stand: 2026-12-30. Zielgerät: Roborock Qrevo Pro (`roborock.vacuum.a101`, V1-Protokollfamilie),
App 4.78.02, Roboter im WLAN. Zielhardware: Raspberry Pi 4/5, Raspberry Pi OS 64-bit
(linux/arm64). Leitplanken (AGENTS.md): direktes LAN ohne Cloud/Broker/Home Assistant im
Zielbetrieb; Simulator hinter demselben Vertrag wie das reale Gerät; Ergebnis-Repo eigenständig
baubar; übernehmener Code in THIRD_PARTY.md dokumentiert.

Alle Belege zeigen auf die Referenzklone unter `.references/` (gitignored, nur Forschung).
Revisionen: python-roborock@83980b0 (v7.42.4), local_roborock_server@d8f2f3f (2026-12-17),
Valetudo@4552000 (2026-12-28), openclaw-roborock-cli@d0a3b40 (2026-03-15).

## 1. Vergleichstabelle

| Projekt | Qrevo-Pro-Unterstützung (Beleg) | Lizenz (Datei, Revision) | Nutzen | Cloud-Abhängigkeit | Betriebsort & Ressourcen | Wartbarkeit (Pinning, Aktivität) |
|---|---|---|---|---|---|---|
| **python-roborock** @83980b0 (v7.42.4) | Direkt benannt: `ROBOROCK_QREVO_PRO = "roborock.vacuum.a101"` (`roborock/const.py:54`); `a101` → PEARLS (`roborock/data/code_mappings.py:216`) | Apache-2.0 (`LICENSE`, `pyproject.toml`) | Typisierte Bibliothek: Gerätefamilien, lokale Befehle, Datenmodelle, **Simulatoren** (`roborock/testing/`: `V1VacuumSimulator` u. a.); LAN-Kanal für V1 (`local_channel.py:18` `_PORT = 58867`, Klasse ab :53) | Status/Steuerung LAN-first (`v1_channel.py:267-282`); Karte MQTT-only/Cloud (`v1_channel.py:293-297`); Raumnamen Cloud-Web-API (`rooms.py:10` UserWebApiClient-Import, `:87` web_api-Parameter) | Bibliothek im eigenen schlanken Dienst; keine eigenen Betriebsmittel | Sehr aktiv (letzter Commit 2026-12-30); Versionsdrift-Risiko: local_roborock_server pinnt 4.20.0 (unten) |
| **local_roborock_server** @d8f2f3f | Qrevo Pro getestet: `docs/tested_vacuums.md:158` (✅, Firmware 02.15.26) — aber eingeschränkt: Notiz Zeile 201 („does not establish a fix for the original status-display problem"); Legende Zeilen 67-71 = Zertifikats-Resultate | MIT (`LICENSE`) | Lokaler Cloud-Ersatz: LAN-Karte (K3), Snapshot-Store (`device_snapshot_store.py:369-395`), Raum-Mapping (`:333`), `last_known`-Endpunkt (`last_known.py:25,33`) | Emuliert die Cloud lokal — braucht DNS-Umschreibung, SSL-Zertifikat (Cloudflare DNS-01 oder manuell) und zweiten Computer fürs Onboarding (`README.md:60-63`); Zertifikatsausstellung vermutlich internetabhängig (offen für C02/C03, E02) | Voller Service-Stack: aiohttp, cryptography, fastapi, **gmpy2 (C-Build)**, Pillow, pycryptodome, uvicorn (`pyproject.toml`); HA-Addon-Pfad (`docs/home_assistant.md`), Onboarding-GUI — schwer für Pi im Vergleich zur eigenen Basis | MIT, aktiv (2026-12-17); pinnt `python-roborock==4.20.0` (`pyproject.toml:15`) vs. unser Stand v7.42.4 → Takeover würde alte Library-Version mitschleppen |
| **Valetudo** @4552000 | **Nicht unterstützt**: 0 Qrevo-Treffer im ganzen Repo; „exhaustive list" (`docs/pages/general/supported-robots.md`): die Roborock-Sektion endet bei Q7 Max
(Zeile 1143), kein Qrevo-Eintrag; die Liste fährt mit anderen Marken fort (z. B. Viomi V6, Zeile 1168) | Apache-2.0 (`LICENSE`) | Cloud-Ersatz **auf dem Roboter selbst** (Rooting, „brain parasite") | Vollständig lokal auf dem Roboter | Anderer Betriebsort (Rooting auf dem Roboter, nicht unser Pi-Dienst) — keine Vergleichsaxe zu den anderen | Aktiv (2026-12-28); für dieses Gerät aber ausgeschlossen |
| **openclaw-roborock-cli** @d0a3b40 | Läuft auf python-roborock>=4.17.0 (`pyproject.toml:41`) → Qrevo-Unterstützung erbt sie aus der Bibliothek | MIT (`LICENSE`, `pyproject.toml`) | Bedienablauf-Referenz: Räume erkennen/reinigen (`roborock_cli/rooms.py:14,42,68`), Status-/Verbrauchsdarstellung (`roborock_cli/commands.py:118,150,187`) | Nur Cloud-MQTT: `MqttChannel` mit rrIoT (`roborock_cli/mqtt.py:85,125`), kein `LocalChannel` → Cloud-Abhängigkeit | CLI/Agent-Backend, kein Dienst | MIT, älter (2026-03-15); als Ablauf-Referenz nutzbar, nicht als LAN-Basis |

## 2. Architekturentscheidung

### 2.1 Servicebasis: python-roborock als gepinnte Dependency (kein Takeover)

Der eigene Dienst baut auf **python-roborock v7.42.4 als gepinnte pip-Dependency**:

- Direkter LAN-Kanal für V1-Status/Steuerung ist vorhanden und lokal-preferiert
  (`v1_channel.py:267-282`, `local_channel.py:18/53`) — genau der Zielweg S1 aus docs/datenwege.md.
- `V1VacuumSimulator` (`roborock/testing/`) liefert den Simulator hinter demselben Vertrag
  (C01) ohne Eigenbau.
- Schlank im Vergleich zum vollen local_roborock_server-Stack (gmpy2-C-Build, HA-Addon-Pfad,
  Onboarding-GUI) — passt zur Pi-Basis und zur Forderung „ein schlankes Laufzeitimage" (B05).

local_roborock_server wird **nicht** zur Basis, weil (1) es ein vollständiger eigener Dienst mit
eigenem UI/HA-Weg ist, (2) `python-roborock==4.20.0` pinnt (Versionsdrift zu 7.42.4), und
(3) sein Geräteweg die eigene bundled_backend-MQTT-Emulation ist, kein LocalChannel
(`cloud.py:15-24` nutzt die Library nur für Web-API; grep LocalChannel/58867: keine Treffer).

### 2.2 Weg für Status/Steuerung: S1 (direktes LAN)

`LocalChannel` (TCP 58867, AES mit local_key) über die V1-Familie. Einrichtung einmalig mit dem
Roborock-Konto (local_key/Token); Zugangsdaten in `.env` (nicht committet). Zielbetrieb ohne
Internet; der Cloud-Login ist nur Einrichtungszeitpunkt (offen für C02: genau belegen).

### 2.3 Weg für Karte: offen — C03 entscheidet

Belegt: python-roborock v7.42.4 ist für Karten **MQTT-only** (`v1_channel.py:293-297`); der einzige
belegte LAN-Kartenweg ist K3 via local_roborock_server (`device_snapshot_store.py:369-395`).
Dessen Kosten: DNS-Umschreibung + SSL-Zertifikat + Onboarding-Zweitcomputer (`README.md:60-63`);
ob Zertifikatsausstellung bei gesperrtem Internet funktioniert, ist unbelegt (E02-Frage).

Deshalb gilt: **Kartenweg hinter einer kleinen `MapProvider`-Schnittstelle** am Geräte-Separator:

1. **C03 prüfen** (früher Gerätetest, wie Arbeitsliste): beantwortet die Firmware `get_map_v1`
   doch auf dem LocalChannel? (In v7.42.4 nicht belegt; ältere miio-Ära: ja.)
2. Falls ja → direkter LAN-Kartenweg (schlankste Variante).
3. Falls nein → Angleichung an K3 (Mechanik aus local_roborock_server übernehmen oder nachbauen)
   — dann ist die Zertifikats-/Onboarding-Frage für C02/C03 offiziell offen.
4. Bis dahin: Simulator mit synthetischer Karte (AGENTS-Vorgabe), UI zeigt Karte gegen Simulator.

Raumnamen (K2, Cloud-Web-API, `rooms.py:10,87`): ohne Cloud offen — entweder über den K3-Weg
(`get_room_mapping`, `device_snapshot_store.py:333`) oder caching mit ehrlicher Kennzeichnung.
Entscheidung fällt mit 2.3.

### 2.4 Takeover-Entscheidung: **kein Takeover in A02**

Begründung: python-roborock deckt Status/Steuerung/Simulator als Dependency ab; der einzige
Takeover-Kandidat ist der Karten-/Snapshot-Teil von local_roborock_server (MIT), dessen Notwendigkeit
erst C03 zeigt. Wird er übernommen, kommt er nach THIRD_PARTY.md mit Quelle/Revision/Pfad/Lizenz/
Änderungen (Akzeptanzfall 3, Zweig „ja"). Valetudo und openclaw-roborock-cli sind Ausschluss bzw.
Ablauf-Referenz, kein Codeübernahme-Kandidat.

### 2.5 Konsequenzen für den Stack

- Python ≥ 3.11 (beide Basen verlangen `>=3.11`; System-Python 3.9.6 → uv-Venv mit 3.11+, uv verfügbar).
- FastAPI + typisierte Datenmodelle + pytest; Trennung Gerätekommunikation / Fachlogik / HTTP-API / Darstellung.
- Angular strikt typisiert; **pro Frontend-Inkrement Playwright-Integrationstests** (Touch- und
  Desktop-Viewport) als dauerhafte Abdeckung (Nutzeranweisung 2026-12-30, AGENTS.md Schritt 4).
- Compose: ein Dienst (statische App + /api), arm64-Zielimage, Healthcheck (B03/B05).
- Pi-Ressourcen: bei B05 auf echtem Pi messen (Startzeit, Speicher, Kartenbedienung) — keine
  Behauptung über ungetestete Plattformen.

## 3. Offene Punkte

1. **C03**: beantwortet die Firmware `get_map_v1` auf dem LocalChannel? (Kartenweg-Entscheidung.)
2. Roboter-Firmware-Version unbekannt (App 4.78.02 genannt).
3. **E02**: internetabhängige Zertifikatsausstellung/Onboarding des K3-Wegs, falls C03 „nein".
4. Raumnamen ohne Cloud (K2-Ersatz) — fällt mit 2.3.

## 4. Reproduzierbare Quellenprüfung

```sh
for p in python-roborock local_roborock_server valetudo openclaw-roborock-cli; do
  git -C ".references/$p" rev-parse --short HEAD
done                                   # 83980b0, d8f2f3f, 4552000, d0a3b40
for p in python-roborock local_roborock_server valetudo openclaw-roborock-cli; do
  head -3 ".references/$p/LICENSE" | tr -s '\n' ' '  # Apache / MIT / Apache / MIT (python-roborock: Leerzeile, dann Apache ab Zeile 2)
done
grep -rin "qrevo" .references/valetudo | wc -l                          # 0
grep -n "QREVO_PRO" .references/python-roborock/roborock/const.py       # :54 a101
grep -n "QRevo Pro" .references/local_roborock_server/docs/tested_vacuums.md  # :158 ✅ + :201 (eingeschränkte Notiz)
sed -n '10p;87p' .references/python-roborock/roborock/devices/traits/v1/rooms.py  # UserWebApiClient-Import + web_api-Parameter
grep -n "python-roborock==" .references/local_roborock_server/pyproject.toml  # :15 4.20.0
sed -n '201p' .references/local_roborock_server/docs/tested_vacuums.md  # eingeschränkte Notiz
sed -n '60,63p' .references/local_roborock_server/README.md             # DNS/SSL/Onboarding
grep -n "MqttChannel\|LocalChannel" .references/openclaw-roborock-cli/roborock_cli/mqtt.py  # nur MqttChannel
grep -rn "LocalChannel\|58867" .references/local_roborock_server/src   # keine Treffer
```