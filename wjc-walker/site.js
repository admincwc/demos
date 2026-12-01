for (const form of document.querySelectorAll('form')) {
  form.addEventListener('submit', event => {
    event.preventDefault();
    form.querySelector('.status').textContent = 'This demo does not send enquiries. Call 519-426-4311 to speak with the shop.';
  });
}
