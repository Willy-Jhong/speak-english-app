# Verified (oEmbed 200, embeddable) clips for stages 1-20. id|length|channel|title|focus
import json, re, os
RAW = """
1|I_tRSrPru94|2:38|BBC Learning English|How to introduce yourself (Easy English Conversations 1)|抓出打招呼和自我介紹的句子：Hi、I'm…、Nice to meet you。
1|zJMCctR8ivc|2:40|Movieclips|Wonder (2017) - Two Things About Yourself|電影片段：課堂上自我介紹。注意同學怎麼說自己的名字。
1|vdtqSaJO-iM|6:07|Paramount Movies|Forrest Gump - Life is Like a Box of Chocolates|電影名場面：阿甘在公車站跟陌生人搭話。聽 Hello、My name's Forrest。
1|JexO-N39Nzg|2:25|Movieclips|Notting Hill - What Do You Do?|英國電影片段：初次見面聊天，聽 What do you do? 這類自我介紹問句。
1|ArlsU2_cUbg|2:42|Movieclips|Notting Hill - Can I Have Your Autograph?|英國電影片段：在書店的初次對話，聽打招呼和禮貌用語。
2|dmOKZLeFKCM|4:21|EnglishClass101|Greetings - how to answer "How are you?"|記下 How are you? 的三種回答。
2|aIaqj9hOVLM|3:57|Cake English|5 ways to answer "How are you?"|母語者的自然回答：Good, thanks. / Not bad.
2|WLfU1K5Tv7Q|1:15|Rotten Tomatoes Coming Soon|The Intern - How's That, Ben?|電影片段：辦公室裡的簡單問候與寒暄。
2|yyClpj_GJDc|5:05|BBC Learning English|How to talk about your feelings (Easy English Conversations 14)|聽 happy、tired、busy 等感受單字怎麼用在對話裡。
2|7uY2HrQ9qQ8|5:26|Easy English|Feelings and emotions vocabulary|感受形容詞整理，聽到今天學過的字就跟著說。
3|UnEmEbWytI8|1:06|Learn English by Pocket Passport|Introductions - how to introduce yourself|聽 What's your name? / My name is…。
3|d5GDFLt6Z8I|2:16|Movieclips|Forrest Gump - His Name is Forrest|電影片段：名字的由來。聽 name 出現幾次。
3|re5veV2F7eY|1:47|Movieclips|Mean Girls - Meeting the Plastics|電影片段：新同學第一次見面、互問名字。
3|MkXcNZckW28|5:49|Real English|Spelling test (street interviews)|真人街訪：路人拼出自己的名字和單字，練習聽字母。
3|b2f2Kqt_KcE|2:23|Movieclips|The Devil Wears Prada - Andy's Interview|電影片段：面試時的自我介紹，聽 name、from 等字。
4|4B9pcfQv1Xs|3:01|Woodward English|Numbers 1-10 in English|再練一次 1 到 10，看字跟讀。
4|cwIo1wED3pI|1:59|Going English|How old are you? (A1 conversation)|聽問年齡和回答：I'm … years old。
4|kthFUFBwbZg|1:35|Movieclips|Rain Man - 246 Toothpicks|電影片段：數數字的經典場景，試著聽出數字。
4|dDG-9-KK-I0|2:50|Mark Kulek|Learn numbers with words 1-20|看數字和英文單字對照，跟著說 1 到 20。
4|GlNbzAGZC2M|5:49|Easy English|Shopping at the grocery store|超市對話：聽 how many 和數量、價錢。
5|Yed-2Kb18fE|4:33|English Explained|Colors + practice for adult beginners|學顏色單字，注意 purple、yellow 的發音。
5|eNIDVh-7Lx4|1:28|Real English|What's your favorite color?|真人街訪：聽不同人說最喜歡的顏色。
5|-rDTRuCOs9g|2:54|HBO|The Devil Wears Prada - The Cerulean Sweater|電影名場面：一件「藍色」毛衣。聽 blue、cerulean。
5|PCrJXVvR0fI|3:40|Test-English|Clothes (A1 vocabulary)|衣服單字：shirt、pants、jacket。
5|2mnL9jPVzsk|7:41|BBC Learning English|Talking about clothes shopping (Ep. 19)|買衣服的對話：顏色、尺寸、試穿。
6|cyRaZA9ZD08|5:01|VOA Learning English|Let's Learn English 12: Meet My Family|情境劇：介紹家人。聽 This is my… / He is… / She is…。
6|v9EU41cuhHY|7:02|BBC Learning English|How to describe your family (Easy English Conversations 15)|記下 brother、sister、parents 的說法。
6|lDZA54Bi8sg|5:36|Easy English|Talking about your family in English|再聽一次家人話題的常用句。
6|x72gP4HrU58|5:50|BBC Learning English|Talking about family (Real Easy English)|真人訪談：英國人介紹家人。
6|x3sH0RqVPhg|2:17|Movieclips|Crazy Rich Asians - Meeting His Mother|電影片段：第一次見男友的媽媽，聽家人稱呼。
7|nVdteH89iQI|3:31|7ESL|Things in the classroom|教室用品單字：desk、pen、book。
7|rWmd39oMZws|3:52|Shaw English Online|English Grammar: This / That|this 近、that 遠，看老師指東西。
7|4KJD4aP90YQ|2:43|Movieclips|The School of Rock - Learning in Song|電影片段：在教室裡上課。聽老師和學生的簡單句。
7|2ZrY25gl8Kw|6:31|Woodward English|Classroom objects in English|教室物品單字：book、desk、chair。
7|0i2gB6LSZSc|4:57|Ellii|At the office: business English vocabulary|辦公室物品和用語，上班族很實用。
8|wUF33157hYI|4:12|BBC Learning English|How to talk about likes and dislikes (Ep. 7)|I like… / I don't like… 的對話。
8|oAY6lKuG_qs|1:44|Easy Languages|Brits reveal their favourite food|真人街訪：英國人最喜歡的食物。
8|TSQ770iqDgY|3:40|Movieclips|Julie & Julia - I Love to Eat|電影片段：聽 I love to eat 和食物單字。
8|4C4wlOAscvY|5:44|BBC Learning English|Talking about food (Real Easy English)|真人訪談：大家喜歡和不喜歡的食物。
8|uUMPULuwdLI|7:32|Learn English with Bob the Canadian|How to order food at a restaurant|在餐廳點餐的實用說法。
9|0UIcwcYrPek|4:51|BBC Learning English|Talking about pets|寵物話題：dog、cat、rabbit。
9|Mmuiq4E7od4|8:25|BBC Learning English|Animals: 10 easy English words|十個動物單字，看圖跟讀。
9|KRBLeqsoRew|2:44|Movieclips|Babe - Babe's New Beginning|真人電影片段：農場裡的動物，聽 pig、dog、sheep。
9|Z0pOWMHRgfI|3:30|Movieclips|Babe - The New Sheepdog|真人電影片段：小豬學牧羊，聽動物單字。
9|0zHmeTeLgMY|3:30|Movieclips|Babe - That'll Do Pig|真人電影片段：經典結局 That'll do, pig.
10|31y2Bq1RYQA|5:03|BBC Learning English|Saying where you're from (Ep. 2)|Where are you from? / I'm from Taiwan.
10|e64olWEXfEQ|3:04|English Together|Where are you from? (beginners)|跟著練習一問一答。
10|RpIQnLllZx0|4:11|Easy Languages|What language do you speak?|真人街訪：聽人說自己會什麼語言。
10|6xl8PD9gbF8|4:43|Easy Languages|Have you ever lived abroad?|真人街訪：聽國家名稱，挑戰聽懂一半就好。
10|wieg1g87EtA|3:51|Movieclips|The Terminal - Tom Hanks leaves the airport|電影片段：外國旅客用簡單英文溝通。
11|wrjq8KsR2wk|2:44|Test-English|Parts of the body (A1)|身體部位單字：head、shoulder、hand。
11|jkMtgLBtoFI|4:19|Easy English|Body parts vocabulary|再練一次身體部位，指著自己跟讀。
11|7hsAbjmNpKU|2:41|Movieclips|Mrs. Doubtfire - Could You Make Me a Woman?|電影片段：化妝變身，聽臉部相關單字。
11|5jP6qM3Kakc|1:43|Learn English by Pocket Passport|Doctor's appointment|看醫生的對話：說哪裡不舒服。
11|W1aR3h_RQ94|5:27|Shaw English Online|Parts of the body in English|更多身體部位單字，指著自己跟讀。
12|bq6GBbh3uhU|4:57|BBC Learning English|How to talk about your daily routine (Ep. 4)|聽 on Monday、every day 等說法。
12|fev-dAGsjGU|4:31|English Explained|Days of the week + practice|星期單字＋練習：on Monday、on the weekend。
12|q4B4XDtkGpk|4:20|lingoni ENGLISH|Days of the week (A1)|兩位老師對話示範星期的用法。
12|sJ7sRSK2in4|5:42|BBC Learning English|Talking about routines (Real Easy English)|真人訪談：一週的作息安排。
13|zwK5csNMmGE|2:07|English Together|This, that, these, those conversation|對話練習：單數用 this/that，複數用 these/those。
13|Ja2fgquYTCg|2:19|Movieclips|The Devil Wears Prada - Stuff|電影片段：聽 this stuff 等指示代名詞。
13|sy4oKZB-8QE|2:37|Test-English|Common things (A1 vocabulary)|常見隨身物品單字。
13|aLJMEs_9ZZE|4:23|Vogue|Emma Watson: In The Bag|Emma Watson 介紹包包裡的東西（英式口音），聽 this、these。
13|1uXWqfxGgeo|1:56|English Together|What's in your bag? (conversation)|What's in your bag? 對話練習。
14|BZ4cfJFfOpk|5:23|English Explained|Wh- question words + practice|who / what / where / when / why / how。
14|sCgnuhb45ik|2:12|StudiocanalUK|Paddington meets the Brown family|電影片段：在車站初次見面，聽 who / where 問句。
14|9QzSVPhLKsM|7:19|Learn English with Bob the Canadian|10 questions you must know for good conversations|聊天必備的 10 個問句。
14|on_1sS6Ii8M|5:06|BBC Learning English|How to talk about your home town (Ep. 3)|Where are you from? 之後的追問。
14|dhhzNJDYp0Y|2:11|British Council|Question words and when to use them|who / what / where / when / why 怎麼選。
15|aiUGN3TDvw4|2:46|BBC Learning English|How to talk about activities (Ep. 6)|What are you doing? / I'm …ing。
15|aWWF6kZIivs|4:36|Mark Kulek|Present continuous - What are you doing?|看圖回答：He's running. She's reading.
15|JyeaAZtLb94|1:03|Learn English by Pocket Passport|Present continuous on the phone|講電話時問對方在做什麼。
15|VH-t4I7Cepg|7:17|Learn English with Bob the Canadian|30 action verbs acted out|真人演出 30 個動作，邊看邊說。
15|_qu4ZBCU6Fc|2:24|Movieclips|Home Alone - Kevin Washes Up|電影片段：凱文的晨間動作，試著用 He's …ing 描述。
16|pCoefMybtYc|2:32|BBC Learning English|Prepositions of place with Georgie|in / on / under / next to。
16|3Lj0_D1FZ3g|5:00|Shaw English Online|Prepositions in / on / under|看實物學位置介系詞。
16|ArCTDRidYv4|3:39|lingoni ENGLISH|Rooms in a house (A1)|kitchen、bedroom、bathroom。
16|Te-UyphkKRk|6:25|BBC Learning English|Describing your home (Ep. 20)|介紹自己的家：There's a… / My room is…。
16|S7OWoc-j8qQ|2:26|Movieclips|Home Alone - Thirsty for More?|電影片段：場景在家裡，找出房間和家具。
17|sMg4vj6ugSs|3:19|BBC Learning English|Describing the weather where you are (Ep. 8)|It's sunny / rainy / cloudy。
17|usMUG0vtHI0|2:31|English Together|What is your favorite season?|四季與天氣對話。
17|uT8loXNAnzc|4:51|BBC Learning English|Is the weather in the UK really that bad?|英國人怎麼聊天氣。
17|_N2Q2_TtG0o|8:06|Learn English with Bob the Canadian|Weather talk|在戶外真實天氣中學天氣用語。
17|xTBdME4GvnE|3:52|English Explained|Weather & temperature + practice|天氣和溫度的說法。
18|Fxi4uYmCrPo|5:38|BBC Learning English|Talking about public transport|by bus / by train / take the subway。
18|ySh81TclVn4|2:36|BBC Learning English|Learning Circles - Bus|搭公車的實用句。
18|JHqs20DmNLc|1:23|Movieclips|Planes, Trains and Automobiles - I Knew I Knew You|電影片段：旅途中搭交通工具的相遇。
18|JY6EWsh0-Mg|2:04|British Council Malaysia|Buying a train ticket|在車站買票的對話。
18|fNnUpSPc9Ao|2:46|Loescher Editore|London transport (A1-A2)|倫敦的交通工具介紹。
19|wZkOnS7ja7o|6:31|Simple English Videos|Sports with play, go and do|play 球類、go 加 -ing、do 其他。
19|F815k0aPBnw|6:44|HELP English|Sports with go, play and do|再整理一次 play / go / do。
19|7HD6vBz5WSc|6:13|English Speaking 360|Sports with go / play / do|運動單字＋例句。
19|z595z_DmpmQ|5:51|Easy English|Talking about hobbies and free time|聊興趣和休閒活動。
19|VPKuzI1LRJU|0:53|BBC Learning English|play, do or go? (English In A Minute)|一分鐘搞懂 play / do / go 搭配哪些運動。
20|JwGnCIsLOpU|4:48|Easy English|Talking about daily routines|I get up at… / I go to work at…。
20|81MmK177K_c|5:58|BBC Learning English|Learn to talk about the time (Ep. 11)|What time is it? / at seven o'clock。
20|fq2tRfHu5s8|3:57|Woodward English|Telling the time in English|half past、quarter to 等說法。
20|5QfFI370oOc|6:56|English with Patrick|My daily routine (A1-A2)|慢速真人講一天的作息，邊聽邊整理順序。
20|ecF1y2bI2T4|7:45|Learn English with Bob the Canadian|Daily routine acted out|看 Bob 演出一天的作息並跟讀。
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
MAIN = {1:"I_tRSrPru94",2:"dmOKZLeFKCM",3:"UnEmEbWytI8",4:"4B9pcfQv1Xs",5:"Yed-2Kb18fE",6:"cyRaZA9ZD08",7:"nVdteH89iQI",8:"wUF33157hYI",9:"0UIcwcYrPek",10:"31y2Bq1RYQA",11:"jkMtgLBtoFI",12:"bq6GBbh3uhU",13:"zwK5csNMmGE",14:"BZ4cfJFfOpk",15:"aiUGN3TDvw4",16:"Te-UyphkKRk",17:"sMg4vj6ugSs",18:"Fxi4uYmCrPo",19:"wZkOnS7ja7o",20:"JwGnCIsLOpU"}
for k, v in out.items():
    v.sort(key=lambda c: c["yt"] != MAIN[int(k)])
    assert v[0]["yt"] == MAIN[int(k)], k
json.dump(out, open(os.path.join(os.path.dirname(__file__), "..", "content", "clips.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=0)
print(sum(len(v) for v in out.values()), "clips")
