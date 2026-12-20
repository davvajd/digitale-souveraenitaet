import { useStore } from '../app/store';
import { CableStage } from '../components/Cables';
import type { Cable } from '../components/Cables';
import { Field } from '../components/Field';
import type { FieldItem } from '../components/Field';
import { Icon } from '../components/icons';
import { Cite, SectionFrame, Segmented } from '../components/ui';
import { fact } from '../content/facts';
import { projects, shModules } from '../content/surface';
import type { CaseId } from '../content/surface';

const color = { muc: 'var(--muc)', sh: 'var(--sh)' };

function Both() {
  const { select } = useStore();
  return (
    <div className="both">
      {(['muc', 'sh'] as CaseId[]).map((c) => {
        const p = projects[c];
        const f = fact(p.heroFact);
        return (
          <button key={c} type="button" className="proj" data-case={c} onClick={() => select('projects', { case: c }, true)}>
            <svg className="proj-path" viewBox="0 0 600 200" preserveAspectRatio="none" aria-hidden="true">
              {c === 'muc' ? (
                <><path className="goal" d="M0 96H600" /><path d="M0 182C130 180 190 160 260 112S380 34 440 34s92 26 92 66-40 62-92 62-70 8-120 8" /></>
              ) : (
                <><path d="M0 182C90 180 120 150 190 150s90-42 160-46 70-38 110-48" /><path className="dash" d="M460 56c50-12 80-26 140-44" /></>
              )}
            </svg>
            <span className="proj-head"><strong>{p.name}</strong><span>{p.place}, {p.period}</span></span>
            <span className="proj-num">{c === 'sh' && <small>nahezu</small>}{f.displayValue}</span>
            <span className="proj-unit">{c === 'muc' ? 'Linux-Arbeitsplätze, Stand 23.08.2013' : 'umgestellte Postfächer, laut Land, Dezember 2025'}</span>
            <span className="proj-foot"><span>{p.question}</span><span className="open-hint">Zeitstrahl öffnen<Icon name="next" /></span></span>
          </button>
        );
      })}
    </div>
  );
}

function MucVisual({ station }: { station: string }) {
  const ziel = fact('muc-ziel');
  const ist = fact('muc-ist');
  const plus = fact('muc-plus');
  if (station === '2003' || station === '2017') {
    const [a, b] = station === '2003' ? ['Windows NT 4', 'Linux & freie Bürosoftware'] : ['Linux-Arbeitsplatz', 'Windows 10'];
    return (
      <CableStage key={station} className="swap-visual" cables={[{ id: 'x', from: ['desk', 'r'], to: ['a', 'l'], color: 'var(--muted)', dash: true, dim: true, loose: false, plug: false }, { id: 'y', from: ['desk', 'r'], to: ['b', 'l'], color: 'var(--muc)', w: 6 }]}>
        <div className="desk" data-node="desk"><Icon name="building" /><span>Stadtrat München</span></div>
        <div className="swap-opts">
          <div className="opt is-old" data-node="a"><strong>{a}</strong><span>{station === '2003' ? 'Support endet' : 'Strategie aufgegeben'}</span></div>
          <div className="opt is-new" data-node="b"><strong>{b}</strong><span>{station === '2003' ? 'beschlossen am 28. Mai 2003' : 'Ausrichtung beschlossen im November 2017'}</span></div>
        </div>
      </CableStage>
    );
  }
  const goal = Math.round(ziel.value! / 100);
  const now = Math.round(ist.value! / 100);
  const reached = station === '2013';
  const items: FieldItem[] = reached
    ? Array.from({ length: now }, (_, i) => ({ color: i < goal ? '--muc' : '--text' }))
    : Array.from({ length: goal }, () => ({ color: '--muc', outline: true, alpha: 0.8 }));
  return (
    <div className="field-visual">
      <Field items={items} shape="screen" label={reached ? `${ist.displayValue} Linux-Arbeitsplätze, rund 22 Prozent über dem Ziel von 12.000` : 'Ziel: rund 12.000 Arbeitsplätze'} />
      <p className="legend">
        <span><i className={reached ? 'k-muc' : 'k-muc-o'} />{reached ? `Ziel: rund ${ziel.displayValue}` : `Geplant: rund ${ziel.displayValue}`}</span>
        {reached && <span><i className="k-text" />rund {plus.displayValue.replace('+', '')} darüber</span>}
        <span className="unit">1 Symbol = 100 Arbeitsplätze</span>
      </p>
    </div>
  );
}

function ShVisual({ index }: { index: number }) {
  const { openTopic } = useStore();
  return (
    <div className="mods">
      {shModules.map((m) => {
        const on = m.from <= index;
        return (
          <button key={m.id} type="button" className="mod-tile" data-on={on} data-state={m.state} data-new={m.from === index} disabled={!on} onClick={() => openTopic(['auftrag', 'strategie', 'ospo'].includes(m.id) ? 'sh-strategie' : ['mail', 'office', 'linux'].includes(m.id) ? 'sh-meilensteine' : 'sh-weiterer-weg')}>
            <span className="mod-l">{m.label}</span>
            {m.value && <strong>{m.prefix && <small>{m.prefix}</small>}{m.value}</strong>}
            <span className="mod-n">{m.note}</span>
          </button>
        );
      })}
      <p className="legend"><span><i />beschlossen oder umgesetzt, laut Land</span><span><i className="k-run" />läuft noch</span></p>
    </div>
  );
}

function TimelineView({ c }: { c: CaseId }) {
  const { state, select } = useStore();
  const p = projects[c];
  const sid = state.vs.projects.station;
  const index = Math.max(0, p.stations.findIndex((s) => s.id === sid));
  const st = p.stations[index];
  const cables: Cable[] = p.stations.slice(1).map((s, i) => ({ id: s.id, from: [`st-${i}`, 'r'], to: [`st-${i + 1}`, 'l'], color: i < index ? color[c] : 'var(--line-2)', w: 6, plug: false }));
  cables.push(
    c === 'muc'
      ? { id: 'end', from: ['st-3', 'r'], to: ['st-end', 'r'], color: index === 3 ? color.muc : 'var(--line-2)', w: 6, dash: true, slack: 1.25 }
      : { id: 'end', from: ['st-3', 'r'], to: ['st-end', 'l'], color: index === 3 ? color.sh : 'var(--line-2)', w: 6, dash: true, plug: false },
  );
  return (
    <div className="timeline" data-case={c}>
      <CableStage cables={cables} className="rail">
        {p.stations.map((s, i) => (
          <button key={s.id} type="button" className="station" style={{ gridColumn: i + 1 }} data-i={i} aria-pressed={i === index} data-past={i <= index} onClick={() => select('projects', { station: s.id })}>
            <span className="knot" data-node={`st-${i}`} />
            <strong>{s.year}</strong><span>{s.label}</span>
          </button>
        ))}
        <span className="rail-end" data-node="st-end">{c === 'muc' ? 'Windows 10' : 'offen'}</span>
      </CableStage>
      <div className="detail" key={c}>
        <div className="detail-text">
          <p className="year">{st.year}</p>
          <h2>{st.label}</h2>
          <p className="body">{st.text}</p>
          {st.caveat && <p className="caveat">{st.caveat}</p>}
          <Cite refs={st.evidence} />
        </div>
        <div className="detail-visual">{c === 'muc' ? <MucVisual station={st.id} /> : <ShVisual index={index} />}</div>
      </div>
    </div>
  );
}

export function Projects() {
  const { state, select } = useStore();
  const { case: c, station } = state.vs.projects;
  const st = c === 'both' ? null : projects[c].stations.find((s) => s.id === station) ?? projects[c].stations[0];
  return (
    <SectionFrame
      id="projects"
      topic={st ? st.topic : 'vergleich'}
      evidence={c === 'both' ? [...fact('muc-ist').evidence, fact('sh-mail-scope-2025').evidence[0]] : []}
      lead="München entschied sich 2003 für Linux und 2017 wieder dagegen. Schleswig-Holstein ist heute mitten im Umstieg."
      control={<Segmented label="Projekt wählen" value={c} onChange={(v) => select('projects', { case: v }, true)} options={[{ id: 'muc', label: 'München', accent: 'muc' }, { id: 'both', label: 'Beide' }, { id: 'sh', label: 'Schleswig-Holstein', accent: 'sh' }]} />}
    >
      {c === 'both' ? <Both /> : <TimelineView c={c} />}
    </SectionFrame>
  );
}
