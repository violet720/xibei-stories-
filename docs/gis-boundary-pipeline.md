# GIS 邊界資料轉換與地圖展示

目前已建立 **Python 轉檔腳本與獨立 GIS 地圖頁**，尚未取得官方 ZIP 並發布正式行政區界線。

## 官方來源

- 內政部國土測繪中心：鄉鎮市區界線（TWD97 經緯度，EPSG:3824）
- 資料集：https://data.gov.tw/dataset/7441
- 官方下載頁：https://maps.nlsc.gov.tw/pro/download.jsp
- 官方下載頁顯示 2025-11-18 更新的「最新鄉鎮市區界線(TWD97經緯度EPSG:3824)(SHP檔)」。
- 授權：政府資料開放授權條款第1版，實際使用應再查核下載時的資訊。

## 準備步驟

1. 由官方下載「鄉鎮市區界線(TWD97經緯度).zip」，保留原始 ZIP。
2. 安裝 Python 3.10+ 與 GeoPandas：
   `python3 -m pip install -r requirements-gis.txt`
3. 執行：
   `python3 scripts/prepare-gis-boundaries.py /path/to/鄉鎮市區界線.zip`
4. 腳本檢查原始 CRS 必須為 EPSG:3824，只篩選臺南市 12 區，轉換至 EPSG:4326。
5. 執行：`node scripts/validate-gis.mjs data/gis/district-boundaries.geojson`
6. 開啟 `gis-map.html`（須透過 HTTP server），檢視行政區範圍是否合理。對照原始界線後，才提交資料及 `provenance.json`。
7. 在 `provenance.json` 補上官方下載日、資料發布日期，確認授權和檔案 SHA-256。

## GIS 地圖試作

地圖頁面：[gis-map.html](../gis-map.html)，使用 Leaflet + OpenStreetMap 底圖；
**當 `data/gis/district-boundaries.geojson` 尚不存在時，會顯示未導入訊息，而非偽造行政區多邊形。**

GIS 與既有 Three.js 3D 島嶼、Vue 資料面板彼此獨立。尚未導入景點定位、空間統計或研究結果。

## 技術風險

- 原始 TWD97 與 WGS84 雖位置接近，不可僅更改 CRS 標籤代替座標轉換。
- 外部 CDN 與底圖服務有可用性及供應鏈風險，後續評估資源自管、CSP／SRI 與服務使用政策。
- GeoJSON 格式有效不代表地理位置正確；必須記錄來源並進行人工/軟體比對。
