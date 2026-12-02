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
  grid.innerHTML = items.map((c, i) => `<img style="--i:${Math.min(i, 14)}" src="/images/${c.src}.webp" alt="${c.alt}" loading="lazy" data-zoom>`).join("");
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

document.getElementById("year").textContent = new Date().getFullYear();

/* ================= MOTION ================= */
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine = matchMedia("(pointer: fine)").matches;

// Smooth scrolling (Lenis) with anchor support
let lenis = null;
if (!reduce && window.Lenis) {
  lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
  const raf = (time) => { lenis.raf(time); requestAnimationFrame(raf); };
  requestAnimationFrame(raf);
  document.querySelectorAll('a[href^="#"]').forEach((a) => a.addEventListener("click", (e) => {
    const id = a.getAttribute("href");
    if (id.length < 2) return;
    const el = document.querySelector(id);
    if (el) { e.preventDefault(); lenis.scrollTo(el, { offset: -70 }); }
  }));
}

// Headline word split
document.querySelectorAll(".hero h1, .contact h2").forEach((h) => {
  const words = [];
  h.childNodes.forEach((node) => {
    const grad = node.nodeType === 1 && node.classList.contains("grad");
    (node.textContent || "").split(/(\s+)/).forEach((w) => {
      if (!w.trim()) { words.push(w); return; }
      words.push(`<span class="w${grad ? " grad-w" : ""}"><span>${w}</span></span>`);
    });
  });
  h.innerHTML = words.join("");
  h.classList.add("split");
  h.querySelectorAll(".w > span").forEach((s, i) => (s.style.transitionDelay = `${i * 70}ms`));
});
requestAnimationFrame(() => setTimeout(() => {
  document.querySelector(".hero").classList.add("is-ready");
  document.querySelector(".hero h1").classList.add("is-in");
}, 120));

document.querySelectorAll('.filters, .videos__row').forEach((el) => el.setAttribute('data-lenis-prevent-touch', ''));

// Stagger groups
document.querySelectorAll("[data-stagger]").forEach((g) => [...g.children].forEach((c, i) => c.style.setProperty("--i", i)));

// Clip reveal for big frames
document.querySelectorAll(".browser--wide, .site-showcase .browser").forEach((el) => el.classList.add("clip"));

// Count-up
const fmt = (el, v) => {
  const dec = +(el.dataset.dec || 0);
  let n = v.toFixed(dec);
  if (el.dataset.sep) n = Number(n).toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec });
  el.textContent = (el.dataset.prefix || "") + n + (el.dataset.suffix || "");
};
const countUp = (el) => {
  const end = parseFloat(el.dataset.count), dur = 1800, t0 = performance.now();
  const step = (t) => { const p = Math.min(1, (t - t0) / dur); fmt(el, end * (1 - Math.pow(1 - p, 4))); if (p < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
};

// One observer for every reveal type
const revealSel = ".head, .site-showcase, .case-card, .lending, .browser--wide, .clip, [data-stagger], .contact h2, .tools, .process__head, .booking, .contact__list";
const revealEls = document.querySelectorAll(revealSel);
if ("IntersectionObserver" in window && !reduce) {
  revealEls.forEach((el) => { if (!el.matches("[data-stagger], .clip, .contact h2")) el.classList.add("reveal"); });
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (!en.isIntersecting) return;
    en.target.classList.add("is-in");
    en.target.querySelectorAll("[data-count]").forEach(countUp);
    io.unobserve(en.target);
  }), { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("is-in"));
}

// Scroll progress, nav state, active link, hero parallax
const bar2 = document.querySelector(".progress"), nav = document.querySelector(".nav");
const navLinks = [...document.querySelectorAll(".nav__links a")];
const sections = navLinks.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
const frames = [...document.querySelectorAll(".hero__visual .frame, .float-stat")];
frames.forEach((f) => f.classList.add("parallax"));
const onScroll = () => {
  const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
  bar2.style.transform = `scaleX(${h > 0 ? y / h : 0})`;
  nav.classList.toggle("is-scrolled", y > 30);
  let cur = null;
  sections.forEach((s, i) => { if (s.getBoundingClientRect().top < innerHeight * 0.4) cur = i; });
  navLinks.forEach((a, i) => a.classList.toggle("is-active", i === cur));
  if (!reduce && y < innerHeight * 1.2) frames.forEach((f, i) => (f.style.translate = `0 ${y * [0.06, -0.12, -0.2, -0.08][i % 4]}px`));
};
addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Pointer effects (desktop only): magnetic buttons, card glow, hero tilt
if (fine && !reduce) {
  document.querySelectorAll(".btn").forEach((b) => {
    b.addEventListener("mousemove", (e) => {
      const r = b.getBoundingClientRect();
      b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.18}px, ${(e.clientY - r.top - r.height / 2) * 0.25}px)`;
    });
    b.addEventListener("mouseleave", () => (b.style.transform = ""));
  });
  document.addEventListener("mousemove", (e) => {
    const card = e.target.closest(".result, .bento__item");
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - r.left}px`);
    card.style.setProperty("--my", `${e.clientY - r.top}px`);
  });
  const vis = document.querySelector(".hero__visual");
  const main = document.querySelector(".frame--main");
  vis.addEventListener("mousemove", (e) => {
    const r = vis.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    main.style.transform = `perspective(1600px) rotateY(${-9 + x * 8}deg) rotateX(${3 - y * 6}deg)`;
  });
  vis.addEventListener("mouseleave", () => (main.style.transform = ""));
}

// Stop page scroll behind lightbox
new MutationObserver(() => { if (!lenis) return; box.hidden ? lenis.start() : lenis.stop(); }).observe(box, { attributes: true });
