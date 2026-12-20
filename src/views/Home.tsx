import type { CSSProperties, ReactNode } from 'react';
import { cmd } from '../components/Shell';
import { useStore } from '../app/store';
import { tourTotal } from '../app/tour';
import { Icon } from '../components/icons';
import { sectionMeta, sectionOrder } from '../content/surface';
import type { SectionId } from '../content/types';
import { fact } from '../content/facts';

const factLine: Record<SectionId, ReactNode> = {
  why: <>Big Tech, Abhängigkeit, Risiko</>,
  projects: <><b className="c-muc">LiMux</b> ab 2003, <b className="c-sh">SH</b> ab 2018</>,
  challenges: <>4 Baustellen, 6 Abwägungen</>,
  achievements: <>nahezu <b>{fact('sh-mail-scope-2025').displayValue}</b> Postfächer in SH umgestellt, laut Land</>,
  'way-forward': <><b>5</b> Phasen, <b>4</b> Gates, 1 Kreislauf</>,
};

export function Home() {
  const { go, startTour, present } = useStore();
  const min = Math.floor(tourTotal / 60000);
  const sec = String(Math.round((tourTotal % 60000) / 1000)).padStart(2, '0');
  return (
    <section className="view home" aria-labelledby="h-home">
      <div className="hero">
        <div className="hero-main">
          <p className="prompt" aria-hidden="true"><b>studi@hm</b>:<i>~</i>$ ./souveraenitaet --start</p>
          <h1 id="h-home" tabIndex={-1}>Digitale<br />Souveränität</h1>
          <p className="hero-q">Wer kontrolliert unsere IT?<span className="cursor" aria-hidden="true" /></p>
          <p className="hero-lead">Was <b className="c-muc">München</b> und <b className="c-sh">Schleswig-Holstein</b> beim Umstieg auf offene Software erlebt haben, und was sich daraus lernen lässt.</p>
          <div className="cta">
            <button type="button" className="btn hero-btn" onClick={startTour}><Icon name="play" />Rundgang starten<small>{min}:{sec} min</small></button>
            <div className="cta-split">
              <button type="button" className="btn ghost big" onClick={() => present('why')}><Icon name="deck" />Präsentation</button>
              <button type="button" className="btn ghost big" onClick={() => present('projects')} title="Einstieg nach dem Pager: direkt bei den beiden Projekten starten">ab Projekte</button>
            </div>
          </div>
        </div>
        <div className="fetch">
          <pre className="tux" aria-hidden="true">{tux}</pre>
          <div>
            <p className="fetch-title"><b>souveraenitaet</b>@hm</p>
            <dl>
              <div><dt>Fälle</dt><dd><span className="c-muc">LiMux</span> 2003 bis 2017, <span className="c-sh">SH</span> seit 2018</dd></div>
              <div><dt>Kennzahl</dt><dd>nahezu {fact('sh-mail-scope-2025').displayValue} Postfächer in SH, laut Land</dd></div>
              <div><dt>Modell</dt><dd>5 Phasen, 4 Gates, 1 Kreislauf</dd></div>
              <div><dt>Rundgang</dt><dd>{min}:{sec} min, läuft von selbst</dd></div>
              <div><dt>Stand</dt><dd>17.12.2026, Snapshot</dd></div>
            </dl>
            <p className="swatches" aria-hidden="true">{sectionOrder.map((id) => <i key={id} data-accent={sectionMeta[id].accent} />)}</p>
          </div>
        </div>
      </div>
      <div className="posters">
        {sectionOrder.map((id, i) => {
          const m = sectionMeta[id];
          return (
            <button key={id} type="button" className="poster" data-accent={m.accent} style={{ '--n': i } as CSSProperties} onClick={() => go(id)}>
              <span className="poster-nr"><small>{i + 1}</small>./{cmd[id]}</span>
              <strong>{m.title}</strong>
              <span className="poster-t">{m.teaser}</span>
              <span className="poster-f">{factLine[id]}</span>
            </button>
          );
        })}
      </div>
      <div className="home-foot">
        <button type="button" className="btn ghost big" onClick={() => go('takeaways')}><Icon name="check" />Key Takeaways auf einen Blick</button>
        <p>Studienprojekt Digitalisierung, Wirtschaftsinformatik, Hochschule München. Recherchestand 17. Dezember 2026, kein Live-Dashboard.</p>
      </div>
    </section>
  );
}

const tux = [
  '    .--.',
  '   |o_o |',
  '   |:_/ |',
  '  //   \\ \\',
  ' (|     | )',
  "/'\\_   _/`\\",
  '\\___)=(___/',
].join('\n');
