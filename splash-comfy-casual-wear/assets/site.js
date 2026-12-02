'use strict';
const menuButton = document.querySelector('.mobile-toggle');
const nav = document.querySelector('.main-nav');
function closeMenu() {
  nav.classList.remove('is-open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open menu');
}
menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('is-open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('is-open')) {
    closeMenu();
    menuButton.focus();
  }
});
document.addEventListener('click', event => {
  if (!event.target.closest('.mast')) closeMenu();
});
matchMedia('(min-width: 901px)').addEventListener('change', closeMenu);

const searchDialog = document.querySelector('.search-dialog');
document.querySelector('.search-open').addEventListener('click', () => {
  closeMenu();
  searchDialog.showModal();
  document.querySelector('#header-search').focus();
});
document.querySelector('.search-close').addEventListener('click', () => searchDialog.close());
searchDialog.addEventListener('click', event => {
  if (event.target === searchDialog) {
    const rect = searchDialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) searchDialog.close();
  }
});

const announcement = document.querySelector('[data-event-announcement]');
if (new Date() >= new Date('2026-12-07T00:00:00-05:00')) {
  const booth = document.querySelector('[data-booth]');
  if (booth) booth.textContent = 'Splash exhibited at booth S-30';
  announcement.href = document.querySelector('.foot-grid a[href$="fabric-care.html"]').href;
  announcement.textContent = 'Get back to basics with 100% preshrunk cotton from Ontario';
}
const params = new URLSearchParams(location.search);
const enquiry = document.querySelector('[data-enquiry]');
if (enquiry) {
  const fields = enquiry.elements;
  const requestedStyle = params.get('product');
  if (requestedStyle) fields.message.value = 'I’m interested in ' + requestedStyle.slice(0, 180) + '. ';
  if (params.get('topic') === 'returns') fields.topic.value = 'Order or return';
  if (params.get('topic') === 'shows') fields.topic.value = 'Shows and events';
  enquiry.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(enquiry);
    const subject = data.get('topic') + ' from ' + data.get('firstName') + ' ' + data.get('lastName');
    const contact = [data.get('firstName')+' '+data.get('lastName'),data.get('email'),data.get('phone'),data.get('location')].filter(Boolean).join('\r\n');
    const body = data.get('message')+'\r\n\r\n'+contact;
    const feedback = enquiry.querySelector('.feedback');
    feedback.textContent = 'Your email draft is ready. If your email app doesn’t open, email splash@simcom.on.ca directly.';
    location.href = 'mailto:splash@simcom.on.ca?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
  });
}

const grid = document.querySelector('.shop-grid');
if (grid) {
  const cards = Array.from(grid.children);
  const input = document.getElementById('filter-search');
  const fabric = document.getElementById('filter-fabric');
  const type = document.getElementById('filter-type');
  const sort = document.getElementById('sort');
  const normal = s => s.toLowerCase().replace(/[’']/g,'').replace(/night\s+shirts?/g,'nightshirt').trim();
  const searchFor = params.get('q') || '';
  input.value = searchFor;
  function update() {
    const term = normal(input.value).split(/\s+/).filter(Boolean);
    const sorted = cards.slice();
    if (sort.value === 'name') sorted.sort((a,b) => a.dataset.name.localeCompare(b.dataset.name));
    if (sort.value.startsWith('price')) sorted.sort((a,b) => (a.dataset.price-b.dataset.price)*(sort.value==='price-asc'?1:-1));
    let shown = 0;
    sorted.forEach(card => {
      const d = card.dataset;
      const haystack = normal([d.name,d.gender,d.fabric,d.type].join(' '));
      card.hidden = !term.every(word => ['men','mens','women','womens'].includes(word) ? normal(d.gender) === word.replace(/s$/,'') : haystack.includes(word)) || Boolean(fabric?.value && d.fabric !== fabric.value) || Boolean(type?.value && d.type !== type.value);
      if (!card.hidden) shown++;
      grid.append(card);
    });
    document.querySelector('.shop-count').textContent = shown + (shown === 1 ? ' style' : ' styles');
    document.querySelector('.no-results').hidden = shown !== 0;
  }
  document.querySelector('.filters').addEventListener('input', update);
  document.querySelector('.filters').addEventListener('change', update);
  document.getElementById('clear-filters').addEventListener('click', () => {
    input.value=''; if (fabric) fabric.value=''; if (type) type.value=''; sort.value='featured';
    const url = new URL(location.href); url.searchParams.delete('q'); history.replaceState(null,'',url);
    update();input.focus();
  });
  update();
}
