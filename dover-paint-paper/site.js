document.querySelectorAll('form').forEach(form => {
  form.addEventListener('submit', event => {
    event.preventDefault();
    form.querySelector('output').textContent = 'Your preview is complete. Call 519-583-3411 or email doverpaint@nor-del.com to discuss your project.';
  });
});
