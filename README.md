# 曾文溪北，沓沓仔行

> **Xibei Stories**｜探索臺南曾文溪以北的地方文化
>
> **台南，不只有舊城。**　**熱鬧是一時的，生活是一輩子的。**

[開啟互動網站](https://violet720.github.io/xibei-stories-/) · [Vue 3 資料探索](https://violet720.github.io/xibei-stories-/vue-explore.html) · [GIS 地圖](https://violet720.github.io/xibei-stories-/gis-map.html)

**網站前端與部署**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla-F7DF1E?logo=javascript&logoColor=black)
![Three.js](https://img.shields.io/badge/Three.js-r128-222222?logo=threedotjs)
![Vue.js](https://img.shields.io/badge/Vue.js-3-4FC08D?logo=vuedotjs&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-222222?logo=githubpages)

**GIS 與資料分析**

![Leaflet](https://img.shields.io/badge/Leaflet-GIS-199900?logo=leaflet&logoColor=white)
![GeoJSON](https://img.shields.io/badge/GeoJSON-Data-576B35)
![Python](https://img.shields.io/badge/Python-GIS_Tools-3776AB?logo=python&logoColor=white)
![R](https://img.shields.io/badge/R-Offline_Sampling-276DC3?logo=r&logoColor=white)

## 專案案例

從公共行政的地方文化資訊問題出發，記錄需求整理、系統設計、實作取捨與下一步驗證。已完成的功能與尚未執行的測試分開說明。

**[閱讀專案案例分析（Case Study）](docs/project-case-study.md)**

## 專案要解決的問題？

**溪北邊緣化**成為北台南人長年流傳的專有名詞，亦是不可漠視的區域議題。
臺南的文化資訊通常集中在特定區域，行政區的城鄉落差與區域行銷有著極大的落差。這對想認識曾文溪以北地區的人來說，**不容易從一個入口探索不同鄉鎮，也不容易看見景點背後的地方生活與文化關聯**。

《曾文溪北，沓沓仔行》從公共行政對地方發展的觀察出發，運用資訊管理的資料組織與系統設計方式，提供三個具體解法：

1. **整合分散資訊：** 以「行政區 → 探索項目 → 地方故事」組織景點、產業、節慶與文化內容。
2. **降低探索門檻：** 提供 3D／2D 導覽、隨機轉盤與跨區推薦，讓使用者不必先知道目的地。
3. **讓資料可以查找與比較：** 透過 Vue 3 篩選、GIS 行政區地圖及收錄統計，提供不同的查閱方式。

**目前收錄：** 12 個行政區、37 筆探索項目、13 篇獨立故事，以及 24 筆跨行政區文化關聯。這是個人持續開發的**地方文化互動網站**；以上是目前實作範圍，尚不能據此宣稱已改善地方觀光或使用者理解成效。

## 功能一覽表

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

**轉盤機率與公平抽樣。**「🎡溪北去哪玩？」不是依動畫停止的位置任意決定結果，而是先以程式抽樣，再將選中的行政區映射至轉盤動畫。放回模式每次在 12 區中等機率抽選，單區理論機率為 **1/12（約 8.33%）**，可能重複；不放回模式則從尚未抽中的行政區均勻選取，直到全部抽完才重置。例如剩 5 區時，每區下一次被抽中的機率為 **1/5（20%）**。兩種模式的抽選次數與分布均可在介面查看。

### 離散數學與統計抽樣

運用大學所學的統計學原理，將轉盤做統計抽樣，介紹如下：

轉盤有 **12 個離散選項**，也就是 12 個能分開計數的行政區。每次由程式抽出一區，再讓動畫轉到它。

- **放回抽樣（已實作）：** 每次重新從 12 區挑 1 區，指定行政區的機率是 $P(i)=\frac{1}{12}\approx8.33\%$，可以重複。
- **不放回抽樣（已實作）：** 已抽中的區先從候選名單移除，剩下 $r$ 區時，每個剩餘行政區的下一次抽中機率為 $P(i)=\frac{1}{r}$；例如剩 5 區時是 $20\%$。
- **系統抽樣（規劃中）：** 先決定抽幾區，再用 $k=\frac{N}{n}$ 算固定間隔。例：12 區選 4 區，$k=12/4=3$；若隨機起點是第 2 區，抽出第 **2、5、8、11** 區。此方法與「不放回抽樣」不同，尚未加入轉盤。

公式中的 $N$ 是全部區數、$n$ 是要抽的區數、$k$ 是間隔、$r$ 是剩餘區數。更完整的圖解式說明、集合觀念與 JavaScript 對照，見 **[離散數學與抽樣公式教學](docs/math-and-sampling.md)**。

**從 PHP 攻擊警示延伸的資安維護構想。** 因應國際 PHP 漏洞事件，主動檢視網站的技術組成與可能攻擊面，將「外部資安事件 → 確認本站是否受影響 → 建立相應檢查」納入專案維護。目前本站為 GitHub Pages 靜態網站，**沒有 PHP 後端，也不代表曾受到 PHP 攻擊**；已在 GitHub Actions 加入追蹤檔案的 PHP 程式／設定盤點，並搭配 CodeQL、SHA-256 資料完整性驗證。下一步是持續檢查第三方依賴、DOM XSS 等與本站實際技術較相關的風險。詳見 [資安與測試維護](docs/security.md)。

## 專案優化｜Development Roadmap

以下是**下一階段計畫，不是已完成的功能**。優化優先考慮資料可信度、使用者是否能順利操作，以及功能能否長期維護。

| 優先級 | 待解決問題 | 具體優化工作 | 完成時如何驗證 |
| --- | --- | --- | --- |
| **P0｜資料可靠性** | 景點資料仍不完整，部分來源、座標及活動資訊尚待查核 | 補齊資料來源與查證狀態、逐筆核對座標、強化 JSON 關聯與資料完整性檢查 | 能追溯更新來源；資料驗證和頁面連結測試通過 |
| **P0｜功能與操作穩定** | 3D／2D 導覽和手機操作仍需要系統性檢查 | 測試手機、鍵盤、載入失敗與不同瀏覽器；修正操作阻礙 | 關鍵操作流程通過瀏覽器與實際裝置測試 |
| **P1｜轉盤系統抽樣** | 已加入 R 離線抽樣模擬，但網頁仍僅提供放回／不放回兩種模式 | 根據 R 模擬設計網頁的系統抽樣模式、樣本數、隨機起點及結果說明 | 使用 $k=N/n$ 檢查間隔，確認數量、不重複與排序偏差；再比較 R 模擬和 JS 實作 |
| **P1｜GIS 精度與景點定位** | 行政區邊界為簡化版，面積屬估算；景點座標未完整查證 | 與官方 SHP 對照、查核景點經緯度、加入可驗證的地理定位 | 地理來源與限制有紀錄，地圖定位與資料來源一致 |
| **P1｜資安維護** | PHP 適用性盤點已建立，但不是漏洞掃描；前端和第三方依賴仍有風險 | 維護 PHP 攻擊事件適用性評估，持續 CodeQL、SHA-256、依賴檢查，補強 DOM XSS 與 CDN 風險盤點 | CI 檢查可重現；每項警示有處置與驗證紀錄 |
| **P2｜效能與可用性** | 3D 載入效能、故事入口與跨區探索仍有優化空間 | 量測載入時間，改善資源載入、導覽及無障礙操作 | 比較改善前後的載入表現與操作任務成功率 |
| **P2｜持續改進內容** | 目前尚無正式使用者回饋資料 | 蒐集地方資訊查找與閱讀體驗的回饋，持續擴充地方故事 | 將回饋轉成具體問題，記錄修正與後續驗證結果 |

### 轉盤系統抽樣：預計新增的功能

規劃第三種抽樣模式：設定樣本數 $n$、用 $k=\frac{N}{n}$ 計算間隔，隨機選起點再依固定間隔抽取。以 12 區選 4 區為例，$k=3$；目前尚未實作，需先測試排序偏差與不整除的情況。詳見 [抽樣公式與程式對照](docs/math-and-sampling.md)。

### PHP 資安構想：從外部威脅到持續維護

構想源自於 PHP 安全事件，先確認**本站是否實際使用受影響技術**，再建立適用的檢查和修補流程。本站目前是 GitHub Pages 靜態網站，**沒有 PHP 後端**；已建立檔案盤點，未來重點是前端、第三方套件與依賴安全。這是資安維護規劃，不是宣稱本站遭受 PHP 攻擊。詳細紀錄見 [資安維護文件](docs/security.md)。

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
| 抽樣統計模擬（離線） | R（base R，不參與網站即時轉盤） |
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
scripts/analyze-roulette.R         放回／不放回／系統抽樣的 R 模擬
scripts/                           驗證與資料處理工具
tests/                             自動化測試
docs/                              設計、GIS、資安與維護文件
```

### R 語言：轉盤抽樣模擬（已加入分析腳本）

為了檢查轉盤抽樣的理論機率，新增獨立的 **R 統計分析腳本**。它不會改變網頁抽樣結果，主要用於練習、比較和驗證：

- 放回抽樣：指定區每次理論機率為 $1/12$。
- 不放回抽樣：模擬每輪第一次抽選，理論機率仍為 $1/12$；剩餘區數改變時，每個未抽中區的下一抽機率為 $1/r$。
- 系統抽樣（**僅 R 模擬，網站尚未實作**）：$k=N/n$，12 區選 4 區時，間隔 $k=3$；若起點均勻隨機，指定區被納入整批樣本的理論機率為 $4/12=33.33\%$。這是「納入樣本」的機率，不能直接和「下一次抽中」混為一談。

已安裝 R 的電腦可執行：

```bash
Rscript scripts/analyze-roulette.R 12000
```

結果會輸出每個行政區的模擬比例與系統抽樣示例。**目前尚未將 R 腳本納入 CI 或確認其實際執行結果。**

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
| [離散數學與抽樣公式](docs/math-and-sampling.md) | 集合、放回／不放回抽樣、系統抽樣與程式對照 |
| [系統設計與技術決策](docs/system-design.md) | 功能、架構、資料關聯、轉盤與 GIS 統計邏輯 |
| [地方內容維護](docs/content-guide.md) | 資料來源、故事敘事與內容更新原則 |
| [GIS 資料處理](docs/gis-boundary-pipeline.md) | 官方資料來源、GeoJSON 與 Python 轉檔 |
| [GIS 開發記錄](docs/gis-integration.md) | GIS 導入階段、驗證條件和限制 |
| [資安與測試維護](docs/security.md) | CodeQL、CI、SHA-256、攻擊面與待辦 |
| [README 歷史封存](docs/readme-archive-2026-12.md) | 重整前的詳細紀錄；部分狀態可能過期 |

## 開發方式

這是一位個人持續維護的專案。地方內容規劃、需求與介面決策由開發者主導；程式開發結合自學與 AI 協作，並透過 Git、測試與實際操作逐步修正，並運用人機協作的方式共同協作開發。原始碼可供查閱，但不代表所有程式都由開發者獨立從零手刻。

---

**台南，不只有舊城。**

<sub>本網站為個人製作的地方文化探索專案，非政府官方平台；資料與功能依目前版本持續更新中。</sub>
