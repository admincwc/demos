const menu=document.querySelector('#menu'),nav=document.querySelector('nav');
function toggle(on){menu.setAttribute('aria-expanded',on);nav.classList.toggle('open',on);menu.textContent=on?'×':'☰'}
menu.onclick=()=>toggle(!nav.classList.contains('open'));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){toggle(false);menu.focus()}});
const photos=document.querySelectorAll('.slides img');
let current=0;
document.querySelectorAll('.controls button').forEach((b,i)=>b.onclick=()=>{
 current=(current+(i?1:2))%3;
 photos.forEach((p,j)=>{p.style.opacity=Number(j===current);p.setAttribute('aria-hidden',j!==current)});
 let status=document.querySelector('.controls span');
 status.textContent=['● ○ ○','○ ● ○','○ ○ ●'][current];
 status.setAttribute('aria-label',photos[current].alt);
});
