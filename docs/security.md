# 安全性、測試與維護

> 本文件整理 Xibei Stories 靜態網站的既有安全措施與後續待辦；沒有宣稱系統已通過全面資安認證。

## 目前部署與攻擊面

Xibei Stories 主要透過 GitHub Pages 提供靜態 HTML／CSS／JavaScript，沒有自建 PHP 後端、帳號登入或伺服器端資料庫。主要應關注前端動態 HTML、第三方 JavaScript／CDN、瀏覽器 localStorage、依賴更新、資料品質及 GitHub Actions 權限。

## 已建立的檢查

| 類別 | 檔案／服務 | 能做到什麼 | 不能保證什麼 |
| --- | --- | --- | --- |
| CodeQL | GitHub CodeQL | 靜態分析程式碼並提示部分安全問題 | 無法找出所有漏洞 |
| Smoke test | `npm run test:smoke` | 測試來源結構、資料邏輯與關鍵功能 | 不代表所有瀏覽器情境可用 |
| 視覺測試 | `npm run test:visual` | Playwright 瀏覽器檢查 | 不等同真實使用者研究 |
| 文化資料完整性 | `scripts/hash-data.mjs`、`scripts/verify-data-integrity.mjs` | 檢查指定 JSON 是否符合已核准 SHA-256 基線 | 不保證內容真實或無惡意資料 |
| GIS 格式驗證 | `scripts/validate-gis.mjs` | 核對 GeoJSON 與行政區識別 | 不保證界址精度 |
| PHP 程式盤點 | `scripts/check-php-exposure.mjs` | 掃描追蹤檔案是否含 PHP 檔案／常見配置 | 不是 PHP 漏洞掃描器 |
| CI／部署 | `.github/workflows/visual-check.yml` | 確認測試和發布檔案的工作流程 | 單次 CI 綠燈不代表正式網址部署成功 |

### SHA-256 基線更新

資料更新時，先確認內容來源及變更理由，再更新核准的雜湊值；不能為了讓測試通過，就不經查核地接受所有新值。Git 變更紀錄與 CI 應保留可追溯性。

### PHP 安全事件的適用範圍

2026 年公開的 PHP 漏洞警示可作為**風險盤點的背景資訊**，但本站沒有 PHP 伺服器端程式，因此不能宣稱本站已遭受該攻擊，或曾修補不存在的 PHP 執行環境。既有評估紀錄參見 [2026 年安全威脅檢視](security-threat-review-2026-12.md)。

## 尚待完成

- 更全面的 DOM XSS 資料流檢查。
- 第三方 CDN 與套件安全性、版本及可用性評估。
- 規劃合宜的 CSP／SRI 措施，避免未測試配置使網站失效。
- 擴充行動裝置、無障礙、資料缺失與部署失敗情境的回歸測試。
- 定期查核官方地理圖資版本和網站連結有效性。

**聲明：** 測試與安全盤點屬於持續維護措施，不等於滲透測試、動態應用程式安全測試或完整威脅建模。

## ISMS 與安全實驗
[管理政策](isms-policy.md) · [安全實驗規劃](security-lab.md) · [公開管理中心](../isms.html)。初步風險及控制對照為教學原型，非完整 SoA；未部署 IPsec 或 Hadoop。
