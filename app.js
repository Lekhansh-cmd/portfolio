(() => {
  const buttons = [...document.querySelectorAll('.lang-btn')];
  function setLanguage(lang) {
    if (!['fr', 'en'].includes(lang)) return;
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-fr][data-en]').forEach((el) => { el.innerHTML = el.dataset[lang]; });
    buttons.forEach((button) => {
      const selected = button.dataset.lang === lang;
      button.classList.toggle('active', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
    document.title = lang === 'fr' ? 'Consultant freelance Data & IA | Paris & Île-de-France — Lekhansh' : 'Freelance Data & AI Consultant | Paris & Île-de-France — Lekhansh';
    document.querySelector('meta[name="description"]').setAttribute('content', lang === 'fr' ? 'Consultant freelance data et IA à Paris et en Île-de-France. Pipelines de données, tableaux de bord, agents IA et automatisation pour les entreprises.' : 'Freelance data and AI consultant in Paris and Île-de-France. Data pipelines, dashboards, AI agents and workflow automation for businesses.');
  }
  buttons.forEach((button) => button.addEventListener('click', () => setLanguage(button.dataset.lang)));
  setLanguage('en');
  document.getElementById('year').textContent = new Date().getFullYear();
})();
