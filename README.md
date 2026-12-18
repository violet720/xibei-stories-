# 曾文溪北，沓沓仔行

> **Xibei Stories**｜探索臺南曾文溪以北的地方文化
>
> **台南，不只有舊城。**　**熱鬧是一時的，生活是一輩子的。**

[溪北生活小島](https://violet720.github.io/xibei-stories-/) · [Vue 3 資料探索](https://violet720.github.io/xibei-stories-/vue-explore.html) · [GIS 地圖](https://violet720.github.io/xibei-stories-/gis-map.html) · [濕地生態](https://violet720.github.io/xibei-stories-/wetland.html) · [永續行程規劃](https://violet720.github.io/xibei-stories-/route-planner.html) · [公共運輸](https://violet720.github.io/xibei-stories-/transit.html) · [供應鏈](https://violet720.github.io/xibei-stories-/supply-chain.html) · [資安管理](https://violet720.github.io/xibei-stories-/isms.html)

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
| 3D 生活小島 | 地方建築、廟宇、產業地景、全島五分車環線、台灣時間日夜切換，讓小島更具生活感 |
| 2D 圖文導覽與收藏 | 行政區、景點索引、故事、跨區推薦及 localStorage 收藏 |
| 隨機轉盤 | 16 區放回／不放回抽樣、抽選統計 |
| Vue 3 資料探索 | 依行政區及類別查找資料 |
| GIS 空間分析 | 16 區行政界線、景點收錄數、估算面積與密度 |
| 七股濕地生態 | 潟湖、沙洲、潮溝、泥灘、蚵棚、黑面琵鷺與示意潮位切換 |
| 行程最佳化 | 依時間預算、候選區、起點及交通情境求解往返行程 |

### 地方生活與生態｜Living Landscape

以 Three.js 建構曾文溪北 16 個行政區的互動式微縮地景，融合地方信仰、歷史建築、農漁產業、交通運輸及自然生態。

- **地方文化：** 呈現各行政區具有代表性的廟宇、聚落、產業與生活場景。
- **動態地景：** 支援台灣時間日夜切換、建築夜間照明、五分車環島行駛及跟隨鏡頭。
- **生態模擬：** 以連續高程網格呈現七股潟湖、沙洲、潮間帶及黑面琵鷺覓食行為，支援互動式潮位變化。
- **環境教育：** 結合[濕地生態專頁](https://violet720.github.io/xibei-stories-/wetland.html)，傳遞地方生態知識與保育觀念。

3D 地景與動態模擬皆為藝術化及教育性示意，非實測地形、交通路線或即時生態觀測資料。

## 技術設計｜Engineering Highlights

### 公共運輸分析｜Public Transportation

溪北地區的公共交通是否足以滿足居民的移動需求？

長期觀察下來，溪北部分地區人口分布較為分散，且面臨人口高齡化與公共運輸資源不足等問題。因此，希望透過運籌學與地理資訊分析，探討如何改善交通便利性，降低高齡者的移動障礙。

本專案參考大台南公車的幹線、支線及小黃公車服務，結合 GIS 地理資訊分析各行政區的交通服務分布，並運用圖論與廣度優先搜尋（BFS）演算法，計算站點間的最少搭乘及轉乘次數。

目前已建立[公車服務查詢及站序分析功能](https://violet720.github.io/xibei-stories-/transit.html)，TDX 資料串接仍待完成。未來將納入台鐵、候車時間、人口分布及交通資源配置分析，進一步探討區域交通可及性與公平性。

### 農漁業供應鏈｜Supply Chain Management

從麻豆文旦、後壁稻米、柳營酪農、學甲虱目魚等地方產業出發，探討農漁產品如何從生產端運送至消費市場。

運用最小成本流演算法，在有限的供給量、需求量及運輸成本下，優先滿足配送需求，再降低總運輸成本。

目前[供應鏈分析](https://violet720.github.io/xibei-stories-/supply-chain.html) 採用可調整的情境資料進行模擬，尚未取得實際業者的產銷及物流數據。詳見[模型文件](docs/supply-chain.md)。

### 地理資訊系統｜GIS

透過 Leaflet 與 GeoJSON，將地方文化資訊與行政區地理位置結合，另提供 Python 地理資料前處理工具。

使用者可以比較各行政區的文化景點收錄數量及近似密度，從空間角度認識溪北地區。

圖資保留[來源及版本紀錄](data/gis/provenance.json)，避免將藝術化的 3D 場景與實際地理位置混淆。地圖不作精確導航或法定界址依據。

### 高齡就醫與醫療資源｜Healthcare Accessibility

[就醫研究頁](https://violet720.github.io/xibei-stories-/healthcare.html) 比較16區高齡人口密度與官方2024年底診所、醫院數，並建立健保診所名冊擷取、科別篩選及外部交通導航。名冊首次下載待驗證，步行限制及最佳路徑仍待完整路網與班次資料；跨期比率僅供探索。

### 空間統計與決策支援｜Spatial Analytics

[空間統計研究頁](https://violet720.github.io/xibei-stories-/spatial.html) 使用現有 16 區 GIS 與文化收錄資料，透過 Moran's I 及排列檢定探索空間自相關。未來將結合人口與醫療交通可及性、遙測及淹水潛勢資料，研究地方公共資源配置。已加入臺南市官方人口資料：2026年3月年齡結構、11月人口與2025年12月比較，提供高齡比例、人口密度、人口變動及空間自相關分析。新增2024年底醫院、診所及醫院一般病床分布，與2026年3月人口作跨期描述性比較。實際就醫交通可及性、遙測與災害分析仍待取得資料。

### 統計與離散數學｜Statistics & Discrete Mathematics

將大學期間所學的統計與機率概念應用於景點推薦系統。

以 16 個行政區作為抽樣母體，透過 JavaScript 實作放回與不放回抽樣，並使用 R 語言建立機率模擬，作為比較理論機率與模擬抽樣分布的工具。

系統抽樣目前為離線研究項目，尚未整合至網站；R 腳本執行結果仍待確認。

### 運籌學與決策支援｜Operations Research

運用動態規劃（Dynamic Programming）與具時間窗的景點選擇模型（OPTW），在有限時間內最大化探索效益。

- **決策目標：** 景點選擇與行程最佳化；行政區模型同分時優先縮短往返時間。
- **限制條件：** 交通時間、開放時段、停留時間及時間預算；偏好作為景點效益。
- **實作成果：** [行政區路徑規劃與景點級求解原型](https://violet720.github.io/xibei-stories-/route-planner.html)，支援道路時間矩陣匯入。

目前採情境模擬與部分官方景點資料，實際道路時間仍待取得。

### 資訊安全管理｜Information Security Management

參考 ISO/IEC 27001:2022 建立輕量化[資訊安全管理系統（ISMS）](https://violet720.github.io/xibei-stories-/isms.html)，從機密性、完整性與可用性三個面向管理網站及資料風險。

- **風險管理：** 資產盤點、風險評估及控制措施。
- **資料安全：** SHA-256 完整性驗證及資料格式檢查。
- **程式安全：** CodeQL、自動化測試及版本控制。
- **延伸研究：** IPsec 網路安全、Hadoop 分散式資料處理與 Kerberos 身分驗證。

目前 IPsec 與 Hadoop 屬[實驗規劃](docs/security-lab.md)，尚未正式部署。本專案亦未取得 ISO 27001 認證。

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

## 專案心得｜Project Reflection

起初，只是想做一個網站，介紹自己從小生活的地方，以及一些身為在地人才能看見的議題，沒想到後來越做越大。從地方文化、廟宇和產業，到公共運輸、濕地生態，整理資料的過程中，也重新認識了自己的家鄉。

大學讀的是公共行政，過去習慣從政策、制度與資源分配的角度看問題。開始學習其他知識後，我也想試著把大學學過的東西用在這個專案上。例如，溪北的長輩要如何搭車就醫？交通資源是否分配得宜？這些都是我想進一步了解的問題。

開發過程中，有時候光是找資料、確認來源，比做網頁還花時間。也有不少原本以為可以做到的功能，實際做了才發現還有很多需要學習的地方。目前部分功能仍停留在模擬與研究階段，並不是每個問題都有答案。

我想，這正是所謂的**理論與實務結合**

我不是從資訊技術開始尋找問題，而是從現實問題出發，開始學習資訊技術。希望這個網站除了讓更多人認識溪北，也能讓我慢慢弄懂自己家鄉所面臨的問題。

---

**台南，不只有舊城。**

<sub>本網站為個人製作的地方文化探索專案，非政府官方平台。</sub>

**Author Ying-Siou-Hong**
