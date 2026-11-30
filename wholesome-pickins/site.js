const toggle = document.querySelector('.toggle');
const nav = document.querySelector('#nav');
function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
}
toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    toggle.focus();
  }
});
document.querySelectorAll('form').forEach(form => {
  form.addEventListener('submit', event => {
    event.preventDefault();
    form.querySelector('.response').textContent = 'Your demo inquiry is complete. To reach the market, call 519-582-1114.';
  });
});

const orders = document.querySelector('.order-menu');
document.addEventListener('click', event => {
  if (!orders.contains(event.target)) orders.open = false;
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && orders.open) {
    event.stopImmediatePropagation();
    orders.open = false;
    orders.querySelector('summary').focus();
  }
}, true);
