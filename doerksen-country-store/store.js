for (const image of document.querySelectorAll('.product')) {
  const show = () => { if (image.naturalWidth) image.hidden = false; };
  image.addEventListener('load', show);
  if (image.complete) show();
}
for (const image of document.querySelectorAll('[data-fallback]')) {
  const fallback = () => {
    image.src = image.dataset.fallback;
    image.alt = 'A scoop resting in a sack of poultry grain';
  };
  image.addEventListener('error', fallback, {once:true});
  if (image.complete && !image.naturalWidth) fallback();
}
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

for (const image of document.querySelectorAll('[data-dept-fallback]')) {
  const useLocalPhoto = () => {
    image.src = image.dataset.deptFallback;
    image.alt = '';
  };
  image.addEventListener('error', useLocalPhoto, {once:true});
  if (image.complete && !image.naturalWidth) useLocalPhoto();
}
