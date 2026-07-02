// Shared behaviour across every page — mobile nav toggle.
(function () {
  const toggle = document.getElementById('navToggle');
  const links = document.getElementById('navLinks');
  if (toggle && links) {
    toggle.addEventListener('click', () => links.classList.toggle('open'));
    links.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => links.classList.remove('open'));
    });
  }
})();

// Scroll-reveal — tags common content blocks with [data-reveal] and
// fades/slides them in as they enter the viewport. Respects
// prefers-reduced-motion (handled purely in CSS).
(function () {
  const targets = document.querySelectorAll(
    '.card, .showcase-tile, .poster, .teaser-card, .gallery-tile, .tl-item, .step, .cta-band'
  );
  targets.forEach((el) => el.setAttribute('data-reveal', ''));

  if (!('IntersectionObserver' in window) || targets.length === 0) {
    targets.forEach((el) => el.classList.add('in-view'));
    return;
  }

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('in-view'), (i % 4) * 70);
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  targets.forEach((el) => io.observe(el));
})();

// 3D tilt-on-hover — desktop-only, subtle, disabled for touch/reduced-motion.
(function () {
  const coarse = window.matchMedia('(pointer: coarse)').matches;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (coarse || reduced) return;

  const SELECTOR = '.product-card, .menu-item, .showcase-tile, .poster';

  function enableTilt(el) {
    if (el.dataset.tiltBound) return;
    el.dataset.tiltBound = '1';
    el.classList.add('tilt-card');
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      el.style.setProperty('--tilt-y', (px * 9).toFixed(2) + 'deg');
      el.style.setProperty('--tilt-x', (py * -9).toFixed(2) + 'deg');
    });
    el.addEventListener('mouseleave', () => {
      el.style.setProperty('--tilt-x', '0deg');
      el.style.setProperty('--tilt-y', '0deg');
    });
  }

  document.querySelectorAll(SELECTOR).forEach(enableTilt);

  // Shop page renders product cards dynamically — watch for them too.
  const grid = document.getElementById('productGrid');
  if (grid) {
    new MutationObserver(() => {
      grid.querySelectorAll('.product-card').forEach(enableTilt);
    }).observe(grid, { childList: true });
  }
})();

// Floating WhatsApp order button — present on every page.
(function () {
  const link = document.createElement('a');
  link.href = 'https://wa.me/914412345678?text=' + encodeURIComponent('Hi! I\'d like to place an order.');
  link.target = '_blank';
  link.rel = 'noopener';
  link.className = 'whatsapp-float';
  link.setAttribute('aria-label', 'Order on WhatsApp');
  link.innerHTML = '<svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor"><path d="M12 2a10 10 0 00-8.6 15.1L2 22l5.1-1.3A10 10 0 1012 2zm0 18a8 8 0 01-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1112 20zm4.4-5.9c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1-.2.2-.6.8-.8 1-.1.2-.3.2-.5.1-.2-.1-1-.4-1.9-1.2-.7-.6-1.2-1.4-1.3-1.6-.1-.2 0-.4.1-.5l.4-.4c.1-.1.2-.3.2-.4.1-.2 0-.3 0-.5l-.7-1.7c-.2-.4-.4-.4-.5-.4h-.5c-.2 0-.5.1-.7.3-.2.2-.9.9-.9 2.1s.9 2.4 1.1 2.6c.1.2 1.8 2.8 4.4 3.8.6.3 1.1.4 1.5.6.6.2 1.2.1 1.6.1.5-.1 1.4-.6 1.6-1.1.2-.5.2-1 .1-1.1-.1-.1-.2-.2-.4-.3z"/></svg>';
  document.body.appendChild(link);
})();
