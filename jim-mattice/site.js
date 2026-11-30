document.documentElement.classList.add('js');
const menuButton = document.querySelector('.menubtn');
const menu = document.getElementById('menu');
menuButton.hidden = false;
menuButton.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.textContent = open ? 'Close menu' : 'Menu';
});
for (const form of document.querySelectorAll('form')) {
  form.addEventListener('submit', event => {
    event.preventDefault();
    form.querySelector('[role=status]').textContent = 'Demo complete. Your enquiry stayed in this browser. Call 905-776-2396 to reach the office.';
  });
  form.querySelector('button').disabled = false;
}
const viewer = document.querySelector('dialog');
if (viewer && typeof viewer.showModal === 'function') {
  for (const link of document.querySelectorAll('.zoom')) {
    link.addEventListener('click', event => {
      event.preventDefault();
      const photo = viewer.querySelector('img');
      photo.src = link.href;
      photo.alt = link.querySelector('img').alt;
      viewer.querySelector('p').textContent = photo.alt;
      viewer.showModal();
    });
  }
  viewer.querySelector('.close').addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
}
