# 曾文溪北，沓沓仔行

> **Xibei Stories**｜探索臺南曾文溪以北的地方文化
>
> **台南，不只有舊城。**　**熱鬧是一時的，生活是一輩子的。**

[溪北生活小島](https://violet720.github.io/xibei-stories-/) · [Vue 3 資料探索](https://violet720.github.io/xibei-stories-/vue-explore.html) · [GIS 地圖](https://violet720.github.io/xibei-stories-/gis-map.html)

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

## 開發背景與需求｜Problem Statement

**溪北邊緣化**成為北台南人長年流傳的專有名詞，亦是不可漠視的區域議題。
從地方發展與區域行銷的觀察出發，臺南的文化資訊往往集中於特定區域。想認識曾文溪以北地區的使用者，不易透過單一入口探索不同鄉鎮及其地方生活與文化關聯。

《曾文溪北，沓沓仔行》從公共行政對地方發展的觀察出發，運用資訊管理的資料組織與系統設計方式，提供三個具體解法：

1. **整合分散資訊：** 以「行政區 → 探索項目 → 地方故事」組織景點、產業、節慶與文化內容。
2. **降低探索門檻：** 提供 3D／2D 導覽、隨機轉盤與跨區推薦，讓使用者不必先知道目的地。
3. **讓資料可以查找與比較：** 透過 Vue 3 篩選、GIS 行政區地圖及收錄統計，提供不同的查閱方式。

**目前收錄：** 16 個行政區、46 筆探索項目、13 篇獨立故事，以及 24 筆跨行政區文化關聯。這是個人持續開發的**地方文化互動網站**；以上是目前實作範圍，尚不能據此宣稱已改善地方觀光或使用者理解成效。

## 功能一覽｜Features

| 功能 | 說明 |
| --- | --- |
| **3D 互動小島** | 以 Three.js／WebGL 探索溪北行政區、建築與地方場景 |
| **2D 圖文導覽** | 以較簡單的方式查找行政區、景點與故事 |
| **溪北去哪玩？** | 16 區等機率轉盤，提供放回／不放回兩種抽樣模式 |
| **探索下一站** | 根據 24 筆人工整理的文化關聯，推薦相連的行政區與理由 |
| **地方故事** | 13 篇故事頁，補充地方文化與生活脈絡 |
| **我的收藏** | 用瀏覽器 localStorage 保存感興趣的內容 |
| **Vue 3 資料探索** | 獨立資料面板，瀏覽行政區、類別與收錄統計 |
| **GIS 地圖** | 顯示 16 區 GeoJSON 界線、收錄數與近似面積密度，支援西北側／全區視角 |

## 七股濕地與生態教育

修正濕地與綠色島面重疊：抬高濕地並加不透明泥灘底層，增加常態水域的潟湖盆地、外側沙洲、潮口及蚵棚。黑面琵鷺依示意水深選擇淺水覓食點，找不到適合水深時隱藏，而非站在草地或深水中。

潮間帶地形改為連續高程網格，包含分岔潮溝、大片泥灘、零星高岸植被及較小比例的黑面琵鷺群。選取七股後可切換示意漲／退潮，水面高度變動使泥灘露出或淹沒；減少動態效果模式即時切換。地形、潮位與鳥群均非實測資料，不作導航、鳥況或潮汐預報。

3D 地景細化：西港大橋採紅色橋體、橋墩、護欄與河道示意；慶安宮增加屋脊及廟埕細節。七股以不規則水岸、泥灘、深淺水域、植被與黑面琵鷺覓食動畫呈現濕地，並配置賞鳥小屋。模型為藝術化示意，橋梁構造及濕地範圍非實測。

新增西港、六甲、佳里、七股四區及九筆候選探索項目。七股以黑面琵鷺、潟湖及鹽業為主題，提供示意覓食動畫及[濕地生態宣導](wetland.html)。GIS 四區界線沿用原第三方衍生圖資的同一版本，非虛構行政界線。新增景點的詳細來源、地址及開放資訊仍待核；未提供敏感鳥群位置或已驗證濕地保護區圖層。

## 運籌學｜行程最佳化原型

[溪北永續行程規劃](route-planner.html) 使用 JavaScript 子集合動態規劃，在時間預算內最大化拜訪區數，同分時最小化往返總時間。使用者可由 16 區選最多八個候選區、設定起點及交通速度情境。成本採 GIS 行政區外框中心距離乘假設係數與固定停留時間；不是實測道路、開放時間或生態干擾成本。保育宣導與法規查詢為獨立提示，尚未建立可驗證生態限制圖層或多目標模型。沒有 Python 求解後端，網站仍可在 GitHub Pages 執行。

## 技術設計｜Engineering Highlights

### 離散數學與統計抽樣｜Sampling

我在大學期間曾修習統計學，並將課堂所學的機率與抽樣方法應用於本專案。以 16 個行政區作為離散樣本空間，透過 JavaScript 實作抽樣機制，並使用 R 語言建立離線統計模擬，作為比較理論機率與模擬分布的工具。轉盤先由程式決定抽樣結果，再將選中的行政區映射至動畫位置，避免由動畫停止位置決定結果。

| 抽樣方法 | 理論機率與實作方式 | 狀態 |
| --- | --- | --- |
| 放回抽樣（With replacement） | 每次從全部 16 區等機率選取，`P(i) = 1/16` ≈ **6.25%**；允許重複。 | 網頁已實作 |
| 不放回抽樣（Without replacement） | 已抽中的區移出候選集合，剩餘 `r` 區時，下一次抽中指定剩餘區的機率為 `P(i) = 1/r`；例如剩 5 區時為 **20%**。全部抽完後重置。 | 網頁已實作 |
| 系統抽樣（Systematic sampling） | 固定間隔 `k = N/n`。16 區選 4 區時，`k = 4`；若隨機起點為第 2 區，則抽出第 2、6、10、14 區。起點均勻隨機時，指定區納入整批樣本的機率為 `4/16` ≈ **25%**。 | R 離線模擬；網頁尚未實作 |

其中 `N` 為母體區數、`n` 為樣本數、`k` 為抽樣間隔、`r` 為剩餘區數。須區分「下一次抽中」與「納入整批樣本」的機率。網頁可查看已實作模式的抽選次數與分布。

獨立的 R 統計腳本用於比較理論機率與模擬比例，不參與網站即時抽樣。已安裝 R 的環境可執行：

```bash
Rscript scripts/analyze-roulette.R 12000
```

目前尚未將 R 腳本納入 CI，也尚未確認實際執行結果。集合觀念、公式推導與 JavaScript 對照見 [離散數學與抽樣公式](docs/math-and-sampling.md)。

### 資安與資料完整性｜Security & Data Integrity

從國際 PHP 安全事件出發，建立「外部威脅 → 技術適用性評估 → 檢查與修補」的維護流程。本站為 GitHub Pages 靜態網站，沒有 PHP 後端，也沒有據此宣稱曾遭受 PHP 攻擊。

現有維護措施包含 GitHub Actions 的 PHP 程式／設定檔盤點、CodeQL 與文化 JSON 資料的 SHA-256 完整性基線驗證。檔案盤點不是漏洞掃描，雜湊檢查也不能取代來源查證。後續重點為第三方依賴、DOM XSS 與 CDN 風險。詳見 [資安與測試維護](docs/security.md)。

## 技術架構｜System Architecture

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
data/districts.json                16 個行政區
data/attractions.json              46 筆探索項目
data/district-relations.json       24 筆跨區文化關聯
data/gis/district-boundaries.geojson  16 區行政界線
data/gis/provenance.json           地理資料來源／版本紀錄
stories/                           13 篇獨立故事頁
scripts/analyze-roulette.R         放回／不放回／系統抽樣的 R 模擬
scripts/                           驗證與資料處理工具
tests/                             自動化測試
docs/                              設計、GIS、資安與維護文件
```

## GIS 資料說明｜Data Provenance

3D 小島採用藝術化場景座標；GIS 地圖則使用**國土測繪中心 2025 年行政區資料的第三方簡化轉製版本**，呈現真實的行政區位置，並提供本站收錄景點數及近似密度比較。詳細來源見 [GIS 來源紀錄](data/gis/provenance.json)。

> 地圖只用於文化探索與本站資料比較；不能替代官方觀光統計、法定界址或導航。

## 本機執行｜Local Development

使用本機 HTTP server 開啟靜態網站（直接雙擊 HTML 的 `file://` 模式可能無法讀取 JSON）。

```bash
git clone https://github.com/violet720/xibei-stories-.git
cd xibei-stories-
python3 -m http.server 8000
```

瀏覽 `http://localhost:8000/`，或進入 `/vue-explore.html`、`/gis-map.html`。

### 自動化測試｜Testing

本專案使用 Node.js 22 執行 Smoke Tests，並使用 Playwright 檢查瀏覽器畫面：

```bash
npm install
npm run test:smoke
npx playwright install chromium
npm run test:visual
```

GitHub Actions 也包含文化 JSON 的 SHA-256 基線檢查、GIS GeoJSON 驗證與部分安全檢查。**測試成功不代表全面無漏洞，也不保證每次 Pages 部署都已完成**。

## 專案優化｜Development Roadmap

以下是**下一階段計畫，不是已完成的功能**。優化優先考慮資料可信度、使用者是否能順利操作，以及功能能否長期維護。

| 優先級 | 待解決問題 | 具體優化工作 | 完成時如何驗證 |
| --- | --- | --- | --- |
| **P0｜資料可靠性** | 景點資料仍不完整，部分來源、座標及活動資訊尚待查核 | 補齊資料來源與查證狀態、逐筆核對座標、強化 JSON 關聯與資料完整性檢查 | 能追溯更新來源；資料驗證和頁面連結測試通過 |
| **P0｜功能與操作穩定** | 3D／2D 導覽和手機操作仍需要系統性檢查 | 測試手機、鍵盤、載入失敗與不同瀏覽器；修正操作阻礙 | 關鍵操作流程通過瀏覽器與實際裝置測試 |
| **P1｜轉盤系統抽樣** | 已加入 R 離線抽樣模擬，但網頁仍僅提供放回／不放回兩種模式 | 根據 R 模擬設計網頁的系統抽樣模式、樣本數、隨機起點及結果說明 | 使用 `k = N/n` 檢查間隔，確認數量、不重複與排序偏差；再比較 R 模擬和 JS 實作 |
| **P1｜GIS 精度與景點定位** | 行政區邊界為簡化版，面積屬估算；景點座標未完整查證 | 與官方 SHP 對照、查核景點經緯度、加入可驗證的地理定位 | 地理來源與限制有紀錄，地圖定位與資料來源一致 |
| **P1｜資安維護** | PHP 適用性盤點已建立，但不是漏洞掃描；前端和第三方依賴仍有風險 | 維護 PHP 攻擊事件適用性評估，持續 CodeQL、SHA-256、依賴檢查，補強 DOM XSS 與 CDN 風險盤點 | CI 檢查可重現；每項警示有處置與驗證紀錄 |
| **P2｜效能與可用性** | 3D 載入效能、故事入口與跨區探索仍有優化空間 | 量測載入時間，改善資源載入、導覽及無障礙操作 | 比較改善前後的載入表現與操作任務成功率 |
| **P2｜持續改進內容** | 目前尚無正式使用者回饋資料 | 蒐集地方資訊查找與閱讀體驗的回饋，持續擴充地方故事 | 將回饋轉成具體問題，記錄修正與後續驗證結果 |

## 文件索引｜Documentation

| 文件 | 內容 |
| --- | --- |
| [專案案例分析](docs/project-case-study.md) | 問題辨識、需求整理、系統設計與驗證限制 |
| [離散數學與抽樣公式](docs/math-and-sampling.md) | 集合、放回／不放回抽樣、系統抽樣與程式對照 |
| [系統設計與技術決策](docs/system-design.md) | 功能、架構、資料關聯、轉盤與 GIS 統計邏輯 |
| [地方內容維護](docs/content-guide.md) | 資料來源、故事敘事與內容更新原則 |
| [GIS 資料處理](docs/gis-boundary-pipeline.md) | 官方資料來源、GeoJSON 與 Python 轉檔 |
| [GIS 開發記錄](docs/gis-integration.md) | GIS 導入階段、驗證條件和限制 |
| [資安與測試維護](docs/security.md) | CodeQL、CI、SHA-256、攻擊面與待辦 |
| [README 歷史封存](docs/readme-archive-2026-12.md) | 重整前的詳細紀錄；部分狀態可能過期 |



## 開發方式｜Development Approach

本專案由個人持續維護，地方內容、需求與介面設計由開發者主導；程式實作結合自學與 AI 協作，並透過 Git 版本控制、測試與實際操作逐步修正。原始碼公開供查閱，不代表所有程式皆由開發者獨立從零撰寫。

## 生活小島｜場景試作

預設依 Asia/Taipei 時區自動切換光影：06:00–15:59 白天、16:00–17:59 夕陽、18:00–05:59 夜晚（固定時段，非天文日落）。右側台灣時間按鈕可恢復自動模式，太陽／夕陽／月亮按鈕可手動覆寫。部分民宅、麻豆商家、老街窗戶及廟宇燈籠會在夜間發光；老街新增道路標線。

溪北糖業鐵道意象：一節車頭與兩節車廂沿全島示意環線循環行駛，於三座微縮月台各停靠三秒。右側列車按鈕可開啟或取消跟隨鏡頭，夜晚車頭燈與車窗會發光。右側可切換白天、夕陽與夜晚，路燈隨模式改變；減少動態效果偏好開啟時列車保持靜止。軌道為藝術化場景，非實際路線或班次。保留原有探索、故事、收藏、轉盤及 GIS；建築細節與手機效能仍待改善。

---

**台南，不只有舊城。**

<sub>本網站為個人製作的地方文化探索專案，非政府官方平台；資料與功能依目前版本持續更新中。</sub>

**Author Ying-Siou-Hong**
