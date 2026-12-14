const one=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s));
const menu=one('#menu'),service=one('.sub button');
function closeMenus(){for(const b of [menu,service])b.setAttribute('aria-expanded','false')}
for(const b of [menu,service])b.onclick=()=>{
 b.setAttribute('aria-expanded',b.getAttribute('aria-expanded')!=='true');
 if(b===menu)service.setAttribute('aria-expanded','false')
};
document.addEventListener('click',e=>{
 if(!e.target.closest('header'))closeMenus();
 else if(!e.target.closest('.sub'))service.setAttribute('aria-expanded','false')
});
document.addEventListener('focusin',e=>{if(!e.target.closest('header'))closeMenus()});
const slides=all('.home>img');
let index=0;
all('.controls button').forEach((btn,i)=>btn.onclick=()=>{
 index=(index+(i?1:-1)+slides.length)%slides.length;
 slides.forEach((s,n)=>s.style.opacity=n===index?'1':'0');
 one('.controls b').textContent='0'+(index+1);
 one('.controls span').style.setProperty('--progress',(index+1)*100/3+'%')
});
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
 if(e.key==='Escape')closeMenus();
 if(dialog.open){if(e.key==='ArrowLeft')prev.click();if(e.key==='ArrowRight')next.click()}
});
function swipe(el,buttons){
 if(!el)return;
 let start;
 el.ontouchstart=e=>start=e.touches[0];
 el.ontouchend=e=>{const x=e.changedTouches[0].clientX-start.clientX;if(Math.abs(x)>55&&Math.abs(x)>Math.abs(e.changedTouches[0].clientY-start.clientY))buttons[x<0?1:0].click()}
}
swipe(dialog,[prev,next]);swipe(one('.home'),all('.controls button'));
all('form').forEach(f=>f.onsubmit=e=>{e.preventDefault();f.querySelector('span').textContent='Your message was not sent. This is a demo. Call Frank at 519-240-2097.'});
if('IntersectionObserver' in window){
 const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');obs.unobserve(e.target)}}));
 all('.reveal').forEach(el=>obs.observe(el))
}
