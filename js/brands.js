import { qs, prefersReducedMotion } from "./utils.js";

const BRAND_LOGOS = [
  "assets/images/collab-logos/logo.webp",
  "assets/images/collab-logos/logo-1.webp",
  "assets/images/collab-logos/logo-2.webp",
  "assets/images/collab-logos/logo-3.webp",
  "assets/images/collab-logos/logo-4.webp",
  "assets/images/collab-logos/logo-5.webp",
  "assets/images/collab-logos/logo-6.webp",
  "assets/images/collab-logos/logo-7.webp",
  "assets/images/collab-logos/logo-8.webp",
  "assets/images/collab-logos/logo-9.webp",
  "assets/images/collab-logos/logo-10.webp",
  "assets/images/collab-logos/logo-11.webp",
  "assets/images/collab-logos/logo-12.webp",
  "assets/images/collab-logos/logo-13.webp",
  "assets/images/collab-logos/logo-14.webp",
  "assets/images/collab-logos/logo-15.webp",
  "assets/images/collab-logos/logo-16.webp",
  "assets/images/collab-logos/logo-17.webp",
  "assets/images/collab-logos/logo-18.webp",
  "assets/images/collab-logos/logo-19.webp",
  "assets/images/collab-logos/logo-20.webp",
  "assets/images/collab-logos/logo-21.webp",
  "assets/images/collab-logos/logo-22.webp"
];

export function initBrands() {
  const marquee = qs("#brands-marquee");
  const track = qs("#brands-track");
  if (!marquee || !track) return;

  const buildSet = (isDuplicate = false) =>
    BRAND_LOGOS.map(
      (src, idx) => `
      <div class="brands-logo-item"${isDuplicate ? ' aria-hidden="true"' : ""}>
        <img
          src="${src}"
          alt="${isDuplicate ? "" : `شعار شريك نجاح ${idx + 1}`}"
          class="brands-logo-img"
          width="120"
          height="48"
          loading="lazy"
          decoding="async"
          draggable="false"
        />
      </div>
    `
    ).join("");

  
  track.innerHTML = `${buildSet(false)}${buildSet(true)}`;

  if (prefersReducedMotion()) {
    marquee.classList.add("is-reduced-motion");
    return;
  }

  let offset = 0;
  let singleSetWidth = 0;
  let isHovered = false;
  let isDragging = false;
  let isInView = true;
  let startX = 0;
  let startOffset = 0;
  let lastTime = performance.now();
  const SPEED_PX_PER_SEC = 58;

  const measure = () => {
    singleSetWidth = track.scrollWidth / 2;
  };

  const wrapOffset = (val) => {
    if (!singleSetWidth) return val;
    let next = val;
    while (next <= -singleSetWidth) next += singleSetWidth;
    while (next > 0) next -= singleSetWidth;
    return next;
  };

  const applyTransform = () => {
    track.style.transform = `translate3d(${offset.toFixed(2)}px, 0, 0)`;
  };

  
  measure();
  window.addEventListener("load", measure);
  window.addEventListener("resize", measure);

  
  const viewObserver = new IntersectionObserver(
    (entries) => {
      isInView = entries[0]?.isIntersecting ?? true;
      if (isInView) lastTime = performance.now();
    },
    { threshold: 0.01 }
  );
  viewObserver.observe(marquee);

  
  marquee.addEventListener("mouseenter", () => {
    isHovered = true;
  });

  marquee.addEventListener("mouseleave", () => {
    isHovered = false;
    lastTime = performance.now();
  });

  
  marquee.addEventListener("pointerdown", (event) => {
    if (event.button !== 0 && event.pointerType === "mouse") return;
    if (!singleSetWidth) measure();
    isDragging = true;
    startX = event.clientX;
    startOffset = offset;
    marquee.classList.add("is-dragging");
    if (event.pointerType === "mouse") {
      marquee.setPointerCapture(event.pointerId);
    }
  });

  marquee.addEventListener("pointermove", (event) => {
    if (!isDragging) return;
    const dx = event.clientX - startX;
    offset = wrapOffset(startOffset + dx);
    applyTransform();
  });

  const endDrag = (event) => {
    if (!isDragging) return;
    isDragging = false;
    lastTime = performance.now();
    marquee.classList.remove("is-dragging");
    if (event.pointerType === "mouse" && marquee.hasPointerCapture(event.pointerId)) {
      marquee.releasePointerCapture(event.pointerId);
    }
  };

  marquee.addEventListener("pointerup", endDrag);
  marquee.addEventListener("pointercancel", endDrag);

  const tick = (now) => {
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;

    if (isInView && !isHovered && !isDragging) {
      if (!singleSetWidth) measure();
      if (singleSetWidth > 0) {
        offset = wrapOffset(offset - SPEED_PX_PER_SEC * dt);
        applyTransform();
      }
    }

    requestAnimationFrame(tick);
  };

  requestAnimationFrame(tick);
}
