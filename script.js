const header = document.getElementById("site-header");
const menu = document.getElementById("site-menu");
function syncNav() {
  if (!header || !menu) return;
  const inner = header.querySelector(".header-inner");
  header.classList.add("is-wide");
  const fits = inner.scrollWidth <= inner.clientWidth;
  header.classList.toggle("is-wide", fits);
  if (fits) menu.removeAttribute("popover");
  else menu.setAttribute("popover", "auto");
}
if (header) {
  new ResizeObserver(syncNav).observe(header);
  window.addEventListener("DOMContentLoaded", syncNav);
}

// Schedule filter
const filterBtns = document.querySelectorAll(".filter-btn");
const schedItems = document.querySelectorAll("#sched-list li");
filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    const cat = btn.dataset.filter;
    schedItems.forEach((li) => {
      li.hidden = cat !== "all" && li.dataset.cat !== cat;
    });
  });
});

const form = document.getElementById("naples-form");
const status = document.getElementById("n-status");
if (form && status) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.querySelector(":invalid")?.focus();
      status.textContent = "Please enter your name and a valid email address.";
      return;
    }
    status.textContent = `Welcome to Gulfshore, ${form.elements.name.value.trim()}. Our Naples concierge will reach out shortly.`;
    form.reset();
  });
}


// === Scroll Progress, Video Reel Toggle & Staggered Reveal ===
(() => {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Scroll progress bar (compositor-only scaleX)
  const updateScroll = () => {
    const doc = document.documentElement;
    const max = doc.scrollHeight - doc.clientHeight;
    const pct = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    doc.style.setProperty("--scroll-progress", pct.toFixed(4));
  };
  window.addEventListener("scroll", updateScroll, { passive: true });
  updateScroll();

  // Video reel Pause/Play control (WCAG 2.2.2)
  const video = document.getElementById("showcase-video");
  const toggleBtn = document.querySelector("[data-video-toggle]");
  if (video && toggleBtn) {
    if (prefersReduced) {
      video.pause();
      toggleBtn.textContent = "Play reel";
    }
    toggleBtn.addEventListener("click", () => {
      if (video.paused) {
        video.play().catch(() => {});
        toggleBtn.textContent = "Pause reel";
      } else {
        video.pause();
        toggleBtn.textContent = "Play reel";
      }
    });
  }

  // Staggered intersection reveal
  if (!prefersReduced) {
    const targets = document.querySelectorAll(
      ".card, .disc-card, .method-card, .tier, .tier-card, .price-card, .quote, .quote-card, .phase, .brief, .case, .metric, .box, .trade-card, .model-card, .coach, .coach-card"
    );
    targets.forEach((el, idx) => {
      el.classList.add("anim-reveal", "is-hidden");
      el.style.transitionDelay = `${(idx % 4) * 70}ms`;
    });
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove("is-hidden");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    targets.forEach((el) => io.observe(el));
  }
})();
