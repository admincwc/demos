const one=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s));
const menu=one('#menu'),service=one('.sub button');

const nav=one('nav'),sub=one('.sub'),dismiss=one('#dismiss'),compact=matchMedia('(max-width:1030px)');
const expanded=b=>b.getAttribute('aria-expanded')==='true';
const set=(b,v)=>b.setAttribute('aria-expanded',String(v));
let leaveTimer;
function closeMenus(restore=false){
 clearTimeout(leaveTimer);
 const open=expanded(menu);
 set(menu,false);set(service,false);
 document.body.classList.remove('menu-open');
 one('main').inert=one('footer').inert=one('header .logo').inert=menu.inert=false;
 if(restore&&open)menu.focus();
}
menu.onclick=()=>{
 set(menu,true);
 document.body.classList.add('menu-open');
 one('main').inert=one('footer').inert=one('header .logo').inert=menu.inert=true;
 dismiss.focus()
};
dismiss.onclick=()=>closeMenus(true);
compact.addEventListener('change',()=>closeMenus());
sub.onpointerenter=e=>{
 if(compact.matches||e.pointerType==='touch')return;
 clearTimeout(leaveTimer);set(service,true)
};
sub.onpointerleave=e=>{
 if(compact.matches||e.pointerType==='touch')return;
 leaveTimer=setTimeout(()=>{if(!sub.querySelector('a:focus'))set(service,false)},160)
};
service.onclick=e=>{
 clearTimeout(leaveTimer);
 set(service,(!compact.matches&&e.detail&&e.pointerType!=='touch'&&sub.matches(':hover'))||!expanded(service))
};
document.addEventListener('click',e=>{if(!sub.contains(e.target))set(service,false)});
document.addEventListener('focusin',e=>{if(!sub.contains(e.target))set(service,false)});
nav.onkeydown=e=>{
 if(e.key!=='Tab'||!expanded(menu))return;
 const last=one('.mobile-contact');
 if(e.shiftKey&&document.activeElement===dismiss){e.preventDefault();last.focus()}
 else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();dismiss.focus()}
};
window.addEventListener('pageshow',()=>closeMenus());
const pictures=all('.gallery button'),more=one('#more'),dialog=one('dialog');
let matches=pictures,limit=12,active=0;
function render(){
 pictures.forEach(b=>b.hidden=true);
 matches.slice(0,limit).forEach(b=>b.hidden=false);
 more.hidden=matches.length<=limit
}
if(more){
 render();
 more.onclick=()=>{const first=matches[limit];limit+=12;render();first?.focus({preventScroll:true})};
 all('.filters button').forEach(b=>b.onclick=()=>{
 all('.filters button').forEach(el=>el.setAttribute('aria-pressed',el===b));
 matches=pictures.filter(p=>b.dataset.filter==='all'||p.dataset.cat.split(' ').includes(b.dataset.filter));
 limit=12;render()
 })
}
function view(n){
 active=(n+matches.length)%matches.length;
 const photo=matches[active].querySelector('img');
 one('dialog img').src=photo.src;one('dialog img').alt=photo.alt;
 one('figcaption').textContent=photo.alt+' · '+(active+1)+' / '+matches.length
}
pictures.forEach(p=>p.onclick=()=>{view(matches.indexOf(p));dialog.showModal()});
const [exit,prev,next]=all('dialog button');
exit.onclick=()=>dialog.close();prev.onclick=()=>view(active-1);next.onclick=()=>view(active+1);
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!dialog.open){if(expanded(service)){set(service,false);service.focus()}else closeMenus(true)}
 if(dialog.open){if(e.key==='ArrowLeft')prev.click();if(e.key==='ArrowRight')next.click()}
});
function swipe(el,buttons){
 if(!el)return;
 let start;
 el.ontouchstart=e=>start=e.touches[0];
 el.ontouchend=e=>{const x=e.changedTouches[0].clientX-start.clientX;if(Math.abs(x)>55&&Math.abs(x)>Math.abs(e.changedTouches[0].clientY-start.clientY))buttons[x<0?1:0].click()}
}
swipe(dialog,[prev,next]);
all('form').forEach(form=>{
 const status=form.querySelector('[role="status"]'),submit=form.querySelector('[type="submit"]');
 if(location.hostname.endsWith('.github.io') || location.protocol==='file:'){
  form.onsubmit=e=>e.preventDefault();
  submit.disabled=true;
  status.textContent='Preview only. Call 519-240-2097 or email Frank.gatewayhomes@gmail.com.';
  return;
 }
 const start=()=>{form.elements.namedItem('started').value=Math.floor(Date.now()/1000)};
 start();
 form.onsubmit=async event=>{
  event.preventDefault();
  if(submit.disabled)return;
  submit.disabled=true;
  status.textContent='Sending…';
  const controller=new AbortController();
  const timeout=setTimeout(()=>controller.abort(),22000);
  try{
   const response=await fetch(form.action,{method:'POST',body:new FormData(form),signal:controller.signal,redirect:'error'});
   if(response.status===429){status.textContent='Please wait 15 minutes or call Frank at 519-240-2097.';return}
   if(!response.ok || (await response.json()).ok!==true)throw Error();
   form.reset();start();
   status.textContent='Thank you. Your message has been sent to Frank.';
  }catch{
   status.textContent='We couldn’t confirm delivery. Please call Frank at 519-240-2097 or email Frank.gatewayhomes@gmail.com.';
  }finally{clearTimeout(timeout);submit.disabled=false}
 };
});
if('IntersectionObserver' in window){
 const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');obs.unobserve(e.target)}}));
 all('.reveal').forEach(el=>obs.observe(el))
}
