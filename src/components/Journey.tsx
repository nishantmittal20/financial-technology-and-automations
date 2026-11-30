import { Icon, type IconName } from './Icons';

export function Journey({ steps, current, onChange }: { steps: { id: string; label: string; icon: IconName }[]; current: string; onChange: (step: string) => void }) {
  return <nav className="journey" aria-label="Demonstration steps">{steps.map((step) => <button key={step.id} onClick={() => onChange(step.id)} aria-current={step.id === current ? 'step' : undefined}><Icon name={step.icon} /><span>{step.label}</span></button>)}</nav>;
}
