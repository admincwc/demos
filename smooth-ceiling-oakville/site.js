document.body.classList.add('js');
const menu = document.querySelector('.menu');
const nav = document.querySelector('#primary');
const more = document.querySelector('.nav-more');
function closeMenu() {
  more.open = false;
  nav.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
}
menu.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
});
document.addEventListener('click', event => {
  if (!event.target.closest('header') || event.target.closest('#primary a')) closeMenu();
  else if (!more.contains(event.target)) more.open = false;
});
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  if (more.open) { more.open = false; more.querySelector('summary').focus(); }
  else if (nav.classList.contains('open')) { closeMenu(); menu.focus(); }
});
const form = document.querySelector('#quote form');
form.querySelector('button').disabled = false;
form.addEventListener('submit', event => {
  event.preventDefault();
  const status = form.querySelector('[role="status"]');
  status.textContent = 'Preview complete. No request was sent. Call 416-834-5777 to arrange a quote with Smooth Ceiling Oakville.';
  status.focus();
});
const dialog = document.querySelector('body > dialog');
if (typeof dialog.showModal === 'function') {
  document.querySelectorAll('[data-photo]').forEach(link => link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const caption = link.parentElement.querySelector('figcaption');
    dialog.querySelector('#photo-title').textContent = caption.querySelector('strong').textContent;
    dialog.querySelector('#photo-description').textContent = caption.querySelector('span').textContent;
    const image = dialog.querySelector('img');
    image.src = link.href;
    image.alt = link.querySelector('img').alt;
    dialog.showModal();
  }));
  dialog.querySelector('button').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) {
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
  } });
}
const total = document.querySelector('#total');
if (total) {
  const length = document.querySelector('#length');
  const width = document.querySelector('#width');
  function updateArea() {
    const area = length.valueAsNumber * width.valueAsNumber;
    total.value = length.valueAsNumber > 0 && width.valueAsNumber > 0 && Number.isFinite(area)
      ? area.toLocaleString('en-CA', { maximumFractionDigits: 1 }) + ' sq. ft.'
      : 'Enter both dimensions.';
  }
  length.addEventListener('input', updateArea);
  width.addEventListener('input', updateArea);
}
if (location.protocol === 'file:') {
  document.querySelectorAll('a[href]').forEach(anchor => {
    const target = new URL(anchor.href);
    if (target.protocol === 'file:' && target.pathname.endsWith('/')) {
      target.pathname += 'index.html';
      anchor.href = target.href;
    }
  });
}
