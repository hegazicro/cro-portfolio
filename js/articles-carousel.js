import { qs, prefersReducedMotion } from "./utils.js";
import { articles, homepageArticlesConfig } from "./data/articles.js";

const FALLBACK_COVER = "assets/images/projects/project-checkout.svg";

export function initArticlesCarousel() {
  const section = qs("#articles");
  const track = qs("#articles-grid");
  const prevBtn = qs("#articles-prev");
  const nextBtn = qs("#articles-next");
  const headingEl = qs("#articles-heading");
  const subtitleEl = qs("#articles-subtitle");
  const ctaLink = qs("#articles-all-cta");

  if (!section || !track) return;

  if (homepageArticlesConfig?.enabled === false || !Array.isArray(articles) || articles.length === 0) {
    section.hidden = true;
    return;
  }

  section.hidden = false;

  if (headingEl && homepageArticlesConfig?.heading) {
    const accent = homepageArticlesConfig.headingAccent
      ? ` <span class="text-accent">${homepageArticlesConfig.headingAccent}</span>`
      : "";
    headingEl.innerHTML = `${homepageArticlesConfig.heading}${accent}`;
  }
  if (subtitleEl && homepageArticlesConfig?.subtitle) {
    subtitleEl.textContent = homepageArticlesConfig.subtitle;
  }
  if (ctaLink && homepageArticlesConfig?.ctaLabel) {
    const span = qs("span", ctaLink);
    if (span) span.textContent = homepageArticlesConfig.ctaLabel;
  }

  const visibleCount = Number(homepageArticlesConfig?.visibleCount || 3);
  const layoutClass = homepageArticlesConfig?.cardLayout === "compact" ? " article-card--compact" : "";
  track.style.setProperty("--articles-visible", String(Math.max(1, Math.min(4, visibleCount))));

  track.innerHTML = articles
    .map((a) => {
      const cover = a.coverImage || FALLBACK_COVER;
      const alt = a.coverAlt !== undefined && a.coverAlt !== "" ? a.coverAlt : a.title;
      const href = a.articleUrl || `articles/${a.slug}/index.html`;
      const dateText = a.publishedAtLabel || a.publishedAt || "";
      return `
      <a href="${href}" class="bento-card project-card article-carousel-card${a.featured ? " bento-card--featured" : ""}${layoutClass} is-visible" dir="rtl" aria-label="قراءة مقال: ${a.title}">
        <div class="project-card__media">
          <img src="${cover}" alt="${alt}" class="project-card__img" loading="lazy" decoding="async" />
        </div>
        <div class="project-card__body">
          <div class="bento-card__top">
            <span class="ar-eyebrow-label" dir="auto">${a.category || "CRO"}</span>
            ${a.readingTime ? `<span class="bento-card__tag ar-eyebrow-label">${a.readingTime}</span>` : ""}
          </div>
          <h3 class="card-title">${a.title}</h3>
          ${a.excerpt ? `<p class="card-body">${a.excerpt}</p>` : ""}
          <div class="article-carousel-card__meta">
            ${dateText ? `<span>${dateText}</span>` : "<span></span>"}
            <span class="btn btn--secondary btn--sm project-link">
              <span>اقرأ المقال</span>
              <span aria-hidden="true">←</span>
            </span>
          </div>
        </div>
      </a>`;
    })
    .join("");

  const getStep = () => {
    const card = qs(".article-carousel-card", track);
    return card ? card.getBoundingClientRect().width + 20 : 340;
  };

  nextBtn?.addEventListener("click", () => {
    track.scrollBy({ left: -getStep(), behavior: prefersReducedMotion() ? "auto" : "smooth" });
  });
  prevBtn?.addEventListener("click", () => {
    track.scrollBy({ left: getStep(), behavior: prefersReducedMotion() ? "auto" : "smooth" });
  });

  track.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") {
      track.scrollBy({ left: -getStep(), behavior: prefersReducedMotion() ? "auto" : "smooth" });
    } else if (e.key === "ArrowRight") {
      track.scrollBy({ left: getStep(), behavior: prefersReducedMotion() ? "auto" : "smooth" });
    }
  });
}
