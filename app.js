(() => {
  const catButtons = Array.from(document.querySelectorAll("#cat-filters .pill"));
  const diffButtons = Array.from(document.querySelectorAll("#diff-filters .pill"));
  const cards = Array.from(document.querySelectorAll(".recipe-card"));
  const tocItems = Array.from(document.querySelectorAll(".toc-item"));
  const countEl = document.getElementById("filter-count");
  const resetBtn = document.getElementById("reset-filters");
  const emptyState = document.getElementById("empty-state");
  const emptyReset = document.getElementById("empty-reset");

  let activeCat = "visi";
  let activeDiff = "visi";

  function applyFilters() {
    let shown = 0;
    for (const card of cards) {
      const catOk = activeCat === "visi" || card.dataset.cat === activeCat;
      const diffOk = activeDiff === "visi" || card.dataset.diff === activeDiff;
      const visible = catOk && diffOk;
      card.hidden = !visible;
      if (visible) shown++;
    }
    for (const item of tocItems) {
      const catOk = activeCat === "visi" || item.dataset.cat === activeCat;
      const diffOk = activeDiff === "visi" || item.dataset.diff === activeDiff;
      item.hidden = !(catOk && diffOk);
    }
    if (countEl) countEl.textContent = "Rodoma: " + shown + " iš " + cards.length + " receptų";
    const isFiltered = activeCat !== "visi" || activeDiff !== "visi";
    if (resetBtn) resetBtn.hidden = !isFiltered;
    if (emptyState) emptyState.hidden = shown !== 0;
  }

  function resetAll() {
    activeCat = "visi";
    activeDiff = "visi";
    catButtons.forEach((b) => b.classList.toggle("active", b.dataset.cat === "visi"));
    diffButtons.forEach((b) => b.classList.toggle("active", b.dataset.diff === "visi"));
    applyFilters();
  }

  catButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCat = btn.dataset.cat || "visi";
      catButtons.forEach((b) => b.classList.toggle("active", b === btn));
      applyFilters();
    });
  });

  diffButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeDiff = btn.dataset.diff || "visi";
      diffButtons.forEach((b) => b.classList.toggle("active", b === btn));
      applyFilters();
    });
  });

  if (resetBtn) resetBtn.addEventListener("click", resetAll);
  if (emptyReset) emptyReset.addEventListener("click", resetAll);

  // Jei nuoroda veda į šiuo metu filtro paslėptą receptą, filtrai nuimami, kad receptas būtų matomas.
  function revealHashTarget() {
    const id = decodeURIComponent(location.hash.slice(1));
    if (!id) return;
    const card = cards.find((c) => c.id === id);
    if (card && card.hidden) {
      resetAll();
      card.scrollIntoView();
    }
  }
  window.addEventListener("hashchange", revealHashTarget);

  applyFilters();
})();
