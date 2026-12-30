# C01.2 UI-Entwurf — Statuskarte, Simulator-Badge, Roboter-Banner

Entwurfsstand: 2026-12-30, **Revision 3 (vor Umsetzung)** — nach UI-Review 1+2
(beide ÄNDERN, alle Befunde übernommen) und Re-Check-Kurzzug (R1 FREIGABE,
R2 ÄNDERN eng — N1/N2/N4 + billige Nachzüge übernommen, siehe §7). Kein
Produktivcode; nur Entwurf. Geltungsbereich: nur der C01-Ausschnitt (Status-
anzeige + Modus-Kennzeichnung + Roboter-Verbindung) im Kontext des freigegebenen
Gesamtentwurfs `docs/ui-entwurf.md` (Rev 3). Alles Weitere (Aktionen, Karte,
Einstellungen) bleibt dort, wo es ist — C01 fügt nichts Erfindetes hinzu.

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
  Modus-Signal**: das Signal wird aus dem **ersten Body mit `mode`-Feld im
  Vertragsschema** gesetzt (200 **und** 503 tragen `mode`) und bei 503 **nicht**
  geräumt (Badge bleibt sichtbar). Der Modus ist damit **bestätigt, sobald das
  `mode`-Feld im Schema steht** — unabhängig davon, ob der `robot`-Teil desselben
  Bodies gültig ist (Re-Check R1-N2 + R2-N3: Modus-Signal und Karten-Validität sind
  zwei getrennte Prüfungen). Vor dem ersten solchen Body: kein Badge (ehrlich: Modus
  noch nicht bestätigt). Ein Abort oder ein Body ohne `mode`-Feld setzt **kein**
  Signal. `mode === "device"` (ab C02) → kein Badge.
- **Karten-Validität (getrennt davon):** ein 200-Body trägt eine gültige Karte,
  wenn `robot.state` im Zustands-Vokabular (idle/cleaning/returning_home/charging)
  **und** `battery_percent` eine Ganzzahl ist (Spiegel der Tiefe des Vertrags in
  `server/robot.py`). Fremder `robot`-Teil bei vorhandenem `mode` → Fehlerpfad
  (Banner), aber Badge bleibt (Modus bestätigt).
- Kontrast: Text `#374151` auf Weiß ≈ 10,3:1 (AA/AAA, rechnerisch geprüft); Outline-
  Hülle ist Dekoration, kein Kontrast-Zwang.

### 2b. Statuskarte (Start-Ansicht)

```
Smartphone (390 px):                      Desktop (1280 px):
┌───────────────────────────┐             ┌────────────────────────────────────┐
│ ● Reinigt                 │             │ ● Reinigt                          │
│          Batterie 99 %    │             │              Batterie 99 %         │
│ Stand: 14:32:05           │             │ Stand: 14:32:05                    │
└───────────────────────────┘             └────────────────────────────────────┘
```

- **Zustand** links (Punkt + deutsches Label), **Batterie** rechts als Text
  („Batterie 99 %" — **kein Balken in C01**; der Entwurf-Balken für Desktop folgt
  mit D01, wo er Auftragskontext hat — bewusst vereinfacht, siehe §5).
- **Desktop-Breite (C01):** Statuskarte allein, **volle Breite der Content-Spalte**.
  Die Zweispaltigkeit des Gesamtentwurfs (Statuskarte links, Aktionen rechts) folgt
  mit D01, wo die rechte Spalte Inhalt hat — eine halbe leer gebliebene Spalte ließe
  die Startseite unfertig wirken.
- **Stand-Zeile**: absoluter Zeitstempel `HH:MM:SS` der **letzten erfolgreichen**
  Statusabfrage (Client-Uhrzeit beim Erfolg). Fixiert bei 503 (der Wert stammt aus dem
  letzten Erfolg); bei Erholung springt er auf den neuen Erfolg.
- **Punktfarbe** je Zustand: `idle` neutralgrau `#9ca3af`, `cleaning`/`returning_home`
  Akzentblau `#2563eb` (aktive Arbeit), `charging` Erfolg-Grün `#166534`. Nur der
  Punkt trägt Farbe — die Karte bleibt visuell ruhig.
- **Fehlerzustand (503):** Karte bleibt mit **letztem bekanntem Stand** sichtbar, aber
  **ausgegraut** — Gesamtentwurf §3 „Verbindung verloren: Statuskarte ausgegraut,
  Banner Offline, letzter Stand sichtbar". Prüfbarer Vertrag:
  - Karten-Root trägt die Klasse **`status-card--offline`** (bei 200 fehlt sie);
  - Text `#5b6472` (≈ 6:1), Punkt `#9ca3af` (identisch mit idle-Punkt — bleibt im
   vorhandenen Farbvokabular, keine neue Farbe).
- **Vor dem ersten gültigen Response:** Kartenbereich zeigt „Status wird geladen …"
  (Platzhaltertext, keine Werte, kein Badge). Ehrlich statt leer.
- Karte ist **kein Live-Region-Element** (Polling alle 5 s würde Screenreader spammen);
  nur die Roboter-Banner sind `role="alert"`/`role="status"`.

### 2c. Roboter-Banner (Verbindungsabbruch)

- **Fehlerpfad (spiegelt B02):** alles außer **200 + gültigem Body** landet im
  Fehlerpfad — also 503, Route-Abort und 200 mit fremdem Body. Das Modus-Signal
  kommt aus dem **ersten Body mit `mode`-Feld im Vertragsschema** (200 oder 503),
  **unabhängig** von der Karten-Validität (§2a; Re-Check R1-N2 + R2-N3): der Modus
  ist bestätigt, auch wenn der `robot`-Teil desselben Bodies fremd ist.
- **Text (Offline-Paar, BG `#e5e7eb`, Text `#374151`):**
  **„Keine Verbindung zum Roboter — letzter bekannter Stand: HH:MM:SS"** — Wording
  wie im freigegebenen Gesamtentwurf §2 („Keine Verbindung zum Roboter"), differenziert
  damit den Health-Banner („Dienst nicht erreichbar"); bei gestapelten Bannern keine
  Wortverwechslung Roboter/Dienst. Gibt es **keinen bekannten Stand** (P5), nennt der
  Banner keinen Zeitstempel: „Keine Verbindung zum Roboter" — statt „00:00:00" erfinden.
- **Kein Retry-Button** — das Polling läuft im Fehlerfall alle 5 s weiter und erholt
  sich automatisch (bewusste Vertragsteilung zu B02, STATUS.md C01 Rev 2).
- **Hook (Re-Check R1-N1/R2-N7):** Der Banner-Root trägt die Klasse **`robot-banner`**
  (analog `status-card--offline` am Karten-Root) — Tests 3/4/6 bekommen damit einen
  stabilen Selektor (Retry-Scoping, Y-Ordnung, Anzahl-Assert) statt Text-Uniqueness.
- **Persistenz:** bei fortgesetztem Fehler bleibt **ein** Banner-Element sichtbar —
  kein Re-Erzeugen pro Poll, kein Screenreader-Spam im 5-s-Takt. Neueinsetzung nur
  beim Zustandswechsel (online → offline). `role="alert"` bleibt: der Eintritt ist
  ein echter Zustandswechsel, den man wissen muss; der fortlaufende Fehler
  erneut ansagen zu lassen, wäre Lärm ohne Information.
- **Platzierung + Gating:** Der Banner-Bereich rendert, wenn **entweder** der
  Dienst-Zustand gesetzt ist (`serviceState() !== null`) **oder** der Roboter-Banner
  aktiv ist — sonst könnte bei verzögertem Health-Check der Roboter-Fehler unsichtbar
  bleiben (Befund R1-1). Innerhalb des Bereichs steht der Roboter-Banner **oben**,
  der Health-Banner (B02, mit „Erneut versuchen") **darunter**. Beide können
  gleichzeitig erscheinen und sind gestapelt; der Bereich wird zu einem Stack
  (`flex-direction: column; gap: 12px`) — kein Verdecken, sichtbarer Abstand.
  Erfolgsbereich „Dienst ok" (B02) bleibt wie bisher.

## 3. Bedienabläufe (Ausgangszustand → sichtbare Reaktion → Befehl → Rückmeldung)

C01 hat **keine Nutzeroingabe und keine gesendeten Befehle** — nur Polling
(`GET /api/status` beim Laden + alle 5 s). Das ist die ehrliche Aussage: keine
erfundenen Kommandos vor D01.

| # | Ablauf | Sichtbare Reaktion | Befehl | Erfolg | Fehler |
|---|---|---|---|---|---|
| P1 | App lädt | „Status wird geladen …"; nach erstem gültigem 200: Karte mit Zustand/Batterie/Stand, Badge erscheint (Modus aus Body) | `GET /api/status` | Karte gefüllt | — |
| P2 | Poll läuft (alle 5 s) | Werte springen deterministisch (Simulator); Stand-Zeitstempel aktualisiert sich | `GET /api/status` | — | — |
| P3 | Fehlerpfad (503/Abort/fremder Body) eintrifft | Roboter-Banner oben (letzter bekannter Stand), Karte `status-card--offline` ausgegraut, **Badge bleibt**, Polling läuft weiter | `GET /api/status` (weiter) | nächster 200: Banner weg, Karte aktiv, Stand neu | Banner bleibt bis 200 |
| P4 | Health-Fehler zusätzlich | Health-Banner **unter** Roboter-Banner gestapelt (Gap 12 px), je eigener Text/Button | — | Health-Erfolg räumt nur seinen Banner ab | — |
| P5 | Erster gültiger Response ist 503 | **Badge erscheint** (Modus aus 503-Body), Roboter-Banner ohne Zeitangabe, Karte bleibt „Status wird geladen …" | — | — | — |
| P6 | Health-Check langsam, Status sofort 503 | Roboter-Banner sichtbar, **während** noch kein Health-Banner da ist (Gating §2c) | — | Health-Erfolg erscheint später darunter | — |

## 4. Daraus abgeleitete Abnahmetests (C01 Akzeptanzfall 2, beide Viewports)

1. **Badge:** gemocktes `mode:"simulator"` → Badge „Simulator" in beiden Viewports an
   der richtigen Stelle — **Containment-Assert (R1-N3):** Badge-Bounding-Box liegt im
   `.title-bar`-Element (Smartphone; rechts vom `<h1>`: X-Ordnung relativ zum Titel)
   bzw. im `.nav`-Element (Desktop; unter `.nav-title`);
   gemocktes `mode:"device"` → kein Badge; vor erstem Response → kein Badge;
   erster Response = 503 mit `mode:"simulator"` → Badge sichtbar **und** exakter
   Kurz-Satz „Keine Verbindung zum Roboter" **ohne** Zeitzusatz (P5 — Assert: kein
   `HH:MM:SS`-Teil im Banner-Text; R2-N2), Karte im Ladeplatzhalter.
2. **Karte:** gemockter 200 → Zustand-Label (deutsch), Batterie-Prozent, Stand-Zeile
   mit Zeitstempel sichtbar; Werte kommen aus dem Body (keine erfundenen Felder).
3. **503-Pfad:** gemockter 503 → Roboter-Banner mit exaktem Satz
   „Keine Verbindung zum Roboter — letzter bekannter Stand: HH:MM:SS" (letzter
   bekannter Stand = Stand des letzten Erfolgs); Karten-Root trägt
   `status-card--offline`, Punkt `#9ca3af`; **kein Retry-Button — Assert nur
   innerhalb des Roboter-Banner-Containers**; Badge bleibt sichtbar (Explizit-
   Assert); gemockter Erfolg → Banner weg, Hook weg, Punkt zurück in Zustandsfarbe,
   **Stand-Zeile zeigt den neuen Zeitstempel** (nicht den alten).
4. **Banner-Koexistenz:** Health-Fehler + Roboter-Fehler gemockt → zwei Banner
   gestapelt, Roboter-Banner oben (Bounding-Box-Y-Vergleich), vertikaler Abstand
   ≥ 8 px; im Roboter-Banner kein Button, im Health-Banner Button „Erneut versuchen".
5. **Persistenz des Modussignals:** 200(simulator) → 503 → Badge noch sichtbar;
   der Modus wechselt nie durch einen Fehler (kein Fallback).
6. **Banner-Persistenz:** nach erstem 503 ein `data-mark`-Attribut per
   `locator.evaluate(el => el.dataset.mark = '1')` auf dem `.robot-banner` setzen;
   zwei weitere 503-Polls → genau **ein** `.robot-banner` im DOM **und** `data-mark`
   noch `'1'` (bei Re-Erzeugen pro Poll wäre das Attribut weg — R2-N4).
7. **Polling-Verhalten:** im Fehlerfall wird weiter gepollt (Mock zählt Aufrufe:
   nach 503 kommt ein weiterer Request) — belegt den „kein Retry-Button"-Entscheid.
8. **Ladezustand:** vor dem ersten **gültigen** Response „Status wird geladen …",
   kein Badge, keine erfundenen Werte (Wording-Sync R2-N5: ein Abort ist ein
   Response, beendet den Platzhalter nicht — das deckt Test 10).
9. **Deterministischer Sprung (P2):** zwei aufeinanderfolgende Mock-Bodies
   (z. B. cleaning/99 → returning_home/98) → zweiter Poll zeigt geänderten Zustand,
   Batterie **und einen geänderten Stand-Zeitstempel** (Frische-Update im
   Normalbetrieb 200→200; bei 5-s-Polling garantiert unterschiedlich — R2-N6).
10. **Abort als erster Response:** `route.abort()` → Roboter-Banner sichtbar,
    **kein** Badge (kein mode im Abort), Karte im Ladeplatzhalter.
    **Zweiter Fall (R2-N3):** `200 {"mode":"simulator","robot":{"state":"fremd",
    "battery_percent":50}}` → Roboter-Banner sichtbar **und** Badge „Simulator"
    sichtbar (Modus-Signal hängt am `mode`-Feld, Karten-Validität getrennt — §2a).
11. **Verzögertes Health (P6):** `/api/status` sofort 503; der `/api/health`-Handler
    wartet auf ein vom Test auflösbares Promise (steuerbares Gate statt Delay —
    R2-N1, deterministisch statt 300-ms-Fenster). Reihenfolge: goto → Assert
    Roboter-Banner sichtbar **und** weder „Dienst ok" noch „Dienst nicht
    erreichbar" erschienen → `release()` → Assert Health-Banner erscheint
    **unter** dem Roboter-Banner (Y-Ordnung). Prüft Anfangs- **und** Endzustand von P6.

## 5. Bewusste Vereinfachungen / Abweichungen (deklariert)

- **Batterie als Text, kein Balken** (Gesamtentwurf §3-Desktop nennt einen Balken):
  ohne Auftragskontext in C01 ist der Balken Dekoration; Text ist ehrlicher und
  testbarer. Balken folgt mit D01.
- **Stand als absoluter Zeitstempel HH:MM:SS** (Gesamtentwurf-Mockup zeigt „vor 3 s"
  bzw. HH:MM): relative Zeit bräuchte einen tickenden Timer; absolut ist testbar und
  bei 503 eindeutig fixiert. Der Veraltet-Banner (D01/F01) führt relative Zeit ein,
  wo sie Aufgabe ist.
- **Banner-Wording:** „Keine Verbindung zum Roboter" wie der Gesamtentwurf (nicht
  „Roboter nicht erreichbar" aus dem STATUS-Planentwurf) — Differenzierung zum
  Health-Banner „Dienst nicht erreichbar" bei Stapelung (Befund R2-F3). Der
  Zeitanteil HH:MM:SS statt HH:MM folgt der Stand-Zeile (oben).
- **Punktfarbe je Zustand** bleibt im Farbvokabular des Entwurfs (idle `#9ca3af`,
  Arbeit `#2563eb`, Laden `#166534`); offline wiederverwendet idle-Grau.
- **Kein Auto-Retry-Button** beim Roboter-Banner weicht von B02 ab — belegt in
  STATUS.md C01 Rev 2 (Polling läuft weiter, manuelle Retry wäre doppeltätig).
- **Desktop-Zweispaltigkeit** folgt mit D01 (C01: Karte allein, volle Breite — §2b).

## 6. Offene Punkte (ehrlich)

- Raum-IDs/Namen, Karte, Aktionen: bleiben im Gesamtentwurf (C03/D01).
- `mode:"device"`-Badge-Verhalten: heute nicht erreichbar (C01-Backend kippt bei
  `device`); der Test mockt den Body trotzdem (Vorbereitung C02).
- Dark Theme: nicht enthalten (kein Bedarf belegt, wie im Gesamtentwurf §8).

## 7. Review-Protokoll (Entwurfsstand → Urteile)

**Review 1+2 (2026-12-30, zwei kritische UI-Reviewer parallel, frischer Kontext,
nur lesend):** beide **ÄNDERN** (eng). Verifiziert ohne Befund (R1): Badge-Kontrast
≈ 10,3:1, Badge-Passform 390 px (h1 ≈ 140–155 px + Badge ≈ 75–80 px < 358 px),
Desktop-Anker `.nav-title` existiert, alle Belege stimmen, Tests ohne Lügen im Kern.

Übernommene Befunde (alle):
- R1-1 (mittel): Banner-Bereich-Gating ließ P5 platzen → §2c Gating
  (`serviceState() !== null || robotOffline()`), Test 11.
- R1-2 (mittel): „ausgegraut" ohne prüfbaren Vertrag → Hook `status-card--offline`
  + Punktfarbe `#9ca3af` festgelegt (§2b), Test 3.
- R1-3 (niedrig): Retry-Button-Assert unscharf → Test 3 nur innerhalb des
  Roboter-Banner-Containers; Test 4 prüft Health-Banner-Button.
- R1-4 (niedrig): P5 verschwand das Badge → P5-Zeile ergänzt, Test 1 (P5-Fall).
- R1-5 (niedrig): gestapelte Banner ohne Abstand → Stack `gap: 12px`, Test 4
  (Abstand ≥ 8 px + Y-Ordnung).
- R2-F1 (mittel): Fehlerpfad enger formuliert als Backend-Vertrag → §2c spiegelt
  B02 (alles außer 200 + gültigem Body), Modus-Signal nur aus gültigem Body; Test 10.
- R2-F2 (mittel): drei Verhaltensweisen ohne Test → Tests 3 (neuer Zeitstempel bei
  Erholung), 9 (Sprung), 10 (Abort).
- R2-F3 (mittel): Banner-Text wich vom Gesamtentwurf ab, ohne Deklaration →
  Wording „Keine Verbindung zum Roboter" übernommen, HH:MM:SS in §5 deklariert,
  exakter Satz in Test 3 (Protokoll-Korrektur R2-N8: Test 4 assertet den Satz nicht).
- R2-F4 (niedrig): Banner-Persistenz/Screenreader-Spam → Ein Element, kein
  Re-Erzeugen pro Poll, `role="alert"` nur beim Zustandswechsel (§2c), Test 6.
- R2-F5 (niedrig): Desktop-Kartenbreite unklar → §2b/§5: C01 volle Breite,
  Zweispaltigkeit mit D01.

**Urteil nach Übernahme:** R2 stufte den Stand „ohne Vollreview freigabefähig" ein;
R1 forderte „erneut vorlegen". Da R1-1/R1-2 geändertes Verhalten tragen (Gating,
prüfbarer Ausgrau-Vertrag) und R2-F1/F3 geändertes Wording, wird der korrigierte
Stand **erneut vorgelegt** (Kurzzug an beide Reviewer: Befund-für-Befund-Nachweis).

**Re-Check-Kurzzug (2026-12-30):** Befund-für-Befund-Nachweis an beide Re-Check-
Reviewer; beide bestätigten R1-1–R1-5 bzw. F1–F5 substanceell geschlossen.

- R1 (**FREIGABE**): neue Funde N1–N4 (alle niedrig) — N1 Banner-Hook benennen →
  `robot-banner` (§2c); N2 Modus-Signal vs. Karten-Validität → §2a getrennt;
  N3 Test-1-Containment-Assert (Badge in `.title-bar`/`.nav` + X-Ordnung);
  N4 STATUS-Wording-Sync („Roboter nicht erreichbar" → „Keine Verbindung zum
  Roboter") — jetzt mitgezogen, nicht erst C01.3.
- R2 (**ÄNDERN eng**): neue Funde N1–N8 — N1 Test 11 auf steuerbares Gate
  (Promise statt Delay); N2 P5-Kurz-Satz ohne Zeitangabe ungetestet → Test 1
  ergänzt; N3 „gültiger Body" definieren → §2a/§2c; N4 Test 6 beweist Persistenz
  nicht → `data-mark`-Assert; N5 Test-8-Wording „ersten gültigen Response";
  N6 Test 9 Stand-Change-Assert; N7 Hook (identisch zu R1-N1); N8 §7-Protokoll
  „Test 3/4" → „Test 3".

**Urteil nach Kurzzug:** Rev 3 implementationfreigabefähig. R1: ohne Vollreview
freigabefähig; R2: nach N1/N2/N4 + billigen Nachügen. Alle Fixes sind
Test-/Textkorrekturen ohne Layout- oder Strukturänderung — die substanceellen
Verträge (Gating, Ausgrau, Wording, Persistenz) stehen bereits.