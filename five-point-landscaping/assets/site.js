document.documentElement.classList.add('js');

const menuButton = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');
function closeMenu() {
  mainNav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}
menuButton.addEventListener('click', () => {
  const open = mainNav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && mainNav.classList.contains('open')) {
    closeMenu();
    menuButton.focus();
  }
});
mainNav.addEventListener('click', closeMenu);
window.matchMedia('(min-width: 781px)').addEventListener('change', closeMenu);

for (const form of document.querySelectorAll('[data-demo]')) {
  form.querySelector('button[type="submit"]').disabled = false;
  form.addEventListener('submit', event => {
    event.preventDefault();
    form.querySelector('.status').textContent = 'Demo complete. Your request stayed in this browser. No message was sent.';
  });
  form.addEventListener('input', () => { form.querySelector('.status').textContent = ''; });
}

if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal-in');
        observer.unobserve(entry.target);
      }
    }
  }, { threshold: 0.15 });
  document.querySelectorAll('.archive-figure, .story-copy, .community').forEach(element => observer.observe(element));
}
