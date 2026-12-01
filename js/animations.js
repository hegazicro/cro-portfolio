import { qsa, prefersReducedMotion, easeOutCubic } from "./utils.js";

function animateCounter(el, targetValue) {
  const duration = 1100;
  const start = performance.now();

  const step = (now) => {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const current = Math.round(easeOutCubic(progress) * targetValue);
    el.textContent = String(current);

    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      el.textContent = String(targetValue);
    }
  };

  requestAnimationFrame(step);
}

export function initAnimations() {
  const counters = qsa("[data-count]");
  if (!counters.length) return;

  if (prefersReducedMotion()) {
    counters.forEach((el) => {
      el.textContent = el.dataset.count;
    });
    return;
  }

  const counterObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.dataset.count, 10);
        if (!Number.isNaN(target)) {
          animateCounter(el, target);
        }
        observer.unobserve(el);
      });
    },
    { threshold: 0.45 }
  );

  counters.forEach((el) => counterObserver.observe(el));
}
