document.querySelectorAll('form').forEach(form=>{
 const status=form.querySelector('[role=status]'), button=form.querySelector('button');
 form.addEventListener('submit',e=>{
  e.preventDefault();
  const data=new FormData(form);
  const subject='Bartok Conservatory - '+data.get('kind')+' - '+data.get('name').replace(/[\r\n]/g,' ');
  const body=['name','email','phone','location','program','message'].filter(k=>data.has(k)).map(k=>k+': '+data.get(k)).join('\n');
  status.textContent='Finish sending in your email app. If it does not open, email info@bartokconservatory.com.';
  location.href='mailto:info@bartokconservatory.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
 });
});
const menu=document.querySelector('nav button');
function toggle(open){menu.setAttribute('aria-expanded',String(open))}
document.addEventListener('click',e=>toggle(menu.contains(e.target)&&menu.getAttribute('aria-expanded')==='false'));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){toggle(false);menu.focus()}});
document.addEventListener('focusin',e=>{if(!e.target.closest('nav'))toggle(false)});
