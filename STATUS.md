# Roborock Local · Projektstand

## Übergabe – diesen Block immer zuerst aktualisieren

- Stand: Initialer Auftrag. Noch kein Code geprüft, keine Tests oder Reviews durchgeführt.
- Aktive Aufgabe: keine. Nächste Aufgabe: A01.
- Nächste Aktion: Arbeitsverzeichnis und verfügbare Reviewer prüfen. A01 planen, Planreview starten, dann gezielt die lokalen Datenwege für Status und Karten untersuchen.
- Offene Angaben: Roborock-Modell, Firmware, App-Version, Raspberry-Pi-Modell und OS-Architektur. Vorhandene Angaben im Repo prüfen. Nur fehlende Daten gesammelt erfragen. Unabhängige Arbeiten fortsetzen.
- Letzter stabiler Stand / geänderte Dateien / nächster Test: noch unbekannt.
- Blocker: keine für den Start. Reale Abnahme erfordert Zugriff auf Gerät und Pi.

Diese Datei ist die einzige laufende Aufgaben- und Fortschrittsliste. Aktualisiere sie bei Beginn, nach Reviews, Tests, Fehlern, Entscheidungen und vor jeder Unterbrechung. Halte die Übergabe kurz. Nenne dort immer Datum, aktuellen Schritt, genaue Dateipfade, letzten Test mit Ergebnis und nächsten ausführbaren Befehl oder Handlungsschritt. Hinterlasse keine Geheimnisse. Komprimiere alte Einträge unter Erhalt der Nachweise. Keine offenen Aufgaben löschen.

## Arbeitsliste

Statuswerte OFFEN, AKTIV, BLOCKIERT, GEPRÜFT. Genau eine aktive Zeile. Große Zeilen vor Umsetzung in einzeln prüfbare Schritte teilen. Abhängigkeiten entscheiden über die Reihenfolge. Ziehe echte Gerätetests vor, sobald möglich.

| ID | Status | Beobachtbares Ergebnis |
|---|---|---|
| A01 | OFFEN | Für Status und Karte je einen konkreten Datenweg mit Quelle und Revision belegen. Unterscheide direktes LAN, Cloud, unklar. Prüfe zuerst python-roborock und Local Roborock Server. |
| A02 | OFFEN | Valetudo und OpenClaw prüfen. Modellunterstützung, Lizenz und Nutzen der vier Projekte vergleichen. Architektur und eventuelle Codeübernahme begründen. |
| A03 | OFFEN | Modellbezogene App-Funktionen erfassen. Jede weitere Funktion unten mit eigener ID und Abnahmekriterium ergänzen. |
| B01 | OFFEN | Health-Endpunkt antwortet auch ohne Roboter. Automatisierter Test prüft die Antwort. |
| B01a | OFFEN | Vor dem ersten UI-Code Gesamtentwurf für Smartphone und Desktop samt Bedienabläufen separat durch einen kritischen UI/UX-Subagenten prüfen und freigeben lassen. Weitere UI-Änderungen jeweils vor Umsetzung erneut prüfen. |
| B02 | OFFEN | Angular zeigt den echten Health-Zustand und einen verständlichen Verbindungsfehler. |
| B03 | OFFEN | Ein Compose-Dienst liefert die gebaute Oberfläche und API aus. Browser-Smoke-Test besteht. |
| B04 | OFFEN | Taskfile und README. Prüfe status → run → run → status → stop → stop → status und erneuten Start ohne Datenverlust. |
| B05 | OFFEN | Zielimage für Pi bauen, starten und Oberfläche vom LAN aus prüfen. Architektur und Testumgebung angeben. |
| C01 | OFFEN | Simulator liefert wechselnden Status und reproduzierbaren Verbindungsabbruch. UI kennzeichnet den Modus. |
| C02 | OFFEN | Lokale Einrichtung für Zielmodell prüfen. Ersten echten Status bei gesperrtem Internet lesen. Keine Bewegung auslösen. |
| C03 | OFFEN | Früh prüfen, ob eine aktuelle echte Karte samt Raum-IDs direkt abrufbar ist. Mit Gerätebeleg oder konkreter Lücke dokumentieren. |
| D01 | OFFEN | Für jede F-ID eigene kleine Aufgaben für Bedienung mit Simulator und reale Integration anlegen. Mit F01 beginnen. Nach jedem Schritt Nachweise eintragen. |
| E01 | OFFEN | Gesamte Mindestbedienung auf Smartphone und Desktop im LAN durchspielen. Alle Geräteaktionen am tatsächlichen Ergebnis prüfen. |
| E02 | OFFEN | Offline-Kaltstart auf dem Pi mit lokalem Image, Neustart des Roboters, Wiederverbindung und fehlenden Internetzugriff prüfen. Netzwerkziele des eigenen Dienstes kontrollieren. |
| E03 | OFFEN | Vollständigen App-Abgleich wiederholen. Offene Abweichungen bearbeiten. Installationsanleitung aus sauberem Zustand nachspielen. Abschlussreview durchführen. |

## Funktionsmatrix

Pro Spalte OFFEN durch GEPRÜFT mit Prüf-ID oder BLOCKIERT mit Grund ersetzen. „Nicht unterstützt“ nur mit Modellbeleg. Bei Firmwarewechsel betroffene Nachweise erneut prüfen. Keine Vermutung als Geräteeigenschaft übernehmen.

| ID | Abnahme | Simulator + UI | Echtes Gerät offline |
|---|---|---|---|
| F01 | Status, Akku, Tätigkeit, Verbindungszustand und Aktualität anzeigen. Veraltete Werte sichtbar machen. | OFFEN | OFFEN |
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

## Aktueller Plan

Hier nur den nächsten kleinen Schritt ausarbeiten. Ziel, Dateien, Fälle, Prüfkommandos, Planreview und Änderungen eintragen.

### UI-Prüfung für den aktuellen Schritt

- UI-Bezug und betroffene Ansichten oder begründetes „entfällt“
- Entwurfsstand und Ansichten für Smartphone und Desktop
- Aktion, sichtbare Reaktion, erwarteter Gerätebefehl oder kein Befehl, Fehlerfall
- Separater UI/UX-Subagent vor Implementierung, Befunde, Änderungen, Urteil und Datum
- Nach Umsetzung Abgleich mit Entwurf, Playwright-Tests und Befehlsnachweis
- Sichtbare Änderung? Bei Ja vor Abschlussreview selbst mit Munim Computer Use im echten Safari testen. Nach jeder sichtbaren Korrektur wiederholen.
- Safari auf dem Mac · Datum / Build / Testmodus / breites und schmales Fenster
- Selbst ausgeführte Schritte und Grenzfall / Soll / sichtbares Ist / tatsächlich ausgelöster Befehl
- Abweichungen / Korrektur / Wiederholung / Ergebnis OFFEN, BESTANDEN oder BLOCKIERT mit Grund. Ohne bestandenen Safari-Test bleibt das visuelle Inkrement offen.

## Entscheidungen und Quellen

Datum | ID | Entscheidung oder offene Annahme | Begründung | Quelle mit Revision und Pfad | Auswirkung

## Prüfprotokoll und Fortschritt

Pro Schritt eine kompakte Zeile oder einen kurzen Block ergänzen.

- Datum / ID / Stand des Codes / geänderte Pfade
- Planreview, bei UI-Bezug separate Entwurfsfreigabe vor Implementierung, und Abschlussreview mit Urteil, wichtigstem Befund und Korrektur
- Testumgebung, exakte Befehle, erwartetes und tatsächliches Ergebnis, offene Tests
- Qualitätsurteil, verbleibende Schwäche, nächste Aktion
