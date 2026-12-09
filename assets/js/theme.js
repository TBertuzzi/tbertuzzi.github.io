/* Load before paint. The dark palette is the default; a visitor's choice wins. */
(() => {
  try {
    const theme = localStorage.getItem('bertuzzi-theme');
    if (theme === 'light' || theme === 'dark') document.documentElement.dataset.theme = theme;
  } catch (_) { /* The page also works when browser storage is unavailable. */ }
})();
