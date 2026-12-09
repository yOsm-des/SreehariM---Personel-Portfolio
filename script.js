(function () {
  'use strict';

  var root = document.documentElement;
  var themeToggle = document.getElementById('theme-toggle');
  var mobileMenuBtn = document.getElementById('mobile-menu-btn');
  var navLinks = document.getElementById('nav-links');
  var popup = document.getElementById('cloud-dancer-popup');
  var popupClose = document.getElementById('popup-close');
  var copyEmailBtn = document.getElementById('copy-email-btn');
  var emailText = document.getElementById('email-text');
  var connectForm = document.getElementById('connect-form');
  var formStatus = document.getElementById('form-status');
  var yearEl = document.getElementById('year');

  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // ---------------------------------------------------------------------------
  // Theme Switcher (Light Cloud Dancer <-> Dark)
  // ---------------------------------------------------------------------------
  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    if (themeToggle) {
      themeToggle.setAttribute('aria-checked', String(theme === 'dark'));
    }
    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch (e) {}
  }

  var initialTheme = root.getAttribute('data-theme') || 'light';
  applyTheme(initialTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      var current = root.getAttribute('data-theme');
      var next = current === 'dark' ? 'light' : 'dark';
      applyTheme(next);
    });
  }

  // ---------------------------------------------------------------------------
  // Mobile Navigation Menu
  // ---------------------------------------------------------------------------
  if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener('click', function () {
      var isOpen = navLinks.classList.toggle('is-open');
      mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('is-open');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ---------------------------------------------------------------------------
  // Transparent Cloud Dancer 2026 Pop-Up Dismiss
  // ---------------------------------------------------------------------------
  if (popup && popupClose) {
    try {
      if (sessionStorage.getItem('cloud-dancer-dismissed') === 'true') {
        popup.classList.add('is-hidden');
      }
    } catch (e) {}

    popupClose.addEventListener('click', function () {
      popup.classList.add('is-hidden');
      try {
        sessionStorage.setItem('cloud-dancer-dismissed', 'true');
      } catch (e) {}
    });
  }

  // ---------------------------------------------------------------------------
  // Copy Email to Clipboard
  // ---------------------------------------------------------------------------
  if (copyEmailBtn && emailText) {
    copyEmailBtn.addEventListener('click', function () {
      var email = emailText.textContent.trim();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(function () {
          copyEmailBtn.textContent = 'Copied!';
          setTimeout(function () {
            copyEmailBtn.textContent = 'Copy';
          }, 1800);
        });
      }
    });
  }

  // ---------------------------------------------------------------------------
  // Contact Form Client-Side Feedback
  // ---------------------------------------------------------------------------
  if (connectForm && formStatus) {
    connectForm.addEventListener('submit', function (event) {
      event.preventDefault();
      var nameInput = document.getElementById('sender-name');
      var emailInput = document.getElementById('sender-email');
      var msgInput = document.getElementById('sender-message');

      if (!nameInput.value.trim() || !emailInput.value.trim() || !msgInput.value.trim()) {
        formStatus.textContent = 'Please fill in your name, email, and message.';
        return;
      }

      formStatus.textContent =
        'Thanks, ' + nameInput.value.trim() + '! Your message is ready — connect your form backend or email link to send live.';
      connectForm.reset();
    });
  }

  // ---------------------------------------------------------------------------
  // Scroll Reveal & Active Navigation Highlight
  // ---------------------------------------------------------------------------
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealEls.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add('is-visible');
    });
  }

  var sections = document.querySelectorAll('main section[id]');
  var navItems = document.querySelectorAll('.nav-link');

  if ('IntersectionObserver' in window && sections.length && navItems.length) {
    var navObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var id = entry.target.getAttribute('id');
            navItems.forEach(function (link) {
              link.classList.toggle('active', link.getAttribute('href') === '#' + id);
            });
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    sections.forEach(function (sec) {
      navObserver.observe(sec);
    });
  }
})();
