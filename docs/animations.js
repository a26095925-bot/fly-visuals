(() => {
  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => Array.from(document.querySelectorAll(selector));
  const reducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  function init() {
    document.body.classList.add('site-ready');
    const sections = $$('.section, .site-footer');
    if (!reducedMotion() && 'IntersectionObserver' in window) {
      sections.forEach((section) => section.classList.add('reveal'));
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -40px' });
      sections.forEach((section) => observer.observe(section));
    } else {
      sections.forEach((section) => section.classList.add('is-visible'));
    }

    const navLinks = $$('.site-header nav a[href^="#"]');
    const navSections = navLinks
      .map((link) => $(link.getAttribute('href')))
      .filter(Boolean);
    let ticking = false;
    const updateActiveLink = () => {
      ticking = false;
      let current = null;
      navSections.forEach((section) => {
        if (section.getBoundingClientRect().top <= 180) current = section.id;
      });
      navLinks.forEach((link) => {
        link.classList.toggle('is-active', link.getAttribute('href') === `#${current || ''}`);
      });
    };
    const requestActiveUpdate = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(updateActiveLink);
    };
    window.addEventListener('scroll', requestActiveUpdate, { passive: true });
    updateActiveLink();

    const mockItems = $$('.mock-sidebar span');
    if (mockItems.length > 1 && !reducedMotion()) {
      let active = 0;
      window.setInterval(() => {
        active = (active + 1) % mockItems.length;
        mockItems.forEach((item, index) => item.classList.toggle('active', index === active));
      }, 1800);
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
