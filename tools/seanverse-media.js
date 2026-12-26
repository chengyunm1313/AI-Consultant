'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { parseArgs } = require('node:util');
const file = path.resolve(__dirname, '../source/_data/seanverse.json');
const courses = {
  advanced: 'https://course.es2idea.com/courses/ai-short-video-advanced',
  trial: 'https://course.es2idea.com/ai-short-video',
  academy: 'https://course.es2idea.com/courses'
};

function videoId(input) {
  const pattern = /^[a-zA-Z0-9_-]{11}$/;
  if (typeof input === 'string' && pattern.test(input)) return input;
  const url = new URL(input);
  let id;
  if (url.hostname === 'youtu.be') id = url.pathname.slice(1);
  if (/^(www\.|m\.)?youtube\.com$/.test(url.hostname)) {
    id = url.pathname === '/watch' ? url.searchParams.get('v')
      : url.pathname.match(/^\/(shorts|live|embed)\/([^/]+)\/?$/)?.[2];
  }
  if (!id || !pattern.test(id)) throw Error('請提供正確的 YouTube 影片網址或 ID');
  return id;
}

function validate(data, postPaths) {
  const ids = new Set();
  const episodes = new Set();
  for (const group of ['videos', 'podcasts']) {
    if (!Array.isArray(data[group])) throw Error(group + ' 必須是陣列');
    for (const item of data[group]) {
      const { id, format, course, article, clip, number } = item;
      if (!id || videoId(id) !== id || ids.has(id)) throw Error('影片 ID 錯誤或重複 ' + id);
      ids.add(id);
      for (const field of ['title', 'episode', 'lesson', 'cta']) {
        if (typeof item[field] !== 'string' || !item[field].trim()) throw Error(id + ' 缺少 ' + field);
      }
      if (!Object.hasOwn(courses, course) || !['short', 'wide'].includes(format)) {
        throw Error(id + ' 課程或畫幅錯誤');
      }
      if (group === 'podcasts') {
        if (!Number.isSafeInteger(number) || number < 1 || episodes.has(number)) throw Error('集數錯誤或重複 ' + number);
        episodes.add(number);
      }
      if (article !== undefined && (typeof article !== 'string' || !/^\/posts\/[^/?#]+\/$/.test(article) ||
          (postPaths && !postPaths.has(article)))) throw Error('找不到對應文章 ' + article);
      if (clip !== undefined && (!clip || videoId(clip) !== clip || id === clip)) throw Error('精華影片 ID 錯誤');
    }
  }
  if (!data.videos.length) throw Error('請至少保留一部作品');
  return data;
}

function update(data, group, values) {
  if (!['videos', 'podcasts'].includes(group)) throw Error('請指定 videos 或 podcasts');
  const id = videoId(values.url);
  const list = data[group];
  const index = list.findIndex(item => item.id === id);
  const { url, first, ...fields } = values;
  if (fields.number !== undefined) fields.number = Number(fields.number);
  if (fields.clip) fields.clip = videoId(fields.clip);
  const item = { id, format: 'wide', ...list[index], ...fields };
  if (index >= 0) list.splice(index, 1);
  list.splice(first || index < 0 ? 0 : index, 0, item);
  return validate(data);
}

if (require.main === module) {
  const options = { first: { type: 'boolean' } };
  for (const key of ['url', 'title', 'episode', 'format', 'lesson', 'course', 'cta', 'number', 'article', 'clip']) {
    options[key] = { type: 'string' };
  }
  const { positionals, values } = parseArgs({ options, allowPositionals: true });
  const data = validate(JSON.parse(fs.readFileSync(file, 'utf8')));
  if (positionals.length) {
    if (positionals.length !== 1) throw Error('只接受一個媒體類別');
    update(data, positionals[0], values);
    const temp = file + '.' + process.pid + '.tmp';
    fs.writeFileSync(temp, JSON.stringify(data, null, 2) + '\n', { flag: 'wx' });
    fs.renameSync(temp, file);
  }
  console.log('作品 ' + data.videos.length + ' 部，Podcast ' + data.podcasts.length + ' 集');
}
module.exports = { validate, courses, update };
