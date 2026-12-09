(() => {
 function install(){
 const drawer=document.getElementById("bistro-menu");if(!drawer||drawer.querySelector('[data-contact-cta]'))return;
 const nav=drawer.querySelector('nav');if(!nav)return;
 for(const link of nav.querySelectorAll('a'))if(/^contact( us)?$/i.test(link.textContent.trim()))link.remove();
 const cta=document.createElement('a');cta.textContent='Contact Us';cta.dataset.contactCta='';
 const form=document.querySelector('form');cta.href=form?'#'+form.id:"contact.html#menu-contact-form";
 const style=document.createElement('style');style.textContent="#bistro-menu > a[data-contact-cta]{display:table;box-sizing:border-box;width:fit-content;max-width:100%;min-height:44px;margin:18px 0 10px;padding:12px 22px;border:1px solid var(--gold);border-radius:3px;background:var(--gold);color:var(--black);font:700 16px/1.4 Arial,sans-serif;text-decoration:none}#bistro-menu > a[data-contact-cta]:focus-visible{outline:2px solid currentColor;outline-offset:3px}";document.head.append(style);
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