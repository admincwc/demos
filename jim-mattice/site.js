document.documentElement.classList.add('js');
const menuButton = document.querySelector('.menubtn');
const menu = document.getElementById('menu');
menuButton.hidden = false;
menuButton.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.textContent = open ? 'Close menu' : 'Menu';
});
for (const form of document.querySelectorAll('form')) {
  form.addEventListener('submit', event => {
    event.preventDefault();
    form.querySelector('[role=status]').textContent = 'Demo complete. Your enquiry stayed in this browser. Call 905-776-2396 to reach the office.';
  });
  form.querySelector('button').disabled = false;
}
const viewer = document.querySelector('dialog');
if (viewer && typeof viewer.showModal === 'function') {
  for (const link of document.querySelectorAll('.zoom')) {
    link.addEventListener('click', event => {
      event.preventDefault();
      const photo = viewer.querySelector('img');
      photo.src = link.href;
      photo.alt = link.querySelector('img').alt;
      viewer.querySelector('p').textContent = photo.alt;
      viewer.showModal();
    });
  }
  viewer.querySelector('.close').addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
}

(()=>{let row=document.querySelector('.mast'),b=document.createElement('button'),d=document.createElement('dialog');b.className='jm-toggle';b.setAttribute('aria-label','Open menu');b.setAttribute('aria-controls','jm-menu');b.setAttribute('aria-expanded','false');b.innerHTML='<i></i><i></i><i></i>';row.append(b);d.id='jm-menu';d.setAttribute('aria-label','Site menu');d.innerHTML='<button aria-label="Close menu">×</button><nav></nav>';for(const orig of row.querySelectorAll('#menu a')){let a=orig.cloneNode(true);if(a.textContent.trim()==='Contact'){a.textContent='Contact Us';a.className='button';a.href=document.querySelector('#enquiry')?'#enquiry':'contact.html#enquiry'}d.querySelector('nav').append(a)}document.body.append(d);b.onclick=()=>{d.showModal();b.setAttribute('aria-expanded','true')};d.querySelector('button').onclick=()=>d.close();d.querySelector('nav').onclick=()=>d.close();d.onclose=()=>b.setAttribute('aria-expanded','false');matchMedia('(max-width:1180px)').onchange=e=>{if(!e.matches&&d.open)d.close()}})();
