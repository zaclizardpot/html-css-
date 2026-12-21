# HTML × CSS 複習室

開啟 index.html 即可離線閱讀筆記、練習與複習錯題。使用 GitHub Pages 時，將本目錄內的檔案放在儲存庫根目錄，發布來源選 main 的 / (root)。

## 修改與測試

使用 Node.js 22 或更新版本，在此目錄執行以下指令，無需安裝套件。

~~~sh
node build-edube.cjs
node test-edube.cjs
~~~

- edube-template.html 包含介面、樣式與練習邏輯。
- edube-source.json、module*.txt 為 HTML 課程資料，css*.txt 為 CSS 課程資料。
- .cjs 檔負責組合資料、建置及測試。
- index.html、HTML-bank.json、CSS-bank.json、CSS自我檢測.md 會在建置時更新。請修改來源後重新建置。
- HTML自我檢測.md 是 HTML 單元檢查紀錄。

內容參考 OpenEDG Edube 課程，HTML Module 1 含課程原題。公開分享前請確認轉載權限。
