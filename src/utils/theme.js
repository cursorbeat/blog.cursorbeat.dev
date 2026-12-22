const STORAGE_KEY = 'theme';

// Runs in the <head>, before the page is drawn, so nobody sees the wrong theme
// first. The visitor's own choice wins, otherwise the system setting is used.
// localStorage throws when the browser blocks site data.
export const initThemeScript = `(function () {
  var system = window.matchMedia('(prefers-color-scheme: dark)');
  function apply() {
    var theme;
    try { theme = localStorage.getItem('${STORAGE_KEY}'); } catch (e) {}
    if (theme !== 'dark' && theme !== 'light') theme = system.matches ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', theme);
  }
  apply();
  system.addEventListener('change', apply);
})();`;

export const toggleTheme = () => {
  const root = document.documentElement;
  const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  root.setAttribute('data-theme', next);
  try {
    window.localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // the choice then only lasts until the page is reloaded
  }
};
