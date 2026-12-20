import { Fragment, useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { useStore } from '../app/store';
import { topic, topicGroups } from '../content/knowledge';
import { cite, source } from '../content/sources';
import type { Block, Inline } from '../content/types';
import { Icon } from './icons';
import { GateWidget } from './GateWidget';

function Modal({ className, label, onClose, children }: { className: string; label: string; onClose: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const d = ref.current!;
    const opener = document.activeElement as HTMLElement | null;
    if (!d.open) d.showModal();
    d.querySelector<HTMLElement>('[data-focus]')?.focus();
    return () => {
      if (d.open) d.close();
      // Fokus zurück auf den Auslöser
      requestAnimationFrame(() => opener?.isConnected && opener.focus({ preventScroll: true }));
    };
  }, []);
  return (
    <dialog
      ref={ref}
      className={className}
      aria-label={label}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onMouseDown={(e) => e.target === ref.current && onClose()}
    >
      {children}
    </dialog>
  );
}

export function Inlines({ c }: { c: Inline[] }) {
  const { openSource } = useStore();
  return (
    <>
      {c.map((x, i) =>
        x.t === 'text' ? <Fragment key={i}>{x.v}</Fragment>
        : x.t === 'strong' ? <strong key={i}>{x.v}</strong>
        : x.t === 'own' ? <span key={i} className="tag-own">eigene Ableitung</span>
        : <button key={i} type="button" className="cite" onClick={() => openSource(x.ref)} title={source(x.ref.sourceId).reference}>{cite(x.ref)}</button>,
      )}
    </>
  );
}

export function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) =>
        b.t === 'p' ? <p key={i}><Inlines c={b.c} /></p>
        : b.t === 'ul' ? <ul key={i}>{b.items.map((it, j) => <li key={j}><Inlines c={it} /></li>)}</ul>
        : (
          <div key={i} className="table-wrap" tabIndex={0} role="group" aria-label="Tabelle">
            <table>
              <thead><tr>{b.head.map((h, j) => <th key={j} scope="col"><Inlines c={h} /></th>)}</tr></thead>
              <tbody>{b.rows.map((r, j) => <tr key={j}>{r.map((c, k) => (k === 0 ? <th key={k} scope="row"><Inlines c={c} /></th> : <td key={k}><Inlines c={c} /></td>))}</tr>)}</tbody>
            </table>
          </div>
        ),
      )}
    </>
  );
}

const paperLabel = (p: string) => (p === 'E' ? 'Einleitung' : p === 'F' ? 'Fazit' : 'Kapitel ' + p.replace('6.1-', '6.1, '));

export function TopicDrawer({ id }: { id: string }) {
  const { closeOverlay, openTopic, go } = useStore();
  const t = topic(id);
  const scroll = useRef<HTMLDivElement>(null);
  useEffect(() => {
    scroll.current?.scrollTo(0, 0);
  }, [id]);
  const group = topicGroups.find((g) => g.id === t.section);
  return (
    <Modal className="drawer" label={`Vertiefung: ${t.title}`} onClose={() => closeOverlay('topic')}>
      <div className="drawer-bar">
        <span>{group?.title}</span>
        <button type="button" className="btn ghost small" onClick={() => go('knowledge')}>Alle Themen</button>
        <button type="button" className="btn-icon" onClick={() => closeOverlay('topic')} aria-label="Vertiefung schließen"><Icon name="close" /></button>
      </div>
      <div className="drawer-scroll" ref={scroll}>
        <article className="prose">
          <h2 tabIndex={-1} data-focus key={t.id}>{t.title}</h2>
          <p className="summary">{t.summary}</p>
          {t.sections.map((s, i) => (
            <section key={i}>
              {s.heading && <h3>{s.heading}</h3>}
              <Blocks blocks={s.blocks} />
            </section>
          ))}
          {t.widget === 'gate' && <GateWidget />}
          <p className="origin">Hintergrundpaper: {t.paperSections.map(paperLabel).join(' und ')}</p>
        </article>
        {t.relatedTopicIds.length > 0 && (
          <nav className="related" aria-label="Verwandte Themen">
            <h3>Weiterlesen</h3>
            {t.relatedTopicIds.map((r) => (
              <button key={r} type="button" onClick={() => openTopic(r)}>{topic(r).title}<Icon name="next" /></button>
            ))}
          </nav>
        )}
      </div>
    </Modal>
  );
}

export const host = (u: string) => {
  try {
    return new URL(u).hostname.replace(/^www\./, '');
  } catch {
    return u;
  }
};

export function EvidenceDialog({ id, locator }: { id: string; locator?: string }) {
  const { closeOverlay, focusSource } = useStore();
  const s = source(id);
  return (
    <Modal className="evidence" label={`Beleg ${s.id}`} onClose={() => closeOverlay('source')}>
      <div className="evidence-in">
        <div className="evidence-head">
          <span className="qid">{s.id}</span>
          <strong tabIndex={-1} data-focus>{cite({ sourceId: id, locator }, true)}</strong>
          <button type="button" className="btn-icon" onClick={() => closeOverlay('source')} aria-label="Beleg schließen"><Icon name="close" /></button>
        </div>
        <p className="ref">{s.reference}</p>
        <dl>
          {locator && <><dt>Fundstelle</dt><dd>{locator}</dd></>}
          <dt>Kategorie</dt><dd>{s.category}</dd>
          {s.note && <><dt>Hinweis</dt><dd>{s.note}</dd></>}
        </dl>
        <div className="evidence-links">
          {s.urls.map((u, i) => (
            <a key={u} className={i ? 'btn ghost' : 'btn solid'} href={u} target="_blank" rel="noopener noreferrer" referrerPolicy="no-referrer">
              {i ? 'Alternative Fundstelle' : 'Originalquelle öffnen'}<Icon name="out" />
            </a>
          ))}
          <button type="button" className="btn ghost" onClick={() => focusSource(id)}>Im Register zeigen</button>
        </div>
        <p className="fine">{host(s.urls[0])}. Externe Links brauchen Internet und öffnen einen neuen Tab.</p>
      </div>
    </Modal>
  );
}

/** Belege liegen über der Vertiefung, die Vertiefung über der Hauptansicht. */
export function Overlays() {
  const { state } = useStore();
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  if (!ready) return null;
  const { topic: t, source: s, locator } = state.overlay;
  return (
    <>
      {t && <TopicDrawer id={t} />}
      {s && <EvidenceDialog key={s} id={s} locator={locator} />}
    </>
  );
}
