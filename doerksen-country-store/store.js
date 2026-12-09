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

(()=>{
if(!window.HTMLDialogElement||!HTMLDialogElement.prototype.showModal)return;
const header=document.querySelector('.sitehead'), row=header.querySelector('.brandrow'), original=header.querySelector('#all-links'), quick=row.querySelector('.storequick'), d=document.createElement('dialog'), b=document.createElement('button');
d.id='store-drawer';d.setAttribute('aria-label','Store navigation');d.innerHTML='<button type="button" class="store-close" aria-label="Close menu">×</button><nav aria-label="Store pages"></nav><div class="store-actions"></div>';
const n=d.querySelector('nav');for(const a of original.querySelectorAll('a'))n.append(a.cloneNode(true));const visit=document.createElement('a');visit.href='visit.html';visit.textContent='Visit the Store';if(!n.querySelector('[aria-current="page"]'))visit.setAttribute('aria-current','page');n.append(visit);
for(const a of quick.querySelectorAll('a'))d.querySelector('.store-actions').append(a.cloneNode(true));
b.className='store-open';b.type='button';b.setAttribute('aria-label','Open menu');b.setAttribute('aria-expanded','false');b.setAttribute('aria-controls',d.id);b.innerHTML='<i></i><i></i><i></i>';row.append(b);document.body.append(d);header.classList.add('has-drawer');
b.onclick=()=>{d.showModal();b.setAttribute('aria-expanded','true')};d.querySelector('button').onclick=()=>d.close();d.onclose=()=>{b.setAttribute('aria-expanded','false');if(b.offsetWidth)b.focus()};matchMedia('(max-width:1024px)').addEventListener('change',e=>{if(!e.matches&&d.open)d.close()});})();
