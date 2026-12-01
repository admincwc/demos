document.querySelector('form').addEventListener('submit', function (event) {
  event.preventDefault();
  const data = new FormData(this);
  this.querySelector('output').textContent = 'Request preview for ' + data.get('name') + ': ' + data.get('message') + ' (demo only, no message sent).';
});
