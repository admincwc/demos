const menu = document.querySelector('.menu');
menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') === 'true';
  menu.setAttribute('aria-expanded', String(!open));
});
document.querySelector('form').addEventListener('submit', event => {
  event.preventDefault();
  event.currentTarget.querySelector('.status').textContent = 'Demo complete. No enquiry was sent. To reach the shop, call 226-549-5852.';
});

document.querySelector('button[type=submit]').disabled = false;

const hero = document.querySelector('.hero');
if (hero) {
  const captions = {
    garage: 'Maintenance and repairs for family vehicles, working trucks and commercial fleets.',
    auto: 'Brake service, engine diagnostics and routine maintenance for cars and light trucks.',
    truck: 'Commercial truck and equipment repairs for the vehicles your business depends on.'
  };
  const controls = hero.querySelectorAll('[data-view]');
  for (const control of controls) {
    control.addEventListener('click', () => {
      hero.dataset.scene = control.dataset.view;
      hero.querySelector('.lead').textContent = captions[control.dataset.view];
      for (const item of controls) item.setAttribute('aria-pressed', String(item === control));
    });
  }
}
function revealService() {
  const service = document.getElementById(location.hash.slice(1));
  if (service && service.tagName === 'DETAILS') service.open = true;
}
window.addEventListener('hashchange', revealService);
revealService();
