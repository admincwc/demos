'use strict';
const toggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('#main-nav');
const submenu = menu.querySelector('details');
const breakpoint = window.matchMedia('(max-width: 870px)');
function closeMenu() {
  menu.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-label', 'Open navigation');
  submenu.open = false;
}
toggle.addEventListener('click', () => {
  const open = !menu.classList.contains('open');
  closeMenu();
  if (open) {
    menu.classList.add('open');
    toggle.setAttribute('aria-expanded','true');
    toggle.setAttribute('aria-label','Close navigation');
  }
});
breakpoint.addEventListener('change',closeMenu);
document.addEventListener('click', event => {
  if (!submenu.contains(event.target)) submenu.open = false;
  if (!event.target.closest('.mast')) closeMenu();
});
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  if (submenu.open) {
    submenu.open = false;
    submenu.querySelector('summary').focus();
  } else if (menu.classList.contains('open')) {
    closeMenu();
    toggle.focus();
  }
});
document.documentElement.classList.add('has-js');

const form = document.querySelector('#project-form');
if (form) {
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    form.querySelector('.form-status').textContent = 'Demo complete. Your enquiry stayed in this browser. Call 519-688-7771 or email convertaboat@yahoo.ca to reach the shop.';
  });
  form.querySelector('fieldset').disabled = false;
}
const more = document.querySelector('.more');
if (more) {
  const cards=[...document.querySelectorAll('.gallery-grid figure')];
  const count=document.querySelector('.photo-count');
  let limit=12;
  const update=()=>{
    cards.forEach((card,index)=>card.hidden=index>=limit);
    count.textContent='Showing '+Math.min(limit,cards.length)+' of '+cards.length+' photos';
    more.hidden=limit>=cards.length;
  };
  update();
  more.addEventListener('click',()=>{
    const firstNew=cards[limit];
    limit+=12;
    update();
    if (firstNew) firstNew.querySelector('a').focus({preventScroll:true});
  });
}
const viewer=document.querySelector('.viewer');
if (viewer && typeof viewer.showModal==='function') {
  const photo=viewer.querySelector('img');
  const caption=viewer.querySelector('figcaption');
  let items=[],index=0,trigger;
  const display=()=>{
    const current=items[index];
    photo.src=current.href;
    photo.alt=current.querySelector('img').alt;
    caption.textContent=current.dataset.caption;
    viewer.querySelector('.viewer-count').textContent=(index+1)+' / '+items.length;
  };
  const move=delta=>{index=(index+items.length+delta)%items.length;display()};
  document.querySelectorAll('[data-photo]').forEach(anchor=>anchor.addEventListener('click',event=>{
    if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey) return;
    event.preventDefault();
    trigger=anchor;
    const scope=anchor.closest('.gallery-grid,.photo-strip,.case-grid')||document;
    items=[...scope.querySelectorAll('[data-photo]')];
    index=items.indexOf(anchor);
    display(); viewer.showModal();
    document.body.classList.add('viewing');
    viewer.querySelector('.viewer-close').focus();
  }));
  viewer.querySelector('.viewer-close').addEventListener('click',()=>viewer.close());
  viewer.addEventListener('close',()=>{
    document.body.classList.remove('viewing'); trigger?.focus({preventScroll:true});
  });
  viewer.addEventListener('click',e=>{if(e.target===viewer)viewer.close()});
  viewer.querySelectorAll('[data-dir]').forEach(button=>button.addEventListener('click',()=>move(Number(button.dataset.dir))));
  viewer.addEventListener('keydown',event=>{
    if(event.key==='ArrowRight') move(1);
    if(event.key==='ArrowLeft') move(-1);
  });
}
