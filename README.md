# 曾文溪北，沓沓仔行

> **Xibei Stories**｜探索臺南曾文溪以北的地方文化
>
> **台南，不只有舊城。**　**熱鬧是一時的，生活是一輩子的。**

[開啟互動網站](https://violet720.github.io/xibei-stories-/) · [Vue 3 資料探索](https://violet720.github.io/xibei-stories-/vue-explore.html) · [GIS 地圖](https://violet720.github.io/xibei-stories-/gis-map.html)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla-F7DF1E?logo=javascript&logoColor=black)
![Three.js](https://img.shields.io/badge/Three.js-r128-222222?logo=threedotjs)
![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-222222?logo=githubpages)

## 關於專案

《曾文溪北，沓沓仔行》是一個持續開發中的**地方文化互動網站**，以臺南溪北的行政區、文化景點、產業、節慶和地方故事為核心，結合公共行政背景下對地方生活的觀察，以及資訊管理中的資料組織、需求分析與系統設計。

網站不是只列出景點清單，而是以「**行政區 → 探索項目 → 地方故事**」串連資訊，讓使用者用不同方式認識溪北。

**目前收錄：** 12 個行政區、37 筆探索項目、13 篇獨立故事，以及 24 筆跨行政區文化主題關聯。這些是**網站已收錄的內容**，不代表各地的實際文化資源總數。

## 功能一覽

| 功能 | 說明 |
| --- | --- |
| **3D 互動小島** | 以 Three.js／WebGL 探索溪北行政區、建築與地方場景 |
| **2D 圖文導覽** | 以較簡單的方式查找行政區、景點與故事 |
| **溪北去哪玩？** | 12 區等機率轉盤，提供放回／不放回兩種抽樣模式 |
| **探索下一站** | 根據 24 筆人工整理的文化關聯，推薦相連的行政區與理由 |
| **地方故事** | 13 篇故事頁，補充地方文化與生活脈絡 |
| **我的收藏** | 用瀏覽器 localStorage 保存感興趣的內容 |
| **Vue 3 資料探索** | 獨立資料面板，瀏覽行政區、類別與收錄統計 |
| **GIS 地圖** | 顯示 12 區 GeoJSON 界線、收錄數與近似面積密度，支援西北側／全區視角 |

## 技術架構

這是一個部署在 **GitHub Pages** 的靜態網站，沒有自建後端 API、帳號系統或伺服器端資料庫。

| 模組 | 主要技術 |
| --- | --- |
| 主站與互動 | HTML5、CSS3、Vanilla JavaScript |
| 3D 文化地景 | Three.js r128、WebGL |
| 資料探索面板 | Vue 3 |
| GIS 地圖與分級設色 | Leaflet、GeoJSON、JavaScript |
| GIS 前處理工具 | Python、GeoPandas（官方 SHP 轉換流程） |
| 資料管理 | JSON、行政區 ID／內容關聯、SHA-256 基線 |
| 測試與部署 | Node.js、Playwright、GitHub Actions、CodeQL |

### 主要資料檔

```text
index.html                         3D／2D 文化探索主站
vue-explore.html                   Vue 3 資料探索
gis-map.html                       GIS 地圖與收錄統計
src/                               Vue、GIS 與前端邏輯
styles/                            網站樣式
data/districts.json                12 個行政區
data/attractions.json              37 筆探索項目
data/district-relations.json       24 筆跨區文化關聯
data/gis/district-boundaries.geojson  12 區行政界線
data/gis/provenance.json           地理資料來源／版本紀錄
stories/                           13 篇獨立故事頁
scripts/                           驗證與資料處理工具
tests/                             自動化測試
docs/                              設計、GIS、資安與維護文件
```

## 地圖資料與視覺設計

3D 小島的 `scenePosition` 是**藝術化場景座標**，不是經緯度；獨立 GIS 地圖則讀取真實行政區邊界。GIS 界線目前採用**內政部國土測繪中心 2025 年資料的第三方簡化轉製版本**，不是從官方 ZIP 直接產出。來源與限制請見 [GIS 來源紀錄](data/gis/provenance.json)。

GIS 地圖採用「**夕照溪北**」暖色系：低收錄值為莓紅、高收錄值為夕陽黃。可切換**本站景點收錄數**與**每 100 km² 收錄密度**，並查看對應圖例與統計表。

> **資料提醒：** 面積由簡化 GeoJSON 近似計算；統計僅描述本站收錄內容，不能視為官方觀光統計、行政區文化排名、測量界址或導航資訊。尚未查證的景點座標不會補入推測值。

## 本機執行

使用本機 HTTP server 開啟靜態網站（直接雙擊 HTML 的 `file://` 模式可能無法讀取 JSON）。

```bash
git clone https://github.com/violet720/xibei-stories-.git
cd xibei-stories-
python3 -m http.server 8000
```

瀏覽 `http://localhost:8000/`，或進入 `/vue-explore.html`、`/gis-map.html`。

### 自動化測試

本專案使用 Node.js 22 執行 Smoke Tests，並使用 Playwright 檢查瀏覽器畫面：

```bash
npm install
npm run test:smoke
npx playwright install chromium
npm run test:visual
```

GitHub Actions 也包含文化 JSON 的 SHA-256 基線檢查、GIS GeoJSON 驗證與部分安全檢查。**測試成功不代表全面無漏洞，也不保證每次 Pages 部署都已完成**。

## 文件索引

| 文件 | 內容 |
| --- | --- |
| [系統設計與技術決策](docs/system-design.md) | 功能、架構、資料關聯、轉盤與 GIS 統計邏輯 |
| [地方內容維護](docs/content-guide.md) | 資料來源、故事敘事與內容更新原則 |
| [GIS 資料處理](docs/gis-boundary-pipeline.md) | 官方資料來源、GeoJSON 與 Python 轉檔 |
| [GIS 開發記錄](docs/gis-integration.md) | GIS 導入階段、驗證條件和限制 |
| [資安與測試維護](docs/security.md) | CodeQL、CI、SHA-256、攻擊面與待辦 |
| [README 歷史封存](docs/readme-archive-2026-12.md) | 重整前的詳細紀錄；部分狀態可能過期 |

## 目前限制與後續方向

- 繼續驗證景點內容、來源與時效性資訊；部分地理座標尚未核實。
- GIS 邊界為簡化版本，仍須和官方原始 SHP 比對；目前未提供導航。
- 加強手機操作、載入效能、無障礙與跨瀏覽器測試。
- 持續改善 JSON 關聯、第三方依賴與網站安全檢查。
- 地方文化關聯為人工策展，不是演算法個人化推薦。

## 開發方式

這是個人持續維護的專案。地方內容規劃、需求與介面決策由開發者主導；程式開發結合自學與 AI 協作，並透過 Git、測試與實際操作逐步修正。原始碼可供查閱，但不代表所有程式都由開發者獨立從零手寫。

---

**台南，不只有舊城。**

<sub>本網站為個人製作的地方文化探索專案，非政府官方平台；資料與功能依目前版本持續更新。</sub>
