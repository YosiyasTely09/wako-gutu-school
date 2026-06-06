// General Wako Gutu School - Main JavaScript

document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initForms();
  setActiveNav();
});

function initMobileNav() {
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.querySelector('.nav-menu');

  if (!toggle || !menu) return;

  toggle.addEventListener('click', () => {
    menu.classList.toggle('open');
    toggle.setAttribute('aria-expanded', menu.classList.contains('open'));
  });

  menu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => menu.classList.remove('open'));
  });
}

function setActiveNav() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-menu a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}

function initForms() {
  const contactForm = document.getElementById('contact-form');
  const admissionForm = document.getElementById('admission-form');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      showAlert('contact-alert', 'Thank you! Your message has been received. We will get back to you soon.');
      contactForm.reset();
    });
  }

  if (admissionForm) {
    admissionForm.addEventListener('submit', (e) => {
      e.preventDefault();
      showAlert('admission-alert', 'Application submitted successfully! Our admissions office will contact you within 5 business days.');
      admissionForm.reset();
    });
  }
}

function showAlert(alertId, message) {
  const alert = document.getElementById(alertId);
  if (!alert) return;
  alert.textContent = message;
  alert.classList.add('show');
  setTimeout(() => alert.classList.remove('show'), 5000);
}
