const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('#site-nav');
const header = document.querySelector('[data-header]');

const setMenu = (open) => {
  if (!toggle || !nav) return;
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'بستن منو' : 'باز کردن منو');
  nav.classList.toggle('is-open', open);
};

toggle?.addEventListener('click', () => {
  setMenu(toggle.getAttribute('aria-expanded') !== 'true');
});

nav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setMenu(false));
});

document.addEventListener('click', (event) => {
  if (!toggle || !nav || toggle.getAttribute('aria-expanded') !== 'true') return;
  if (!nav.contains(event.target) && !toggle.contains(event.target)) setMenu(false);
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  setMenu(false);
  toggle?.focus();
});

window.addEventListener('resize', () => {
  if (window.innerWidth > 860) setMenu(false);
});

const updateHeader = () => {
  header?.classList.toggle('is-scrolled', window.scrollY > 12);
};

updateHeader();
window.addEventListener('scroll', updateHeader, { passive: true });

const year = document.querySelector('#current-year');
if (year) {
  year.textContent = new Intl.NumberFormat('fa-IR', { useGrouping: false }).format(new Date().getFullYear());
}
