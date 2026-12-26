# 享哥宇宙首頁影音上稿

平常直接把 YouTube 連結交給 Codex 即可。例如「把這支 Shorts 放到首頁第一個，導到短影音免費試學」或「這是《AI 是黃金還是垃圾？》第 1 集，關聯這篇文章和這支精華，讓我先看本機版」。專案 Skill 是 `update-seanverse-media`。

## 首頁呈現

- `source/_data/seanverse.json` 是唯一影音清單，首頁從上到下依序讀取。這是人工精選，沒有排程抓取頻道，不必設定 API 金鑰。
- `videos` 前三部顯示在英雄集結。第四部起出現「更多作品」，放映室選單可以切換全部作品。手機按鈕適合用 4 到 6 個字的系列名，完整片名放在 `episode`。
- `podcasts` 為空時保留 AI 黃金五力專欄與籌備說明。第一筆會顯示在指揮中心，之後可用放映室選單切換歷集。回補舊集時記得調整排序。
- 每一筆都會公開，請勿填入私密連結或尚未核准的草稿。沒有影片的 Podcast 不用先建空白項目。原文章、網址、YouTube 後台都不會被修改。

## 用指令更新

在專案根目錄執行。把大括號替換為實際資料，影片網址保留引號。支援 watch、Shorts、youtu.be、live、embed 或 11 碼 ID，僅儲存 ID。

```sh
node tools/seanverse-media.js videos --url '{影片網址}' \
  --title '怪盜享哥' --episode '{本集標題}' --format short \
  --lesson '{這部作品可以學到什麼}' --course advanced --cta '學角色設定與分鏡'

node tools/seanverse-media.js podcasts --url '{完整節目網址}' \
  --number 1 --title '{本集主題}' --episode '{案例簡介}' \
  --article '/posts/ai-gold-or-trash/' --clip '{精華 Shorts 網址}' \
  --lesson '{對應的學習方向}' --course academy --cta '瀏覽線上課程'
```

新影片自動置頂。更新既有影片只需提供相同網址和變動的欄位，例如下方第一行只會調整現有作品順序。執行不帶參數的指令只檢查資料。

```sh
node tools/seanverse-media.js videos --url 'PaqPkgKqLtc' --first
node tools/seanverse-media.js
```

- `format` 為 `short` 直式或 `wide` 橫式，新增預設橫式。Podcast 的 `number` 為不重複正整數。
- `course` 可選 `trial` 免費試學、`advanced` AI 短片進階實作、`academy` 學院課程目錄。課程網址集中在 `tools/seanverse-media.js`。放映室的課程連結會加上來源、作品類別與影片 ID。
- `article`、`clip` 都可略過。文章填現有的 `/posts/英文網址/`，Hexo 建置時比對文章路徑。若要移除選填欄位、撤下作品或更換已上架影片 ID，直接編輯同一筆 JSON，保留至少一部作品。
- 直接改 JSON 也可以，`id` 與 `clip` 都只填影片 ID。更新排序請移動完整物件。影片及節目共用同一套播放視窗。

## 本機驗收

執行 `node tools/seanverse-media.js`、`npm run verify:post-dates`。用 `npm run server -- --ip 127.0.0.1 --port 18516` 啟動 Hexo，開啟 [本機首頁](http://127.0.0.1:18516/)。用 HTTP 預覽，直接開啟 HTML 檔可能無法嵌入 YouTube。這些指令不會部署。

桌機及手機各檢查一次作品名稱、畫幅、切換後的課程、關閉是否停止播放。若有 Podcast，確認集數、精華和文章連結。嵌入播放受影片設定或瀏覽器限制時，使用「在 YouTube 觀看」。檢查 `git diff -- source/_data/seanverse.json` 後交付預覽，另行授權才執行發布流程。
