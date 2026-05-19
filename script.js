(function () {
  const html = document.documentElement;
  const toggle = document.getElementById('themeToggle');

  // Persist preference across visits
  const saved = localStorage.getItem('theme');
  const theme = saved || 'dark';
  html.setAttribute('data-theme', theme);

  toggle.addEventListener('click', () => {
    const current = html.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
  });
})();
