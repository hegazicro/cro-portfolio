import { qs, qsa, prefersReducedMotion, easeOutCubic } from "./utils.js";

const HOODIE_PRODUCT = {
  id: "hoodie-classic",
  name: "هودي شتوي كلاسيك",
  price: 315,
  originalPrice: 450,
  image: "assets/images/products/hoodie-main.svg"
};

const COLOR_VARIANTS = {
  black: {
    id: "black",
    label: "أسود",
    top: "#222222",
    bottom: "#0d0d0d",
    hood: "#181818",
    cuff: "#141414",
    stroke: "#333333",
    cord: "#d1d5db",
    images: {
      front: "assets/images/products/hoodie-main.svg",
      back: "assets/images/products/hoodie-back.svg",
      fabric: "assets/images/products/hoodie-fabric.svg"
    }
  },
  burgundy: {
    id: "burgundy",
    label: "برجاندي",
    top: "#7D2034",
    bottom: "#4A101D",
    hood: "#631628",
    cuff: "#551222",
    stroke: "#8F2B41",
    cord: "#f3e8ea"
  },
  navy: {
    id: "navy",
    label: "كحلي",
    top: "#243761",
    bottom: "#101B33",
    hood: "#1B2A4A",
    cuff: "#15223D",
    stroke: "#324B80",
    cord: "#e2e8f0"
  },
  beige: {
    id: "beige",
    label: "بيج",
    top: "#DFD1BD",
    bottom: "#B9A58B",
    hood: "#CFC0AA",
    cuff: "#C2B198",
    stroke: "#A8947A",
    cord: "#5c5143"
  }
};

function buildHoodieSvgUri(color, view) {
  let svg = "";
  if (view === "back") {
    svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600" fill="none"><defs><radialGradient id="bBg" cx="50%" cy="42%" r="60%"><stop offset="0%" stop-color="#f8f9fa"/><stop offset="100%" stop-color="#e5e7eb"/></radialGradient><linearGradient id="bBody" x1="300" y1="90" x2="300" y2="520" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="${color.top}"/><stop offset="100%" stop-color="${color.bottom}"/></linearGradient></defs><rect width="600" height="600" fill="url(#bBg)"/><ellipse cx="300" cy="534" rx="145" ry="18" fill="#000" fill-opacity="0.1"/><path d="M250 156L164 186L108 358L154 374L198 248V492C198 504 208 514 220 514H380C392 514 402 504 402 492V248L446 374L492 358L436 186L350 156H250Z" fill="url(#bBody)"/><path d="M238 142C242 96 268 78 300 78C332 78 358 96 362 142C362 184 334 214 300 214C266 214 238 184 238 142Z" fill="${color.hood}" stroke="${color.stroke}" stroke-width="2"/><rect x="200" y="484" width="200" height="28" rx="6" fill="${color.cuff}"/></svg>`;
  } else if (view === "fabric") {
    svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600" fill="none"><rect width="600" height="600" fill="#f3f4f6"/><rect x="70" y="70" width="460" height="460" rx="28" fill="${color.hood}" stroke="${color.stroke}" stroke-width="3"/><path d="M110 150H490M110 210H490M110 270H490M110 330H490M110 390H490M110 450H490" stroke="#ffffff" stroke-opacity="0.14" stroke-width="2" stroke-dasharray="6 8"/><circle cx="300" cy="300" r="115" fill="${color.bottom}" fill-opacity="0.65" stroke="${color.cord}" stroke-opacity="0.4" stroke-width="2"/></svg>`;
  } else {
    svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600" fill="none"><defs><radialGradient id="hBg" cx="50%" cy="42%" r="60%"><stop offset="0%" stop-color="#f8f9fa"/><stop offset="100%" stop-color="#e5e7eb"/></radialGradient><linearGradient id="hBody" x1="300" y1="90" x2="300" y2="520" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="${color.top}"/><stop offset="100%" stop-color="${color.bottom}"/></linearGradient></defs><rect width="600" height="600" fill="url(#hBg)"/><ellipse cx="300" cy="534" rx="145" ry="18" fill="#000" fill-opacity="0.1"/><path d="M232 142C232 98 262 78 300 78C338 78 368 98 368 142L350 170H250L232 142Z" fill="${color.hood}" stroke="${color.stroke}" stroke-width="2"/><path d="M250 156L164 186L108 358L154 374L198 248V492C198 504 208 514 220 514H380C392 514 402 504 402 492V248L446 374L492 358L436 186L350 156H250Z" fill="url(#hBody)"/><rect x="200" y="484" width="200" height="28" rx="6" fill="${color.cuff}" stroke="${color.stroke}"/><line x1="282" y1="158" x2="280" y2="232" stroke="${color.cord}" stroke-width="4" stroke-linecap="round"/><line x1="318" y1="158" x2="320" y2="232" stroke="${color.cord}" stroke-width="4" stroke-linecap="round"/></svg>`;
  }
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

function getColorImages(colorId) {
  const color = COLOR_VARIANTS[colorId] || COLOR_VARIANTS.black;
  if (color.images) return color.images;
  return {
    front: buildHoodieSvgUri(color, "front"),
    back: buildHoodieSvgUri(color, "back"),
    fabric: buildHoodieSvgUri(color, "fabric")
  };
}

const SIZE_OPTIONS = [
  { code: "S", weight: "50–60 كجم" },
  { code: "M", weight: "60–70 كجم" },
  { code: "L", weight: "70–80 كجم" },
  { code: "XL", weight: "80–90 كجم" },
  { code: "XXL", weight: "90–105 كجم" }
];

const BUNDLE_OPTIONS = [
  { qty: 1, label: "قطعة واحدة", discountPct: 0, popular: false },
  { qty: 2, label: "قطعتين", discountPct: 10, popular: false },
  { qty: 3, label: "3 قطع", discountPct: 15, popular: true },
  { qty: 4, label: "4 قطع", discountPct: 20, popular: false }
];

const OUTFIT_ITEMS = [
  {
    id: "outfit-pants",
    name: "بنطلون كاجوال أسود",
    price: 195,
    image: "assets/images/products/outfit-pants.svg",
    note: "قصة مريحة"
  },
  {
    id: "outfit-sneakers",
    name: "كوتشي كاجوال أبيض",
    price: 260,
    image: "assets/images/products/outfit-sneakers.svg",
    note: "نعل مريح"
  },
  {
    id: "outfit-cap",
    name: "كاب أسود",
    price: 75,
    image: "assets/images/products/outfit-cap.svg",
    note: "قطن متماسك"
  },
  {
    id: "outfit-scarf",
    name: "سكارف شتوي",
    price: 95,
    image: "assets/images/products/outfit-scarf.svg",
    note: "تدفئة إضافية"
  },
  {
    id: "outfit-wallet",
    name: "محفظة رجالي",
    price: 110,
    image: "assets/images/products/outfit-wallet.svg",
    note: "تصميم نحيف"
  }
];

const COLOR_RECOMMENDATIONS = {
  black: ["outfit-pants", "outfit-sneakers", "outfit-cap", "outfit-wallet"],
  burgundy: ["outfit-pants", "outfit-scarf", "outfit-sneakers", "outfit-wallet"],
  navy: ["outfit-sneakers", "outfit-scarf", "outfit-pants", "outfit-cap"],
  beige: ["outfit-pants", "outfit-sneakers", "outfit-scarf", "outfit-cap"]
};

const FABRIC_CONFIG = {
  composition: "80% قطن شتوي ممشط + 20% بوليستر داعم للثبات",
  careNote: "يُغسل مقلوبًا بماء بارد (30°) بدون مبيضات للحفاظ على نعومة الوبرة."
};

const SHIPPING_CONFIG = {
  shippingFee: 25,
  freeShippingThreshold: 500
};

const BASELINE_CR = 1.8;
const BASELINE_AOV = 315;

function getBundleDiscountPct(hoodieCount) {
  if (hoodieCount >= 4) return 20;
  if (hoodieCount === 3) return 15;
  if (hoodieCount === 2) return 10;
  return 0;
}

function getBundlePricing(qty) {
  const originalTotal = HOODIE_PRODUCT.price * qty;
  const discountPct = getBundleDiscountPct(qty);
  const finalTotal = Math.round(originalTotal * (1 - discountPct / 100));
  const savings = originalTotal - finalTotal;
  return { originalTotal, discountPct, finalTotal, savings };
}

function animateValue(element, start, end, formatter, duration = 420) {
  if (!element) return;
  if (prefersReducedMotion() || start === end) {
    element.textContent = formatter(end);
    return;
  }

  const startTime = performance.now();
  const step = (now) => {
    const progress = Math.min((now - startTime) / duration, 1);
    const value = start + (end - start) * easeOutCubic(progress);
    element.textContent = formatter(value);
    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      element.textContent = formatter(end);
    }
  };
  requestAnimationFrame(step);
}

export function initBuilder() {
  const paletteEl = qs("#builder-palette");
  const sheetListEl = qs("#builder-sheet-list");
  const previewFrameEl = qs(".builder-preview-frame");
  const emptyHintEl = qs("#builder-empty-hint");
  const resetBtn = qs("#builder-reset");
  const mobileResetBtn = qs("#builder-mobile-reset");

  const ZONE_CONTAINERS = {
    variants: qs("#zone-variants-dynamic"),
    "size-information": qs("#zone-size-information"),
    "bundle-offers": qs("#zone-bundle-offers"),
    "delivery-estimate": qs("#zone-delivery-estimate"),
    "complementary-products": qs("#zone-complementary-products"),
    "product-information": qs("#zone-product-information-dynamic"),
    "trust-and-support": qs("#zone-trust-and-support")
  };

  const crDisplay = qs("#builder-cr-sim");
  const crDeltaEl = qs("#builder-cr-delta");
  const crBeforeEl = qs("#builder-cr-before");
  const aovDisplay = qs("#builder-aov-sim");
  const aovDeltaEl = qs("#builder-aov-delta");
  const aovBeforeEl = qs("#builder-aov-before");
  const insightsEl = qs("#builder-insights");

  
  const mainImgEl = qs("#storefront-main-img");
  const thumbBtns = qsa("[data-storefront-thumb]");
  const productTitleEl = qs("#storefront-product-title");
  const colorNameEl = qs("#storefront-color-name");
  const colorSwatchBtns = qsa("[data-color-id]");
  const priceNewEl = qs("#storefront-price-new");
  const priceOldEl = qs("#storefront-price-old");
  const discountBadgeEl = qs("#storefront-discount-badge");
  const qtyValueEl = qs("#storefront-qty-val");
  const qtyDecBtn = qs("#storefront-qty-dec");
  const qtyIncBtn = qs("#storefront-qty-inc");
  const atcBtn = qs(".storefront-atc-btn");
  const buyNowBtn = qs("#storefront-buy-now-btn");
  const sizeMsgEl = qs("#storefront-size-msg");
  const cartTriggerBtn = qs("#storefront-cart-trigger");
  const cartBadgeEl = qs("#storefront-cart-badge");

  
  const openSheetBtn = qs("#builder-open-sheet");
  const closeSheetBtn = qs("#builder-sheet-close");
  const sheetEl = qs("#builder-sheet");
  const sheetBackdrop = qs("#builder-sheet-backdrop");

  
  const finishBtn = qs("#builder-finish-btn");
  const finishMobileBtn = qs("#builder-finish-mobile-btn");
  const finishModal = qs("#builder-finish-modal");
  const finishCloseBtn = qs("#finish-modal-close");
  const finishBackBtn = qs("#finish-modal-back");
  const finishCountEl = qs("#finish-stat-count");
  const finishCrEl = qs("#finish-stat-cr");
  const finishAovEl = qs("#finish-stat-aov");
  const finishTagsEl = qs("#finish-modal-tags");
  const finishWaBtn = qs("#finish-modal-wa");

  
  const sizeGuideModal = qs("#size-guide-modal");
  const sizeGuideCloseBtn = qs("#size-guide-close");

  const cartBackdrop = qs("#cart-backdrop");
  const cartDrawer = qs("#cart-drawer");
  const cartCloseBtn = qs("#cart-drawer-close");
  const cartCountEl = qs("#cart-drawer-count");
  const cartShippingBox = qs("#cart-shipping-box");
  const cartItemsList = qs("#cart-items-list");
  const cartUpsellList = qs("#cart-upsell-list");
  const cartSubtotalEl = qs("#cart-subtotal-val");
  const cartDiscountRowEl = qs("#cart-discount-row");
  const cartDiscountValEl = qs("#cart-discount-val");
  const cartShippingValEl = qs("#cart-shipping-val");
  const cartTotalEl = qs("#cart-total-val");
  const cartCheckoutBtn = qs("#cart-checkout-btn");

  const checkoutModal = qs("#checkout-modal");
  const checkoutCloseBtn = qs("#checkout-close-btn");
  const checkoutBackBtn = qs("#checkout-back-btn");
  const checkoutConfirmBtn = qs("#checkout-confirm-btn");
  const checkoutItemsList = qs("#checkout-items-list");
  const checkoutTotalsBox = qs("#checkout-totals-box");
  const checkoutConfirmBanner = qs("#checkout-confirm-banner");

  if (!paletteEl || !previewFrameEl) return;

  let activeIds = [];
  let selectedColor = "black";
  let selectedSize = null;
  let selectedBundleQty = 1;
  let bundleSizes = ["M", "L", "M", "XL"];
  let productQty = 1;
  let cart = [];
  let checkoutConfirmed = false;
  let currentCr = BASELINE_CR;
  let currentAov = BASELINE_AOV;
  let lastFinishTrigger = null;
  let lastSizeGuideTrigger = null;
  let deliveryTimerId = null;

  const DELIVERY_CUTOFF_STORAGE_KEY = "cro_builder_cutoff_ts";
  const CUTOFF_WINDOW_MS = 2 * 60 * 60 * 1000;
  const DAY_MS = 24 * 60 * 60 * 1000;

  const getOrInitCutoffTimestamp = () => {
    const now = Date.now();
    let stored = null;
    try {
      const raw = sessionStorage.getItem(DELIVERY_CUTOFF_STORAGE_KEY);
      if (raw) stored = Number(raw);
    } catch {
      stored = null;
    }

    if (!stored || Number.isNaN(stored)) {
      stored = now + CUTOFF_WINDOW_MS;
    } else {
      while (stored <= now) {
        stored += DAY_MS;
      }
    }

    try {
      sessionStorage.setItem(DELIVERY_CUTOFF_STORAGE_KEY, String(stored));
    } catch {
      
    }
    return stored;
  };

  const getDeliveryWindowState = () => {
    const now = Date.now();
    const cutoffTs = getOrInitCutoffTimestamp();
    const remainingMs = Math.max(0, cutoffTs - now);
    const totalSeconds = Math.floor(remainingMs / 1000);
    const hrs = String(Math.floor(totalSeconds / 3600)).padStart(2, "0");
    const mins = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0");
    const secs = String(totalSeconds % 60).padStart(2, "0");
    const countdown = `${hrs}:${mins}:${secs}`;
    const progressPct = Math.min(100, Math.max(12, Math.round((remainingMs / CUTOFF_WINDOW_MS) * 100)));

    const deliveryDate = new Date(cutoffTs + DAY_MS);
    let dateLabel = "غدًا";
    try {
      dateLabel = new Intl.DateTimeFormat("ar-EG", {
        weekday: "long",
        day: "numeric",
        month: "long"
      }).format(deliveryDate);
    } catch {
      dateLabel = "غدًا";
    }

    return { countdown, dateLabel, progressPct };
  };

  const updateDeliveryDom = () => {
    const zone = ZONE_CONTAINERS["delivery-estimate"];
    if (!zone) return;
    const timerEl = qs("[data-delivery-timer]", zone);
    const dateEl = qs("[data-delivery-date]", zone);
    const progressEl = qs("[data-delivery-progress]", zone);
    if (!timerEl) return;

    const state = getDeliveryWindowState();
    timerEl.textContent = state.countdown;
    if (dateEl) dateEl.textContent = state.dateLabel;
    if (progressEl) progressEl.style.width = `${state.progressPct}%`;
  };

  const stopDeliveryTimer = () => {
    if (deliveryTimerId !== null) {
      clearInterval(deliveryTimerId);
      deliveryTimerId = null;
    }
  };

  const startDeliveryTimer = () => {
    stopDeliveryTimer();
    deliveryTimerId = setInterval(() => {
      if (!activeIds.includes("delivery")) {
        stopDeliveryTimer();
        return;
      }
      updateDeliveryDom();
    }, 1000);
  };

  const isInCart = (id) => cart.some((item) => item.id === id);

  const getRecommendedOutfitItems = () => {
    const ids = COLOR_RECOMMENDATIONS[selectedColor] || COLOR_RECOMMENDATIONS.black;
    return ids.map((id) => OUTFIT_ITEMS.find((item) => item.id === id)).filter(Boolean);
  };

  const syncColorVisuals = () => {
    const color = COLOR_VARIANTS[selectedColor] || COLOR_VARIANTS.black;
    const imgs = getColorImages(selectedColor);
    const viewList = [imgs.front, imgs.back, imgs.fabric];

    if (colorNameEl) colorNameEl.textContent = color.label;
    if (productTitleEl) productTitleEl.textContent = `${HOODIE_PRODUCT.name} - ${color.label}`;

    colorSwatchBtns.forEach((btn) => {
      const isMatch = btn.dataset.colorId === selectedColor;
      btn.classList.toggle("is-active", isMatch);
      btn.setAttribute("aria-checked", isMatch ? "true" : "false");
    });

    let activeThumbIdx = 0;
    thumbBtns.forEach((btn, idx) => {
      if (btn.classList.contains("is-active")) activeThumbIdx = idx;
      const src = viewList[idx] || imgs.front;
      btn.dataset.storefrontThumb = src;
      const thumbImg = qs("img", btn);
      if (thumbImg) thumbImg.src = src;
    });

    if (mainImgEl) mainImgEl.src = viewList[activeThumbIdx] || imgs.front;
  };

  const syncHeroPriceDisplay = () => {
    if (!priceNewEl || !priceOldEl || !discountBadgeEl) return;
    if (activeIds.includes("bundle") && selectedBundleQty > 1) {
      const pricing = getBundlePricing(selectedBundleQty);
      priceNewEl.textContent = `${pricing.finalTotal} ج.م`;
      priceOldEl.textContent = `${pricing.originalTotal} ج.م`;
      discountBadgeEl.textContent = `خصم باقة ${pricing.discountPct}%`;
    } else {
      priceNewEl.textContent = `${HOODIE_PRODUCT.price} ج.م`;
      priceOldEl.textContent = `${HOODIE_PRODUCT.originalPrice} ج.م`;
      discountBadgeEl.textContent = "خصم 30%";
    }
  };

  const syncBundleToCart = () => {
    const nonHoodies = cart.filter((item) => item.id !== HOODIE_PRODUCT.id);
    const color = COLOR_VARIANTS[selectedColor] || COLOR_VARIANTS.black;
    const colorImg = getColorImages(selectedColor).front;
    const grouped = new Map();

    for (let i = 0; i < selectedBundleQty; i += 1) {
      const sizeCode = bundleSizes[i] || selectedSize || "M";
      const key = `${HOODIE_PRODUCT.id}-${selectedColor}-${sizeCode}`;
      const prev = grouped.get(key);
      if (prev) {
        prev.qty += 1;
      } else {
        grouped.set(key, {
          key,
          id: HOODIE_PRODUCT.id,
          name: `${HOODIE_PRODUCT.name} - ${color.label}`,
          meta: `المقاس: ${sizeCode}`,
          price: HOODIE_PRODUCT.price,
          qty: 1,
          image: colorImg
        });
      }
    }

    cart = [...grouped.values(), ...nonHoodies];
    productQty = selectedBundleQty;
    if (qtyValueEl) qtyValueEl.textContent = String(productQty);
    syncHeroPriceDisplay();
    renderCart();
  };

  
  const getCartPricing = () => {
    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    const rawSubtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const hoodieCount = cart
      .filter((item) => item.id === HOODIE_PRODUCT.id)
      .reduce((sum, item) => sum + item.qty, 0);
    const discountPct = activeIds.includes("bundle") ? getBundleDiscountPct(hoodieCount) : 0;
    const hoodieSubtotal = hoodieCount * HOODIE_PRODUCT.price;
    const bundleDiscount = Math.round((hoodieSubtotal * discountPct) / 100);
    const subtotalAfterDiscount = Math.max(0, rawSubtotal - bundleDiscount);
    const threshold = SHIPPING_CONFIG.freeShippingThreshold;
    const remainingForFree = Math.max(0, threshold - subtotalAfterDiscount);
    const shippingCost = subtotalAfterDiscount === 0 || remainingForFree === 0 ? 0 : SHIPPING_CONFIG.shippingFee;
    const finalTotal = subtotalAfterDiscount + shippingCost;

    return {
      totalCount,
      rawSubtotal,
      discountPct,
      bundleDiscount,
      subtotalAfterDiscount,
      remainingForFree,
      shippingCost,
      finalTotal
    };
  };

  
  const COMPONENTS = [
    {
      id: "sizes",
      name: "المقاسات والأوزان",
      icon: "◧",
      zone: "variants",
      order: 1,
      impactTag: "معدل التحويل",
      crDelta: 0.45,
      aovDelta: 0,
      principle: "ربط المقاسات بنطاقات الوزن يزيل تردد المشتري ويقلل المرتجعات.",
      renderTemplate: () => {
        const selectedOpt = SIZE_OPTIONS.find((s) => s.code === selectedSize);
        return `
          <div class="size-grid" role="group" aria-label="اختر المقاس المناسب">
            ${SIZE_OPTIONS.map(
              (s) => `
              <button type="button" class="size-pill${selectedSize === s.code ? " is-active" : ""}" data-size-pick="${s.code}">
                ${s.code}
              </button>
            `
            ).join("")}
          </div>
          <div class="size-weight-hint">
            ${
              selectedOpt
                ? `المقاس المختار <strong>${selectedOpt.code}</strong>: مناسب لوزن <strong>${selectedOpt.weight}</strong>`
                : "اختر مقاسك لمعرفة نطاق الوزن المناسب قبل الإضافة إلى السلة."
            }
          </div>
        `;
      }
    },
    {
      id: "size-guide",
      name: "جدول المقاسات",
      icon: "▤",
      zone: "size-information",
      order: 1,
      impactTag: "معدل التحويل",
      crDelta: 0.35,
      aovDelta: 0,
      compact: true,
      principle: "القياسات الدقيقة بالسنتيمتر ترفع الثقة وتمنح قرار شراء أسرع.",
      renderTemplate: () => `
        <div class="size-guide-inline-row">
          <button type="button" class="size-guide-trigger-btn" data-open-size-guide>
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 5v4M12 5v3M17 5v4M3 12h18"/></svg>
            <span>جدول المقاسات</span>
          </button>
          <button type="button" class="builder-icon-btn" data-remove-comp="size-guide" aria-label="حذف جدول المقاسات" style="width:24px;height:24px;font-size:0.68rem;">✕</button>
        </div>
      `
    },
    {
      id: "bundle",
      name: "عروض القطع المتعددة",
      icon: "◈",
      zone: "bundle-offers",
      order: 1,
      impactTag: "قيمة الطلب",
      crDelta: 0.25,
      aovDelta: 110,
      principle: "باقات الكميات المتدرجة تحفّز المشتري على زيادة عدد القطع مقابل توفير واضح.",
      renderTemplate: () => {
        const activePricing = getBundlePricing(selectedBundleQty);
        return `
          <div class="bundle-header">
            <span class="bundle-title">كل ما تزود قطع، توفر أكتر!</span>
            <span class="bundle-promo-tag">عروض الباقات</span>
          </div>
          <div class="bundle-list" role="radiogroup" aria-label="اختر باقة القطع">
            ${BUNDLE_OPTIONS.map((opt) => {
              const p = getBundlePricing(opt.qty);
              const isSelected = selectedBundleQty === opt.qty;
              return `
                <button
                  type="button"
                  class="bundle-card${isSelected ? " is-selected" : ""}"
                  role="radio"
                  aria-checked="${isSelected ? "true" : "false"}"
                  data-bundle-qty="${opt.qty}"
                >
                  <div class="bundle-card__top">
                    <span class="bundle-card__label-wrap">
                      <span class="bundle-radio" aria-hidden="true"></span>
                      <span class="bundle-card__name">${opt.label}</span>
                      ${opt.popular ? `<span class="bundle-badge-popular">الأكثر اختيارًا</span>` : ""}
                    </span>
                    <span class="bundle-card__prices">
                      <span class="bundle-price-now">${p.finalTotal} ج.م</span>
                      ${p.discountPct > 0 ? `<span class="bundle-price-old">${p.originalTotal} ج.م</span>` : ""}
                    </span>
                  </div>
                  <div class="bundle-card__meta">
                    <span>${p.discountPct > 0 ? `خصم ${p.discountPct}%` : "السعر الأساسي بدون خصم باقة"}</span>
                    ${
                      p.savings > 0
                        ? `<span class="bundle-savings-pill">توفير ${p.savings} ج.م</span>`
                        : `<span>قطعة واحدة</span>`
                    }
                  </div>
                </button>
              `;
            }).join("")}
          </div>
          <div class="bundle-sizes-box">
            <div style="font-size:0.72rem;font-weight:700;color:#374151;">اختر مقاس كل قطعة في الباقة:</div>
            ${Array.from({ length: selectedBundleQty }, (_, idx) => {
              const currentSize = bundleSizes[idx] || "M";
              return `
                <div class="bundle-size-row">
                  <label for="bundle-size-${idx}">القطعة ${idx + 1}</label>
                  <select id="bundle-size-${idx}" class="bundle-size-select" data-bundle-size-idx="${idx}">
                    ${SIZE_OPTIONS.map(
                      (s) => `<option value="${s.code}"${currentSize === s.code ? " selected" : ""}>${s.code} (${s.weight})</option>`
                    ).join("")}
                  </select>
                </div>
              `;
            }).join("")}
            ${
              activePricing.savings > 0
                ? `<div style="font-size:0.72rem;color:#14532d;font-weight:700;padding-top:0.2rem;border-top:1px solid #e2e8f0;">إجمالي التوفير الحالي: ${activePricing.savings} ج.م</div>`
                : ""
            }
          </div>
        `;
      }
    },
    {
      id: "outfit",
      name: "منتجات تكمل اللوك",
      icon: "⊕",
      zone: "complementary-products",
      order: 1,
      impactTag: "قيمة الطلب",
      crDelta: 0.15,
      aovDelta: 75,
      principle: "اقتراح قطع متناسقة مع اللون المختار يرفع متوسط قيمة الطلب بشكل طبيعي.",
      renderTemplate: () => {
        const colorLabel = (COLOR_VARIANTS[selectedColor] || COLOR_VARIANTS.black).label;
        const recs = getRecommendedOutfitItems();
        return `
          <div class="preview-carousel-header">
            <span style="font-size:0.74rem;font-weight:700;color:#111111;">مقترحة مع اللون ${colorLabel}</span>
            <div class="preview-carousel-nav">
              <button type="button" class="preview-carousel-arrow" data-carousel-dir="prev" aria-label="السابق">→</button>
              <button type="button" class="preview-carousel-arrow" data-carousel-dir="next" aria-label="التالي">←</button>
            </div>
          </div>
          <div class="preview-carousel-track" data-carousel-track>
            ${recs
              .map((item) => {
                const added = isInCart(item.id);
                return `
                  <div class="outfit-carousel-card${added ? " is-selected" : ""}">
                    <div class="outfit-carousel-card__top">
                      <img src="${item.image}" alt="${item.name}" loading="lazy" />
                      <div class="outfit-item__info">
                        <div class="outfit-item__name">${item.name}</div>
                        <div class="outfit-item__price">${item.price} ج.م</div>
                      </div>
                    </div>
                    <button type="button" class="outfit-item__btn" data-toggle-outfit="${item.id}" style="width:100%;">
                      ${added ? "في السلة ✓" : "أضف +"}
                    </button>
                  </div>
                `;
              })
              .join("")}
          </div>
        `;
      }
    },
    {
      id: "fabric",
      name: "تفاصيل الخامة",
      icon: "✦",
      zone: "product-information",
      order: 1,
      impactTag: "معدل التحويل",
      crDelta: 0.4,
      aovDelta: 0,
      principle: "توضيح جودة القطن وتعليمات العناية يبني ثقة حقيقية حول المنتج.",
      renderTemplate: () => `
        <div class="preview-carousel-header">
          <span style="font-size:0.74rem;font-weight:700;color:#111111;">مواصفات وجودة الخامة</span>
          <div class="preview-carousel-nav">
            <button type="button" class="preview-carousel-arrow" data-carousel-dir="prev" aria-label="السابق">→</button>
            <button type="button" class="preview-carousel-arrow" data-carousel-dir="next" aria-label="التالي">←</button>
          </div>
        </div>
        <div class="preview-carousel-track" data-carousel-track>
          <article class="info-carousel-card info-carousel-card--green">
            <span class="info-carousel-card__icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg></span>
            <h5 class="info-carousel-card__title">خامة شتوية ثقيلة</h5>
            <p class="info-carousel-card__desc">${FABRIC_CONFIG.composition}</p>
          </article>
          <article class="info-carousel-card info-carousel-card--green">
            <span class="info-carousel-card__icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"/><line x1="16" y1="8" x2="2" y2="22"/><line x1="17.5" y1="15" x2="9" y2="15"/></svg></span>
            <h5 class="info-carousel-card__title">تبطين فليس ناعم</h5>
            <p class="info-carousel-card__desc">يحفظ الدفء بدون ثقل مزعج طوال اليوم.</p>
          </article>
          <article class="info-carousel-card info-carousel-card--green">
            <span class="info-carousel-card__icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg></span>
            <h5 class="info-carousel-card__title">خياطة مزدوجة</h5>
            <p class="info-carousel-card__desc">أساور وحواف متماسكة تتحمل الاستخدام المتكرر.</p>
          </article>
          <article class="info-carousel-card info-carousel-card--blue">
            <span class="info-carousel-card__icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z"/><path d="M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"/></svg></span>
            <h5 class="info-carousel-card__title">تعليمات العناية</h5>
            <p class="info-carousel-card__desc">${FABRIC_CONFIG.careNote}</p>
          </article>
          <article class="info-carousel-card info-carousel-card--blue">
            <span class="info-carousel-card__icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg></span>
            <h5 class="info-carousel-card__title">هل الخامة بتوبر؟</h5>
            <p class="info-carousel-card__desc">النسيج معالج لتقليل التوبير بشكل ملحوظ مع الغسيل مقلوبًا بماء بارد.</p>
          </article>
        </div>
      `
    },
    {
      id: "policies",
      name: "سياسات الاستبدال والاسترجاع",
      icon: "↺",
      zone: "trust-and-support",
      order: 1,
      impactTag: "معدل التحويل",
      crDelta: 0.35,
      aovDelta: 0,
      principle: "وضوح الضمان وشروط الاستبدال والاسترجاع يقلل الخوف من الشراء أونلاين.",
      renderTemplate: () => `
        <div class="preview-carousel-header">
          <span style="font-size:0.74rem;font-weight:700;color:#111111;">الضمان وسياسات المتجر</span>
          <div class="preview-carousel-nav">
            <button type="button" class="preview-carousel-arrow" data-carousel-dir="prev" aria-label="السابق">→</button>
            <button type="button" class="preview-carousel-arrow" data-carousel-dir="next" aria-label="التالي">←</button>
          </div>
        </div>
        <div class="preview-carousel-track" data-carousel-track>
          <article class="info-carousel-card info-carousel-card--green">
            <span class="info-carousel-card__icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg></span>
            <h5 class="info-carousel-card__title">الضمان والاستبدال السريع</h5>
            <p class="info-carousel-card__desc">ضمان ضد عيوب التصنيع واستبدال فوري للمقاس خلال 14 يومًا.</p>
          </article>
          <article class="info-carousel-card info-carousel-card--blue">
            <span class="info-carousel-card__icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg></span>
            <h5 class="info-carousel-card__title">الاسترجاع المرن</h5>
            <p class="info-carousel-card__desc">إرجاع كامل المبلغ خلال 14 يومًا للقطع غير المستخدمة وبالتاغ الأصلي.</p>
          </article>
          <article class="info-carousel-card info-carousel-card--neutral">
            <span class="info-carousel-card__icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg></span>
            <h5 class="info-carousel-card__title">شروط حالة المنتج</h5>
            <p class="info-carousel-card__desc">المنتج نظيف وغير مغسول وفي عبوته الأصلية مع كافة الملحقات.</p>
          </article>
          <article class="info-carousel-card info-carousel-card--orange">
            <span class="info-carousel-card__icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg></span>
            <h5 class="info-carousel-card__title">تكلفة الشحن المجاني</h5>
            <p class="info-carousel-card__desc">مجاني في حال وجود عيب مصنعي أو عند تجاوز الحد المؤهل للشحن.</p>
          </article>
        </div>
      `
    },
    {
      id: "reviews",
      name: "تقييمات العملاء",
      icon: "★",
      zone: "trust-and-support",
      order: 2,
      impactTag: "معدل التحويل",
      crDelta: 0.5,
      aovDelta: 0,
      principle: "آراء المشترين حول الخامة والمقاس تمنح الزائر طمأنينة فورية.",
      renderTemplate: () => {
        const reviews = [
          {
            name: "عبدالله الدوسري",
            text: "الخامة ثقيلة ودافية جدًا، مقاس L طلع مضبوط تمام على وزن 76 كجم."
          },
          {
            name: "محمد العتيبي",
            text: "اللون ثابت بعد الغسيل والتغليف ممتاز، وصلني خلال يومين."
          },
          {
            name: "سلمان الحربي",
            text: "التفاصيل ممتازة خصوصًا الأساور والقبعة، أنصح فيه للشتاء."
          }
        ];
        return `
          <div class="preview-carousel-header">
            <div style="display:inline-flex;align-items:center;gap:0.35rem;">
              <span style="color:#f59e0b;">★★★★★</span>
              <strong style="font-size:0.78rem;color:#111111;">4.9 من 5</strong>
              <span style="font-size:0.7rem;color:#6b7280;">(148 تقييم)</span>
            </div>
            <div class="preview-carousel-nav">
              <button type="button" class="preview-carousel-arrow" data-carousel-dir="prev" aria-label="التقييم السابق">→</button>
              <button type="button" class="preview-carousel-arrow" data-carousel-dir="next" aria-label="التقييم التالي">←</button>
            </div>
          </div>
          <div class="preview-carousel-track" data-carousel-track>
            ${reviews
              .map(
                (rev) => `
              <article class="review-carousel-card">
                <div class="review-carousel-card__head">
                  <span class="review-author-wrap">
                    <span>${rev.name}</span>
                    <span class="review-verified-dot" aria-hidden="true">✓</span>
                  </span>
                  <span class="preview-stars" aria-label="تقييم 5 نجوم">★★★★★</span>
                </div>
                <p>${rev.text}</p>
              </article>
            `
              )
              .join("")}
          </div>
        `;
      }
    },
    {
      id: "faq",
      name: "الأسئلة الشائعة",
      icon: "？",
      zone: "trust-and-support",
      order: 3,
      impactTag: "معدل التحويل",
      crDelta: 0.3,
      aovDelta: 0,
      principle: "الإجابة المباشرة على أسئلة التوصيل والمقاس والغسيل تزيل عوائق الشراء.",
      renderTemplate: () => {
        const faqs = [
          {
            q: "إزاي أختار المقاس المناسب لي؟",
            a: "اختر حسب جدول الأوزان من S إلى XXL، ولو تفضل قصة أوسع اختر مقاسًا أكبر بدرجة."
          },
          {
            q: "هل الخامة مناسبة للبرد الشديد؟",
            a: "نعم، القطن الثقيل مع التبطين الداخلي الفليس يوفر تدفئة مريحة للأجواء الشتوية."
          },
          {
            q: "هل اللون يبهت أو يوبر مع الغسيل؟",
            a: "مع الغسيل بماء بارد وقلب الهودي للداخل، تحافظ الخامة على لونها وملمسها."
          },
          {
            q: "كم مدة التوصيل المتوقعة؟",
            a: "يتم التجهيز سريعًا والتوصيل خلال 24–48 ساعة في المدن الرئيسية."
          },
          {
            q: "هل أقدر أستبدل المقاس لو طلع غير مناسب؟",
            a: "نعم، يتاح الاستبدال خلال 14 يومًا طالما القطعة بحالتها الأصلية."
          },
          {
            q: "هل الدفع عند الاستلام متاح؟",
            a: "نعم، يتاح الدفع عند الاستلام والدفع الإلكتروني."
          }
        ];
        return `
          <div class="preview-faq-list">
            ${faqs
              .map(
                (item, idx) => `
              <div class="preview-faq-item${idx === 0 ? " is-open" : ""}">
                <button type="button" class="preview-faq-btn" data-faq-toggle>
                  <span>${item.q}</span><span>+</span>
                </button>
                <div class="preview-faq-answer">${item.a}</div>
              </div>
            `
              )
              .join("")}
          </div>
        `;
      }
    },
    {
      id: "delivery",
      name: "مدة التسليم المتوقعة",
      icon: "◷",
      zone: "delivery-estimate",
      order: 1,
      compact: true,
      impactTag: "معدل التحويل",
      crDelta: 0.4,
      aovDelta: 0,
      principle: "العد التنازلي لموعد الشحن اليومي أسفل أزرار الشراء يرفع سرعة اتخاذ القرار.",
      renderTemplate: () => {
        const state = getDeliveryWindowState();
        return `
          <div class="delivery-estimate-card" data-component-block="delivery">
            <div class="delivery-estimate-head" style="justify-content:space-between;">
              <span style="display:inline-flex;align-items:center;gap:0.35rem;">
                <span class="feature-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg></span>
                <span>موعد وصول طلبك المتوقع</span>
              </span>
              <button type="button" class="builder-icon-btn" data-remove-comp="delivery" aria-label="حذف مدة التسليم المتوقعة" style="width:22px;height:22px;font-size:0.65rem;">✕</button>
            </div>
            <p class="delivery-estimate-text">
              اطلب خلال <strong data-delivery-timer style="direction:ltr;display:inline-block;">${state.countdown}</strong> ليصلك طلبك يوم <strong data-delivery-date>${state.dateLabel}</strong>
            </p>
            <div class="delivery-estimate-track" aria-hidden="true">
              <div class="delivery-estimate-fill" data-delivery-progress style="width:${state.progressPct}%;"></div>
            </div>
          </div>
        `;
      }
    }
  ];

  const getComponent = (id) => COMPONENTS.find((c) => c.id === id);

  
  thumbBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      thumbBtns.forEach((t) => t.classList.remove("is-active"));
      btn.classList.add("is-active");
      if (mainImgEl && btn.dataset.storefrontThumb) {
        mainImgEl.src = btn.dataset.storefrontThumb;
      }
    });
  });

  colorSwatchBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextColor = btn.dataset.colorId;
      if (!nextColor || !COLOR_VARIANTS[nextColor] || nextColor === selectedColor) return;
      selectedColor = nextColor;
      syncColorVisuals();
      if (activeIds.includes("outfit")) {
        renderZone("complementary-products");
      }
      renderCart();
    });
  });

  if (qtyValueEl && qtyDecBtn && qtyIncBtn) {
    qtyDecBtn.addEventListener("click", () => {
      productQty = Math.max(1, productQty - 1);
      qtyValueEl.textContent = String(productQty);
    });
    qtyIncBtn.addEventListener("click", () => {
      productQty = Math.min(10, productQty + 1);
      qtyValueEl.textContent = String(productQty);
    });
  }

  const renderCart = () => {
    const pricing = getCartPricing();
    const threshold = SHIPPING_CONFIG.freeShippingThreshold;
    const progressPct = Math.min(100, (pricing.subtotalAfterDiscount / threshold) * 100);

    if (cartBadgeEl) cartBadgeEl.textContent = String(pricing.totalCount);
    if (cartCountEl) cartCountEl.textContent = `${pricing.totalCount} منتج`;

    if (cartShippingBox) {
      cartShippingBox.innerHTML = `
        <div class="cart-shipping-head">
          <span>الشحن المجاني</span>
          <strong style="color:${pricing.remainingForFree === 0 && pricing.subtotalAfterDiscount > 0 ? "#4ade80" : "#ffffff"};">
            ${
              pricing.subtotalAfterDiscount > 0 && pricing.remainingForFree === 0
                ? "مبروك! حصلت على شحن مجاني"
                : `أضف ${pricing.remainingForFree} ج.م للحصول على شحن مجاني`
            }
          </strong>
        </div>
        <div class="cart-shipping-track">
          <div class="cart-shipping-fill" style="width:${progressPct}%;"></div>
        </div>
      `;
    }

    if (cartItemsList) {
      if (cart.length === 0) {
        cartItemsList.innerHTML = `
          <div class="cart-empty">
            سلة التسوق فارغة حاليًا.<br />
            أضف الهودي الشتوي أو أي قطعة من «منتجات تكمل اللوك» لتجربة الشراء.
          </div>
        `;
      } else {
        cartItemsList.innerHTML = cart
          .map(
            (item) => `
            <div class="cart-item">
              <img src="${item.image}" alt="${item.name}" loading="lazy" />
              <div>
                <div class="cart-item__top">
                  <div>
                    <div class="cart-item__name">${item.name}</div>
                    <div class="cart-item__meta">${item.meta} · ${item.price} ج.م</div>
                  </div>
                  <button type="button" class="cart-remove-btn" data-cart-remove="${item.key}" aria-label="حذف ${item.name}">حذف</button>
                </div>
                <div class="cart-item__bottom">
                  <div class="cart-qty">
                    <button type="button" data-cart-dec="${item.key}" aria-label="إنقاص كمية ${item.name}">−</button>
                    <span>${item.qty}</span>
                    <button type="button" data-cart-inc="${item.key}" aria-label="زيادة كمية ${item.name}">+</button>
                  </div>
                  <strong style="font-size:0.82rem;color:#ffffff;">${item.price * item.qty} ج.م</strong>
                </div>
              </div>
            </div>
          `
          )
          .join("");
      }
    }

    if (cartUpsellList) {
      cartUpsellList.innerHTML = getRecommendedOutfitItems()
        .map((item) => {
          const added = isInCart(item.id);
          return `
            <div class="cart-upsell-card${added ? " is-selected" : ""}">
              <div class="cart-upsell-card__top">
                <img src="${item.image}" alt="${item.name}" loading="lazy" />
                <div style="flex:1;min-width:0;">
                  <div style="font-size:0.72rem;font-weight:700;color:#ffffff;line-height:1.35;">${item.name}</div>
                  <div style="font-size:0.68rem;color:#4ade80;">${item.price} ج.م</div>
                </div>
              </div>
              <button
                type="button"
                class="outfit-item__btn"
                data-upsell-add="${item.id}"
                style="width:100%;${added ? "background-color:#189312;border-color:#189312;color:#ffffff;" : ""}"
              >
                ${added ? "أُضيف ✓" : "أضف +"}
              </button>
            </div>
          `;
        })
        .join("");
    }

    if (cartSubtotalEl) cartSubtotalEl.textContent = `${pricing.rawSubtotal} ج.م`;
    if (cartDiscountRowEl && cartDiscountValEl) {
      if (pricing.bundleDiscount > 0) {
        cartDiscountRowEl.classList.remove("is-hidden");
        cartDiscountValEl.textContent = `-${pricing.bundleDiscount} ج.م (${pricing.discountPct}%)`;
      } else {
        cartDiscountRowEl.classList.add("is-hidden");
      }
    }
    if (cartShippingValEl) {
      cartShippingValEl.textContent =
        pricing.subtotalAfterDiscount === 0 ? "0 ج.م" : pricing.shippingCost === 0 ? "مجاني" : `${pricing.shippingCost} ج.م`;
    }
    if (cartTotalEl) cartTotalEl.textContent = `${pricing.finalTotal} ج.م`;
  };

  const addHoodieSelectionToCart = () => {
    if (activeIds.includes("sizes") && !selectedSize && !activeIds.includes("bundle")) {
      if (sizeMsgEl) {
        sizeMsgEl.textContent = "يرجى اختيار المقاس أولاً قبل الإضافة إلى السلة.";
        sizeMsgEl.classList.remove("is-hidden");
      }
      ZONE_CONTAINERS.variants?.scrollIntoView({ behavior: "smooth", block: "nearest" });
      return false;
    }

    if (sizeMsgEl) {
      sizeMsgEl.textContent = "";
      sizeMsgEl.classList.add("is-hidden");
    }

    if (activeIds.includes("bundle") && selectedBundleQty >= 1) {
      syncBundleToCart();
      return true;
    }

    const color = COLOR_VARIANTS[selectedColor] || COLOR_VARIANTS.black;
    const colorImg = getColorImages(selectedColor).front;
    const sizeLabel = selectedSize || "M";
    const key = `${HOODIE_PRODUCT.id}-${selectedColor}-${sizeLabel}`;
    const existing = cart.find((item) => item.key === key);
    if (existing) {
      existing.qty += productQty;
    } else {
      cart.push({
        key,
        id: HOODIE_PRODUCT.id,
        name: `${HOODIE_PRODUCT.name} - ${color.label}`,
        meta: `المقاس: ${sizeLabel}`,
        price: HOODIE_PRODUCT.price,
        qty: productQty,
        image: colorImg
      });
    }
    renderCart();
    return true;
  };

  const toggleOutfitItemInCart = (outfitId, addOnly = false) => {
    const item = OUTFIT_ITEMS.find((entry) => entry.id === outfitId);
    if (!item) return;

    const idx = cart.findIndex((entry) => entry.id === item.id);
    if (idx !== -1) {
      if (addOnly) {
        cart[idx].qty += 1;
      } else {
        cart.splice(idx, 1);
      }
    } else {
      cart.push({
        key: item.id,
        id: item.id,
        name: item.name,
        meta: item.note,
        price: item.price,
        qty: 1,
        image: item.image
      });
    }
    renderCart();
    renderZone("complementary-products");
  };

  
  const openCartDrawer = () => {
    if (!cartDrawer || !cartBackdrop) return;
    renderCart();
    cartDrawer.classList.add("is-open");
    cartBackdrop.classList.add("is-open");
    cartDrawer.setAttribute("aria-hidden", "false");
    cartCloseBtn?.focus();
  };

  const closeCartDrawer = () => {
    if (!cartDrawer?.classList.contains("is-open")) return;
    cartDrawer.classList.remove("is-open");
    cartBackdrop?.classList.remove("is-open");
    cartDrawer.setAttribute("aria-hidden", "true");
    cartTriggerBtn?.focus();
  };

  
  const renderCheckout = () => {
    const pricing = getCartPricing();
    if (checkoutItemsList) {
      checkoutItemsList.innerHTML = cart.length
        ? cart
            .map(
              (item) => `
            <div class="checkout-item-row">
              <div>
                <div style="font-weight:700;color:#111111;">${item.name}</div>
                <div style="font-size:0.68rem;color:#6b7280;">${item.meta} · الكمية: ${item.qty}</div>
              </div>
              <strong style="color:#111111;">${item.price * item.qty} ج.م</strong>
            </div>
          `
            )
            .join("")
        : `<div class="checkout-item-row"><span>لا توجد منتجات في السلة حاليًا.</span></div>`;
    }

    if (checkoutTotalsBox) {
      checkoutTotalsBox.innerHTML = `
        <div class="checkout-total-row"><span>المجموع الفرعي</span><strong>${pricing.rawSubtotal} ج.م</strong></div>
        ${
          pricing.bundleDiscount > 0
            ? `<div class="checkout-total-row" style="color:#189312;"><span>خصم باقة القطع (${pricing.discountPct}%)</span><strong>-${pricing.bundleDiscount} ج.م</strong></div>`
            : ""
        }
        <div class="checkout-total-row"><span>الشحن</span><strong>${pricing.shippingCost === 0 ? "مجاني" : `${pricing.shippingCost} ج.م`}</strong></div>
        <div class="checkout-total-row is-final"><span>الإجمالي النهائي</span><strong>${pricing.finalTotal} ج.م</strong></div>
      `;
    }

    if (checkoutConfirmBanner) {
      if (checkoutConfirmed) {
        checkoutConfirmBanner.textContent =
          "تم تأكيد الطلب التجريبي بنجاح داخل نافذة المعاينة! هذه محاكاة تفاعلية لعرض تجربة التحسين ولا يتم تنفيذ أي عملية دفع حقيقية.";
        checkoutConfirmBanner.classList.remove("is-hidden");
      } else {
        checkoutConfirmBanner.classList.add("is-hidden");
        checkoutConfirmBanner.textContent = "";
      }
    }
  };

  const openCheckoutModal = () => {
    if (!checkoutModal) return;
    closeCartDrawer();
    checkoutConfirmed = false;
    renderCheckout();
    checkoutModal.classList.add("is-open");
    checkoutModal.setAttribute("aria-hidden", "false");
    checkoutCloseBtn?.focus();
  };

  const closeCheckoutModal = () => {
    if (!checkoutModal?.classList.contains("is-open")) return;
    checkoutModal.classList.remove("is-open");
    checkoutModal.setAttribute("aria-hidden", "true");
    checkoutConfirmed = false;
  };

  atcBtn?.addEventListener("click", () => {
    if (addHoodieSelectionToCart()) {
      openCartDrawer();
    }
  });

  buyNowBtn?.addEventListener("click", () => {
    if (addHoodieSelectionToCart()) {
      openCheckoutModal();
    }
  });

  cartTriggerBtn?.addEventListener("click", openCartDrawer);
  cartCloseBtn?.addEventListener("click", closeCartDrawer);
  cartBackdrop?.addEventListener("click", closeCartDrawer);

  cartCheckoutBtn?.addEventListener("click", () => {
    if (cart.length === 0) return;
    openCheckoutModal();
  });

  checkoutCloseBtn?.addEventListener("click", closeCheckoutModal);
  checkoutBackBtn?.addEventListener("click", closeCheckoutModal);
  checkoutModal?.addEventListener("click", (event) => {
    if (event.target === checkoutModal) closeCheckoutModal();
  });
  checkoutConfirmBtn?.addEventListener("click", () => {
    if (cart.length === 0) return;
    checkoutConfirmed = true;
    renderCheckout();
  });

  cartDrawer?.addEventListener("click", (event) => {
    const cartArrow = event.target.closest("[data-cart-carousel-dir]");
    if (cartArrow && cartUpsellList) {
      const delta = cartArrow.dataset.cartCarouselDir === "next" ? -175 : 175;
      cartUpsellList.scrollBy({ left: delta, behavior: "smooth" });
      return;
    }

    const removeBtn = event.target.closest("[data-cart-remove]");
    if (removeBtn) {
      const key = removeBtn.dataset.cartRemove;
      cart = cart.filter((item) => item.key !== key);
      renderCart();
      renderZone("complementary-products");
      return;
    }

    const incBtn = event.target.closest("[data-cart-inc]");
    if (incBtn) {
      const item = cart.find((entry) => entry.key === incBtn.dataset.cartInc);
      if (item) {
        item.qty = Math.min(20, item.qty + 1);
        renderCart();
      }
      return;
    }

    const decBtn = event.target.closest("[data-cart-dec]");
    if (decBtn) {
      const key = decBtn.dataset.cartDec;
      const item = cart.find((entry) => entry.key === key);
      if (item) {
        if (item.qty <= 1) {
          cart = cart.filter((entry) => entry.key !== key);
          renderZone("complementary-products");
        } else {
          item.qty -= 1;
        }
        renderCart();
      }
      return;
    }

    const upsellBtn = event.target.closest("[data-upsell-add]");
    if (upsellBtn) {
      toggleOutfitItemInCart(upsellBtn.dataset.upsellAdd, true);
    }
  });

  
  const openSizeGuideModal = (triggerEl) => {
    if (!sizeGuideModal) return;
    lastSizeGuideTrigger = triggerEl;
    sizeGuideModal.classList.add("is-open");
    sizeGuideModal.setAttribute("aria-hidden", "false");
    sizeGuideCloseBtn?.focus();
  };

  const closeSizeGuideModal = () => {
    if (!sizeGuideModal?.classList.contains("is-open")) return;
    sizeGuideModal.classList.remove("is-open");
    sizeGuideModal.setAttribute("aria-hidden", "true");
    lastSizeGuideTrigger?.focus();
  };

  sizeGuideCloseBtn?.addEventListener("click", closeSizeGuideModal);
  sizeGuideModal?.addEventListener("click", (event) => {
    if (event.target === sizeGuideModal) closeSizeGuideModal();
  });

  
  const renderZone = (zoneId) => {
    const container = ZONE_CONTAINERS[zoneId];
    if (!container) return;

    const zoneComponents = activeIds
      .map(getComponent)
      .filter((comp) => comp && comp.zone === zoneId)
      .sort((a, b) => a.order - b.order);

    container.innerHTML = zoneComponents
      .map((comp) => {
        if (comp.compact) {
          return `<div data-component-block="${comp.id}">${comp.renderTemplate()}</div>`;
        }
        return `
          <section class="builder-block" data-component-block="${comp.id}">
            <div class="builder-block__head">
              <div class="builder-block__title">${comp.icon} ${comp.name}</div>
              <div class="builder-block__actions">
                <button type="button" class="builder-icon-btn" data-remove-comp="${comp.id}" aria-label="حذف ${comp.name}">✕</button>
              </div>
            </div>
            <div class="builder-block__body">${comp.renderTemplate()}</div>
          </section>
        `;
      })
      .join("");
  };

  const renderAllZones = () => {
    Object.keys(ZONE_CONTAINERS).forEach(renderZone);
    if (emptyHintEl) {
      emptyHintEl.style.display = activeIds.length === 0 ? "" : "none";
    }
  };

  const addComponent = (id) => {
    const comp = getComponent(id);
    if (!comp || activeIds.includes(id)) return;
    activeIds.push(id);
    if (id === "bundle") {
      syncHeroPriceDisplay();
    }
    if (id === "delivery") {
      startDeliveryTimer();
    }
    buildPaletteInto(paletteEl, false);
    buildPaletteInto(sheetListEl, true);
    renderZone(comp.zone);
    if (emptyHintEl) emptyHintEl.style.display = "none";
    renderMetrics();
  };

  const removeComponent = (id) => {
    const comp = getComponent(id);
    if (!comp) return;
    activeIds = activeIds.filter((item) => item !== id);
    if (id === "sizes" && sizeMsgEl) {
      sizeMsgEl.textContent = "";
      sizeMsgEl.classList.add("is-hidden");
    }
    if (id === "bundle") {
      selectedBundleQty = 1;
      syncHeroPriceDisplay();
      renderCart();
    }
    if (id === "delivery") {
      stopDeliveryTimer();
    }
    buildPaletteInto(paletteEl, false);
    buildPaletteInto(sheetListEl, true);
    renderZone(comp.zone);
    if (emptyHintEl) {
      emptyHintEl.style.display = activeIds.length === 0 ? "" : "none";
    }
    renderMetrics();
  };

  const buildPaletteInto = (container, isMobileSheet = false) => {
    if (!container) return;
    container.innerHTML = "";

    COMPONENTS.forEach((comp) => {
      const isAdded = activeIds.includes(comp.id);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `builder-item${isAdded ? " is-added" : ""}`;
      btn.draggable = !isAdded && !isMobileSheet;
      btn.disabled = isAdded;
      btn.dataset.componentId = comp.id;
      btn.setAttribute("aria-label", `إضافة ${comp.name}`);

      btn.innerHTML = `
        <span class="builder-item__info">
          <span class="builder-item__icon" aria-hidden="true">${comp.icon}</span>
          <span class="builder-item__name">${comp.name}</span>
        </span>
        <span class="builder-item__tag">${isAdded ? "تمت الإضافة" : comp.impactTag}</span>
      `;

      btn.addEventListener("click", () => {
        addComponent(comp.id);
        if (isMobileSheet) closeSheet();
      });

      if (!isMobileSheet) {
        btn.addEventListener("dragstart", (event) => {
          event.dataTransfer.setData("text/plain", comp.id);
          event.dataTransfer.effectAllowed = "copy";
        });
      }

      container.appendChild(btn);
    });
  };

  
  previewFrameEl.addEventListener("click", (event) => {
    const removeBtn = event.target.closest("[data-remove-comp]");
    if (removeBtn) {
      removeComponent(removeBtn.dataset.removeComp);
      return;
    }

    const arrowBtn = event.target.closest("[data-carousel-dir]");
    if (arrowBtn) {
      const block = arrowBtn.closest("[data-component-block]");
      const track = qs("[data-carousel-track]", block);
      if (track) {
        const delta = arrowBtn.dataset.carouselDir === "next" ? -210 : 210;
        track.scrollBy({ left: delta, behavior: "smooth" });
      }
      return;
    }

    const faqBtn = event.target.closest("[data-faq-toggle]");
    if (faqBtn) {
      faqBtn.closest(".preview-faq-item")?.classList.toggle("is-open");
      return;
    }

    const sizeBtn = event.target.closest("[data-size-pick]");
    if (sizeBtn) {
      selectedSize = sizeBtn.dataset.sizePick;
      bundleSizes[0] = selectedSize;
      if (sizeMsgEl) {
        sizeMsgEl.textContent = "";
        sizeMsgEl.classList.add("is-hidden");
      }
      renderZone("variants");
      return;
    }

    const bundleBtn = event.target.closest("[data-bundle-qty]");
    if (bundleBtn) {
      selectedBundleQty = Number(bundleBtn.dataset.bundleQty) || 1;
      syncBundleToCart();
      renderZone("bundle-offers");
      return;
    }

    const guideBtn = event.target.closest("[data-open-size-guide]");
    if (guideBtn) {
      openSizeGuideModal(guideBtn);
      return;
    }

    const outfitBtn = event.target.closest("[data-toggle-outfit]");
    if (outfitBtn) {
      toggleOutfitItemInCart(outfitBtn.dataset.toggleOutfit, false);
    }
  });

  previewFrameEl.addEventListener("change", (event) => {
    const selectEl = event.target.closest("[data-bundle-size-idx]");
    if (selectEl) {
      const idx = Number(selectEl.dataset.bundleSizeIdx);
      bundleSizes[idx] = selectEl.value;
      syncBundleToCart();
    }
  });

  
  let dragTrack = null;
  let dragStartX = 0;
  let dragScrollLeft = 0;

  const previewShellEl = qs("#builder-preview-shell");
  previewShellEl?.addEventListener("mousedown", (event) => {
    const track = event.target.closest("[data-carousel-track], [data-cart-carousel-track]");
    if (!track || event.target.closest("button")) return;
    dragTrack = track;
    dragStartX = event.pageX;
    dragScrollLeft = track.scrollLeft;
  });

  window.addEventListener("mousemove", (event) => {
    if (!dragTrack) return;
    const walk = event.pageX - dragStartX;
    dragTrack.scrollLeft = dragScrollLeft - walk;
  });

  window.addEventListener("mouseup", () => {
    dragTrack = null;
  });

  
  previewFrameEl.addEventListener("dragover", (event) => {
    event.preventDefault();
    previewFrameEl.classList.add("is-dragover");
  });

  previewFrameEl.addEventListener("dragleave", (event) => {
    if (!previewFrameEl.contains(event.relatedTarget)) {
      previewFrameEl.classList.remove("is-dragover");
    }
  });

  previewFrameEl.addEventListener("drop", (event) => {
    event.preventDefault();
    previewFrameEl.classList.remove("is-dragover");
    const id = event.dataTransfer.getData("text/plain");
    if (id) {
      addComponent(id);
    }
  });

  const renderMetrics = () => {
    const activeComps = activeIds.map(getComponent).filter(Boolean);
    const nextCr = Number(
      (BASELINE_CR + activeComps.reduce((sum, c) => sum + c.crDelta, 0)).toFixed(2)
    );
    const nextAov = Math.round(
      BASELINE_AOV + activeComps.reduce((sum, c) => sum + c.aovDelta, 0)
    );

    animateValue(crDisplay, currentCr, nextCr, (v) => `${v.toFixed(2)}%`);
    animateValue(aovDisplay, currentAov, nextAov, (v) => `${Math.round(v)} ج.م`);

    currentCr = nextCr;
    currentAov = nextAov;

    const formatPct = (pct) => {
      const rounded = Number(pct.toFixed(1));
      return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1);
    };

    if (crDeltaEl && crBeforeEl) {
      if (nextCr > BASELINE_CR) {
        const crPct = ((nextCr - BASELINE_CR) / BASELINE_CR) * 100;
        crDeltaEl.textContent = `↑ ${formatPct(crPct)}% تحسن`;
        crDeltaEl.classList.remove("is-hidden");
        crBeforeEl.textContent = `القيمة قبل التحسين: ${BASELINE_CR.toFixed(2)}%`;
        crBeforeEl.classList.remove("is-hidden");
      } else {
        crDeltaEl.classList.add("is-hidden");
        crBeforeEl.classList.add("is-hidden");
      }
    }

    if (aovDeltaEl && aovBeforeEl) {
      if (nextAov > BASELINE_AOV) {
        const aovPct = ((nextAov - BASELINE_AOV) / BASELINE_AOV) * 100;
        aovDeltaEl.textContent = `↑ ${formatPct(aovPct)}% تحسن`;
        aovDeltaEl.classList.remove("is-hidden");
        aovBeforeEl.textContent = `القيمة قبل التحسين: ${BASELINE_AOV} ج.م`;
        aovBeforeEl.classList.remove("is-hidden");
      } else {
        aovDeltaEl.classList.add("is-hidden");
        aovBeforeEl.classList.add("is-hidden");
      }
    }

    if (insightsEl) {
      if (activeComps.length === 0) {
        insightsEl.innerHTML = `<p class="builder-hint">أضف عنصرًا لعرض أثره على سلوك المشتري.</p>`;
      } else {
        insightsEl.innerHTML = activeComps
          .map(
            (c) => `
            <div class="builder-insight-item">
              <span class="text-accent" aria-hidden="true">●</span>
              <span><strong>${c.name}:</strong> ${c.principle}</span>
            </div>
          `
          )
          .join("");
      }
    }
  };

  
  const openSheet = () => {
    sheetEl?.classList.add("is-open");
    sheetBackdrop?.classList.add("is-open");
    sheetEl?.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    closeSheetBtn?.focus();
  };

  const closeSheet = () => {
    if (!sheetEl?.classList.contains("is-open")) return;
    sheetEl.classList.remove("is-open");
    sheetBackdrop?.classList.remove("is-open");
    sheetEl.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    openSheetBtn?.focus();
  };

  openSheetBtn?.addEventListener("click", openSheet);
  closeSheetBtn?.addEventListener("click", closeSheet);
  sheetBackdrop?.addEventListener("click", closeSheet);

  
  const openFinishModal = (triggerEl) => {
    if (!finishModal) return;
    lastFinishTrigger = triggerEl;
    const activeComps = activeIds.map(getComponent).filter(Boolean);

    if (finishCountEl) finishCountEl.textContent = String(activeComps.length);
    if (finishCrEl) finishCrEl.textContent = `${currentCr.toFixed(2)}%`;
    if (finishAovEl) finishAovEl.textContent = `${currentAov} ج.م`;

    if (finishTagsEl) {
      finishTagsEl.innerHTML = activeComps.length
        ? activeComps.map((c) => `<span class="finish-tag">${c.name}</span>`).join("")
        : `<span class="finish-tag">لم يتم إضافة عناصر بعد</span>`;
    }

    if (finishWaBtn) {
      const msg = "مرحباً محمد، أرغب في طلب تحليل مجاني لموقعي.";
      finishWaBtn.href = `https://wa.me/201206097481?text=${encodeURIComponent(msg)}`;
    }

    finishModal.classList.add("is-open");
    finishModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    finishCloseBtn?.focus();
  };

  const closeFinishModal = () => {
    if (!finishModal?.classList.contains("is-open")) return;
    finishModal.classList.remove("is-open");
    finishModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    lastFinishTrigger?.focus();
  };

  finishBtn?.addEventListener("click", () => openFinishModal(finishBtn));
  finishMobileBtn?.addEventListener("click", () => openFinishModal(finishMobileBtn));
  finishCloseBtn?.addEventListener("click", closeFinishModal);
  finishBackBtn?.addEventListener("click", closeFinishModal);

  finishModal?.addEventListener("click", (event) => {
    if (event.target === finishModal) closeFinishModal();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeCheckoutModal();
      closeCartDrawer();
      closeSizeGuideModal();
      closeFinishModal();
      closeSheet();
    }
  });

  const handleReset = () => {
    activeIds = [];
    selectedColor = "black";
    selectedSize = null;
    selectedBundleQty = 1;
    bundleSizes = ["M", "L", "M", "XL"];
    productQty = 1;
    cart = [];
    checkoutConfirmed = false;
    stopDeliveryTimer();
    try {
      sessionStorage.removeItem(DELIVERY_CUTOFF_STORAGE_KEY);
    } catch {
      
    }

    if (qtyValueEl) qtyValueEl.textContent = "1";
    if (sizeMsgEl) {
      sizeMsgEl.textContent = "";
      sizeMsgEl.classList.add("is-hidden");
    }

    thumbBtns.forEach((btn, idx) => btn.classList.toggle("is-active", idx === 0));
    syncColorVisuals();

    closeCheckoutModal();
    closeCartDrawer();
    closeSizeGuideModal();
    closeFinishModal();
    closeSheet();

    syncHeroPriceDisplay();
    buildPaletteInto(paletteEl, false);
    buildPaletteInto(sheetListEl, true);
    renderAllZones();
    renderMetrics();
    renderCart();
  };

  resetBtn?.addEventListener("click", handleReset);
  mobileResetBtn?.addEventListener("click", handleReset);

  syncColorVisuals();
  syncHeroPriceDisplay();
  buildPaletteInto(paletteEl, false);
  buildPaletteInto(sheetListEl, true);
  renderAllZones();
  renderMetrics();
  renderCart();
}
