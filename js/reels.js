import { qs, qsa, prefersReducedMotion } from "./utils.js";
import { reels } from "./data/reels.js";

const YT_BADGE_ICON = `<svg class="social-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.94C17.93 4.8 12 4.8 12 4.8s-5.93 0-7.64.45A2.75 2.75 0 0 0 2.42 7.19 28.6 28.6 0 0 0 2 12a28.6 28.6 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.94c1.71.45 7.64.45 7.64.45s5.93 0 7.64-.45a2.75 2.75 0 0 0 1.94-1.94A28.6 28.6 0 0 0 22 12a28.6 28.6 0 0 0-.42-4.81zM10 15.1V8.9l5.2 3.1L10 15.1z"/></svg>`;

function getHighResThumb(videoId) {
  return `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`;
}

function getFallbackThumb(videoId, defaultUrl) {
  return defaultUrl || `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
}

export function initReels() {
  const section = qs("#reels");
  const track = qs("#reels-grid");
  const dotsContainer = qs("#reels-dots");
  const prevBtn = qs("#reels-prev");
  const nextBtn = qs("#reels-next");
  if (!section || !track) return;

  let activeCard = null;
  let activeDotIndex = 0;

  const stopCardPlayback = (card) => {
    if (!card) return;
    const media = qs(".reel-card__media", card);
    const iframeWrap = qs(".reel-player-wrap", media);
    if (iframeWrap) iframeWrap.remove();
    card.classList.remove("is-playing");
    if (activeCard === card) activeCard = null;
  };

  const renderCardThumbnailMarkup = (reel) => `
    <div class="reel-card__media" data-video-id="${reel.videoId}" data-video-url="${reel.videoUrl}">
      <img
        src="${getHighResThumb(reel.videoId)}"
        data-fallback-src="${getFallbackThumb(reel.videoId, reel.thumbnailUrl)}"
        alt="${reel.title}"
        class="reel-poster-img"
      />

      <div class="reel-fallback-layer is-hidden">
        <span class="reel-fallback-layer__icon">${YT_BADGE_ICON}</span>
        <span class="reel-fallback-layer__title">${reel.title}</span>
        <a
          href="${reel.videoUrl}"
          target="_blank"
          rel="noopener noreferrer"
          class="reel-fallback-layer__btn"
        >
          شاهد على يوتيوب ↗
        </a>
      </div>

      <span class="reel-ig-badge" aria-hidden="true">${YT_BADGE_ICON}</span>

      <button
        type="button"
        class="reel-play-overlay"
        aria-label="تشغيل ${reel.title}"
      >
        <span class="reel-play-circle">▶</span>
      </button>
    </div>
  `;

  track.innerHTML = reels
    .map(
      (reel, index) => `
    <article class="bento-card reel-card is-visible" data-reel-index="${index}" data-reveal style="--stagger-index: ${index}">
      ${renderCardThumbnailMarkup(reel)}
    </article>
  `
    )
    .join("");

  
  const cards = qsa(".reel-card", track);
  const setActiveDot = (index) => {
    activeDotIndex = index;
    qsa(".reels-dot", dotsContainer).forEach((dot, i) => {
      const isMatch = i === index;
      dot.classList.toggle("is-active", isMatch);
      dot.setAttribute("aria-selected", String(isMatch));
    });
  };

  if (dotsContainer && cards.length) {
    dotsContainer.innerHTML = cards
      .map(
        (_, i) => `
      <button
        type="button"
        class="reels-dot${i === 0 ? " is-active" : ""}"
        role="tab"
        aria-selected="${i === 0 ? "true" : "false"}"
        aria-label="الانتقال إلى الفيديو رقم ${i + 1}"
      ></button>
    `
      )
      .join("");

    const dots = qsa(".reels-dot", dotsContainer);
    dots.forEach((dot, i) => {
      dot.addEventListener("click", () => {
        const targetCard = cards[i];
        if (!targetCard) return;
        const trackRect = track.getBoundingClientRect();
        const cardRect = targetCard.getBoundingClientRect();
        const deltaRight = cardRect.right - trackRect.right;
        track.scrollBy({
          left: deltaRight,
          behavior: prefersReducedMotion() ? "auto" : "smooth"
        });
        setActiveDot(i);
      });
    });

    const visibleSet = new Set();
    const dotObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const idx = parseInt(entry.target.dataset.reelIndex || "0", 10);
          if (entry.isIntersecting) {
            visibleSet.add(idx);
          } else {
            visibleSet.delete(idx);
          }
        });
        if (visibleSet.size > 0) {
          const leadingIdx = Math.min(...visibleSet);
          if (leadingIdx !== activeDotIndex) {
            setActiveDot(leadingIdx);
          }
        }
      },
      { root: track, threshold: 0.55 }
    );

    cards.forEach((card) => dotObserver.observe(card));
  }

  
  qsa(".reel-poster-img", track).forEach((img) => {
    const switchToHqOrFallback = () => {
      const hqSrc = img.dataset.fallbackSrc;
      if (!img.dataset.triedHq && hqSrc && img.src !== hqSrc) {
        img.dataset.triedHq = "true";
        img.src = hqSrc;
        return;
      }
      const media = img.closest(".reel-card__media");
      img.remove();
      qs(".reel-play-overlay", media)?.remove();
      qs(".reel-ig-badge", media)?.remove();
      qs(".reel-fallback-layer", media)?.classList.remove("is-hidden");
    };

    img.addEventListener("error", switchToHqOrFallback);
    img.addEventListener("load", () => {
      if (!img.dataset.triedHq && img.naturalWidth <= 120) {
        switchToHqOrFallback();
      }
    });

    if (img.complete) {
      if (img.naturalWidth === 0 || (!img.dataset.triedHq && img.naturalWidth <= 120)) {
        switchToHqOrFallback();
      }
    }
  });

  
  qsa(".reel-play-overlay", track).forEach((playBtn) => {
    playBtn.addEventListener("click", () => {
      const card = playBtn.closest(".reel-card");
      const media = playBtn.closest(".reel-card__media");
      if (!card || !media) return;

      const videoId = media.dataset.videoId;
      const videoUrl = media.dataset.videoUrl;
      if (!videoId) return;

      if (activeCard && activeCard !== card) {
        stopCardPlayback(activeCard);
      }

      const playerWrap = document.createElement("div");
      playerWrap.className = "reel-player-wrap";
      playerWrap.innerHTML = `
        <iframe
          class="reel-iframe"
          src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?autoplay=1&playsinline=1&rel=0"
          title="مشغّل فيديو يوتيوب"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowfullscreen
        ></iframe>
        <div class="reel-player-bar">
          <button type="button" class="reel-stop-btn" aria-label="إيقاف الفيديو والعودة للصورة">✕ إيقاف</button>
          <a href="${videoUrl}" target="_blank" rel="noopener noreferrer" class="reel-ext-link">فتح على يوتيوب ↗</a>
        </div>
      `;

      const iframeEl = qs(".reel-iframe", playerWrap);
      iframeEl?.addEventListener("error", () => {
        stopCardPlayback(card);
        qs(".reel-poster-img", media)?.remove();
        qs(".reel-play-overlay", media)?.remove();
        qs(".reel-fallback-layer", media)?.classList.remove("is-hidden");
      });

      qs(".reel-stop-btn", playerWrap)?.addEventListener("click", (e) => {
        e.stopPropagation();
        stopCardPlayback(card);
      });

      media.appendChild(playerWrap);
      card.classList.add("is-playing");
      activeCard = card;
    });
  });

  
  const getStepSize = () => {
    const firstCard = qs(".reel-card", track);
    return firstCard ? firstCard.getBoundingClientRect().width + 20 : 320;
  };

  nextBtn?.addEventListener("click", () => {
    track.scrollBy({
      left: -getStepSize(),
      behavior: prefersReducedMotion() ? "auto" : "smooth"
    });
  });

  prevBtn?.addEventListener("click", () => {
    track.scrollBy({
      left: getStepSize(),
      behavior: prefersReducedMotion() ? "auto" : "smooth"
    });
  });

  
  let isDown = false;
  let startX = 0;
  let startScrollLeft = 0;
  let hasDragged = false;

  track.addEventListener("mousedown", (event) => {
    if (event.button !== 0 || event.target.closest("button, a, iframe")) return;
    isDown = true;
    hasDragged = false;
    startX = event.pageX;
    startScrollLeft = track.scrollLeft;
    track.classList.add("is-dragging");
  });

  window.addEventListener("mousemove", (event) => {
    if (!isDown) return;
    const dx = event.pageX - startX;
    if (Math.abs(dx) > 6) hasDragged = true;
    track.scrollLeft = startScrollLeft - dx;
  });

  const stopDragging = () => {
    if (!isDown) return;
    isDown = false;
    track.classList.remove("is-dragging");
  };

  window.addEventListener("mouseup", stopDragging);
  track.addEventListener("mouseleave", stopDragging);

  track.addEventListener(
    "click",
    (event) => {
      if (hasDragged) {
        event.preventDefault();
        hasDragged = false;
      }
    },
    true
  );
}
