const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#primary-nav');
const smallScreen = window.matchMedia('(max-width: 830px)');

function setMenu(open) {
  navigation.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', String(open));
}

menuButton.hidden = false;
document.documentElement.classList.add('has-js');
menuButton.addEventListener('click', () => {
  setMenu(menuButton.getAttribute('aria-expanded') === 'false');
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menuButton.focus();
  }
});
smallScreen.addEventListener('change', () => setMenu(false));

for (const form of document.querySelectorAll('[data-demo-form]')) {
  const status = form.querySelector('.status');
  form.addEventListener('submit', event => {
    event.preventDefault();
    status.textContent = 'Demo complete. Your enquiry stayed in this browser. For service, call (519) 582-4266.';
    status.focus();
  });
  form.addEventListener('input', () => { status.textContent = ''; });
  form.querySelector('button[type="submit"]').disabled = false;
}
