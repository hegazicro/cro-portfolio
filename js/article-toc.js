function initArticleToc() {
  const prose = document.querySelector(".article-prose");
  const tocNav = document.querySelector("#article-toc");
  const tocList = document.querySelector("#article-toc-list");
  if (!prose || !tocNav || !tocList) return;

  const headings = Array.from(prose.querySelectorAll("h2, h3"));
  if (!headings.length) {
    tocNav.hidden = true;
    return;
  }

  tocList.innerHTML = "";
  headings.forEach((h, idx) => {
    if (!h.id) h.id = `sec-${idx + 1}`;
    const li = document.createElement("li");
    li.className = `article-toc__item${h.tagName === "H3" ? " is-sub" : ""}`;
    const a = document.createElement("a");
    a.href = `#${h.id}`;
    a.textContent = h.textContent.trim();
    a.addEventListener("click", (e) => {
      e.preventDefault();
      h.scrollIntoView({ behavior: "smooth", block: "start" });
      history.replaceState(null, "", `#${h.id}`);
    });
    li.appendChild(a);
    tocList.appendChild(li);
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initArticleToc);
} else {
  initArticleToc();
}
