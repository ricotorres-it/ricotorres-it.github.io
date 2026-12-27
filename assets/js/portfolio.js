(() => {
  const root = document.documentElement;
  const theme = document.getElementById('theme');
  const menu = document.getElementById('menu');
  const toggle = document.getElementById('toggle');

  function syncTheme() {
    const light = root.dataset.theme === 'light';
    theme.setAttribute('aria-label', light ? 'Switch to dark mode' : 'Switch to light mode');
    document.querySelector('meta[name=theme-color]').content = light ? '#f5f9fa' : '#080f19';
  }
  theme.hidden = false;
  syncTheme();
  theme.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
    syncTheme();
    try { localStorage.setItem('rico-theme', root.dataset.theme); } catch {}
  });

  const mobile = matchMedia('(max-width:62rem)');
  function setMenu(open) {
    menu.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
  }
  toggle.hidden = false;
  menu.classList.add('enhanced');
  toggle.addEventListener('click', () => {
    const open = !menu.classList.contains('open');
    setMenu(open);
    if (open) menu.querySelector('a').focus();
  });
  document.addEventListener('click', event => {
    if (!toggle.contains(event.target)) setMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.classList.contains('open')) {
      setMenu(false);
      toggle.focus();
    }
  });
  document.addEventListener('focusin', event => {
    if (!event.target.closest('.mast')) setMenu(false);
  });
  mobile.addEventListener('change', () => setMenu(false));
})();
