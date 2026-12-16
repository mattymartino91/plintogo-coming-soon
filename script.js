const language = document.querySelector('button');
const copy = document.querySelectorAll('[data-it]');
copy.forEach(node => node.dataset.en = node.innerHTML);
function translate(lang) {
  document.documentElement.lang = lang;
  copy.forEach(node => node.innerHTML = node.dataset[lang]);
  language.textContent = lang === 'it' ? 'EN' : 'IT';
  language.setAttribute('aria-label', lang === 'it' ? 'English' : 'Italiano');
}
language.onclick = () => {
  translate(language.textContent.toLowerCase());
  try { localStorage.setItem('plin-lang', document.documentElement.lang); } catch {}
};
try { if (localStorage.getItem('plin-lang') === 'it') translate('it'); } catch {}
