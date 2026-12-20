# Digitale Souveränität: LiMux und Schleswig-Holstein

Interaktive Management Summary zum Studienprojekt Digitalisierung, Wirtschaftsinformatik, Hochschule München.
Recherchestand 17. Dezember 2026. Wissenschaftlicher Snapshot, kein Live-Dashboard.

## Starten

`standalone/index.html` doppelt anklicken. Mehr braucht es nicht: kein Server, kein Internet, keine weiteren Dateien.
Die Datei darf umbenannt, verschoben oder per USB-Stick weitergegeben werden. `standalone/sources.json` liegt nur als separate Kopie des Quellenregisters bei.

Internet brauchen nur die Links zu Originalquellen. Sie öffnen sich ausschließlich nach einem Klick in einem neuen Tab.

## Bedienung

| Modus | Start | Steuerung |
|---|---|---|
| Frei erkunden | Panel auf der Startseite | Schaubilder direkt anklicken, „Vertiefen“ für den Hintergrund, Kurzbelege für die Quelle |
| Rundgang | „Rundgang starten“ | läuft 2:34 Minuten von selbst; Pause, Vor, Zurück, Beenden oben rechts; jede eigene Auswahl hält ihn an |
| Präsentation | „Präsentation“ (ab Warum) oder „ab Projekte“ | Pfeiltasten, Bild auf/ab, Leertaste oder Presenter wechseln den Hauptbereich; Direktwahl oben; Esc beendet |

Nichts läuft in der Präsentation von selbst. Regler behalten ihre eigenen Pfeiltasten, Bild auf/ab blättert auch dann.
Einen Ablauf für den Vortrag enthält `PRESENTATION_CHEATSHEET.md`.

### Direkte Links

Jeder Zustand steht in der Adresse, zum Beispiel:

- `index.html#/projects?case=sh&station=2025`
- `index.html#/challenges?tab=tradeoffs&dim=wahl`
- `index.html#/way-forward?tab=blueprint&phase=transform`
- `index.html#/present?section=projects`
- `index.html#/sources?id=Q45`

Unbekannte Werte fallen auf eine gültige Ansicht zurück. Links aus den ersten beiden App-Versionen werden nicht weitergeleitet.

## Veröffentlichen

`standalone/index.html` auf beliebigen statischen Webspace legen (z. B. GitHub Pages). Nur den Ordner `standalone/` veröffentlichen, nie das ganze Projekt: `docs/` enthält den Text des Papers.

## Entwickeln

Voraussetzung: Node.js ab Version 22.

```bash
npm ci
npm run dev        # Entwicklungsserver
npm run build      # Typprüfung, Bundle, standalone/index.html
npm run validate   # fachliche Prüfung
npm test           # fachliche Prüfung und Browser-Abnahme über file://
```

`npm test` braucht Chrome oder Chromium. Pfad bei Bedarf setzen: `CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" npm test`

Hilfen für die Sichtprüfung:

```bash
npx tsx scripts/layout-check.ts 1366x768 390x844      # Layoutprüfung aller Zustände
npx tsx scripts/sheets.ts <ordner> 1280x720 3         # Bildbögen aller Zustände
npx tsx scripts/shoot.ts <ordner> 1440x900 name='#/why'
```

## Inhalte pflegen

| Was | Wo |
|---|---|
| Quellen | `data/sources.json`, einzige redaktionelle Stelle |
| Zahlen | `src/content/facts.ts`, mit Bezugsgröße, Datum, Status und Beleg |
| Texte der Oberfläche | `src/content/surface.ts` |
| Vertiefungen | `data/knowledge/*.md` |
| Zuordnung zum Paper | `data/coverage.json` |
| Ablauf des Rundgangs | `src/app/tour.ts` |

Vertiefungen nutzen ein kleines Markdown: `## Überschrift`, Absätze, `- Listen`, Tabellen, `**fett**`, Belege als `[[Q10|S. 25]]` und `{eigen}` für eigene Ableitungen.

Nach jeder Änderung `npm run validate` ausführen. Die Prüfung meldet fehlende Quellen, offene Verweise, nicht abgedeckte Abschnitte und jede Zahl, die nicht im Paper steht.

## Aufbau

```
data/            Quellenregister, Vertiefungen, Zuordnung zum Paper
src/content/     Datenkern ohne Oberfläche: Fakten, Aussagen, Parser, Quellen
src/app/         Zustand, Hash-Routing, Rundgang, Tastatur
src/views/       fünf Hauptansichten, Start, Key Takeaways, Themen, Quellen, Methodik
src/components/  Kabelgrafik, Mengenbild, Dialoge, Bedienelemente
scripts/         Standalone-Build, fachliche Prüfung, Screenshots
tests/           Browser-Abnahme und Layoutprüfung
docs/            Text des Papers für die automatische Prüfung (nicht veröffentlichen)
```

Rundgang und Präsentation steuern dieselben Ansichten wie das freie Erkunden. Es gibt keine zweiten Diagramme und keine doppelten Zahlen.
