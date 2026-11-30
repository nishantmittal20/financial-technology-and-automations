import { Disclosure } from './Disclosure';

const summaries = {
  documents: {
    skills: ['Financial schema mapping', 'Source traceability', 'Context validation', 'Exception analysis'],
    contribution: 'Finance requirements, source-field definitions, model configuration and validation design; AI-assisted implementation.',
  },
  research: {
    skills: ['Task decomposition', 'API configuration', 'Structured outputs', 'Targeted recovery', 'Usage interpretation'],
    contribution: 'Workflow design, bounded model tasks, recovery decisions and finance review; AI-assisted implementation.',
  },
  reporting: {
    skills: ['Research scoping', 'Source reconciliation', 'Financial analysis', 'Citation design', 'Reproducible reporting'],
    contribution: 'Finance question, period and accounting definitions, calculation checks and deliverable design; AI-assisted evidence preparation and implementation.',
  },
  controls: {
    skills: ['Reconciliation', 'Review gates', 'Revision tracking', 'Output freshness', 'Control testing'],
    contribution: 'Finance control requirements and expected outcomes; this browser example is newly implemented with AI coding assistance.',
  },
};

export function SkillSummary({ kind }: { kind: keyof typeof summaries }) {
  const summary = summaries[kind];
  return <Disclosure title="Skills & contribution" className="contribution-detail"><p>{summary.skills.join(' · ')}</p><p>{summary.contribution}</p></Disclosure>;
}
