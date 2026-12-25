/**
 * @file theme-init.js
 * @description Blocking pre-render script loaded in index.html to apply the saved
 * light/dark theme attribute (`data-theme`) before first paint, preventing a
 * flash of the wrong color scheme on page load.
 */
(function () {
  try {
    // Read persisted theme preference and validate against allowed values
    var saved = localStorage.getItem('bk-theme');
    var theme = saved === 'light' || saved === 'dark' ? saved : 'dark';
    document.documentElement.dataset.theme = theme;
  } catch (_) {
    // Fall back to dark mode if storage access is restricted (e.g. private browsing)
    document.documentElement.dataset.theme = 'dark';
  }
})();
