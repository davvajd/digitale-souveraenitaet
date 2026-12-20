WISSENSCHAFTLICHES HINTERGRUNDPAPER / ENDFASSUNG

Digitale Souveränität – Wie gelingt der Ausstieg aus der Abhängigkeit?

Eine vergleichende Fallstudie des Münchner LiMux-Projekts und der Open-Source-Transformation Schleswig-Holsteins

Hochschule München · Wirtschaftsinformatik · Studienprojekt Digitalisierung  
Recherchestand: 17. Dezember 2026

# Inhaltsverzeichnis

Einleitung – Was, wenn der Staat die Kontrolle verliert? 2

1\. Digitale Souveränität – Warum überhaupt wechseln? 3

2\. LiMux – Der Münchner Pionier 5

3\. Schleswig-Holstein – Der zweite Anlauf 7

4\. Zwei Projekte, eine Vision – Was macht den Unterschied? 10

5\. Lessons Learned – Die sechs Erfolgsprinzipien 17

6\. Digital Sovereignty Blueprint – Der Weg zur digital souveränen Verwaltung 18

Fazit – Souveränität ist mehr als ein Betriebssystem 22

Literaturverzeichnis 23

# Einleitung – Was, wenn der Staat die Kontrolle verliert?

Stellen wir uns vor, eine Landesverwaltung kann plötzlich nicht mehr auf zentrale digitale Dienste zugreifen. Ein Anbieter stellt eine bisher unverzichtbare Funktion ein oder erhöht die Lizenzpreise erheblich. Ein Sicherheitsvorfall könnte sensible Bürgerdaten offenlegen, während die Verwaltung nur begrenzten Einfluss auf die technische Infrastruktur besitzt. Ein Wechsel zu einem anderen System wäre theoretisch möglich, praktisch aber durch inkompatible Fachanwendungen, Datenformate und jahrelang gewachsene IT-Strukturen blockiert. Im schlimmsten Fall könnten Verwaltungsleistungen ausfallen und die Kosten für ihre Wiederherstellung steigen.

Dieses Szenario ist hypothetisch, die zugrunde liegenden Risiken jedoch real. Eine im Auftrag des Bundesinnenministeriums erstellte Marktanalyse identifizierte 2019 erhebliche Abhängigkeiten der Bundesverwaltung von wenigen Softwareanbietern, insbesondere Microsoft. Die Verknüpfung mehrerer Produkte über verschiedene Ebenen der IT-Landschaft kann einen Wechsel erschweren (Strategy&, 2019, S. 3; Q01).

Auch der Datenschutz ist betroffen: 2024 stellte der Europäische Datenschutzbeauftragte bei der Nutzung von Microsoft 365 durch die Europäische Kommission Verstöße fest, unter anderem hinsichtlich der Zweckbindung und der Übermittlung personenbezogener Daten in Drittländer. Im Juli 2025 bestätigte er die Behebung der untersuchten Verstöße nach Korrekturmaßnahmen (EDPS, 2024, 2025; Q02–Q03). Der Fall belegt regulatorische Kontrollprobleme, nicht die tatsächliche Veröffentlichung von Bürgerdaten.

Eine mögliche Antwort auf solche Abhängigkeiten ist der Aufbau digitaler Souveränität durch offene Standards, Open-Source-Software und eigene technische Kompetenzen. Schleswig-Holstein setzt diese Idee gegenwärtig in seiner Landesverwaltung um. Doch schon 2003 entschied sich München für eine ähnliche Richtung; auf den erfolgreichen Abschluss der ursprünglichen Migration folgte 2017 die politische Entscheidung zur Rückkehr zu Windows (Landeshauptstadt München, 2013, 2017; Q10a, Q08b).

**Forschungsfrage:** Welche Faktoren beeinflussen Erfolg oder Misserfolg einer Open-Source-Transformation in der öffentlichen Verwaltung, und welche Handlungsempfehlungen lassen sich aus dem Vergleich von München und Schleswig-Holstein ableiten?

Die Untersuchung folgt einer explorativen, dokumentenbasierten vergleichenden Fallstudie. Die Fälle wurden aufgrund ihrer vergleichbaren strategischen Zielsetzung und ihrer unterschiedlichen Projektverläufe ausgewählt. Die gezielte, nicht systematische Recherche umfasst wissenschaftliche Fachliteratur, Behördenveröffentlichungen, parlamentarische Unterlagen, technische Projektdokumentation und ergänzende Medienberichte. Bei widersprüchlichen Angaben werden Bezugsgrößen, Zeitpunkte und Herkunft getrennt betrachtet. Aussagen von Projektbeteiligten werden nicht als unabhängige Wirkungsevaluation gewertet. Stabile Quellen-IDs ermöglichen die Zuordnung zum Literaturverzeichnis.

Die Analyse vergleicht acht Untersuchungsdimensionen: Politik, Governance, Migrationsstrategie, Architektur, Fachverfahren, Change-Management, Wirtschaftlichkeit sowie Kooperation und Verstetigung. Die Beobachtungen werden zu plausiblen Erfolgsbedingungen verdichtet und in ein konzeptionelles Referenzmodell überführt. Eine empirische Kausalitätsprüfung oder allgemeingültige Gewichtung ist damit nicht möglich. Die schriftliche Anfrage an das OSPO vom 16. Dezember 2026 wurde ergänzend gestellt; bis zum Recherchestand lag keine Antwort vor.

# 1. Digitale Souveränität – Warum überhaupt wechseln?

## 1.1 Selbstbestimmung statt vollständiger Autarkie

Digitale Souveränität bezeichnet die Möglichkeit und Fähigkeit von Menschen und Institutionen, in der digitalen Welt eigenverantwortlich und sicher zu handeln. Die gemeinsame Strategie des IT-Planungsrats von 2021 konkretisiert dies für die öffentliche Verwaltung anhand dreier Ziele: Wechselmöglichkeiten, eigene Gestaltungskompetenz und Einfluss auf Anbieter (IT-Planungsrat, 2021, S. 1, 6; Q04).

Für diese Arbeit folgt daraus ein Verständnis von Souveränität, das nicht vollständige technologische Autarkie verlangt. Maßgeblich ist vielmehr, ob eine Verwaltung ihre Abhängigkeiten bewusst eingehen, beherrschen und bei Bedarf auflösen kann. Als analytisches Beispiel kann ein proprietäres Produkt mit dokumentierten Schnittstellen und realistischen Ausstiegsoptionen unter Umständen besser beherrschbar sein als eine offene Anwendung, deren Betrieb ausschließlich ein einzelner Dienstleister versteht (eigene Ableitung aus Q04, S. 6).

## 1.2 Geopolitische und rechtliche Gründe

Die Konzentration auf wenige Softwareanbieter schafft Abhängigkeiten, die über einzelne Produkte hinausgehen. Lizenzmodelle und technische Produktentscheidungen können die Handlungsmöglichkeiten der Verwaltung beschränken (Strategy&, 2019, S. 3; Q01). Bei grenzüberschreitenden Dienstleistungen können zudem datenschutzrechtliche Konflikte entstehen. Die Verantwortung für rechtskonforme Datenverarbeitung verbleibt beim jeweiligen Verantwortlichen, wie das Verfahren des Europäischen Datenschutzbeauftragten gegen die Europäische Kommission verdeutlicht (EDPS, 2024; Q02).

Aus der Perspektive der europäischen und regionalen Souveränität ist deshalb nicht die Herkunft des Herstellers allein ausschlaggebend. Relevant sind der tatsächliche Betriebsort, die Zugriffsmöglichkeiten auf Daten, die vertragliche Kontrolle, die Abhängigkeit von Unterauftragnehmern und die Möglichkeit, Software unabhängig weiterzubetreiben. Der in der Einleitung dargestellte EDPS-Fall zeigt, dass solche Anforderungen auch bei etablierten kommerziellen Produkten aktiv durchgesetzt werden müssen (EDPS, 2024, 2025; Q02–Q03).

## 1.3 Ökonomische und technologische Gründe

Als Vendor-Lock-in wird hier eine Bindung an einen Anbieter verstanden, bei der ein Wechsel mit erheblichem technischem, wirtschaftlichem oder organisatorischem Aufwand verbunden ist (Arbeitsdefinition auf Basis von Q01 und Q04). Die Münchner Erfahrungen zeigen, wie vorlagenspezifische Anpassungen, Makros und Fachanwendungen einen Plattformwechsel erschweren können (Adach, 2024; Q06; Gerloff, 2008; Q07a). Solche Wechselbarrieren können aus ökonomischer Sicht die Verhandlungsposition der Verwaltung schwächen.

Offene Dateiformate und dokumentierte Schnittstellen können diese Bindung reduzieren. Sie sollen ermöglichen, Informationen auch mit anderen Anwendungen zu lesen, zu verarbeiten und langfristig verfügbar zu halten. Ein Wechsel bleibt allerdings nur dann realistisch, wenn tatsächlich geeignete alternative Produkte, Supportkapazitäten und Kompetenzen vorhanden sind (IT-Planungsrat, 2021, S. 6–7; Q04).

## 1.4 Open Source als Instrument der Souveränität

Freie und Open-Source-Software (FOSS) gewährt Rechte zur Nutzung, Untersuchung, Veränderung und Weitergabe. Die Free Software Foundation Europe beschreibt diese als vier grundlegende Freiheiten; die Open Source Initiative konkretisiert die Anforderungen an offene Lizenzen (FSFE, o. D.; Q28; OSI, 2007; Q29). Daraus folgt für diese Arbeit: Eine Verwaltung kann grundsätzlich andere Dienstleister mit der Pflege einer solchen Codebasis beauftragen oder sie nach einem Anbieterausstieg weiterführen, sofern geeignete Kompetenzen, Ressourcen und technische Voraussetzungen vorhanden sind.

Die 2021 veröffentlichte Studie im Auftrag der Europäischen Kommission untersucht die Bedeutung von Open Source für die europäische Wirtschaft und ordnet Open Source in ihrer Ergebnisübersicht als öffentliches Gut ein (Europäische Kommission, 2021; Q05). Für eine einzelne Verwaltung lässt sich daraus keine garantierte Kostenersparnis ableiten. Ob sie wirtschaftlich profitiert, hängt von Beschaffung, Migration und Betrieb ab (eigene Einordnung; vgl. Q13).

## 1.5 Sicherheit, Datenhoheit und gesellschaftlicher Nutzen

Offene Lizenzen ermöglichen die Untersuchung des Quellcodes (FSFE, o. D.; Q28). Daraus folgt jedoch nicht, dass eine Anwendung bereits geprüft oder frei von Schwachstellen ist. Ein konkretes Gegenbeispiel ist die 2021 bekannt gewordene kritische Sicherheitslücke CVE-2021-44228 in der quelloffenen Bibliothek Apache Log4j, die das Projekt selbst dokumentiert (Apache Logging Services, o. D.; Q30). Aus diesem Beispiel lässt sich keine generelle Rangfolge der Sicherheit proprietärer und offener Software ableiten. Für die praktische Bewertung sind insbesondere Sicherheitsprüfungen, Wartung und Schwachstellenbehandlung zu berücksichtigen.

Auch Open Source und Datenhoheit sind analytisch zu trennen: Die Lizenzrechte betreffen den Code, nicht automatisch die Kontrolle über eine Betriebsinfrastruktur. Die föderale Souveränitätsstrategie berücksichtigt daher auch die Möglichkeit des Betriebs in öffentlichen Rechenzentren und die Durchsetzung von Datenschutz- und Sicherheitsanforderungen (IT-Planungsrat, 2021, S. 6; Q04). Daraus ergibt sich als eigene Schlussfolgerung, dass kontrollierbarer Betrieb und nachnutzbare Lösungen potenziell zur Kontinuität öffentlicher Leistungen beitragen können; ein gesellschaftlicher Nutzen ist im Einzelfall zu prüfen.

## 1.6 Grenzen des Lösungsansatzes

Die Einführung von FOSS verursacht eigene Aufwände. Die Kostenaufstellungen Schleswig-Holsteins dokumentieren unter anderem Beratung, Lizenzen, Schulungen und Migration; zudem war zusätzlicher Arbeitsaufwand in den Ressorts nicht vollständig erfassbar (Schleswig-Holsteinischer Landtag, 2025, S. 1–3; Q13). München zeigt ergänzend, dass spezialisierte Anwendungen und die Pflege einer eigenen Plattform Herausforderungen darstellen können (Adach, 2024; Q06). Aus diesen Befunden ergeben sich auch mögliche neue Abhängigkeiten, wenn alternative Support- oder Entwicklungsressourcen fehlen.

Eine sachgerechte Wirtschaftlichkeitsbetrachtung muss deshalb die Gesamtkosten über den Lebenszyklus (Total Cost of Ownership, TCO) betrachten. Dazu gehören einmalige und laufende Aufwendungen ebenso wie der Aufwand einer alternativ notwendigen Modernisierung proprietärer Systeme. Die drei Ziele der föderalen Souveränitätsstrategie liefern dafür einen Bezugsrahmen: Ein Softwarewechsel ist nicht Selbstzweck, sondern muss die tatsächliche Handlungsfähigkeit der Verwaltung verbessern (IT-Planungsrat, 2021; Q04).

**Zwischenstand:** Open Source schafft rechtliche und technische Handlungsmöglichkeiten. Ob daraus nutzbare digitale Souveränität entsteht, entscheidet sich in der konkreten Organisation und Umsetzung.

# 2. LiMux – Der Münchner Pionier

## 2.1 Die Vision: Ein erzwungener Wechsel als Chance

Zu Beginn der 2000er-Jahre stand die Münchner Stadtverwaltung vor der Erneuerung ihrer Arbeitsplatz-IT. Das Ende der Unterstützung für Windows NT 4 war ein wesentlicher Auslöser. Anstatt lediglich auf eine neuere Version des bisherigen Herstellers umzusteigen, untersuchte München die Möglichkeit eines grundlegenden Plattformwechsels (Gerloff, 2008; Q07a).

Am 28. Mai 2003 entschied der Stadtrat, einen großen Teil der Arbeitsplätze auf freie Software umzustellen. Neben Kostenüberlegungen spielten die Unabhängigkeit von Produktzyklen und Herstellern sowie der Aufbau eigener Gestaltungsmöglichkeiten eine wichtige Rolle. Der konkrete Auftrag von 2004 sah die Migration von rund 12.000 Arbeitsplatzrechnern vor; 2005 begann das Projekt LiMux (Landeshauptstadt München, 2013, S. 4–5; Q10a).

## 2.2 Die Transformation: Mehr als ein Linux-Client

LiMux verband eine auf Linux basierende Arbeitsplatzumgebung mit freien Büroanwendungen und der Anpassung der städtischen IT-Organisation. Ein Betriebssystemwechsel allein hätte nicht ausgereicht: Die Verwaltung musste auch Dokumentvorlagen, Makros und den Austausch von Daten berücksichtigen. Mit WollMux entstand ein Werkzeug zur Formular- und Vorlagenverwaltung, das unter einer offenen Lizenz bereitgestellt wurde (Gerloff, 2008; Q07a; Dobusch, 2008; Q09).

Die Migration vollzog sich in mehreren Etappen. Die Bürosoftware wurde weitgehend bis Ende 2010 umgestellt, letzte Nacharbeiten folgten Anfang 2012. Im Oktober 2012 war das Ziel von rund 12.000 Linux-Arbeitsplätzen erreicht (Landeshauptstadt München, 2014, S. 25; Q10). Die Entwicklung eines eigenen Clients erforderte dabei die Pflege einer auf die Stadt zugeschnittenen Umgebung.

## 2.3 Die Erfolge: Das ursprüngliche Projektziel wurde erreicht

Am 23. August 2013 waren nach Angaben der Stadt 14.663 LiMux-Arbeitsplätze im Einsatz. Der ursprüngliche Zielwert war damit um 2.663 Arbeitsplätze beziehungsweise rund 22 % überschritten (eigene Berechnung auf Basis von Q10, S. 25). Am 11. Oktober 2013 wurde die Projektabnahmeerklärung unterzeichnet; damit erfolgte der formale Abschluss und die Übernahme in den Regelbetrieb. Im Dezember 2013 behandelte der IT-Ausschuss den Abschlussbericht (Landeshauptstadt München, 2013, S. 4–5; Q10a).

Die städtische Rückschau von 2014 nennt weitere Ergebnisse: eine geringere Vielfalt von Office-Lösungen und Makros, die Unterstützung offener Standards und etablierte Verfahren für Anforderungen, Tests und Softwarefreigaben. WollMux wurde zudem außerhalb Münchens nachgenutzt (Landeshauptstadt München, 2014, S. 25; Q10; Adach, 2024; Q06). Damit sind organisatorische und technische Ergebnisse dokumentiert, die über die Zahl migrierter Rechner hinausgehen.

**Einordnung:** Die dokumentierte Zielerreichung macht es unzutreffend, LiMux von Anfang an als gescheiterte Migration zu beschreiben. Erreichte Projektziele und langfristige Beibehaltung der Lösung sind unterschiedliche Erfolgsebenen.

## 2.4 Die Schwierigkeiten: Kompatibilität, Akzeptanz und Kosten

Nach der Migration blieben Abhängigkeiten von Windows bestehen. Bestimmte Fachverfahren, Hardwareanbindungen und externe Vorgaben ließen sich nicht vollständig auf die neue Plattform übertragen. Im Büroalltag bereiteten insbesondere komplexe Office-Dokumente und der Austausch mit Microsoft-Nutzern Schwierigkeiten. Die eigene Distribution erhöhte den Anpassungs- und Pflegebedarf. Auch der Zugriff auf Kommunikationsdienste über mobile Geräte war teilweise eingeschränkt (Adach, 2024; Q06).

Eine Erklärung für die Tragweite solcher Hürden liegt in der Pfadabhängigkeit. Dobusch (2008; Q09) untersuchte bereits während der Migration die organisatorischen Sichtweisen auf den Plattformwechsel. Die IT-Zentralisierung war für zentrale Verantwortliche ein attraktiver Nutzen, während der Aufwand der Umstellung in anderen Teilen der Organisation anders wahrgenommen werden konnte. Die Untersuchung entstand vor der Rückmigration und erklärt deren spätere Entscheidung nicht unmittelbar.

Auch die Wirtschaftlichkeit wurde unterschiedlich bewertet. Die retrospektive EU-Fallstudie verweist auf widersprüchliche Kostenschätzungen der Stadt und einer von Microsoft und HP vertretenen Gegenrechnung. Unterschiedliche Annahmen über Hardwarebedarf, Umfang und zeitliche Verteilung der Migration erschweren ihre Vergleichbarkeit (Adach, 2024; Q06). Eine städtische Antwort von 2014 ordnete bei einer möglichen Rückmigration rund 14 Mio. Euro als nicht mehr nutzbare Projektausgaben ein. Sie berücksichtigte dabei weder die laut Stadt nicht bezifferbaren internen Personalkosten noch die Kosten einer alternativen Windows-Modernisierung; die Zahl ist daher keine Gesamtkostenbilanz (Landeshauptstadt München, 2014, S. 21; Q10).

Die frühen Wirtschaftlichkeitsabschätzungen werden in den EU-Fallstudien unterschiedlich wiedergegeben: Gerloff (2008; Q07a) nennt für fünf Jahre 35 Mio. Euro für die proprietäre Variante und 37 Mio. Euro für GNU/Linux, Adach (2024; Q06) dagegen 34,2 bzw. 31,3 Mio. Euro. Eine sekundäre Wiedergabe der Unilog-Studie durch Rojas und Polzer (2012; Q50, S. 58–60) weist 34,18 Mio. Euro als Gesamtkosten und −31,30 Mio. Euro als Kapitalwert derselben Windows-Variante aus. Die Übereinstimmung legt eine mögliche Verwechslung von Bewertungsgrößen nahe, beweist sie aber nicht. Die Angebote und Kalkulationen wurden mehrfach überarbeitet (Q51, S. 13–14). Kapitel 4.7 vertieft diesen Befund. Alle genannten Werte sind Prognosen, keine realisierten Kosten; Q06 wird hier nicht als Nachweis eines anfänglichen Linux-Kostenvorteils verwendet.

## 2.5 Die Kehrtwende: Eine neue politische Priorität

Nach der Kommunalwahl 2014 wurde die IT-Ausrichtung überprüft. Die Debatte um LiMux war Teil einer umfassenderen Diskussion über Servicequalität und Organisation (Adach, 2024; Q06). Im Februar 2017 wurde ein Konzept für einen einheitlichen Arbeitsplatz angefordert. Im November 2017 beschloss der Stadtrat die Neuorganisation und die Ausrichtung auf Windows 10 (Landeshauptstadt München, 2017, S. 3–4; Q08b; Q08 als Dokumentenverzeichnis). Der Beschluss ist vom Zeitpunkt der tatsächlichen Rückmigration zu unterscheiden.

## 2.6 Was bedeutet das für die Bewertung des Scheiterns?

Die EU-Rückschau von 2024 beschreibt sowohl technische Wechsel- und Integrationsprobleme als auch unzureichende politische Unterstützung als Faktoren der Abkehr von LiMux. Seit 2020 verfolgt München erneut verstärkt Open-Source-Ansätze, ohne das frühere Desktopprojekt wieder einzuführen (Adach, 2024; Q06). Das Ende von LiMux bedeutete damit kein generelles Ende offener Software in der Stadt.

Der Quellenstand stützt eine differenzierte Beschreibung: München erreichte das ursprüngliche Migrationsziel, konnte die gewählte Arbeitsplatzstrategie jedoch nicht dauerhaft aufrechterhalten. Welche Faktoren hierfür welches Gewicht hatten, bleibt offen. Der vollständige Projektabschlussbericht und die Einzelanlagen des IT-Gutachtens wurden nicht umfassend ausgewertet; die relative Bedeutung der Ursachen bleibt deshalb offen.

# 3. Schleswig-Holstein – Der zweite Anlauf

## 3.1 Die Vision: Digitale Souveränität als Landesstrategie

Schleswig-Holstein verfolgt das Ziel, die Abhängigkeit seiner Landesverwaltung von proprietären Softwareanbietern zu verringern. Die Landesregierung verweist auf einen Landtagsbeschluss aus dem Jahr 2018, der den Einsatz offener Software insbesondere bei wesentlichen Änderungen bestehender Verfahren und der Einführung neuer Anwendungen stärken soll. Im November 2024 veröffentlichte sie die Open Innovation und Open Source Strategie, die Souveränität mit Zusammenarbeit, Innovation und Nachnutzung verbindet (Land Schleswig-Holstein, 2025a, 2025b; Q11–Q12).

Im Juni 2025 richtete das Land ein Open Source Program Office (OSPO) ein. Es soll Open-Source-Aktivitäten koordinieren und die Zusammenarbeit mit dem Ökosystem unterstützen (Land Schleswig-Holstein, 2025c; Q26). Diese institutionelle Struktur und die politische Zielsetzung dokumentieren den strategischen Anspruch, belegen aber noch nicht dessen langfristige Umsetzung.

## 3.2 Die Transformation: Ein Programm statt eines einzelnen Produkts

Das Programm Digital Souveräner Arbeitsplatz bündelt unterschiedliche Projekte der Verwaltungs-IT. Das Ziel ist eine Arbeitsplatzumgebung, deren Komponenten und technische Schnittstellen die freie Wahl von Software und Dienstleistungen erleichtern. Die Umstellung erfolgt in Etappen; die Büro- und Kommunikationsanwendungen wurden bereits breit eingeführt, während die Ablösung des Betriebssystems und verschiedener Fachanwendungen fortgesetzt wird (Land Schleswig-Holstein, 2025b, 2025d, 2025e, 2026a; Q12, Q14–Q16).

## 3.3 Die technische Architektur

Das Land beschreibt sechs Projektsäulen für den digitalen Arbeitsplatz (Land Schleswig-Holstein, 2025b; Q12):

| **Linux-Arbeitsplatz**    | Offenes Betriebssystem und zugehörige Infrastruktur.                                |
|---------------------------|-------------------------------------------------------------------------------------|
| **LibreOffice**           | Büroanwendungen und offene Dokumentformate.                                         |
| **Web und Kollaboration** | Browserbasierte Arbeit und gemeinsame Bearbeitung von Informationen.                |
| **Identitätsmanagement**  | Verzeichnis- und Identitätsdienste auf Open-Source-Basis.                           |
| **Fachverfahren**         | Kompatibilität spezialisierter Verwaltungsanwendungen über Plattformgrenzen hinweg. |
| **Telefonie**             | Offene Kommunikationsinfrastruktur.                                                 |

Die öffentliche GitLab-Gruppe Schleswig-Holsteins auf OpenCoDE bündelt Projekte verschiedener Verwaltungsteile. Sie ist eine technische Primärquelle für den Nachweis öffentlich bereitgestellter Artefakte. Die Gruppenübersicht bestätigt die Bündelung, nicht jedoch den vollständigen Umfang des internen Entwicklungsstands oder die Nachnutzung einzelner Komponenten (OpenCoDE, o. D.; Q17).

## 3.4 Die bisherigen Erfolge: Dokumentierte Migrationsmeilensteine

Im Oktober 2025 meldete die Landesregierung den Abschluss der Migration ihres Mailsystems von Exchange und Outlook zu Open-Xchange und Thunderbird. Die spätere Statusmeldung vom Dezember beziffert den Umfang auf nahezu 44.000 Postfächer (Land Schleswig-Holstein, 2025d, 2025e; Q16, Q14). Das ist eine Angabe zum Migrationsumfang, nicht zu störungsfreiem Betrieb oder zur Zahl einzelner Beschäftigter.

Am 4. Dezember 2025 berichtete das Land zudem, dass fast 80 % der Arbeitsplätze außerhalb der Steuerverwaltung LibreOffice nutzten; Microsoft Office und Outlook waren dort bereits entfernt worden oder wurden noch entfernt. Für die verbleibenden Arbeitsplätze waren nach Angaben des Landes Anpassungspfade definiert (Land Schleswig-Holstein, 2025e; Q14). Der Prozentwert bezeichnet somit weder den landesweiten Linux-Anteil noch den vollständigen Ausstieg aus Microsoft-Produkten.

Am 19. September 2026 meldete das Land, dass mehr als 200 Beschäftigte der Kieler Staatskanzlei Linux verwenden. Für etwa 20 Arbeitsplätze bestanden laut der dokumentierten Statusmeldung weiterhin technische Abhängigkeiten. Die Zahlen beziehen sich ausschließlich auf die Staatskanzlei und können nicht auf alle Landesbehörden übertragen werden (Land Schleswig-Holstein, 2026a; Q15).

## 3.5 Wirtschaftlichkeit: Einsparungen und Investitionen

Im Dezember 2025 nannte die Landesregierung Lizenzkosteneinsparungen von über 15 Mio. Euro, ohne den Bezugszeitraum ausdrücklich anzugeben, und einmalige Investitionen für 2026 von 9 Mio. Euro (Land Schleswig-Holstein, 2025e; Q14). Die zeitgenössische Berichterstattung der Kieler Nachrichten ordnet die Lizenzersparnis dem Jahr 2026 zu (Bickel, 2025; Q32). Laut Landtagsdrucksache 20/3678 erwartet die Staatskanzlei spätestens ab 2030 strukturelle Einsparungen von über 5 Mio. Euro pro Jahr. Grundlage ist ein Vergleich der Lizenz- und Betriebskosten; die Landesregierung bezeichnet die Erwartung als Wirtschaftlichkeitshypothese (Schleswig-Holsteinischer Landtag, 2025, S. 5; Q13).

Die Drucksache weist für die E-Mail-Migration 2.910.400 Euro für Infrastruktur und 1.113.400 Euro für 55.000 Migrationslizenzen aus, insgesamt 4.023.800 Euro (Q13, S. 3). Migrationsbedingte interne Mehraufwände der Ressorts sind mangels Erfassung nicht bezifferbar. Die Tabellen auf S. 1–2 enthalten weitere Ausgaben für Projektverträge, Lizenzen, Schulung und Migration. Zum Zeitpunkt der Antwort waren 40.000 dieser Lizenzen verbraucht. Weitere Projektkosten, einschließlich des Aufwands zur Behebung von Migrationsstörungen, werden auf S. 3–4 gesondert behandelt. Die Summe von 4,02 Mio. Euro ist daher weder der Gesamtpreis der E-Mail-Umstellung noch der Schaden der E-Mail-Panne.

**Einordnung der Kennzahlen:** Die kommunizierte Lizenzersparnis, die für 2026 angekündigten Investitionen, die spezifischen E-Mail-Migrationsausgaben und die langfristige strukturelle Einsparprognose haben verschiedene Bezugsgrößen und Zeiträume. Sie dürfen nicht zu einem vermeintlichen Nettoergebnis verrechnet werden.

## 3.6 Die bisherigen Probleme: Arbeitsfähigkeit und Akzeptanz

Der Umstieg verlief nicht ohne Störungen. Dataport bestätigte am 7. August 2025 fehlerhafte Zuordnungen von E-Mail-Konten (Q27). Der spätere Abschlussbericht vom 15. August nennt 790 betroffene Konten, einen manuellen Fehler und eine nicht eingehaltene Kontrollmaßnahme (Q45, Anlage S. 1–4). Die Landesregierung bestätigte die Offenlegung vertraulicher Inhalte gegenüber unberechtigten Empfängern innerhalb der Landesverwaltung, verneinte jedoch eine Weitergabe an externe Dritte (Q46). Die Gewerkschaft der Polizei (GdP) berichtete zusätzlich von Tausenden fehlgeleiteten Nachrichten aus dem Innenministerium und hielt eine Meldung an die Datenschutzaufsicht für erforderlich (Q31). Auch die Justiz kritisierte die Beeinträchtigung ihrer Arbeit (Q19a).

Nach Angaben Dataports wurde die Migration unterbrochen, für die betroffenen Behörden auf das vorherige System zurückgegangen und die Arbeitsfähigkeit am 8. August wiederhergestellt. Weitere Kontrollen und Tests wurden eingeführt (Q45). Der von der GdP geschilderte Umfang bleibt als Aussage der Gewerkschaft zu kennzeichnen. Eine Veröffentlichung von Bürgerdaten gegenüber der Öffentlichkeit ist nicht belegt. Die langfristige Wirksamkeit der Gegenmaßnahmen ist nicht unabhängig nachgewiesen (siehe Kapitel 4.3).

Die parlamentarische Antwort vom 7. Oktober 2025 dokumentiert außerdem zwei im September gemeldete Vorfälle: Am 17. September wurde ein mögliches Risiko unberechtigter Passwortzugriffe gemeldet; ein tatsächlicher Zugriff ist damit nicht belegt. Am 25. September wurde eine fehlerhaft gesetzte Funktionspostfachberechtigung gemeldet. Als Gegenmaßnahmen nennt die Landesregierung eine zusätzliche Schutzoption nach Risikobewertung sowie regelmäßige Berechtigungskontrollen (Q45, S. 1). Die Vorfälle zeigen, dass Datenschutz und Berechtigungsmanagement auch nach dem eigentlichen Umstieg relevant bleiben.

Die Beschäftigtenbefragung Fokus Mensch ergibt ein gemischtes Bild: 49 % bewerteten die Umstellung positiv, 41 % negativ, bei rund 2.700 Teilnehmenden. Damit bilden die positiven Bewertungen die größte Gruppe, aber keine absolute Mehrheit (OpenTalk, 2026; Q33; dpa, 2026; Q34). Nach der Mitteilung des beteiligten Unternehmens OpenTalk gaben 74 % an, sich an die neue Arbeitsumgebung gewöhnt zu haben (Q33). Die genaue Frageformulierung lässt sich ohne Studienbericht nicht prüfen. Gewöhnung ist eine andere Messgröße als Zustimmung. Die von Univention, Nextcloud, der Heinlein-Gruppe und Open-Xchange beauftragte Untersuchung wird als repräsentativ bezeichnet. Laut move-online war der vollständige Bericht am 6. November 2026 noch nicht öffentlich zugänglich; ein Whitepaper war geplant (move-online, 2026; Q35). Auch für diese Untersuchung konnte der Volltext nicht eingesehen werden. Die Repräsentativität und die Wirkung einzelner Change-Maßnahmen können daher nicht eigenständig beurteilt werden.

Schulungsangebote, Unterstützung vor Ort und weitere Hilfestellungen sind Teil der kommunizierten Einführung des Linux-Arbeitsplatzes. Welche Instrumente die Akzeptanz tatsächlich erhöhen oder den Aufwand für Beschäftigte verringern, bleibt eine offene Frage (Q15).

## 3.7 Der weitere Weg: Fachverfahren und offene Fragen

Spezialisierte Fachverfahren stellen weiterhin eine zentrale Herausforderung dar. Laut Landesmeldung vom Juli 2026 löst die Verwaltung bereits über 100 auf Microsoft Access basierende Fachverfahren schrittweise ab. Im August 2026 meldete es einen weiteren Schritt zur Umstellung der Telefonie auf die Open-Source-Lösung OSKAR. Beide Meldungen beschreiben laufende Vorhaben und keine bereits landesweit abgeschlossenen Migrationen (Land Schleswig-Holstein, 2026c, 2026d; Q21, Q21a).

Die Antwort auf eine Kleine Anfrage vom 5. Januar 2026 beziffert die Aufwendungen für weiterhin benötigte Microsoft-Office-Neulizenzen auf rund 2,8 Mio. Euro. Ursachen waren laut Landesregierung Fachverfahren und die Zusammenarbeit mit externen Stellen. Für Arbeitsplätze außerhalb der Steuerverwaltung nennt sie folgenden Abbaupfad: 5.042 im Oktober 2025, 4.107 Ende 2026, 3.320 Ende 2027, 2.944 Ende 2028 und 101 Ende 2029. Die Werte nach Oktober 2025 sind damalige Planwerte, keine bestätigten Ist-Zahlen (Q58, S. 2, 5).

Schleswig-Holstein kann damit konkrete Umsetzungsergebnisse vorweisen, befindet sich aber noch in der Transformation. Offen bleiben insbesondere die langfristige Stabilität der neuen Umgebung, die Ablösung verbleibender Fachverfahren, die Entwicklung der tatsächlichen Gesamtkosten und die Akzeptanz über einen längeren Zeitraum. Am 16. Dezember 2026 wurde das OSPO zu vier dieser Aspekte schriftlich angefragt. Eine Antwort lag zum Recherchestand nicht vor.

# 4. Zwei Projekte, eine Vision – Was macht den Unterschied?

Die folgende Analyse unterscheidet dokumentierte Befunde, plausible Erklärungsmechanismen und daraus abgeleitete Handlungshypothesen. München und Schleswig-Holstein unterscheiden sich in Verwaltungsebene, zeitlichem Kontext und Projektphase. Die langfristige Verstetigung der Münchner Arbeitsplatzstrategie kann rückblickend beurteilt werden; für Schleswig-Holstein sind bislang nur Zwischenstände beobachtbar. Eine kausale Rangfolge der Erfolgsfaktoren lässt sich aus zwei Fällen allein nicht ableiten.

## 4.1 Politische Unterstützung und strategische Verankerung

In München ermöglichte die politische Entscheidung von 2003 zunächst eine erfolgreiche Migration. Die Zielüberschreitung von rund 22 % (Q10) zeigt, dass die spätere Abkehr nicht mit einer Verfehlung des ursprünglichen quantitativen Projektziels gleichzusetzen ist. Nach der Kommunalwahl 2014 wurde die Strategie neu bewertet; 2017 beschloss der Stadtrat die Rückkehr zu Windows im Zuge einer breiteren IT-Neuorganisation (Adach, 2024; Q06; Landeshauptstadt München, 2017; Q08b).

Der Rückmigrationsbeschluss ist die unmittelbare politische Ursache der Abkehr. Die zugrunde liegenden Gründe sind davon zu unterscheiden: Schwierigkeiten mit dem Arbeitsplatz, der Servicequalität und der Organisation können die politische Unterstützung geschwächt haben. Der Zwischenbericht der externen IT-Untersuchung dokumentiert entsprechende organisatorische Defizite, ohne damit die spätere Entscheidung eindeutig kausal zu erklären (Accenture, 2016, S. 5–8; Q39).

In Schleswig-Holstein wurde die Open-Source-Orientierung nach dem Landtagsbeschluss 2018 auch nach dem Wechsel der Koalitionskonstellation 2022 von CDU, Grünen und FDP zu CDU und Grünen fortgesetzt (Q12; Q37). Das Digitalisierungsgesetz von 2022 führte in § 7 Abs. 2 EGovG einen Vorrang für Open Source ein, soweit technisch möglich und wirtschaftlich. Absätze 1 und 3 betreffen offene Standards und die Veröffentlichung bestimmter Weiterentwicklungen unter Voraussetzungen (Q36, S. 289). Damit erhielt die Strategie eine rechtliche Grundlage, die über eine politische Absichtserklärung hinausgeht. Sie ist jedoch kein ausnahmsloses Gebot und kann gesetzgeberisch geändert werden. Im März 2026 brachte die Landesregierung einen Entwurf für ein Digitalisierungsbeschleunigungsgesetz ein (Q43, Q57). Für den 3. Dezember 2026 ist eine Beschlussempfehlung unter der Drucksachennummer 20/5030 verzeichnet (Q56). Ein abschließender Gesetzesbeschluss konnte zum Recherchestand nicht bestätigt werden. Die Darstellung bezieht sich deshalb auf die dokumentierte Gesetzesänderung von 2022, nicht auf den Entwurf als geltendes Recht.

Auch nach den Problemen der E-Mail-Umstellung im Jahr 2025 stellte der FDP-Abgeordnete Bernd Buchholz in der Landtagsdebatte vom 24. September die grundsätzliche Zielsetzung nicht in Frage, kritisierte aber die Umsetzung (Q38). Diese einzelne Stellungnahme zeigt, dass Zustimmung zum strategischen Ziel und Kritik an der Durchführung miteinander vereinbar sind. Mit dem OSPO erhielt die Open-Source-Koordination zudem eine ausdrücklich dafür vorgesehene Stelle (Q26).

Die Befunde passen zu Van Loon und Toshkov (2015; Q22), die anhand niederländischer Kommunen einen Zusammenhang zwischen politischem Engagement, organisationsübergreifenden Vermittlern (Boundary Spanners) und der Einführung von Open Source fanden. Die Untersuchung betrifft den Grad der Einführung, nicht unmittelbar die langfristige Stabilität einer abgeschlossenen Migration.

Zwischenergebnis: Beide Projekte profitierten von politischem Rückhalt. Schleswig-Holstein weist bislang eine stärkere formelle Verankerung auf, jedoch ohne einen vollständigen Machtwechsel überstanden zu haben. Eine langfristige institutionelle Absicherung ist daher ein plausibler Erfolgsfaktor, aber keine Erfolgsgarantie. Die Arbeitsfähigkeit der Verwaltung bleibt Voraussetzung für dauerhafte politische Akzeptanz.

## 4.2 Organisationsstruktur und IT-Governance

Ein Vergleich allein der Betriebssysteme verdeckt einen wesentlichen Teil des Münchner Problems. Der Zwischenbericht von Accenture vom April 2016 untersucht die gesamte städtische IT. Seine Datengrundlage umfasst Dokumente, die Beschäftigtenbefragung 2015 sowie rund 70 Interviews und Workshops (Q39, S. 4). Das Dokument ist eine zeitgenössische Auftragsuntersuchung und kein abschließender Nachweis, warum LiMux aufgegeben wurde.

Das Münchner Drei-Häuser-Modell verteilte die IT-Aufgaben auf die strategische Steuerung STRAC, den zentralen Dienstleister it@M und die dezentralen IT-Einheiten der Referate (dIKAs). Das Ziel war, Kompetenzen zentral zu bündeln und zugleich die fachliche Nähe zu erhalten. Der Zwischenbericht beschreibt jedoch unzureichende Durchsetzungsmöglichkeiten der zentralen Steuerung, Abstimmungsprobleme zwischen den Einheiten und Verzögerungen in der Leistungserbringung. Auch laufende Betriebsübernahmen und Modernisierung belasteten die neue Organisation (Q39, S. 5–8).

Schleswig-Holstein unterscheidet ebenfalls zwischen zentraler Steuerung, fachlicher Verantwortung und technischer Umsetzung. Die CIO-Rahmenvorgabe von 2020 beschreibt die Rolle des CIO und des Zentralen IT-Managements (ZIT) sowie die IT-Verantwortung in den Ressorts (Q40, S. 8). Dataport und beauftragte Partner setzen den Open-Source-Arbeitsplatz technisch um; die Staatskanzlei ist für strategische und finanzielle Fragen Ansprechpartnerin (Q41). Die einzelnen Migrationsprojekte werden durch ein übergreifendes Programm koordiniert (Q12). Das OSPO ergänzt diese Rollen durch eine besondere Zuständigkeit für Open Source (Q26).

Die Digitalstrategie von 2023 sieht ressortübergreifende Projektportfoliosteuerung vor (Q42, Kap. 5.1–5.2). Die Digitalstrategie 2026 konkretisiert diese als längerfristige Zielsetzung und nennt zunächst Pilotprojekte sowie die Einführung gemeinsamer Projektmanagementstandards (Q59, S. 70). Dies beschreibt eine angestrebte Steuerungsstruktur und ist kein unabhängiger Nachweis ihrer Wirksamkeit. Auch die E-Mail-Panne von 2025 zeigt, dass eine klar beschriebene Organisation operative Fehler nicht ausschließt (Q27, Q31).

Vergleich und Erklärungsmechanismus: München hatte bereits eine zentrale IT-Steuerung und einen zentralen Dienstleister. Der Unterschied besteht daher nicht schlicht in Zentralisierung versus Dezentralisierung. Entscheidend könnte sein, ob Zuständigkeiten mit Entscheidungsrechten, Ressourcen und Eskalationsmöglichkeiten verbunden sind. Sind diese unzureichend, können Probleme an Schnittstellen weitergereicht werden, anstatt dass ein Verantwortlicher sie behebt. Dies kann die Servicequalität und mittelbar das Vertrauen in die Transformation beeinträchtigen. Für Schleswig-Holstein ist dieser Mechanismus anhand der öffentlichen Organisationsdokumente plausibel adressiert, seine tatsächliche Wirksamkeit aber noch nicht belegt.

Folgerung für Kapitel 5 und 6: Eine Verwaltung sollte vor der Migration verbindliche Verantwortlichkeiten, Entscheidungsrechte, Eskalationswege und Serviceziele definieren. Ein dauerhaftes Koordinationsmandat für Open Source sollte die Fachressorts und den Betrieb verbinden, nicht eine zusätzliche unklare Verantwortungsebene schaffen. Die tatsächliche Qualität dieser Mechanismen lässt sich beispielsweise über Lösungszeiten, wiederkehrende Störungen und Rückmeldungen der Fachbereiche untersuchen. Dies sind eigene Vorschläge, keine dokumentierten Kennzahlen Schleswig-Holsteins.

## 4.3 Migrationsstrategie und operative Sicherheit

Die häufig unterstellte Gegenüberstellung eines radikalen Münchner Umstiegs und einer schrittweisen Migration in Schleswig-Holstein hält dem Quellenvergleich nicht stand. Bereits München verfolgte eine Soft Migration: Bürosoftware, Browser und E-Mail-Client wurden zunächst unter Windows eingeführt, bevor die Betriebssystemmigration folgte (Gerloff, 2008; Q07a). Auch die Linux-Studie Schleswig-Holsteins von 2022 sieht die Entkopplung von Anwendungen und Betriebssystem vor (Q44, S. 63–66). Beide Fälle kennen Übergangslösungen für nicht unmittelbar ablösbare Anwendungen. Unterschiede sind daher eher bei der Steuerung von Abhängigkeiten und Zuständigkeiten zu suchen als in der bloßen Reihenfolge der Einführung.

Der Dataport-Abschlussbericht zur E-Mail-Migration in Schleswig-Holstein liefert einen konkreten Befund zur operativen Qualitätssicherung. Im August 2025 waren 790 Konten von einer Fehlzuordnung betroffen. Der Betreiber nennt einen manuellen Fehler und eine nicht eingehaltene Kontrolle; hohe Arbeitsbelastung wird als möglicher begünstigender Faktor diskutiert. Nach Unterbrechung der Migration wurden die betroffenen Behörden auf das vorherige System zurückgesetzt; laut Bericht war die Arbeitsfähigkeit am 8. August wiederhergestellt. Zusätzliche Kontrollen und Tests wurden eingeführt (Q45, Anlage S. 1–4). Die Landesregierung bestätigte interne Offenlegungen vertraulicher Inhalte, nicht aber eine Weitergabe an externe Dritte (Q46).

Der Vorfall belegt weder eine generelle Unsicherheit von Open Source noch eine Überlegenheit der Münchner Migration. Er zeigt vielmehr, dass ein gestuftes Vorgehen ohne verlässliche Kontrollen innerhalb der einzelnen Schritte erhebliche Risiken belässt. Auch die beiden weiteren im September gemeldeten Datenschutzvorfälle (Q45, S. 1; Kap. 3.6) unterstreichen die Notwendigkeit fortlaufender Sicherheits- und Berechtigungskontrollen. Vergleichbare Vorfallstatistiken für München liegen nicht vor; die langfristige Wirksamkeit der Gegenmaßnahmen in Schleswig-Holstein ist ebenfalls nicht unabhängig untersucht.

Ableitung: Ein belastbarer Migrationsplan braucht fachlich definierte Abnahmekriterien, überprüfte Datenintegrität und Berechtigungszuordnungen, ausreichende Ressourcen sowie klare Stop-/Go-Entscheidungen und erprobte Rückfallmöglichkeiten. Die Qualität der Migration ist an der Arbeitsfähigkeit nach jedem Schritt zu messen, nicht allein an der Anzahl umgestellter Systeme.

## 4.4 Technische Architektur und Anbieterabhängigkeit

LiMux war keine vollständig neu entwickelte Plattform, sondern eine angepasste Linux-Distribution auf Basis von Debian und später Ubuntu. Die Pflege eigener Anpassungen erhöhte den Aufwand, zugleich entstanden mit WollMux nachnutzbare Komponenten (Q07a, Q06). Die pauschale Bezeichnung als Insellösung würde diese unterschiedlichen Ergebnisse verdecken. Eigene Anpassungen können strategische Gestaltungsfähigkeit schaffen, aber auch zusätzliche Wartungsabhängigkeiten verursachen.

Schleswig-Holstein verfolgt einen modularen Arbeitsplatzansatz, der offene Dokumentformate, Schnittstellen, webbasierte Anwendungen und zentrale Dienste miteinander verbindet (Q12, Q44, S. 63–66, 92; Q48). Im Interview mit Digitalisierungsminister Dirk Schrödter und Bundeswehrgeneral Volker Pötzsch beschreibt Schrödter die Absicht, etablierte Produkte mit erforderlichen Anpassungen zu nutzen (Q47). Dies ist die Perspektive eines politisch Verantwortlichen, keine unabhängige Evaluation. Die Linux-Studie von 2022 empfiehlt eine Infrastruktur, die auch bei einem späteren Betriebssystemwechsel weiter nutzbar wäre. Dieser Ansatz berücksichtigt ausdrücklich die Möglichkeit einer künftigen strategischen Neuausrichtung (Q44). Die technische Wirksamkeit dieser Architektur im flächendeckenden Regelbetrieb ist damit noch nicht nachgewiesen.

Der eigentliche Vergleichsmaßstab ist somit die praktische Austauschbarkeit von Komponenten und Dienstleistern. Auch offene Software kann neue Abhängigkeiten erzeugen, etwa von einem einzelnen Integrator, spezifischem Know-how oder proprietären Ergänzungen. Eine veröffentlichte Schnittstelle oder ein offener Quellcode allein garantiert keinen wirtschaftlich realisierbaren Wechsel.

Ableitung: Unter dem Begriff Exit by Design wird hier vorgeschlagen, Wechselmöglichkeiten von Beginn an in Architektur, Verträgen und Betrieb zu berücksichtigen. Dokumentierte Schnittstellen, portable Daten, nachvollziehbare Anpassungen und Beiträge zu den ursprünglichen Open-Source-Projekten (Upstream) können die langfristige Wartbarkeit fördern. Eine Linux-Quote ist ein Fortschrittsindikator, aber noch kein Maß für digitale Souveränität.

## 4.5 Fachverfahren und Kompatibilität

Spezialisierte Fachverfahren sind in beiden Fällen eine zentrale Wechselbarriere. Bereits München strebte browserbasierte Fachanwendungen an und sah Ausnahmen beziehungsweise Übergangslösungen für Windows-abhängige Anwendungen vor (Q07a). Dennoch blieben unter anderem Hardwareanbindungen, Fachverfahren und der Austausch komplexer Office-Dokumente problematisch (Q06). Die Einführung eines neuen Arbeitsplatzsystems verändert nicht automatisch die dahinterliegenden Geschäftsprozesse und Schnittstellen.

Schleswig-Holstein behandelt Fachverfahren ausdrücklich als eigene Projektsäule (Q48). Im Juli 2026 berichtete das Land von der laufenden Ablösung von über 100 Access-basierten Fachverfahren. Zentrale Bestandteile der hierfür eingesetzten A12-Plattform wurden im Mai 2026 unter der European Union Public Licence (EUPL 1.2) veröffentlicht; daraus folgt nicht, dass die gesamte Plattform offen ist (Q21). Zugleich blieben im September 2026 rund 20 Arbeitsplätze in der Staatskanzlei aus technischen Gründen von der Linux-Migration ausgenommen (Q15). Diese Zahlen dokumentieren einen laufenden Ablösungsprozess, nicht dessen Abschluss.

Der in Drucksache 20/3911 dokumentierte geplante Abbau der Microsoft-Office-Ausnahmen bis Ende 2029 (Kap. 3.7; Q58, S. 5) veranschaulicht einen konkreten Umgang mit Restabhängigkeiten. Die Schätzungen beruhen auf Rückmeldungen der Ressorts und belegen keine bereits erfolgte Ablösung. Sie erlauben aber, Ausnahmen zeitlich zu verfolgen und fachlich begründet neu zu bewerten.

Ableitung: Gegenstand der Migration sollte der vollständige Verwaltungsprozess sein. Vor dem Rollout sind kritische Fachanwendungen, Datenflüsse, Dokumentvorlagen, externe Austauschpartner und Anforderungen an die Barrierefreiheit zu inventarisieren. Anhand realer Arbeitsabläufe muss anschließend geprüft werden, ob die neue Lösung die fachlichen Anforderungen erfüllt. Die nachstehende Entscheidungssystematik ist ein eigener Vorschlag für Kapitel 6, kein bereits evaluiertes Modell.

| **Ausgangslage**                            | **Vorgeschlagene Entscheidung**                                          |
|---------------------------------------------|--------------------------------------------------------------------------|
| **Plattformunabhängiges Fachverfahren**     | Übernehmen und End-to-End-Funktion testen.                               |
| **Geeignete Alternative verfügbar**         | Migrieren, Datenübernahme und Schnittstellen abnehmen.                   |
| **Modernisierbares Verfahren**              | Portieren oder neu entwickeln; Datenportabilität sichern.                |
| **Kurzfristig nicht ablösbar**              | Befristeten Parallelbetrieb mit Zuständigkeit und Neubewertung vorsehen. |
| **Geschäftskritisch, nicht substituierbar** | Begründete Ausnahme zulassen und Risiken kontrollieren.                  |

## 4.6 Change-Management und Mitarbeiterakzeptanz

Auch München betrieb Change-Management. Die historische Fallstudie dokumentiert zielgruppengerechte Kommunikation, Schulungen, E-Learning, Feedback und Projektmarketing (Q07a, Abschnitt Change management). Die später dokumentierte Unzufriedenheit mit der IT und insbesondere Kompatibilitätsproblemen (Q06) beweist deshalb nicht das Fehlen dieser Maßnahmen. Sie wirft vielmehr die Frage auf, wie gut die Maßnahmen im Regelbetrieb auf tatsächliche Bedürfnisse und fortbestehende Probleme reagierten.

Für Schleswig-Holstein liefert die Befragung Fokus Mensch ein gemischtes Bild: Bei rund 2.700 Teilnehmenden bewerteten 49 % die Umstellung positiv und 41 % negativ; laut der Unternehmensmitteilung von OpenTalk gaben 74 % an, sich an die neue Arbeitsumgebung gewöhnt zu haben (Q33; weitere Angaben: Q34–Q35). Gewöhnung und Zustimmung sind nicht gleichzusetzen. Die Untersuchung wurde von beteiligten Open-Source-Unternehmen beauftragt. Der vollständige Bericht war laut move-online am 6. November 2026 noch nicht veröffentlicht und liegt für diese Ausarbeitung nicht vor. Eine unabhängige Prüfung der Stichprobe und der Wirksamkeit einzelner Maßnahmen oder ein direkter quantitativer Vergleich mit München sind daher nicht möglich.

Rossi, Russo und Succi (2012; Q49) untersuchten zwei kontrastierende Einführungen freier Software in öffentlichen Organisationen. Ihre Ergebnisse weisen auf die Bedeutung fortlaufender Schulungen, gemeinsamer organisatorischer Ziele und der Anpassung von Geschäftsprozessen hin. Diese Befunde unterstützen die Relevanz der Maßnahmen, belegen jedoch keine allgemeingültige Kausalität; ausgewertet wurde für dieses Paper die Ergebniszusammenfassung.

Ableitung: Change-Management sollte als dauerhafte Betriebsaufgabe verstanden werden. Neben der Beteiligung der Beschäftigten und bedarfsgerechten Schulungen sind regelmäßiges Feedback und die Bearbeitung konkreter Hindernisse notwendig. Zur Bewertung bieten sich vier getrennte Größen an: Akzeptanz (Befragungen), Produktivität (Bearbeitungszeit ausgewählter Prozesse), Servicequalität (Supportfälle und Lösungszeiten) und Arbeitsfähigkeit (Störungen kritischer Abläufe). Die Antwort des OSPO könnte die bislang offene Frage nach besonders wirksamen Maßnahmen ergänzen.

## 4.7 Wirtschaftlichkeit und strategischer Nutzwert

Für die frühen Münchner Wirtschaftlichkeitsberechnungen besteht eine relevante Quellenabweichung (siehe Kapitel 2.4). Rojas und Polzer (2012; Q50, S. 58–60) geben Werte aus der Unilog-Studie von 2003 für zwei Varianten wieder. Die folgende Tabelle unterscheidet Gesamtkosten, ihren abgezinsten Kapitalwert und den strategischen Nutzwert. Beträge sind auf zwei Dezimalstellen in Mio. Euro gerundet; Summen können deshalb von der Addition gerundeter Einzelwerte abweichen. Die negativen Kapitalwerte entsprechen der wiedergegebenen Tabelle. Der Nutzwert folgt der damaligen Bewertungsskala.

Tabelle: Historische Fünfjahres-Prognose nach Rojas und Polzer (2012; Q50, S. 58–60). Keine Ist-Kosten.

| **Bewertungsgröße**                | **Windows / MS Office** | **Linux / OpenOffice mit Virtualisierung** |
|------------------------------------|-------------------------|--------------------------------------------|
| **Haushaltswirksame Kosten**       | 16,10 Mio. €            | 12,85 Mio. €                               |
| **Nicht haushaltswirksame Kosten** | 18,08 Mio. €            | 23,10 Mio. €                               |
| **Gesamtkosten**                   | 34,18 Mio. €            | 35,94 Mio. €                               |
| **Kapitalwert der Kosten**         | −31,30 Mio. €           | −33,76 Mio. €                              |
| **Strategischer Nutzwert**         | 5.293 Punkte            | 5.960 Punkte                               |

Die Werte von 34,2 und 31,3 Mio. Euro in der EU-Fallstudie von 2024 (Q06) stimmen auffällig mit zwei verschiedenen Kennzahlen derselben Windows-Variante überein. Dies begründet die Hypothese einer Verwechslung von Bewertungsgrößen. Unabhängig davon ist die in Q06 genannte Einsparung von 3,2 Mio. Euro rechnerisch nicht mit den dort ausgewiesenen 34,2 und 31,3 Mio. Euro vereinbar: Die Differenz beträgt 2,9 Mio. Euro. Die Ursache dieser Inkonsistenz lässt sich nicht feststellen. Da die Unilog-Originalstudie nicht vorliegt und die Kalkulationen mehrfach überarbeitet wurden (Q51, S. 13–14), bleiben alternative Erklärungen möglich. Die sekundär überlieferte Rechnung Q50 zeigt jedenfalls, dass eine strategisch höher bewertete Variante nicht zugleich die geringsten prognostizierten Gesamtkosten haben muss.

In Schleswig-Holstein liegen bereits spezifische Ausgaben, Haushaltsansätze und Prognosen vor. Diese sind jedoch weder untereinander noch mit den historischen Münchner Fünfjahresrechnungen unmittelbar vergleichbar. Insbesondere fehlen vollständig erfasste interne Migrationsaufwände (Q13). Der Haushaltsumdruck 20/5418 enthält zusätzliche Planwerte für die Open-Source-Plattform; beide Ansätze umfassen neben Einführung beziehungsweise Weiterentwicklung auch laufenden Betrieb (Q52, S. 42).

Tabelle: Wirtschaftliche Kennzahlen Schleswig-Holsteins mit ihren jeweiligen Bezugsgrößen.

| **Betrag**               | **Bedeutung und Status**                                                                    | **Beleg**  |
|--------------------------|---------------------------------------------------------------------------------------------|------------|
| **4,02 Mio. €**          | E-Mail-Migrationsinfrastruktur und -lizenzen; spezifische Ausgaben                          | Q13, S. 3  |
| **\> 15 Mio. €**         | Kommunizierte Lizenzersparnis; Zeitraum in Q14 nicht explizit, Berichterstattung nennt 2026 | Q14, Q32   |
| 2,8 Mio. €               | Aufwendungen für weiterhin benötigte Microsoft-Office-Neulizenzen                           | Q58, S. 2  |
| **9 Mio. €**             | Angekündigte einmalige Investitionen für 2026                                               | Q14        |
| **26,48 / 24,59 Mio. €** | Planbudgets 2025 / 2026 für die Plattform; beide inkl. Betrieb und Weiterentwicklung        | Q52, S. 42 |
| **\> 5 Mio. €/Jahr**     | Erwartete strukturelle Einsparung spätestens ab 2030; Hypothese                             | Q13, S. 5  |
| **Unbekannt**            | Nicht erfasster interner Migrationsmehraufwand                                              | Q13        |

Ableitung: Eine Wirtschaftlichkeitsbetrachtung muss Gesamtkosten über den Lebenszyklus (Total Cost of Ownership, TCO) einem realistischen Alternativszenario gegenüberstellen. Neben Lizenzen und Investitionen sind Personal, Schulung, Prozessunterbrechungen, Parallelbetrieb, Support, Wartung und ein späterer Anbieterwechsel einzubeziehen. Der strategische Nutzwert sollte getrennt bewertet werden. Auf Basis der vorhandenen Zahlen lässt sich weder für Schleswig-Holstein noch für beide Fälle im direkten Vergleich eine belastbare Nettoersparnis oder Rendite berechnen; auch mögliche Überschneidungen der Budgetpositionen verbieten eine Addition.

## 4.8 Kooperation, Nachnutzung und Verstetigung

München veröffentlichte mit WollMux eine nachnutzbare Lösung und setzte auch nach der LiMux-Rückmigration Open-Source-Aktivitäten fort (Q06). Das zeigt, dass das Ende einer bestimmten Arbeitsplatzstrategie nicht sämtliche zuvor aufgebauten Fähigkeiten oder Softwareartefakte entwertet. Eine vollständige Isolation des Münchner Projekts ist aus den Quellen nicht abzuleiten.

Schleswig-Holstein profitiert heute von einem weiter entwickelten öffentlichen Open-Source-Ökosystem. Die OpenCoDE-GitLab-Gruppe (Q17) ermöglicht die öffentliche Bereitstellung von Artefakten; das Land dokumentiert Kooperationen mit Mecklenburg-Vorpommern und Thüringen (Q53, Q54). Die A12-Öffnung unter Beteiligung von ZenDiS und Dataport ist ein konkretes Beispiel (Q21). Das OSOR-Handbuch der Europäischen Kommission bietet ergänzende Orientierung für Beschaffung, Finanzierung, Governance und Zusammenarbeit mit Communities (Q55). Die Kooperationen und Veröffentlichungen belegen jedoch noch nicht Umfang und Dauer der tatsächlichen Nachnutzung.

Ableitung: Verwaltungen sollten offene Software nicht nur beziehen, sondern gemeinsame Pflege und Finanzierung mit anderen Nutzern organisieren. Dokumentation, klare Lizenzierung, verantwortliche Maintainer und Anschluss an bestehende Projekte sind dafür wichtige Voraussetzungen. Als messbare Größen kommen externe Beiträge, nachgewiesene Nachnutzung, Wartungsstatus und dokumentierte Anbieterwechsel in Betracht. Ein öffentliches Repository allein ist kein Nachhaltigkeitsnachweis.

## 4.9 Zusammenführung: Drei Ebenen des Transformationserfolgs

Die Analyse zeigt, dass viele der zunächst vermuteten Gegensätze nicht bestehen: Beide Projekte migrierten schrittweise, hatten zentrale Steuerungsstrukturen, betrieben Change-Management und mussten proprietäre Fachverfahren berücksichtigen. Schleswig-Holstein setzt bislang auf eine stärkere formelle Verankerung und einen breiteren Ökosystemansatz; deren langfristige Wirksamkeit ist jedoch noch nicht belegt. Die wesentlichen Ergebnisse lassen sich wie folgt zusammenführen.

| **Dimension**                    | **LiMux**                                                                                | **Schleswig-Holstein**                                                                                     |
|----------------------------------|------------------------------------------------------------------------------------------|------------------------------------------------------------------------------------------------------------|
| **Politik / Governance**         | Anfangs starker Rückhalt; später Kehrtwende und dokumentierte Steuerungsdefizite.        | Bislang Kontinuität; formelle Strukturen, OSPO; Wirksamkeit offen.                                         |
| **Migration / Architektur**      | Gestuft; eigene Anpassungen; verbleibende Fachabhängigkeiten.                            | Gestuft; plattformunabhängiges Zielbild; verbleibende Abhängigkeiten und dokumentierter Migrationsvorfall. |
| **Arbeitsfähigkeit / Akzeptanz** | Change-Maßnahmen vorhanden; Beschwerden dokumentiert.                                    | Change-Maßnahmen vorhanden; gemischte Befragungsergebnisse.                                                |
| **Wirtschaftlichkeit**           | Historische, teils widersprüchliche Planrechnungen; keine vollständige Vergleichsbilanz. | Lizenzersparnisse kommuniziert; langfristige Gesamtkosten offen.                                           |
| **Kooperation**                  | Nachnutzung einzelner Komponenten nachgewiesen.                                          | Breiterer Kooperationsansatz; tatsächliche Nachnutzung noch zu prüfen.                                     |

Auf dieser Basis schlagen wir ein eigenes analytisches Modell mit drei Erfolgsebenen vor. Die Ebenen sind keine empirisch validierte Skala und keine zwingend aufeinanderfolgenden Phasen. Sie sollen vermeiden, dass ein einzelner Migrationsindikator mit dem Gesamterfolg gleichgesetzt wird.

| **Erfolgsebene**                | **Leitfrage / mögliche Indikatoren**                                                                                                                       |
|---------------------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------|
| **1. Migrationserfolg**         | Wurden die vorgesehenen Systeme und Daten kontrolliert umgestellt? Zielerreichung, abgenommene Arbeitsplätze, Fehlerquoten.                                |
| **2. Organisatorischer Erfolg** | Kann die Verwaltung dauerhaft zuverlässig und effizient arbeiten? Prozessleistung, Servicequalität, Arbeitsfähigkeit, Akzeptanz.                           |
| **3. Strategischer Erfolg**     | Bleiben Gestaltungs- und Wechselmöglichkeiten langfristig erhalten? Praktische Austauschbarkeit, politische Verstetigung, Lebenszykluskosten, Nachnutzung. |

LiMux erreichte auf der ersten Ebene das ursprüngliche Migrationsziel, verlor jedoch später die politische Unterstützung für die gewählte Arbeitsplatzstrategie. Auf der zweiten Ebene bestehen sowohl dokumentierte Erfolge als auch Defizite; auf der dritten ist die dauerhafte Verstetigung dieser konkreten Strategie nicht gelungen. Das bedeutet nicht, dass sämtliche Beiträge zur digitalen Souveränität verloren gingen. Schleswig-Holstein verzeichnet erhebliche Migrationsfortschritte, liefert aber gemischte Hinweise zur Arbeitsfähigkeit und Akzeptanz. Der langfristige strategische Erfolg bleibt offen.

Grenzen der vergleichenden Aussage: Eine Stadtverwaltung der 2000er-Jahre und eine heutige Landesverwaltung unterscheiden sich in Aufgaben, Größe, technologischen Möglichkeiten, Kooperationsstrukturen und Beobachtungszeitraum. Der Unterschied in der formellen Verankerung kann auch durch unterschiedliche rechtliche Handlungsmöglichkeiten erklärt werden. Zudem stammen zahlreiche Befunde von Projektbeteiligten. Die Analyse identifiziert plausible Erfolgsbedingungen, kann aber keine kausalen Effektstärken oder empirisch validierte Rangfolge ermitteln. Die abgeleiteten Faktoren werden in Kapitel 5 nach ihrer Funktion und Kritikalität für den Transformationsverlauf gebündelt und in Kapitel 6 zu einem Vorgehensmodell verdichtet.

# 5. Lessons Learned – Die sechs Erfolgsprinzipien

Die in Kapitel 4 identifizierten Erfolgsbedingungen werden im Folgenden zu sechs handlungsorientierten Prinzipien verdichtet. Die Gegenüberstellung von Dos und Don’ts ist eine eigene Synthese der Fallstudien und der ergänzenden Literatur, keine empirisch geprüfte Rangfolge. Maßstab ist die dauerhafte Handlungsfähigkeit der Verwaltung, nicht die maximale Open-Source-Quote.

<table>
<colgroup>
<col style="width: 26%" />
<col style="width: 37%" />
<col style="width: 36%" />
</colgroup>
<thead>
<tr class="header">
<th><strong>Prinzip / Grundlage</strong></th>
<th><strong>DO – umsetzen</strong></th>
<th><strong>DON’T – vermeiden</strong></th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td><strong>1. Strategic Commitment<br />
Kap. 4.1; Q06, Q22, Q36–Q38</strong></td>
<td>Politischen Auftrag, Finanzierung und langfristige Ziele absichern; Kritik an der Umsetzung vom strategischen Ziel unterscheiden.</td>
<td>Die Strategie an einzelne Personen binden oder operative Probleme ignorieren.</td>
</tr>
<tr class="even">
<td><strong>2. Effective Governance<br />
Kap. 4.2; Q39–Q42, Q26</strong></td>
<td>Klare Zuständigkeiten, Entscheidungsrechte, Ressourcen und Eskalationswege festlegen.</td>
<td>Verantwortung ohne Befugnisse übertragen; zusätzliche Silos schaffen.</td>
</tr>
<tr class="odd">
<td><strong>3. Operational Continuity<br />
Kap. 4.3/4.5; Q07a, Q21, Q45</strong></td>
<td>Arbeitsfähigkeit, Fachverfahren, Datenschutz und Sicherheit durch Tests, Abnahmen und Rückfalloptionen absichern.</td>
<td>Systeme umstellen, obwohl kritische Prozesse nicht funktionieren; Kontrollen überspringen.</td>
</tr>
<tr class="even">
<td><strong>4. People First<br />
Kap. 4.6; Q07a, Q33–Q35, Q49</strong></td>
<td>Beschäftigte früh einbinden, kontinuierlich schulen, unterstützen und Feedback in Verbesserungen umsetzen.</td>
<td>Migration als reines IT-Projekt behandeln; Gewöhnung mit Zustimmung verwechseln.</td>
</tr>
<tr class="odd">
<td><strong>5. Economic Transparency<br />
Kap. 4.7; Q13, Q50, Q52</strong></td>
<td>Lebenszykluskosten und strategischen Nutzwert getrennt bewerten; Plan- und Ist-Kosten verfolgen.</td>
<td>Lizenzersparnis als Nettoersparnis ausgeben; interne Aufwände ausblenden.</td>
</tr>
<tr class="even">
<td><strong>6. Sovereignty by Design<br />
Kap. 4.4/4.8; Q04, Q06, Q44, Q53–Q55</strong></td>
<td>Austauschbare Komponenten, offene Standards, Exit-Fähigkeit und gemeinsame Softwarepflege etablieren.</td>
<td>Eine Herstellerabhängigkeit durch eine neue ersetzen; Sonderlösungen ohne Pflegekonzept schaffen.</td>
</tr>
</tbody>
</table>

## 5.1 Einordnung nach Funktion

| **Kategorie**          | **Schwerpunkt und Funktion**                                                                                                                  |
|------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------|
| Critical Requirements  | Politischer Auftrag, Finanzierung, Governance, Arbeitsfähigkeit und Informationssicherheit: unverzichtbare Voraussetzungen für eine Freigabe. |
| Success Drivers        | Change-Management, kontrollierte Migration und Wirtschaftlichkeitskontrolle: Voraussetzungen für eine wirksame Umsetzung.                     |
| Sustainability Drivers | Plattformunabhängigkeit, Exit-Fähigkeit, Kooperation und Nachnutzung: sichern den langfristigen strategischen Nutzen.                         |

Die Kategorien bezeichnen unterschiedliche Funktionen, keine zeitliche Reihenfolge und keine quantitativen Gewichte. Auch umsetzungs- und nachhaltigkeitsbezogene Aspekte sind früh einzuplanen; etwa kann die nachgewiesene Exit-Fähigkeit eine zwingende Architekturvorgabe sein. Die Zuordnung ist konzeptionell, aus den Befunden in Kapitel 4 abgeleitet.

# 6. Digital Sovereignty Blueprint – Der Weg zur digital souveränen Verwaltung

Das eigene, risikoorientierte Vorgehensmodell übersetzt die sechs Prinzipien in fünf Phasen. In Anlehnung an Coopers Stage-Gate-Ansatz aus der Produktentwicklung (Cooper, 1990; Q60) werden Übergänge anhand konkreter Ergebnisse und Freigabekriterien gesteuert. Die Phasen können sich für einzelne Teilprojekte wiederholen oder überlappen; die Freigabe einer Migrationswelle bleibt jedoch an die Erfüllung ihrer Kriterien gebunden. Die genannten Rollen sind beispielhaft und an die jeweilige Verwaltung anzupassen.

## 6.1 Fünf Phasen: Maßnahmen, Chancen, Risiken und Freigaben

Vor Beginn der Bestandsaufnahme sind ein initiales Mandat, eine verantwortliche Person und ausreichende Ressourcen für die Analyse erforderlich. Das Mandat verpflichtet noch nicht zur Migration; es ermöglicht zunächst die ergebnisoffene Prüfung der Optionen.

## 01 ASSESS – Ausgangslage verstehen

<table>
<colgroup>
<col style="width: 22%" />
<col style="width: 77%" />
</colgroup>
<thead>
<tr class="header">
<th><strong>Handlungsfeld</strong></th>
<th><strong>Konkretisierung</strong></th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td><strong>Maßnahmen</strong></td>
<td>IT-Landschaft, Fachverfahren, Geschäftsprozesse, Schnittstellen und Herstellerabhängigkeiten inventarisieren. Kritikalität, bestehende Kosten, Servicequalität und Stakeholder erfassen.</td>
</tr>
<tr class="even">
<td><strong>Chancen / Risiken</strong></td>
<td>Chancen: Modernisierungspotenziale, belastbare Ausgangswerte und frühzeitige Beteiligung.<br />
Risiken: Unbekannte Abhängigkeiten, verdeckte Personal- und Betriebskosten, unterschätzte Komplexität.</td>
</tr>
<tr class="odd">
<td><strong>Verantwortung / Ergebnis</strong></td>
<td>IT-Steuerung und Fachbereiche; Ergebnis: Inventar, Prozess- und Abhängigkeitsanalyse, Risikoregister und Ausgangswerte.</td>
</tr>
<tr class="even">
<td><strong>Gate 1</strong></td>
<td>Sind die kritischen Abhängigkeiten, Prozesse und Risiken ausreichend bekannt?</td>
</tr>
</tbody>
</table>

## 02 DESIGN – Strategie und Zielarchitektur entwickeln

<table>
<colgroup>
<col style="width: 22%" />
<col style="width: 77%" />
</colgroup>
<thead>
<tr class="header">
<th><strong>Handlungsfeld</strong></th>
<th><strong>Konkretisierung</strong></th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td><strong>Maßnahmen</strong></td>
<td>Politischen Auftrag und Finanzierung sichern; Governance, Entscheidungsrechte und Eskalationswege festlegen. Offene Standards, etablierte Alternativen, Exit-Fähigkeit, TCO-Szenarien, Migrations- und Change-Plan entwickeln.</td>
</tr>
<tr class="even">
<td><strong>Chancen / Risiken</strong></td>
<td>Chancen: Planungssicherheit, schnellere Entscheidungen, bessere Wechselmöglichkeiten.<br />
Risiken: Politischer Kurswechsel, Ressourcendefizite, neue Lock-ins, unrealistische Einsparversprechen.</td>
</tr>
<tr class="odd">
<td><strong>Verantwortung / Ergebnis</strong></td>
<td>Verwaltungsleitung, CIO und Programmmanagement; Ergebnis: Strategie, Zielarchitektur, Business Case, Roadmap sowie messbare Abnahmekriterien.</td>
</tr>
<tr class="even">
<td><strong>Gate 2</strong></td>
<td>Ist die Strategie politisch, finanziell, technisch und organisatorisch tragfähig?</td>
</tr>
</tbody>
</table>

## 03 VALIDATE – Lösungen unter realen Bedingungen erproben

<table>
<colgroup>
<col style="width: 22%" />
<col style="width: 77%" />
</colgroup>
<thead>
<tr class="header">
<th><strong>Handlungsfeld</strong></th>
<th><strong>Konkretisierung</strong></th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td><strong>Maßnahmen</strong></td>
<td>Repräsentative Pilotgruppen und vollständige Arbeitsabläufe testen; Beschäftigte schulen. Fachverfahren, Datenintegrität, Berechtigungen, Datenschutz, Sicherheit, Support und Wiederherstellung prüfen; Ergebnisse mit Ausgangswerten vergleichen.</td>
</tr>
<tr class="even">
<td><strong>Chancen / Risiken</strong></td>
<td>Chancen: Frühes Feedback, Erkennen von Kompatibilitätsproblemen, Aufbau von Kompetenzen.<br />
Risiken: Unrealistische Pilotumgebung, übersehene Fachverfahren, Produktivitätseinbußen, Datenverlust oder Fehlzuordnungen.</td>
</tr>
<tr class="odd">
<td><strong>Verantwortung / Ergebnis</strong></td>
<td>Projektleitung, Fachbereiche, Betrieb und Informationssicherheit; Ergebnis: Pilotnachweise, dokumentierte Einschränkungen, aktualisierter Migrationsplan.</td>
</tr>
<tr class="even">
<td><strong>Gate 3</strong></td>
<td>Sind Arbeitsfähigkeit, Sicherheit, Support und Wiederherstellbarkeit nachgewiesen?</td>
</tr>
</tbody>
</table>

## 04 TRANSFORM – Kontrolliert migrieren

<table>
<colgroup>
<col style="width: 22%" />
<col style="width: 77%" />
</colgroup>
<thead>
<tr class="header">
<th><strong>Handlungsfeld</strong></th>
<th><strong>Konkretisierung</strong></th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td><strong>Maßnahmen</strong></td>
<td>In Wellen entlang technischer Abhängigkeiten migrieren. Verbindliche Qualitätskontrollen, Daten- und Berechtigungsprüfungen, Support und Schulungen sicherstellen. Kosten, Servicequalität und Kapazitäten verfolgen; Ausnahmen begründen, befristen und überprüfen.</td>
</tr>
<tr class="even">
<td><strong>Chancen / Risiken</strong></td>
<td>Chancen: Begrenzte Fehlerauswirkungen, schnelleres Lernen und bedarfsgerechte Anpassungen.<br />
Risiken: Kumulierte Migrationsprobleme, Ausfälle, menschliche Fehler, Überlastung, dauerhafter Parallelbetrieb.</td>
</tr>
<tr class="odd">
<td><strong>Verantwortung / Ergebnis</strong></td>
<td>Programmmanagement, IT-Dienstleister und Fachverantwortliche; Ergebnis: abgenommene Organisationseinheiten und dokumentierte Restprobleme.</td>
</tr>
<tr class="even">
<td><strong>Gate 4</strong></td>
<td>Erfüllt die Welle alle verbindlichen Abnahmekriterien? Bei Abweichung keine nächste Welle ohne erneute Freigabe.</td>
</tr>
</tbody>
</table>

## 05 SUSTAIN – Digitale Souveränität dauerhaft sichern

<table>
<colgroup>
<col style="width: 22%" />
<col style="width: 77%" />
</colgroup>
<thead>
<tr class="header">
<th><strong>Handlungsfeld</strong></th>
<th><strong>Konkretisierung</strong></th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td><strong>Maßnahmen</strong></td>
<td>Betriebs- und Pflegeverantwortung verstetigen. Mit anderen Verwaltungen und Communities kooperieren; eigene Verbesserungen nach Möglichkeit upstream einbringen. Datenexport und Anbieterwechsel testen, Kosten und Akzeptanz evaluieren, Strategie regelmäßig überprüfen.</td>
</tr>
<tr class="even">
<td><strong>Chancen / Risiken</strong></td>
<td>Chancen: Skaleneffekte, gemeinsame Wartung und dauerhaft nutzbare Wechselmöglichkeiten.<br />
Risiken: Fehlende Wartungsressourcen, fragmentierte Sonderlösungen, schleichender Lock-in, Strategieverlust.</td>
</tr>
<tr class="odd">
<td><strong>Verantwortung / Ergebnis</strong></td>
<td>IT-Governance, Betriebsorganisation und ggf. OSPO; Ergebnis: dauerhaft betreibbare und möglichst austauschbare IT-Landschaft.</td>
</tr>
<tr class="even">
<td><strong>Review</strong></td>
<td>Regelmäßiger Review: Wird die digitale Souveränität tatsächlich erreicht und erhalten? Bei Defiziten erneute Analyse und Anpassung.</td>
</tr>
</tbody>
</table>

## 6.2 Entscheidungslogik und Umgang mit Abweichungen

Die Verwaltungsleitung bzw. die dafür mandatierte Programmsteuerung entscheidet an den Gates auf Grundlage der fachlichen, technischen und sicherheitsbezogenen Nachweise. Nicht jedes Problem rechtfertigt einen Abbruch, aber ein ungelöstes kritisches Risiko darf nicht durch andere Vorteile kompensiert werden.

| **Entscheidung**    | **Konsequenz**                                                                                                              |
|---------------------|-----------------------------------------------------------------------------------------------------------------------------|
| **GO**              | Kriterien erfüllt: nächste Phase bzw. Welle freigeben.                                                                      |
| **ADAPT**           | Behebbare Defizite: Maßnahmen anpassen, erneut prüfen und erst danach freigeben.                                            |
| **HOLD**            | Kritische Voraussetzungen fehlen: Migration aussetzen, Ressourcen oder Voraussetzungen nachbessern.                         |
| **ROLLBACK / EXIT** | Risiken nicht vertretbar: auf getesteten vorherigen Zustand zurückfallen, sofern anwendbar, oder alternative Lösung wählen. |

## 6.3 Erfolgsmessung und wissenschaftliche Herleitung

Das Drei-Ebenen-Modell aus Kapitel 4.9 dient als gemeinsamer Bewertungsrahmen. Vor der Pilotierung sind für die relevanten Indikatoren Ausgangswerte, Zielwerte, verbindliche Grenzwerte, Messintervalle und Verantwortliche festzulegen. Kritische Funktions-, Datenschutz- und Sicherheitsanforderungen wirken als Ausschlusskriterien für die Freigabe, nicht als verrechenbare Punkte in einer Gesamtnote.

| **Erfolgsebene**             | **Mögliche Indikatoren**                                                                                                                                                                                                                                                                              |
|------------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| **Migrationserfolg**         | Migrationsfortschritt, Anteil fachlich abgenommener Prozesse und Systeme, Fehlerquote, erfolgreich getestete Wiederherstellung.                                                                                                                                                                       |
| **Organisatorischer Erfolg** | Mitarbeiterakzeptanz, Prozessbearbeitungszeit, Systemverfügbarkeit, Supportfälle und Lösungszeiten, Arbeitsfähigkeit kritischer Prozesse.                                                                                                                                                             |
| **Strategischer Erfolg**     | Lebenszykluskosten gegenüber dem Alternativszenario, nachgewiesene Austauschbarkeit, Datenportabilität, eigene Kompetenzen und tatsächliche Nachnutzung. Hinzu kommen Einflussmöglichkeiten auf Anbieter, etwa verfügbare alternative Dienstleister und vertraglich abgesicherte Wechselrechte (Q04). |

## 6.4 Rückbindung an die Fallstudien

Die folgenden Zuordnungen zeigen, wie dokumentierte Beobachtungen in das Vorgehensmodell übersetzt werden. Sie belegen nicht, dass die vorgeschlagenen Maßnahmen in jedem Fall einen Erfolg herbeigeführt hätten.

| **Beobachtung / Beleg**                                          | **Konsequenz im Blueprint**                                                        |
|------------------------------------------------------------------|------------------------------------------------------------------------------------|
| **Politische Kehrtwende bei LiMux (Q06, Q08b)**                  | Strategic Commitment; politischer Auftrag und regelmäßiger Review.                 |
| **Defizite der Münchner IT-Organisation (Q39)**                  | Effective Governance; Mandate und Entscheidungsrechte in Phase 2.                  |
| **790 betroffene E-Mail-Konten in SH (Q45, Q46)**                | Verbindliche Quality Gates, Kontrollen und erprobte Rückfalloptionen in Phase 3/4. |
| **Fortbestehende Fachverfahrensabhängigkeiten (Q07a, Q21, Q15)** | Prozessbasierte Inventarisierung, Pilotierung und begründete Ausnahmen.            |
| **49 % positive, 41 % negative Bewertungen (Q33–Q35)**           | Kontinuierliches Change-Management und getrennte Akzeptanzmessung.                 |
| **Nicht vollständig erfasster interner Aufwand (Q13)**           | TCO-Baseline, Alternativszenarien und laufende Kostenkontrolle.                    |
| **Plattformunabhängigkeit als Ziel (Q44, Q48)**                  | Sovereignty by Design und regelmäßige Überprüfung der Exit-Fähigkeit.              |
| **WollMux und OpenCoDE (Q06, Q17, Q53–Q55)**                     | Gemeinsame Pflege, Kooperation und Nachnutzung im Regelbetrieb.                    |

Methodische Einordnung: Der Blueprint ist ein aus zwei unterschiedlich gelagerten Fallstudien und ergänzender Literatur abgeleitetes konzeptionelles Referenzmodell. Die fünf Phasen, funktionalen Kategorien, konkrete Gate-Ausgestaltung und Kennzahlen sind Vorschläge dieser Arbeit. Weder ihre Reihenfolge noch die Wirksamkeit einzelner Maßnahmen sind empirisch validiert. Eine Anwendung in weiteren Verwaltungen und ein Vergleich der Ergebnisse wären notwendige Schritte zur Evaluation.

# Fazit – Souveränität ist mehr als ein Betriebssystem

Die Abhängigkeit der öffentlichen Verwaltung von einzelnen Technologieanbietern stellt nicht nur ein wirtschaftliches oder technisches Risiko dar, sondern betrifft letztlich die staatliche Handlungsfähigkeit. Open-Source-Software bietet die Möglichkeit, bestehende Abhängigkeiten zu reduzieren, eigene Gestaltungskompetenzen aufzubauen und langfristig technologische Entscheidungsfreiheit zu gewinnen. Der Einsatz offener Software allein garantiert jedoch noch keine digitale Souveränität.

Der Vergleich des Münchner LiMux-Projekts mit der laufenden Open-Source-Transformation Schleswig-Holsteins verdeutlicht, dass Erfolg und Misserfolg solcher Vorhaben nicht allein durch die Auswahl der eingesetzten Technologien bestimmt werden. München erreichte seine ursprünglichen Migrationsziele, gab die gewählte Arbeitsplatzstrategie jedoch später auf. Die ausgewerteten Quellen legen nahe, dass politische, organisatorische und technische Faktoren zur Abkehr beitrugen. Ihre relative Bedeutung lässt sich anhand der verfügbaren Daten nicht abschließend bestimmen. Schleswig-Holstein begegnet vergleichbaren Herausforderungen heute unter anderem durch eine stärkere institutionelle Verankerung, eine plattformunabhängige Zielarchitektur und einen verwaltungsübergreifenden Ökosystemansatz. Gleichzeitig zeigen technische Zwischenfälle, gemischte Mitarbeiterbewertungen und offene Wirtschaftlichkeitsfragen, dass auch diese Transformation mit erheblichen Herausforderungen verbunden ist.

Als zentrale Erkenntnis der Untersuchung ergibt sich daher die Notwendigkeit, zwischen drei Ebenen des Transformationserfolgs zu unterscheiden: dem technischen Migrationserfolg, dem organisatorischen Erfolg und dem langfristigen strategischen Erfolg. Eine abgeschlossene Softwaremigration ist demnach nicht zwangsläufig mit einer erfolgreichen Transformation gleichzusetzen.

Auf Grundlage der vergleichenden Analyse wurden sechs Erfolgsprinzipien abgeleitet: langfristige politische Unterstützung (Strategic Commitment), klare Zuständigkeiten (Effective Governance), Arbeitsfähigkeit und Sicherheit (Operational Continuity), Einbindung der Beschäftigten (People First), Kostentransparenz (Economic Transparency) sowie langfristige technologische Gestaltungsfreiheit (Sovereignty by Design).

Mit dem entwickelten Digital Sovereignty Blueprint werden diese Erkenntnisse in ein praxisorientiertes Vorgehensmodell überführt. Es soll öffentlichen Verwaltungen dabei helfen, vergleichbare Transformationen strukturiert vorzubereiten, risikoorientiert umzusetzen und anhand definierter Erfolgskriterien zu evaluieren. Dabei steht nicht die möglichst vollständige Ablösung proprietärer Software im Vordergrund, sondern die nachhaltige Verbesserung der eigenen Handlungs- und Entscheidungsfähigkeit.

Die Aussagekraft ist begrenzt: Beide Fälle unterscheiden sich hinsichtlich Verwaltungsebene, technologischer Rahmenbedingungen und Beobachtungszeitraum. Der langfristige Erfolg und die Gesamtwirtschaftlichkeit Schleswig-Holsteins bleiben offen. Die Unilog-Originalstudie, die vollständige Beschäftigtenbefragung, Teile der Münchner IT-Untersuchung sowie vergleichbare Langzeitdaten lagen nicht vollständig vor. Die OpenCoDE-Repositories wurden nicht im Detail untersucht. Das Vorgehensmodell bedarf einer empirischen Validierung.

Digitale Souveränität ist daher nicht als einmalig erreichbarer Projektzustand, sondern als dauerhafte strategische und organisatorische Aufgabe zu verstehen.

Bezogen auf das eingangs dargestellte Worst-Case-Szenario muss eine Verwaltung nicht alles selbst betreiben, aber ihre Abhängigkeiten kontrollieren und ihre Leistungen auch unter veränderten Rahmenbedingungen zuverlässig erbringen können.

**Digitale Souveränität bedeutet nicht, auf niemanden angewiesen zu sein. Sie bedeutet, selbst entscheiden zu können, von wem man abhängig ist – und diese Entscheidung bei Bedarf mit vertretbarem Aufwand ändern zu können.**

# Literaturverzeichnis

Quellen nach Themenbereichen. Autor-Jahr-Belege und stabile IDs ermöglichen die Zuordnung der Aussagen. Stand: 17. Dezember 2026.

## Grundlagen und Risiken

**Q01** PwC Strategy& (Germany) GmbH. (2019). Strategische Marktanalyse zur Reduzierung von Abhängigkeiten von einzelnen Software-Anbietern. Abschlussbericht im Auftrag des BMI.

<https://www.strategyand.pwc.com/de/de/branchen/oeffentlicher-sektor/strategyand-reduzierung-abhaengigkeiten-software-anbieter.pdf>

**Q02** European Data Protection Supervisor (EDPS). (2024, 11. März). European Commission’s use of Microsoft 365 infringes data protection law for EU institutions and bodies.

<https://www.edps.europa.eu/system/files/2024-03/EDPS-2024-05-European-Commission_s-use-of-M365-infringes-data-protection-rules-for-EU-institutions-and-bodies_EN.pdf>

**Q03** European Data Protection Supervisor (EDPS). (2025, 28. Juli). European Commission brings use of Microsoft 365 into compliance with data protection rules for EU institutions and bodies. \[Pressemitteilung; ergänzend Zusammenfassung der isländischen Datenschutzbehörde.\].

<https://www.edps.europa.eu/system/files/2025-07/2025-07-28_Press-Release_EDPS_Microsoft_EC_in_compliance_EN.pdf>

**Q04** IT-Planungsrat. (2021). Strategie zur Stärkung der Digitalen Souveränität für die IT der Öffentlichen Verwaltung (Version 1.0; Beschluss 2021/09). FITKO.

<https://www.it-planungsrat.de/fileadmin/beschluesse/2021/Beschluss2021-09_Strategie_zur_Staerkung_der_digitalen_Souveraenitaet.pdf>

**Q05** Europäische Kommission. (2021). Study about the impact of open source software and hardware on technological independence, competitiveness and innovation in the EU economy. \[Studienübersicht, nicht vollständige Auswertung.\].

<https://digital-strategy.ec.europa.eu/en/library/study-about-impact-open-source-software-and-hardware-technological-independence-competitiveness-and>

**Q28** Free Software Foundation Europe (FSFE). (o. D.). What is Free Software. Abschnitt The Four Freedoms.

<https://fsfe.org/freesoftware/>

**Q29** Open Source Initiative (OSI). (2007). The Open Source Definition (Version 1.9; Webseite aktualisiert 2024).

<https://opensource.org/osd>

**Q30** Apache Logging Services. (o. D.). Security. Abschnitt CVE-2021-44228.

<https://logging.apache.org/security.html>

## Fallstudie München

**Q06** Adach, O. (2024, 31. Januar). Munich’s long history with open source in public administration. European Commission, Open Source Observatory.

<https://interoperable-europe.ec.europa.eu/collection/open-source-observatory-osor/document/munichs-long-history-open-source-public-administration>

**Q07a** Gerloff, K. (2008, 22. August). Declaration of independence: The LiMux project in Munich. European Commission, Open Source Observatory.

<https://interoperable-europe.ec.europa.eu/de/node/135077>

**Q08** Landeshauptstadt München. (2017). Ausplanung des IT-Gutachtens zur Neuorganisation der städtischen Informations- und Telekommunikationstechnik. Sitzungsvorlage 14-20/V09983. \[Dokumentenverzeichnis bei München Transparent.\].

<https://www.muenchen-transparent.de/antraege/4642491>

**Q08b** Landeshauptstadt München. (2017, 24. November). Stadtrat beschließt Neuorganisation der städtischen IT. Rathaus Umschau (Ausgabe 223), S. 3–4.

<https://ru.muenchen.de/pdf/2017/ru-2017-11-24.pdf#page=3>

**Q09** Dobusch, L. (2008). Migration discourse structures: Escaping Microsoft’s desktop path. In B. Russo, E. Damiani, S. A. Hissam, B. Lundell & G. Succi (Hrsg.), Open Source Development, Communities and Quality (S. 223–235). Springer.

<https://dl.ifip.org/db/conf/oss/oss2008/Dobusch08.pdf>

**Q10** Landeshauptstadt München. (2014, 16. Oktober). Rathaus Umschau (Ausgabe 196), S. 21, 25. Antworten auf Stadtratsanfragen.

<https://ru.muenchen.de/pdf/2014/ru-2014-10-16.pdf>

**Q10a** Landeshauptstadt München. (2013, 12. Dezember). LiMux Projektabschluss: Software-Evolution hat sich bewährt. Rathaus Umschau (Ausgabe 237), S. 4–5.

<https://info.muenchen.de/pia/Archiv/RathausUmschauArchiv/2013/237.pdf>

## Fallstudie Schleswig-Holstein

**Q11** Land Schleswig-Holstein. (2025a, 3. April). Open-Source-Strategie. \[Übersicht zur Open Innovation und Open Source Strategie, November 2024.\].

<https://www.schleswig-holstein.de/DE/landesregierung/themen/digitalisierung/linux-plus1/Projekt/open-source-strategie>

**Q12** Land Schleswig-Holstein. (2025b, 16. Mai). Der moderne Verwaltungsarbeitsplatz.

<https://www.schleswig-holstein.de/DE/landesregierung/themen/digitalisierung/linux-plus1/Projekt/verwaltungsarbeitsplatz>

**Q26** Land Schleswig-Holstein. (2025c, 25. Juni). Land startet eigenes Open Source Program Office.

<https://www.schleswig-holstein.de/DE/landesregierung/ministerien-behoerden/I/Presse/PI/2025/cds/250625_open-source-program-office>

**Q16** Land Schleswig-Holstein. (2025d, 6. Oktober). Mailsystem der Landesverwaltung komplett auf Open Source umgestellt.

<https://www.schleswig-holstein.de/DE/landesregierung/ministerien-behoerden/I/Presse/PI/2025/cds/251006_cds_ox>

**Q14** Land Schleswig-Holstein. (2025e, 4. Dezember). Digitale Souveränität ist möglich und wirtschaftlich.

<https://www.schleswig-holstein.de/DE/landesregierung/ministerien-behoerden/I/_startseite/Artikel2025/IV/251204_cds_digitale_souveraenitaet>

**Q13** Schleswig-Holsteinischer Landtag. (2025, 21. Oktober). Kosten für die Umstellung auf Open Source. Kleine Anfrage und Antwort der Landesregierung (Drucksache 20/3678), insbesondere S. 1–3, 5.

<https://www.landtag.ltsh.de/infothek/wahl20/drucks/03600/drucksache-20-03678.pdf>

<https://e-lissh.landtag.ltsh.de/infothek/wahl20/drucks/03600/drucksache-20-03678.pdf>

**Q15** Land Schleswig-Holstein. (2026a, 19. September). Staatskanzlei nutzt Linux – nächster Meilenstein auf dem Weg zur digitalen Unabhängigkeit.

<https://www.schleswig-holstein.de/DE/landesregierung/ministerien-behoerden/I/Presse/PI/2026/cds/260919_cds_linux_stk>

**Q21** Land Schleswig-Holstein. (2026c, 7. Juli). Land löst Microsoft Access ab: Für offene Lösungen und moderne Fachverfahren in Schleswig-Holstein.

<https://www.schleswig-holstein.de/DE/landesregierung/ministerien-behoerden/I/Presse/PI/2026/cds/260707_abloesung_microsoft_access>

**Q21a** Land Schleswig-Holstein. (2026d, 11. August). Land stellt Telefonie auf moderne Open-Source-Lösung OSKAR um.

<https://www.schleswig-holstein.de/DE/landesregierung/ministerien-behoerden/I/Presse/PI/2026/cds/260811_viakom_cds>

**Q17** OpenCoDE. (o. D.). Schleswig-Holstein \[GitLab-Gruppenübersicht\].

<https://gitlab.opencode.de/sh>

**Q27** Dataport. (2025, 7. August). Fehler bei E-Mail-Migration: Dataport arbeitet an Wiederherstellung der Arbeitsfähigkeit.

<https://www.dataport.de/pressemitteilung/fehler-bei-e-mail-migration-dataport-arbeitet-an-wiederherstellung-der-arbeitsfaehigkeit/>

**Q19a** Schmidt, A. (2025, 8. Oktober; aktualisierter Stand). Open Source beim Land kommt voran – weiter Kritik von der Justiz. NDR.

<https://www.ndr.de/nachrichten/schleswig-holstein/open-source-beim-land-kommt-voran-weiter-kritik-von-der-justiz,opensource-118.html>

**Q31** Gewerkschaft der Polizei Schleswig-Holstein (GdP). (2025, 14. August). Digitalstrategie sorgt für Umsetzungschaos.

<https://www.gdp.de/schleswig-holstein/de/stories/2025/08/digitalstrategie-sorgt-fuer-umsetzungschaos>

**Q32** Bickel, J. (2025, 4. Dezember). Schleswig-Holstein spart Millionen durch Microsoft-Ausstieg. Kieler Nachrichten.

<https://www.kn-online.de/schleswig-holstein/open-source-statt-microsoft-schleswig-holstein-spart-millionen-G7SUXTH42BBE3FGJC7VQQU4LTA.html>

**Q33** OpenTalk. (2026, 3. November). How open source is being accepted in Schleswig-Holstein.

<https://opentalk.eu/en/news/how-open-source-being-accepted-schleswig-holstein>

**Q34** Deutsche Presse-Agentur (dpa). (2026, 6. Oktober). 49 Prozent sehen Open Source in Landesverwaltung positiv. T-Online.

<https://www.t-online.de/region/kiel/id_101468602/49-prozent-sehen-open-source-in-landesverwaltung-positiv.html>

**Q35** move-online. (2026, 6. November). Open Source gemeinsam voranbringen.

<https://www.move-online.de/k21-meldungen/open-source-gemeinsam-voranbringen/>

## Vergleichende Analyse: Politik, Governance und Transformation

**Q22** Van Loon, A., & Toshkov, D. (2015). Adopting open source software in public administration: The importance of boundary spanners and political commitment. Government Information Quarterly, 32(2), 207–215.

<https://www.dimiter.eu/Publications_files/OSS%20adoption%2015.html>

**Q36** Land Schleswig-Holstein. (2022). Digitalisierungsgesetz. Gesetz- und Verordnungsblatt für Schleswig-Holstein, Nr. 5, 14. April 2022, S. 285 ff. (§ 7 EGovG: S. 289).

<https://www.schleswig-holstein.de/DE/landesregierung/ministerien-behoerden/IV/Service/GVOBl/GVOBl/2022/gvobl_5_2022.pdf?__blob=publicationFile&v=2#page=9>

<https://www.umwelt-online.de/regelwerk/allgemei/laender/sh/z22_0285.htm>

**Q37** CDU Schleswig-Holstein & Bündnis 90/Die Grünen Schleswig-Holstein. (2022, 22. Juni). Koalitionsvertrag 2022–2027, Abschnitt Digitale Souveränität.

<https://www.cdu-sh.de/sites/www.cdu-sh.de/files/koalitionsvertrag_2022-2027_.pdf#page=217>

**Q38** FDP-Landtagsfraktion Schleswig-Holstein. (2025, 24. September). Bernd Buchholz zu TOP 39A: Die Verantwortung für die Open Source-Umstellung liegt bei der Landesregierung. Schleswig-Holsteinischer Landtag.

<https://www.landtag.ltsh.de/presseticker/2025-09-24-17-56-06-3ef5/>

<https://landtagsreden.de/sh/sitzung/20096>

**Q39** Accenture. (2016, 7. April). Externe Untersuchung der IT der Landeshauptstadt München (LHM): Zwischenbericht (Version 1.1), S. 4–8.

<https://interoperable-europe.ec.europa.eu/sites/default/files/document/2016-04/accenture_munchen.pdf>

**Q40** Landesregierung Schleswig-Holstein, Zentrales IT-Management SH. (2020). Standardrollen für Planung und Umsetzung von IT-Vorhaben/-Verfahren in der Landesverwaltung Schleswig-Holstein (Version 2.0), S. 8.

<https://transparenz.schleswig-holstein.de/dataset/191f123e-f2cd-4316-a4ad-7d4dc70ad6fb/resource/5a18d098-adc8-49f5-ae8c-ab75d2f53e6e/download/cio-rv_standardrollen-itsh_v-2-0_20200301_barfrei_red5675053063867000137.pdf>

**Q41** Land Schleswig-Holstein. (2023, 3. November). Kontakt – Open-Source-Strategie Schleswig-Holstein.

<https://www.schleswig-holstein.de/DE/landesregierung/themen/digitalisierung/linux-plus1/Kontakt>

**Q42** Land Schleswig-Holstein. (2023, September). Digitalstrategie Schleswig-Holstein (Kap. 5.1–5.2).

<https://www.schleswig-holstein.de/DE/landesregierung/themen/digitalisierung/digitalisierung-zukunftsthema/Digitale-Verwaltung/digitalstrategie/_documents/digitalstrategie_barrierefrei.pdf?__blob=publicationFile&v=4>

**Q43** Land Schleswig-Holstein. (2026, 19. März). Minister Schrödter zum Digitalisierungsbeschleunigungsgesetz: Ziel ist eine moderne, digitalisierte Verwaltung.

<https://www.schleswig-holstein.de/DE/landesregierung/ministerien-behoerden/I/Presse/PI/2026/cds/260319_digitalisierungsbeschleunigungsgesetz>

**Q44** Land Schleswig-Holstein. (2022). Linux-Arbeitsplatz für die öffentliche Verwaltung, S. 63–66, 90–93.

<https://www.schleswig-holstein.de/mm/downloads/LinuxArbeitsplatz/ZIT_LINUX_Studie_2022_WEB_barrierefrei.pdf>

**Q45** Schleswig-Holsteinischer Landtag. (2025, 7. Oktober). Datenschutz im Rahmen der Umstellung auf Open Source (Drucksache 20/3628). Anlage: Dataport (2025, 15. August), Abschlussbericht zum Sicherheitsvorfall.

<https://www.landtag.ltsh.de/infothek/wahl20/drucks/03600/drucksache-20-03628.pdf>

<https://e-lissh.landtag.ltsh.de/infothek/wahl20/drucks/03600/drucksache-20-03628.pdf>

**Q46** Schleswig-Holsteinischer Landtag (2025). Fehler im Rahmen der Migration, Umdruck 20/5107.

<https://www.landtag.ltsh.de/infothek/wahl20/umdrucke/05100/umdruck-20-05107.pdf>

<https://e-lissh.landtag.ltsh.de/infothek/wahl20/umdrucke/05100/umdruck-20-05107.pdf>

**Q47** Brenner, W., Brenner, B., & van Giffen, B. (2026, 19. Juni). Interview with Dirk Schrödter and Volker Pötzsch on “Digital Sovereignty: A Question of National Security?” Business & Information Systems Engineering.

<https://doi.org/10.1007/s12599-026-01006-z>

**Q48** Land Schleswig-Holstein (2024, 22. Februar). Säulen des digital souveränen Open-Source-Arbeitsplatzes.

<https://www.schleswig-holstein.de/DE/landesregierung/themen/digitalisierung/linux-plus1/Projekt/projekte>

**Q49** Rossi, B., Russo, B., & Succi, G. (2012). Adoption of free/libre open source software in public organizations: Factors of impact. Information Technology & People, 25(2), 156–187.

<https://doi.org/10.1108/09593841211232677>

<https://www.muni.cz/en/research/publications/1202159>

**Q50** Rojas, M., & Polzer, T. (2012). Kann der öffentliche Sektor mit Open-Source-Software Einsparungen erzielen? In H. Fritzlar, A. Huber & A. Rudl (Hrsg.), Open Source im öffentlichen Sektor: flexibler, sicherer, günstiger. Was der öffentliche Sektor von dem Zukunftstrend lernen kann (S. 53–63). Verlag Werner Hülsbusch. (Sekundärwiedergabe der Unilog-Studie.).

<https://opensaar.de/wp-content/uploads/Fritzlar-Huber-Rudl-2012-Open-Source-im-Public-Sector-192S.pdf>

**Q51** Dobusch, L. (2008). Escaping path dependency: Adoption of network effect technologies as organisational innovation \[Konferenzmanuskript\]. Wissenschaftliche Kommission Organisation, 21.–22. Februar 2008, S. 13–14.

<https://www.wiwiss.fu-berlin.de/forschung/pfadkolleg/Archiv/_NEU_Veranstaltungen/konferenzen/conference2008/conference_papers/Dobusch.pdf>

**Q52** Schleswig-Holsteinischer Landtag. (2025, 19. Oktober). Antworten der Landesregierung zu den Fragen der Fraktionen zum Haushaltsentwurf 2026, Epl. 14 sowie Kap. 1614 (Umdruck 20/5418), S. 42.

<https://www.landtag.ltsh.de/infothek/wahl20/umdrucke/05400/umdruck-20-05418.pdf>

<https://e-lissh.landtag.ltsh.de/infothek/wahl20/umdrucke/05400/umdruck-20-05418.pdf>

**Q53** Land Schleswig-Holstein (03.09.2026). Gelebte Kooperation: Mecklenburg-Vorpommern und Schleswig-Holstein stärken die digitale Souveränität.

<https://www.schleswig-holstein.de/DE/landesregierung/ministerien-behoerden/I/Presse/PI/2026/cds/260903_zusammenarbeit_mv_souveraenitaet>

**Q54** Land Schleswig-Holstein (22.09.2026). Kooperation für eine digitale Verwaltung.

<https://www.schleswig-holstein.de/DE/landesregierung/ministerien-behoerden/I/_startseite/Artikel2026/III/260922_cds_zusammenarbeit_thueringen>

**Q55** Europäische Kommission, Open Source Observatory (2026). Updated OSOR Handbook published.

<https://interoperable-europe.ec.europa.eu/collection/open-source-observatory-osor/news/updated-osor-handbook-published>

<https://interoperable-europe.ec.europa.eu/collection/open-source-observatory-osor/reports-and-guidelines>

**Q56** Schleswig-Holsteinischer Landtag. (2026, 3. Dezember). Entwurf eines Gesetzes zur Beschleunigung der Digitalisierung: Bericht und Beschlussempfehlung (Drucksache 20/5030).

<https://sh.parlamente.org/drucksache/20/5030>

<https://e-lissh.landtag.ltsh.de/infothek/wahl20/drucks/05000/drucksache-20-05030.pdf>

**Q57** Schleswig-Holsteinischer Landtag. (2026). Entwurf eines Gesetzes zur Beschleunigung der Digitalisierung (Digitalisierungsbeschleunigungsgesetz; Drucksache 20/4202).

<https://www.landtag.ltsh.de/infothek/wahl20/drucks/04200/drucksache-20-04202.pdf>

**Q58** Schleswig-Holsteinischer Landtag. (2026, 5. Januar). Microsoft Office in der Landesverwaltung: Deinstallation, Neu-Lizenzierungsrate und Weiterentwicklung von Open Source Lösungen (Drucksache 20/3911), S. 2, 5.

<https://www.landtag.ltsh.de/infothek/wahl20/drucks/03900/drucksache-20-03911.pdf>

**Q59** Land Schleswig-Holstein. (2026). Digitalstrategie Schleswig-Holstein 2026: Digitale Verwaltung. Gesellschaftliche Wirkung. S. 70.

<https://transparenz.schleswig-holstein.de/dataset/a3d36fe5-ac75-4802-820e-ca21155faa8e/resource/77348203-5e32-43de-b189-331b4f97bc4c/download/digitalstrategiesh2026.pdf>

**Q60** Cooper, R. G. (1990). Stage-gate systems: A new tool for managing new products. Business Horizons, 33(3), 44–54.

<https://doi.org/10.1016/0007-6813(90)90040-I>

Hinweis zur Quellenbasis: Die Untersuchung ist explorativ. Q50 gibt die historische Unilog-Kalkulation sekundär wieder. Q22, Q49 und Q55 wurden anhand von Ergebniszusammenfassungen bzw. Übersichten ausgewertet; Q06, Q07a, Q09, Q19a, Q32, Q37–Q39 und Q44 waren nicht durchgängig im Volltext unabhängig überprüfbar. Die Quellenangaben orientieren sich an APA 7 und enthalten zusätzlich projektbezogene IDs. Die alternative Erreichbarkeit parlamentarischer Dokumente kann variieren.
