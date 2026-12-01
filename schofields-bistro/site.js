document.querySelectorAll('form').forEach(form => form.addEventListener('submit', event => {
  event.preventDefault();
  form.querySelector('[role=status]').textContent = 'Preview complete. To send your inquiry, email schofieldsb@gmail.com.';
}));
function openMenuSection() {
  const section = document.getElementById(location.hash.slice(1));
  if (section instanceof HTMLDetailsElement) section.open = true;
}
window.addEventListener('hashchange', openMenuSection);
openMenuSection();
