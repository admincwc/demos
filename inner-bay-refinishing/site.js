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
