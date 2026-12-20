import kap1 from '../../data/knowledge/kap1.md?raw';
import kap2 from '../../data/knowledge/kap2.md?raw';
import kap3 from '../../data/knowledge/kap3.md?raw';
import kap4 from '../../data/knowledge/kap4.md?raw';
import kap56 from '../../data/knowledge/kap56.md?raw';
import { parseTopics } from './parse';
import type { Topic } from './types';

export const topics: Topic[] = parseTopics([kap1, kap2, kap3, kap4, kap56].join('\n===\n'));
const byId = new Map(topics.map((t) => [t.id, t]));

export function topic(id: string): Topic {
  const t = byId.get(id);
  if (!t) throw new Error(`Unbekanntes Thema: ${id}`);
  return t;
}
export const hasTopic = (id: string) => byId.has(id);

export const topicGroups: { id: Topic['section']; title: string }[] = [
  { id: 'why', title: 'Warum Open Source?' },
  { id: 'projects', title: 'Zwei Projekte' },
  { id: 'challenges', title: 'Herausforderungen & Abwägungen' },
  { id: 'achievements', title: 'Was funktioniert' },
  { id: 'way-forward', title: 'Erkenntnisse & Vorgehen' },
  { id: 'takeaways', title: 'Fazit' },
  { id: 'method', title: 'Methodik' },
];
