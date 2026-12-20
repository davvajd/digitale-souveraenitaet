import { useState } from 'react';
import { useStore } from '../app/store';
import { CableStage } from '../components/Cables';
import type { Cable } from '../components/Cables';
import { Icon } from '../components/icons';
import { Cite, SectionFrame } from '../components/ui';
import { whyClaims, whyPerspectives } from '../content/surface';
import type { WhyView } from '../content/surface';

const ports = [
  { id: 'dok', label: 'Dokumente', icon: 'doc', to: ['s-office'] },
  { id: 'kom', label: 'Kommunikation', icon: 'mail', to: ['s-cloud'] },
  { id: 'ident', label: 'Identitäten', icon: 'badge', to: ['s-login'] },
  { id: 'fach', label: 'Fachverfahren', icon: 'stamp', to: ['s-os', 's-office'] },
  { id: 'daten', label: 'Daten', icon: 'data', to: ['s-cloud'] },
];
const services = [
  { id: 's-os', label: 'Betriebssystem', icon: 'screen' },
  { id: 's-cloud', label: 'Cloud-Dienst', icon: 'cloud' },
  { id: 's-office', label: 'Office-Paket', icon: 'doc' },
  { id: 's-login', label: 'Anmeldedienst', icon: 'badge' },
];
const openModules = ['Eigener Betrieb', 'Dienstleister A', 'Dienstleister B', 'Dienstleister C', 'Öffentliches Rechenzentrum'];
const effect: Record<string, { label: string; s: 'down' | 'part' | 'ok' }> = {
  kom: { label: 'steht still', s: 'down' },
  daten: { label: 'kein Zugriff', s: 'down' },
  dok: { label: 'läuft weiter', s: 'ok' },
  ident: { label: 'läuft weiter', s: 'ok' },
  fach: { label: 'läuft weiter', s: 'ok' },
};
const tags: Partial<Record<WhyView, (string | null)[]>> = {
  eco: ['Vertrag', null, 'Preis', null, 'Wechselkosten'],
  data: ['Wer betreibt?', null, 'Wer greift zu?', null, 'Welches Recht gilt?'],
  tech: ['Dateiformate', null, 'Schnittstellen', 'Makros', null],
};
const iconFor: Record<string, string> = { geo: 'globe', eco: 'coins', data: 'shield', tech: 'plug', whatif: 'cloud', open: 'split' };

export function Why() {
  const { state, select } = useStore();
  const view = state.vs.why.view;
  const claim = whyClaims[view];
  // Im offenen Zustand lässt sich jede Funktion einem anderen Anbieter zuordnen.
  const [assign, setAssign] = useState([0, 1, 2, 3, 4]);
  const open = view === 'open';
  const whatif = view === 'whatif';
  const set = (v: WhyView) => select('why', { view: v === view ? 'overview' : v });

  const cables: Cable[] = open
    ? ports.map((p, i) => ({ id: p.id + '0', from: [p.id, 't'], to: [`m${assign[i]}`, 'b', 0.2 + 0.15 * assign.slice(0, i).filter((x) => x === assign[i]).length + (assign.filter((x) => x === assign[i]).length === 1 ? 0.3 : 0)], color: 'var(--sh)', w: 5 }))
    : ports.flatMap((p, i) =>
        p.to.map((t, j): Cable => {
          const hit = whatif && t === 's-cloud';
          return {
            id: p.id + j,
            from: [p.id, 't', p.to.length > 1 ? 0.35 + 0.3 * j : 0.5],
            to: [t, 'b', t === 's-cloud' ? (i === 1 ? 0.35 : 0.7) : t === 's-office' ? (i === 0 ? 0.3 : 0.7) : 0.5],
            color: hit ? 'var(--muted)' : view === 'data' ? 'var(--model-2)' : 'var(--risk)',
            w: view === 'eco' ? 8 : 5,
            slack: view === 'eco' ? 0.35 : 1.15,
            dim: whatif && !hit,
            flow: view === 'data',
            loose: hit,
            dash: view === 'tech' && p.id === 'fach',
          };
        }),
      );

  return (
    <SectionFrame
      id="why"
      topic={claim.topic}
      hypothetical={whatif}
      evidence={view === 'overview' ? [] : claim.evidence}
      lead={<>2019 zeigte eine Marktanalyse für das Bundesinnenministerium: Die Bundesverwaltung hängt erheblich von wenigen Softwareanbietern ab, vor allem von Microsoft. <Cite refs={whyClaims.overview.evidence} /></>}
    >
      <div className="why">
        <div className="why-list" role="group" aria-label="Perspektive wählen">
          {whyPerspectives.map((v) => (
            <button key={v} type="button" className="pick" aria-pressed={v === view} onClick={() => set(v)}>
              <Icon name={iconFor[v]} />{whyClaims[v].label}
            </button>
          ))}
          <div className="why-scen">
            <button type="button" className="pick is-what" aria-pressed={whatif} onClick={() => set('whatif')}><Icon name={iconFor.whatif} />{whyClaims.whatif.label}</button>
            <button type="button" className="pick is-open" aria-pressed={open} onClick={() => set('open')}><Icon name={iconFor.open} />{whyClaims.open.label}</button>
          </div>
        </div>

        <div className="why-stage" data-view={view}>
          <CableStage cables={cables} className="net">
            <div className="net-top">
              {open ? (
                <div className="open-row">
                  {openModules.map((m, i) => <div key={m} className="mod" data-node={`m${i}`} data-used={assign.includes(i)}>{m}</div>)}
                </div>
              ) : (
                <div className="eco">
                  <span className="eco-name">Ein Anbieter-Ökosystem</span>
                  <div className="eco-row">
                    {services.map((s) => (
                      <div key={s.id} className="svc" data-node={s.id} data-off={whatif && s.id === 's-cloud'}>
                        <Icon name={s.icon} /><span>{s.label}</span>
                        {whatif && s.id === 's-cloud' && <em>fällt weg</em>}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
            <div className="net-mid">
              {view === 'geo' && <div className="border-line"><span>anderer Rechtsraum</span><span>Verwaltung in Deutschland</span></div>}
              {tags[view]?.map((t, i) => <span key={i} className={t ? 'tag' : ''}>{t}</span>)}
              {open && ['wechseln', 'gestalten', 'Einfluss nehmen'].map((t) => <span key={t} className="verb">{t}</span>)}
            </div>
            <div className="net-ports">
              {ports.map((p, i) => {
                const inner = (
                  <>
                    <Icon name={p.icon} /><span>{p.label}</span>
                    {whatif && <em data-s={effect[p.id].s}>{effect[p.id].label}</em>}
                  </>
                );
                return open ? (
                  <button key={p.id} type="button" className="port" data-node={p.id} aria-label={`${p.label}: Anbieter wechseln, aktuell ${openModules[assign[i]]}`} onClick={() => setAssign(assign.map((a, j) => (j === i ? (a + 1) % openModules.length : a)))}>{inner}</button>
                ) : (
                  <div key={p.id} className="port" data-node={p.id} data-s={whatif ? effect[p.id].s : undefined}>{inner}</div>
                );
              })}
              <span className="strip-name"><Icon name="building" />Öffentliche Verwaltung</span>
            </div>
          </CableStage>
          <p className="caption" aria-live="polite">
            <span>{claim.surface}{claim.context && <small>{claim.context}</small>}</span>
            <i>{open ? 'Schema. Funktion antippen und Anbieter wechseln.' : 'Schematische Darstellung'}</i>
          </p>
        </div>
      </div>
    </SectionFrame>
  );
}
