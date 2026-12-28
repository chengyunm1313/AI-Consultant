(() => {
  const filters = document.getElementById('filters');
  const cards = Array.from(document.querySelectorAll('.course'));
  filters.addEventListener('click', event => {
    const selected = event.target.closest('button[data-filter]');
    if (!selected) return;
    const category = selected.dataset.filter;
    for (const button of filters.querySelectorAll('button')) {
      button.setAttribute('aria-pressed', String(button === selected));
    }
    for (const card of cards) card.hidden = Boolean(category && card.dataset.category !== category);
    document.getElementById('total').textContent = '共 ' + cards.filter(card => !card.hidden).length + ' 門課程';
  });
  filters.hidden = false;
})();
