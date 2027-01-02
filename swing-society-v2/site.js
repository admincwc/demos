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
      const status = form.querySelector('[role="status"]');
      // Play the shot locally. Replay never re-submits the enquiry.
      const initialStatus = status.textContent;
      let receipt, frame;
      function showForm(focusName = true) {
        cancelAnimationFrame(frame);
        receipt.remove();
        receipt = null;
        form.hidden = false;
        status.textContent = initialStatus;
        if (focusName) {
          form.elements.namedItem('name').focus({preventScroll:true});
          form.scrollIntoView({block:'start',behavior:'instant'});
        }
      }
      function showShot() {
        if (receipt) return;
        receipt = document.createElement('div');
        receipt.className = 'shot-receipt';
        receipt.tabIndex = -1;
        receipt.setAttribute('role','group');
        receipt.setAttribute('aria-labelledby','shot-title');
        receipt.setAttribute('aria-describedby','shot-copy');
        receipt.innerHTML = `
          <svg xmlns="http://www.w3.org/2000/svg" class="shot-scene" viewBox="0 0 800 310" aria-hidden="true" focusable="false">
            <defs>
              <linearGradient id="ss-sky" x2="0" y2="1">
                <stop stop-color="#04121c"/><stop offset=".55" stop-color="#0c3841"/><stop offset=".88" stop-color="#318473"/><stop offset="1" stop-color="#8ad596"/>
              </linearGradient>
              <radialGradient id="ss-haze" cx=".55" cy="1" r=".64">
                <stop stop-color="#fcf7ab" stop-opacity=".9"/><stop offset="1" stop-color="#72ffaf" stop-opacity="0"/>
              </radialGradient>
              <linearGradient id="ss-grass" x2=".06" y2="1">
                <stop stop-color="#91cc62"/><stop offset=".4" stop-color="#369b51"/><stop offset="1" stop-color="#11442e"/>
              </linearGradient>
              <linearGradient id="ss-tee" x2=".15" y2="1">
                <stop stop-color="#77ca50"/><stop offset=".32" stop-color="#2d9347"/><stop offset="1" stop-color="#083723"/>
              </linearGradient>
              <linearGradient id="ss-tray" x2=".25" y2="1">
                <stop stop-color="#324943"/><stop offset=".65" stop-color="#11241e"/><stop offset="1" stop-color="#061812"/>
              </linearGradient>
              <linearGradient id="ss-steel">
                <stop stop-color="#223f45"/><stop offset=".24" stop-color="#a0bbc2"/><stop offset=".43" stop-color="#fff"/><stop offset=".62" stop-color="#8fabb3"/><stop offset="1" stop-color="#173036"/>
              </linearGradient>
              <linearGradient id="ss-head" x2=".25" y2="1">
                <stop stop-color="#8ca8b0"/><stop offset=".2" stop-color="#334955"/><stop offset=".56" stop-color="#0c1e26"/><stop offset="1" stop-color="#030c10"/>
              </linearGradient>
              <path id="ss-pin" d="M-2 0v-9l-14 2 7-12-5 2 8-14-4 1 7-14-3 2 6-19 7 19-3-1 7 14-5-2 9 15-6-2 7 11-14-2V0Z"/>
              <g id="ss-trees">
                <use href="#ss-pin" transform="translate(0 4) scale(.67)"/><use href="#ss-pin" transform="translate(16 -1) scale(.9)"/>
                <use href="#ss-pin" transform="translate(35 1) scale(.59)"/><use href="#ss-pin" transform="translate(48 1) scale(.75)"/>
                <use href="#ss-pin" transform="translate(66 4) scale(.52)"/><use href="#ss-pin" transform="translate(77 3) scale(.61)"/>
              </g>
              <path id="ss-line" d="M218 211 Q495 -110 652 183" fill="none"/>
              <clipPath id="ss-trace"><rect data-part="trace" x="0" y="0" width="652" height="224"/></clipPath>
            </defs>
            <path fill="url(#ss-sky)" d="M0 0h800v201H0z"/>
            <path fill="url(#ss-haze)" d="M0 0h800v185H0z"/>
            <g fill="#eefff5" opacity=".72">
              <circle cx="95" cy="40" r="1.5"/><circle cx="121" cy="99" r="1"/><circle cx="203" cy="33" r="1.5"/>
              <circle cx="282" cy="66" r="1.2"/><circle cx="350" cy="28" r=".9"/><circle cx="523" cy="13" r="1.3"/>
              <circle cx="616" cy="51" r="1"/><circle cx="718" cy="89" r="1.3"/><circle cx="768" cy="23" r=".9"/>
              <path d="M161 59l1.5 6 5 1-5 1-1.5 6-1.5-6-5-1 5-1zm510-31 1 4 4 1-4 1-1 5-1-5-4-1 4-1z"/>
            </g>
            <path fill="#a8ffe1" opacity=".14" d="M0 97q52-15 99 0 35-4 86 7H0zm576 18q25-6 72-6 70-26 152-7v13z"/>
            <path fill="#337361" d="M0 153q102-62 209-17l65-10q19-3 45 6l65 19 69-12q11-3 24 0l34 4 105-37q29-10 49-1l135 11v100H0Z"/>
            <path fill="#195546" d="M0 103q119-5 257 54 116-23 206 10 127-53 207-35l130-40v99H0Z"/>
            <g fill="#103e32">
              <use href="#ss-trees" transform="translate(254 175) scale(.65)"/><use href="#ss-trees" transform="translate(302 174) scale(.46)"/>
              <use href="#ss-trees" transform="translate(340 177) scale(.6)"/><use href="#ss-trees" transform="translate(389 177) scale(.37)"/>
              <use href="#ss-trees" transform="translate(486 175) scale(-.54 .54)"/><use href="#ss-trees" transform="translate(478 175) scale(.72)"/>
              <use href="#ss-trees" transform="translate(530 173) scale(.85)"/>
              <path d="M0 166q262 13 428 1l372 1v27H0Z"/>
            </g>
            <g fill="#092e26">
              <use href="#ss-trees" transform="translate(752 178) scale(-1.2 1.2)"/><use href="#ss-trees" transform="translate(806 182) scale(-1.8 1.8)"/>
              <use href="#ss-trees" transform="translate(680 180) scale(-1.1 1.1)"/>
              <use href="#ss-trees" transform="translate(-16 170) scale(1.96)"/><use href="#ss-trees" transform="translate(133 174) scale(1.2)"/>
              <use href="#ss-trees" transform="translate(222 181) scale(.93)"/>
              <path d="M0 139q179 9 366 37l434-13v60H0Z"/>
            </g>
            <path fill="url(#ss-grass)" d="M0 169q168 8 309 6 260-14 491 8v127H0Z"/>
            <path fill="#154d2e" opacity=".24" d="M313 176 0 238v-36l252-24zm70-3L64 310h130l211-137zm44 0-95 137h140l-22-137zm40 1 123 136h160L493 174zm48 0 285 102v-45l-246-56Z"/>
            <path fill="#217141" d="M0 189q187-28 383-10-175 3-197 46L0 279zm800-9q-147-1-290-4 84 4 102 25l188 32Z"/>
            <path fill="#f1dca6" d="M307 197q-22 6-62 3 9-9 71-11 60-2 52 2-6 4-61 6zm146-13q48-4 61 2-28 4-49 1l-24 1q-6-2 12-4z"/>
            <ellipse cx="643" cy="229" rx="211" ry="36" fill="#246638"/>
            <ellipse cx="650" cy="225" rx="207" ry="32" fill="#63ac43"/>
            <ellipse cx="648" cy="222" rx="188" ry="26" fill="#7abf51"/>
            <ellipse cx="522" cy="211" rx="11" ry="3.5" fill="#174a2a"/>
            <path d="M522 211V112" stroke="#f6ffe7" stroke-width="3"/>
            <path fill="#f6ffe7" d="M522 111q15-6 27 1t22 2q-10 21-28 15-11-4-21 0Z"/>
            <circle cx="522" cy="110" r="3" fill="#e6ffb0"/>
            <path fill="url(#ss-tee)" d="M0 214q159 3 294 30 267 57 506 9v57H0Z"/>
            <path fill="#092f21" opacity=".84" d="M0 285q55 11 102 12l-13-10 19 8-4-14 12 15 12-11-5 13q194 11 329-8l-7-7 13 6 3-10 3 9 10-9-3 9q203-11 329-30v52H0Z"/>
            <ellipse cx="209" cy="269" rx="49" ry="6" fill="#082d1c" opacity=".55"/>
            <path fill="#fbffce" d="M202 239q15-4 32 0v6q-12 1-14 25h-4q-2-24-14-25Z"/>
            <path stroke="#a3b879" stroke-width="2" d="M204 245h28"/>
            <path stroke="#86cc54" stroke-width="2" d="m189 264 4 6m2 0 4-8m23 8 5-9m12 5 3 4m8 0 3-7"/>
            <!-- The launch and landing points are the endpoints of the tracer curve. -->
            <g clip-path="url(#ss-trace)" stroke-linecap="round">
              <use href="#ss-line" stroke="#001f1e" stroke-width="5.5" stroke-dasharray="4 12" opacity=".32"/>
              <use href="#ss-line" stroke="#eeffdc" stroke-width="3.5" stroke-dasharray="4 12"/>
            </g>
            <ellipse cx="652" cy="252" rx="107" ry="10" fill="#05271a" opacity=".52"/>
            <path d="M568 204l20-42q2-6 10-6h108q8 0 10 6l20 42-7 34H575Z" fill="#061913" stroke="#8ce38c" stroke-width="4"/>
            <path d="M576 200l17-35q1-3 7-3h104q6 0 7 3l17 35Z" fill="#22483c"/>
            <path d="M578 202q69-9 149 0" fill="none" stroke="#071912" stroke-width="9"/>
            <!-- The driver rotates as a single rigid piece, with the hosel behind the face. -->
            <g data-part="club">
              <g transform="translate(148 191) rotate(-29)">
                <rect x="-6" y="-356" width="12" height="365" fill="url(#ss-steel)" stroke="#132b30"/>
                <path stroke="#b5ffd2" stroke-width="2" d="M-3-244V-27"/>
                <path fill="#11272d" d="M-7-38H7L10 9h-20Z"/>
                <path stroke="#79e976" stroke-width="4" d="M-7-32H7M-8-25H8"/>
              </g>
              <path d="M155 182q14-1 16 8l6 44q0 9-10 12-44 13-84-2-23-9-24-26-2-21 21-31 29-13 75-5Z" fill="url(#ss-head)" stroke="#9dbbba" stroke-width="2"/>
              <path d="M65 207q15-35 94-21-41 1-59 17Z" fill="#a8bec7"/>
              <path d="M67 212q32-15 78-12l-21 5q-30 1-57 7Z" fill="#7ff257"/>
              <path d="M76 227q33 11 74 4l-9 11q-41 6-65-15Z" fill="#34514e"/>
              <path d="M82 232q35 10 58 5" stroke="#72e96a" stroke-width="3" fill="none"/>
              <path d="M146 195q11-12 23-4l8 42q0 10-17 12Z" fill="url(#ss-steel)" stroke="#132d34" stroke-width="2"/>
              <path d="m151 199 18-4m-16 11 17-4m-15 11 16-4m-14 11 15-4m-13 11 14-4m-12 11 13-4" fill="none" stroke="#243b44" stroke-width="2"/>
            </g>
            <g data-part="spark" fill="none" stroke="#ecff93" stroke-width="5" stroke-linecap="round">
              <path d="M-29 0h-27M-21-18l-22-19M0-28v-25M21-19l22-19M26 3l30 5M-23 17l-18 11M12 22l8 18"/>
              <path stroke="#fff" stroke-width="3" d="M-27-10l-13-4M-10-23l-7-16m29 14 5-12m9 29 15-5m-51 36-4 10"/>
            </g>
            <g data-part="letter">
              <rect x="-42" y="-29" width="84" height="58" rx="7" fill="#d2eada" stroke="#0a2e23" stroke-width="3"/>
              <path d="M-39 24-5-4q5-5 10 0l34 28q-2 4-6 4h-66q-4 0-6-4Z" fill="#fbfff7"/>
              <path d="M-40-22q0-5 6-5h68q6 0 6 5L5 5q-5 4-10 0Z" fill="#fff"/>
              <path d="m-40-21 35 26q5 4 10 0l35-26m-80 44 28-23m24 0 28 23" stroke="#154537" stroke-width="3" fill="none" stroke-linejoin="round"/>
              <circle cy="4" r="7" fill="#50ba5e" stroke="#225934" stroke-width="2"/>
            </g>
            <path d="M568 200q0-5 6-5h35l9 10q2 3 8 3h52q6 0 8-3l9-10h35q6 0 6 5v42q0 12-13 12H581q-13 0-13-12Z" fill="url(#ss-tray)" stroke="#8ce38c" stroke-width="4"/>
            <svg x="591" y="216" width="122" height="29" viewBox="0 0 2048 480" overflow="hidden">
              <image data-part="brand" width="2048" height="793"/>
            </svg>
            <g data-part="seal">
              <circle r="30" fill="#0d3b22" stroke="#fff" stroke-width="4"/>
              <circle r="26" fill="#51bf5d"/>
              <path data-part="tick" d="m-13 0 9 9L14-10" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" fill="none" stroke-dasharray="42"/>
            </g>
          </svg>
          <h3 id="shot-title">Message <span>Sent</span></h3>
          <p id="shot-copy">Thanks for getting in touch. We’ll get back to you soon.<small>Preview only. No email was sent.</small></p>
          <div class="shot-actions">
            <button type="button" class="shot-replay">
              <svg viewBox="0 0 24 24" aria-hidden="true" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4v6h6M3.5 10a9 9 0 1 1 .7 6"/></svg>
              Replay shot
            </button>
            <button type="button" class="shot-again">Send another message</button>
          </div>`;
        const part = name => receipt.querySelector('[data-part="'+name+'"]');
        const club = part('club'), letter = part('letter'), trace = part('trace');
        const spark = part('spark'), seal = part('seal'), tick = part('tick');
        part('brand').setAttribute('href', document.querySelector('.brand-logo').getAttribute('src'));
        const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
        const duration = 2780;
        const clamp = n => Math.max(0,Math.min(1,n));
        const ease = t => t*t*(3-2*t);
        function pose(ms) {
          // Wind up, accelerate through impact and follow through around the grip.
          const strike = 870, landing = 2140;
          const wind = ease(clamp((ms-120)/365));
          const down = clamp((ms-485)/385);
          const sweep = clamp((ms-strike)/700);
          const back = ease(clamp((ms-1920)/680));
          const angle = ms < strike ? 6+12*wind-18*down*down :
            ms < 1600 ? -80*(.8*sweep+.2*sweep*sweep) : 27-21*back;
          club.setAttribute('transform','rotate('+angle+' 100 -52)');
          club.setAttribute('opacity',ms < 1600 ? 1-ease(clamp((sweep-.35)/.6)) : back);
          const impact = clamp((ms-strike)/375);
          spark.setAttribute('transform','translate(183 211) scale('+(1-(1-impact)**3)+')');
          spark.setAttribute('opacity',1-impact**2);

          // Match the sky trail's quadratic curve. Bank the envelope, then seat it in the tray.
          const flight = clamp((ms-strike)/(landing-strike));
          const t = flight + .2*flight*(1-flight), u = 1-t;
          const x = 218*u*u+2*495*u*t+652*t*t;
          const y = 211*u*u-2*110*u*t+183*t*t;
          const pitch = (65*t-32)*ease(clamp(t*9))*ease(clamp(u*7));
          const settle = clamp((ms-landing)/380);
          const dip = 10*Math.sin(2*Math.PI*settle)*(1-settle)**2;
          letter.setAttribute('transform','translate('+x+' '+(y+dip)+') rotate('+pitch+')');
          trace.setAttribute('width',x);
          const pop = clamp((ms-landing-55)/420);
          const scale = 1+2.65*(pop-1)**3+1.65*(pop-1)**2;
          seal.setAttribute('transform','translate(715 157) scale('+scale+')');
          tick.setAttribute('stroke-dashoffset',42*(1-ease(clamp((ms-landing-195)/300))));
        }
        function play() {
          cancelAnimationFrame(frame);
          if (motion.matches) { pose(duration); return; }
          let start;
          function draw(now) {
            if (!receipt) return;
            if (start === undefined) start = now;
            const elapsed = motion.matches ? duration : now-start;
            pose(elapsed);
            if (elapsed < duration) frame = requestAnimationFrame(draw);
          }
          pose(0);
          frame = requestAnimationFrame(draw);
        }
        receipt.querySelector('.shot-replay').addEventListener('click',play);
        receipt.querySelector('.shot-again').addEventListener('click',() => showForm());
        form.reset();
        status.textContent = '';
        form.hidden = true;
        form.after(receipt);
        receipt.focus({preventScroll:true});
        const bounds = receipt.getBoundingClientRect();
        if (bounds.top < document.querySelector('header').offsetHeight || bounds.bottom > innerHeight) {
          receipt.scrollIntoView({block:'center',behavior:'instant'});
        }
        play();
      }
      const group = document.querySelector('.ask-group');
      if (group) group.addEventListener('click', () => {
        if (receipt) showForm(false);
        form.elements.namedItem('format').value = 'Group classes';
      });
      form.addEventListener('submit', event => {
        event.preventDefault();
        if (!form.hidden && form.reportValidity()) showShot();
      });
      // Direct access is available only on the non-sending preview.
      if (url.searchParams.get('demo') === 'sent') {
        window.addEventListener('load', () => {
          if (!form.hidden && !form.matches(':focus-within')) showShot();
        },{once:true});
      }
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
