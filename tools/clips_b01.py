# Lessons 1-20 clips. Rules: real people only (films, TV series, filmed lessons, street interviews) - no animation, slides or AI video.
# Every clip here was oEmbed-verified (embeddable) on 2026-12-01; first line per lesson = main video.
# Format: lesson|id|length|channel|title|focus[|accent[|category]]  (accent/category override the channel defaults in build.py)
import json, os
RAW = """
1|vGvDCmuDKKE|3:27|Movieclips|Lost in Translation - Bob and Charlotte Meet|電影片段：東京飯店酒吧裡，兩個陌生人第一次聊天。注意他們怎麼開場、怎麼接話，聽 What are you doing here?
1|vdtqSaJO-iM|6:07|Paramount Movies|Forrest Gump - Life is Like a Box of Chocolates|電影名場面：阿甘在公車站主動跟陌生人說話、介紹自己。聽 My name's Forrest, Forrest Gump.
1|zJMCctR8ivc|2:40|Movieclips|Wonder (2017) - Two Things About Yourself|電影片段：開學第一天，同學輪流自我介紹，說兩件關於自己的事。
1|KysPzRkN9uw|2:01|ABC Education|Small talk (Ep. 10)|澳洲口音：聊天怎麼開場、怎麼自然結束。
1|4zXys7i8Zrc|8:52|Learn English with Bob the Canadian|Small talk to use at work, with friends and strangers|加拿大口音：老師 Bob 示範在工作、朋友、陌生人之間怎麼寒暄。
2|bqTTG8yRjYo|4:43|SBS On Demand|Let's learn English in a coffee shop|澳洲咖啡店實地拍攝：從點咖啡到付錢。注意客人怎麼開口點、店員會問什麼。
2|SSk0B0dVq4g|2:29|Movieclips|Role Models - A Venti Coffee|電影片段：為了咖啡杯大小的名稱跟店員吵起來的爆笑場景。聽 large、venti 這些尺寸的說法。
2|-tyLUDONB1g|1:15|Friends|Joey uses free coffee to pick up women|影集《六人行》片段：Joey 在咖啡店用免費咖啡搭訕。聽咖啡店裡招呼客人的說法。
2|vvz8SPg6CEw|3:44|TBS|Friends - Joey tries to hide his new job as a waiter|影集《六人行》片段：Joey 偷偷在咖啡店當服務生。聽他怎麼招呼客人、幫大家點東西。
3|uUMPULuwdLI|7:32|Learn English with Bob the Canadian|How to order food at a restaurant|加拿大口音：老師 Bob 到真的餐廳示範一次。注意點餐和請店員結帳的句子。
3|TSQ770iqDgY|3:40|Movieclips|Julie & Julia - I Love to Eat|電影片段：在餐桌上聊自己最愛的事。聽 I love to eat 和談論食物的說法。
3|oAY6lKuG_qs|1:44|Easy Languages|Brits reveal their favourite food|英國街訪：路人說自己最愛吃什麼，順便記食物單字。
4|HyQPUuGVXwM|2:35|STARZPLAY|Pretty Woman - Big Mistake, Huge!|電影名場面：昨天被店員看不起，今天回來讓對方後悔。聽店員的招呼語和 Big mistake 這句經典台詞。
4|2ib3_TBZGkU|7:08|Learn English with Bob the Canadian|Let's learn English at the shopping mall|加拿大口音：老師 Bob 帶你逛購物中心，學商店和買東西的說法。
4|ArlsU2_cUbg|2:42|Movieclips|Notting Hill - Can I Have Your Autograph?|英國電影片段：書店老闆和客人的對話。聽店裡常用的禮貌說法。|UK
5|2mnL9jPVzsk|7:41|BBC Learning English|Talking about clothes shopping (Easy English Conversations 19)|英國口音：聊買衣服的習慣。注意衣服、尺寸、試穿相關的說法。
5|-rDTRuCOs9g|2:54|HBO|The Devil Wears Prada - The Cerulean Sweater|電影名場面：一件「藍色」毛衣引出的時尚課。聽顏色和衣服的單字：blue、cerulean、sweater。
6|SHXPpsIJTb0|3:58|BBC Learning English|Asking for and giving directions (Easy English Conversations 5)|英國口音：問路和報路的對話。注意問路的開場句，還有左轉、右轉、直走的說法。
6|5Ikl_1f-aYQ|2:41|National Geographic|Not afraid to ask for directions (Brain Games)|真人街頭實驗：向路人問路時會發生什麼事。聽路人實際怎麼報路。
7|pBCF257vq-I|3:15|Twominute English|Taking a taxi|真人示範搭計程車：上車、說目的地、付車資。注意司機會問的問題。|MIX
7|OcoatqJqmX0|2:42|Movieclips|Taxi (2004) - Singing & Driving Scene|電影片段：計程車司機和乘客在車上的互動，輕鬆聽語氣和節奏。
7|JHqs20DmNLc|1:23|Movieclips|Planes, Trains and Automobiles - I Knew I Knew You|電影片段：在機場認出對方就是搶走他計程車的人。聽 cab 這個字，就是口語說的計程車。
7|Fxi4uYmCrPo|5:38|BBC Learning English|Talking about public transport|英國口音：聊公車、地鐵等大眾運輸，學搭車相關單字。
8|43xsHPFMMOU|10:29|Learn English with Bob the Canadian|Let's learn English at the airport|加拿大口音：老師 Bob 帶你走一趟機場：報到、托運行李、安檢、找登機門。
8|EqFFgltjVbg|1:59|Movieclips|Argo - Confirm the Tickets|電影《亞果出任務》片段：在機場櫃台報到、確認機票，氣氛很緊張。聽地勤人員會問的問題。|MIX
8|0W6PymVdXVw|5:41|BBC Learning English|I enjoy flying but airports are stressful (Real Easy English)|英國口音：路人聊搭飛機和機場的經驗。
9|wyqfYJX23lg|2:41|LinguaTV.com|Checking into a hotel|真人演出的飯店入住對話：報上訂房姓名、辦手續、拿鑰匙。注意櫃台人員會問的問題。
9|h_bUcNjmuSk|2:42|Movieclips|Home Alone 2 - Merry Christmas, You Filthy Animal (Plaza Hotel)|電影《小鬼當家 2》片段：Kevin 一個人住進紐約大飯店，把飯店人員整得團團轉。
9|kq9Q9-U0vrc|4:27|Saturday Night Live|Hotel Check In - SNL|喜劇短劇：一場很誇張的飯店入住。聽櫃台人員的常用句。
9|VZI6xr_7ZlY|1:37|Test-English|Checking into a hotel (A2 listening)|英國口音聽力練習：櫃台人員幫客人辦入住，試著聽出房號和時間。
10|6xl8PD9gbF8|4:43|Easy Languages|Have you ever lived abroad?|英國街訪：路人聊住過哪些國家。檢核：你聽得懂幾成？暫停後用自己的話回答同一個問題。
10|MyWav72LcRg|4:56|BBC Learning English|Talking about visiting places (Real Easy English)|英國口音：聊去過和想去的地方。
10|vx_r_9Z7DrY|5:37|BBC Learning English|What are you doing this summer? (Real Easy English)|英國口音：聊夏天的旅行計畫，練習用 I'm going to… 回答。
10|RpIQnLllZx0|4:11|Easy Languages|What language do you speak?|英國街訪：路人說自己會哪些語言。
11|thqErnTLU1s|1:35|Paramount Movies|Ferris Bueller's Day Off - The Sausage King of Chicago|電影片段：冒用別人的名字搶餐廳訂位。聽訂位和報姓名的說法。
11|ka-dwb-O-uE|5:13|english-at-home.com|Making an appointment (telephone English)|英國老師教電話預約：怎麼說想約的時間、怎麼確認。
12|Pr9ruvxA3K4|3:42|Movieclips|Patch Adams - You Treat a Person|電影片段：羅賓威廉斯飾演的醫學生，談醫生該怎麼對待病人。聽 doctor、patient、treat 這些字。
14|qV3Hp7Ecpok|2:54|Learn English with Cambridge|Accepting or rejecting invitations|英國老師教邀約。注意邀請、答應、婉拒各自的說法。
14|mXRbIvhYq8E|1:14|British Council|How to turn down an invitation|英國口音：怎麼有禮貌地拒絕邀約。
14|re5veV2F7eY|1:47|Movieclips|Mean Girls - Meeting the Plastics|電影片段：新同學第一次被邀請一起吃午餐。聽邀請和回應的說法。
15|kTf0V4HyFtM|4:53|BBC Learning English|Talk about what you did last weekend (Easy English Conversations 13)|英國口音：聊上週末做了什麼。注意過去式的說法。
15|r-lgnMTwzZM|1:11|ABC Education|What's your favourite hobby?|澳洲口音：大家說自己最喜歡的興趣。
15|s8YxQkCCwAc|4:49|BBC Learning English|Talking about creativity (Real Easy English)|英國口音：聊喜歡的手作和創作活動。
16|sMg4vj6ugSs|3:19|BBC Learning English|Describing the weather where you are (Ep. 8)|英國口音：描述天氣的實用句，這是閒聊最好用的話題。
16|Yi-DOie4zc4|5:59|BBC|12 ways to make small talk (How to with John Wilson)|紀實節目片段：用輕鬆好笑的方式看大家怎麼跟人閒聊。|US|tv
16|HRjIzEmaKVs|2:39|BBC Learning English|What does 'small talk' mean?|英國口音：small talk 是什麼、通常聊些什麼。
16|_N2Q2_TtG0o|8:06|Learn English with Bob the Canadian|Weather talk|加拿大口音：老師 Bob 在戶外實際的天氣裡教天氣用語。
16|9QzSVPhLKsM|7:19|Learn English with Bob the Canadian|10 questions you must know for good conversations|加拿大口音：讓對話聊得下去的 10 個問句。
17|JexO-N39Nzg|2:25|Movieclips|Notting Hill - What Do You Do?|英國電影片段：晚餐桌上被問 What do you do? 之後又尷尬又好笑的回答。注意問工作和回答的說法。|UK
17|O6h8qq5rBi0|5:18|BBC Learning English|Talking about the office (Real Easy English)|英國口音：聊辦公室和上班的日常。
17|CQDJKdmpxOI|5:57|British Council|How to talk about your job|英國口音：介紹自己工作的句型和例子。
17|1uRBxyPqkh0|1:11|Rotten Tomatoes Coming Soon|The Intern - Better Late Than Never|電影《高年級實習生》片段：70 歲的實習生介紹自己。
17|b2f2Kqt_KcE|2:23|Movieclips|The Devil Wears Prada - Andy's Interview|電影片段：時尚雜誌的面試。聽主管怎麼問、應徵者怎麼介紹自己。|MIX
18|bk0oury3eeU|3:19|LINC Videos - English in Vancouver|Bad service in a restaurant|真人演出：在餐廳遇到服務不好，客人怎麼禮貌地反映。注意開口抱怨的第一句話。
18|hdIXrF34Bz0|2:09|Movieclips|Five Easy Pieces - Hold the Chicken|電影名場面：跟服務生爭論點餐規定。這是「不禮貌」的示範，想想換成你會怎麼說。
19|NG-de6quWkE|5:19|Learn English with Bob the Canadian|Let's learn English at the grocery store|加拿大口音：老師 Bob 帶你逛真的超市，學食物分區和買東西的說法。
19|1QCwbh9Yk0M|2:10|ISSofBC ELL|Grocery shopping|真人演出：在超市買東西和結帳的對話。
20|yUdhPFXRFmM|11:32|Easy English|What are your plans today? (Easy English 205)|英國街訪：路人聊今天的計畫。檢核：暫停後先用自己的話回答同一個問題。
20|G2xWg2ckKHI|3:34|Easy Languages|Easy English 8 - What are you doing today?|英國街訪：聊今天要做什麼。
20|OlyYE6USuO0|5:34|Easy Languages|Easy English 29 - Talking about the future|英國街訪：聊未來的計畫，練習 I'm going to… 和 I'd like to…。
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
assert all(1 <= int(k) <= 200 for k in out)
json.dump(out, open(os.path.join(os.path.dirname(__file__), "..", "content", "clips.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=0)
print(sum(len(v) for v in out.values()), "clips in", len(out), "lessons; none yet:", [k for k in range(1, 201) if str(k) not in out])
