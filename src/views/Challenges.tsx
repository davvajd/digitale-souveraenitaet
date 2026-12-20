import { useStore } from '../app/store';
import { CableStage } from '../components/Cables';
import { Field } from '../components/Field';
import { Icon } from '../components/icons';
import { Cite, Rich, SectionFrame, Segmented } from '../components/ui';
import { fact } from '../content/facts';
import { incidentChain, mucBarriers, phases, themes, tradeoffs } from '../content/surface';
import type { DimId, ThemeId } from '../content/surface';

const themeIcon: Record<ThemeId, string> = { menschen: 'people', technik: 'gear', governance: 'sitemap', betrieb: 'shield' };
const dimIcon: Record<DimId, string> = { kosten: 'coins', wahl: 'split', sicherheit: 'shield', kompat: 'plug', menschen: 'people', koop: 'loop' };

function Survey() {
  const { state, select } = useStore();
  const used = state.vs.challenges.survey === 'gewoehnung';
  const [pos, neg, rest, gew] = ['survey-pos', 'survey-neg', 'survey-rest', 'survey-used'].map(fact);
  const items = Array.from({ length: 100 }, (_, i) =>
    used ? { color: i < gew.value! ? '--sh' : '--line-2' } : { color: i < pos.value! ? '--sh' : i < pos.value! + neg.value! ? '--challenge' : '--line-2' },
  );
  return (
    <div className="survey">
      <div className="survey-field"><Field items={items} shape="person" cols={20} label={used ? '74 von 100 haben sich laut OpenTalk gewöhnt' : '49 von 100 positiv, 41 negativ, 10 übrige'} /></div>
      <p className="legend big">
        {used ? (
          <><span><i className="k-sh" /><b>{gew.displayValue}</b> haben sich gewöhnt, laut OpenTalk</span><span className="warn">Gewöhnung ist nicht Zustimmung.</span></>
        ) : (
          <><span><i className="k-sh" /><b>{pos.displayValue}</b> positiv</span><span><i className="k-ch" /><b>{neg.displayValue}</b> negativ</span><span><i className="k-line" /><b>{rest.displayValue}</b> übrige</span></>
        )}
      </p>
      <div className="survey-sw">
        <Segmented label="Frage wählen" value={state.vs.challenges.survey} onChange={(v) => select('challenges', { survey: v })} options={[{ id: 'bewertung', label: 'Bewertung' }, { id: 'gewoehnung', label: 'Gewöhnung' }]} />
        <span className="fine">{fact('survey-n').displayValue} Teilnehmende{used ? '' : ', keine absolute Mehrheit'}</span>
      </div>
    </div>
  );
}

function OfficeBars() {
  const fs = ['office-2025', 'office-2026', 'office-2027', 'office-2028', 'office-2029'].map(fact);
  const max = fs[0].value!;
  return (
    <div className="bars">
      <div className="bars-plot" role="img" aria-label="Arbeitsplätze mit Office-Bedarf: 5.042 im Oktober 2025, Planwerte 4.107 Ende 2026, 3.320 Ende 2027, 2.944 Ende 2028, 101 Ende 2029">
        {fs.map((f) => (
          <div key={f.id} className="bar" data-plan={f.status === 'plan'}>
            <b>{f.displayValue}</b><i style={{ height: `${Math.max(1.5, (f.value! / max) * 100)}%` }} /><span>{f.visibleQualifier}</span>
          </div>
        ))}
      </div>
      <p className="legend"><span><i className="k-sh" />Ist</span><span><i className="k-plan" />damaliger Planwert, nicht bestätigt</span></p>
    </div>
  );
}

function ThemeStage({ t }: { t: ThemeId }) {
  const { go } = useStore();
  const th = themes[t];
  const phase = phases.find((p) => p.id === th.phase)!;
  return (
    <div className="versus" data-theme={t}>
      <section className="side" data-case="muc">
        <h2>München</h2>
        <div className="side-visual">
          {t === 'menschen' && <div className="bubbles"><span>Unzufriedenheit mit der IT</span><span>Probleme mit Dokumenten</span><span>Debatte über Servicequalität</span></div>}
          {t === 'technik' && <ul className="barriers">{mucBarriers.map((b) => <li key={b}><Icon name="lock" />{b}</li>)}</ul>}
          {t === 'governance' && (
            <CableStage className="org" cables={[{ id: 'a', from: ['strac', 'b', 0.3], to: ['itm', 't'], color: 'var(--muc)', dash: true, plug: false }, { id: 'b', from: ['strac', 'b', 0.7], to: ['dika', 't'], color: 'var(--muc)', dash: true, plug: false }, { id: 'c', from: ['itm', 'r'], to: ['dika', 'l'], color: 'var(--muc)', dash: true, plug: false }]}>
              <div className="unit" data-node="strac" style={{ gridArea: '1 / 1 / 2 / 3' }}><strong>STRAC</strong><span>Steuerung</span></div>
              <div className="unit" data-node="itm" style={{ gridArea: '2 / 1' }}><strong>it@M</strong><span>zentraler Dienstleister</span></div>
              <div className="unit" data-node="dika" style={{ gridArea: '2 / 2' }}><strong>dIKAs</strong><span>IT der Referate</span></div>
            </CableStage>
          )}
          {t === 'betrieb' && <div className="bubbles"><span>Probleme bei der Integration</span><span>Verzögerte Leistungen</span><span>Abstimmung zwischen Einheiten</span></div>}
        </div>
        <p>{th.muc.text}</p>
        <Cite refs={th.muc.evidence} />
      </section>
      <section className="side" data-case="sh">
        <h2>Schleswig-Holstein</h2>
        <div className="side-visual">
          {t === 'menschen' && <Survey />}
          {t === 'technik' && <OfficeBars />}
          {t === 'governance' && (
            <CableStage className="org" cables={[{ id: 'a', from: ['stk', 'b', 0.2], to: ['ospo', 't'], color: 'var(--sh)', plug: false }, { id: 'b', from: ['stk', 'b', 0.5], to: ['dp', 't'], color: 'var(--sh)', plug: false }, { id: 'c', from: ['stk', 'b', 0.8], to: ['res', 't'], color: 'var(--sh)', plug: false }]}>
              <div className="unit" data-node="stk" style={{ gridArea: '1 / 1 / 2 / 4' }}><strong>Zentrale Steuerung</strong><span>CIO, Zentrales IT-Management, Staatskanzlei</span></div>
              <div className="unit" data-node="ospo" style={{ gridArea: '2 / 1' }}><strong>OSPO</strong><span>Open Source</span></div>
              <div className="unit" data-node="dp" style={{ gridArea: '2 / 2' }}><strong>Dataport</strong><span>Umsetzung</span></div>
              <div className="unit" data-node="res" style={{ gridArea: '2 / 3' }}><strong>Ressorts</strong><span>Fachseite</span></div>
            </CableStage>
          )}
          {t === 'betrieb' && (
            <div className="incident">
              <p className="inc-num"><b>{fact('sh-konten-790').displayValue}</b><span>betroffene Konten, August 2025</span></p>
              <ol>{incidentChain.map((s) => <li key={s.label}><strong>{s.label}</strong><span>{s.text}</span></li>)}</ol>
            </div>
          )}
        </div>
        <p>{th.sh.text}</p>
        <div className="side-foot">
          <Cite refs={th.sh.evidence} />
          <button type="button" className="crosslink" onClick={() => go('way-forward', { tab: 'blueprint', phase: th.phase })}>Was folgt daraus? {phase.name}<Icon name="next" /></button>
        </div>
      </section>
    </div>
  );
}

function Tradeoffs() {
  const { state, select } = useStore();
  const dim = state.vs.challenges.dim;
  const d = tradeoffs[dim];
  return (
    <div className="trade">
      <CableStage className="scale" cables={[{ id: 'l', from: ['hook', 'l'], to: ['pl', 't', 0.16], color: 'var(--sh)', w: 6, plug: false, slack: 0.85 }, { id: 'r', from: ['hook', 'r'], to: ['pr', 't', 0.84], color: 'var(--challenge)', w: 6, plug: false, slack: 0.85 }]}>
        <div className="hook" data-node="hook"><Icon name={dimIcon[dim]} /></div>
        <p className="motto"><Rich text={d.motto} /></p>
        <div className="pan" data-node="pl" data-side="pro"><h2>Potenzial</h2><ul>{d.pro.map((x) => <li key={x}>{x}</li>)}</ul></div>
        <div className="pan" data-node="pr" data-side="contra"><h2>Gegenleistung</h2><ul>{d.contra.map((x) => <li key={x}>{x}</li>)}</ul></div>
        <p className="scale-note">Qualitative Abwägung, keine Gewichtung</p>
      </CableStage>
      <div className="dims" role="group" aria-label="Dimension wählen">
        {(Object.keys(tradeoffs) as DimId[]).map((k) => (
          <button key={k} type="button" className="pick" aria-pressed={k === dim} onClick={() => select('challenges', { dim: k })}><Icon name={dimIcon[k]} />{tradeoffs[k].label}</button>
        ))}
      </div>
    </div>
  );
}

export function Challenges() {
  const { state, select } = useStore();
  const { tab, theme, dim } = state.vs.challenges;
  const cases = tab === 'cases';
  return (
    <SectionFrame
      id="challenges"
      topic={cases ? themes[theme].topic : tradeoffs[dim].topic}
      evidence={cases ? [] : tradeoffs[dim].evidence}
      lead={cases ? 'Menschen, Technik, Organisation, Betrieb: An diesen vier Stellen wurde es in beiden Projekten schwierig.' : 'Jeder Vorteil offener Software hat eine Aufgabe als Gegenstück. Auch proprietäre Lösungen können im Einzelfall passen.'}
      control={<Segmented label="Ansicht wählen" value={tab} onChange={(v) => select('challenges', { tab: v }, true)} options={[{ id: 'cases', label: 'Fallstudien' }, { id: 'tradeoffs', label: 'Allgemeine Abwägungen' }]} />}
    >
      {cases ? (
        <div className="cases">
          <div className="theme-list" role="group" aria-label="Thema wählen">
            {(Object.keys(themes) as ThemeId[]).map((k) => (
              <button key={k} type="button" className="pick tall" aria-pressed={k === theme} onClick={() => select('challenges', { theme: k })}>
                <Icon name={themeIcon[k]} /><span>{themes[k].label}<small>{themes[k].question}</small></span>
              </button>
            ))}
          </div>
          <ThemeStage t={theme} />
        </div>
      ) : (
        <Tradeoffs />
      )}
    </SectionFrame>
  );
}
