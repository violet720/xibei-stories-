# 曾文溪北，沓沓仔行

> **Xibei Stories**｜探索臺南曾文溪以北的地方文化
>
> **台南，不只有舊城。**　**熱鬧是一時的，生活是一輩子的。**

[溪北生活小島](https://violet720.github.io/xibei-stories-/) · [Vue 3 資料探索](https://violet720.github.io/xibei-stories-/vue-explore.html) · [GIS 地圖](https://violet720.github.io/xibei-stories-/gis-map.html) · [濕地生態](https://violet720.github.io/xibei-stories-/wetland.html) · [永續行程規劃](https://violet720.github.io/xibei-stories-/route-planner.html)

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

## 開發背景與目的｜Problem Statement

**溪北邊緣化**成為北台南人長年流傳的專有名詞，亦是不可漠視的區域議題。

從公共行政對地方發展與區域行銷的觀察出發，我希望透過資訊管理的資料組織與系統設計，讓曾文溪以北的地方文化、產業、信仰及自然生態更容易被認識。

本專案處理四項問題：

- **地方資訊分散：** 整合行政區、景點、故事及跨區文化關聯。
- **探索門檻：** 以 3D／2D 導覽、轉盤及收藏降低查找成本。
- **文化與環境教育：** 以地方故事及濕地互動呈現文化保存與生態保育議題。
- **有限時間下的探索決策：** 結合 GIS 與運籌模型，試作可計算的行程規劃工具。

目前收錄 **16 個行政區、46 筆探索項目、13 篇獨立故事、24 筆跨區文化關聯**。收錄數是本站資料規模，並非官方資源統計或已證實的地方發展成效。

## 核心功能｜Features

| 功能 | 說明 |
| --- | --- |
| 3D 生活小島 | 地方建築、廟宇、產業地景、全島五分車環線、台灣時間日夜切換 |
| 2D 圖文導覽與收藏 | 行政區、景點索引、故事、跨區推薦及 localStorage 收藏 |
| 隨機轉盤 | 16 區放回／不放回抽樣、抽選統計 |
| Vue 3 資料探索 | 依行政區及類別查找資料 |
| GIS 空間分析 | 16 區行政界線、景點收錄數、估算面積與密度 |
| 七股濕地生態 | 潟湖、沙洲、潮溝、泥灘、蚵棚、黑面琵鷺與示意潮位切換 |
| 行程最佳化 | 依時間預算、候選區、起點及交通情境求解往返行程 |

### 地方生活與生態｜Living Landscape

下營、鹽水、新營、後壁、柳營、白河、東山、學甲、北門、將軍、官田、麻豆、西港、六甲、佳里及七股，共 16 區。

新增西港慶安宮與紅色西港大橋、六甲赤山龍湖巖與林鳳營車站、佳里蕭壠文化園區與金唐殿，以及七股的鹽業、潟湖與候鳥地景。

小島以台灣時區固定時段自動切換白天（06:00–15:59）、夕陽（16:00–17:59）及夜晚（18:00–05:59），並保留手動切換。五分車沿示意環線行駛、停靠三座月台，支援跟隨鏡頭；減少動態效果模式下保持靜止。

七股場景以連續高程網格呈現潟湖盆地、沙洲、潮口及潮間帶。透過示意潮位觀察泥灘露出或淹沒，黑面琵鷺依模擬水深選擇淺水覓食點。[濕地生態專頁](wetland.html) 宣導保持距離、不餵食、不追逐、不干擾鳥群。模型、鳥群數量與潮位皆為教育示意，不提供即時鳥況或潮汐預報。

## 技術設計｜Engineering Highlights

### 公共運輸運籌｜Transit Accessibility

新增大台南公車官方幹線服務走廊及部分小黃公車服務區域（4 條幹線、21 條小黃公車路線），可依16區篩選，不需匯入資料。來源、查核日期及限制見 `data/transit-corridors.json`。此資料僅作服務區域概覽，不當作實際站序、班次或交通可及性指標。完整站序仍須取得 TDX 資料。

[溪北公共運輸分析](transit.html) 為主要交通研究方向。匯入 TDX 大台南公車站序，以既有 16 區 GIS 進行點落區統計，計算站牌 UID 與路線 UID 數量，並透過廣度優先搜尋求最少搭乘次數（同站牌 UID 轉乘）。官方資料來源已登錄；尚未取得 API 快照，不提供假造統計。`scripts/fetch-transit.py` 可在本機以環境變數 TDX_CLIENT_ID、TDX_CLIENT_SECRET 下載，再匯入網頁；不將憑證提交 GitHub。台鐵、班次、步行、人口加權與設施選址尚待實作。站牌數不等於可及性或公平性。

### 農漁業供應鏈｜Supply Chain Management

[溪北農漁業供應鏈](supply-chain.html) 沿用文化目錄的麻豆文旦、後壁稻米、柳營酪農、學甲虱目魚、將軍漁獲、白河蓮子及七股牡蠣候選資料，保留原來源及未知欄位。新增單一產品的運輸問題教學模型：以最小成本流先最大化配送量，再最小化總成本，受供給與需求限制，呈現配送量、剩餘供給及未滿足需求。情境數字均為假設，不宣稱已取得真實供應鏈或物流成本；非 VRP 或冷鏈求解。詳見[模型文件](docs/supply-chain.md)。

### GIS｜地理資訊與資料治理

- 以 Leaflet 與 GeoJSON 呈現行政區界線、本站收錄數及近似面積密度。
- 使用國土測繪中心 2025 年行政區資料的第三方簡化轉製版本；16 區沿用同一來源版本。
- Python／GeoPandas 提供官方 SHP 轉換流程；目前部署的圖資並非直接由該 Python 流程產生。
- 3D 藝術化座標與 GIS 經緯度分離，保留[圖資來源及版本紀錄](data/gis/provenance.json)。

地圖不作法定界址、精確導航或官方文化資源排名；濕地保護區邊界尚未取得經驗證圖層。

### 統計與離散數學｜Sampling

以 16 個行政區作為離散樣本空間。JavaScript 先決定抽樣結果，再將結果映射至轉盤動畫；R 用於離線機率模擬。

| 抽樣方法 | 理論機率 | 實作 |
| --- | --- | --- |
| 放回抽樣 | P(i) = 1/16 = 6.25% | 網頁 |
| 不放回抽樣 | 剩餘 r 區時 P(i) = 1/r | 網頁 |
| 系統抽樣 | 16 區選 4 區，k = 16/4 = 4；指定區納入樣本機率 25% | R 離線模擬，尚未整合網頁 |

系統抽樣的納入機率不同於單次抽中的機率。R 腳本尚未納入 CI，執行結果待確認。

### 運籌學｜Operations Research

景點級資料治理：[route-catalog.json](data/route-catalog.json) 由 46 筆文化目錄建立，保留原始來源連結、座標狀態、開放時間窗、停留估計及通行查證欄位。未知值為 null，不把行政區中心當景點。頁面提供資料準備度與逐筆缺口。新增具時間窗的定向越野求解函數（最多八站、允許等待、最大化偏好效益），已加入測試；首批六站已收錄官方旅遊網公告時段及地圖標記，其中五站可進行試點矩陣匯入求解，八角樓須先確認而排除。停留時間由使用者調整，預設值是策展情境假設。道路矩陣尚未實際取得，行政區模擬仍明確標為示範。

[行程規劃原型](route-planner.html) 使用 JavaScript 子集合動態規劃（Subset Dynamic Programming），在時間限制下優先最大化拜訪區數，同分時最小化往返總時間。

- **輸入：** 最多 8 個候選行政區、起點、可用時間、交通速度情境。
- **成本：** 行政區外框中心的球面直線距離 × 1.4 ÷ 假設速度，加上每區 35 分鐘停留時間。
- **限制：** 起點必須包含於候選集合，行程返回起點，總時間不得超過預算。
- **輸出：** 可行拜訪順序、估算時間、探索區數與未選區域。

此模型為有明確假設的最佳化原型，不使用實測道路時間、景點開放時段或生態干擾成本，也尚未實作保護區法規限制及多目標最佳化。保育宣導獨立呈現，不代表求解結果已符合實際保育規範。

### 資安與品質｜Security & Quality

[ISMS 資訊安全管理中心](isms.html) 參考 ISO/IEC 27001:2022，新增資產清冊、風險登錄與互動矩陣、選定 Annex A 控制對照及管理政策。非認證或完整符合性聲明。現有 SHA-256、CodeQL、Git 與 CI 為技術控制基礎；IPsec/IKEv2 與 Hadoop/HDFS/Kerberos 為[隔離實驗規劃](docs/security-lab.md)，尚未部署或驗收。

GitHub Actions 執行 Node.js Smoke Tests、Playwright 視覺測試、GIS 結構驗證、文化 JSON 的 SHA-256 完整性基線及 PHP 檔案盤點；另有 CodeQL 檢查。本站無 PHP 後端。雜湊與自動化測試不能取代內容查證、完整安全稽核或實際裝置測試。

## 系統架構｜Architecture

靜態網站部署於 GitHub Pages，無自建後端 API、帳號系統或伺服器端資料庫。

| 模組 | 技術 |
| --- | --- |
| 主站、3D 場景 | HTML、CSS、JavaScript、Three.js r128、WebGL |
| 資料探索 | Vue 3 |
| 空間資料 | Leaflet、GeoJSON、Python／GeoPandas |
| 抽樣與最佳化 | JavaScript、R（離線） |
| 資料管理與品質 | JSON、localStorage、SHA-256、Node.js、Playwright、GitHub Actions、CodeQL |

```text
index.html                     3D／2D 主站
vue-explore.html               資料探索
gis-map.html                   GIS 地圖
wetland.html                   濕地生態教育
route-planner.html             行程最佳化介面
src/route-optimizer.js          子集合動態規劃
src/route-planner.js            GIS 成本與行程介面
data/                          行政區、景點、故事與關聯
data/gis/                      GeoJSON 與來源紀錄
scripts/                       Python、R、資料與品質驗證
tests/                         自動化測試
stories/                       地方故事
docs/                          設計及維護文件
```

## 本機執行｜Local Development

```bash
git clone https://github.com/violet720/xibei-stories-.git
cd xibei-stories-
python3 -m http.server 8000
```

瀏覽 `http://localhost:8000/`。使用 HTTP server 而非直接開啟 HTML，以確保 JSON 正常讀取。

```bash
npm install
npm run test:smoke
npx playwright install chromium
npm run test:visual
node scripts/validate-gis.mjs data/gis/district-boundaries.geojson
Rscript scripts/analyze-roulette.R 12000
```

R 須另行安裝。[GitHub Actions](https://github.com/violet720/xibei-stories-/actions) 提供實際測試及部署紀錄。

## 後續優化｜Roadmap

- 查核新增景點的詳細來源、地址、開放資訊及跨區關聯。
- 提升 3D 模型辨識度、鐵道避碰、濕地渲染及手機操作效能。
- 取得可驗證的濕地保護區 GIS 圖層及道路時間資料，建立可追溯的行程限制。
- 驗證 R 模擬、探索系統抽樣網頁化及多目標最佳化。
- 蒐集使用者回饋，評估資訊查找與生態教育成效。

## 文件索引｜Documentation

[專案案例分析](docs/project-case-study.md) · [離散數學與抽樣](docs/math-and-sampling.md) · [系統設計](docs/system-design.md) · [內容維護](docs/content-guide.md) · [GIS 資料處理](docs/gis-boundary-pipeline.md) · [GIS 開發記錄](docs/gis-integration.md) · [資安與測試](docs/security.md) · [歷史 README](docs/readme-archive-2026-12.md)

部分歷史設計文件仍保留早期 12 區版本，現行規模以根目錄 README 與 JSON 資料為準。

## 開發方式｜Development Approach

本專案由個人持續維護，地方內容、需求與介面設計由開發者主導；程式實作結合自學與 AI 協作，透過 Git 版本控制、測試與實際操作逐步修正。

---

**台南，不只有舊城。**

<sub>本網站為個人製作的地方文化探索專案，非政府官方平台。</sub>

**Author Ying-Siou-Hong**
