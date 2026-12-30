# C01.2 UI-Entwurf — Statuskarte, Simulator-Badge, Roboter-Banner

Entwurfsstand: 2026-12-30, **vor Umsetzung** (kein Produktivcode). Geltungsbereich: nur
der C01-Ausschnitt (Statusanzeige + Modus-Kennzeichnung + Roboter-Verbindung) im Kontext
des freigegebenen Gesamtentwurfs `docs/ui-entwurf.md` (Rev 3). Alles Weitere (Aktionen,
Karte, Einstellungen) bleibt dort, wo es ist — C01 fügt nichts Erfindetes hinzu.

## 1. Nutzerziel und Rahmen

Fabian soll auf einen Blick sehen: **Was macht der Roboter? Wie voll ist der Akku? Ist der
Wert frisch — und laufe ich gerade im Simulator?** C01 ist passiv (kein Befehl wird vom
Nutzer ausgelöst): der Dienst pollt `/api/status` alle 5 s, die Ansicht zeigt das Ergebnis.
Deutsche Beschriftung, Belege aus `server/robot.py` (Zustände idle/cleaning/
returning_home/charging; Batterie 0–100, nie None im Simulator).

**Deutsche Zustandslabels** (final für C01; Vorschlag aus STATUS.md C01 Rev 2):

| `RobotState` | Label |
|---|---|
| `idle` | Bereit |
| `cleaning` | Reinigt |
| `returning_home` | Rückkehr zur Basis |
| `charging` | Lädt |

## 2. Elemente

### 2a. Simulator-Badge (Modus-Kennzeichnung nach B01a-Entwurf §2)

- Volltext **„Simulator"**, grauer Outline-Badge (1 px Rahmen `#9ca3af`, Text `#374151`,
  Radius 999 px, 13 px) — nicht akzentfarben, wirkt nicht klickbar, kein Banner.
- **Platzierung (B01a, unverändert):** Smartphone rechts in der Titelzeile; Desktop in der
  Seitenleiste unter dem App-Titel „Roborock Local".
- **Sichtbarkeit:** nur wenn `mode === "simulator"` — aus einem **persistierten
  Modus-Signal**: jeder Response-Body (200 und 503) trägt `mode`; das Signal wird beim
  ersten Response gesetzt und bei 503 **nicht** geräumt (Badge bleibt sichtbar). Vor dem
  ersten Response: kein Badge (ehrlich: Modus noch nicht bestätigt). `mode === "device"`
  (ab C02) → kein Badge.
- Kontrast: Text `#374151` auf Weiß ≥ 7:1 (AA/AAA); Outline-Huell ist Dekoration, kein
  Kontrast-Zwang.

### 2b. Statuskarte (Start-Ansicht)

```
Smartphone (390 px):                      Desktop (1280 px, Start = zweispaltig,
                                          links Statuskarte größer — Entwurf §3):
┌───────────────────────────┐             ┌────────────────────────────────────┐
│ ● Reinigt                 │             │ ● Reinigt                          │
│          Batterie 99 %    │             │              Batterie 99 %         │
│ Stand: 14:32:05           │             │ Stand: 14:32:05                    │
└───────────────────────────┘             └────────────────────────────────────┘
```

- **Zustand** links (Punkt + deutsches Label), **Batterie** rechts als Text
  („Batterie 99 %" — **kein Balken in C01**; der Entwurf-Balken für Desktop folgt mit
  D01, wo er Auftragskontext hat — bewusst vereinfacht, siehe §5).
- **Stand-Zeile**: absoluter Zeitstempel `HH:MM:SS` der **letzten erfolgreichen**
  Statusabfrage (Client-Uhrzeit beim Erfolg). Fixiert bei 503 (der Wert stammt aus dem
  letzten Erfolg); bei Erholung springt er auf den neuen Erfolg.
- **Punktfarbe** (Vorschlag, Reviewer-Prüfung): `idle` neutralgrau `#9ca3af`,
  `cleaning`/`returning_home` Akzentblau `#2563eb` (aktive Arbeit), `charging`
  Erfolg-Grün `#166534`. Nur der Punkt trägt Farbe — die Karte bleibt visuell ruhig.
- **Fehlerzustand (503):** Karte bleibt mit **letztem bekanntem Stand** sichtbar, aber
  **ausgegraut** (Text `#5b6472`, Punkt ausgegraut) — Gesamtentwurf §3 „Verbindung
  verloren: Statuskarte ausgegraut, Banner Offline, letzter Stand sichtbar".
- **Vor dem ersten Response:** Kartenbereich zeigt „Status wird geladen …"
  (Platzhaltertext, keine Werte, kein Badge). Ehrlich statt leer.
- Karte ist **kein Live-Region-Element** (Polling alle 5 s würde Screenreader spammen);
  nur die Roboter-Banner sind `role="alert"`/`role="status"`.

### 2c. Roboter-Banner (Verbindungsabbruch)

- Erscheint bei 503, verschwindet beim nächsten 200. **Kein Retry-Button** — das
  Polling läuft im Fehlerfall alle 5 s weiter und erholt sich automatisch
  (bewusste Vertragsteilung zu B02, STATUS.md C01 Rev 2).
- Text (Offline-Paar, BG `#e5e7eb`, Text `#374151`):
  **„Roboter nicht erreichbar — letzter bekannter Stand: HH:MM:SS"**.
- `role="alert"` (Zustandswechsel, den man wissen muss).
- **Platzierung:** oberster Banner im Banner-Bereich, direkt unter der Titelzeile —
  der Health-Banner (B02, mit „Erneut versuchen") steht **darunter**. Beide können
  gleichzeitig erscheinen (Roboter abgebrochen UND Dienst weg) und sind gestapelt,
  keiner verdeckt den anderen. Erfolgsmeldung „Dienst ok" (B02) bleibt wie bisher.

## 3. Bedienabläufe (Ausgangszustand → sichtbare Reaktion → Befehl → Rückmeldung)

C01 hat **keine Nutzeroingabe und keine gesendeten Befehle** — nur Polling
(`GET /api/status` beim Laden + alle 5 s). Das ist die ehrliche Aussage: keine
erfundenen Kommandos vor D01.

| # | Ablauf | Sichtbare Reaktion | Befehl | Erfolg | Fehler |
|---|---|---|---|---|---|
| P1 | App lädt | „Status wird geladen …"; nach erstem 200: Karte mit Zustand/Batterie/Stand, Badge erscheint (Modus aus Body) | `GET /api/status` | Karte gefüllt | — |
| P2 | Poll läuft (alle 5 s) | Werte springen deterministisch (Simulator); Stand-Zeitstempel aktualisiert sich | `GET /api/status` | — | — |
| P3 | 503 eintrifft | Roboter-Banner oben (letzter bekannter Stand), Karte ausgegraut, **Badge bleibt**, Polling läuft weiter | `GET /api/status` (weiter) | nächster 200: Banner weg, Karte aktiv, Stand neu | Banner bleibt bis 200 |
| P4 | Health-Fehler zusätzlich | Health-Banner **unter** Roboter-Banner gestapelt, je eigener Button/Text | — | Health-Erfolg räumt nur seinen Banner ab | — |
| P5 | Erster Response ist 503 | Banner sofort, Karte bleibt „Status wird geladen …" (kein letzter Stand vorhanden → Banner ohne Zeitangabe: „Roboter nicht erreichbar") | — | — | — |

**Grenzfall P5 bewusst:** gibt es keinen bekannten Stand, nennt der Banner keinen
Zeitstempel („Roboter nicht erreichbar —" ohne Stand-Zeile), statt „00:00:00" zu
erfinden.

## 4. Daraus abgeleitete Abnahmetests (C01 Akzeptanzfall 2, beide Viewports)

1. **Badge:** gemocktes `mode:"simulator"` → Badge „Simulator" in beiden Viewports an
   der richtigen Stelle (Smartphone Titelzeile rechts, Desktop Seitenleiste);
   gemocktes `mode:"device"` → kein Badge; vor erstem Response → kein Badge.
2. **Karte:** gemockter 200 → Zustand-Label (deutsch), Batterie-Prozent, Stand-Zeile
   mit Zeitstempel sichtbar; Werte kommen aus dem Body (keine erfundenen Felder).
3. **503-Pfad:** gemockter 503 → Roboter-Banner mit „Roboter nicht erreichbar" +
   letztem bekannten Stand; **kein Retry-Button im Roboter-Banner**; Badge bleibt
   sichtbar (Explizit-Assert); Karte ausgegraut; gemockter Erfolg → Banner weg,
   Karte aktiv.
4. **Banner-Koexistenz:** Health-Fehler + Roboter-Fehler gemockt → zwei Banner
   gestapelt, Roboter-Banner oben; Health-„Erneut versuchen" bedient nur den
   Health-Pfad.
5. **Persistenz des Modussignals:** 200(simulator) → 503 → Badge noch sichtbar;
   der Modus wechselt nie durch einen Fehler (kein Fallback).
6. **Polling-Verhalten:** im Fehlerfall wird weiter gepollt (Mock zählt Aufrufe:
   nach 503 kommt ein weiterer Request) — belegt den „kein Retry-Button"-Entscheid.
7. **Ladezustand:** vor erstem Response „Status wird geladen …", kein Badge, keine
   erfundenen Werte.

## 5. Bewusste Vereinfachungen / Abweichungen (Reviewer-Prüfung)

- **Batterie als Text, kein Balken** (Entwurf §3-Desktop nennt einen Balken): ohne
  Auftragskontext in C01 ist der Balken Dekoration; Text ist ehrlicher und testbarer.
  Balken folgt mit D01 — Abweichung bewusst deklariert.
- **Stand als absoluter Zeitstempel** (Entwurf-Mockup zeigt „vor 3 s"): relative Zeit
  bräuchte einen tickenden Timer; absolut ist testbar und bei 503 eindeutig fixiert.
  Der Veraltet-Banner (D01/F01) führt relative Zeit ein, wo sie Aufgabe ist.
- **Punktfarbe je Zustand** ist ein Vorschlag (ruhige Karte, Farbe nur am Punkt) —
  Reviewer können auf-neutral-farben-Variante verlangen.
- **Kein Auto-Retry-Button** beim Roboter-Banner weicht von B02 ab — belegt in
  STATUS.md C01 Rev 2 (Polling läuft weiter, manuelle Retry wäre doppertätig).

## 6. Offene Punkte (ehrlich)

- Raum-IDs/Namen, Karte, Aktionen: bleiben im Gesamtentwurf (C03/D01).
- `mode:"device"`-Badge-Verhalten: heute nicht erreichbar (C01-Backend kippt bei
  `device`); der Test mockt den Body trotzdem (Vorbereitung C02).
- Dark Theme: nicht enthalten (kein Bedarf belegt, wie im Gesamtentwurf §8).