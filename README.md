# 曾文溪北，沓沓仔行｜Xibei Stories

> **台南，不只有舊城。**  
> From Local Culture to Verifiable Information Systems.

[線上網站](https://violet720.github.io/xibei-stories-/) · [原始碼](https://github.com/violet720/xibei-stories-)

## 專案定位｜公共行政 × 資訊管理

《曾文溪北，沓沓仔行》是一項以臺南曾文溪以北地區為場域的互動式地方文化資訊系統原型。從**公共行政**關注的地方發展、文化保存與公共資訊價值出發，運用**資訊管理**的需求分析、資訊架構、資料治理及軟體品質保證方法，將分散的地方文化資料轉化為可探索、可維護的數位內容。

**核心問題：** 如何透過互動式資訊系統與數位敘事，協助使用者探索並理解地方文化？

目前已實作 **12 個行政區、37 個探索項目及 13 篇完整故事頁**；尚未進行正式使用者研究，因此不宣稱已證實提升地方文化理解或產生政策效益。

## 核心功能與技術

- **3D／2D 雙模式：** Three.js、WebGL 地方意象小島，搭配圖文導覽。
- **文化資訊整合：** 以「行政區 → 探索項目 → 地方故事」組織內容。
- **探索下一站：** 24 筆人工策展的跨區文化主題關聯及可解釋的推薦理由。
- **隨機轉盤與收藏：** 12 區等機率抽選；收藏儲存於瀏覽器 `localStorage`。
- **結構化資料：** 使用 JSON 維護行政區、探索項目、嵌入式故事與文化關聯。

**技術堆疊：** HTML5、CSS3、Vanilla JavaScript、Three.js r128、WebGL、JSON、Node.js、GitHub Actions、Playwright、GitHub Pages。現階段為靜態網站原型，未建置後端資料庫或帳號系統。

## SHA-256 資料完整性控制｜Cryptographic Data Integrity

為降低文化資訊資產在更新、維護或部署時發生**非預期異動而未被察覺**的風險，專案利用 Node.js Crypto API 計算 JSON 原始位元組的 **SHA-256 Message Digest**，與經審查的 **Hash Baseline** 比對，並將完整性驗證納入 CI 工作流程。

| 控制元件 | 功能 |
| --- | --- |
| `scripts/hash-data.mjs` | 計算 SHA-256 雜湊摘要 |
| `security/data-integrity.json` | 管理核准的雜湊基準值 |
| `scripts/verify-data-integrity.mjs` | 比對檔案與基準值；不一致時回報 `FAIL` |
| `tests/source.test.mjs` | 演算法已知答案、資料異動偵測及完整性測試 |
| GitHub Actions | 整合 Smoke Test、SHA-256 檢查與瀏覽器測試 |

**已登錄基準值的四份文化資料：**
`data/districts.json`、`data/attractions.json`、`data/stories.json`、`data/district-relations.json`。

此設計結合**資訊資產管理（Information Asset Management）**、**資料治理（Data Governance）**及**變更管理（Change Management）**，讓資料修改與基準值更新均有可檢查的技術依據。

**安全邊界：** SHA-256 用於內容一致性驗證，**不是加密、來源認證或數位簽章**；若資料與基準值同時遭修改，單純的摘要比對不足以證明可信性。目前四份資料已登錄基準值，但完整 CI 回歸測試及受控異動負向測試仍需驗收；GitHub Pages 也尚未強制要求 CI 通過才能部署。

## 安全工程與品質保證｜Security Assurance

- **SAST／修復：** 使用 GitHub CodeQL 辨識安全警示；測試程式已改採 `parse5` 解析 HTML，修復紀錄見 [PR #2](https://github.com/violet720/xibei-stories-/pull/2)。
- **CI／自動化測試：** Node.js Test Runner、GitHub Actions、Playwright／Chromium。
- **後續改善：** DOM XSS 資料流檢查、CSP、第三方套件風險、JSON 關聯檢核、受保護的基準值審核及部署品質閘門。

以上措施屬原型階段的安全控制，並非完整滲透測試或正式資訊安全稽核。

## 個人角色與專案反思

我以公共行政的地方發展視角負責**問題界定、需求轉譯、地方文化內容規劃、資訊組織與介面決策**，透過自學及 AI 輔助進行程式實作、除錯與測試改善。

本專案不只是觀光網站，而是將**地方公共議題轉譯為可設計、可維護、可驗證的資訊系統需求**的跨領域實踐。網站上線不代表文化理解或公共價值已獲實證；後續仍須進行內容查核、居民訪談與使用者測試。

---

**台南，不只有舊城。熱鬧是一時的，生活是一輩子的。**
