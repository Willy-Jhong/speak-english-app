# Verified 2026-12-01 (oEmbed 200, embeddable) clips for communication lessons 1-20; first clip per stage = main video. id|length|channel|title|focus
import json, re, os
RAW = """
1|ftxmZUEwF-Q|2:52|English Together|Small talk on an airplane (meeting new people)|主影片：飛機上跟陌生人開啟對話。注意怎麼開場、怎麼接話：Where are you headed? / What do you do?
1|KysPzRkN9uw|2:01|ABC Education|Small talk (Ep. 10)|澳洲口音：聊天開場和自然結束對話的說法。
1|vGvDCmuDKKE|3:27|Movieclips|Lost in Translation - Bob and Charlotte Meet|電影片段：飯店酒吧裡兩個陌生人第一次聊天，聽 What are you doing here?
1|JexO-N39Nzg|2:25|Movieclips|Notting Hill - What Do You Do?|英國電影片段：晚餐時問 What do you do? 的尷尬又好笑的回答。
1|4zXys7i8Zrc|8:52|Learn English with Bob the Canadian|Small talk to use at work, with friends and strangers|加拿大口音：在工作、朋友、陌生人之間怎麼寒暄。
2|bqTTG8yRjYo|4:43|SBS On Demand|Let's learn English in a coffee shop|主影片：澳洲咖啡店真實點餐。注意 Can I get…? / for here or to go? / What size?
2|9nq9ocivltk|1:53|English Together|How to order coffee in English|完整點咖啡對話，跟著店員和客人一句一句說。
2|SSk0B0dVq4g|2:29|Movieclips|Role Models - A Venti Coffee|電影片段：吐槽咖啡杯大小名稱的爆笑場景。聽 size 相關說法。
2|-tyLUDONB1g|1:15|Friends|Joey uses free coffee to pick up women|影集片段：Central Perk 咖啡店裡的點餐與搭話。
2|AnwhDNQWM_8|3:19|Speak English with Lingbird|How to order coffee like a local|進階一點的點咖啡說法：oat milk、extra shot。
3|EQoEl9COazY|3:06|English Together|At the restaurant (ordering food)|主影片：從帶位、點餐到結帳的完整對話。注意 Are you ready to order? / I'll have… / Could we get the check?
3|uUMPULuwdLI|7:32|Learn English with Bob the Canadian|How to order food at a restaurant|加拿大口音：Bob 在真的餐廳示範點餐。
3|bgfdqVmVjfk|4:49|Easy English|At the restaurant conversation|餐廳對話：聽服務生問的問題，想想你會怎麼回答。
3|plWM8QWgfho|4:33|JoBlo Movie Clips|When Harry Met Sally - I'll have what she's having|電影名場面：Sally 超挑剔的點餐方式，聽 on the side 怎麼用。
3|vvz8SPg6CEw|3:44|TBS|Friends - Joey tries to hide his new job as a waiter|影集片段：Joey 當服務生，聽點餐與服務用語。
4|R_UboWQlxZo|6:28|English Speaking Course|How much is it? Talking about price|主影片：問價錢、問折扣、決定買不買的實用對話。注意 How much is this? / Do you have a discount?
4|xEtBnHqbGU4|1:31|Ellii (formerly ESL Library)|Going shopping (everyday dialogue)|短對話：店員問 Can I help you? 時怎麼回答。
4|2ib3_TBZGkU|7:08|Learn English with Bob the Canadian|Let's learn English at the shopping mall|加拿大口音：在購物中心學商店與購物用語。
4|HyQPUuGVXwM|2:35|STARZPLAY|Pretty Woman - Big Mistake, Huge!|電影名場面：被店員看不起後的經典反擊，聽 commission、Big mistake。
5|2mnL9jPVzsk|7:41|BBC Learning English|Talking about clothes shopping (Easy English Conversations 19)|主影片：英國口音聊買衣服。注意 Can I try this on? / Do you have it in a medium?
5|kdQYKdbAiFs|2:29|English Together|Shopping for clothes|服飾店對話：試穿、尺寸、顏色。
5|xowuC3keDcA|4:27|SpeakEasy Learn English Faster|Clothes shopping conversation|慢速對話，跟讀試穿和付款的句子。
5|FECPRILEdBE|2:51|Master English Channel|English conversation at a clothing store|30 句服飾店常用句，挑你會用到的記下來。
6|SHXPpsIJTb0|3:58|BBC Learning English|Asking for and giving directions (Easy English Conversations 5)|主影片：在街上問路和報路。注意 Excuse me, how do I get to…? / Go straight, turn left.
6|Lms1qBpfYIM|1:20|Ellii (formerly ESL Library)|Asking for directions (everyday dialogue)|短對話：問路完整一來一回。
6|DPYJQSA-x50|6:42|Easy English|Asking for and giving directions|更多報路說法：next to、across from、on the corner。
6|5Ikl_1f-aYQ|2:41|National Geographic|Not afraid to ask for directions (Brain Games)|真人實驗：路人怎麼報路，聽真實的說法。
6|Av-vwHXF6_U|1:48|Test-English|Giving directions (A2 listening)|英國口音聽力練習：照著指示在腦中走一遍。
7|GwIz8VhG9kQ|2:24|English Together|Taxi conversation|主影片：上計程車、說目的地、付錢。注意 Could you take me to…? / Keep the change.
7|pBCF257vq-I|3:15|Twominute English|Taking a taxi|搭計程車常見對話，聽司機問的問題。
7|0LbPfb_ZdGs|1:52|American Accent - Learn and Practice|Catch a taxi in English|美國口音：叫車和下車的說法。
7|OcoatqJqmX0|2:42|Movieclips|Taxi (2004) - Singing & Driving Scene|電影片段：瘋狂計程車司機，聽乘客和司機的對話。
7|Fxi4uYmCrPo|5:38|BBC Learning English|Talking about public transport|英國口音：搭公車、地鐵的說法和買票。
8|jy88ejZrPWw|6:10|Easy English|At the airport conversation|主影片：機場報到完整對話。注意 Can I see your passport? / Window or aisle? / Any bags to check?
8|K7aUFUwLUss|3:16|Talk Easy English|Speak English at the airport|機場全流程對話：報到、安檢、登機。
8|jiBHZ_rqHB8|8:39|Easy English|At the airport|更多機場單字：boarding pass、gate、delay。
8|wieg1g87EtA|3:51|Movieclips|The Terminal - Tom Hanks leaves the airport|電影片段：在機場海關的對話，聽官員問的問題。
8|d_tYKBoOmHM|1:20|Ross IELTS Academy|Most common airport customs questions|海關最常問的問題，先想好答案。
9|HD6645UxkDA|2:34|English Together|Checking into a hotel|主影片：飯店櫃台報到。注意 I have a reservation under… / What time is checkout?
9|wyqfYJX23lg|2:41|LinguaTV.com|Checking into a hotel|英國口音的飯店入住對話，比較跟美式說法的差別。
9|VZI6xr_7ZlY|1:37|Test-English|Checking into a hotel (A2 listening)|聽力練習：聽出房號、早餐時間。
9|kq9Q9-U0vrc|4:27|Saturday Night Live|Hotel Check In - SNL|喜劇短劇：超荒謬的飯店入住，聽櫃台常用句。
9|h_bUcNjmuSk|2:42|Movieclips|Home Alone 2 - Merry Christmas, You Filthy Animal (Plaza Hotel)|電影片段：Kevin 獨自住進紐約大飯店，跟客房服務人員的爆笑對話。
10|JgB6-RWnV9M|5:02|BBC Learning English|Talking about travel (Real Easy English)|主影片：英國街頭真人聊旅行。檢核：你聽得懂幾成？試著回答同樣的問題。
10|MyWav72LcRg|4:56|BBC Learning English|Talking about visiting places (Real Easy English)|街訪：大家去過哪裡、喜歡什麼地方。
10|vx_r_9Z7DrY|5:37|BBC Learning English|What are you doing this summer? (Real Easy English)|街訪：聊旅行計畫，練習用 I'm going to… 回答。
10|JHqs20DmNLc|1:23|Movieclips|Planes, Trains and Automobiles - I Knew I Knew You|電影片段：旅途中巧遇的尷尬對話。
11|ka-dwb-O-uE|5:13|english-at-home.com|Making an appointment (telephone English)|主影片：電話預約。注意 I'd like to book… / Is 3 o'clock OK? / Could you spell that?
11|5XeUphY1tn0|0:53|Ellii (formerly ESL Library)|Making a doctor's appointment|短對話：打電話約時間。
11|2sN4dkzk_Rc|5:16|English Together|Answering the phone and taking a message|接電話、幫忙留言的說法。
11|thqErnTLU1s|1:35|Paramount Movies|Ferris Bueller's Day Off - The Sausage King of Chicago|電影片段：假冒身分搶餐廳訂位，聽 reservation 的說法。
11|qG9oD9qxX6g|0:58|TalkEnglish|Making an appointment|很短的預約對話，適合跟讀。
12|NA9u1s5I4wM|2:45|English Together|At the clinic (going to the doctor)|主影片：看醫生。注意 What seems to be the problem? / I've had a headache for two days.
12|5jP6qM3Kakc|1:43|Learn English by Pocket Passport|Doctor's appointment|跟醫生描述症狀的短對話。
12|Cj9DKRWp-ek|7:01|EverydayEnglish|At the doctor's (conversation practice)|多段看診對話，練習回答醫生的問題。
12|Pr9ruvxA3K4|3:42|Movieclips|Patch Adams - You Treat a Person|電影片段：醫生怎麼跟病人說話。
13|ma8Yd25t1fE|4:37|EverydayEnglish|English conversation at the pharmacy|主影片：藥局買藥。注意 Do you have something for…? / How often should I take it?
13|e3usANOiRR8|4:24|Mad English TV|How to buy medicine in English|藥名和症狀的說法：cough、sore throat、allergy。
13|6aUC27t_DE4|2:00|Speak English with Lingbird|Pharmacy - asking for medication|跟藥師溝通的完整對話。
13|4DcQrU-cOuQ|6:24|Single Step English|Role play at a drug store|角色扮演：看完自己當客人再演一次。
14|qV3Hp7Ecpok|2:54|Learn English with Cambridge|Accepting or rejecting invitations|主影片：邀約、答應、婉拒。注意 Would you like to…? / I'd love to! / I'm afraid I can't.
14|mXRbIvhYq8E|1:14|British Council|How to turn down an invitation|英國口音：怎麼有禮貌地拒絕。
14|UFnQ0gxef2A|1:47|American English|Conversational English - Invitations|美國口音：朋友之間的邀約。
14|xBdDM_Ii8sU|1:01|Ellii (formerly ESL Library)|Making plans (everyday dialogue)|約時間和地點：How about Saturday?
14|TbITdAq_IQQ|5:26|Learn English Hamza Classroom|Making, accepting and declining an invitation|整理更多邀約和回覆的句型。
15|kTf0V4HyFtM|4:53|BBC Learning English|Talk about what you did last weekend (Easy English Conversations 13)|主影片：聊上週末做了什麼。注意過去式：went、saw、had、stayed。
15|lrTRNbC3BDQ|4:44|BBC Learning English|Talking about weekend plans (Real Easy English)|英國街訪：路人聊週末計畫和興趣。
15|r-lgnMTwzZM|1:11|ABC Education|What's your favourite hobby?|澳洲口音：聊興趣。
15|H1UnzdWtmqg|3:24|English Together|Talking about hobbies|朋友聊興趣的對話，學 I'm into… / I enjoy…。
15|s8YxQkCCwAc|4:49|BBC Learning English|Talking about creativity (Real Easy English)|街訪：大家喜歡做什麼手作和創作。
16|537C3rqjj7Y|2:11|English Together|A rainy day (talking about weather)|主影片：用天氣開啟閒聊。注意 It's freezing today, isn't it?
16|sMg4vj6ugSs|3:19|BBC Learning English|Describing the weather where you are (Ep. 8)|英國口音：描述天氣的實用句。
16|Yi-DOie4zc4|5:59|BBC|12 ways to make small talk (How to with John Wilson)|英國人教你閒聊技巧，輕鬆好笑。
16|vLUFOetBdcE|2:17|English Together|Small talk with neighbors|跟鄰居的日常閒聊。
16|HRjIzEmaKVs|2:39|BBC Learning English|What does 'small talk' mean?|什麼是 small talk，該聊什麼不該聊什麼。
17|O6h8qq5rBi0|5:18|BBC Learning English|Talking about the office (Real Easy English)|主影片：英國上班族聊工作。注意 I work in… / I'm in charge of…
17|CQDJKdmpxOI|5:57|British Council|How to talk about your job|介紹工作的句型和例子。
17|mKJ7bkAPRCQ|2:26|Learn English by Pocket Passport|Talking about your job|兩個人聊彼此工作的短對話。
17|1uRBxyPqkh0|1:11|Rotten Tomatoes Coming Soon|The Intern - Better Late Than Never|電影片段：70 歲實習生的面試，聽他怎麼介紹自己。
17|b2f2Kqt_KcE|2:23|Movieclips|The Devil Wears Prada - Andy's Interview|電影片段：時尚雜誌面試，聽主管問的問題。
18|bk0oury3eeU|3:19|LINC Videos - English in Vancouver|Bad service in a restaurant|主影片：在餐廳禮貌抱怨。注意 Excuse me, I'm afraid… / This isn't what I ordered.
18|hdIXrF34Bz0|2:09|Movieclips|Five Easy Pieces - Hold the Chicken|電影名場面：跟餐廳服務生爭論點餐，看怎麼「不禮貌」地抱怨。
18|SBTuKd7DZG0|1:41|Speak English with Lingbird|Hotel problem dialogue|飯店房間有問題時怎麼反映。
18|v3Bcy9IVr_Y|8:50|English Speaking Course|At the hotel - making a complaint|更多抱怨與處理的對話。
19|3MkKn7bNddI|2:28|English Together|Shopping for food at the grocery store|主影片：超市買東西。注意 Where can I find…? / Do you need a bag?
19|NG-de6quWkE|5:19|Learn English with Bob the Canadian|Let's learn English at the grocery store|加拿大口音：Bob 帶你逛真的超市。
19|GlNbzAGZC2M|5:49|Easy English|Shopping at the grocery store|超市對話：數量和價錢。
19|1QCwbh9Yk0M|2:10|ISSofBC ELL|Grocery shopping|在收銀台的對話。
19|8Eej-bFXggw|8:39|LearnAmericanEnglish|Convenience store checkout conversation|便利商店結帳的實用句。
20|yUdhPFXRFmM|11:32|Easy English|What are your plans today? (Easy English 205)|主影片：街訪真人聊計畫和喜好。檢核：暫停後先用自己的話回答同一個問題。
20|G2xWg2ckKHI|3:34|Easy Languages|Easy English 8 - What are you doing today?|英國街訪：聊今天要做什麼。
20|OlyYE6USuO0|5:34|Easy Languages|Easy English 29 - Talking about the future|街訪：聊未來計畫，練習 I'm going to / I'd like to。
20|pQZfr2p9g80|3:24|Adam & Ana Podcast|Making plans with friends|兩人約時間、給建議：Why don't we…? / How about…?
20|uOk1-hRay1Y|5:20|Podcast English Studio|Making plans with friends (A1)|慢速對話，適合跟讀。
"""
out = {}
for line in RAW.strip().split("\n"):
    sid, yt, ln, ch, title, focus = line.split("|")
    end = None
    if ln != "-":
        m, s = ln.split(":"); end = int(m)*60 + int(s)
    c = {"yt": yt, "start": 0, "title": title, "ch": ch, "focus": focus}
    if end: c["end"] = end
    out.setdefault(sid, []).append(c)
assert len(out) == 20 and all(len(v) >= 4 for v in out.values()), {k: len(v) for k, v in out.items()}
MAIN = {1:'ftxmZUEwF-Q',2:'bqTTG8yRjYo',3:'EQoEl9COazY',4:'R_UboWQlxZo',5:'2mnL9jPVzsk',6:'SHXPpsIJTb0',7:'GwIz8VhG9kQ',8:'jy88ejZrPWw',9:'HD6645UxkDA',10:'JgB6-RWnV9M',11:'ka-dwb-O-uE',12:'NA9u1s5I4wM',13:'ma8Yd25t1fE',14:'qV3Hp7Ecpok',15:'kTf0V4HyFtM',16:'537C3rqjj7Y',17:'O6h8qq5rBi0',18:'bk0oury3eeU',19:'3MkKn7bNddI',20:'yUdhPFXRFmM'}
for k, v in out.items():
    v.sort(key=lambda c: c["yt"] != MAIN[int(k)])
    assert v[0]["yt"] == MAIN[int(k)], k
json.dump(out, open(os.path.join(os.path.dirname(__file__), "..", "content", "clips.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=0)
print(sum(len(v) for v in out.values()), "clips")
