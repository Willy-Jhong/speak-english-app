# 200 stage titles (zh|en), grouped by level of 20
LEVELS = [
 ("Pre-A1", "入門：拼讀與第一句英文", """字母與短母音 a|Letters & Short a
短母音 e 與打招呼|Short e & Hello
短母音 i 與你的名字|Short i & Your Name
短母音 o 與數字 1–10|Short o & Numbers 1-10
短母音 u 與顏色|Short u & Colors
子音 b/p 與家人|b/p & Family
子音 d/t 與教室用品|d/t & Classroom Things
子音 f/v 與食物|f/v & Food
子音 s/z 與動物|s/z & Animals
第一次檢核：自我介紹|Checkpoint: Introduce Yourself
子音組合 sh 與身體部位|sh & Body Parts
子音組合 ch 與一週七天|ch & Days of the Week
子音組合 th 與這個那個|th & This and That
子音組合 ph/wh 與問句|ph/wh & Questions
CVC 拼讀與常見動作|CVC Words & Actions
字尾 -ck/-ll/-ss 與我的家|-ck/-ll/-ss & My Home
L 混合音 bl/cl/fl 與天氣|l-blends & Weather
R 混合音 br/cr/tr 與交通|r-blends & Transport
S 混合音 st/sp/sn 與運動|s-blends & Sports
第二次檢核：我的日常|Checkpoint: My Day"""),
 ("A1", "初級：生活基本對話", """Magic e：a_e 與時間|Magic e (a_e) & Time
Magic e：i_e/o_e 與喜好|Magic e (i_e, o_e) & Likes
be 動詞與國籍|Be Verbs & Countries
家人與所有格|Family & Possessives
每日作息|Daily Routine
頻率副詞|How Often
點餐|Ordering Food
購物與價錢|Shopping & Prices
母音組合 ai/ay 與衣服|ai/ay & Clothes
第三次檢核：生活對話|Checkpoint: Everyday Talk
母音組合 ee/ea 與天氣|ee/ea & Weather Talk
問時間與約時間|Telling & Making Time
there is / there are|There Is / There Are
房子與房間|House & Rooms
can 與能力|Can & Abilities
母音組合 oa/ow 與交通|oa/ow & Getting Around
問路|Asking Directions
字尾 -s 三種發音與習慣|Final -s Sounds & Habits
在學校與工作|At School & Work
第四次檢核：初級總複習|Checkpoint: A1 Review"""),
 ("A1+", "初級進階：說得更完整", """現在進行式：正在做什麼|Present Continuous
打電話入門|Simple Phone Calls
興趣與嗜好|Hobbies
邀約與回覆|Invitations
過去式 was/were|Was & Were
規則動詞過去式與 -ed 發音|Regular Past & -ed Sounds
不規則動詞過去式|Irregular Past
週末做了什麼|Last Weekend
比較級|Comparatives
第五次檢核：說過去的事|Checkpoint: Talking About the Past
最高級|Superlatives
餐廳用餐|At a Restaurant
看病與身體不適|Feeling Sick
兩音節單字重音|Word Stress
弱讀 a/the/to/of|Weak Forms
連音入門|Linking Sounds
外表描述|Describing People
個性描述|Personality
節日與慶祝|Holidays
第六次檢核：初級進階總複習|Checkpoint: A1+ Review"""),
 ("A2", "基礎：旅行與生活任務", """be going to 未來計畫|Plans with Going To
will 預測與承諾|Will
機場與飛機|At the Airport
飯店入住|Hotel Check-in
觀光與問建議|Sightseeing
should 給建議|Advice with Should
have to / must|Have To & Must
縮讀 gonna/wanna/gotta|Gonna, Wanna, Gotta
th 音特訓|The TH Sound
第七次檢核：旅行英文|Checkpoint: Travel English
r 與 l 對比|R vs L
工作與職業|Jobs & Careers
天氣與季節閒聊|Weather Small Talk
租房與搬家|Renting a Place
銀行與郵局|Bank & Post Office
運動與健康|Exercise & Health
說故事：先後順序|Sequencing a Story
電影與影集|Movies & TV
網路購物|Online Shopping
第八次檢核：基礎總複習|Checkpoint: A2 Review"""),
 ("A2+", "基礎進階：經驗與感受", """現在完成式：經驗|Present Perfect: Experience
for / since|For & Since
already / yet / just|Already, Yet, Just
used to 以前的習慣|Used To
過去進行式|Past Continuous
when / while 說故事|When & While
抱怨與道歉|Complaints & Apologies
感受與情緒|Feelings & Emotions
語調：問句上揚與下降|Question Intonation
第九次檢核：經驗與故事|Checkpoint: Experiences
句子重音|Sentence Stress
社群媒體|Social Media
朋友與人際|Friends & Relationships
做決定|Making Decisions
請求與許可|Requests & Permission
送禮與感謝|Gifts & Thanks
城市與鄉村|City vs Countryside
環境小事|Everyday Environment
夢想與目標|Dreams & Goals
第十次檢核：基礎進階總複習|Checkpoint: A2+ Review"""),
 ("B1", "中級：職場與觀點", """面試英文|Job Interviews
會議基本用語|Meeting Basics
Email 與訊息|Emails & Messages
被動語態|Passive Voice
關係子句 who/which/that|Relative Clauses
第一條件句|First Conditional
第二條件句|Second Conditional
美式 flap t（water, better）|The American Flap T
消音 t 與同化|Stop T & Assimilation
第十一次檢核：職場英文|Checkpoint: Workplace English
科技與 App|Tech & Apps
新聞與時事|News & Current Events
表達意見|Giving Opinions
同意與反對|Agreeing & Disagreeing
解決問題|Solving Problems
客服電話|Customer Service Calls
健康與醫療|Health & Medicine
金錢與理財|Money Talk
教育與學習|Education & Learning
第十二次檢核：中級總複習|Checkpoint: B1 Review"""),
 ("B1+", "中級進階：討論與文化", """轉述句|Reported Speech
間接問句|Indirect Questions
片語動詞（一）|Phrasal Verbs I
片語動詞（二）|Phrasal Verbs II
影評與推薦|Reviewing & Recommending
文化差異|Cultural Differences
情緒語調|Emotional Intonation
強調重音|Contrastive Stress
說話節奏|Rhythm of English
第十三次檢核：討論能力|Checkpoint: Discussion
旅行意外處理|Travel Problems
職場閒聊|Office Small Talk
給回饋|Giving Feedback
說服別人|Persuading
比較與對照|Comparing & Contrasting
因果關係|Cause & Effect
城市生活議題|Urban Life Issues
飲食與文化|Food & Culture
運動賽事|Sports Talk
第十四次檢核：中級進階總複習|Checkpoint: B1+ Review"""),
 ("B2", "中高級：談判與簡報", """第三條件句|Third Conditional
混合條件句|Mixed Conditionals
wish / if only|Wish & If Only
推測 must/might/can't have|Speculating
商務談判|Negotiation
簡報開場|Presentation Openings
描述圖表與數據|Describing Data
長句斷句|Chunking Long Sentences
口語填充詞 well/you know|Fillers & Hesitation
第十五次檢核：專業溝通|Checkpoint: Professional Talk
社會議題|Social Issues
科學與未來|Science & the Future
心理與習慣|Psychology & Habits
委婉語氣|Softening & Hedging
處理衝突|Handling Conflict
領導與團隊|Leadership & Teams
創業與商業|Startups & Business
法律與規則日常|Rules & Law
藝術與設計|Art & Design
第十六次檢核：中高級總複習|Checkpoint: B2 Review"""),
 ("B2+", "中高級進階：道地口語", """倒裝句|Inversion
分裂句 It's...that|Cleft Sentences
慣用語（一）|Idioms I
慣用語（二）|Idioms II
俚語與年輕人用語|Slang
影集對白：情境喜劇|Sitcom Dialogue
影集對白：劇情片|Drama Dialogue
快速口語聽辨|Fast Speech
縮讀大全|Reduced Forms
第十七次檢核：道地口語|Checkpoint: Natural Speech
幽默與開玩笑|Humor & Jokes
播客與訪談|Podcasts & Interviews
說故事技巧|Storytelling Skills
抽象話題|Abstract Topics
道德兩難|Ethical Dilemmas
媒體識讀|Media Literacy
全球化|Globalization
歷史故事|History Stories
人物訪談|Interviewing People
第十八次檢核：中高級進階總複習|Checkpoint: B2+ Review"""),
 ("C1", "高級：流利與自信", """辯論技巧|Debate Skills
TED 演講分析|Learning from TED Talks
即興回答|Impromptu Speaking
語域轉換：正式與非正式|Formal vs Informal
修辭技巧|Rhetoric
英式口音適應|British Accents
澳洲與其他口音|Other Accents
演講節奏與停頓|Pacing & Pauses
細膩的情緒表達|Nuanced Emotions
第十九次檢核：高級表達|Checkpoint: Advanced Expression
深度訪談|In-depth Interviews
專業領域對話|Professional Fields
文學與電影賞析|Film & Literature
未來趨勢討論|Future Trends
跨文化溝通|Cross-cultural Communication
說服力演講|Persuasive Speeches
自由對話（一）|Free Conversation I
自由對話（二）|Free Conversation II
我的英文故事|My English Story
最終檢核：流利口說|Final Checkpoint: Fluency"""),
]
