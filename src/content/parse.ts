import type { Block, EvidenceRef, Inline, Topic } from './types';

/**
 * Kleiner, bewusst begrenzter Markdown-Dialekt für die Vertiefungen:
 * `## Überschrift`, Absätze, `- Listen`, `| Tabellen |`, **fett**, [[Q10|S. 25]] und {eigen}.
 * Alles wird als Text gerendert, niemals als HTML eingefügt.
 */
export function parseInline(raw: string): Inline[] {
  // Zahl und Einheit nie trennen („34,18 Mio. €“, „49 %“).
  const src = raw.replace(/(\d) (?=Mio\.|%|€|Punkte)/g, '$1\u00a0').replace(/Mio\. (?=€|Euro)/g, 'Mio.\u00a0');
  const out: Inline[] = [];
  const re = /\[\[([A-Za-z0-9]+)(?:\|([^\]]+))?\]\]|\*\*([^*]+)\*\*|\{eigen\}/g;
  let last = 0;
  for (let m = re.exec(src); m; m = re.exec(src)) {
    if (m.index > last) out.push({ t: 'text', v: src.slice(last, m.index) });
    if (m[1]) out.push({ t: 'cite', ref: { sourceId: m[1], locator: m[2] } });
    else if (m[3]) out.push({ t: 'strong', v: m[3] });
    else out.push({ t: 'own' });
    last = re.lastIndex;
  }
  if (last < src.length) out.push({ t: 'text', v: src.slice(last) });
  return out;
}

/** Trennt Tabellenzellen, ohne das | in [[Q10|S. 25]] zu zerlegen. */
const cells = (line: string) =>
  line
    .replace(/\[\[([^\]]+)\]\]/g, (_, c: string) => `[[${c.replace('|', '\u0001')}]]`)
    .replace(/^\||\|$/g, '')
    .split('|')
    .map((c) => parseInline(c.replace(/\u0001/g, '|').trim()));

function parseBlocks(lines: string[]): Block[] {
  const blocks: Block[] = [];
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i].trim();
    if (!l) continue;
    if (l.startsWith('|')) {
      const rows: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) rows.push(lines[i++].trim());
      i--;
      blocks.push({ t: 'table', head: cells(rows[0]), rows: rows.slice(2).map(cells) });
    } else if (l.startsWith('- ')) {
      const items: Inline[][] = [];
      while (i < lines.length && lines[i].trim().startsWith('- ')) items.push(parseInline(lines[i++].trim().slice(2)));
      i--;
      blocks.push({ t: 'ul', items });
    } else blocks.push({ t: 'p', c: parseInline(l) });
  }
  return blocks;
}

export function collectRefs(blocks: Block[]): EvidenceRef[] {
  const refs: EvidenceRef[] = [];
  const take = (xs: Inline[]) => xs.forEach((x) => x.t === 'cite' && refs.push(x.ref));
  blocks.forEach((b) => {
    if (b.t === 'p') take(b.c);
    else if (b.t === 'ul') b.items.forEach(take);
    else [b.head, ...b.rows].forEach((r) => r.forEach(take));
  });
  return refs;
}

export function parseTopics(src: string): Topic[] {
  return src
    .split(/^===$/m)
    .map((s) => s.trim())
    .filter(Boolean)
    .map((chunk) => {
      const m = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(chunk);
      if (!m) throw new Error('Thema ohne Kopfbereich: ' + chunk.slice(0, 60));
      const meta: Record<string, string> = {};
      m[1].split('\n').forEach((l) => {
        const k = l.indexOf(':');
        meta[l.slice(0, k).trim()] = l.slice(k + 1).trim();
      });
      const list = (v?: string) => (v ? v.split(',').map((x) => x.trim()).filter(Boolean) : []);
      let summary = '';
      const sections: Topic['sections'] = [];
      let heading = '';
      let buf: string[] = [];
      const flush = () => {
        const blocks = parseBlocks(buf);
        if (heading || blocks.length) sections.push({ heading, blocks });
        buf = [];
      };
      for (const line of m[2].split('\n')) {
        if (line.startsWith('> ')) summary = line.slice(2).trim();
        else if (line.startsWith('## ')) {
          flush();
          heading = line.slice(3).trim();
        } else buf.push(line);
      }
      flush();
      return {
        id: meta.id,
        title: meta.title,
        section: meta.section as Topic['section'],
        summary,
        paperSections: list(meta.paper),
        relatedTopicIds: list(meta.related),
        widget: meta.widget as Topic['widget'],
        sections,
        evidence: sections.flatMap((s) => collectRefs(s.blocks)),
      };
    });
}
