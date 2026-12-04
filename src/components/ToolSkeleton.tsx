import { Skeleton, SkeletonText } from './base/skeleton/skeleton';

export function ToolSkeleton({ route }: { route: string }) {
  const kind = route === 'evidence' ? 'evidence' : route === 'research/recorded' ? 'recorded' : route.startsWith('documents') ? 'documents' : route;
  const title = kind === 'documents' ? 'Financial Document Intelligence' : kind === 'controls' ? 'Financial Workflow Automation and Controls' : kind === 'evidence' ? 'Validations & Workflows' : 'Agents for Financial Research and Reporting';
  return <section className="tool-skeleton" aria-labelledby="tool-loading-title" aria-busy="true" data-layout={kind}>
    <div className="demo-heading"><h1 id="tool-loading-title" tabIndex={-1}>{title}</h1><Skeleton className="h-6 w-48" /></div>
    <div className="tool-loading-content" aria-hidden="true">
      <SkeletonText lines={2} className="max-w-3xl" />
      {kind !== 'evidence' && <div className="tool-loading-toolbar"><Skeleton className="h-10 w-60" /><Skeleton className="h-10 w-36" /><Skeleton className="h-10 w-28" /></div>}
      {kind === 'evidence' ? <div className="evidence-grid">
        {[0, 1, 2].map(index => <div className="evidence-card" key={index}><Skeleton className="size-7" /><SkeletonText lines={3} /><Skeleton className="h-10 w-36" /></div>)}
      </div> : kind === 'documents' ? <div className="tool-loading-panel"><Skeleton className="h-20 w-16" /><SkeletonText lines={3} className="max-w-2xl" /><Skeleton className="h-10 w-40" /></div> : <div className="tool-loading-columns">
        <div className="tool-loading-panel"><Skeleton shape="text" className="h-5 w-48" /><SkeletonText lines={4} /><Skeleton className="h-28 w-full" /><SkeletonText lines={3} /></div>
        <div className="tool-loading-panel"><Skeleton shape="text" className="h-5 w-40" /><SkeletonText lines={3} /><Skeleton className="h-12 w-full" /><SkeletonText lines={4} /></div>
      </div>}
    </div>
  </section>;
}
