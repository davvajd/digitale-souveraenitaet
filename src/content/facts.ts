import type { EvidenceRef, Fact } from './types';

const e = (sourceId: string, locator?: string): EvidenceRef => ({ sourceId, locator });

/** Alle quantitativen Fakten. Ansichten greifen ausschließlich über fact(id) darauf zu. */
export const facts: Fact[] = [
  // ── München
  { id: 'muc-ziel', subject: 'LiMux, Migrationsziel', value: 12000, displayValue: '12.000', unit: 'Arbeitsplätze', asOf: '2004', status: 'plan',
    visibleQualifier: 'ursprüngliches Ziel, rund', evidence: [e('Q10a', 'S. 4–5')] },
  { id: 'muc-ist', subject: 'LiMux, Linux-Arbeitsplätze', value: 14663, displayValue: '14.663', unit: 'Linux-Arbeitsplätze', asOf: '2013-08-23', status: 'documented',
    visibleQualifier: 'Stand 23.08.2013, laut Stadt', caveat: 'Arbeitsplätze, nicht das gesamte städtische Personal.', evidence: [e('Q10', 'S. 25')] },
  { id: 'muc-plus', subject: 'LiMux, Zielüberschreitung', value: 22, displayValue: '+22 %', unit: 'über dem Ziel', asOf: '2013-08-23', status: 'derived',
    visibleQualifier: 'rund, eigene Berechnung', evidence: [e('Q10', 'S. 25'), e('Q10a', 'S. 4–5')] },
  { id: 'muc-mehr', subject: 'LiMux, Arbeitsplätze über Ziel', value: 2663, displayValue: '2.663', unit: 'Arbeitsplätze mehr als geplant', asOf: '2013-08-23', status: 'derived',
    visibleQualifier: 'eigene Berechnung', evidence: [e('Q10', 'S. 25')] },

  // ── Schleswig-Holstein
  { id: 'sh-mail-scope-2025', subject: 'SH, E-Mail-Migration', value: 44000, displayValue: '44.000', unit: 'Postfächer', asOf: '2025-12-04', status: 'reported',
    visibleQualifier: 'nahezu, laut Land, Dezember 2025', caveat: 'Gemeldeter Migrationsumfang. Keine Beschäftigtenzahl und kein Nachweis störungsfreien Betriebs.', evidence: [e('Q14'), e('Q16')] },
  { id: 'sh-office-2025', subject: 'SH, LibreOffice', value: 80, displayValue: '80 %', unit: 'der Arbeitsplätze mit LibreOffice', population: 'Arbeitsplätze außerhalb der Steuerverwaltung', asOf: '2025-12-04', status: 'reported',
    visibleQualifier: 'fast, außerhalb der Steuerverwaltung, laut Land, Dezember 2025', caveat: 'Kein Linux-Anteil und kein vollständiger Ausstieg aus Microsoft-Produkten.', evidence: [e('Q14')] },
  { id: 'sh-linux-2026', subject: 'SH, Linux in der Staatskanzlei', value: 200, displayValue: '200', unit: 'Beschäftigte mit Linux', population: 'Staatskanzlei', asOf: '2026-09-19', status: 'reported',
    visibleQualifier: 'mehr als, nur Staatskanzlei, laut Land, September 2026', caveat: 'Nicht auf alle Landesbehörden übertragbar. Etwa 20 Arbeitsplätze hatten weiterhin technische Abhängigkeiten.', evidence: [e('Q15')] },
  { id: 'sh-linux-rest', subject: 'SH, Restabhängigkeiten Staatskanzlei', value: 20, displayValue: 'etwa 20', unit: 'Arbeitsplätze mit technischen Abhängigkeiten', population: 'Staatskanzlei', asOf: '2026-09-19', status: 'reported',
    visibleQualifier: 'nur Staatskanzlei, laut Land, September 2026', evidence: [e('Q15')] },
  { id: 'sh-access-2026', subject: 'SH, Access-Fachverfahren', value: 100, displayValue: 'über 100', unit: 'Fachverfahren in Ablösung', asOf: '2026-07-07', status: 'reported',
    visibleQualifier: 'schrittweise, laut Land, Juli 2026', caveat: 'Keine Zahl bereits vollständig abgelöster Verfahren.', evidence: [e('Q21')] },
  { id: 'sh-konten-790', subject: 'SH, E-Mail-Fehlzuordnung', value: 790, displayValue: '790', unit: 'betroffene Konten', asOf: '2025-08', status: 'documented',
    visibleQualifier: 'August 2025, laut Abschlussbericht', caveat: 'Keine Zahl veröffentlichter Datensätze. Interne Offenlegung; laut Landesregierung keine Weitergabe an externe Dritte.', evidence: [e('Q45', 'Anlage S. 1–4'), e('Q46'), e('Q27')] },

  // ── Befragung
  { id: 'survey-pos', subject: 'Befragung SH, positiv', value: 49, displayValue: '49 %', unit: 'positiv', population: 'rund 2.700 Teilnehmende', asOf: '2026-10', status: 'reported',
    visibleQualifier: 'größte Gruppe, keine absolute Mehrheit', evidence: [e('Q33'), e('Q34')] },
  { id: 'survey-neg', subject: 'Befragung SH, negativ', value: 41, displayValue: '41 %', unit: 'negativ', population: 'rund 2.700 Teilnehmende', asOf: '2026-10', status: 'reported',
    visibleQualifier: 'rund 2.700 Teilnehmende', evidence: [e('Q33'), e('Q34')] },
  { id: 'survey-rest', subject: 'Befragung SH, übrige', value: 10, displayValue: '10 %', unit: 'übrige Antworten', population: 'rund 2.700 Teilnehmende', asOf: '2026-10', status: 'derived',
    visibleQualifier: 'rechnerischer Rest', evidence: [e('Q33'), e('Q34')] },
  { id: 'survey-used', subject: 'Befragung SH, Gewöhnung', value: 74, displayValue: '74 %', unit: 'haben sich gewöhnt', population: 'rund 2.700 Teilnehmende', asOf: '2026-11', status: 'reported',
    visibleQualifier: 'laut OpenTalk', caveat: 'Gewöhnung ist nicht Zustimmung.', evidence: [e('Q33')] },
  { id: 'survey-n', subject: 'Befragung SH, Teilnehmende', value: 2700, displayValue: 'rund 2.700', unit: 'Teilnehmende', asOf: '2026', status: 'reported',
    visibleQualifier: 'beauftragt von beteiligten Unternehmen', evidence: [e('Q33'), e('Q34'), e('Q35')] },

  // ── Office-Restbedarf (Ist und damalige Planwerte)
  { id: 'office-2025', subject: 'SH, Office-Bedarf', value: 5042, displayValue: '5.042', unit: 'Arbeitsplätze', asOf: '2025-10', status: 'documented', population: 'außerhalb der Steuerverwaltung', visibleQualifier: 'Okt. 2025', evidence: [e('Q58', 'S. 2, 5')] },
  { id: 'office-2026', subject: 'SH, Office-Bedarf', value: 4107, displayValue: '4.107', unit: 'Arbeitsplätze', asOf: '2026-12', status: 'plan', population: 'außerhalb der Steuerverwaltung', visibleQualifier: 'Ende 2026', evidence: [e('Q58', 'S. 2, 5')] },
  { id: 'office-2027', subject: 'SH, Office-Bedarf', value: 3320, displayValue: '3.320', unit: 'Arbeitsplätze', asOf: '2027-12', status: 'plan', population: 'außerhalb der Steuerverwaltung', visibleQualifier: 'Ende 2027', evidence: [e('Q58', 'S. 2, 5')] },
  { id: 'office-2028', subject: 'SH, Office-Bedarf', value: 2944, displayValue: '2.944', unit: 'Arbeitsplätze', asOf: '2028-12', status: 'plan', population: 'außerhalb der Steuerverwaltung', visibleQualifier: 'Ende 2028', evidence: [e('Q58', 'S. 2, 5')] },
  { id: 'office-2029', subject: 'SH, Office-Bedarf', value: 101, displayValue: '101', unit: 'Arbeitsplätze', asOf: '2029-12', status: 'plan', population: 'außerhalb der Steuerverwaltung', visibleQualifier: 'Ende 2029', evidence: [e('Q58', 'S. 2, 5')] },
];

const byId = new Map(facts.map((f) => [f.id, f]));
export function fact(id: string): Fact {
  const f = byId.get(id);
  if (!f) throw new Error(`Unbekannter Fakt: ${id}`);
  return f;
}
