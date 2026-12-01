import { articles } from "./data/articles.js";
import { qs } from "./utils.js";

function initArticlesListing() {
  const grid = qs("#articles-listing-grid");
  const filterBar = qs("#articles-filters");
  if (!grid) return;

  const categories = ["الكل", ...new Set(articles.map((a) => a.category).filter(Boolean))];
  let activeCat = "الكل";

  const renderFilters = () => {
    if (!filterBar) return;
    filterBar.innerHTML = "";
    categories.forEach((cat) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `work-filter-btn${cat === activeCat ? " is-active" : ""}`;
      btn.textContent = cat;
      btn.addEventListener("click", () => {
        activeCat = cat;
        renderFilters();
        renderCards();
      });
      filterBar.appendChild(btn);
    });
  };

  const renderCards = () => {
    const items = activeCat === "الكل" ? articles : articles.filter((a) => a.category === activeCat);
    grid.innerHTML = items
      .map((a) => {
        const href = `${a.slug}/index.html`;
        const cover = `../${a.coverImage}`;
        return `
        <a href="${href}" class="editorial-card" dir="rtl" aria-label="قراءة مقال: ${a.title}">
          <div class="editorial-card__media">
            <img src="${cover}" alt="${a.coverAlt}" class="editorial-card__img" loading="lazy" decoding="async" />
          </div>
          <div class="editorial-card__body">
            <div class="editorial-card__meta">
              <span class="ar-eyebrow-label" dir="auto">${a.category}</span>
              <span>${a.readingTime}</span>
            </div>
            <h2 class="editorial-card__title">${a.title}</h2>
            <p class="editorial-card__excerpt">${a.excerpt}</p>
            <div class="editorial-card__footer">
              <span>${a.publishedAtLabel || a.publishedAt}</span>
              <span class="btn btn--secondary btn--sm">
                <span>اقرأ المقال</span>
                <span aria-hidden="true">←</span>
              </span>
            </div>
          </div>
        </a>`;
      })
      .join("");
  };

  renderFilters();
  renderCards();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initArticlesListing);
} else {
  initArticlesListing();
}
