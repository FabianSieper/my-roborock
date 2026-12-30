# Roborock Local

Lokaler Microservice für den Roborock Qrevo Pro auf einem Raspberry Pi:
deutschsprachige Web-App (Angular) plus FastAPI-Dienst, der direkt im LAN mit dem
Roboter spricht. Kein Hersteller-Cloud-Dienst, kein Broker, kein Home Assistant als
Voraussetzung. Alle Assets werden lokal ausgeliefert, keine Telemetrie.

Der Browser spricht mit dem Dienst (`http://<host>:8000`, same-origin); nur dieser
spricht im LAN mit dem Roboter. Simulator und reales Gerät hinter demselben
kleinen Vertrag — der Simulator wird explizit gekennzeichnet und nie automatisch
bei Verbindungsfehlern aktiv.

## Voraussetzungen

- Zielhardware: Raspberry Pi 4/5 mit Raspberry Pi OS 64-bit (linux/arm64). Andere
  Hosts funktionieren grundsätzlich, brauchen für das arm64-Image aber Emulation.
- Docker mit Compose — `docker-compose`-Binary **oder** `docker compose`-Plugin;
  beides wird zur Laufzeit erkannt.
- [task](https://taskfile.dev) für die Lebenszyklus-Befehle.
- Nur für `task test` (Entwicklung): Python ≥ 3.11 mit `uv` und Node.js ≥ 22.
  Der erste Testlauf braucht Internet (uv-Sync, `npm ci`, Chromium-Cache); danach
  läuft alles offline (belegt: kompletter `task test`-Lauf mit blockiertem Netz).

## Schnellstart

```sh
task run      # startet den Dienst im Hintergrund, wartet auf Bereitschaft, zeigt die URL
task status   # Zustand, Health, Modus, Geräteverbindung und URL
task stop     # beendet den Stack idempotent; Container und Image bleiben erhalten
```

Danach im Browser `http://localhost:8000` — im LAN auf dem Pi `http://<pi-ip>:8000`.

`task run` baut **nur bei fehlendem Image** neu; ein vorhandenes Image wird nie neu
gebaut oder gezogen. Gezielter Neubau: `task build`.

## Befehle

| Befehl | Wirkung |
|---|---|
| `task run` | Startet den Dienst im Hintergrund. Baut nur bei fehlendem Image, wartet max. 60 s auf `/api/health` und zeigt die URL. Bei Timeout: Unterscheidung „Container healthy aber Port tot" (Daemon/Port-Forwarding) vs. „Container nicht healthy" (Logs-Auszug). |
| `task stop` | Stoppt den Stack idempotent. Es gibt derzeit **keine persistenten Daten** (bewusste Lücke aus B03, keine Volumes). `restart: unless-stopped` startet einen manuell gestoppten Container nicht selbst neu. |
| `task status` | Vier ehrliche Zustände: Daemon nicht erreichbar / gestoppt bzw. nie gestartet / läuft (Health, Modus, Geräteverbindung und URL — Modus und Verbindung direkt aus `/api/status`, C01.3) / Container läuft aber Dienst tot. |
| `task test` | Lint + Typprüfung + Tests ohne echte Gerätebewegungen: ruff, mypy (strict), pytest, eslint, ng build, prettier, Playwright (schmaler Touch- und Desktop-Viewport). Läuft der Stack, testet Playwright dessen Container-Dist; für den Frisch-Pfad vorher `task stop`. |
| `task build` | Baut das Image `roborock-local:latest` gezielt neu. Läuft der Stack, bleibt er beim alten Image, bis `task stop && task run`. |

## Konfiguration

`.env` enthält die Roborock-Zugänge (untracked, landet nie im Image). Der Dienst
liest die Datei **aktuell noch nicht** — die Zugänge werden mit C02 (reales Gerät)
angebunden. Bis dahin läuft der Dienst ohne Geräteverbindung.

### Modus (`ROBOROCK_MODE`)

Der Modus-Regler ist in `compose.yaml` verdrahtet (`environment:`) und über
`.env` oder Shell überschreibbar:

- **`simulator`** (Default): Der Dienst liefert einen deterministisch simulierten
  Roboter-Status unter `/api/status`; die App kennzeichnet den Modus mit einem
  grauen „Simulator"-Badge. Der Simulator aktiviert sich **nie automatisch** bei
  Verbindungsfehlern — er ist immer explizit konfiguriert.
- **`device`**: bekannt, folgt mit C02 (reales Gerät). Ein `device`-Wert kippt beim
  Start mit eigenem Fehler (fail fast, kein stiller Fallback).
- **Unbekannter Wert**: ebenfalls Startup-Fehler — Ehrlichkeit vor Bequemlichkeit.

Zusätzlich: **`ROBOROCK_SIMULATOR_INTERRUPT_EVERY`** (Default `5`) stellt den
reproduzierbaren Verbindungsabbruch des Simulators ein (jeder N-te Abruf → 503).
Das ist der Betriebs-Regler; Tests pinnen den Wert im Konstruktor.

## Architektur und Testumgebung

- **Image**: linux/arm64, nativ gebaut auf Apple Silicon (Beleg B03/B05:
  `docker image inspect roborock-local:latest` → `arch=arm64`). Auf x86-Hosts läuft
  dasselbe Image unter Emulation (QEMU) — auf x86 **nicht getestet**; zu erwarten ist
  funktionsgleiches, aber langsamer Verhalten. Der Pi bekommt dasselbe arm64-Image
  ohne Emulation.
- **Testumgebung Mac/Colima (arm64)**: Alle bis hier belegten Werte (Health,
  Lebenszyklus, Playwright-Läufe) stammen aus einer Colima-VM auf einem
  Apple-Silicon-Mac. Der Host-Zugriff läuft über den Colima-ssh-Mux-Proxy
  (`*:8000`); beobachteter Fehlermodus: Proxy tot → „Container healthy, Seite tot"
  (siehe Fehlersuche). Diese Werte sind **kein Pi-Beweis**.
- **Pi als Zielhardware (Test steht aus)**: Raspberry Pi 4/5, Raspberry Pi OS
  64-bit. Voraussetzungen als dokumentierte Annahmen: Docker mit Compose (Binary
  oder Plugin — werden zur Laufzeit erkannt), `task`-Binary, Internet für den
  ersten Build oder Offline-Pfad per `docker save`/`load` (siehe unten). Auf dem Pi
  misst `docker stats` direkt den Container (keine VM-Schicht). Startzeit und
  Speicher werden erst bei echtem Hardware-Test gemessen.
- **LAN-Erreichbarkeit — host-seitig belegt, zweites Gerät ausstehend**: Health,
  Titel und Asset antworten same-origin über die echte LAN-IP (200); der
  Playwright-Health-Smoke läuft einmalig gegen die LAN-IP via `E2E_BASE_URL`-
  Override (Default und CI bleiben 127.0.0.1). Zugriff von einem zweiten Gerät
  (z. B. Browser auf dem Handy) steht aus.

## Offline-Installation (Pi ohne Internet)

Das Image trägt einen festen Tag, unabhängig vom Clone-Verzeichnisnamen:

```sh
# Auf der Build-Maschine:
docker save roborock-local:latest | gzip > roborock-local.tar.gz

# Auf dem Pi:
gunzip -c roborock-local.tar.gz | docker load
task run   # Existenz-Check findet das Image → kein Neubau, kein Netz
```

`task run` prüft `docker image inspect roborock-local:latest` und baut nur, wenn das
Image fehlt. Ein anders benanntes Clone-Verzeichnis ist unkritisch.

## Fehlersuche

- **„Docker-Daemon nicht erreichbar"** (bei `task run`/`status`/`build`): `docker info`
  prüfen; bei Colima `colima status`, ggf. `colima start`.
- **Container healthy, Seite trotzdem tot**: Port-Forwarding des Daemons prüfen —
  beobachteter Colima-Fehlermodus (ssh-Mux-Proxy tot). `colima status`/`colima start`
  stellt den Host-Zugriff wieder her.
- **`task test` scheitert an „browser not found"**: Chromium-Cache fehlt. Der Task
  installiert sie bereits (`npx playwright install chromium`) — nur ohne Cache *und*
  ohne Netz schlägt das fehl.
- **Start-Timeout**: `task run` sagt selbst, ob der Container healthy ist (→
  Daemon/Port-Forwarding) oder nicht (→ Logs).

## Ehrliche Lücken (Stand 2026-12-30)

- Modus: Simulator-Modus läuft (C01, `/api/status` + Badge); `task status` zeigt
  Modus und Geräteverbindung real (C01.3). Das echte Gerät (Modus `device`) folgt
  mit C02 — bis dahin ist die angezeigte Geräteverbindung die des Simulators.
- `.env` wird noch nicht vom Dienst gelesen (C02).
- Keine persistenten Daten (B03 bewusst ohne Volumes).
- Echter Pi-Test zurückgestellt per Nutzerentscheid 2026-12-30 („lokal entwickeln
  mit Pi im Hinterkopf"); Pi-Voraussetzungen siehe „Architektur und Testumgebung".
- LAN-Zugriff von einem zweiten Gerät (Handy-Browser) steht aus.