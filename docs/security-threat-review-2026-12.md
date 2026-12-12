# Threat Review｜PHP2Shell 與 Xibei Stories 資安維護（2026-12-12）

## External advisory / trigger

2026 年 10 月 21 日 PHP 專案釋出安全更新，修補 PHP2Shell 相關的遠端程式執行漏洞 **CVE-2026-109618**、**CVE-2026-109619**。多個資安機構後續通報已有實際利用案例；攻擊嘗試、漏洞利用成功案例與「全球大規模入侵成功」是不同概念，不能混為一談。

### Verified dated references (news / advisories)

- **2026-10-21｜PHP 官方安全公告**：「Critical remote code execution vulnerabilities, update now」，公告修補版本 PHP 8.5.12／8.4.27／8.3.36／8.2.35：https://www.php.net/
- **2026-10-22｜日本 IPA 官方警示**：「PHPの脆弱性対策について」：https://www.ipa.go.jp/security/security-alert/2026/alert20261022.html
- **2026-10-26｜加拿大網路安全中心通報**：CISA 已把 CVE-2026-109618／109619 列入 Known Exploited Vulnerabilities：https://www.cyber.gc.ca/en/alerts-advisories/al26-026-critical-vulnerabilities-impacting-php-cve-2026-109618-and-cve-2026-109619
- **2026-11-19 更新｜Palo Alto Networks Unit 42 威脅分析**：PHP2Shell 漏洞及實際利用通報：https://unit42.paloaltonetworks.com/cve-2026-109618-cve-2026-109619/

**Evidence interpretation:** 以上資料分別是安全公告、政府警示和威脅研究，不是 Xibei Stories 遭入侵的證據。請依來源發布／更新日期區分首次揭露、列入已知遭利用漏洞清單與後續研究。

## Applicability / 影響範圍

| Review | Current project | Assessment |
| --- | --- | --- |
| PHP runtime / PHP-CGI / PHP-FPM | 專案部署在 GitHub Pages，正式網站由 HTML / CSS / JavaScript / Three.js 構成 | **無直接 PHP 執行環境**；不能宣稱受這兩項 PHP 漏洞直接影響 |
| Server-side PHP API / database | 尚未建置 | 無對應 PHP 伺服器攻擊面 |
| Client-side JavaScript / dynamic DOM | 3D 主頁、資料探索與故事頁會載入動態內容 | 應持續檢視 DOM XSS、資料輸出處理 |
| Third-party scripts / CDN | Three.js 使用外部 CDN；獨立 Vue 3 試作頁也依賴外部 CDN | 應盤點 CDN、版本固定、SRI／自管資產與 CSP 相容性 |
| Development dependencies / CI | npm 開發依賴、GitHub Actions | 應持續檢視供應鏈漏洞、權限及更新週期 |
| Cultural data integrity | SHA-256 baseline、變更追蹤 | 有一致性驗證，但不能認證來源真實性或抵抗基準值同時遭竄改 |

**結論：** 本次 PHP 漏洞是推動風險導向安全維護的外部事件，**不是本專案曾遭入侵、具有 PHP 漏洞或已完成漏洞修復的證據**。

## Implemented / 已實作或可追溯

- CodeQL 靜態分析及測試檔 `js/bad-tag-filter` 警示修補：[PR #2](https://github.com/violet720/xibei-stories-/pull/2)。
- Node.js / Playwright / GitHub Actions 測試流程；結果應以每次 CI 記錄確認。
- SHA-256 資料完整性比對：[PR #6](https://github.com/violet720/xibei-stories-/pull/6)。
- `scripts/check-php-exposure.mjs`：CI 檢查 repository 中有無新加入的 PHP 程式、疑似 PHP 伺服器設定或 `composer.json`，避免在未經評估下擴大技術攻擊面。**僅為檔案與設定清單檢查，不是漏洞掃描器，無法證明平台底層沒有風險。**

## Maintenance backlog / 維護優先順序

1. **高：** 定期檢視 CodeQL、Dependabot 與已知漏洞公告；視風險更新依賴。
2. **高：** 盤點外部 JavaScript 來源；評估 SRI（適用於固定資產）、自管套件及 CSP。現有 Three.js fallback CDN 與 inline script 需要先做相容性設計。
3. **中：** 檢查將 JSON 內容寫入 DOM 的程式，補強輸出處理及惡意輸入測試。
4. **中：** 擴充瀏覽器回歸測試；評估 CI 通過後才能部署的品質閘門。
5. **中：** 設立每月安全檢視紀錄：日期、來源、是否適用、處置、驗證及 PR 連結。
6. **若未來新增 PHP 服務：** 必須重新進行資產盤點、版本安全檢查與部署防護評估；本文件結論不再直接適用。

## Status

這份文件是**威脅適用性評估與維護計畫**，不是滲透測試、第三方稽核或安全認證；尚未實作的控制不能宣稱已上線。
