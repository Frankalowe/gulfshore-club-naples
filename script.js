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
