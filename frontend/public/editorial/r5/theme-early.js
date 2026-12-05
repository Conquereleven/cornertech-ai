// Runs only on the four R5 editorial pages, before the body is parsed.
(() => {
  let preference;
  try { preference = localStorage.getItem('cornertech-theme'); } catch {}
  const dark = preference === 'system'
    ? (window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? true)
    : preference !== 'light';
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
})();
