(() => {
  const root = document.documentElement;
  const theme = document.getElementById('theme');
  const menu = document.getElementById('menu');
  const toggle = document.getElementById('toggle');

  function syncTheme() {
    const light = root.dataset.theme === 'light';
    theme.setAttribute('aria-label', light ? 'Switch to dark mode' : 'Switch to light mode');
    document.querySelector('meta[name=theme-color]').content = light ? '#f8faff' : '#080f1e';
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

  if (!document.querySelector('.homepage')) return;
  const links = [...menu.querySelectorAll('a')];
  function markCurrent() {
    let current = links[0];
    for (const a of links.slice(1)) {
      const section = document.querySelector(a.hash);
      if (section.getBoundingClientRect().top <= 140) current = a;
    }
    if (window.scrollY + window.innerHeight >= root.scrollHeight - 2) current = links.at(-1);
    if (location.hash && location.hash !== '#home') {
      const target = links.find(a => a.hash === location.hash);
      const top = target && document.querySelector(target.hash).getBoundingClientRect().top;
      if (target && ((top >= 70 && top <= 145) || (top > 0 && current === links.at(-1)))) current = target;
    }
    for (const a of links) {
      if (a === current) a.setAttribute('aria-current','location');
      else a.removeAttribute('aria-current');
    }
  }
  window.addEventListener('scroll', markCurrent, {passive:true});
  window.addEventListener('hashchange', markCurrent);
  markCurrent();
})();
