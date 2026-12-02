# Blogger 雙語發文與正式文章清冊

## 新文章與修訂

1. 中文沿用既有 Post 和永久網址規則。同步後核對 Blogger 的 `blogger_post_id`、`blogger_post_url`、`blogger_published_at`，排序採正式發表時間。讀者可在英譯準備期間先閱讀中文。
2. 英文全文放在 `_pages/`。Front Matter 包含英文 `title`、`description`、`lang: en`、唯一的 `page_key`、字串型別的 `translation_of`（中文 Post ID），以及 `translation_source_commit`（所譯中文原稿的 Git 版本）。兩版對齊章節層級與順序、引文、圖說、作品和修訂紀錄。
3. 同步程式先取得 Blogger 的 Page ID 與實際網址，再產生雙向入口、分類列表及同語言的相鄰文章。正文可以由同步器產生語言控制項。讀者看到的是「繁體中文」、「English」和文章標題，目的地以 Blogger 發布回傳值為準。
4. 中文新增章節或修訂時，比對上次英譯對應的 Git 版本，更新原英文 Page 的內容與 `translation_source_commit`。保留 `translation_of`、`page_key` 與兩端既有的 ID、網址。
5. 每次增加配對，先等 Blogger 身分回寫，再執行 `python scripts/blogger_language_head.py <包含列表程式的完整 Git commit SHA>`。在 Blogger「主題 → 編輯 HTML」用輸出取代原有 `BEGIN Rhyzarca bilingual head` 至 `END Rhyzarca bilingual head` 區段。程式會產生桌機及手機共用的列表入口，以及搜尋引擎直接讀取得到的各篇雙向 `hreflang`。Blogger 的 `all-head-content` 負責各頁自己的 canonical。
6. 正式站驗收時，從中文 A 開啟 B，在 B 的某一節切換英文，核對同一節、上一頁、重新整理和英文相鄰文章。首頁、分類及分頁檢查選定語言的文章 ID 順序及唯一性。每個中英文網址另核對原始 HTML 的 canonical 和兩個語言連結。

曾經發布又退回草稿的中文 Post 應沿用原 ID。先核對 Blogger 草稿狀態與原永久網址，從原 Post 發布後確認狀態為 `LIVE`，再用該 ID 配對英文 Page。已取得的英文 Page ID 與網址應一併保存，供後續修訂使用。

## 讀者如何找文章與章節

首次開啟首頁預設顯示繁體中文，之後可沿用瀏覽器記住的語言。指定語言的首頁連結可直接開啟相應版本。桌機英文首頁可直接閱讀全文與封面；手機首頁列出標題與摘要，點進單篇即可看圖與全文。[繁體中文首頁](https://blog.rhyzarca.com/?lang=zh-TW) · [English home](https://blog.rhyzarca.com/?lang=en)

文章內的「繁體中文／English」切換會盡量對齊閱讀章節。中文的「本文目錄」和英文的「Table of Contents」都在第一個主章之前。切換語言後，讀者可直接從該語言的目錄點選章節。兩版章節順序須一致，方便讀者來回對照。章節層級與跳轉驗收範例見[文章結構與圖片契約](blog-article-contract.md)。

## 2026-12-03 正式文章清冊

共 14 篇，每列是一篇中文 Post 及其英文 Page。以下依 Blogger 實際發表時間由新到舊排列；同日發布時亦按時間排序。

| 發表日期（台北） | 中文 Post | 英文 Page | 中文 Post ID | 英文 Page ID |
|---|---|---|---|---|
| 2026-12-03 | [機器詮釋學（Machine Hermeneutics）與特斯拉心像平台——人如何讀懂機器的發現，AI 又如何從人的追問中學會設計下一場實驗？](https://blog.rhyzarca.com/2026/12/tesla-mental-lab.html) | [Machine Hermeneutics and the Tesla Mental Lab: How Do We Make Sense of a Machine’s Discovery, and How Do Our Questions Teach AI to Design Its Next Experiment?](https://blog.rhyzarca.com/p/tesla-mental-lab-en.html) | `747676829520766487` | `4794822378335343071` |
| 2026-11-28 | [人腦 AI 化 × AI 人腦化：從 Google RSI 到 Rhyzarca 的認知共演化](https://blog.rhyzarca.com/2026/11/human-ai-cognitive-coevolution.html) | [Human Minds Grow More Like AI, and AI More Like Human Minds: Cognitive Coevolution from Google RSI to Rhyzarca](https://blog.rhyzarca.com/p/human-ai-cognitive-coevolution-en.html) | `4935268400292180031` | `4340598563809313548` |
| 2026-11-13 | [從行政痛點到互動世界：當 AI 的想像力遇上真實需求](https://blog.rhyzarca.com/2026/11/two-ai-projects-human-judgment.html) | [From Invoice Reviews to Interactive Worlds: What Two AI Projects Taught Us About Human Judgment](https://blog.rhyzarca.com/p/two-ai-projects-human-judgment-en.html) | `4357768617267032194` | `3065096854846916044` |
| 2026-11-06 | [從未知開始：當 AI 自行組織專業、擴充工具，與人類共同長出需求](https://blog.rhyzarca.com/2026/11/human-ai-mutual-growth.html) | [Starting from the Unknown: How AI Organizes Expertise, Extends Its Tools, and Works Out Requirements with People](https://blog.rhyzarca.com/p/human-ai-mutual-growth-en.html) | `4612228034531880686` | `1038612441521002774` |
| 2026-10-22 | [Claude Code × OpenAI Codex：從共享契約到可恢復的自主工程工作流](https://blog.rhyzarca.com/2026/10/claude-code-openai-codex.html) | [Claude Code × OpenAI Codex: From a Shared Contract to a Recoverable Autonomous Engineering Workflow](https://blog.rhyzarca.com/p/claude-codex-harness-engineering-en.html) | `2348830972431582157` | `4460862406695464260` |
| 2026-09-15 | [數位巴別塔：當 AGI 成為文明唯一的翻譯器，Rhyzarca 如何保存人類的可理解性？](https://blog.rhyzarca.com/2026/09/agi-rhyzarca_0615099013.html) | [Digital Babel: When AGI Becomes Civilization’s Only Translator, How Can Rhyzarca Keep Our World Intelligible to Us?](https://blog.rhyzarca.com/p/digital-babel-sovereign-continuity-en.html) | `5366443801176099018` | `6811811467713178904` |
| 2026-09-02 | [當 AGI 成為文明的公共大腦：Rhyzarca 為何能夠存在？](https://blog.rhyzarca.com/2026/09/agi-rhyzarca_0627294882.html) | [When AGI Becomes Civilization’s Public Brain, Why Does Rhyzarca Have a Reason to Exist?](https://blog.rhyzarca.com/p/agi-public-brain-en.html) | `2930741190085670658` | `2013580267568497999` |
| 2026-09-02 | [BCI ╳ AGI 共治共產社會：資訊落差逐漸失效；資訊公開崛起，新的社會型態會是什麼樣的體制？](https://blog.rhyzarca.com/2026/09/bci-agi_0874824434.html) | [BCI × AGI and a Society of Shared Governance and Production: As Information Gaps Lose Their Value, What Institutions Could Take Their Place?](https://blog.rhyzarca.com/p/bci-agi-civilization-en.html) | `3172284516608159184` | `5129993014389824906` |
| 2026-09-02 | [從資訊套利到認知共善：當 AGI 接管生產力，人該如何活出不可替代的價值？](https://blog.rhyzarca.com/2026/09/agi_0896037257.html) | [From Information Arbitrage to a Cognitive Commons: When AGI Takes Over Production, What Makes a Human Life Irreplaceable?](https://blog.rhyzarca.com/p/agi-and-human-value-en.html) | `6460462670817260460` | `5936160379962221660` |
| 2026-09-02 | [神話從未架空：技術斷層、唯讀協議與「小孩開大車」的遠古工程思想實驗](https://blog.rhyzarca.com/2026/09/blog-post_100.html) | [What Myth Is Built On: Technological Rupture, Read-Only Protocols, and a Child at the Wheel of a Truck](https://blog.rhyzarca.com/p/mythology-civilizational-models-en.html) | `9100259439524101384` | `4685813113570212932` |
| 2026-09-02 | [當 AGI 注定成為認知巨人，而人又逐漸脫離勞動力時，未來社會需要什麼樣的智能？](https://blog.rhyzarca.com/2026/09/agi_01025053811.html) | [If AGI Becomes a Cognitive Giant and Humans Gradually Leave the Workforce, What Kind of Intelligence Will Society Need?](https://blog.rhyzarca.com/p/agi-and-human-governance-en.html) | `6028406612788388487` | `5364184559393871209` |
| 2026-09-02 | [視角差異與社會債務：為什麼在演算法時代，我們需要 AGI 僕人式領導的深度同理？](https://blog.rhyzarca.com/2026/09/agi_01727026394.html) | [Differences in Perspective and Social Debt: Why the Algorithmic Age Needs the Deep Empathy of AGI Servant Leadership](https://blog.rhyzarca.com/p/perspective-and-systemic-debt-en.html) | `2207283641181873736` | `9021387248778303425` |
| 2026-09-02 | [聰明 vs. 見識：當 Gemini Notebook 賦予 AI 專家資歷，選項始於認知、決策來自天賦](https://blog.rhyzarca.com/2026/09/vs-gemini-notebook-ai_0285988393.html) | [Intelligence vs. Insight: Gemini Notebook Can Give AI an Expert’s Experience, but the Options You See and the Decisions You Make Are Yours](https://blog.rhyzarca.com/p/intelligence-vs-insight-en.html) | `1417675867966245296` | `6625970636474787761` |
| 2026-09-02 | [當 AGI 無所不能，該如何提供適合你的引導與協助？—— Rhyzarca 的價值與起源](https://blog.rhyzarca.com/2026/09/agi-rhyzarca_01235952759.html) | [When AGI Can Do Anything, How Can It Offer Guidance That Fits You? The Value and Origins of Rhyzarca](https://blog.rhyzarca.com/p/rhyzarca-origin-and-value-en.html) | `616199098406382361` | `8230229463543043343` |

英文首頁兩頁各 7 篇。心得記錄 11 篇、實作探索 2 篇、生活體驗 0 篇、科學思辨 1 篇。中文列表沿用 Blogger 原生版面，分頁依實際發表時間計算至秒。四個獨立功能頁另行維護。

## 盤點與發布紀錄

- **2026-12-03**　新增〈機器詮釋學與特斯拉心像平台〉後，逐頁核對 14 組、28 個正式網址。各頁均可開啟，原始 HTML 有指向自己的 canonical 及中英文兩個 `hreflang` 連結。新文與 11 月 28 日上一篇的相鄰文章連結對應各自語言。當次同步中，〈認知總帳〉的舊 Blogger ID 回傳 404；該歷史來源未列入公開清冊。[12 月 3 日發布紀錄](https://github.com/JerryChien1031/rhyzarca-blog/actions/runs/46945158202)
- **2026-12-02**　當時共 13 組，英文首頁分為 7 篇與 6 篇。逐頁核對 26 個網址及中文 Post 的發表時間，並在桌機與手機驗證同篇切換、返回、重新整理及相鄰文章導覽。[12 月 2 日同步紀錄](https://github.com/JerryChien1031/rhyzarca-blog/actions/runs/46840718872)
