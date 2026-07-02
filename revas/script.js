/* ==========================================================
   Revas Tech — Interactivity
   ========================================================== */

// 1. Sticky navbar background on scroll
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 20) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');
});

// 2. Mobile menu toggle
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});
// Close mobile menu when link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// 3. Reveal-on-scroll animations
const revealTargets = document.querySelectorAll(
  '.section-header, .card, .mini-card, .two-col .col, .hero-left, .hero-right'
);
revealTargets.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealTargets.forEach(el => observer.observe(el));

// 4. Contact form handler (demo — no backend)
const form = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const original = submitBtn.textContent;
  submitBtn.textContent = 'Message Sent ✓';
  submitBtn.style.background = '#7FFF00';
  form.reset();
  setTimeout(() => {
    submitBtn.textContent = original;
  }, 3000);
});
