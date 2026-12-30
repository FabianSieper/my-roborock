# Roborock Local · Startseite-Konzept (Vorarbeit zu D02, N10)

Voranalyse am 2026-12-30 aus der Nutzeranforderung N10. **Kein Entwurf** —
der UI-Entwurf entsteht mit D02 und wird von 2–3 kritischen UI-Reviewern
geprüft. Diese Datei hält die Gedanken fest, damit Entwurf und Reviewer
nicht bei Null starten.

## 1. Alltags-Szenarien (Woran der Schnitt gemessen wird)

Jede Aktion unten braucht auf der Startseite **maximal 2 Interaktionen**
(außer dem expliziten „Ganze Wohnung"-Fall mit Bestätigung):

| Szenario | Weg | Interaktionen |
|---|---|---|
| „Küche putzen" | Start → Raum auf Karte antippen → Start | 2 |
| „Alles putzen, kräftiger" | Start → Saugstärke wählen → Start | 2 (+ Bestätigung, da keine Räume) |
| „Pause während der Reinigung" | Start → Pause | 1 |
| „Zurück zur Basis" | Start → Rückkehr | 1 |
| „Nur wischen, wenig Wasser" | Start → ModusDropdown + Wassermenge → Start | 3 (Dropdown ist 1 Interaktion) |
| „Wischbezug trocknen nach Wischen" | Start → Dock-Schnellaktion | 1–2 |
| „Nicht-stören stellen" | Einstellungen | 2 (sekundär, bewusst dort) |

## 2. Startseite — Pflichtsichten (Status, immer ehrlich)

- **Zustand** (Bereit/Reinigt/Rückkehr/Lädt) + Punktfarbe — F01, vorhanden.
- **Batterie** — F01, vorhanden.
- **Aktualität**: Stand-Zeitstempel + Veraltet-Banner (>60 s, D01.1).
- **Modus-Badge** (Simulator/Gerät) — vorhanden; bleibt gültig.
- **Verbindung** offline-fall: Banner + ausgegraut — vorhanden.

## 3. Startseite — Pflicht-Bedienung (täglich)

1. **Raumauswahl per Karte** (F05/F06): Räume anklickbar/abwählbar,
   Auswahl hervorgehoben; Auswahl = Ziel des nächsten Auftrags.
2. **Start** (F02): primäre Einzelaktion, Doppelklick-sicher.
   *Kein Raum ausgewählt* ⇒ „Ganze Wohnung" — darf nie stillschweigend
   passieren (AGENTS.md-Karte-Beispiel): Bestätigung oder sichtbarer Hinweis.
3. **Modus-Dropdown** (F12): nur saugen / nur wischen / saugen+wischen.
4. **Saugstärke** (F08) und **Wasserfluss** (F09): direkte Regler,
   unzulässige Kombinationen verhindert (F09-Abnahme).
5. **Kontextaktionen während des Laufs**: Pause/Fortsetzen (F03),
   Rückkehr zur Basis (F04) — erscheinen nur im passenden Zustand.
6. **Dock-Schnellaktionen** (F14 Mop-Trocknung, F17 Staubentleerung),
   wenn angedockt — nach dem Wischen alltäglich genug für die Startseite.

## 4. Weitere Sektionen (sekundär → Einstellungen)

Verbrauchsmaterial (F21), Historie (F22), Kindersicherung (F18),
Nicht-stören (F19), Lautstärke (F20), Kamera (F23), Kollisionsvermeidung
(F24), Beleuchtung (F25), Talentschleusen-Timer (F26), Benutzerdefinierter
Modus (F27), Routinen (F28, Cloud-Lücke), Zeitplan (F30, Lücke),
Mop-Lifting (F31, Lücke), Wassernachfüllung (F32), FlexiArm (F33),
Schmutzerkennung (F34), Smart-Wash-Parameter (F16).

**Karte-Tab**: Frage für den D02-Entwurf — (a) entfällt (Karte lebt auf der
Startseite) oder (b) bleibt als große Kartenansicht mit Zonen (F07),
Zoom/Verschieben. Beides wird von den UI-Reviewern zu prüfen sein.

## 5. Ehrliche Grenzen (belegt, nicht verhandelbar im Entwurf)

- **Raumnamen kommen aus der Cloud** (F06-Beleg `rooms.py:10`): ohne Cloud
  gibt es Raum-IDs/Befehle, aber keine Namen → UI muss unbenannte Räume
  ehrlich bezeichnen (ID-basiert), nie Namen erfinden.
- **Echte Karte hängt an C03** (MQTT-only vs. `miio get_map_v1`): bis C03
  ist „Roborock-Karte einbinden" ein Ziel, kein garantierter Beleg.
  Fallback-Entwurf muss existieren (Platzhalter/schematische Karte).
- **390 px**: Karte + Regler + Start müssen ohne Scroll-Chaos passen;
  mobile-first ist die Bindende Richtung (N05/D00).
- **D00-Entscheidungen bleiben gültig**, solange der neue Entwurf sie nicht
  ändert (Dark-Tokens, Banner-Priorität Offline > Veraltet, Badge-Regel) —
  gleiche Regel wie bei N05→D00.

## 6. Review-Plan (N10)

- Plan-Review: 2 kritische Subagenten (AGENTS.md-Standard).
- UI-Review: **2–3 kritische UI-Subagenten** parallel (N08/N10), mit
  Erstnutzer-Durchlauf, Doppeltipp-, Verbindungsverlust- und
  veraltete-Daten-Fällen.
- Umsetzung erst nach Freigaben; jedes Frontend-Inkrement bekommt
  Playwright-Tests in beiden Viewports (§S3).