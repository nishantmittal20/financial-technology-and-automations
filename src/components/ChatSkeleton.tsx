import { Skeleton, SkeletonText } from './base/skeleton/skeleton';

export function ChatSkeleton() {
  return <section className="chat-showcase" aria-labelledby="chat-loading-title" aria-busy="true">
    <div className="showcase-heading"><h2 id="chat-loading-title">Agent Chat workspace</h2></div>
    <div className="chat-workspace">
      <div className="chat-main">
        <div className="chat-thread-heading" aria-hidden="true">
          <Skeleton className="board-choice h-9" />
          <div className="thread-actions"><Skeleton shape="text" className="h-4 w-20" /><Skeleton className="h-9 w-28" /></div>
        </div>
        <div className="chat-thread chat-loading-content" aria-hidden="true">
          <Skeleton shape="text" className="h-3 w-28" />
          <SkeletonText lines={3} />
          <Skeleton className="h-24 w-full" />
          <SkeletonText lines={2} className="w-4/5" />
        </div>
        <div className="chat-composer-area" aria-hidden="true"><Skeleton className="h-[52px] w-full rounded-full" /></div>
      </div>
    </div>
  </section>;
}
