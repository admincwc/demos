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

const hero = document.querySelector('[data-scene]');
if (hero) {
  const captions = {
    garage: 'Maintenance and repairs for family vehicles, working trucks and commercial fleets.',
    auto: 'Brake service, engine diagnostics and routine maintenance for cars and light trucks.',
    truck: 'Commercial truck and equipment repairs for the vehicles your business depends on.'
  };
  const controls = Array.from(hero.querySelectorAll('[data-view]'));
  const toggle = hero.querySelector('.rotation-toggle');
  const caption = hero.querySelector('.lead');
  let current = controls.findIndex(item => item.dataset.view === hero.dataset.scene);
  let paused = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let timer;

  function show(index) {
    current = index;
    const scene = controls[index].dataset.view;
    hero.dataset.scene = scene;
    if (caption) caption.textContent = captions[scene];
    controls.forEach((item, i) => item.setAttribute('aria-pressed', String(i === index)));
  }

  function schedule() {
    clearInterval(timer);
    toggle.textContent = paused ? 'Play' : 'Pause';
    toggle.setAttribute('aria-label', paused ? 'Play slideshow' : 'Pause slideshow');
    if (!paused && !document.hidden) {
      timer = setInterval(() => show((current + 1) % controls.length), 4000);
    }
  }

  controls.forEach((item, i) => item.addEventListener('click', () => {
    show(i);
    schedule();
  }));
  toggle.addEventListener('click', () => {
    paused = !paused;
    schedule();
  });
  document.addEventListener('visibilitychange', schedule);
  schedule();
}
function revealService() {
  const service = document.getElementById(location.hash.slice(1));
  if (service && service.tagName === 'DETAILS') service.open = true;
}
window.addEventListener('hashchange', revealService);
revealService();
