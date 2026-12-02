// Creative galleries
const pad = (n) => String(n).padStart(2, "0");
const sets = {
  ads: Array.from({ length: 16 }, (_, i) => [`/images/ad-${pad(i + 1)}.webp`, `Ad creative ${i + 1}`]),
  ai: Array.from({ length: 18 }, (_, i) => [`/images/ai-${pad(i + 1)}.webp`, `AI creative ${i + 1}`]),
};
for (const [key, items] of Object.entries(sets)) {
  const panel = document.querySelector(`[data-panel="${key}"]`);
  if (panel) panel.innerHTML = items.map(([src, alt]) => `<img src="${src}" alt="${alt}" loading="lazy" data-zoom>`).join("");
}

// Creative tabs
document.querySelectorAll(".tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach((t) => t.classList.toggle("is-active", t === tab));
    document.querySelectorAll("[data-panel]").forEach((p) => (p.hidden = p.dataset.panel !== tab.dataset.tab));
  });
});

// Results filters
document.querySelectorAll(".filter").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach((b) => b.classList.toggle("is-active", b === btn));
    const f = btn.dataset.filter;
    document.querySelectorAll(".result").forEach((r) => {
      r.hidden = f !== "all" && !r.dataset.cat.split(" ").includes(f);
    });
  });
});

// Lightbox
const box = document.querySelector(".lightbox");
const boxImg = box.querySelector("img");
const closeBox = () => { box.hidden = true; document.body.style.overflow = ""; };
document.addEventListener("click", (e) => {
  const img = e.target.closest("[data-zoom]");
  if (img) {
    boxImg.src = img.currentSrc || img.src;
    boxImg.alt = img.alt;
    box.hidden = false;
    document.body.style.overflow = "hidden";
  } else if (!box.hidden && (e.target === box || e.target.closest(".lightbox__close"))) {
    closeBox();
  }
});
document.addEventListener("keydown", (e) => e.key === "Escape" && !box.hidden && closeBox());

// Mobile nav
const toggle = document.querySelector(".nav__toggle");
const links = document.querySelector(".nav__links");
toggle.addEventListener("click", () => toggle.setAttribute("aria-expanded", links.classList.toggle("is-open")));
links.addEventListener("click", (e) => e.target.tagName === "A" && links.classList.remove("is-open"));

// Reveal on scroll
const els = document.querySelectorAll(".head, .pillar, .bento__item, .site-showcase, .case-card, .result, .q, .board, .model, .steps li, .browser--wide");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } });
  }, { threshold: 0.1 });
  els.forEach((el) => { el.classList.add("reveal"); io.observe(el); });
}

document.getElementById("year").textContent = new Date().getFullYear();
