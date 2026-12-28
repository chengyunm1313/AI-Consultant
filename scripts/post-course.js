'use strict';

// 只用文章本身的訊號，避免把側欄與相關文章的文字算進來。
const topics = {
  drama: /短劇|分鏡|微電影|系列短片|連續劇|電影製作|影片剪輯|剪映|製片|剪輯工作流/i,
  product: /Google\s*Flow|帶貨|商品短片|產品影片|短影音|短影片|短片製作|影片生成|生成影片|生成式影片|AI\s*(?:生成|製作|商品|行銷|動畫)?影片|圖生影片|文生影片|Veo\s*\d|Seedance|可靈|Kling/i,
  line: /\bCRM\b|預約系統|預約流程|線上預約|自動預約|LINE\s*(?:官方|OA|Bot|機器人|名片|預約)|數位名片|客戶管理|顧客關係|客戶關係|n8n/i,
  training: /企業內訓|企業教育訓練|企業培訓|數位轉型|企業導入|AI 導入|企業 AI|商業策略|商業模式|AI 顧問|團隊協作/i
};

hexo.extend.helper.register('post_course', function (post) {
  const catalog = this.site.data.course_catalog;
  const trial = catalog.find(item => item.trial);
  const tags = [...post.tags.toArray(), ...post.categories.toArray()].map(item => item.name).join(' ');
  const body = this.strip_html(post.content.replace(/<(pre|code)\b[^>]*>[\s\S]*?<\/\1>/gi, ' '));
  const fields = [[post.title, 9], [post.subtitle, 5], [post.description, 4], [tags, 4]];
  let id = 'catalog';
  // 內文單獨命中不足以指定課程。標題明確提到進階技巧時，優先於泛稱「短影音」。
  let best = 3;
  for (const [key, pattern] of Object.entries(topics)) {
    const matches = body.match(new RegExp(pattern, 'gi')) || [];
    let score = fields.reduce((sum, [text, weight]) => sum + (pattern.test(text || '') ? weight : 0), 0)
      + Math.min(3, Math.floor(matches.length / 2));
    if (key === 'drama' && /短劇|分鏡|角色一致|影片剪輯/.test(post.title)) score += 16;
    if (key === 'line' && /預約|CRM|名片/i.test(post.title) && pattern.test(post.title)) score += 16;
    if (score > best) {
      id = key;
      best = score;
    }
  }
  const selected = post.recommended_course || id;
  const training = {
    id: 'training', path: '/corporate-training', title: '邀請享哥到公司分享 AI 實戰',
    format: '企業內訓 · 專題講座', image: '/images/hsu-hsiang.jpg',
    description: '帶著團隊的工作情境來討論。選擇課程主題、人數、時數和地點，就能產生邀課內容，透過 LINE 或 Email 聯絡享哥。'
  };
  const overview = {
    id: 'catalog', title: '下一步，你想動手做什麼？',
    description: '拍一支商品短片、創作系列短劇，或用 LINE 自動處理預約。從你想完成的作品挑一堂課。'
  };
  const course = [...catalog, training, overview].find(item => item.id === selected);
  if (!trial || !course) throw new Error('請檢查課程設定：' + post.path);

  const link = (item, placement, label) => {
    const internal = item === overview;
    const query = new URLSearchParams({
      from_article: post.slug, utm_source: 'blog', utm_medium: 'referral', utm_campaign: 'post_courses',
      utm_content: post.slug + '_' + placement + '_' + item.id
    });
    return {
      id: item.id, placement: 'post_' + placement, label,
      event: internal ? 'course_catalog_click' : item === training ? 'training_click' : 'course_click',
      url: internal ? this.url_for('/courses/') + '?from_article=' + encodeURIComponent(post.slug) :
        'https://course.es2idea.com' + item.path + '?' + query + (item.trial ? '#trial' : '')
    };
  };
  const primary = course === trial ? '免費試學' : course === overview ? '瀏覽所有課程' :
    course === training ? '填寫邀課需求' : '查看課程內容';
  const secondary = [
    [trial, 'trial', 'AI 商品短片免費試學 ↗'],
    [overview, 'catalog', '瀏覽所有課程 →'],
    [training, 'training', '企業內訓與講座邀約 ↗']
  ].filter(([item]) => item !== course && (item !== overview || course === trial || course === training));
  return {
    course, image: course === training ? training.image : course.image && '/images/courses/' + course.image,
    main: link(course, 'primary', primary),
    links: secondary.map(args => link(...args))
  };
});
