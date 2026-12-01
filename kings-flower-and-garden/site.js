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
