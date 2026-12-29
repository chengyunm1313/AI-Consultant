'use strict';

// 只用文章本身的訊號，避免把側欄與相關文章的文字算進來。
const topics = {
  web: /Vibe\s*Coding|商業網站|個人網站|網頁設計|網站開發|架站|銷售頁|Landing Page|綠界|金流|訂位系統|預約系統|線上預約|預約流程|LINE\s*(?:官方|OA|Bot|機器人|名片)|數位名片|CRM/i,
  gas: /Apps?\s*Script|\bGAS\b|Google\s*(?:Sheets|表單|試算表)|行政流程|表單|報表自動化|n8n|工作流|流程自動化/i,
  commerce: /AI\s*(?:網紅|模特|虛擬人)|虛擬網紅|聯盟行銷|蝦皮|電商|分潤|品牌代言|選品/i,
  filming: /短劇|分鏡|微電影|系列短片|連續劇|電影製作|影片剪輯|拍攝|實拍|剪映|Remotion|剪輯工作流|剪輯|首尾幀/i,
  brand: /品牌|文案|社群|簡報|行銷|圖卡|NotebookLM|生圖|圖像生成|提示詞|ChatGPT|Gemini/i,
  agent: /AI\s*Agent|智慧代理|辦公|自動化|週報|Codex|Claude\s*(?:Code|Desktop|Cowork)|MCP|Antigravity/i,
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
    if (key === 'filming' && /短劇|分鏡|角色一致|影片剪輯/.test(post.title)) score += 16;
    if (key === 'product' && /Google Flow|短影音|短影片|帶貨|商品短片/i.test(post.title)) score += 12;
    if (key === 'commerce' && /AI\s*網紅|聯盟行銷|電商/i.test(post.title)) score += 18;
    if (key === 'web' && /預約|CRM|名片|Vibe\s*Coding|網站|銷售頁/i.test(post.title) && pattern.test(post.title)) score += 16;
    if (score > best) {
      id = key;
      best = score;
    }
  }
  const choice = post.recommended_course || id;
  const selected = choice === 'drama' ? 'filming' : choice === 'line' ? 'web' : choice;
  const training = {
    id: 'training', path: '/corporate-training', title: '邀請享哥到公司分享 AI 實戰',
    format: '企業內訓 · 專題講座', image: '/images/hsu-hsiang.jpg',
    description: '帶著團隊的工作情境來討論。選擇課程主題、人數、時數和地點，就能產生邀課內容，透過 LINE 或 Email 聯絡享哥。'
  };
  const overview = {
    id: 'catalog', title: '下一步，你想動手做什麼？',
    description: '先免費試做一支商品短片，或從品牌行銷、影音創作、辦公自動化與商業網站挑一門實體課。'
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
  const primary = course === trial ? '到線上學院免費試學' : course === overview ? '瀏覽所有課程' :
    course === training ? '填寫邀課需求' : '到線上學院看課綱';
  const secondary = [
    [trial, 'trial', 'AI 商品短片免費試學 ↗'],
    [overview, 'catalog', '瀏覽所有課程 →'],
    [training, 'training', '企業內訓與講座邀約 ↗']
  ].filter(([item]) => item !== course).slice(0, 2);
  return {
    course, image: course === training ? training.image : course.image && '/images/courses/' + course.image,
    main: link(course, 'primary', primary),
    links: secondary.map(args => link(...args))
  };
});
