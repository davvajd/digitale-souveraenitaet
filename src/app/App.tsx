import { Component, useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import { StoreProvider, useStore } from './store';
import { Header, StatusBar, useDeckKeys } from '../components/Shell';
import { Overlays } from '../components/Overlays';
import { Home } from '../views/Home';
import { Why } from '../views/Why';
import { Projects } from '../views/Projects';
import { Challenges } from '../views/Challenges';
import { Achievements } from '../views/Achievements';
import { WayForward } from '../views/WayForward';
import { Takeaways } from '../views/Takeaways';
import { Knowledge, Method, Sources } from '../views/Library';

const views = { home: Home, why: Why, projects: Projects, challenges: Challenges, achievements: Achievements, 'way-forward': WayForward, takeaways: Takeaways, sources: Sources, method: Method, knowledge: Knowledge };

function Shell() {
  const { state } = useStore();
  useDeckKeys();
  const main = useRef<HTMLElement>(null);
  const first = useRef(true);
  useEffect(() => {
    main.current?.scrollTo(0, 0);
    window.scrollTo(0, 0);
    if (first.current) first.current = false;
    else main.current?.querySelector<HTMLElement>('h1')?.focus({ preventScroll: true });
  }, [state.view]);
  const View = views[state.view];
  return (
    <div className="app" data-view={state.view} data-mode={state.mode}>
      <Header />
      <main ref={main}><View key={state.view} /></main>
      <StatusBar />
      <Overlays />
    </div>
  );
}

class Boundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div className="crash">
        <h1>Diese Ansicht lässt sich nicht anzeigen</h1>
        <p>Öffne die Übersicht neu. Deine Auswahl geht dabei verloren.</p>
        <button type="button" className="btn solid" onClick={() => { window.location.hash = '#/'; window.location.reload(); }}>Übersicht öffnen</button>
      </div>
    );
  }
}

export const App = () => (
  <Boundary><StoreProvider><Shell /></StoreProvider></Boundary>
);
