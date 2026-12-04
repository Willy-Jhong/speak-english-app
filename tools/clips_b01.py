# Lessons 1-20 clips. Rules: real people only (films, TV series, filmed lessons, street interviews) - no animation, slides or AI video.
# Every clip here was oEmbed-verified (embeddable) on 2026-12-01; first line per lesson = main video.
# Format: lesson|id|length|channel|title|focus[|accent[|category]]  (accent/category override the channel defaults in build.py)
import json, os
RAW = """
1|vGvDCmuDKKE|3:27|Movieclips|Lost in Translation - Bob and Charlotte Meet|電影片段：東京飯店酒吧裡，兩個陌生人第一次聊天，互相問對方為什麼來東京。聽 What are you doing here?
1|vdtqSaJO-iM|6:07|Paramount Movies|Forrest Gump - Life is Like a Box of Chocolates|電影名場面：阿甘在公車站主動跟旁邊的陌生人說話。聽 My name's Forrest, Forrest Gump.
1|zJMCctR8ivc|2:40|Movieclips|Wonder (2017) - Two Things About Yourself|電影片段：老師請全班每人說兩件關於自己的事，老師先示範，再換同學輪流說。
1|KysPzRkN9uw|2:01|ABC Education|Small talk (Ep. 10)|兩位同事星期一閒聊。開場：Happy Monday.、Did you have a good weekend? 一位剛到職一星期（How're you settling in with everything? 適應得怎麼樣；It's been a steep learning curve. 要學的很多），又搬回爸媽家住，爸媽 over the moon（高興極了）。另一位兩個月前換了部門，有加薪（pay rise）。結束閒聊：Well, it was good talking to you, but I better get back to work. heaps（很多）是澳洲的口語，uni（大學）是澳洲和英國的口語，pay rise 在美國說 raise。
1|4zXys7i8Zrc|8:52|Learn English with Bob the Canadian|Small talk to use at work, with friends and strangers|老師 Bob 講 small talk（閒聊），分三種對象。陌生人（排隊、候診時）：聊天氣（Isn't it gorgeous out today?）或眼前的事（Have you been waiting here long?）。同事：運動（Did you see that game last night?）、新聞、週末（How was your weekend?、Do you have any plans for this coming weekend?）、電影、吃的（Have you been to the new restaurant downtown?）。朋友和家人可以聊得深一點：家人（How are your mom and dad doing?）、旅行（How was your trip to Paris?）、對方的興趣。語速偏快，先聽懂每一段的問句就好。
2|bqTTG8yRjYo|4:43|SBS On Demand|Let's learn English in a coffee shop|澳洲 SBS 節目：在咖啡店學英文的實地拍攝。
2|-tyLUDONB1g|1:15|Friends|Joey uses free coffee to pick up women|影集《六人行》片段：Joey 在咖啡店拿免費咖啡去搭訕。
2|vvz8SPg6CEw|3:44|TBS|Friends - Joey tries to hide his new job as a waiter|影集《六人行》片段：Joey 付不出咖啡錢，店員 Gunther 問他要不要來店裡工作。聽 If you want, you can work here.
3|uUMPULuwdLI|7:32|Learn English with Bob the Canadian|How to order food at a restaurant|老師 Bob 到四家店實際點餐，各用一種說法。披薩店：I would like to order a small pepperoni pizza.（也可以說 I'd like to order）；漢堡店：I'll have the Teen Burger.；潛艇堡店：Could I have a cold cut combo?；甜甜圈店：could I get six donuts? 店員常問 for here or to go（內用還是外帶）和 That's everything?（就這些嗎）。這幾家都是速食店和外帶店，價錢是加拿大幣。這一課是入門程度，他和店員說得快，先聽出那四句就好。
3|TSQ770iqDgY|3:40|Movieclips|Julie & Julia - I Love to Eat|電影片段：女主角不知道在國外要做什麼，身邊的人問她真正喜歡做什麼，她提到 hat making lessons 和 bridge lessons。聽 What is it that you really like to do?
3|oAY6lKuG_qs|1:44|Easy Languages|Brits reveal their favourite food|英國街訪：路人說自己最愛吃的食物。
4|HyQPUuGVXwM|2:35|STARZPLAY|Pretty Woman - Big Mistake, Huge!|電影名場面：前一天被店員趕出去，隔天她提著大包小包回來找那位店員。聽 Can I help you? 和 How much is this?
4|2ib3_TBZGkU|7:08|Learn English with Bob the Canadian|Let's learn English at the shopping mall|老師 Bob 在加拿大的購物中心邊走邊介紹：入口的地圖和 You Are Here 標示、kiosk（走道上的小攤位）、clothing store、shoe store、bookstore、food court（美食街）、electronics store、hair salon、movie theatre、jewelry store、public library、bank machine（提款機）。他說平常只說 mall，不太說 shopping mall；這是北美的說法，在英國叫 shopping centre。bank machine 是加拿大的說法，別的地方多半說 ATM 或 cash machine；圖書館的招牌有英法兩種文字，因為加拿大是雙語國家。語速偏快，聽大意就好。
4|ArlsU2_cUbg|2:42|Movieclips|Notting Hill - Can I Have Your Autograph?|英國電影片段：書店老闆發現客人把書藏起來，客氣地請他放回去或買下，接著招呼另一位客人。|UK
5|2mnL9jPVzsk|7:41|BBC Learning English|Talking about clothes shopping (Easy English Conversations 19)|四位主持人輪流演在店裡買衣服的短對話，句子很短，可以跟著說。重點句：How does this hat look?、It's a bit big.、Do you have this in a smaller size?、Do you have this in blue?、I'll take it. 東西是複數（shoes、gloves、trousers、socks）時改用 these 和 them：How do these shoes look?、Do you have them in a smaller size? 中間有兩段填空練習，暫停先自己說。trousers 是英式說法，美式說 pants。
5|-rDTRuCOs9g|2:54|HBO|The Devil Wears Prada - The Cerulean Sweater|電影名場面：時尚雜誌總編在挑衣服的會議上，談一件藍色毛衣背後的故事。
6|SHXPpsIJTb0|3:58|BBC Learning English|Asking for and giving directions (Easy English Conversations 5)|主持人說自己迷路了，請對方報路；報路的人說一句，問路的人跟著重複一句，你也可以跟著說。重點句：Where is the train station?、Go straight.、Go past the school.、Turn left.、Turn right.、It's next to the pub.、It's opposite the park. 最後有一題 Where is the cinema? 可以暫停，先自己報路。
6|5Ikl_1f-aYQ|2:41|National Geographic|Not afraid to ask for directions (Brain Games)|真人街頭實驗（國家地理 Brain Games）：向路人問路時會發生什麼事。語速偏快，聽大意就好。
7|pBCF257vq-I|3:15|Twominute English|Taking a taxi|真人演出的搭計程車對話。|MIX
7|OcoatqJqmX0|2:42|Movieclips|Taxi (2004) - Singing & Driving Scene|電影片段：計程車司機教一位警察開車，叫他別想太多、放輕鬆。聽 relax 和 clear your mind。
7|Fxi4uYmCrPo|5:38|BBC Learning English|Talking about public transport|英國口音：BBC Real Easy English 的 Neil 和 Georgie 聊每天怎麼上班。Georgie 走路到車站再搭 the Tube（倫敦地鐵），中間換一次車；Neil 住得離車站比較遠，要先搭公車。兩人覺得地鐵班次多、很方便，但尖峰時間很擠（crowded、packed）；公車常因為修路而誤點。其中一位還說搭過從布拉格到莫斯科的火車，坐了大約三天。最後複習 reliable、unreliable、frequent、delayed。
8|43xsHPFMMOU|10:29|Learn English with Bob the Canadian|Let's learn English at the airport|老師 Bob 在多倫多皮爾森機場第三航廈教機場的用字：terminal（航廈）、parking garage（停車場，他提到英國叫 car park）、drop off 和 pick up（送機和接機）、arrivals 和 departures（入境和出境）、看板上的 on time、boarding、delayed、canceled、board（登機）和 deplane（下飛機）、ticket、boarding pass、ID、check in、check your bags（託運行李）、baggage claim（行李提領處）、carry-on（隨身行李）、personal item、go through security（過安檢）、gate（登機門）。他說 disembark 是比較舊的說法，其實 disembark 現在還是很常用，尤其在英國，deplane 主要是北美的說法；line up（排隊）在英國說 queue。片中有三段贊助商（線上家教平台）的廣告，可以略過。語速偏快，聽大意就好。
8|0W6PymVdXVw|5:41|BBC Learning English|I enjoy flying but airports are stressful (Real Easy English)|Becca 和 Neil 聊機場。先照順序講搭飛機的流程：check in（報到，現在多半在網路上辦）、拿 boarding pass（登機證）、go through security（過安檢）、在 boarding gate（登機門）等。再聊各自的經驗：Neil 在愛爾蘭沒趕上從 Cork 到 Dublin 的火車，結果 missed a flight（沒趕上班機）；Becca 有一次差點沒趕上，是最後一個登機的。Neil 喜歡機場但不喜歡搭飛機，Becca 剛好相反。最後複習 check in、check-in desk、boarding pass、go through security、boarding gate、catch a flight、miss a flight。這一課是入門程度，片中的句子比課文長，先聽懂流程的這幾個字就好。
9|wyqfYJX23lg|2:41|LinguaTV.com|Checking into a hotel|真人演出的飯店入住對話。場景是紐約的飯店。語速偏快，聽大意就好。這支只有自動產生的英文字幕，以聽為主。
9|kq9Q9-U0vrc|4:27|Saturday Night Live|Hotel Check In - SNL|美國喜劇短劇（SNL）：男人到飯店辦入住，櫃台人員一直推銷飯店設施。聽 May I have the last name on the reservation, please?|US
9|VZI6xr_7ZlY|1:37|Test-English|Checking into a hotel (A2 listening)|英國口音聽力練習：飯店入住的對話。
10|6xl8PD9gbF8|4:43|Easy Languages|Have you ever lived abroad?|多倫多街訪：問路人有沒有在國外住過。檢核：暫停後用自己的話回答同一個問題。|CA
10|MyWav72LcRg|4:56|BBC Learning English|Talking about visiting places (Real Easy English)|英國口音：BBC Real Easy English 兩位主持人聊去過和想去的地方。
10|vx_r_9Z7DrY|5:37|BBC Learning English|What are you doing this summer? (Real Easy English)|英國口音：BBC Real Easy English 兩位主持人聊這個夏天的計畫。
10|RpIQnLllZx0|4:11|Easy Languages|What language do you speak?|多倫多 Kensington Market 街訪：路人說自己會說哪些語言。|CA
11|ka-dwb-O-uE|5:13|english-at-home.com|Making an appointment (telephone English)|英國老師教用電話預約的英文。
12|Pr9ruvxA3K4|3:42|Movieclips|Patch Adams - You Treat a Person|電影片段：醫學生被控無照行醫，在醫學委員會面前說明他認為醫生該怎麼對待病人。
14|qV3Hp7Ecpok|2:54|Learn English with Cambridge|Accepting or rejecting invitations|接受和拒絕邀約：老師 George 用他和朋友 Max 的短劇示範。婉拒可以說 I'd love to, but I'm hanging out with Mack that day. 後面加 Thanks for inviting me though. 更客氣。答應可以說 Sounds good. 再問 Whereabouts?（在哪裡）和 What time? 臨時不能去就說 Sorry, I don't think I can make it. Something's come up.（臨時有事）。注意：他把 I'm hanging out… 這種句子叫做 future continuous，這個名稱講錯了。它是現在進行式（be + 動詞-ing），用來說已經約好的計畫。
14|mXRbIvhYq8E|1:14|British Council|How to turn down an invitation|英國口音：怎麼有禮貌地拒絕邀約。
15|kTf0V4HyFtM|4:53|BBC Learning English|Talk about what you did last weekend (Easy English Conversations 13)|四位主持人互相問上週末做了什麼，全部用過去式。重點句：What did you do at the weekend?、I went hiking.、What else did you do?、I made a cake.、How was your weekend?、It was great. 注意動詞的過去式：go 變 went、eat 變 ate、make 變 made、have 變 had，read 的過去式拼法一樣。後半有複習題（What did Tim do at the weekend? He went hiking.）。at the weekend 是英式說法，美式說 on the weekend。
15|r-lgnMTwzZM|1:11|ABC Education|What's your favourite hobby?|澳洲街訪：路人說自己最喜歡的興趣：fishing、going to the gym、seeing friends、reading、playing tennis、gardening，也說了原因（Cuz it's really relaxing.）。有幾位受訪者的母語不是英文，句子不一定合文法，例如 Listening music 少了 to（應該是 listening to music）。聽懂意思就好，不要照著說。
15|s8YxQkCCwAc|4:49|BBC Learning English|Talking about creativity (Real Easy English)|英國口音：BBC Real Easy English 兩位主持人聊創作和手作。
16|sMg4vj6ugSs|3:19|BBC Learning English|Describing the weather where you are (Ep. 8)|主持人輪流問對方在哪裡、在做什麼、天氣怎麼樣，句子很短。重點句：Where are you?、What are you doing?、How's the weather? 回答：It's hot and sunny.、It's raining.、It's snowing.、It's windy and cold.、It's cloudy and cold. 後半看圖回答 How's the weather in this picture? 可以暫停先自己說。
16|Yi-DOie4zc4|5:59|BBC|12 ways to make small talk (How to with John Wilson)|紐約紀實節目：主持人邊拍街頭邊旁白，用好笑的方式介紹怎麼閒聊，例如聊天氣、聊寵物。|US|tv
16|HRjIzEmaKVs|2:39|BBC Learning English|What does 'small talk' mean?|英國口音：BBC 節目解釋 small talk 是什麼意思。
16|_N2Q2_TtG0o|8:06|Learn English with Bob the Canadian|Weather talk|老師 Bob 在戶外教天氣的說法，每一種都用過去、現在、未來各說一次（Yesterday it was sunny. Today it is sunny. Tomorrow it is going to be sunny.）。氣溫由熱到冷：hot、warm、cool、cold、freezing。雨由小到大：spitting（只飄幾滴）、drizzling（毛毛雨）、raining、pouring（傾盆大雨）。雲：cloudy、overcast（陰天）、partly cloudy。雪：drifting snow（被風吹成堆的雪）、packing snow（可以捏成雪球的濕雪，加拿大的說法）。風：breeze（微風）、windy。霧：foggy、The fog rolled in.、as thick as pea soup（霧很濃）、Visibility is low.（能見度低）。強風一般說 a strong wind，片中說的 a hard wind 比較少見。
16|9QzSVPhLKsM|7:19|Learn English with Bob the Canadian|10 questions you must know for good conversations|老師 Bob 教 10 個讓對話接得下去的問句：Would you do it again?（對方做了刺激的事）、What happened next? 或 What did you do next?、How are you feeling today?（對方之前生病或運動後）、How was the weather?、When did you get back?（對方剛旅行回來）、Was it worth it?（對方花錢買了票）、What made you decide to…?、Who did you go with?、Have things settled down now?（對方說最近很忙；settle down 是恢復正常）、Do you have any regrets?（對方做了大決定）。每個問句他都說了什麼時候用，可以暫停跟著說。語速偏快。
17|O6h8qq5rBi0|5:18|BBC Learning English|Talking about the office (Real Easy English)|英國口音：BBC Real Easy English 兩位主持人聊辦公室和上班。
17|CQDJKdmpxOI|5:57|British Council|How to talk about your job|英國口音：British Council 教怎麼介紹自己的工作。
17|1uRBxyPqkh0|1:11|Rotten Tomatoes Coming Soon|The Intern - Better Late Than Never|電影片段：年輕的老闆幫 70 歲的實習生設定 Facebook 個人檔案、拍大頭照。聽 better late than never。
17|b2f2Kqt_KcE|2:23|Movieclips|The Devil Wears Prada - Andy's Interview|電影片段：剛畢業的應徵者到時尚雜誌面試，主管問她為什麼來，她說明自己的經歷。|MIX
18|bk0oury3eeU|3:19|LINC Videos - English in Vancouver|Bad service in a restaurant|真人演出：Mario 和 Sonya 午休只有半小時，餐廳卻上菜慢、少東少西。聽客人怎麼客氣地要東西：Could we get some water as well, please?、Could I get some crackers for my soup, please?、Could I get a fork? 說有沒有用 some 和 any：It needs some salt.、There isn't any. 最後 Mario 忍不住抱怨 this cheese omelette doesn't have any cheese in it at all，再說 Could you just bring the bill, please! 他最後的口氣不太客氣，學前面 Could I get…, please? 的說法就好。
18|hdIXrF34Bz0|2:09|Movieclips|Five Easy Pieces - Hold the Chicken|電影名場面：客人想換配菜，服務生說不能換，兩人來回爭論。這是「不禮貌」的示範，想想換成你會怎麼說。聽 I'd like a plain omelette.
19|NG-de6quWkE|5:19|Learn English with Bob the Canadian|Let's learn English at the grocery store|老師 Bob 帶你逛他家附近的超市，一區一區介紹：produce section（蔬果區）、deli section（熟食區，賣切片的火腿和肉）、bakery section（麵包區）、dairy section（乳製品區）、frozen food section（冷凍食品區），中間一排一排的走道叫 aisles。他也教 shopping cart（購物車）和 I need to go grocery shopping.（我要去買菜）。注意：他說英文不太說 supermarket、都說 grocery store，這是北美的情形；在英國 supermarket 是最平常的說法，購物車叫 trolley。
19|1QCwbh9Yk0M|2:10|ISSofBC ELL|Grocery shopping|真人演出：在超市買東西的對話。
20|yUdhPFXRFmM|11:32|Easy English|What are your plans today? (Easy English 205)|英國街訪：問路人今天有什麼計畫。檢核：暫停後先用自己的話回答同一個問題。語速偏快，聽大意就好。
20|G2xWg2ckKHI|3:34|Easy Languages|Easy English 8 - What are you doing today?|英國街訪：問路人今天要做什麼。
"""
import glob
for _f in sorted(glob.glob(os.path.join(os.path.dirname(__file__), "clips_raw_*.txt"))):
    RAW += "\n" + open(_f, encoding="utf-8").read().strip()
out, seen = {}, set()
for line in [l for l in RAW.strip().split("\n") if l.strip()]:
    p = line.split("|"); assert 6 <= len(p) <= 8, line
    sid, yt, ln, ch, title, focus = p[:6]
    assert len(yt) == 11 and yt not in seen, yt; seen.add(yt)
    m, s = ln.split(":")
    c = {"yt": yt, "start": 0, "title": title, "ch": ch, "focus": focus, "end": int(m)*60 + int(s)}
    if len(p) > 6 and p[6]: c["acc"] = p[6]
    if len(p) > 7 and p[7]: c["cat"] = p[7]
    out.setdefault(sid, []).append(c)
# 主影片（每課第一支）優先放短的實際對話，長的教學片放後面
FIRST = {"169": "qFCYXyb_g_Y", "150": "203Kt_jWTUI", "175": "IrVHB0Hp3F0", "190": "WAL7Pz1i1jU", "182": "rrOnk0JnXW4", "156": "wIRuMJj_igE", "187": "FYk5imAPfjc", "195": "LRAptNtN9-A", "174": "sT7worIj678", "152": "XkUhA-mu9XM", "173": "L7xcpUYJgOQ", "196": "S2hkexeu3_8", "160": "IDj1OBG5Tpw", "189": "qf1ZI-O_9tU", "158": "Ia3CPhVkUtg", "155": "l1WJsGNqoeo", "178": "dOeiPoa3gvM", "183": "DphjhudlZis", "146": "L_F_ZpqQxII", "131": "G0-ajylrdBw", "148": "Yf1XtES5bXc", "157": "x5Hgf6YdCL4", "194": "sFp5LPJ69EI", "162": "kmxoPFPvveQ", "147": "9KGKlp3J-N4", "140": "uh-9Rl05qpg", "200": "mn9q8pwJxsI", "188": "jtYKsHa2Rb4", "73": "TtJM83Fe8ro", "25": "fuJhCMFxd7Y", "38": "zowJ5g211aQ", "47": "1CpwScTb6mo", "78": "JZjuW6Fjjzg", "82": "4lXILr3h9JU", "87": "Br9qNQceP-8", "91": "hO98Bjn87KM", "96": "whFWjVz_KPI", "109": "xHdc6MLfZ78", "2": "pob_xbfh5cM", "7": "Fxi4uYmCrPo", "28": "eKbdUv4nj_8", "100": "u5AHBqh2Ujs", "62": "HHLfkHkUc14", "68": "_5x_h23rXWE", "79": "BFJsSnEEGrI", "89": "5otanR_Jg2M", "35": "eK5Tsornvng", "84": "w-0FSBudtd0", "31": "E8FM5igDBDI", "54": "qWMhzm1Ruf4", "67": "nWv3u3mu7Sw", "99": "PrBmifzYfNg", "136": "9jZHw7Wf0v0", "179": "saTZ6TRS_HE", "144": "jTkYnT22G84", "184": "hdKYl8Tg_FQ", "198": "ce8u2OFrrXM", "199": "LhIpEV5Y7fM", "42": "vFToTZHlS_A", "191": "udWXxCOGgs8", "138": "uyF6ZwtLonM", "167": "3d1qGYaNF5k", "168": "7lbhEp_EPLA", "193": "8WiOa1qj8UA", "8": "0W6PymVdXVw", "17": "b2f2Kqt_KcE", "20": "G2xWg2ckKHI", "55": "AsR-WnELodI", "60": "6L-zHNdy288",
         "94": "3FP-RbqWB_s", "95": "5xiYuZJU4n4", "108": "_I0N-w7QEHc"}
for _k, _y in FIRST.items():
    if _k in out: out[_k].sort(key=lambda c: c["yt"] != _y)
assert all(1 <= int(k) <= 200 for k in out)
json.dump(out, open(os.path.join(os.path.dirname(__file__), "..", "content", "clips.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=0)
print(sum(len(v) for v in out.values()), "clips in", len(out), "lessons; none yet:", [k for k in range(1, 201) if str(k) not in out])
