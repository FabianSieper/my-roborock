# Roborock Local · Anforderungen — einzige Source of Truth

Zentrale Quelle für **alle** Anforderungen an das Repo und das Projekt.
AI-Agenten lesen dieses Dokument bei jedem Start (Schritt 1 in AGENTS.md),
beziehen sich bei jedem Plan, Review und Abnahme darauf, und erfinden keine
zweiten Anforderungen.

**Pflege-Regeln**

- Jede Anforderung hat eine ID und einen Ursprung (Datum + wer/was).
- Nur der Nutzer ändert Anforderungen (AGENTS.md „Fertig bedeutet"). Agent-
  Entscheidungen, die eine Anforderung präzisieren, stehen in der
  Entscheidungstabelle von STATUS.md und werden hier gespiegelt, sobald sie
  den Anforderungsbestand ändern.
- Keine Duplikate: die **lebenden Listen** (Funktionsmatrix F01–F34,
  Aufgabenliste, Entscheidungen, Prüfprotokoll) bleiben in STATUS.md; hier
  stehen die Anforderungen selbst plus Zeiger (§Zeiger).
- **Reviewer-Pflicht**: jeder Reviewer (Plan, UI, Abschluss) prüft den
  geprüften Stand gegen §S (Coding-Standards) und gegen die passenden
  §N/§P-Punkte. Das ist Pflicht, kein Kür.

---

## N · Nutzeranforderungen

| ID | Datum | Anforderung | Ursprung |
|---|---|---|---|
| N01 | 2026-12-30 | Lokaler Microservice auf Fabians Raspberry Pi; deutschsprachige Angular-Web-App deckt die Funktionen der Roborock-Handy-App für sein konkretes Gerät (Qrevo Pro) ab. Mindestfunktionen in STATUS.md haben Vorrang; weitere Funktionen aus Modell, Firmware und App-Dokumentation ermitteln; Lücken ehrlich kennzeichnen. | Auftrag (AGENTS.md Ursprung) |
| N02 | 2026-12-30 | Browser spricht nur mit dem Dienst; nur dieser spricht direkt im LAN mit dem Roboter. Kein Herstellerdienst, Cloud-Fallback, externer Proxy, lokaler Cloud-Nachbau, zusätzlicher Broker oder Home Assistant als Voraussetzung. Alle Assets lokal ausliefern. Keine Telemetrie. Einrichtung, Kaltstart und laufender Betrieb werden getrennt auf Internetabhängigkeiten geprüft; Start mit bereits geladenem Image ohne Internet muss sicherstellen. | Auftrag (AGENTS.md Ursprung) |
| N03 | 2026-12-30 | Artefakte: `compose.yaml`, `Taskfile.yml` und kurze `README.md` (Voraussetzungen, Konfiguration, Zugriff, Offline-Installation, Fehlersuche). Befehle exakt in Kleinschreibung: `task run`, `task stop`, `task status`, `task test`, `task build` (Verhalten je Befehl in P2.1). | Auftrag (AGENTS.md Ursprung) |
| N04 | 2026-12-30 | Roborock-Kontozugangsdaten liegen in `.env` und werden nie committet. | Nutzeranweisung; `.gitignore` |
| N05 | 2026-12-30 | UI-Relaunch: so viel wie möglich gleichzeitig anzeigen, gleichzeitig übersichtlich bleiben, Informationen smart darstellen (auch am Handy gut anschaubar), optisch modern, farbige Akzente, ruhig Dark-Mode-only. | Nutzeranweisung → Aufgabe D00 |
| N06 | 2026-12-30 | Vorerst noch nicht pi-spezifisch machen, nichts deployen; einfach lokal entwickeln mit dem Pi im Hinterkopf. | Nutzerantwort im B05-Review |
| N07 | 2026-12-30 | Das Repo behält höchste Coding-Standards bei (Details in §S). | Nutzeranweisung |
| N08 | 2026-12-30 | Review-Agenten beziehen die Coding-Standards stets mit ein (alle Reviewarten: Plan, UI, Abschluss). | Nutzeranweisung; umgesetzt in AGENTS.md-Review-Prompts |
| N09 | 2026-12-30 | Jegliche Anforderungen an das Repo oder das Projekt werden zentral festgehalten, damit sich AI-Agenten stets darauf beziehen können — nur eine Source of Truth. | Nutzeranweisung; dieses Dokument |
| N10 | 2026-12-30 | **Startseite = Kommandozentrum für den täglichen Gebrauch.** Alle wichtigen Status DES Alltags AND jegliche Kontrolle DES Alltags dort direkt zugreifbar, mit wenigen Klicks — schön designt und sehr ordentlich. Konkret: Karte auf der Startseite mit direkt anklickbaren Räumen (Raum antippen = Reinigungsziel); Modus-Auswahl per Dropdown (nur saugen / wischen / Kombi) plus Saugstärke- und Wischwassermenge; im besten Fall die echte Roborock-Karte einbinden. Sekundäre, nicht-tägliche Dinge (Einstellungen, Verbrauchsmaterial, Historie u. ä.) wandern in weitere Sektionen. Zum richtigen Zeitpunkt mit mehreren kritischen UI-Subagenten (2–3) prüfen lassen. | Nutzeranweisung → Aufgabe D02; Ausarbeitungsnotiz `docs/startseite-konzept.md` |

---

## P · Projektanforderungen (Was das Repo leisten muss)

### P1 Betrieb und Reichweite

- Servicebasis: Python mit FastAPI, typisierten Datenmodellen und pytest ist der Standard; Rust oder eine bestehende Basis nur bei konkretem Vorteil (Entscheidung A02: python-roborock v7.42.4 als festgelegte Dependency, Takeover „nein").
- Ein Compose-Service liefert die gebaute statische App **und** `/api`
  unter derselben Adresse aus (gleicher Origin).
- Laufzeit ohne Internet: keine Cloud-Zugriffe, kein Herstellerdienst, kein
  Broker, kein Home Assistant als Voraussetzung. Downloads nur zur
  Entwicklung und zum Erstellen der Images erlaubt.
- Nur für das Heimnetz, keine öffentliche Freigabe. Steuerbefehle werden vor
  fremden Webseiten geschützt (gleicher Origin + explizite Befehls-Routen).
- Zielhardware: Raspberry Pi 4/5, Raspberry Pi OS 64-bit, `linux/arm64`
  (explizit im Dockerfile/Compose). Dokumentiere auf der Zielhardware
  Startzeit, Speicherbedarf und Kartenbedienung; keine Behauptung über nicht
  getestete Plattformen (N06 stellt den echten Pi-Test zurück).

### P2 Artefakte und Lebenszyklus

**P2.1 Task-Befehle (exakt in Kleinschreibung):**

- `task run`: startet den Dienst samt Angular im Hintergrund, wartet begrenzt
  auf Bereitschaft und zeigt die URL. Wiederholbar; kein erzwungener Pull oder
  Neubau bei vorhandenem Image.
- `task stop`: beendet den Stack idempotent und erhält Daten.
- `task status`: zeigt auch bei gestopptem Stack einen verständlichen Zustand;
  bei laufendem Dienst zusätzlich Health, Modus, Geräteverbindung und URL.
- `task test`: führt die automatisierten Tests reproduzierbar **ohne echte
  Gerätebewegungen** aus. Gate-Reihenfolge (fail-fast, billigster Check
  zuerst, B06-Entscheidung 2026-12-30): ruff check → ruff format --check →
  mypy (strict) → pytest → lock-aware npm ci (nur bei fehlendem/stalem
  `node_modules`) → eslint → ng build → prettier --check → Playwright
  beide Viewports.
- `task build`: gezielte Neubauten des Runtime-Images.

**P2.2 Docker/Compose:**

- Mehrstufiges Dockerfile baut Angular vorab; schlankes Laufzeitimage.
- Healthcheck prüft den Dienst (`/api/health`); Geräteverbindung wird separat
  angezeigt (Modus/Badge), nie vermischt mit Dienst-Health.
- Kein Node-Entwicklungsserver im Runtime, kein privilegierter Modus, keine
  unnötige Datenbank.

### P3 Sicherheit und Datenschutz

- Zugangsdaten in `.env`, nie committet (N04); keine Schlüssel oder privaten
  Karten im Protokoll.
- Keine Telemetrie (N02).

### P4 Simulator und Gerätevertrag

- Simulator und reales Gerät hinter demselben kleinen Vertrag (kleine
  `RobotProvider`-Schnittstelle); Simulator explizit kennzeichnet (Badge),
  niemals automatisch bei Verbindungsfehlern aktivieren.
- Synthetische Karten im Simulator; keine erfundenen Gerätebefehle.
- Änderungen werden am Gerätezustand bestätigt; bei unklarer Antwort keine
  blinde Wiederholung von Fahr- oder Reinigungsbefehlen.
- Keine echten Fahrten ohne freigegebenen Testzeitraum. Keine
  Firmwareänderungen, keine Werksresets.

### P5 Karten

- Prüfe Maßstab, Drehung, Achsen, Zoom, Verschiebung, Kartenwechsel und
  Rundung. Nutze reale Raum-IDs. Zeige die geplante Fläche vor dem Start.
  Blockiere ungültige oder veraltete Auswahlen. Stelle nur nachweislich
  unterstützte Kombinationen zur Auswahl.

### P6 Codeübernahme

- Entscheide nach Eignung, Lizenz, Wartbarkeit und Pi-Ressourcen.
- Fremde Projekte nur als Quellstand separat klonen (`.references/`,
  gitignoret); Ergebnis-Repo bleibt eigenständig baubar: keine externen
  Checkouts, Submodule, unveränderten Fremddienste oder Downloads beim Start.
  Normale paketierte Bibliotheken mit festgelegten Versionen sind erlaubt.
- Vor Übernahme: Lizenz der konkreten Revision und betroffener Dateien
  prüfen; vorgeschriebene Hinweise erhalten; bei unklaren Rechten am
  beschriebenen Verhalten selbst implementieren. Quelle, Revision, Pfade,
  Lizenz und Änderungen in `THIRD_PARTY.md` dokumentieren. Keine fremde
  Git-Historie, Zugangsdaten oder ungeprüfte Skripte übernehmen.

---

## S · Coding-Standards (höchster Standard — N07; Reviewer-Pflicht — N08)

Was „höchste Coding-Standards" in diesem Repo konkret bedeutet. Reviewer
prüfen jeden Stand dagegen (AGENTS.md-Review-Prompts); Abweichungen sind
Befunde mit Stelle, Gegenbeispiel und Schweregrad.

**S1 Typen und Vertragstiefe**

- Python: typisierte Pydantic-Modelle; Domänenbereiche stehen im Vertrag
  selbst (z. B. `Field(ge=0, le=100)` für Batterie), nicht nur im Simulator;
  `Literal`-Typen für offene Vokabulare (`RobotMode`, `RobotState`), damit
  OpenAPI den Wertebereich zeigt.
- Angular: strikt typisiertes TypeScript (`strict`, `strictTemplates` —
  Beleg `web/tsconfig.json`); Type-Guards an den API-Grenzen
  (`isRobotStatusResponse`), Werte werden validiert, nicht nur deklariert.
- Schichtung: Gerätekommunikation, Fachlogik, HTTP-API und Darstellung bleiben
  getrennt (Beleg: `server/robot.py` = Vertrag+Simulator, `server/app.py` =
  HTTP, `web/src/app/` = Darstellung).

**S2 Namen, Struktur, Kommentare**

- Sprechende Namen; kurze Funktionen; eindeutige Einheiten im Namen
  (`battery_percent`, Intervalle in Sekunden).
- Kommentare erklären das **Warum**, nicht das Was; alte Review-Entscheidungen
  tragen ihren Beleg-Kontext (z. B. „Abschlussreview C01 R2-F4").
- Keine vorsorglichen Abstraktionen; kleinste vollständige Lösung; keine
  themenfremden Umbauten.

**S3 Tests**

- Test-first: jeder Schritt beginnt mit einem Test, der das fehlende Verhalten
  aus dem erwarteten Grund zeigen lässt.
- pytest prüft den Gerätevertrag (Erfolg, Fehler, Grenzen, Fail-fast);
  jedes Frontend-Inkrement erhält Playwright-Integrationstests in **beiden**
  Viewports (`touch-390`, `desktop-1280`) als dauerhafte Abdeckung.
- Tests pinnen Verhalten und sichtbare Labels, nicht Implementierungsdetails;
  Testzahlen werden ehrlich geführt (Bestandteile × Viewports).
- `task test` läuft ohne echte Gerätebewegungen reproduzierbar.

**S4 Werkzeuge und Nachweise**

- Jeder Inkrement endet mit grünem Testlauf, Typprüfung, Lint und Build —
  übersprungene Tests oder fehlende Werkzeuge sind offene Punkte, die in
  STATUS.md stehen.
- **Belegter Stand 2026-12-30 (B06 gelandet)**: Angular strict + Templates
  sind durch den Build erzwungen; Python hat ruff (`E,F,I,UP,B` + Format-Gate)
  und mypy strict (`server/` + `tests/` + Root-`conftest.py`); Angular hat eslint
  (angular-eslint 22.9.0, recommended + template-recommended) und prettier.
  Alle Gates laufen fail-fast in `task test` (Reihenfolge: ruff check →
  ruff format --check → mypy → pytest → lock-aware npm ci → eslint → build →
  prettier --check → Playwright). **Ehrliche Lücke**: die Playwright-Specs
  haben kein separates Typ-Gate (kein `tsc --noEmit`; `ng build` deckt nur
  die App) — dokumentiert, Optionsfall.
- UI-Änderungen zusätzlich: Munim/Safari-Durchlauf am finalen Stand (Pflicht
  in AGENTS.md Schritt 4).

**S5 UI-Sprache und Konsistenz**

- UI-Texte deutsch; festgelegtes Vokabular (Zustands-Labels „Bereit/Reinigt/
  Rückkehr zur Basis/Lädt", Banner-Wording) wird nicht einzeln erfunden.
- Barrierefreiheit als Standard: `role="alert"`/`role="status"`, sichtbare
  Labels (Farbe nie einziges Signal), `focus-visible`, Touch-Ziele ≥ 44px,
  Kontrast ≥ 4,5:1 für Text.

---

## Zeiger (lebende Listen — nicht hier duplizieren)

| Inhalt | Ort |
|---|---|
| Funktionsmatrix F01–F34, Aufgabenliste, Statuswerte | `STATUS.md` §Funktionsmatrix / §Arbeitsliste |
| Entscheidungen und offene Annahmen | `STATUS.md` §Entscheidungen und Quellen |
| Laufender Stand, Übergabe, Prüfprotokoll | `STATUS.md` §Übergabe / §Prüfprotokoll |
| Architektur und Datenwege | `docs/architektur.md`, `docs/datenwege.md` |
| Modellbezogene Funktionen und Gates | `docs/funktionen.md` |
| UI-Entwürfe (freigegebene Richtungen) | `docs/ui-entwurf*.md`, `docs/ui-richtung-d00.md` |
| Fremdübernahmen (Quelle/Revision/Lizenz) | `THIRD_PARTY.md` (ab erster Übernahme) |
| Arbeitsweise, Review-Prompts, Definition „fertig" | `AGENTS.md` |
| Nutzerdokumentation (Installation, Zugriff, Fehlersuche) | `README.md` |