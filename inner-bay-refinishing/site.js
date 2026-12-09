document.querySelectorAll('form').forEach(form => {
  form.addEventListener('submit', event => {
    event.preventDefault();
    form.querySelector('[role=status]').textContent = 'Demo form only. To reach the shop, call 519-671-9771.';
  });
});

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.remove('awaiting-entry');
      entry.target.classList.add('entering');
      observer.unobserve(entry.target);
    }
  });
  for (const element of document.querySelectorAll('[data-enter]')) {
    element.classList.add('awaiting-entry');
    observer.observe(element);
  }
}

const viewer = document.querySelector('#gallery-viewer');
if (viewer && typeof viewer.showModal === 'function') {
  const links = Array.from(document.querySelectorAll('#gallery .photos a'));
  const photo = viewer.querySelector('img');
  let current = 0;
  let opener;

  function showPhoto(index) {
    current = (index + links.length) % links.length;
    const link = links[current];
    photo.src = link.href;
    photo.alt = link.querySelector('img').alt;
    viewer.querySelector('[aria-live]').textContent = (current + 1) + ' / ' + links.length + ' · ' + photo.alt;
  }

  links.forEach((link, index) => link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    opener = link;
    showPhoto(index);
    viewer.showModal();
  }));
  viewer.querySelector('[data-action="close"]').onclick = () => viewer.close();
  viewer.querySelector('[data-action="previous"]').onclick = () => showPhoto(current - 1);
  viewer.querySelector('[data-action="next"]').onclick = () => showPhoto(current + 1);
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') showPhoto(current - 1);
    if (event.key === 'ArrowRight') showPhoto(current + 1);
  });
  viewer.addEventListener('close', () => opener?.focus());
}

(()=>{
if(!window.HTMLDialogElement||!HTMLDialogElement.prototype.showModal)return;
const row=document.querySelector('.head'),primary=row.querySelector('nav'),d=document.createElement('dialog'),b=document.createElement('button');
d.id='bay-nav';d.setAttribute('aria-label','Shop navigation');d.innerHTML='<button type="button" class="bay-close" aria-label="Close menu">×</button>';const n=primary.cloneNode(true);d.append(n);
b.type='button';b.className='bay-toggle';b.setAttribute('aria-label','Open menu');b.setAttribute('aria-controls',d.id);b.setAttribute('aria-expanded','false');b.innerHTML='<i></i><i></i><i></i>';row.append(b);row.classList.add('compact-ready');document.body.append(d);
const mark=()=>{const base=primary.querySelector('[aria-current="page"]')?.getAttribute('href');const section=document.querySelector('#team,#gallery');const box=section?.getBoundingClientRect();const active=box&&box.top<innerHeight*.48&&box.bottom>innerHeight*.48?base+'#'+section.id:base;for(const a of n.querySelectorAll('a')){if(a.getAttribute('href')===active)a.setAttribute('aria-current',active===base?'page':'location');else a.removeAttribute('aria-current')}};
b.onclick=()=>{mark();d.showModal();b.setAttribute('aria-expanded','true')};d.querySelector('button').onclick=()=>d.close();n.addEventListener('click',e=>{if(e.target.closest('a'))d.close()});d.onclose=()=>{b.setAttribute('aria-expanded','false');if(b.offsetWidth)b.focus()};matchMedia('(max-width:1024px)').addEventListener('change',e=>{if(!e.matches&&d.open)d.close()});
})();
