document.documentElement.classList.add('js');
const menu = document.querySelector('.menu');
const nav = document.querySelector('.primary');
function closeMenu() {
  if (!menu) return;
  menu.setAttribute('aria-expanded','false');
  nav.classList.remove('open');
}
if (menu) {
  menu.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') !== 'true';
    menu.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('open',open);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('open')) { closeMenu(); menu.focus(); }
  });
  document.addEventListener('click', event => { if (!event.target.closest('header.site')) closeMenu(); });
  matchMedia('(min-width:721px)').addEventListener('change', closeMenu);
}
const catalogSearch = document.querySelector('[data-search]');
if (catalogSearch) {
  const query = catalogSearch.querySelector('[name="q"]');
  const family = catalogSearch.querySelector('[name="family"]');
  const products = Array.from(document.querySelectorAll('[data-families]'));
  const msg = document.querySelector('[data-count]');
  const empty = document.querySelector('[data-empty]');
  const url = new URL(location.href);
  query.value = url.searchParams.get('q') || '';
  if (Array.from(family.options).some(o=>o.value===url.searchParams.get('family'))) family.value=url.searchParams.get('family');
  function update() {
    const tokens = query.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    let total = 0;
    products.forEach(card => {
      const show = (!family.value || card.dataset.families.split(' ').includes(family.value)) &&
        tokens.every(term => card.dataset.searchText.includes(term));
      card.hidden = !show;
      if (show) total++;
    });
    msg.textContent = total + (total === 1 ? ' listing' : ' listings');
    empty.hidden = total !== 0;
  }
  catalogSearch.addEventListener('input',update);
  catalogSearch.addEventListener('change',update);
  catalogSearch.addEventListener('submit',event => {event.preventDefault();update();});
  catalogSearch.addEventListener('reset',()=>requestAnimationFrame(update));
  catalogSearch.hidden=false;
  update();
}
for (const form of document.querySelectorAll('[data-enquiry]')) {
  const button=form.querySelector('button[type="submit"]');
  button.disabled=false;
  form.addEventListener('submit',event=>{
    event.preventDefault();
    if (!form.reportValidity()) return;
    const message=form.querySelector('[role=status]');
    message.hidden=false;
    message.textContent='Demo complete. Your enquiry stayed in this browser and no message was sent.';
    message.focus();
  });
}
