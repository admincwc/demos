const header = document.querySelector('.header');
const menuButton = header.querySelector('.menu-toggle');
const menu = header.querySelector('nav');
function setMenu(open) {
  menu.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.querySelector('span').textContent = open ? 'Close' : 'Menu';
}
const compactNav = matchMedia('(max-width:740px)');
function syncNavigation() {
  menuButton.hidden = !compactNav.matches;
  setMenu(false);
}
header.classList.add('js-nav');
syncNavigation();
compactNav.addEventListener('change', syncNavigation);
menuButton.addEventListener('click', () => setMenu(menuButton.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menuButton.focus();
  }
});
document.addEventListener('click', event => {
  if (!header.contains(event.target)) setMenu(false);
});
const filters = document.querySelector('.filters');
if (filters) {
  filters.hidden = false;
  const buttons = filters.querySelectorAll('button');
  const photos = document.querySelectorAll('.archive-item');
  filters.addEventListener('click', event => {
    const clicked = event.target.closest('button');
    if (!clicked) return;
    for (const button of buttons) button.setAttribute('aria-pressed',String(button === clicked));
    let count = 0;
    for (const photo of photos) {
      photo.hidden = clicked.dataset.filter !== 'All' && photo.dataset.category !== clicked.dataset.filter;
      if (!photo.hidden) count++;
    }
    document.querySelector('[data-gallery-status]').textContent = count + ' photographs shown.';
  });
}
// Text fields can match :focus-visible even when clicked. Keep their normal
// border for pointer input and restore the keyboard cue as soon as Tab is used.
if (document.querySelector('.form')) {
  const root = document.documentElement;
  document.addEventListener('pointerdown', () => root.setAttribute('data-pointer-focus', ''), true);
  document.addEventListener('keydown', event => {
    if (event.key === 'Tab') root.removeAttribute('data-pointer-focus');
  }, true);
}
for (const form of document.querySelectorAll('.form')) {
  const submit = form.querySelector('button[type=submit]');
  const response = form.querySelector('.response');
  const arrival = form.elements.namedItem('arrival');
  const departure = form.elements.namedItem('departure');
  function validateDates() {
    departure.setCustomValidity(arrival.value && departure.value && arrival.value >= departure.value ? 'Departure must be after arrival.' : '');
  }
  submit.disabled = false;
  form.addEventListener('input', () => {
    response.textContent = '';
    validateDates();
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    validateDates();
    if (!form.reportValidity()) return;
    response.textContent = 'Your demo enquiry is complete. No message was sent or room reserved. Call 519-753-8424 to book with the inn.';
    response.focus();
  });
}
