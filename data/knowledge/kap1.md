---
id: forschungsfrage
title: Was, wenn der Staat die Kontrolle verliert?
section: why
paper: E
related: marktanalyse-edps, methodik, fazit
---
> Ein hypothetisches Ausfallszenario, reale Abhängigkeiten und die Frage, wie ein Ausstieg gelingt.
## Das Gedankenexperiment
Eine Landesverwaltung kann plötzlich nicht mehr auf zentrale digitale Dienste zugreifen. Ein Anbieter stellt eine Funktion ein oder erhöht die Lizenzpreise stark. Ein Wechsel wäre theoretisch möglich, scheitert praktisch aber an inkompatiblen Fachanwendungen, Datenformaten und gewachsenen Strukturen. Dieses Szenario ist **hypothetisch**. Die zugrunde liegenden Risiken sind real.
## Eine mögliche Antwort
Digitale Souveränität lässt sich durch offene Standards, Open-Source-Software und eigene technische Kompetenz aufbauen. Schleswig-Holstein setzt diese Idee derzeit um. München entschied sich schon 2003 für eine ähnliche Richtung. Auf den Abschluss der ursprünglichen Migration folgte 2017 die politische Entscheidung zur Rückkehr zu Windows. [[Q10a]] [[Q08b]]
## Forschungsfrage
Welche Faktoren beeinflussen Erfolg oder Misserfolg einer Open-Source-Transformation in der öffentlichen Verwaltung, und welche Handlungsempfehlungen lassen sich aus dem Vergleich von München und Schleswig-Holstein ableiten?
===
---
id: marktanalyse-edps
title: Wie groß ist die Abhängigkeit?
section: why
paper: E, 1.2
related: lock-in, souveraenitaet, sicherheit-daten
---
> Eine Marktanalyse von 2019 und ein Datenschutzverfahren gegen die EU-Kommission belegen strukturelle Risiken, keinen Totalausfall.
## Marktanalyse für das Bundesinnenministerium
Die 2019 erstellte Analyse identifizierte erhebliche Abhängigkeiten der Bundesverwaltung von wenigen Softwareanbietern, insbesondere Microsoft. Weil mehrere Produkte über verschiedene Ebenen der IT-Landschaft verknüpft sind, wird ein Wechsel schwieriger. Lizenzmodelle und Produktentscheidungen können den Handlungsspielraum der Verwaltung beschränken. [[Q01|S. 3]]
## Datenschutz: der Fall EU-Kommission
- **2024:** Der Europäische Datenschutzbeauftragte stellt bei der Nutzung von Microsoft 365 durch die EU-Kommission Verstöße fest, unter anderem bei Zweckbindung und Übermittlung personenbezogener Daten in Drittländer. [[Q02]]
- **Juli 2025:** Nach Korrekturmaßnahmen bestätigt er die Behebung der untersuchten Verstöße. [[Q03]]
Der Fall belegt regulatorische Kontrollprobleme, nicht die Veröffentlichung von Bürgerdaten. Er zeigt, dass Anforderungen auch bei etablierten kommerziellen Produkten aktiv durchgesetzt werden müssen. Die Verantwortung für rechtskonforme Verarbeitung bleibt beim jeweiligen Verantwortlichen. [[Q02]] [[Q03]]
## Worauf es statt der Herkunft ankommt
Für die europäische und regionale Souveränität ist nicht allein entscheidend, woher ein Hersteller kommt. Relevant sind:
- der tatsächliche Betriebsort
- die Zugriffsmöglichkeiten auf Daten
- die vertragliche Kontrolle
- die Abhängigkeit von Unterauftragnehmern
- die Möglichkeit, Software unabhängig weiterzubetreiben
===
---
id: souveraenitaet
title: Digitale Souveränität: selbstbestimmt, nicht autark
section: why
paper: 1.1
related: open-source, marktanalyse-edps, dim-architektur
---
> Souverän ist, wer Abhängigkeiten bewusst eingehen, beherrschen und bei Bedarf auflösen kann.
## Definition
Digitale Souveränität ist die Möglichkeit und Fähigkeit von Menschen und Institutionen, in der digitalen Welt eigenverantwortlich und sicher zu handeln. Die Strategie des IT-Planungsrats von 2021 nennt für die Verwaltung drei Ziele: [[Q04|S. 1, 6]]
- **Wechseln:** echte Wechselmöglichkeiten
- **Gestalten:** eigene Gestaltungskompetenz
- **Einfluss nehmen:** Einfluss auf Anbieter
## Was daraus folgt
Vollständige technologische Autarkie ist nicht gefordert. Ein proprietäres Produkt mit dokumentierten Schnittstellen und realistischen Ausstiegsoptionen kann unter Umständen besser beherrschbar sein als eine offene Anwendung, deren Betrieb nur ein einzelner Dienstleister versteht. {eigen} [[Q04|S. 6]]
===
---
id: lock-in
title: Vendor-Lock-in: warum Wechseln teuer wird
section: why
paper: 1.3
related: marktanalyse-edps, limux-probleme, dim-fachverfahren
---
> Eine Bindung, bei der ein Wechsel mit erheblichem technischem, wirtschaftlichem oder organisatorischem Aufwand verbunden ist.
## Wie die Bindung entsteht
Die Arbeitsdefinition stützt sich auf die Marktanalyse und die föderale Strategie. [[Q01]] [[Q04]] Die Münchner Erfahrungen zeigen, wie angepasste Vorlagen, Makros und Fachanwendungen einen Plattformwechsel erschweren. [[Q06]] [[Q07a]] Solche Barrieren können die Verhandlungsposition der Verwaltung schwächen.
## Was dagegen hilft
Offene Dateiformate und dokumentierte Schnittstellen können die Bindung verringern. Informationen bleiben mit anderen Anwendungen lesbar, verarbeitbar und langfristig verfügbar. Realistisch wird ein Wechsel aber nur, wenn es geeignete alternative Produkte, Supportkapazitäten und Kompetenzen tatsächlich gibt. [[Q04|S. 6–7]]
===
---
id: open-source
title: Was Open Source erlaubt
section: why
paper: 1.4
related: souveraenitaet, sicherheit-daten, grenzen-tco
---
> Nutzen, untersuchen, verändern, weitergeben: Rechte am Code, keine Garantie für Souveränität.
## Vier Freiheiten
Freie und Open-Source-Software gewährt Rechte zur Nutzung, Untersuchung, Veränderung und Weitergabe. Die Free Software Foundation Europe beschreibt sie als vier Freiheiten [[Q28]], die Open Source Initiative konkretisiert die Anforderungen an offene Lizenzen. [[Q29]]
## Was das für Verwaltungen bedeutet
Eine Verwaltung kann grundsätzlich andere Dienstleister mit der Pflege einer Codebasis beauftragen oder sie nach einem Anbieterausstieg weiterführen. Voraussetzung sind Kompetenzen, Ressourcen und technische Machbarkeit. {eigen}
## Volkswirtschaftlicher Blick
Die 2021 veröffentlichte Studie für die EU-Kommission ordnet Open Source in ihrer Ergebnisübersicht als öffentliches Gut ein. [[Q05]] Eine garantierte Ersparnis für eine einzelne Verwaltung folgt daraus nicht. Ob sie wirtschaftlich profitiert, hängt von Beschaffung, Migration und Betrieb ab. {eigen} [[Q13]]
===
---
id: sicherheit-daten
title: Sicherheit und Datenhoheit: was offen ist und was nicht
section: why
paper: 1.5
related: open-source, marktanalyse-edps, sh-vorfaelle
---
> Offener Code ist prüfbar. Geprüft ist er damit noch nicht.
## Prüfbar heißt nicht geprüft
Offene Lizenzen ermöglichen die Untersuchung des Quellcodes. [[Q28]] Ob eine Anwendung tatsächlich geprüft oder frei von Schwachstellen ist, sagt das nicht. Ein Gegenbeispiel ist die 2021 bekannt gewordene kritische Lücke CVE-2021-44228 in der quelloffenen Bibliothek Apache Log4j. [[Q30]] Eine generelle Sicherheitsrangfolge zwischen proprietärer und offener Software lässt sich daraus nicht ableiten. Entscheidend sind Sicherheitsprüfungen, Wartung und der Umgang mit Schwachstellen.
## Code ist nicht Infrastruktur
Lizenzrechte betreffen den Code, nicht automatisch die Kontrolle über den Betrieb. Die föderale Strategie berücksichtigt deshalb auch den Betrieb in öffentlichen Rechenzentren und die Durchsetzung von Datenschutz- und Sicherheitsanforderungen. [[Q04|S. 6]]
## Gesellschaftlicher Nutzen
Kontrollierbarer Betrieb und nachnutzbare Lösungen können zur Kontinuität öffentlicher Leistungen beitragen. Ob ein Nutzen entsteht, ist im Einzelfall zu prüfen. {eigen}
===
---
id: grenzen-tco
title: Grenzen: Open Source kostet auch
section: challenges
paper: 1.6
related: dim-wirtschaftlichkeit, sh-kosten, open-source
---
> Lizenzkosten sind nicht Gesamtkosten. Ein Softwarewechsel ist kein Selbstzweck.
## Eigene Aufwände
Schleswig-Holstein dokumentiert Ausgaben unter anderem für Beratung, Lizenzen, Schulungen und Migration. Der zusätzliche Arbeitsaufwand in den Ressorts war nicht vollständig erfassbar. [[Q13|S. 1–3]] München zeigt, dass spezialisierte Anwendungen und die Pflege einer eigenen Plattform Herausforderungen sein können. [[Q06]] Fehlen alternative Support- oder Entwicklungsressourcen, können auch mit offener Software neue Abhängigkeiten entstehen.
## Total Cost of Ownership (TCO)
Eine sachgerechte Betrachtung umfasst die Gesamtkosten über den Lebenszyklus: einmalige und laufende Aufwendungen sowie den Aufwand einer alternativ nötigen Modernisierung proprietärer Systeme. Maßstab ist, ob der Wechsel die tatsächliche Handlungsfähigkeit der Verwaltung verbessert. [[Q04]]
## Zwischenstand
Open Source schafft rechtliche und technische Möglichkeiten. Ob daraus nutzbare digitale Souveränität entsteht, entscheidet sich in der konkreten Organisation und Umsetzung.
