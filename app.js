(() => {
  const buttons = [...document.querySelectorAll('.lang-btn')];
  const filters = [...document.querySelectorAll('.filter-btn')];
  const projects = [...document.querySelectorAll('.project[data-category]')];
  function setLanguage(lang) {
    if (!['fr', 'en'].includes(lang)) return;
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-fr][data-en]').forEach((el) => { el.innerHTML = el.dataset[lang]; });
    buttons.forEach((button) => {
      const selected = button.dataset.lang === lang;
      button.classList.toggle('active', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
    document.title = lang === 'fr' ? 'Lekhansh — Expert Data, automatisation & IA' : 'Lekhansh — Data, automation & AI expert';
  }
  function setFilter(category) {
    projects.forEach((project) => { project.hidden = project.dataset.category !== category; });
    filters.forEach((button) => {
      const selected = button.dataset.filter === category;
      button.classList.toggle('active', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
  }
  buttons.forEach((button) => button.addEventListener('click', () => setLanguage(button.dataset.lang)));
  filters.forEach((button) => button.addEventListener('click', () => setFilter(button.dataset.filter)));
  setLanguage('fr');
  setFilter('professional');
  document.getElementById('year').textContent = new Date().getFullYear();
})();
