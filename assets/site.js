document.querySelectorAll('[data-copy]').forEach(button => {
  button.addEventListener('click', async () => {
    const content = document.getElementById(button.dataset.copy);
    const status = button.parentElement.querySelector('[aria-live]');
    try {
      await navigator.clipboard.writeText(content.textContent);
      status.textContent = button.dataset.copied;
    } catch {
      const range = document.createRange();
      range.selectNodeContents(content);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = button.dataset.failed;
    }
  });
});

// Preserve the section when changing languages, including direct links to figures.
const languageLinks = document.querySelectorAll('.masthead [hreflang]');
function syncSection() {
  languageLinks.forEach(link => { link.hash = location.hash; });
}
syncSection();
window.addEventListener('hashchange', syncSection);

const menu = document.querySelector('.nav-menu');
if (menu) {
  document.addEventListener('click', event => {
    if (!menu.contains(event.target) || event.target.closest('a')) menu.open = false;
  });
  document.addEventListener('focusin', event => {
    if (!menu.contains(event.target)) menu.open = false;
  });
  menu.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.open) {
      menu.open = false;
      menu.querySelector('summary').focus();
    }
  });
}

const lang = document.documentElement.lang;
const rateFormat = new Intl.NumberFormat(lang,{minimumFractionDigits:1,maximumFractionDigits:1});
const decimal = new Intl.NumberFormat(lang,{maximumFractionDigits:6});
document.querySelectorAll('.choices').forEach(group => {
  const panel = group.parentElement;
  const buttons = group.querySelectorAll('button');
  const findings = panel.querySelectorAll('.finding');
  findings.forEach((finding,i) => { finding.hidden = i !== 0; });
  buttons.forEach(button => button.addEventListener('click', () => {
    if (button.getAttribute('aria-pressed') === 'true') return;
    buttons.forEach(item => item.setAttribute('aria-pressed',String(item === button)));
    const {freq,author,tests,view} = button.dataset;
    if (freq) {
      const rates = freq.split(',').map(Number);
      panel.querySelectorAll('.measure').forEach((row,i) => {
        row.querySelector('b').textContent = rateFormat.format(rates[i]);
        row.querySelector('.track div').style.width = rates[i] * 2 + '%';
      });
    } else if (author) {
      findings.forEach((finding,i) => { finding.hidden = i !== Number(author); });
    } else if (view) {
      panel.querySelector('.plot').dataset.view = view;
      panel.querySelectorAll('[data-note]').forEach(note => { note.hidden = note.dataset.note !== view; });
    } else if (tests) {
      const threshold = 0.05 / Number(tests);
      panel.querySelector('output').textContent = decimal.format(0.05) + ' ÷ ' + decimal.format(tests) + ' = ' + decimal.format(threshold);
      panel.querySelector('[data-pass]').hidden = 0.001 > threshold;
      panel.querySelector('[data-fail]').hidden = 0.001 <= threshold;
    }
  }));
  panel.classList.add('interactive');
});

const toc = document.querySelector('.study .article-toc');
if (toc) {
  const toggle = toc.querySelector('button');
  const sections = [...toc.querySelectorAll('a[href^="#"]')];
  const targets = sections.map(a => document.getElementById(a.hash.slice(1)));
  function expand(open) {
    toggle.setAttribute('aria-expanded',String(open));
  }
  toggle.addEventListener('click', () => expand(toggle.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('click', event => {
    if (!toc.contains(event.target) || event.target.closest('a')) expand(false);
  });
  toc.addEventListener('focusout', event => {
    if (event.relatedTarget && !toc.contains(event.relatedTarget)) expand(false);
  });
  toc.addEventListener('keydown', event => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      expand(false);
      toggle.focus();
    }
  });
  toc.classList.add('interactive');
  let active = -1;
  function markSection() {
    let next = 0;
    for (let i=1; i<targets.length; i++) {
      if (targets[i].getBoundingClientRect().top <= innerHeight * 0.28) next = i;
    }
    if (innerHeight + scrollY >= document.documentElement.scrollHeight-2) next = sections.length-1;
    if (next === active) return;
    sections[active]?.removeAttribute('aria-current');
    sections[next].setAttribute('aria-current','location');
    active = next;
  }
  window.addEventListener('scroll', markSection, {passive:true});
  window.addEventListener('resize', markSection);
  markSection();
}

const sum = document.querySelector('.delta-demo');
if (sum) {
  const inputs = [...sum.querySelectorAll('input')];
  const refresh = () => {
    const terms = inputs.filter(input => input.checked).map(input => Number(input.value));
    const total = terms.reduce((a,b) => a+b,0);
    sum.querySelector('output').textContent = terms.length ? terms.join(' + ') + ' = ' + total : '0';
    sum.querySelector('.track div').style.width = total / 3 * 100 + '%';
  };
  sum.addEventListener('change',refresh);
  refresh();
  sum.classList.add('interactive');
}
