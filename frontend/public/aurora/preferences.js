// Apply validated public display preferences before first paint.
(() => {
  const root = document.documentElement.dataset;
  try {
    const mode = localStorage.getItem('ct-v5-build-theme');
    root.choice = ['system', 'light', 'dark'].includes(mode) ? mode : 'dark';
    root.theme = root.choice === 'system' ? (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark') : root.choice;
    root.material = localStorage.getItem('ct-v5-build-material') === 'solid' ? 'solid' : 'glass';
  } catch { /* CSS defaults to dark glass when storage is inaccessible. */ }
})();
