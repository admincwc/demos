(() => {
 const form=document.querySelector('#directorySearch'), grid=document.querySelector('#listingGrid'), cards=grid?[...grid.querySelectorAll('.listing')]:[];
 if(!form||!grid)return;
 const query=form.querySelector('[name=q]'), loc=form.querySelector('[name=location]'), cat=form.querySelector('[name=category]'), feat=document.querySelector('#featuredOnly'), count=document.querySelector('#resultCount'), empty=document.querySelector('#emptyResults'), more=document.querySelector('#loadMore'), cats=[...document.querySelectorAll('[data-cat]')];
 let limit=12;
 function norm(s){return (s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim()}
 function apply(scroll=false){const q=norm(query.value), l=norm(loc.value), c=cat.value;let n=0;for(const card of cards){const match=(!q||norm(card.dataset.search).includes(q))&&(!l||norm(card.dataset.location).includes(l))&&(!c||card.dataset.categories.split('|').includes(c))&&(!feat.checked||card.dataset.featured==='true');if(match)n++;card.hidden=!match||n>limit}count.textContent=n+' '+(n===1?'business':'businesses');empty.hidden=n>0;more.hidden=n<=limit;cats.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.cat===c)));if(scroll)document.getElementById('directory').scrollIntoView({behavior:'smooth',block:'start'})}
 form.addEventListener('submit',e=>{e.preventDefault();limit=12;apply(true)});
 [query,loc,cat,feat].forEach(x=>x.addEventListener('input',()=>{limit=12;apply()}));
 cats.forEach(b=>b.addEventListener('click',e=>{e.preventDefault();cat.value=b.dataset.cat;limit=12;apply(true)}));
 more.addEventListener('click',()=>{limit+=12;apply()});
 document.querySelector('#clearFilters').addEventListener('click',()=>{form.reset();feat.checked=false;limit=12;apply()});
 for(const img of document.querySelectorAll('.listing-photo img')){img.addEventListener('error',()=>img.hidden=true);if(img.complete&&!img.naturalWidth)img.hidden=true}
 const p=new URLSearchParams(location.search);if(p.has('q'))query.value=p.get('q');if(p.has('location'))loc.value=p.get('location');if(p.has('category'))cat.value=p.get('category');apply();
})();
