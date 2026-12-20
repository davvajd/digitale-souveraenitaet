import type { EvidenceRef, FactStatus } from './types';

/** Qualitative Kernaussagen der Oberfläche. Zahlen kommen aus facts.ts. */
const e = (sourceId: string, locator?: string): EvidenceRef => ({ sourceId, locator });

export type Claim = {
  id: string;
  surface: string;
  context?: string;
  status: FactStatus;
  evidence: EvidenceRef[];
  topic: string;
};

// ── 01 WHY ───────────────────────────────────────────────────────────────
export type WhyView = 'overview' | 'geo' | 'eco' | 'data' | 'tech' | 'whatif' | 'open';
export const whyClaims: Record<WhyView, Claim & { label: string }> = {
  overview: { id: 'why-overview', label: 'Überblick', status: 'reported', topic: 'marktanalyse-edps',
    surface: 'Viele Funktionen hängen eng an einem einzigen Ökosystem.', evidence: [e('Q01', 'S. 3')] },
  geo: { id: 'why-geo', label: 'Geopolitik', status: 'reported', topic: 'marktanalyse-edps',
    surface: 'Wenige große Anbieter, darunter US-Konzerne wie Microsoft, unterliegen einem anderen Rechtsraum.',
    context: 'Die Herkunft allein entscheidet weder über Sicherheit noch über Zuverlässigkeit.', evidence: [e('Q01', 'S. 3'), e('Q02'), e('Q03')] },
  eco: { id: 'why-eco', label: 'Wirtschaft', status: 'derived', topic: 'lock-in',
    surface: 'Vendor-Lock-in: Je aufwendiger der Wechsel, desto schwächer die Verhandlungsposition.',
    context: 'Gemeint ist die Bindung an einen Anbieter, die einen Wechsel erheblich erschwert.', evidence: [e('Q01', 'S. 3'), e('Q04', 'S. 6–7')] },
  data: { id: 'why-data', label: 'Daten & Sicherheit', status: 'reported', topic: 'sicherheit-daten',
    surface: 'Betrieb, Zugriff und Rechtsraum entscheiden, wer Daten wirklich kontrolliert.',
    context: '2024 beanstandete die EU-Datenschutzaufsicht Microsoft 365 bei der EU-Kommission, 2025 war es behoben.', evidence: [e('Q02'), e('Q03'), e('Q04', 'S. 6')] },
  tech: { id: 'why-tech', label: 'Technologie', status: 'reported', topic: 'lock-in',
    surface: 'Formate, Makros und Schnittstellen können einen Wechsel blockieren, selbst wenn es Alternativen gibt.', evidence: [e('Q06'), e('Q07a')] },
  whatif: { id: 'why-whatif', label: 'Was wäre, wenn …?', status: 'hypothetical', topic: 'forschungsfrage',
    surface: 'Gedankenexperiment: Ein zentraler Dienst fällt weg. Wohin könnten wir jetzt wechseln?', evidence: [] },
  open: { id: 'why-open', label: 'Und mit Wahlfreiheit?', status: 'derived', topic: 'souveraenitaet',
    surface: 'Offene Standards und austauschbare Bausteine schaffen Wechselmöglichkeiten.',
    context: 'Open Source heißt nutzen, prüfen, ändern, teilen. Souveränität garantiert das nicht.', evidence: [e('Q04', 'S. 1, 6'), e('Q28'), e('Q29')] },
};
export const whyPerspectives: WhyView[] = ['geo', 'eco', 'data', 'tech'];

// ── 02 PROJECTS ──────────────────────────────────────────────────────────
export type CaseId = 'muc' | 'sh';
export type Station = { id: string; year: string; label: string; text: string; caveat?: string; evidence: EvidenceRef[]; topic: string };
export const projects: Record<CaseId, { name: string; place: string; period: string; question: string; heroFact: string; stations: Station[] }> = {
  muc: {
    name: 'LiMux', place: 'München', period: '2003 bis 2017', question: 'Kann eine Großstadt auf Linux umsteigen?', heroFact: 'muc-ist',
    stations: [
      { id: '2003', year: '2003', label: 'Entscheidung', topic: 'limux-vision', evidence: [e('Q07a'), e('Q10a', 'S. 4–5')],
        text: 'Der Support für Windows NT 4 endet. Der Stadtrat entscheidet sich am 28. Mai für freie Software.' },
      { id: '2005', year: '2004/05', label: '12.000 als Ziel', topic: 'limux-vision', evidence: [e('Q10a', 'S. 4–5'), e('Q07a')],
        text: 'Auftrag 2004, Start 2005: Linux, freie Bürosoftware, Vorlagen und Prozesse.' },
      { id: '2013', year: '2013', label: '14.663 erreicht', topic: 'limux-erfolge', evidence: [e('Q10', 'S. 25'), e('Q10a', 'S. 4–5')],
        text: 'Das Ziel ist um rund 22 % übertroffen. Am 11. Oktober wird das Projekt formal abgenommen.' },
      { id: '2017', year: '2017', label: 'Strategiewechsel', topic: 'limux-kehrtwende', evidence: [e('Q08b', 'S. 3–4'), e('Q06')],
        text: 'Im November beschließt der Stadtrat eine IT-Neuorganisation mit Ausrichtung auf Windows 10.',
        caveat: 'Beschluss, nicht Datum der Rückmigration. Plausible Gründe: Technik, Organisation, Politik.' },
    ],
  },
  sh: {
    name: 'Schleswig-Holstein', place: 'Landesverwaltung', period: 'seit 2018, laufend', question: 'Gelingt der Umstieg für ein ganzes Land?', heroFact: 'sh-mail-scope-2025',
    stations: [
      { id: '2018', year: '2018', label: 'Strategischer Auftrag', topic: 'sh-strategie', evidence: [e('Q12')],
        text: 'Ein Landtagsbeschluss soll offene Software in der Verwaltung stärken.' },
      { id: '2024', year: '2024', label: 'Open-Source-Strategie', topic: 'sh-strategie', evidence: [e('Q11')],
        text: 'Im November erscheint die Open Innovation und Open Source Strategie.' },
      { id: '2025', year: '2025', label: 'Office & E-Mail', topic: 'sh-meilensteine', evidence: [e('Q26'), e('Q16'), e('Q14')],
        text: 'Eine eigene Open-Source-Stelle startet, E-Mail und Office werden breit umgestellt.', caveat: 'Angaben des Landes, Dezember 2025. LibreOffice-Anteil ohne Steuerverwaltung.' },
      { id: '2026', year: '2026', label: 'Weitere Schritte', topic: 'sh-weiterer-weg', evidence: [e('Q21'), e('Q21a'), e('Q15')],
        text: 'Linux, Fachverfahren und Telefonie folgen. Die Transformation läuft weiter.', caveat: 'Angaben des Landes, Juli bis September 2026. Nicht landesweit abgeschlossen.' },
    ],
  },
};

/** Bausteine der SH-Umstellung: ab welcher Station sichtbar und mit welchem dokumentierten Status. */
export const shModules: { id: string; label: string; from: number; value?: string; factId?: string; note: string; prefix?: string; state: 'beschluss' | 'umgesetzt' | 'laeuft' }[] = [
  { id: 'auftrag', label: 'Auftrag', from: 0, note: 'Landtagsbeschluss', state: 'beschluss' },
  { id: 'strategie', label: 'Strategie', from: 1, note: 'November 2024', state: 'beschluss' },
  { id: 'ospo', label: 'Open-Source-Stelle', from: 2, note: 'OSPO seit Juni 2025', state: 'umgesetzt' },
  { id: 'mail', label: 'E-Mail', from: 2, factId: 'sh-mail-scope-2025', prefix: 'nahezu', value: '44.000', note: 'Postfächer', state: 'umgesetzt' },
  { id: 'office', label: 'Office', from: 2, factId: 'sh-office-2025', prefix: 'fast', value: '80 %', note: 'LibreOffice, ohne Steuerverwaltung', state: 'laeuft' },
  { id: 'linux', label: 'Linux', from: 3, factId: 'sh-linux-2026', prefix: 'mehr als', value: '200', note: 'Personen, nur Staatskanzlei', state: 'laeuft' },
  { id: 'fach', label: 'Fachverfahren', from: 3, factId: 'sh-access-2026', prefix: 'über', value: '100', note: 'Access-Verfahren', state: 'laeuft' },
  { id: 'tel', label: 'Telefonie', from: 3, value: 'OSKAR', note: 'Umstellung läuft', state: 'laeuft' },
];

// ── 03 CHALLENGES ────────────────────────────────────────────────────────
export type ThemeId = 'menschen' | 'technik' | 'governance' | 'betrieb';
export const themes: Record<ThemeId, { label: string; question: string; topic: string; muc: { text: string; evidence: EvidenceRef[] }; sh: { text: string; evidence: EvidenceRef[] }; phase: PhaseId; phaseHint: string }> = {
  menschen: { label: 'Menschen', question: 'Machen alle mit?', topic: 'dim-change', phase: 'sustain', phaseHint: 'Akzeptanz dauerhaft messen',
    muc: { text: 'Beschwerden sind dokumentiert. Vergleichbare Prozentwerte gibt es nicht.', evidence: [e('Q06'), e('Q07a')] },
    sh: { text: 'Gemischtes Bild in der Befragung, beauftragt von beteiligten Unternehmen.', evidence: [e('Q33'), e('Q34'), e('Q35')] } },
  technik: { label: 'Technik', question: 'Läuft jedes Fachverfahren?', topic: 'dim-fachverfahren', phase: 'assess', phaseHint: 'Abhängigkeiten zuerst erfassen',
    muc: { text: 'Hier blieb München auch nach der Migration an Windows gebunden oder hatte Mehraufwand.', evidence: [e('Q06'), e('Q07a')] },
    sh: { text: 'Arbeitsplätze, die weiter Microsoft Office brauchen. Ohne Steuerverwaltung.', evidence: [e('Q58', 'S. 2, 5')] } },
  governance: { label: 'Governance', question: 'Wer entscheidet?', topic: 'dim-governance', phase: 'design', phaseHint: 'Entscheidungsrechte festlegen',
    muc: { text: 'Laut Zwischenbericht fehlte der zentralen Steuerung Durchsetzungskraft. 2017 folgt die politische Kehrtwende.', evidence: [e('Q39', 'S. 5–8'), e('Q08b', 'S. 3–4')] },
    sh: { text: 'Zentralere Koordination mit eigener Open-Source-Stelle. Wirksamkeit noch nicht belegt.', evidence: [e('Q40', 'S. 8'), e('Q41'), e('Q26')] } },
  betrieb: { label: 'Betrieb & Sicherheit', question: 'Bleiben wir arbeitsfähig?', topic: 'sh-vorfaelle', phase: 'transform', phaseHint: 'Kontrollen und Freigaben pro Welle',
    muc: { text: 'Probleme mit Service und Integration sind dokumentiert. Eine vergleichbare Vorfallzahl gibt es nicht.', evidence: [e('Q06'), e('Q39', 'S. 5–8')] },
    sh: { text: 'E-Mail-Konten falsch zugeordnet. Interne Offenlegung, laut Landesregierung keine Weitergabe an externe Dritte.', evidence: [e('Q45', 'Anlage S. 1–4'), e('Q46'), e('Q27')] } },
};
export const incidentChain = [
  { label: 'Ursache', text: 'Manueller Fehler, Kontrolle nicht eingehalten' },
  { label: 'Reaktion', text: 'Migration gestoppt, Betroffene zurück aufs alte System' },
  { label: '8. August', text: 'Wieder arbeitsfähig, laut Dataport' },
  { label: 'Danach', text: 'Zusätzliche Kontrollen und Tests' },
];
export const mucBarriers = ['Komplexe Office-Dokumente', 'Fachverfahren', 'Hardwareanbindungen', 'Austausch mit Microsoft-Nutzern', 'Pflege der eigenen Distribution'];

export type DimId = 'kosten' | 'wahl' | 'sicherheit' | 'kompat' | 'menschen' | 'koop';
export const tradeoffs: Record<DimId, { label: string; motto: string; pro: string[]; contra: string[]; topic: string; evidence: EvidenceRef[] }> = {
  kosten: { label: 'Kosten', motto: 'Lizenzkosten ≠ Gesamtkosten', topic: 'dim-wirtschaftlichkeit', evidence: [e('Q13', 'S. 1–3'), e('Q04')],
    pro: ['Weniger Lizenzbindung', 'Gemeinsame Pflege'], contra: ['Migration', 'Schulung', 'Betrieb', 'Entwicklung', 'Parallelbetrieb'] },
  wahl: { label: 'Wahlfreiheit', motto: 'Offener Code allein macht nicht frei', topic: 'dim-architektur', evidence: [e('Q04', 'S. 6–7'), e('Q28')],
    pro: ['Zugang zum Code', 'Alternative Dienstleister', 'Offene Schnittstellen'], contra: ['Eigene Kompetenzen', 'Pflege sichern', 'Neue Abhängigkeiten vermeiden'] },
  sicherheit: { label: 'Sicherheit & Daten', motto: 'Prüfbar heißt nicht geprüft', topic: 'sicherheit-daten', evidence: [e('Q28'), e('Q30'), e('Q04', 'S. 6')],
    pro: ['Prüfbarer Code', 'Kontrollierbarer Betrieb möglich'], contra: ['Warten und Patchen', 'Sicherheitsprüfungen', 'Datenschutz umsetzen'] },
  kompat: { label: 'Kompatibilität', motto: 'Der Austausch mit anderen bleibt', topic: 'dim-fachverfahren', evidence: [e('Q06'), e('Q07a'), e('Q21')],
    pro: ['Offene Formate', 'Plattformunabhängige Anwendungen'], contra: ['Spezialsoftware', 'Makros und Vorlagen', 'Externe Stellen'] },
  menschen: { label: 'Menschen & Support', motto: 'Gewöhnung ist nicht Zustimmung', topic: 'dim-change', evidence: [e('Q49'), e('Q33')],
    pro: ['Mitgestaltung', 'Eigene Kompetenzen aufbauen'], contra: ['Umgewöhnung', 'Laufende Schulung', 'Support-Kapazität'] },
  koop: { label: 'Kooperation', motto: 'Gemeinsam pflegen statt allein bauen', topic: 'dim-kooperation', evidence: [e('Q53'), e('Q54'), e('Q55')],
    pro: ['Nachnutzung', 'Gemeinsame Weiterentwicklung'], contra: ['Koordination', 'Langfristige Pflege des Ökosystems'] },
};

// ── 04 ACHIEVEMENTS ──────────────────────────────────────────────────────
export type HitId = 'mail' | 'office' | 'linux' | 'limux';
export const hits: Record<HitId, { case: CaseId; factId: string; prefix?: string; label: string; text: string; topic: string; legend: string }> = {
  mail: { case: 'sh', factId: 'sh-mail-scope-2025', prefix: 'nahezu', label: 'Postfächer', topic: 'sh-meilensteine', legend: '1 Symbol = 100 Postfächer',
    text: 'von Exchange und Outlook zu Open-Xchange und Thunderbird umgestellt.' },
  office: { case: 'sh', factId: 'sh-office-2025', prefix: 'fast', label: 'LibreOffice', topic: 'sh-meilensteine', legend: '1 Feld = 1 % der Arbeitsplätze ohne Steuerverwaltung',
    text: 'der Arbeitsplätze außerhalb der Steuerverwaltung nutzen LibreOffice.' },
  linux: { case: 'sh', factId: 'sh-linux-2026', prefix: 'mehr als', label: 'Linux in der Staatskanzlei', topic: 'sh-meilensteine', legend: '1 Symbol = 1 Person',
    text: 'Beschäftigte der Staatskanzlei arbeiten mit Linux. Für etwa 20 Arbeitsplätze gibt es noch technische Abhängigkeiten.' },
  limux: { case: 'muc', factId: 'muc-ist', label: 'LiMux-Arbeitsplätze', topic: 'limux-erfolge', legend: '1 Symbol = 100 Arbeitsplätze',
    text: 'Linux-Arbeitsplätze in München. Geplant waren rund 12.000.' },
};

export type SwapId = 'office' | 'mail' | 'os' | 'fach' | 'dienste';
export const swaps: Record<SwapId, { label: string; old: string; next: string; mid: 'new' | 'both' | 'old'; status: string; text: string; evidence: EvidenceRef[]; topic: string }> = {
  office: { label: 'Office', old: 'Microsoft Office', next: 'LibreOffice', mid: 'both', status: 'fast 80 % umgestellt', topic: 'sh-meilensteine', evidence: [e('Q14')],
    text: 'Fast 80 % der Arbeitsplätze außerhalb der Steuerverwaltung nutzen LibreOffice. Laut Land, Dezember 2025.' },
  mail: { label: 'E-Mail', old: 'Exchange, Outlook', next: 'Open-Xchange, Thunderbird', mid: 'new', status: 'Abschluss gemeldet', topic: 'sh-meilensteine', evidence: [e('Q16'), e('Q14')],
    text: 'Mailmigration im Oktober 2025 als abgeschlossen gemeldet, Umfang nahezu 44.000 Postfächer.' },
  os: { label: 'Betriebssystem', old: 'Windows', next: 'Linux', mid: 'both', status: 'läuft, Staatskanzlei zuerst', topic: 'sh-meilensteine', evidence: [e('Q15')],
    text: 'Mehr als 200 Beschäftigte der Staatskanzlei nutzen Linux. Das gilt nicht für alle Landesbehörden. Laut Land, September 2026.' },
  fach: { label: 'Fachverfahren', old: 'Access-Verfahren', next: 'Plattformunabhängige Lösungen', mid: 'both', status: 'über 100 in Ablösung', topic: 'sh-weiterer-weg', evidence: [e('Q21')],
    text: 'Über 100 Access-basierte Verfahren werden schrittweise abgelöst. Eine fertige Alternative für alle gibt es nicht. Laut Land, Juli 2026.' },
  dienste: { label: 'Telefonie', old: 'Bisherige Telefonie', next: 'OSKAR', mid: 'both', status: 'läuft', topic: 'sh-architektur', evidence: [e('Q21a'), e('Q12')],
    text: 'Im August 2026 meldete das Land einen weiteren Schritt zu OSKAR. Zum Zielbild gehören auch Web, Kollaboration und Identitäten.' },
};
export const stageLabels = [
  { label: 'Bisher', hint: 'Ausgangslage, vereinfacht' },
  { label: 'Dokumentierter Stand', hint: 'Meldungen von Oktober 2025 bis September 2026' },
  { label: 'Zielbild', hint: 'Geplante Richtung, noch nicht erreicht' },
];

// ── 05 WAY FORWARD ───────────────────────────────────────────────────────
export type PrincipleId = 'strategy' | 'governance' | 'continuity' | 'people' | 'economy' | 'sovereignty';
export type PhaseId = 'assess' | 'design' | 'validate' | 'transform' | 'sustain';
export const principles: { id: PrincipleId; name: string; message: string; example: string; evidence: EvidenceRef[]; phase: PhaseId; icon: string }[] = [
  { id: 'strategy', name: 'Strategic Commitment', message: 'Strategie langfristig absichern', phase: 'design', icon: 'compass',
    example: 'München gab die Strategie 2017 nach einer politischen Neubewertung auf.', evidence: [e('Q06'), e('Q08b')] },
  { id: 'governance', name: 'Effective Governance', message: 'Verantwortung und Entscheidung klären', phase: 'design', icon: 'sitemap',
    example: 'Der Münchner IT-Steuerung fehlte laut Zwischenbericht die Durchsetzungskraft.', evidence: [e('Q39', 'S. 5–8')] },
  { id: 'continuity', name: 'Operational Continuity', message: 'Kritische Prozesse absichern', phase: 'transform', icon: 'shield',
    example: '790 falsch zugeordnete Konten führten in Schleswig-Holstein zu zusätzlichen Kontrollen.', evidence: [e('Q45', 'Anlage S. 1–4')] },
  { id: 'people', name: 'People First', message: 'Menschen früh einbinden und schulen', phase: 'validate', icon: 'people',
    example: '49 % positiv, 41 % negativ: Akzeptanz entsteht nicht von allein.', evidence: [e('Q33'), e('Q34')] },
  { id: 'economy', name: 'Economic Transparency', message: 'Gesamtkosten und Nutzen trennen', phase: 'assess', icon: 'coins',
    example: 'Der interne Mehraufwand der Ressorts ließ sich in Schleswig-Holstein nicht beziffern.', evidence: [e('Q13', 'S. 1–3')] },
  { id: 'sovereignty', name: 'Sovereignty by Design', message: 'Wechsel von Anfang an einplanen', phase: 'sustain', icon: 'plug',
    example: 'Die Linux-Studie des Landes empfiehlt eine Infrastruktur, die auch einen späteren Systemwechsel übersteht.', evidence: [e('Q44')] },
];
export const phases: { id: PhaseId; name: string; question: string; output: string; points: string[]; gate: string; gateLabel: string; caseText: string; caseEvidence: EvidenceRef[]; topic: string }[] = [
  { id: 'assess', name: 'ASSESS', question: 'Was haben wir?', output: 'Inventar, Risiken und Ausgangswerte', points: ['Anwendungen', 'Prozesse & Schnittstellen', 'Kosten', 'Anbieter & Risiken'],
    gateLabel: 'Gate 1', gate: 'Kritische Abhängigkeiten bekannt?', topic: 'phase-assess',
    caseText: 'Fachverfahren bremsten beide Projekte. Wer sie früh kennt, kann planen.', caseEvidence: [e('Q07a'), e('Q21')] },
  { id: 'design', name: 'DESIGN', question: 'Was ist unser Ziel?', output: 'Strategie, Zielarchitektur und Roadmap', points: ['Mandat & Finanzierung', 'Entscheidungsrechte', 'Gesamtkosten (TCO)', 'Ausstieg mitplanen'],
    gateLabel: 'Gate 2', gate: 'Politisch, finanziell und technisch tragfähig?', topic: 'phase-design',
    caseText: 'In München fehlten der zentralen IT-Steuerung die Durchsetzungsmöglichkeiten.', caseEvidence: [e('Q39', 'S. 5–8')] },
  { id: 'validate', name: 'VALIDATE', question: 'Funktioniert es wirklich?', output: 'Pilotnachweise und bekannte Grenzen', points: ['Echte Arbeitsabläufe', 'Daten & Berechtigungen', 'Support', 'Wiederherstellung'],
    gateLabel: 'Gate 3', gate: 'Arbeitsfähigkeit und Wiederherstellung nachgewiesen?', topic: 'phase-validate',
    caseText: 'Rund 20 Arbeitsplätze der Staatskanzlei blieben aus technischen Gründen ausgenommen.', caseEvidence: [e('Q15')] },
  { id: 'transform', name: 'TRANSFORM', question: 'Wie wechseln wir sicher?', output: 'Abgenommene Migrationswellen', points: ['Kleine Wellen', 'Verbindliche Kontrollen', 'Schulung & Hilfe', 'Ausnahmen befristen'],
    gateLabel: 'Gate 4', gate: 'Alle Kriterien erfüllt? Sonst keine nächste Welle.', topic: 'phase-transform',
    caseText: '790 Konten falsch zugeordnet: Deshalb Kontrolle und Freigabe vor jeder Welle.', caseEvidence: [e('Q45', 'Anlage S. 1–4')] },
  { id: 'sustain', name: 'SUSTAIN', question: 'Bleiben wir handlungsfähig?', output: 'Austauschbare, gepflegte IT', points: ['Gemeinsame Pflege', 'Wechsel testen', 'Kosten & Akzeptanz prüfen', 'Strategie überprüfen'],
    gateLabel: 'Review', gate: 'Erreicht und erhalten? Sonst neu analysieren.', topic: 'phase-sustain',
    caseText: 'München zeigt: Ziel erreicht heißt nicht, dass die Lösung bleibt.', caseEvidence: [e('Q10', 'S. 25'), e('Q08b', 'S. 3–4')] },
];

// ── KEY TAKEAWAYS ────────────────────────────────────────────────────────
export const takeaways: { id: string; claim: string; text: string; target: { section: string; patch?: object }; icon: string; accent: string }[] = [
  { id: 't1', claim: 'The risk is real.', text: 'Wenige Anbieter können die Handlungsfreiheit einschränken.', icon: 'knot', accent: 'risk', target: { section: 'why' } },
  { id: 't2', claim: 'Es wird bereits gemacht.', text: 'München und Schleswig-Holstein belegen konkrete Migrationsfortschritte.', icon: 'check', accent: 'results', target: { section: 'achievements' } },
  { id: 't3', claim: 'Mehr als IT.', text: 'Migrationserfolg ist nicht gleich Transformationserfolg.', icon: 'people', accent: 'challenge', target: { section: 'challenges', patch: { tab: 'cases', theme: 'governance' } } },
  { id: 't4', claim: 'Lizenzkosten ≠ Gesamtkosten.', text: 'Open Source bietet Chancen, verlangt aber Investitionen.', icon: 'coins', accent: 'challenge', target: { section: 'challenges', patch: { tab: 'tradeoffs', dim: 'kosten' } } },
  { id: 't5', claim: 'Kenne deine Abhängigkeiten.', text: 'Erst Anwendungen, Prozesse und Risiken verstehen, dann migrieren.', icon: 'search', accent: 'model', target: { section: 'way-forward', patch: { tab: 'blueprint', phase: 'assess' } } },
  { id: 't6', claim: 'Souveränität muss geplant werden.', text: 'Mit Menschen, klarer Verantwortung und langfristigen Wechseloptionen.', icon: 'loop', accent: 'model', target: { section: 'way-forward', patch: { tab: 'blueprint', phase: 'sustain' } } },
];
export const closingShort = 'Nicht unabhängig von allen. Frei in der Wahl.';
export const closingFull = 'Digitale Souveränität bedeutet nicht, auf niemanden angewiesen zu sein. Sie bedeutet, selbst entscheiden zu können, von wem man abhängig ist – und diese Entscheidung bei Bedarf mit vertretbarem Aufwand ändern zu können.';

// ── Hauptbereiche ────────────────────────────────────────────────────────
export const sectionMeta = {
  why: { nr: '01', nav: 'Warum', title: 'Warum Open Source?', teaser: 'Wer kaum wechseln kann, kann nicht frei entscheiden.', headline: 'Wer kontrolliert unsere IT?', takeaway: 'Wer kaum wechseln kann, kann nicht frei entscheiden.', accent: 'risk' },
  projects: { nr: '02', nav: 'Projekte', title: 'Zwei Projekte', teaser: 'Zwei Verwaltungen. Eine Vision.', headline: 'Zwei Verwaltungen. Eine Vision.', takeaway: 'Große Verwaltungen können umstellen. Ob es langfristig trägt, ist eine andere Frage.', accent: 'projects' },
  challenges: { nr: '03', nav: 'Abwägungen', title: 'Herausforderungen & Abwägungen', teaser: 'Kein Wechsel ohne Abwägung.', headline: 'Ein Wechsel ist mehr als ein Softwarewechsel.', takeaway: 'Open Source schafft Chancen, aber auch neue Aufgaben und Risiken.', accent: 'challenge' },
  achievements: { nr: '04', nav: 'Ergebnisse', title: 'Was funktioniert', teaser: 'Es wird bereits gemacht.', headline: 'Digitale Souveränität ist keine Fiktion.', takeaway: 'Offene Software lässt sich bereits in großen Verwaltungen einsetzen.', accent: 'results' },
  'way-forward': { nr: '05', nav: 'Vorgehen', title: 'Der Weg nach vorn', teaser: 'Abhängigkeiten kennen. Wechsel planbar machen.', headline: 'Kenne deine Abhängigkeiten.', takeaway: 'Souveränität beginnt mit Awareness und endet nicht mit der Migration.', accent: 'model' },
} as const;
export const sectionOrder = ['why', 'projects', 'challenges', 'achievements', 'way-forward'] as const;
