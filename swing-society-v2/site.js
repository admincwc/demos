const menu = document.querySelector('.menu');
const navigation = document.getElementById('navigation');
function toggleMenu(open) {
  navigation.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}
menu.addEventListener('click', () => toggleMenu(menu.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation.classList.contains('open')) {
    toggleMenu(false);
    menu.focus();
  }
});
document.querySelector('form').addEventListener('submit', event => {
  event.preventDefault();
  const status = event.currentTarget.querySelector('[role="status"]');
  status.textContent = 'Demo form complete. Your message has stayed in this browser. To reach Swing Society, use the email link alongside the form.';
});
