(() => {
  const root = document.documentElement;
  const toggle = document.getElementById('theme-toggle');
  const label = document.getElementById('theme-label');
  const preference = window.matchMedia('(prefers-color-scheme: dark)');
  let saved = null;
  try { saved = localStorage.getItem('rion-site-theme'); } catch (_) {}
  const apply = (theme) => {
    root.dataset.theme = theme;
    const dark = theme === 'dark';
    label.textContent = dark ? 'Light' : 'Dark';
    toggle.setAttribute('aria-label', `Switch to ${dark ? 'light' : 'dark'} theme`);
  };
  apply(saved === 'light' || saved === 'dark' ? saved : (preference.matches ? 'dark' : 'light'));
  toggle.hidden = false;
  toggle.addEventListener('click', () => {
    saved = root.dataset.theme === 'dark' ? 'light' : 'dark';
    apply(saved);
    try { localStorage.setItem('rion-site-theme', saved); } catch (_) {}
  });
  preference.addEventListener?.('change', (event) => { if (!saved) apply(event.matches ? 'dark' : 'light'); });
  document.getElementById('year').textContent = new Date().getFullYear();
})();
