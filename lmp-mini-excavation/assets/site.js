document.body.classList.add('enhanced');
const menu = document.querySelector('.menu-btn');
const nav = document.querySelector('#primary');
function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
}
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});
document.addEventListener('click', event => {
  if (!event.target.closest('.mast')) setMenu(false);
});
document.querySelectorAll('.enquiry').forEach(form => {
  form.addEventListener('submit', event => {
    event.preventDefault();
    form.querySelector('[role="status"]').textContent = 'Demo complete. Your inquiry stayed in this browser. To reach LMP, call 519-550-1336.';
  });
  form.addEventListener('input', () => {
    form.querySelector('[role="status"]').textContent = '';
  });
  form.querySelector('[type="submit"]').disabled = false;
});
const viewer = document.querySelector('#viewer');
if (viewer) {
  const figures = [...document.querySelectorAll('.gallery figure')];
  const filters = document.querySelector('.filters');
  const controls = [...filters.querySelectorAll('button')];
  filters.hidden = false;
  let visiblePhotos = figures;
  let position = 0;
  controls.forEach(button => button.addEventListener('click', () => {
    const category = button.dataset.filter;
    figures.forEach(figure => {
      figure.hidden = category !== 'All projects' && figure.dataset.category !== category;
    });
    controls.forEach(control => control.setAttribute('aria-pressed', String(control === button)));
    visiblePhotos = figures.filter(figure => !figure.hidden);
    document.querySelector('#gallery-status').textContent = visiblePhotos.length + ' project photos shown.';
  }));
  function showPhoto(index) {
    position = (index + visiblePhotos.length) % visiblePhotos.length;
    const photo = visiblePhotos[position];
    const image = viewer.querySelector('img');
    image.src = photo.querySelector('a').href;
    image.alt = photo.querySelector('img').alt;
    viewer.querySelector('.viewer-title').textContent = photo.querySelector('figcaption').textContent;
    viewer.querySelector('.viewer-count').textContent = (position + 1) + ' / ' + visiblePhotos.length;
  }
  if (typeof viewer.showModal === 'function') {
    figures.forEach(figure => figure.querySelector('a').addEventListener('click', event => {
      if (event.ctrlKey || event.shiftKey || event.metaKey || event.altKey) return;
      event.preventDefault();
      showPhoto(visiblePhotos.indexOf(figure));
      viewer.showModal();
    }));
    viewer.querySelector('[data-close]').addEventListener('click', () => viewer.close());
    viewer.querySelector('[data-prev]').addEventListener('click', () => showPhoto(position - 1));
    viewer.querySelector('[data-next]').addEventListener('click', () => showPhoto(position + 1));
    viewer.addEventListener('keydown', event => {
      if (event.key === 'ArrowLeft') showPhoto(position - 1);
      if (event.key === 'ArrowRight') showPhoto(position + 1);
    });
  }
}

(()=>{const d=document.createElement('dialog'),b=document.createElement('button');d.id='lmp-menu';d.setAttribute('aria-label','Main navigation');d.innerHTML='<button type="button" aria-label="Close menu">×</button><nav aria-label="Mobile menu"></nav>';const n=d.querySelector('nav');n.style.cssText='display:grid;gap:0';for(const orig of document.querySelectorAll('#primary a')){const a=orig.cloneNode(true);if(a.textContent.trim()==='Contact'){a.className='btn';a.textContent='Contact Us';a.setAttribute('href',document.querySelector('#estimate')?'#estimate':'contact.html#estimate');a.style.justifySelf='start';a.onclick=()=>d.close()}n.append(a)}b.type='button';b.className='lm-toggle';b.setAttribute('aria-controls',d.id);b.setAttribute('aria-label','Open menu');b.setAttribute('aria-expanded','false');b.innerHTML='<i></i><i></i><i></i>';document.querySelector('.navrow').append(b);document.body.append(d);b.onclick=()=>{d.showModal();b.setAttribute('aria-expanded','true')};d.querySelector('button').onclick=()=>d.close();d.onclose=()=>b.setAttribute('aria-expanded','false');matchMedia('(max-width:1024px)').addEventListener('change',e=>{if(!e.matches&&d.open)d.close()})})();
