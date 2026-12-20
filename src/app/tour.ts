import type { ViewId } from '../content/types';
import type { ViewState } from './state';

/** Geführter Rundgang: dieselben Ansichten, nur automatisch angesteuert. Zeiten in Millisekunden. */
export type TourStep = { view: ViewId; patch?: { [K in keyof ViewState]?: Partial<ViewState[K]> }; ms: number };
const s = 1000;
export const tourSteps: TourStep[] = [
  { view: 'why', patch: { why: { view: 'overview' } }, ms: 7 * s },
  { view: 'why', patch: { why: { view: 'eco' } }, ms: 7 * s },
  { view: 'why', patch: { why: { view: 'open' } }, ms: 9 * s },

  { view: 'projects', patch: { projects: { case: 'both', station: '' } }, ms: 7 * s },
  { view: 'projects', patch: { projects: { case: 'muc', station: '2013' } }, ms: 8 * s },
  { view: 'projects', patch: { projects: { case: 'muc', station: '2017' } }, ms: 8 * s },
  { view: 'projects', patch: { projects: { case: 'sh', station: '2026' } }, ms: 9 * s },

  { view: 'challenges', patch: { challenges: { tab: 'cases', theme: 'menschen', survey: 'bewertung' } }, ms: 9 * s },
  { view: 'challenges', patch: { challenges: { tab: 'cases', theme: 'betrieb' } }, ms: 9 * s },
  { view: 'challenges', patch: { challenges: { tab: 'tradeoffs', dim: 'kosten' } }, ms: 9 * s },

  { view: 'achievements', patch: { achievements: { tab: 'facts', fact: 'mail' } }, ms: 8 * s },
  { view: 'achievements', patch: { achievements: { tab: 'facts', fact: 'office' } }, ms: 7 * s },
  { view: 'achievements', patch: { achievements: { tab: 'umbau', stage: 0, part: 'office' } }, ms: 5 * s },
  { view: 'achievements', patch: { achievements: { tab: 'umbau', stage: 1, part: 'office' } }, ms: 9 * s },

  { view: 'way-forward', patch: { 'way-forward': { tab: 'learnings', principle: 'core' } }, ms: 9 * s },
  { view: 'way-forward', patch: { 'way-forward': { tab: 'blueprint', phase: 'assess' } }, ms: 10 * s },
  { view: 'way-forward', patch: { 'way-forward': { tab: 'blueprint', phase: 'transform' } }, ms: 9 * s },

  { view: 'takeaways', ms: 15 * s },
];
export const tourTotal = tourSteps.reduce((a, b) => a + b.ms, 0);
