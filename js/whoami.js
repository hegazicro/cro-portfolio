import { qs, qsa } from "./utils.js";

export function initWhoami() {
  const stage = qs("#whoami-stage");
  const tags = qsa("[data-draggable-tag]", stage || document);
  if (!stage || !tags.length) return;

  tags.forEach((tag) => {
    let isDragging = false;
    let startX = 0;
    let startY = 0;
    let originX = 0;
    let originY = 0;
    let minDx = -Infinity;
    let maxDx = Infinity;
    let minDy = -Infinity;
    let maxDy = Infinity;

    const getCurrentOffset = () => ({
      x: parseFloat(tag.style.getPropertyValue("--drag-x")) || 0,
      y: parseFloat(tag.style.getPropertyValue("--drag-y")) || 0
    });

    tag.addEventListener("pointerdown", (event) => {
      if (event.button !== 0 && event.pointerType === "mouse") return;
      isDragging = true;
      tag.classList.remove("is-settling");
      tag.classList.add("is-dragging");
      tag.setPointerCapture(event.pointerId);

      const current = getCurrentOffset();
      originX = current.x;
      originY = current.y;
      startX = event.clientX;
      startY = event.clientY;

      
      const stageRect = stage.getBoundingClientRect();
      const tagRect = tag.getBoundingClientRect();
      const pad = 8;
      minDx = current.x + (stageRect.left + pad - tagRect.left);
      maxDx = current.x + (stageRect.right - pad - tagRect.right);
      minDy = current.y + (stageRect.top + pad - tagRect.top);
      maxDy = current.y + (stageRect.bottom - pad - tagRect.bottom);
    });

    tag.addEventListener("pointermove", (event) => {
      if (!isDragging) return;
      const nextX = Math.max(minDx, Math.min(maxDx, originX + (event.clientX - startX)));
      const nextY = Math.max(minDy, Math.min(maxDy, originY + (event.clientY - startY)));

      tag.style.setProperty("--drag-x", `${nextX.toFixed(1)}px`);
      tag.style.setProperty("--drag-y", `${nextY.toFixed(1)}px`);
    });

    const endDrag = (event) => {
      if (!isDragging) return;
      isDragging = false;
      tag.classList.remove("is-dragging");
      tag.classList.add("is-settling");
      if (tag.hasPointerCapture(event.pointerId)) {
        tag.releasePointerCapture(event.pointerId);
      }
    };

    tag.addEventListener("pointerup", endDrag);
    tag.addEventListener("pointercancel", endDrag);
  });
}
