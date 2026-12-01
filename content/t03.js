// Original speaking practice for lessons 41-60 (written for this app). Same format as t01.js.
// dr: sentence-pattern drills. f = frame with ___, z = Chinese frame, s = "fill|中文" lines.
// rp: role-play. who = partner, sc = scene, t = turns "partner line|你的任務（中文）|model answer|keywords"
//   keywords: comma = all groups needed, slash = any one of these words counts. Numbers can be written as words.
module.exports = [
{id:41,
dr:[{f:"Please take off your ___.", z:"請脫下你的___。", s:`shoes and belt|鞋子和皮帶
jacket and scarf|外套和圍巾
coat and hat|大衣和帽子
heavy jacket|厚外套
sweater and boots|毛衣和靴子`},
{f:"Do I need to take out my ___?", z:"我需要把___拿出來嗎？", s:`laptop and camera|筆電和相機
phone and wallet|手機和皮夾
water bottle|水壺
power bank|行動電源
keys and coins|鑰匙和零錢`}],
rp:{who:"機場安檢人員", sc:"你在國外機場過安檢，安檢人員一邊檢查一邊問你問題。", t:`Next, please. Do you have a laptop in your bag?|說有，並問需不需要拿出來|Yes, I do. Do I need to take it out?|yes/laptop,take/out
Yes, please put it in the tray. Any liquids?|說只有一小瓶水|Just a small bottle of water.|water/bottle
You need to empty it, please.|說好，並問要不要脫鞋|OK. Should I take off my shoes?|shoes,take/off/remove
No, you can keep them on. You're all set.|道謝，並問十二號登機門在哪裡|Thank you. Where is gate twelve?|gate,twelve/where
Go straight and turn right. It's a five-minute walk.|道謝|Thanks a lot!|thank/thanks`}},
{id:42,
dr:[{f:"Could I have ___, please?", z:"可以給我___嗎？", s:`a blanket and a pillow|一條毯子和一個枕頭
some more water|多一點水
another pair of headphones|另一副耳機
the chicken with rice|雞肉飯
a cup of hot tea|一杯熱茶`},
{f:"Would you mind ___?", z:"你介意___嗎？", s:`switching seats with me|跟我換座位
closing the window shade|把遮陽板拉下來
turning off the light|把燈關掉
moving your bag|把你的包包移開
helping me with this|幫我一下`}],
rp:{who:"空服員", sc:"你在長途班機上，空服員推著餐車來到你的座位旁。", t:`Hello. Would you like chicken with rice or beef with noodles?|選雞肉飯|Chicken with rice, please.|chicken
Sure. And what would you like to drink?|點柳橙汁，不要冰塊|Orange juice with no ice, please.|orange/juice,no/without
Here you are. Anything else?|說有點冷，想多要一條毯子|It's a little cold. Could I have a blanket, please?|blanket
Of course. I'll bring one right away.|道謝，並問洗手間在哪裡|Thank you. Where is the lavatory?|lavatory/restroom/toilet/bathroom
It's at the back, on the left.|道謝，並問幾點降落|Thanks. What time do we land?|time/when,land/arrive/landing`}},
{id:43,
dr:[{f:"I'm going to stay ___.", z:"我打算___。", s:`for five days|待五天
at a hotel downtown|住市中心的飯店
with my friend|住朋友家
for two weeks|待兩個星期
near the university|住在大學附近`},
{f:"I'm here ___.", z:"我是___。", s:`on vacation|來度假的
on business|來出差的
to visit my family|來探望家人的
to study English|來學英文的
for a conference|來參加研討會的`}],
rp:{who:"入境審查官", sc:"你剛下飛機，在入境審查櫃台把護照遞給審查官。", t:`Passport, please. What's the purpose of your visit?|說你是來度假的|I'm here on vacation.|vacation/holiday/travel/tourist/sightseeing
How long are you going to stay?|說你打算待十天|I'm going to stay for ten days.|ten,days/day
Where are you going to stay?|說你會住在市中心的飯店|I'm going to stay at a hotel downtown.|hotel
Do you have a return ticket?|說有，拿給他看|Yes, I do. Here it is.|yes/here/ticket
OK. Enjoy your stay.|道謝|Thank you very much.|thank/thanks`}},
{id:44,
dr:[{f:"I'd like ___ for two nights.", z:"我想要___，住兩晚。", s:`a double room|一間雙人房
a twin room|一間雙床房
a room with a view|一間有景觀的房間
a private room|一間獨立的房間
a bed in a shared room|多人房的一個床位`},
{f:"The room is ___.", z:"這間房間___。", s:`big enough for us|對我們來說夠大
not quiet enough|不夠安靜
too far from downtown|離市中心太遠
clean and bright|乾淨又明亮
too small for three|三個人住太小`}],
rp:{who:"民宿櫃台人員", sc:"你走進一間民宿，想問今晚還有沒有房間。", t:`Hi there. How can I help you?|問今晚還有沒有房間|Hi. Do you have any rooms available tonight?|room/rooms,tonight/available
Yes, we have a double room and a bed in a shared room.|問雙人房一晚多少錢|How much is the double room per night?|how,much/night
It's eighty dollars a night.|問有沒有含早餐|Does it include breakfast?|breakfast
Yes, breakfast is included.|問浴室是獨立的還是共用的|Is the bathroom private or shared?|bathroom,private/shared
It's private. Would you like to see the room?|說好，如果夠安靜，你要住兩晚|Yes, please. If it's quiet enough, I'll take it for two nights.|yes/please/quiet,two/nights/take/book`}},
{id:45,
dr:[{f:"It's a ___ suitcase.", z:"是一個___行李箱。", s:`large black|黑色的大
small red|紅色的小
medium-sized blue|藍色中型的
silver hard-shell|銀色硬殼的
big green|綠色的大`},
{f:"My flight has been ___.", z:"我的班機___。", s:`delayed for two hours|延誤了兩個小時
canceled because of the weather|因為天氣取消了
moved to tomorrow morning|改到明天早上了
delayed again|又延誤了
changed to gate nine|改到九號登機門了`}],
rp:{who:"機場行李服務櫃台人員", sc:"你在行李轉盤等了很久，行李一直沒出來，只好到行李服務櫃台。", t:`Hello. How can I help you?|說你的行李箱沒有到|Hi. My suitcase hasn't arrived.|suitcase/bag/luggage/baggage,arrived/arrive/come/lost/missing
I'm sorry about that. Which flight were you on?|說你搭的是從台北來的班機|I was on the flight from Taipei.|flight/from/taipei
Can you describe your suitcase?|說是黑色的大行李箱，上面有紅色的吊牌|It's a large black suitcase with a red tag.|black,red/tag/large/big
OK. Where are you staying?|說你會在市中心的飯店住五天|I'm staying at a hotel downtown for five days.|hotel,five/days/downtown
We'll deliver it to your hotel as soon as we find it.|問大概要多久|How long will it take?|how,long`}},
{id:46,
dr:[{f:"I'll take ___, please.", z:"我要___，謝謝。", s:`two of these|兩個這個
one of those|一個那個
three chicken skewers|三串雞肉串
ten steamed dumplings|十個蒸餃
a small bag of these|一小袋這個`},
{f:"Is it ___?", z:"這個___？", s:`very spicy|會很辣嗎
sweet or salty|是甜的還是鹹的
grilled or fried|是烤的還是炸的
made with pork|是豬肉做的嗎
enough for two|夠兩個人吃嗎`}],
rp:{who:"市集小吃攤老闆", sc:"你在國外的市集看到一個排很多人的小吃攤，想試試看。", t:`Hi! What can I get for you?|指著一盤東西，問這些叫什麼|What are these called?|what,called/these/this/name
Those are fried dumplings.|問裡面包什麼|What's in them?|what,in/inside
Pork and vegetables.|問會不會辣|Are they spicy?|spicy/hot
Just a little. How many would you like?|說你要兩份|I'll take two, please.|two
That's eight dollars.|問可不可以刷卡|Can I pay by card?|card/pay`}},
{id:47,
dr:[{f:"If I buy two, can you ___?", z:"如果我買兩個，可以___嗎？", s:`give me a discount|算我便宜一點
make it fifty dollars|算五十美元
wrap them for me|幫我包起來
give me one free|送我一個
take ten dollars off|便宜十美元`},
{f:"I'm looking for ___.", z:"我在找___。", s:`a gift for my mom|送媽媽的禮物
something handmade|手工做的東西
some postcards|一些明信片
a small souvenir|一個小紀念品
something not too expensive|不會太貴的東西`}],
rp:{who:"手工藝品攤老闆", sc:"你在觀光區的市集看到漂亮的手工杯子，想買來送人。", t:`Hello! Looking for something?|拿起一個杯子，問多少錢|How much is this cup?|how,much
That one is thirty dollars. It's handmade.|說有點貴，問能不能便宜一點|It's a little expensive. Can you give me a discount?|expensive/discount/cheaper/lower/less
Hmm. How many do you want?|說如果買兩個，可不可以算四十美元|If I buy two, can you make it forty?|two,forty
OK, forty for two. It's a deal!|請他幫你包起來|Great. Could you wrap them for me?|wrap/bag/box
Sure. That's forty dollars.|把錢給他並道謝|Here you are. Thank you!|here/thank/thanks`}},
{id:48,
dr:[{f:"I'd like to rent a car ___.", z:"我想租車，___。", s:`for three days|租三天
until Sunday night|租到星期天晚上
from Monday to Friday|從星期一租到星期五
for the weekend|週末用
with GPS and insurance|要有導航和保險`},
{f:"Can I ___?", z:"我可以___嗎？", s:`drop it off downtown|在市中心還車
return it a day early|提早一天還車
add another driver|多加一位駕駛
pay with a credit card|用信用卡付款
park here overnight|把車停在這裡過夜`}],
rp:{who:"租車公司櫃台人員", sc:"你在紐西蘭的機場租車櫃台，想租車自駕旅行。", t:`Good morning. How can I help you?|說你想租車，租四天|Hi. I'd like to rent a car for four days.|rent/car,four
Sure. Automatic or manual?|說要自排|Automatic, please.|automatic
No problem. Would you like full insurance?|說要，你想保全險|Yes, please. I'd like full insurance.|yes/insurance/please
OK. Where would you like to return the car?|說你想在市中心還車|I'd like to drop it off downtown.|downtown/city/center
That's fine. Here are your keys.|道謝，並問最近的加油站在哪裡|Thanks. Where's the nearest gas station?|gas/station/petrol`}},
{id:49,
dr:[{f:"We'll meet ___.", z:"我們___集合。", s:`in the hotel lobby|在飯店大廳
in front of the station|在車站前面
at eight thirty sharp|八點半準時
by the ticket office|在售票處旁邊
outside the museum|在博物館外面`},
{f:"The tour includes ___.", z:"行程包含___。", s:`lunch and drinks|午餐和飲料
a ferry ride|搭渡輪
the cable car ticket|纜車票
a local guide|當地導遊
free time for shopping|自由購物的時間`}],
rp:{who:"旅行社櫃台人員", sc:"你在當地的旅行社，想報名明天的市區一日遊。", t:`Hello! Are you interested in a tour?|說你想報名明天的市區導覽|Yes, I'd like to sign up for the city tour tomorrow.|sign/book/join,tour/tomorrow
Great. How many people?|說兩個人|Two people, please.|two
OK. It's forty dollars per person.|問有沒有包含午餐|Does it include lunch?|lunch
Yes, lunch and drinks are included.|問在哪裡集合、幾點集合|Where and what time do we meet?|where,time/when
In the hotel lobby at eight thirty. How would you like to pay?|說你要刷卡|I'll pay by card.|card/pay`}},
{id:50,
dr:[{f:"How was ___?", z:"___怎麼樣？", s:`your trip to Japan|你的日本之旅
the flight|這趟飛行
the food there|那裡的食物
the hotel room|飯店房間
the weather in London|倫敦的天氣`},
{f:"I can't wait to ___.", z:"我等不及要___了。", s:`go back|再回去
explore the city|探索這座城市
try the local food|試試當地的食物
unpack and rest|整理行李好好休息
see the photos|看照片`}],
rp:{who:"旅途中認識的朋友 Sophie", sc:"旅行結束後，你和旅途中認識的朋友 Sophie 視訊，聊這趟旅行。", t:`Hi! Are you back home now?|說對，你昨天回到台灣了|Yes, I got back to Taiwan yesterday.|back/home/taiwan
How was the rest of your trip?|說很棒，你玩得很開心|It was great. I had a great time.|great/good/wonderful/amazing/fun
Where did you stay in the last city?|說你住在市中心的青年旅館|I stayed at a hostel downtown.|hostel/hotel/guesthouse,stayed/stay/downtown
Nice. What was the best part?|說最棒的是食物和風景|The food and the scenery were the best.|food/scenery/view/people
Would you go back again?|說當然，你等不及要再去了|Definitely. I can't wait to go back.|wait/yes/back/sure/definitely`}},
{id:51,
dr:[{f:"I hurt my ___.", z:"我弄傷了___。", s:`left ankle|左腳踝
right knee|右膝蓋
lower back|下背
arm and shoulder|手臂和肩膀
neck and head|脖子和頭`},
{f:"You should ___.", z:"你應該___。", s:`see a doctor|去看醫生
rest for a few days|休息幾天
drink more water|多喝水
put some ice on it|冰敷一下
go to the hospital|去醫院`}],
rp:{who:"診所醫生", sc:"你在國外旅行時扭到腳，到當地的診所看醫生。", t:`Hello. What seems to be the problem?|說你的腳踝受傷了|I hurt my ankle.|ankle/foot/leg,hurt/hurts/pain/sprained/twisted
I see. How did it happen?|說你昨天在樓梯上跌倒|I fell on the stairs yesterday.|fell/fall,stairs/yesterday
Let me take a look. Does it hurt when I touch it here?|說會，很痛|Yes, it hurts a lot.|hurts/yes/hurt/painful
It's a sprain. It's not serious, but you should rest.|問你還可以走路嗎|Can I still walk?|walk
Yes, but you shouldn't walk too much for three days.|問需不需要吃藥|Do I need any medicine?|medicine/pills/painkillers/drug/drugs`}},
{id:52,
dr:[{f:"This place is ___.", z:"這個地方___。", s:`as lively as Taipei|和台北一樣熱鬧
not as crowded as before|沒有以前那麼擠
more peaceful than downtown|比市中心寧靜
the same as last year|和去年一樣
safer than I thought|比我想的安全`},
{f:"I prefer ___.", z:"我比較喜歡___。", s:`this one|這一個
the traditional market|傳統市場
the smaller room|比較小的那間房間
a quiet place|安靜的地方
the more affordable one|比較實惠的那一個`}],
rp:{who:"房屋仲介 Mr. Lee", sc:"你在看兩間出租公寓，仲介帶你看完之後問你的想法。", t:`So, you've seen both apartments. Which one do you like better?|說你比較喜歡第二間|I prefer the second one.|second/two/prefer
Good choice. It's more spacious and more modern.|問它跟第一間一樣安靜嗎|Is it as quiet as the first one?|quiet/noisy/peaceful
Yes, it's just as quiet. The street is very peaceful.|問它貴多少|How much more expensive is it?|how,much/more/expensive
Only fifty dollars more a month.|問它離車站有沒有比較近|Is it closer to the station?|closer/near/nearer/station
Yes, it's a five-minute walk. Would you like to take it?|說好，你要第二間|Yes, I'll take the second one.|take/yes/second/ok/okay/sure`}},
{id:53,
dr:[{f:"Could you ___, please?", z:"可以請你___嗎？", s:`keep an eye on my bag|幫我看一下包包
give me a hand|幫我一下
hold this for a second|幫我拿一下這個
save a seat for me|幫我留個位子
take a photo of us|幫我們拍張照`},
{f:"Do you know where ___ is?", z:"你知道___在哪裡嗎？", s:`the nearest restroom|最近的洗手間
the bus stop|公車站
the ticket office|售票處
the nearest ATM|最近的提款機
the subway entrance|地鐵入口`}],
rp:{who:"車站裡的路人", sc:"你在國外的大車站迷路了，手機也快沒電，只好開口問路人。", t:`Oh, hello. Can I help you?|說不好意思打擾，你迷路了|Sorry to bother you. I'm lost.|sorry/bother/excuse,lost
No problem. Where do you want to go?|問他知不知道售票處在哪裡|Do you know where the ticket office is?|ticket,office/where
It's upstairs, next to the coffee shop.|再問最近的洗手間在哪裡|And where is the nearest restroom?|restroom/toilet/bathroom
It's right behind you. Anything else?|說你的手機快沒電了，問可不可以借充電器|My phone is almost dead. Could I borrow your charger?|borrow/use,charger/phone
Sure, here you go.|好好道謝|Thanks. I really appreciate it.|thank/thanks/appreciate`}},
{id:54,
dr:[{f:"Can you send me ___?", z:"你可以把___傳給我嗎？", s:`that photo|那張照片
the address|地址
your email address|你的電子郵件地址
the link|連結
the name of the restaurant|那家餐廳的名字`},
{f:"Text me when you ___.", z:"你___的時候傳訊息給我。", s:`get home|到家
arrive at the hotel|到飯店
come to Taiwan|來台灣
have free time|有空
land in Tokyo|在東京降落`}],
rp:{who:"旅途中認識的朋友 Daniel", sc:"旅行的最後一晚，你和在青年旅館認識的 Daniel 道別。", t:`I can't believe it's our last night here.|說你也是，並說要保持聯絡|Me neither. Let's keep in touch.|keep/stay,touch
Definitely. Are you on social media?|說有，問可不可以加他|Yes, I am. Can I add you?|add/follow
Sure. My username is Daniel Travels.|請他拼出來|How do you spell that?|spell
D, A, N, I, E, L, then travels. Did you find me?|說找到了，你今晚會把照片傳給他|Got it. I'll send you the photos tonight.|send,photos/photo/pictures/tonight
Thanks! Text me when you get home.|說你會，並祝他旅途平安|I will. Have a safe trip!|will/sure,trip/safe/journey`}},
{id:55,
dr:[{f:"First, ___.", z:"首先，___。", s:`boil the water|把水煮開
chop the onions|把洋蔥切碎
heat the pan|熱鍋
wash the vegetables|洗菜
mix the eggs|把蛋打散`},
{f:"Then, add ___.", z:"然後加___。", s:`the noodles|麵
a little salt|一點鹽
two eggs|兩顆蛋
some soy sauce|一些醬油
the chopped garlic|切碎的大蒜`}],
rp:{who:"來你家吃飯的朋友 Julia", sc:"外國朋友 Julia 來你家吃飯，很喜歡你做的番茄炒蛋，想學怎麼做。", t:`This is so good! What's in it?|說是番茄和蛋|Just tomatoes and eggs.|tomato,egg/eggs
That's it? How do you make it?|說第一步：先把番茄切片|First, slice the tomatoes.|first/slice/cut,tomato/tomatoes
OK. And then?|說然後把蛋打散，倒進平底鍋|Then, mix the eggs and pour them into a pan.|eggs/egg,pan/pour/mix
Got it. What's next?|說接著加番茄，炒兩分鐘|After that, add the tomatoes and stir-fry for two minutes.|add/tomatoes/tomato,two/minutes/fry
Sounds easy! How long does it take?|說大概十分鐘|It takes about ten minutes.|ten,minutes/minute`}},
{id:56,
dr:[{f:"Tomorrow it might ___.", z:"明天可能會___。", s:`rain all day|下一整天的雨
be very windy|風很大
get much colder|變冷很多
be sunny and warm|晴朗又溫暖
snow in the mountains|在山上下雪`},
{f:"You'd better bring ___.", z:"你最好帶___。", s:`an umbrella|一把雨傘
a warm jacket|一件保暖的外套
some sunscreen|一些防曬乳
a raincoat and boots|雨衣和雨鞋
a hat and sunglasses|帽子和太陽眼鏡`}],
rp:{who:"要來台灣玩的朋友 Tom", sc:"外國朋友 Tom 下星期要來台灣，打電話問你天氣和要帶什麼。", t:`Hey! I'm packing for Taiwan. What's the weather like?|說很熱，大概三十度|It's hot, about thirty degrees.|hot/warm,thirty/degrees
Wow. Does it rain a lot?|說下午可能會下雨|It might rain in the afternoon.|rain/rainy
So what should I bring?|說他最好帶一把雨傘|You'd better bring an umbrella.|umbrella
OK. Is it cold at night?|說晚上有點涼，要帶一件外套|It gets a little chilly at night. Bring a jacket.|jacket/chilly/cold/cool
Got it. Anything else?|提醒他別忘了防曬乳|Don't forget your sunscreen!|sunscreen/sun`}},
{id:57,
dr:[{f:"Are there any ___ left?", z:"還有___嗎？", s:`cheap tickets|便宜的票
window seats|靠窗的座位
double rooms|雙人房
front-row seats|第一排的座位
tables for two|兩人的桌位`},
{f:"Two tickets for ___, please.", z:"兩張___的票，謝謝。", s:`the eight o'clock show|八點那場表演
tonight's game|今晚比賽
the Saturday concert|星期六演唱會
the next ferry|下一班渡輪
tomorrow afternoon|明天下午`}],
rp:{who:"劇院售票處人員", sc:"你在國外想看一場音樂劇，到劇院售票處買今晚的票。", t:`Good evening. How can I help you?|問今晚的表演還有沒有票|Are there any tickets left for tonight's show?|tickets/ticket,tonight/left/show
Yes, there are a few left. How many would you like?|說兩張|Two, please.|two
I have two seats in row five for eighty dollars each.|問有沒有便宜一點的|Do you have anything cheaper?|cheaper/cheap/less/lower
Yes, row twenty is forty dollars each.|說你要這兩張，並問表演幾點開始|I'll take those. What time does the show start?|take/those/ok/okay,time/when/start
At seven thirty. That's eighty dollars in total.|問可不可以刷卡|Can I pay by card?|card/pay`}},
{id:58,
dr:[{f:"Can I ___ here?", z:"我可以在這裡___嗎？", s:`take photos|拍照
leave my bag|寄放包包
use my phone|用手機
sit down|坐下來
rent an audio guide|租語音導覽`},
{f:"You're not allowed to ___.", z:"不可以___。", s:`use flash|使用閃光燈
touch the paintings|觸摸畫作
eat or drink inside|在裡面吃東西或喝飲料
bring large bags|帶大包包
take videos here|在這裡錄影`}],
rp:{who:"博物館服務台人員", sc:"你到國外一間有名的博物館，在服務台買票。", t:`Welcome to the City Museum. How many tickets?|說兩張|Two tickets, please.|two
That's twenty dollars. Would you like an audio guide?|問有沒有中文的|Do you have one in Chinese?|chinese
Yes, we do. Here you are.|問裡面可不可以拍照|Can I take photos inside?|photos/photo/pictures/picture
Yes, but no flash, please.|問包包可以放在哪裡|Where can I leave my bag?|bag/locker,where/leave/put
The lockers are on your left.|道謝，並問今天幾點關門|Thanks. What time do you close today?|time/when,close/closing`}},
{id:59,
dr:[{f:"Someone stole my ___.", z:"有人偷了我的___。", s:`wallet and phone|皮夾和手機
black backpack|黑色背包
passport and cash|護照和現金
new camera|新相機
credit cards|信用卡`},
{f:"I was ___ when it happened.", z:"事情發生的時候，我正在___。", s:`taking a photo|拍照
waiting for the bus|等公車
buying a ticket|買票
sleeping on the train|火車上睡覺
walking to the hotel|走路回飯店`}],
rp:{who:"警察局的警員", sc:"你在國外旅行時皮夾被偷了，到警察局報案。", t:`Hello. What can I do for you?|說有人偷了你的皮夾|Someone stole my wallet.|wallet,stole/stolen/steal/theft/lost
I'm sorry to hear that. When did it happen?|說大概一個小時前|About an hour ago.|hour/ago
Where were you, and what were you doing?|說你在車站前面拍照|I was taking photos in front of the station.|station,photos/photo/pictures/taking
I see. What was in the wallet?|說有一些現金和兩張信用卡|Some cash and two credit cards.|cash/money,cards/card
OK. Please fill out this form. We'll call you if we find it.|道謝，並問他知不知道大使館在哪裡|Thank you. Do you know where the embassy is?|embassy/office`}},
{id:60,
dr:[{f:"I want to ___.", z:"我想要___。", s:`improve my English|提升我的英文
speak more fluently|說得更流利
make fewer mistakes|少犯一點錯
sound more confident|聽起來更有自信
practice every day|每天練習`},
{f:"Last year I ___.", z:"去年我___。", s:`was too nervous to speak|緊張到不敢開口
started learning English|開始學英文
traveled abroad alone|一個人出國旅行
couldn't order in English|沒辦法用英文點餐
met a lot of new friends|認識了很多新朋友`}],
rp:{who:"語言交換的朋友 Chris", sc:"你和語言交換的朋友 Chris 聊天，他對你學英文的過程很好奇。", t:`Your English is really good! How do you practice?|說你每天練習口說|I practice speaking every day.|practice/practicing/speak/speaking,day/every
That's great. Do you feel different now?|說你現在比較有自信了|Yes, I feel more confident now.|confident/better/nervous
I can tell. Do you want me to correct your mistakes?|說好，請他糾正你|Yes, please correct me.|correct/yes/please
Sure. So what's your next goal?|說明年你要一個人出國旅行|Next year, I'm going to travel abroad alone.|travel/trip,abroad/alone/next/year
Wow, you can do it. Practice makes perfect!|道謝|Thank you so much!|thank/thanks`}},
];
