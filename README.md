# 學生申訴流程法規查核輔助系統

Student Appeal Procedure Checkdesk

## 專案定位

本專案是提供國民小學承辦人使用的學生申訴流程查核工具。

本系統不儲存個案資料、不送出資料、不取代學生申訴評議委員會判斷、不判斷申訴有無理由。它只協助承辦人檢核分流、期限、文件、申評會組成、特教加嚴、迴避、調查、評議、送達、救濟教示與歸檔。

## 目前版本

- 前端版本：v0.1 靜態 MVP
- 技術型態：純 HTML / CSS / JavaScript
- 可直接開啟：`index.html`
- 不需要後端、資料庫、建置工具或外部套件

## 使用方式

1. 直接用瀏覽器開啟 `index.html`，或使用 GitHub Pages 公開網址。
2. 在「程序入口檢核」先完成第一層管轄分流。
3. 通過管轄分流後，再完成第二層一般學生申訴受理要件。
4. 受理要件完成後，依「期限紅線」「流程卡」逐項檢核。
5. 需要 NotebookLM 協作時，複製頁面提供的 Prompt，貼到 NotebookLM 使用。

## 資料安全限制

本工具刻意不實作下列功能：

- 不使用 localStorage
- 不使用 sessionStorage
- 不使用 cookie
- 不接 API
- 不上傳檔案
- 不做登入
- 不做 Google Sheets
- 不做 Apps Script
- 不做自動寄送
- 不做決定書產生器
- 不儲存或比對身分證字號、姓名或其他個案資料

## 法源狀態

法源狀態依 NotebookLM 查核批次 A、B 標示：

- `verified`：已依原文查核
- `warning`：已核但高風險，需顯示防呆提醒
- `needs_check`：待補查核

不得由程式或模型自行將 `needs_check` 改為 `verified`。

## 主要檔案

```text
index.html
styles.css
src/main.js
src/data/laws.js
src/data/screeningQuestions.js
src/data/flowSteps.js
src/data/deadlines.js
src/data/notebookPrompts.js
src/data/riskRules.js
src/data/referenceLists.js
```

規格文件位於：

```text
docs/student-appeal-checkdesk/
```

## GitHub Pages

本專案已用 GitHub Pages 以 repository root 發布純靜態檔案：

- Repository: `smallcannon-arch/student-appeal-flowdesk`
- Pages: `https://smallcannon-arch.github.io/student-appeal-flowdesk/`
- Source: `frontend/v0.1-static-checkdesk` branch `/` root

若後續改用 `main` 發布，需先合併分支並重新設定 Pages source。

本 repository 已包含 `.nojekyll`，用於停用 GitHub Pages 預設 Jekyll 處理。
