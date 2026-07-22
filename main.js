/* ── NAV SCROLL — revela el logo del navbar recién al scrollear
     (el hero ya muestra el logo grande, evita duplicarlo) ──── */
const navbar = document.getElementById('navbar');
const hamburgerBtn = document.querySelector('.hamburger');
const wapFloat = document.querySelector('.wap-float');
window.addEventListener('scroll', () => {
  const scrolled = window.scrollY > 10;
  if (navbar) navbar.classList.toggle('scrolled', scrolled);
  if (hamburgerBtn) hamburgerBtn.classList.toggle('scrolled', scrolled);
  const showFloat = window.scrollY > 400;
  if (wapFloat) wapFloat.classList.toggle('visible', showFloat);
});

/* ── FAQ ────────────────────────────────────────────────── */
function toggleFaq(el) {
  const item = el.closest('.faq-item');
  item.classList.toggle('open');
}

/* ── MOBILE MENU ────────────────────────────────────────── */
function toggleMenu() {
  const menu = document.getElementById('mobileMenu');
  const hamburger = document.querySelector('.hamburger');
  if (menu) menu.classList.toggle('open');
  if (hamburger) hamburger.classList.toggle('open');
  document.body.style.overflow = menu && menu.classList.contains('open') ? 'hidden' : '';
}

/* ── REVEALS ────────────────────────────────────────────── */
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      revealObs.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
  revealObs.observe(el);
});

/* ── COUNTUP ────────────────────────────────────────────── */
function countUp(el) {
  const target = +el.dataset.target;
  const suffix = el.dataset.suffix || '';
  const duration = 1800;
  const step = target / (duration / 16);
  let current = 0;
  const timer = setInterval(() => {
    current += step;
    if (current >= target) { current = target; clearInterval(timer); }
    el.textContent = Math.floor(current) + suffix;
  }, 16);
}

const counterObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      countUp(e.target);
      counterObs.unobserve(e.target);
    }
  });
}, { threshold: 0.4 });

document.querySelectorAll('[data-target]').forEach(el => {
  counterObs.observe(el);
});
