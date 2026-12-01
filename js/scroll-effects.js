import { qs, qsa, prefersReducedMotion } from "./utils.js";

export function initScrollEffects() {
  const revealItems = qsa("[data-reveal]");

  if (prefersReducedMotion()) {
    revealItems.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  if (revealItems.length) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      {
        rootMargin: "0px 0px 0px 0px",
        threshold: 0.04
      }
    );

    revealItems.forEach((el) => revealObserver.observe(el));
  }

  
  const heroStage = qs(".hero-stage");
  const portraitWrap = qs(".hero-portrait-wrap");

  if (heroStage && portraitWrap && window.matchMedia("(pointer: fine)").matches) {
    let rafId = null;
    heroStage.addEventListener("mousemove", (event) => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const rect = heroStage.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width - 0.5) * 10;
        const y = ((event.clientY - rect.top) / rect.height - 0.5) * 8;
        portraitWrap.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      });
    });

    heroStage.addEventListener("mouseleave", () => {
      portraitWrap.style.transform = "translate3d(0, 0, 0)";
    });
  }
}
