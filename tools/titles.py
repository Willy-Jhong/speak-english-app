# 200 daily lessons (theme|zh|en), 20 per level. Vocabulary-first, organised by everyday topics. No phonics lessons.
LEVELS = [
 ("Pre-A1", "入門：第一批生活單字", """社交|打招呼與自我介紹|Hello & Introductions
社交|你好嗎？問候與感受|How Are You?
社交|名字與認識新朋友|Names & New Friends
日常|數字與年齡|Numbers & Age
購物|顏色與衣服|Colors & Clothes
家庭|我的家人|My Family
學校|教室與桌上物品|Classroom Things
美食|食物與飲料|Food & Drinks
日常|動物與寵物|Animals & Pets
檢核|第一次檢核：完整自我介紹|Checkpoint: All About Me
健康|身體部位|Body Parts
日常|星期與一週計畫|Days of the Week
日常|隨身物品：這個、那個|My Things
社交|問問題：誰、什麼、哪裡|Asking Questions
日常|正在做什麼：常見動作|Actions Right Now
居家|我的家與房間|My Home
日常|天氣|The Weather
旅遊|交通工具|Getting Around
運動|運動與休閒|Sports & Free Time
檢核|第二次檢核：我的一天|Checkpoint: My Day"""),
 ("A1", "初級：生活基本對話", """日常|時間與作息|Time & Daily Routine
美食|在咖啡店點餐|Ordering at a Café
購物|購物與價錢|Shopping & Prices
社交|國家與國籍|Countries & Nationalities
職場|工作與職業|Jobs
旅遊|問路與方向|Asking for Directions
居家|家具與家事|Furniture & Chores
美食|超市採買|At the Supermarket
健康|身體不舒服|Feeling Sick
檢核|第三次檢核：生活對話|Checkpoint: Everyday Talk
社交|興趣與嗜好|Hobbies
日常|月份、季節與日期|Months & Dates
社交|邀約與回覆|Invitations
旅遊|搭公車與捷運|Bus & Subway
購物|買衣服與試穿|Buying Clothes
美食|餐廳用餐|At a Restaurant
日常|週末做了什麼|Last Weekend
科技|手機與網路|Phones & the Internet
文化|節日與慶祝|Holidays
檢核|第四次檢核：初級總複習|Checkpoint: A1 Review"""),
 ("A1+", "初級進階：旅行入門", """旅遊|機場報到|Airport Check-in
旅遊|飛機上|On the Plane
旅遊|入境與海關|Immigration & Customs
旅遊|飯店入住|Hotel Check-in
旅遊|飯店問題與服務|Hotel Problems
美食|街頭小吃與市場|Street Food & Markets
旅遊|觀光景點與問建議|Sightseeing
購物|紀念品與殺價|Souvenirs & Bargaining
旅遊|租車與加油|Renting a Car
檢核|第五次檢核：旅行英文|Checkpoint: Travel
健康|藥局買藥|At the Pharmacy
社交|比較：更大、更好|Comparing Things
社交|描述外表|Describing People
社交|描述個性|Personality
美食|做菜與食譜|Cooking & Recipes
日常|天氣與穿著建議|Weather & What to Wear
娛樂|電影與影集|Movies & TV
娛樂|音樂|Music
旅遊|旅行意外處理|Travel Problems
檢核|第六次檢核：初級進階總複習|Checkpoint: A1+ Review"""),
 ("A2", "基礎：生活任務", """日常|未來計畫|Future Plans
職場|上班的一天|A Day at Work
職場|打電話與留言|Phone Calls
健康|看醫生|At the Doctor
居家|租房與搬家|Renting a Place
日常|銀行與郵局|Bank & Post Office
購物|網路購物與退貨|Online Shopping & Returns
美食|健康飲食|Healthy Eating
運動|健身房與運動習慣|Gym & Exercise
檢核|第七次檢核：生活任務|Checkpoint: Daily Tasks
社交|給建議|Giving Advice
社交|朋友與人際|Friends
文化|向外國人介紹台灣|Introducing Taiwan
旅遊|訂機票與排行程|Booking a Trip
娛樂|社群媒體|Social Media
科技|電腦與 App|Computers & Apps
日常|說故事：先後順序|Telling a Story
社交|抱怨與道歉|Complaints & Apologies
美食|點飲料與酒吧|Drinks & Bars
檢核|第八次檢核：基礎總複習|Checkpoint: A2 Review"""),
 ("A2+", "基礎進階：經驗與感受", """社交|經驗：你去過嗎？|Have You Ever...?
旅遊|分享旅行經驗|Travel Stories
社交|感受與情緒|Feelings
日常|以前的習慣|Used To
家庭|童年回憶|Childhood
職場|同事與辦公室|Coworkers & Office
健康|壓力與睡眠|Stress & Sleep
美食|各國料理|World Food
購物|比價與優惠|Deals & Discounts
檢核|第九次檢核：經驗與感受|Checkpoint: Experiences
社交|請求與許可|Requests & Permission
社交|送禮與感謝|Gifts & Thanks
時事|城市與鄉村|City vs Countryside
時事|環境與回收|Environment & Recycling
娛樂|書與閱讀|Books & Reading
運動|看球賽|Watching Sports
旅遊|露營與大自然|Camping & Nature
社交|做決定|Making Decisions
日常|夢想與目標|Dreams & Goals
檢核|第十次檢核：基礎進階總複習|Checkpoint: A2+ Review"""),
 ("B1", "中級：職場與觀點", """職場|面試英文|Job Interviews
職場|會議用語|Meetings
職場|Email 與訊息|Emails & Messages
職場|客服電話|Customer Service
科技|科技新產品|New Tech
時事|新聞與時事|News
社交|表達意見|Giving Opinions
社交|同意與反對|Agreeing & Disagreeing
職場|解決問題|Solving Problems
檢核|第十一次檢核：職場英文|Checkpoint: Work English
日常|金錢與理財|Money
學校|教育與學習|Education
健康|醫療與保險|Healthcare
美食|美食評論|Food Reviews
旅遊|自由行規劃|Planning Your Own Trip
文化|文化差異|Cultural Differences
娛樂|影評與推薦|Reviews & Recommendations
居家|社區與鄰居|Neighbors
時事|交通與城市問題|City Problems
檢核|第十二次檢核：中級總複習|Checkpoint: B1 Review"""),
 ("B1+", "中級進階：討論與文化", """社交|轉述別人說的話|Reported Speech
職場|職場閒聊|Office Small Talk
職場|給回饋|Giving Feedback
社交|說服別人|Persuading
時事|原因與結果|Cause & Effect
美食|飲食文化|Food Culture
運動|運動賽事討論|Sports Talk
旅遊|旅行保險與意外|Travel Insurance
娛樂|日常片語動詞|Everyday Phrasal Verbs
檢核|第十三次檢核：討論能力|Checkpoint: Discussion
科技|AI 與未來工作|AI & Jobs
健康|心理健康|Mental Health
時事|氣候變遷|Climate Change
文化|節慶與傳統|Traditions
職場|時間管理|Time Management
社交|約會與感情|Dating & Relationships
購物|消費習慣|Spending Habits
娛樂|遊戲與電競|Gaming
居家|居家生活風格|Home & Lifestyle
檢核|第十四次檢核：中級進階總複習|Checkpoint: B1+ Review"""),
 ("B2", "中高級：談判與簡報", """職場|商務談判|Negotiation
職場|簡報開場|Presentation Openings
職場|描述圖表與數據|Describing Data
職場|領導與團隊|Leadership
職場|創業與商業|Startups
時事|社會議題|Social Issues
科技|科學與未來|Science & the Future
健康|習慣與心理|Habits & Psychology
社交|委婉說法|Being Polite & Indirect
檢核|第十五次檢核：專業溝通|Checkpoint: Professional Talk
社交|處理衝突|Handling Conflict
時事|法律與規則|Rules & Law
娛樂|藝術與設計|Art & Design
時事|經濟與物價|Economy & Prices
旅遊|永續旅遊|Sustainable Travel
美食|餐飲業與服務|Restaurant Business
文化|移民與異國生活|Living Abroad
學校|線上學習|Online Learning
社交|願望與後悔|Wishes & Regrets
檢核|第十六次檢核：中高級總複習|Checkpoint: B2 Review"""),
 ("B2+", "中高級進階：道地口語", """娛樂|慣用語（一）|Idioms I
娛樂|慣用語（二）|Idioms II
社交|俚語與年輕人用語|Slang
娛樂|影集對白：情境喜劇|Sitcom Dialogue
娛樂|影集對白：劇情片|Drama Dialogue
娛樂|脫口秀與訪談|Talk Shows
社交|幽默與開玩笑|Humor
娛樂|播客|Podcasts
社交|說故事技巧|Storytelling
檢核|第十七次檢核：道地口語|Checkpoint: Natural English
時事|媒體識讀|Media Literacy
時事|全球化|Globalization
文化|歷史故事|History
社交|道德兩難|Ethical Dilemmas
社交|抽象話題|Big Ideas
職場|人物訪談|Interviewing People
科技|網路安全|Online Safety
健康|醫學新知|Medical Advances
文化|各地口音：英、澳、美|Accents Around the World
檢核|第十八次檢核：中高級進階總複習|Checkpoint: B2+ Review"""),
 ("C1", "高級：流利與自信", """社交|辯論技巧|Debating
娛樂|TED 演講|TED Talks
社交|即興回答|Speaking Off the Cuff
社交|正式與非正式說法|Formal vs Informal
職場|說服力演講|Persuasive Speeches
職場|專業領域對話|Professional Fields
娛樂|文學與電影賞析|Film & Literature
時事|未來趨勢|Future Trends
文化|跨文化溝通|Cross-cultural Communication
檢核|第十九次檢核：高級表達|Checkpoint: Advanced
社交|細膩的情緒表達|Nuanced Feelings
時事|政策與社會|Policy & Society
科技|科技倫理|Tech Ethics
職場|職涯規劃|Career Planning
文化|藝術與人生|Art & Life
社交|深度訪談|In-depth Interviews
社交|自由對話（一）|Free Conversation I
社交|自由對話（二）|Free Conversation II
社交|我的英文故事|My English Story
檢核|最終檢核：流利口說|Final Checkpoint"""),
]
