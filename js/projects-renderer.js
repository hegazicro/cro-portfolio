import { qs } from "./utils.js";
import { projects } from "./data/projects.js";

const FALLBACK_COVER = "assets/images/projects/project-checkout.svg";

export function initProjectsRenderer() {
  const grid = qs("#work-grid");
  const filterBar = qs("#work-filters");
  if (!grid) return;

  const visibleProjects = projects.filter(
    (p) => p.status !== "draft" && p.visible !== false
  );

  const categories = ["الكل", ...new Set(visibleProjects.map((p) => p.category).filter(Boolean))];
  let activeCategory = "الكل";

  const renderFilters = () => {
    if (!filterBar) return;
    filterBar.innerHTML = "";

    categories.forEach((cat) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `work-filter-btn${cat === activeCategory ? " is-active" : ""}`;
      btn.textContent = cat;
      btn.addEventListener("click", () => {
        activeCategory = cat;
        renderFilters();
        renderCards();
      });
      filterBar.appendChild(btn);
    });
  };

  const renderCards = () => {
    const filtered =
      activeCategory === "الكل"
        ? visibleProjects
        : visibleProjects.filter((p) => p.category === activeCategory);

    grid.innerHTML = "";

    if (!filtered.length) {
      grid.innerHTML = `<p class="card-body">لا توجد مشاريع في هذا التصنيف حاليًا.</p>`;
      return;
    }

    filtered.forEach((project, index) => {
      const spanClass = project.gridSpan
        ? `bento-span-${project.gridSpan}`
        : project.featured
        ? "bento-span-7"
        : "bento-span-5";
      const safeUrl = project.projectUrl || "#work";
      const safeCover = project.coverImage || FALLBACK_COVER;

      const card = document.createElement("a");
      card.href = safeUrl;
      card.className = `bento-card project-card ${spanClass} is-visible`;
      card.setAttribute("aria-label", `فتح دراسة حالة: ${project.title}`);
      card.style.setProperty("--stagger-index", String(index));

      const imgStyle = [
        project.coverPosition ? `object-position: ${project.coverPosition};` : "",
        project.coverFit ? `object-fit: ${project.coverFit};` : "",
      ].filter(Boolean).join(" ");

      card.innerHTML = `
        <div class="project-card__media">
          <img
            src="${safeCover}"
            alt="${project.coverAlt !== undefined && project.coverAlt !== "" ? project.coverAlt : `معاينة مشروع: ${project.title}`}"
            class="project-card__img"
            ${imgStyle ? `style="${imgStyle}"` : ""}
            loading="lazy"
            decoding="async"
            width="640"
            height="400"
          />
        </div>
        <div class="project-card__body">
          <div class="bento-card__top">
            <span class="ar-eyebrow-label">القطاع: ${project.category}</span>
            ${project.year ? `<span class="bento-card__tag ar-eyebrow-label">${project.year}</span>` : ""}
          </div>
          <h3 class="card-title">${project.title}</h3>
          <div class="project-meta">
            ${project.challenge ? `<p class="project-meta__row"><strong>التحدي:</strong> ${project.challenge}</p>` : ""}
            ${project.approach ? `<p class="project-meta__row"><strong>منهجية التحسين:</strong> ${project.approach}</p>` : `<p class="project-meta__row">${project.shortDescription}</p>`}
          </div>
          <div class="project-card__footer">
            <span class="btn btn--secondary btn--sm project-link">
              <span>عرض دراسة الحالة</span>
              <span aria-hidden="true">←</span>
            </span>
          </div>
        </div>
      `;

      const imgEl = qs("img", card);
      if (imgEl) {
        imgEl.addEventListener("error", () => {
          if (imgEl.dataset.fallbackApplied) return;
          imgEl.dataset.fallbackApplied = "true";
          imgEl.src = FALLBACK_COVER;
        });
      }

      grid.appendChild(card);
    });
  };

  renderFilters();
  renderCards();
}
