/**
 * Luminary – script.js
 *
 * Features:
 *  1. Smooth scrolling for nav links (CSS handles it; JS provides fallback & active-link logic)
 *  2. Intersection Observer – scroll-reveal animation
 *  3. Mobile nav toggle (hamburger)
 *  4. Accessible light/dark mode toggle (persists to localStorage)
 *  5. Header shadow on scroll
 *  6. Footer year
 */

(function () {
  'use strict';

  /* =====================================================
     1. DARK / LIGHT MODE TOGGLE
     ===================================================== */
  const THEME_KEY = 'luminary-theme';
  const html       = document.documentElement;
  const themeBtn   = document.getElementById('theme-toggle');

  /**
   * Apply a theme ('light' | 'dark') to the page and update the button state.
   */
  function applyTheme(theme) {
    html.setAttribute('data-theme', theme);
    const isDark = theme === 'dark';
    themeBtn.setAttribute('aria-pressed', String(isDark));
    themeBtn.setAttribute(
      'aria-label',
      isDark ? 'Switch to light mode' : 'Switch to dark mode'
    );
  }

  /**
   * Determine the initial theme:
   *  1. Use persisted preference if available.
   *  2. Otherwise, respect the OS preference.
   */
  function getInitialTheme() {
    const stored = localStorage.getItem(THEME_KEY);
    if (stored === 'dark' || stored === 'light') return stored;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  // Bootstrap theme before any paint to avoid flash
  applyTheme(getInitialTheme());

  themeBtn.addEventListener('click', function () {
    const current = html.getAttribute('data-theme');
    const next    = current === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch (_) {
      // localStorage unavailable (e.g., private browsing)
    }
  });

  /* =====================================================
     2. MOBILE NAV TOGGLE
     ===================================================== */
  const navToggle = document.getElementById('nav-toggle');
  const navLinks  = document.getElementById('nav-links');

  function openNav() {
    navLinks.classList.add('is-open');
    navToggle.setAttribute('aria-expanded', 'true');
    navToggle.setAttribute('aria-label', 'Close navigation menu');
  }

  function closeNav() {
    navLinks.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Open navigation menu');
  }

  navToggle.addEventListener('click', function () {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    expanded ? closeNav() : openNav();
  });

  // Close nav when a link is clicked (single-page navigation)
  navLinks.querySelectorAll('.nav__link').forEach(function (link) {
    link.addEventListener('click', closeNav);
  });

  // Close nav when clicking outside
  document.addEventListener('click', function (e) {
    if (
      navLinks.classList.contains('is-open') &&
      !navLinks.contains(e.target) &&
      !navToggle.contains(e.target)
    ) {
      closeNav();
    }
  });

  // Close nav on Escape
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && navLinks.classList.contains('is-open')) {
      closeNav();
      navToggle.focus();
    }
  });

  /* =====================================================
     3. HEADER SHADOW ON SCROLL
     ===================================================== */
  const header = document.querySelector('.site-header');

  function updateHeader() {
    if (window.scrollY > 10) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();

  /* =====================================================
     4. SMOOTH SCROLLING (JS fallback for nav links)
     ===================================================== */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  /* =====================================================
     5. INTERSECTION OBSERVER – SCROLL REVEAL
     ===================================================== */
  const revealElements = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target); // animate once
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    revealElements.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    // Fallback: show all elements immediately if IntersectionObserver is not supported
    revealElements.forEach(function (el) {
      el.classList.add('is-visible');
    });
  }

  /* =====================================================
     6. FOOTER YEAR
     ===================================================== */
  const yearEl = document.getElementById('footer-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

})();
