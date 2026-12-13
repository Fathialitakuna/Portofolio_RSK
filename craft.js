// ---------- FILTER KARYA ----------
(() => {
  const buttons = [...document.querySelectorAll('.ch-filter button')];
  const grid = document.querySelector('.works');
  const cards = [...document.querySelectorAll('.work')];
  const empty = document.querySelector('.works-empty');
  if (!buttons.length || !grid) return;

  buttons.forEach((btn) => btn.addEventListener('click', () => {
    const f = btn.dataset.filter;
    grid.dataset.filter = f;
    buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));

    let shown = 0;
    cards.forEach((c) => {
      const ok = f === 'all' || c.dataset.cat === f;
      c.hidden = !ok;
      if (ok) shown++;
    });
    if (empty) empty.hidden = shown > 0;
  }));
})();