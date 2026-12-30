# Roborock Local · UI-Gesamtentwurf (B01a, vor erstem UI-Code)

Entwurfsstand: 2026-12-30. Kein Produktivcode; nur Entwurf. Ziel: erste Gesamtabsicht der
App für Smartphone und Desktop plus Bedienabläufe, daraus Ableitung der Abnahmetests.
Grundlage: Funktionsmatrix F01–F34 (STATUS.md), belegte Gerätefähigkeiten (docs/funktionen.md),
Leitplanken (AGENTS.md).

## 1. Nutzerziel und Rahmen

Fabian steuert seinen Qrevo Pro vom Handy oder Desktop im LAN: Status sehen, Reinigung
starten/pausieren/stoppen, gezielt Räume reinigen, Gerät einstellen. Deutsche Oberfläche,
keine Cloud zur Laufzeit. Der Simulator wird jederzeit sichtbar gekennzeichnet (C01).

**Ehrliche Grenzen des Entwurfs** (was noch nicht belegbar ist):
- Raum-Namen kommen aus der Cloud (`rooms.py`) → Karte zeigt zuerst Raum-IDs; Namen erst wenn
  Weg geklärt (offener Punkt, keine Erfindung).
- Kartenweg offen (C03): Karte kann zunächst ohne echte Karte erscheinen (Platzhalter mit
  Räumeliste als Fallback-Entwurf).
- Dock-Funktionen (F14–F17) nur bei tatsächlich vorhandenem Dock-Typ (runtime) → Bereich
  wird erst eingeblendet, wenn der Status es belegt.
- F28 Routinen = Cloud-LÜCKE; F30/F31 unklar → erscheinen als „verfügbar nach Gerätetest"-Hinweis,
  nicht als aktiver Schalter.

## 2. Globale Gestaltung

- **Sprache:** Deutsch. **Schrift:** System-Font-Stack. Größen: Titel 20 px, Fließtext 15–16 px,
  Labels 13 px. **Kontrast:** Text `#1a1d21` auf `#ffffff`/`#f7f8fa` (WCAG-AA), Sekundärtext
  `#5b6472`.
- **Farben:** Akzent Blau `#2563eb` (Hauptaktionen), Erfolg `#16a34a`, Warnung `#d97706`
  (veraltete Daten, Verbindung), Fehler `#dc2626`. Kein Rot für normale Zustände.
- **Abstände:** Basis-Gutter 16 px (Smartphone), 24 px (Desktop). Karten mit 12 px Radius,
  1 px Rahmen `#e4e7ec`. Touch-Ziele ≥ 44 × 44 px.
- **Navigation Smartphone:** Bottom-Tab-Leiste mit drei Tabs **Start · Karte · Einstellungen**
  (Icon + Label, aktiver Tab in Akzentfarbe). **Desktop:** linke Seitenleiste mit denselben
  drei Einträgen + App-Titel „Roborock Local".
- **Zustandsbanner (global, oben unter der Titelzeile):**
  - `Offline` (grau): „Keine Verbindung zum Roboter — letzter bekannter Stand: HH:MM".
  - `Veraltet` (amber): Daten älter als 60 s während laufendem Auftrag (F01/F13).
  - `Simulator` (blau, diskret): Badge rechts neben dem Titel, nur im Simulator-Modus (C01).
- **Rückmeldung je Befehl:** Button geht in `_ busy`-Zustand (Label „Startet…", disabled —
  verhindert Doppelklick/Auftragsdoppelung, F02), danach Erfolgs-Banner („Reinigung gestartet")
  oder Fehler-Banner mit Klartext + „Erneut versuchen". Keine stille Erfolgsmeldung.

## 3. Ansicht „Start" (Hauptansicht)

### Smartphone (390 × 844, Hochformat)

```
┌───────────────────────────────┐
│ Roborock Local        [Sim.]  │  Titelzeile + Simulations-Badge
├───────────────────────────────┤
│ ┌───────────────────────────┐ │
│ │  ● Basis · Geladen   🔋87%│ │  Statuskarte
│ │  Stand: vor 3 s           │ │  Aktualität (F01)
│ └───────────────────────────┘ │
│ ┌───────────────────────────┐ │
│ │      Reinigung starten     │ │  Primäraktion, vollbreite
│ │      (48 px hoch)          │ │  Button
│ └───────────────────────────┘ │
│  [Zur Basis]     [Stopp]      │  Sekundäraktionen (nur bei Auftrag)
│ ┌───────────────────────────┐ │
│ │ Saugleistung              │ │  Segment-Picker, nur belegte Stufen
│ │ [Leise][Normal][Turbo][Max]│
│ │ Wasserfluss  ○ ──●── ○     │  Slider 0–100 % (F09)
│ └───────────────────────────┘ │
│        Räume reinigen →       │  Link zur Karte
└───────────────────────────────┘
```

### Desktop (1280 × 800)

Seitenleiste links (220 px, drei Nav-Einträge + Titel). Rechts: Startansicht als zweispaltige
Karte — links Statuskarte (größer, Batterie als Balken), rechts Spalte mit Primäraktion,
Saugleistung/Wasser, „Räume reinigen". Gleiche Inhalte, gleiche Reihenfolge wie Smartphone;
nur Breite/Navigation ändert sich.

### Zustände der Statuskarte (F01)

| Zustand | Anzeige |
|---|---|
| Geladen/an Basis | „Basis · Geladen" + Battery-Prozent |
| Reinigt | „Reinigt {Raum}" + verstrichene Zeit |
| Pausiert | „Pausiert" + Fortsetzen-Button prominent |
| Dockt (Rückfahrt) | „Dockt…" — bewusst eigener Zustand (F04) |
| Verbindung verloren | Statuskarte ausgegraut, Banner `Offline`, letzter Stand sichtbar |

## 4. Ansicht „Karte"

```
┌───────────────────────────────┐
│ Karte                 [+][−]  │  Zoom-Buttons oben rechts
│ ┌───────────────────────────┐ │
│ │   (SVG-Karte mit          │ │  Räume als Flächen, IDs als Label
│ │   Raumflächen)            │ │  Auswahl = Akzent-Rahmen + Häkchen
│ │  ▓ Küche   ▓ Flur         │ │
│ │  ░ Schlaf  ░ Bad          │ │
│ └───────────────────────────┘ │
│ 2 Räume ausgewählt            │  Auswahlzähler
│ [      Reinigen (2)      ]    │  Primäraktion; 0 ausgewählt →
│                               │  disabled + Hinweis „Raum antippen"
└───────────────────────────────┘
```

- Tap auf Raum: umschaltet Auswahl (F06). Mehrfachauswahl erlaubt. Abwahl des letzten Raums
  deaktiviert „Reinigen" — **niemals stillschweigend ganze Wohnung** (AGENTS-Beispiel).
- Zoom: Buttons + Mausrad (Desktop), Pinch (Touch); Verschieben per Drag. Koordinaten bleiben
  korrekt nach Zoom/Verschieben (F07-Vorbedingung für Zonen, Zonen selbst später).
- Raum-Namen: erst Raum-IDs (Cloud-Weg offen); Legende unter der Karte listet IDs.

## 5. Ansicht „Einstellungen"

Gruppierte Liste (Disclosure-Gruppen, Smartphone; auf Desktop als Cards):

1. **Reinigung** — Saugleistung, Wasserfluss, Durchgänge (F10), Routenart (F11), Modus
   (Saug/Wisch/Kombi, F12), Schmutzerkennung (F34, falls runtime-Bit).
2. **Dock** — nur wenn Dock-Typ im Status belegt: Wischtrocknung (F14), Wäsche (F15),
   Smart-Wash (F16), Staubentleerung (F17), Wassernachfüllung (F32, Status-only).
3. **Gerät & Sicherheit** — Kindersicherung (F18), Nicht-stören (F19), Lautstärke (F20),
   Beleuchtung (F25), Kollisionsvermeidung (F24), Kamera (F23, runtime-Bit), FlexiArm-
   Anzeige (F33, nur Status, kein Befehl), Timer (F26, falls Command-Beleg).
4. **Verbrauchsmaterial** — Balken je Material + „Zurücksetzen" (F21).
5. **Historie** — Liste der Aufträge: Datum, Dauer, Fläche (F22).
6. **Zeitplan & Routinen** — F30/F28 als ehrlicher Hinweis („noch nicht am Gerät belegt"),
   keine toten Schalter.

Jede Zeile: Label links, aktueller Wert rechts, Steuerung (Switch/Select/Stepper) — Änderung
geht sofort als Befehl, mit busy-Zustand und Bestätigung wie in §2.

## 6. Bedienabläufe (Ausgangszustand → Eingabe → sichtbare Reaktion → Befehl → Rückmeldung)

| # | Ablauf | Befehl | Erfolg | Fehler |
|---|---|---|---|---|
| A1 | Idle → „Reinigung starten" tippen | Button „Startet…" disabled | `start` | Banner „Reinigung gestartet", Status „Reinigt …" | Button zurück, Fehler-Banner, kein Statuswechsel |
| A2 | Reinigt → „Pausieren" | Button „Pausiert…" | `pause` | Status „Pausiert", Fortsetzen prominent | Selbes wie A1 |
| A3 | Reinigt → „Stopp" | Bestätigung inline („Wirklich stoppen?") | `stop` | Status „Basis · Geladen" | Abbruch ohne Befehl |
| A4 | Beliebiger Zustand → „Zur Basis" | Button „Dockt…" | `return_dock` | „Rückkehr zur Basis" → danach „Basis · Geladen" (F04: Dockt ≠ Gedockt) | Fehler-Banner |
| A5 | Karte: 2 Räume wählen → „Reinigen (2)" | Button busy | `start` mit Raum-IDs | Banner „Reinigung {Räume} gestartet" | Auswahl bleibt erhalten |
| A6 | Karte: letzten Raum abwählen | — | — | Button disabled + „Raum antippen" (kein Befehl) | — |
| A7 | Saugstufe wählen | sofort | — | Stufe als aktiv markiert, gilt ab nächstem Auftrag | Bei Fehler: Stufe zurück |
| A8 | Verbindung fällt während A1 aus | — | Banner `Offline`, Statuskarte ausgegraut | Wiederverbindung ohne doppelten Auftrag (F13) | — |
| A9 | Simulator-Modus | — | Badge „Simulator" sichtbar, alle Aktionen simuliert | Keine echte Befehlsvermutung | — |

## 7. Daraus abgeleitete Abnahmetests (für die Umsetzung)

1. Doppelklick auf „Reinigung starten" löst genau einen Auftrag aus (F02; Test zählt gesendete
   Befehle).
2. Nach Abwahl des letzten Raums ist „Reinigen" disabled und sendet keinen Befehl (A6).
3. „Zur Basis" unterscheidet „Rückfahrt" und „Gedockt" sichtbar (F04; Test prüft beide Zustände).
4. Verbindungsausfall während eines Auftrags zeigt Banner + veraltete Standzeit; Wiederverbindung
   ohne doppelten Auftrag (F13).
5. Simulator-Badge ist in jedem Modus sichtbar bzw. verborgen konsistent (C01).
6. Touch-Ziele ≥ 44 px und keine überlappenden Buttons im schmalen Viewport (Playwright,
   390 px Breite); Desktop-Viewport 1280 px mit Seitenleiste.
7. Alle sichtbaren Werte stammen aus dem Geräte-/Simulator-Status; keine erfundenen Felder
   (Vertragstest wie B01).

## 8. Offene Punkte (ehrlich)

- Kartenweg/Room-Namen: C03 bzw. Cloud-Entscheidung offen → Entwurf zeigt IDs + Fallback.
- Dunkles Thema: nicht enthalten (kein Bedarf belegt).
- Zonen-Zeichnen (F07): Karte zuerst mit Raumauswahl; Zonen-Overlay folgt als eigener Schritt.
- Icons: einfache eigene SVGs (keine Fremdlizenz nötig).