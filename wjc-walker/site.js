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

// Keep the standard links available when the compact menu is unavailable.
(() => {
  if (!window.HTMLDialogElement || !HTMLDialogElement.prototype.showModal) return;
  const mast = document.querySelector('header .mast');
  const nav = mast.querySelector('nav');
  const open = document.createElement('button');
  open.className = 'nav-toggle';
  open.type = 'button';
  open.setAttribute('aria-label', 'Open navigation');
  open.setAttribute('aria-controls', 'walker-menu');
  open.setAttribute('aria-expanded', 'false');
  open.innerHTML = '<i></i><i></i><i></i>';
  const drawer = document.createElement('dialog');
  drawer.id = 'walker-menu';
  drawer.setAttribute('aria-label', 'Main menu');
  drawer.innerHTML = '<button type="button" class="menu-close" aria-label="Close navigation">×</button>';
  drawer.append(nav.cloneNode(true), mast.querySelector('.call').cloneNode(true));
  document.body.append(drawer);
  mast.append(open);
  const style = document.createElement('style');
  style.textContent = `
    .mast nav a[aria-current="page"]{color:var(--red)}
    .nav-toggle{display:none}
    #walker-menu{inset:0 0 0 auto;margin:0;width:min(100%,520px);height:100%;max-width:100%;max-height:none;border:0;padding:18px 24px;background:#252326;color:white;overscroll-behavior:contain}
    #walker-menu::backdrop{background:#10101499}
    #walker-menu nav{display:block;border:0;width:100%}
    #walker-menu nav a{display:block;padding:16px 5px;border:0;border-bottom:1px solid #514e50;color:white}
    #walker-menu nav a[aria-current="page"]{color:#ff96a7;font-weight:800}
    #walker-menu .call{display:inline-block;margin-top:18px;padding:13px 18px;border:0;background:var(--red);color:white}
    .menu-close{display:block;margin:0 0 6px auto;width:44px;height:44px;padding:0;background:none;border:0;color:white;font:30px Arial;cursor:pointer}
    .nav-toggle:focus-visible,#walker-menu :focus-visible{outline:2px solid currentColor;outline-offset:2px}
    html:has(#walker-menu[open]){overflow:hidden}
    @media(max-width:1024px){
      .mast{display:grid;grid-template-columns:44px minmax(0,1fr) 44px;gap:4px;min-height:80px;padding:10px 0}
      .mast .identity{grid-column:2;justify-self:center;margin:0;gap:8px}
      .mast .identity img{width:56px}.mast .identity span{font-size:26px}.mast .identity small{font-size:10px}
      .mast>nav,.mast>.call{display:none}
      .nav-toggle{grid-column:3;display:grid;place-content:center;gap:4px;width:44px;height:44px;padding:0;border:0;background:none;color:var(--red);cursor:pointer}
      .nav-toggle i{display:block;width:19px;height:2px;background:currentColor}
    }`;
  document.head.append(style);
  open.onclick = () => { drawer.showModal(); open.setAttribute('aria-expanded', 'true'); };
  drawer.querySelector('button').onclick = () => drawer.close();
  drawer.addEventListener('close', () => { open.setAttribute('aria-expanded', 'false'); if (open.offsetWidth) open.focus(); });
  matchMedia('(max-width:1024px)').addEventListener('change', e => { if (!e.matches && drawer.open) drawer.close(); });
})();
