/* ==========================================================
   Shared header, footer, menu, animations, lightbox, analytics.
   Edit the menu or your social links here, once, for all pages.
   ========================================================== */

// 1) VISITOR STATS — after you sign up at goatcounter.com, put your code here.
//    Example: if your dashboard is https://anas.goatcounter.com, use 'anas'.
const GOATCOUNTER_CODE = 'YOUR-GOATCOUNTER-CODE';

// 2) MENU
const NAV = [
  ['index.html', 'Home'],
  ['research.html', 'Research'],
  ['publications.html', 'Publications'],
  ['experience.html', 'Experience'],
  ['projects.html', 'Projects'],
  ['leadership.html', 'Leadership'],
  ['cad-simulation.html', 'CAD & Simulation'],
  ['background.html', 'Education & Skills'],
];

// 3) CONTACT LINKS
const LINKS = {
  email: 'mailto:anas.alrafin@gmail.com',
  linkedin: 'https://www.linkedin.com/in/anas-al-rafin-828640190/',
  researchgate: 'https://www.researchgate.net/profile/Anas-Al-Rafin',
};

// ---------------------------------------------------------------------------
document.documentElement.classList.add('js');
const here = location.pathname.split('/').pop() || 'index.html';

const icons = {
  email: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm9 7.2L4 7.3V17h16V7.3l-8 4.9ZM5.6 7 12 10.9 18.4 7H5.6Z"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.5h4V21H3V9.5Zm6.5 0h3.8v1.6h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.65 4.77 6.1V21h-4v-5.2c0-1.24-.02-2.84-1.73-2.84-1.73 0-2 1.35-2 2.75V21h-4V9.5Z"/></svg>',
  researchgate: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 3h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Zm9.6 13.6c-.9-.3-1.6-1.3-2.4-2.6 1.1-.4 1.8-1.3 1.8-2.4 0-1.6-1.3-2.5-3.1-2.5-.8 0-1.8.1-2.6.1v.4c.6.1.7.2.7.8v5.1c0 .6-.1.7-.7.8v.4h3.1v-.4c-.7-.1-.8-.2-.8-.8v-1.9h.8c1 1.6 1.8 3.1 3.4 3.1h.7l.1-.1Zm-4.8-3.5V9c.3 0 .6-.1.9-.1 1.1 0 1.7.6 1.7 1.9 0 1.5-.8 2.2-2.1 2.2l-.5.1Zm8.7-6.6c-1.4 0-2 .9-2 2.2 0 1.3.7 2.1 1.9 2.1.6 0 1.1-.2 1.5-.4V9.3h-1.5v.5h.7v.9c-.2.1-.4.1-.6.1-.8 0-1.2-.7-1.2-1.7s.5-1.6 1.2-1.6c.4 0 .8.2 1.2.6l.3-.6c-.4-.3-.9-.5-1.5-.5Z"/></svg>',
};

function header() {
  const links = NAV.map(([href, label]) =>
    `<a href="${href}"${href === here ? ' aria-current="page"' : ''}>${label}</a>`).join('');
  return `<a class="skip" href="#main">Skip to content</a>
  <header class="site-header"><div class="wrap">
    <a class="brand" href="index.html"><span class="brand-mark">AR</span>Anas Al Rafin</a>
    <button class="nav-toggle" aria-label="Open menu" aria-expanded="false"><span></span><span></span><span></span></button>
    <nav class="nav" aria-label="Main">${links}</nav>
  </div></header>`;
}

function footer() {
  const s = Object.entries(LINKS).map(([k, v]) =>
    `<a href="${v}" ${k === 'email' ? '' : 'target="_blank" rel="noopener"'} aria-label="${k}">${icons[k]}</a>`).join('');
  return `<footer class="site-footer"><div class="wrap">
    <span>© ${new Date().getFullYear()} Anas Al Rafin. All rights reserved.</span>
    <div class="socials">${s}</div>
  </div></footer>`;
}

document.body.insertAdjacentHTML('afterbegin', header());
document.body.insertAdjacentHTML('beforeend', footer());

// Mobile menu
const toggle = document.querySelector('.nav-toggle');
toggle.addEventListener('click', () => {
  const open = document.body.classList.toggle('nav-open');
  toggle.setAttribute('aria-expanded', open);
});
document.querySelectorAll('.nav a').forEach(a => a.addEventListener('click', () => document.body.classList.remove('nav-open')));

// Jump to #section links reliably (the header is added by this script, after the browser's own jump)
if (location.hash.length > 1) {
  const jump = () => document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView({ behavior: 'instant' });
  requestAnimationFrame(jump);
  addEventListener('load', jump, { once: true });
  document.fonts?.ready.then(jump);
}

// Reveal on scroll
const io = 'IntersectionObserver' in window && new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
document.querySelectorAll('.reveal').forEach(el => io ? io.observe(el) : el.classList.add('in'));

// Lightbox: any link with [data-lb] opens its image large. Arrows move within the same group.
const lbLinks = [...document.querySelectorAll('a[data-lb]')];
if (lbLinks.length) {
  const dlg = document.createElement('dialog');
  dlg.className = 'lightbox';
  dlg.innerHTML = `<div class="lb-inner"><div><img alt=""><p></p></div></div>
    <button class="lb-btn lb-close" aria-label="Close">✕</button>
    <button class="lb-btn lb-prev" aria-label="Previous">‹</button>
    <button class="lb-btn lb-next" aria-label="Next">›</button>`;
  document.body.append(dlg);
  const img = dlg.querySelector('img'), cap = dlg.querySelector('p');
  let group = [], idx = 0;
  const show = i => {
    idx = (i + group.length) % group.length;
    const a = group[idx], t = a.querySelector('img');
    img.src = a.href; img.alt = t ? t.alt : ''; cap.textContent = t ? t.alt : '';
    dlg.querySelector('.lb-prev').hidden = dlg.querySelector('.lb-next').hidden = group.length < 2;
  };
  lbLinks.forEach(a => a.addEventListener('click', ev => {
    ev.preventDefault();
    const box = a.closest('[data-lb-group]') || document.body;
    group = [...box.querySelectorAll('a[data-lb]')];
    show(group.indexOf(a)); dlg.showModal();
  }));
  dlg.querySelector('.lb-close').onclick = () => dlg.close();
  dlg.querySelector('.lb-prev').onclick = () => show(idx - 1);
  dlg.querySelector('.lb-next').onclick = () => show(idx + 1);
  dlg.addEventListener('click', e => { if (e.target.classList.contains('lb-inner')) dlg.close(); });
  dlg.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') show(idx - 1); if (e.key === 'ArrowRight') show(idx + 1); });
}

// Visitor stats (GoatCounter: free, no cookies, no banner needed). Skipped on your own computer.
if (GOATCOUNTER_CODE && !GOATCOUNTER_CODE.startsWith('YOUR-') && !/^(localhost|127\.)/.test(location.hostname)) {
  const s = document.createElement('script');
  s.async = true;
  s.src = 'https://gc.zgo.at/count.js';
  s.dataset.goatcounter = `https://${GOATCOUNTER_CODE}.goatcounter.com/count`;
  document.body.append(s);
}
