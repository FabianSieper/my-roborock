# Roborock Local · Projektstand

## Übergabe – diesen Block immer zuerst aktualisieren

- Stand: 2026-12-30. Umgebung geprüft: git, Python 3.9.6 (System), Node v26.12.0, Docker 29.9.2, Task 3.54.0, uv 0.13.4 verfügbar. Subagenten verfügbar (explore, general). Git-Repo initialisiert, Commit 08f45c8 (nur Docs); Remote origin = github.com/FabianSieper/my-roborock (Commit+Push jederzeit erlaubt). Referenzen geklont: python-roborock@83980b0 (v7.42.4), local_roborock_server@d8f2f3f (2026-12-17), Valetudo@4552000 (2026-12-28), openclaw-roborock-cli@d0a3b40 (2026-03-15).
- Aktive Aufgabe: A02 — Valetudo und OpenClaw prüfen; Architektur und Codeübernahme begründen. Vorarbeit erledigt (Klone + Erstbefunde im Prüfprotokoll).
- Nächste Aktion: A02-Plan steht in STATUS.md; Planreview-Subagent (frischer Kontext, nur lesend) starten, Befunde prüfen, dann `docs/architektur.md` schreiben.
- Offene Angaben: Roborock-Modell geklärt (Qrevo Pro = V1, App 4.78.02); Pi 4/5 mit Raspberry Pi OS 64-bit (arm64 bestätigt); Roboter im WLAN. Nur Roboter-Firmware offen (C03). Zugangsdaten in `.env` (nicht committet).
- Letzter stabiler Stand: Commit 33414be (A01 GEPRÜFT, gepusht zu origin/main). A02-Plan unvercommitet in STATUS.md. Nächster Test: A02-Quellenvergleich der vier Referenzen.
- Blocker: keine. Reale Abnahme (C02/C03) erfordert Zugriff auf Gerät und Pi.

Diese Datei ist die einzige laufende Aufgaben- und Fortschrittsliste. Aktualisiere sie bei Beginn, nach Reviews, Tests, Fehlern, Entscheidungen und vor jeder Unterbrechung. Halte die Übergabe kurz. Nenne dort immer Datum, aktuellen Schritt, genaue Dateipfade, letzten Test mit Ergebnis und nächsten ausführbaren Befehl oder Handlungsschritt. Hinterlasse keine Geheimnisse. Komprimiere alte Einträge unter Erhalt der Nachweise. Keine offenen Aufgaben löschen.

## Arbeitsliste

Statuswerte OFFEN, AKTIV, BLOCKIERT, GEPRÜFT. Genau eine aktive Zeile. Große Zeilen vor Umsetzung in einzeln prüfbare Schritte teilen. Abhängigkeiten entscheiden über die Reihenfolge. Ziehe echte Gerätetests vor, sobald möglich.

| ID | Status | Beobachtbares Ergebnis |
|---|---|---|
| A01 | GEPRÜFT | Für Status und Karte je einen konkreten Datenweg mit Quelle und Revision belegen. Unterscheide direktes LAN, Cloud, unklar. Prüfe zuerst python-roborock und Local Roborock Server. |
| A02 | AKTIV | Valetudo und OpenClaw prüfen. Modellunterstützung, Lizenz und Nutzen der vier Projekte vergleichen. Architektur und eventuelle Codeübernahme begründen. |
| A03 | OFFEN | Modellbezogene App-Funktionen erfassen. Jede weitere Funktion unten mit eigener ID und Abnahmekriterium ergänzen. |
| B01 | OFFEN | Health-Endpunkt antwortet auch ohne Roboter. Automatisierter Test prüft die Antwort. |
| B01a | OFFEN | Vor dem ersten UI-Code Gesamtentwurf für Smartphone und Desktop samt Bedienabläufen separat durch einen kritischen UI/UX-Subagenten prüfen und freigeben lassen. Weitere UI-Änderungen jeweils vor Umsetzung erneut prüfen. |
| B02 | OFFEN | Angular zeigt den echten Health-Zustand und einen verständlichen Verbindungsfehler. |
| B03 | OFFEN | Ein Compose-Dienst liefert die gebaute Oberfläche und API aus. Browser-Smoke-Test besteht. |
| B04 | OFFEN | Taskfile und README. Prüfe status → run → run → status → stop → stop → status und erneuten Start ohne Datenverlust. |
| B05 | OFFEN | Zielimage für Pi bauen, starten und Oberfläche vom LAN aus prüfen. Architektur und Testumgebung angeben. |
| C01 | OFFEN | Simulator liefert wechselnden Status und reproduzierbaren Verbindungsabbruch. UI kennzeichnet den Modus. |
| C02 | OFFEN | Lokale Einrichtung für Zielmodell prüfen. Ersten echten Status bei gesperrtem Internet lesen. Keine Bewegung auslösen. |
| C03 | OFFEN | Früh prüfen, ob eine aktuelle echte Karte samt Raum-IDs direkt abrufbar ist. Mit Gerätebeleg oder konkreter Lücke dokumentieren. |
| D01 | OFFEN | Für jede F-ID eigene kleine Aufgaben für Bedienung mit Simulator und reale Integration anlegen. Mit F01 beginnen. Nach jedem Schritt Nachweise eintragen. |
| E01 | OFFEN | Gesamte Mindestbedienung auf Smartphone und Desktop im LAN durchspielen. Alle Geräteaktionen am tatsächlichen Ergebnis prüfen. |
| E02 | OFFEN | Offline-Kaltstart auf dem Pi mit lokalem Image, Neustart des Roboters, Wiederverbindung und fehlenden Internetzugriff prüfen. Netzwerkziele des eigenen Dienstes kontrollieren. |
| E03 | OFFEN | Vollständigen App-Abgleich wiederholen. Offene Abweichungen bearbeiten. Installationsanleitung aus sauberem Zustand nachspielen. Abschlussreview durchführen. |

## Funktionsmatrix

Pro Spalte OFFEN durch GEPRÜFT mit Prüf-ID oder BLOCKIERT mit Grund ersetzen. „Nicht unterstützt“ nur mit Modellbeleg. Bei Firmwarewechsel betroffene Nachweise erneut prüfen. Keine Vermutung als Geräteeigenschaft übernehmen.

| ID | Abnahme | Simulator + UI | Echtes Gerät offline |
|---|---|---|---|
| F01 | Status, Akku, Tätigkeit, Verbindungszustand und Aktualität anzeigen. Veraltete Werte sichtbar machen. | OFFEN | OFFEN |
| F02 | Reinigung starten. Doppelklick löst nur einen Auftrag aus. | OFFEN | OFFEN |
| F03 | Laufende Reinigung pausieren und fortsetzen. Zustand am Gerät bestätigen. | OFFEN | OFFEN |
| F04 | Rückkehr zur Basis auslösen. Rückfahrt und angedockten Zustand unterscheiden. | OFFEN | OFFEN |
| F05 | Karte mit erkennbaren Raumgrenzen darstellen. Zoom und Verschieben per Maus und Touch prüfen. | OFFEN | OFFEN |
| F06 | Einen oder mehrere Räume antippen, abwählen, hervorheben und gezielt reinigen. Tatsächliche IDs prüfen. | OFFEN | OFFEN |
| F07 | Zonen innerhalb eines Raums zeichnen, ändern und löschen. Auch nach Zoom korrekte Zielkoordinaten prüfen. | OFFEN | OFFEN |
| F08 | Saugleistung auswählen, übertragen und wirksame Einstellung prüfen. | OFFEN | OFFEN |
| F09 | Wasserfluss bzw. Wischintensität einstellen. Unzulässige Kombinationen verhindern. | OFFEN | OFFEN |
| F10 | Anzahl der Reinigungsdurchgänge im unterstützten Bereich einstellen und Ausführung prüfen. | OFFEN | OFFEN |
| F11 | Routenart bzw. Streckenführung gemäß App auswählen und Wirkung prüfen. | OFFEN | OFFEN |
| F12 | Unterstützte Saug-, Wisch- und Kombimodi mit Raum- oder Zonenauftrag und passenden Einstellungen prüfen. | OFFEN | OFFEN |
| F13 | Verbindungsverlust während eines Auftrags sichtbar machen. Wiederverbinden ohne doppelten Auftrag. | OFFEN | OFFEN |

## Aktueller Plan

Hier nur den nächsten kleinen Schritt ausarbeiten. Ziel, Dateien, Fälle, Prüfkommandos, Planreview und Änderungen eintragen.

### A01 · Datenwege für Status und Karte (GEPRÜFT 2026-12-30)

**Beobachtbares Ergebnis**: Je ein konkreter Datenweg für Status und Karte mit Quelle (Datei/Pfad + Methode bzw. Befehl), Revision und Klassifikation (direktes LAN / Cloud / unklar), abgelegt in `docs/datenwege.md`.

**Grenzen**: Nur Recherche; kein Servicecode, keine Geräteaufrufe, keine UI. Valetudo und OpenClaw gehören zu A02.

**Betroffene Dateien**: `.references/python-roborock/` und `.references/local_roborock_server/` (nur Forschung, per .gitignore ausgeschlossen), `docs/datenwege.md` (neu), STATUS.md.

**Akzeptanzfälle** (max. 3):
1. Status: Datenweg mit Datei + Methode/Befehl + Revision, Klassifikation und Code-Beleg in docs/datenwege.md.
2. Karte: Datenweg mit Datei + Methode/Endpunkt + Revision, Klassifikation und Code-Beleg, inkl. Hinweis auf Raum-IDs, falls in der Quelle sichtbar.
3. Jede Klassifikation durch mindestens eine konkrete Code-Stelle belegt (keine Vermutung); direktes LAN und Cloud sind unterscheidbar.

**Prüfkommandos**:
- `git -C .references/python-roborock rev-parse HEAD` → erwartet 83980b07acd0…
- `git -C .references/local_roborock_server rev-parse HEAD` → erwartet d8f2f3f5e1ec…
- Reproduzierbare Quellenprüfung: die in docs/datenwege.md dokumentierten grep-/Lese-Kommandos (ersetzen Tests bei reiner Recherche).

**Planreview**: general-Subagent (frischer Kontext, nur lesend), 2026-12-30. Urteil: **ÄNDERN**.
Befunde: (1) lokaler Statusweg existiert nur für V1 — A01/B01 erhalten nur MQTT-Kanäle
(`device_manager.py:235-275`, selbst geprüft); (2) python-roborock-Kartenweg ist Cloud/MQTT-only,
LAN-Kartenweg nur via local_roborock_server; (3) die Grenze „direktes LAN ohne Cloud"
(Cloud-Health-Check, DNS-Umleitung) fehlte im Plan.
**Änderungen nach Review**: alle drei Befunde umgesetzt in `docs/datenwege.md`: Status-Weg pro
Protokollfamilie (S1/S2 für V1, S3 für B01/A01); Karten-Weg zweigeteilt (K1a/K1b Cloud, K3 LAN)
inkl. Grenzen-Absatz; modellabhängige Klassifikation als „unklar (Modell offen)" ausgewiesen.
**Re-Review** (gleicher Subagent, Fortsetzung): Urteil **ÄNDERN** — nur Zeilenreferenzen,
Inhalt freigegebefähig. Korrekturen selbst verifiziert und umgesetzt:
`q7/map_content.py:88` → `traits/b01/q7/__init__.py:88` + `rpc/b01_q7_channel.py:56` (zwei Stellen);
`rooms.py:56-69` → `rooms.py:67-78`; `README.md:29-32` → `README.md:31-32`.
Danach: Nutzerangaben erhalten (Qrevo Pro = V1-Familie, App 4.78.02, Pi 4/5 64-bit, im WLAN) —
dokumentiert in docs/datenwege.md; A01 bereit für Abschlussreview.

**Abschlussreview** (frischer Subagent, nur lesend, alle Zeilenverweise gegen die Klone geprüft):
Urteil **ÄNDERN** — drei geringe Korrekturen, keiner kippt einen Akzeptanzfall:
(1) Pfadpräfix `src/roborock_local_server/` fehlte bei den beiden local_roborock_server-Codebelegen;
(2) Qrevo-Pro-Beleg nannte keine den Namen tragende Quelle;
(3) K3-„unterstützt" nur aus README abgeleitet.
**Korrekturen** (alle selbst verifiziert und umgesetzt): Präfix ergänzt; Hauptbeleg
`roborock/const.py:54` + `roborock/data/code_mappings.py:216` zitiert; `docs/tested_vacuums.md:158`
(QRevo Pro a101, ✅, Firmware 02.15.26) als direkter K3-Beleg. Reviewer: nach diesen Korrekturen
ohne erneuten Review freigabefähig → **A01 GEPRÜFT**.

### UI-Prüfung für den aktuellen Schritt

- UI-Bezug: entfällt — A01 ist reine Recherche ohne sichtbare Änderung. Alle UI-Punkte (Entwurf, Freigabe, Safari-Test) bleiben für den ersten UI-Schritt (B01a) offen.

### A02 · Projektvergleich und Architekturentscheidung (AKTIV seit 2026-12-30)

**Beobachtbares Ergebnis**: `docs/architektur.md` mit (1) Vergleichstabelle der vier Referenzprojekte
(python-roborock, local_roborock_server, Valetudo, openclaw-roborock-cli) je mit Modellunterstützung
für Qrevo Pro, Lizenz, Nutzen und Cloud-Abhängigkeit — jeweils mit Code-/Doku-Beleg; (2) begründeter
Architekturentscheidung: Basis des eigenen Dienstes (paketierte Bibliothek vs. Codeübernahme),
Weg für Status/Steuerung und Weg für Karte; (3) Entscheidung zur Codeübernahme (ja/nein, mit
Quelle/Revision/Lizenz oder Begründung „kein Takeover").

**Grenzen**: Nur Recherche + Entscheidungsdokument; kein Servicecode, keine Geräteaufrufe, keine UI.
Alle vier Klone liegen in `.references/` (Revisionen im Prüfprotokoll).

**Betroffene Dateien**: `.references/*` (nur Forschung), `docs/architektur.md` (neu),
`THIRD_PARTY.md` (neu, falls Takeover entschieden wird), STATUS.md.

**Akzeptanzfälle** (max. 3):
1. Vergleichstabelle: alle vier Projekte mit Modellunterstützung (Qrevo-Beleg), Lizenzdatei+Revision,
   Nutzen und Cloud-Abhängigkeit (LAN/Broker/Cloud) — jede Zelle mit konkreter Quelle.
2. Architekturentscheidung: Servicebasis und Kartenweg begründet, offene Gerätefrage (C03) benannt,
   Konsequenzen (Was wird übernommen, was wird zur gepinnten Depedendency) klar.
3. Takeover-Entscheidung dokumentiert: bei „ja" Quelle/Revision/Pfad/Lizenz/Änderungen in
   THIRD_PARTY.md; bei „nein" Begründung in docs/architektur.md.

**Prüfkommandos**:
- `git -C .references/<projekt> rev-parse HEAD` für alle vier (83980b0…, d8f2f3f…, 4552000…, d0a3b40…).
- `head -2 .references/<projekt>/LICENSE` je Projekt.
- `grep -rin "qrevo" .references/valetudo | wc -l` → 0 (Nichtunterstützung).
- `grep -n "QREVO_PRO" .references/python-roborock/roborock/const.py` → a101.
- `grep -n "QRevo Pro" .references/local_roborock_server/docs/tested_vacuums.md` → ✅.

**Planreview**: Subagent (frischer Kontext, nur lesend) — Urteil und Befunde hier eintragen.
**Änderungen nach Review**: hier eintragen.

## Entscheidungen und Quellen

Datum | ID | Entscheidung oder offene Annahme | Begründung | Quelle mit Revision und Pfad | Auswirkung

2026-12-30 | A01 | `.references/` enthält nur Forschungszweige (python-roborock@83980b0, local_roborock_server@d8f2f3f, Valetudo@4552000, openclaw-roborock-cli@d0a3b40), ausgeschlossen per .gitignore; Ergebnis-Repo bleibt eigenständig baubar | AGENTS: Downloads zur Entwicklung erlaubt, keine externen Checkouts/Submodule im Ergebnis | Klonbefehle im Prüfprotokoll unten | A02 nutzt dieselbe Basis
2026-12-30 | A01 | Offene Annahme Pi: linux/arm64 — **vom Nutzer bestätigt** (Pi 4/5, Raspberry Pi OS 64-bit) | AGENTS: fehlende Angaben mit linux/arm64 als offener Annahme; Nutzerantwort 2026-12-30 | Fragebogen im Prüfprotokoll | B05/B01 gegen arm64 testen
2026-12-30 | A01 | Roborock-Kontozugangsdaten liegen in `.env` (nicht committet, per .gitignore ausgeschlossen); Nutzer will sie nie im Repo | Nutzeranweisung 2026-12-30 | `.env`, `.gitignore` | C02/Einrichtung liest aus `.env`; kein Passwort in getrackten Dateien
2026-12-30 | A01 | Fabians Roboter: Qrevo Pro (App 4.78.02), im WLAN. Qrevo Pro = V1-Protokollfamilie | Direkter Beleg: `roborock/const.py:54` (`ROBOROCK_QREVO_PRO = "roborock.vacuum.a101"`), `roborock/data/code_mappings.py:216` (a101 → PEARLS) | Nutzerantwort + Beleg | LAN-Statusweg S1 gilt; Kartenweg A02-Entscheidung; Roboter-Firmware noch offen
2026-12-30 | Workflow | Jedes Frontend-Inkrement bekommt Playwright-Integrationstests (Touch- und Desktop-Viewport) als dauerhafte Abdeckung | Nutzeranweisung 2026-12-30; ergänzt in AGENTS.md Schritt 4 | AGENTS.md, STATUS.md | B01a/B02/B03 und alle weiteren UI-Schritte brauchen die Playwright-Suite im Repo; `task test` bzw. ein eigener Test-Task muss sie einschließen

## Prüfprotokoll und Fortschritt

Pro Schritt eine kompakte Zeile oder einen kurzen Block ergänzen.

- Datum / ID / Stand des Codes / geänderte Pfade
- Planreview, bei UI-Bezug separate Entwurfsfreigabe vor Implementierung, und Abschlussreview mit Urteil, wichtigstem Befund und Korrektur
- Testumgebung, exakte Befehle, erwartetes und tatsächliches Ergebnis, offene Tests
- Qualitätsurteil, verbleibende Schwäche, nächste Aktion

2026-12-30 / A01 / Commit 08f45c8 / STATUS.md, .gitignore (neu)
- Umgebung geprüft: git, Python 3.9.6 (System), Node v26.12.0, Docker 29.9.2, Task 3.54.0, uv 0.13.4 — alle verfügbar. Subagenten (explore, general) verfügbar.
- Klon (Entwicklung, nicht Build): python-roborock@83980b0 (v7.42.4) und local_roborock_server@d8f2f3f nach .references/.
- Planstand A01 steht (siehe Aktueller Plan). Planreview-Subagent gestartet.

2026-12-30 / A01 / 08f45c8 + Arbeitsstand / docs/datenwege.md (neu), STATUS.md
- Planreview (general-Subagent, lesend): **ÄNDERN**. Befund 1: LAN-Statusweg nur V1 — belegt in device_manager.py:235-275 (selbst geprüft). Befund 2: Kartenweg python-roborock = Cloud/MQTT-only — v1_channel.py:293-297, q10/map.py:113-120 geprüft; LAN-Kartenweg nur local_roborock_server — device_snapshot_store.py:369-395, last_known.py:25,33. Befund 3: Grenzen (Health-Check/DNS-Umleitung) ergänzt.
- Korrektur: docs/datenwege.md überarbeitet (S1–S3 pro Protokollfamilie, K1a/K1b/K2/K3, Grenzen-Absatz, „unklar (Modell offen)").
- Quellenprüfung: Revisionen per rev-parse verifiziert; grep-Kommandos in docs/datenwege.md reproduzierbar.
- Re-Review: ausstehend.

2026-12-30 / A01+A02-Vorarbeit / 08f45c8 + Arbeitsstand / STATUS.md, docs/datenwege.md
- Alle reproduzierbaren Prüfkommandos aus docs/datenwege.md selbst ausgeführt: Revisions-Treffer korrekt; `_PORT = 58867` (local_channel.py:18); GET_MAP_V1:112, GET_ROOM_MAPPING:128, GET_STATUS:137; `rpc_channel` lokal-preferiert und `map_rpc_channel` MQTT-only per sed-Abgleich bestätigt; snapshot-store get_room_mapping:333, get_map_v1:370; README.md:79 = A01 query_values/set_value; devices/README.md:11 = Cloud-Anmeldung/rriot-Token.
- A02-Vorarbeit (Klone, nicht Teil des Builds): Valetudo@4552000 (2026-12-28, Apache-2.0) und openclaw-roborock-cli@d0a3b40 (2026-03-15, MIT) nach .references/.

2026-12-30 / A01 / 08f45c8 + Arbeitsstand / docs/datenwege.md, STATUS.md
- Re-Review (Planreviewer-Fortsetzung): **ÄNDERN**, nur Zeilenreferenzen. Alle drei Korrekturen
  selbst verifiziert (q7/__init__.py:88, b01_q7_channel.py:56, rooms.py:56-78, README.md:31-32)
  und umgesetzt; Grammatikfehler in offenem Punkt 1 behoben.
- Nutzerantworten (gebündelter Fragebogen): Qrevo Pro, App 4.78.02, Pi 4/5 + Raspberry Pi OS 64-bit,
  Roboter im WLAN. Qrevo = V1-Familie per Referenz-Tests belegt → docs/datenwege.md aktualisiert
  (Zuordnung, offener Punkt 1, Auswirkung; Roboter-Firmware bleibt offen).
- Nächste Aktion: Abschlussreview-Subagent für A01 (frischer Kontext, nur lesend).

2026-12-30 / A02-Vorarbeit / 08f45c8 + Arbeitsstand / STATUS.md, .env (neu, ungetrackt)
- Zugangsdaten: Nutzer gab Konto (sieper.fabian@outlook.com) + Passwort; Ablage in `.env`,
  .gitignore ergänzt — nie committen (Nutzeranweisung).
- Valetudo@4552000: Apache-2.0; „exhaustive list" unterstützter Roboter
  (`docs/pages/general/supported-robots.md`); **kein Qrevo-Treffer im ganzen Repo** →
  Qrevo Pro vermutlich nicht unterstützt (Rooting/Valetudo läuft auf dem Roboter selbst).
- openclaw-roborock-cli@d0a3b40: MIT; baut auf python-roborock>=4.17.0; nutzt nur `MqttChannel`
  mit rrIoT aus Config (`roborock_cli/mqtt.py:85,125`) — kein LocalChannel → Cloud-Abhängigkeit;
  Karten via `GET_MAP_V1` über denselben MQTT-Weg (`roborock_cli/map.py`).
- Zwischenfazit A02: local_roborock_server (MIT, unterstützt Qrevo, LAN-Karte) bleibt stärkster
  Candidate; Valetudo likely out für dieses Gerät; OpenClaw-CLI als Bedienablauf-Referenz nutzbar.

2026-12-30 / A01 / 08f45c8 + Arbeitsstand / docs/datenwege.md, STATUS.md
- Abschlussreview (frischer Subagent, nur lesend): **ÄNDERN**, drei geringe Korrekturen
  (Pfadpräfix, Qrevo-Hauptbeleg, K3-Direktbeleg). Alle selbst verifiziert
  (const.py:54, code_mappings.py:216, tested_vacuums.md:158 ✅/02.15.26) und umgesetzt;
  neue grep-Kommandos in docs/datenwege.md ergänzt. Reviewer stuft Stand nach Korrekturen
  als freigabefähig ohne erneuten Review ein.
- Ergebnis: A01 → **GEPRÜFT**. Commit 33414be + Push zu origin/main. Remote: github.com/FabianSieper/my-roborock.

2026-12-30 / A02 / 33414be + Arbeitsstand / STATUS.md (Belege, kein Deliverable)
- Alle Plan-Prüfkommandos selbst ausgeführt: 4 Revisionen korrekt; Lizenzen:
  python-roborock = Apache-2.0 (LICENSE + pyproject), local_roborock_server = MIT,
  Valetudo = Apache-2.0, openclaw-roborock-cli = MIT; Valetudo-Qrevo-Treffer = 0;
  QREVO_PRO = a101 (const.py:54); QRevo Pro getestet ✅ Firmware 02.15.26 (tested_vacuums.md:158).
- Architekturentscheidungs-Belege:
  - local_roborock_server pinned `python-roborock==4.20.0` (pyproject.toml), nutzt die Library nur
    für Web-API (cloud.py:15-24: UserData/RoborockApiClient) — Geräteweg ist die eigene
    bundled_backend-MQTT-Emulation, **kein LocalChannel/58867** (grep: keine Treffer).
  - Beide Python-Basis requiring `>=3.11` (local_roborock_server `<3.14`, python-roborock `<4`);
    System-Python 3.9.6 → uv-Venv mit 3.11+ nötig (uv verfügbar).
  - openclaw-roborock-cli Bedienabläufe als Referenz: rooms.py `discover_rooms`/`clean_rooms`/
    `resolve_room_names` (Zeilen 14/42/68), commands.py Status-/Verbrauchsdarstellung (118/150/187).
  - Konsequenz: Status/Steuerung = python-roborock als gepinnte Dependency (LocalChannel, direktes
    LAN); Kartenweg = Angleichung an local_roborock_server (K3) oder C03-abhängig — Entscheidung
    im Deliverable.
- Planreview-Subagent (frischer Kontext) läuft; Deliverable-Start erst nach Urteil.
