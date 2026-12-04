---
title: "Google AI Pro 每月 200 個 Colab 運算單元怎麼用？用 ComfyUI × AI Agent 打造一人影音工廠"
cover: /images/cover265.png
toc: true
categories:
  - AI自動化
tags:
  - AI自動化
  - Google Colab
  - 影音行銷
date: 2026-12-04 11:13:29
subtitle:
description: "訂了 Google AI Pro，卻還沒用過每月的 200 個 Colab 運算單元？從 T4、L4、A100 到 G4 的成本試算，到用 Colab CLI 與 ComfyUI 建立 AI Agent 批次生圖流程，帶你把算力變成能續跑、能移植的影音工作流。"
---

有訂閱 Google AI Pro，卻還沒用過每月提供的 200 個 Colab 運算單元嗎？很多人為了 Gemini、NotebookLM、Google Flow 或 Antigravity 訂閱 Google AI Pro。如果你也在做 AI 網紅、AI 短影音、漫劇、商品圖、LoRA 訓練或影片升頻，這筆雲端 GPU 額度可以當成第一筆算力預算。

假設一張圖平均跑 60 秒，200 CU 有機會做到約 6,200 張。這是依特定費率和運算效率做的試算，後面會把假設拆開。真正值得追蹤的是最後有多少張能放進正片、商品頁或角色素材庫，以及下次能不能用同一套流程接著做。

## Google Colab 是什麼？影音創作者可以拿它做什麼？

Google Colab 是代管的 Jupyter 筆記本環境，可以在瀏覽器裡執行 Python 並使用雲端 GPU。即使手邊只有 MacBook 或沒有獨立顯示卡的筆電，也可以拿它當 ComfyUI 工作站，跑批次生圖、影片生成、升頻或符合機型需求的 LoRA 訓練。

Google 在 2026 年 6 月 5 日宣布 Colab CLI。Antigravity、Codex、Claude Code 等能操作終端機的 AI Agent，可以透過這套工具申請執行階段、執行本機的 Python 腳本、下載成果，再釋放主機。Google 官方用 Antigravity 微調模型示範了這種做法。 [Google Colab CLI 發布公告](https://developers.googleblog.com/introducing-the-google-colab-cli/)

## 如何領用 Google AI Pro 每月 200 個 Colab 運算單元？

符合資格的 Google AI Pro 付費訂閱者每月可取得 200 個 Colab 運算單元（Compute Units，以下簡稱 CU）。權益會套用到同一個 Google 帳戶，已有資格的訂閱者可以直接使用。Google 的適用資格包含年滿 18 歲、位於支援地區（含台灣），家庭方案由符合資格的管理員使用。Google One 免費試用期間不含這項權益。 [Google One 方案比較](https://one.google.com/about/google-ai-plans/) · [Google AI Pro 福利與適用資格](https://support.google.com/googleone/answer/14534406?hl=zh-Hant)

1. 開啟 [Google Colab](https://colab.research.google.com/)，登入訂閱 Google AI Pro 的帳戶。
2. 在「設定」的「訂閱」頁面查看方案與剩餘額度。
3. 建立一份 Notebook，查看「變更執行階段類型」中可選的 GPU。

Google AI 方案附帶的 CU 會依權益生效日按月發放。如果你也有 Colab Pro 或 Pro+，兩筆額度會進入同一餘額，發放日可能不同。看到 600 CU 時，先確認自己的訂閱與帳戶餘額。每期未用額度可累積多久，以帳戶顯示和適用條款為準。 [Colab 官方常見問題](https://research.google.com/colaboratory/intl/zh-TW/faq.html) · [Colab 官方常見問題英文版](https://research.google.com/colaboratory/intl/en-GB/faq.html)

## 200 CU 可以跑幾小時、生成幾張圖？

每小時花多少 CU 取決於 GPU、主機配置與當下計費。下表採用 AgenticColab 公開的第三方量測結果試算。開始跑之前，可用 `colab usage` 查看目前帳戶的餘額與消耗速率。 [AgenticColab 機型與 CU 量測](https://github.com/jouyang4/AgenticColab)

| GPU／主機配置 | GPU 標稱記憶體 | 參考 CU／小時 | 200 CU 理論時數 |
| --- | ---: | ---: | ---: |
| T4 | 16 GB | 1.07 | 約 187 小時 |
| L4 | 24 GB | 1.54 | 約 130 小時 |
| A100 40 GB | 40 GB | 5.30 | 約 38 小時 |
| A100 80 GB | 80 GB | 6.77 | 約 30 小時 |
| G4（完整 GPU） | 96 GB | 8.90 | 約 22 小時 |

這些時數是假設整筆額度以相同費率消耗的加總，單次執行階段另有時間限制。G4 是 Google 的主機系列，完整 GPU 配置搭配 96 GB 的 NVIDIA RTX PRO 6000 Blackwell Server Edition。實際租到的配置與 VRAM 請以執行階段回報為準。 [Google Cloud GPU 規格](https://docs.cloud.google.com/compute/docs/gpus/) · [Colab 資源限制](https://research.google.com/colaboratory/intl/zh-TW/faq.html)

### 6,000 張圖片的試算怎麼來？

假設 L4 每小時消耗 1.54 CU，80% 的執行時間用於生圖，其餘時間用於安裝套件、載入模型、儲存成果等工作。用 200 ÷ 1.54 × 0.8 × 3,600，再除以單張平均秒數，就能估算產量。

| 平均生圖速度 | 理論每月產量 |
| --- | ---: |
| 15 秒／張 | 約 24,935 張 |
| 30 秒／張 | 約 12,468 張 |
| 60 秒／張 | 約 6,234 張 |
| 120 秒／張 | 約 3,117 張 |
| 300 秒／張 | 約 1,247 張 |

模型、量化方式、解析度、採樣步數、LoRA、ControlNet、升頻和重試都會影響時間。我會先跑 10 張，把啟動與存檔時間算進去，再記錄「通過品檢的圖片數 ÷ 消耗的 CU」。生成 6,000 張最後只用到 60 張，和生成 1,000 張能交付 800 張，會導向很不一樣的工作流選擇。

## T4、L4、A100 和 G4 怎麼選？

| 工作需求 | 優先測試 | 判斷方式 |
| --- | --- | --- |
| 程式測試、去背、Stable Diffusion 1.5 | T4 | 先確認輕量流程能跑通 |
| AI 網紅定裝照、商品圖、漫劇分鏡、圖片升頻 | L4 | 先看 24 GB VRAM 能否容納模型與節點 |
| 部分輕量影片生成、小型 LoRA 訓練 | L4 | 小批測試峰值 VRAM、耗時與成品品質 |
| 大型影片生成、高解析度升頻、多模型串接 | A100 或 G4 | 依模型相容性、實際 VRAM、費率與供應選擇 |

大量生圖可以從 L4 試起，例如跑 Z-Image Turbo 或量化的圖像模型。若工作流需要更大的 VRAM，再往 A100 或 G4 試。GPU 可用性會變動，即使付費，也可能暫時拿不到指定機型。可以讓 Agent 記錄每次申請的機型、等待時間、成功率與 CU 消耗，累積自己的時段紀錄。交期緊的工作要事先準備可執行同一套流程的備援機型或平台。 [Colab 官方常見問題](https://research.google.com/colaboratory/intl/zh-TW/faq.html)

## 如何在 Google Colab 安裝 ComfyUI？

在 Notebook 選用 GPU 執行階段，再執行以下程式碼確認機型與 VRAM。

```python
!nvidia-smi
```

基礎安裝可以從 ComfyUI 官方儲存庫開始。

```python
%cd /content
!git clone https://github.com/Comfy-Org/ComfyUI.git
%cd /content/ComfyUI
!pip install -r requirements.txt
```

逐一裝好工作流需要的模型權重、LoRA、VAE 和自訂節點後，先匯入工作流測試一張圖。要在執行階段內由程式呼叫 ComfyUI，可把服務綁在 `127.0.0.1`，讓同一台主機上的腳本向本機 API 提交工作。若想看別人整理好的環境，可參考下方範例。使用前先檢視 Notebook 會安裝的套件、下載來源與 Google Drive 讀寫範圍。免費 Colab 的代管執行階段對以 Web UI 為主的操作通常有限制，使用前先確認帳戶權益與服務規範。 [ComfyUI 官方專案](https://github.com/Comfy-Org/ComfyUI) · [ComfyUI-ZIT-V7-Colab 原始碼](https://github.com/ChadChenYu/ComfyUI-ZIT-V7-Colab) · [開啟範例 Notebook](https://colab.research.google.com/github/ChadChenYu/ComfyUI-ZIT-V7-Colab/blob/main/ComfyUI_ZIT_V7_Colab.ipynb) · [Colab 使用規範](https://research.google.com/colaboratory/intl/zh-TW/faq.html)

## 如何用 Google Colab CLI 申請 L4 並下載成果？

先在本機終端機安裝 Colab CLI。下面兩種安裝方式選一個即可。 [Colab CLI 官方文件](https://github.com/googlecolab/google-colab-cli)

```bash
uv tool install google-colab-cli
# 或使用 pip
pip install google-colab-cli
```

第一次使用時，依 CLI 提示完成 Google 帳戶授權。先查額度，再為本次專案建立具名的 `media` 執行階段。如果同時有其他工作，`-s media` 可以避免操作到另一台主機。

```bash
colab usage
colab new -s media --gpu L4
colab status -s media
printf '%s\n' '!nvidia-smi' | colab exec -s media
```

當工作流需要從 Drive 讀取模型或保存成果，再執行 `colab drivemount`。以下以已備妥的本機 `generate.py` 為例。腳本應在遠端配置或使用已配置好的 ComfyUI，並把結果寫到指定位置。

```bash
colab drivemount -s media
colab exec -s media -f generate.py
colab download -s media /content/result.png ./result.png
```

確認要保留的成果已下載或同步後，釋放這次使用的執行階段，再用 `colab sessions` 確認已結束。

```bash
colab stop -s media
colab sessions
```

### Antigravity、Gemini 和 Colab 的額度怎麼看？

一次批次生成可能同時用掉 Antigravity 的 Agent 用量、Colab 的運算單元和 Google Drive 的儲存空間。Gemini、Flow 與 Antigravity 各有產品用量限制，也可能支援以 Google AI 點數取得額外用量。Colab 則在自己的帳戶餘額中記錄 CU。 [Google One 各產品用量說明](https://support.google.com/googleone/answer/14534406?hl=zh-Hant)

我會把 GPU 查詢、任務佇列、ComfyUI API 呼叫及檔案同步交給 Python、Shell 或 SQLite。Agent 負責挑選機型、處理例外、檢查角色一致性，讓例行工作可以用固定程式碼重跑。

## 如何讓 AI Agent 批次生成 100 張圖片？

假設要做一個 AI 網紅 IP，可以把 100 張拆成生活照、穿搭、商品展示、表情動作、短影音關鍵影格，每類 20 張。先定義通過標準，例如角色臉部、服裝與產品外觀的辨識度，再挑 10 張做試跑。試跑確認後才批次送出其餘任務，每完成一批就保存原始輸出和進度。

下面這段可以直接貼給 Antigravity、Codex 或 Claude Code，再填入你的模型、工作流、參考素材及 CU 上限。

```text
請用 Google 官方 Colab CLI 與 ComfyUI 建立一套可續跑的批次生成流程。
官方 CLI 文件為 https://github.com/googlecolab/google-colab-cli

1. 環境檢查
   - 檢查作業系統、Python、uv、Git、Colab CLI 與 Google 授權狀態。
   - 讀取官方文件，列出要安裝的套件、模型來源及版本。
   - 查詢剩餘 CU，在啟動付費算力前確認本次預算。

2. 算力與部署
   - 依工作流檢查 GPU、VRAM、RAM 和磁碟需求。
   - 批次生圖先評估 L4，資源不足時依需求提出 T4、A100 或 G4。
   - 以具名執行階段部署 ComfyUI、必要自訂節點、模型與 LoRA。
   - 建立可重複執行的部署程式，確認同一台主機能呼叫 ComfyUI API。

3. 資產與任務
   - 輸入採 CSV 或 JSON，包含任務 ID、提示詞、Seed、解析度及模型設定。
   - 先生成 10 張圖片做驗收，確認品質與實際 CU 消耗後再加入大量任務。
   - 將原始 PNG、工作流 JSON、版本、輸出路徑與進度同步到指定資料夾。
   - 暫存檔留在執行階段磁碟。保留使用者既有檔案。

4. 成本與續跑
   - 記錄耗時、CU、通過品檢的成果與失敗原因。
   - 設定任務重試上限、單次與每日 CU 預算。達到上限時停止派單。
   - 以任務 ID 比對已驗證的輸出與最後一次成功同步的狀態，避免重複生成。
   - 遵守 Colab 資源限制。加購 CU 或切換付費平台前，先取得我的同意。

5. 交付
   - 提供原始成果、工作流、執行紀錄及任務完成率、有效產量、總耗時與 CU 報告。
   - 確認成果已下載或同步後釋放本次執行階段，回報釋放結果。
```

等 10 張的流程跑通，再把影片生成、升頻或 LoRA 訓練加進來。每種任務要各自測試成本與保存方式。

## Colab 主機被回收，怎麼保住進度？

Colab 的執行階段是暫時的。以 1,000 張生圖任務為例，假設第 376 張完成且已同步，主機接著被回收，下一台主機就可以從第 377 張開始。要做到這點，可以給每張圖固定的任務 ID 和輸出路徑，在檔案寫入並確認同步後，才把狀態標記為完成。訓練模型也可以定期保存 Checkpoint、權重和訓練狀態，恢復時從最近的完整版本載入。

我會把大量暫存影格和中繼檔放在 Colab 磁碟，分批把成果、任務狀態與必要的檢查點同步到 Drive。網路通道只能影響連線方式，執行階段的存續仍由 Colab 管理。 [Colab 執行階段與 Drive 說明](https://research.google.com/colaboratory/intl/zh-TW/faq.html)

### Google Drive 可以怎麼整理？

使用 Notebook 時，可以在需要的情況下掛載 Google Drive。

```python
from google.colab import drive
drive.mount('/content/drive')
```

專案的資料夾可以照下面的方式整理。把模型名稱、版本、下載來源放入 `manifests/`，讓另一台主機可以重建相同環境。

```text
AI-Studio/
├── bootstrap/
├── workflows/
├── models/
├── manifests/
├── assets/
├── jobs/
├── checkpoints/
├── output/
│   ├── images/
│   ├── videos/
│   └── audio/
├── reports/
└── logs/
```

### 為什麼 ComfyUI 要保留原始 PNG 和 JSON？

含有工作流中繼資料的原始 PNG，可以拖回 ComfyUI 重新開啟工作流。中繼資料可能包含提示詞、Seed、採樣步數、模型名稱、LoRA 設定及節點連線。社群平台重新壓縮圖片後可能移除中繼資料，因此我會把原始 PNG 和工作流 JSON 一起留存。

要把它搬到本機、Colab、RunningHub 或 RunPod，還需要環境中有相容的模型、自訂節點與參考素材。模型版本與安裝來源要另外記錄，才能在幾個月後重建當時的工作流。 [ComfyUI 官方文件](https://docs.comfy.org/)

## 如果每月有 200 CU，我會怎麼分配？

| 工作內容 | CU | 比例 |
| --- | ---: | ---: |
| AI 網紅、角色與商品批次生圖 | 100 | 50% |
| AI 影片生成與升頻 | 50 | 25% |
| LoRA 訓練與模型研究 | 30 | 15% |
| 工作流測試與預備額度 | 20 | 10% |
| 合計 | 200 | 100% |

主力在經營 AI 網紅的月份，可以把更多 CU 撥給角色模型和批次生圖。做 AI 短劇時，則把算力挪給影片生成和升頻。每月回看「有效素材數、消耗的 CU、重跑次數」這三項，就知道下次該先改模型、流程還是機型。

## Colab、RunningHub、RunPod 和本機 GPU 怎麼搭配？

| 平台 | 我會優先拿來做什麼 | 使用前確認 |
| --- | --- | --- |
| Google Colab | 使用手上額度處理非急件的批次工作 | 機型供應、CU、備份與續跑 |
| 本機 GPU | 測試程式、跑輕量模型、剪輯、圖片處理 | VRAM 與處理時間 |
| RunningHub | 試用已配置的 ComfyUI 工作流或平台功能 | 節點相容性、API 與輸出方式 |
| RunPod 等 GPU 租賃平台 | 需要更大 GPU、較長時間或完整主機控制的工作 | 機型、儲存與計費方式 |

可以先用 Colab 和 ComfyUI 把一條流程跑通，再讓 AI Agent 依成本、交期與模型相容性調度其他環境。

```text
AI Agent 接收任務，確認品質與預算
              ↓
從 Colab、本機、RunningHub、RunPod 選擇運算環境
              ↓
執行相容的 ComfyUI 工作流，分批保存成果
              ↓
品檢、補跑失敗任務、歸檔原檔與工作流
              ↓
剪輯、合成與輸出
```

第一個目標可以很小：用 Colab 和 L4 跑 10 張角色圖，留下能重現的工作流，再確認移到下一台主機能接著跑。每次留下的角色設定、模型版本、工作流和可交付素材，會成為下一個專案能直接使用的資產。

## 官方文件與延伸閱讀

- [Google AI Pro 福利](https://support.google.com/googleone/answer/14534406?hl=zh-Hant) · [Google Colab](https://colab.research.google.com/) · [Colab 常見問題](https://research.google.com/colaboratory/intl/zh-TW/faq.html)
- [Google Colab CLI](https://github.com/googlecolab/google-colab-cli) · [CLI 發布公告](https://developers.googleblog.com/introducing-the-google-colab-cli/) · [Google Antigravity](https://antigravity.google/)
- [ComfyUI 官方專案](https://github.com/Comfy-Org/ComfyUI) · [ComfyUI 技術文件](https://docs.comfy.org/) · [AgenticColab 第三方量測](https://github.com/jouyang4/AgenticColab)
- [延伸實作：Google Colab × Codex AI 影片入門](/posts/google-colab-codex-ai-video/)

方案與 CLI 文件核對日期為 2026 年 12 月 4 日。本文的 GPU 費率採第三方量測，時數和圖片產量由文中公式計算。

## 常見問答 (FAQ)

### Q1：已經訂了 Google AI Pro，還要買 Colab Pro 才能用 200 CU 嗎？

符合資格的 Google AI Pro 付費訂閱者，每月的 200 個運算單元會自動加入同一個 Google 帳戶的 Colab 餘額。登入 Colab 後，可以在「設定」的「訂閱」頁面確認。目前 Google One 免費試用期間不含這項權益。

### Q2：用 Colab 跑 ComfyUI 批次生圖，應該選哪一種 GPU？

通常可以從 L4 的 24 GB VRAM 開始，用小批次量測峰值記憶體、單張時間和 CU 消耗。輕量模型與環境測試可用 T4，超出 L4 容量的影片或多模型工作流可評估 A100 或 G4。Colab 可取得的機型取決於方案和資源供應。

### Q3：Colab 執行中斷後，怎麼從上次的進度重跑？

為每個任務配置固定 ID，分批保存原始成果、工作流 JSON 和進度到 Google Drive 等持久化儲存空間。新主機部署同版本環境後，讀取上次已確認同步的狀態，只重跑缺失或失敗的任務。訓練任務也要保存可恢復的 Checkpoint。
