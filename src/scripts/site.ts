/** Scroll reveal + stat bar cascade. ~1 Ko. */

function revealOnScroll() {
  const items = document.querySelectorAll<HTMLElement>('[data-reveal]');
  if (!items.length) return;

  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const reveal = (el: HTMLElement) => {
    el.classList.add('is-revealed');
    if (el.hasAttribute('data-stat-bar')) {
      el.classList.add('is-stat-lit');
    }
  };

  if (reduced) {
    items.forEach(reveal);
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target as HTMLElement;
        const delay = Number(el.dataset.revealDelay ?? 0);
        window.setTimeout(() => reveal(el), delay);
        io.unobserve(el);
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
  );

  items.forEach((el) => io.observe(el));
}

function init() {
  document.documentElement.classList.add('js-ready');
  revealOnScroll();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
