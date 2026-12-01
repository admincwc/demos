document.querySelectorAll('form').forEach(form => {
  form.addEventListener('submit', event => {
    event.preventDefault();
    form.querySelector('[role=status]').textContent = 'Demo form only. To reach the shop, call 519-671-9771.';
  });
});

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.remove('awaiting-entry');
      entry.target.classList.add('entering');
      observer.unobserve(entry.target);
    }
  });
  for (const element of document.querySelectorAll('[data-enter]')) {
    element.classList.add('awaiting-entry');
    observer.observe(element);
  }
}

const viewer = document.querySelector('#gallery-viewer');
if (viewer && typeof viewer.showModal === 'function') {
  const links = Array.from(document.querySelectorAll('#gallery .photos a'));
  const photo = viewer.querySelector('img');
  let current = 0;
  let opener;

  function showPhoto(index) {
    current = (index + links.length) % links.length;
    const link = links[current];
    photo.src = link.href;
    photo.alt = link.querySelector('img').alt;
    viewer.querySelector('[aria-live]').textContent = (current + 1) + ' / ' + links.length + ' · ' + photo.alt;
  }

  links.forEach((link, index) => link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    opener = link;
    showPhoto(index);
    viewer.showModal();
  }));
  viewer.querySelector('[data-action="close"]').onclick = () => viewer.close();
  viewer.querySelector('[data-action="previous"]').onclick = () => showPhoto(current - 1);
  viewer.querySelector('[data-action="next"]').onclick = () => showPhoto(current + 1);
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') showPhoto(current - 1);
    if (event.key === 'ArrowRight') showPhoto(current + 1);
  });
  viewer.addEventListener('close', () => opener?.focus());
}
