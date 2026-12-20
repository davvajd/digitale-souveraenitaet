import raw from '../../data/sources.json?raw';
import type { EvidenceRef, Source, SourceId } from './types';

/** Byte-identischer Import der redaktionellen Registry (einzige Quelle für bibliografische Angaben). */
export const registryRaw: string = raw;
const registry = JSON.parse(raw) as { researchAsOf: string; sourceCount: number; sources: Source[] };

export const sources: Source[] = registry.sources;
const byId = new Map(sources.map((s) => [s.id, s]));

export function source(id: SourceId): Source {
  const s = byId.get(id);
  if (!s) throw new Error(`Unbekannte Quelle: ${id}`);
  return s;
}
export const hasSource = (id: string) => byId.has(id);

/** „(Adach, 2024, S. 3)“ – Kurzbeleg aus der Registry, Fundstelle vom konkreten Beleg. */
export function cite(ref: EvidenceRef, first = false): string {
  const s = source(ref.sourceId);
  const base = (first && s.firstCitation) || s.shortCitation;
  // Geschütztes Leerzeichen, damit „S. 25“ nie umbricht.
  return ref.locator ? base.replace(/\)$/, `, ${ref.locator.replace(/(S\.|Kap\.) /g, '$1\u00a0')})`) : base;
}
/** Wie cite(), aber ohne Klammern (für Beleg-Schaltflächen). */
export const citeBare = (ref: EvidenceRef) => cite(ref).replace(/^\(|\)$/g, '');

export const categories = [...new Set(sources.map((s) => s.category))];
