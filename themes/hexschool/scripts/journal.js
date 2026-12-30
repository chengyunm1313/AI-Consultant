'use strict';

const { stripHTML } = require('hexo-util');
const topics = ['最新文章', '影音創作', 'AI自動化', '商業策略', 'AI工具'];

hexo.extend.helper.register('is_journal', function () {
  return this.is_post() || this.is_category() || this.is_tag() || this.is_archive() ||
    this.page.base === '/blog/' || /^blog\//.test(this.page.path);
});

function matches(post, topic) {
  if (topic === topics[0]) return true;
  if (topic === topics[1]) return /短片|影片|短劇|影音|分鏡/.test(post.title);
  return post.categories.toArray().some(category => category.name === topic);
}
hexo.extend.helper.register('journal_topics', () => topics);
hexo.extend.helper.register('journal_matches', matches);

function card(post) {
  const categories = post.categories.map(c => c.name);
  const summary = post.description || post.subtitle || stripHTML(post.content).replace(/\s+/g, ' ').trim();
  return {
    path: post.path, title: post.title || post.slug,
    cover: post.cover || '/images/default-cover.png', position: post.cover_position || 'center',
    date: post.date.format('YYYY.MM.DD'), category: categories.join(' · '),
    summary: summary.length > 105 ? summary.slice(0, 105) + '…' : summary
  };
}
hexo.extend.helper.register('journal_card', card);

// 保留 Hexo 的靜態分頁，只在使用搜尋或篩選時讀取全站索引。
hexo.extend.generator.register('journal-search', function (locals) {
  const entries = locals.posts.sort('-date').map(post => ({
    ...card(post),
    tags: post.tags.map(tag => tag.name),
    topics: topics.filter(topic => matches(post, topic))
  }));
  return { path: 'blog/articles.json', data: JSON.stringify(entries) };
});
