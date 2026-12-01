for (const form of document.querySelectorAll('form')) {
  form.addEventListener('submit', event => {
    event.preventDefault();
    form.querySelector('output').textContent = 'Your enquiry is ready to review. This demo does not send messages. Call (519) 909-9089 or use the email link to contact Richard.';
  });
}
