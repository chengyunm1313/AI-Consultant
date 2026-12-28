# V008 文章推薦與導流

每次 Hexo 建置會讀取文章標題、副標、摘要、標籤、分類及前 3,500 字內文。標題的權重最高，內文只作輔助。文章主體和網址維持原樣。

在文章開頭的 YAML 加入 `recommended_course: drama` 可手動指定。移除該行即恢復自動推薦。課程名稱、圖片和學院路徑沿用 `source/_data/course_catalog.yml`。

| 指定值 | 文末主入口 |
| --- | --- |
| product | AI 商品短片免費試學 |
| drama | AI 短片進階實作 |
| line | LINE 名片預約 CRM 工作坊 |
| training | 企業內訓與講座 |
| catalog | 課程總覽，主題不明確時採用 |

## GA4 看哪些文章帶來導流

正式發布後，在部落格 GA4 資源的「探索」新增自由形式。列選「網頁路徑與畫面類別」，欄選「事件名稱」，值選「事件計數」和「使用者總數」。網頁路徑篩選開頭為 `/posts/`，事件名稱用以下規則運算式篩選。

```
^(post_course_view|course_click|course_catalog_click|training_click)$
```

| 事件 | 代表意義 |
| --- | --- |
| post_course_view | 推薦區進入可視範圍至少一半，每次載入最多一次 |
| course_click | 直接點擊學院的單門課程或試學 |
| course_catalog_click | 點擊站內課程總覽 |
| training_click | 點擊企業邀課頁 |

按 course_click 的事件計數由高至低排列即可找出直接帶來最多課程點擊的文章。比較不同流量的文章時，可用點過課程的使用者數除以看到推薦的使用者數，並一併查看樣本量。點擊數可能包含同一人多次點擊，不能當成報名或成交數。

要細分課程和位置，可在 GA4 管理的「自訂定義」先檢查並建立尚未設定的事件範圍維度，參數用 `course_id`（目標）、`recommended_course`（主推薦）、`placement`（入口位置）。主推薦為 product 時，免費試學按鈕就在 post_primary。所有試學點擊可用 course_click 加上 course_id 等於 product 篩選。文章路徑可直接使用內建維度。

外部學院連結帶有 utm_source=blog、utm_medium=referral、utm_campaign=post_courses，utm_content 依序組合文章 slug、入口和目的地。站內課程總覽不加 UTM，避免改變來源歸因。若讀者經總覽才到學院，這裡只記錄第一步點進總覽。
