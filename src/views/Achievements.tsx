import type { CSSProperties } from 'react';
import { useStore } from '../app/store';
import { CableStage } from '../components/Cables';
import type { Cable } from '../components/Cables';
import { Field } from '../components/Field';
import type { FieldItem } from '../components/Field';
import { Icon } from '../components/icons';
import { Cite, SectionFrame, Segmented } from '../components/ui';
import { fact } from '../content/facts';
import { hits, stageLabels, swaps } from '../content/surface';
import type { HitId, SwapId } from '../content/surface';

const rep = (n: number, color: string, more: Partial<FieldItem> = {}): FieldItem[] => Array.from({ length: n }, () => ({ color, ...more }));
const fields: Record<HitId, { items: FieldItem[]; shape: 'mail' | 'square' | 'person' | 'screen'; cols?: number }> = {
  mail: { shape: 'mail', items: rep(440, '--sh') },
  office: { shape: 'square', cols: 20, items: [...rep(79, '--sh'), ...rep(1, '--sh', { alpha: 0.6 }), ...rep(20, '--line-2')] },
  linux: { shape: 'person', items: rep(200, '--sh') },
  limux: { shape: 'screen', items: [...rep(120, '--muc'), ...rep(27, '--text')] },
};

function Facts() {
  const { state, select } = useStore();
  const id = state.vs.achievements.fact;
  const h = hits[id];
  const f = fact(h.factId);
  return (
    <div className="hits" data-case={h.case}>
      <div className="hit-main">
        <div className="hit-text">
          <p className="hit-case">{h.case === 'sh' ? 'Schleswig-Holstein' : 'München, LiMux'}</p>
          <p className="hit-num">{h.prefix && <small>{h.prefix}</small>}<span>{f.displayValue}</span></p>
          <p className="hit-label">{id === 'mail' && 'Postfächer, '}{h.text}</p>
          <p className="caveat">{id === 'limux' ? `${f.visibleQualifier}. ${fact('muc-plus').displayValue} über dem Ziel, eigene Berechnung.` : `Laut Land, ${id === 'linux' ? 'September 2026' : 'Dezember 2025'}.${id === 'mail' ? ' Umfang der Migration, kein Nachweis störungsfreien Betriebs.' : id === 'office' ? ' Kein Linux-Anteil.' : ' Nicht alle Landesbehörden.'}`}</p>
          <Cite refs={f.evidence} />
        </div>
        <div className="hit-field">
          <Field items={fields[id].items} shape={fields[id].shape} cols={fields[id].cols} label={`${h.prefix ?? ''} ${f.displayValue} ${h.label}`} />
          <p className="legend"><span className="unit">{h.legend}</span>{id === 'limux' && <span><i className="k-text" />über dem Ziel</span>}</p>
        </div>
      </div>
      <div className="hit-picks" role="group" aria-label="Ergebnis wählen">
        {(Object.keys(hits) as HitId[]).map((k) => {
          const x = fact(hits[k].factId);
          return (
            <button key={k} type="button" className="hit-pick" data-case={hits[k].case} aria-pressed={k === id} onClick={() => select('achievements', { fact: k })}>
              <strong>{hits[k].prefix && <small>{hits[k].prefix} </small>}{x.displayValue}</strong><span>{hits[k].label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

const ids = Object.keys(swaps) as SwapId[];
const swapIcon: Record<SwapId, string> = { office: 'doc', mail: 'mail', os: 'screen', fach: 'stamp', dienste: 'phone' };

function Umbau() {
  const { state, select } = useStore();
  const { stage, part } = state.vs.achievements;
  const cur = swaps[part];
  const cables: Cable[] = ids.flatMap((k): Cable[] => {
    const s = swaps[k];
    const oldOn = stage === 0 || (stage === 1 && s.mid !== 'new');
    const newOn = stage === 2 || (stage === 1 && s.mid !== 'old');
    const dim = k !== part;
    const out: Cable[] = [];
    // Dieselbe Kabel-ID wandert beim Umstecken von links nach rechts.
    if (oldOn) out.push({ id: `${k}-a`, from: [`p-${k}`, 'l'], to: [`o-${k}`, 'r'], color: stage === 0 ? 'var(--risk)' : 'var(--muted)', w: stage === 0 ? 6 : 4, dash: stage === 1, dim });
    if (newOn) out.push({ id: oldOn ? `${k}-b` : `${k}-a`, from: [`p-${k}`, oldOn ? 'r' : 'r'], to: [`n-${k}`, 'l'], color: 'var(--sh)', w: 6, dash: stage === 2 && k !== 'mail', dim });
    return out;
  });
  return (
    <div className="umbau" data-stage={stage}>
      <div className="stage-slider">
        <input type="range" min={0} max={2} step={1} value={stage} aria-label="Stand der Umstellung" aria-valuetext={stageLabels[stage].label} onChange={(e) => select('achievements', { stage: Number(e.target.value) as 0 | 1 | 2 })} style={{ '--p': stage / 2 } as CSSProperties} />
        <div className="stage-labels">
          {stageLabels.map((l, i) => <button key={l.label} type="button" aria-pressed={i === stage} onClick={() => select('achievements', { stage: i as 0 | 1 | 2 })}>{l.label}</button>)}
        </div>
      </div>
      <CableStage cables={cables} className="rack">
        {ids.map((k, i) => {
          const s = swaps[k];
          const oldOn = stage === 0 || (stage === 1 && s.mid !== 'new');
          const newOn = stage > 0;
          return (
            <div key={k} className="rack-row" data-sel={k === part} style={{ gridRow: i + 1 }}>
              <div className="rack-mod is-old" data-node={`o-${k}`} data-on={oldOn}>{s.old}</div>
              <button type="button" className="rack-port" data-node={`p-${k}`} aria-pressed={k === part} onClick={() => select('achievements', { part: k })}><Icon name={swapIcon[k]} />{s.label}</button>
              <div className="rack-mod is-new" data-node={`n-${k}`} data-on={newOn}><span>{s.next}</span>{stage === 1 && <em>{s.status}</em>}</div>
            </div>
          );
        })}
      </CableStage>
      <p className="caption">
        <span><b>{cur.label}:</b> {stage === 0 ? `Ausgangslage mit ${cur.old}.` : stage === 1 ? cur.text : part === 'mail' ? 'Umstellung bereits als abgeschlossen gemeldet.' : `Zielrichtung: ${cur.next}. Noch nicht vollständig erreicht.`} <Cite refs={cur.evidence} /></span>
        <i>{stageLabels[stage].hint}</i>
      </p>
    </div>
  );
}

export function Achievements() {
  const { state, select } = useStore();
  const { tab, fact: f, part } = state.vs.achievements;
  return (
    <SectionFrame
      id="achievements"
      topic={tab === 'facts' ? hits[f].topic : swaps[part].topic}
      evidence={[]}
      lead={tab === 'facts' ? 'Offene Software ist im Alltag angekommen: in München schon 2013, in Schleswig-Holstein heute.' : 'So steckt Schleswig-Holstein um: bewährte Lösungen nutzen, schrittweise integrieren, gemeinsam weiterentwickeln.'}
      control={<Segmented label="Ansicht wählen" value={tab} onChange={(v) => select('achievements', { tab: v }, true)} options={[{ id: 'facts', label: 'Was erreicht ist' }, { id: 'umbau', label: 'Wie das praktisch geht' }]} />}
    >
      {tab === 'facts' ? <Facts /> : <Umbau />}
    </SectionFrame>
  );
}
