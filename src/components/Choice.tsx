import { Select, SelectItem } from './base/select/select';
import { Icon, type IconName } from './Icons';

export function Choice({ label, value, onChange, options, visibleLabel = false, disabled = false, size = 'md' }: {
  label: string; value: string; onChange: (value: string) => void;
  options: { value: string; label: string; icon?: IconName }[]; visibleLabel?: boolean; disabled?: boolean; size?: 'sm' | 'md';
}) {
  return <Select size={size} aria-label={visibleLabel ? undefined : label} label={visibleLabel ? label : undefined} isDisabled={disabled} selectedKey={value} onSelectionChange={(key) => { if (key !== null) onChange(String(key)); }} className="board-choice" triggerClassName="portfolio-select-trigger" popoverClassName="portfolio-select-menu">
    {options.map((option) => <SelectItem id={option.value} key={option.value} textValue={option.label}>{option.icon && <Icon name={option.icon} />}{option.label}</SelectItem>)}
  </Select>;
}
