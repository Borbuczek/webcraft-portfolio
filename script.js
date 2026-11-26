(() => {
  'use strict';

  // PODMIEŃ TEN ADRES NA SWÓJ, ZANIM OPUBLIKUJESZ PORTFOLIO.
  const CONTACT_EMAIL = 'kontakt.webcraft@gmail.com';

  const emailLink = document.querySelector('#email-link');
  if (emailLink) {
    emailLink.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Zapytanie o stronę internetową')}`;
    if (CONTACT_EMAIL.includes('PRZYKLAD')) {
      emailLink.addEventListener('click', (event) => {
        event.preventDefault();
        alert('Uzupełnij swój adres e-mail w pliku script.js (zmienna CONTACT_EMAIL), aby przycisk kontaktowy działał.');
      });
    }
  }

  const year = document.querySelector('#year');
  if (year) year.textContent = new Date().getFullYear();

  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.site-nav');
  const closeMenu = () => {
    if (!toggle || !nav) return;
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Otwórz menu');
    nav.classList.remove('open');
    document.body.classList.remove('menu-open');
  };

  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const isOpen = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!isOpen));
      toggle.setAttribute('aria-label', isOpen ? 'Otwórz menu' : 'Zamknij menu');
      nav.classList.toggle('open', !isOpen);
      document.body.classList.toggle('menu-open', !isOpen);
    });
    nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
    window.addEventListener('resize', () => { if (window.innerWidth > 600) closeMenu(); });
    document.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeMenu(); });
  }
})();
