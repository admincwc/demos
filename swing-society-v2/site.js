(() => {
  'use strict';
  const menu = document.querySelector('.menu');
  const nav = document.getElementById('navigation');
  const toggle = open => {
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    nav.classList.toggle('open',open);
  };
  menu.addEventListener('click', event => {
    toggle(!nav.classList.contains('open'));
    if (!event.detail && nav.classList.contains('open')) nav.querySelector('a').focus();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      toggle(false);
      menu.focus();
    }
  });
  document.addEventListener('click', e => {
    if (!menu.contains(e.target)) toggle(false);
  });
  document.addEventListener('focusin',e => {
    if (!e.target.closest('header')) toggle(false);
  });
  window.addEventListener('resize', () => { if(innerWidth>1180) toggle(false); });
  for (const image of document.querySelectorAll('[data-fallback],[data-hide-on-error]')) {
    const fallback = () => {
      if (image.dataset.fallback) {
        const practice = document.querySelector('.tile:nth-child(2) img');
        if (practice) {
          practice.src = image.dataset.fallback.replace('practice.webp','simulator-fairway.webp');
          practice.alt = 'A long fairway seen from the tee on the simulator screen';
        }
        image.alt = 'Golf club and ball on the practice turf';
        image.src = image.dataset.fallback;
        delete image.dataset.fallback;
      } else if (image.dataset.hideOnError) image.closest(image.dataset.hideOnError).hidden = true;
    };
    if (image.complete && !image.naturalWidth) fallback();
    else image.addEventListener('error',fallback,{once:true});
  }
  const form = document.querySelector('form[data-enquiry]');
  if (form) {
    const date = form.elements.namedItem('date');
    if(date) {
      const today = new Date();
      date.min = [today.getFullYear(),String(today.getMonth()+1).padStart(2,'0'),String(today.getDate()).padStart(2,'0')].join('-');
      if (date.type !== 'date') {
        date.placeholder = 'YYYY-MM-DD';
        date.addEventListener('input', () => {
          const value = date.value.trim();
          const time = Date.parse(value + 'T00:00:00Z');
          const valid = Number.isFinite(time) && new Date(time).toISOString().slice(0,10) === value;
          date.setCustomValidity(!value ? '' : !valid ? 'Use the format YYYY-MM-DD.' :
            value < date.min ? 'Choose today or a future date.' : '');
        });
      }
    }
    const group = document.querySelector('.ask-group');
    if (group) group.addEventListener('click', () => {form.elements.namedItem('format').value='Group classes';});
    form.addEventListener('submit', event => {
      event.preventDefault();
      const status = form.querySelector('[role="status"]');
      status.textContent='Demo only. Your message was not sent. Email contact@swingsociety.ca to reach Swing Society.';
      status.classList.add('sent');
    });
  }
  // Activate with the verified public myshopify.com domain in shop.html.
  const shop = document.querySelector('[data-shopify-domain]');
  if (!shop) return;
  const domain = shop.dataset.shopifyDomain.trim();
  if (!/^[a-z0-9][a-z0-9-]*\.myshopify\.com$/i.test(domain)) return;
  const origin = 'https://' + domain;
  const fragment = document.getElementById('storefront').content.cloneNode(true);
  fragment.querySelector('shopify-store').setAttribute('store-domain',origin);
  document.getElementById('store-link').href = origin + '/collections/all';
  document.getElementById('products').append(fragment);
  document.getElementById('collection').hidden=false;
  document.getElementById('shop-preview').hidden=true;
  const shopify = document.createElement('script');
  shopify.src='https://cdn.shopify.com/storefront/web-components.js';
  document.head.append(shopify);
})();
