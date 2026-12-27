(()=>{
 const el=document.querySelector('[data-profile-map]');if(!el||!window.L)return;
 const lat=Number(el.dataset.lat),lng=Number(el.dataset.lng);
 if(!Number.isFinite(lat)||!Number.isFinite(lng)||Math.abs(lat)>90||Math.abs(lng)>180)return;
 function draw(){
  if(el.classList.contains('leaflet-container'))return;
  el.replaceChildren();
  const map=L.map(el,{scrollWheelZoom:false,minZoom:2,maxZoom:19}).setView([lat,lng],Number(el.dataset.zoom)||11);
  const tile=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'});
  tile.addTo(map);
  const icon=L.divIcon({className:'rd-marker-wrapper',html:'<span class="rd-map-marker single"></span>',iconSize:[32,32],iconAnchor:[16,16]});
  const label=document.createElement('span');label.textContent=el.dataset.location+' (approximate)';
  L.marker([lat,lng],{icon,title:label.textContent,alt:label.textContent,keyboard:true}).bindPopup(label).addTo(map);
  tile.on('tileerror',()=>{const p=document.querySelector('#profileMapStatus');if(p)p.textContent='Base map temporarily unavailable. Use the Google Maps link below.'});
 }
 if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){draw();observer.disconnect()}},{rootMargin:'120px'});observer.observe(el)}else draw();
})();
