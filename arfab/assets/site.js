'use strict';
document.documentElement.classList.add('js');
const nav = document.getElementById('site-nav');
const menu = document.querySelector('.menu');
function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
}
menu.hidden = false;
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});
matchMedia('(min-width: 801px)').addEventListener('change', event => {
  if (event.matches) setMenu(false);
});
for (const form of document.querySelectorAll('[data-demo]')) {
  form.addEventListener('submit', event => {
    event.preventDefault();
    form.querySelector('.status').textContent = 'Demo complete. Your project details were checked in this browser. No message was sent.';
  });
  form.addEventListener('input', () => {
    form.querySelector('.status').textContent = '';
  });
  form.querySelector('button[type="submit"]').disabled = false;
}
const viewer = document.querySelector('.viewer');
if (viewer && typeof viewer.showModal === 'function') {
  const picture = viewer.querySelector('.viewer-image');
  const caption = viewer.querySelector('.viewer-caption');
  let opener;
  for (const link of document.querySelectorAll('[data-photo]')) {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = link;
      picture.src = link.href;
      picture.alt = link.querySelector('img').alt;
      caption.textContent = link.closest('figure').querySelector('figcaption').textContent;
      viewer.showModal();
    });
  }
  viewer.querySelector('.viewer-close').addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', event => {
    if (event.target === viewer) {
      const bounds = viewer.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) viewer.close();
    }
  });
  viewer.addEventListener('close', () => { if (opener) opener.focus(); });
}
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('arrived');
        observer.unobserve(entry.target);
      }
    }
  }, {threshold:0.12});
  for (const el of document.querySelectorAll('.sectionhead, .shop-copy')) observer.observe(el);
}
