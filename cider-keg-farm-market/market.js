const menu = document.querySelector('.nav-toggle');
const nav = document.querySelector('#main-nav');
menu.hidden = false;
document.documentElement.classList.add('has-js');
function closeMenu() {
  menu.setAttribute('aria-expanded','false');
  nav.classList.remove('open');
}
menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded',String(open));
  nav.classList.toggle('open',open);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    closeMenu();
    menu.focus();
  }
});
document.addEventListener('click', event => {
  if (!event.target.closest('.mast')) closeMenu();
});
matchMedia('(min-width: 841px)').addEventListener('change',closeMenu);
document.querySelectorAll('.demo-form').forEach(form => {
  form.querySelector('button[type=submit]').disabled = false;
  const status = form.querySelector('output');
  form.addEventListener('input', () => { status.textContent = ''; });
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    status.textContent = 'Demo complete. Your enquiry was checked in this browser. No message was sent.';
  });
});
const seasonButtons = [...document.querySelectorAll('[data-season]')];
function showSeason(button) {
  seasonButtons.forEach(item => {
    const active = item === button;
    item.setAttribute('aria-pressed',String(active));
    document.getElementById(item.getAttribute('aria-controls')).hidden = !active;
  });
}
seasonButtons.forEach(button => button.addEventListener('click', () => showSeason(button)));
if (seasonButtons.length) showSeason(seasonButtons[0]);
const dialog = document.querySelector('.lightbox');
if (dialog && typeof dialog.showModal === 'function') {
  const photos = [...document.querySelectorAll('.gallery-open')];
  const large = document.getElementById('large-photo');
  const caption = document.getElementById('photo-caption');
  let current = 0;
  function showPhoto(index) {
    current = (index + photos.length) % photos.length;
    const item = photos[current];
    large.src = item.href;
    large.alt = item.querySelector('img').alt;
    caption.textContent = item.dataset.caption;
  }
  photos.forEach((item,index) => item.addEventListener('click', event => {
    event.preventDefault();
    showPhoto(index);
    dialog.showModal();
    document.body.classList.add('gallery-active');
  }));
  dialog.querySelector('.close-gallery').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => document.body.classList.remove('gallery-active'));
  dialog.querySelectorAll('[data-step]').forEach(button => button.addEventListener('click', () => showPhoto(current + Number(button.dataset.step))));
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight') showPhoto(current + 1);
    if (event.key === 'ArrowLeft') showPhoto(current - 1);
  });
}
