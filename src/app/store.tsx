import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { deck, defaultStation, defaults, initialState, isSection, parseHash, toHash } from './state';
import type { AppState, Mode, Overlay, ViewState } from './state';
import { tourSteps } from './tour';
import type { EvidenceRef, ViewId } from '../content/types';

type Tour = { index: number; playing: boolean; elapsed: number };
type Store = {
  state: AppState;
  tour: Tour | null;
  go: (view: ViewId, patch?: object) => void;
  select: <K extends keyof ViewState>(k: K, patch: Partial<ViewState[K]>, push?: boolean) => void;
  reset: () => void;
  openTopic: (id: string) => void;
  openSource: (ref: EvidenceRef) => void;
  closeOverlay: (which: 'topic' | 'source') => void;
  present: (from?: ViewId) => void;
  exitMode: () => void;
  step: (d: 1 | -1) => void;
  startTour: () => void;
  tourStep: (d: 1 | -1) => void;
  tourToggle: () => void;
  focusSource: (id: string) => void;
};
const Ctx = createContext<Store | null>(null);
export const useStore = () => {
  const s = useContext(Ctx);
  if (!s) throw new Error('Store fehlt');
  return s;
};

const readHash = () => {
  try {
    return window.location.hash;
  } catch {
    return '';
  }
};

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(() => parseHash(readHash(), initialState));
  const [tour, setTour] = useState<Tour | null>(null);
  const ref = useRef(state);
  const written = useRef(readHash());

  /** Einzige Schreibstelle: Zustand setzen und Hash nachziehen. push = neuer Verlaufseintrag. */
  const commit = useCallback((next: AppState, push: boolean) => {
    ref.current = next;
    setState(next);
    const h = toHash(next);
    if (h === written.current) return;
    written.current = h;
    try {
      if (push) window.history.pushState(null, '', h);
      else window.history.replaceState(null, '', h);
    } catch {
      /* Verlauf nicht verfügbar (z. B. eingebettete Vorschau): Die App läuft ohne URL weiter. */
    }
  }, []);

  useEffect(() => {
    const onPop = () => {
      const h = readHash();
      if (h === written.current) return;
      written.current = h;
      const next = parseHash(h, ref.current);
      setTour(null);
      if (next.mode === 'tour') next.mode = 'explore';
      ref.current = next;
      setState(next);
    };
    window.addEventListener('popstate', onPop);
    window.addEventListener('hashchange', onPop);
    return () => {
      window.removeEventListener('popstate', onPop);
      window.removeEventListener('hashchange', onPop);
    };
  }, []);

  const pauseTour = useCallback(() => setTour((t) => (t && t.playing ? { ...t, playing: false } : t)), []);

  const applyTourStep = useCallback(
    (index: number, playing = true) => {
      const st = tourSteps[index];
      const cur = ref.current;
      const vs = { ...cur.vs };
      for (const [k, p] of Object.entries(st.patch ?? {})) (vs as Record<string, object>)[k] = { ...(vs as Record<string, object>)[k], ...p };
      setTour({ index, playing, elapsed: 0 });
      commit({ ...cur, mode: 'tour', view: st.view, vs, overlay: {} }, false);
    },
    [commit],
  );

  // Taktgeber des Rundgangs (nur im Tour-Modus, pausiert bei Tabwechsel)
  useEffect(() => {
    if (!tour?.playing) return;
    const TICK = 100;
    const id = window.setInterval(() => {
      if (document.hidden) return;
      setTour((t) => (t && t.playing ? { ...t, elapsed: t.elapsed + TICK } : t));
    }, TICK);
    return () => window.clearInterval(id);
  }, [tour?.playing, tour?.index]);
  useEffect(() => {
    if (!tour?.playing || tour.elapsed < tourSteps[tour.index].ms) return;
    if (tour.index + 1 < tourSteps.length) applyTourStep(tour.index + 1);
    else {
      setTour(null);
      commit({ ...ref.current, mode: 'explore' }, false);
    }
  }, [tour, applyTourStep, commit]);

  const store = useMemo<Store>(() => {
    const cur = () => ref.current;
    const setOverlay = (o: Overlay, push = true) => commit({ ...cur(), overlay: o }, push);
    const setMode = (mode: Mode, view: ViewId) => commit({ ...cur(), mode, view, overlay: {} }, true);
    return {
      state,
      tour,
      go: (view, patch) => {
        const s = cur();
        const vs = patch && isSection(view) ? { ...s.vs, [view]: { ...s.vs[view], ...patch } } : s.vs;
        const keep = s.mode === 'present' && deck.includes(view);
        if (s.mode === 'tour') setTour(null);
        commit({ ...s, mode: keep ? 'present' : 'explore', view, vs, overlay: {}, focusSource: undefined }, true);
      },
      select: (k, patch, push = false) => {
        pauseTour();
        const s = cur();
        const next = { ...s.vs[k], ...patch } as ViewState[typeof k];
        if (k === 'projects' && 'case' in patch && !('station' in patch)) (next as ViewState['projects']).station = defaultStation((next as ViewState['projects']).case);
        commit({ ...s, vs: { ...s.vs, [k]: next } }, push);
      },
      reset: () => {
        pauseTour();
        const s = cur();
        if (isSection(s.view)) commit({ ...s, vs: { ...s.vs, [s.view]: defaults[s.view] } }, false);
      },
      openTopic: (id) => {
        pauseTour();
        setOverlay({ topic: id });
      },
      openSource: (r) => {
        pauseTour();
        setOverlay({ ...cur().overlay, source: r.sourceId, locator: r.locator });
      },
      closeOverlay: (which) => setOverlay(which === 'topic' ? {} : { topic: cur().overlay.topic }, false),
      present: (from) => {
        setTour(null);
        setMode('present', from ?? (deck.includes(cur().view) ? cur().view : 'why'));
      },
      exitMode: () => {
        setTour(null);
        commit({ ...cur(), mode: 'explore' }, true);
      },
      step: (d) => {
        const s = cur();
        const i = deck.indexOf(s.view);
        const n = Math.min(deck.length - 1, Math.max(0, (i < 0 ? 0 : i) + d));
        if (n !== i) commit({ ...s, view: deck[n], overlay: {} }, true);
      },
      startTour: () => {
        commit({ ...cur(), overlay: {} }, true);
        applyTourStep(0);
      },
      tourStep: (d) => {
        if (!tour) return;
        // Vor/Zurück springt zum nächsten Hauptbereich, nicht durch jeden Einzelzustand.
        const here = tourSteps[tour.index].view;
        const order = deck;
        const target = order[order.indexOf(here) + d];
        if (!target) return;
        applyTourStep(tourSteps.findIndex((x) => x.view === target), tour.playing);
      },
      tourToggle: () => {
        if (!tour) return;
        if (tour.playing) pauseTour();
        else applyTourStep(tour.index, true);
      },
      focusSource: (id) => commit({ ...cur(), mode: 'explore', view: 'sources', overlay: {}, focusSource: id }, true),
    };
  }, [state, tour, commit, pauseTour, applyTourStep]);

  return <Ctx.Provider value={store}>{children}</Ctx.Provider>;
}
