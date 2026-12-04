import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Button, buttonStyles } from './components/base/buttons/button';
import { Appearance } from './components/Appearance';
import { ChatSkeleton } from './components/ChatSkeleton';
import { ToolSkeleton } from './components/ToolSkeleton';
import { Icon, type IconName } from './components/Icons';

const ChatShowcase = lazy(() => import('./components/ChatShowcase'));
const DocumentDemo = lazy(() => import('./components/DocumentDemo').then(module => ({ default: module.DocumentDemo })));
const ResearchDemo = lazy(() => import('./components/ResearchDemo').then(module => ({ default: module.ResearchDemo })));
const ControlsDemo = lazy(() => import('./components/ControlsDemo').then(module => ({ default: module.ControlsDemo })));
const RecordedWorkflow = lazy(() => import('./components/RecordedWorkflow').then(module => ({ default: module.RecordedWorkflow })));
const Engineering = lazy(() => import('./components/Engineering').then(module => ({ default: module.Engineering })));
const cases: { id: string; title: string; icon: IconName; summary: string }[] = [
  { id: 'documents', title: 'Financial Document Intelligence', icon: 'document', summary: 'Extract, map and validate financial disclosures.' },
  { id: 'research', title: 'Agents for Financial Research and Reporting', icon: 'workflow', summary: 'Compare disclosures and inspect a cited financial brief.' },
  { id: 'controls', title: 'Financial Workflow Automation and Controls', icon: 'shield', summary: 'Review gates, reconciliation and output freshness.' },
];
const routes = ['home', 'documents', 'documents/checks', 'research', 'research/recorded', 'controls', 'evidence'];
function currentRoute() {
  const route = location.hash.slice(1);
  if (route === 'engineering') return 'evidence';
  return routes.includes(route) ? route : 'home';
}

function focusLoadedTool(node: HTMLDivElement | null) {
  if (node && (document.activeElement === document.body || document.activeElement?.id === 'main')) {
    node.querySelector<HTMLElement>('h1')?.focus({ preventScroll: true });
  }
}

export function App() {
  const [route, setRoute] = useState(currentRoute);
  const [homePane, setHomePane] = useState<'cases' | 'chat'>('cases');
  const main = useRef<HTMLElement>(null);
  useEffect(() => {
    const change = () => setRoute(currentRoute());
    window.addEventListener('hashchange', change);
    return () => window.removeEventListener('hashchange', change);
  }, []);
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    main.current?.querySelector<HTMLElement>('h1')?.focus({ preventScroll: true });
  }, [route]);
  const openTools = () => { setHomePane('cases'); window.scrollTo({ top: 0, behavior: 'instant' }); };

  return <>
    <a className="skip-link" href="#main" onClick={(event) => { event.preventDefault(); main.current?.focus(); main.current?.scrollIntoView(); }}>Skip to content</a>
    <header className="site-header">
      <a className="identity" href="#home" onClick={openTools} aria-label="Nishant Mittal · portfolio home">
        <img className="monogram" src="/nm-logo.svg" alt="" width="40" height="40" /><span>Nishant Mittal</span>
      </a>
      <nav aria-label="Main navigation">
        <a href="#home" onClick={openTools} aria-current={route === 'home' ? 'page' : undefined}>Dashboard &amp; Tools</a>
        <a href="#evidence" aria-current={route === 'evidence' ? 'page' : undefined}>Validations &amp; Workflows</a>
      </nav>
      <Appearance />
    </header>
    <main id="main" ref={main} tabIndex={-1} className={route === 'home' ? 'home-main' : undefined} data-mobile-pane={homePane}>
      {route === 'home' ? <>
        <section className="portfolio-intro">
          <h1 tabIndex={-1}>Financial Technology and Automations<span className="title-stop">.</span></h1>
          <p>Finance, analytics and automation expertise.</p>
        </section>
        <div className="home-view-switch" role="group" aria-label="Home workspace view"><Button variant={homePane === 'cases' ? 'primary' : 'secondary'} onClick={() => setHomePane('cases')} aria-pressed={homePane === 'cases'}>Dashboard &amp; Tools</Button><Button variant={homePane === 'chat' ? 'primary' : 'secondary'} onClick={() => setHomePane('chat')} aria-pressed={homePane === 'chat'}>Agent Chat workspace</Button></div>
        <div className="home-panes">
        <div className="home-case-pane"><div className="home-pane-heading"><h2>Dashboard &amp; Tools</h2></div>
        <section className="prototype-grid" aria-label="Dashboard & Tools">
          {cases.map((item) => <a key={item.id} className="prototype-card" href={'#' + item.id} aria-label={'Open tool: ' + item.title}>
            <Icon name={item.icon} className="prototype-icon" />
            <h2>{item.title}</h2>
            <p className="prototype-summary">{item.summary}</p>
            <span className={[buttonStyles.base, buttonStyles.size.small, buttonStyles.variant.primary, 'prototype-open'].join(' ')}><span className={buttonStyles.label.small}>Open tool</span></span>
          </a>)}
        </section>
        </div>
        <div className="home-chat-pane"><Suspense fallback={<ChatSkeleton />}><ChatShowcase view={homePane} /></Suspense></div>
        </div>
      </> : <div className="prototype-page">
        <a href="#home" onClick={openTools} className="back-link">Dashboard &amp; Tools</a>
        <div className="demo-surface">
          <Suspense key={route} fallback={<ToolSkeleton route={route} />}>
          <div ref={focusLoadedTool}>
          {(route === 'documents' || route === 'documents/checks') && <DocumentDemo key={route} initialStep={route === 'documents/checks' ? 'checks' : 'source'} />}
          {route === 'research' && <ResearchDemo />}
          {route === 'research/recorded' && <RecordedWorkflow />}
          {route === 'controls' && <ControlsDemo />}
          {route === 'evidence' && <Engineering />}
          </div>
          </Suspense>
        </div>
      </div>}
    </main>
  </>;
}
