/**
 * Lightweight Vanilla JS Image Lightbox for Project Pages
 */
function initProjectLightbox() {
  if (window.__croLightboxInit) return;
  if (document.body?.dataset?.lightboxEnabled !== "true") return;

  const images = Array.from(
    document.querySelectorAll('main .project-card__media img:not([data-no-lightbox="true"])')
  ).filter((img) => !img.closest("a[href]"));

  if (!images.length) return;
  window.__croLightboxInit = true;

  let currentIndex = 0;
  let zoomed = false;
  let previousOverflow = "";

  const overlay = document.createElement("div");
  overlay.className = "cro-lightbox";
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.setAttribute("aria-label", "عرض الصورة");

  overlay.innerHTML = `
    <div class="cro-lightbox__toolbar">
      <div class="cro-lightbox__counter"></div>
      <div class="cro-lightbox__actions">
        <button type="button" class="cro-lightbox__btn" data-action="zoom" aria-label="تكبير أو تصغير">⊕</button>
        <button type="button" class="cro-lightbox__btn" data-action="close" aria-label="إغلاق">✕</button>
      </div>
    </div>
    <button type="button" class="cro-lightbox__btn cro-lightbox__nav cro-lightbox__nav--prev" data-action="prev" aria-label="الصورة السابقة">→</button>
    <div class="cro-lightbox__stage">
      <img class="cro-lightbox__img" src="" alt="" />
    </div>
    <button type="button" class="cro-lightbox__btn cro-lightbox__nav cro-lightbox__nav--next" data-action="next" aria-label="الصورة التالية">←</button>
    <div class="cro-lightbox__caption"></div>
  `;

  document.body.appendChild(overlay);

  const imgEl = overlay.querySelector(".cro-lightbox__img");
  const captionEl = overlay.querySelector(".cro-lightbox__caption");
  const counterEl = overlay.querySelector(".cro-lightbox__counter");
  const prevBtn = overlay.querySelector('[data-action="prev"]');
  const nextBtn = overlay.querySelector('[data-action="next"]');

  const render = () => {
    const target = images[currentIndex];
    imgEl.src = target.currentSrc || target.src;
    imgEl.alt = target.alt || "";
    captionEl.textContent = target.alt || "";
    counterEl.textContent = `${currentIndex + 1} / ${images.length}`;
    zoomed = false;
    imgEl.classList.remove("is-zoomed");
    const showNav = images.length > 1;
    prevBtn.style.display = showNav ? "grid" : "none";
    nextBtn.style.display = showNav ? "grid" : "none";
  };

  const openAt = (index) => {
    currentIndex = (index + images.length) % images.length;
    render();
    previousOverflow = document.body.style.overflow;
    overlay.classList.add("is-open");
    document.body.style.overflow = "hidden";
  };

  const close = () => {
    overlay.classList.remove("is-open");
    document.body.style.overflow = previousOverflow;
    zoomed = false;
    imgEl.classList.remove("is-zoomed");
  };

  images.forEach((img, idx) => {
    img.addEventListener("click", (e) => {
      e.preventDefault();
      openAt(idx);
    });
  });

  overlay.addEventListener("click", (e) => {
    const actionEl = e.target.closest("[data-action]");
    if (actionEl) {
      const action = actionEl.dataset.action;
      if (action === "close") close();
      if (action === "prev") openAt(currentIndex - 1);
      if (action === "next") openAt(currentIndex + 1);
      if (action === "zoom") {
        zoomed = !zoomed;
        imgEl.classList.toggle("is-zoomed", zoomed);
      }
      return;
    }
    if (e.target === overlay || e.target.classList.contains("cro-lightbox__stage")) {
      close();
    }
  });

  imgEl.addEventListener("click", () => {
    zoomed = !zoomed;
    imgEl.classList.toggle("is-zoomed", zoomed);
  });

  document.addEventListener("keydown", (e) => {
    if (!overlay.classList.contains("is-open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") openAt(currentIndex + 1);
    if (e.key === "ArrowRight") openAt(currentIndex - 1);
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initProjectLightbox);
} else {
  initProjectLightbox();
}
