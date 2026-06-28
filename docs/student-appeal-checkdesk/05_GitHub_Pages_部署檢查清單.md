# GitHub Pages 部署檢查清單

## 一、目的

本文件用於 student-appeal-checkdesk 發布前檢查。此工具是純前端靜態網站，可使用 GitHub Pages 從 repository root 發布。

## 二、官方文件重點

依 GitHub Pages 官方文件：

- GitHub Pages 可發布 repository 內的靜態檔案。
- 發布來源可選指定 branch 的 `/` root 或 `/docs` folder。
- 不需要自訂建置流程時，可使用 `Deploy from a branch`。
- GitHub Pages 不支援 PHP、Ruby、Python 等 server-side language。
- 若不需要 Jekyll 處理，可在發布來源根目錄放置 `.nojekyll`。

參考：

- <https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site>
- <https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site>

## 三、部署前技術檢查

- [ ] `index.html` 可直接用瀏覽器開啟。
- [ ] `styles.css` 以相對路徑載入。
- [ ] `src/main.js` 以相對路徑載入。
- [ ] `src/data/*.js` 以相對路徑載入。
- [ ] 未使用 `type="module"`，避免 `file://` 直接開啟時遇到 module CORS 限制。
- [ ] 未使用後端、API、資料庫或建置工具。
- [ ] 未使用 localStorage、sessionStorage、cookie。
- [ ] 未使用檔案上傳。
- [ ] 未使用自動寄送。
- [ ] 未使用決定書產生器。
- [ ] 手機寬度下無水平溢出。
- [ ] 40日防呆與不得誤植高中職30日救濟教示仍明確顯示。
- [ ] 特教加嚴檢核仍有獨立區塊。
- [ ] 性平與霸凌分流仍提示不進一般學生申訴主流程。

## 四、Git 檢查

- [ ] 工作區乾淨：`git status -sb`
- [ ] 目前分支已合併回預計發布分支。
- [ ] 最新 commit 已包含前端檔案、文件與 `.nojekyll`。
- [ ] remote 已設定為正確 GitHub repository。
- [ ] push 前再次確認不含 secret、token、email、金鑰或個案資料。

## 五、GitHub Pages 建議設定

建議設定：

```text
Build and deployment: Deploy from a branch
Branch: main
Folder: / (root)
```

若使用其他 branch 或 `/docs` folder，需同步調整發布說明與檔案位置。

## 六、目前狀態

- `.nojekyll`：已準備
- GitHub remote：尚未設定
- push：尚未執行
- GitHub Pages：尚未啟用
- deploy：尚未執行

## 七、需要使用者提供或確認

執行 remote / push / Pages 啟用前，需確認：

1. GitHub repository URL 或 `owner/repo`。
2. 是否要建立新 repository，或使用既有 repository。
3. Pages 發布來源是否採 `main` branch `/` root。
4. 是否允許推送目前分支或合併後推送 `main`。

