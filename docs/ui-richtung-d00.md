# D00 · UI-Grundrichtung — Entwurf Rev 1

**Nutzeranforderung 2026-12-30**: so viel wie möglich gleichzeitig anzeigen,
gleichzeitig übersichtlich bleiben, Informationen smart darstellen (Handy zuerst),
optisch modern, farbige Akzente, Dark-Mode-only.

**Geltungsbereich**: visuelle Grundrichtung für die gesamte App (Shell + alle
drei Ansichten). Strukur- und Bedienentscheidungen aus B01a/C01.2 bleiben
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
| `--text` | `#e6e9ef` | Primärtext (≈ 13:1 auf `--bg`) |
| `--text-2` | `#9aa4b2` | Sekundärtext (≈ 6:1 auf `--bg`, ≈ 5:1 auf `--surface`) |
| `--accent` | `#3b82f6` | Aktive Navigation, Fokus-Ring, Primär-Button |
| `--ok` | `#34d399` | Erfolg (Dienst ok, Lädt) |
| `--warn` | `#fbbf24` | Veraltet/Warnungen (ab D01) |
| `--danger` | `#f87171` | Fehlerbanner |
| `--neutral-off` | `#9aa4b2` | Offline-Grau (identisch `--text-2`) |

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

Offline-Paar: Banner BG `--surface-2`, Text `--text-2`; Karte graut aus
(`--text-2`), Punkt-Verhalten wie oben (idle-Grau).

## 2. Layout Smartphone (390×800, mobil zuerst)

Ziel: **alle Kerndaten des Roboters auf einen Blick, ohne Scrollen.**

```
┌──────────────────────────────┐
│ Roborock Local      [Simul.] │  ← Sticky-Header: Titel + Badge +
│                              │     kleiner Service-Punkt (grün/rot)
├──────────────────────────────┤
│ ┌────────────┬─────────────┐ │
│ │ ● Reinigt  │ Batterie    │ │  ← Kerndaten-Karte (immer sichtbar,
│ │            │ 98 %        │ │     kein Ladezustand-Loch mehr:
│ └────────────┴─────────────┘ │     Platzhalter nur vor 1. Response)
│ Stand: 21:06:03              │
├──────────────────────────────┤
│ [Roboter-Banner, falls       │  ← Banner-Stack unverändert:
│  offline, oben]              │     Roboter oben, Health darunter
│ [Dienst ok]                  │
├──────────────────────────────┤
│                              │
│   (Karte/Einstellungen:      │  ← Platzhalter je Ansicht, ehrlich
│    View-Inhalt folgt)        │
│                              │
├──────────────────────────────┤
│  🏠 Start   🗺 Karte   ⚙      │  ← Bottom-Tab-Leiste (unverändert,
└──────────────────────────────┘     dunkel, active = --accent)
```

- **Kerndaten-Karte** = 2-Zellen-Grid: links Zustand (Punkt + Label),
  rechts Batterie; Stand-Zeile darunter (bestehende Informationen, gleiche
  DOM-Verträge, Tests bleiben gültig wo möglich).
- **Service-Punkt im Header** (R1-F2, präzisiert): 8px-Punkt neben dem Titel.
  - `serviceState() === null` (vor erstem Health-Response): **Punkt
    ausgeblendet** — kein Grün/Rot erfinden.
  - `ok`: grün `--ok`; Fehler: rot `--danger`.
  - Barrierefreiheit: Punkt trägt sr-only-Text („Dienst ok" /
    „Dienst gestört") und sitzt in einer `role="status"`-Live-Region —
    er **ersetzt** die Ankündigung des Erfolgs-Banners, verliert sie aber
    nicht (Screenreader lesen den Zustand weiter mit).
  → **Änderung gegenüber C01.2**: Health-Erfolg wird zum Header-Punkt; der
  Erfolgs-Banner „Dienst ok" entfällt auf Smartphone **und** Desktop.
  Begründung: Density. Der Fehler-Banner bleibt (er braucht den Button).
- Banner-Stack-Padding reduziert (8px), damit Kerndaten + Banner zusammen
  ins Sichtfeld passen.

## 3. Layout Desktop (1280×800)

```
┌──────────────┬──────────────────────────────────────────┐
│ Roborock     │  ● Reinigt          Batterie 98 %        │
│ Local        │  Stand: 21:06:03                         │
│ [Simulator]  │  (Kerndaten-Karte, volle Breite des      │
│              │   Content-Bereichs, max. 640px)          │
│ ─────────    │                                          │
│ ▸ Start      │  [Roboter-/Health-Banner gestapelt]      │
│   Karte      │                                          │
│   Einstell.  │  [View-Inhalt: Karte / Einstellungen]    │
│              │                                          │
│ ● Dienst ok  │  ← Service-Punkt im Footer der Sidebar   │
└──────────────┴──────────────────────────────────────────┘
```

- Seitenleiste bleibt (freigegeben in B01a/C01.2): dunkles `--surface`,
  aktive Einträge mit `--surface-2`-Fläche + `--accent`-Text.
- Badge unter dem Titel (Position wie C01.2).
- Kerndaten-Karte wie mobil (gleiche DOM-Verträge), max. 640px breit,
  nicht gedehnt.
- Service-Punkt unten links in der Seitenleiste (ersetzt Erfolgs-Banner).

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
| Tab wechseln | Ein Tab aktiv | Tap/Klick auf Tab | Active-Farbe `--accent`, View-Inhalt wechselt | keiner | — |
| Roboter-Status erscheint | Platzhalter „Status wird geladen …" | (automatisch, 5-s-Poll) | Kerndaten-Karte füllt sich; Badge erscheint | keiner (nur Poll) | — |
| Verbindung bricht | Karte farbig | (automatisch) | Karte graut aus, Roboter-Banner oben, Punkt gedämpft | keiner | Banner-Text mit letztem Stand |
| Erholung | Banner sichtbar | (automatisch) | Karte färbt sich wieder zurück, Banner verschwindet | keiner | — |
| Retry bei Fehler | Fehlerbanner sichtbar | „Erneut versuchen" | Health-Refresh; bei ok: Punkt grün + Name, Fehlerbanner weg | keiner | Punkt grün |
| Dienst ok (neu) | kein Banner | (automatisch) | Header-Punkt grün (in `role="status"`-Live-Region, sr-only-Text „Dienst ok") | keiner | kein Banner (Density) |
| Dienst-Fehler erkannt | Punkt grün/keiner | (automatisch) | Punkt rot + Name „Dienst gestört", Fehlerbanner mit Button | keiner | Banner bleibt bis Erholung |

**Kein neuer Befehl, keine neue Interaktion** außer dem Header-Punkt
(reine Anzeige). „Erneut versuchen" bleibt der einzige Button.

## 6. Bewusste Abweichungen von C01.2 (für Reviewer sichtbar)

1. **Erfolgs-Banner „Dienst ok" → Header-Punkt** (mobile + desktop).
   Struktur-Entscheidung (Banner-Stack, Priorität) bleibt; nur der
   Erfolgsfall wird kompakter. Fehlerbanner + Button unverändert.
2. **Farbvokabular hell → dunkel**: Akzent `#2563eb` → `#3b82f6`
   (Kontrast auf Dark), charging-Punkt `#166534` → `#34d399`,
   Offline-Grau auf `--text-2`. Funktionale Zuordnung bleibt identisch.
3. **Test-Impact (vollständig, R1-F1)** — der Claim „nur drei Assertions"
   war falsch; tatsächlich betroffen:
   - **Far-Assertions**: idle-Dot + Offline-Dot (`rgb(156,163,175)` →
     `rgb(154,164,178)`), cleaning-Dot (`rgb(37,99,235)` →
     `rgb(59,130,246)`), Fokus-Ring in `navigation.spec.ts` (→
     `rgb(59,130,246)`).
   - **„Dienst ok"-Banner-Weg**: `health.spec.ts` Test 1 („gesunde Antwort
     zeigt Dienst-ok-Zustand") und Test 5 („Retry löst neuen Abruf aus")
     + `robot.spec.ts` Test 11 (P5-Verhalten: `toHaveCount(0)` →
     sichtbar + `.banner-ok`-Box). Alle drei prüfen den **Header-Punkt**
     statt des Banners (grün nach ok, sr-only-Text „Dienst ok").
   - **Neu**: drei Fälle für den Punkt (vor erstem Response ausgeblendet;
     ok = grün + Name; Fehler = rot + Name).
   Alle übrigen Tests unverändert.

## 7. Abnahmetests (aus den Abläufen abgeleitet)

1. Mobile 390×800: Kerndaten (Zustand, Batterie, Stand) ohne Scrollen
   sichtbar; Header zeigt Titel + Badge + Service-Punkt. **Worst Case
   mitinclude** (R1-F5): Roboter-Banner **und** Health-Fehlerbanner
   gleichzeitig aktiv → bounding boxes der Kerndaten-Karte und der
   Bottom-Leiste innerhalb 390×800 (`scrollHeight === clientHeight`).
2. Desktop 1280×800: Seitenleiste dunkel, aktive Einträge erkennbar,
   Kerndaten-Karte max. 640px.
3. Dienst ok: kein „Dienst ok"-Banner mehr, Header-Punkt grün mit
   accessible name „Dienst ok"; vor dem ersten Response kein Punkt.
4. Dienst-Fehler: Fehlerbanner mit Button bleibt; Punkt rot mit Name
   „Dienst gestört"; nach Retry Punkt grün.
5. Offline-Pfad: unverändert zu C01.2 (Banner oben, ausgegraute Karte,
   Badge persistiert, Offline-Punkt idle-Grau) — bestehende robot.spec-Fälle
   bleiben gültig, nur die gelisteten Far-Assertions aktualisiert.
6. Kontrast: `--text-2` auf `--surface` ≥ 4,5:1; `--accent`-Text auf
   `--surface` ≥ 4,5:1; **Badge-Text auf `--surface` ≥ 4,5:1** (R1-F4);
   Touch-Ziele ≥ 44px (bestehend).

## 8. Umsetzungsumfang (nach Freigabe)

- `app.css`: Tokens als CSS-Variablen, Dark-Palette, Header-Punkt
  (inkl. sr-only + Live-Region), Badge-Dark-Paar, Karten-Grid-Anpassung,
  Sidebar-Dark. (Eine Datei, kein neuer Component-Bau.)
- `app.html`: Header-Punkt (Bedingung null/ok/Fehler); Erfolgs-Banner
  entfällt; Kerndaten-Karte behält DOM-Struktur/Klassen.
- Tests: gelistete Far-Assertions (4 Stellen), „Dienst ok"-Umbau in
  health.spec Tests 1+5 und robot.spec Test 11, drei neue Punktfälle.
- Kein Backend-Change, kein Taskfile-Change, keine README-Änderung nötig
  (README nennt keine Farben).