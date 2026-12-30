// 卡片與結構化資料共用順序和目的頁，僅訪客點擊的連結附帶歸因。
hexo.extend.helper.register('course_catalog', function (entries) {
  const academy = 'https://course.es2idea.com';
  const campaign = '?utm_source=blog&utm_medium=referral&utm_campaign=course_catalog';
  const courses = entries.map(course => {
    const url = academy + course.path;
    const href = url + campaign + '&utm_content=' + encodeURIComponent(course.id) + (course.trial ? '#trial' : '');
    return {...course, url, href, cover: '/images/courses/' + course.image};
  });
  const trials = courses.filter(course => course.trial);
  if (trials.length !== 1) throw new Error('課程總覽須指定一門主打免費試學課程');
  const workshops = courses.filter(course => !course.trial);
  return {academy, campaign, trial: trials[0], workshops, all: [...trials, ...workshops]};
});
