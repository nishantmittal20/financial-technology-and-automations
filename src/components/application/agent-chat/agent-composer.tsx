/* Adapted from BoardUI Free agent-composer.tsx, revision
 * c87984b6bb7cb691a1cd560e9ae2a75a7ffb6c89 (MIT; licenses/BoardUI.txt).
 * Local demonstration: removes transport/loading/attachment actions. */
import { RiFileTextLine, RiSendPlane2Line } from '@remixicon/react';
import type { FormEvent, KeyboardEvent } from 'react';
import { cx } from '@/utils/cx';

export interface AgentComposerProps {
  value: string;
  onValueChange: (value: string) => void;
  onSubmit: () => void;
  onNotice: () => void;
  noticeId: string;
}

export function AgentComposer({ value, onValueChange, onSubmit, onNotice, noticeId }: AgentComposerProps) {
  const submit = (event: FormEvent) => { event.preventDefault(); onSubmit(); };
  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) { event.preventDefault(); onSubmit(); }
  };
  return <div className="agent-composer">
    <form onSubmit={submit} className={cx('flex h-[52px] w-full items-center gap-2.5 rounded-full p-2', 'bg-background-primary-default shadow-xs')}>
      <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-ai-chat-composer-add-background text-foreground-icon-primary" title="Reviewed public-source examples"><RiFileTextLine className="size-5" aria-hidden="true" /></span>
      <label className="sr-only" htmlFor="portfolio-chat-input">Message</label>
      <div className="composer-field text-body-regular">
        <input id="portfolio-chat-input" type="text" value={value} onChange={event => onValueChange(event.target.value)} onKeyDown={onKeyDown} aria-placeholder="Ask Agent" autoComplete="off" aria-describedby={noticeId} className="h-5 min-w-0 w-full bg-transparent text-body-regular text-text-primary caret-text-primary outline-none" />
        {!value && <span className="composer-placeholder" aria-hidden="true">Ask Agent</span>}
      </div>
      <button type="submit" aria-label="Send message" aria-describedby={noticeId} onPointerEnter={onNotice} onFocus={onNotice} disabled={!value.trim()} className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-button-primary text-white transition-opacity disabled:cursor-not-allowed disabled:opacity-40"><RiSendPlane2Line className="size-5" aria-hidden="true" /></button>
    </form>
  </div>;
}
