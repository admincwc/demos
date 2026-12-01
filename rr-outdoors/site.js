for (const form of document.querySelectorAll('[data-demo]')) {
  form.addEventListener('submit', event => {
    event.preventDefault();
    form.querySelector('output').textContent = form.dataset.demo;
  });
}
