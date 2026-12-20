import { useState } from 'react';

/** Reine, testbare Gate-Logik nach Kapitel 6.2. Kritische Punkte sind nicht verrechenbar. */
export type GateInput = { process: boolean; rights: boolean; restore: boolean; support: boolean; acceptable: boolean };
export type GateDecision = 'GO' | 'ADAPT' | 'HOLD' | 'ROLLBACK / EXIT';
export function decideGate(i: GateInput): { decision: GateDecision; why: string } {
  if (!i.acceptable)
    return {
      decision: 'ROLLBACK / EXIT',
      why: i.restore
        ? 'Das Risiko ist nicht vertretbar. Auf den getesteten vorherigen Zustand zurückfallen oder eine andere Lösung wählen.'
        : 'Das Risiko ist nicht vertretbar, und ein Rückfall ist nicht getestet. Ein verlässlicher Rollback lässt sich nicht zusagen. Alternative Lösung wählen.',
    };
  if (!i.process || !i.rights || !i.restore) return { decision: 'HOLD', why: 'Eine kritische Voraussetzung fehlt. Migration aussetzen und nachbessern, auch wenn alles andere stimmt.' };
  if (!i.support) return { decision: 'ADAPT', why: 'Ein behebbares Defizit. Maßnahme anpassen, erneut prüfen und erst danach freigeben.' };
  return { decision: 'GO', why: 'Alle Kriterien erfüllt. Nächste Phase oder Welle freigeben.' };
}

const rows: [keyof GateInput, string, boolean][] = [
  ['acceptable', 'Restrisiko vertretbar?', true],
  ['process', 'Kritischer Prozess getestet?', true],
  ['rights', 'Daten und Berechtigungen geprüft?', true],
  ['restore', 'Rückfalloption erprobt?', true],
  ['support', 'Support ausreichend besetzt?', false],
];

export function GateWidget() {
  const [v, setV] = useState<GateInput>({ acceptable: true, process: true, rights: true, restore: false, support: true });
  const d = decideGate(v);
  return (
    <section className="gate-widget">
      <h3>Gate ausprobieren</h3>
      <p>Vereinfachte Illustration der Entscheidungslogik, keine reale Freigabeempfehlung.</p>
      <div className="gate-rows">
        {rows.map(([k, label, critical]) => (
          <label key={k}>
            <input type="checkbox" checked={v[k]} onChange={(e) => setV({ ...v, [k]: e.target.checked })} />
            <span>{label}</span>
            {critical && <small>kritisch</small>}
          </label>
        ))}
      </div>
      <p className="gate-result" data-d={d.decision} aria-live="polite"><strong>{d.decision}</strong>{d.why}</p>
    </section>
  );
}
