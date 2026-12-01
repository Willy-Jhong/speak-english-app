# Speak 英文口說

每天一部真人影片的英文口說學習 PWA，共 200 課。手機開啟 https://willy-jhong.github.io/speak-english-app/ 後加到主畫面即可使用。

## 內容

- `content/bNN.js`、`content/tNN.js`：課程原稿（每批 20 課）。句子裡的 `{name}`、`{fullname}` 會換成學習者自己填的英文名字。
- `tools/clips_bNN.py`：每一課的影片清單，寫入 `content/clips.json`。只收真人影片（電影、影集、街訪、真人教學），每支都要先確認畫面。
- 還沒有確認好影片的課不會出現「看影片」這一步，封面和首頁會標示「真人影片準備中」，影片加入 `content/clips.json` 後就會自動出現。
- `tools/build.py`：產生 `data/` 內的 APP 資料。改了原稿或影片清單後執行 `python3 tools/build.py`。
- `tools/icons.js`：由品牌標誌產生 `icons/` 裡的 APP 圖示。
- 影片皆為 YouTube 上公開且允許內嵌的官方或創作者上傳，只用 YouTube 播放器播放。

## 口說評分

語音辨識會把數字寫成 `7:30`、`8:00`、`$400`、`15th`、`28°`，課文寫的是 seven thirty、eight o'clock、four hundred dollars、fifteenth、twenty-eight degrees。`app.js` 的 `parse()` 會先把兩邊折成同樣的數字再比對，所以寫課文時數字一律寫成英文字。

## 發版

`app.js` 的 `APP_VER`、`index.html` 的 `?v=`、`sw.js` 的快取名稱要一起加一，再執行 `tools/build.py`。

## 測試

需要 Playwright（含 Chromium）。測試不連外，影片畫面用替代圖。

- `node tools/test/walk.js`：從第一次開啟、程度測驗、整課上完（有影片的課、沒有影片的課、檢核課各一）到複習與設定，全部走一遍，並檢查每一課的示範答案都能通過自己的關鍵字。加 `dark` 測深色，加 `sr` 用模擬的語音辨識。新增一批課之後加 `full=61-80`（換成新課號），會把這個範圍的每一課從頭到尾各上完一次，約需十幾分鐘。最新一批的第一課和檢核課每次都會整課上完，不用改測試檔。
- `node tools/test/sizes.js`：小螢幕、平板與橫向的版面檢查。
- `node tools/test/text.js`：口說比對的文字處理（縮寫與 gonna、gotta 這類口語縮讀、數字到百萬與年代、重音符號、複合字）。不需要瀏覽器。
- `node tools/test/keywords.js`：先執行 `tools/build.py`，再檢查每一個情境對話的示範答案都能通過關鍵字，而且「I do not know」這類空話不會過關。不需要瀏覽器。
- `node tools/lint.js content/b05.js content/t05.js`：新課文的校對（數量、重複的單字與片語、例句是否含有該字、口說欄位不能有數字或中文）。寫新的一批課文之前，先列出前面每一課的句型（`g.t`），句型不能和前面的課重複。
- `tools/draft/`：寫草稿時用的七個檢查，都不需要瀏覽器。`near.js <b 檔>` 列出看起來像前面單字變化形的新單字（同一個字換了空格或連字號、同字根、包含前面的片語），結果要人工判斷：同一個意思的詞性變化（succeed 和 success）或只是把學過的字拼在一起的複合詞就換掉，意思不同的慣用語可以留。`contain.js <b 檔>` 找出已經藏在前面片語裡的新單字（例如片語教過 It's on the tip of my tongue.，就不要再把 on the tip of my tongue 當新單字），以及包含前面多字單字的新片語；它會把 my、your 這類代名詞視為相同。`cand.js "w: 字; 字" "p: 片語; 片語"` 用同一套比對，在動筆之前先檢查候選的單字和片語（`EXTRA=草稿檔` 可以把還沒放進 content 的草稿一起算進去）。`free.js "標籤: 字, 字"` 看候選單字有沒有被前面的課用掉；`phfree.js "片語; 片語"` 用去掉標點的方式比對片語（lint 只認完全相同的字串）；`dups.js <b 檔> [t 檔]` 找出和其他課整句重複的例句、跟讀句和對話；`TFILE=<t 檔> node tools/draft/kwcheck.js` 直接對草稿檢查關鍵字與句型快練。

## 設計

- 版面概念是「放映節目單」：今天的影片畫面在最上面，課程流程是編號的流程表。
- 顏色：冷色紙面與墨色負責結構。橘色只用在「換你」的動作（開始、錄音、開口）。黃色只用在「要注意的語言」（關鍵字、句型空格、中文字幕）。綠色與紅色只做對錯回饋。
- 字體：Barlow Condensed（英文標題與數字）、JetBrains Mono（標籤、時間碼、課號）、Noto Sans TC 900（中文標題）。內文用手機內建字體。
- 主題色調：每個主題有一組色調（`app.js` 的 `THEME_TONE`），只用在畫面裡的「劇照」：還沒有影片的課的海報、課程縮圖、主題卡。介面本身不上色。
- 首頁由上到下：今天的課、這一課的單字卡、今日進度與本週長條、接下來的課、等級票卡、單字量與記憶強度、五項能力、依主題找課。
- 課程地圖最上面是 200 課的座位圖（一排一個等級），可以用主題篩選。
