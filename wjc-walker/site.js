for (const form of document.querySelectorAll('form')) {
  form.addEventListener('submit', event => {
    event.preventDefault();
    form.querySelector('.status').textContent = 'This demo does not send enquiries. Call 519-426-4311 to speak with the shop.';
  });
}

const viewer = document.querySelector('dialog');
if (viewer && typeof viewer.showModal === 'function') {
  const image = viewer.querySelector('.viewer-image');
  const caption = viewer.querySelector('#photo-caption');
  for (const link of document.querySelectorAll('.enlarge')) {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      image.src = link.href;
      image.alt = link.querySelector('img').alt;
      caption.textContent = image.alt;
      viewer.showModal();
    });
  }
  viewer.querySelector('.close-view').addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
}
