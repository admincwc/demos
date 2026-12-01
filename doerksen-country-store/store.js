for (const image of document.querySelectorAll('.source-logo, .product')) {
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
const dropdown = document.querySelector('details');
document.addEventListener('click', event => {
  if (!dropdown.contains(event.target)) dropdown.open = false;
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && dropdown.open) {
    dropdown.open = false;
    dropdown.querySelector('summary').focus();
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
