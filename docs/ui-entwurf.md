# Roborock Local · UI-Gesamtentwurf (B01a, vor erstem UI-Code)

Entwurfsstand: 2026-12-30, Revision 3 (final — nach UI-Review 1+2, Re-Review 1+2 und
Verifikation 1+2; alle Befunde übernommen). Kein Produktivcode; nur Entwurf. Ziel: erste Gesamtabsicht der App für
Smartphone und Desktop plus Bedienabläufe, daraus Ableitung der Abnahmetests.
Grundlage: Funktionsmatrix F01–F34 (STATUS.md), belegte Gerätefähigkeiten
(docs/funktionen.md), Leitplanken (AGENTS.md).

## 1. Nutzerziel und Rahmen

Fabian steuert seinen Qrevo Pro vom Handy oder Desktop im LAN: Status sehen, Reinigung
starten/pausieren/fortsetzen/stoppen, gezielt Räume reinigen, Gerät einstellen. Deutsche
Oberfläche, keine Cloud zur Laufzeit. Der Simulator wird jederzeit sichtbar gekennzeichnet
(C01).

**Ehrliche Grenzen des Entwurfs** (was noch nicht belegbar ist):
- Raum-Namen kommen aus der Cloud (`rooms.py`) → Karte zeigt zuerst Raum-IDs; Namen erst wenn
  Weg geklärt (offener Punkt, keine Erfindung).
- Kartenweg offen (C03): Karte kann zunächst ohne echte Karte erscheinen (Platzhalter mit
  Räumeliste als Fallback-Entwurf).
- Dock-Funktionen (F14–F17) nur bei tatsächlich vorhandenem Dock-Typ (runtime) → Zeilen werden
  erst gerendert, wenn der Status es belegt (Policy §5).
- F28 Routinen = Cloud-LÜCKE; F30 Zeitplan = LÜCKE/unklar; F31 Mop-Lifting = LÜCKE (automatisch,
  kein lokaler Befehl) → Hinweis-Zeilen, keine toten Schalter.
- F29 Hindernisfotos = nicht unterstützt (Modellbeleg `device_features.py:738-745`) → erscheint
  nirgends.

## 2. Globale Gestaltung

- **Sprache:** Deutsch. **Schrift:** System-Font-Stack. Größen: Titel 20 px, Fließtext 15–16 px,
  Labels 13 px. **Kontrast:** Text `#1a1d21` auf `#ffffff`/`#f7f8fa` (WCAG-AA), Sekundärtext
  `#5b6472` (≈ 6:1).
- **Farben:** Akzent Blau `#2563eb` (≈ 5,1:1, Hauptaktionen). Zustände als **Hintergrund-/Text-Paare**
  (rechnerisch geprüft, beide ≥ 4,5:1):
  - Erfolg: BG `#dcfce7`, Text `#166534`.
  - Warnung/Veraltet: BG `#fef3c7`, Text `#92400e`.
  - Offline: BG `#e5e7eb`, Text `#374151`.
  - Fehler: BG `#fee2e2`, Text `#991b1b`.
- **Abstände:** Basis-Gutter 16 px (Smartphone), 24 px (Desktop). Karten mit 12 px Radius,
  1 px Rahmen `#e4e7ec`. Touch-Ziele ≥ 44 × 44 px.
- **Navigation Smartphone:** Bottom-Tab-Leiste mit drei Tabs **Start · Karte · Einstellungen**
  (Icon + Label, aktiver Tab in Akzentfarbe). **Desktop:** linke Seitenleiste (220 px) mit
  denselben drei Einträgen + App-Titel „Roborock Local".
- **Zustandsbanner (oben unter der Titelzeile, genau eines gleichzeitig):**
  - Priorität: `Offline` > `Veraltet`.
  - `Offline` (BG `#e5e7eb`): „Keine Verbindung zum Roboter — letzter bekannter Stand: HH:MM".
  - `Veraltet` (BG `#fef3c7`): Daten älter als 60 s — **auch bei idle** (Matrix F01 verlangt
    „Veraltete Werte sichtbar machen" allgemein; bei idle ist der Wert trotzdem ehrlich zu
    datieren, der Timestamp in der Statuskarte bleibt zusätzlich).
  - `Simulator`-Badge ist **kein Banner**, sondern Modus-Kennzeichnung: Volltext „Simulator",
    grauer Outline-Badge (nicht akzentfarben, wirkt nicht klickbar). Smartphone: rechts in der
    Titelzeile. Desktop: unter dem App-Titel in der Seitenleiste. Nur im Simulator-Modus
    sichtbar (C01).
- **Rückmeldung je Befehl:** Button geht in `_ busy`-Zustand (Label „Startet…", disabled —
  verhindert Doppelklick/Auftragsdoppelung, F02), danach transienter Erfolgs-/Fehler-Banner
  („Reinigung gestartet" bzw. Klartext + „Erneut versuchen"). Keine stille Erfolgsmeldung.
  Der transiente Banner ist eine eigene Kategorie neben den Zustandsbanneren (Offline/
  Veraltet): er verdeckt den Zustandsbanner nicht dauerhaft und läuft zeitlich getrennt ab.
- **Dienst-Zustand (B02, bewusste Erweiterung — die Banner oben sind roboterbezogen):** Bis
  C01 gibt es keinen Roboter; „nicht erreichbar" beschreibt dann den Dienst selbst.
  Erfolgsbereich „Dienst ok" im Erfolg-Paar (BG `#dcfce7`, Text `#166534`). Dienst nicht
  erreichbar im Fehler-Paar (BG `#fee2e2`, Text `#991b1b`): Klartext „Dienst nicht
  erreichbar" + Button „Erneut versuchen" (manuell, kein Auto-Retry; bleibt bis eine
  200-`{"status":"ok"}`-Antwort eintrifft). Ab C01: Roboter-Verbindung = Zustandsbanner
  `Offline`/frisch, Dienst-Ausfall bleibt dieser Banner.

### 2b. Tastaturbedienung (Pflicht, beide Viewports)

- **Tab-Reihenfolge:** Navigation → Statuskarte (nur lesbar) → Primäraktion → Sekundäraktionen →
  Picker/Slider → „Räume reinigen"-Link. Keine verwirrenden Sprünge.
- **Fokus sichtbar:** `focus-visible`-Ring 2 px in Akzentfarbe `#2563eb`, Offset 2 px — auf
  jedem fokussierbaren Element (Buttons, Tabs, Segment-Picker, Slider, Raum-Elemente).
- **Bestätigungen (A3 „Wirklich stoppen?"):** Bestätigung ist ein inline-Dialog mit Fokus
  hinein; **Escape** verwirft sie ohne Befehl; Enter bestätigt.
- **Karte per Tastatur:** SVG-Flächen sind nicht fokussierbar → Liste der Räume **unter der
  Karte** ist die Keyboard-Alternative (Buttons, Tab/Enter/Space schalten Auswahl, identischer
  Auswahlzähler). Mouse/Touch bleibt direkt auf der Karte.

## 3. Ansicht „Start" (Hauptansicht)

### Smartphone im Zustand Idle (390 × 844, Hochformat)

```
┌───────────────────────────────┐
│ Roborock Local    [Simulator] │  Titelzeile + grauer Outline-Badge
├───────────────────────────────┤
│ ┌───────────────────────────┐ │
│ │  ● Basis · Geladen   🔋87%│ │  Statuskarte
│ │  Stand: vor 3 s           │ │  Aktualität (F01)
│ └───────────────────────────┘ │
│ ┌───────────────────────────┐ │
│ │  Ganze Wohnung reinigen    │ │  Primäraktion, vollbreite, 48 px.
│ │                           │ │  Label nennt den Umfang (B4):
│ └───────────────────────────┘ │  ohne Raumauftrag.
│ ┌───────────────────────────┐ │
│ │ Saugleistung              │ │  Segment-Picker, nur belegte Stufen
│ │ [Leise][Normal][Turbo][Max]│  (F08;Auftragsparameter, §3b)
│ │ Wasserfluss  ○ ──●── ○     │  Slider 0–100 % (F09; Auftragsparameter)
│ └───────────────────────────┘ │
│        Räume reinigen →       │  Link zur Karte (gezielter Umfang)
└───────────────────────────────┘
```

### Smartphone im Zustand „Reinigt" bzw. „Pausiert" (B1)

```
┌───────────────────────────────┐
│ ┌───────────────────────────┐ │
│ │  ● Reinigt 101       🔋74%│ │  Statuskarte: Tätigkeit + Raum(-ID)
│ │  Stand: vor 2 s · 14 min  │ │  Laufzeit + Aktualität
│ └───────────────────────────┘ │
│ ┌───────────────────────────┐ │
│ │        Fortsetzen          │ │  Reinigt:  Primär = „Pausieren"
│ │        (Pausiert: Fortsetzen│  Pausiert: Primär = „Fortsetzen"
│ └───────────────────────────┘ │  (beide 48 px, je ein Befehl)
│  [Stopp]         [Zur Basis]  │  Sekundäraktionen
│ ┌───────────────────────────┐ │
│ │ Saugstufe aktiv: Normal   │ │  Picker zeigt die aktive Stufe;
│ │ [Leise][Normal▮][Turbo][Max]│  Wechsel wirkt ab dem NÄCHSTEN Auftrag
│ └───────────────────────────┘ │  (§3b; kein Sofort-Befehl)
└───────────────────────────────┘
```

### Desktop (1280 × 800)

Seitenleiste links (220 px: App-Titel, darunter ggf. „Simulator"-Badge, drei Nav-Einträge).
Rechts: Startansicht als zweispaltige Karte — links Statuskarte (größer, Batterie als Balken),
rechts Spalte mit Primäraktion, Saugleistung/Wasser, „Räume reinigen". Gleiche Inhalte und
Reihenfolge wie Smartphone; nur Breite/Navigation ändern sich.

### Zustände der Statuskarte (F01)

| Zustand | Anzeige |
|---|---|
| Geladen/an Basis | „Basis · Geladen" + Battery-Prozent |
| Reinigt | „Reinigt {Raum-ID}" + verstrichene Zeit |
| Pausiert | „Pausiert" + Fortsetzen als Primärbutton |
| Dockt (Rückfahrt) | „Dockt…" — bewusst eigener Zustand (F04) |
| Gedockt | „Basis · Geladen" (erst nach Bestätigung am Gerät) |
| Verbindung verloren | Statuskarte ausgegraut, Banner `Offline`, letzter Stand sichtbar |

### 3b. Semantik der Einstellungen (B2/R2-3: eine Semantik, keine Widersprüche)

Drei Klassen, klar getrennt:
1. **Auftragsparameter** (Saugleistung F08, Wasserfluss F09, Durchgänge F10, Routenart F11,
   Modus F12, benutzerdefinierter Modus F27): lokale Auswahl, **wird mit dem Start-Befehl
   übertragen** (F08: „übertragen und wirksame Einstellung prüfen"). Wechsel im Idle sendet
   **keinen** Befehl; Wechsel während eines Auftrags ändert den laufenden Auftrag **nicht**
   (wirkt ab dem nächsten Start). Ob das Gerät die Stufe beim Start exakt übernimmt, ist
   Gerätetest-Offener Punkt (F08-Abnahme) — keine Behauptung vorab.
2. **Geräte-/Dock-Einstellungen** (Lautstärke F20, LED F25, Kindersicherung F18, DND F19,
   Kollisionsvermeidung F24, Wischtrocknung/Wäsche/Staubentleerung F14–F17, Timer F26,
   Schmutzerkennung F34, Verbrauchsmaterial „Zurücksetzen" F21): **sofortiger Befehl** mit
   busy-Zustand und Bestätigung wie §2.
3. **Aktionen** (Kamera F23): Start/Stop-Button für die Video-Preview — keine Dauer-Schalter;
   busy-Zustand + Bestätigung wie §2.

## 4. Ansicht „Karte"

```
┌───────────────────────────────┐
│ Karte                 [+][−]  │  Zoom-Buttons oben rechts
│ ┌───────────────────────────┐ │
│ │   (SVG-Karte mit          │ │  Räume als Flächen; Label = Raum-ID
│ │    Raumflächen)           │ │  (Namenweg/Cloud offen → IDs, R2-B5);
│ │  ▓ 101   ▓ 102            │ │  Auswahl = Akzent-Rahmen + Häkchen
│ │  ░ 103   ░ 104            │ │
│ └───────────────────────────┘ │
│ 2 Räume ausgewählt            │  Auswahlzähler
│ [      Reinigen (2)      ]    │  Primäraktion; 0 ausgewählt →
│                               │  disabled + Hinweis „Raum antippen"
│ ┌───────────────────────────┐ │
│ │ Keyboard-Alternative:     │ │  Räumeliste (Buttons) für Tab/Enter;
│ │ [✓ 101] [ 102] [ 103] …   │ │  identischer Zähler (B6/R2-4)
│ └───────────────────────────┘ │
└───────────────────────────────┘
```

- Tap auf Raum (oder Keyboard-Button): umschaltet Auswahl (F06). Mehrfachauswahl erlaubt.
  Abwahl des letzten Raums deaktiviert „Reinigen" — **niemals stillschweigend ganze Wohnung**
  (AGENTS-Beispiel, A6).
- Zoom: Buttons + Mausrad (Desktop), Pinch (Touch); Verschieben per Drag. Raum-ID unter einem
  festen Screen-Punkt bleibt nach Zoom/Verschieben dieselbe (Test §7-9; F07-Vorbedingung).
- Bestätigungstext bei A5 nennt **Raum-IDs** (keine erfundenen Namen): „Reinigung 101, 102
  gestartet".

## 5. Ansicht „Einstellungen"

**Fünf Zeilen-Varianten** (jeder Eintrag hat genau eine):
- `Steuerung` — Label + Steuerung (Switch/Select/Stepper); sofortiger Befehl (§3b-Klasse 2).
- `Auftragsparameter` — Label + Steuerung; **lokale Auswahl, wird mit dem Start-Befehl
  übertragen, kein Sofort-Befehl** (§3b-Klasse 1). Ein geteilter Auswahl-Zustand zwischen
  Start-Picker (§3) und Einstellungs-Zeile — eine Quelle der Wahrheit.
- `Aktion` — Label + Start/Stop-Button (§3b-Klasse 3); sofortiger Befehl mit busy-Zustand
  und Bestätigung wie §2 (F23 Kamera-Preview).
- `Status-only` — Label + Wert, **kein** Schalter, kein Befehl (F32 Wassernachfüllung,
  F33 FlexiArm-Verhalten).
- `Hinweis` — Label + Text „verfügbar nach Gerätetest" bzw. „nicht unterstützt", kein Befehl
  (F30, F28, F31).

**Policy für fehlende runtime-Bits** (F18, F23, F24, F25, F26, F34): Zeile wird **nicht
gerendert**, wenn das Bit/der Wert im Status fehlt — kein disable-but-visible, kein toter
Schalter. Dock-Zeilen (F14–F17) analog: nur bei belegtem Dock-Typ.

```
Smartphone (Einstellungen, gruppierte Listen):      Desktop (gleiche Gruppen als Cards):
┌───────────────────────────────┐                   ┌───────────────────────────────┐
│ Reinigung                      │                   │ Reinigung        │ Gerät & Sich.│
│  Saugleistung      [Normal ▾]  │                   │  Saugleistung…   │  Kindersich.│
│  Wasserfluss          ○─●─○    │                   │  Wasserfluss…    │  Nicht-St.  │
│  Durchgänge            1 2 3   │                   │  …               │  Lautstärke │
│  Modus            [Saug ▾]     │                   │                 │  Beleucht.   │
│  Routenart         [Std. ▾]    │  ← alle           │ ─────────────── │             │
│  Eigener Modus (F27) [Modus ▾] │  Auftragsparameter│ Komfort & Sensorik            │
│  Schmutzerkennung   [Switch]   │  (§3b, geteilter  │  Kollisionsvermeidung [Switch]│
│ ─────────────────────────────  │  Zustand mit       │  Kamera (Video) [Start/Stop] │
│ Dock (nur wenn Dock-Typ belegt)│  Start-Picker)    │  Timer (runtime) [Switch]     │
│  Wischtrocknung     [Switch]   │                   │  FlexiArm (nur Status)        │
│  Staubentleerung     [Switch]  │                   │ ─────────────── │             │
│ ─────────────────────────────  │                   │ Verbrauchsmaterial            │
│ Gerät & Sicherheit             │                   │  Filter ▓▓▓░ 58%              │
│  Kindersicherung    [Switch]   │                   │  [Zurücksetzen]               │
│  Nicht-stören       [Switch]   │                   │ ─────────────── │             │
│  Lautstärke           ○───●    │                   │ Historie                     │
│  Beleuchtung (LED)   [Switch]  │                   │  28.12. · 34 min · 41 m²      │
│ ─────────────────────────────  │                   │ ─────────────── │             │
│ Komfort & Sensorik             │                   │ Zeitplan & Routinen (Hinweise)│
│  Kollisionsvermeidung [Switch] │                   │  Zeitplan: Gerätetest offen   │
│  Kamera (Video)  [Start/Stop]  │  ← Aktion (§3b)   │  Routinen: Cloud-Lücke        │
│  Timer (runtime)    [Switch]   │                   │  Mop-Lift: automatisch         │
│  FlexiArm (nur Status)         │                   │                              │
│ ─────────────────────────────  │                   └───────────────────────────────┘
│ Verbrauchsmaterial              │
│  Filter ▓▓▓░ 58% [Zurücksetzen] │
│ ─────────────────────────────  │
│ Historie                        │
│  28.12. · 34 min · 41 m²        │
│ ─────────────────────────────  │
│ Zeitplan & Routinen (Hinweise)  │
│  Zeitplan: Gerätetest offen     │
│  Routinen: Cloud-Lücke          │
│  Mop-Lift: automatisch          │
└───────────────────────────────┘
```

Gruppenzuordnung (max. ~5 Zeilen pro Gruppe, R2-Befund 1 — Ausnahme: Gruppe 1 Reinigung mit
7 Zeilen, durchgängig ein Thema `Auftragsparameter` + eine `Steuerung`-Zeile; Desktop-Skizze
spiegelt diese Gruppen 1:1 ohne Duplikate):
1. **Reinigung** — Saugleistung (F08), Wasserfluss (F09), Durchgänge (F10), Modus (F12),
   Routenart (F11), eigener Modus Clean-then-Mop/Segment (F27) — alle `Auftragsparameter`
   (§3b-Klasse 1, geteilter Zustand mit dem Start-Picker); Schmutzerkennung (F34, runtime-Bit,
   `Steuerung`). Überlappung: F11 = Routenart-Auswahl (Standard/benutzerdefiniert), F27 =
   Inhalt des benutzerdefinierten Modus — getrennte Zeilen, kein Doppelschalter.
2. **Dock** (nur bei belegtem Dock-Typ) — Wischtrocknung (F14), Wäsche (F15), Smart-Wash (F16),
   Staubentleerung (F17) — je `Steuerung` (§3b-Klasse 2); Wassernachfüllung (F32,
   `Status-only`).
3. **Gerät & Sicherheit** — Kindersicherung (F18), Nicht-stören (F19), Lautstärke (F20),
   Beleuchtung (F25) — je `Steuerung` (§3b-Klasse 2).
4. **Komfort & Sensorik** — Kollisionsvermeidung (F24, `Steuerung`), Kamera (F23, `Aktion`
   §3b-Klasse 3), FlexiArm (F33, `Status-only`), Timer (F26, `Steuerung`, runtime-Bit; Commands im Enum belegt `roborock_typing.py:69,139,212`).
5. **Verbrauchsmaterial** — Balken je Material + „Zurücksetzen" (F21, `Steuerung`, sofortiger
   Befehl §3b-Klasse 2).
6. **Historie** — Auftragsliste: Datum, Dauer, Fläche (F22).
7. **Zeitplan & Routinen** — F30 (`Hinweis`), F28 (`Hinweis`, Cloud-Lücke), F31 (`Hinweis`:
   automatisch, Lücke).
F29 erscheint nicht (Modellbeleg). **Historie (F22) ist eine Anzeige-Liste** (Datum · Dauer ·
Fläche), keine Steuerungszeile — in Test 14 als Ausnahme geführt. F09-Kombinationsprüfung („unzulässige Kombinationen
verhindern", z. B. Wasser × Modus): Kombinations-Regeln folgen mit der Umsetzung als eigener
Prüfschritt (offener Punkt, §8).

## 6. Bedienabläufe (Ausgangszustand → Eingabe → sichtbare Reaktion → Befehl → Rückmeldung)

| # | Ablauf | Sichtbare Reaktion | Befehl | Erfolg | Fehler |
|---|---|---|---|---|---|
| A1 | Idle → „Ganze Wohnung reinigen" tippen | Button „Startet…" disabled | `start` (ohne Raum-IDs) | Banner „Reinigung gestartet", Status „Reinigt …" | Button zurück, Fehler-Banner, kein Statuswechsel |
| A2 | Reinigt → „Pausieren" | Button „Pausiert…" | `pause` | Status „Pausiert", Fortsetzen prominent | Wie A1 |
| A2b | Pausiert → „Fortsetzen" | Button „Fortsetzen…" | `start`/Fortsetzen-Befehl (genau einer) | Status „Reinigt …", Banner | Wie A1; Auswahl/Einstellungen bleiben |
| A3 | Reinigt → „Stopp" | Inline-Bestätigung („Wirklich stoppen?"), Fokus in Dialog | `stop` (nach Bestätigung) | Status „Basis · Geladen" | Escape/Abbruch ohne Befehl |
| A4 | Beliebiger Zustand → „Zur Basis" | Button „Dockt…" | `return_dock` | „Rückkehr zur Basis" → „Basis · Geladen" (F04: Dockt ≠ Gedockt) | Fehler-Banner |
| A5 | Karte: 2 Räume wählen → „Reinigen (2)" | Button busy | `start` **mit Raum-IDs** | Banner „Reinigung 101, 102 gestartet" (IDs, keine Namen); Auswahl bleibt gesetzt | Fehler-Banner; Auswahl bleibt erhalten |
| A6 | Karte: letzten Raum abwählen | — | — (kein Befehl) | Button disabled + „Raum antippen" | — |
| A7 | Saugstufe/Wasser/Durchgänge wählen (Idle oder laufend) | Stufe als aktiv markiert; **kein Befehl** (Auftragsparameter, §3b) | — (wird mit A1/A5 übertragen) | Gilt ab nächstem Start; Übernahme am Gerät = Gerätetest (F08) | Bei Geräteablehnung beim Start: Fehler-Banner, Stufe zurück |
| A8 | Verbindung fällt während A1 aus | Banner `Offline`, Statuskarte ausgegraut | — | Wiederverbindung ohne doppelten Auftrag (F13) | — |
| A9 | Simulator-Modus | Badge „Simulator" sichtbar (beide Viewports), alle Aktionen simuliert | — | Keine echte Befehlsvermutung | — |
| A10 | Geräteeinstellung (z. B. Lautstärke) ändern | Slider/Switch busy | sofortiger Befehl (§3b) | Wert bestätigt (Bestätigung am Gerät, F20) | Fehler-Banner, alter Wert zurück |

## 7. Daraus abgeleitete Abnahmetests (für die Umsetzung)

1. Doppelklick auf „Ganze Wohnung reinigen" löst genau einen Auftrag aus (F02; Test zählt
   gesendete Befehle).
2. Nach Abwahl des letzten Raums ist „Reinigen" disabled und sendet keinen Befehl (A6).
3. „Zur Basis" unterscheidet „Rückfahrt" und „Gedockt" sichtbar (F04; Test prüft beide
   Zustände).
4. Verbindungsausfall während eines Auftrags zeigt Banner + veraltete Standzeit;
   Wiederverbindung ohne doppelten Auftrag (F13).
5. Simulator-Badge: in beiden Viewports sichtbar/im Simulator-Modus, sonst verborgen; grauer
   Outline-Look, kein Banner (Testmatrix §7-13).
6. Touch-Ziele ≥ 44 px und keine überlappenden Buttons im schmalen Viewport (Playwright,
   390 px Breite); Desktop-Viewport 1280 px mit Seitenleiste.
7. Alle sichtbaren Werte stammen aus dem Geräte-/Simulator-Status; keine erfundenen Felder
   (Vertragstest wie B01); Karten-Labels/Legende stammen aus dem Raum-Feld des Vertrags.
8. **Fortsetzen** sendet genau einen Befehl; Status wechselt auf „Reinigt" (A2b, F03).
9. Saugstufe-Wechsel im Idle sendet 0 Befehle; während eines Auftrags ebenfalls 0 (wirkt ab
   nächstem Start); der Start-Befehl enthält die gewählte Stufe (A7, F08).
10. „Ganze Wohnung reinigen" sendet Befehl **ohne** Raum-IDs; „Reinigen (2)" von der Karte
    sendet Befehl **mit** den gewählten IDs (A1 vs. A5, B4).
11. Tastatur: Tab erreicht Primäraktion; Enter löst A1 aus; `focus-visible`-Ring sichtbar;
    ein Raum per Keyboard-Alternative wählbar → Zähler „1 Raum ausgewählt", „Reinigen" aktiv;
    Escape verwirft die A3-Bestätigung ohne Befehl (B6).
12. Zoom/Verschieben: Raum-ID unter festem Screen-Punkt bleibt dieselbe (Simulatorkarte, §7-9
    in §4, F07-Vorbedingung); A5-Erfolg → Auswahl bleibt gesetzt.
13. Banner-Testmatrix {idle, Auftrag} × {online-frisch, online-alt, offline} → **höchstens
    ein** Banner-Zustand (keiner bei {idle, online-frisch}; Priorität Offline > Veraltet) +
    Badge-Konsistenz; Kontrast der vier BG/Text-Paare ≥ 4,5:1 (rechnerisch im Test).
14. Zeilen-Mapping: Bei simuliertem Status ohne runtime-Bit ist die Zeile nicht gerendert;
    jede gerenderte Zeile hat genau eine Variante (Steuerung/Auftragsparameter/Aktion/
    Status-only/Hinweis); Historie (F22) ist die benannte Ausnahme (Anzeige-Liste, kein
    Varianten-Label); Matrix-F-IDs ↔ gerenderte Zeilen als Mapping-Test.

## 8. Offene Punkte (ehrlich)

- Kartenweg/Room-Namen: C03 bzw. Cloud-Entscheidung offen → Entwurf zeigt IDs + Fallback.
- F08-Übernahme der Stufe am Gerät beim Start: Gerätetest offen (A7).
- F09-Kombinationsregeln („unzulässige Kombinationen verhindern"): eigener Prüfschritt bei
  Umsetzung; im Entwurf nur Slider/Picker, keine erfundene Regel.
- Dunkles Thema: nicht enthalten (kein Bedarf belegt).
- Zonen-Zeichnen (F07): Karte zuerst mit Raumauswahl; Zonen-Overlay folgt als eigener Schritt.
- Icons: einfache eigene SVGs (keine Fremdlizenz nötig).