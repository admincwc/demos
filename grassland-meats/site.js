document.querySelectorAll('[data-product]').forEach(link => {
  link.addEventListener('click', () => {
    document.querySelector('#product').value = link.dataset.product;
  });
});
document.querySelector('form').addEventListener('submit', event => {
  event.preventDefault();
  event.currentTarget.querySelector('[role="status"]').textContent = 'This is a demo form. Please call (519) 842-2597 to reach Grassland Meats.';
});
