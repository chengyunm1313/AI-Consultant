'use strict';

const { validate, courses } = require('../tools/seanverse-media');

// 建置時以 Hexo 實際產生的文章路徑檢查關聯，避免媒體連到草稿或不存在的網址。
hexo.extend.filter.register('before_generate', function () {
  const posts = this.locals.get('posts').toArray();
  validate(this.locals.get('data').seanverse, new Set(posts.map(post => '/' + post.path)));
});

hexo.extend.helper.register('seanverse_courses', () => courses);

// 首頁與原創作品共用首集和放映室，新增其他影片不會改變首播入口。
hexo.extend.helper.register('seanverse_program', ({videos, podcasts}) => ({
  trailer: videos.find(video => video.id === 'mq9tYjDckV4') || videos[0],
  training: 'https://course.es2idea.com/corporate-training?utm_source=seanverse',
  media: {videos, podcasts, courses}
}));
