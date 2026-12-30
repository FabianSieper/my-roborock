# Roborock Local · Projektstand

## Übergabe – diesen Block immer zuerst aktualisieren

- Stand: 2026-12-30. Umgebung geprüft: git, Python 3.9.6 (System), Node v26.12.0, Docker 29.9.2, Task 3.54.0, uv 0.13.4 verfügbar. Subagenten verfügbar (explore, general). Git-Repo initialisiert, Commit 08f45c8 (nur Docs); Remote origin = github.com/FabianSieper/my-roborock (Commit+Push jederzeit erlaubt). Referenzen geklont: python-roborock@83980b0 (v7.42.4), local_roborock_server@d8f2f3f (2026-12-17), Valetudo@4552000 (2026-12-28), openclaw-roborock-cli@d0a3b40 (2026-03-15).
- **D00 abgeschlossen — GEPRÜFT**: Umsetzung `0132447` + border-box-Fix
  `5d1f3f2` + Review-Fixes `892c5cb`. Abschlussreview R1 **FREIGABE (eng)**
  + R2 **ÄNDERN (eng)**; Judge-Adoption: Containment-Asserts (robot.spec
  Test 4 Worst Case + navigation.spec Desktop-Paar/640px/Footer-Containment),
  `serviceDotColor`/`serviceLabel` null-fest (throw statt stillem Rot-Fallback),
  Poll-Ordnungs-Guard (In-Flight-Flag, Tick während laufendem Abruf
  übersprungen — neuer Test 14), `--neutral-off`-Alias-Token, Icon-Revert
  `y2="3"`. `task test` → **72 passed** (pytest 20 + Playwright 52 = robot 14
  + navigation 6 + health 6 × 2 Viewports; neuer Baseline-Wert). Safari-
  Durchlauf auf `892c5cb`: beide Breakpoints per DOM-Check (schmal: mobile
  Punkt sichtbar, nav fixed, Karte live; breit: nav static, Grid 220px,
  Desktop-Punkt sichtbar, aktives Paar rgb(96,165,250)/rgb(31,36,48), Karte
  640px), Tab-Interaktion per dispatched clicks (Karte bleibt auf allen Tabs).
  Compositing weiter durch Environment-Lock blockiert (kein Frontmost-Prozess,
  Fenster auf fremdem Space) → DOM-Beleg statt pixels, dokumentiert.
- Aktive Aufgabe: **B06 (Coding-Standards-Werkzeuge)** — Umsetzung
 committed (`73ab4aa` B06.1, `aa8b798` B06.2, `538682f` B06.3); `task test`
  grün mit allen Gates (ruff check → format --check → mypy strict → pytest 20
  → lock-aware npm ci → eslint → build → prettier --check → Playwright 52).
  **Abschlussreview**: R1 **FREIGABE (eng)**, F1/F2 adoptiert + gefixt
  (typescript-eslint direkt gepinnt, conftest.py im mypy-Scope); `task build`
  durch — Image gebaut, `--no-dev` belegt (Dockerfile Z. 21). R2 läuft.
  Danach: R2-Urteil eintragen, ggf. Befunde beheben, B06 → GEPRÜFT.
- **Neue Anforderung N10 aufgenommen** (2026-12-30, Nutzer): Startseite =
  Kommandozentrum für den Alltag (Karte mit anklickbaren Räumen,
  Modus-Dropdown, Saugstärke/Wasserfluss, Start, Kontext-/Dock-Aktionen;
  Sekundäres in weitere Sektionen). Aufgabe **D02** angelegt; Ausarbeitung
  `docs/startseite-konzept.md` liegt vor, Umsetzung zum richtigen Zeitpunkt
  (nach B06-Abschluss und D01.1, echte Karte hängt an C03).
- **C01 abgeschlossen — GEPRÜFT**: C01.1 (`137377f`), C01.2 (`2afa31f`),
  C01.3 (`79a8685`). Abschlussreview R1 **ÄNDERN (eng)** + R2 **FREIGABE**
  (Bedingung: Zähler + veraltete Übergabe beim Abschluss korrigieren).
  Alle Befunde umgesetzt (`57576d2`): Testzähler korrigiert, Batteriebereich
  0–100 im Vertrag (Backend `Field` + Frontend-Range-Check), alle vier
  Labels gepinnt, Device-Fail-Fast beim echten Import getestet.
  `task test` → **66 passed** (pytest 20 + Playwright 46).
- **Neue Nutzeranforderung 2026-12-30 → Aufgabe D00**: UI-Relaunch — so viel
  wie möglich gleichzeitig anzeigen, gleichzeitig übersichtlich bleiben,
  Informationen smart darstellen (auch am Handy gut anschaubar), optisch modern,
  farbige Akzente, ruhig Dark-Mode-only. D00 braucht eigenen Entwurf + zwei
  UI-Reviewer vor Umsetzung; strukturelle Bedienentscheidungen (Banner-Priorität,
  Badge, Gating) bleiben gültig, sofern der Entwurf sie nicht ändert.
- **Neue Nutzeranforderungen 2026-12-30 (N07–N09)**: höchste Coding-Standards
  im Repo; Review-Agenten beziehen sie stets ein; alle Anforderungen zentral —
  eine Source of Truth. Umgesetzt: **ANFORDERUNGEN.md** neu (§N Nutzer-
 anforderungen N01–N09, §P Projektanforderungen P1–P6, §S Coding-Standards
  S1–S5, Zeiger-Tabelle); AGENTS.md verweist darauf, alle drei Review-Prompts
  (Plan, UI, Abschluss) prüfen §S; offene Werkzeuge (ruff/mypy, eslint) →
  Aufgabe **B06** (OFFEN).
- Nächste Aktion: **B06-Abschlussreview** auswerten (zwei kritische
  Subagenten parallel; Urteile eintragen, Befunde ggf. beheben → B06
  GEPRÜFT). Danach C02/C03, D01/F01, E01–E03.
- Vorher fertig: B05 GEPRÜFT (4963286), B04 GEPRÜFT (f5bf0e8), B03 GEPRÜFT,
  B02 GEPRÜFT, B01a GEPRÜFT, B01 GEPRÜFT, A01–A03 GEPRÜFT.
- Offene Angaben: Roborock-Modell geklärt (Qrevo Pro = V1, App 4.78.02); Pi 4/5 mit Raspberry Pi OS 64-bit (arm64 bestätigt); Roboter im WLAN. Nur Roboter-Firmware offen (C03). Zugangsdaten in `.env` (nicht committet). Pi-Zugriff: drei Pi-OUIs im ARP (.135 = b8:27:eb, SSH alive/Permission denied; .106/.108 = dc:a6:32) — für den zurückgestellten Pi-Test später konkret zu klären.
- Letzter stabiler Stand: B06-Umsetzung `538682f` (Abschlussreview offen);
  `task test` → 72 passed (Baseline unverändert) + alle Lint-Gates grün.
- Blocker: keine. Reale Abnahme (C02/C03) erfordert Zugriff auf Gerät und Pi.

Diese Datei ist die einzige laufende Aufgaben- und Fortschrittsliste. Aktualisiere sie bei Beginn, nach Reviews, Tests, Fehlern, Entscheidungen und vor jeder Unterbrechung. Halte die Übergabe kurz. Nenne dort immer Datum, aktuellen Schritt, genaue Dateipfade, letzten Test mit Ergebnis und nächsten ausführbaren Befehl oder Handlungsschritt. Hinterlasse keine Geheimnisse. Komprimiere alte Einträge unter Erhalt der Nachweise. Keine offenen Aufgaben löschen.

## Arbeitsliste

Statuswerte OFFEN, AKTIV, BLOCKIERT, GEPRÜFT. Genau eine aktive Zeile. Große Zeilen vor Umsetzung in einzeln prüfbare Schritte teilen. Abhängigkeiten entscheiden über die Reihenfolge. Ziehe echte Gerätetests vor, sobald möglich.

| ID | Status | Beobachtbares Ergebnis |
|---|---|---|
| A01 | GEPRÜFT | Für Status und Karte je einen konkreten Datenweg mit Quelle und Revision belegen. Unterscheide direktes LAN, Cloud, unklar. Prüfe zuerst python-roborock und Local Roborock Server. |
| A02 | GEPRÜFT | Valetudo und OpenClaw prüfen. Modellunterstützung, Lizenz und Nutzen der vier Projekte vergleichen. Architektur und eventuelle Codeübernahme begründen. |
| A03 | GEPRÜFT | Modellbezogene App-Funktionen erfassen. Jede weitere Funktion unten mit eigener ID und Abnahmekriterium ergänzen. |
| B01 | GEPRÜFT | Health-Endpunkt antwortet auch ohne Roboter. Automatisierter Test prüft die Antwort. |
| B01a | GEPRÜFT | Vor dem ersten UI-Code Gesamtentwurf für Smartphone und Desktop samt Bedienabläufen separat durch zwei kritische UI/UX-Subagenten prüfen und freigeben lassen. Weitere UI-Änderungen jeweils vor Umsetzung erneut prüfen. |
| B02 | GEPRÜFT | Angular zeigt den echten Health-Zustand und einen verständlichen Verbindungsfehler. |
| B03 | GEPRÜFT | Ein Compose-Dienst liefert die gebaute Oberfläche und API aus. Browser-Smoke-Test besteht. |
| B04 | GEPRÜFT | Taskfile und README. Prüfe status → run → run → status → stop → stop → status und erneuten Start ohne Datenverlust. |
| B05 | GEPRÜFT | Zielimage für Pi bauen, starten und Oberfläche vom LAN aus prüfen. Architektur und Testumgebung angeben. — LAN-Smoke 10/10, arch=arm64, README-Abschnitt; Abschlussreview R1 FREIGABE + R2 ÄNDERN (F1 x86-Überbehauptung) → alle Korrekturen umgesetzt, B05 GEPRÜFT. |
| B06 | AKTIV | Coding-Standards-Werkzeuge verankern (N07/S4): ruff (+mypy) für Python, eslint für Angular; `task test` führt Lint + Typprüfung aus. Akzeptanz: `task test` grün mit Lint-Schritt; Bestand zeigt keine neuen Fehler (oder Fehler zuerst beheben). — Plan Rev 2 FREIGEGEBEN (`0d4b32b`); Umsetzung committed (`73ab4aa`/`aa8b798`/`538682f`): ruff+mypy verankert, eslint+prettier verdrahtet, Gates verdrahtet. `task test` grün (ruff/format/mypy/pytest 20/eslint/build/prettier/Playwright 52); `task build` grün; Akzeptanzfall 3 (`--no-dev` via Dockerfile Z. 21) belegt. Abschlussreview: R1 **FREIGABE (eng)** (F1/F2 adoptiert + gefixt: typescript-eslint direkt gepinnt, conftest.py im mypy-Scope); R2 läuft. Danach → GEPRÜFT. |
| C01 | GEPRÜFT | Simulator liefert wechselnden Status und reproduzierbaren Verbindungsabbruch. UI kennzeichnet den Modus. — C01.1 (137377f), C01.2 (2afa31f), C01.3 (79a8685); Abschlussreview R1 ÄNDERN (eng) + R2 FREIGABE (Bedingung), alle Befunde umgesetzt (57576d2); `task test` 66 passed. |
| C02 | OFFEN | Lokale Einrichtung für Zielmodell prüfen. Ersten echten Status bei gesperrtem Internet lesen. Keine Bewegung auslösen. |
| C03 | OFFEN | Früh prüfen, ob eine aktuelle echte Karte samt Raum-IDs direkt abrufbar ist. Mit Gerätebeleg oder konkreter Lücke dokumentieren. |
| D00 | GEPRÜFT | UI-Grundrichtung per Nutzeranforderung 2026-12-30 neu festlegen: modernes, dichtetes, übersichtliches UI mit farbigen Akzenten, Dark-Mode-only, mobil zuerst. — Entwurf Rev 3 FREIGEGEBEN; Umsetzung `0132447` + border-box-Fix `5d1f3f2` + Review-Fixes `892c5cb`; Abschlussreview R1 FREIGABE (eng) + R2 ÄNDERN (eng), Judge-Adoption umgesetzt; `task test` → 72 passed; Safari-Durchlauf beide Breakpoints per DOM-Beleg (Compositing-Blocker dokumentiert). |
| D01 | OFFEN | Für jede F-ID eigene kleine Aufgaben für Bedienung mit Simulator und reale Integration anlegen. Mit F01 beginnen. Nach jedem Schritt Nachweise eintragen. — Erster Teilschritt **D01.1 (F01 Veraltet-Banner)**: Planentwurf steht (Aktueller Plan); Planreview + UI-Review folgen nach B06-Abschluss. |
| D02 | OFFEN | **Startseite als Kommandozentrum (N10)**: Karte mit direkt anklickbaren Räumen, Modus-Dropdown (saugen/wischen/Kombi), Saugstärke + Wasserfluss direkt, Start, Kontextaktionen (Pause/Rückkehr), Dock-Schnellaktionen; Sekundäres (Einstellungen, Verbrauchsmaterial, Historie u. ä.) in weitere Sektionen. Mehrere kritische UI-Subagenten (2–3) für den Entwurf. — Vorarbeit `docs/startseite-konzept.md` (N10-Ausarbeitung); Abhängigkeiten: Kartenweg C03 (echte Karte) + D01/F01 (Frische-Anzeige); Kartentab-Entscheidung im Entwurf klären (Konzept §4). |
| E01 | OFFEN | Gesamte Mindestbedienung auf Smartphone und Desktop im LAN durchspielen. Alle Geräteaktionen am tatsächlichen Ergebnis prüfen. |
| E02 | OFFEN | Offline-Kaltstart auf dem Pi mit lokalem Image, Neustart des Roboters, Wiederverbindung und fehlenden Internetzugriff prüfen. Netzwerkziele des eigenen Dienstes kontrollieren. |
| E03 | OFFEN | Vollständigen App-Abgleich wiederholen. Offene Abweichungen bearbeiten. Installationsanleitung aus sauberem Zustand nachspielen. Abschlussreview durchführen. |

## Funktionsmatrix

Pro Spalte OFFEN durch GEPRÜFT mit Prüf-ID oder BLOCKIERT mit Grund ersetzen. „Nicht unterstützt“ nur mit Modellbeleg. Bei Firmwarewechsel betroffene Nachweise erneut prüfen. Keine Vermutung als Geräteeigenschaft übernehmen.

| ID | Abnahme | Simulator + UI | Echtes Gerät offline |
|---|---|---|---|
| F01 | Status, Akku, Tätigkeit, Verbindungszustand und Aktualität anzeigen. Veraltete Werte sichtbar machen. | GEPRÜFT (C01 komplett: Status/Akku/Tätigkeit/Verbindung + Stand-Zeitstempel, Batteriebereich validiert; Veraltet-Banner bleibt offen → D01) | OFFEN |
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
| F14 | Wischtrocknung ein-/ausschalten, Start/Stop; Dock-Zustand sichtbar. | OFFEN | OFFEN (Dock-Gate, Gerätetest) |
| F15 | Wischbezug-Wäsche: Modus wählen, Wäsche starten/stoppen. | OFFEN | OFFEN (Dock-Gate, Gerätetest) |
| F16 | Smart-Wash-Parameter des Dock-Waschzyklus einstellen. | OFFEN | OFFEN (Dock-Gate, Gerätetest) |
| F17 | Staubentleerung starten/stoppen, Frequenz und Modus wählen. | OFFEN | OFFEN (Dock-Gate, Gerätetest) |
| F18 | Kindersicherung sperren/entsperren, Zustand anzeigen. | OFFEN | OFFEN (runtime-Bit, Gerätetest) |
| F19 | Nicht-stören-Modus ein-/ausschalten, Zeitfenster setzen/löschen. | OFFEN | OFFEN |
| F20 | Lautstärke einstellen und am Gerät prüfen. | OFFEN | OFFEN |
| F21 | Verbrauchsmaterialien anzeigen, zurücksetzen. | OFFEN | OFFEN |
| F22 | Reinigungshistorie: Zusammenfassung und Einzelauftrag abrufen. | OFFEN | OFFEN |
| F23 | Kamera/Video-Preview starten/stoppen. | OFFEN | OFFEN (runtime-Bit, Gerätetest) |
| F24 | Kollisionsvermeidung ein-/ausschalten, Modus wählen. | OFFEN | OFFEN (runtime-Bits, Gerätetest) |
| F25 | Beleuchtung: LED-Status und Flow-LED ein-/ausschalten. | OFFEN | OFFEN (runtime-Bits, Gerätetest) |
| F26 | Talentschleusen-Timer setzen/löschen, ein-/ausschalten. | OFFEN | OFFEN (runtime-Bit, Gerätetest) |
| F27 | Benutzerdefinierter Reinigungsmodus (Clean-then-Mop, Segment-Modus) setzen. | OFFEN | OFFEN (statisch unterstützt) |
| F28 | Routinen aus Liste wählen und ausführen. | OFFEN | LÜCKE (nur Cloud, `routines.py:4,9`) |
| F29 | Hindernisfotos aufnehmen/abrufen. | — | NICHT UNTERSTÜTZT (Modellbeleg `device_features.py:738-745`, PEARL ohne RGB-Kamera) |
| F30 | Zeitplan: Reinigung zu festgelegter Zeit starten. | OFFEN | LÜCKE/UNKLAR (kein Timer-Trait; Commands im Enum; App-Doku) |
| F31 | Mop-Lifting sichtbar/schaltbar. | OFFEN | LÜCKE (kein lokaler Befehl; App-Doku „automatisch") |
| F32 | Automatische Wassernachfüllung: Status sichtbar. | OFFEN | OFFEN (kein lokaler Beleg, Gerätetest) |
| F33 | FlexiArm-Verhalten bei Kantenreinigung sichtbar. | OFFEN | OFFEN (nur runtime-Flag, kein Befehl) |
| F34 | Schmutzerkennung ein-/ausschalten, Ignorieren erlaubter Objekte. | OFFEN | OFFEN (runtime-Bits, Commands im Enum) |

Details, Belege und Gate-Ebenen je Funktion: `docs/funktionen.md` (A03).

## Aktueller Plan

Hier nur den nächsten kleinen Schritt ausarbeiten. Ziel, Dateien, Fälle, Prüfkommandos, Planreview und Änderungen eintragen.

*(Ältere Plan-Blöcke darunter = Historie erledelter Aufgaben; Nachweise stehen im Prüfprotokoll. Der aktive Plan steht oben.)*

### B06 · Coding-Standards-Werkzeuge verankern (ruff/mypy/eslint/prettier) — AKTIV (Plan Rev 2 FREIGEGEBEN `0d4b32b`; Teilaufgaben B06.1–B06.3)

**Beobachtbares Ergebnis**: `task test` führt zusätzlich Lint + Typprüfung aus
und ist grün:
- Python: `uv run ruff check .` (+ `ruff format --check .`) und
  `uv run mypy` (Scope über `[tool.mypy] files = ["server", "tests"]`)
  laufen vor pytest; beide fehlerfrei. Bestand ohne neue Fehler — bekannter
  Fix: `spa_or_asset`-Return-Annotation in `server/app.py` (Z. 142).
- Frontend: `npm run lint` (eslint + angular-eslint 22.x Flat-Config,
  recommended + template-recommended) läuft vor `npm run build` in `web/`;
  `npx prettier --check .` als Format-Gate dahinter; beide fehlerfrei.
- Testzahl unverändert zur **zuletzt recordeden** `task test`-Run in
  STATUS.md (Regressionssicherung, S3): Bestandteile einzeln ausweisen
  (pytest / Playwright-Fälle × Viewports) gegen genau diesen Record.
  Baseline für B06: **72 = pytest 20 + Playwright 52** (Stand `892c5cb`).

**Betroffene Dateien**:
- Geändert: `pyproject.toml` (Dev-Gruppe: ruff + mypy; `[tool.ruff]` /
  `[tool.mypy]`-Config inkl. `files`), `uv.lock`, `Taskfile.yml`
  (test-Task: Gate-Reihenfolge + lock-aware npm-ci-Bedingung),
  `web/package.json` (`lint`/`format`/`format:check`-Scripts +
  eslint/angular-eslint/typescript-eslint-Dev-Deps, exakt gepinnt),
  `web/package-lock.json`, `server/app.py` (Annotation-Fix), ggf. `tests/`,
  `README.md` (Z. 44 „pytest + Playwright" wird unvollständig),
  `ANFORDERUNGEN.md` (§S4: offene Lücke → geschlossen; P2.1-Pipeline-
  Erweiterung als Entscheidungseintrag), STATUS.md.
- Neu: `web/eslint.config.js`, `web/.prettierignore` (Scope:
  `test-results/`, `.angular/`, `dist/`). `web/.prettierrc` existiert
  bereits (Scaffold `e93715c`: printWidth 100, singleQuote,
  angular-HTML-Parser-Override) → wird übernommen, nicht neu angelegt.
- Unverändert (Belegpflicht): Dockerfile (`uv sync --frozen --no-dev` →
  Dev-Deps landen nicht im Image), Runtime-Deps, compose.yaml.

**Akzeptanzfälle** (max. 3):
1. `task test` grün mit allen Gates in fail-fast-Reihenfolge: ruff check →
   ruff format --check → mypy → pytest → `cd web` → npm ci (nur bei
   fehlendem/stale `node_modules`) → eslint → build → prettier --check →
   Playwright. Exit 0; Testzahl wie im zuletzt recordeden Lauf (Baseline
   s.o., Bestandteile einzeln ausgewiesen).
2. Bestand ohne neue Fehler: ruff/mypy/eslint/prettier auf dem Current
   State → 0 Findings, oder Befunde im selben Inkrement behoben (bekannt:
   `spa_or_asset`-Annotation; 18 unformatierte Dateien gegen prettier).
3. Keine Runtime-/Image-Regression: `task build` bleibt erfolgreich und das
   Image behält seine Deps (`--no-dev`); `task run/status/stop` unverändert.

**Prüfkommandos**: `uv run ruff check .`; `uv run ruff format --check .`;
`uv run mypy`; `cd web && npm run lint`; `npx prettier --check .`;
`task test`; `task build`; `grep -n "no-dev" Dockerfile`.

**Entscheidungen im Plan** (für Reviewer):
- mypy: `strict = true` über `files = ["server", "tests"]`; dokumentierter
  Fallback: strict nur für `server/`, Tests per Override gelockert — falls
  der Strict-Lauf eine Flut an Findings in Test-Fixtures liefert.
- ruff: Start-Regelsatz `E,F,I,UP,B` (inkl. Import-Sortierung); einmaliger
  Normalisierungs-Commit erlaubt. `ruff format --check` als Gate erst nach
  einmaliger `ruff format`-Normierung (Konsistenz schlägt Churn).
- prettier: **verdrahten** (N07), aber mit der **vorhandenen** `.prettierrc`
  als Baseline (Beide Reviewer F1 — Plan-Fakt „kein Config" war falsch).
  Messung: `npx prettier --check .` meldet aktuell 18 unformatierte Dateien
  (inkl. `src/app/app.ts`/`app.html` — genau die D00-Dateien) → Normierung
  explizit **nach D00-Landung** sequenzieren; `.prettierignore` für
  generierte Dateien (`test-results/`); `--check` als Gate in Fall 1.
- eslint: angular-eslint 22.9.0 (Peers: eslint ^9‖^10, typescript-eslint
  ^8 → deckt TS 6.0.3 ab); Flat-Config, recommended +
  template-recommended; eslint + typescript-eslint explizit als Dev-Deps,
  exakt gepinnt wie alle anderen Deps (Repo-Stil).
- Kein separates `tsc --noEmit`: `ng build` ist das Typprüfungs-Gate für die
  App (strictTemplates an). **Ehrliche Lücke (R2-F3, §S4)**: die Playwright-
  Specs haben kein Typ-Gate — `tsconfig.app.json` schließt Specs aus,
  `tsconfig.spec.json` ist ein Phantom (vitest-Referenz ohne Dep),
  `web/tests/` liegt in keinerlei tsconfig. Bewusst offen, hier dokumentiert;
  billiges Zusatz-Gate (tsconfig-Include für `tests/` + `tsc --noEmit`)
  bleibt Optionsfall, kein Bestandteil von B06.
- npm-ci-Bedingung lock-aware (R2-F2): `[ ! -d node_modules ] ||
  [ package-lock.json -nt node_modules/.package-lock.json ]` → sonst trifft
  der eslint-Gate nach Dep-Änderung ein stale `node_modules` und der erste
  Post-B06-Lauf wird verwirrenderweise rot. Python-Seite ist sauber
  (`uv run` synct bei Lockfile-Änderung selbst).
- Gate-Reihenfolge in `task test`: billigster Check zuerst
  (ruff → mypy → pytest → eslint → build → prettier → Playwright);
  `|| exit 1` je Gate.

**Teilaufgaben**:
- B06.1 Python: Dev-Deps + Config + uv.lock + Erstlauf + Fixes (+ einmalige
  ruff-format-Normierung, da Format-Gate übernommen).
- B06.2 Frontend: eslint-Config + Deps + Scripts + prettier-Verdrahtung +
  Fixes; Normierung nach D00-Landung sequenziert.
- B06.3 Wiring: task-test-Gates (inkl. lock-aware npm-ci) + `task test`
  grün + `task build`-Check + README-Z. 44 + ANFORDERUNGEN §S4/P2.1-Sync +
  STATUS.

**Planreview (2026-12-30, zwei kritische Subagenten parallel)**: beide
**ÄNDERN (eng)** — R1: F1 prettier-Config existiert (falsche Prämisse),
F2 Baseline-Pinning fehlt, F3 README/P2.1-Sync fehlt; R2: F1 wie R1-F1
(+ Messung 18 unformatierte Dateien), F2 npm-ci-Staleness-Bedingung,
F3 Specs-Typlücke überzeichnet. Judge-Bewertung: alle Befunde gültig,
reine Plan-/Textkorrekturen, kein Befund widerlegt den Gesamtschnitt →
Korrekturen oben adopted; **FREIGEGEBEN ohne Vollreview**.

**Umsetzung (2026-12-30)**:
- B06.1 (`73ab4aa`): ruff 0.17.8 + mypy 2.5.0 gepinnt; `[tool.ruff]`
  lint.select = E,F,I,UP,B + `extend-immutable-calls = ["fastapi.Depends"]`
  (B008-Falsch-Positiv, kommentiert); `[tool.mypy]` strict=true,
  `files=["server","tests"]` (Fallback nicht nötig — strict läuft);
  R1-F2-Nachtrag: `conftest.py` im Scope (7 Dateien).
  `RobotState` → `StrEnum` (UP042); Return-Annotationen
  `RobotStatusResponse | JSONResponse` / `FileResponse | JSONResponse`;
  `response_model=None` bei `spa_or_asset` (FastAPI-Annotation); Test-
  Funktionen typisiert; einmalige Format-Normierung (7 Dateien).
- B06.2 (`aa8b798`): angular-eslint 22.9.0 + eslint 10.17.0 exakt
  gepinnt; R1-F1-Nachtrag: typescript-eslint 8.79.0 zusätzlich direkt als
  Dev-Dep gepinnt (war transitiv; npm deduped auf eine Kopie).
  `eslint.config.js` Flat-Config (tsRecommended + templateRecommended,
  files-Patterns explizit gesetzt, da premade Configs kein `files` tragen
  — sonst kippt eslint.config.js selbst auf den Template-Parser); `lint`/`format`/`format:check`-Scripts;
  `.prettierignore`; einmalige Prettier-Normierung (20 Dateien, nur
  Formatierung — Build + 52 Playwright danach grün).
- B06.3 (`538682f`): `task test` verdrahtet (Reihenfolge wie Akzeptanz-
  fall 1, `|| exit 1` je Gate, `cd web` vor npm/eslint/build/prettier/
  Playwright, `E2E_BASE_URL=` erzwungen); README Z. 44 + ANFORDERUNGEN
  §S4 (Lücke geschlossen, Specs-Typlücke als ehrliche Lücke dokumentiert)
  + P2.1-Sync.

**Nachweise (2026-12-30)**:
- Fall 1: `task test` Exit 0 — ruff check ✓, ruff format --check ✓,
  mypy strict ✓ (6 Dateien), pytest **20** ✓, eslint ✓, ng build ✓,
  prettier --check ✓, Playwright **52** ✓ (robot 14 + navigation 6 +
  health 6 × 2 Viewports) = Baseline 72 erhalten.
- Fall 2: 0 Findings in allen vier Werkzeu-Gruppen; die zwei bekannten
  Befunde (`spa_or_asset`-Annotation, unformatierte Dateien) im selben
  Inkrement behoben.
- Fall 3: `task build` ✓ (Image `roborock-local:latest`); `--no-dev`
  belegt (Dockerfile Z. 21, unverändert); `task run/status/stop`
  unverändert. Staleness-Zweig der npm-ci-Bedingung manuell geprüft:
  `package-lock.json -nt node_modules/.package-lock.json` → ZUEFF,
  `npm ci` läuft dann.
- **Abschlussreview R1 (2026-12-30)**: **FREIGABE (eng)** — Reviewer fuhr
  alle Gates selbst erneut; StrEnum ohne semantische Tragweite (Belege:
  `str()`-Diff, Equality, Pydantic-JSON); D00-Normierung nur Umbrüche;
  Doku wortweise synchron; Image-Beleg `--no-dev` (kein node/pytest im
  Image). Befunde adoptiert: **F1** typescript-eslint war transitiv — jetzt
  direkt als Dev-Dep `8.79.0` gepinnt (npm deduped: eine Kopie, angular-eslint
  nutzt dieselbe); **F2** `conftest.py` in mypy-`files` ergänzt (7 Dateien,
  strict grün). Fix-Commit separat; kein erneuter Vollreview nötig (R1-Bedingung).
- **Abschlussreview R2**: läuft (Frisch-Klon/Lock-Awareness/Gate-Robustheit).

### D01.1 · F01 „Veraltete Werte sichtbar machen" (Veraltet-Banner) — ENTWURF (Plant, Review folgt nach B06)

**Beobachtbares Ergebnis**: Ist der letzte erfolgreiche Roboter-Stand älter
als 60 s und der Roboter nicht offline, erscheint der Veraltet-Banner mit
relativer Zeit — **auch bei idle** (F01-Matrix). Priorität Offline > Veraltet:
es gibt genau einen Roboter-Zustandsbanner. Der Stand-Zeitstempel in der Karte
bleibt (absolut). Farbvokabular: `--warn`-Token (styles.css, „ab D01"),
Dark-Paar mit geprüftem Kontrast (D00-Regeln).

**Betroffene Dateien (vermutet)**: `web/src/app/app.ts` (Vergangenheits-Signal
+ tickender Timer für relative Zeit), `app.html` (Banner im banner-area),
`app.css` (Warn-Paar Dark), `web/tests/robot.spec.ts` (neue Tests,
`page.clock` für Determinismus), STATUS.md + F01-Matrixzeile. Backend
unverändert (Veraltet ist reine Client-Sicht auf `robotStand`).

**Akzeptanzfälle (Vorentwurf, max. 3)**:
1. Erfolg + `page.clock` >60 s ohne neuen Erfolg → Veraltet-Banner mit
   relativer Zeit sichtbar, Karte nicht ausgegraut; ein 503 danach →
   Offline-Banner übernimmt (genau ein Zustandsbanner, Priorität belegt).
2. Idle-Fall: stale Daten bei `idle` zeigen den Banner (Matrix F01 „allgemein").
3. Erholung: neuer 200-Response räumt den Banner ab und setzt die
  _relative Zeit_ neu.

**Offene Punkte für den Planreview**: Wortlaut des Banners (deutsch, ohne
„veraltet"-Jargon-Konflikt mit §S5-Vokabular); Tick-Intervall (1 s?) und
Leak-Handling; `role` des Banners (alert vs. status); ob relative Zeit auch
den Offline-Banner verbessert („letzter bekannter Stand: vor 2 Min") oder
der absolut Timestamp bleibt (C01-Entscheidungsgründe).

### D00 (GEPRÜFT) — Plan extern: `docs/ui-richtung-d00.md` Rev 3 (FREIGEGEBEN)

Umsetzung laut Rev 3 §8: `app.css` (Dark-Tokens, Header-Punkt + Label,
Badge-Dark-Paar, Sidebar), `app.html` (Kerndaten-Karte aus dem `@switch` in
die Shell; Erfolgs-Banner entfällt), `app.ts` (Punktfarben + Service-Zustand
null/ok/Fehler für den Header-Punkt). Test-Updates: 3 Far-Assertions,
„Dienst ok"-Umbau in health.spec Tests 1+5 und robot.spec Test 11, neu
health.spec Test 6 (kein Punkt vor erstem Response) + robot.spec Test 13
(Karten-Persistenz). Landung `0132447` + border-box-Fix `5d1f3f2` +
Review-Fixes `892c5cb`; Nachweise im D00-Prüfprotokoll +
D00-Abschlussreview-Fix-Protokoll unten.

### C01 · Simulator hinter dem Gerätevertrag — wechselnder Status, reproduzierbarer Abbruch, Modus-Kennzeichnung — GEPRÜFT (Rev 2)

**Beobachtbares Ergebnis**: `GET /api/status` liefert `{mode:"simulator", robot:{state, battery_percent}}`
(200). Der Simulator startet mit Initialzustand aus dem Konstruktor (Default `idle`,
Batterie 100) und schreitet pro Abruf deterministisch fort: Zyklus
idle → cleaning → returning_home → charging (Zustandsnamen aus `RoborockStateCode`,
Beleg v7.42.4 `v1_code_mappings.py:449–465`); Batterie −1 bei cleaning/returning_home,
+2 bei charging, 0 bei idle, Clamp 0–100. Reproduzierbarer Verbindungsabbruch: jeder
5. Abruf → 503 `{mode, error:"robot_unreachable"}` (Zähler schreitet bei jedem Abruf
fort, auch bei fehlschlagenden; der fehlschlagende Abruf lässt den Zyklus stehen),
der 6. erholt sich. UI: Statuskarte (Zustand + Batterie + Stand-Zeitstempel des
letzten Erfolgs); graues „Simulator"-Badge (B01a-Platzierung) aus einem persistierten
Modus-Signal — bleibt bei 503 sichtbar (jeder Body, auch der 503, trägt `mode`);
Roboter-Fehlerbanner „Keine Verbindung zum Roboter — letzter bekannter Stand: HH:MM:SS"
ohne Retry-Button (Polling läuft alle 5 s weiter, erholt sich automatisch — bewusste
Vertragsteilung zu B02); Health-Banner und Roboter-Banner koexistieren gestapelt
(Roboter-Banner oben, Entwurf-Position). Veraltet-Banner (>60 s): bewusst auf
D01/F01 verschoben — mit 5-s-Polling ist >60 s im Normalbetrieb unerreichbar; die
Stand-Zeile deckt das Mockup ab, Offline hat Vorrang (Entwurf §2).
**Wording-Sync (R1-N4)**: Der Plan nannte „Roboter nicht erreichbar"; final ist
„Keine Verbindung zum Roboter" wie der Gesamtentwurf §2 (differenziert den
Health-Banner „Dienst nicht erreichbar" bei Stapelung; deklariert in
Entwurf-Rev 3 §5).

**Betroffene Dateien**:
- Neu: `server/robot.py` (Modelle + `RobotProvider`-Protocol + `SimulatedRobot` —
  eine Datei statt vier Modulen, Befund R1-F3; Aufsplitten erst bei echtem Bedarf
  ab C02/D01); `web/src/app/robot.ts`, `web/src/app/robot.service.ts` (spiegelt
  health.ts/health.service.ts); `web/tests/robot.spec.ts`; `tests/test_robot.py`.
- Geändert: `server/app.py` (`/api/status`, Modus-Verdrahtung, Startup-Validierung),
  `compose.yaml` (`environment: ROBOROCK_MODE` — Regler im Container-Pfad erreichbar),
  `web/src/app/app.ts`, `app.html`, `app.css` (Statuskarte + Badge + Roboter-Banner),
  `README.md` (Modus-Doku + `.env`-Lücke), STATUS.md (F01-Zeile).

**Akzeptanzfälle** (max. 3):
1. Backend-Vertrag (pytest, `tests/test_robot.py`): 200 `{mode:"simulator",
   robot:{state, battery_percent}}`; ab Initial idle/100 vier aufeinanderfolgende
   Abrufe → cleaning/99, returning_home/98, charging/100, idle/100; 5. Abruf →
   503 `{mode:"simulator", error:"robot_unreachable"}`, 6. → 200 cleaning/99
   (Zyklus steht nach dem Abbruch); Clamp: 20 Abrufe ab Initial 100 bzw. 1 →
   Batterie immer in [0,100], erster cleaning-Abruf ab Initial 1 → 0; zwei
   Instanzen haben unabhängige Zähler/Zustände; Modus-Validierung: Default
   `simulator`, `device` → Startup-Fehler mit C02-Verweis, unbekannter Wert →
   Startup-Fehler (Tests nutzen den Konstruktor, nicht die Env-Var).
2. UI (Playwright, touch-390 + desktop-1280, `/api/status` gemockt wie health.spec):
   Badge „Simulator" in beiden Viewports sichtbar (Smartphone: rechts in der
   Titelzeile; Desktop: Seitenleiste unter dem App-Titel — B01a-Platzierung);
   Statuskarte zeigt Zustand + Batterie + Stand-Zeitstempel; gemockter 503 →
   Roboter-Banner „Keine Verbindung zum Roboter" mit letztem bekannten Stand, Badge
   bleibt sichtbar (Explizit-Assert), kein Retry-Button, gemockter Erfolg räumt
   das Banner ab; gemocktes `mode:"device"` → kein Badge; Health-Banner +
   Roboter-Banner koexistieren gestapelt (beide Fehler gemockt).
3. Modus-Ehrlichkeit: Badge nur bei `mode==="simulator"`, Modus stammt aus dem
   Response-Body (nie ein Fehler-Fallback); `ROBOROCK_MODE` in compose.yaml
   verdrahtet und im README dokumentiert; `.env` (ROBOROCK_USER/PASS) bewusst
   ungelesen in C01 (Lücke für C02, explizit markiert); F01-Matrixzeile:
   C01 liefert Status/Akku/Tätigkeit/Verbindungszustand + Stand-Zeitstempel,
   Aktualitäts-/Veraltet-Banner bleibt offen → D01/F01.

**Prüfkommandos**: `uv run pytest -q`; `curl -s localhost:8000/api/status` sechs
× (Muster cleaning, returning_home, charging, idle, 503, cleaning);
`cd web && npx playwright test tests/robot.spec.ts`; `task test`; Munim/Safari-
Durchlauf am echten Stack (Badge + wechselnde Werte + Abbruchbanner); für die
kurze Nachstellung des Abbruchs im Browser `ROBOROCK_SIMULATOR_INTERRUPT_EVERY=2`
(default 5 → Abbruch erst alle 25 s bei 5-s-Polling).

**Entscheidungen im Plan** (für Reviewer):
- Zyklus pro Abruf (deterministisch) statt Wanduhrzeit; Initialzustand, Batterie
  und Abbruchintervall als Konstruktionsparameter (Testbarkeit).
- Zustandsnamen = `RoborockStateCode` (returning_home statt erfundenem returning);
  deutscher UI-Text (Vorschlag: idle „Bereit", cleaning „Reinigt",
  returning_home „Rückkehr zur Basis", charging „Lädt") final im C01.2-UI-Entwurf.
- `battery_percent` im Vertrag = int 0–100; echtes Gerät liefert `StatusV2.battery`
  als `int | None` (Beleg `v1_containers.py:118`) — None-Mapping ist C02-Aufgabe,
  in `robot.py` dokumentiert. Simulator liefert nie None.
- Abbruch alle 5. Abrufe (`ROBOROCK_SIMULATOR_INTERRUPT_EVERY`, Default 5);
  Zähler schreitet bei jedem Abruf fort (auch fehlschlagenden) → strikt periodisch;
  der fehlschlagende Abruf lässt den Zyklus stehen (bewusst: unbekannte Antwort).
- Status-Polling 5 s; Roboter-Banner ohne Retry-Button, Polling läuft im Fehlerfall
  weiter (bewusste Vertragsteilung zu B02 — dort bleibt der manuelle Retry).
- Badge aus persistiertem Modus-Signal (200- und 503-Body tragen beide `mode`);
  vor dem ersten Response kein Badge; bei 503 bleibt es sichtbar („jederzeit
  gekennzeichnet", Entwurf Zeile 13).
- Banner-Koexistenz: Health- und Roboter-Banner gestapelt, Roboter-Banner oben
  (Entwurf-Position); final im C01.2-UI-Entwurf prüfen.
- Veraltet-Banner (>60 s, auch idle) auf D01/F01 verschoben (Begründung oben).
- Backend eine Datei `server/robot.py` (R1-F3); Frontend robot.ts + robot.service.ts
  spiegelt health (belegtes Muster).
- Modus: Gültigmenge heute `{simulator}`; `device` ist bekannt-but-unimplementiert
  → eigener Startup-Fehler mit C02-Verweis; `compose.yaml` verdrahtet
  `ROBOROCK_MODE` (Default simulator); `.env` in C01 bewusst nicht gelesen.

**Teilaufgaben**:
- C01.1 Backend: `server/robot.py` (Vertrag + Simulator) + `/api/status` +
  Modus-Verdrahtung + Startup-Validierung + compose.yaml + pytest.
- C01.2 UI-Entwurf (Statuskarte, Badge-Platzierung nach B01a, Banner-Koexistenz) +
  zwei UI-Reviewer → Implementierung + Playwright (robot.spec.ts, beide Viewports) +
  Munim/Safari-Durchlauf.
- C01.3 Abschlussreview (zwei kritische Subagenten parallel) + STATUS/README.

**Planreview** (beide Urteile: ÄNDERN, eng; Korrekturen übernommen → ohne
Vollreview implementationfreigabefähig):
- Reviewer 1: F1 Fehlerpfad-UX (Badge bei 503, Polling-Verhalten, Banner-Koexistenz)
  → übernommen (persistiertes Modus-Signal, Polling läuft weiter, kein Retry-Button,
  gestapelte Banner). F2 Startzustand unpinned, F01-Bezug fehlt, „returning" erfunden
  → übernommen (Konstruktionsparameter, F01-Zeile, `returning_home`). F3 Backend-Paket
  überzogen → eine Datei übernommen.
- Reviewer 2: F1 Veraltet/Frische fehlt trotz Entwurf → teilweise übernommen:
  Stand-Zeile + Offline-Banner („letzter bekannter Stand") jetzt, Veraltet-Banner
  bewusst auf D01/F01 (Option b, vom Reviewer zugelassen). F2 „returning" erfunden +
  Battery-None-Fall → übernommen. F3 `ROBOROCK_MODE` unverdrahtet, „device"-Gültigkeit
  mehrdeutig, `.env`-Lücke still → übernommen (Gültigmenge {simulator}, eigener
  Startup-Fehler für device, compose-Verdrahtung, Lücke markiert).
- Kein Befund verworfen; Rev 2 übernimmt die Korrekturen wörtlich. Beide Reviewer
  stufen den Stand nach Übernahme als ohne Vollreview implementationfreigabefähig ein.

**Status**: **GEPRÜFT (Rev 2)** — C01.1 Backend fertig (137377f, pytest 18/18,
Muster 200×4/503/200 live belegt, `device`-Startup-Fehler live). C01.2:
Entwurf Rev 3 (`3715937`); Re-Check-Kurzzüge erledigt (R1 FREIGABE, R2 ÄNDERN
eng — Rev 3 erfüllt beide); **Implementierung fertig und bestanden**
(62 Tests grün damals — pytest 18 + Playwright 44; Munim/Safari-Durchlauf
bestanden, siehe C01.2-Prüfprotokoll).
**Offener Punkt für C01.3**: `task status` zeigt den Modus noch als Platzhalter
(Taskfile.yml Zeile ~119) — Verdrahtung auf echten Modus nachziehen (Taskfile
steht nicht im freigegebenen C01-Dateumfang, daher hier als Lücke markiert).

### C01.3 · Taskfile-Modus-Lücke + Abschlussreview — GEPRÜFT (Rev 2, Befunde übernommen)

**Beobachtbares Ergebnis**: `task status` auf laufendem Stack zeigt den echten
Modus und die echte Geräteverbindung statt der Platzhalter
„folgt mit C01/C02". Quelle ist der bestehende Device-Vertrag `/api/status`
(200: `{mode, robot:{state, battery_percent}}`; 503: `{mode, error}`).
Kein neuer Endpunkt, keine neuen Env-Variablen, keine UI-Änderung → **kein
UI-Review nötig** (nur Taskfile-Text, unsichtbar für die App).

**Betroffene Dateien**: `Taskfile.yml` (status-Task), `README.md`
(**Pflicht** — Zeile 43 „Platzhalter bis C01/C02" und Zeile 125–127 würden
falsch; Review R1-F2/R2-F2), `STATUS.md`.

**Akzeptanzfälle** (max 3):
1. Laufender Stack (Simulator, Health ok): `task status` zeigt `Zustand: läuft`,
   `Modus: simulator` und `Geräteverbindung:` abgeleitet aus `/api/status`
   (verbunden + Zustand, oder ehrlich `robot_unreachable`). Kein
   „folgt mit C01/C02" mehr im Taskfile.
2. Gerätereihe unterbrochen: `task status` zeigt `robot_unreachable`, Modus
   bleibt sichtbar, Task endet ohne Fehler. **Repro gepinnt** (R1-F1/R2-F1):
   `ROBOROCK_SIMULATOR_INTERRUPT_EVERY=1 task stop &&
   ROBOROCK_SIMULATOR_INTERRUPT_EVERY=1 task run` → jeder Abruf ist 503 →
   deterministisch `robot_unreachable`. Hinweis protokolliert: jeder
   `task status`-Lauf bring den Simulator-Zähler einen Schritt weiter.
3. Regression B04: gestoppt / nie gestartet / Daemon tot zeigen weiterhin die
   vier ehrlichen Zustände unverändert.

**Prüfkommandos**:
- `task status` (laufender Stack) → Modus + Geräteverbindung real.
- Repro Fall 2 (s.o.), danach auf Default zurücksetzen.
- `task stop` + `task status` → „gestoppt (Container vorhanden)" unverändert.
- `grep -n "folgt mit" Taskfile.yml` → keine Treffer.
- `grep -n "Platzhalter" README.md` → nur noch der ehrliche C02-Rest
  (Geräteverbindung des echten Geräts), kein Taskfile-Bezug (R1-F2).
- `task test` → 62 passed unverändert (pytest 18 + Playwright 44;
  Regressionssicherung).

**Umsetzung** (Extraktions-Vertrag, R1-F3/R2-F3 festgehalten): Im Health-ok-
Zweig zweites `curl -s --max-time 5 /api/status` — **ohne `-f`** (der 503-Body
ist nötig). Entscheidung am Body, nicht am Statuscode: `"robot"` vorhanden →
verbunden; `"error"` vorhanden → `robot_unreachable`; weder → `unbekannt`.
`mode`/`state`/`error` wertoffen extrahieren (`grep -o` + `cut`, kein auf
`"simulator"` verdrahteter Wert); jedes fehlende/leere Feld → `unbekannt`;
`|| true` auf jedem neuen Curl/Pipe (grep ohne Treffer = Exit 1). FastAPI
rendert kompakt ohne Leerzeichen → Muster ohne `"?`-Variante. Feste
Ausgabezeilen:
- `Modus: simulator`
- `Geräteverbindung: verbunden (Zustand cleaning, Akku 99 %)`
- `Geräteverbindung: robot_unreachable`
- `Geräteverbindung: unbekannt`

**Planreview**: R1 **ÄNDERN** (F1 Repro nicht deterministisch, F2 README
Pflicht, F3 Extraktionsvertrag unter­spezifiziert), R2 **ÄNDERN eng** (F1/F2
gleich, F3 Curl-Flag/Modus-Wertoffenheit). Alle Befunde wörtlich übernommen;
beide stufen den Stand danach als ohne Vollreview umsetzungsfähig ein.

**C01.3-Prüfprotokoll (2026-12-30, live belegt)**:
- Taskfile: Health-ok-Zweig fragt jetzt `/api/status` ab (Curl ohne `-f`),
  entscheidet am Body (`robot` → verbunden, `error` → robot_unreachable,
  weder → unbekannt), Extraktion wertoffen via `grep -o`/`cut` mit `|| true`;
  feste Zeilen wie im Plan verankert. README Zeile 43 + 125–127 aktualisiert.
- **Fall 1** (Default-Stack): `task status` →
  `Modus: simulator` + `Geräteverbindung: verbunden (Zustand
  returning_home, Akku 98 %)` ✓.
- **Fall 2** (Repro `ROBOROCK_SIMULATOR_INTERRUPT_EVERY=1 task stop && … task run`):
  zwei aufeinanderfolgende `task status` → deterministisch
  `Geräteverbindung: robot_unreachable`, Modus sichtbar, kein Fehler ✓.
- **Fall 3** (Regression): `task stop` + `task status` →
  „gestoppt (Container vorhanden)" unverändert ✓.
- Greps: `grep "folgt mit" Taskfile.yml` → keine Treffer;
  `grep "Platzhalter" README.md` → keine Treffer (auch der C02-Rest nutzt
  das Wort nicht mehr) ✓.
- `task test` → **62 passed** (pytest 18 + Playwright 44) — Regressionssicherung ✓.

### C01-Abschlussreview (2026-12-30, zwei kritische Subagenten parallel)

**Diff**: `137377f~1..79a8685` (C01.1–C01.3). Beide Reviewer nur lesend;
R2 führte die Suites selbst aus (pytest 18, Playwright 44).

**Urteile**: R1 **ÄNDERN (eng)** — Abnahme steht, alle Akzeptanzfälle real
belegt; Pflichtkorrektur F1 (Testzähler), F2/F3 schnelle Tests, F4/F5 als
C02-Punkte notiert; nach Korrekturen ohne Vollreview freigabefähig.
R2 **FREIGABE** mit Bedingung (F1+F2 beim Abschluss korrigieren). Keiner
der Befunde widerlegte einen Akzeptanzfall; R2s schwächster Punkt = die
STATUS-Zahlenführung, nicht der Code.

**Befunde → Umsetzung (`57576d2`)**:
- F1 (beide, mittel): Testzähler — „44 passed (18+26)" war die Playwright-
  Schlussserie rückwärts als Gesamtzahl gelesen; richtig: pytest 18 +
  Playwright 44 = 62 (Stand der Reviews), heute nach Korrekturen 20 + 46
  = 66. Alle Vorkommen korrigiert.
- F2 (R1) + R2-F4 (Backend): Batteriebereich 0–100 im Vertrag —
  `RobotStatus.battery_percent` mit `Field(ge=0, le=100)`, Frontend-
  `isRobotStatusResponse` mit Range-Check. Tests: pytest-Range-Test
  (Grenzen 0/100 ok, 150/−1 ValidationError) + robot.spec Test 10 Fall C
  (150 → Platzhalter statt Karte, Badge bleibt).
- F3 (R1): alle vier Labels gepinnt — neuer robot.spec Test 12 fährt den
  Vier-Zustands-Zyklus (idle → cleaning → returning_home → charging),
  beide Viewports.
- R2-F3 + R1-F5: Device-Fail-Fast beim echten Start — pytest-Reload-Test
  (`importlib.reload(server.app)` mit `ROBOROCK_MODE=device` kippt mit
  C02-Verweis); `build_provider("device")`-Meldung trägt jetzt selbst den
  C02-Verweis (R2-F4 „falsche Meldung am falschen Ort").
- R2-F4 (Typen): `mode: RobotMode`-Literal in beiden Response-Models +
  `resolve_mode`/`build_provider` — OpenAPI zeigt Enum statt freiem String.
- C02-Offenpunkte notiert: Polling ohne Timeout (R1-F4), None-Mapping der
  echten Batterie (`server/robot.py`-Doku).

**Abschluss**: C01 → **GEPRÜFT**. `task test` → **66 passed** (pytest 20 +
Playwright 46 = robot 12 + navigation 6 + health 5 Fälle × 2 Viewports).

### B02 · Angular: echter Health-Zustand + verständlicher Verbindungsfehler — GEPRÜFT

**Beobachtbares Ergebnis**: Die Angular-App (strikt typisiertes TypeScript, deutsch) wird von
FastAPI same-origin ausgeliefert (statische Dateien unter `/`, `/api/health` daneben — exakt wie
später in B03) und zeigt:
1. **Freigegebene Shell (Entwurf Rev 3)**: Titel „Roborock Local", Navigation mit drei Einträgen
   (Smartphone Bottom-Tab-Leiste, Desktop Seitenleiste), `focus-visible`-Ring.
2. **Echter Health-Zustand**: Abruf von `GET /api/health` → bei 200 `{"status":"ok"}` sichtbarer
   Zustandsbereich „Dienst ok" (Erfolg-Paar `#dcfce7`/`#166534`). Sonst — Route-Abort, 500 oder
   fremder Body — Fehlerbanner „Dienst nicht erreichbar" (Fehler-Paar `#fee2e2`/`#991b1b`) mit
   Button „Erneut versuchen" (manuell, bleibt bis erfolgreiche Antwort; §2-Dienst-Erweiterung).
   Vertragsregel: alles außer 200 + `status:"ok"` landet im Fehlerpfad.
3. **Ehrliche Grenzen**: kein Gerätezustand (Health hat bewusst nur `status`; Roboter-Status
   kommt mit C01/D01) — Karte/Einstellungen als ehrliche Platzhalter (Hinweis-Look),
   Simulator-Badge verborgen (kein Simulator-Modus bis C01).

**Betroffene Dateien**: `web/` (neu: Angular-App mit `angular.json` `outputPath: "dist/browser"`,
package.json + Lockfile, strikte tsconfig, App-Shell, typed Health-Service, drei View-Komponenten),
`server/app.py` (Mount-Logik in testbarer Funktion: Mount **nur bei existierendem**
`web/dist/browser`, **nach** den `/api`-Routen — sonst verschluckt StaticFiles `/api/health`;
SPA-Fallback; sonst unverändert), Playwright-Config + Specs (zwei Viewport-Projekte), STATUS.md.
`.gitignore`: keine Änderung — verifiziert, alle Einträge (`node_modules/`, `dist/`, `.angular/`,
`playwright-report/`, `test-results/`) bereits vorhanden. Kein Fremdcheckout.

**Teilaufgaben**:
1. **B02.1 Scaffold**: Angular-App in `web/` (strict TS; Pins: Angular 22.3.4, CLI +
   build-angular 22.3.2, TypeScript **6.0.3** [Peer `>=6.0 <6.1`, nicht 7.x], rxjs 7.8.2,
   zone.js 0.16.4); Build nach `web/dist/browser` über `angular.json`-`outputPath`;
   Playwright-Config mit zwei Projekten: `touch-390` (390×844, hasTouch) und `desktop-1280`
   (1280×800). Prüfen: `npm run build` erzeugt Dist; `npx playwright install chromium` +
   `npx playwright test` läuft (erst rot).
2. **B02.2 Health-Anzeige + Fehlerpfad**: typed `HealthResponse { status: "ok" }` (spiegelt den
   B01-Vertrag); Abruf beim Laden; Erfolgs-Zustand; Fehlerbanner + Retry. Tests je Viewport:
   Erfolg gegen echtes `/api/health`; Route-Abort; `route.fulfill({ status: 500 })` — je Fall
   exakter deutscher Satz-Assert; Retry-Button löst neuen Abruf aus.
3. **B02.3 Shell/Navigation + Tastatur**: Bottom-Tabs vs. Seitenleiste je Viewport; Tab-Reihenfolge
   gem. §2b; Tab erreicht den Primärzustand; Platzhalter ohne erfundene Geräteinhalte. Tests je
   Viewport (Nav sichtbar, Fokus sichtbar, keine erfundenen Felder).
4. **B02.4 Munim/Safari-Durchlauf** am finalen Stand (breit + schmal, vor/nach der Aktion),
   Nachweis in STATUS.md; Playwright bleibt die dauerhafte Abdeckung.

**Akzeptanzfälle** (max. 3):
1. App zeigt den echten Health-Zustand: 200 + `ok` → sichtbarer „Dienst ok"-Zustand;
   Route-Abort und 500 → Fehlerbanner „Dienst nicht erreichbar" mit „Erneut versuchen".
   Je Viewport als dauerhafte Playwright-Tests (drei Fälle, exakter Satz-Assert).
2. Shell entspricht Entwurf Rev 3: drei Nav-Einträge in beiden Viewports (Bottom-Tabs /
   Seitenleiste), Fokus sichtbar; kein erfundener Gerätezustand (Health liefert nur `status`),
   Badge verborgen.
3. Reproduzierbar aus dem Repo: Lockfile committet → Setup einmalig mit Netz (`npm ci`,
   `npx playwright install chromium`); Tests und Dienststart danach ohne Internet (webServer =
   lokales uvicorn). Python-Regression `uv run pytest -q` bleibt grün — **auch ohne Dist**
   (`rm -rf web/dist && uv run pytest -q`, frischer Klon).

**Prüfkommandos**: `cd web && npm ci && npm run build && npx playwright install chromium &&
npx playwright test`; `uv run pytest -q`; frischer Klon: `rm -rf web/dist && uv run pytest -q`;
Smoke: `uv run uvicorn server.app:app --port 8000` + `curl -sf localhost:8000/` (index.html) +
`curl -sf localhost:8000/api/health` (`{"status":"ok"}`).

**Entscheidungen im Plan** (Prüfung durch Reviewer — beide ÄNDERN, alle Befunde übernommen):
- Frontend-Verzeichnis `web/`; FastAPI mounted `web/dist/browser` mit SPA-Fallback (same-origin
  wie Produktion; kein Dev-Proxy, Tests deterministisch gegen einen Server). Mount nur bei
  existierendem Dist (testbare Funktion + Test mit tmp_path), registriert **nach** den `/api`-
  Routen; `angular.json` setzt `outputPath: "dist/browser"` (Pfad deterministisch, unabhängig
  vom Projektnamen).
- Angular 22.3.4 / CLI 22.3.2; TypeScript **6.0.3** (Peer von build-angular `>=6.0 <6.1` —
  nicht 7.x); zone.js 0.16.4; rxjs 7.8.2; Lockfile committet.
- Playwright 1.66.1: Chromium (+ WebKit optional als Safari-Näherung; echtes Safari bleibt der
  Munim-Durchlauf). Zwei Viewport-Projekte, `webServer` startet uvicorn.
- Retry-Button im Fehlerbanner: ja (Entwurf §2 „Erneut versuchen"), kein Auto-Retry-Timer
  (keine erfundene Policy; manueller Retry). Banner bleibt bis erfolgreiche Antwort.
- Dienst-Banner = bewusste Erweiterung von Entwurf §2 (Roboter-Banner bleiben für C01+);
  in `docs/ui-entwurf.md` §2 als eine Zeile ergänzt. Beide Planreviewer: reine Ergänzung ohne
  Layout-Änderung → kein erneuter UI-Review nötig (protokolliert).

**Planreview** (2026-12-30, zwei kritische Subagenten parallel):
- Reviewer 1: **ÄNDERN (eng)** — F1 (schwer): Statischer Mount kippt Python-Tests ohne Dist
  (`check_dir=True` → RuntimeError beim Import) → testbare Mount-Funktion, nur bei
  existierendem Dist, Test mit tmp_path + Frisch-Klon-Prüfkommando. F2 (mittel): Banner-Farbtext
  nicht im freigegebenen Entwurf (grau = Offline-Roboter-Banner; „Erneut versuchen" gehört zum
  Fehler-Banner) → Fehler-Paar + exakter Satz + §2-Ergänzung. F3 (leicht): „ohne Internet"-
  Behauptung + fehlendes `npx playwright install chromium` → Umformulierung + Command.
  Nebenbefund: `.gitignore`-Einträge alle vorhanden → verifiziert, keine Änderung.
- Reviewer 2: **ÄNDERN (eng)** — F1: Fehlerpfad deckt nur „nicht erreichbar" ab, fehlt
  „antwortet falsch" (500/fremder Body) → dritter Testfall + Vertragsregel „alles außer
  200 + `ok` → Fehlerpfad". F2 (= R1-F3): Setup-vs-Betrieb-Wortlaut. F3: Mount-Pfad ohne
  `outputPath` nicht deterministisch + Mount muss nach den `/api`-Routen kommen →
  outputPath-Entscheidung + Order-Regel + Smoke-Curls. Minor: Entwurfs-Header „Revision 2"
  veraltet → auf Rev 3 korrigiert; Dienst-Zustand als bewusste Erweiterung dokumentiert.
- Urteil beider: nach diesen Korrekturen (alle im Plantext/§2, keine Codeänderung) ohne
  erneuten Vollreview **implementationfreigabefähig** → Umsetzung startet.

### B03 · Compose-Dienst liefert gebaute Oberfläche und API — GEPRÜFT (2026-12-30)

**Beobachtbares Ergebnis**: `docker-compose up -d --build` aus dem Repo-Root startet einen
einzigen Dienst. Browser auf `http://<host>:8000/` bekommt die Angular-App (same-origin),
`/api/health` antwortet `{"status":"ok"}`, `docker-compose ps` meldet `healthy`. Kein
Node-Entwicklungsserver, kein Broker, keine Datenbank, kein privilegierter Modus.

**Betroffene Dateien**: `Dockerfile` (neu, mehrstufig: `node:22-slim` baut Angular →
`python:3.11-slim`-Runtime mit `uv==0.13.4`, `uv sync --frozen --no-dev`), `.dockerignore` (neu),
`compose.yaml` (neu, ein Service, Port 8000, Python-Healthcheck), STATUS.md.
`server/app.py` und `web/` bleiben unverändert — der Mount aus B02.2 liefert im Image
dieselbe Auslieferung.

**Akzeptanzfälle** (max. 3):
1. Build + Start: `docker-compose up -d --build` → Dienst läuft; `curl -sf
   localhost:8000/api/health` → `{"status":"ok"}`; `curl -sf localhost:8000/` → Angular-
   index.html (enthält „Roborock Local"); ein JS-Asset lädt vom selben Origin.
2. Health + Form: `docker-compose ps` → `healthy` innerhalb von start_period; im Runtime-
   Image kein node/npm; kein privilegierter Modus; keine Volumes/Broker/DB. Zusätzlich
   (Planreview B03): `docker exec … /app/.venv/bin/python -c "import pytest"` muss mit
   `ModuleNotFoundError` scheitern (keine Dev-Pakete im Runtime-Venv) und ein Start mit
   `--network none` muss denselben Dienst liefern (Offline-Start, E02-Vorwegnahme).
3. Lebenszyklus: `docker-compose down` beendet sauber (idempotent; in B03 keine Daten);
   erneuter Start funktioniert; `docker-compose config` validiert.

**Prüfkommandos**: `docker-compose up -d --build`; `curl -sf localhost:8000/api/health`;
`curl -sf localhost:8000/ | head`; `docker-compose ps`; `docker-compose exec
roborock-local sh -c 'command -v node || echo no-node'`; `docker-compose exec
roborock-local /app/.venv/bin/python -c "import pytest"` (erwartet Fehler); `docker run
-d --rm --network none <image>` + Exec-urlopen-Check (erwartet 200 ok); `docker inspect
<image> --format '{{.Architecture}}'` (erwartet arm64); `docker-compose down` (×2);
`docker-compose config -q`.

**Entscheidungen im Plan** (für Reviewer):
- Basen: `node:22-slim` (Build) + `python:3.11-slim` (Runtime), beide multi-arch arm64;
  lokaler Daemon ist Colima (VM `aarch64`, `colima list`), Pi-Ziel linux/arm64;
  `platform: linux/arm64` im Service macht die Zielarchitektur explicit (Review-Befund).
- `uv==0.13.4` fest via pip; `uv sync --frozen --no-dev --no-install-project` (uv.lock
  committet; keine Dev-Abhängigkeiten im Runtime; kein build-system am Root-Projekt →
  `--no-install-project` vermeidet setuptools-Ratespielerei).
- Healthcheck in purem Python (urllib) — kein curl im Slim-Image; prüft 200 + `status=="ok"`.
- Port 8000 fest (wie lokales uvicorn; B04 kapselt das in `task run/stop/status`).
- Keine Volumes in B03 (noch keine persistenten Daten; `.env`-Zugänge/Daten kommen mit
  C02/B04 — bewusste Lücke, nicht übersehen).
- `docker compose`-Plugin fehlt lokal → `docker-compose`-Binary (v5.6.1); Taskfile (B04)
  muss mit dem Vorhandenen umgehen können.

**Status**: Umgesetzt und verifiziert (Prototyp + Planreview-Korrekturen, siehe
Prüfprotokoll). Laufzeit-CMD ist `/app/.venv/bin/uvicorn` (kein `uv run` — sonst Sync
mit Dev-Gruppe und Netzzwang zur Laufzeit). Nächste Aktion: B04 (Taskfile/README).

### B04 · Taskfile und README: wiederholbarer Lebenszyklus — Rev 2 (GEPRÜFT, f5bf0e8)

**Beobachtbares Ergebnis**: `task status → run → run → status → stop → stop → status`
zeigt durchgehend verständliche Zustände (Daemon tot / gestoppt / läuft mit Health +
URL / Container läuft aber Dienst tot), `task run` ist idempotent (kein erzwungener
Pull/Neubau bei vorhandenem Image), `task test` läuft reproduzierbar ohne
Gerätebewegungen, `task build` baut gezielt neu. README erklärt Voraussetzungen,
Konfiguration, Zugriff, Offline-Installation, Fehlersuche.

**Betroffene Dateien**: `Taskfile.yml` (neu), `README.md` (neu), `compose.yaml`
(ergänzung: explizites `image:`-Feld — Review-Befund, Konfiguration nicht Produktivcode),
STATUS.md.

**Aufgaben (exakt Kleinschreibung)**:
- `task run`: Compose-Befehl per `command -v docker-compose || docker compose` wählen
  (lokal Binary, Pi Plugin). **Daemon-Check vor `up -d`** (klare Meldung bei tottem
  Daemon statt kryptischem Compose-Fehler — Reviewer 2 F2). Existenz-Check gegen den
  **festen Tag `roborock-local:latest`** (`docker image inspect`; fehlt → `compose
  build`, braucht Netz — dokumentiert). `up -d`; wartet **begrenzt** (≤60 s, 2-s-
  Intervall) auf `/api/health` = 200 + `"status":"ok"`; zeigt URL. Bei Timeout:
  `compose ps`-Zustand und **zwei Modi unterscheiden** (Reviewer 1 F3): Container
  healthy aber Port tot → Daemon/Port-Forwarding-Hinweis (Colima: `colima status`,
  ggf. `colima start`); Container nicht healthy → `docker logs`-Auszug. Vorhandenes
  Image wird nie neu gebaut (nur `task build`).
- `task stop`: `compose stop` — idempotent, Container + Image bleiben erhalten
  (bei B03 keine persistenten Daten — README sagt das ehrlich).
- `task status`: **vier ehrliche Zustände** (Reviewer 2 F2): (a) Daemon nicht
  erreichbar → klare Meldung; (b) Container gestoppt bzw. nie gestartet →
  verständlicher Gestoppt-Zustand + Start-Hinweis; (c) laufend + Health ok → Health,
  Modus + Geräteverbindung als Platzhalter „folgt mit C01/C02", URL; (d) Container
  läuft, Dienst antwortet nicht → eigener Zustand mit Health-Check und Logs-Hinweis.
- `task test`: `uv run pytest -q`; dann in `web/`: fehlendes `node_modules` → `npm ci`,
  **immer `npm run build`** (Determinismus: Tests laufen gegen frisch gebauten Dist),
  `npx playwright install chromium` (idempotent — Reviewer 1 F2 / Reviewer 2 F1),
  `npx playwright test`. **Zusammenspiel mit `task run` ehrlich dokumentiert**:
  läuft der Stack, reused Playwright dessen Server (testet dann den Container-Dist);
  Frisch-Pfad = Stack vorher stoppen (`task stop`) → webServer startet uvicorn mit
  frischem Dist. Erste Ausführung braucht Netz (uv-Sync, npm ci, Browser-Cache) —
  einmaliges Setup laut README.
- `task build`: gezielter Image-Neubau (`compose build`, taggt `roborock-local:latest`).

**compose.yaml-Ergänzung** (Review-Befund R1-F1/R2-F3): `image: roborock-local:latest`
→ Tag unabhängig vom Clone-Verzeichnisnamen; Existenz-Check in `task run` und der
README-`save`/`load`-Weg pinnen darauf. Test: Repo in anders benanntes Verzeichnis →
`task run` findet geladenes Image, kein Rebuild.

**Akzeptanzfälle** (max. 3):
1. Lebenszyklus: `task status` → `task run` (Image vorhanden: kein rebuild, URL
   erscheint) → `task run` erneut (idempotent) → `task status` (läuft: health ok +
   URL) → `task stop` → `task stop` (idempotent) → `task status` (gestoppter Zustand
   verständlich). Daemon-tot separately (z. B. `colima stop`): `task run` und
   `task status` geben verständliche Meldung. Modus-Check: `task run` nach
   `docker rmi roborock-local:latest` baut genau einmal; danach kein Rebuild.
2. `task test` grün (pytest 5 + Playwright 22×2 Viewports) ohne Gerätebewegung;
   Frisch-Pfad bei gestopptem Stack: `task stop && rm -rf web/dist web/node_modules &&
   task test` (npm ci + Build + Chromium-Install + Tests) — auf diesem Mac mit
   vorhandenem Browser-Cache, aber Chromium-Install ist im Task verankert.
3. `task build` baut neu (Image-ID ändert sich); README-Kommandos stimmen mit dem
   tatsächlichen Verhalten überein; Offline-Weg belegt: `docker rmi` +
   `docker save roborock-local:latest | docker load` → `task run` ohne Neubau.

**Prüfkommandos**: `task --list`; o.g. Lebenszyklus-Sequenz; `task test`; `task build`;
`docker images | grep roborock`; `task stop && task status`; `docker rmi` + save/load.

**Entscheidungen im Plan** (für Reviewer):
- `task stop` = `compose stop` (nicht `down`): erhält Container/Image, idempotent;
  `restart: unless-stopped` startet einen manuell gestoppten Container nicht selbst
  neu (README nennt das).
- Modus/Geräteverbindung in `task status` = Platzhalter bis C01/C02 (ehrlich wie UI).
- Begrenzte Warteschleife in `run` (60 s) statt unbegrenzt; Diagnose bei Timeout
  unterscheidet healthy-but-unreachable (Daemon/Port) von unhealthy (Logs).
- Compose-Befehl-Erkennung: Binary vor Plugin (lokal v5.6.1 ohne Plugin; Pi hat Plugin).
- Explizites `image:` in compose.yaml statt `name:`/COMPOSE_PROJECT_NAME: der Tag ist
  das, woran Existenz-Check und save/load hängen; Container-Name bleibt verzeichnis-
  abgeleitet (unkritisch).
- README deutsch; `.env` existiert aber wird vom Dienst **noch nicht gelesen**
  (Zugänge folgen mit C02) — README suggiert das nicht; LAN-Zugriff
  `http://<pi-ip>:8000` neben localhost; x86-Hosts: Emulationshinweis für arm64-Image;
  erste `task test`/`task run`-Builds brauchen Netz (einmaliges Setup).

**Planreview 2026-12-30 (zwei kritische Subagenten parallel)**:
- Reviewer 1: **ÄNDERN** — F1 (stärkster): Image-Tag verzeichnisabhängig (kein
  `image:`-Feld; Tag = `<Projekt>-<Service>`) → Existenz-Check/save/load brechen bei
  umbenanntem Clone. F2: `task test` überspringt Chromium-Install (lokal überlebt es
  im globalen Cache → Akzeptanzfall 2 maskiert Frische). F3: Timeout-Diagnose kennt
  den belegten Colima-Fehlermodus (Container healthy, Port-Forwarding tot) nicht.
- Reviewer 2: **ÄNDERN** — F1: Frisch-Pfad unvollständig (Chromium-Install fehlt;
  `reuseExistingServer: !CI` → bei laufendem Stack testet Playwright den Container-
  Dist statt frisch gebautem; Zusammenspiel mit `task run` undefiniert). F2: vierter
  Zustand „Container läuft, Dienst tot" fehlt; `task run` hat keinen Daemon-Check vor
  `up -d`. F3: Projektnamen/Tag fixieren für save/load.
- **Meine Entscheidung**: Beide Kernbefunde zusammengeführt — explizites
  `image: roborock-local:latest` (R1-F1/R2-F3), `npx playwright install chromium` im
  Task + immer `npm run build` + dokumentiertes Zusammenspiel (R1-F2/R2-F1), Daemon-
  Check in `run` + vierter Zustand + Timeout-Diagnose mit zwei Modi (R1-F3/R2-F2).
  Randnotizen R2 (`.env`-Ehrlichkeit, LAN-Adresse, Emulation, einmaliges Netz-Setup,
  stop-vs-down-Datenfrage) als README-Pflichten übernommen. Beide Reviewer: nach
  Umsetzung ohne Vollreview freigabefähig → direkt Umsetzung.

**Status**: GEPRÜFT (f5bf0e8, gepusht). Abschlussreview: R1 ÄNDERN (F1–F6 umgesetzt +
re-verifiziert), R2 ÄNDERN (Befund A Escaping-Fix + Abnahmetest Port-blockiert bestanden;
Befund B README-Satz). Finale Regression: pytest 5, Playwright 22, Lebenszyklus clean.

### B05 · Zielimage für Pi bauen, starten und Oberfläche vom LAN aus prüfen

**Beobachtbares Ergebnis**: Das linux/arm64-Image läuft auf diesem Host und ist vom LAN
aus erreichbar (Health, Titel, Assets same-origin über die LAN-IP, nicht nur
127.0.0.1). Architektur und Testumgebung sind dokumentiert. Echter Pi-Test als eigener
Nachweis **zurückgestellt per Nutzerentscheid** (lokale Entwicklung, Pi im Hinterkopf);
Pi-Voraussetzungen als dokumentierte Annahmen.

**Betroffene Dateien**: `compose.yaml`/`Dockerfile` (nur Prüfung, kein Neubau erwartet),
`README.md` (Architektur-/Testumgebungs-Abschnitt), STATUS.md.

**Akzeptanzfälle** (max. 3) — Rev 2 nach Planreview R1:
1. LAN-Erreichbarkeit (zwei Beweis-Schichten, R1-F1): `task run` →
   (a) Host-seitig `curl http://<lan-ip>:8000/api/health` = 200 `{"status":"ok"}`
   **plus** `lsof -nP -iTCP:8000 -sTCP:LISTEN` zeigt `*:8000` (alle Interfaces,
   ssh-Mux-Proxy von Colima — die eigentliche Risikoquelle, nicht die compose-Zeile);
   (b) Titel + Asset über die LAN-IP 200 same-origin. Playwright-Smoke gegen die
   LAN-IP (R1-F2, Mechanismus konkret): `E2E_BASE_URL`-Override in
   `web/playwright.config.ts` (Default bleibt 127.0.0.1, CI unverändert) + einmaliger
   Lauf von `health.spec.ts` gegen `http://<lan-ip>:8000` — kein dauerhafter Test.
2. Architektur-Beleg: `docker image inspect roborock-local:latest` → arch=arm64;
   Build auf diesem Host nativ (Apple Silicon) — Emulation nur für x86-Hosts;
   README nennt Architektur + Testumgebung (Mac/Colima arm64 vs. Pi arm64).
3. Pi-Test: **ZURÜCKGESTELLT per Nutzerentscheid 2026-12-30** („noch nicht
   pi-spezifisch machen, nichts deployen, einfach lokal entwickeln mit dem Pi im
   Hinterkopf"). Der echte Pi-Test (Startzeit, Speicher, zweites Gerät) bleibt als
   offener Nachweis dokumentiert; Pi-Voraussetzungen (Docker, compose-Plugin, task,
   save/load-Pfad) stehen als Annahmen im README. **Belege (2026-12-30)**:
   ARP zeigt drei Pi-OUIs (192.168.178.135 = b8:27:eb; .106/.108 = dc:a6:32);
   `ssh pi@192.168.178.135` → „Permission denied (publickey,password)" = SSH-Server
   alive, aber kein Key-Zugriff; `raspberrypi.local` löst nicht auf (mDNS aus).

**Prüfkommandos**: `uname -m`; `ipconfig getifaddr en0`; `task run`; `curl` gegen die
LAN-IP; `lsof -nP -iTCP:8000 -sTCP:LISTEN` (Erwartung `*:8000`); `docker image inspect
-f '{{.Architecture}}' roborock-local:latest`; einmalig
`cd web && E2E_BASE_URL=http://<lan-ip>:8000 npx playwright test tests/health.spec.ts`
(R2-F1: Playwright-Config existiert nur in `web/` — vom Root greift der Override nicht;
bei Umsetzung gegenprüfen: root-Lauf schlägt fehl, web-Lauf grün gegen den Stack).
Pi-Messung (`task run` auf dem Pi + echte Messung; dort wäre `docker stats` das
richtige Instrument — direkte Container-Messung ohne VM-Schicht) **zurückgestellt
mit Fall 3** (R2-F2).

**Entscheidungen im Plan** (für Reviewer):
- Kein buildx-Neubau nötig: compose-`platform: linux/arm64` + nativer arm64-Host
  (Mac Apple Silicon) → Bild ist bereits Pi-tauglich; B03 hat arch=arm64 belegt.
- LAN-Check über die echte LAN-IP des Mac, **zweisichtig** (R1-F1): compose-Port
  `8000:8000` belegt nur die VM-Seite; der Host-seitige ssh-Mux-Proxy ist die
  bereits zweimal ausgefallene Risikoquelle → Primärbeleg = curl gegen LAN-IP +
  lsof `*:8000`. Beweisstärke ehrlich stufen: „host-seitig belegt; zweites Gerät
  ausstehend" in README/STATUS.
- Playwright-LAN-Smoke via `E2E_BASE_URL`-Override (R1-F2): Default/CI unverändert,
  einmaliger Lauf gegen LAN-IP als Abnahmenevidenz, kein dauerhafter Test.
- Startzeit/Speicher auf dem Pi nur mit echten Messwerten — **zurückgestellt mit
  Fall 3** (R2-F2); README-Label „Testumgebung Mac/Colima arm64" für alle lokalen
  Zahlen; keine Behauptung ohne Hardware (Leitplanke, R1-F3). `docker stats` misst
  den Container (cgroup): auf dem Pi das richtige Instrument (keine VM-Schicht),
  auf dem Mac nur mit Testumgebungs-Label (R2-F2-Präzisierung).

**Planreview 2026-12-30 (zwei kritische Subagenten parallel)**:
- Reviewer 1: **ÄNDERN** (enger Schnitt — Präzisierungen, kein Umbau). F1: LAN-Beleg
  zitierte die VM-Seite (compose-Zeile), eigentliche Risikoquelle ist der Colima-
  Host-Proxy (ssh-Mux, in B03/B04 bereits ausgefallen) → zweisichtiger Beleg
  (curl LAN-IP + lsof `*:8000`). F2: „Playwright-Smoke gegen LAN-IP" undefiniert
  (`baseURL` hardcodet 127.0.0.1) → `E2E_BASE_URL`-Override benannt. F3: Mac-/Pi-
  Messwerte vermischen sich (`docker stats` misst Colima-VM) + README-Veraltung →
  explizites Label + konkrete BLOCKIERT-Anfrage.
- Reviewer 2 (Betriebs-/Offline-Perspektive): **ÄNDERN** (enger Schnitt). F1 (mittel):
  Smoke-Kommando lief von falschem cwd — Config existiert nur in `web/`, Root-Lauf
  schlägt fehl (live verifiziert: „did not expect test()" vs. web-Lauf listet korrekt)
  → cwd pinnen: `cd web && E2E_BASE_URL=… npx playwright test tests/health.spec.ts`.
  F2 (niedrig): Rev-2-Pi-Restzeilen widersprechen zurückgestelltem Fall 3 +
  `docker stats`-Formulierung („misst Colima-VM" → misst Container/cgroup; auf dem Pi
  das richtige Instrument) → als zurückgestellt markiert + Formulierung korrigiert.
  Stärkster Ausgangsbefund (Pi-Messprotokollierung) wurde durch die Fall-3-
  Zurückstellung hinfällig.
- **Nutzerentscheid 2026-12-30**: kein Pi-spezifischer Umbau, nichts deployen; lokal
  entwickeln mit Pi im Hinterkopf → Akzeptanzfall 3 per Entscheidung zurückgestellt,
  Scope = Fälle 1+2 + README-Abschnitt (Architektur/Testumgebung, Pi-Voraussetzungen
  als Annahmen). Reviewer 2 bekam den neuen Scope als Follow-up.
- **Meine Entscheidung**: R1 F1–F3 in Rev 2 überführt; R2 F1+F2 hierüber (cwd-Pinning
  + Pi-Restzeilen-Korrektur). Beide Reviewer: nach Korrekturen ohne Vollreview
  freigabefähig → direkt Umsetzung.

**Status**: Rev 4 (freigabefähig ohne Vollreview); **Umsetzung + Akzeptanztests
bestanden, Abschlussreview offen**.
- Fall 1 (LAN-Erreichbarkeit): `curl http://192.168.178.132:8000/api/health` → 200
  `{"status":"ok"}`; Titel + Asset über LAN-IP → 200 same-origin; `lsof` →
  `ssh … TCP *:8000 (LISTEN)` (Host-seitig, alle Interfaces). LAN-Smoke
  `cd web && E2E_BASE_URL=http://192.168.178.132:8000 npx playwright test
  tests/health.spec.ts` → **10/10** (5 health-Fälle × 2 Viewports). Default-
  Regression unverändert **22/22**; `task test` komplett: pytest 5 + Playwright 22 ✓.
  Root-cwd-Gegenprobe (R2-F1): Root-Lauf schlägt weiterhin fehl (Config nur in
  `web/`) — cwd-Pinning belegt.
- Fall 2 (Architektur): `docker image inspect roborock-local:latest` →
  `arch=arm64 os=linux`. README-Abschnitt „Architektur und Testumgebung" ergänzt
  (Mac/Colima-Label für alle lokalen Werte, Pi-Voraussetzungen als Annahmen,
  Beweisstärke „host-seitig belegt; zweites Gerät ausstehend"); ehrliche Lücken
  aktualisiert (Pi-Test zurückgestellt per Nutzerentscheid; zweites Gerät ausstehend).
- Fall 3 (Pi-Test): zurückgestellt per Nutzerentscheid 2026-12-30 — dokumentiert in
  README und hier; echte Messwerte erst bei Hardware-Zugriff.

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

- UI-Bezug: entfällt — A01, A02 und A03 sind reine Recherche ohne sichtbare Änderung. Alle UI-Punkte (Entwurf, Freigabe, Playwright-Suite, Safari-Test) bleiben für den ersten UI-Schritt (B01a) offen.

### A02 · Projektvergleich und Architekturentscheidung (GEPRÜFT 2026-12-30)

**Beobachtbares Ergebnis**: `docs/architektur.md` mit (1) Vergleichstabelle der vier Referenzprojekte
(python-roborock, local_roborock_server, Valetudo, openclaw-roborock-cli) je mit Modellunterstützung
für Qrevo Pro, Lizenz, Nutzen, Cloud-Abhängigkeit, Betriebsort & Ressourcen und Wartbarkeit
(Pinning/Aktivität) — jeweils mit Code-/Doku-Beleg; (2) begründeter
Architekturentscheidung: Basis des eigenen Dienstes (paketierte Bibliothek vs. Codeübernahme),
Weg für Status/Steuerung und Weg für Karte; (3) Entscheidung zur Codeübernahme (ja/nein, mit
Quelle/Revision/Lizenz oder Begründung „kein Takeover").

**Grenzen**: Nur Recherche + Entscheidungsdokument; kein Servicecode, keine Geräteaufrufe, keine UI.
Alle vier Klone liegen in `.references/` (Revisionen im Prüfprotokoll).

**Betroffene Dateien**: `.references/*` (nur Forschung), `docs/architektur.md` (neu),
`THIRD_PARTY.md` (neu, falls Takeover entschieden wird), STATUS.md.

**Akzeptanzfälle** (max. 3):
1. Vergleichstabelle: alle vier Projekte mit Modellunterstützung (Qrevo-Beleg), Lizenzdatei+Revision,
   Nutzen und Cloud-Abhängigkeit (LAN/Broker/Cloud), plus Spalten „Betriebsort & Ressourcen"
   (z. B. Valetudo läuft auf dem Roboter selbst; local_roborock_server = voller Service-Stack mit
   schweren Deps) und „Wartbarkeit" (Pinning: local_roborock_server pinnt `python-roborock==4.20.0`,
   unser Stand ist v7.42.4 → Versionsdrift; Aktivität) — jede Zelle mit konkreter Quelle. Die
   Nutzen-Zelle für local_roborock_server zitiert `tested_vacuums.md:158` **und** die eingeschränkte
   Notiz Zeile 201 (Status-Anzeigeproblem ungeklärt).
2. Architekturentscheidung: Servicebasis und Kartenweg begründet, offene Gerätefrage (C03) benannt,
   Konsequenzen (Was wird übernommen, was wird zur gepinnten Dependency) klar. Der Kartenweg-K3
   zitiert den Zertifikats-/Onboarding-Weg mit Internetbedarf (`README.md:60-63`: DNS-Umschreibung,
   SSL-Zertifikat, zweiter Computer fürs Onboarding) und markiert die Offline-Frage (E02) als offen
   für C02/C03.
3. Takeover-Entscheidung dokumentiert: bei „ja" Quelle/Revision/Pfad/Lizenz/Änderungen in
   THIRD_PARTY.md; bei „nein" Begründung in docs/architektur.md.

**Prüfkommandos**:
- `git -C .references/<projekt> rev-parse HEAD` für alle vier (83980b0…, d8f2f3f…, 4552000…, d0a3b40…).
- `head -2 .references/<projekt>/LICENSE` je Projekt.
- `grep -rin "qrevo" .references/valetudo | wc -l` → 0 (Nichtunterstützung).
- `grep -n "QREVO_PRO" .references/python-roborock/roborock/const.py` → a101.
- `grep -n "QRevo Pro" .references/local_roborock_server/docs/tested_vacuums.md` → Zeile 158.
- `grep -n "python-roborock==" .references/local_roborock_server/pyproject.toml` → `4.20.0` (Zeile 15).
- `sed -n '201p' .references/local_roborock_server/docs/tested_vacuums.md` → eingeschränkte Qrevo-Pro-Notiz.
- `sed -n '60,63p' .references/local_roborock_server/README.md` → DNS-/Zertifikats-/Onboarding-Voraussetzungen.

**Planreview**: general-Subagent (frischer Kontext, nur lesend), 2026-12-30. Urteil: **ÄNDERN**.
Befunde: (1) Entscheidungs-Kriterien aus AGENTS.md (Wartbarkeit, Pi-Ressourcen) fehlten in der
Vergleichstabelle — belegt durch den vollen Service-Stack + Pinning `python-roborock==4.20.0` vs.
unseren Stand v7.42.4; (2) Offline-Annahme des Kartenwegs K3 unbelegt (Zertifikat/Onboarding brauchen
Internet, `README.md:60-63`); (3) Qrevo-Pro-„✅" ist nur Zertifikats-Resultat, Notiz Zeile 201 lässt
das Status-Anzeigeproblem offen.
**Änderungen nach Review**: alle drei umgesetzt — Akzeptanzfall 1 um die beiden Spalten und die
Zeile-201-Zitierungspflicht ergänzt; Akzeptanzfall 2 verlangt Zitat aus README.md:60-63 + offene
Offline-Frage für C02/C03; drei neue Prüfkommandos (Pinning, Zeile 201, README 60-63) aufgenommen.
Alle Belege selbst verifiziert (pyproject.toml:15, tested_vacuums.md:67-71/201, README.md:60-63).
**Re-Review** (gleicher Subagent, Fortsetzung): Urteil **FREIGABE** — alle Korrekturen gegen die
Klone geprüft, kein neuer Gegenbeweis. Implementation freigegeben.

**Deliverable**: `docs/architektur.md` geschrieben (Vergleichstabelle mit sechs Spalten je Projekt,
Architekturentscheidung, Takeover-Entscheidung, offene Punkte, reproduzierbare Quellenprüfung).
Kernentscheidungen: (1) Servicebasis = python-roborock v7.42.4 als gepinnte Dependency
(LAN-Kanal S1 + V1VacuumSimulator, schlank); (2) Status/Steuerung = S1 direktes LAN;
(3) Kartenweg = offen, `MapProvider`-Schnittstelle, C03 entscheidet (direkter LAN-Kartenweg vs.
K3-Angleichung vs. Simulator-only bis dahin); (4) Takeover = nein in A02, Kandidat nur der
Karten-/Snapshot-Teil von local_roborock_server (MIT) falls C03 „nein".
Quellenprüfung: alle Kommandos aus Abschnitt 4 selbst ausgeführt — Treffer korrekt (Revisionen,
Lizenzen, Qrevo-Belege, Pinning, MqttChannel-only, kein LocalChannel im local_roborock_server-Quelltext).
Eine Ungenauigkeit selbst korrigiert: python-roborock-LICENSE hat Leerzeile vorn → `head -3` statt
`head -1`.

**Abschlussreview** (frischer Subagent, nur lesend, alle Zeilenverweise gegen die Klone geprüft):
Urteil **ÄNDERN** — vier Befunde: (1) `rooms.py:67-78` zitiert Segment-ID-Parsing statt der
Cloud-Web-API (korrekt: `rooms.py:10` Import + `:87` web_api-Parameter) — der einzige Befund, der
den Stand kippt; (2) Valetudo-„endet bei" ohne Zusatz missverständlich (Liste fährt mit Viomi V6
ab Zeile 1168 fort); (3) grep-Kommentar verschweigt Zeile 201; (4) optional: Zitierungsort
Beleg- vs. Nutzen-Zelle (Review: keine Pflichtkorrektur, übersprungen).
**Korrekturen** (alle selbst verifiziert und umgesetzt): `rooms.py:10,87` in Tabelle und Abschnitt
2.3; Valetudo-Zelle präzisiert; grep-Kommentar um `:201` ergänzt; neues Prüfkommando
`sed -n '10p;87p' rooms.py` aufgenommen. Reviewer: nach der rooms.py-Korrektur ohne weiteren Review
freigabefähig → **A02 GEPRÜFT**.

### A03 · Modellbezogene App-Funktionen (GEPRÜFT 2026-12-30)

**Beobachtbares Ergebnis**: `docs/funktionen.md` mit der Qrevo-Pro-Funktionsliste jenseits F01–F13:
je Funktion mit (1) ID (F14, F15, …), (2) Abnahmekriterium im Stil der Funktionsmatrix,
(3) Beleg aus Gerätetätigkeiten/Befehlen (python-roborock-Traits, local_roborock_server-Features)
oder verfügbarer App-Dokumentation, (4) ehrlicher Kennzeichnung, falls die Funktion geräteseitig
nicht belegbar ist. Die Funktionsmatrix in STATUS.md erhält die neuen F-IDs mit denselben Spalten.

**Grenzen**: Nur Recherche + Matrix-Erweiterung; kein Servicecode, keine Geräteaufrufe, keine UI.
Quellen: `.references/python-roborock` (Traits/Befehle = was das Gerät kann),
`.references/local_roborock_server` (Features/App-Parität), Roborock-App-Dokumentation online
(Qrevo Pro, App 4.78.02 — Downloads zur Entwicklung erlaubt).

**Betroffene Dateien**: `.references/*` (nur Forschung), `docs/funktionen.md` (neu), STATUS.md.

**Akzeptanzfälle** (max. 3):
1. Jede neue Funktion hat ID, Abnahmekriterium und mindestens eine konkrete Quelle
   (Code-Stelle oder Dokumentationsstelle) **mit Quellen-Ebene**: statisches Product-Feature /
   runtime-Flag (Feature-Bit) / runtime-Dock-Feature / Cloud-API / nur App-Doku.
2. Geräteseitig unbelegte oder unklare Funktionen sind als Lücke/„unklar" gekennzeichnet
   (AGENTS: „Kennzeichne Lücken ehrlich"; „Nicht unterstützt" nur mit Modellbeleg).
3. Funktionsmatrix in STATUS.md ist um alle neuen F-IDs mit Simulator-/Geräte-Spalten ergänzt.

**Prüfkommandos** (reproduzierbare Quellenprüfung, ersetzt Tests bei Recherche):
- `ls .references/python-roborock/roborock/devices/traits/v1/` → 28 Dateien = kanonische Kandidatenliste.
- `grep -rln "requires_feature\|requires_dock_features" .references/python-roborock/roborock/devices/traits/v1/`
  → die 12 optionalen Traits direkt (10 runtime-gegat; customize_clean_mode/obstacle_photos statisch
  auflösbar). Ersetzt die vorherige Keyword-Grep, die nur 4/28 traf.
- `grep -n "new_feature_str_bit\|SWING_ARM" .references/python-roborock/roborock/device_features.py`
  → runtime-Flag-Inventar (fängt z. B. FlexiArm `is_swing_arm_wheel_control_supported`, `:658-660`).
- `ls .references/python-roborock/roborock/web_api/` → Cloud-Webe (jobs/scenes = Routinen, Zeitpläne).
- `grep -rin "drying\|lift\|solution\|wash" .references/local_roborock_server/docs -l`
  → Treffer nur mit Firmware-Vorbehalt pinnen („not universal command recipes", `compatibility_reports.md:120`).
- App-Dokumentation: Roborock-Support-Seite Qrevo Pro (WebFetch, Development-Download).

**Planreview 1** (frischer Subagent, nur lesend, gegen die Klone geprüft): Urteil **ÄNDERN**.
- Befund 1 (kipppunktragend): „Trait existiert" ≠ „Qrevo Pro kann X" — Gating-Ebene fehlt im Plan. Beleg: `child_lock.py:12` (requires_feature), `mop_dryer.py:11-12` (Dock-Features), `v1_containers.py:145`/`device_features.py:335+` (runtime); `routines.py:3,9` cloud-only. Korrektur: Akzeptanzfall 1 ergänzt um Gate-Ebene (V1-Trait + requires_feature/Dock-Feature + Modell-Beleg aus PRODUCT_FEATURE_MAP/App-Doku) und Weg-Klassifikation LAN/Broker/Cloud wie in A01; neues Prüfkommando für PEARL_FEATURES/requires_feature.
- Befund 2: grep-Prüfkommando liefert nur 4/28 Trait-Dateien, case-sensitiv, verliert die Qrevo-relevantesten Kandidaten (dust_collection, wash_towel_mode, routines, dnd, volume, camera, obstacle_photos, consumable, collision_avoidance, clean_summary, valley_electricity_timer, led_status, flow_led_status). Korrektur: `ls` als kanonische Kandidatenliste erklären; grep um die fehlenden Begriffe + `-i` ergänzen oder durch Dateinamen ersetzen.
- Befund 3: local_roborock_server als Funktionsquelle dünn — `compatibility_reports.md:115` matcht nur mit Firmware-Vorbehalt (Zeilen 113-119: „not universal command recipes"), `schedules.md:1-3` selbst „experimentell", `roborock_app.md` = MITM-Optionen. Korrektur: Quelle streichen oder auf konkrete Artefakte mit ehrlicher Kennzeichnung pinnen.
- Sonstiges: Akzeptanzfälle 1–3 prüfbar; F01–F13 überlappen Kandidaten sauber; Grenzen konsistent.

**Planreview 2** (zweiter kritischer Reviewer nach Zwei-Reviewer-Regel, frischer Kontext, nur lesend):
Urteil **ÄNDERN**.
- Befund 1 (stärkster): Kandidaten-Enumeration verfehlt FlexiArm und Scheduling. FlexiArm existiert
  nur als runtime-Flag `is_swing_arm_wheel_control_supported` (`device_features.py:658-660`, Bit 169,
  `:131`), kein Trait/Befehl (grep swing_arm außerhalb device_features: 0). Scheduling = Cloud
  (`web_api/jobs.py:10-13`) + experimentell (`schedules.md:1-3`). Korrektur: eigene F-ID für FlexiArm;
  Prüfkommandos um runtime-Flag-Inventar + `ls web_api/` ergänzen; Akzeptanzfall 1 verlangt
  Quellen-Ebene. → **übernommen** (FlexiArm als F33 neu aufgenommen; Scheduling war bereits F30).
- Befund 2 (bestätigt Reviewer-1-Befund 2): Keyword-Grep ist geraten. Geprüfter Ersatz:
  `grep -rln "requires_feature\|requires_dock_features" traits/v1/` → 12 optionale Traits direkt.
  → **übernommen** (Prüfkommando ersetzt).
- Befund 3: Dock-Typ kommt aus dem **Geräte-Status** (`_dock_type()` liest `status.dock_type`,
  `traits/v1/__init__.py:379-405`, dann `from_dock_type(dock_type, has_am=status.has_am)`,
  `:301-303`) — nicht aus Home-Daten.Dock-Traits sind per LAN discoverbar → Gerätetest belegbar.
  → **übernommen** (Formulierung korrigiert; stärkt LAN-Klassifikation).
- Reviewer 2 bestätigte die Kernfakten (PEARL_FEATURES, a101→PEARLS, Runtime-Bits, Cloud-Routinen,
  obstacle photos, Standard+Customized-Routen). „Nach Umsetzung ohne erneuten Voll-Review
  freigabefähig."

**Änderungen nach Review**: Akzeptanzfall 1 um Quellen-Ebene ergänzt; Prüfkommandos ersetzt/ergänzt
(gated-Trait-Grep, runtime-Flag-Inventar, web_api-Listung, Firmware-Vorbehalt); FlexiArm als F33
aufgenommen; „Home-Daten" → „Geräte-Status (runtime, LAN)" in docs/funktionen.md.

**Abschlussreview** (zwei frische kritische Subagenten parallel gegen `docs/funktionen.md` + Matrix):
- Reviewer 1 (Zeilenverweise/Reproduktion): **ÄNDERN** — drei geringe Korrekturen: F33-Wortlaut
  („Wäschearm" → Matrix-Fassung „Kantenreinigung"); `routines.py:3` → `:4` (UserWebApiClient-Import,
  Doc + Matrix); Präzisierungen (F29 SINGLE_LINE_CAMERA_FEATURES enthält AIRECOGNITION-Einträge;
  schedules.md-Zitat Zeile 3-4; „27 Dateien" → 28; F30-Formulierung „kein Timer-Trait" statt
  „kein lokaler Timer", da SET/GET/DEL_TIMER im Enum stehen, `roborock_typing.py:69,139,212`).
  Alle selbst verifiziert; kein Befund kippt einen Akzeptanzfall.
- Reviewer 2 (Vollständigkeit/Ehrlichkeit): **ÄNDERN** — B1 substanziell: Intelligent Dirt Detection
  hat doch lokale Spuren (Commands `SET/GET_DIRTY_OBJECT_DETECT_STATUS`, `roborock_typing.py:250-251`;
  runtime-Bits 34/56, `device_features.py:422,462`) → als F34 aufgenommen. B2: F32-Weg „LAN (Dock)"
  ohne lokalen Beleg → auf „unklar (Dock-Annahme)" korrigiert, angrenzendes Command
  `APP_EMPTY_RINSE_TANK_WATER` (`roborock_typing.py:254`) genannt. B3: `compatibility_reports.md:119`
  → `:120`. B4: F33-Tippfehler. B5: Vollständigkeits-Mapping (28 Trait-Dateien → zugeordnet) ergänzt.
  B6: irreführendes `:854`-Zitat bei F27 entfernt. Alle selbst verifiziert.
- Beide Reviewer: nach Korrekturen freigabefähig ohne erneuten Voll-Review. Alle Befunde übernommen
  und umgesetzt → **A03 GEPRÜFT**.

### B01 · Health-Endpunkt (AKTIV seit 2026-12-30)

**Beobachtbares Ergebnis**: Erster Code-Task. Ein FastAPI-Dienst (Python ≥ 3.11 per uv-Venv,
gepinnte Dependencies) liefert `GET /api/health`: ohne Roboter, ohne Internet und ohne
Geräteverbindung HTTP 200 mit JSON-Body `{"status": "ok"}`. Der Health-Check prüft nur den Dienst
(AGENTS: „Healthcheck prüft den Dienst. Zeige Geräteverbindung separat") — Gerätezustand ist
**nicht** Teil von `/api/health` und kommt erst mit C01/B02 als eigener Endpoint/Feld.
Ein pytest-Test prüft die Antwort automatisiert (rot → grün).

**Betroffene Dateien** (alle neu): `pyproject.toml` (Dependencies gepinnt: fastapi, uvicorn,
pydantic; requires-python >= 3.11; Dev-Gruppe: pytest, httpx2), `uv.lock` (determinierter Install
für B03/B05, committet), `conftest.py` (Repo-Wurzel in sys.path, damit `server` importierbar ist),
`server/__init__.py`, `server/app.py`
(HTTP-API-Schicht; Gerätekommunikation/Fachlogik bleiben leer bis C01), `tests/test_health.py`.
`.gitignore` braucht keine Änderung — alle Python-Einträge (`__pycache__/`, `*.pyc`, `.venv/`,
`.pytest_cache/`) sind bereits vorhanden (verifiziert); `uv.lock` wird nicht ignoriert.

**Akzeptanzfälle** (max. 3):
1. `GET /api/health` liefert 200 mit `{"status": "ok"}` — Test besteht ohne Roboter, ohne
   Geräteanmeldung (TestClient direkt auf die App) **und mit blockierten ausgehenden Sockets**
   (`socket.connect`/`socket.create_connection` per monkeypatch raising): „ohne Internet" wird
   geprüft statt angenommen.
2. Health enthält keinen Gerätezustand: Antwort-Schlüssel sind genau `{"status"}`; kein
   `device`/`mode`-Feld (Geräteverbindung separat, C01/B02).
3. `uv sync --frozen && uv run pytest` läuft reproduzierbar aus dem Repo ohne globale Pakete
   (`uv.lock` gepinnt, auch für den späteren Image-Build). Rot-zweistufig: erster Lauf scheitert
   beim Import (`ModuleNotFoundError`, Modul existiert nicht); nach leerem FastAPI-Stub an
   404 ≠ 200; nach Implementierung grün — jeweils aus dem erwarteten Grund.

**Prüfkommandos**:
- `uv run pytest -q` → alle Tests grün (nach Implementierung).
- `uv run uvicorn server.app:app --port 8000` im Hintergrund + `curl -sf localhost:8000/api/health`
  → `{"status": "ok"}` (Einstiegspunkt-Smoke für B03/B04; kein Compose, keine UI).
- `uv run python -c "import fastapi, httpx2"` → Abhängigkeiten im Venv verfügbar
  (httpx2 statt httpx: Starlette-1.11.2-TestClient-Deprecation, siehe Prüfprotokoll).
- Rot-Prüfung vor Implementierung: `uv run pytest -q` → `ModuleNotFoundError: server.app`;
  nach stub: Fehlschlag mit 404-Assertion.

**Grenzen**: Kein Compose, kein Taskfile, keine Angular-App, kein Gerätecode, keine UI (B03/B04/B01a).
Keine Cloud-Zugriffe im Test. Simulator kommt mit C01.

**Planreview 1** (frischer Subagent, nur lesend): Urteil **ÄNDERN** — drei Korrekturen, kein
Akzeptanzfall gekippt:
- Befund 1: Einstiegspunkt nur in-process getestet → Uvicorn-Smoke-Prüfung
  (`uv run uvicorn server.app:app` + curl) als Prüfkommando ergänzt. → **übernommen**.
- Befund 2: Pins ohne Lockfile = halbe Reproduzierbarkeit (driftet bei B03/B05) → `uv.lock`
  committen, Akzeptanzfall 3 um `uv sync --frozen` ergänzt. `git check-ignore` bestätigt:
  `uv.lock` wird nicht ignoriert. → **übernommen**.
- Befund 3: `.gitignore` behauptet Ergänzungen, die bereits vorhanden sind (verifiziert:
  `__pycache__/`, `*.pyc`, `.venv/`, `.pytest_cache/` alle da) → Formulierung korrigiert.
  → **übernommen**.

**Planreview 2** (zweiter kritischer Reviewer nach Zwei-Reviewer-Regel, frischer Kontext, nur lesend):
Urteil **ÄNDERN** — drei Korrekturen, kein Akzeptanzfall gekippt:
- Befund 1: Rot-Test schlägt aus falschem Grund fehl (Import-Fehler statt 404-Assertion, da
  `server/app.py` nicht existiert) → Akzeptanzfall 3 auf zweistufigen Rot umformuliert
  (erst `ModuleNotFoundError`, nach Stub 404 ≠ 200, dann grün). → **übernommen**.
- Befund 2: „ohne Internet" nur behauptet, nicht getestet (TestClient öffnet keine Sockets) →
  Akzeptanzfall 1 ergänzt um Socket-Block-Fixture (monkeypatch raising). → **übernommen**.
- Befund 3: `.gitignore`-Angabe veraltet — bereits durch Reviewer-1-Korrektur erledigt
  („braucht keine Änderung, Einträge vorhanden"). → **erledigt**.
- Bestätigt: `/api/health`-Prefix konsistent zur Leitplanke, `.venv` = Python 3.11.18 passt,
  keine Kollision mit B03/B04. „Nach Korrekturen implementationfreigabefähig ohne erneuten
  Vollreview."

### B01a · UI-Gesamtentwurf (vor erstem UI-Code) — GEPRÜFT

**Beobachtbares Ergebnis**: Prüfbare Gesamtentwurf-Datei `docs/ui-entwurf.md` (ohne
Produktivcode) mit Anordnung, visueller Gewichtung, Beschriftungen, Farben, Abständen und
Rückmeldungen für Smartphone + Desktop; je Aktion Ausgangszustand → Eingabe → sichtbare
Reaktion → Befehl (oder bewusst keiner) → Bestätigung/Fehler; daraus abgeleitete
Abnahmetests. Zwei kritische UI/UX-Subagenten parallel prüfen vor Umsetzung.

**Betroffene Dateien**: `docs/ui-entwurf.md` (neu), STATUS.md. Kein Produktivcode.

**Akzeptanzfälle** (max. 3):
1. Entwurf deckt beide Viewports ab (Smartphone- und Desktop-Anordnung, Navigation,
   Zustandsbanner, Rückmeldungen) und ist ohne Code prüfbar (ASCII-Skizzen + Tabelle).
2. Jeder Bedienablauf (A1–A9) hat Befehl- oder Kein-Befehl-Zuordnung und Erfolgs-/Fehlerpfad;
   daraus mindestens die Tests in §7 (Doppelklick, letzter Raum abgewählt, Dockt ≠ Gedockt,
   Verbindungsausfall, Simulator-Badge, Touch-Ziele, Vertragstest).
3. Ehrliche Grenzen benannt (Raum-Namen/Cloud, Kartenweg C03, Dock-Gate, F28/F30/F31) —
   keine erfundene Gerätefähigkeit im Entwurf.

**Prüfkommandos**: Review der Datei durch zwei UI/UX-Subagenten (frischer Kontext, nur lesend);
Urteil je Reviewer in STATUS.md. Umsetzung (B02ff.) bringt Playwright-Suite + Munim/Safari.

**Entwurfsstand**: 2026-12-30 — `docs/ui-entwurf.md` geschrieben (Globales Farbschema/Navigation,
Start-/Karten-/Einstellungen-Ansatz, 9 Bedienabläufe A1–A9, 7 abgeleitete Tests, offene Punkte).
UI-Review: zwei Subagenten laufen parallel.

**UI-Review 1** (frischer kritischer UI/UX-Subagent, nur lesend): Urteil **ÄNDERN** — sieben
Befunde, keiner erzwingt Neuaufbau:
- B1: Fortsetzen fehlt als Ablauf/Ansicht/Test (F03 „pausieren **und fortsetzen**") → Skizze
  Run/Pause-Zustand + A2b + Test ergänzen. → übernommen.
- B2: Saug-/Wasser-Semantik widersprüchlich (A7 „nächster Auftrag" vs. §5 „sofort") →
  Semantik trennen: Auftragsparameter lokal bis Start, Geräteeinstellungen sofort; Test zählt
  Befehle je Zustand. → übernommen.
- B3: Banner-Farben ohne Text/Hintergrund-Paare; Kontrast nachgerechnet (bestätigt: Warnung
  3,2:1, Erfolg 3,3:1 auf Weiß < 4,5:1) → Paare definieren; „Sim."-Badge → Volltext + Outline.
  → übernommen.
- B4: „Reinigung starten" sagt keinen Umfang → Label „Ganze Wohnung reinigen" + Test
  (Start ohne Raum-IDs vs. Karte mit IDs). → übernommen.
- B5: Karten-Skizze zeigt Namen, Text sagt IDs → Skizze auf IDs/Platzhalter. → übernommen.
- B6: Tastaturbedienung fehlt → Fokus-Ring, Tab-Reihenfolge, Escape + Playwright-Test.
  → übernommen.
- B7: Zoom-Koordinaten-Test und A5-Auswahl-Erhalt-Test fehlen → ergänzt. → übernommen.

**UI-Review 2** (zweiter kritischer UI/UX-Subagent nach Zwei-Reviewer-Regel, frischer Kontext,
nur lesend): Urteil **ÄNDERN** — vier substanzielle Befunde + Minor-Korrekturen:
- R2-1: Settings-Zeilenmuster inkonsistent (Status-only/Hinweis/Runtime-Bits undefiniert,
  F27 fehlt, Gruppe 3 zu dicht) → drei Zeilen-Varianten + Hide-Policy für fehlende runtime-Bits
  + F27 eigene Zeile + Gruppen-Split („Gerät & Sicherheit" / „Komfort & Sensorik").
  → übernommen.
- R2-2: Banner-Überlappung undefiniert (Offline + Veraltet), Idle-Staleness offen,
  Desktop-Badge-Position fehlt → Priorität Offline > Veraltet, Veraltet auch bei idle,
  Badge = Modus-Kennzeichnung mit Position in beiden Viewports. → übernommen.
- R2-3: §6-Tabelle 5-Spalten-Header vs. 6 Zellen; A7 ohne Befehl; „gilt ab nächstem Auftrag"
  unbelegt → Header auf 6 Spalten, A7 = Auftragsparameter (kein Befehl, Gerätetest-Offenpunkt).
  → übernommen (gemeinsam mit R1-B2: Semantik §3b in zwei Klassen).
- R2-4: Tastaturbedienung fehlt (deckt sich mit R1-B6) → §2b: Tab-Reihenfolge, focus-visible,
  Escape, Raum-Keyboard-Alternative unter der Karte. → übernommen.
- Minor: F09-Kombinationen als offener Punkt; F31-Wortlaut „Lücke" (nicht unklar); F29
  erscheint nicht (Modellbeleg); F31-Hinweis in Gruppe 7; A5-Banner nennt IDs; F26
  „falls runtime-Bit". → alle übernommen.
- Fehlende Ansicht: Einstellungen-Skizze (Smartphone + Desktop) → nachgereicht.

**Überarbeitung**: `docs/ui-entwurf.md` auf Revision 2 gehoben (§2/§2b Banner-Priorität +
Tastatur, §3 Idle/Run/Pause-Skizzen + „Ganze Wohnung reinigen" + Semantik §3b, §4 IDs +
Keyboard-Alternative, §5 Zeilen-Varianten/Policy/Gruppen-Split/F27 + Skizzen, §6 6-Spalten-
Tabelle + A2b/A7/A10, §7 Tests 1–14, §8 offene Punkte).

**Re-Review 1** (FortsetzungReviewer-1-Session, nur lesend): Urteil **ÄNDERN (enger Schnitt)** —
B1–B7 + Rev-2-Befunde alle behoben, Kontrastwerte nachgerechnet (alle Paare ≥ 6,4:1, halten);
drei neue punktuelle Befunde:
- N1: §5-Varianten vs. §3b-Klasse 1 — Reinigungs-Zeilen passen in keine Variante → vierte
  Variante `Auftragsparameter` (geteilter Zustand mit Start-Picker) + Test 14 ergänzt.
  → übernommen.
- N2: Run-Skizze nennt Raum-Namen („Reinigt Küche") trotz IDs-first → „Reinigt 101".
  → übernommen.
- N3: F34/F23 ohne §3b-Klassenzuordnung → F34 Klasse 2 (sofortiger Befehl), F23 als
  `Aktion` (Klasse 3, Start/Stop statt Switch). → übernommen.
Randnotiz (übernommen): transienter Erfolgs-/Fehler-Banner = eigene Kategorie neben den
Zustandsbanneren (§2 präzisiert).

**Re-Review 2** (FortsetzungReviewer-2-Session, nur lesend): Urteil **ÄNDERN (enger Schnitt)** —
Befunde 1–4 + Minor behoben; vier neue lokale Punkte:
- N1: F11 „Routenart" in §5-Gruppe 1/Skizze verschwunden (war in Rev 1 noch da) → F11
  wieder ergänzt + Überlappung F11/F27 in einem Satz aufgelöst. → übernommen.
- N2: F27 als `Steuerung` gelabelt trotz §3b-Klasse 1 → durch vierte Variante
  `Auftragsparameter` + explizite Labeling aller Gruppenzeilen gedeckt. → übernommen.
- N3: Desktop-Skizze duplicierte Gruppen (Kollisionsvermeidung/Kamera/FlexiArm doppelt,
  Gruppe 3+4 merged) + Timer fehlte in Smartphone-Skizze → Desktop-Skizze spiegelt die
  normativen Gruppen 1:1 ohne Duplikate; Timer in beiden Skizzen. → übernommen.
- N4: §3b-Klassenlisten unvollständig (F21 fehlte) → F21 in Klasse 2; „genau eines" →
  „höchstens ein" in Test 13 (kein Banner bei {idle, online-frisch}); A2b-Label
  „Fortsetzt…" → „Fortsetzen…"; Typo „):combination" behoben. → alle übernommen.

**Überarbeitung Rev 3 (final)**: alle N1–N4 beider Re-Reviews umgesetzt (§3b drei Klassen
inkl. F21/F34/F23-Aktion; §5 vier Zeilen-Varianten + F11/F27-Zeile + Gruppenzuordnung mit
Varianten-Labels für jede Zeile; Skizzen 1:1 konsistent; §6 A2b-Label; §7 Tests 13/14
präzisiert). Kurze Verifikations-Durchläufe beider Reviewer (nur §5, §3b, Skizzen) laufen.

**Verifikation 1** (Fortsetzung Reviewer-1-Session): Urteil **ÄNDERN (enger Schnitt)** —
N1–N3 + Randnotiz inhaltlich behoben; drei Ein-Zeilen-Korrekturen:
- M1: `Aktion` war keine definierte Variante (Test 14 prüft nur vier) → fünfte Variante
  `Aktion` in §5 definiert + Test 14 erweitert. → übernommen.
- M2: §3b „Zwei Klassen" bei drei → „Drei Klassen". → übernommen.
- M3: Gruppen-Cap ~5 vs. Gruppe 1 mit 7 Zeilen → Cap mit benannter Ausnahme (durchgängig
  ein Thema). → übernommen.

**Verifikation 2** (Fortsetzung Reviewer-2-Session): Urteil **ÄNDERN (sehr enger Schnitt)** —
N1–N4 vollständig behoben; Nachzieher:
- N5 (= M1): `Aktion` ohne Definition → durch fünfte Variante + Test-14-Erweiterung gedeckt.
  → übernommen.
- N6 (= M2): „Zwei Klassen" → „Drei Klassen". → übernommen.
- N7 (optional): Historie (F22) ohne Varianten-Label → als benannte Ausnahme (Anzeige-Liste)
  in §5 + Test 14 geführt. → übernommen.

**Urteil B01a**: beide Reviewer stufen den Stand nach diesen Korrekturen als **freigabefähig
ohne erneuten Review** ein. Alle Korrekturen sind angewandt → **B01a GEPRÜFT**. Entwurf
`docs/ui-entwurf.md` Rev 3 (final) ist die normative Grundlage für B02ff.

## Entscheidungen und Quellen

Datum | ID | Entscheidung oder offene Annahme | Begründung | Quelle mit Revision und Pfad | Auswirkung

2026-12-30 | A01 | `.references/` enthält nur Forschungszweige (python-roborock@83980b0, local_roborock_server@d8f2f3f, Valetudo@4552000, openclaw-roborock-cli@d0a3b40), ausgeschlossen per .gitignore; Ergebnis-Repo bleibt eigenständig baubar | AGENTS: Downloads zur Entwicklung erlaubt, keine externen Checkouts/Submodule im Ergebnis | Klonbefehle im Prüfprotokoll unten | A02 nutzt dieselbe Basis
2026-12-30 | A01 | Offene Annahme Pi: linux/arm64 — **vom Nutzer bestätigt** (Pi 4/5, Raspberry Pi OS 64-bit) | AGENTS: fehlende Angaben mit linux/arm64 als offener Annahme; Nutzerantwort 2026-12-30 | Fragebogen im Prüfprotokoll | B05/B01 gegen arm64 testen
2026-12-30 | A01 | Roborock-Kontozugangsdaten liegen in `.env` (nicht committet, per .gitignore ausgeschlossen); Nutzer will sie nie im Repo | Nutzeranweisung 2026-12-30 | `.env`, `.gitignore` | C02/Einrichtung liest aus `.env`; kein Passwort in getrackten Dateien
2026-12-30 | A01 | Fabians Roboter: Qrevo Pro (App 4.78.02), im WLAN. Qrevo Pro = V1-Protokollfamilie | Direkter Beleg: `roborock/const.py:54` (`ROBOROCK_QREVO_PRO = "roborock.vacuum.a101"`), `roborock/data/code_mappings.py:216` (a101 → PEARLS) | Nutzerantwort + Beleg | LAN-Statusweg S1 gilt; Kartenweg A02-Entscheidung; Roboter-Firmware noch offen
2026-12-30 | Workflow | Jedes Frontend-Inkrement bekommt Playwright-Integrationstests (Touch- und Desktop-Viewport) als dauerhafte Abdeckung | Nutzeranweisung 2026-12-30; ergänzt in AGENTS.md Schritt 4 | AGENTS.md, STATUS.md | B01a/B02/B03 und alle weiteren UI-Schritte brauchen die Playwright-Suite im Repo; `task test` bzw. ein eigener Test-Task muss sie einschließen
2026-12-30 | D00 | UI-Grundrichtung: **Dark-Mode-only**, optisch modern mit farbigen Akzenten, möglichst viel gleichzeitig anzeigen bei bleibender Übersichtlichkeit, Informationen smart darstellen (Handy zuerst) | Nutzeranforderung 2026-12-30 | Nutzeranweisung | Ersetzt das helle Farbschema aus `docs/ui-entwurf.md` als visuelle Basis; strukturelle Bedienentscheidungen (Banner-Priorität Offline > Veraltet, Badge = Modus-Kennzeichnung, Gating, Tastaturbedienung) bleiben gültig, sofern der D00-Entwurf sie nicht ändert |
2026-12-30 | N07–N09 | Höchste Coding-Standards als Repo-Anforderung; alle Review-Agenten prüfen sie stets mit ein; alle Anforderungen zentral in `ANFORDERUNGEN.md` (eine Source of Truth) | Nutzeranweisung 2026-12-30 | `ANFORDERUNGEN.md` (neu), `AGENTS.md` (Review-Prompts + Verweise) | Review-Prompts (Plan/UI/Abschluss) prüfen §S; AGENTS.md behält nur die Arbeitsweise; offene Werkzeuge (ruff/mypy, eslint) als B06 angelegt |
2026-12-30 | N10 | **Startseite = Kommandozentrum für den Alltag**: Status + sämtliche tägliche Kontrolle dort mit wenigen Klicks (Karte mit anklickbaren Räumen, Modus-Dropdown, Saugstärke, Wasserfluss, Start, Kontext-/Dock-Aktionen); Sekundäres wandert in weitere Sektionen; Entwurf mit 2–3 kritischen UI-Subagenten prüfen | Nutzeranweisung 2026-12-30 | `ANFORDERUNGEN.md` N10, `docs/startseite-konzept.md` (Ausarbeitung) | Aufgabe **D02** angelegt (nach B06/D01); echte Karte hängt an C03 (Fallback im Entwurf); Kartentab-Entscheidung (eigener Tab vs. Karte auf Startseite) im D02-Entwurf |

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

2026-12-30 / A02 / 194fd71 + Arbeitsstand / STATUS.md (Planreview + Belege)
- Planreview (general-Subagent, frischer Kontext): **ÄNDERN**, drei Befunde: (1) AGENTS.md-Kriterien
  Wartbarkeit/Pi-Ressourcen fehlten in der Vergleichstabelle; (2) K3-Offline-Annahme unbelegt
  (Zertifikat/Onboarding brauchen Internet, README.md:60-63); (3) Qrevo-Pro-„✅" ist nur
  Zertifikats-Resultat, Notiz Zeile 201 lässt Status-Anzeigeproblem offen. Alle Belege selbst
  verifiziert (pyproject.toml:15 Pin `python-roborock==4.20.0`, tested_vacuums.md:67-71/201,
  README.md:60-63). Korrekturen umgesetzt (Akzeptanzfälle 1+2, drei neue Prüfkommandos,
  Beobachtbares Ergebnis um zwei Spalten ergänzt).
- Re-Review (gleicher Subagent, Fortsetzung): **FREIGABE** — Implementation freigegeben.
- Aktivitäts-Belege für Wartbarkeits-Spalte (git log -1 --date=short): python-roborock 2026-12-30
  (83980b0), Valetudo 2026-12-28 (4552000), local_roborock_server 2026-12-17 (d8f2f3f),
  openclaw-roborock-cli 2026-03-15 (d0a3b40).
- Ressourcen-Beleg: local_roborock_server-Stack = aiohttp, cryptography, fastapi, gmpy2 (C-Build),
  Pillow, pycryptodome, python-multipart, uvicorn + Pin roborock==4.20.0; dazu HA-Addon-Pfad
  (docs/home_assistant.md) und Onboarding-GUI — schwer für Pi im Vergleich zur eigenen schlanken Basis.

2026-12-30 / A02 / 194fd71 + Arbeitsstand / docs/architektur.md (neu), STATUS.md
- Deliverable `docs/architektur.md` geschrieben; Entscheidungen: Servicebasis = python-roborock
  v7.42.4 als gepinnte Dependency; Status/Steuerung = S1 LAN; Kartenweg = MapProvider-Schnittstelle,
  C03-entscheidend; Takeover = nein (Kandidat: Karten-/Snapshot-Teil local_roborock_server, MIT).
- Quellenprüfung: alle Kommandos aus Abschnitt 4 selbst ausgeführt, Treffer korrekt; LICENSE-Kommando
  auf `head -3` korrigiert (Leerzeile bei python-roborock).
- Abschlussreview-Subagent (frischer Kontext) läuft.

2026-12-30 / A02 / 194fd71 + Arbeitsstand / docs/architektur.md, STATUS.md
- Abschlussreview: **ÄNDERN**, vier Befunde (rooms.py:67-78 → 10,87; Valetudo-„endet bei"-Präzisierung;
  grep-Kommentar :201; optionale Zitierungsort-Anmerkung übersprungen). Alle Korrekturen selbst
  verifiziert (sed rooms.py:10/87, Viomi-V6-Zeile 1168, grep-Treffer 158+201) und umgesetzt.
- Ergebnis: A02 → **GEPRÜFT**. Commit + Push folgen.


2026-12-30 / A03 / 1da2a08 + Arbeitsstand / STATUS.md (Belegsammlung, noch kein Deliverable)
- Planreview-Subagent (frischer Kontext, nur lesend) läuft.
- Belege gesammelt (für docs/funktionen.md nach FREIGABE):
  - Traits V1 gesamt (traits/v1/: 28 Dateien inkl. __init__.py); immer vorhanden: status, command, dnd,
    clean_summary, sound_volume, rooms, maps, map_content, consumables, home, device_features,
    network_info, routines (traits/v1/__init__.py:175-188).
  - Optionale Traits mit Gating: requires_feature (runtime-Feature-Bits) bzw.
    requires_dock_features (Dock-Typ, runtime). Belege pro Trait in grep-Ausgabe.
  - Qrevo Pro (PEARLS, device_features.py:191): SINGLE_LINE_CAMERA_FEATURES
    (CAMERA_SINGLELINE, AIRECOGNITION_SETTING, AIRECOGNITION_OBSTACLE) + CLEANMODE_MAXPLUS
    + MOP_SPIN_MODULE.
  - Statisch ableitbar: is_customized_clean_supported=True via MOP_SPIN_MODULE
    (device_features.py:757-759) → CustomizeCleanModeTrait; is_clean_route_setting_supported=True
    via MOP_SPIN_MODULE (:753-755) → get_clean_routes mind. STANDARD + CUSTOMIZED
    (v1_clean_modes.py:159-183). is_obstacle_photo_supported=False (nur RGB/DUALLINE/DoublingRGB,
    :738-745) → keine obstacle photos beim Qrevo Pro. Kein REMOTE_BACK in PEARL_FEATURES.
  - Dock-Traits (mop_dryer, wash_towel_mode, smart_wash_params, dust_collection,
    dust_collection_mode) hängen am runtime-Dock-Typ (discover_features, __init__.py:296-327)
    → geräteseitig erst per Gerätetest belegbar (offen).
  - Routines + Raumnamen laufen über UserWebApiClient (Cloud) → ohne Cloud-LAN offen/Lücke.
  - App-Doku (WebSearch): Warm Air Drying, Auto Dust Emptying, Auto Tank Refilling,
    Hot Water Mop Washing, Intelligent Dirt Detection, 10mm Mop Lifting, FlexiArm,
    Zone/Room Cleaning, No-Go-Zones, Scheduling, DND; „No camera recognition" als Cons-Beleg.

2026-12-30 / A03 / 1da2a08 + Arbeitsstand / docs/funktionen.md (neu), STATUS.md (Matrix F14–F34)
- Deliverable `docs/funktionen.md` geschrieben: F14–F34, je Funktion ID, Abnahmekriterium,
  Beleg mit Gate-Ebene, Weg-Klassifikation (LAN/Broker/Cloud/unklar), ehrlicher Status
  (belegt/unklar/Lücke/nicht unterstützt). Beleg-Ergänzungen für F04/F06/F08/F11/F12.
- Matrix in STATUS.md um F14–F34 ergänzt (F29 „nicht unterstützt" mit Modellbeleg;
  F28/F30/F31/F32 als Lücken/unklar).
- Eigene Quellenprüfung: alle Kommandos aus docs/Quellenprüfung-Abschnitt ausgeführt und
  reproduzierbar — 28 Trait-Dateien, 12+1 gated-Dateien, FlexiArm-Bit 169 (`:131,659`),
  web_api = jobs/scenes Cloud, mop_lift 0 Treffer, `compatibility_reports.md:120/185`,
  `schedules.md:3-4`; Zeilenkorrekturen (`is_clean_route_setting_supported` `:753-755`,
  `routines.py:4`, `compatibility_reports.md:120`) per sed verifiziert.
- Planreviews: je 2 kritische Reviewer (Zwei-Reviewer-Regel), je **ÄNDERN**, alle Befunde
  übernommen (Quellen-Ebene, Prüfkommandos, FlexiArm F33, Dock-Formulierung).
- Abschlussreview: 2 kritische Reviewer parallel, je **ÄNDERN** (kein Akzeptanzfall gekippt):
  F33-Wortlaut, routines.py:4, F34 Schmutzerkennung (Commands+Bits belegt), F32-Weg „unklar",
  Zitat-Präzisierungen, Vollständigkeits-Mapping, F27-`:854` entfernt. Alle verifiziert + umgesetzt.
- Ergebnis: A03 → **GEPRÜFT**. Commit + Push folgen.
- Qualitätsurteil: ehrlich und prüfbar; schwächster Punkt = Roboter-Firmware weiterhin offen
  (C03), daher mehrere „unklar"-Einstufungen erst per Gerätetest auflösbar — bewusst so geparkt.

2026-12-30 / B01 / 7d423cc + Arbeitsstand / pyproject.toml (neu), uv.lock (neu), conftest.py (neu),
server/__init__.py (neu), server/app.py (neu), tests/test_health.py (neu), STATUS.md
- Planreviews: zwei kritische Reviewer parallel, je **ÄNDERN**, alle Befunde übernommen
  (Uvicorn-Smoke-Prüfung, `uv.lock` + `uv sync --frozen`, `.gitignore`-Wortlaut, zweistufiger
  Rot-Grund, Socket-Block-Fixture für „ohne Internet").
- TDD: Rot-Stufe 1 = `ModuleNotFoundError: No module named 'server'` (erwarteter Grund: Modul
  existiert nicht). Implementation minimal + typisiert (`Health` mit `Literal["ok"]`,
  `response_model`). Root-`conftest.py` nötig, damit Pytest die Repo-Wurzel in sys.path prependet.
- Tests: `uv run pytest -q` → **2 passed** (Health 200 `{"status":"ok"}` mit blockierten
  Sockets; Schlüsselmenge genau `{"status"}`). `uv sync --frozen` ✓.
- Einstiegspunkt-Smoke: `uv run uvicorn server.app:app --port 8017` + `curl -sf .../api/health`
  → `{"status":"ok"}` (echter Server, kein TestClient).
- Dev-Dependency httpx → httpx2==2.18.4 (Starlette-1.11.2-Deprecation-Warnung beseitigt);
  pydantic==2.14.4 als direkte Dependency gepinnt.
- Abschlussreview: zwei kritische Reviewer parallel, beide **FREIGABE** (keiner der Befunde
  kippt einen Akzeptanzfall):
  - R1: Socket-Block empirisch wirksam (urllib/socket.connect werfen unter Fixture);
    DNS-Lücke dokumentiert (nur-connect-Pfade gebraucht, abgedeckt). B2: conftest implizit
    → expliziter `sys.path.insert` in `conftest.py` übernommen.
  - R2: B1 veraltetes Prüfkommando (`import httpx` → `httpx2`) — erledigt; B2-Präzisierung
    Socket-Block-Grenze im Fixture-Docstring — erledigt; B3 Übergabe-Block — nach diesem
    Commit erledigt.
- Ergebnis: B01 → **GEPRÜFT**. Commit + Push folgen.

2026-12-30 / B01a / Entwürfe bf0ca74 → 82940b1 (Rev 2) → bbc83da (Rev 3) → finaler Stand /
`docs/ui-entwurf.md`, STATUS.md
- UI-Gesamtentwurf ohne Produktivcode: Globales Farbschema (BG/Text-Paare, alle ≥ 4,5:1
  rechnerisch geprüft), Navigation Smartphone (Bottom-Tabs) / Desktop (Seitenleiste),
  Start-/Karten-/Einstellungen-Ansatz mit ASCII-Skizzen je Viewport, 11 Bedienabläufe A1–A10,
  14 abgeleitete Abnahmetests, ehrliche offene Punkte (Raum-Namen/Cloud, Kartenweg C03,
  F08-Übernahme, F09-Kombinationen).
- Review-Kette: UI-Review 1+2 (je ÄNDERN, B1–B7 + R2-1–R2-4 + Minors) → Rev 2 → Re-Review 1+2
  (je ÄNDERN eng, N1–N4) → Rev 3 → Verifikation 1+2 (je ÄNDERN eng, M1–M3 / N5–N7) → finale
  Korrekturen angewandt. Beide Reviewer: „freigabefähig ohne erneuten Review".
- Kernentscheidungen im Entwurf: Semantik-Zweiteilung §3b (Auftragsparameter = lokal bis
  Start / Geräte-+Dock-Einstellungen = Sofort-Befehl / Aktionen = Start/Stop); fünf
  Zeilen-Varianten mit Hide-Policy für fehlende runtime-Bits (keine toten Schalter);
  Banner-Priorität Offline > Veraltet (+ transiente Banners als eigene Kategorie);
  Simulator-Badge = Modus-Kennzeichnung in beiden Viewports; Tastaturbedienung §2b.
- Ergebnis: B01a → **GEPRÜFT**. Nächste Aktion: B02-Plan + Planreview (zwei Subagenten).

2026-12-30 / B02 / Planreview + Planrevision
- Zwei kritische Planreviewer parallel: Reviewer 1 (Mount/Frisch-Klon, Banner-Farbtext,
  „ohne Internet"-Wortlaut, Nebenbefund .gitignore); Reviewer 2 (500-Fehlerfall,
  outputPath/Order-Regel, Setup-vs-Betrieb, Header-Revision). Je **ÄNDERN (eng)**.
- Alle Befunde übernommen: testbare Mount-Funktion (nur bei existierendem Dist, nach den
  /api-Routen), Fehler-Paar + exakter Satz „Dienst nicht erreichbar" (§2-Erweiterung),
  dritter Testfall 500/fremder Body + Vertragsregel, `outputPath: "dist/browser"`,
  Setup-vs-Betrieb-Wortlaut, `npx playwright install chromium`, Frisch-Klon-Prüfkommando.
- Pins ermittelt: Angular 22.3.4 / CLI+build-angular 22.3.2 / TypeScript 6.0.3
  (Peer >=6.0 <6.1 — nicht 7.x) / zone.js 0.16.4 / rxjs 7.8.2 / @playwright/test 1.66.1.
- docs/ui-entwurf.md: Header „Revision 2" → „Revision 3 (final)"; §2-Dienst-Zustand als
  bewusste Erweiterung ergänzt (keine Layout-Änderung).
- Urteil beider Reviewer: ohne erneuten Vollreview implementationfreigabefähig.
- Nächste Aktion: B02.1 Scaffold.

2026-12-30 / B02.1 Scaffold
- `ng new roborock-local --directory web --style=css --strict --routing=false --ssr=false
  --skip-git --skip-tests --ai-config=none --defaults` (CLI 22.3.2). Danach Pins manuell
  exakt in package.json gesetzt; Lockfile committet.
- **Abweichungen vom Plan** (belegt): Angular 22 nutzt `@angular/build` 22.3.2 statt
  build-angular (gleicher TS-Peer >=6.0 <6.1, per `npm view` bestätigt); App ist **zoneless**
  (kein zone.js — Angular-22-Default, einfacher, kein Pin nötig); `outputPath: "dist"` statt
  `"dist/browser"`, weil der Builder das Plattformverzeichnis `browser` anhängt — verifiziert
  per `find dist` → `dist/browser/index.html` exactly; Mount-Pfad des Plans bleibt gültig.
- Strict: Scaffold lieferte kein `strict: true` → manuell ergänzt (`strict` +
  `strictTemplates`); Build mit Strict grün.
- Playwright-Config: Projekte touch-390 (390×844, hasTouch, isMobile) und desktop-1280
  (1280×800); webServer `cd .. && uv run uvicorn server.app:app --port 8000`,
  reuseExistingServer außer CI. Chromium installiert.
- Roter Test `tests/health.spec.ts` („Dienst ok"): 2/2 rot, Grund „element not found"
  (Anzeige fehlt — korrekter Grund). `npm run build` → `web/dist/browser`.
- Python-Regression: `uv run pytest -q` → 2 passed, auch nach `rm -rf web/dist`.
- Nächste Aktion: B02.2 (Mount-Funktion + Health-Anzeige + Fehlerpfad).

2026-12-30 / B02.2 Mount + Health-Anzeige (TDD rot → grün)
- Rot zuerst: `tests/test_frontend_mount.py` (ImportError mount_frontend) →
  `mount_frontend(app, dist_dir)` in `server/app.py`: Catch-All nach den /api-Routen,
  nur bei existierendem Dist, Asset-Lieferung mit Traversal-Schutz
  (`is_relative_to`), SPA-Fallback auf index.html. 5 pytest passed (auch ohne Dist).
- Frontend: typed `HealthResponse {status:'ok'}` + Laufzeit-Prüfung (`health.ts`),
  `HealthService` (wirft außerhalb des Vertrags), App-Shell mit Signal-Zustand
  (null/ok/error), Erfolg „Dienst ok" (BG #dcfce7/Text #166534), Fehlerbanner
  „Dienst nicht erreichbar" + „Erneut versuchen" (BG #fee2e2/Text #991b1b, manuell,
  bleibt bis erfolgreiche Antwort). index.html `lang="de"`, Titel „Roborock Local".
- Playwright: 10/10 grün (Erfolg, Route-Abort, 500, fremder Body, Retry je Viewport).
- Smoke: uvicorn + curl `/` (gebaute App) + `/api/health` (`{"status":"ok"}`).
- Nächste Aktion: B02.3 Navigation + Tastatur.

2026-12-30 / B02.3 Navigation + Tastatur (TDD rot → grün)
- Rot zuerst: `web/tests/navigation.spec.ts` (kein #tab-start) → Implementation:
  Shell mit drei Tabs (Start/Karte/Einstellungen, Signal-basiert, kein Router),
  Smartphone Bottom-Tab-Leiste (fixiert, 48px-Ziele), Desktop-Seitenleiste 220px ab 768px
  (Breakpoint = Implementierungsdetail; Entwurf nennt keine px), Titel zeilenweise
  umgeschaltet (smartphone Oben / desktop Seitenleiste). aria-current auf aktivem Tab.
- §2b Tastatur: Navigation zuerst im Tab-Verlauf (DOM-Reihenfolge), Enter/Space
  aktivieren nativ, focus-visible-Ring 2px `#2563eb` Offset 2px auf allen Buttons.
- Platzhalter ehrlich: „Roboter-Anzeige folgt mit C01." / „Karte folgt mit C03." /
  „Einstellungen folgen ab D01." — keine erfundenen Geräteinhalte. Badge versteckt.
- Tests: 18/18 grün (9 Fälle × 2 Viewports: drei Einträge + aktiv, Klick-Wechsel,
  Tab-Reihenfolge + Enter, focus-visible-Ring, plus 5 Health-Fälle). pytest 5 passed.
- Kein neuer UI-Review nötig: B02.3 setzt den freigegebenen Entwurf Rev 3 um
  (Navigation §2, Tastatur §2b) — keine Bedienentscheidung geändert.
- Nächste Aktion: B02.4 Munim/Safari-Durchlauf am finalen Stand.

2026-12-30 / B02.4 Munim/Safari-Durchlauf am finalen Stand
- Build: aktueller Dist (`main-QKB2I3YH.js`), ausgeliefert von `uv run uvicorn server.app:app
  --port 8000`; DOM-Check per osascript bestätigt geladene App (Titel „Roborock Local",
  Banner, Nav-Buttons).
- **Breit (1728×1084)**: Seitenleisten-Layout sichtbar; Maus-Klick auf „Karte" → DOM:
  `aria-current` wandert auf Karte, Inhalt „Karte folgt mit C03."; Klick auf
  „Einstellungen" ebenfalls belegt (Platzhalterwechsel).
- **Schmal (430×867, osascript-Bounds)**: Bottom-Tab-Leiste; Maus-Klick auf „Karte" →
  aktiv (blau) + „Karte folgt mit C03."; „Dienst ok"-Banner sichtbar.
- **Tastatur**: Enter-Aktivierung belegt (Fokus → Enter → Navigation wechselt; gegenprobe
  auf example.com: Link-Fokus + Enter folgt). Tab-Cycling im echten Safari bleibt auf BODY,
  auch bei sichtbarem Fenster — Safari/Munim-Quirk; Playwright-Tab-Reihenfolge-Test
  (18/18) bleibt die dauerhafte Abdeckung.
- **Fehlerpfad (Grenzfall)**: zweiter Uvicorn mit 503-Health auf :8000 → Reload → echtes
  Fehlerbanner „Dienst nicht erreichbar" + „Erneut versuchen" (role=alert, Klasse
  `banner-error`, Screenshot). Retry-Klick → neuer 503-Request im Server-Log, Banner bleibt.
  Dann echtes uvicorn → Retry-Klick → 200 → „Dienst ok" (role=status, `banner-ok`,
  Screenshot). Ohne Auto-Retry: Zustand bleibt bis erfolgreiche Antwort.
- **Totalausfall**: uvicorn komplett down + Reload → Safari-Fehlerseite (SPA und API sind
  same-origin; Seite kommt vom selben Dienst). Ehrlich dokumentiert, kein Fehler der App.
- Quirks protokolliert: Safari cached `/api/health` (heuristic) — „Empty Caches" über das
  Develop-Menü bzw. Cache-Buster-URL nötig; schmales Fenster nur per osascript-Bounds
  (Munim hat kein Resize); Tab geht in die Browser-Chrome, solange das Fenster auf einem
  anderen Space liegt.
- Urteil: **BESTANDEN** — alle B02.4-Punkte am finalen Stand beobachtet; Playwright bleibt
  die dauerhafte Abdeckung.
- Nächste Aktion: B02-Abschlussreview (zwei kritische Subagenten parallel).

2026-12-30 / B02 Abschlussreview (zwei kritische Subagenten parallel) + Korrekturen
- Reviewer 1 (Akzeptanzfälle/Diff): **ÄNDERN** — F1 (mittel): kein dauerhafter Test
  unterscheidet Bottom-Tabs vs. Seitenleiste (Layout-Form nie geprüft); F2 (niedrig):
  „kein erfundener Gerätezustand"/„Badge verborgen" nur indirekt abgedeckt; F3 (niedrig):
  Übergabe-Block veraltet (9338c02 statt 7fd6542); F4 (niedrig, optional): unbenutzte
  Scaffold-Deps `@angular/router`/`@angular/forms`.
- Reviewer 2 (Offline/Determinismus/Ehrlichkeit): **ÄNDERN (eng)** — F1 (mittel): Badge +
  Start-Platzhalter ohne Repo-Test; F2 (leicht): Satz-Asserts Substring statt exakt;
  F3 (leicht): `reuseExistingServer` gegen veralteten Server möglich; F4/F5 (sehr leicht):
  Scaffold-Reste, Catch-All verschluckt unbekannte `/api`-Pfade (200+index.html statt 404).
- Konsolidierte Korrekturen (alle umgesetzt):
  1. `web/tests/navigation.spec.ts`: Layout-Form-Test je Viewport (touch: `position: fixed`,
     `bottom: 0px`; desktop: `position: static`, `.app` grid `220px`-Spalte — computed style);
     Start-Anzeige-Test (Platzhalter „Roboter-Anzeige folgt mit C01." sichtbar, kein
     `/Simulator|Akku|Basis|Modus/`-Text, `.sim-badge`-Slot leer — kippt, sobald C01 ihn
     einführt).
  2. `web/tests/health.spec.ts`: alle Satz-Asserts mit `{ exact: true }`.
  3. `server/app.py`: unbekannte `/api`-Pfade → 404 JSON statt index.html; Test in
     `tests/test_frontend_mount.py` ergänzt.
  4. `web/package.json`+Lockfile: `@angular/router`, `@angular/forms` entfernt (npm
     uninstall); Dist neu gebaut.
  5. `web/playwright.config.ts`: Determinismus-Kommentar (Build vor Test, ggf. Server neu
     starten); STATUS.md-Übergabe auf 7fd6542 korrigiert.
- Tests nach Korrekturen: `uv run pytest -q` **5 passed**; `npx playwright test`
  **22 passed** (11 Fälle × touch-390/desktop-1280).
- Urteil: nach diesen Korrekturen (beide Reviewer: ohne erneuten Vollreview freigabefähig)
  → **B02 GEPRÜFT**. Nächste Aktion: B03-Planreview.

2026-12-30 / B03 Prototyp-Build (vor Planreview, als Risikoreduktion)
- `Dockerfile` (mehrstufig: `node:22-slim` → `python:3.11-slim` + `uv==0.13.4`,
  `uv sync --frozen --no-dev --no-install-project`), `.dockerignore`, `compose.yaml`
  (ein Service `roborock-local`, Port 8000, Python-urllib-Healthcheck, restart
  unless-stopped, kein privilegieter Modus, keine Volumes/Broker/DB) angelegt.
- `docker-compose config -q` validiert ✓. `docker-compose up -d --build` aus dem Repo-Root:
  Build erfolgreich, Container startet → **healthy**.
- Belege: `curl localhost:8000/api/health` → `{"status":"ok"}`; `/` → `<title>Roborock
  Local</title>`; Assets (`main-*.js`, `styles-*.css`, favicon) same-origin; `docker-compose
  exec … sh -c 'command -v node || echo no-node'` → **no-node**, kein npm; Runtime liefert
  nur `python:3.11-slim` + uv. Lokaler Docker-Daemon: `linux/aarch64` (Docker Desktop) —
  passt zum Pi-Ziel linux/arm64; echter Pi-Test bleibt B05.
- Anmerkung: `docker compose`-Plugin fehlt lokal → `docker-compose`-Binary (v5.6.1);
  B04-Taskfile muss beides umgehen können.
- Nächste Aktion: B03-Planreview (zwei kritische Subagenten parallel).

2026-12-30 / B03 Planreview (zwei kritische Subagenten parallel) + Korrekturen + Re-Verifikation
- Reviewer 1 (Plan/Diff): **ÄNDERN** — F1 (schwer): `uv run` im CMD synczt zur Laufzeit
  die Dev-Gruppe (Beleg: pytest/httpx im Runtime-Venv; `--network none` → „Failed to
  download pytest … dns error"); Offline-Start (E02) bricht, mit `restart: unless-stopped`
  droht Neustart-Schleife. F2 (mittel): Kernbehauptung ohne Akzeptanztest → Fall 2
  erweitern. F3 (leicht): kein `platform:` in compose; `__pycache__` nur Wurzel-Match.
- Reviewer 2 (Offline/Ehrlichkeit): **ÄNDERN** — F1 (schwer, deckungsgleich): gleicher
  Befund, empirisch mit `--network none` gegen echtes Image; Korrekturvorschlag
  `uv run --no-sync` end-to-end offline durchgespielt. F2 (leicht): „healthy" im Prototyp
  behauptet mehr als der Healthcheck misst (API-Check; UI per curl in Fall 1) — nur
  Wortlaut.
- Meine Entscheidung: Reviewer-1-CMD `.venv/bin/uvicorn` (stärker als `uv run --no-sync`:
  kein uv im Laufzeitpfad, uvicorn = PID 1 empfängt SIGTERM direkt → Fall 3 robuster).
  Reviewer-2-Offline-Nachweis wird Prüfkommando. Beide F2/F3-Pluspunkte mit umgesetzt.
- Korrekturen: `Dockerfile` CMD `/app/.venv/bin/uvicorn` + Warum-Kommentar; `compose.yaml`
  `platform: linux/arm64`; `.dockerignore` `**/__pycache__`; Akzeptanzfall 2 + Prüfkommandos
  in STATUS.md erweitert (import-pytest-muss-scheitern, Offline-Start, arch-Check).
- Re-Verifikation (Reviewer 1: Image-Probes genügen, kein Vollreview nötig):
  - `docker-compose build` + `up -d` → Container healthy, CMD `/app/.venv/bin/uvic…`.
  - Offline-Start: `docker run -d --rm --network none <image>` → Exec-urlopen →
    **200 {'status': 'ok'}**.
  - `import pytest` im Runtime-Venv → **ModuleNotFoundError** (keine Dev-Pakete).
  - `docker inspect` → **arch=arm64**; `ls /app/server/__pycache__` → No such file.
  - `command -v node` → **no-node**; Smoke: health `{"status":"ok"}`, Titel „Roborock
    Local", Asset `main-QKB2I3YH.js` → 200 same-origin.
  - `config -q` ok; `down` ×2 idempotent; erneutes `up -d` → healthy.
- Colima-Korrektur (bei Port-Debugging aufgefallen): lokaler Daemon ist **Colima**
  (VM aarch64, Docker 29.5.2), nicht Docker Desktop. Host-seitiger ssh-Mux-Proxy hing
  (`-O forward` exit 255, docker.sock tot, Port 8000 nicht weitergeleitet) → mit
  `colima start` wiederhergestellt; `unless-stopped`-Container (swipe-anything) kamen automatisch
  zurück. Lehre für B04: `task status` muss einen toten Daemon/Stack verständlich zeigen.
- Urteil: **B03 GEPRÜFT**. Nächste Aktion: B04 (Taskfile + README).

### B04-Prüfprotokoll (2026-12-30, Umsetzung + Akzeptanztests)

- Umsetzung: `Taskfile.yml` (run/stop/status/test/build, alle `silent: true` — Task
  gab sonst das gesamte Skript vor jedem Befehl aus; menschliche Ausgabe gewünscht),
  `README.md` (Voraussetzungen, Schnellstart, Befehls-Tabelle, `.env`-Ehrlichkeit,
  Offline save/load, Fehlersuche, ehrliche Lücken), `compose.yaml` `image:
  roborock-local:latest`, Dockerfile-Kommentar zum festen Tag.
- DC-Erkennung pro Task: `command -v docker-compose || docker compose` (lokal Binary
  v5.6.1, Pi Plugin — beide gedeckt). `task --list` zeigt exakt die fünf Tasks.
- **Fall 1 Lebenszyklus** — bestanden:
  - `task status` (Stack lief) → „Zustand: läuft / Health: ok / Modus + Geräteverbindung:
    folgt mit C01/C02 / URL".
  - `task run` #1 (Image fehlte nach `docker rmi`) → „Image fehlt — Neubau" → Built →
    URL. `task run` #2 → kein rebuild, „Running" → URL.
  - `task status` → läuft. `task stop` ×2 → beide idempotent („Stopping/Stopped").
  - `task status` → „gestoppt (Container vorhanden) / Start: 'task run'".
  - Daemon tot (`colima stop`): `task run` → „Docker-Daemon nicht erreichbar" +
    Colima-Hinweis, exit≠0; `task status` → verständliche Meldung, exit 0.
  - Modus-Check: nach `docker rmi` genau **ein** Neubau, danach kein rebuild ✓.
- **Fall 2 `task test`** — bestanden (beide Pfade):
  - Reuse-Pfad (Stack läuft): pytest 5 ✓ + Playwright **22/22** (11 Fälle × 2
    Viewports) gegen Container-Dist.
  - Frisch-Pfad (`task stop && rm -rf web/dist web/node_modules && task test`):
    pytest 5 (0.12 s), `npm ci` 248 Pakete, Build, Chromium-Install (idempotent),
    Playwright **22/22** (2.0 s).
- **Fall 3 `task build` + Offline-Weg** — bestanden mit einer ehrlichen Abweichung:
  - `task build` mit nur Kommentar-Änderung → **identische Image-ID** (Docker strips
    Kommentare; Build ist deterministisch). Akzeptanzfall hatte „ID ändert sich"
    erwartet — bei Inhaltsänderung ohne Cache-Bust ändert sie sich naturgemäß nicht.
    Nachweis stattdessen: Build läuft, Tag korrekt, Determinismus belegt.
  - `docker save roborock-local:latest | gzip` (63 MB) → `docker rmi` → `docker load`
    → Kopie nach `/tmp/roborock-fremd-clone` (anderer Verzeichnisname) → `task run`:
    kein Neubau, Container started, URL, exit 0 ✓.
  - Zwischenfall beim Fremd-Test: Port 8000 blockiert (Original-Stack lief noch) und
    danach Colima-Port-Forwarding verloren (Container healthy, Host-Port tot,
    `docker port` leer). Fix: `docker-compose down` im Fremd-Verzeichnis + `task run`
    im Original → Port-Proxy zurück, 200 `{"status":"ok"}`. Lehre bestätigt: der
    Timeout-Zweig in `task run` unterschied healthy-but-unreachable korrekt
    (meldete „Container-Zustand: kein-healthcheck" + Logs — Diagnosepfad funktioniert).
- Rückstandstand: Original-Stack läuft healthy, `git status`: M Dockerfile/STATUS.md/
  compose.yaml, ?? README.md/Taskfile.yml.
- Abschlussreview: zwei kritische Subagenten parallel gestartet (Reviewer 1:
  Akzeptanz-Gegenbeweis/Bash-Fallstricken; Reviewer 2: README-Ehrlichkeit/Betriebs-
  Robustheit). Urteil offen.

### B04-Abschlussreview (2026-12-30)

- Reviewer 1 (Akzeptanz-Gegenbeweis): **ÄNDERN**. F1 (mittel): Daemon-Check via
  `$DC ps` fehldeutete eine kaputte compose.yaml als „Daemon tot" → Korrektur
  `docker info` als reinen Daemon-Check (run/stop/status/build). F2 (niedrig):
  README-Offline-Claim für `task test` unbelegt → **belegt**: kompletter Lauf mit
  blockiertem Netz (`HTTPS_PROXY=http://127.0.0.1:1`, NO_PROXY lokal) → 22/22 ✓;
  Claim mit „(belegt: …)" ergänzt. F3 (niedrig): „≤60 s" galt nur bei Fast-Fail
  (30 × (3 s curl + 2 s sleep) ≈ 150 s Worst Case) → echtes Deadline-Budget via
  `date +%s`, curl `--max-time 2`. F4: Tippfehler „hinteren" → „hinter". F5:
  README-Build-Zeile ergänzt „läuft der Stack, bleibt er beim alten Image bis
  `task stop && task run`". F6: Log-Hinweis nutzt jetzt das erkannte `$DC`.
- Restverbesserung aus F1-Geist: `status`/`stop` fragen bei unlesbarem compose.yaml
  per Compose-Label-Fallback (`com.docker.compose.project` + `service`) ab, ob ein
  Container existiert → ehrlicher Zustand statt „nie gestartet".
- Re-Verifikation: F1-Gegenbeispiel (kaputte compose.yaml) jetzt korrekt:
  Container läuft → „läuft"; Container gestoppt → „gestoppt (Container vorhanden)".
  Normalpfad unverändert korrekt. Zwischenfall bei der Re-Verifikation: ein alter
  Hintergrundprozess (`python -m http.server`) belegte Host-Port 8000 und lieferte
  ein 404-HTML statt des Dienstes → `task run` lief in den Timeout-Zweig
  (Diagnosepfad griff korrekt: Logs + „kein-healthcheck" wegen Restart-Fenster).
  Alter Prozess beendet → `stop → run → status` clean. Lehre: Host-Port-Belegungen
  außerhalb des Stacks können den Healthcheck-Loop täuschen; der Timeout-Zweig
  unterscheidet das weiterhin über Container-Health + Logs.
- Reviewer 2 (README-Ehrlichkeit/Betriebs-Robustheit): läuft noch — Urteil offen.

### B04-Abschlussreview, Runde 2 (Reviewer 2 — Urteil) + Korrektur-Verifikation

- Reviewer 2 (README-Ehrlichkeit/Betriebs-Robustheit): **ÄNDERN**.
  - Befund A (mittel, entscheidend): Tasks verarbeitet `cmds` als Go-Templates;
    `{{if .State.Health}}…` im `docker inspect`-Formatstring kollabierte **vor** der
    Shell zu `kein-healthcheck` → der R1-F3-Zweig „healthy aber Port tot" war toter
    Code, README-Versprechen nie eingelöst. Belege des Reviewers: Minimales Testfile,
    wörtliche sh-Kopie (korrekter Zweig), 60-s-Poller (nie NIL bis zur Task-Meldung),
    compose.yaml hat immer Healthcheck. **Korrektur umgesetzt**: Escaping via
    `{{ "{{" }}`-String-Literals (Reviewer-zeile verifiziert). Zusatzbefund beim
    Einbau: mein Kommentar enthielt ein wörtliches `{{` → „unterminated raw quoted
    string" → Kommentar umschrieben (keine Klammern).
  - Befund B (leicht): README-`task test`-Zeile nannte das Reuse/Frisch-Zusammenspiel
    nicht → ein Satz ergänzt („Läuft der Stack, testet Playwright dessen
    Container-Dist; für den Frisch-Pfad vorher `task stop`").
  - Randnotiz übernommen: „keine persistenten Daten" hält nur solange nichts
    geschrieben wird (stop erhält Writeable-Layer) — C01/C02-Schreiber neu prüfen.
- **Abnahmetest Befund A bestanden**: Port-blockiert-Szenario (`task stop` +
  `python3 -m http.server 8000` + `task run`) → jetzt korrekt
  „Container ist healthy, Port 8000 aber tot → Daemon/Port-Forwarding prüfen",
  exit 1. Danach `colima restart` stellte das Forwarding wieder her (bekannter
  Colima-Fehlermodus) → `task run`/`status` clean.
- Finale Regression nach allen Korrekturen: `task test` → pytest **5** + Playwright
  **22** ✓; `task run` idempotent ✓; `task stop`/`task run` ✓; `task status` ✓.
- Urteil: **B04 GEPRÜFT** (Reviewer 1: F1–F6 umgesetzt + re-verifiziert; Reviewer 2:
  Befund A/B umgesetzt + Abnahmetest bestanden). Nächste Aktion: B05 (Pi-arm64-Image
  + LAN-Check; lokaler Beleg für Architektur/Emulation, echter Pi-Test offen bis
  Hardware-Zugriff).

### B05-Prüfprotokoll (2026-12-30, Umsetzung + Akzeptanztests)

**Umsetzung**: `E2E_BASE_URL`-Override in `web/playwright.config.ts`
(`process.env.E2E_BASE_URL || 'http://127.0.0.1:8000'` — Default/CI unverändert);
README-Abschnitt „Architektur und Testumgebung" (Image arm64 nativ auf Apple
Silicon, Colima-Label für alle lokalen Werte, Pi-Voraussetzungen als Annahmen,
`docker stats`-Präzisierung, Beweisstärke-Stufung); ehrliche Lücken aktualisiert.

**Akzeptanzfälle**:
1. LAN-Erreichbarkeit ✓ — curl LAN-IP → 200 `{"status":"ok"}`; Titel + Asset →
   200 same-origin; `lsof -nP -iTCP:8000 -sTCP:LISTEN` → `ssh … TCP *:8000`
   (Host-seitig, alle Interfaces — die eigentliche Risikoquelle, R1-F1).
   LAN-Smoke: `cd web && E2E_BASE_URL=http://192.168.178.132:8000 npx playwright
   test tests/health.spec.ts` → **10/10** (5 health-Fälle × touch-390 +
   desktop-1280). Gegenprobe R2-F1: Root-cwd-Lauf schlägt weiterhin fehl
   („did not expect test()") — cwd-Pinning auf `web/` belegt.
2. Architektur ✓ — `docker image inspect roborock-local:latest` → `arch=arm64
   os=linux` (nativ auf Apple Silicon, kein Emulations-Bedarf für den Pi).
   README-Abschnitt + Testumgebungs-Doku ergänzen die B03-Belege.
3. Pi-Test — zurückgestellt per Nutzerentscheid („noch nicht pi-spezifisch,
   nichts deployen, lokal entwickeln mit Pi im Hinterkopf"); Pi-Voraussetzungen
   als README-Annahmen; LAN-Belege für den Pi-Fall vorbereitet (save/load-Pfad
   existiert seit B04). Belege für später: drei Pi-OUIs im ARP (.135 = b8:27:eb,
   SSH alive/Permission denied; .106/.108 = dc:a6:32), mDNS löst nicht auf.

**Regressionen**: Default-Playwright **22/22** (Override verändert nichts);
`task test` komplett: pytest **5** + Playwright **22** ✓. Stack läuft/healthy
durchgehend (`task status` ✓).

**Nächste Aktion**: Abschlussreview — zwei kritische Subagenten parallel (Diff:
playwright.config.ts, README.md, STATUS.md; Akzeptanzfälle oben; Testergebnisse).

### B05-Abschlussreview (2026-12-30, zwei kritische Subagenten parallel)

**Reviewer 1** (Abnahme-Diff, Live-Belege): **FREIGABE**. Alle Akzeptanzfälle
belegt und live gegengeprüft (curl/lsof/Titel/Asset/arch; Override neutral für
Default/CI — `||`-Fallback, kein CI-Workflow existiert; webServer-Reuse bei
laufendem Stack testet den Container-Dist, konsistent mit README; README ↔
Taskfile ↔ compose konsistent; Nutzerentscheid ehrlich dokumentiert). Minor:
N1 (niedrig) — Whitespace-only `E2E_BASE_URL=" "` wäre truthy und als baseURL
„ " durchgereicht, obwohl der Kommentar „nicht leer" verspricht.

**Reviewer 2** (Betriebs-/Ehrlichkeits-Perspektive): **ÄNDERN** (enger Schnitt).
F1 (mittel): README behauptet auf x86 mehr als belegt („funktionsgleich, aber
langsamer" ohne x86-Lauf; Leitplanke „keine Behauptung über nicht getestete
Plattformen"; interner Widerspruch zur älteren Zeile „grundsätzlich").
F2 (niedrig, optional): webServer-Probe bleibt 127.0.0.1 bei Override;
versehentlich exportiertes E2E_BASE_URL könnte die dauerhafte Suite still
umlenken → Absicherung im `task test`-Task. F3 (niedrig, optional): „CI bleibt
127.0.0.1" erst wahr, wenn CI die Variable nicht selbst setzt (kein CI existiert).
Nach F1-Korrektur ohne Vollreview freigabefähig.

**Meine Bewertung + Korrekturen** (alle drei mitgenommen):
- README-F1: „funktionsgleich, aber langsamer" → „auf x86 **nicht getestet**;
  zu erwarten ist funktionsgleiches, aber langsamer Verhalten".
- playwright.config.ts N1: `process.env.E2E_BASE_URL?.trim() || …` —
  Semantic-Beleg (node): unset/„"/„ " → Default; echte URL → Override.
- Taskfile F2: `task test` setzt `E2E_BASE_URL= npx playwright test` (explizit
  leer) — Beleg: `E2E_BASE_URL=http://192.168.178.132:8000 task test` →
  pytest 5 + Playwright **22/22** (Guard neutralisiert die exportierte Variable;
  dauerhafte Suite bleibt deterministisch).
- F3: bewusst offen (kein CI existiert; beim ersten CI-Schritt nachziehen —
  dort E2E_BASE_URL-Handling prüfen).

**Urteil**: Alle Befunde überführt, Regressionen grün → **B05 GEPRÜFT**.

### C01.1-Prüfprotokoll (2026-12-30, Backend-Umsetzung TDD)

**TDD-Belege**:
- Rot: `tests/test_robot.py` zuerst geschrieben → `ImportError: cannot import
  name 'build_provider' from 'server.app'` (erwarteter Grund: Implementierung
  fehlt).
- Grün nach Implementierung: `uv run pytest -q` → **18/18** (Health 4 +
  Robot 14; der einzige Zwischenschritt war der Clamp-Lauf, der in den
  Default-Abbruch lief → Test nutzt jetzt `interrupt_every=0`, Semantik
  dokumentiert in `robot.py`).
- Live-Muster (frischer Provider, 6 Aufrufe): `[(200, cleaning), (200,
  returning_home), (200, charging), (200, idle), (503, robot_unreachable),
  (200, cleaning)]` — exakt das Akzeptanzmuster.
- `device`-Startup-Fehler live: `ROBOROCK_MODE=device uv run python -c
  "import server.app"` → `RuntimeError: ROBOROCK_MODE=device ist bekannt,
  folgt aber mit C02 (reales Gerät).` (fail fast beim Import, kein Fallback).
- Leitplanke: `/api/status` besteht den geteilten Socket-Block-Test
  (`outgoing_sockets_blocked` jetzt in `conftest.py` für Health + Robot
  geteilt) — kein Cloud-Connect zur Laufzeit.

**Umgesetzte Dateien**: `server/robot.py` (Vertrag + SimulatedRobot),
`server/app.py` (`/api/status`, `resolve_mode`, `build_provider`,
Dependency-Override-Punkt `get_provider`), `conftest.py` (Fixture-Teilung),
`tests/test_robot.py` (14 Fälle), `tests/test_health.py` (Fixture entfernt),
`compose.yaml` (`ROBOROCK_MODE` + `ROBOROCK_SIMULATOR_INTERRUPT_EVERY`
verdrahtet).

**Offene Punkte**: kein Lint-/Type-Checker im Repo konfiguriert (nur pytest) —
bewusst offener Punkt, beim ersten Infra-Schritt nachziehen; `.env`
(ROBOROCK_USER/PASS) bleibt in C01 bewusst ungelesen (Lücke für C02, im
README-Modus-Abschnitt zu markieren — C01.3).

**Commit**: `137377f` (committed + gepusht).

**Nächste Aktion**: C01.2 UI-Entwurf → zwei UI-Reviewer parallel.

### C01.2-Prüfprotokoll (2026-12-30, UI-Review vor Implementierung)

**Entwurfsstand**: Rev 1 `acf843d` → Review → Rev 2 `1ce92ca` (alle Befunde
übernommen). Re-Check-Kurzzüge laufen.

**Review 1+2** (zwei kritische UI/UX-Subagenten parallel, frischer Kontext,
nur lesend): beide **ÄNDERN** (eng), kein Befund verworfen.

Reviewer 1 (Schwerpunkte: visuelle Ruhe/Konsistenz + Bedienabläufe):
- R1-1 (mittel): Banner-Bereich-Gating ließ P5 „Banner sofort" platzen →
  §2c Gating `serviceState() !== null || robotOffline()`, P6 + Test 11.
- R1-2 (mittel): „ausgegraut" ohne prüfbaren Vertrag → Hook
  `status-card--offline`, ausgegraute Punktfarbe `#9ca3af`, Test 3.
- R1-3 (niedrig): Retry-Button-Assert unscharf gescort → Test 3 nur innerhalb
  Roboter-Banner-Container; Test 4 prüft Health-Banner-Button.
- R1-4 (niedrig): P5 verschwand das Badge → P5-Zeile ergänzt, Test 1.
- R1-5 (niedrig): gestapelte Banner ohne Abstand → Stack `gap: 12px`, Test 4
  (Abstand ≥ 8 px + Y-Ordnung).

Reviewer 2 (Schwerpunkte: Eindeutigkeit der Zustände + Umsetzungstauglichkeit):
- R2-F1 (mittel): Fehlerpfad enger als Backend-Vertrag → §2c spiegelt B02
  (alles außer 200 + gültigem Body), Modus-Signal nur aus gültigem Body, Test 10.
- R2-F2 (mittel): P2-Sprung/P3-Erholung/P5 ohne Test → Tests 3/9/10.
- R2-F3 (mittel): Banner-Text-Abweichung undeklariert + Wortverwechslung
  Roboter/Dienst → Wording „Keine Verbindung zum Roboter" wie Gesamtentwurf,
  HH:MM:SS in §5 deklariert, exakter Satz in Tests 3/4.
- R2-F4 (niedrig): Banner-Persistenz/Screenreader-Spam → ein persistentes
  Element, kein Re-Erzeugen pro Poll, `role="alert"` nur beim Zustandswechsel,
  Test 6 (Anzahl-Assert).
- R2-F5 (niedrig): Desktop-Kartenbreite unklar → C01 volle Breite,
  Zweispaltigkeit mit D01 (§2b/§5).

**Verifiziert ohne Befund (R1)**: Badge-Kontrast ≈ 10,3:1, Badge-Passform
390 px, Desktop-Anker `.nav-title`, alle Belege stimmen.

**Urteil nach Übernahme**: R2 = ohne Vollreview freigabefähig; R1 forderte
„erneut vorlegen" und R1-1/R1-2 tragen geändertes Verhalten → Kurzzug an beide
Reviewer (Befund-für-Befund-Nachweis).

**Re-Check-Kurzzüge**: R1 **FREIGABE**, R2 **ÄNDERN (eng)** — Rev 3 erfüllt
beide; kein Vollreview nötig (Befund-für-Befund-Nachweis jeweils erbracht).

### C01.2-Prüfprotokoll (2026-12-30, Umsetzung + Munim/Safari-Abnahme)

**Umsetzung** (TDD, rot → grün): `web/src/app/robot.ts` (Vertrags-Spiegel:
`RobotState`/`RobotMode`/`RobotStatus`/`RobotStatusResponse`/`RobotPollResult`,
`readMode`, `isRobotStatusResponse`), `web/src/app/robot.service.ts` (`poll()`
mit Mode-Signal-Extraktion aus `HttpErrorResponse.error` im Fehlerpfad),
`app.ts` (Signals `robotMode`/`robotStatus`/`robotStand`/`robotOffline`,
`STATE_LABELS`, `STATE_DOT_COLORS`, 5-s-`setInterval`-Polling,
`robotBannerText`, `formatTime`), `app.html`/`app.css` (Badge in `.nav`
desktop + `.title-bar` mobile, Banner-Stack mit `robot-banner` oben,
Statuskarte mit `status-card--offline`-Hook, Lade-Platzhalter).

**Rot-Belege + Zwischenfixes**: `robot.spec.ts` (11 Fälle × 2 Viewports)
zuerst geschrieben, je Fall aus erwartetem Grund rot. Zwei Fixe beim Grünwerden:
(1) Mode-Signal bei 503 ging verloren — plain `catchError` warf den Body weg →
Extraktion im Fehlerpfad (`catchError` mit `HttpErrorResponse.error`);
(2) negativer Zeitstempel-Check nutzt `not.toHaveText(/…/)` (Locator-Native —
`not.toMatch` erhält einen Locator, keinen String).

**Tests**: `task test` → **62 passed** (pytest 18 + Playwright 44 = robot 11 +
navigation 6 + health 5 Fälle × 2 Viewports). `navigation.spec.ts`-Test
„Start-Anzeige ehrlich" auf C01-Wirklichkeit umgeschrieben (Karte-oder-Banner +
Badge sichtbar, Platzhalter weg).

**Container-Beleg**: `task build` (Image `8103752f086b`, Tag
`roborock-local:latest`) + `ROBOROCK_SIMULATOR_INTERRUPT_EVERY=2 task run`;
Container liefert Bundle `main-XDL34INY.js`; `/api/status` wechselt 200/503 wie
erwartet. Pitfall bestätigt: laufender Stack shadowed Port 8000 → Frisch-Pfad =
`task stop` → `task test` → `task build` → `task run`.

**Munim/Safari-Durchlauf** (2026-12-30, echtes Safari, Bundle `main-XDL34INY.js`
per DOM-Check bestätigt):
- Blocker-Auflösung: Mac war am Sperrbildschirm (Screens zeigten nur Wallpaper,
  Fenster nicht composited; `do JavaScript` lief trotzdem) → Nutzer hat
  entsperrt; danach volle Sichtprüfung möglich.
- **Breit (1280×800)**: Seitenleiste mit „Simulator"-Badge unter dem
  App-Titel; Statuskarte (Zustand „Bereit"/„Rückkehr zur Basis", „Batterie
  98 %", Stand HH:MM:SS); „Dienst ok"-Banner; DOM-Loop über 14 s belegt den
  Wechsel: `robot-banner` + `status-card--offline` + ausgegraute Punktfarbe
  erscheinen/verschwinden im 5-s-Takt (Interrupt every 2 → Banner in jeder
  zweiten Poll-Runde), Banner-Text exakt „Keine Verbindung zum Roboter —
  letzter bekannter Stand: …", kein Retry-Button.
- **Schmal (390×800)**: Titelzeile mit Badge rechts; Roboter-Banner oben,
  „Dienst ok" darunter, Karte-Platzhalter „Karte folgt mit C03."; Bottom-Nav
  mit aktivem Tab; Nav-Klick auf „Karte" → Platzhalterwechsel, Shell bleibt
  erhalten, Badge persistent.
- Urteil: **BESTANDEN** — Badge, Roboter-Banner, Ausgrau-Karte und Navigation
  in beiden Breiten beobachtet; Playwright bleibt die dauerhafte Abdeckung.
- Nächste Aktion: C01.3 (Taskfile-Modus-Lücke + Abschlussreview).

### Anforderungen zentralisiert + Review-Prompts erweitert (2026-12-30)

Nutzeranforderung N07–N09: höchste Coding-Standards, Reviewer prüfen sie
stets mit ein, alle Anforderungen zentral (eine Source of Truth).

- `ANFORDERUNGEN.md` neu: §N (N01–N09 Nutzeranforderungen mit Ursprung),
  §P (P1 Betrieb/Reichweite, P2 Artefakte/Task-Befehle, P3 Sicherheit,
  P4 Simulator-Vertrag, P5 Karten, P6 Codeübernahme), §S (S1 Typen, S2 Namen/
  Struktur, S3 Tests, S4 Werkzeuge/Nachweise, S5 UI-Sprache), Zeiger-Tabelle
  auf die lebenden Listen (Funktionsmatrix, Aufgaben, Entscheidungen →
  STATUS.md; Entwürfe/Architektur → docs).
- `AGENTS.md`: Schritt 1 liest jetzt ANFORDERUNGEN.md; alle drei
  Review-Prompts (Plan, UI, Abschluss) prüfen §S/§N/§P; „Technische
  Leitplanken" und die Übernahme-Regeln verweisen auf §P1–§P6/§S.
- Belegter Werkzeug-Stand: Angular `strict` + `strictTemplates` erzwungen
  durch den Build (`web/tsconfig.json`); Python = Pydantic-Verträge ohne
  ruff/mypy; Angular ohne eslint → Aufgabe **B06** (OFFEN) angelegt.
- D00-Entwurf Rev 3 vorab committed (`45338f5`), damit der Re-Check auf dem
  neuen Stand läuft.

### D00-Prüfprotokoll (2026-12-30, Umsetzung + Munim/Safari-Abnahme)

Umsetzung laut Rev 3 §8:
- `0132447`: Dark-Tokens (`styles.css` global: `:root`/`body`/border-box-los),
  Component-Styles nur Verwendungen; Shell-Umbau (Karte + Platzhalter aus
  `@switch` in `.shell-data`, Header-Punkt mobil unter Titelzeile / Desktop
  unten links in der Sidebar, Erfolgs-Banner entfällt, Fehlerbanner bleibt);
  `app.ts` Punktfarben + `serviceState()`/`serviceDotColor()`/`serviceLabel()`;
  Test-Updates (health.spec 6 Tests, robot.spec Test 3/11/13, navigation.spec
  Fokus-Ring).
- `5d1f3f2`: Fix aus dem Safari-Lauf — globales `box-sizing: border-box`
  (Sidebar `min-height: 100dvh` + 16px-Padding lief ohne border-box über die
  Viewport-Höhe; der Desktop-Footer mit `margin-top: auto` rutschte um 16px
  unter den Break, im DOM sichtbar aber uncomposited) + `.main-column`
  `padding-bottom: 64px` (gemessene Bottom-Leiste ≈ 61px: Icon 24 + Gap 4 +
  Label + 8px-Padding je Seite; Item-`min-height: 48px` ist durch den Inhalt
  nicht begrenzend).

`task test` auf Final-Stand `5d1f3f2`: **70 passed** (pytest 20 + Playwright
50 = Ziel erreicht). Vorher auf `0132447` ebenfalls 70.

**Munim/Safari-Durchlauf** (2026-12-30, echtes Safari, Bundle per DOM-Check):
- **Schmal 390×800 (Build 0132447)**: Titelzeile + „Simulator"-Badge rechts;
  „● Dienst ok" unter der Titelzeile (grün, sichtbares Label); Karte mit
  Zustands-Punkt (blau bei „Rückkehr zur Basis"/„Reinigt"), Batterie %,
  Stand HH:MM:SS; Bottom-Leiste drei Tabs, aktiver Tab hervorgehoben.
  Kein Erfolgs-Banner. Transienter 503: Fehlerbanner mit letztem Stand —
  Grenzfall beobachtet.
- **Breit 1280×860 (Build 5d1f3f2, nach border-box-Fix)**: Seitenleiste mit
  Titel + Badge; Kerndaten-Karte; „● Dienst ok" unten links sichtbar
  (DOM: `service-state--desktop` display:flex, `service-state--mobile`
  display:none); Titelzeile versteckt.
- **Bedienablauf (schmal)**: Start → Karte → Einstellungen; Karte bleibt auf
  allen Tabs sichtbar (R2-F3); Klick erreicht die Tabs; Enter aktiviert den
  fokussierten Tab (JS-Fokus + Enter → `aria-current` wechselt).
- **BLOCKIERT-Teil**: Live-Compositing auf dem Final-Stand — nach einem
  Favorites-Klick (cardmarket.com/Cloudflare) renderte die Web-Fläche nur
  noch schwarz (Toolbar composited, DOM per `do JavaScript` lebt: App
  gemountet, Kartenwerte, Service-State); Display-Screens zeigten nur
  Wallpaper, System Events meldete 0 Fenster → Environment-Lock/Space-
 wechsel, nicht App-Fehler. Resize/Reload/Minimize-Restore/Caffeinate ohne
  Wirkung. Visuelle Nachprüfung des CSS-only-Diffs (48→64px
  `padding-bottom`) deshalb per DOM + Playwright getragen; der visuelle
  Beleg stammt vom Boxfix-Build (identische Struktur).
- Urteil: **BESTANDEN** für 0132447/5d1f3f2-Struktur; Compositing-Blocker
  dokumentiert (kein App-Befund).
- Abschlussreview: zwei kritische Subagenten parallel gestartet (Urteile
  folgen).

### D00-Abschlussreview + Fix-Protokoll (2026-12-30)

**Urteile**: R1 **FREIGABE (eng)**, R2 **ÄNDERN (eng)**; R2 hatte `task test`
selbst laufen lassen (damals 70 passed). Judge-Bewertung: der doppelte Befund
R1-F1/R2-F1 (fehlende §7-Testabdeckung für Containment/Layout) ist deckungs-
gleich zweimal gefunden → Pflicht-Fix jetzt. Adoptiert: R1-F1/R2-F1
(Containment-Asserts), R2-F3 (`serviceDotColor`/`serviceLabel` null-fest),
R1-F2 (`--neutral-off`-Alias-Token mit Kommentar), R1-F3 (Icon-Regression
`y2="20"` → `y2="3"` zurücknehmen — git-diff belegt versehentliche Änderung),
R2-F2 (Poll-Ordnungs-Guard). Nicht adoptiert: keine weiteren.

**Fix-Commit `892c5cb`** (5 Dateien, +121/−17):
- `robot.spec.ts` Test 4: Worst-Case-Containment — `scrollHeight === clientHeight`
  (kein Scrollen) + Bounding-Box-Containment von `.status-card` und `.nav`
  im 390×844-Viewport (nur im Touch-Projekt, per Viewport-Breite verzweigt).
- `navigation.spec.ts` Layout-Form-Test: Desktop-Asserts — aktives Eintrags-Paar
  `color rgb(96,165,250)` / `background-color rgb(31,36,48)`, `.status-card`-
  Breite ≤ 641px, `.service-state--desktop`-Box innerhalb des Viewports
  (zugleich Regressionstest für den border-box-Fix `5d1f3f2`).
- `app.ts`: `serviceDotColor()`/`serviceLabel()` verzweigen explizit über
  `'ok'`/`'error'` und **werfen** bei null (Template-Guard ist einzige
  None-Quelle; künftiger Guard-Verlust wird laut statt stiller Rot-Erfindung).
  Parameter-Variante (`state: 'ok' | 'error'`) verworfen: Angular narrowt im
  `@if`-Guard nicht über Funktionsaufrufe hinweg (TS2345 im Build).
- `app.ts`: Poll-Ordnungs-Guard — `robotPollRunning`-Flag; Tick während
  laufendem Abruf wird übersprungen, damit ein spät eingehender alter Poll
  einen neueren Zustand nie überschreibt.
- `app.html`: Icon-Revert (`y2="20"` → `y2="3"`, drei Icons betroffen).
- `styles.css`: `--neutral-off: #9aa4b2` als Alias von `--text-2` mit
  Kommentar (bewusst identisch, kein eigener Ton).
- `robot.spec.ts` **Test 14 neu** (Poll-Ordnung): erster Response hängt über
  ein Intervall hinaus; Tick bei ~5 s muss übersprungen sein (calls === 1),
  nach Freigabe läuft Polling fort (calls ≥ 2). → Playwright 52 (robot 14 +
  navigation 6 + health 6 × 2 Viewports), **`task test` → 72 passed**. Neue
  Baseline.

**Munim/Safari-Durchlauf auf `892c5cb`** (2026-12-30):
- Environment: kein Frontmost-Prozess (System Events meldet 0); beide
  Safari-Fenster `visible:true`/`miniaturized:false` aber `visibilityState:
  hidden` und auf fremdem Space; Display-Capture zeigt nur Wallpaper.
  Gegenmaßnahmen erfolglos: activate/AXRaise/Cmd-N/`make new document`
  (neues Fenster ebenfalls hidden)/Window-Menü-Klick/Caffeinate/Resize.
  `screencapture -l` liefert Toolbar + Schatten, Web-Fläche schwarz.
  → Compositing-Blocker wie beim Final-Stand oben; DOM-Beleg trägt.
- **Schmal 390×844**: app-root gemountet, h1 „Roborock Local", mobile
  Service-Punkt sichtbar + Label „Dienst ok", Desktop-Instanz verborgen,
  nav `position: fixed`, Karte live („Reinigt", „Batterie 99 %", Stand),
  Icon-`y2`-Werte enthalten drei `3` → **Icon-Revert lebt**.
- **Interaktion (dispatched clicks)**: Start → Karte („Karte folgt mit
  C03." sichtbar, Karte bleibt) → Einstellungen („Einstellungen folgen ab
  D01.", Karte bleibt) → Start (`aria-current=page`, Karte live).
- **Breit 1280×800**: nav `static`, Grid `220px 1060px`, Desktop-Punkt
  sichtbar / mobile verborgen, aktives Paar `rgb(96,165,250)` auf
  `rgb(31,36,48)`, Kartenbreite exakt 640px (border-box-Regression gedeckt).
- Urteil: **BESTANDEN** (DOM-Beleg beide Breakpoints + Interaktion);
  Compositing-Blocker dokumentiert (kein App-Befund). D00 → **GEPRÜFT**.
