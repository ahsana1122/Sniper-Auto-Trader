/* =========================================================
   Tools & Partners Section — filtering logic
   Each card declares its category in data-category.
   A card can belong to more than one category by listing
   space-separated values, e.g. data-category="trading utilities"
   ========================================================= */

(function () {
  const section = document.querySelector(".tools-section");
  if (!section) return;

  const filterButtons = section.querySelectorAll(".filter-btn");
  const cards = section.querySelectorAll(".tool-card");
  const grid = section.querySelector(".tools-grid");

  function applyFilter(filter) {
    let visibleCount = 0;

    cards.forEach((card) => {
      const raw = (card.dataset.category || "").trim();
      const cardCategories = raw ? raw.split(/\s+/) : [];
      const matches = filter === "all" || cardCategories.includes(filter);

      if (matches) {
        card.removeAttribute("hidden");
        // Restart fade-in animation
        card.classList.remove("is-entering");
        void card.offsetWidth; // force reflow
        card.classList.add("is-entering");
        visibleCount += 1;
      } else {
        card.setAttribute("hidden", "");
      }
    });

    // Empty state if a category has no tools yet
    let emptyEl = grid.querySelector(".tools-empty");
    if (visibleCount === 0) {
      if (!emptyEl) {
        emptyEl = document.createElement("div");
        emptyEl.className = "tools-empty";
        emptyEl.textContent = "No tools in this category yet — check back soon.";
        grid.appendChild(emptyEl);
      }
    } else if (emptyEl) {
      emptyEl.remove();
    }
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      applyFilter(btn.dataset.filter);
    });
  });

  // Initial state
  applyFilter("all");
})();
