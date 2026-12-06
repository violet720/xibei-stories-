# 曾文溪北，沓沓仔行

**台南，不只有舊城。**

原專案名稱：溪北散策｜Xibei Stories（保留作為開發歷程紀錄）。

《曾文溪北，沓沓仔行》是一個以台南溪北為主題的互動式 3D 地方文化探索網站。場景以藝術化的微縮島嶼呈現，並提供 11 個行政區、15 處候選景點的索引，介紹地方文化與故事。

## 部署

本專案是純靜態網站。將整個資料夾部署到 GitHub Pages、Netlify 或其他靜態網站託管服務即可。不需要 npm build 或後端。

- **GitHub Pages**：將 `index.html`、`README.md`、`.nojekyll` 放在儲存庫的 `main` 分支根目錄，然後在 **Settings → Pages → Build and deployment → Deploy from a branch → main → /(root) → Save** 啟用。
- **Netlify Drop**：將包含 `index.html` 的整個專案資料夾拖入 https://app.netlify.com/drop。

## 技術與注意事項

- Three.js r128 (透過 CDN 載入)
- 原生 HTML / CSS / JavaScript
- Google Fonts (網路載入)
- 使用 WebGL 瀏覽器，須有網路才能載入外部套件
- 3D 地形及景點位置為藝術示意，**不是精確比例或導航地圖**
- 候選景點與故事資料仍處於策展草稿階段；造訪前應以官方來源確認開放狀況

## 專案名稱

「曾文溪北，沓沓仔行」為正式中文名稱；GitHub 儲存庫路徑暫沿用 `xibei-stories-`，避免影響已上線網址。網站內容與地景仍為開發中策展草稿。

## 版本

V1.0｜鮮彩小島版，2026-12-06。