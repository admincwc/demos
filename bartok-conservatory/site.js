document.querySelectorAll('form').forEach(form=>form.onsubmit=e=>{e.preventDefault();form.querySelector('[role=status]').textContent='Messages are disabled in this demo. Please call 416-944-9698 or email info@bartokconservatory.com.'});
const menu=document.querySelector('nav button');
function toggle(open){menu.setAttribute('aria-expanded',String(open))}
document.addEventListener('click',e=>toggle(menu.contains(e.target)&&menu.getAttribute('aria-expanded')==='false'));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){toggle(false);menu.focus()}});
document.addEventListener('focusin',e=>{if(!e.target.closest('nav'))toggle(false)});
