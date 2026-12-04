import { useEffect, useState } from 'react';
import { Choice } from './Choice';

export function Appearance() {
  const [appearance, setAppearance] = useState(() => document.documentElement.dataset.appearance || 'dark');
  useEffect(() => {
    const media = matchMedia('(prefers-color-scheme: dark)');
    const root = document.documentElement;
    let settleFrame = 0;
    const apply = () => {
      cancelAnimationFrame(settleFrame);
      root.classList.add('theme-changing');
      const dark = appearance === 'dark' || (appearance === 'system' && media.matches);
      root.classList.toggle('dark', dark);
      root.dataset.appearance = appearance;
      root.style.colorScheme = dark ? 'dark' : 'light';
      settleFrame = requestAnimationFrame(() => {
        settleFrame = requestAnimationFrame(() => root.classList.remove('theme-changing'));
      });
    };
    apply();
    media.addEventListener('change', apply);
    return () => {
      cancelAnimationFrame(settleFrame);
      root.classList.remove('theme-changing');
      media.removeEventListener('change', apply);
    };
  }, [appearance]);
  return <div className="appearance-choice"><Choice label="Appearance" value={appearance} options={[{ value: 'system', label: 'System', icon: 'system' }, { value: 'light', label: 'Light', icon: 'light' }, { value: 'dark', label: 'Dark', icon: 'dark' }]} onChange={(value) => {
    setAppearance(value);
    try { localStorage.setItem('portfolio-appearance', value); } catch { /* Appearance remains usable when browser storage is unavailable. */ }
  }} /></div>;
}
