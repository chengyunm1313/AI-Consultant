(() => {
  const filters = document.getElementById('filters');
  const cards = Array.from(document.querySelectorAll('.cards .course'));
  // 僅此一趟選課沿用來源，之後獨立進總覽不套用舊文章。
  const query = new URLSearchParams(location.search);
  const article = query.get('from_article');
  const channel = query.get('article_channel');
  if (article && /^[a-zA-Z0-9_-]{1,150}$/.test(article)) {
    for (const card of document.querySelectorAll('.course, .academy, .team a, .sv-invite')) {
      const target = new URL(card.href);
      target.searchParams.set('from_article', article);
      if (['direct','google','youtube','facebook','line','internal','other'].includes(channel)) {
        target.searchParams.set('article_channel', channel);
      }
      card.dataset.trackArticle = '/posts/' + article + '/';
      card.href = target.href;
    }
  }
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
