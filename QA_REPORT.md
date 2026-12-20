# QA-Report

**Nachtrag 20. Dezember 2026, Terminal-Design (v3.1.0):** Neues Erscheinungsbild im Linux-Terminal-Stil (Tango-Farben, JetBrains Mono für Überschriften und Kennzahlen, Statusleiste als Navigation, neue Startseite). Inhalte unverändert. Erneut geprüft: `npm run validate` 79 von 79, `npm test` 28 von 28 (Chrome 158.0.8127.88, headless), alle zehn Layoutgrößen ohne Befund. Der vorherige Stand liegt unter `digitale-souveraenitaet-backup/`.

Stand: 17. Dezember 2026. Geprüft wurde die fertige Datei `standalone/index.html` (625 KB), nicht der Entwicklungsserver.

## Ergebnis

| Prüfung | Ergebnis |
|---|---|
| Fachliche Prüfung (`npm run validate`) | 79 von 79 bestanden |
| Browser-Abnahme (`npm test`) | 28 von 28 bestanden |
| Browser | Chrome for Testing 158.0.8127.107, Linux, headless |
| Aufruf | über `file://`, Netzwerk deaktiviert, Datei allein und umbenannt in einem Ordner mit Leerzeichen und Umlaut |
| HTTP(S)-Anfragen im gesamten Lauf | 0 |
| JavaScript- oder CSP-Fehler | 0 |
| Neubau aus dem ZIP (`npm ci`, `npm run build`) | identische HTML-Datei |

## Layout

52 Zustände je Auflösung, dazu sieben Präsentationsansichten und sechs Dialog- und Listenansichten:

1920×1080, 1440×900, 1366×768, 1280×720, 1366×633 und 1280×600 (Laptop mit Browserleisten), 768×1024, 390×844, 360×780, 960×540 (entspricht 200 % Zoom bei Full HD).

Automatisch gesucht wird nach Elementen außerhalb ihres Rahmens, verletzten Innenabständen, überlappenden Texten, Umbrüchen mitten im Wort, Kabeln durch Texte, losen Kabelenden und nötigem Scrollen. Auf den Desktop-Größen muss kein Hauptbereich scrollen. Am Smartphone stapeln sich die Inhalte, dort ist Scrollen vorgesehen.

Zusätzlich wurden die Bildbögen aller Zustände bei 1280×720 und 1366×768 angesehen, einzelne Zustände bei 1440×900, 1920×1080 und 390×844 sowie der komplette Rundgang in Echtzeit (30 Bilder im Abstand von 5 Sekunden).

### Gefunden und behoben

| Befund | Behebung |
|---|---|
| Kacheln der SH-Zeitachse ragten bei 1366×768 aus der Fläche | Inhalt gekürzt, Status als Legende |
| Merksätze der Waage wurden vom Kabel durchkreuzt (nur beim Ansehen aufgefallen) | Aufhängung nach außen, Prüfung ergänzt |
| Endpunkt der SH-Zeitachse hing bei reduzierter Bewegung an alter Stelle (nur beim Ansehen aufgefallen) | Übergänge dort ganz abgeschaltet, Prüfung ergänzt |
| Belege klebten bei 1280×720 am Rand der Detailfläche | Texte gekürzt, Innenabstand wird geprüft |
| Texte liefen bei 1366×633 und 1280×600 über | eigene Abstufung für niedrige Fenster |
| Navigation zu breit unter 1200 px | nur der aktive Bereich trägt Text |
| Sprung zu einer Quelle landete am Seitenanfang | Reihenfolge korrigiert |
| Beträge brachen zwischen Zahl und Einheit um | geschützte Leerzeichen |

Die Prüfungen wurden mit absichtlich eingebauten Fehlern gegengetestet (falsche Zahl, gelöschte Quelle, fehlende Zuordnung, Kabel durch Text). Alle wurden gemeldet.

## Wissenschaftliche Prüfung

- 58 Quellen und 67 Links, Register byte-identisch in HTML, Download und `standalone/sources.json`, keine Trackingparameter.
- Jede Quelle kommt in mindestens einem Inhalt vor.
- Alle 39 Sektionen und 16 Tabellen des Papers sind zugeordnet. Jede Quellen-ID, die das Paper in einem Abschnitt nennt, steht auch im zugehörigen Thema.
- 42 Vertiefungen mit zusammen rund 6.000 Wörtern. Auf der Oberfläche stehen je Zustand 16 bis 40 Wörter erklärender Text.
- Jede Zahl aus Vertiefungen und Faktenregister kommt auch im Paper vor. Ausnahme: 10 % „übrige“ in der Befragung, als rechnerischer Rest gekennzeichnet.
- Die Präzisionsregeln aus Abschnitt 7.2 des Auftrags sind als Regressionstests hinterlegt, soweit sie sich automatisch prüfen lassen.

## Nicht geprüft

- **Firefox, Safari, Edge:** In der Testumgebung stand nur Chrome bereit. Der Code nutzt Standardfunktionen aktueller Versionen. Vor dem Vortrag bitte einmal im verwendeten Browser öffnen.
- **Beamer und Presenter:** nicht an echter Hardware getestet, nur die Tastencodes Bild auf/ab und Pfeile.
- **Nutzertest:** nicht durchgeführt. Die Verständlichkeit wurde heuristisch beurteilt, nicht empirisch.
- **Links zu Originalquellen:** nicht live geprüft, entsprechend dem Hinweis im Register.
- **Pager:** lag nicht vor. Reihenfolge und Begriffe sollten abgeglichen werden, sobald er fertig ist.

## Didaktische Abnahme (heuristisch)

1. **Erstnutzer:** Der Rundgang zeigt Problem, Projekte, Abwägungen, Ergebnisse und Vorgehen in 2:34 Minuten ohne Eingriff.
2. **Vortrag ab den Projekten:** Die Route im Spickzettel braucht 17 Handlungen, davon vier zum Blättern. Kein Scrollen.
3. **Wissenschaftlich Interessierte:** TCO, Befragung, acht Vergleichsdimensionen, Gates und Originalquellen sind über „Vertiefen“, die Themensuche oder das Register erreichbar.

## Bewusste Entscheidungen

- **Kabel als Leitmotiv:** vom Knoten auf Panel 01 bis zum Kreislauf auf Panel 05. Umstecken macht Abhängigkeit und Wechsel sichtbar.
- **V1-Charakter:** dunkler Grund, große Fraunces-Überschriften, nummerierte farbige Panels, heller Start-Button. Fließtext in Instrument Sans, weil die Schrift schmale Schnitte für lange deutsche Begriffe hat.
- **Neuer Oberflächencode:** Aus den früheren App-Versionen wurde nichts übernommen, die Pakete lagen nicht bei.
- **Vertiefungen als Textdateien** statt im Code, damit ihr sie ohne React ändern könnt.

## Abweichungen vom Auftrag

- Kontext erscheint per Klick statt per Hover. So funktioniert er auch am Beamer, per Tastatur und auf dem Smartphone.
- Auf der Umsteck-Ansicht steht „Telefonie“ statt „Weitere Dienste“. Web, Kollaboration und Identitätsmanagement nennt der Begleittext, alle sechs Säulen stehen in der Vertiefung.
- Einige Zustände liegen mit bis zu 40 Wörtern knapp über dem Zielwert von 35, weil Bezugsgröße und Status sichtbar bleiben.
- Nicht umgesetzt (Kann-Punkte): helle Variante, Druckansicht, Link zum Pager.

## Fachliche Hinweise

- „Darunter US-Konzerne wie Microsoft“ folgt dem Auftrag. Das Paper belegt die Abhängigkeit von Microsoft und die Übermittlung in Drittländer, nennt die USA aber nicht ausdrücklich. Die Oberfläche ergänzt deshalb, dass Herkunft allein nichts über Sicherheit aussagt.
- Das Organigramm für Schleswig-Holstein vereinfacht. CIO, Zentrales IT-Management und Staatskanzlei stehen gemeinsam unter „Zentrale Steuerung“, weil das Paper ihre genaue Zuordnung nicht beschreibt.
