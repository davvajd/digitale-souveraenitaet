import { useEffect } from 'react';
import type { CSSProperties } from 'react';
import { useStore } from '../app/store';
import { deck } from '../app/state';
import { tourSteps } from '../app/tour';
import { sectionMeta, sectionOrder } from '../content/surface';
import type { ViewId } from '../content/types';
import { Icon } from './icons';

export const Logo = () => (
  <svg className="logo" viewBox="0 0 32 32" aria-hidden="true">
    <path d="M5 9l7 7-7 7M15 23h12" />
  </svg>
);

/** Befehlsnamen im Terminal-Stil, ein Name je Hauptbereich. */
export const cmd: Record<ViewId, string> = { home: 'start', why: 'warum', projects: 'projekte', challenges: 'abwaegen', achievements: 'ergebnisse', 'way-forward': 'vorgehen', takeaways: 'takeaways', sources: 'quellen', method: 'methodik', knowledge: 'themen' };

const label = (v: ViewId) => (v === 'takeaways' ? 'Key Takeaways' : sectionMeta[v as keyof typeof sectionMeta].nav);

export function Header() {
  const { state, go, present, startTour, exitMode, step, tour, tourStep, tourToggle } = useStore();
  const { mode, view } = state;
  const home = view === 'home';
  const idx = deck.indexOf(view);
  const fullscreen = () => {
    const d = document;
    if (d.fullscreenElement) void d.exitFullscreen();
    else d.documentElement.requestFullscreen?.().catch(() => undefined);
  };
  return (
    <header className="topbar" data-mode={mode}>
      <button type="button" className="brand" onClick={() => go('home')} aria-label="Zur Übersicht">
        <Logo />
        <span><b>studi@hm</b>:<i>~/digitale-souveraenitaet{home ? '' : `/${cmd[view]}`}</i>$</span>
      </button>


      <div className="tools">
        {mode === 'tour' && tour ? (
          <div className="tourbar" role="group" aria-label="Rundgang steuern">
            <span className="tour-progress" aria-hidden="true">
              {deck.map((v) => {
                const steps = tourSteps.map((s, i) => ({ ...s, i })).filter((s) => s.view === v);
                const total = steps.reduce((a, s) => a + s.ms, 0);
                const done = steps.reduce((a, s) => a + (s.i < tour.index ? s.ms : s.i === tour.index ? Math.min(tour.elapsed, s.ms) : 0), 0);
                return <i key={v} style={{ '--p': done / total } as CSSProperties} />;
              })}
            </span>
            <button type="button" className="btn-icon" onClick={() => tourStep(-1)} disabled={idx <= 0} aria-label="Voriger Bereich"><Icon name="prev" /></button>
            <button type="button" className="btn-icon is-main" onClick={tourToggle} aria-label={tour.playing ? 'Rundgang anhalten' : 'Rundgang fortsetzen'}><Icon name={tour.playing ? 'pause' : 'play'} /></button>
            <button type="button" className="btn-icon" onClick={() => tourStep(1)} disabled={idx >= deck.length - 1} aria-label="Nächster Bereich"><Icon name="next" /></button>
            <button type="button" className="btn ghost small" onClick={exitMode}>Beenden</button>
          </div>
        ) : mode === 'present' ? (
          <div className="presentbar" role="group" aria-label="Präsentation steuern">
            <button type="button" className="btn-icon" onClick={() => step(-1)} disabled={idx <= 0} aria-label="Zurück"><Icon name="prev" /></button>
            <button type="button" className="btn-icon" onClick={() => step(1)} disabled={idx >= deck.length - 1} aria-label="Weiter"><Icon name="next" /></button>
            <button type="button" className="btn-icon" onClick={fullscreen} aria-label="Vollbild umschalten" title="Vollbild"><Icon name="full" /></button>
            <button type="button" className="btn ghost small" onClick={exitMode}>Beenden</button>
          </div>
        ) : (
          <>
            {!home && (
              <>
                <button type="button" className="btn-icon" onClick={startTour} aria-label="Rundgang starten" title="Rundgang starten"><Icon name="play" /></button>
                <button type="button" className="btn-icon" onClick={() => present()} aria-label="Präsentation ab hier starten" title="Präsentation ab hier starten"><Icon name="deck" /></button>
              </>
            )}
            <button type="button" className="link" aria-current={view === 'knowledge' ? 'page' : undefined} onClick={() => go('knowledge')}>Themen</button>
            <button type="button" className="link" aria-current={view === 'sources' ? 'page' : undefined} onClick={() => go('sources')}>Quellen</button>
            <button type="button" className="link" aria-current={view === 'method' ? 'page' : undefined} onClick={() => go('method')}>Methodik</button>
          </>
        )}
      </div>
    </header>
  );
}

/** Statusleiste im Stil eines Terminal-Multiplexers: Direktwahl der Hauptbereiche. */
export function StatusBar() {
  const { state, go } = useStore();
  const { view } = state;
  return (
    <footer className="statusbar">
      <span className="sb-session" aria-hidden="true">[souv]</span>
      <nav className="steps" aria-label="Hauptbereiche">
        <button type="button" aria-current={view === 'home' ? 'page' : undefined} aria-label="Übersicht" onClick={() => go('home')}><b>0</b><span>start</span></button>
        {deck.map((v) => (
          <button key={v} type="button" data-accent={v === 'takeaways' ? 'text' : sectionMeta[v as keyof typeof sectionMeta].accent} aria-current={v === view ? 'page' : undefined} aria-label={label(v)} onClick={() => go(v)}>
            {v !== 'takeaways' ? <b>{sectionOrder.indexOf(v as (typeof sectionOrder)[number]) + 1}</b> : <b>6</b>}
            <Icon name={v === 'takeaways' ? 'check' : 'next'} /><span>{cmd[v]}</span>
          </button>
        ))}
      </nav>
      <span className="sb-right">Snapshot 17.12.2026</span>
    </footer>
  );
}

/** Tastatur: Präsentation und Rundgang. Fokussierte Bedienelemente und Dialoge behalten ihre eigenen Tasten. */
export function useDeckKeys() {
  const { state, step, exitMode, tourStep, tourToggle } = useStore();
  useEffect(() => {
    if (state.mode === 'explore') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || document.querySelector('dialog[open]')) return;
      const el = e.target as HTMLElement;
      const inField = !!el.closest?.('input, select, textarea, [contenteditable]');
      const control = el.closest?.('button, a');
      const onControl = inField || (!!control && control.matches(':focus-visible'));
      const page = e.key === 'PageDown' ? 1 : e.key === 'PageUp' ? -1 : 0;
      const arrow = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      const d = (!inField && page) || (!onControl && arrow);
      if (d) {
        e.preventDefault();
        if (state.mode === 'present') step(d as 1 | -1);
        else tourStep(d as 1 | -1);
      } else if (e.key === ' ' && !onControl) {
        e.preventDefault();
        if (state.mode === 'present') step(e.shiftKey ? -1 : 1);
        else tourToggle();
      } else if (e.key === 'Escape' && !document.fullscreenElement) exitMode();
    };
    // Nach einem Mausklick soll die Pfeiltaste bzw. der Presenter sofort wieder blättern.
    const onClick = (e: MouseEvent) => {
      if (e.detail === 0) return; // per Tastatur ausgelöst: Fokus behalten
      const b = (e.target as HTMLElement).closest?.('button');
      if (b && !document.querySelector('dialog[open]')) requestAnimationFrame(() => b.matches(':focus') && b.blur());
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('click', onClick);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('click', onClick);
    };
  }, [state.mode, step, exitMode, tourStep, tourToggle]);
}
