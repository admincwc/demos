const menuButton = document.querySelector('.nav-toggle');
const menuPanel = document.querySelector('.navpanel');
const gardenMenu = document.querySelector('.nav-group');

function closeMenu() {
  menuButton.setAttribute('aria-expanded', 'false');
  menuPanel.classList.remove('open');
  gardenMenu.open = false;
}

menuButton.addEventListener('click', () => {
  const open = menuPanel.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
  if (!open) gardenMenu.open = false;
});

document.addEventListener('click', (event) => {
  if (!gardenMenu.contains(event.target)) gardenMenu.open = false;
  if (!event.target.closest('header')) closeMenu();
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  if (gardenMenu.open) {
    gardenMenu.open = false;
    gardenMenu.querySelector('summary').focus();
  } else if (menuPanel.classList.contains('open')) {
    closeMenu();
    menuButton.focus();
  }
});

window.matchMedia('(min-width: 901px)').addEventListener('change', closeMenu);

for (const form of document.querySelectorAll('[data-demo]')) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const status = form.querySelector('.form-status');
    status.textContent = 'Demo complete. Your message stayed in this browser. Call 519-426-3190 to reach King’s.';
  });
  form.querySelector('fieldset').disabled = false;
}

const viewer = document.querySelector('.viewer');
if (viewer && typeof viewer.showModal === 'function') {
  const photos = Array.from(document.querySelectorAll('.light-photo'));
  const image = viewer.querySelector('img');
  const caption = viewer.querySelector('figcaption');
  let activeIndex = 0;
  function displayPhoto(index) {
    activeIndex = (index + photos.length) % photos.length;
    const photo = photos[activeIndex];
    image.src = photo.href;
    image.alt = photo.dataset.caption;
    caption.textContent = photo.dataset.caption + ' · ' + (activeIndex + 1) + ' of ' + photos.length;
  }
  photos.forEach((photo, index) => photo.addEventListener('click', (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    displayPhoto(index);
    viewer.showModal();
    document.body.classList.add('viewer-open');
    viewer.querySelector('.v-close').focus();
  }));
  viewer.querySelector('.v-close').addEventListener('click', () => viewer.close());
  viewer.querySelector('.v-prev').addEventListener('click', () => displayPhoto(activeIndex - 1));
  viewer.querySelector('.v-next').addEventListener('click', () => displayPhoto(activeIndex + 1));
  viewer.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') displayPhoto(activeIndex - 1);
    if (event.key === 'ArrowRight') displayPhoto(activeIndex + 1);
  });
  viewer.addEventListener('close', () => document.body.classList.remove('viewer-open'));
  viewer.addEventListener('click', (event) => {
    if (event.target !== viewer) return;
    const rect = viewer.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) viewer.close();
  });
}

(()=>{
if(document.getElementById('kings-drawer')||!window.HTMLDialogElement||!HTMLDialogElement.prototype.showModal)return;
const row=document.querySelector('.navwrap'),panel=row.querySelector('.navpanel'),d=document.createElement('dialog'),b=document.createElement('button');
d.id='kings-drawer';d.setAttribute('aria-label','Main menu');d.innerHTML='<button class="kg-close" type="button" aria-label="Close menu">×</button>';const n=panel.querySelector('nav').cloneNode(true),visit=[...n.querySelectorAll('a')].find(a=>a.textContent.trim()==='Visit Us');const cta=document.createElement('a');cta.className='btn btn-wine kg-contact';cta.textContent='Contact Us';const form=document.querySelector('.enquiry-form');cta.href=form?'#enquiry':visit.getAttribute('href')+'#enquiry';if(visit.hasAttribute('aria-current'))cta.setAttribute('aria-current','page');visit.remove();const home=row.querySelector('.brand').cloneNode(false);home.className='';home.textContent='Home';if(document.querySelector('.home-hero'))home.setAttribute('aria-current','page');n.prepend(home);const sub=n.querySelector('details');if(sub.querySelector('[aria-current]'))sub.open=true;const order=panel.querySelector('.nav-order').cloneNode(true);d.append(n,cta,order);b.type='button';b.className='kg-toggle';b.setAttribute('aria-controls',d.id);b.setAttribute('aria-expanded','false');b.setAttribute('aria-label','Open menu');b.innerHTML='<i></i><i></i><i></i>';row.append(b);row.classList.add('kg-compact');document.body.append(d);
b.onclick=()=>{d.showModal();b.setAttribute('aria-expanded','true')};d.querySelector('button').onclick=()=>d.close();d.onclose=()=>{b.setAttribute('aria-expanded','false');if(b.offsetWidth)b.focus()};cta.onclick=e=>{if(form&&!e.ctrlKey&&!e.metaKey){e.preventDefault();d.addEventListener('close',()=>requestAnimationFrame(()=>{form.tabIndex=-1;form.focus({preventScroll:true});form.scrollIntoView({block:'start'})}),{once:true});d.close()}};matchMedia('(max-width:1024px)').addEventListener('change',e=>{if(!e.matches&&d.open)d.close()})
})();
