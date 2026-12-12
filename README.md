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

## 專案解決什麼問題？

臺南的文化資訊常以單一景點、活動或行政區分散呈現。對想認識曾文溪以北地區的人來說，**不容易從一個入口探索不同鄉鎮，也不容易看見景點背後的地方生活與文化關聯**。

《曾文溪北，沓沓仔行》從公共行政對地方發展的觀察出發，運用資訊管理的資料組織與系統設計方式，提供三個具體解法：

1. **整合分散資訊：** 以「行政區 → 探索項目 → 地方故事」組織景點、產業、節慶與文化內容。
2. **降低探索門檻：** 提供 3D／2D 導覽、隨機轉盤與跨區推薦，讓使用者不必先知道目的地。
3. **讓資料可以查找與比較：** 透過 Vue 3 篩選、GIS 行政區地圖及收錄統計，提供不同的查閱方式。

**目前收錄：** 12 個行政區、37 筆探索項目、13 篇獨立故事，以及 24 筆跨行政區文化關聯。這是個人持續開發的**地方文化互動網站**；以上是目前實作範圍，尚不能據此宣稱已改善地方觀光或使用者理解成效。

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

## 兩項特別設計

**轉盤機率與公平抽樣。**「溪北去哪玩？」不是依動畫停止的位置任意決定結果，而是先以程式抽樣，再將選中的行政區映射至轉盤動畫。放回模式每次在 12 區中等機率抽選，單區理論機率為 **1/12（約 8.33%）**，可能重複；不放回模式則從尚未抽中的行政區均勻選取，直到全部抽完才重置。例如剩 5 區時，每區下一次被抽中的機率為 **1/5（20%）**。兩種模式的抽選次數與分布均可在介面查看。

### 轉盤抽樣公式與規劃

目前已實作的抽樣方式：

- **等機率放回抽樣：** 每次獨立抽選 12 個行政區之一，每區單次機率為 $P(i)=\\frac{1}{12}\\approx 8.33\\%$。
- **隨機不放回抽樣：** 當剩下 $r$ 個行政區時，每個未抽中行政區的下一次抽中機率為 $P(i\\mid i\\text{ 尚未抽中})=\\frac{1}{r}$；例如 $r=5$ 時為 $20\\%$。

**規劃新增：系統抽樣（Systematic Sampling）**。先確定行政區排列順序與樣本數 $n$，由 $N$ 個項目計算抽樣間隔：

$
k=\\frac{N}{n}
$

以 **12 區選 4 區**為例，$N=12$、$n=4$，所以 $k=3$。隨機抽取起點 $a\\in\\{1,2,3\\}$，再按照 $a, a+k, a+2k, a+3k$ 選取，例如起點為 2 時取得第 **2、5、8、11** 區。

> **尚未實作：** 系統抽樣需要新增「一次抽取幾區」的設定，並明確定義排序方式；固定間隔可能受到行政區排序的週期性影響，不能直接把目前的不放回抽樣稱為系統抽樣。若 $N/n$ 不是整數，須另行設計與測試抽樣規則。

**從 PHP 攻擊警示延伸的資安維護構想。** 因應國際 PHP 漏洞事件，主動檢視網站的技術組成與可能攻擊面，將「外部資安事件 → 確認本站是否受影響 → 建立相應檢查」納入專案維護。目前本站為 GitHub Pages 靜態網站，**沒有 PHP 後端，也不代表曾受到 PHP 攻擊**；已在 GitHub Actions 加入追蹤檔案的 PHP 程式／設定盤點，並搭配 CodeQL、SHA-256 資料完整性驗證。下一步是持續檢查第三方依賴、DOM XSS 等與本站實際技術較相關的風險。詳見 [資安與測試維護](docs/security.md)。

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

## GIS 資料說明

3D 小島採用藝術化場景座標；GIS 地圖則使用**國土測繪中心 2025 年行政區資料的第三方簡化轉製版本**，呈現真實的行政區位置，並提供本站收錄景點數及近似密度比較。詳細來源見 [GIS 來源紀錄](data/gis/provenance.json)。

> 地圖只用於文化探索與本站資料比較；不能替代官方觀光統計、法定界址或導航。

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

## 還有哪些地方需要優化？

| 優化方向 | 現在的問題 | 下一步 |
| --- | --- | --- |
| **資料完整性** | 各區目前只收錄部分文化內容，部分景點來源、座標或時效性資訊尚未核實 | 擴充資料並建立來源查核、更新流程 |
| **探索體驗** | 3D 操作、故事入口與跨區導覽仍有可用性改善空間 | 針對手機、鍵盤操作和實際探索流程進行測試 |
| **GIS 準確度** | 現有邊界是簡化轉製版，面積是近似值，尚未提供完整景點定位 | 與官方 SHP 比對，逐步查證景點經緯度 |
| **資料與功能維護** | JSON 關聯及各頁面功能需要持續保持一致 | 擴充資料驗證、連結檢查與回歸測試 |
| **轉盤抽樣** | 已實作放回／不放回兩種隨機抽樣；尚未支援依固定間隔批次選區的系統抽樣 | 規劃新增系統抽樣：設定樣本數 $n$、間隔 $k=N/n$、隨機起點與排序規則，搭配機率測試及結果說明 |
| **威脅導向資安維護** | 已完成 PHP 適用性盤點，但它不是漏洞掃描；網站仍有第三方資源與前端風險 | 維持 PHP 技術盤點、CodeQL 和資料完整性檢查，補強 DOM XSS、CDN／依賴安全 |
| **效能** | 3D 場景載入和行動裝置表現仍可改善 | 量測載入速度、優化資源與操作流暢度 |
| **實際使用回饋** | 尚未確認使用者是否能更快找到資訊、理解地方故事 | 蒐集操作回饋並依問題優先修正 |

**優先順序：** 先確保**資訊正確、網站容易操作、功能穩定**，再持續擴充內容與 GIS 能力。

## 開發方式

這是個人持續維護的專案。地方內容規劃、需求與介面決策由開發者主導；程式開發結合自學與 AI 協作，並透過 Git、測試與實際操作逐步修正。原始碼可供查閱，但不代表所有程式都由開發者獨立從零手寫。

---

**台南，不只有舊城。**

<sub>本網站為個人製作的地方文化探索專案，非政府官方平台；資料與功能依目前版本持續更新。</sub>
