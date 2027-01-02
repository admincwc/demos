(() => {
  'use strict';
  // Apply the saved palette before the stylesheet paints any page content.
  const key = 'swing-society-v2:theme';
  const root = document.documentElement;
  const url = new URL(location.href);
  // Normalize direct index-file visits on hosts without server redirects.
  if (/^https?:$/.test(url.protocol) && /\/index[.]html$/i.test(url.pathname)) {
    url.pathname = url.pathname.replace(/index[.]html$/i, '');
    try { history.replaceState(history.state, '', url.href); } catch (_) {}
  }
  const requested = url.searchParams.get('theme');
  let theme = 'light';
  try {
    if (localStorage.getItem(key) === 'dark') theme = 'dark';
  } catch (_) {}
  if (requested === 'dark' || requested === 'light') {
    theme = requested;
    try { localStorage.setItem(key, theme); } catch (_) {}
    url.searchParams.delete('theme');
    try { history.replaceState(history.state, '', url.href); } catch (_) {}
  }
  root.dataset.theme = theme;

  document.addEventListener('DOMContentLoaded', () => {
    const mode = document.querySelector('.theme-switch');
    function showTheme(value) {
      root.dataset.theme = value;
      mode.setAttribute('aria-checked', String(value === 'dark'));
      mode.title = value === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
    }
    showTheme(theme);
    mode.hidden = false;
    mode.addEventListener('click', () => {
      const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
      showTheme(next);
      try { localStorage.setItem(key, next); } catch (_) {}
    });
    // Restore a page from the back-forward cache using the latest choice.
    window.addEventListener('pageshow', event => {
      if (!event.persisted) return;
      try {
        const value = localStorage.getItem(key);
        if (value === 'light' || value === 'dark') showTheme(value);
      } catch (_) {}
    });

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
    window.addEventListener('resize', () => {
      if (nav.classList.contains('open') && !menu.offsetWidth) toggle(false);
    });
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
    let activeTour;
    function stopTour() {
      if (!activeTour) return;
      activeTour.player.replaceWith(activeTour.button);
      activeTour = null;
    }
    for (const tour of document.querySelectorAll('.tour-player')) {
      const button = tour.querySelector('.tour-play');
      const template = tour.querySelector('template');
      button.addEventListener('click', () => {
        stopTour();
        const player = template.content.firstElementChild.cloneNode(true);
        button.replaceWith(player);
        activeTour = {button, player};
        player.focus({preventScroll:true});
      });
    }
    // Reuse the walkthrough in the bay gallery without loading an extra player on page load.
    const dialog = document.getElementById('facility-tour');
    if (dialog) {
      const trigger = document.querySelector('[aria-controls="facility-tour"]');
      const tour = document.querySelector('#video-tour .tour-player');
      trigger.addEventListener('click', () => {
        stopTour();
        if (!dialog.showModal) {
          tour.scrollIntoView({block:'center'});
          tour.querySelector('button').click();
          return;
        }
        dialog.showModal();
        dialog.append(tour.querySelector('template').content.cloneNode(true));
      });
      dialog.querySelector('button').addEventListener('click', () => dialog.close());
      dialog.addEventListener('click', e => {
        if (e.target === dialog) dialog.close();
      });
      dialog.addEventListener('close', () => {
        dialog.querySelector('iframe')?.remove();
        trigger.focus({preventScroll:true});
      });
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
    // Activate with the verified public myshopify.com domain on the shop page.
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
  });
})();
