# Rhyzarca Blog

> **The Sovereign Epistemic State Layer in the AGI Era**  
> 當 AGI 無所不能，決策與引導的根本價值不在於模型多聰明，而在於對使用者**環境約束**、**價值觀取捨**與**歷時性認知軌跡**的主權對齊。

這裡記錄 Jerry Chien 的研究筆記、工程實驗與生活觀察。每篇文章都可以從繁體中文或英文入口閱讀。想了解作者為什麼保存判斷與修訂的過程，可以從〈關於我〉讀起。[繁體中文首頁](https://blog.rhyzarca.com/?lang=zh-TW) · [English](https://blog.rhyzarca.com/?lang=en) · [關於我](https://blog.rhyzarca.com/p/about.html)

〈機器詮釋學與特斯拉心像平台〉從一個量測難題談起：兩支探針給出相同讀值時，下一次實驗該怎麼做？直接打開任一語言的文章，可從首個主標題前的「本文目錄」跳到六個章節。完整文章清冊列有各篇的中英文永久網址。[中文全文](https://blog.rhyzarca.com/2026/12/tesla-mental-lab.html) · [English edition](https://blog.rhyzarca.com/p/tesla-mental-lab-en.html) · [雙語文章清冊](docs/bilingual-articles.md)

---

## 🧭 專案願景與核心哲學 (Core Philosophy)

在多模型並存、算力邊際成本趨近於零的時代，任何頂級 AGI 都能在幾秒內給出邏輯嚴密的「統計平均最優解」。然而，忽視具體個人現實的通用建議，往往只是精緻的幻覺。

本部落格是 **Rhyzarca Sovereign Writing OS** 的官方思想實驗場與公開演化日誌。我們主張：

* **自持圖書館 vs. 換代的管家**：各類頂級 LLM 與 AI Agent 只是來來去去的「管家」；Rhyzarca 是一座由個人自持、跨模型調閱的「主權狀態層」。
* **個人化決策的三大支柱**：
  1. **環境約束（Context & Reality）**：物理邊界、生理精力極限、財務跑道與時間水位。
  2. **價值觀與取捨（Values & Trade-offs）**：在目標衝突時，你願意義無反顧放棄什麼。
  3. **歷時性認知軌跡（Cognitive Trajectory）**：基於特定時點（Point-in-time）誠實鑄造的判斷與修正史。
* **互補品經濟學**：推論算力越廉價，記錄真實靈魂軌跡的「個人認知帳本」就越稀缺且無可取代。

---

## 📚 內容軸線 (Taxonomy & Focus Areas)

本站所有文章均嚴格圍繞四條交織的思維軸線展開：

| 類別 (Category) | 核心範疇 | 說明與探討方向 |
| :--- | :--- | :--- |
| **`insights`** | 心得記錄 | 對知識、工具、工作與人機協作的觀察、評析和反思；分享觀點如何形成與改變。 |
| **`practice`** | 實作探索 | 從構想、試驗到成果，分享把問題做出解法的過程。涵蓋可行性研究、設計製作、測試除錯、維護與實作回顧；不限個人或團隊，也不以完成或成功為門檻。 |
| **`embodied`** | 生活體驗 | 以親身經歷為主，記錄生活、活動、旅行、學習、工作現場、環境與身體感受。 |
| **`speculations`** | 科學思辨 | 以問題、假說與思想實驗探索科學、技術、歷史與未來社會的可能性，釐清前提、推論與待驗證之處。 |

---

## 🏛️ 認識論公約 (Epistemic Protocol)

本站實踐 Rhyzarca 的 **「永不刪除，只加註記（Append-Only）」** 核心原則：

1. **真實記錄時點狀態**：每篇核心論述均附帶當時的信念強度（Conviction）與前提假設（Dependencies）。
2. **公開修正，不抹煞歷史**：若未來的認知改觀，一律在原文下方追加**修訂分錄（Epistemic Revision Entry）**，保留思維演進的完整軌跡。

---

## 正式網站與本機驗稿

GitHub 保存 Markdown、圖片與修訂紀錄。正式閱讀站由 Blogger 提供，中文原文以 Post 發布，英文全文以 Page 發布，兩版用同一個中文 Post ID 配對。GitHub Pages 另提供靜態頁面與文章嵌入的互動作品。專案裡的 Jekyll 首頁與分類頁使用自己的版型。

本機可用正式的 Blogger 轉換器檢查新文章。下例需要 Git、Python 與列出的轉換相依套件，在儲存庫根目錄執行檢查即可，不需 Blogger 憑證。

```bash
git clone https://github.com/JerryChien1031/rhyzarca-blog.git
cd rhyzarca-blog
python -m pip install python-frontmatter Markdown beautifulsoup4 Pillow PyYAML
python scripts/check_blog_article_contract.py --verify-conversion _posts/2026-12-03-machine-hermeneutics-tesla-mental-lab.md
```

這項檢查可核對欄位、圖片與轉換後的 HTML。章節目錄由 Blogger 主題在瀏覽器中建立，須開啟實際文章頁，點選章節連結驗收。[文章結構與圖片契約](docs/blog-article-contract.md)

---

## ✍️ 文章發布規範 (Writing Guidelines)

自 2026-11-06 起，中文新稿在 Front Matter 的 `image` 填入首圖路徑，正文依序放置同一張首圖、圖說與 TL;DR。超過 5,000 字元的正文還需要一張位於後半段的收束圖。首度發布時，同步流程會保存 Blogger 核發的文章 ID。完整欄位、圖片規格與正式頁面驗收方式見[文章結構與圖片契約](docs/blog-article-contract.md)。

待審草稿可放在 `_drafts/`。正式中文稿放在 `_posts/YYYY-MM-DD-title.md`，英文稿放在 `_pages/`；翻譯欄位、配對與導覽的維護方式見[雙語發文說明](docs/bilingual-articles.md)。

文章分類依正文的**主要目的**決定，完整定義與逐篇對照見 [分類範圍與判斷規則](docs/blog-taxonomy.md)。`practice` 對外顯示「實作探索」：具體目標的可行性討論、設計、個人小品、團隊合作、單元測試、除錯、教學及未完成或失敗的嘗試皆可收錄；不要求已有成品。心得與觀點保留 `insights`。不得只因提到 AI、架構或程式就歸為實作，也不因第一人稱或尚在規劃而排除。先定主要入口，另一分類須有完整內容支撐；不用為合作方式、完成階段或專案名稱增加主分類。實作探索的正式分類代碼為 `practice`；`architecture`、`Architecture`、`build-log` 僅保留為舊網址別名，不另開第五類。

**重要：** GitHub 的檔名不會決定 Blogger 公開永久連結。新文章必須在 Front Matter 指定 `blogger_permalink_slug`；同步程式先以此英文名稱建立 Blogger 文章，再更新正式中文標題，並驗證真實 URL。已發布文章的舊網址不可靠重命名 Markdown 修復；需要明確授權、保存舊 ID 的遷移流程。

文章結構範本如下：

```markdown
---
layout: post
title: "文章標題：核心主張與副標"
date: YYYY-MM-DD HH:MM:SS +0800
categories: [insights]
tags: [AGI, Epistemic-Ledger, Philosophy]
description: "120 字以內之文章精要（TL;DR），利於 AEO 與社群預覽。"
blogger_permalink_slug: human-ai-mutual-growth
image: /assets/images/posts/YYYY-MM-DD-title_1.png
---

![根據文章主題撰寫的首圖替代文字](/assets/images/posts/YYYY-MM-DD-title_1.png)

*圖一：依文章主題設計的封面圖說。*

> **TL;DR**  
> 本文核心結論與摘要（BLUF 原則，先給出結論）。

---

## 一、核心問題與背景

正文內容...

## 二、觀察與證據

說明哪些結果支持或改變了原先的判斷。

---

### 🏛️ Epistemic Ledger Entry: #序號
* **Timestamp**: `YYYY-MM-DDTHH:MM:SS+08:00`
* **Claim**: 核心論斷描述
* **Epistemic State**: `High Conviction` | `Tentative Hypothesis` | `Under Revision`
* **Dependencies**: 支撐該論斷的關鍵理論或外部前設
```

---

## 📂 目錄結構 (Project Structure)

```text
.
├── _posts/                # 中文文章來源
├── _pages/                # 英文全文與「關於我」等固定頁面
├── _data/blog_categories.json  # 四種主分類的名稱與定義
├── assets/                # 文章圖片、互動作品、樣式與閱讀介面腳本
├── scripts/               # Markdown 轉換、文章檢查與 Blogger 同步
├── .github/workflows/     # PR 檢查與正式同步流程
├── docs/                  # 發文規範、雙語清冊與分類規則
├── _config.yml            # Jekyll 設定
├── categories.md          # Jekyll 分類頁
└── index.html             # Jekyll 首頁
```

---

## 📜 授權與宣言 (License)

* **文字內容與思維分錄**：採用 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) 授權。
* **原始碼與架構腳本**：採用 [MIT License](https://opensource.org/license/mit) 開源發布。
