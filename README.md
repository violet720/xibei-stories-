# 曾文溪北，沓沓仔行

> **Xibei Stories**｜探索臺南曾文溪以北的地方文化
>
> **台南，不只有舊城。**　**熱鬧是一時的，生活是一輩子的。**

[溪北3D島](https://violet720.github.io/xibei-stories-/) · [空間統計](https://violet720.github.io/xibei-stories-/spatial.html) · [高齡就醫](https://violet720.github.io/xibei-stories-/healthcare.html)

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

## 專案開發目的

**溪北邊緣化**成為北台南人長年流傳的專有名詞，亦是不可漠視的區域議題。

希望從地方文化資訊分散出發，整合行政區、信仰、產業及自然生態，並進一步探討人口高齡化、醫療與交通資源配置等地方問題。

目前收錄 **16 區、46 筆探索項目、13 篇故事、24 筆跨區文化關聯**。

## 核心功能與研究

| 模組 | 功能與研究方法 |
| --- | --- |
| [地方文化小島](https://violet720.github.io/xibei-stories-/) | 3D／2D 導覽、日夜切換、五分車、收藏、隨機抽樣 |
| [資料探索](https://violet720.github.io/xibei-stories-/vue-explore.html) | Vue 3 行政區與類別篩選 |
| [GIS 地圖](https://violet720.github.io/xibei-stories-/gis-map.html) | 行政界線、文化資料分布與密度 |
| [空間統計](https://violet720.github.io/xibei-stories-/spatial.html) | 官方人口、人口高齡化、密度、人口變動、Moran's I、LISA 與排列檢定 |
| [高齡就醫](https://violet720.github.io/xibei-stories-/healthcare.html) | 醫療資源密度、健保診所名冊、科別篩選與外部導航 |
| [公共運輸](https://violet720.github.io/xibei-stories-/transit.html) | 公車服務分布、BFS 最少搭乘與轉乘 |
| [濕地生態](https://violet720.github.io/xibei-stories-/wetland.html) | 七股潟湖、潮位與黑面琵鷺棲地模擬 |
| [行程規劃](https://violet720.github.io/xibei-stories-/route-planner.html) | 動態規劃、時間預算與景點時間窗 |
| [農漁業供應鏈](https://violet720.github.io/xibei-stories-/supply-chain.html) | 最小成本流與配送情境模擬 |
| [資訊安全管理](https://violet720.github.io/xibei-stories-/isms.html) | ISO 27001 參考架構、風險評估、SHA-256、CodeQL |

## 高齡人口與就醫可及性

溪北的長輩要如何抵達適合自己的醫療院所？交通與醫療資源是否分配得宜？

- **人口需求：** 2026 年 3 月高齡人口與 11 月人口統計。
- **醫療供給：** 2024 年底醫院、診所及病床統計；健保署名冊已於 2026/12/18 成功擷取 337 筆符合條件的溪北診所資料。
- **就醫交通：** 依科別及行政區查找診所，提供步行、開車、計程車與公共運輸的外部路線查詢。

目前跨期醫療供需比率僅供探索。LISA 已實作；2SFCA 求解函式已建立，診所定位、KDE 實際結果、完整交通成本及步行限制最佳化仍待驗證或取得資料；TDX 認證仍待解決。

## 技術與資料

HTML／CSS／JavaScript、Three.js、Vue 3、Leaflet、GeoJSON、Python／GeoPandas、R、GitHub Actions、Playwright、CodeQL。

採 GitHub Pages 靜態部署、JSON 資料及 localStorage，無自建後端或伺服器資料庫。3D 地景、潮位及供應鏈為示意或模擬；行程規劃仍缺實際道路時間。IPsec、Hadoop 與 Kerberos 為實驗規劃，未取得 ISO 27001 認證。

## 醫療資料更新

使用 `bash scripts/update-healthcare.sh` 自動擷取及驗證健保診所名冊，GitHub Actions 同步執行。選填 `HEALTHCARE_POINTS_CSV` 可匯入經查核的 WGS84 座標（醫事機構代碼、地址、經緯度、來源網址），檢查行政界線並輸出 GeoJSON。新增國土測繪中心醫療地標 API 自動查詢、名稱與地址精確比對及 2 km 高斯 KDE（1 km 網格）。實際匹配率與執行結果待驗證，未匹配不產生座標。

## 本機執行

```bash
git clone https://github.com/violet720/xibei-stories-.git
cd xibei-stories-
python3 -m http.server 8000
```

開啟 `http://localhost:8000/`。測試：`npm install`、`npm run test:smoke`、`npx playwright install chromium`、`npm run test:visual`。

## 文件與開發方式

[系統設計](docs/system-design.md) · [專案案例](docs/project-case-study.md) · [GIS 來源](data/gis/provenance.json) · [GIS 處理](docs/gis-boundary-pipeline.md) · [抽樣](docs/math-and-sampling.md) · [供應鏈模型](docs/supply-chain.md) · [資安](docs/security.md) · [內容維護](docs/content-guide.md) · [歷史 README](docs/readme-archive-2026-12.md) · [測試與部署](https://github.com/violet720/xibei-stories-/actions)

個人主導地方內容、需求及介面設計，透過自學與 AI 協作實作，並以版本控制、測試及實際操作逐步修正。

## 專案心得｜Project Reflection

起初，只是想做一個網站，介紹自己從小生活的地方，以及一些身為在地人才能看見的議題，沒想到後來越做越大。從地方文化、廟宇和產業，到公共運輸、濕地生態，整理資料的過程中，也重新認識了自己的家鄉。

大學讀的是公共行政，過去習慣從政策、制度與資源分配的角度看問題。開始學習其他知識後，我也想試著把大學學過的東西用在這個專案上。例如，溪北的長輩要如何搭車就醫？交通資源是否分配得宜？這些都是我想進一步了解的問題。

開發過程中，有時候光是找資料、確認來源，比做網頁還花時間。也有不少原本以為可以做到的功能，實際做了才發現還有很多需要學習的地方。目前部分功能仍停留在模擬與研究階段，並不是每個問題都有答案。

我想，這正是所謂的**理論與實務結合**。

我不是從資訊技術開始尋找問題，而是從現實問題出發，開始學習資訊技術。希望這個網站除了讓更多人認識溪北，也能讓我慢慢弄懂自己家鄉所面臨的問題。

---

**台南，不只有舊城。**

<sub>本網站為個人製作的地方文化探索專案，非政府官方平台。</sub>

**Author Ying-Siou Hong**
