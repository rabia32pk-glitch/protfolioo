(function () {
  'use strict';

  /* =========================================
     1. Theme Toggle (Light / Dark)
     ========================================= */
  const themeToggle = document.getElementById('theme-toggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      if (isDark) {
        document.documentElement.removeAttribute('data-theme');
        localStorage.setItem('theme', 'light');
      } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
      }
    });
  }

  /* =========================================
     3. Mobile Navigation Drawer
     ========================================= */
  const hamburger = document.getElementById('hamburger');
  const navLinksMenu = document.getElementById('navLinks');

  function closeMobileMenu() {
    if (!hamburger || !navLinksMenu) return;
    navLinksMenu.classList.remove('is-open');
    hamburger.setAttribute('aria-expanded', 'false');
  }

  if (hamburger && navLinksMenu) {
    hamburger.addEventListener('click', () => {
      const isOpen = navLinksMenu.classList.toggle('is-open');
      hamburger.setAttribute('aria-expanded', String(isOpen));
    });

    navLinksMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMobileMenu);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeMobileMenu();
      }
    });
  }

  /* =========================================
     4. Active Section Scroll Spy
     ========================================= */
  const navItems = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');

  const setActiveNav = (id) => {
    navItems.forEach((link) => {
      const matches = link.getAttribute('href') === `#${id}`;
      link.classList.toggle('active', matches);
    });
  };

  if ('IntersectionObserver' in window && navItems.length && sections.length) {
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveNav(entry.target.getAttribute('id'));
          }
        });
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: 0 }
    );

    sections.forEach((sec) => spyObserver.observe(sec));
  }

  /* =========================================
     5. Copy Email Button
     ========================================= */
  const copyBtn = document.getElementById('copy-email-btn');
  const copyLabel = document.getElementById('copy-email-label');

  if (copyBtn && copyLabel) {
    let resetTimer;
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.dataset.email || 'rabia32pk@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
        copyLabel.textContent = 'Copied!';
      } catch {
        const temp = document.createElement('textarea');
        temp.value = email;
        temp.setAttribute('readonly', '');
        temp.style.position = 'absolute';
        temp.style.left = '-9999px';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
        copyLabel.textContent = 'Copied!';
      }

      window.clearTimeout(resetTimer);
      resetTimer = window.setTimeout(() => {
        copyLabel.textContent = 'Copy Email';
      }, 2200);
    });
  }

  /* =========================================
     6. Back to Top Button
     ========================================= */
  const backToTop = document.getElementById('back-to-top');
  if (backToTop) {
    const toggleBackToTop = () => {
      backToTop.classList.toggle('is-visible', window.scrollY > 420);
    };
    window.addEventListener('scroll', toggleBackToTop, { passive: true });
    toggleBackToTop();

    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* =========================================
     7. Scroll Reveal Animations
     ========================================= */
  const revealItems = document.querySelectorAll('.reveal');
  const revealVisibleInView = () => {
    const vh = window.innerHeight || document.documentElement.clientHeight;
    revealItems.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < vh * 0.96) {
        el.classList.add('is-visible');
      }
    });
  };

  if ('IntersectionObserver' in window && revealItems.length) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px -20px 0px' }
    );

    revealItems.forEach((el) => revealObserver.observe(el));
    revealVisibleInView();
    window.addEventListener('hashchange', revealVisibleInView);
  } else {
    revealItems.forEach((el) => el.classList.add('is-visible'));
  }

  /* =========================================
     8. Dynamic Copyright Year
     ========================================= */
  const yearEl = document.getElementById('yr');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
