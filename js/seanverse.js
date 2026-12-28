(() => {
  'use strict';

  const $ = (s) => document.querySelector(s),
    all = (s) => [...document.querySelectorAll(s)],
    scenes = all('article'),
    art = all('.art'),
    gate = $('#gate'),
    reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const backdrop = $('#b .art').cloneNode();
  backdrop.className = 'blur';
  backdrop.alt = '';
  $('#b').prepend(backdrop);
  /* 放映室 */
  const { videos, podcasts, courses } = JSON.parse($('#seanverse-data').textContent);
  const modal = $('#player'),
    screenEl = $('#screen'),
    playlist = $('#playlist');
  function play(id) {
    const podcast = podcasts.some((item) => item.id === id);
    const list = podcast ? podcasts : videos;
    const item = list.find((entry) => entry.id === id);
    if (!item) return;
    stop();
    menu(false);
    $('#room').textContent = podcast ? 'AI 是黃金還是垃圾？' : '作品放映室';
    playlist.replaceChildren(
      ...list.map(
        (entry) =>
          new Option(
            podcast ? 'EP' + entry.number + ' ｜ ' + entry.title : entry.title + ' ｜ ' + entry.episode,
            entry.id,
          ),
      ),
    );
    playlist.value = id;
    playlist.hidden = list.length < 2;
    $('#movieTitle').textContent = (podcast ? 'EP' + item.number + ' ｜ ' : '') + item.title;
    $('#episode').textContent = item.episode;
    $('#lesson').textContent = item.lesson;
    $('#external').href = 'https://www.youtube.com/watch?v=' + id;
    $('#learn').textContent = item.cta + ' ↗';
    $('#learn').href =
      courses[item.course] +
      '?utm_source=seanverse&utm_medium=' +
      (podcast ? 'podcast' : 'portfolio') +
      '&utm_content=' +
      id;
    const ask = $('#ask');
    ask.href = ask.dataset.training + (podcast ? '#gold' : id === 'SfiRZCCfl08' ? '#brand' : '#video');
    for (const button of [$('#learn'), $('#ask')]) button.dataset.trackPlacement = id;
    $('#related').hidden = !item.article;
    $('#clip').hidden = !item.clip;
    if (item.article) $('#related').href = item.article;
    if (item.clip) $('#clip').href = 'https://www.youtube.com/shorts/' + item.clip;
    modal.classList.toggle('wide', item.format === 'wide');
    if (!modal.open) modal.showModal();
    modal.scrollTop = 0;
    const frame = document.createElement('iframe');
    frame.title = item.title + ' ' + item.episode;
    frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&playsinline=1&rel=0';
    screenEl.replaceChildren(frame);
  }
  all('[data-media]').forEach((link) =>
    link.addEventListener('click', (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      play(link.dataset.media);
    }),
  );
  playlist.onchange = () => play(playlist.value);
  modal.onclose = () => {
    if (!modal.open) screenEl.replaceChildren();
  };
  $('#helpOpen').onclick = () => {
    stop();
    $('#help').showModal();
  };
  for (const [dialog, button] of [
    [modal, $('#close')],
    [$('#help'), $('#helpClose')],
  ]) {
    button.onclick = () => dialog.close();
    dialog.onclick = (event) => {
      if (event.target === dialog) dialog.close();
    };
  }

  const clamp = (x) => Math.max(0, Math.min(1, x)),
    smooth = (x) => x * x * (3 - 2 * x);
  let shown = 0,
    lastTime = 0;
  let current = -1,
    frame = 0,
    anim = 0,
    span,
    geometry;
  function measure() {
    span = ($('.reel').offsetHeight - $('.stage').offsetHeight) / 3;
    geometry = art.map((im, i) => {
      const w = im.offsetWidth,
        h = im.offsetHeight,
        r = Math.max(w / 1672, h / 941),
        pos = getComputedStyle(im)
          .objectPosition.split(' ')
          .map((v) => parseFloat(v) / 100);
      return [
        w,
        h,
        im.offsetTop,
        (w - 1672 * r) * pos[0] + (i === 0 ? 1024 : 834) * r,
        (h - 941 * r) * pos[1] + (i === 0 ? 160 : 348) * r,
      ];
    });
    cancelAnimationFrame(frame);
    frame = 0;
    shown = target();
    draw();
  }
  function target() {
    return Math.min(3, Math.max(0, scrollY / span || 0));
  }
  // 保留原生捲動，讓鏡頭依時間追上滾輪的離散位移。
  function follow(now) {
    frame = 0;
    const goal = target(),
      dt = Math.max(1, Math.min(40, now - lastTime));
    lastTime = now;
    shown += (goal - shown) * (1 - Math.exp(-dt / 92));
    if (reduce.matches || anim || Math.abs(goal - shown) < 0.00045) shown = goal;
    else frame = requestAnimationFrame(follow);
    draw();
  }
  function draw() {
    $('header').classList.toggle('reading', scrollY > 3 * span + 1);
    let t = shown,
      k = Math.min(2, Math.floor(t)),
      u = clamp((t - k - 0.115) / 0.77);
    if (reduce.matches) u = Math.round(u);
    const a = scenes[k],
      b = scenes[k + 1],
      p = smooth(u),
      n = k + (p >= 0.5 ? 1 : 0);
    scenes.forEach((s, i) => {
      s.style.zIndex = i === k + 1 ? 2 : 0;
      const show = (i === k && p < 1) || (i === k + 1 && p > 0);
      s.style.visibility = show ? 'visible' : 'hidden';
      if (show) {
        s.style.clipPath = 'none';
        s.style.opacity = 1;
        s.querySelector('.copy').style.opacity = 1;
        if (i < 3) art[i].style.transform = 'none';
      }
    });
    gate.style.display = 'none';
    if (p > 0 && p < 1) {
      a.querySelector('.copy').style.opacity = smooth(clamp(1 - u * 2.3));
      b.querySelector('.copy').style.opacity = smooth(clamp(1 - (1 - u) * 2.3));
      if (k === 2) {
        b.style.opacity = p;
        art[2].style.transform = 'scale(' + (1 + 0.1 * p) + ')';
      } else {
        let [w, h, top, x, y] = geometry[k === 0 ? 0 : 2];
        x = x + (w / 2 - x) * p;
        y = y + top + (innerHeight / 2 - y) * p;
        const r = p * Math.hypot(Math.max(x, w - x), Math.max(y, innerHeight - y)) + 1;
        const origin = x + 'px ' + y + 'px';
        art[k].style.transformOrigin = x + 'px ' + (y - geometry[k][2]) + 'px';
        art[k].style.transform = 'scale(' + (1 + 0.3 * p) + ')';
        art[k + 1].style.transformOrigin = '50% 46%';
        art[k + 1].style.transform = 'scale(' + (1 + 0.19 * (1 - p)) + ')';
        gate.className = k ? 'ring' : 'rift';
        gate.style.transform = 'none';
        if (k === 0) {
          const shape = (d) => {
            let pts = [];
            for (let j = 0; j < 32; j++) {
              const angle = (j * Math.PI) / 16 + u * 0.35,
                rad = r * (1 + (1 - p) * 0.41 * Math.cos(4 * angle - Math.PI)) + d;
              pts.push(x + rad * Math.cos(angle) + 'px ' + (y + rad * Math.sin(angle)) + 'px');
            }
            return 'polygon(' + pts.join(',') + ')';
          };
          b.style.clipPath = shape(0);
          gate.style.clipPath = shape(4);
          gate.style.zIndex = 1;
          b.style.zIndex = 2;
        } else {
          b.style.clipPath = 'circle(' + r + 'px at ' + origin + ')';
          gate.style.clipPath = 'none';
          gate.style.zIndex = 5;
          gate.style.transform =
            'translate3d(' + (x - r) + 'px,' + (y - r) + 'px,0) scale(' + r / 400 + ')';
        }
        gate.style.display = 'block';
        gate.style.opacity = Math.min(1, Math.sin(u * Math.PI) * 2);
      }
    }
    a.querySelector('.copy').style.pointerEvents = u > 0.27 ? 'none' : '';
    b.querySelector('.copy').style.pointerEvents = u < 0.73 ? 'none' : '';
    if (n !== current) {
      current = n;
      scenes.forEach((s, i) => (s.inert = i !== n));
      $('.jump b').textContent = '0' + (n + 1);
      all('.dots button').forEach((b, i) => b.setAttribute('aria-current', i === n));
      $('#next').innerHTML =
        ['探索享哥宇宙', '找課程與資源', '邀課與選課', '讀實戰筆記'][n] +
        ' <i>↓</i>';
    }
  }
  function stop() {
    cancelAnimationFrame(anim);
    anim = 0;
    $('#play').textContent = '▶　自動導覽';
  }
  function go(i, auto = false) {
    stop();
    menu(false);
    if (scrollY > 3 * span + 1) {
      scrollTo({ top: i * span, behavior: reduce.matches ? 'instant' : 'smooth' });
      return;
    }
    let start = shown;
    if (auto && start > 2.95) start = 0;
    const now = performance.now(),
      len = Math.abs(i - start) * (auto ? 5300 : 1480);
    function step(time) {
      let f = clamp((time - now) / len),
        v = start + (i - start) * (auto ? f : smooth(f));
      scrollTo(0, Math.round(v * span));
      shown = target();
      draw();
      if (f < 1) anim = requestAnimationFrame(step);
      else stop();
    }
    if (len < 1 || (reduce.matches && !auto)) scrollTo(0, i * span);
    else {
      anim = requestAnimationFrame(step);
      $('#play').textContent = 'Ⅱ　暫停';
    }
  }
  function menu(on) {
    $('nav').classList.toggle('show', on);
    $('#menu').setAttribute('aria-expanded', on);
  }
  $('#menu').onclick = () => menu(!$('nav').classList.contains('show'));
  all('[data-go]').forEach((b) => (b.onclick = () => go(+b.dataset.go)));
  $('#next').onclick = () => {
    if (current < 3) return go(current + 1);
    stop();
    $('#notes').focus({ preventScroll: true });
    $('#notes').scrollIntoView({ behavior: reduce.matches ? 'instant' : 'smooth' });
  };
  const filters = all('.note-topics button');
  const list = $('#note-list');
  const [featured, ...cards] = [...all('#note-list .note'), ...($('#more-notes')?.content.children || [])];
  filters.forEach(button => {
    button.onclick = () => {
      filters.forEach(item => item.setAttribute('aria-pressed', item === button));
      const selected = button.dataset.cards.split(' ').map(index => cards[index]);
      selected.forEach(card => card.dataset.trackPlacement = 'home_' + button.textContent);
      list.replaceChildren(featured, ...selected);
    };
  });
  $('#play').onclick = () => (anim ? stop() : go(3, true));
  for (const e of ['wheel', 'touchstart', 'keydown'])
    addEventListener(
      e,
      (ev) => {
        if (e === 'touchstart' && ev.target.closest('button')) return;
        stop();
        if (ev.key === 'Escape') menu(false);
      },
      { passive: true },
    );
  addEventListener(
    'scroll',
    () => {
      if (!anim && !frame) {
        lastTime = performance.now() - 12;
        frame = requestAnimationFrame(follow);
      }
    },
    { passive: true },
  );
  addEventListener('resize', measure);
  measure();
})();
