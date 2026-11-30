import { useEffect, useState } from 'react';
import { Choice } from './Choice';

export function Appearance() {
  const [appearance, setAppearance] = useState(() => document.documentElement.dataset.appearance || 'dark');
  useEffect(() => {
    const media = matchMedia('(prefers-color-scheme: dark)');
    const apply = () => {
      const dark = appearance === 'dark' || (appearance === 'system' && media.matches);
      document.documentElement.classList.toggle('dark', dark);
      document.documentElement.dataset.appearance = appearance;
      document.documentElement.style.colorScheme = dark ? 'dark' : 'light';
    };
    apply();
    media.addEventListener('change', apply);
    return () => media.removeEventListener('change', apply);
  }, [appearance]);
  return <div className="appearance-choice"><Choice label="Appearance" value={appearance} options={[{ value: 'system', label: 'System', icon: 'system' }, { value: 'light', label: 'Light', icon: 'light' }, { value: 'dark', label: 'Dark', icon: 'dark' }]} onChange={(value) => {
    setAppearance(value);
    try { localStorage.setItem('portfolio-appearance', value); } catch { /* Appearance remains usable when browser storage is unavailable. */ }
  }} /></div>;
}
