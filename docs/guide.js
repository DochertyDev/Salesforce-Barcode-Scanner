'use strict';

const sections = [...document.querySelectorAll('main section')];
const links = [...document.querySelectorAll('#steps a')];
const toggle = document.querySelector('#toggle');
const narrow = matchMedia('(max-width: 800px)');
const menu = document.querySelector('#steps');
let copyVersion = 0;

function clearCopyFeedback() {
  // Ignore pending clipboard results after navigation or a newer copy.
  copyVersion++;
  document.querySelectorAll('.tools [role="status"]').forEach(status => {
    status.textContent = '';
  });
}

function expand(open) {
  toggle.hidden = !narrow.matches;
  toggle.setAttribute('aria-expanded', String(open));
  menu.hidden = narrow.matches && !open;
}

function render(moveFocus) {
  clearCopyFeedback();
  const hash = location.hash === '#batch' ? '#mobile' : location.hash;
  const current = sections.find(s => '#' + s.id === hash) || sections[0];
  const index = sections.indexOf(current);
  sections.forEach(s => { s.hidden = s !== current; });
  links.forEach(a => a.removeAttribute('aria-current'));
  links[index].setAttribute('aria-current', 'step');
  toggle.textContent = 'Steps · ' + links[index].lastChild.textContent;
  expand(false);
  const heading = current.querySelector('h1');
  document.title = heading.textContent + ' · Salesforce Barcode Scanner';
  if (moveFocus) heading.focus({ preventScroll: true });
  window.scrollTo(0, 0);
}

toggle.addEventListener('click', () => expand(menu.hidden));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && narrow.matches && !menu.hidden) {
    expand(false);
    toggle.focus();
  }
});
narrow.addEventListener('change', () => expand(false));
document.querySelector('.skip').addEventListener('click', event => {
  event.preventDefault();
  document.querySelector('#guide').focus();
});
document.querySelectorAll('a[href^="#"]:not(.skip)').forEach(a => {
  a.addEventListener('click', event => {
    if (a.hash === location.hash) {
      event.preventDefault();
      render(true);
    }
  });
});
window.addEventListener('hashchange', () => render(true));
render(false);

for (const code of document.querySelectorAll('pre code')) {
  const bar = document.createElement('div');
  bar.className = 'tools';
  const status = document.createElement('span');
  status.setAttribute('role', 'status');
  const copy = document.createElement('button');
  copy.textContent = 'Copy';
  bar.append(status, copy);
  code.parentNode.before(bar);
  copy.addEventListener('click', async () => {
    clearCopyFeedback();
    const version = copyVersion;
    try {
      await navigator.clipboard.writeText(code.textContent);
      if (version === copyVersion) status.textContent = 'Copied';
    } catch {
      if (version !== copyVersion) return;
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(code);
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = 'Text selected. Use Copy on your device.';
    }
  });
}
