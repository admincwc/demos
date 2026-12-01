document.querySelector('form').addEventListener('submit', function (event) {
  event.preventDefault();
  const data = new FormData(this);
  this.querySelector('output').textContent = 'Request preview for ' + data.get('name') + ': ' + data.get('message') + ' (demo only, no message sent).';
});

function openEnquiry() {
  document.getElementById('enquiry').open = true;
}
document.querySelectorAll('a[href="#enquiry"]').forEach(link => link.addEventListener('click', openEnquiry));
if (location.hash === '#enquiry') openEnquiry();
