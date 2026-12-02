# Rhyzarca Blog｜文章結構與圖片契約

本文件是自 **2026-11-06 起新增文章**的結構規範。它固定「必要欄位與圖片位置」，**不固定文風、配色或美術類型**；舊文章不溯及既往。Commit／Push／Blogger 發布及所有權仍以根目錄 AGENTS.md、docs/codex-workflow.md 為準。

## 1. Blog ID、文章 ID、圖片不是同一件事

| 名稱 | 含義 | 何時寫入 |
| --- | --- | --- |
| BLOGGER_BLOG_ID | Blogger 整個網站的 ID，由既有同步 Workflow 的環境變數取得 | **不寫入文章**，不從其他文章複製 |
| blogger_post_id | 單篇文章的 Blogger ID；同步腳本據此更新，缺少則可能建立新文章 | **首次正式發布成功後**才從 Blogger API 回傳並自動寫回；草稿不得填假值、空值或佔位符 |
| image | 該文章的首圖本地路徑 | 新稿**必須提供**，且檔案真的存在、與正文第一張圖相同 |
| blogger_permalink_slug | 新文章正式 Blogger URL 的英文尾碼 | 新稿**必填**，必須在首次發布前設定，不能以 GitHub 檔名取代 |

實際的 scripts/sync_to_blogger.py 在首次成功發布後回寫 blogger_post_id。不得為了「欄位整齊」提前捏造 ID；已發布文章不能移除既有真實 ID，避免重新建立造成重複文章。Front Matter 的 image 用於文章來源契約，**不代表既有 Blogger 同步程式會用這個欄位設定 Blogger 特色圖片**。

## 2. 新文章最上方標準範本

未發布草稿（請以真實內容與已存在圖片取代範例）：

~~~yaml
---
layout: post
title: "從未知開始：文章的正式標題"
date: 2026-11-06 09:00:00 +0800
categories:
  - insights
tags:
  - Human-AI-Collaboration
  - MCP
description: "說明本文問題、核心觀點與讀者收穫的精簡摘要。"
blogger_permalink_slug: human-ai-mutual-growth
image: /assets/images/posts/2026-11-06-example-title_1.png
---
~~~

**只有正式發布成功後**，才可能由同步器補入例如 blogger_post_id: '1234567890123456789' 的真實數字（此為示意，不可直接使用）。欄位可由 YAML 序列化程式重排，不要求固定順序；核對的是名稱、型別與值是否有效。

**分類與檔名必須先經語意判斷，不能只靠關鍵字套範本。** 四類的正式定義見 [分類範圍與判斷規則](blog-taxonomy.md)。`insights` 為心得記錄；`practice` 對外稱「實作探索」，涵蓋具體目標的可行性研究、設計製作、團隊或個人開發、局部實驗、單元測試、除錯、維護與回顧，**不限完成或成功的專案**；`embodied` 為生活體驗，`speculations` 為科學思辨。先依全文重心選入口，有另一條完整內容主線時才保留交集。使用者指定只有一類時遵守，不因出現 MCP／Agent 擅自增加分類，也不因規劃尚未完成而排除實作。合作方式、進度與專案名稱由開場或主題標籤說明，不另開主分類。英文 slug 反映文章題旨；禁止把內部任務代號當成公開檔名。

固定必填：`blogger_permalink_slug`（38 字以內小寫英文短句，作為 Blogger 真實 URL 的必要驗收值）。發布器先以此英文標題建立新 Post、立即保存真實 ID／URL，再更新中文顯示標題並核對 URL；不可憑 GitHub 文章檔名推定公開 URL。更改已發布舊文永久連結需獨立遷移，保留舊 Post ID 供核對，不可直接移除 ID 或重複發布。**API 未提供正式的 customPermalink 欄位，不能宣稱直接 patch 中文標題可修正既有 URL。**

中文新稿需填 `layout: post`、`title`、`date`、`categories`、`tags`、`description` 與 `image`。日期含 +0800，並與檔名前十碼一致。摘要建議在 120 個中文字內，檢查器上限為 180 字元。分類依文章主題設定。從未發布的新稿省略 `blogger_post_id`；曾經發布又退回草稿的文章保留原 ID，重新上線時依[雙語發文流程](bilingual-articles.md)核對原永久網址。

文章中的站內延伸閱讀、章節與語言切換沿用原分頁。站外網頁連結（含引用、參考資料及外部作品）在新分頁開啟。中英文共用發布轉換器處理這項規則，撰稿時使用一般 Markdown 連結即可。

正文引用另一篇本站文章時，中文稿連到該篇中文 Post，英文稿連到對應的英文 Page。發布器以已核實的 Blogger 配對網址核對每個目的地。若被引用的文章尚待英譯，英文頁先顯示引用文字，英譯發布後再同步成連結。「繁體中文／English」切換按鈕仍連到同一篇的另一語言版本。

## 3. 位置固定，風格自由

現有正式長文的主要格式是：**Front Matter → 首圖 → 圖說 → TL;DR → 分隔線 → 正文**。

~~~markdown
![有意義的繁體中文圖片替代文字](/assets/images/posts/2026-11-06-example-title_1.png)

*圖一：封面圖所表達的主題；概念示意不冒充實測或官方架構。*

> **TL;DR**
> 本文最重要的結論與價值。

---

## 一、文章第一章

第一章正文。

## 二、文章第二章

第二章正文。
~~~

### 章節與「本文目錄」

發布器在第一個主章之前寫入目錄。中文文章顯示「📑 本文目錄」，英文譯文顯示「📑 Table of Contents」。新稿用 `##`（H2）分章，舊稿可沿用 `###`（H3）。發布器從 H2 到 H4 選出本文最上層的標題，按原文順序列出；如果該層只有一個標題，也列出下一層的小節。沒有標題的短文略過目錄。作者只需維護章節標題，既有的章節錨點可繼續使用。

例如〈機器詮釋學與特斯拉心像平台〉列出六個 H2，第三節的四幕與 RSI 小節留在該章裡。〈人腦 AI 化 × AI 人腦化〉則列出十二個 H3。驗稿時在同一分頁來回切換語言，每次都從目錄點選中段章節，核對落點標題與正文語言。桌機首頁展開英文全文時，目錄連結也應落在該篇英文正文內。[特斯拉中文第三節](https://blog.rhyzarca.com/2026/12/tesla-mental-lab.html#section-2) · [特斯拉英文第三節](https://blog.rhyzarca.com/p/tesla-mental-lab-en.html#section-2)

### 圖片與圖說

- 首圖一定是正文第一個內容元素；有非空 Alt Text、緊接的圖說；Front Matter 的 image 與此圖路徑逐字相同。
- 圖片存放於 assets/images/posts/，新文章使用與 Markdown 檔名相同的 YYYY-MM-DD-slug 前綴，加 _1（首圖）、_2、_3 等編號。可用 JPG、PNG、WebP，或安全且不含外部腳本的原創 SVG。**不可引用尚未存在的圖片。**
- 長文沿用既有多數文章的兩處敘事位置：**開頭封面**與**接近結語的收束圖**。技術文章可以在中間插入任意必要的架構圖、實測圖；不為了湊圖數添加無意義圖片。每一張圖均要 Alt Text 與圖說。
- 封面可用寫實影像、插畫或資訊圖等形式。中文新稿的圖片檢查要求封面至少 1200×675、長寬比接近 16:9，每張圖片最多 200 KiB。正文超過 5,000 字元時，至少放兩張圖，最後一張置於正文後半段。英文版沿用原圖與檔名，翻譯替代文字及圖說。
- 已有有效圖片優先沿用；格式修正不代表授權重製。新圖須有使用權並符合文章主題。沒有產圖能力時，保留 Draft 並明示缺口，不能以無效路徑充數。
- 既有 scripts/markdown_parser.py 會將 /assets/images/ 轉成 jsDelivr CDN 網址；上傳前須檢查原檔存在、實際 Markdown/Blogger HTML 可正確顯示。SVG 更需額外核對 CDN MIME 與正式平台顯示，不能只憑文字檔存在就宣稱驗證成功。

## 4. 兩道驗收：機器檢查與內容審查

新增 scripts/check_blog_article_contract.py 與 .github/workflows/blog-article-contract.yml，針對新日期文章的 PR 做**自動檢查**：Front Matter、圖片 metadata、首圖位置／圖說／Alt Text、文件存在、命名、封面比例、TL;DR、長文收束圖等。

檢查器驗證 `_posts/` 下的中文新稿。兩版正文都使用 `parse_and_convert()` 轉換；另以實際頁面核對英文章節、圖片、目錄及語言切換。桌面與手機的發布驗收見[專案執行與驗收規則](codex-workflow.md)。

## 5. 未來 AI Agent 的標準工作順序

1. 先讀 AGENTS.md、docs/codex-workflow.md、README.md **與本契約**；比對至少三篇同類文章、assets/images/posts/ 及最新發布流程。
2. 填妥 Front Matter，優先採用作者提供或專案內已有的合適圖片。依內文安排首圖、圖說與收束圖。
3. 依本契約檢查所有固定欄位，對照實際存在的圖片，執行新文章檢查程式，再用既有轉換器驗收。
4. 如果是 Draft PR，保持在獨立分支；不得誤觸 main 的 Blogger 同步。首次正式發布後才由 Blogger API 取得真實 post ID。
5. 每篇文章的中文 Post 與英文 Page 以 Blogger 核發的中文 Post ID 配對。英譯、同篇切換、列表與增修流程見[雙語發文與正式文章清冊](bilingual-articles.md)。

本契約透過 GitHub PR 檢查將「忘記欄位」變成可發現的失敗；它**不是**單靠提示詞就能保證所有平台讀到。為遵守既有 docs/codex-workflow.md §12 的「修改上位規則需全新任務驗證」，本輪不直接修改 AGENTS.md 或該文件。若未來要讓其他 Harness 原生啟動即強制載入新契約，必須先完成其規定的真實新任務驗證。
