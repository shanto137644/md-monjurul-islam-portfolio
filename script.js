'use strict';
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

const year = new Date().getFullYear();
$('#year').textContent = year;
$('#yearFooter').textContent = year;

const progress = $('#progressBar');
let progressTicking = false;
function updateProgress() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = (max > 0 ? Math.min(100, window.scrollY / max * 100) : 0) + '%';
  progressTicking = false;
}
window.addEventListener('scroll', () => {
  if (!progressTicking) {
    requestAnimationFrame(updateProgress);
    progressTicking = true;
  }
}, { passive: true });
updateProgress();

const navLinks = $$('.rail-nav a');
const sections = $$('main section[id]');
if ('IntersectionObserver' in window) {
  const activeObserver = new IntersectionObserver(entries => entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    navLinks.forEach(link => {
      const active = link.getAttribute('href') === '#' + entry.target.id;
      link.classList.toggle('active', active);
      if (active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }), { rootMargin: '-38% 0px -52% 0px' });
  sections.forEach(section => activeObserver.observe(section));

  const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  }), { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
  $$('.content-section, .work-card, .experience-list article, .contact-inner').forEach(el => {
    el.classList.add('will-reveal');
    revealObserver.observe(el);
  });
} else {
  $$('.content-section, .work-card, .experience-list article, .contact-inner').forEach(el => el.classList.add('is-visible'));
}

const mobileMenu = $('#mobileMenu');
const mobileNav = $('#mobileNavPanel');
function setMobileNav(open) {
  mobileNav.hidden = !open;
  mobileMenu.setAttribute('aria-expanded', String(open));
  mobileMenu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  mobileMenu.textContent = open ? '×' : '☰';
  if (open) mobileNav.querySelector('a')?.focus();
}
mobileMenu.addEventListener('click', () => setMobileNav(mobileNav.hidden));
mobileNav.addEventListener('click', event => {
  if (event.target.closest('a')) setMobileNav(false);
});

const chatLauncher = $('#chatLauncher');
const contactPopover = $('#contactPopover');
const closePopover = $('#closePopover');
function setPopover(open) {
  contactPopover.classList.toggle('open', open);
  contactPopover.setAttribute('aria-hidden', String(!open));
  chatLauncher.setAttribute('aria-expanded', String(open));
  if (open) closePopover.focus();
  else chatLauncher.focus();
}
chatLauncher.addEventListener('click', () => setPopover(contactPopover.getAttribute('aria-hidden') === 'true'));
closePopover.addEventListener('click', () => setPopover(false));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    if (!mobileNav.hidden) {
      setMobileNav(false);
      mobileMenu.focus();
    }
    if (contactPopover.getAttribute('aria-hidden') === 'false') setPopover(false);
  }
});
document.addEventListener('click', event => {
  if (!contactPopover.contains(event.target) && !chatLauncher.contains(event.target) && contactPopover.getAttribute('aria-hidden') === 'false') {
    contactPopover.classList.remove('open');
    contactPopover.setAttribute('aria-hidden', 'true');
    chatLauncher.setAttribute('aria-expanded', 'false');
  }
});
