const menu = document.querySelector('.menubtn');
menu.addEventListener('click', () => {
  const opened = menu.getAttribute('aria-expanded') === 'true';
  menu.setAttribute('aria-expanded', String(!opened));
});
document.querySelectorAll('form').forEach(form => {
  form.querySelector('button').disabled = false;
  form.addEventListener('submit', event => {
    event.preventDefault();
    form.querySelector('[role="status"]').textContent = 'Demo complete. Your message has stayed in this browser. Call or email Clare-Mar for a reply.';
  });
});
