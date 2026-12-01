const form = document.querySelector('form');
form.addEventListener('submit', event => {
  event.preventDefault();
  form.querySelector('[role="status"]').textContent = 'Demo complete. Your request stayed in this browser. Call Nadia to arrange service.';
});
form.querySelector('button').disabled = false;
