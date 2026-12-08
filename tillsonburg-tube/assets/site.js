const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.navwrap');
function closeMenu() {
  menu.setAttribute('aria-expanded','false');
  navigation.classList.remove('open');
}
menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded', String(open));
  navigation.classList.toggle('open', open);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menu.focus();
  }
});
navigation.addEventListener('click', closeMenu);
matchMedia('(min-width:721px)').addEventListener('change', closeMenu);

const heroSlides = [...document.querySelectorAll('.hero-slides img')];
if (heroSlides.length > 1) {
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let currentIndex = 0;
  let rotationTimer;

  function advancePhoto() {
    const nextIndex = (currentIndex + 1) % heroSlides.length;
    heroSlides.forEach((slide, index) => {
      slide.classList.toggle('is-previous', index === currentIndex);
      slide.classList.toggle('is-current', index === nextIndex);
    });
    currentIndex = nextIndex;
  }

  function syncRotation() {
    clearInterval(rotationTimer);
    if (!document.hidden && !reducedMotion.matches) {
      rotationTimer = setInterval(advancePhoto, 5000);
    }
  }

  Promise.all(heroSlides.map(slide => slide.decode())).then(() => {
    document.addEventListener('visibilitychange', syncRotation);
    reducedMotion.addEventListener('change', syncRotation);
    syncRotation();
  }).catch(() => {
    // Keep the cover photo if a slideshow image cannot be decoded.
  });
}

const gallery = [...document.querySelectorAll('.gallery-item')];
const viewer = document.querySelector('.viewer');
if (viewer && gallery.length) {
  const image = viewer.querySelector('img');
  const caption = viewer.querySelector('figcaption');
  const position = viewer.querySelector('.position');
  let current = 0;
  function show(index) {
    current = (index + gallery.length) % gallery.length;
    const item = gallery[current];
    image.src = item.href;
    image.alt = item.querySelector('img').alt;
    caption.textContent = item.querySelector('.caption').textContent;
    position.textContent = (current + 1) + ' / ' + gallery.length;
  }
  gallery.forEach((item, index) => item.addEventListener('click', event => {
    if (typeof viewer.showModal !== 'function') return;
    event.preventDefault();
    show(index);
    viewer.showModal();
  }));
  viewer.querySelector('.viewer-close').addEventListener('click', () => viewer.close());
  viewer.querySelector('.prev').addEventListener('click', () => show(current - 1));
  viewer.querySelector('.next').addEventListener('click', () => show(current + 1));
  viewer.addEventListener('click', event => {
    if (event.target === viewer && !event.target.closest('figure,button')) {
      const rect = viewer.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) viewer.close();
    }
  });
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      show(current + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  });
}
document.querySelectorAll('.enquiry').forEach(form => {
  const submit = form.querySelector('button[type=submit]');
  const feedback = form.querySelector('.feedback');
  submit.disabled = false;
  form.addEventListener('submit', event => {
    event.preventDefault();
    feedback.textContent = 'Demo form complete. To reach Tillsonburg Tube, use the phone number or email shown here.';
  });
  form.addEventListener('input', () => { feedback.textContent = ''; });
});
