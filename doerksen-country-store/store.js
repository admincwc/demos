document.documentElement.classList.add('js');
for (const img of document.querySelectorAll('.identity img')) {
  function useName() {
    img.hidden = true;
    img.nextElementSibling.hidden = false;
  }
  img.addEventListener('error', useName, {once:true});
  if (img.complete && !img.naturalWidth) useName();
}
const menu = document.querySelector('.menutoggle');
const links = document.getElementById('all-links');
function toggleMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  links.classList.toggle('open', open);
}
menu.addEventListener('click', () => toggleMenu(menu.getAttribute('aria-expanded') === 'false'));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && links.classList.contains('open')) {
    toggleMenu(false);
    menu.focus();
  }
});
for (const link of document.querySelectorAll('nav a')) {
  if (link.href === location.href) link.setAttribute('aria-current', 'page');
}
document.querySelector('form').addEventListener('submit', event => {
  event.preventDefault();
  event.currentTarget.querySelector('[role=status]').textContent =
    'This is a preview. Please call 519-586-3901 to ask the store directly.';
});


for (const rail of document.querySelectorAll('.cards,.products')) {
  rail.classList.add('rail');
  const controls = document.createElement('div');
  controls.className = 'gallery-controls';
  rail.after(controls);
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let playing = !motion.matches;
  function move(direction) {
    const max = rail.scrollWidth - rail.clientWidth;
    const step = rail.children[1].offsetLeft - rail.children[0].offsetLeft;
    let left = rail.scrollLeft + direction * step;
    if (direction > 0 && rail.scrollLeft >= max - 2) left = 0;
    if (direction < 0 && rail.scrollLeft < 2) left = max;
    rail.scrollTo({left, behavior: motion.matches ? 'instant' : 'smooth'});
  }
  function control(label, action) {
    const button = document.createElement('button');
    button.type = 'button'; button.textContent = label;
    button.addEventListener('click', action);
    controls.append(button);
    return button;
  }
  control('Previous', () => move(-1));
  control('Next', () => move(1));
  const pause = control(playing ? 'Pause' : 'Play', () => {
    playing = !playing; pause.textContent = playing ? 'Pause' : 'Play';
  });
  motion.addEventListener('change', () => { playing = !motion.matches; pause.textContent = playing ? 'Pause' : 'Play'; });
  setInterval(() => {
    if (playing && !document.hidden && !rail.parentElement.matches(':hover,:focus-within') &&
        rail.getBoundingClientRect().bottom > 0 && rail.getBoundingClientRect().top < innerHeight) move(1);
  }, 5500);
}

const lowerPhones = document.querySelectorAll('.arriving-phone');
if (lowerPhones.length && 'IntersectionObserver' in window) {
  const phoneObserver = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const number = entry.target.querySelector('.arriving-phone');
      const rightEdge = number.getBoundingClientRect().right;
      number.style.setProperty('--phone-start', (-rightEdge - 8) + 'px');
      number.classList.add('in-view');
      phoneObserver.unobserve(entry.target);
    }
  }, { threshold: 0.6 });
  for (const number of lowerPhones) phoneObserver.observe(number.parentElement);
}
