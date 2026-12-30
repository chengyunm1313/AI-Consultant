(() => {
  'use strict';

  const results = document.getElementById('jr-results');
  if (results) initIndex(results);
  const article = document.querySelector('.jr-reading');
  if (article) initReader(article);

  function initIndex(root) {
    const form = document.querySelector('.jr-search');
    const field = form.elements.q;
    const tabs = [...root.querySelectorAll('.jr-tabs button')];
    const grid = root.querySelector('.jr-cards');
    const pager = root.querySelector('.jr-pages');
    const status = root.querySelector('.jr-status');
    const feature = document.querySelector('.jr-feature');
    const sample = grid.firstElementChild;
    const initialCards = [...grid.children];
    const initialPages = [...pager.children];
    const size = Number(root.dataset.size) || 10;
    let request, revision = 0, timer;
    const state = { topic: 0, page: 1, q: '' };

    root.querySelectorAll('select').forEach(select => {
      select.addEventListener('change', () => location.assign(select.value));
    });
    if (!tabs.length || !sample) {
      form.onsubmit = e => {
        e.preventDefault();
        const target = new URL(form.action);
        target.hash = new URLSearchParams({ q: field.value });
        location.assign(target);
      };
      return;
    }

    function card(post) {
      const a = sample.cloneNode(true);
      const img = a.querySelector('img');
      a.href = "/" + post.path;
      img.src = post.cover;
      img.style.objectPosition = post.position;
      a.querySelector('.jr-meta span').textContent = post.category;
      const time = a.querySelector('time');
      time.dateTime = post.date.replaceAll('.', '-');
      time.textContent = post.date;
      a.querySelector('h3').textContent = post.title;
      a.querySelector('p').textContent = post.summary;
      return a;
    }
    function change(patch, scroll = false) {
      Object.assign(state, patch);
      history.replaceState({ ...history.state, journal: { ...state } }, '');
      render(scroll);
    }
    function pagination(total) {
      pager.replaceChildren();
      const button = (text, n) => {
        const el = document.createElement('button');
        el.textContent = text;
        el.setAttribute('aria-label', '第 ' + n + ' 頁');
        if (n === state.page) {
          el.className = 'current';
          el.setAttribute('aria-current', 'page');
        }
        el.onclick = () => change({ page: n }, true);
        pager.append(el);
      };
      if (state.page > 1) button('←', state.page - 1);
      for (let i = 1; i <= total; i++) {
        if (i === 1 || i === total || Math.abs(i - state.page) <= 1) button(i, i);
        else if (Math.abs(i - state.page) === 2) pager.append('…');
      }
      if (state.page < total) button('→', state.page + 1);
    }
    async function render(scroll) {
      const version = ++revision;
      const q = state.q.trim().toLowerCase();
      const filtering = state.topic || q;
      tabs.forEach((tab, i) => tab.setAttribute('aria-pressed', String(i === state.topic)));
      if (feature) feature.hidden = !!filtering;
      status.replaceChildren();
      if (!filtering) {
        grid.replaceChildren(...initialCards);
        pager.replaceChildren(...initialPages);
      } else {
        status.textContent = '搜尋中…';
        try {
          request ||= fetch(root.dataset.index).then(r => {
            if (!r.ok) throw Error('index');
            return r.json();
          });
          const posts = await request;
          if (revision !== version) return;
          const found = posts.filter(post => post.topics.includes(tabs[state.topic].value) &&
            (!q || [post.title, post.category, post.summary, ...post.tags].join(' ').toLowerCase().includes(q)));
          const start = (state.page - 1) * size;
          grid.replaceChildren(...found.slice(start, start + size).map(card));
          status.textContent = found.length ? '共 ' + found.length + ' 篇文章' : '找不到符合條件的文章';
          pagination(Math.ceil(found.length / size));
        } catch {
          request = null;
          if (revision !== version) return;
          status.textContent = '暫時無法載入搜尋索引，請稍後再試。';
          grid.replaceChildren(...initialCards);
          pager.replaceChildren(...initialPages);
        }
        const reset = document.createElement('button');
        reset.textContent = '清除篩選 ×';
        reset.onclick = () => { field.value = ''; change({ topic: 0, q: '', page: 1 }); };
        status.append(reset);
      }
      if (scroll) root.scrollIntoView();
    }
    tabs.forEach((tab, i) => tab.onclick = () => change({ topic: i, page: 1 }));
    field.oninput = () => {
      clearTimeout(timer);
      timer = setTimeout(() => change({ q: field.value, page: 1 }), 160);
    };
    form.onsubmit = e => {
      e.preventDefault();
      clearTimeout(timer);
      field.blur();
      change({ q: field.value, page: 1 }, true);
    };
    if (history.state?.journal) Object.assign(state, history.state.journal);
    const query = new URLSearchParams(location.hash.slice(1)).get('q');
    if (query) {
      state.q = query;
      history.replaceState({ ...history.state, journal: { ...state } }, '', location.pathname + location.search);
    }
    field.value = state.q;
    if (state.topic || state.q) render(false);
  }

  function initReader(reader) {
    const toc = reader.querySelector('#toc');
    const mobile = matchMedia('(max-width:1000px)');
    const sync = () => { toc.open = !mobile.matches; };
    sync();
    mobile.addEventListener('change', sync);
    toc.addEventListener('click', e => {
      if (mobile.matches && e.target.closest('a')) toc.open = false;
    });
    toc.addEventListener('keydown', e => {
      if (e.key === 'Escape') { toc.open = false; toc.querySelector('summary').focus(); }
    });
    for (const table of reader.querySelectorAll('.jr-body table')) {
      if (table.closest('.highlight, .jr-table')) continue;
      const wrap = document.createElement('div');
      wrap.className = 'jr-table';
      wrap.tabIndex = 0;
      table.before(wrap);
      wrap.append(table);
    }
    const progress = document.getElementById('sv-progress');
    const sections = [...toc.querySelectorAll('a[href^="#"]')].map(link =>
      [link, document.getElementById(decodeURIComponent(link.hash.slice(1))) ]).filter(pair => pair[1]);
    const end = reader.querySelector('#learn-next');
    let current, pending = false;
    function update() {
      pending = false;
      const distance = scrollY + end.getBoundingClientRect().top - innerHeight;
      progress.style.transform = 'scaleX(' + Math.min(1, scrollY / Math.max(1, distance)) + ')';
      const active = sections.filter(([, heading]) => heading.getBoundingClientRect().top < 165).pop()?.[0];
      if (active !== current) {
        current?.removeAttribute('aria-current');
        active?.setAttribute('aria-current', 'location');
        current = active;
      }
    }
    function schedule() {
      if (!pending) requestAnimationFrame(update);
      pending = true;
    }
    window.addEventListener('scroll', schedule, { passive:true });
    new ResizeObserver(schedule).observe(reader);
    update();
  }
})();
