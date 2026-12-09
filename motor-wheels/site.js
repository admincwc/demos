const menu = document.querySelector('.menu');
menu.addEventListener('click', () => {
  menu.setAttribute('aria-expanded', String(menu.getAttribute('aria-expanded') !== 'true'));
});
document.querySelectorAll('form').forEach(form => {
  form.addEventListener('submit', event => {
    event.preventDefault();
    form.querySelector('[role=status]').textContent = 'This is a demo. Please call or email Motor-Wheels to send your enquiry.';
  });
});

(() => {
  if (!window.HTMLDialogElement || !HTMLDialogElement.prototype.showModal) return;
  const mast = document.querySelector('header .mast');
  const nav = mast.querySelector('nav');
  mast.querySelector('.menu').hidden=true;
  const open = document.createElement('button');
  open.className = 'nav-toggle';
  open.type = 'button';
  open.setAttribute('aria-label', 'Open navigation');
  open.setAttribute('aria-controls', 'motor-menu');
  open.setAttribute('aria-expanded', 'false');
  open.innerHTML = '<i></i><i></i><i></i>';
  const drawer = document.createElement('dialog');
  drawer.id = 'motor-menu';
  drawer.setAttribute('aria-label', 'Main menu');
  drawer.innerHTML = '<button type="button" class="menu-close" aria-label="Close navigation">×</button>';
  const links=nav.cloneNode(true);links.removeAttribute('id');drawer.append(links);
  document.body.append(drawer);
  mast.append(open);
  const style = document.createElement('style');
  style.textContent = `
    .mast nav a[aria-current="page"]{color:var(--red)}
    .nav-toggle{display:none}
    #motor-menu{inset:0 0 0 auto;margin:0;width:min(100%,520px);height:100%;max-width:100%;max-height:none;border:0;padding:18px 24px;background:white;color:var(--ink);overscroll-behavior:contain}
    #motor-menu::backdrop{background:#10101499}
    #motor-menu nav{display:block;border:0;width:100%}
    #motor-menu nav a{display:block;padding:16px 5px;border:0;border-bottom:1px solid #514e50;color:var(--ink)}
    #motor-menu nav a[aria-current="page"]{color:var(--red);font-weight:800;text-decoration:underline;text-underline-offset:5px}
    #motor-menu .call{display:inline-block;margin-top:18px;padding:13px 18px;border:0;background:var(--paper);color:var(--ink)}
    .menu-close{display:block;margin:0 0 6px auto;width:44px;height:44px;padding:0;background:none;border:0;color:white;font:30px Arial;cursor:pointer}
    .nav-toggle:focus-visible,#motor-menu :focus-visible{outline:2px solid currentColor;outline-offset:2px}
    html:has(#motor-menu[open]){overflow:hidden}
    @media(max-width:1024px){
      .mast{display:grid;grid-template-columns:44px minmax(0,1fr) 44px;gap:4px;min-height:72px;padding:10px 0}
      .mast .brand{grid-column:2;grid-row:1;justify-self:center;justify-content:center;width:215px;max-width:100%;margin:0}
      .mast .brand img{width:100%;height:auto}.mast .brand span{font-size:26px}.mast .brand small{font-size:10px}
      .mast>nav,.mast>.call{display:none}
      .nav-toggle{grid-column:3;display:grid;place-content:center;gap:4px;width:44px;height:44px;padding:0;border:0;background:none;color:var(--red);cursor:pointer}
      .nav-toggle i{display:block;width:19px;height:2px;background:currentColor}
    }`;
  style.textContent+='.mast .menu[hidden]{display:none}#motor-menu nav a{text-decoration:none;border-bottom-color:var(--line)}#motor-menu nav a[aria-current]{text-decoration:underline}';
  style.textContent += "@media(max-width:1024px){header{background:#191717;border-bottom-color:var(--red)}.mast .brand{background:transparent}.mast .nav-toggle{color:#ff756b}#motor-menu{background:#191717;color:#e4dfdf;border-top:4px solid var(--red)}#motor-menu nav a{color:#dfdada;border-bottom-color:#413939}#motor-menu nav a[aria-current=\"page\"]{color:#ff756b;text-decoration-color:#ff756b}#motor-menu .menu-close{color:#ff756b}}";
  document.head.append(style);
  open.onclick = () => { drawer.showModal(); open.setAttribute('aria-expanded', 'true'); };
  drawer.querySelector('button').onclick = () => drawer.close();
  drawer.addEventListener('close', () => { open.setAttribute('aria-expanded', 'false'); if (open.offsetWidth) open.focus(); });
  matchMedia('(max-width:1024px)').addEventListener('change', e => { if (!e.matches && drawer.open) drawer.close(); });
})();


