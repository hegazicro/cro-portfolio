import { initNavigation } from "./navigation.js";
import { initScrollEffects } from "./scroll-effects.js";
import { initAnimations } from "./animations.js";
import { initInteractions } from "./interactions.js";
import { initProjectsRenderer } from "./projects-renderer.js";
import { initBuilder } from "./builder.js";
import { initReels } from "./reels.js";
import { initArticlesCarousel } from "./articles-carousel.js";
import { initWhoami } from "./whoami.js";
import { initBrands } from "./brands.js";

function observeAndInit(selector, initFn) {
  const target = document.querySelector(selector);
  if (!target) {
    initFn();
    return;
  }

  if (!("IntersectionObserver" in window)) {
    initFn();
    return;
  }

  let initialized = false;
  const runOnce = () => {
    if (initialized) return;
    initialized = true;
    observer.disconnect();
    initFn();
  };

  const observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        runOnce();
      }
    },
    { rootMargin: "450px 0px" }
  );

  observer.observe(target);
}

document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initScrollEffects();
  initAnimations();
  initInteractions();
  initBrands();
  initProjectsRenderer();
  initArticlesCarousel();

  
  observeAndInit("#builder", initBuilder);
  observeAndInit("#reels", initReels);
  observeAndInit("#about", initWhoami);
});
