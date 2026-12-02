document.documentElement.classList.add('js');

const menu = document.querySelector('.menu');
const nav = document.querySelector('#primary-nav');
const compact = window.matchMedia('(max-width:700px)');

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
}
function adaptMenu() {
  menu.hidden = !compact.matches;
  setMenu(false);
}
adaptMenu();
compact.addEventListener('change', adaptMenu);
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
nav.addEventListener('click', event => {
  if (event.target.closest('a')) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
document.addEventListener('click', event => {
  if (!event.target.closest('.mast')) setMenu(false);
});
for (const form of document.querySelectorAll('.enquiry')) {
  const status = form.querySelector('.form-result');
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    status.textContent = 'Your demo request is ready. Nothing was sent. To arrange service, call or text Matthew at (519) 983-4749.';
    status.hidden = false;
    status.focus();
  });
  form.addEventListener('input', () => { status.hidden = true; });
  form.querySelector('fieldset').disabled = false;
}

const viewer = document.querySelector('#photo-viewer');
if (viewer && typeof viewer.showModal === 'function') {
  const largePhoto = viewer.querySelector('.large-photo');
  let trigger;
  for (const link of document.querySelectorAll('.view-job')) {
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      trigger = link;
      const example = link.closest('figure');
      largePhoto.src = link.href;
      largePhoto.alt = link.querySelector('img').alt;
      viewer.querySelector('.photo-title').textContent = example.querySelector('h3').textContent;
      viewer.querySelector('.photo-caption').textContent = example.querySelector('figcaption p').textContent;
      viewer.showModal();
      document.body.classList.add('photo-open');
    });
  }
  viewer.querySelector('.photo-close').addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', event => {
    if (event.target !== viewer) return;
    const rect = viewer.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) viewer.close();
  });
  viewer.addEventListener('close', () => {
    document.body.classList.remove('photo-open');
    trigger?.focus({ preventScroll: true });
  });
}
