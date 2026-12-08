const tabList = document.querySelector('[data-guide-tabs]');
const tabs = [...tabList.querySelectorAll('[data-guide-link]')];
const panels = tabs.map(tab => document.getElementById(tab.hash.slice(1)));

tabList.setAttribute('role', 'tablist');
for (const [i, tab] of tabs.entries()) {
  tab.setAttribute('role', 'tab');
  tab.setAttribute('aria-controls', panels[i].id);
  panels[i].setAttribute('role', 'tabpanel');
  panels[i].setAttribute('aria-labelledby', tab.id);
  panels[i].tabIndex = 0;
}

function showTab(tab) {
  for (const [i, item] of tabs.entries()) {
    const selected = item === tab;
    item.setAttribute('aria-selected', String(selected));
    item.tabIndex = selected ? 0 : -1;
    panels[i].hidden = !selected;
  }
}

function selectTab(tab) {
  if (location.hash !== tab.hash) history.pushState(null, '', tab.hash);
  showTab(tab);
}

function followAddress() {
  showTab(tabs.find(tab => tab.hash === location.hash) || tabs[0]);
}

tabList.addEventListener('click', event => {
  const tab = event.target.closest('[data-guide-link]');
  if (!tab || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  selectTab(tab);
});

tabList.addEventListener('keydown', event => {
  const current = tabs.indexOf(event.target);
  if (current < 0) return;
  let next;
  switch (event.key) {
    case 'ArrowRight': next = (current + 1) % tabs.length; break;
    case 'ArrowLeft': next = (current - 1 + tabs.length) % tabs.length; break;
    case 'Home': next = 0; break;
    case 'End': next = tabs.length - 1; break;
    case ' ': next = current; break;
    default: return;
  }
  event.preventDefault();
  selectTab(tabs[next]);
  tabs[next].focus();
});
window.addEventListener('popstate', followAddress);
window.addEventListener('hashchange', followAddress);
followAddress();
