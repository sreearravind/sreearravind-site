const menu = document.querySelector('#menu');
const nav = document.querySelector('nav');
const small = matchMedia('(max-width: 780px)');
function toggleMenu(open = false) {
  menu.hidden = !small.matches;
  menu.setAttribute('aria-expanded', String(open));
  nav.hidden = small.matches && !open;
}
small.addEventListener('change', () => toggleMenu());
menu.onclick = () => toggleMenu(nav.hidden);
nav.onclick = () => toggleMenu();
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && small.matches && !nav.hidden) {
    toggleMenu();
    menu.focus();
  }
});
toggleMenu();

const filters = document.querySelector('#filters');
const papers = [...document.querySelectorAll('.publication')];
function show(category) {
  for (const button of filters.children) {
    button.setAttribute('aria-pressed', String(category === button.dataset.category));
  }
  let count = 0;
  papers.forEach((paper, index) => {
    paper.hidden = !(category === 'all' || category === paper.dataset.category ||
      (category === 'selected' && index < 3));
    if (!paper.hidden) count++;
  });
  document.querySelector('#publication-count').textContent = 'Showing ' + count + ' of ' + papers.length + ' published works';
}
for (const button of filters.children) button.onclick = () => show(button.dataset.category);
filters.hidden = false;
show('selected');
