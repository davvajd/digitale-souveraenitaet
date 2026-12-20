---
id: prinzipien
title: Die sechs Erfolgsprinzipien
section: way-forward
paper: 5, 5.1
related: blueprint, rueckbindung, vergleich
---
> Maßstab ist die dauerhafte Handlungsfähigkeit der Verwaltung, nicht die maximale Open-Source-Quote.
## Dos und Don’ts
| Prinzip | Umsetzen | Vermeiden | Grundlage |
|---|---|---|---|
| Strategic Commitment | Politischen Auftrag, Finanzierung und langfristige Ziele absichern; Kritik an der Umsetzung vom Ziel unterscheiden | Strategie an einzelne Personen binden; operative Probleme ignorieren | [[Q06]] [[Q22]] [[Q36]] [[Q37]] [[Q38]] |
| Effective Governance | Klare Zuständigkeiten, Entscheidungsrechte, Ressourcen und Eskalationswege festlegen | Verantwortung ohne Befugnisse übertragen; zusätzliche Silos schaffen | [[Q39]] [[Q40]] [[Q41]] [[Q42]] [[Q26]] |
| Operational Continuity | Arbeitsfähigkeit, Fachverfahren, Datenschutz und Sicherheit durch Tests, Abnahmen und Rückfalloptionen absichern | Umstellen, obwohl kritische Prozesse nicht funktionieren; Kontrollen überspringen | [[Q07a]] [[Q21]] [[Q45]] |
| People First | Beschäftigte früh einbinden, kontinuierlich schulen, unterstützen und Feedback umsetzen | Migration als reines IT-Projekt behandeln; Gewöhnung mit Zustimmung verwechseln | [[Q07a]] [[Q33]] [[Q34]] [[Q35]] [[Q49]] |
| Economic Transparency | Lebenszykluskosten und strategischen Nutzwert getrennt bewerten; Plan und Ist verfolgen | Lizenzersparnis als Nettoersparnis ausgeben; interne Aufwände ausblenden | [[Q13]] [[Q50]] [[Q52]] |
| Sovereignty by Design | Austauschbare Komponenten, offene Standards, Exit-Fähigkeit und gemeinsame Softwarepflege etablieren | Eine Herstellerabhängigkeit durch eine neue ersetzen; Sonderlösungen ohne Pflegekonzept | [[Q04]] [[Q06]] [[Q44]] [[Q53]] [[Q54]] [[Q55]] |
Eigene Synthese aus den Fallstudien und der Literatur, keine empirisch geprüfte Rangfolge. {eigen}
## Drei Funktionen
| Kategorie | Schwerpunkt | Funktion |
|---|---|---|
| Critical Requirements | Politischer Auftrag, Finanzierung, Governance, Arbeitsfähigkeit, Informationssicherheit | Unverzichtbare Voraussetzungen für eine Freigabe |
| Success Drivers | Change-Management, kontrollierte Migration, Wirtschaftlichkeitskontrolle | Voraussetzungen für eine wirksame Umsetzung |
| Sustainability Drivers | Plattformunabhängigkeit, Exit-Fähigkeit, Kooperation, Nachnutzung | Sichern den langfristigen strategischen Nutzen |
Die Kategorien sind weder Reihenfolge noch Gewichtung. Auch Exit-Fähigkeit kann früh eine zwingende Vorgabe sein.
===
---
id: blueprint
title: Digital Sovereignty Blueprint: so ist das Modell aufgebaut
section: way-forward
paper: 6, 6.1
related: phase-assess, phase-design, phase-validate, phase-transform, phase-sustain, gates
---
> Fünf Phasen, vier Gates und ein wiederkehrender Review. Ein Modellvorschlag, keine validierte Methode.
## Idee
Das risikoorientierte Vorgehensmodell übersetzt die sechs Prinzipien in fünf Phasen. Angelehnt an Coopers Stage-Gate-Ansatz aus der Produktentwicklung werden Übergänge über konkrete Ergebnisse und Freigabekriterien gesteuert. [[Q60]]
## Mandat vor dem Start
Vor der Bestandsaufnahme braucht es ein initiales Mandat, eine verantwortliche Person und Ressourcen für die Analyse. Das Mandat verpflichtet noch nicht zur Migration. Es ermöglicht eine ergebnisoffene Prüfung.
## Keine Einbahnstraße
Phasen können sich für Teilprojekte wiederholen oder überlappen. Die Freigabe einer Migrationswelle bleibt an ihre Kriterien gebunden. Rollen sind beispielhaft und an die jeweilige Verwaltung anzupassen.
===
---
id: phase-assess
title: 1 ASSESS: Ausgangslage verstehen
section: way-forward
paper: 6.1-ASSESS
related: blueprint, phase-design, dim-fachverfahren
---
> Was haben wir? Wovon hängen wir ab?
| Handlungsfeld | Konkretisierung |
|---|---|
| Maßnahmen | IT-Landschaft, Fachverfahren, Geschäftsprozesse, Schnittstellen und Herstellerabhängigkeiten inventarisieren. Kritikalität, bestehende Kosten, Servicequalität und Stakeholder erfassen. |
| Chancen | Modernisierungspotenziale, belastbare Ausgangswerte, frühzeitige Beteiligung |
| Risiken | Unbekannte Abhängigkeiten, verdeckte Personal- und Betriebskosten, unterschätzte Komplexität |
| Verantwortung | IT-Steuerung und Fachbereiche |
| Ergebnis | Inventar, Prozess- und Abhängigkeitsanalyse, Risikoregister, Ausgangswerte |
| Gate 1 | Sind die kritischen Abhängigkeiten, Prozesse und Risiken ausreichend bekannt? |
===
---
id: phase-design
title: 2 DESIGN: Strategie und Zielarchitektur entwickeln
section: way-forward
paper: 6.1-DESIGN
related: blueprint, phase-assess, phase-validate, dim-governance
---
> Was ist unser Ziel, und wer trägt es?
| Handlungsfeld | Konkretisierung |
|---|---|
| Maßnahmen | Politischen Auftrag und Finanzierung sichern. Governance, Entscheidungsrechte und Eskalationswege festlegen. Offene Standards, etablierte Alternativen, Exit-Fähigkeit, TCO-Szenarien, Migrations- und Change-Plan entwickeln. |
| Chancen | Planungssicherheit, schnellere Entscheidungen, bessere Wechselmöglichkeiten |
| Risiken | Politischer Kurswechsel, Ressourcendefizite, neue Lock-ins, unrealistische Einsparversprechen |
| Verantwortung | Verwaltungsleitung, CIO und Programmmanagement |
| Ergebnis | Strategie, Zielarchitektur, Business Case, Roadmap, messbare Abnahmekriterien |
| Gate 2 | Ist die Strategie politisch, finanziell, technisch und organisatorisch tragfähig? |
===
---
id: phase-validate
title: 3 VALIDATE: unter realen Bedingungen erproben
section: way-forward
paper: 6.1-VALIDATE
related: blueprint, phase-design, phase-transform, dim-migration
---
> Funktioniert es wirklich?
| Handlungsfeld | Konkretisierung |
|---|---|
| Maßnahmen | Repräsentative Pilotgruppen und vollständige Arbeitsabläufe testen, Beschäftigte schulen. Fachverfahren, Datenintegrität, Berechtigungen, Datenschutz, Sicherheit, Support und Wiederherstellung prüfen. Ergebnisse mit Ausgangswerten vergleichen. |
| Chancen | Frühes Feedback, Kompatibilitätsprobleme erkennen, Kompetenzen aufbauen |
| Risiken | Unrealistische Pilotumgebung, übersehene Fachverfahren, Produktivitätseinbußen, Datenverlust oder Fehlzuordnungen |
| Verantwortung | Projektleitung, Fachbereiche, Betrieb und Informationssicherheit |
| Ergebnis | Pilotnachweise, dokumentierte Einschränkungen, aktualisierter Migrationsplan |
| Gate 3 | Sind Arbeitsfähigkeit, Sicherheit, Support und Wiederherstellbarkeit nachgewiesen? |
===
---
id: phase-transform
title: 4 TRANSFORM: kontrolliert migrieren
section: way-forward
paper: 6.1-TRANSFORM
related: blueprint, phase-validate, phase-sustain, sh-vorfaelle
---
> Wie wechseln wir sicher?
| Handlungsfeld | Konkretisierung |
|---|---|
| Maßnahmen | In Wellen entlang technischer Abhängigkeiten migrieren. Verbindliche Qualitätskontrollen, Daten- und Berechtigungsprüfungen, Support und Schulungen sicherstellen. Kosten, Servicequalität und Kapazitäten verfolgen. Ausnahmen begründen, befristen und überprüfen. |
| Chancen | Begrenzte Fehlerauswirkungen, schnelleres Lernen, bedarfsgerechte Anpassungen |
| Risiken | Kumulierte Migrationsprobleme, Ausfälle, menschliche Fehler, Überlastung, dauerhafter Parallelbetrieb |
| Verantwortung | Programmmanagement, IT-Dienstleister und Fachverantwortliche |
| Ergebnis | Abgenommene Organisationseinheiten und dokumentierte Restprobleme |
| Gate 4 | Erfüllt die Welle alle verbindlichen Abnahmekriterien? Bei Abweichung keine nächste Welle ohne erneute Freigabe. |
===
---
id: phase-sustain
title: 5 SUSTAIN: Souveränität dauerhaft sichern
section: way-forward
paper: 6.1-SUSTAIN
related: blueprint, phase-assess, dim-kooperation
---
> Bleiben wir handlungsfähig?
| Handlungsfeld | Konkretisierung |
|---|---|
| Maßnahmen | Betriebs- und Pflegeverantwortung verstetigen. Mit anderen Verwaltungen und Communities kooperieren, eigene Verbesserungen nach Möglichkeit upstream einbringen. Datenexport und Anbieterwechsel testen, Kosten und Akzeptanz evaluieren, Strategie regelmäßig überprüfen. |
| Chancen | Skaleneffekte, gemeinsame Wartung, dauerhaft nutzbare Wechselmöglichkeiten |
| Risiken | Fehlende Wartungsressourcen, fragmentierte Sonderlösungen, schleichender Lock-in, Strategieverlust |
| Verantwortung | IT-Governance, Betriebsorganisation und gegebenenfalls OSPO |
| Ergebnis | Dauerhaft betreibbare und möglichst austauschbare IT-Landschaft |
| Review | Wird die digitale Souveränität tatsächlich erreicht und erhalten? Bei Defiziten erneute Analyse und Anpassung. |
===
---
id: gates
title: Gates: wer entscheidet was?
section: way-forward
paper: 6.2
related: blueprint, phase-validate, phase-transform, erfolgsmessung
widget: gate
---
> Ein ungelöstes kritisches Risiko darf nicht durch andere Vorteile ausgeglichen werden.
## Entscheidungslogik
Die Verwaltungsleitung oder die mandatierte Programmsteuerung entscheidet auf Grundlage fachlicher, technischer und sicherheitsbezogener Nachweise. Nicht jedes Problem rechtfertigt einen Abbruch.
| Entscheidung | Konsequenz |
|---|---|
| GO | Kriterien erfüllt: nächste Phase oder Welle freigeben |
| ADAPT | Behebbare Defizite: Maßnahmen anpassen, erneut prüfen, erst danach freigeben |
| HOLD | Kritische Voraussetzungen fehlen: Migration aussetzen, Ressourcen oder Voraussetzungen nachbessern |
| ROLLBACK / EXIT | Risiken nicht vertretbar: auf getesteten vorherigen Zustand zurückfallen, sofern anwendbar, oder alternative Lösung wählen |
===
---
id: erfolgsmessung
title: Woran man Erfolg misst
section: way-forward
paper: 6.3
related: erfolgsebenen, gates, dim-change
---
> Sicherheit und Datenschutz sind Ausschlusskriterien, keine Punkte in einer Gesamtnote.
## Vor dem Piloten festlegen
Für jeden relevanten Indikator braucht es Ausgangswert, Zielwert, verbindlichen Grenzwert, Messintervall und eine verantwortliche Person.
| Ebene | Mögliche Indikatoren |
|---|---|
| Migrationserfolg | Migrationsfortschritt, Anteil fachlich abgenommener Prozesse und Systeme, Fehlerquote, erfolgreich getestete Wiederherstellung |
| Organisatorischer Erfolg | Mitarbeiterakzeptanz, Prozessbearbeitungszeit, Systemverfügbarkeit, Supportfälle und Lösungszeiten, Arbeitsfähigkeit kritischer Prozesse |
| Strategischer Erfolg | Lebenszykluskosten gegenüber dem Alternativszenario, nachgewiesene Austauschbarkeit, Datenportabilität, eigene Kompetenzen, tatsächliche Nachnutzung, alternative Dienstleister und vertraglich abgesicherte Wechselrechte [[Q04]] |
===
---
id: rueckbindung
title: Von der Beobachtung zur Empfehlung
section: way-forward
paper: 6.4
related: prinzipien, blueprint, methodik
---
> Jede Empfehlung geht auf eine dokumentierte Beobachtung zurück. Ihre Wirksamkeit ist damit nicht bewiesen.
| Beobachtung | Konsequenz im Blueprint | Beleg |
|---|---|---|
| Politische Kehrtwende bei LiMux | Strategic Commitment, politischer Auftrag und regelmäßiger Review | [[Q06]] [[Q08b]] |
| Defizite der Münchner IT-Organisation | Effective Governance, Mandate und Entscheidungsrechte in Phase 2 | [[Q39]] |
| 790 betroffene E-Mail-Konten in Schleswig-Holstein | Verbindliche Quality Gates, Kontrollen und erprobte Rückfalloptionen in Phase 3 und 4 | [[Q45]] [[Q46]] |
| Fortbestehende Fachverfahrensabhängigkeiten | Prozessbasierte Inventarisierung, Pilotierung und begründete Ausnahmen | [[Q07a]] [[Q21]] [[Q15]] |
| 49 % positive, 41 % negative Bewertungen | Kontinuierliches Change-Management, getrennte Akzeptanzmessung | [[Q33]] [[Q34]] [[Q35]] |
| Nicht vollständig erfasster interner Aufwand | TCO-Baseline, Alternativszenarien, laufende Kostenkontrolle | [[Q13]] |
| Plattformunabhängigkeit als Ziel | Sovereignty by Design, regelmäßige Prüfung der Exit-Fähigkeit | [[Q44]] [[Q48]] |
| WollMux und OpenCoDE | Gemeinsame Pflege, Kooperation und Nachnutzung im Regelbetrieb | [[Q06]] [[Q17]] [[Q53]] [[Q54]] [[Q55]] |
## Methodische Einordnung
Der Blueprint ist ein konzeptionelles Referenzmodell aus zwei unterschiedlich gelagerten Fällen und ergänzender Literatur. Phasen, Kategorien, Gates und Kennzahlen sind Vorschläge dieser Arbeit. Weder Reihenfolge noch Wirksamkeit sind empirisch validiert. Dafür bräuchte es die Anwendung in weiteren Verwaltungen und einen Vergleich der Ergebnisse. {eigen}
===
---
id: fazit
title: Fazit: Souveränität ist mehr als ein Betriebssystem
section: takeaways
paper: F
related: erfolgsebenen, prinzipien, methodik
---
> Eine abgeschlossene Softwaremigration ist noch keine erfolgreiche Transformation.
## Antwort auf die Forschungsfrage
Erfolg und Misserfolg hängen nicht allein von der Technik ab. Politische, organisatorische und technische Faktoren trugen in München zur Abkehr bei, ihre relative Bedeutung bleibt offen. Schleswig-Holstein begegnet ähnlichen Herausforderungen mit stärkerer institutioneller Verankerung, plattformunabhängiger Zielarchitektur und einem verwaltungsübergreifenden Ökosystem. Technische Zwischenfälle, gemischte Bewertungen und offene Kostenfragen zeigen, dass auch diese Transformation anspruchsvoll ist.
## Zentrale Erkenntnis
Technischer Migrationserfolg, organisatorischer Erfolg und langfristiger strategischer Erfolg sind zu unterscheiden. Im Mittelpunkt steht nicht die möglichst vollständige Ablösung proprietärer Software, sondern die dauerhafte Handlungs- und Entscheidungsfähigkeit.
## Grenzen
Beide Fälle unterscheiden sich in Verwaltungsebene, Technik und Beobachtungszeitraum. Langfristiger Erfolg und Gesamtwirtschaftlichkeit Schleswig-Holsteins bleiben offen. Das Vorgehensmodell muss noch empirisch geprüft werden.
## Schlusssatz
Digitale Souveränität bedeutet nicht, auf niemanden angewiesen zu sein. Sie bedeutet, selbst entscheiden zu können, von wem man abhängig ist – und diese Entscheidung bei Bedarf mit vertretbarem Aufwand ändern zu können.
===
---
id: methodik
title: Methodik und Grenzen
section: method
paper: E, 4, F
related: forschungsfrage, vergleich, rueckbindung
---
> Explorative, dokumentenbasierte Fallstudie. Plausible Erfolgsbedingungen, keine Kausalitätsprüfung.
## Vorgehen
Verglichen werden zwei Fälle mit ähnlichem strategischem Ziel und unterschiedlichem Verlauf. Die gezielte, nicht systematische Recherche umfasst Fachliteratur, Behördenveröffentlichungen, parlamentarische Unterlagen, technische Dokumentation und ergänzende Medienberichte. Bei widersprüchlichen Angaben betrachten wir Bezugsgröße, Zeitpunkt und Herkunft getrennt.
## Acht Untersuchungsdimensionen
Politik, Governance, Migrationsstrategie, Architektur, Fachverfahren, Change-Management, Wirtschaftlichkeit, Kooperation und Verstetigung.
## Was die Arbeit nicht leisten kann
- **Keine Kausalität:** Aus zwei Fällen folgt keine Rangfolge der Erfolgsfaktoren und keine allgemeingültige Gewichtung.
- **Begrenzte Vergleichbarkeit:** Verwaltungsebene, Größe, Zeit und rechtlicher Rahmen unterscheiden sich. Für Schleswig-Holstein gibt es nur Zwischenstände.
- **Akteursquellen:** Viele Angaben stammen von Projektbeteiligten. Wir werten sie nicht als unabhängige Wirkungsevaluation.
- **Fehlende Primärdokumente:** Die Unilog-Originalstudie, die vollständige Beschäftigtenbefragung, Teile der Münchner IT-Untersuchung und vergleichbare Langzeitdaten lagen nicht vollständig vor. Die OpenCoDE-Repositories wurden nicht im Detail untersucht.
- **Offene Anfrage:** Das OSPO wurde am 16. Dezember 2026 schriftlich angefragt. Bis zum Recherchestand lag keine Antwort vor.
- **Konzeptionelles Modell:** Der Blueprint ist aus den Fällen abgeleitet und nicht empirisch validiert.
## Umgang mit Quellen
Jeder Befund trägt eine stabile Quellen-ID. Kurzbelege orientieren sich an APA 7. Der Recherchestand ist der 17. Dezember 2026; die Erreichbarkeit der Links wurde danach nicht erneut geprüft.
