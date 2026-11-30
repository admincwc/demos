const gallery = document.querySelector('.service-album');
const track = gallery.querySelector('.album-track');
const controls = gallery.querySelector('.album-controls');
const counter = controls.querySelector('span');
const previous = controls.querySelector('[data-step="-1"]');
const next = controls.querySelector('[data-step="1"]');
const slides = Array.from(track.children);
function updateControls() {
  const left = track.getBoundingClientRect().left;
  const first = slides.findIndex(slide => slide.getBoundingClientRect().right > left + 2);
  const last = slides.filter(slide => slide.getBoundingClientRect().left < left + track.clientWidth - 2).length;
  counter.textContent = (first + 1 === last ? String(last) : (first + 1) + '–' + last) + ' of ' + slides.length;
  previous.disabled = track.scrollLeft < 2;
  next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
}
controls.hidden = false;
controls.addEventListener('click', event => {
  const step = Number(event.target.closest('button')?.dataset.step);
  if (!step) return;
  const distance = slides[1].offsetLeft - slides[0].offsetLeft;
  track.scrollBy({left: step * distance, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
});
track.addEventListener('scroll', updateControls, {passive: true});
new ResizeObserver(updateControls).observe(track);
updateControls();
