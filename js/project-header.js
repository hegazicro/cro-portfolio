import { REVIEWS_CONFIG } from "./data/reviews.js";

const WHATSAPP_URL =
  "https://wa.me/201206097481?text=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7%D9%8B%20%D9%85%D8%AD%D9%85%D8%AF%D8%8C%20%D8%A3%D8%B1%D8%BA%D8%A8%20%D9%81%D9%8A%20%D8%B7%D9%84%D8%A8%20%D8%AA%D8%AD%D9%84%D9%8A%D9%84%20%D9%85%D8%AC%D8%A7%D9%86%D9%8A%20%D9%84%D9%85%D9%88%D9%82%D8%B9%D9%8A.";

function buildReviewsMarkup(config) {
  const hasVerifiedData =
    Boolean(config.verified) &&
    (config.averageRating !== null || config.reviewCount !== null);

  if (hasVerifiedData) {
    const ratingPart = config.averageRating ? ` ${config.averageRating}` : "";
    const countPart = config.reviewCount ? ` (${config.reviewCount})` : "";
    const sourceTitle = config.source ? `موثق عبر ${config.source}` : "تقييمات موثقة";

    return `
      <a href="${config.reviewUrl || "../../index.html#testimonials"}" class="header-reviews-pill is-verified" title="${sourceTitle}">
        <span class="header-reviews-pill__star" aria-hidden="true">★</span>
        <span class="header-reviews-pill__text">تقييمات العملاء${ratingPart}${countPart}</span>
        <span class="header-reviews-pill__badge" aria-label="تقييمات موثقة">
          <span aria-hidden="true">✓</span>
          <span>موثق</span>
        </span>
      </a>
    `;
  }

  
  return `
    <a href="${config.reviewUrl || "../../index.html#testimonials"}" class="header-reviews-pill" aria-label="آراء العملاء">
      <span class="header-reviews-pill__star" aria-hidden="true">★</span>
      <span class="header-reviews-pill__text">آراء العملاء</span>
    </a>
  `;
}

export function initProjectHeader() {
  const headerEl = document.querySelector("#project-header");
  if (!headerEl) return;

  const reviewsMarkup = buildReviewsMarkup(REVIEWS_CONFIG);

  headerEl.innerHTML = `
    <div class="container header-inner">
      <a href="../../index.html" class="brand-mark" aria-label="محمد حجازي — الرئيسية">
        <span class="brand-dot" aria-hidden="true"></span>
        <span>محمد حجــــازي</span>
      </a>

      <nav class="project-header-nav" aria-label="تنقل صفحة المشروع">
        <a href="../../index.html#work" class="header-nav__link">العودة إلى الأعمال</a>
        ${reviewsMarkup}
      </nav>

      <div class="header-actions">
        <a
          href="${WHATSAPP_URL}"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn--primary btn--header-cta"
        >
          <svg class="wa-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.81 14.12c-.25.7-1.45 1.34-2.01 1.42-.51.08-1.16.11-1.87-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.59-.37.79-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.25.6.84 2.06.91 2.21.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.38-.45.51-.15.15-.3.31-.13.61.17.3.76 1.25 1.63 2.02 1.12.99 2.06 1.3 2.36 1.45.3.15.47.12.64-.08.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.72.81 2.01.96.3.15.49.22.56.34.07.12.07.7-.18 1.4z"/></svg>
          <span>اطلب تحليل مجاني لموقعك</span>
        </a>
      </div>
    </div>

    <div class="project-mobile-subbar">
      <div class="container project-mobile-subbar__inner">
        <a href="../../index.html#work" class="project-subbar-link">← العودة إلى الأعمال</a>
        ${reviewsMarkup}
      </div>
    </div>
  `;
}

document.addEventListener("DOMContentLoaded", initProjectHeader);
