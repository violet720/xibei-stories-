# GIS Integration｜第一階段：空間資料準備

**狀態（2026-12-12）：已匯入 12 區官方圖資衍生版 GeoJSON 並建置 Leaflet GIS 地圖；仍未完成官方原始 SHP 比對、景點定位或空間分析。**

## Goal

保留既有 Three.js 文化意象小島。GIS 模式另行建置，採用可查核的真實地理座標與行政區界線，不將 `scenePosition` 視為經緯度。

## Existing Data

- `data/districts.json`：12 個行政區的 `id`、`name` 及 3D `scenePosition`。視覺位置不是 GIS 座標。
- `data/attractions.json`：景點已定義 `geoCoordinates.lat/lng`；目前應將 `null` 視為未核實，不自行推測座標。
- GIS 界線資料已獨立置於 `data/gis/district-boundaries.geojson`，由第三方基於國土測繪中心 2025 年圖資簡化轉製，詳見 `data/gis/provenance.json`。

## Candidate Official Source

- 內政部國土測繪中心「鄉鎮市區界線（TWD97經緯度）」：https://data.gov.tw/dataset/7441
- 官方資料開放說明：https://www.nlsc.gov.tw/cp.aspx?n=16738
- 授權：政府資料開放授權條款－第 1 版（請在下載當下再次確認實際版本及必要標示）。
- 原始資料可能是 SHP/GML，需先查核發布日期、屬性欄位與 CRS，必要時轉為 GeoJSON（WGS84 經緯度，RFC 7946）。不可把 TWD97 經緯度直接標成 EPSG:4326 而省略座標基準轉換。

## Acceptance Criteria

1. 來源與版本可追溯，寫明提供機關、下載日期、資料發布日期、來源 URL、授權及座標參考系統。
2. 行政區界線僅篩選本專案 12 區；經核對名稱與識別欄位後，才映射到現有 `district.id`。
3. GeoJSON 應有 `FeatureCollection`、12 個 `Polygon/MultiPolygon` Feature、有效經緯度、封閉座標環；不得混入純 3D `scenePosition`。
4. 執行 `node scripts/validate-gis.mjs data/gis/district-boundaries.geojson` 驗證；缺少圖資時應明確報錯，不視為已完成 GIS。
5. 景點經緯度只填入有可信來源的數值，未查核的保留 `null`，並留存來源。
6. 完成後才評估 Leaflet／MapLibre 地圖展示與空間統計；導入前不宣稱現有網站已具備 GIS 分析能力。

## Development Order

- [x] 確認現有 `scenePosition` 與景點欄位的用途
- [x] 確定官方候選來源及驗證規格
- [x] 建立獨立 GeoJSON 驗證腳本
- [x] 取得具有官方圖資版本紀錄的第三方衍生 TopoJSON，整理為 12 區 GeoJSON 並保留溯源資訊
- [ ] 取得官方原始 SHP，透過 Python 流程轉換並與目前簡化版本比對
- [ ] 經 GIS 軟體或來源比對抽查邊界與名稱
- [ ] 加入景點座標及來源追蹤
- [x] Leaflet GIS 地圖 MVP，與 Three.js 3D 模式並存（非精密測量用途）
