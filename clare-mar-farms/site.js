const menu = document.querySelector('.menubtn');
menu.addEventListener('click', () => {
  const opened = menu.getAttribute('aria-expanded') === 'true';
  menu.setAttribute('aria-expanded', String(!opened));
});
document.querySelectorAll('form').forEach(form => {
  form.querySelector('button').disabled = false;
  form.addEventListener('submit', event => {
    event.preventDefault();
    form.querySelector('[role="status"]').textContent = 'Demo complete. Your message has stayed in this browser. Call or email Clare-Mar for a reply.';
  });
});

(() => {
  if (!window.HTMLDialogElement || !HTMLDialogElement.prototype.showModal) return;
  const mast = document.querySelector('header .nav');
  const nav = mast.querySelector('nav');
  mast.querySelector('.menubtn').hidden=true;
  const open = document.createElement('button');
  open.className = 'nav-toggle';
  open.type = 'button';
  open.setAttribute('aria-label', 'Open navigation');
  open.setAttribute('aria-controls', 'farm-menu');
  open.setAttribute('aria-expanded', 'false');
  open.innerHTML = '<i></i><i></i><i></i>';
  const drawer = document.createElement('dialog');
  drawer.id = 'farm-menu';
  drawer.setAttribute('aria-label', 'Main menu');
  drawer.innerHTML = '<button type="button" class="menu-close" aria-label="Close navigation">×</button>';
  const links=nav.cloneNode(true); links.removeAttribute('id'); drawer.append(links);
  document.body.append(drawer);
  mast.append(open);
  const style = document.createElement('style');
  style.textContent = `
    .nav nav a[aria-current="page"]{color:var(--brand)}
    .nav-toggle{display:none}
    #farm-menu{inset:0 0 0 auto;margin:0;width:min(100%,520px);height:100%;max-width:100%;max-height:none;border:0;padding:18px 24px;background:var(--dark);color:white;overscroll-behavior:contain}
    #farm-menu::backdrop{background:#10101499}
    #farm-menu nav{display:block;border:0;width:100%}
    #farm-menu nav a{display:block;padding:16px 5px;border:0;border-bottom:1px solid #514e50;color:white}
    #farm-menu nav a[aria-current="page"]{color:var(--accent);font-weight:800;text-decoration:underline;text-underline-offset:5px}
    #farm-menu .call{display:inline-block;margin-top:18px;padding:13px 18px;border:0;background:var(--paper);color:var(--brand)}
    .menu-close{display:block;margin:0 0 6px auto;width:44px;height:44px;padding:0;background:none;border:0;color:white;font:30px Arial;cursor:pointer}
    .nav-toggle:focus-visible,#farm-menu :focus-visible{outline:2px solid currentColor;outline-offset:2px}
    html:has(#farm-menu[open]){overflow:hidden}
    @media(max-width:1024px){
      .nav{display:grid;grid-template-columns:44px minmax(0,1fr) 44px;gap:4px;min-height:80px;padding:10px 0}
      .nav>a{grid-column:2;grid-row:1;justify-self:center;justify-content:center;width:155px;max-width:100%;margin:0}.nav>.nav-toggle{grid-row:1}
      .nav>a img{display:block;width:100%;height:auto}.nav .brand span{font-size:26px}.nav .brand small{font-size:10px}
      .nav>nav,.nav>.call{display:none}
      .nav-toggle{grid-column:3;display:grid;place-content:center;gap:4px;width:44px;height:44px;padding:0;border:0;background:none;color:var(--brand);cursor:pointer}
      .nav-toggle i{display:block;width:19px;height:2px;background:currentColor}
    }`;
  style.textContent += '.nav .menubtn[hidden]{display:none}#farm-menu .button{display:inline-flex;background:var(--brand);color:white;padding:12px 24px;margin-top:18px;border:1px solid #ffffff55}.nav .logo{object-position:center}';
  document.head.append(style);
  open.onclick = () => { drawer.showModal(); open.setAttribute('aria-expanded', 'true'); };
  drawer.querySelector('button').onclick = () => drawer.close();
  drawer.addEventListener('close', () => { open.setAttribute('aria-expanded', 'false'); if (open.offsetWidth) open.focus(); });
  matchMedia('(max-width:1024px)').addEventListener('change', e => { if (!e.matches && drawer.open) drawer.close(); });
})();
