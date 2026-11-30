import { RiDownloadLine } from '@remixicon/react';
import { ButtonLink } from './base/buttons/button';
import { Disclosure } from './Disclosure';
import { Icon } from './Icons';

export function Engineering() {
  return <>
    <div className="demo-heading"><h1 tabIndex={-1}>Validations &amp; Workflows</h1></div>
    <p className="evidence-intro">Follow the work from source to request, check and output.</p>
    <div className="evidence-grid">
      <article className="evidence-card"><Icon name="recorded" /><h2>Recorded workflow</h2><p>Five OpenAI request summaries, structured outputs and targeted recovery.</p><ButtonLink href="#research/recorded">Inspect recorded workflow</ButtonLink></article>
      <article className="evidence-card"><Icon name="shield" /><h2>Financial validation</h2><p>14 series, two currency totals and four unresolved certificate pages.</p><ButtonLink href="#documents/checks">Explore validation</ButtonLink></article>
      <article className="evidence-card"><Icon name="document" /><h2>Reviewed evidence</h2><p>42 mapped fields with original excerpts, citations and retained-run summaries.</p><ButtonLink href="/evidence/alphabet-pilot.json" download leadingIcon={RiDownloadLine}>Download evidence</ButtonLink></article>
    </div>
    <div className="evidence-details">
      <Disclosure title="Provider history & remaining evidence"><p>A retained 24 October 2026 inspection recorded seven Hugging Face endpoints paused with zero ready replicas; Jobs/schedules were unconfirmed. This is historical lifecycle evidence.</p><p>A reviewed GPU inference example remains planned. No current provider connection or GPU result is claimed.</p></Disclosure>
      <Disclosure title="About this work"><p>Independent finance and AI automation work, separate from employment. Nishant defined finance requirements, workflows and validation; implementation is substantially AI-assisted. Original work and retained-run dates remain distinct from this portfolio.</p><a href="https://github.com/nishantmittal20" target="_blank" rel="noreferrer">GitHub profile</a></Disclosure>
    </div>
  </>;
}
