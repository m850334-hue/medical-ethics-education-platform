# 醫倫微課程交接文件

唯一使用者入口：

https://m850334-hue.github.io/medical-ethics-education-platform/

委員服務網址是後端／技術服務，不是第二個使用者入口。

完整維護說明請參閱工作區的 `FINAL-HANDOFF.md`；正式維護時也應同步更新本文件與委員服務專案的交接文件。

程式專案：

- 主平台：`m850334-hue/medical-ethics-education-platform`
- 委員服務：`m850334-hue/medical-ethics-learning-test`

GitHub 的舊提交是版本歷史，不代表仍在線上；Cloudflare 的舊部署是回復用紀錄，不是第二個入口。正式判斷只看兩個專案的 `main` 與 Cloudflare Production。

筆電交接資料夾固定命名為 `醫倫微課程_維護交接`，完整結構與各檔案用途請看工作區的 `FINAL-HANDOFF.md`。

AI 接手本專案時，查找順序是：先讀本文件，再讀 `assets/platform-analytics.js`，最後依需求查看各 `quiz-*.html`。統計問題要回到委員服務專案的 D1 與 `src/api.mjs` 查證，不可只看畫面猜測。
