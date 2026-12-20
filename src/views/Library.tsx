import { useEffect, useMemo, useRef, useState } from 'react';
import { useStore } from '../app/store';
import { Icon } from '../components/icons';
import { Blocks, host } from '../components/Overlays';
import { topic, topicGroups, topics } from '../content/knowledge';
import { categories, cite, registryRaw, sources } from '../content/sources';
import type { Block, Inline } from '../content/types';

const norm = (s: string) => s.replace(/\u00a0/g, ' ').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const plain = (c: Inline[]) => c.map((x) => (x.t === 'text' || x.t === 'strong' ? x.v : '')).join('');
const blockText = (b: Block) => (b.t === 'p' ? plain(b.c) : b.t === 'ul' ? b.items.map(plain).join(' ') : [b.head, ...b.rows].flat().map(plain).join(' '));
const index = topics.map((t) => ({ t, text: norm([t.title, t.summary, ...t.sections.flatMap((s) => [s.heading, ...s.blocks.map(blockText)])].join(' ')) }));
const usedIn = (id: string) => topics.filter((t) => t.evidence.some((e) => e.sourceId === id));

export function Knowledge() {
  const { openTopic } = useStore();
  const [q, setQ] = useState('');
  const hit = useMemo(() => new Set(index.filter((x) => norm(q).split(/\s+/).every((w) => x.text.includes(w))).map((x) => x.t.id)), [q]);
  return (
    <section className="view page" aria-labelledby="h-k">
      <h1 id="h-k" tabIndex={-1}>Themen zum Vertiefen</h1>
      <p className="page-lead">Das Wissen aus dem Hintergrundpaper, geordnet nach den fünf Bereichen. Jedes Thema ist einzeln lesbar und mit Quellen belegt.</p>
      <label className="search"><Icon name="search" /><input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Zum Beispiel TCO, Befragung, Gate" aria-label="Themen durchsuchen" /></label>
      {hit.size === 0 && <p className="empty">Kein Thema gefunden. Versuche einen kürzeren Begriff.</p>}
      <div className="topic-groups">
        {topicGroups.map((g) => {
          const ts = topics.filter((t) => t.section === g.id && hit.has(t.id));
          return ts.length ? (
            <section key={g.id}>
              <h2>{g.title}</h2>
              {ts.map((t) => <button key={t.id} type="button" className="topic-row" onClick={() => openTopic(t.id)}><strong>{t.title}</strong><span>{t.summary}</span></button>)}
            </section>
          ) : null;
        })}
      </div>
    </section>
  );
}

export function Sources() {
  const { state, openTopic, openSource } = useStore();
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('');
  const focus = useRef<HTMLLIElement>(null);
  useEffect(() => {
    if (!state.focusSource) return;
    const id = requestAnimationFrame(() => focus.current?.scrollIntoView({ block: 'center' }));
    return () => cancelAnimationFrame(id);
  }, [state.focusSource]);
  const list = sources.filter((s) => (!cat || s.category === cat) && norm([s.id, s.reference, s.shortCitation, s.category, s.note].join(' ')).includes(norm(q)));
  const download = () => {
    const url = URL.createObjectURL(new Blob([registryRaw], { type: 'application/json' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sources.json';
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  };
  return (
    <section className="view page" aria-labelledby="h-s">
      <div className="page-top">
        <div>
          <h1 id="h-s" tabIndex={-1}>Quellen</h1>
          <p className="page-lead">{sources.length} Quellen aus dem Hintergrundpaper, Kurzbelege orientiert an APA 7. Recherchestand 17. Dezember 2026, Links seitdem nicht erneut geprüft.</p>
        </div>
        <button type="button" className="btn ghost" onClick={download}><Icon name="down" />sources.json</button>
      </div>
      <div className="filters">
        <label className="search"><Icon name="search" /><input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Autor, Titel oder Q-ID" aria-label="Quellen durchsuchen" /></label>
        <label className="select"><span className="sr-only">Kategorie</span>
          <select value={cat} onChange={(e) => setCat(e.target.value)}><option value="">Alle Kategorien</option>{categories.map((c) => <option key={c}>{c}</option>)}</select>
        </label>
        <span className="fine" aria-live="polite">{list.length} Treffer</span>
      </div>
      <ul className="source-list">
        {list.map((s) => (
          <li key={s.id} id={s.id} ref={s.id === state.focusSource ? focus : undefined} data-focus={s.id === state.focusSource}>
            <span className="qid">{s.id}</span>
            <div>
              <button type="button" className="src-title" onClick={() => openSource({ sourceId: s.id })}>{cite({ sourceId: s.id }, true)}</button>
              <p>{s.reference}</p>
              {s.note && <p className="note">{s.note}</p>}
              <p className="src-links">
                {s.urls.map((u) => <a key={u} href={u} target="_blank" rel="noopener noreferrer" referrerPolicy="no-referrer">{host(u)}<Icon name="out" /></a>)}
                {usedIn(s.id).slice(0, 3).map((t) => <button key={t.id} type="button" onClick={() => openTopic(t.id)}>{t.title}</button>)}
              </p>
            </div>
          </li>
        ))}
      </ul>
      {!list.length && <p className="empty">Keine Quelle gefunden. Prüfe Suchbegriff und Kategorie.</p>}
    </section>
  );
}

export function Method() {
  const { openTopic } = useStore();
  const t = topic('methodik');
  return (
    <section className="view page" aria-labelledby="h-m">
      <h1 id="h-m" tabIndex={-1}>{t.title}</h1>
      <p className="page-lead">{t.summary}</p>
      <div className="prose">
        {t.sections.map((s) => <section key={s.heading}><h3>{s.heading}</h3><Blocks blocks={s.blocks} /></section>)}
        <p className="method-links">
          <button type="button" className="btn ghost" onClick={() => openTopic('vergleich')}>Grenzen des Vergleichs</button>
          <button type="button" className="btn ghost" onClick={() => openTopic('rueckbindung')}>Herleitung des Modells</button>
        </p>
        <p className="origin">Diese Anwendung läuft vollständig offline, speichert nichts und überträgt keine Daten. Schriften: Instrument Sans und JetBrains Mono (SIL Open Font License 1.1). Oberfläche: React (MIT-Lizenz).</p>
      </div>
    </section>
  );
}
