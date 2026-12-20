import { useState } from 'react';
import { useStore } from '../app/store';
import { Icon } from '../components/icons';
import { Rich } from '../components/ui';
import { closingFull, closingShort, takeaways } from '../content/surface';
import type { ViewId } from '../content/types';

export function Takeaways() {
  const { go, openTopic } = useStore();
  const [full, setFull] = useState(false);
  return (
    <section className="view takeaways" aria-labelledby="h-ta">
      <h1 id="h-ta" tabIndex={-1}>Key Takeaways</h1>
      <div className="ta-grid">
        {takeaways.map((t) => (
          <button key={t.id} type="button" className="ta" data-accent={t.accent} onClick={() => go(t.target.section as ViewId, t.target.patch)}>
            <Icon name={t.icon} /><strong><Rich text={t.claim} /></strong><span>{t.text}</span>
          </button>
        ))}
      </div>
      <footer className="ta-foot">
        <p className={full ? 'closing is-full' : 'closing'}>{full ? closingFull : closingShort}</p>
        <div className="foot-act">
          <button type="button" className="btn ghost" aria-expanded={full} onClick={() => setFull(!full)}>{full ? 'Kurzfassung' : 'Ganzer Satz'}</button>
          <button type="button" className="btn ghost" onClick={() => openTopic('fazit')}><Icon name="layers" />Vertiefen</button>
        </div>
      </footer>
    </section>
  );
}
