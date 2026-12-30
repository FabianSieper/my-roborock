# D00 · UI-Grundrichtung — Entwurf Rev 3

**Nutzeranforderung 2026-12-30**: so viel wie möglich gleichzeitig anzeigen,
gleichzeitig übersichtlich bleiben, Informationen smart darstellen (Handy zuerst),
optisch modern, farbige Akzente, Dark-Mode-only.

**Rev-Historie**: Rev 1 (`33de608`) → UI-Review R1 = ÄNDERN (5 Befunde) →
Rev 2 (`9ba2e99`) → UI-Review R2 (gegen Rev 1) = ÄNDERN (F1/F2 Pflicht vor
Umsetzung, F3–F5 Ergänzungen) → **Rev 3** übernimmt die offenen R2-Befunde.
Rev 2 hatte R1-F1 bereits erledigt (vollständiges Test-Inventar); R2-F4/F5
werden hier mit dem aktuellen Teststand (C01-Abschluss: robot.spec
jetzt 12 Fälle) fortgeschrieben. **Re-Check** (zwei kritische Reviewer
gegen Rev 3 + `5fcd420`) = ÄNDERN (eng): R2-F1–F5 belegt umgesetzt,
Test-Inventar rechnerisch verifiziert; neue Befunde R1-N1 (`app.ts`
fehlt in §8), R1-N2 (390×800 vs. echtes 390×844), R1-N3 (Fokus-Ring
4,0 vs. 4,22) und R2-N1 (Test-11-Umbau ohne P6-Träger) hier
eingearbeitet — Urteil je Reviewer: freigabefähig ohne erneuten
Vollreview.

**Geltungsbereich**: visuelle Grundrichtung für die gesamte App (Shell + alle
drei Ansichten). Struktur- und Bedienentscheidungen aus B01a/C01.2 bleiben
gültig, sofern hier nicht geändert: Banner-Priorität (Offline > Veraltet),
Roboter-Banner oben im Stack, Badge = Modus-Kennzeichnung (persistiert durch
503, kein Badge vor erstem Response), Gating, `role="alert"`/`role="status"`,
Tastaturbedienung + `focus-visible`, Touch-Ziele ≥ 44px, 5-s-Polling,
Stand = clientseitige letzte Erfolgzeit, Batterie als Text (Balken bleibt
D01). D00 führt **keine neuen Gerätebefehle** ein — reine Darstellung.

---

## 1. Design-Tokens (Dark-Mode-only)

| Token | Wert | Verwendung |
|---|---|---|
| `--bg` | `#0f1115` | Seitenhintergrund |
| `--surface` | `#171a21` | Karten, Banner, Navigation |
| `--surface-2` | `#1f2430` | Gehobene Flächen (aktive Tabs, Hover) |
| `--border` | `#2a3140` | Karten-/Trennlinien |
| `--text` | `#e6e9ef` | Primärtext (≈ 15:1 auf `--bg`, R2-Rechnung) |
| `--text-2` | `#9aa4b2` | Sekundärtext (≈ 7,4:1 auf `--bg`, ≈ 6,9:1 auf `--surface`) |
| `--accent` | `#3b82f6` | Fokus-Ring, Primär-Button-Fläche, Zustands-Punkte |
| `--accent-text` | `#60a5fa` | Akzent-**Text** auf `--surface-2` (aktive Nav-Einträge) — R2-F2 |
| `--ok` | `#34d399` | Erfolg (Dienst ok, Lädt) |
| `--warn` | `#fbbf24` | Veraltet/Warnungen (ab D01) |
| `--danger` | `#f87171` | Fehlerbanner |
| `--neutral-off` | `#9aa4b2` | Offline-Grau (identisch `--text-2`) |

**Warum `--accent-text` (R2-F2)**: `--accent` auf `--surface` = 4,73:1
(besteht für Text), aber die geplante Active-Eintrags-Kombination ist
`--accent`-Text auf `--surface-2` = **4,22:1 < 4,5:1**. Lösung: Text auf
`--surface-2` nutzt `--accent-text` (≈ 6,1:1); `--accent` bleibt Fläche/
Marker (Fokus-Ring, Button, Punkte). Fokus-Ring bleibt `--accent`:
auf `--surface` 4,73:1, auf `--surface-2` ≈ 4,2:1 — beide ≥ 3:1 für
nicht-Text (R2-Check; R1-N3: Wert korrigiert, exakt 4,22:1).

**Zustand-Punkte** (funktionales Vokabular aus C01.2 bleibt, Helligkeit
an Dark-Mode angepasst — bewusste Änderung, siehe §6):

| Zustand | Label | Punkt |
|---|---|---|
| idle | Bereit | `--text-2` (Grauton, wie C01.2 `#9ca3af`-Rolle) |
| cleaning | Reinigt | `--accent` `#3b82f6` |
| returning_home | Rückkehr zur Basis | `--accent` `#3b82f6` |
| charging | Lädt | `--ok` `#34d399` (C01.2 `#166534` ist auf Dark zu dunkel) |

**Offline-Punkt (R1-F3, explizit)**: bleibt wie C01.2 **Grau in der
idle-Rolle** — Wert `--text-2` `#9aa4b2`. Kein „gedämpfter Zustandsston",
keine neue Erfindung; `dotColor()`-Verhalten (offline → idle-Grau) bleibt
identisch, nur der Grauton wird an Dark angepasst.

**Badge auf Dark (R1-F4)**: Text `--text-2`, Outline `--border`,
Hintergrund transparent. Kontrast `--text-2` auf `--surface` ≈ 6,9:1 —
das alte Paar (Text `#374151`) wäre auf Dark mit ≈ 1,7:1 unsichtbar.
Gilt an **beiden** Breakpoints (Header mobile, Sidebar desktop).

**Platzhalter-Paare (R2-F5, ergänzt)**: „Status wird geladen …" und
„Karte folgt mit C03." = Text `--text-2` auf `--bg` (≈ 7,4:1). Kein
eigenes gedämpftes Grau erfinden.

Offline-Paar: Banner BG `--surface-2`, Text `--text-2`; Karte graut aus
(`--text-2`), Punkt-Verhalten wie oben (idle-Grau).

## 2. Layout Smartphone (390×844, mobil zuerst)

Ziel: **alle Kerndaten des Roboters auf einen Blick, ohne Scrollen —
auf jedem Tab.**

```
┌──────────────────────────────┐
│ Roborock Local  [Simul.]     │  ← Sticky-Header: Titel + Badge
│ ● Dienst ok                  │  ← Service-Punkt + Label (siehe unten)
├──────────────────────────────┤
│ ┌────────────┬─────────────┐ │
│ │ ● Reinigt  │ Batterie    │ │  ← Kerndaten-Karte = SHELL-Inhalt
│ │            │ 98 %        │ │     bleibt auf ALLEN Tabs sichtbar
│ └────────────┴─────────────┘ │     (R2-F3); Platzhalter nur vor
│ Stand: 21:06:03              │     1. Response
├──────────────────────────────┤
│ [Roboter-Banner, falls       │  ← Banner-Stack unverändert:
│  offline, oben]              │     Roboter oben, Health darunter
├──────────────────────────────┤
│                              │
│   (View-Inhalt: Karte /      │  ← nur view-spezifischer Inhalt
│    Einstellungen folgt)      │
│                              │
├──────────────────────────────┤
│  🏠 Start   🗺 Karte   ⚙      │  ← Bottom-Tab-Leiste (unverändert,
└──────────────────────────────┘     dunkel, active = --surface-2 +
                                      --accent-text-Text)
```

- **Kerndaten-Karte** = 2-Zellen-Grid: links Zustand (Punkt + Label),
  rechts Batterie; Stand-Zeile darunter. **Shell-Inhalt (R2-F3)**: sitzt
  außerhalb des View-Slots und bleibt auf Start, Karte und Einstellungen
  an beiden Breakpoints sichtbar — die Nutzeranforderung „so viel wie
  möglich gleichzeitig" gilt dann auf allen Tabs, und D01 (Befehle) setzt
  auf einer dauerhaft sichtbaren Karte auf. DOM-Verträge (Klassen,
  `.status-card__stand` etc.) bleiben identisch, Tests bleiben gültig.
- **Service-Punkt im Header (R1-F2 präzisiert, R2-F1 vereinheitlicht)**:
  8px-Punkt **plus sichtbares Label** — mobile UND desktop identisch:
  - `serviceState() === null` (vor erstem Health-Response): **Punkt und
    Label ausgeblendet** — kein Grün/Rot erfinden (konsistent zum
    Badge-Prinzip „kein Badge vor erstem Response").
  - `ok`: Punkt grün `--ok` + Label „Dienst ok"; Fehler: Punkt rot
    `--danger` + Label „Dienst gestört".
  - Barrierefreiheit (R2-F1): Punkt + Label sitzen in einer
    `role="status"`-Live-Region; der **visible Name** ist der accessible
    Name („Dienst ok" / „Dienst gestört") — unterscheidet sich klar vom
    Zustands-Label der Karte. Rot/Grün ist nie das einzige Signal
    (Farbblindheit), Screenreader erfahren den Zustand weiter mit.
  → **Änderung gegenüber C01.2**: Health-Erfolg wird zum Header-Punkt +
  Label; der Erfolgs-Banner „Dienst ok" entfällt auf Smartphone **und**
  Desktop (Density). Der Fehler-Banner bleibt (er braucht den Button).
- Banner-Stack-Padding reduziert (8px), damit Kerndaten + Banner zusammen
  ins Sichtfeld passen.

## 3. Layout Desktop (1280×800)

```
┌──────────────┬──────────────────────────────────────────┐
│ Roborock     │  ● Reinigt          Batterie 98 %        │
│ Local        │  Stand: 21:06:03                         │
│ [Simulator]  │  (Kerndaten-Karte = Shell-Inhalt,        │
│              │   bleibt auf allen Tabs, max. 640px)     │
│ ▸ Start      │                                          │
│   Karte      │  [Roboter-/Health-Banner gestapelt]      │
│   Einstell.  │                                          │
│              │  [View-Inhalt: Karte / Einstellungen]    │
│ ● Dienst ok  │  ← Service-Punkt + Label im Footer der   │
│              │     Sidebar (identisch zu mobil)         │
└──────────────┴──────────────────────────────────────────┘
```

- Seitenleiste bleibt (freigegeben in B01a/C01.2): dunkles `--surface`;
  aktive Einträge mit `--surface-2`-Fläche + **`--accent-text`-Text**
  (R2-F2) + Akzent-Marker (2px-Balken links, `--accent`) — Text und
  Marker sind getrennte Signale.
- Badge unter dem Titel (Position wie C01.2), Dark-Paar wie §1.
- Kerndaten-Karte wie mobil (gleiche DOM-Verträge), max. 640px breit,
  nicht gedehnt; **auf allen Tabs sichtbar** (R2-F3).
- Service-Punkt unten links in der Seitenleiste, **mit visible Label** —
  dieselbe Komponente wie mobil (R2-F1-Vereinheitlichung).

## 4. Typografie und Abstand

- System-Font (bestehend); Basis 15px, Kerndaten-Label 17px/600,
  Sekundär 13px. Keine Webfont-Downloads (offline-first).
- Abstände: Karten-Padding 16px, Grid-Gap 8px, Section-Gap 12px,
  Seitenränder 16px (mobile) / 24px (desktop). Bestehende Werte bleiben,
  wo sie passen.
- Kartenradius 12px (bestehend), Badge 999px (bestehend).

## 5. Aktionen und Rückmeldungen (je Aktion)

| Aktion | Ausgangszustand | Eingabe | Sichtbare Reaktion | Gerätebefehl | Bestätigung/Fehler |
|---|---|---|---|---|---|
| Tab wechseln | Ein Tab aktiv | Tap/Klick auf Tab | Active: `--surface-2`-Fläche + `--accent-text`-Text + Marker; View-Inhalt wechselt; **Karte bleibt** | keiner | — |
| Roboter-Status erscheint | Platzhalter „Status wird geladen …" | (automatisch, 5-s-Poll) | Kerndaten-Karte füllt sich; Badge erscheint | keiner (nur Poll) | — |
| Verbindung bricht | Karte farbig | (automatisch) | Karte graut aus, Roboter-Banner oben, Punkt gedämpft | keiner | Banner-Text mit letztem Stand |
| Erholung | Banner sichtbar | (automatisch) | Karte färbt sich wieder zurück, Banner verschwindet | keiner | — |
| Retry bei Fehler | Fehlerbanner sichtbar | „Erneut versuchen" | Health-Refresh; bei ok: Punkt grün + Label „Dienst ok", Fehlerbanner weg | keiner | Punkt grün + Label |
| Dienst ok (neu) | kein Banner | (automatisch) | Header-Punkt grün + visible Label „Dienst ok" (in `role="status"`-Live-Region) | keiner | kein Banner (Density) |
| Dienst-Fehler erkannt | Punkt grün/keiner | (automatisch) | Punkt rot + Label „Dienst gestört", Fehlerbanner mit Button | keiner | Banner bleibt bis Erholung |

**Kein neuer Befehl, keine neue Interaktion** außer dem Header-Punkt +
Label (reine Anzeige). „Erneut versuchen" bleibt der einzige Button.

## 6. Bewusste Abweichungen von C01.2 (für Reviewer sichtbar)

1. **Erfolgs-Banner „Dienst ok" → Header-Punkt + Label** (mobile +
   desktop, identische Komponente). Struktur-Entscheidung (Banner-Stack,
   Priorität) bleibt; nur der Erfolgsfall wird kompakter. Fehlerbanner +
   Button unverändert.
2. **Farbvokabular hell → dunkel**: Akzent `#2563eb` → `#3b82f6`
   (Kontrast auf Dark), charging-Punkt `#166534` → `#34d399`,
   Offline-Grau auf `--text-2`. Funktionale Zuordnung bleibt identisch.
   Neu: `--accent-text` `#60a5fa` für Akzent-**Text** auf `--surface-2`
   (R2-F2) — funktional gleiche Rolle (aktive Navigation), nur der
   Textton wird kontrastfest.
3. **Test-Impact (vollständig, R1-F1; Stand nach C01-Abschluss, R2-F4)** —
   aktuell: pytest 20 + Playwright 46 (robot 12 + navigation 6 + health 5
   Fälle × 2 Viewports). Betroffen:
   - **Far-Assertions (3 Stellen, gezählt im Bestand)**:
     Offline-Dot in `robot.spec.ts` (`rgb(156,163,175)` →
     `rgb(154,164,178)`; idle-Dot nutzt dasselbe Grau — eine
     Assert-Stelle), cleaning-Dot in `robot.spec.ts`
     (`rgb(37,99,235)` → `rgb(59,130,246)`), Fokus-Ring in
     `navigation.spec.ts` (`rgb(37,99,235)` → `rgb(59,130,246)`).
   - **„Dienst ok"-Banner-Weg (3 Tests)**: `health.spec.ts` Test 1
     („gesunde Antwort zeigt Dienst-ok-Zustand") und Test 5 („Retry löst
     neuen Abruf aus") + `robot.spec.ts` Test 11. Alle drei prüfen den
     **Header-Punkt + visible Label** statt des Banners. Test 11 zugleich
     Umbau (R2-N1): das Health-Gate endet im **Fehlerzustand** statt in
     `ok`; die P6-Y-Ordnung („Roboter-Banner oben, Health-Banner
     darunter") wird an den **Fehler-Bannern** geprüft (`.robot-banner`
     oben, `.banner-error` darunter). Die bisherigen `.banner-ok`-
     Bounding-Box-Asserts entfallen, da der Erfolgs-Banner wegfällt;
     Testzahl bleibt 25 (kein neuer Fall). („P5" war ein Tippfehler —
     der Test trägt P6.)
   - **Neu (4 Fälle, davon 2 neue Testinstanzen × 2 Viewports)**:
     (a) vor erstem Response kein Punkt/Label → **health.spec Test 6**
     (beide Viewports); (b) ok = grün + Label „Dienst ok" → im
     umgebauten health.spec Test 1 (kein eigener Fall); (c) Fehler =
     rot + Label „Dienst gestört" → in der Fehlerphase des umgebauten
     health.spec Test 5 (kein eigener Fall); (d) Karten-Persistenz:
     zu „Karte" und „Einstellungen" wechseln, Karte mit Label/
     Batterie/Stand bleibt sichtbar → **robot.spec Test 13** (beide
     Viewports, R2-F3).
   Alle übrigen Tests unverändert (robot.spec Test 12 pinnt Labels,
   keine Farben — unberührt).
4. **Kerndaten-Karte wird Shell-Inhalt (R2-F3)** — strukturelle Änderung:
   sie sitzt heute im `@switch` (nur auf „Start"). Rev 3 zieht sie aus dem
   View-Slot heraus; DOM-Verträge und Tests der Karte bleiben gültig.
   Begründung: „so viel wie möglich gleichzeitig" + D01-Bedarf.

## 7. Abnahmetests (aus den Abläufen abgeleitet)

1. Mobile 390×844: Kerndaten (Zustand, Batterie, Stand) ohne Scrollen
   sichtbar; Header zeigt Titel + Badge + Service-Punkt. **Worst Case mit
   beiden Bannern** (R1-F5): Roboter-Banner **und** Health-Fehlerbanner
   gleichzeitig aktiv → bounding boxes der Kerndaten-Karte und der
   Bottom-Leiste innerhalb 390×844 (`scrollHeight === clientHeight`).
   (R1-N2: 390×844 = echtes Test-Viewport aus `playwright.config.ts`,
   statt der bisherigen 800 — konsistent über alle Tests.)
2. Desktop 1280×800: Seitenleiste dunkel, aktive Einträge erkennbar
   (`--surface-2` + `--accent-text`), Kerndaten-Karte max. 640px.
3. Dienst ok: kein „Dienst ok"-Banner mehr; Header-Punkt grün mit
   visible Label „Dienst ok" (beide Viewports); vor dem ersten Response
   kein Punkt (beide Viewports).
4. Dienst-Fehler: Fehlerbanner mit Button bleibt; Punkt rot mit Label
   „Dienst gestört"; nach Retry Punkt grün + Label.
5. Offline-Pfad: unverändert zu C01.2 (Banner oben, ausgegraute Karte,
   Badge persistiert, Offline-Punkt idle-Grau) — bestehende robot.spec-
   Fälle bleiben gültig, nur die gelisteten Far-Assertions aktualisiert.
6. Kontrast: `--text-2` auf `--surface` ≥ 4,5:1; **`--accent-text` auf
   `--surface-2` ≥ 4,5:1** (die tatsächlich kombinierte Paarwerte, R2-F2);
   Badge-Text auf `--surface` ≥ 4,5:1 (R1-F4); Touch-Ziele ≥ 44px.
7. **Karten-Persistenz (R2-F3)**: in beiden Viewports zu „Karte" und
   „Einstellungen" wechseln → `.status-card` mit Zustands-Label,
   Batterie und Stand weiterhin sichtbar.

## 8. Umsetzungsumfang (nach Freigabe)

- `app.css`: Tokens als CSS-Variablen (inkl. `--accent-text`), Dark-
  Palette, Header-Punkt + visible Label (Live-Region), Badge-Dark-Paar,
  Platzhalter-Farben, Karten-Grid-Anpassung, Sidebar-Dark (aktive
  Einträge: `--surface-2` + `--accent-text` + Marker). (Eine Datei,
  kein neuer Component-Bau.)
- `app.html`: Header-Punkt + Label (Bedingung null/ok/Fehler, beide
  Breakpoints); Erfolgs-Banner entfällt; **Kerndaten-Karte aus dem
  `@switch` in die Shell** (außerhalb des View-Slots); DOM-Struktur/
  Klassen der Karte bleiben.
- `app.ts`: Zustands-Punkt-Farben in `STATE_DOT_COLORS` und der
  `dotColor()`-Fallback auf die neuen Werte setzen (`#9ca3af` →
  `#9aa4b2`, `#2563eb` → `#3b82f6`, `#166534` → `#34d399`) — sonst
  bleiben die Far-Assertions rot (R1-N1). Service-Zustand (null/ok/
  Fehler) für den Header-Punkt bereitstellen.
- Tests: gelistete Far-Assertions (3 Stellen), „Dienst ok"-Umbau in
  health.spec Tests 1+5 und robot.spec Test 11, zwei neue Testfälle
  (health.spec Test 6 + robot.spec Test 13, §6.3). Zielstand: pytest 20
  + Playwright 50 (robot 13 + navigation 6 + health 6 Fälle × 2
  Viewports = 25 × 2).
- Kein Backend-Change, kein Taskfile-Change, keine README-Änderung nötig
  (README nennt keine Farben).