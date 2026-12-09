document.querySelectorAll('form').forEach(form => form.addEventListener('submit', event => {
  event.preventDefault();
  form.querySelector('[role=status]').textContent = 'Preview complete. To send your inquiry, email schofieldsb@gmail.com.';
}));
function openMenuSection() {
  const section = document.getElementById(location.hash.slice(1));
  if (section instanceof HTMLDetailsElement) section.open = true;
}
window.addEventListener('hashchange', openMenuSection);
openMenuSection();

(()=>{
if(!window.HTMLDialogElement||!HTMLDialogElement.prototype.showModal)return;
const row=document.querySelector('header .bar'),d=document.createElement('dialog'),b=document.createElement('button');d.id='bistro-menu';d.setAttribute('aria-label','Bistro navigation');d.innerHTML='<button type="button" class="close-nav" aria-label="Close menu">×</button><nav aria-label="Bistro pages"></nav>';const n=d.querySelector('nav');const home=document.createElement('a');home.href='index.html';home.textContent='Home';n.append(home);for(const a of row.querySelectorAll('nav a'))n.append(a.cloneNode(true));d.append(row.querySelector('.btn').cloneNode(true));b.type='button';b.className='bistro-toggle';b.setAttribute('aria-label','Open menu');b.setAttribute('aria-expanded','false');b.setAttribute('aria-controls',d.id);b.innerHTML='<i></i><i></i><i></i>';row.append(b);row.classList.add('compact-bistro');document.body.append(d);
function mark(){const id=document.querySelector('#story'),box=id?.getBoundingClientRect(),file=document.body.dataset.previewPage||location.pathname.split('/').pop()||'index.html',active=box&&box.top<innerHeight*.55&&box.bottom>innerHeight*.45?'index.html#story':file;for(const a of n.querySelectorAll('a')){if(a.getAttribute('href')===active)a.setAttribute('aria-current',active.includes('#')?'location':'page');else a.removeAttribute('aria-current')}}
b.onclick=()=>{mark();d.showModal();b.setAttribute('aria-expanded','true')};d.querySelector('button').onclick=()=>d.close();n.onclick=e=>{if(e.target.closest('a'))d.close()};d.onclose=()=>{b.setAttribute('aria-expanded','false');if(b.offsetWidth)b.focus()};matchMedia('(max-width:1024px)').addEventListener('change',e=>{if(!e.matches&&d.open)d.close()})
})();
