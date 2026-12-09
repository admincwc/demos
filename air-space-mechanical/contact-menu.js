const headerStyle=document.createElement('style');headerStyle.textContent=".air-open{display:none}#air-menu{inset:0 0 0 auto;margin:0;width:min(100%,460px);max-width:100%;height:100%;max-height:none;background:var(--ink);color:#f2f1ed;padding:16px 24px 24px;border:0;border-top:3px solid var(--copper)}#air-menu::backdrop{background:#10243499}#air-menu nav{display:block}#air-menu nav a{display:block;padding:15px 5px;border-bottom:1px solid #455660;color:#e8ebeb}#air-menu nav a[aria-current]{color:#f2b28c;text-decoration:underline;text-underline-offset:5px}.air-close{display:block;width:44px;height:44px;margin-left:auto;background:transparent;padding:0;color:#f2b28c!important;font:30px Arial}html:has(#air-menu[open]){overflow:hidden}@media(max-width:1024px){header:has(.air-header){background:var(--ink);color:white;border-bottom:3px solid var(--copper)}header .air-header{display:grid;grid-template-columns:44px minmax(0,1fr) 44px;align-items:center;min-height:74px;gap:0}.air-header .brand{grid-column:2;grid-row:1;justify-self:center;max-width:100%;width:max-content;justify-content:center}.air-header nav{display:none}.air-open{grid-column:3;grid-row:1;display:grid;place-content:center;gap:4px;width:44px;height:44px;background:transparent;padding:0;color:#f2b28c!important}.air-open i{width:20px;height:2px;background:currentColor}}";document.head.append(headerStyle);
(()=>{
if(!window.HTMLDialogElement||!HTMLDialogElement.prototype.showModal)return;
const row=document.querySelector('header .wrap'),d=document.createElement('dialog'),b=document.createElement('button');d.id='air-menu';d.setAttribute('aria-label','Main menu');d.innerHTML='<button type="button" class="air-close" aria-label="Close menu">×</button>';const n=row.querySelector('nav').cloneNode(true);d.append(n);b.type='button';b.className='air-open';b.setAttribute('aria-label','Open menu');b.setAttribute('aria-controls',d.id);b.setAttribute('aria-expanded','false');b.innerHTML='<i></i><i></i><i></i>';row.append(b);row.classList.add('air-header');document.body.append(d);
b.onclick=()=>{d.showModal();b.setAttribute('aria-expanded','true')};d.querySelector('button').onclick=()=>d.close();n.onclick=e=>{if(e.target.closest('a'))d.close()};d.onclose=()=>{b.setAttribute('aria-expanded','false');if(b.offsetWidth)b.focus()};matchMedia('(max-width:1024px)').addEventListener('change',e=>{if(!e.matches&&d.open)d.close()});
})();
(() => {
 function install(){
 const drawer=document.getElementById("air-menu");if(!drawer||drawer.querySelector('[data-contact-cta]'))return;
 const nav=drawer.querySelector('nav');if(!nav)return;
 for(const link of nav.querySelectorAll('a'))if(/^contact( us)?$/i.test(link.textContent.trim()))link.remove();
 const cta=document.createElement('a');cta.textContent='Contact Us';cta.dataset.contactCta='';
 const form=document.querySelector('form');cta.href=form?'#'+form.id:"contact.html#menu-contact-form";
 const style=document.createElement('style');style.textContent="#air-menu > a[data-contact-cta]{display:table;box-sizing:border-box;width:fit-content;max-width:100%;min-height:44px;margin:18px 0 10px;padding:12px 22px;border:1px solid var(--copper);border-radius:3px;background:var(--copper);color:white;font:700 16px/1.4 Arial,sans-serif;text-decoration:none}#air-menu > a[data-contact-cta]:focus-visible{outline:2px solid currentColor;outline-offset:3px}";document.head.append(style);
 drawer.insertBefore(cta,nav.nextSibling);
 cta.addEventListener('click',event=>{
   if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
   if(!form){drawer.close();return}
   event.preventDefault();drawer.addEventListener('close',()=>requestAnimationFrame(()=>{
     form.tabIndex=-1;form.focus({preventScroll:true});form.scrollIntoView({block:'start'});
   }),{once:true});drawer.close();
 });}
 if(document.readyState!=='complete')document.addEventListener('DOMContentLoaded',install,{once:true});else queueMicrotask(install);
})();