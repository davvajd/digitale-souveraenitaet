import { hasSource } from '../content/sources';
import { hasTopic } from '../content/knowledge';
import { hits, phases, principles, projects, sectionOrder, swaps, themes, tradeoffs, whyClaims } from '../content/surface';
import type { CaseId, DimId, HitId, PhaseId, PrincipleId, SwapId, ThemeId, WhyView } from '../content/surface';
import type { SectionId, ViewId } from '../content/types';

export type Mode = 'explore' | 'present' | 'tour';
export type ViewState = {
  why: { view: WhyView };
  projects: { case: 'both' | CaseId; station: string };
  challenges: { tab: 'cases' | 'tradeoffs'; theme: ThemeId; survey: 'bewertung' | 'gewoehnung'; dim: DimId };
  achievements: { tab: 'facts' | 'umbau'; fact: HitId; stage: 0 | 1 | 2; part: SwapId };
  'way-forward': { tab: 'learnings' | 'blueprint'; principle: PrincipleId | 'core'; phase: PhaseId };
};
export type Overlay = { topic?: string; source?: string; locator?: string };
export type AppState = { mode: Mode; view: ViewId; vs: ViewState; overlay: Overlay; focusSource?: string };

export const defaults: ViewState = {
  why: { view: 'overview' },
  projects: { case: 'both', station: '' },
  challenges: { tab: 'cases', theme: 'menschen', survey: 'bewertung', dim: 'kosten' },
  achievements: { tab: 'facts', fact: 'mail', stage: 1, part: 'office' },
  'way-forward': { tab: 'learnings', principle: 'core', phase: 'assess' },
};
export const initialState: AppState = { mode: 'explore', view: 'home', vs: defaults, overlay: {} };

/** Reihenfolge im Präsentationsmodus: fünf Hauptbereiche plus Abschluss. */
export const deck: ViewId[] = [...sectionOrder, 'takeaways'];
export const isSection = (v: ViewId): v is SectionId => (sectionOrder as readonly string[]).includes(v);

const views: ViewId[] = ['home', ...sectionOrder, 'takeaways', 'sources', 'method', 'knowledge'];
const pick = <T extends string>(v: string | null, allowed: readonly string[], fallback: T): T => (v && allowed.includes(v) ? (v as T) : fallback);

/** Erste sinnvolle Station je Fall (Schlüsselmoment statt leerer Zeitstrahl). */
export const defaultStation = (c: 'both' | CaseId) => (c === 'both' ? '' : projects[c].stations[0].id);

/** Liest einen Hash. Unbekannte Werte fallen auf gültige Defaults zurück. */
export function parseHash(hash: string, prev: AppState): AppState {
  const [pathRaw, query = ''] = hash.replace(/^#\/?/, '').split('?');
  const q = new URLSearchParams(query);
  const present = pathRaw === 'present';
  const name = present ? q.get('section') : pathRaw || 'home';
  const view = pick<ViewId>(name, views, present ? 'why' : 'home');
  const vs: ViewState = { ...prev.vs };
  if (view === 'why') vs.why = { view: pick(q.get('view'), Object.keys(whyClaims), 'overview') };
  if (view === 'projects') {
    const c = pick<'both' | CaseId>(q.get('case'), ['both', 'muc', 'sh'], 'both');
    const station = c === 'both' ? '' : pick(q.get('station'), projects[c].stations.map((s) => s.id), defaultStation(c));
    vs.projects = { case: c, station };
  }
  if (view === 'challenges')
    vs.challenges = {
      tab: pick(q.get('tab'), ['cases', 'tradeoffs'], 'cases'),
      theme: pick(q.get('theme'), Object.keys(themes), 'menschen'),
      survey: pick(q.get('survey'), ['bewertung', 'gewoehnung'], 'bewertung'),
      dim: pick(q.get('dim'), Object.keys(tradeoffs), 'kosten'),
    };
  if (view === 'achievements')
    vs.achievements = {
      tab: pick(q.get('tab'), ['facts', 'umbau'], 'facts'),
      fact: pick(q.get('fact'), Object.keys(hits), 'mail'),
      stage: Number(pick(q.get('stage'), ['0', '1', '2'], '1')) as 0 | 1 | 2,
      part: pick(q.get('part'), Object.keys(swaps), 'office'),
    };
  if (view === 'way-forward')
    vs['way-forward'] = {
      tab: pick(q.get('tab'), ['learnings', 'blueprint'], 'learnings'),
      principle: pick(q.get('principle'), ['core', ...principles.map((p) => p.id)], 'core'),
      phase: pick(q.get('phase'), phases.map((p) => p.id), 'assess'),
    };
  const t = q.get('topic');
  const b = q.get('beleg');
  const id = q.get('id');
  return {
    mode: present ? 'present' : prev.mode === 'tour' ? 'tour' : 'explore',
    view,
    vs,
    overlay: {
      topic: t && hasTopic(t) ? t : undefined,
      source: b && hasSource(b) ? b : undefined,
      locator: b && hasSource(b) ? q.get('stelle') ?? undefined : undefined,
    },
    focusSource: view === 'sources' && id && hasSource(id) ? id : undefined,
  };
}

export function toHash(s: AppState): string {
  const q = new URLSearchParams();
  const present = s.mode === 'present';
  if (present) q.set('section', s.view);
  if (isSection(s.view)) {
    const cur = s.vs[s.view] as Record<string, unknown>;
    const def = defaults[s.view] as Record<string, unknown>;
    for (const k of Object.keys(cur)) if (cur[k] !== def[k] && cur[k] !== '') q.set(k, String(cur[k]));
  }
  if (s.view === 'sources' && s.focusSource) q.set('id', s.focusSource);
  if (s.overlay.topic) q.set('topic', s.overlay.topic);
  if (s.overlay.source) q.set('beleg', s.overlay.source);
  if (s.overlay.source && s.overlay.locator) q.set('stelle', s.overlay.locator);
  const path = present ? 'present' : s.view === 'home' ? '' : s.view;
  const qs = q.toString();
  return `#/${path}${qs ? '?' + qs : ''}`;
}
