function copyText(text, label) {
  if (!navigator.clipboard) {
    const ta = document.createElement("textarea"); ta.value = text; document.body.appendChild(ta); ta.select(); document.execCommand("copy"); document.body.removeChild(ta); showToast(label || "Copié !"); return;
  }
  navigator.clipboard.writeText(text).then(() => showToast(label || "✅ Copié : " + text));
}
function showToast(message) {
  let toast = document.getElementById("copy-toast");
  if (!toast) { toast = document.createElement("div"); toast.id = "copy-toast"; document.body.appendChild(toast); }
  toast.textContent = message; toast.classList.add("show");
  clearTimeout(window._toastTimer); window._toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}
window.onscroll = function() {
  const btn = document.getElementById("scrollToTopBtn");
  if (!btn) return;
  btn.style.display = (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) ? "block" : "none";
};
function topFunction() { window.scrollTo({top: 0, behavior: 'smooth'}); }

document.addEventListener("DOMContentLoaded", () => {
  const now = new Date();
  const dateFr = now.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).toUpperCase();
  const shortDateFr = now.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
  const bannerDateEl = document.getElementById("live-date-display");
  if (bannerDateEl) bannerDateEl.textContent = dateFr;
  document.querySelectorAll(".dynamic-verify-date").forEach(el => el.textContent = shortDateFr);

  let activeFilter = "all";
  const searchInput = document.getElementById("service-search");
  const filterBtns = document.querySelectorAll(".filter-btn[data-filter]");
  const statusEl = document.getElementById("filter-status");

  function applyFilters() {
    const q = searchInput ? searchInput.value.toLowerCase().trim() : "";
    let totalVisible = 0;
    document.querySelectorAll(".card[data-search]").forEach((card) => {
      const hay = card.getAttribute("data-search").toLowerCase();
      const cat = card.getAttribute("data-cat") || "";
      const type = card.getAttribute("data-type") || "";
      const matchesSearch = !q || hay.includes(q);
      const matchesFilter = (activeFilter === "all") || (cat === activeFilter) || (type === activeFilter);
      const show = matchesSearch && matchesFilter;
      card.style.display = show ? "flex" : "none";
      if (show) totalVisible++;
    });
    document.querySelectorAll(".cat-section[data-cat-section]").forEach((sec) => {
      const visible = sec.querySelectorAll('.card[data-search]:not([style*="display: none"])').length;
      sec.style.display = visible > 0 ? "block" : "none";
    });
    if (statusEl) {
      statusEl.textContent = totalVisible + " offre" + (totalVisible > 1 ? "s" : "") + " affichée" + (totalVisible > 1 ? "s" : "");
    }
  }

  if (searchInput) searchInput.addEventListener("input", applyFilters);
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      activeFilter = btn.getAttribute("data-filter");
      applyFilters();
    });
  });
});
