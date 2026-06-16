/* =========================================================
   RETIRO RENACER — JavaScript principal
   Comportamiento: navbar, menú móvil, scroll reveals y tabs
   ========================================================= */

(function () {
  'use strict';

  /* ---------- 1. NAVBAR con sombra al hacer scroll ---------- */
  const navbar = document.getElementById('navbar');
  const handleNavScroll = () => {
    if (window.scrollY > 30) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
  };
  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll();

  /* ---------- 2. Menú móvil (hamburguesa) ---------- */
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');

  const closeMenu = () => {
    navMenu.classList.remove('open');
    navToggle.classList.remove('active');
    navToggle.setAttribute('aria-expanded', 'false');
  };

  navToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    navToggle.classList.toggle('active');
    navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  // Cerrar el menú al hacer click en un enlace (móvil)
  navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // Cerrar al hacer click fuera
  document.addEventListener('click', (e) => {
    if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
      closeMenu();
    }
  });

  /* ---------- 3. Tabs de la agenda ---------- */
  const tabs = document.querySelectorAll('.agenda-tab');
  const days = document.querySelectorAll('.agenda-day');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.day;
      tabs.forEach(t => t.classList.remove('active'));
      days.forEach(d => d.classList.remove('active'));
      tab.classList.add('active');
      document.querySelector(`.agenda-day[data-day="${target}"]`).classList.add('active');
    });
  });

  /* ---------- 4. Scroll reveal (IntersectionObserver) ---------- */
  const reveals = document.querySelectorAll('.reveal');

  // Cascada automática de delays para hijos directos de grids
  document.querySelectorAll('.cards-grid, .testimonials-grid, .info-grid, .gallery-grid, .about-features').forEach(container => {
    Array.from(container.children).forEach((child, i) => {
      if (child.classList.contains('reveal') && i < 4) {
        child.classList.add(`reveal-delay-${i + 1}`);
      }
    });
  });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -60px 0px'
    });

    reveals.forEach(el => observer.observe(el));
  } else {
    // Fallback para navegadores sin IntersectionObserver
    reveals.forEach(el => el.classList.add('visible'));
  }

  /* ---------- 5. Año dinámico en el footer ---------- */
  const yearEl = document.querySelector('.footer-bottom p');
  if (yearEl) {
    yearEl.textContent = yearEl.textContent.replace('2026', new Date().getFullYear());
  }

  /* ---------- 6. Smooth scroll para Safari y navegadores antiguos ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#' || targetId.length < 2) return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const offset = 70;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

})();
