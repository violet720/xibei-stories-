# 隔離安全實驗規劃（尚未執行）
## IPsec
兩台自有隔離 Linux VM，strongSwan IKEv2/ESP，使用本機產生的測試憑證。驗收：雙方認證成功、安全關聯存在、測試流量通過 ESP、錯誤憑證拒絕、終止隧道後依政策阻擋測試流量。不得使用正式 API 憑證，不對外開放。參考 https://docs.strongswan.org/docs/latest/howtos/ipsecProtocol.html
## Hadoop
以公開交通站序快照建立隔離 HDFS/MapReduce 實驗。第一階段比對批次統計與原 JS 統計；第二階段驗證 Kerberos 身分驗證、HDFS 權限拒絕、加密與備份復原。複製不是備份；單機不能證明多節點容錯。未建置叢集、未執行驗收，Ranger、YARN 資源管理列為後續選項。參考 https://github.com/apache/hadoop/blob/trunk/SECURITY.md
## 整合
外部公開 API 使用 HTTPS；隔離資料處理環境可研究 IPsec。經來源驗證及最小化處理的公開 JSON 才進入網站。ISMS 管理實驗風險、變更和證據。Hadoop 與 IPsec 都不是目前正式網站的必要依賴。
