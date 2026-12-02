// Creative gallery with filters
const pad = (n) => String(n).padStart(2, "0");
const range = (n, f) => Array.from({ length: n }, (_, i) => f(i + 1));
const CATS = [
  ["best", "Best of"],
  ["elev8", "ELEV8"],
  ["lending", "Private lending"],
  ["realestate", "Real estate & finance"],
  ["ai", "AI creative"],
];
const creative = [
  ...range(9, (n) => ({ src: `elev8-26-${pad(n)}`, cat: "elev8", alt: `ELEV8 2026 webinar ad ${n}` })),
  ...range(10, (n) => ({ src: `elev8-${pad(n)}`, cat: "elev8", alt: `ELEV8 2025 event ad ${n}` })),
  ...range(9, (n) => ({ src: `pl-${pad(n)}`, cat: "lending", alt: `Private lending ad, Québec homeowners ${n}` })),
  ...range(16, (n) => ({ src: `ad-${pad(n)}`, cat: "realestate", alt: `Real estate and finance ad ${n}` })),
  ...range(18, (n) => ({ src: `ai-${pad(n)}`, cat: "ai", alt: `AI creative ${n}` })),
];
// Hand-picked strongest pieces across campaigns, interleaved
const BEST = ["elev8-26-01", "pl-04", "elev8-26-02", "pl-01", "elev8-03", "elev8-26-06", "pl-07", "ad-01",
  "elev8-26-03", "pl-03", "elev8-26-07", "ai-01", "pl-02", "elev8-26-09", "ad-02", "elev8-08",
  "pl-09", "elev8-26-05", "ai-05", "elev8-10", "pl-05", "elev8-26-08"];
const grid = document.getElementById("creative-grid");
const bar = document.querySelector(".creative-filters");
const bySrc = Object.fromEntries(creative.map((c) => [c.src, c]));
function showCreative(cat) {
  const items = cat === "best" ? BEST.map((s) => bySrc[s]).filter(Boolean) : creative.filter((c) => c.cat === cat);
  grid.innerHTML = items.map((c) => `<img src="/images/${c.src}.webp" alt="${c.alt}" loading="lazy" data-zoom>`).join("");
  bar.querySelectorAll("button").forEach((b) => b.classList.toggle("is-active", b.dataset.cat === cat));
}
bar.innerHTML = CATS.map(([k, label]) => {
  const n = k === "best" ? BEST.length : creative.filter((c) => c.cat === k).length;
  return `<button class="tab" data-cat="${k}">${label} <span class="count">${n}</span></button>`;
}).join("");
bar.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) showCreative(b.dataset.cat); });
showCreative("best");

// AI videos: Drive thumbnail as poster, load the player on click
document.querySelectorAll(".vid").forEach((v) => {
  const id = v.dataset.video;
  v.style.backgroundImage = `url(https://drive.google.com/thumbnail?id=${id}&sz=w600)`;
  v.addEventListener("click", () => {
    if (v.classList.contains("is-playing")) return;
    v.classList.add("is-playing");
    v.insertAdjacentHTML("beforeend", `<iframe src="https://drive.google.com/file/d/${id}/preview" allow="autoplay; fullscreen" allowfullscreen title="${v.textContent.trim()}"></iframe>`);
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
const els = document.querySelectorAll(".head, .pillar, .bento__item, .site-showcase, .case-card, .result, .q, .board, .lending, .vid, .model, .steps li, .browser--wide");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } });
  }, { threshold: 0.1 });
  els.forEach((el) => { el.classList.add("reveal"); io.observe(el); });
}

document.getElementById("year").textContent = new Date().getFullYear();
