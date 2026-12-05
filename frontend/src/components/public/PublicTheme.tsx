import { useEffect, useState } from 'react';

type ThemePreference = 'dark' | 'light' | 'system';
const storageKey = 'cornertech-theme';
function storedPreference(): ThemePreference {
  try {
    const value = window.localStorage.getItem(storageKey);
    if (value === 'dark' || value === 'light' || value === 'system') return value;
  } catch { /* A blocked storage area must not prevent browsing. */ }
  return 'dark';
}
function applyTheme(preference: ThemePreference) {
  const systemDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? true;
  const resolved = preference === 'system' ? (systemDark ? 'dark' : 'light') : preference;
  document.documentElement.dataset.theme = resolved;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', resolved === 'dark' ? '#101923' : '#f4f2eb');
}
// Runs before hydration without changing the prerendered React tree.
export function initializePublicTheme() { applyTheme(storedPreference()); }

export function ColorTheme() {
  // Keep the first browser render identical to static HTML in every preference.
  const [preference, setPreference] = useState<ThemePreference>('dark');
  useEffect(() => { setPreference(storedPreference()); }, []);
  useEffect(() => {
    applyTheme(preference);
    const media = window.matchMedia?.('(prefers-color-scheme: dark)');
    const update = () => applyTheme(preference);
    const sync = (event: StorageEvent) => {
      if (event.key === storageKey || event.key === null) setPreference(storedPreference());
    };
    media?.addEventListener('change', update);
    window.addEventListener('storage', sync);
    return () => {
      media?.removeEventListener('change', update);
      window.removeEventListener('storage', sync);
    };
  }, [preference]);
  return <label className="e-theme"><span className="e-sr">Color theme</span>
    <select value={preference} onChange={event => {
      const next = event.target.value as ThemePreference;
      setPreference(next);
      try { window.localStorage.setItem(storageKey, next); } catch { /* Session selection still works. */ }
    }}>
      <option value="dark">Dark</option><option value="light">Light</option><option value="system">System</option>
    </select>
  </label>;
}
