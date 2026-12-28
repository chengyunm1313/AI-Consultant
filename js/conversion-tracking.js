(function () {
  'use strict';

  var trackedData = [
    ['trackPlacement', 'placement'],
    ['trackArticle', 'article_path'],
    ['trackCourse', 'course_id'],
    ['trackMethod', 'contact_method']
  ];

  function trackLinkClick(event) {
    var target = event.target;
    if (!(target instanceof Element)) return;

    var link = target.closest('a[data-track-event]');
    if (!link) return;

    var eventName = link.getAttribute('data-track-event');
    if (!eventName) return;

    sendEvent(eventName, link);
  }

  function sendEvent(eventName, link) {
    var params = {
      page_path: window.location.pathname
    };

    trackedData.forEach(function (item) {
      var value = link.dataset[item[0]];
      if (value) params[item[1]] = value;
    });

    if (params.course_id) {
      params.recommended_course = link.closest('[data-recommendation]').dataset.recommendation;
      if (eventName !== 'post_course_view') params.link_url = link.href;
    }

    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, params);
      return;
    }

    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(['event', eventName, params]);
  }

  document.addEventListener('click', trackLinkClick);

  // 同一次載入只計一次曝光，區分閱讀文章與實際看見推薦。
  var block = document.getElementById('learn-next');
  if (block && 'IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      if (entries.some(function (entry) { return entry.intersectionRatio >= 0.5; })) {
        observer.disconnect();
        sendEvent('post_course_view', block.querySelector('[data-track-placement="post_primary"]'));
      }
    }, { threshold: 0.5 });
    observer.observe(block);
  }
})();
