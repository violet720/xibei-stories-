# GIS 邊界資料轉換與地圖展示

目前已發布 **12 區 GeoJSON 與 Leaflet GIS 地圖試作**，來源為 2025 年國土測繪中心界線的第三方簡化轉製版，**不是直接下載官方 ZIP**；Python 原始 SHP 轉檔流程已建置但尚未實際用官方 ZIP 執行。

## 官方來源

- 內政部國土測繪中心：鄉鎮市區界線（TWD97 經緯度，EPSG:3824）
- 資料集：https://data.gov.tw/dataset/7441
- 官方下載頁：https://maps.nlsc.gov.tw/pro/download.jsp
- 官方下載頁顯示 2025-11-18 更新的「最新鄉鎮市區界線(TWD97經緯度EPSG:3824)(SHP檔)」。
- 授權：政府資料開放授權條款第1版，實際使用應再查核下載時的資訊。

## 目前已匯入圖資（官方來源的第三方衍生版本）

- 地圖檔：[`data/gis/district-boundaries.geojson`](../data/gis/district-boundaries.geojson)；12 區、GeoJSON Polygon。
- 出處：[`plotdb/pdmaptw`](https://github.com/plotdb/pdmaptw) 的 `src/topojson/county/臺南市.topo.json` 與 `src/topojson/town.meta.json`。
- 衍生來源版本：`c2c91b305f8692972c674e45d8fe38c3c1768ac8`，原始官方界線 `TOWN_MOI_1140318`（2025-03-18）。
- 資料原本已經過轉換、簡化與 TopoJSON 座標量化；本次只解碼 TopoJSON、選出 12 區並映射行政區 ID。**並非執行以下 Python 腳本所產生。**
- 來源／授權／限制紀錄：[`data/gis/provenance.json`](../data/gis/provenance.json)。
- 初步檢核：12 個區域名稱和 ID、官方行政區代碼、座標範圍及封閉多邊形；還需要與官方最新 SHP 比較幾何精度，不可用於法定界址與精密測量。

## 官方原始資料 Python 轉檔（後續再現與對照）



1. 由官方下載「鄉鎮市區界線(TWD97經緯度).zip」，保留原始 ZIP。
2. 安裝 Python 3.10+ 與 GeoPandas：
   `python3 -m pip install -r requirements-gis.txt`
3. 執行：
   `python3 scripts/prepare-gis-boundaries.py /path/to/鄉鎮市區界線.zip`
4. 腳本檢查原始 CRS 必須為 EPSG:3824，只篩選臺南市 12 區，轉換至 EPSG:4326。
5. 執行：`node scripts/validate-gis.mjs data/gis/district-boundaries.geojson`
6. 開啟 `gis-map.html`（須透過 HTTP server），檢視行政區範圍是否合理。比較既有第三方衍生界線與官方原始界線，確認可接受差異後再決定是否替換正式版本。
7. 在 `provenance.json` 補上官方下載日、資料發布日期，確認授權和檔案 SHA-256。

## GIS 地圖試作

地圖頁面：[gis-map.html](../gis-map.html)，使用 Leaflet + OpenStreetMap 底圖；
**目前已存在並可載入 12 區 GeoJSON；**若將來資料遺失或讀取失敗，則明確顯示錯誤，不會以假造多邊形替代。

GIS 與既有 Three.js 3D 島嶼、Vue 資料面板彼此獨立。尚未導入景點定位、空間統計或研究結果。

## 技術風險

- 原始 TWD97 與 WGS84 雖位置接近，不可僅更改 CRS 標籤代替座標轉換。
- 外部 CDN 與底圖服務有可用性及供應鏈風險，後續評估資源自管、CSP／SRI 與服務使用政策。
- GeoJSON 格式有效不代表地理位置正確；必須記錄來源並進行人工/軟體比對。
