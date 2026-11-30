const menu = document.querySelector('.menu');
menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') === 'true';
  menu.setAttribute('aria-expanded', String(!open));
});
document.querySelector('form').addEventListener('submit', event => {
  event.preventDefault();
  event.currentTarget.querySelector('.status').textContent = 'Demo complete. No enquiry was sent. To reach the shop, call 226-549-5852.';
});

document.querySelector('button[type=submit]').disabled = false;
