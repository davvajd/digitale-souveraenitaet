import { useStore } from '../app/store';
import { CableStage } from '../components/Cables';
import type { Cable } from '../components/Cables';
import { Icon } from '../components/icons';
import { Cite, SectionFrame, Segmented } from '../components/ui';
import { phases, principles } from '../content/surface';

/** Steckpunkte auf dem Rand des Kreises, links und rechts je drei. */
const anchors = [[8.6, 22], [0, 50], [8.6, 78], [91.4, 22], [100, 50], [91.4, 78]];

function Learnings() {
  const { state, select } = useStore();
  const sel = state.vs['way-forward'].principle;
  const cur = principles.find((p) => p.id === sel);
  const cables: Cable[] = principles.map((p, i) => ({
    id: p.id,
    from: [`pr-${p.id}`, i < 3 ? 'r' : 'l'],
    to: [`c${i}`, i < 3 ? 'l' : 'r'],
    color: sel === p.id ? 'var(--model)' : 'var(--model-dim)', w: sel === p.id ? 7 : 5, dim: !!cur && sel !== p.id,
  }));
  return (
    <div className="learn">
      <CableStage cables={cables} className="hub">
        <div className="hub-col">{principles.slice(0, 3).map((p) => <Principle key={p.id} p={p} on={sel === p.id} />)}</div>
        <button type="button" className="core" data-node="core" aria-pressed={sel === 'core'} onClick={() => select('way-forward', { principle: 'core' })}>
          <span className="core-k">Awareness</span><strong>Was haben wir?</strong><strong>Wovon hängen wir ab?</strong><span>Ohne Bestandsaufnahme kein Plan.</span>
          {anchors.map(([x, y], i) => <i key={i} data-node={`c${i}`} style={{ left: `${x}%`, top: `${y}%` }} />)}
        </button>
        <div className="hub-col">{principles.slice(3).map((p) => <Principle key={p.id} p={p} on={sel === p.id} />)}</div>
      </CableStage>
      <p className="caption">
        {cur ? (
          <><span><b>Beispiel aus den Projekten:</b> {cur.example} <Cite refs={cur.evidence} /></span>
            <button type="button" className="crosslink" onClick={() => select('way-forward', { tab: 'blueprint', phase: cur.phase }, true)}>Im Blueprint: {cur.phase.toUpperCase()}<Icon name="next" /></button></>
        ) : (
          <><span>Sechs Prinzipien aus beiden Projekten. Awareness ist der Einstieg: Sie ist die erste Phase des Blueprints.</span>
            <button type="button" className="crosslink" onClick={() => select('way-forward', { tab: 'blueprint', phase: 'assess' }, true)}>Im Blueprint: ASSESS<Icon name="next" /></button></>
        )}
      </p>
    </div>
  );
}
function Principle({ p, on }: { p: (typeof principles)[number]; on: boolean }) {
  const { select } = useStore();
  return (
    <button type="button" className="principle" data-node={`pr-${p.id}`} aria-pressed={on} onClick={() => select('way-forward', { principle: on ? 'core' : p.id })}>
      <Icon name={p.icon} /><span><strong>{p.message}</strong><small>{p.name}</small></span>
    </button>
  );
}

const assessIcons = ['screen', 'sitemap', 'coins', 'lock'];
function Blueprint() {
  const { state, select, openTopic } = useStore();
  const id = state.vs['way-forward'].phase;
  const idx = phases.findIndex((p) => p.id === id);
  const cur = phases[idx];
  const cables: Cable[] = [
    ...phases.slice(1).map((p, i): Cable => ({ id: p.id, from: [`ph-${i}`, 'r'], to: [`ph-${i + 1}`, 'l'], color: i < idx ? 'var(--model)' : 'var(--model-dim)', w: 6, plug: false })),
    { id: 'loop', from: ['ph-4', 't'], to: ['ph-0', 't'], color: idx === 4 ? 'var(--model)' : 'var(--model-dim)', w: 5, dash: true, slack: 0.14 },
  ];
  return (
    <div className="blue">
      <CableStage cables={cables} className="loop">
        <span className="loop-label">Review: regelmäßig neu analysieren</span>
        {phases.map((p, i) => (
          <button key={p.id} type="button" className="phase" data-node={`ph-${i}`} data-i={i} aria-pressed={i === idx} style={{ gridColumn: i * 2 + 1 }} onClick={() => select('way-forward', { phase: p.id })}>
            <b>{i + 1}</b><strong>{p.name}</strong><span>{p.question}</span>
          </button>
        ))}
        {phases.slice(0, 4).map((p, i) => (
          <button key={p.id} type="button" className="gate" data-on={i === idx} style={{ gridColumn: i * 2 + 2 }} onClick={() => openTopic('gates')} aria-label={`${p.gateLabel}: ${p.gate} Entscheidungslogik öffnen`}><i /><span>{p.gateLabel}</span></button>
        ))}
      </CableStage>
      <div className="phase-detail" data-phase={cur.id}>
        <div className="phase-q"><h2>{cur.question}</h2><p>Ergebnis: {cur.output}</p>{idx === 0 && <p className="fine">Vorher nötig: Mandat, Verantwortliche und Ressourcen</p>}</div>
        <ul className="phase-points">{cur.points.map((x, i) => <li key={x}><Icon name={idx === 0 ? assessIcons[i] : 'check'} />{x}</li>)}</ul>
        <div className="phase-gate"><strong>{cur.gateLabel}</strong><span>{cur.gate}</span></div>
        <p className="phase-case"><b>Aus den Projekten:</b> {cur.caseText} <Cite refs={cur.caseEvidence} /></p>
      </div>
    </div>
  );
}

export function WayForward() {
  const { state, select } = useStore();
  const { tab, phase, principle } = state.vs['way-forward'];
  return (
    <SectionFrame
      id="way-forward"
      topic={tab === 'learnings' ? (principle === 'core' ? 'prinzipien' : 'rueckbindung') : phases.find((p) => p.id === phase)!.topic}
      evidence={tab === 'blueprint' ? [{ sourceId: 'Q60' }] : []}
      lead={tab === 'learnings' ? 'Sechs Dinge, die wir aus München und Schleswig-Holstein mitnehmen. Alles beginnt mit einer Bestandsaufnahme.' : 'Unser Digital Sovereignty Blueprint: fünf Phasen, vier Freigaben, ein Kreislauf. Ein Modellvorschlag, empirisch noch nicht geprüft.'}
      control={<Segmented label="Ansicht wählen" value={tab} onChange={(v) => select('way-forward', { tab: v }, true)} options={[{ id: 'learnings', label: 'Key Learnings' }, { id: 'blueprint', label: 'Blueprint' }]} />}
    >
      {tab === 'learnings' ? <Learnings /> : <Blueprint />}
    </SectionFrame>
  );
}
