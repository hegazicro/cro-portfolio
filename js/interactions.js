import { qs, qsa } from "./utils.js";

const CASE_STUDIES = {
  checkout: {
    tag: "التجارة الإلكترونية · مسار الدفع",
    title: "إعادة تصميم مسار الدفع في متجر إلكتروني",
    summary:
      "دراسة حالة توضح كيف يؤدي تقليل الحقول غير الضرورية وتوضيح تكاليف الشحن مبكرًا إلى تقليل الاحتكاك في لحظة اتخاذ قرار الشراء.",
    focusPoints: [
      "اختصار خطوات الدفع وتوحيد حقول العنوان والدفع",
      "إبراز مؤشرات الثقة وسياسة الاسترجاع بجانب زر الإتمام",
      "تحسين التوافق مع الجوال ولوحة المفاتيح الرقمية"
    ]
  },
  saas: {
    tag: "المنصات الرقمية · صفحات الهبوط",
    title: "هندسة صفحة هبوط لمنصة رقمية",
    summary:
      "إعادة بناء التسلسل البصري والرسالة التسويقية فوق الطية لربط مشكلة الزائر بالحل فورًا، مع توجيه بصري واضح نحو تجربة المنتج.",
    focusPoints: [
      "صياغة عرض قيمة مباشر يخاطب ألم العميل خلال 5 ثوانٍ",
      "ترتيب الاعتراضات الشائعة والرد عليها قبل زر الإجراء",
      "توحيد نداء الفعل وتقليل الروابط المشتتة"
    ]
  },
  product: {
    tag: "التجارة الإلكترونية · صفحة المنتج",
    title: "تحسين صفحة المنتج لرفع وضوح القرار",
    summary:
      "تطوير هيكلة صفحة المنتج عبر إبراز الفوائد العملية، تبسيط اختيار المقاسات والباقات، وتثبيت زر الإضافة للسلة على الجوال.",
    focusPoints: [
      "عرض الفوائد الأساسية بدل الاكتفاء بالمواصفات التقنية",
      "تبسيط اختيار المتغيرات وتقليل الحيرة البصرية",
      "توفير شريط إجراء ثابت يسهّل الإضافة للسلة أثناء التمرير"
    ]
  },
  funnel: {
    tag: "التحليل والتدقيق · مسار التحويل",
    title: "تدقيق مسار التحويل وتحليل نقاط التسرب",
    summary:
      "فحص كمّي ونوعي لرحلة المستخدم من الإعلان حتى إتمام الطلب، مع تحديد الصفحات الأعلى تسربًا وصياغة فرضيات اختبار قابلة للقياس.",
    focusPoints: [
      "تحليل خرائط التفاعل وتسجيلات الجلسات لاكتشاف نقاط التردد",
      "تصنيف الفرضيات حسب الأثر المتوقع وسهولة التنفيذ",
      "بناء خارطة طريق واضحة للاختبارات المستمرة"
    ]
  }
};

export function initInteractions() {
  const modal = qs("#case-study-modal");
  const modalTag = qs("#modal-tag");
  const modalTitle = qs("#modal-title");
  const modalSummary = qs("#modal-summary");
  const modalPoints = qs("#modal-points");
  const closeBtn = qs("#modal-close");
  const triggers = qsa("[data-project]");

  let lastTrigger = null;

  const closeModal = () => {
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastTrigger) lastTrigger.focus();
  };

  const openModal = (key, triggerEl) => {
    const data = CASE_STUDIES[key];
    if (!modal || !data) return;

    lastTrigger = triggerEl;
    modalTag.textContent = data.tag;
    modalTitle.textContent = data.title;
    modalSummary.textContent = data.summary;
    modalPoints.innerHTML = data.focusPoints
      .map((point) => `<li class="bento-card__point">${point}</li>`)
      .join("");

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    if (closeBtn) closeBtn.focus();
  };

  triggers.forEach((btn) => {
    btn.addEventListener("click", () => {
      openModal(btn.dataset.project, btn);
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", closeModal);
  }

  if (modal) {
    modal.addEventListener("click", (event) => {
      if (event.target === modal) closeModal();
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal?.classList.contains("is-open")) {
      closeModal();
    }
  });

  
  const waFloat = qs("#wa-float");
  if (waFloat) {
    const syncFloatVisibility = () => {
      const hasOpenOverlay = Boolean(
        qs("#header-nav.is-open") ||
          qs("#builder-finish-modal.is-open") ||
          qs("#builder-sheet.is-open") ||
          qs("#case-study-modal.is-open")
      );
      waFloat.classList.toggle("is-hidden", hasOpenOverlay);
    };

    const classObserver = new MutationObserver(syncFloatVisibility);
    classObserver.observe(document.body, {
      subtree: true,
      attributes: true,
      attributeFilter: ["class"]
    });
    syncFloatVisibility();
  }

  
  const copyBtn = qs("[data-copy-email]");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.dataset.copyEmail;
      const label = qs(".copy-status", copyBtn);
      if (!email) return;

      try {
        await navigator.clipboard.writeText(email);
        if (label) {
          const original = label.textContent;
          label.textContent = "تم نسخ البريد ✓";
          setTimeout(() => {
            label.textContent = original;
          }, 2000);
        }
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  }
}
