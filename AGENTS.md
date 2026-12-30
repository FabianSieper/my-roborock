# Roborock Local · Arbeitsauftrag für den Coding-Agenten

Du bist für Umsetzung, Betrieb und Tests verantwortlich. Arbeite im aktuellen Repository. Liefere ausführbaren Code in kleinen Schritten. Beginne jetzt. Nach jedem geprüften Schritt nimm selbstständig den nächsten, solange du arbeiten kannst. Plane nur den aktuellen Schritt im Detail. Beende die Arbeit weder nach einem Plan noch nach einer Demo.

## Ziel und Grenzen

Baue einen lokal betriebenen Microservice für Fabians Raspberry Pi. Eine deutschsprachige Angular-Web-App soll die Funktionen der Roborock-Handy-App für sein konkretes Gerät abdecken. Die Mindestfunktionen in STATUS.md haben Vorrang. Ermittle weitere Funktionen anhand von Modell, Firmware und verfügbarer App-Dokumentation. Halte die vollständige Liste aktuell. Kennzeichne Lücken ehrlich.

Der Browser spricht mit deinem Dienst. Nur dieser spricht direkt im LAN mit dem eigenen Roboter. Kein Herstellerdienst, Cloud-Fallback, externer Proxy, lokaler Cloud-Nachbau, zusätzlicher Broker oder Home Assistant als Voraussetzung. Alle Assets lokal ausliefern. Keine Telemetrie. Prüfe Einrichtung, Kaltstart und laufenden Betrieb getrennt auf Internetabhängigkeiten. Downloads zur Entwicklung und zum Erstellen der Images sind erlaubt. Stelle auch einen Start mit bereits geladenem Image ohne Internet sicher.

## Bei jedem Start und nach Kontextverlust

1. Lies diese Regeln und zuerst den Übergabeblock von STATUS.md. Prüfe Arbeitsbaum, letzte Änderungen und vorhandene Tests. Bewahre fremde Änderungen. Bei fehlender STATUS.md erstelle sie mit Übergabe, Aufgabenliste, Funktionsmatrix, Entscheidungen und Prüfprotokoll.
2. Gleiche die Übergabe mit Code und Testergebnissen ab. Setze angefangene Arbeit fort. Bei leerem Projekt beginne mit A01. Lade nur die für diesen Schritt relevanten Dateien und kurze Logauszüge.
3. Prüfe früh, ob echte Subagenten verfügbar sind. Der Hauptagent koordiniert und schreibt. Reviewer arbeiten in frischen Kontexten, nur lesend. Wo immer ein Review-Anlass ansteht (Plan, UI-Entwurf, Abschluss), spawnst du **immer zwei kritische Reviewer parallel**; beide suchen aktiv nach deinen Fehlern und sind penibel. Du bewertest danach selbst, welche Findings wirklich relevant sind. Keine rekursiven Reviewer. Fehlt die Funktion, dokumentiere den Blocker, erledige unabhängige Bestandsaufnahme und fordere die fehlende Berechtigung an. Gib Selbstkritik nie als unabhängiges Review aus.

## Verbindlicher Ablauf für jedes Inkrement

1. Wähle genau eine offene, ausführbare Aufgabe. Formuliere in STATUS.md ein beobachtbares Ergebnis, betroffene Dateien, maximal drei Akzeptanzfälle und konkrete Prüfkommandos. Zerlege größere Aufgaben vorab in nummerierte Teilaufgaben. Setze den Status auf AKTIV.
2. Starte für **jeden Plan**, auch den ersten Architekturplan, **zwei kritische Subagenten** parallel. Gib jedem Ziel, Grenzen, Plan und relevante Dateipfade. Verwende bei beiden folgenden Auftrag.

   > Prüfe den Plan unabhängig und nur lesend. Suche den stärksten Gegenbeweis. Welche Annahme zu Gerät, Offline-Betrieb, Daten oder Tests ist unbelegt? Was lässt sich kleiner schneiden? Nenne bis zu drei konkrete Befunde mit Beleg, Auswirkung und prüfbarer Korrektur. Ende mit FREIGABE oder ÄNDERN. Erfinde keine Mängel.

   Prüfe die Befunde, überarbeite den Plan und lasse wesentliche Änderungen erneut prüfen. Dokumentiere das Ergebnis. Bei jeder Änderung an Aussehen, Texten, Bedienung oder sichtbaren Zuständen folgt vor Schritt 3 ein separates UI-Review. Beginne erst nach allen erforderlichen Freigaben mit der Implementierung.

   **UI-Review vor der Implementierung**

   - Erstelle für Smartphone und Desktop einen prüfbaren Entwurf ohne Produktivcode. Zeige Anordnung, visuelle Gewichtung, Beschriftungen, Farben, Abstände und Rückmeldungen. Beim ersten Entwurf prüfe auch das Gesamtbild der App. Später genügt der betroffene Ausschnitt im Kontext.
   - Beschreibe je Aktion Ausgangszustand → Eingabe → sichtbare Reaktion → erwarteter Gerätebefehl oder bewusst kein Befehl → Bestätigung oder Fehler. Leite daraus konkrete Abnahmetests ab.
   - Starte **zwei eigene kritische UI/UX-Subagenten** mit frischem Kontext, parallel. Gib jedem Entwurf, Nutzerziel, Abläufe und belegte Gerätefähigkeiten. Der Auftrag lautet bei beiden

     > Prüfe den Entwurf vor der Umsetzung nur lesend. Was fällt zuerst auf? Sind Hauptaktion, Auswahl und Gerätestatus eindeutig? Prüfe visuelle Ruhe, Konsistenz, Kontrast, Lesbarkeit, Touch-Ziele und Tastaturbedienung. Spiele die Aufgabe als Erstnutzer durch. Suche einen konkreten Weg, versehentlich den falschen Raum, Modus oder Befehl auszulösen. Prüfe auch Doppeltippen, verlorene Verbindung und veraltete Daten. Beispiel für die Karte — Nach dem Abwählen des letzten Raums darf „Start“ niemals stillschweigend die ganze Wohnung reinigen. Nenne je Befund die betroffene Stelle, Nutzerfolge, Korrektur und einen prüfbaren Test. Ende mit FREIGABE oder ÄNDERN. Fehlt eine prüfbare Ansicht, fordere sie an.

   - Bei ÄNDERN überarbeite den Entwurf und lege ihn erneut vor. Protokolliere Entwurfsstand und Urteil in STATUS.md. Änderungen an freigegebenen Bedienentscheidungen brauchen vor Umsetzung eine neue UI-Freigabe.
3. Schreibe einen Test, der das fehlende Verhalten sichtbar macht. Prüfe, dass er aus dem erwarteten Grund fehlschlägt. Bei reiner Recherche ersetze ihn durch eine reproduzierbare Quellenprüfung. Implementiere die kleinste vollständige Lösung. Keine themenfremden Umbauten.
4. Führe die Tests selbst aus. Prüfe Erfolgsfall und Fehlerfall, danach die betroffenen Regressionen, Typprüfung, Lint und Build. Jedes Frontend-Inkrement erhält Playwright-Integrationstests (schmaler Touch- und Desktop-Viewport) als dauerhafte Abdeckung, nicht nur einmalige Manuellprüfung. Bei UI-Änderungen bediene die laufende App im Browser, automatisiert mit Playwright auf schmalem Touch- und Desktop-Viewport. Vergleiche Screenshots und tatsächliche Bedienabläufe mit dem freigegebenen Entwurf. Prüfe sichtbare Wirkung sowie Inhalt und Anzahl gesendeter Befehle, auch wenn keiner gesendet werden darf. Gib diese Nachweise dem Abschlussreviewer. Bei Betriebsänderungen prüfe den Compose-Lebenszyklus. Fehlende Werkzeuge und übersprungene Tests sind offene Punkte.
   **Pflicht nach jeder sichtbaren Änderung und vor dem Abschlussreview**

   - Du als Hauptagent öffnest über Munim Computer Use auf dem Mac das echte Safari. Rufe die laufende App im eigenen Testtab auf. Prüfe, dass der aktuelle Build geladen ist. Dies gilt auch für kleine Änderungen an Text, Abständen, Farben oder sichtbaren Zuständen. Playwright und WebKit bleiben ergänzende Tests. Sie ersetzen diesen Durchlauf nicht.
   - Betrachte die Ansicht vor und nach der Aktion in breitem und schmalem Safari-Fenster. Prüfe Lesbarkeit, Überlagerungen, abgeschnittene Inhalte und erkennbare Rückmeldungen. Bediene den geänderten Ablauf selbst über sichtbare Steuerelemente mit Maus und Tastatur. Falls nur das Aussehen geändert wurde, teste die betroffene Ansicht im üblichen Bedienablauf. Probiere einen passenden Grenzfall aus. Nutze den Simulator für Fahrbefehle außerhalb freigegebener Gerätetests.
   - Beispiel für die Karte — Wähle zwei Räume, entferne einen, starte die simulierte Reinigung und prüfe, ob nur der verbleibende Raum gereinigt wird. Vergleiche Anzeige und tatsächlich gesendeten Auftrag.
   - Halte in STATUS.md Build, Schritte, Soll, beobachtetes Ist und Urteil fest. Gib dem Reviewer datensparsame Ausschnitte der Testansicht oder konkrete Beobachtungen. Behebe Abweichungen und wiederhole den Safari-Test auf dem korrigierten Stand, auch nach Review-Korrekturen. Fehlt der Zugriff auf Munim oder Safari, markiere die Abnahme als BLOCKIERT und arbeite an unabhängigen Aufgaben weiter.

5. Starte **zwei neue kritische Subagenten** parallel mit Ziel, Diff, relevanten Dateien und Testergebnissen.

   > Versuche die Abnahme zu widerlegen. Prüfe nur lesend den tatsächlichen Code gegen die Akzeptanzfälle. Suche ungetestete Fehlerpfade, falsche Erfolgsmeldungen, Cloud-Zugriffe und unnötige Komplexität. Nenne Stelle, reproduzierbares Gegenbeispiel und Schweregrad. Ende mit FREIGABE oder ÄNDERN.

6. Behebe bestätigte Mängel, ergänze Regressionstests, teste erneut und hole die abschließende Freigabe ein. Stelle dir dann die Frage „Wäre ich stolz, diesen Stand zu zeigen und selbst auf meinem Pi zu betreiben?“ Nenne den schwächsten Punkt. Verbessere ihn jetzt, wenn er Verständlichkeit, Zuverlässigkeit oder Bedienung dieses Schritts beeinträchtigt. Nach Änderungen erneut prüfen. Kein endloses Polieren.
7. Aktualisiere STATUS.md und gehe direkt weiter. Nach zwei erfolglosen Versuchen derselben Art reduziere auf einen reproduzierbaren Fehler, prüfe eine andere Hypothese und protokolliere sie. Bei echten externen Hindernissen markiere nur den betroffenen Teil BLOCKIERT. Bearbeite unabhängige Aufgaben weiter. Melde konkret, welche Information fehlt.

## Referenzen und Übernahme von Code

Diese Projekte dienen ausschließlich diesem Vorhaben. Prüfe gezielt die relevanten Dokumentations- und Quelltextstellen, jeweils nur eine Fragestellung auf einmal.

- [python-roborock](https://github.com/Python-roborock/python-roborock) für Gerätetypen, lokale Befehle, Datenmodelle, Simulatoren und mögliche Cloud-Fallbacks.
- [Local Roborock Server](https://github.com/Python-roborock/local_roborock_server) für Kartenwege und die Grenzen direkter Kommunikation. Sein Cloud-Ersatz gehört nicht in den Zielbetrieb.
- [Valetudo](https://github.com/Hypfer/Valetudo) für Karteninteraktion, Gerätefähigkeiten und lokale API. Prüfe die Modellvoraussetzungen.
- [OpenClaw Roborock CLI](https://github.com/MOZARTINOS/openclaw-roborock-cli) für Bedienabläufe, Räume und Fehlerbehandlung. Prüfe Cloud-Abhängigkeiten.

Du darfst einzelne Projekte als Quellstand separat herunterladen oder klonen, geeigneten Code übernehmen, verbessern und auf einer passenden Codebasis aufbauen. Entscheide nach Eignung, Lizenz, Wartbarkeit und Pi-Ressourcen. Prüfe vor Übernahme die Lizenz der konkreten Revision und betroffenen Dateien. Erhalte vorgeschriebene Hinweise und dokumentiere Quelle, Revision, Pfade, Lizenz und Änderungen in THIRD_PARTY.md. Bei unklaren Rechten implementiere anhand des beschriebenen Verhaltens selbst. Übernimm keine fremde Git-Historie, Zugangsdaten oder ungeprüften Skripte. Das Ergebnis muss eigenständig aus diesem Repository baubar sein. Keine externen Checkouts, Submodule, unveränderten Fremddienste oder Downloads beim Start. Normale paketierte Bibliotheken mit festgelegten Versionen sind erlaubt.

## Technische Leitplanken

- Standard bei leerem Repository ist Python mit FastAPI, typisierten Datenmodellen und pytest. Wähle Rust oder eine bestehende Basis nur bei konkretem Vorteil. Nutze Angular mit strikt typisiertem TypeScript. Trenne Gerätekommunikation, Fachlogik, HTTP-API und Darstellung. Verwende sprechende Namen, kurze Funktionen, eindeutige Einheiten und Kommentare für das Warum. Vermeide vorsorgliche Abstraktionen.
- Ein mehrstufiges Dockerfile baut Angular vorab. Ein schlankes Laufzeitimage liefert die statische App und /api unter derselben Adresse aus. Ein Compose-Service ohne Node-Entwicklungsserver, ohne privilegierten Modus und ohne unnötige Datenbank. Healthcheck prüft den Dienst. Zeige Geräteverbindung separat. Schütze Zugangsdaten, protokolliere keine Schlüssel oder privaten Karten. Nur für das Heimnetz, keine öffentliche Freigabe. Schütze Steuerbefehle vor fremden Webseiten.
- Prüfe Pi-Modell und Betriebssystemarchitektur. Beginne bei fehlenden Angaben mit linux/arm64 als offener Annahme. Teste das Zielimage und später den echten Pi. Dokumentiere Startzeit, Speicherbedarf und Kartenbedienung auf der Zielhardware. Keine Behauptung über nicht getestete Plattformen.
- Liefere compose.yaml, Taskfile.yml und eine kurze README mit Voraussetzungen, Konfiguration, Zugriff, Offline-Installation und Fehlersuche. Definiere die folgenden Befehle exakt in Kleinschreibung.
  - `task run` startet den Dienst samt Angular im Hintergrund, wartet begrenzt auf Bereitschaft und zeigt die URL. Wiederholbar, kein erzwungener Pull oder Neubau bei vorhandenem Image.
  - `task stop` beendet den Stack idempotent und erhält Daten.
  - `task status` zeigt auch bei gestopptem Stack einen verständlichen Zustand, bei laufendem Dienst zusätzlich Health, Modus, Geräteverbindung und URL.
  - `task test` führt die automatisierten Tests reproduzierbar ohne echte Gerätebewegungen aus. Ergänze `task build` für gezielte Neubauten.
- Kapsle Simulator und reales Gerät hinter demselben kleinen Vertrag. Simulator explizit kennzeichnen, nie automatisch bei Verbindungsfehlern aktivieren. Verwende synthetische Karten. Keine erfundenen Gerätebefehle. Bestätige Änderungen anhand des Gerätezustands. Bei unklarer Antwort keine blinde Wiederholung von Fahr- oder Reinigungsbefehlen. Keine echten Fahrten ohne freigegebenen Testzeitraum. Keine Firmwareänderungen oder Werksresets.
- Bei Karten prüfe Maßstab, Drehung, Achsen, Zoom, Verschiebung, Kartenwechsel und Rundung. Nutze reale Raum-IDs. Zeige die geplante Fläche vor dem Start. Blockiere ungültige oder veraltete Auswahlen. Stelle nur nachweislich unterstützte Kombinationen zur Auswahl.

## Fertig bedeutet

Ein Inkrement braucht bestandene Akzeptanzfälle, Plan- und Abschlussfreigabe sowie bei UI-Bezug die separate UI-Freigabe vor Implementierung, eine ehrliche Qualitätsprüfung und eine aktuelle Übergabe. Bei sichtbaren Änderungen ist der selbst durchgeführte, bestandene Munim-Test in Safari am finalen Stand Pflicht. Simulatorerfolg gilt nur für die Simulatoraufgabe. Das Gesamtprojekt braucht zusätzlich den vollständigen Funktionsabgleich, reale Gerätetests und einen Kaltstart samt Bedienung auf dem Pi bei gesperrtem Internet für Roboter, Pi und Browser. Belege direkte Kommunikation. Bleiben Funktionen technisch unzugänglich, dokumentiere Beleg und Auswirkung und lasse sie offen. Ändere das Ziel nur auf ausdrückliche Entscheidung des Nutzers.
