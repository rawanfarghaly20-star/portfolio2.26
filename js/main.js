/**
 * ==========================================================================
 * RAWAN FARGHALY | UI/UX DESIGNER PORTFOLIO
 * Main Entry Point: Navigation, Scroll Spy, Carousel, CV Check & Language
 * ==========================================================================
 */

(function () {
  let toastTimeout = null;

  function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;

    toast.textContent = message;
    toast.hidden = false;

    if (toastTimeout) clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toast.hidden = true;
    }, 4500);
  }

  /* Sticky Header & Scroll Spy Active Navigation Link */
  function initNavigation() {
    const header = document.getElementById('siteHeader');
    const navMenu = document.getElementById('navMenu');
    const hamburger = document.getElementById('navHamburger');
    const navLinks = Array.from(document.querySelectorAll('.nav-link'));
    const sections = Array.from(document.querySelectorAll('main > section[id]'));

    const closeMenu = () => {
      if (!navMenu || !hamburger) return;
      navMenu.classList.remove('is-open');
      hamburger.classList.remove('is-active');
      hamburger.setAttribute('aria-expanded', 'false');
    };

    if (hamburger && navMenu) {
      hamburger.addEventListener('click', () => {
        const isOpen = navMenu.classList.toggle('is-open');
        hamburger.classList.toggle('is-active', isOpen);
        hamburger.setAttribute('aria-expanded', String(isOpen));
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeMenu();
      });

      document.addEventListener('click', (e) => {
        if (
          navMenu.classList.contains('is-open') &&
          !navMenu.contains(e.target) &&
          !hamburger.contains(e.target)
        ) {
          closeMenu();
        }
      });
    }

    navLinks.forEach((link) => {
      link.addEventListener('click', () => closeMenu());
    });

    const updateActiveNav = () => {
      const scrollPos = window.scrollY;
      if (header) {
        header.classList.toggle('is-scrolled', scrollPos > 20);
      }

      const offset = (header ? header.offsetHeight : 78) + 90;
      let activeId = sections[0] ? sections[0].id : 'home';

      for (const section of sections) {
        if (scrollPos + offset >= section.offsetTop) {
          activeId = section.id;
        }
      }

      // Highlight Contact when near page bottom
      if (window.innerHeight + scrollPos >= document.documentElement.scrollHeight - 40) {
        activeId = 'contact';
      }

      navLinks.forEach((link) => {
        const isActive = link.getAttribute('data-section') === activeId;
        link.classList.toggle('active', isActive);
        if (isActive) {
          link.setAttribute('aria-current', 'page');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    };

    window.addEventListener('scroll', updateActiveNav, { passive: true });
    updateActiveNav();
  }

  /* Language Toggle (EN / AR) */
  function initLanguageSwitcher() {
    const toggleBtn = document.getElementById('langToggle');
    const savedLang = window.PortfolioI18n.getCurrentLang();
    window.PortfolioI18n.applyLanguage(savedLang);

    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        const current = window.PortfolioI18n.getCurrentLang();
        const next = current === 'en' ? 'ar' : 'en';
        window.PortfolioI18n.applyLanguage(next);
      });
    }
  }

  /* Testimonials Carousel (RTL & Touch Swipe Aware) */
  function initTestimonialsCarousel() {
    const track = document.getElementById('carouselTrack');
    const prevBtn = document.getElementById('carouselPrev');
    const nextBtn = document.getElementById('carouselNext');
    const dotsContainer = document.getElementById('carouselDots');
    const carousel = document.getElementById('testimonialCarousel');
    if (!track || !dotsContainer) return;

    const slides = Array.from(track.children);
    let currentIndex = 0;

    // Build dots
    dotsContainer.innerHTML = slides
      .map(
        (_, i) =>
          `<button type="button" class="carousel-dot ${i === 0 ? 'active' : ''}" role="tab" aria-selected="${i === 0}" aria-label="Slide ${i + 1}" data-index="${i}"></button>`
      )
      .join('');

    const dots = Array.from(dotsContainer.querySelectorAll('.carousel-dot'));

    const updateSlide = (index) => {
      currentIndex = (index + slides.length) % slides.length;
      const isRtl = document.documentElement.dir === 'rtl';
      const offset = isRtl ? currentIndex * 100 : -currentIndex * 100;
      track.style.transform = `translate3d(${offset}%, 0, 0)`;

      dots.forEach((dot, i) => {
        const active = i === currentIndex;
        dot.classList.toggle('active', active);
        dot.setAttribute('aria-selected', String(active));
      });
    };

    if (prevBtn) {
      prevBtn.addEventListener('click', () => updateSlide(currentIndex - 1));
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => updateSlide(currentIndex + 1));
    }

    dots.forEach((dot) => {
      dot.addEventListener('click', () => {
        const idx = Number(dot.getAttribute('data-index'));
        updateSlide(idx);
      });
    });

    // Touch swipe support
    let touchStartX = 0;
    if (carousel) {
      carousel.addEventListener(
        'touchstart',
        (e) => {
          touchStartX = e.changedTouches[0].clientX;
        },
        { passive: true }
      );

      carousel.addEventListener(
        'touchend',
        (e) => {
          const deltaX = e.changedTouches[0].clientX - touchStartX;
          if (Math.abs(deltaX) > 45) {
            const isRtl = document.documentElement.dir === 'rtl';
            const goNext = isRtl ? deltaX > 0 : deltaX < 0;
            updateSlide(goNext ? currentIndex + 1 : currentIndex - 1);
          }
        },
        { passive: true }
      );
    }

    document.addEventListener('portfolio:languagechange', () => updateSlide(currentIndex));
  }

  /* Pricing CTA Pre-fills Contact Subject */
  function initPricingShortcuts() {
    const pricingBtns = document.querySelectorAll('.pricing-cta');
    const subjectInput = document.getElementById('subject');
    if (!pricingBtns.length || !subjectInput) return;

    pricingBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const pkg = btn.getAttribute('data-package') || '';
        const prefix = window.PortfolioI18n.t('contact.packageSubjectPrefix') || 'Inquiry: ';
        subjectInput.value = `${prefix}${pkg}`;
      });
    });
  }

  /* Safe CV Download Handler */
  function initCvDownload() {
    const cvBtn = document.getElementById('downloadCvBtn');
    if (!cvBtn) return;

    cvBtn.addEventListener('click', async (e) => {
      // On HTTP/HTTPS, verify PDF exists so user doesn't hit a raw 404
      if (window.location.protocol.startsWith('http')) {
        e.preventDefault();
        const cvUrl = cvBtn.getAttribute('href');
        try {
          const res = await fetch(cvUrl, { method: 'HEAD' });
          if (res.ok) {
            const tempLink = document.createElement('a');
            tempLink.href = cvUrl;
            tempLink.download = 'Rawan-Farghaly-CV.pdf';
            document.body.appendChild(tempLink);
            tempLink.click();
            tempLink.remove();
          } else {
            showToast(window.PortfolioI18n.t('cv.missingToast'));
          }
        } catch {
          showToast(window.PortfolioI18n.t('cv.missingToast'));
        }
      }
    });
  }

  /* Bootstrap */
  document.addEventListener('DOMContentLoaded', () => {
    const yearEl = document.getElementById('currentYear');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }

    initLanguageSwitcher();
    window.PortfolioProjects.renderProjects();
    initNavigation();
    initTestimonialsCarousel();
    initPricingShortcuts();
    initCvDownload();
    window.PortfolioContact.init();
    window.PortfolioAnimations.init();
  });
})();
