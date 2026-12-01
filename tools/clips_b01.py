# Verified (oEmbed 200, embeddable) clips for stages 1-20. id|length|channel|title|focus
import json, re, os
RAW = """
1|qVhaIHk88a8|0:49|BBC Learning English|How to say the /æ/ sound (trap, stamp, back)|看老師嘴型：下巴放低、嘴角拉開，跟著唸 trap、back。
1|KmRfop2Ky5w|1:50|Ellii|Pronouncing /æ/|聽 /æ/ 的單字示範，每個字暫停跟讀一次。
1|I_tRSrPru94|2:38|BBC Learning English|How to introduce yourself (Easy English Conversations 1)|抓出打招呼和自我介紹的句子：Hi、I'm…、Nice to meet you。
1|zJMCctR8ivc|2:40|Movieclips|Wonder (2017) - Two Things About Yourself|電影片段：課堂上自我介紹。注意同學怎麼說自己的名字。
1|vdtqSaJO-iM|6:07|Paramount Movies|Forrest Gump - Life is Like a Box of Chocolates|電影名場面：阿甘在公車站跟陌生人搭話。聽 Hello、My name's Forrest。
2|hLN1cdSTDo8|1:47|BBC Learning English|Short vowel /e/ in dress, head & bed|比較 bed 和 bad：/e/ 嘴巴比 /æ/ 小。
2|M13zqW2mhFA|2:09|Tarle Speech|How to pronounce the short e sound /ɛ/|跟著老師慢速唸 /ɛ/ 單字。
2|dmOKZLeFKCM|4:21|EnglishClass101|Greetings - how to answer "How are you?"|記下 How are you? 的三種回答。
2|aIaqj9hOVLM|3:57|Cake English|5 ways to answer "How are you?"|母語者的自然回答：Good, thanks. / Not bad.
2|WLfU1K5Tv7Q|1:15|Rotten Tomatoes Coming Soon|The Intern - How's That, Ben?|電影片段：辦公室裡的簡單問候與寒暄。
3|Y3OKnbAaWSs|3:54|Accent's Way English with Hadar|Sheep vs. Ship|/ɪ/ 是短而放鬆的「一」：ship、sit、big。
3|7-FKZQyhkyY|1:21|BBC Learning English|Ship or sheep? /iː/ vs /ɪ/|一分鐘對比長短音，跟著唸 ship / sheep。
3|UnEmEbWytI8|1:06|Learn English by Pocket Passport|Introductions - how to introduce yourself|聽 What's your name? / My name is…。
3|d5GDFLt6Z8I|2:16|Movieclips|Forrest Gump - His Name is Forrest|電影片段：名字的由來。聽 name 出現幾次。
3|re5veV2F7eY|1:47|Movieclips|Mean Girls - Meeting the Plastics|電影片段：新同學第一次見面、互問名字。
4|XZtAR0CWf-4|5:55|English Coach Nicole|English Short O Sound /ɑ/|嘴巴張大唸 /ɑ/：hot、box、stop。
4|73mLHCUQAsU|5:55|Rachel's English|How to pronounce the numbers 1-10|注意 three 的 th、seven 的 v。
4|4B9pcfQv1Xs|3:01|Woodward English|Numbers 1-10 in English|再練一次 1 到 10，看字跟讀。
4|cwIo1wED3pI|1:59|Going English|How old are you? (A1 conversation)|聽問年齡和回答：I'm … years old。
4|kthFUFBwbZg|1:35|Movieclips|Rain Man - 246 Toothpicks|電影片段：數數字的經典場景，試著聽出數字。
5|PZwKFFp7V50|1:54|BBC Learning English|Short vowel /ʌ/ in strut, mud & love|/ʌ/ 短促放鬆：cup、bus、love。
5|_63fTgbG-yQ|3:21|Rachel's English|The UH [ʌ] vowel|看嘴型，跟著唸 UH 音單字。
5|Yed-2Kb18fE|4:33|English Explained|Colors + practice for adult beginners|學顏色單字，注意 purple、yellow 的發音。
5|eNIDVh-7Lx4|1:28|Real English|What's your favorite color?|真人街訪：聽不同人說最喜歡的顏色。
5|-rDTRuCOs9g|2:54|HBO|The Devil Wears Prada - The Cerulean Sweater|電影名場面：一件「藍色」毛衣。聽 blue、cerulean。
6|CHz7sAGfB04|2:39|VOA Learning English|Learning to pronounce P and B|p 有氣、b 沒氣：拿張紙在嘴前試試看。
6|JPUr5MgeDHM|3:59|Rachel's English|B and P consonants|跟讀 B / P 單字對比。
6|cyRaZA9ZD08|5:01|VOA Learning English|Let's Learn English 12: Meet My Family|情境劇：介紹家人。聽 This is my… / He is… / She is…。
6|v9EU41cuhHY|7:02|BBC Learning English|How to describe your family (Easy English Conversations 15)|記下 brother、sister、parents 的說法。
6|lDZA54Bi8sg|5:36|Easy English|Talking about your family in English|再聽一次家人話題的常用句。
7|qA5ZYC89oso|2:10|BBC Learning English|Voiced consonant /d/|d 舌尖頂上牙齦、喉嚨振動：did、odd。
7|xsCAVzHifrM|1:01|San Diego Voice and Accent|The true T and D consonants|一分鐘比較 t 和 d。
7|nVdteH89iQI|3:31|7ESL|Things in the classroom|教室用品單字：desk、pen、book。
7|rWmd39oMZws|3:52|Shaw English Online|English Grammar: This / That|this 近、that 遠，看老師指東西。
7|4KJD4aP90YQ|2:43|Movieclips|The School of Rock - Learning in Song|電影片段：在教室裡上課。聽老師和學生的簡單句。
8|zCHLaZzTQjc|2:35|VOA Learning English|How to pronounce /f/ and /v/|上齒輕咬下唇：fan / van。
8|nR-K3mrHFv0|3:18|Rachel's English|F and V consonants|跟讀 F / V 單字，感覺 v 有振動。
8|wUF33157hYI|4:12|BBC Learning English|How to talk about likes and dislikes (Ep. 7)|I like… / I don't like… 的對話。
8|oAY6lKuG_qs|1:44|Easy Languages|Brits reveal their favourite food|真人街訪：英國人最喜歡的食物。
8|TSQ770iqDgY|3:40|Movieclips|Julie & Julia - I Love to Eat|電影片段：聽 I love to eat 和食物單字。
9|xl-7mSeybmI|2:57|Rachel's English|S and Z consonants|s 像蛇（嘶）、z 像蜜蜂（滋）。
9|Vp7xmbtylqI|3:40|Rachel's English|Can vs. can't|can 通常輕讀，can't 讀重：聽出差別。
9|F8HLdhpjmng|-|Accent's Way English with Hadar|Can vs. can't - how to tell the difference|再練一次 can / can't 的聽辨。
9|0UIcwcYrPek|4:51|BBC Learning English|Talking about pets|寵物話題：dog、cat、rabbit。
9|Mmuiq4E7od4|8:25|BBC Learning English|Animals: 10 easy English words|十個動物單字，看圖跟讀。
10|31y2Bq1RYQA|5:03|BBC Learning English|Saying where you're from (Ep. 2)|Where are you from? / I'm from Taiwan.
10|e64olWEXfEQ|3:04|English Together|Where are you from? (beginners)|跟著練習一問一答。
10|RpIQnLllZx0|4:11|Easy Languages|What language do you speak?|真人街訪：聽人說自己會什麼語言。
10|6xl8PD9gbF8|4:43|Easy Languages|Have you ever lived abroad?|真人街訪：聽國家名稱，挑戰聽懂一半就好。
10|wieg1g87EtA|3:51|Movieclips|The Terminal - Tom Hanks leaves the airport|電影片段：外國旅客用簡單英文溝通。
11|NF92RdZC6wE|2:42|BBC Learning English|Voiceless consonant /ʃ/ (ship, sure)|sh 像「噓」，嘴唇往前嘟。
11|RxaLKZPPEvY|2:43|Rachel's English|SH and ZH consonants|跟讀 SH 單字：she、shoe、fish。
11|wrjq8KsR2wk|2:44|Test-English|Parts of the body (A1)|身體部位單字：head、shoulder、hand。
11|jkMtgLBtoFI|4:19|Easy English|Body parts vocabulary|再練一次身體部位，指著自己跟讀。
11|7hsAbjmNpKU|2:41|Movieclips|Mrs. Doubtfire - Could You Make Me a Woman?|電影片段：化妝變身，聽臉部相關單字。
12|PykxZ5kkrjs|1:55|BBC Learning English|Voiceless consonant /tʃ/ (teacher, match, church)|ch 像「七」的起音：chair、lunch。
12|dz7FHvzaItE|3:18|ElementalEnglish|sh vs. ch|比較 sh 和 ch：ship / chip。
12|rZ9ygGOo7oU|4:26|Rachel's English|How to pronounce the days of the week|注意 Wednesday 的 d 不發音。
12|wOfwDOnO2c4|1:40|Learn Easy English|Days of the week (British English)|英式發音的星期，跟美式比較。
12|bq6GBbh3uhU|4:57|BBC Learning English|How to talk about your daily routine (Ep. 4)|聽 on Monday、every day 等說法。
13|7CeNTtbhYLs|1:02|BBC Learning English|Pronunciation of 'th'|舌尖放在上下牙齒之間。
13|bWDhQgScD4g|0:59|Pronunciation with Emma|Voiced TH: this, that, these, those|一分鐘練 this / that / these / those。
13|nlKNo1TGALA|5:10|Rachel's English|The two TH consonants|有聲 /ð/ 和無聲 /θ/ 的差別。
13|zwK5csNMmGE|2:07|English Together|This, that, these, those conversation|對話練習：單數用 this/that，複數用 these/those。
13|Ja2fgquYTCg|2:19|Movieclips|The Devil Wears Prada - Stuff|電影片段：聽 this stuff 等指示代名詞。
14|RyCXAYBi9HU|3:03|Rachel's English|How to pronounce WH words (what, why, which)|wh 開頭多半唸 /w/。
14|EbC1M3IJTtI|1:41|Tarle Speech|F, FF, PH, GH as the F sound|ph 唸 /f/：phone、photo。
14|BZ4cfJFfOpk|5:23|English Explained|Wh- question words + practice|who / what / where / when / why / how。
14|kVgcLVdd2Ec|3:38|ElementalEnglish|Intonation: asking a wh-question|Wh 問句結尾語調往下降。
14|sCgnuhb45ik|2:12|StudiocanalUK|Paddington meets the Brown family|電影片段：在車站初次見面，聽 who / where 問句。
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
17|9fnR6dTUrNU|8:55|Mark Kulek|Phonics practice: BL, CL, FL blends|L 混合音：black、class、fly。
17|_N2Q2_TtG0o|8:06|Learn English with Bob the Canadian|Weather talk|在戶外真實天氣中學天氣用語。
18|Fxi4uYmCrPo|5:38|BBC Learning English|Talking about public transport|by bus / by train / take the subway。
18|ySh81TclVn4|2:36|BBC Learning English|Learning Circles - Bus|搭公車的實用句。
18|DNHI1biK0-4|4:14|Rachel's English|The TR consonant cluster|tr 合在一起唸：train、truck。
18|9xTZHPZeMi8|3:33|Tarle Speech|R blends: TR & THR|比較 tree / three。
18|JHqs20DmNLc|1:23|Movieclips|Planes, Trains and Automobiles - I Knew I Knew You|電影片段：旅途中搭交通工具的相遇。
19|wZkOnS7ja7o|6:31|Simple English Videos|Sports with play, go and do|play 球類、go 加 -ing、do 其他。
19|F815k0aPBnw|6:44|HELP English|Sports with go, play and do|再整理一次 play / go / do。
19|J2NDsQgbL-Y|3:04|Rachel's English|S consonant clusters|st、sp、sk 中間不要加母音。
19|LiH-Nu6j94E|0:45|Tarle Speech|S blends shadowing practice|短片跟讀 S 混合音。
19|7HD6vBz5WSc|6:13|English Speaking 360|Sports with go / play / do|運動單字＋例句。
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
assert all(len(v) == 5 for v in out.values()) and len(out) == 20
json.dump(out, open(os.path.join(os.path.dirname(__file__), "..", "content", "clips.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=0)
print(sum(len(v) for v in out.values()), "clips")
