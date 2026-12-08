const menu = document.querySelector('.menu');
const links = document.querySelector('.links');
function closeMenu() {
  links.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
}
menu.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && links.classList.contains('open')) {
    closeMenu();
    menu.focus();
  }
});
for (const form of document.querySelectorAll('.enquiry')) {
  form.addEventListener('submit', event => {
    event.preventDefault();
    form.querySelector('.status').textContent = 'Demo complete. Your enquiry has not been sent.';
  });
}
const search = document.querySelector('#search');
if (search) {
  const type = document.querySelector('#type');
  const items = Array.from(document.querySelectorAll('[data-type]'));
  function filter() {
    const term = search.value.trim().toLowerCase();
    let count = 0;
    for (const item of items) {
      item.hidden = Boolean(type.value && item.dataset.type !== type.value) || !item.textContent.toLowerCase().includes(term);
      if (!item.hidden) count++;
    }
    document.querySelector('#results').textContent = count ? count + (count === 1 ? ' featured listing' : ' featured listings') : 'No matching featured listings. Try another search or choose a live catalogue category.';
  }
  const params = new URLSearchParams(location.search);
  search.value = params.get('q') || '';
  type.value = params.get('type') || '';
  if (type.selectedIndex < 0) type.selectedIndex = 0;
  search.addEventListener('input',filter);
  type.addEventListener('change',filter);
  filter();
}

const citedItem=new URLSearchParams(location.search).get('item');
if(citedItem){const message=document.querySelector('.enquiry textarea');if(message&&!message.value)message.value='I would like to enquire about '+citedItem+'.';}

const interest=document.querySelector('#interest');if(interest){const cat=new URLSearchParams(location.search).get('category');if(Array.from(interest.options).some(o=>o.value===cat))interest.value=cat;}
