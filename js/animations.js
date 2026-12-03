/**
 * ==========================================================================
 * RAWAN FARGHALY | UI/UX DESIGNER PORTFOLIO
 * Animations, Preloader, Typing Effect, Scroll Reveal & Custom Cursor
 * ==========================================================================
 */

(function () {
  const prefersReducedMotion = () =>
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 1. Preloader */
  function initPreloader() {
    const preloader = document.getElementById('preloader');
    if (!preloader) return;

    const hidePreloader = () => {
      preloader.classList.add('is-hidden');
      setTimeout(() => {
        preloader.setAttribute('aria-hidden', 'true');
      }, 600);
    };

    if (prefersReducedMotion()) {
      hidePreloader();
      return;
    }

    if (document.readyState === 'complete') {
      setTimeout(hidePreloader, 450);
    } else {
      window.addEventListener('load', () => setTimeout(hidePreloader, 450), { once: true });
      // Fallback safeguard in case external fonts take too long
      setTimeout(hidePreloader, 2200);
    }
  }

  /* 2. Typing Text Animation */
  let typingTimer = null;

  function initTypingAnimation() {
    const el = document.getElementById('typingText');
    if (!el || !window.PortfolioI18n) return;

    if (typingTimer) {
      clearTimeout(typingTimer);
      typingTimer = null;
    }

    const phrases = window.PortfolioI18n.t('hero.typingPhrases') || [
      'User-Centered Experiences'
    ];

    if (prefersReducedMotion()) {
      el.textContent = phrases[0];
      return;
    }

    let phraseIndex = 0;
    let charIndex = phrases[0].length;
    let isDeleting = true;

    el.textContent = phrases[0];

    function step() {
      const currentPhrase = phrases[phraseIndex];

      if (isDeleting) {
        charIndex = Math.max(0, charIndex - 1);
        el.textContent = currentPhrase.slice(0, charIndex);

        if (charIndex === 0) {
          isDeleting = false;
          phraseIndex = (phraseIndex + 1) % phrases.length;
          typingTimer = setTimeout(step, 380);
          return;
        }
        typingTimer = setTimeout(step, 42);
      } else {
        charIndex = Math.min(currentPhrase.length, charIndex + 1);
        el.textContent = currentPhrase.slice(0, charIndex);

        if (charIndex === currentPhrase.length) {
          isDeleting = true;
          typingTimer = setTimeout(step, 2100);
          return;
        }
        typingTimer = setTimeout(step, 68);
      }
    }

    typingTimer = setTimeout(step, 1800);
  }

  /* 3. Scroll-Triggered Reveal & Skill Indicator Animations */
  function initScrollReveals() {
    const revealTargets = document.querySelectorAll(
      '.reveal-up, .reveal-left, .reveal-right, .reveal-scale'
    );
    const skillCards = document.querySelectorAll('.skill-card');

    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      revealTargets.forEach((el) => el.classList.add('is-visible'));
      skillCards.forEach((el) => el.classList.add('is-animated'));
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -40px 0px' }
    );

    revealTargets.forEach((el) => revealObserver.observe(el));

    const skillObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-animated');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.25 }
    );

    skillCards.forEach((card, index) => {
      card.style.transitionDelay = `${(index % 6) * 0.06}s`;
      skillObserver.observe(card);
    });
  }

  /* 4. Reusable Animated Counter Utility (Activates only on real [data-counter-target] values) */
  function initAnimatedCounters() {
    const counters = document.querySelectorAll('[data-counter-target]');
    if (!counters.length) return;

    const animateValue = (el) => {
      const target = Number(el.getAttribute('data-counter-target'));
      if (!Number.isFinite(target)) return;

      if (prefersReducedMotion()) {
        el.textContent = String(target);
        return;
      }

      const duration = 1200;
      const startTime = performance.now();

      function tick(now) {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = String(Math.round(target * eased));
        if (progress < 1) {
          requestAnimationFrame(tick);
        }
      }

      requestAnimationFrame(tick);
    };

    if (!('IntersectionObserver' in window)) {
      counters.forEach(animateValue);
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateValue(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );

    counters.forEach((c) => observer.observe(c));
  }

  /* 5. Custom Animated Cursor on Desktop */
  function initCustomCursor() {
    const cursor = document.getElementById('customCursor');
    if (!cursor || prefersReducedMotion()) return;

    const supportsFinePointer =
      window.matchMedia &&
      window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    if (!supportsFinePointer) return;

    const dot = cursor.querySelector('.cursor-dot');
    const ring = cursor.querySelector('.cursor-ring');
    if (!dot || !ring) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let isInitialized = false;

    const interactiveSelector =
      'a, button, input, textarea, .project-card, .service-card, .exp-card, .pricing-card';

    window.addEventListener(
      'mousemove',
      (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        if (!isInitialized) {
          ringX = mouseX;
          ringY = mouseY;
          cursor.classList.add('is-enabled');
          isInitialized = true;
        }
        dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      },
      { passive: true }
    );

    document.addEventListener('mouseover', (e) => {
      if (e.target.closest(interactiveSelector)) {
        cursor.classList.add('is-hovering');
      }
    });

    document.addEventListener('mouseout', (e) => {
      if (e.target.closest(interactiveSelector)) {
        cursor.classList.remove('is-hovering');
      }
    });

    document.addEventListener('mouseleave', () => {
      cursor.classList.remove('is-enabled');
      isInitialized = false;
    });

    function renderRing() {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      requestAnimationFrame(renderRing);
    }

    requestAnimationFrame(renderRing);
  }

  /* 6. Subtle Magnetic CTA Micro-Interaction on Desktop */
  function initMagneticButtons() {
    if (prefersReducedMotion()) return;
    const finePointer =
      window.matchMedia &&
      window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!finePointer) return;

    document.addEventListener('mousemove', (e) => {
      const btn = e.target.closest('.btn-magnetic');
      if (!btn) return;
      const rect = btn.getBoundingClientRect();
      const offsetX = (e.clientX - (rect.left + rect.width / 2)) * 0.12;
      const offsetY = (e.clientY - (rect.top + rect.height / 2)) * 0.12;
      btn.style.transform = `translate3d(${offsetX}px, ${offsetY}px, 0)`;
    });

    document.addEventListener('mouseout', (e) => {
      const btn = e.target.closest('.btn-magnetic');
      if (btn && !btn.contains(e.relatedTarget)) {
        btn.style.transform = '';
      }
    });
  }

  document.addEventListener('portfolio:languagechange', () => {
    initTypingAnimation();
  });

  window.PortfolioAnimations = {
    init() {
      initPreloader();
      initTypingAnimation();
      initScrollReveals();
      initAnimatedCounters();
      initCustomCursor();
      initMagneticButtons();
    }
  };
})();
