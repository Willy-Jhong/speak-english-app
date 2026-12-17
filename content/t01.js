// Original speaking practice for lessons 1-20 (written for this app).
// dr: sentence-pattern drills. f = frame with ___, z = Chinese frame, s = "fill|中文" lines.
// rp: role-play. who = partner, sc = scene, t = turns "partner line|你的任務（中文）|model answer|keywords"
//   keywords: comma = all groups needed, slash = any one of these words counts.
module.exports = [
{id:1,
dr:[{f:"I'm originally from ___.", z:"我老家在___。", s:`Taichung|台中
a small town in Taiwan|台灣的一個小鎮
Kaohsiung, in the south|南部的高雄
Hualien, on the east coast|東岸的花蓮
Taipei, but I live in Hsinchu now|台北，但我現在住新竹`},
{f:"I work ___. How about you?", z:"我___。你呢？", s:`in sales|做業務
for a tech company|在一家科技公司上班
at a bank|在銀行上班
in a hospital|在醫院工作
from home most days|大部分時間在家工作`}],
rp:{who:"飛機上坐你旁邊的乘客", sc:"長途飛機上，旁邊的人主動跟你聊天。", t:`Hi there! Is this your first time going to Seattle?|說不是，這是你第二次去|No, it's my second time.|second/two,time
Oh, nice. Where are you from?|說你來自台灣，住在台北|I'm from Taiwan. I live in Taipei.|taiwan,taipei/live
Cool! What do you do?|說你的工作（例如工程師）|I'm an engineer. I work for a tech company.|i,am/work
That sounds interesting. Are you traveling for work?|說是出差，然後反問對方|Yes, it's a business trip. How about you?|business/work,you
I'm visiting my sister. Well, it was nice talking to you!|說很高興跟他聊天|Nice talking to you too!|nice/great,talking/meet/meeting`}},
{id:2,
dr:[{f:"Can I get a ___, please?", z:"可以給我一杯___嗎？", s:`small latte|小杯拿鐵
large iced americano|大杯冰美式
medium hot chocolate|中杯熱可可
green tea with no sugar|無糖綠茶
cappuccino with oat milk|燕麥奶卡布奇諾`},
{f:"I'd like it ___.", z:"我要___。", s:`to go|外帶
for here|內用
with less ice|少冰
with an extra shot|多加一份濃縮
a little sweeter|甜一點`}],
rp:{who:"咖啡店店員", sc:"你走進一家咖啡店，排到你了。", t:`Hi! What can I get for you today?|點一杯中杯拿鐵|Can I get a medium latte, please?|medium,latte
Sure. Hot or iced?|說要冰的|Iced, please.|iced/ice/cold
For here or to go?|說要外帶|To go, please.|go
Can I get a name for the order?|說你的名字|It's {name}.|it/name/my/{name}
That'll be four fifty. Cash or card?|說刷卡，並問可不可以用手機付款|Card, please. Can I pay with my phone?|card,phone/apple/pay`}},
{id:3,
dr:[{f:"I'll have the ___, please.", z:"我要點___。", s:`steak, medium rare|三分熟牛排
chicken salad|雞肉沙拉
soup of the day|今日例湯
fish and chips|炸魚薯條
vegetarian pasta|素食義大利麵`},
{f:"Could we get ___?", z:"可以給我們___嗎？", s:`the check|帳單
some more water|多一點水
a table by the window|靠窗的位子
two more plates|多兩個盤子
a box for this|打包盒`}],
rp:{who:"餐廳服務生", sc:"你和朋友兩個人走進一家餐廳。", t:`Good evening! Do you have a reservation?|說沒有，要兩個人的位子|No, we don't. A table for two, please.|two/2,table
Right this way. Can I get you something to drink?|點兩杯水和一杯啤酒|Two waters and one beer, please.|water/waters,beer
Are you ready to order?|問他推薦什麼|Yes. What do you recommend?|recommend/suggest/good
The salmon is really popular.|說好，你要點鮭魚|Sounds good. I'll have the salmon.|salmon
How was everything?|說很好吃，並要帳單|It was delicious. Could we get the check, please?|check/bill`}},
{id:4,
dr:[{f:"How much is ___?", z:"___多少錢？", s:`this bag|這個包包
that watch|那支手錶
the blue one|藍色那個
this one on sale|這個特價品
it with tax|含稅`},
{f:"Do you have ___?", z:"你們有___嗎？", s:`a cheaper one|便宜一點的
this in black|這款黑色的
any discounts today|今日折扣
a bigger size|大一點的尺寸
a gift box|禮盒`}],
rp:{who:"商店店員", sc:"你在國外的一家小店看到一個喜歡的錢包。", t:`Hi! Can I help you find anything?|說你只是看看，然後問這個錢包多少錢|I'm just looking. How much is this wallet?|how,much
It's sixty dollars.|說有點貴，問有沒有便宜一點的|That's a bit expensive. Do you have a cheaper one?|expensive/cheaper/cheap
This one is forty dollars, and it's on sale today.|問能不能刷卡|Great. Can I pay by card?|card
Sure. Would you like a bag?|說不用，謝謝|No, thanks. I don't need a bag.|no/nope/need/fine
Here's your receipt. Have a nice day!|說謝謝，你也是|Thanks, you too!|thank/thanks,you`}},
{id:5,
dr:[{f:"Can I try ___ on?", z:"我可以試穿___嗎？", s:`this jacket|這件外套
these jeans|這件牛仔褲
the black one|黑色那件
a smaller size|小一號的
both of them|這兩件`},
{f:"It's too ___.", z:"太___了。", s:`big|大
tight|緊
long|長
short|短
expensive|貴`}],
rp:{who:"服飾店店員", sc:"你在服飾店看到一件喜歡的外套。", t:`Hi! Are you looking for anything special?|說你在找一件冬天的外套|Yes, I'm looking for a winter jacket.|jacket/coat
How about this one? It's very warm.|問有沒有中號（medium）|I like it. Do you have it in a medium?|medium
Yes, here you go.|問可以試穿嗎|Can I try it on?|try
How does it fit?|說有點太緊，要大一號|It's a little tight. Can I try a large?|tight/small,large/bigger
This one looks great on you!|說你要買這件|Thanks. I'll take it.|take/buy`}},
{id:6,
dr:[{f:"How do I get to ___?", z:"___要怎麼去？", s:`the train station|火車站
the nearest MRT station|最近的捷運站
the city museum|市立博物館
this hotel|這間飯店
the night market|夜市`},
{f:"Is it ___?", z:"它___嗎？", s:`far from here|離這裡遠
within walking distance|走路可以到
on this street|在這條街上
next to the bank|在銀行旁邊
across from the park|在公園對面`}],
rp:{who:"路上的行人", sc:"你在國外迷路了，攔住一位路人。", t:`Hi, can I help you? You look lost.|說是，問火車站怎麼走|Yes, how do I get to the train station?|train,station
Go straight for two blocks, then turn left.|跟他確認：直走兩條街再左轉|Two blocks, then turn left?|two/2,left
That's right. It's next to a big bank.|問用走的要多久|How long does it take to walk?|how,long/far
About ten minutes.|說謝謝他的幫忙|Thank you so much for your help!|thank/thanks
No problem. Have a good trip!|說謝謝，再見|Thanks, bye!|thank/thanks/bye`}},
{id:7,
dr:[{f:"Could you take me to ___?", z:"可以載我到___嗎？", s:`the airport|機場
this address|這個地址
the Hilton Hotel|希爾頓飯店
the city center|市中心
Terminal 2|第二航廈`},
{f:"How long does it take to get to ___?", z:"到___要多久？", s:`the airport|機場
the train station|火車站
the beach|海邊
the next stop|下一站
my hotel|我的飯店`}],
rp:{who:"計程車司機", sc:"你在國外坐上一台計程車。", t:`Hi! Where to?|說要去中央飯店|Hi, could you take me to the Central Hotel?|central,hotel
Sure. Do you have the address?|說有，給他看你的手機|Yes, here it is on my phone.|yes/here,phone
OK, got it.|問到那裡要多久|How long does it take to get there?|how,long
About twenty minutes, if the traffic is OK.|說你在趕時間，請他開快一點|I'm in a hurry. Could you go a bit faster?|hurry/rush/late,faster/quick
Here we are. That's thirty-two dollars.|給他錢並說不用找了|Here's forty. Keep the change.|keep,change`}},
{id:8,
dr:[{f:"Could I have ___?", z:"我可以要___嗎？", s:`a window seat|靠窗座位
an aisle seat|靠走道座位
a seat near the front|前面一點的座位
two seats together|兩個連在一起的位子
a luggage tag|一張行李吊牌`},
{f:"What time does ___?", z:"___是幾點？", s:`boarding start|開始登機
the flight leave|班機起飛
the gate close|登機門關閉
the shuttle come|接駁車來
the lounge open|貴賓室開門`}],
rp:{who:"航空公司櫃台人員", sc:"你在機場報到櫃台。", t:`Good morning! Where are you flying today?|說你要飛東京，給他護照|I'm flying to Tokyo. Here's my passport.|tokyo,passport
Thank you. Do you have any bags to check?|說有一件|Yes, just one.|one/1
Please put it on the scale. Window or aisle?|說要靠走道|Aisle, please.|aisle
Here's your boarding pass. Your gate is B12.|問幾點開始登機|What time does boarding start?|time,boarding/board
Boarding starts at 9:40. Have a nice flight!|說謝謝|Thank you!|thank/thanks`}},
{id:9,
dr:[{f:"I have a reservation under ___.", z:"我用___訂了房。", s:`{fullname}|「{fullname}」這個名字
the name Chen|陳這個姓
my company's name|我公司的名字
two names|兩個名字
this email|這個電子信箱`},
{f:"Is there ___?", z:"___嗎？", s:`free Wi-Fi in the room|房間裡有免費無線網路
a gym in the hotel|飯店裡有健身房
a bus to the airport|有去機場的巴士
a restaurant nearby|附近有餐廳
a safe in the room|房間裡有保險箱`}],
rp:{who:"飯店櫃台人員", sc:"你到了飯店，準備辦入住。", t:`Good evening! Welcome to the Park Hotel. Checking in?|說是，你用自己的名字訂了房|Yes, I have a reservation under {fullname}.|reservation/booking/booked/under
Let me see... Two nights, a double room?|說對|Yes, that's right.|yes/right/correct
May I see your passport, please?|說好，這是護照|Sure, here you are.|here/sure
You're in room 1205.|問早餐是幾點|What time is breakfast?|breakfast
From 7 to 10, on the second floor.|問 Wi-Fi 密碼|What's the Wi-Fi password?|wifi/wi/password`}},
{id:10,
dr:[{f:"Sorry, could you ___?", z:"不好意思，可以___嗎？", s:`say that again|再說一次
speak more slowly|說慢一點
write it down|寫下來
spell that for me|幫我拼出來
show me on the map|在地圖上指給我看`},
{f:"Excuse me, where is ___?", z:"請問___在哪裡？", s:`the restroom|廁所
the exit|出口
the bus stop|公車站
the information desk|服務台
the elevator|電梯`}],
rp:{who:"機場服務台人員", sc:"你剛到國外機場，第一次自己問路、問交通。", t:`Hi, how can I help you?|問怎麼去市中心|Hi, how do I get to the city center?|city/downtown,center/how
You can take the express train or a taxi.|請他說慢一點|Sorry, could you speak more slowly?|slowly/slow
Sure. Take... the... express... train.|問火車要多久|How long does the train take?|how,long
About thirty minutes. The station is downstairs.|問可以在哪裡買票|Where can I buy a ticket?|where,ticket
At the machines next to the station.|說謝謝，非常有幫助|Thank you. That's very helpful!|thank/thanks`}},
{id:11,
dr:[{f:"I'm calling to ___.", z:"我打來是想___。", s:`book a table|訂位
make an appointment|預約
change my reservation|改我的預約
cancel my booking|取消訂位
ask about your hours|問營業時間`},
{f:"Is ___ OK?", z:"___可以嗎？", s:`seven o'clock|七點
Saturday night|星期六晚上
tomorrow morning|明天早上
a table for four|四個人的位子
next Monday|下星期一`}],
rp:{who:"餐廳接電話的人", sc:"你打電話到餐廳訂位。", t:`Good afternoon, Bella Pasta. How can I help you?|說你打來訂位|Hi, I'm calling to book a table.|book/reserve/reservation,table
Sure. For what day and time?|說星期六晚上七點|This Saturday at seven, please.|saturday,seven/7
And how many people?|說四個人|Four people.|four/4
Can I have your name, please?|說你的名字，並請他再說一次確認|It's {name}. Could you repeat the booking, please?|{name}/name/repeat/check/booking
Of course. A table for four, Saturday at seven, under {name}.|說謝謝，到時候見|Great, thanks. See you then!|thank/thanks/see`}},
{id:12,
dr:[{f:"I have ___.", z:"我___。", s:`a headache|頭痛
a sore throat|喉嚨痛
a fever|發燒
a bad cough|咳得很嚴重
a stomachache|胃痛`},
{f:"I've had it since ___.", z:"從___開始就這樣。", s:`yesterday|昨天
Monday|星期一
last week|上週
this morning|今天早上
last night|昨天晚上`}],
rp:{who:"醫生", sc:"你在國外不舒服，去診所看醫生。", t:`Hello, what seems to be the problem?|說你喉嚨痛又發燒|I have a sore throat and a fever.|throat/sore,fever
How long have you had it?|說已經兩天了|For two days.|two/2,days/day
Do you have a cough?|說有一點|Yes, a little.|yes/little/bit
OK. I'll give you some medicine. Are you allergic to anything?|說你沒有過敏|No, I'm not allergic to anything.|no/not,allergic
Take this three times a day after meals.|確認：一天三次飯後|Three times a day, after meals?|three/3,times/day
That's right. Get some rest and drink lots of water.|說謝謝醫生|Thank you, doctor.|thank/thanks`}},
{id:13,
dr:[{f:"Do you have something for ___?", z:"有沒有治___的藥？", s:`a cold|感冒
a headache|頭痛
an upset stomach|腸胃不舒服
allergies|過敏
mosquito bites|蚊蟲咬傷`},
{f:"How often should I ___?", z:"我應該多久___一次？", s:`take it|吃
use this cream|擦這個藥膏
change the bandage|換繃帶
take these pills|吃這些藥丸
use the spray|用這個噴劑`}],
rp:{who:"藥師", sc:"你在國外的藥局，想買感冒藥。", t:`Hi, what can I do for you?|問有沒有治感冒的藥|Do you have something for a cold?|something/medicine,cold
What are your symptoms?|說你流鼻水和喉嚨痛|I have a runny nose and a sore throat.|runny/nose,throat/sore
This one is good for both.|問一天吃幾次|How often should I take it?|how,often/many
Two tablets, twice a day.|問會不會想睡|Will it make me sleepy?|sleepy/drowsy/sleep
It might, so don't drive after taking it.|說好，你要買這個|OK, I'll take it. Thanks.|take/buy`}},
{id:14,
dr:[{f:"Do you want to ___?", z:"你想要___嗎？", s:`grab dinner on Friday|星期五吃個晚餐
go hiking this weekend|這週末去爬山
watch a movie tonight|今晚看電影
come to my birthday party|來我的生日派對
get coffee after work|下班喝咖啡`},
{f:"I'd love to, but ___.", z:"我很想去，但是___。", s:`I have to work|我要上班
I already have plans|我已經有約了
I'm not feeling well|我不太舒服
I'm busy that day|那天我很忙
I'll be out of town|我那時候人在外地`}],
rp:{who:"外國同事 Amy", sc:"下班前，你想約同事出去。", t:`Hey, what's up?|問她星期五晚上有沒有空|Hey Amy, are you free on Friday night?|free,friday
I think so. Why?|約她去吃泰國菜|Do you want to get Thai food together?|thai/food/dinner/eat
Sounds great! What time?|提議七點|How about seven?|seven/7
Hmm, I finish work late on Fridays. Can we make it eight?|說沒問題，八點見|Sure, eight is fine.|eight/8
Where should we meet?|說在捷運站外面見|Let's meet outside the MRT station.|meet,station/mrt`}},
{id:15,
dr:[{f:"Last weekend I ___.", z:"上週末我___。", s:`went hiking|去爬山
visited my parents|去看我爸媽
watched a movie|看了一部電影
stayed home and relaxed|待在家放鬆
tried a new restaurant|試了一家新餐廳`},
{f:"I'm really into ___.", z:"我真的很迷___。", s:`cooking|做菜
running|跑步
K-dramas|韓劇
photography|攝影
board games|桌遊`}],
rp:{who:"外國同事 Tom", sc:"星期一早上在辦公室，同事跟你聊週末。", t:`Morning! How was your weekend?|說很不錯，你去爬山|It was great. I went hiking.|went/go,hiking/hike
Oh nice, where did you go?|說你去了陽明山|I went to Yangmingshan.|went/go
Was it crowded?|說有一點，但風景很美|A little, but the view was beautiful.|little/bit,view/beautiful
Do you go hiking a lot?|說你很喜歡，大概每個月一次|Yes, I'm really into it. About once a month.|month/often/once
Cool. Maybe I can join you next time!|說好啊，然後反問他週末做什麼|Sure! What did you do this weekend?|what,you
I just stayed home and watched Netflix.|說聽起來很放鬆|That sounds relaxing.|sounds/nice/relaxing`}},
{id:16,
dr:[{f:"It's ___ today, isn't it?", z:"今天___，對吧？", s:`really hot|真的很熱
so cold|好冷
pretty windy|風滿大的
super humid|超潮濕
a beautiful day|天氣真好`},
{f:"How's ___ going?", z:"___還順利嗎？", s:`work|工作
your new job|新工作
the project|那個專案
your week|這週
the move|搬家`}],
rp:{who:"在電梯遇到的外國同事", sc:"你在公司電梯遇到別部門的同事。", t:`Hi! Crazy weather today, huh?|說是啊，今天超熱的，對吧|Yeah, it's really hot today, isn't it?|hot
I know. I'm melting! How's your week going?|說很忙但還不錯，然後反問|Busy, but good. How about you?|busy/good,you
Not bad. I'm getting ready for a trip.|問他要去哪裡|Oh, nice! Where are you going?|where
To Japan next week.|說聽起來好棒，祝他玩得開心|That sounds amazing. Have a great trip!|have/enjoy,trip/time/fun
Thanks! Oh, this is my floor. See you around!|說待會見|See you later!|see/bye`}},
{id:17,
dr:[{f:"I work for ___.", z:"我在___工作。", s:`a small design company|一家小設計公司
a big tech company|一家大型科技公司
the government|政府機關
a hospital in Taipei|台北的一家醫院
a Japanese company|一家日本公司`},
{f:"I'm in charge of ___.", z:"我負責___。", s:`sales in Asia|亞洲業務
our social media|社群媒體
customer service|客服
new projects|新專案
a team of five|一個五人團隊`}],
rp:{who:"在交流活動認識的外國人", sc:"在一個交流活動上，對方問你的工作。", t:`So, what do you do?|說你是工程師|I'm an engineer.|engineer/am/work/job
Oh cool. Who do you work for?|說你在一家科技公司工作|I work for a tech company in Hsinchu.|work,company
What do you do there exactly?|說你負責測試新產品|I'm in charge of testing new products.|charge/responsible/test
Do you like it?|說喜歡，但有時候很忙|I like it, but it's sometimes really busy.|like,busy
How long have you been there?|說大概五年|About five years.|five/5,years/year`}},
{id:18,
dr:[{f:"I'm afraid ___.", z:"不好意思，恐怕___。", s:`there's no hot water|沒有熱水
the air conditioner isn't working|冷氣壞了
this isn't what I ordered|這不是我點的
my room is too noisy|我的房間太吵
the TV doesn't work|電視不能看`},
{f:"Could you please ___?", z:"可以麻煩你___嗎？", s:`send someone up|派人上來
change my room|幫我換房間
check it again|再檢查一次
bring me another one|再給我一個
fix it today|今天修好`}],
rp:{who:"飯店櫃台", sc:"你打電話到飯店櫃台，房間有問題。", t:`Front desk, how may I help you?|說你是 805 房，沒有熱水|Hi, this is room 805. I'm afraid there's no hot water.|805/eight,hot,water
I'm very sorry about that.|請他派人上來看|Could you please send someone up to check?|send/someone/check
Of course. Someone will be there in fifteen minutes.|問可不可以快一點，你等一下要出門|Could they come sooner? I need to go out soon.|sooner/faster/quick
I'll ask them to come right away.|說謝謝，並問如果修不好能不能換房|Thanks. If it can't be fixed, can I change rooms?|change/move,room/rooms
Yes, of course. Again, sorry for the trouble.|說沒關係，謝謝幫忙|That's OK. Thanks for your help.|thank/thanks,ok/okay/fine/help`}},
{id:19,
dr:[{f:"Where can I find ___?", z:"___在哪裡？", s:`the milk|牛奶
paper towels|廚房紙巾
gluten-free bread|無麩質麵包
the frozen food|冷凍食品
batteries|電池`},
{f:"Do you have any ___?", z:"你們有___嗎？", s:`low-fat milk|低脂牛奶
smaller bags|小一點的袋子
fresh fruit|新鮮水果
oat milk|燕麥奶
cold drinks|冷飲`}],
rp:{who:"超市店員和收銀員", sc:"你在國外超市買東西。", t:`Hi! Do you need any help?|問雞蛋在哪裡|Yes, where can I find the eggs?|where,eggs/egg
Aisle five, next to the milk.|問有沒有燕麥奶|Thanks. Do you have any oat milk?|oat,milk
Yes, it's on the top shelf.|（到了收銀台）說你要結帳|Hi, I'd like to pay for these.|pay
Do you have a membership card?|說沒有|No, I don't.|no/nope/don't have/not have/not yet/none
Do you need a bag? It's ten cents.|說要一個|Yes, one bag, please.|yes/one/1,bag`}},
{id:20,
dr:[{f:"I'd rather ___.", z:"我比較想___。", s:`stay in tonight|今晚待在家
take the train|搭火車
eat something light|吃清淡一點的
go next week|下週再去
meet in the afternoon|下午見面`},
{f:"Why don't we ___?", z:"我們何不___？", s:`try that new café|試試那家新咖啡店
meet a bit later|晚一點見
split the bill|平分帳單
take a taxi|搭計程車
go on Sunday instead|改成星期天去`}],
rp:{who:"你的朋友 Jake", sc:"你感冒了，打電話給朋友改約。", t:`Hey! Are we still on for dinner tomorrow?|說不好意思，你感冒了|I'm so sorry, but I have a bad cold.|sorry,cold/sick
Oh no! Are you OK?|說還好，但你想在家休息|I'm OK, but I'd rather stay home and rest.|rather/want/stay,home/rest
Of course. Let's do it another time.|提議改到下週六|Why don't we meet next Saturday instead?|next,saturday
Sure. Pizza or Japanese?|說你比較想吃日本料理|I'd rather have Japanese.|japanese
Great. I'll book a table. Get well soon!|說謝謝他，下週見|Thanks, Jake. See you next week!|thank/thanks,see/week`}}
];
