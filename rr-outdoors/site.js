for (const form of document.querySelectorAll('[data-demo]')) {
  form.addEventListener('submit', event => {
    event.preventDefault();
    form.querySelector('output').textContent = form.dataset.demo;
  });
}

(()=>{
if(!window.HTMLDialogElement||!HTMLDialogElement.prototype.showModal)return;
const row=document.querySelector('header .nav'),d=document.createElement('dialog'),b=document.createElement('button');d.id='rr-menu';d.setAttribute('aria-label','Main menu');d.innerHTML='<button type="button" class="rr-close" aria-label="Close menu">×</button>';const n=row.querySelector('nav').cloneNode(true),cta=n.querySelector('a[href="#contact"]');cta.remove();cta.className='button rr-contact';cta.textContent='Contact Us';const f=document.querySelector('#contact form');cta.href='#rr-enquiry-form';f.id='rr-enquiry-form';f.tabIndex=-1;
const phone=row.querySelector('.call').cloneNode(true);d.append(n,cta,phone);b.type='button';b.className='rr-toggle';b.setAttribute('aria-controls',d.id);b.setAttribute('aria-label','Open menu');b.setAttribute('aria-expanded','false');b.innerHTML='<i></i><i></i><i></i>';row.append(b);row.classList.add('rr-compact');document.body.append(d);
function mark(){for(const a of n.querySelectorAll('a')){const box=document.querySelector(a.getAttribute('href')).getBoundingClientRect();if(box.top<=innerHeight*.55&&box.bottom>=innerHeight*.45)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')}}
b.onclick=()=>{mark();d.showModal();b.setAttribute('aria-expanded','true')};d.querySelector('button').onclick=()=>d.close();d.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;e.preventDefault();const el=document.querySelector(a.getAttribute('href'));d.addEventListener('close',()=>requestAnimationFrame(()=>{if(el===f)f.focus({preventScroll:true});el.scrollIntoView({block:'start'})}),{once:true});d.close()});d.onclose=()=>{b.setAttribute('aria-expanded','false');if(b.offsetWidth)b.focus()};matchMedia('(max-width:1024px)').addEventListener('change',e=>{if(!e.matches&&d.open)d.close()})
})();
