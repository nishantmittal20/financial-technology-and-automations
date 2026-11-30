import { useId, type ReactNode } from 'react';
import { Accordion, AccordionItem } from './base/accordion/accordion';

export function Disclosure({ title, children, className = '', headingLevel = 2 }: { title: string; children: ReactNode; className?: string; headingLevel?: 2 | 3 | 4 }) {
  const id = useId();
  return <Accordion className={'portfolio-disclosure ' + className}><AccordionItem id={id} title={title} headingLevel={headingLevel}>{children}</AccordionItem></Accordion>;
}
