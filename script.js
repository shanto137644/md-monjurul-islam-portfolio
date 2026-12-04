'use strict';
const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
const year = new Date().getFullYear();
$('#year').textContent = year;
$('#yearFooter').textContent = year;

const themeToggle = $('#themeToggle');
const savedTheme = localStorage.getItem('shanto-portfolio-theme');
if (savedTheme === 'dark') document.body.classList.add('dark');
function updateThemeLabel() {
  const dark = document.body.classList.contains('dark');
  themeToggle.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
  $('span', themeToggle).textContent = dark ? 'Switch to light mode' : 'Switch appearance';
}
updateThemeLabel();
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  localStorage.setItem('shanto-portfolio-theme', document.body.classList.contains('dark') ? 'dark' : 'light');
  updateThemeLabel();
});

const menuToggle = $('#menuToggle');
const mobileNav = $('#mobileNav');
menuToggle.addEventListener('click', () => {
  const open = mobileNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});
$$('#mobileNav a').forEach(a => a.addEventListener('click', () => {
  mobileNav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open navigation');
}));

const progressBar = $('#progressBar');
let ticking = false;
function updateProgress() {
  const total = document.documentElement.scrollHeight - window.innerHeight;
  progressBar.style.width = (total > 0 ? Math.min(100, window.scrollY / total * 100) : 0) + '%';
  ticking = false;
}
window.addEventListener('scroll', () => {
  if (!ticking) {
    requestAnimationFrame(updateProgress);
    ticking = true;
  }
}, { passive: true });
updateProgress();

const revealTargets = $$('.section-label, .hero-main, .two-col, .facts, .intro-row, .skill-list article, .timeline article, .project-card, .education, .contact-body');
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  }), { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
  revealTargets.forEach(el => el.classList.add('reveal') || revealObserver.observe(el));
} else {
  revealTargets.forEach(el => el.classList.add('visible'));
}

const sections = $$('main section[id]');
const navLinks = $$('.side-nav a');
if ('IntersectionObserver' in window && sections.length && navLinks.length) {
  const navObserver = new IntersectionObserver(entries => entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    navLinks.forEach(link => {
      const active = link.getAttribute('href') === '#' + entry.target.id;
      link.classList.toggle('active', active);
      if (active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }), { rootMargin: '-35% 0px -55% 0px' });
  sections.forEach(section => navObserver.observe(section));
}
