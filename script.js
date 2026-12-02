// Creative galleries
const pad = (n) => String(n).padStart(2, "0");
const sets = {
  ads: Array.from({ length: 16 }, (_, i) => [`/images/ad-${pad(i + 1)}.webp`, `Ad creative ${i + 1}`]),
  ai: Array.from({ length: 18 }, (_, i) => [`/images/ai-${pad(i + 1)}.webp`, `AI creative ${i + 1}`]),
};
for (const [key, items] of Object.entries(sets)) {
  const panel = document.querySelector(`[data-panel="${key}"]`);
  panel.innerHTML = items
    .map(([src, alt]) => `<img src="${src}" alt="${alt}" loading="lazy" data-zoom>`)
    .join("");
}

// Tabs
document.querySelectorAll(".tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach((t) => {
      t.classList.toggle("is-active", t === tab);
      t.setAttribute("aria-selected", t === tab);
    });
    document.querySelectorAll("[data-panel]").forEach((p) => {
      p.hidden = p.dataset.panel !== tab.dataset.tab;
    });
  });
});

// Lightbox
const box = document.querySelector(".lightbox");
const boxImg = box.querySelector("img");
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
function closeBox() {
  box.hidden = true;
  document.body.style.overflow = "";
}
document.addEventListener("keydown", (e) => e.key === "Escape" && !box.hidden && closeBox());

// Mobile nav
const toggle = document.querySelector(".nav__toggle");
const links = document.querySelector(".nav__links");
toggle.addEventListener("click", () => {
  const open = links.classList.toggle("is-open");
  toggle.setAttribute("aria-expanded", open);
});
links.addEventListener("click", (e) => e.target.tagName === "A" && links.classList.remove("is-open"));

// Reveal on scroll
const revealEls = document.querySelectorAll(".section__head, .card, .feature, .case__intro, .case-grid, .steps li, .gallery");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        en.target.classList.add("is-in");
        io.unobserve(en.target);
      }
    });
  }, { threshold: 0.12 });
  revealEls.forEach((el) => {
    el.classList.add("reveal");
    io.observe(el);
  });
}

document.getElementById("year").textContent = new Date().getFullYear();
