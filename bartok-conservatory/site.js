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

document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(expanded(service)){set(service,false);service.focus()}else closeMenus(true)}});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>closeMenus()));
document.querySelectorAll('form').forEach(form=>form.onsubmit=e=>{e.preventDefault();form.querySelector('[role=status]').textContent='This preview does not send messages. Please call 416-944-9698 or email info@bartokconservatory.com.'});
