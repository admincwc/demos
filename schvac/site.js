const m=document.querySelector('.menu'),nav=document.querySelector('nav');
m.onclick=()=>{let open=nav.classList.toggle('open');m.setAttribute('aria-expanded',open);m.textContent=open?'Close':'Menu'};
document.onkeydown=e=>{if(e.key==='Escape'&&nav.classList.contains('open'))m.click()};
const f=document.querySelector('form');
if(f){
 f.elements.start.value=Date.now();
 f.onsubmit=async e=>{
 e.preventDefault();
 const data=new FormData(f),status=f.querySelector('p'),btn=f.querySelector('button');
 if(f.action.startsWith('mailto:')){
 const body=['name','email','phone','town','service','details'].map(k=>(k==='town'?'Address/Town':k)+' — '+data.get(k)).join('\n');
 status.textContent='Send the draft in your email app. If it didn’t open, email Office@schvac.ca directly.';
 location.href=f.action+'?subject='+encodeURIComponent('South Coast HVAC | '+data.get('service'))+'&body='+encodeURIComponent(body);return}
 btn.disabled=true;status.textContent='Sending…';
 try{const r=await fetch(f.action,{method:'POST',body:data});if(!(await r.json()).ok)throw Error();
 f.reset();f.elements.start.value=Date.now();status.textContent='Thank you. Your request was sent to South Coast HVAC.'}
 catch{status.textContent='We couldn’t send your request. Please try again or email Office@schvac.ca.'}
 finally{btn.disabled=false}
 }}
