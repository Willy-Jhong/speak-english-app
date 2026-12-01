# Speak 英文口說

每天一部真人影片的英文口說學習 PWA，共 200 課。手機開啟 https://willy-jhong.github.io/speak-english-app/ 後加到主畫面即可使用。

## 內容

- `content/bNN.js`、`content/tNN.js`：課程原稿（每批 20 課）。句子裡的 `{name}`、`{fullname}` 會換成學習者自己填的英文名字。
- `tools/clips_bNN.py`：每一課的影片清單，寫入 `content/clips.json`。只收真人影片（電影、影集、街訪、真人教學），每支都要先確認畫面。
- `tools/build.py`：產生 `data/` 內的 APP 資料。改了原稿或影片清單後執行 `python3 tools/build.py`。
- `tools/icons.js`：由品牌標誌產生 `icons/` 裡的 APP 圖示。
- 影片皆為 YouTube 上公開且允許內嵌的官方或創作者上傳，只用 YouTube 播放器播放。

## 發版

`app.js` 的 `APP_VER`、`index.html` 的 `?v=`、`sw.js` 的快取名稱要一起加一，再執行 `tools/build.py`。

## 測試

需要 Playwright（含 Chromium）。測試不連外，影片畫面用替代圖。

- `node tools/test/walk.js`：從第一次開啟、程度測驗、整課上完到複習與設定，全部走一遍。加 `dark` 測深色，加 `sr` 用模擬的語音辨識。
- `node tools/test/sizes.js`：小螢幕、平板與橫向的版面檢查。

## 設計

- 版面概念是「放映節目單」：今天的影片畫面在最上面，課程流程是編號的流程表。
- 顏色：冷色紙面與墨色負責結構。橘色只用在「換你」的動作（開始、錄音、開口）。黃色只用在「要注意的語言」（關鍵字、句型空格、中文字幕）。綠色與紅色只做對錯回饋。
- 字體：Barlow Condensed（英文標題與數字）、JetBrains Mono（標籤、時間碼、課號）、Noto Sans TC 900（中文標題）。內文用手機內建字體。
