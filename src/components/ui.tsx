import type { ReactNode } from 'react';
import { useStore } from '../app/store';
import { defaults, isSection } from '../app/state';
import { cite, citeBare, source } from '../content/sources';
import { sectionMeta, sectionOrder } from '../content/surface';
import type { EvidenceRef, SectionId } from '../content/types';
import { Icon } from './icons';

/** ≠ fehlt in den eingebetteten Schriften und wird deshalb gezeichnet. */
export const Neq = () => (
  <svg className="neq" viewBox="0 0 24 24" role="img" aria-label="ungleich">
    <path d="M3 9h18M3 15.500h18M16.500 3.500l-9 17" />
  </svg>
);
export function Rich({ text }: { text: string }) {
  const parts = text.split('≠');
  return <>{parts.map((p, i) => (i ? [<Neq key={i} />, p] : p))}</>;
}

export function Cite({ refs, label }: { refs: EvidenceRef[]; label?: string }) {
  const { openSource } = useStore();
  if (!refs.length) return null;
  return (
    <span className="cites">
      {label && <span className="cites-label">{label}</span>}
      {refs.map((r, i) => (
        <button key={i} type="button" className="cite" onClick={() => openSource(r)} title={source(r.sourceId).reference} aria-label={`Beleg öffnen: ${cite(r, true)}`}>
          {citeBare(r)}
        </button>
      ))}
    </span>
  );
}

export function Segmented<T extends string>({ value, options, onChange, label }: { value: T; options: { id: T; label: string; accent?: string }[]; onChange: (v: T) => void; label: string }) {
  return (
    <div className="segmented" role="group" aria-label={label}>
      {options.map((o) => (
        <button key={o.id} type="button" aria-pressed={o.id === value} data-accent={o.accent} onClick={() => onChange(o.id)}>
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function SectionFrame({ id, lead, control, evidence, topic, children, hypothetical }: { id: SectionId; lead: ReactNode; control?: ReactNode; evidence: EvidenceRef[]; topic: string; children: ReactNode; hypothetical?: boolean }) {
  const { state, go, step, reset, openTopic } = useStore();
  const m = sectionMeta[id];
  const i = sectionOrder.indexOf(id);
  const next = sectionOrder[i + 1];
  const nextTitle = next ? sectionMeta[next].title : 'Key Takeaways';
  const dirty = isSection(state.view) && JSON.stringify(state.vs[id]) !== JSON.stringify(defaults[id]);
  return (
    <section className="view section" data-accent={m.accent} aria-labelledby={`h-${id}`}>
      <header className="view-head">
        <span className="view-nr" aria-hidden="true">{m.nr}</span>
        <h1 id={`h-${id}`} tabIndex={-1}>{m.headline}</h1>
        <p className="lead"><span>{lead}</span></p>
        {control && <div className="view-control">{control}</div>}
      </header>
      <div className="view-body">{children}</div>
      <footer className="view-foot">
        <p className="takeaway"><Icon name="plug" />{m.takeaway}</p>
        <div className="foot-src">
          {hypothetical ? <span className="tag-hypo">Hypothetisches Szenario, keine Prognose</span> : <Cite refs={evidence} label="Belege" />}
        </div>
        <div className="foot-act">
          <button type="button" className="btn-icon" onClick={reset} disabled={!dirty} aria-label="Ansicht zurücksetzen" title="Ansicht zurücksetzen"><Icon name="reset" /></button>
          <button type="button" className="btn ghost" onClick={() => openTopic(topic)}><Icon name="layers" />Vertiefen</button>
          {state.mode !== 'tour' && (
            <button type="button" className="btn solid" onClick={() => (state.mode === 'present' ? step(1) : go(next ?? 'takeaways'))} aria-label={`Weiter: ${nextTitle}`}>
              Weiter<Icon name="next" />
            </button>
          )}
        </div>
      </footer>
    </section>
  );
}
