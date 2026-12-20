/** Fachliche Prüfung: Quellen, Verweise, Abdeckung des Papers, Zahlen und Textbudgets. */
import { existsSync, readFileSync } from 'node:fs';
import { createServer } from 'vite';

const errors: string[] = [];
const ok: string[] = [];
const check = (name: string, cond: boolean, detail = '') => (cond ? ok.push(name) : errors.push(`${name}${detail ? ': ' + detail : ''}`));

const vite = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' });
const load = (p: string) => vite.ssrLoadModule(p) as Promise<Record<string, any>>;
const { sources, registryRaw, hasSource } = await load('/src/content/sources.ts');
const { facts } = await load('/src/content/facts.ts');
const { topics, hasTopic } = await load('/src/content/knowledge.ts');
const surface = await load('/src/content/surface.ts');
const { decideGate } = await load('/src/components/GateWidget.tsx');
const { tourTotal, tourSteps } = await load('/src/app/tour.ts');
const { deck, parseHash, toHash, initialState } = await load('/src/app/state.ts');
const coverage = JSON.parse(readFileSync('data/coverage.json', 'utf8'));

// 1 Quellenregister
const urls: string[] = sources.flatMap((s: any) => s.urls);
check('58 Quellen', sources.length === 58, String(sources.length));
check('67 URL-Einträge', urls.length === 67, String(urls.length));
check('Quellen-IDs eindeutig', new Set(sources.map((s: any) => s.id)).size === sources.length);
check('Keine Trackingparameter, nur HTTPS', urls.every((u) => u.startsWith('https://') && !/[?&](utm_|gclid|fbclid|msclkid)/.test(u)));
check('Register byte-identisch mit data/sources.json', registryRaw === readFileSync('data/sources.json', 'utf8'));
if (existsSync('standalone/sources.json')) check('standalone/sources.json identisch', readFileSync('standalone/sources.json').equals(readFileSync('data/sources.json')));

// 2 Verweise
const surfaceRefs: { sourceId: string; locator?: string }[] = [];
const topicRefs: string[] = [];
JSON.stringify(surface, (k, v) => {
  if (v && typeof v === 'object' && typeof v.sourceId === 'string') surfaceRefs.push(v);
  if (k === 'topic' && typeof v === 'string') topicRefs.push(v);
  return v;
});
const factRefs = facts.flatMap((f: any) => f.evidence);
const deepRefs = topics.flatMap((t: any) => t.evidence);
const all = [...surfaceRefs, ...factRefs, ...deepRefs];
check('Alle Belege auflösbar', all.every((r: any) => hasSource(r.sourceId)), all.filter((r: any) => !hasSource(r.sourceId)).map((r: any) => r.sourceId).join());
check('Alle Themenverweise auflösbar', [...topicRefs, ...topics.flatMap((t: any) => t.relatedTopicIds)].every((t) => hasTopic(t)), [...topicRefs, ...topics.flatMap((t: any) => t.relatedTopicIds)].filter((t) => !hasTopic(t)).join());
const used = new Set(deepRefs.map((r: any) => r.sourceId).concat(surfaceRefs.map((r) => r.sourceId)));
check('Jede Quelle kommt in einem Inhalt vor', sources.every((s: any) => used.has(s.id)), sources.filter((s: any) => !used.has(s.id)).map((s: any) => s.id).join());
check('Jeder Fakt mit Beleg, Status, Einordnung und Datum', facts.every((f: any) => f.evidence.length && f.status && f.visibleQualifier && f.asOf));
const factIds = [...JSON.stringify(surface).matchAll(/"(?:factId|heroFact)":"([^"]+)"/g)].map((m) => m[1]);
check('Alle Fakt-Verweise auflösbar', factIds.every((id) => facts.some((f: any) => f.id === id)));

// 3 Abdeckung des Papers
check('Jedes Thema ist im Manifest', topics.every((t: any) => coverage.sections.some((s: any) => s.topics.includes(t.id))), topics.filter((t: any) => !coverage.sections.some((s: any) => s.topics.includes(t.id))).map((t: any) => t.id).join());
check('Manifest verweist nur auf vorhandene Themen', [...coverage.sections.flatMap((s: any) => s.topics), ...coverage.tables.map((t: any) => t.topic)].every((t: string) => hasTopic(t)));
check('Tabellen im Manifest haben eine Tabelle im Thema', coverage.tables.every((c: any) => topics.find((t: any) => t.id === c.topic).sections.some((s: any) => s.blocks.some((b: any) => b.t === 'table'))));

if (existsSync('docs/paper.md')) {
  const paper = readFileSync('docs/paper.md', 'utf8');
  const body = paper.slice(paper.indexOf('# Einleitung'), paper.indexOf('# Literaturverzeichnis'));
  const secs = new Map<string, string>();
  let key = 'E';
  for (const line of body.split('\n')) {
    const m = /^#{1,2} (?:(\d(?:\.\d)?)\.? |(Fazit)|(0\d) [A-Z]+)/.exec(line);
    if (m) key = m[1] ?? (m[2] ? 'F' : '6.1');
    secs.set(key, (secs.get(key) ?? '') + line + '\n');
  }
  const want = [...secs.keys()].filter((k) => (secs.get(k)!.split('\n').slice(1).join('').trim().length ?? 0) > 5);
  const have = new Set(coverage.sections.map((s: any) => s.paper));
  check('Jede Paper-Sektion ist zugeordnet', want.every((k) => have.has(k)), want.filter((k) => !have.has(k)).join());
  const paperTables = (body.match(/^\|[-\s|]+\|$/gm)?.length ?? 0) + (body.match(/<table>/g)?.length ?? 0);
  check(`Alle ${paperTables} Tabellen des Papers zugeordnet`, coverage.tables.length === paperTables, `${coverage.tables.length} im Manifest`);
  for (const s of coverage.sections) {
    const q = [...new Set((secs.get(s.paper) ?? '').match(/Q\d{2}[a-z]?/g) ?? [])];
    const t = topics.filter((x: any) => s.topics.includes(x.id)).flatMap((x: any) => x.evidence.map((e: any) => e.sourceId));
    // Bereiche wie Q33–Q35 stehen im Paper abgekürzt und sind über die Endpunkte abgedeckt.
    const missing = q.filter((x) => !t.includes(x));
    check(`Quellen aus Abschnitt ${s.paper} vorhanden`, missing.length === 0, missing.join(', '));
  }
  // Jede Zahl in Vertiefung und Faktenregister muss im Paper stehen (Schutz vor Übertragungsfehlern).
  const norm = (x: string) => x.replace(/\u00a0/g, ' ');
  const nums = (x: string) => norm(x).match(/\d+(?:[.,]\d+)*/g) ?? [];
  const inPaper = new Set(nums(paper).map((n) => n.replace(/[.,]$/, '')));
  const text = (b: any): string => JSON.stringify(b, (k, v) => (k === 'sourceId' ? undefined : v));
  const derived = new Set(['10']); // rechnerischer Rest der Befragung, als solcher gekennzeichnet
  const bad: string[] = [];
  for (const t of topics) for (const n of nums([t.title, t.summary, text(t.sections)].join(' '))) if (!inPaper.has(n) && !/^[1-8]$/.test(n)) bad.push(`${t.id}: ${n}`);
  for (const f of facts) for (const n of nums(f.displayValue)) if (!inPaper.has(n) && !derived.has(n)) bad.push(`${f.id}: ${n}`);
  for (const n of nums(JSON.stringify({ ...surface, sectionMeta: 0 }, (k, v) => (['sourceId', 'id', 'phase', 'station', 'from'].includes(k) ? undefined : v)))) if (!inPaper.has(n) && !/^\d$/.test(n)) bad.push(`Oberfläche: ${n}`);
  check('Jede Zahl steht auch im Paper', bad.length === 0, [...new Set(bad)].join(' | '));
} else console.log('Hinweis: docs/paper.md fehlt, Abgleich mit dem Paper übersprungen.');

// 4 Präzisionsregeln (Regression)
const F = (id: string) => facts.find((f: any) => f.id === id);
check('80 % nur außerhalb der Steuerverwaltung', /außerhalb der Steuerverwaltung/.test(F('sh-office-2025').visibleQualifier));
check('44.000 als „nahezu“ und „laut Land“', /nahezu, laut Land/.test(F('sh-mail-scope-2025').visibleQualifier));
check('200 nur Staatskanzlei', /nur Staatskanzlei/.test(F('sh-linux-2026').visibleQualifier));
check('Office-Bedarf ab 2026 als Planwert', ['office-2026', 'office-2027', 'office-2028', 'office-2029'].every((i) => F(i).status === 'plan') && F('office-2025').status === 'documented');
check('+22 % als eigene Berechnung', F('muc-plus').status === 'derived' && Math.round(((F('muc-ist').value - F('muc-ziel').value) / F('muc-ziel').value) * 100) === 22);
check('Befragung ergibt 100', F('survey-pos').value + F('survey-neg').value + F('survey-rest').value === 100);
check('Sechs Originalprinzipien', JSON.stringify(surface.principles.map((p: any) => p.name)) === JSON.stringify(['Strategic Commitment', 'Effective Governance', 'Operational Continuity', 'People First', 'Economic Transparency', 'Sovereignty by Design']));
check('Fünf Phasen, vier Gates, ein Review', surface.phases.map((p: any) => p.gateLabel).join() === 'Gate 1,Gate 2,Gate 3,Gate 4,Review');
check('Sechs Key Takeaways', surface.takeaways.length === 6);
check('Schlusssatz wörtlich', !existsSync('docs/paper.md') || readFileSync('docs/paper.md', 'utf8').includes(surface.closingFull));

// 5 Gate-Logik
const base = { process: true, rights: true, restore: true, support: true, acceptable: true };
check('Gate: GO', decideGate(base).decision === 'GO');
check('Gate: ADAPT', decideGate({ ...base, support: false }).decision === 'ADAPT');
check('Gate: kritisches Risiko nicht verrechenbar', decideGate({ ...base, rights: false }).decision === 'HOLD');
check('Gate: kein Rollback-Versprechen ohne Test', /nicht zusagen/.test(decideGate({ ...base, acceptable: false, restore: false }).why));

// 6 Navigation und Budgets
check('Deck: fünf Bereiche plus Abschluss', deck.join() === 'why,projects,challenges,achievements,way-forward,takeaways');
check('Rundgang 2 bis 3 Minuten', tourTotal >= 120000 && tourTotal <= 180000, `${tourTotal / 1000} s`);
check('Rundgang durchläuft alle Bereiche', deck.every((v: string) => tourSteps.some((s: any) => s.view === v)));
const weird = parseHash('#/projects?case=xyz&station=999&topic=gibtsnicht&beleg=Q99', initialState);
check('Unbekannte URL-Werte fallen auf Defaults zurück', weird.vs.projects.case === 'both' && !weird.overlay.topic && !weird.overlay.source);
for (const h of ['#/projects?case=sh&station=2025', '#/present?section=projects&case=muc&station=2013', '#/challenges?tab=tradeoffs&dim=wahl', '#/sources?id=Q45'])
  check(`Deep Link stabil ${h}`, toHash(parseHash(h, initialState)) === h, toHash(parseHash(h, initialState)));
const words = (s: string) => s.split(/\s+/).filter(Boolean).length;
const long = Object.values(surface.sectionMeta).filter((m: any) => words(m.takeaway) > 16).map((m: any) => m.takeaway);
check('Merksätze höchstens 16 Wörter', long.length === 0, long.join(' | '));

await vite.close();
console.log(`${ok.length} Prüfungen bestanden, ${errors.length} Fehler`);
errors.forEach((e) => console.log('  FEHLER ' + e));
process.exit(errors.length ? 1 : 0);
