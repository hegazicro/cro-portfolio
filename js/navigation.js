import { qs, qsa, prefersReducedMotion } from "./utils.js";

export function initNavigation() {
  const sections = qsa("main section[id]:not(#brands)");
  const headerLinks = qsa(".header-nav__link");
  const sideLinks = qsa(".side-nav__link");
  const mobileLinks = qsa(".mobile-nav__link");
  const progressBar = qs(".side-nav__progress");
  const menuToggle = qs(".menu-toggle");
  const drawerClose = qs("#drawer-close");
  const headerEl = qs(".site-header");
  const headerNav = qs("#header-nav");
  const sideNav = qs(".side-nav");
  const sideNavHandle = qs("#side-nav-handle");
  const sideNavActiveNum = qs("#side-nav-active-num");
  const backdrop = qs("#mobile-menu-backdrop");

  if (!sections.length) return;

  
  let collapseTimer = null;
  let isSideHovered = false;
  let isManuallyPinned = false;

  const clearCollapseTimer = () => {
    if (collapseTimer) {
      clearTimeout(collapseTimer);
      collapseTimer = null;
    }
  };

  const expandSideNav = () => {
    if (!sideNav) return;
    sideNav.classList.remove("is-collapsed");
    sideNavHandle?.setAttribute("aria-expanded", "true");
  };

  const collapseSideNav = () => {
    if (!sideNav || isSideHovered || isManuallyPinned) return;
    sideNav.classList.add("is-collapsed");
    sideNavHandle?.setAttribute("aria-expanded", "false");
  };

  const scheduleAutoCollapse = (delay = 1700) => {
    clearCollapseTimer();
    if (isSideHovered || isManuallyPinned) return;
    collapseTimer = setTimeout(collapseSideNav, delay);
  };

  if (sideNav && sideNavHandle) {
    sideNavHandle.addEventListener("click", () => {
      const currentlyCollapsed = sideNav.classList.contains("is-collapsed");
      if (currentlyCollapsed) {
        isManuallyPinned = true;
        clearCollapseTimer();
        expandSideNav();
      } else {
        isManuallyPinned = false;
        clearCollapseTimer();
        sideNav.classList.add("is-collapsed");
        sideNavHandle.setAttribute("aria-expanded", "false");
      }
    });

    if (window.matchMedia("(hover: hover)").matches) {
      sideNav.addEventListener("mouseenter", () => {
        isSideHovered = true;
        clearCollapseTimer();
        expandSideNav();
      });

      sideNav.addEventListener("mouseleave", () => {
        isSideHovered = false;
        scheduleAutoCollapse(1200);
      });
    }

    let lastScrollY = window.scrollY;
    window.addEventListener(
      "scroll",
      () => {
        if (Math.abs(window.scrollY - lastScrollY) < 8) return;
        lastScrollY = window.scrollY;
        expandSideNav();
        scheduleAutoCollapse(1700);
      },
      { passive: true }
    );
  }

  const isDrawerOpen = () => headerNav?.classList.contains("is-open");

  const openMobileMenu = () => {
    if (!headerNav || !menuToggle) return;
    headerEl?.classList.add("has-drawer-open");
    headerNav.classList.add("is-open");
    backdrop?.classList.add("is-open");
    backdrop?.setAttribute("aria-hidden", "false");
    menuToggle.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
    drawerClose?.focus();
  };

  const closeMobileMenu = ({ restoreFocus = false } = {}) => {
    if (!headerNav || !menuToggle || !isDrawerOpen()) return;
    headerEl?.classList.remove("has-drawer-open");
    headerNav.classList.remove("is-open");
    backdrop?.classList.remove("is-open");
    backdrop?.setAttribute("aria-hidden", "true");
    menuToggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
    if (restoreFocus) menuToggle.focus();
  };

  if (menuToggle && headerNav) {
    menuToggle.addEventListener("click", () => {
      if (isDrawerOpen()) {
        closeMobileMenu({ restoreFocus: true });
      } else {
        openMobileMenu();
      }
    });
  }

  drawerClose?.addEventListener("click", () => closeMobileMenu({ restoreFocus: true }));
  backdrop?.addEventListener("click", () => closeMobileMenu({ restoreFocus: true }));

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (isDrawerOpen()) {
        closeMobileMenu({ restoreFocus: true });
      }
      if (sideNav && !sideNav.classList.contains("is-collapsed")) {
        isManuallyPinned = false;
        clearCollapseTimer();
        sideNav.classList.add("is-collapsed");
        sideNavHandle?.setAttribute("aria-expanded", "false");
      }
    }
  });

  const setActive = (sectionId) => {
    const activeIndex = sections.findIndex((sec) => sec.id === sectionId);

    const updateList = (links) => {
      links.forEach((link) => {
        const isMatch = link.getAttribute("href") === `#${sectionId}`;
        link.classList.toggle("is-active", isMatch);
        if (isMatch) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    };

    updateList(headerLinks);
    updateList(sideLinks);
    updateList(mobileLinks);

    if (sideNav) {
      sideNav.classList.toggle("is-light-bg", sectionId === "builder");
    }

    if (sideNavActiveNum && activeIndex >= 0) {
      sideNavActiveNum.textContent = String(activeIndex + 1).padStart(2, "0");
    }

    if (progressBar && activeIndex >= 0) {
      const pct = sections.length > 1
        ? (activeIndex / (sections.length - 1)) * 100
        : 0;
      progressBar.style.height = `${pct}%`;
    }
  };

  
  const allAnchorLinks = Array.from(new Set([...headerLinks, ...sideLinks, ...mobileLinks, ...qsa('a[href^="#"]')]));

  allAnchorLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const href = link.getAttribute("href");
      if (!href || href === "#" || !href.startsWith("#")) return;

      const target = qs(href);
      if (!target) return;

      event.preventDefault();
      closeMobileMenu();
      target.scrollIntoView({
        behavior: prefersReducedMotion() ? "auto" : "smooth",
        block: "start"
      });

      setActive(target.id);
    });
  });

  
  sideLinks.forEach((link, idx) => {
    link.addEventListener("keydown", (event) => {
      if (event.key === "ArrowDown" && sideLinks[idx + 1]) {
        event.preventDefault();
        sideLinks[idx + 1].focus();
      } else if (event.key === "ArrowUp" && sideLinks[idx - 1]) {
        event.preventDefault();
        sideLinks[idx - 1].focus();
      }
    });
  });

  
  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

      if (visible.length > 0) {
        setActive(visible[0].target.id);
      }
    },
    {
      rootMargin: "-25% 0px -45% 0px",
      threshold: [0.08, 0.3, 0.55]
    }
  );

  sections.forEach((section) => observer.observe(section));
  setActive(sections[0].id);
}
