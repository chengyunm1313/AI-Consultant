---
title: "Kling 4.5 動作動畫提示詞教學：用日系原畫張力告別 PPT 式僵硬感"
cover: /images/cover274.png
toc: true
categories:
  - 生成式AI應用
tags:
  - 影音行銷
  - AI工具
date: 2026-12-16 16:01:52
subtitle: 從首幀、透視、塗抹幀到衝擊幀，拆解 AI 動作場面的提示詞設計與草稿驗收流程。
description: Kling 4.5 Preview 支援最長 45 秒影片與 480p 草稿流程。本文整理日系動作動畫的首幀選擇、極端透視、塗抹幀、環境聯動與衝擊幀提示詞，附可複製的打鬥範例與驗收步驟。
---

以前使用 AI 製作二次元動畫，我常遇到一個問題：角色和場景明明畫得漂亮，人物一動起來卻像把 PPT 圖片加上移動效果。

角色在移動，畫面卻沒有速度感；拳頭揮出去了，觀眾仍感受不到力量；特效很多，碰撞卻不清楚。

真正有張力的動作場面，不只要讓角色移動，還要安排透視、重心、節奏、運鏡、環境反應與受擊回饋。提示詞除了描述「角色做什麼」，也要說清楚「觀眾應該看到什麼變化」。

Kling 官方於 2026 年 12 月 14 日發布 Kling 4.5 Preview，介紹單次生成最長 45 秒影片，以及先用 480p Draft Mode 確認方向、再輸出 1080p 的工作流程。官方也提到攝影機移動、動作、角色表演與聲音的指令理解有所提升。以下整理我讀過的 Simon「可靈 4.5 張力表演提示詞 Skill v1.0」後，適合轉化為教學的提示詞方法。這些寫法能協助描述演出方向，但不代表模型每次都會照預期生成。

## 為什麼 AI 動作動畫容易像 PPT？

### 平面移動和原畫式動作有什麼差別？

![Pixel-Art Characters - Fighters by RaulDiaz](https://images.openai.com/static-rsc-4/xUPs8JiVhg15iuV-bG-asgeHkSVB4zj995qwVgAAlmAd9YvPJ_f7j0W_w2xjWZHD15ZZYMz1Bwk3wShkPopmLl1Ohv2TeCFzXCTYGR3STUjDMc1PCyzPBVuBlgy1kMhT9yxpFSJaEeUrIi8IAPEC2OAAELieUbO8AxcU3zSuU3L_DNbipPID83_IbjYd4bFO?purpose=fullsize)

平面式動作常見於人物平移、背景停住、前後景沒有視差的畫面。

![画像生成AIでアニメキャラのダイナミックポーズを再現する方法｜田中勇道│AI愛好家](https://images.openai.com/static-rsc-4/mTarrBMuCZvxYBgfH-a2dSdrhj4x_9slUYlvwcdChXEBWUrpiTGJENZAjjNSzIYwq1pyob-8uzF-rLng1HjApziaqzMXqeg-PQ1MzgNB4AfeFPMSnbdRdS3iuldk7BGA6nq07i4Av3RmkRvNJPaLwmCMoXB0VuPGnN0Lv_6uNwqhghjMqq7oXoEEdJX3ZyiD?purpose=fullsize)

原畫式動作會利用透視、形變、速度線、背景變化與關鍵幀，讓觀眾讀懂力量從哪裡來、往哪裡去。

例如，「少女高速向前衝刺，揮出強力的一拳」只交代動作內容。若要讓畫面更具體，還要描述拳頭與鏡頭的距離、身體重心如何轉移、背景如何配合透視、命中瞬間如何呈現，以及對手受到攻擊後有什麼反應。

撰寫動作提示詞時，可以先問自己幾個問題：

- 鏡頭離角色多遠？哪個部位會靠近鏡頭？
- 身體由哪裡開始發力，支撐腳與重心如何移動？
- 背景、衣物、塵土或光線要如何回應動作？
- 攻擊如何接觸目標？受擊結果是否清楚可見？
- 動作完成後，角色要如何收勢？

## 先挑選適合動態演出的首幀

![TR character sheet — Model Hub — Moescape](https://images.openai.com/static-rsc-4/juF3W2PX23uf8Qykj10TdNjwZhIqdH1DBMc62AbrdjTyExVLgDY1nTZZ_YujR15Jj2sTelAmk5xHeAZbBsZEB8t2fod5MIxQ8KtWIe1xk9hssvx6uL30K4KYFGi_ocM_TWhxF1PxzuRK9K_19nPv9xpNC50_XL_k_9P_g072_W1JdQUv9Wxelk1cXHhxTNnT?purpose=fullsize)

較容易延伸動作的素材通常有清楚的線條、角色輪廓和明確的明暗色塊。

![A close up of a person with a sword in their hand - SeaArt AI](https://images.openai.com/static-rsc-4/QscZ4JxheSd4E-9QlOPB_06f9cBD-HA1YZom1WmzKilZ-icoI62q6Z-PAm-FCLO9dIAF43t0A3wRVdrSy9T_VzABf9neJMb1ug58s7mE8BE__VxIVbqYsM6WziuEdU2R9cnJjGTSyRAo4rtsXdLfR3kWJtuVnSfv7bkhqD7k8U8EPOO5zvtAwVDeERyyAyeF?purpose=fullsize)

細節複雜、明暗層次很多的厚塗插畫，也可以當首幀，只是快速動作時可能更難維持細節和角色辨識度。若目標是打鬥、追逐或誇張的日系原畫演出，可以優先留意以下條件：

- 線條乾淨，角色輪廓容易辨識。
- 服裝結構簡潔，主要明暗與色塊清楚。
- 身體動作方向和場景空間有發展餘地。
- 臉部、髮型、服裝或武器等角色特徵容易辨認。

靜態插畫與動畫首幀的設計目的不同。選圖時，除了看畫面精緻度，也要想像模型接下來需要補出哪些動作。若使用圖生影片，提示詞可多寫首幀之後要發生的變化，避免反覆描述圖片裡已經存在的靜態內容。

## 四種讓動作更有張力的提示詞方法

### 1. 用極端透視建立近大遠小的空間感

![Мультфильм Стометровка (Япония, 2025) - Афиша-Кино](https://images.openai.com/static-rsc-4/jIHnQnYf74gvtIqliEtwtOmpsEjX7j1Ex1qr1-sJmj_r-LcqKRUp86VzK2SnAzmH0fU31QUdNEVvGciQHsih6znhbdSbgn7NGkJkCkei4scPHHfJMEE2U9-3bW8D9uA2vSvloiZlgePWA9uEkHjirclrquGeh4OXfJ6dWLbYAdzz_aZ_hainPcovSImXTg0A?purpose=fullsize)

![画像生成AIでアニメキャラのダイナミックポーズを再現する方法｜田中勇道│AI愛好家](https://images.openai.com/static-rsc-4/mTarrBMuCZvxYBgfH-a2dSdrhj4x_9slUYlvwcdChXEBWUrpiTGJENZAjjNSzIYwq1pyob-8uzF-rLng1HjApziaqzMXqeg-PQ1MzgNB4AfeFPMSnbdRdS3iuldk7BGA6nq07i4Av3RmkRvNJPaLwmCMoXB0VuPGnN0Lv_6uNwqhghjMqq7oXoEEdJX3ZyiD?purpose=fullsize)

![#まったりさんの絵 - Search / X](https://images.openai.com/static-rsc-4/F43jkMlnqQcqGF7UVXtBpIsWLMf7PiYXnrL8ONRLo0caJpq3np7511fvKZ4BVPMGxSppf14r9g1mLL_70A5CsD1FMli_J0S5W0gdqOTkehw4Utqu_WcLDpN3N_MYl_Oyx_l0DKpgWypqIpOl3qHjv-fBI1dlkJIh2F82yebndiRPal7e0PGg5f8LlFm3qL3I?purpose=fullsize)

只寫「朝鏡頭衝刺」，模型未必知道要如何呈現空間差異。可以同時描述靠近鏡頭的部分與遠離鏡頭的部分，例如：

> 少女以極端廣角透視向前飛踢，巨大的鞋底幾乎佔滿前景，遠處縮小的頭部與上半身依然清晰可辨，形成強烈的空間縱深。

可嘗試的英文關鍵詞包括 `Extreme Foreshortening`、`Forced Perspective`、`Fisheye Perspective`、`Extreme Wide Angle` 和 `Dynamic Perspective`。它們的目的不是單純把主角放大，而是讓身體比例隨前後距離產生變化。

### 2. 允許高速形變，同時保留角色辨識點

![RebusFarm: Interviews, Making-of and 3D Artist Features](https://images.openai.com/static-rsc-4/oFxD5iyeIxS9DRJZ11L5uYtlwLIRmtfLJzMHEsArkmOa79pjqwYzOm8pWBN24yHjwtPs0wDfPOwa3v57h4IQGU-iay0opcyyKXUT1I2cBBMtk3fp3ew5_AywW3HYdufsdXtwUgTca1uP5A1vXyxHCCUsytdHE4AjXqIYNLXuyL5RKiue3vmP1Bb7vrn-MLrK?purpose=fullsize)

![How to Keep Character Consistency | GPT Images](https://images.openai.com/static-rsc-4/1djy2Vfd4KaRiAEr2TafBg8rqn_0wbOb74UfIsIpz-yrI0_tASKbkv1-gL1cSrZtgWy20wf6PGq2vArgyzwkSnY_48eB0Fd4Ghz3vtJwx_zP-dp_H54BDw2Plbt6_mp4gE7i5xFPTnl9YuJpSP-zy3Demp_bWLvPsKRmWaT14enx5OAeU3Bfv9aeRQk4_er6?purpose=fullsize)

![ShuaSharp (@SharpShua) on X](https://images.openai.com/static-rsc-4/eQvf9KbdnNpRKBbvf6V8H51QxoShCI0ssC6ifLvIDWwMbEfSd3K4Wfu9tvCkjwRF_yLAid6dwaA1yeZTp6l8_gijEs5l-Y1KCiI6_m5zz6flivYS-A2kX8kpU5ZhRnseS7ptvXfllfrGnGM0JY4KwzsBBqQukyj_4h5-R3228CuDRk6oS7pdQooGo57BSRbP?purpose=fullsize)

![Yutaka Nakamura Keeps It Moving — World Tree](https://images.openai.com/static-rsc-4/pxLlWeLi3V6bX9XxNzAiJQwpX3hjvK2_ObLxmTtB2GaXnHDN5Ivmsw_yHAT0oj-uqGy7ECSO8r9ZTFkwpMTos_u2_Ap3xarWKzPgUciZWt9RJ5XKnWX0UBam9utBXZpx2BCvhXLkVN8ttZFhOXZ1HEqzQzxFedTa-X-3t4Y10qR_WFP0dFJJuYP_cXE9YOxi?purpose=fullsize)

![堀越耕平原作による劇場アニメ「僕のヒーローアカデミア THE MOVIE ～2人の英雄～」の線撮×本編ムービーより。 [画像ギャラリー 4/5] - コミックナタリー](https://images.openai.com/static-rsc-4/iNPaOULavZ-63hDao2kfAh062NZfxIWtfQ-Z1YGt5g8CyBJq4INGGo-lwqIJGlw_YEzIGRnZh3YDL_AS5YFVNw_rymJ5UuR9EFDow_8INneTKfYbrw8LoWpYMnEeUWq4WVqx_zJNif9oIwg--Pw_B0kpo8Eppy-6OWpa3URR6KZVkPR_Z1ZaAkRF7D0cMukt?purpose=fullsize)

![Examples of the traditional cartoon animations: In this sequence of... | Download Scientific Diagram](https://images.openai.com/static-rsc-4/5a6Ky-xJUEnSkqITzIsjFxGTRZPIgfszTfG2hdRXptsWFn9PCfww0dCMxx3brjVABUk-l_TnHj0fSG9x4c2gPHKaWZQhziSfUoBkNpAJFdyBJg1dIlmdB9loM3nzLUtXtXNVRC4WbpBx_wBgAmEKVJ1ZtJETAk2odskPveddL6YvTwGV4lQxB87sTSHXBMm7?purpose=fullsize)

![Animation Smears - The Hand Drawn Motion Blur | Motion blur, How to draw hands, Animation](https://images.openai.com/static-rsc-4/PVsG0WRgvym4k1T3XusrxKaB7XEq9Sp33676X-ZedmX5u_2RczJSau1e8_T5u0T-JgGeUOiFepMySJPDegLD6e6MX-s0ABMy7lJcckY3Lp9iliuoRFAJB6F3dht1IQsL2gfhEcL9qx60Tbt0QG6Bt8AyfSmm_6okA3neZnCGlmZpCY_dErzZ4JOn_gU__UB0?purpose=fullsize)

![Unleash the Action: Crafting Stylized Fight Sequences | Coloso.](https://images.openai.com/static-rsc-4/mRn2OZZzjVkVXzr8GHpE_ju5qWxJFtz7YUwWrMsC6aW3lP-fMKgclDFUYjramNWlgG9BxgAmwn__CtW7TuU5o8mSPgqhmvA1hvx9P0_QIafCyTAibtvS8RZfzyfSfl4EnEkshGCK2QopPsN_ySsbJ9oG8O18suRwX5xxenqRlzLml2awHj8i1grM_2FmBVtx?purpose=fullsize)

![Rotten: Movement. – Comera Stitches](https://images.openai.com/static-rsc-4/VUG6BPszdxCx-DUfVUPIwZHJ5YCNn4utkRtQXEGP3x0glXsBjZcDXnre3w90DshWLsgUPEfRUPL5dNEztv38Lb_DshyB_YGW_7XPA-QmE0mMFnPdtuggRFzabgg_dRPIyUXerxkkc6bweiMgPa6xO1JjhkOTIx6CNmbqklAQ50dMP7gK9J77w4JpcZwDIdek?purpose=fullsize)

![Kris's 3D Animation Blog](https://images.openai.com/static-rsc-4/m87RtYIq8eVxtwQQmBaFqcuv_ay0fIuC0Wze8limGBt5RJ1frOuSf8_hrFZ1tuuyM73VHRqMZP2QW2FV0KxA2h81OBOYXrm9j_oqQbovPygax02EjNg1WR_I-KXIg9ng4cDH5WqeUL_2ALY13fkEWOtGsDameldt2GIT5ofBEhlrknnAHgvBt_m_KzwiCaMF?purpose=fullsize)

![Setelan karakter:Lupin The Third(Aksi) | Anime Gallery | Tokyo Otaku Mode (TOM) Shop: Figures & Merch From Japan](https://images.openai.com/static-rsc-4/ZFmZRdspb60ycjyKHvSctF04lypPqygAHQeFCidYBeL-g_SWIT1F0zVDydfEAH9UgaUJQLrj1ZSaYQ6OmGWf4VGUqdvwuv76EvQ0d6Fb1KZKh06UH2vu5eD6zM26j2Wp1i4G8GMncjUupokK3N6s_jheEeXcW-C-aT5UUaWUFd4POXYkS8lgVf2yWHe6RzYb?purpose=fullsize)

![Discover 130 Sakuga and animation reference ideas on this Pinterest board | animation sketches, animation storyboard, animation tutorial and more](https://images.openai.com/static-rsc-4/XZBQWrQSCDtLkgVDSgQSpnEMLdoHbXCiKCEIx5eGSV-Vmg_hE75sjqdrmP5sgHpqMQNa7cVE__Jz86qXxPWiLeJMfy5A-fBCiQb5QTw1l40X-cPI6iiziTqrbxUGOXIDHx-8YMNRbxDJjXCILoBLHY_yqunBR87cs-3JtARqc00PFEeuUrEepXl0VbOLqVUq?purpose=fullsize)

![Unit 52: 3D Animation – anais](https://images.openai.com/static-rsc-4/zfitmpALzww3-9aCwNAL2VG9dh_ghm3_pRL0ahcjASH9uY2RjJYM2Les0vrbq-wKUwKOaZvScL7RXHlkeydn7EoF5N9WkfyaAxNypTDmFcPJfxN82EDfcbPOY69OTOg01qRRGly0uOFQEe4iecvxswLyE_r183TZuSHRc9TTygo67JhIjHjxZrqLGUNVPwFo?purpose=fullsize)

![「「スペシャルセット」に同梱される「資料集[コンテ・原画編]」は、今石洋之が手がけたコンテや原画を掲載。『Re:キューティ」WEBアニメスタイルの漫画](https://images.openai.com/static-rsc-4/3rQXJQtPLfII-Vz_dqKZF8hSn1Mk5cB3J15MbspCQ6q8Elyr3VRg8pKac06-OdAjuU3ukhASOLdtSsudN-gzvE2K9W2GG7DH7J8GSqw90YRkybxS1Z4AglLE5YaaeOTM2d2x00bGLRRDcc3KRhMmx7sN40i6t6t-Gx-kAigvKuRXLdhz_aUO10CLRbXAY6g5?purpose=fullsize)

傳統動畫的塗抹幀（Smear Frames）會在高速移動時拉長肢體、扭曲輪廓或留下殘影。單格看起來可能不符合正常人體比例，連續播放時卻能傳達速度。使用提示詞時，可以同時指定「哪些地方允許誇張」與「哪些辨識點要保留」：

> 允許角色在高速揮拳瞬間出現誇張拉伸、塗抹幀與動態殘影，但保持頭部朝向、銀色短髮與黑色戰鬥服輪廓一致，動作結束後恢復原本造型。

形變要服務動作方向。可鎖定頭部朝向、服裝色塊、髮型或武器等少數特徵，避免同時要求每一格都維持完全相同的姿勢與比例。

### 3. 讓角色與場景一起移動

![YKW: Project Timeline (@YKW_PT) on X](https://images.openai.com/static-rsc-4/yStPADpByy_TaoJCq_KWBXGlQzyuzamRVLmrASDApgdzwKlr5dg5Fg7Xh866cL894xfDsZuHLGq4q4RaNPfTrtUsX_kh2a3n6F8PW5ashIvdAtbxhpsBa4DrSmzpDiFpN1MgVtL3lUQPL4Zbt82J2Z8maMgskULslS92pJypBKBnai8mUPZhrxMIxUK-3SO1?purpose=fullsize)

角色跑得很快，但背景幾乎靜止時，速度感會變弱。可以把環境反應寫進提示詞，例如：

- 追逐時，道路護欄和建築依透視迅速掠過。
- 揮拳時，氣流、衣袖與頭髮延續慣性。
- 命中時，塵土、碎石或裝甲產生對應反應。
- 攝影機環繞時，近景和遠景呈現不同速度的視差。
- 急停時，主體停止，但衣物與周邊物件仍有餘勢。

範例：

> 少女高速追逐前方的紅色發光裝置，鏡頭貼地跟拍，兩側建築與道路護欄朝消失點快速掠過，衣物、髮絲、氣流與背景殘影共同強化前進方向，讓速度能從角色與環境的相對變化中被看見。

### 4. 讓衝擊幀對準真正的接觸點

![Vincent Chansard: el animador del momento que nos voló la cabeza en Jujutsu Kaisen y One Piece](https://images.openai.com/static-rsc-4/nFtyoC5krPRAe8Wq7f-FIwUO7oWNAqggcFt0H_h9CDvFW5K8Z3fV_NPNNgZkfwDwyPwPuJS2wikoTlMXWZrf2JBNFN4aHER-Pj9FNoWir6DQKU_PZksM9rP2q3NT805lBJ-S3gcJ5oTmWwS2oGPyB_r3e7n5-A5wEa0RKRJx_vTMHCB-FT0fD1WkPmxgpIgM?purpose=fullsize)

衝擊幀（Impact Frame）常用在拳頭命中、武器碰撞或能量爆發的關鍵瞬間。它可以短暫轉成高反差線稿、黑白剪影、色彩反轉或彩墨畫面，讓視覺節奏在接觸點形成重音。

提示詞要交代三件事：何時觸發、畫面切換成什麼風格，以及何時回到原本畫面。例如：

> 拳頭與紅色裝甲真正接觸的瞬間，畫面短暫切換為高反差黑白線稿，以接觸點為中心出現鋒利放射線與墨水飛濺，下一拍回到原本的彩色動畫；紅甲戰士向後滑退，地面塵土向外擴散。

衝擊幀不必每次都用同一種顏色或筆觸。Simon 的 Skill 會依首幀的明暗和畫風挑選不同視覺處理，例如明亮平塗可嘗試高對比或彩墨，冷灰電影感可用白光剪影或草稿線，暗夜霓虹則先簡化畫面再安排反明度效果。選擇和首幀一致的方向，比把所有效果一次塞進提示詞更容易保持整體感。

## 用動作因果關係傳達力量

一記有力量的拳頭，至少要讓人看見四個階段：

1. **蓄力**：身體重心下沉，支撐腳踩穩，腰肩開始旋轉。
2. **發力**：力量由腳步傳至腰部、肩膀與拳頭，角色朝目標移動。
3. **接觸**：拳頭確實碰到目標，特效和衝擊幀對準接觸瞬間。
4. **回饋**：對手後退、裝甲震動、地面揚塵或周圍物件移動，讓觀眾讀到受力結果。

如果提示詞只寫「打出強力一擊」，模型可能生成兩人各自擺動、特效卻沒有接觸的畫面。描述接觸位置、前後方向和受擊結果，通常比堆疊更多形容詞更有幫助。

## Kling 4.5 日系動作動畫提示詞範例

以下範例假設你已準備銀髮少女與紅甲戰士的場景首幀。它是教學用提示詞，尚未以 Kling 4.5 實際生成驗證。可先依你的角色圖片、打鬥方向和首幀畫風修改角色錨點及衝擊效果。

```text
生成一段約 10 秒、16:9 橫式的二次元動作動畫。沿用我提供的首幀作為開場，保持角色辨識特徵與場景方向一致，畫面採用乾淨線稿、明亮賽璐珞色塊與高張力手繪原畫演出。

Extreme Foreshortening, Forced Perspective, Smear Frames, Impact Frames, Dynamic Perspective, Hand-drawn Speed Lines。
以明確的透視縮短、連貫的塗抹幀與關鍵姿勢呈現動作張力，保留銀色短髮、黑色戰鬥服與紅色裝甲等主要辨識色塊。

角色與場景
銀髮少女與紅色重裝戰士在晴空下的海濱大道近身交戰。保持兩人髮型、服裝大色塊、裝甲輪廓和彼此相對位置一致。

動作時間線
0–2 秒：少女壓低重心，支撐腳踩穩地面，腰部與肩膀向後蓄力，衣角和髮絲隨海風吹動。
2–4 秒：少女蹬地向前衝刺，腰部旋轉帶動肩膀與拳頭，鏡頭低角度貼地跟拍，道路與護欄向消失點快速掠過。
4–6 秒：少女揮拳接近鏡頭，拳鋒短暫放大並形成極端透視；拳頭確實命中紅色裝甲的胸甲。
命中瞬間：畫面短暫切為高反差黑白線稿衝擊幀，放射線和墨點從接觸處爆開，下一拍恢復彩色畫面。
6–10 秒：紅甲戰士受到衝擊向後滑退，裝甲震動，地面塵土與碎石向外擴散；少女收回拳頭，保持站立重心，髮絲與衣角延續動作餘勢，鏡頭回到較穩定的中景。

運鏡與空間
以低角度跟拍和短距離環繞配合動作，不要全程無目的晃動。前景拳頭與遠處上半身形成明顯大小差，護欄、道路、氣流、塵土和衣物跟著移動方向產生反應。

聲音
生成與步伐、衣物摩擦、拳頭接觸及裝甲震動同步的音效。無對白、無旁白、無字幕。
```

若平台提供負向提示詞欄位，可以先用較精簡的排除項目：

```text
3D render, watermark, subtitles, blurry
```

若希望保留魚眼透視、拉伸或塗抹幀，避免用過於廣泛的 `no distortion` 或 `distorted anatomy`，以免連想要的誇張動態也被削弱。遇到明確的角色走樣時，可改為鎖定髮型、服裝輪廓、主色塊等具體特徵，再回看結果調整。

## 用 480p 草稿先確認演出方向

Kling 官方介紹的 Draft Mode 工作流程，是先以 480p 生成草稿，確認創意後再輸出 1080p。你可以用草稿依序檢查：

1. 準備容易辨認角色與動作方向的首幀。
2. 用 480p 草稿檢查透視、運鏡、力量傳遞和衝擊幀時機。
3. 一次只調整一項演出元素，例如接觸時間、鏡頭角度或受擊反應。
4. 確認方向後輸出 1080p 正片。
5. 重新檢查正片的角色一致性、接觸點、音效同步和畫面細節。

先看動作是否成立，再投入較高畫質輸出，能讓創作決策更有依據。升級解析度後仍要看一次成品，不能直接假設草稿中的每個表演細節都會完全保留。

## 把動畫演出經驗整理成 Agent Skill

Simon 分享的 `simon-kling45-tension-prompt` 是一份提示詞 Skill，內容包含首幀畫風與動作母題的整理方式、鏡頭節奏、角色辨識錨點、衝擊幀與修正方向。這類文件的價值，在於把創作時會反覆檢查的問題整理成可重用流程，而不是保證生成結果。

若要在支援 Agent Skills 的工具中使用，先閱讀 Skill 和參考文件，確認適用範圍與內容，再依工具自己的 Skill 安裝方式載入。一般聊天工具則可把 `SKILL.md` 和需要的參考資料當作對話附件，搭配首幀圖片與故事需求，請 AI 協助規劃動作、鏡頭、角色錨點、空間透視、衝擊幀和聲音。

本文也有延伸整理 AI 影片的[鏡頭運動提示詞](/posts/ai-video-camera-movement-prompts/)與 [Kling 影片編輯和參考素材的用法](/posts/kling-4-edit-vs-reference/)。

## AI 動畫的差距，會回到創作者的導演判斷

AI 正在降低動畫製作的技術門檻，但動作設計、鏡頭語言、節奏安排和情緒表達仍需要創作者做選擇。當更多人能生成精緻畫面，真正影響作品的，會是你能否讓觀眾看清楚發生了什麼、為什麼有力量，以及這場戲最後留下什麼感受。

不要只學如何讓 AI 生成影片，也要練習如何指導 AI 演出一場戲。不同模型和版本的效果會變動，實際作品仍需依鏡頭、角色表演與敘事需求選擇工具，再透過剪輯和音效完成。

## 相關資源

- [Kling 4.5 Preview 官方更新公告](https://kling.ai/release-note/release-notes/Kling_4_5_Preview?utm_source=chatgpt.com)
- [Kling 官方發布文章：Kling 4.5 Preview is Now Live](https://kling.ai/blog/kling45preview-is-now-live-subscribers-get-early-access?tab=all)
- [鳳凰網報導：Kling 4.5 Preview 與 LibTV 聯合首發](https://finance.ifeng.com/c/8ysUjCPmuTd)
- [Simon 的 Kling 4.5 張力表演提示詞 Skill](https://drive.google.com/file/d/1g1cRQrEVT3bnHxAvKit4ZveuLdCDmJgt/view?utm_source=chatgpt.com)
- [Simon 實戰教學影片](https://youtu.be/Rw37o_3GL1g?si=TYyyP6m3E5LzbP39&utm_source=chatgpt.com)

本文於 2026 年 12 月 16 日查核 Kling 官方公告與鳳凰網報導。Simon 的 Skill v1.0 壓縮檔已讀取，文中整理的是其文件提出的方法，相關實測結果尚未獨立複現。YouTube 教學影片目前無法讀取，本文不引用未核對的影片內容。文中的提示詞是教學示範，尚未實際生成驗證。

## 常見問答 (FAQ)

### Q1：Kling 4.5 一定能生成日系原畫張力嗎？

不能保證。提示詞只能更清楚地交代透視、角色動作、環境反應與衝擊時機，最後仍要檢查生成結果，必要時修改提示詞或重新剪輯。

### Q2：製作高速打鬥動畫時，首幀要選多精緻的圖片？

先看角色輪廓、動作方向、主要色塊與場景空間是否容易辨認。線條和明暗關係清楚的圖片較容易檢查動作變化，細節很多的厚塗圖片也能使用，但要留意高速動作中的角色辨識度。

### Q3：負向提示詞可以寫 `no distortion` 嗎？

若希望保留魚眼透視、拉伸和塗抹幀，廣泛禁止變形可能同時抑制這些表現。可以先排除浮水印、字幕、模糊或不需要的 3D 外觀，角色走樣時再用髮型、服裝與色塊等具體錨點修正。

### Q4：480p 草稿升級 1080p 後，動作會完全相同嗎？

不要先假設完全相同。輸出正片後，仍需重新檢查角色一致性、接觸位置、衝擊幀時機、音效同步與細節品質。
