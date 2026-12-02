// Lessons 21-40: everyday communication, part two (A1). Same pipe-separated rows as b01.js.
// w: en|pos|zh|example|example_zh  ph: en|zh|example  g.x: en|zh  g.q: stem|answer|wrong1|wrong2|explain  sh: en|zh (dialogue lines)  sp: prompt|model
module.exports = [
{id:21, goal:"能問時間、約見面的時間，遲到時會道歉並說明原因。",
w:`on time|phr.|準時|The train left on time.|火車準時開了。
early|adj./adv.|早的；提早|I got to the office early today.|我今天提早到辦公室。
quarter|n.|一刻鐘（十五分鐘）|It's a quarter past six.|現在六點十五分。
half past|phr.|……點半|Let's meet at half past seven.|我們七點半見。
noon|n.|中午十二點|The shop opens at noon.|這家店中午十二點開門。
midnight|n.|午夜十二點|I went to bed after midnight.|我過了午夜才睡。
alarm|n.|鬧鐘|I set my alarm for six thirty.|我把鬧鐘設在六點半。
oversleep|v.|睡過頭|Sorry, I overslept this morning.|抱歉，我今天早上睡過頭了。
miss|v.|錯過；沒趕上|I missed the last bus.|我沒趕上末班公車。
wait|v.|等|I'll wait for you at the exit.|我在出口等你。
around|adv.|大約|I'll be there around eight.|我大概八點到。
reschedule|v.|改時間|Can we reschedule for tomorrow?|我們可以改到明天嗎？`,
ph:`What time is it?|現在幾點？|Excuse me, what time is it?
I'm running late.|我會晚到。|I'm running late. Please start without me.
Sorry I'm late.|抱歉我遲到了。|Sorry I'm late. The traffic was terrible.
Let's meet at...|我們約在……見。|Let's meet at the station at six.`,
g:{t:"時間的介系詞：at / on / in", p:"at + 幾點｜on + 星期、日期｜in + 早上、月份｜in + 多久之後", e:"幾點幾分用 at，星期幾和日期用 on，早上、下午、月份用 in。in ten minutes 是「十分鐘後」。at night 和 at noon 是固定說法。",
x:`Let's meet [at] seven thirty.|我們七點半見。
I'm free [on] Friday evening.|我星期五晚上有空。
I'll be there [in] ten minutes.|我十分鐘後到。`,
q:`The meeting starts ___ nine o'clock.|at|on|in|幾點鐘用 at。
Are you free ___ Saturday?|on|at|in|星期幾用 on。
I usually get up early ___ the morning.|in|on|at|in the morning 是固定說法。
Hurry up! The movie starts ___ five minutes.|in|at|on|in + 一段時間 = 多久之後。
I never drink coffee ___ night.|at|in|on|at night 是固定說法。`},
sh:`What time should we meet tomorrow?|我們明天幾點見？
How about a quarter past six?|六點十五分怎麼樣？
Sorry, I'm running late. I missed my bus.|抱歉，我會晚到，我沒趕上公車。
No worries. I'll wait for you at the station.|沒關係，我在車站等你。
I'll be there in ten minutes.|我十分鐘後到。
Sorry I'm late. Thanks for waiting.|抱歉我遲到了，謝謝你等我。`,
sp:`你跟朋友約七點吃晚餐，但你還在公司。打電話說你會晚到、原因，還有大概幾點到。|Hi, I'm so sorry, but I'm running late. My meeting ran over. I'll be there around seven thirty.
朋友想約你這個週末見面。說你星期六有空，並提議時間和地點。|I'm free on Saturday. How about noon? Let's meet at the coffee shop near the station.`},

{id:22, goal:"能介紹自己的國家和家鄉：在哪裡、以什麼聞名，並推薦別人去玩。",
w:`hometown|n.|家鄉|My hometown is a small city in the south.|我的家鄉是南部的一個小城市。
capital|n.|首都|Taipei is the capital of Taiwan.|台北是台灣的首都。
island|n.|島|Taiwan is a beautiful island.|台灣是一個美麗的島。
north|n./adj.|北部；北方|It rains a lot in the north.|北部很常下雨。
south|n./adj.|南部；南方|My family lives in the south.|我的家人住在南部。
famous|adj.|有名的|Tainan is famous for its food.|台南以美食聞名。
culture|n.|文化|I want to learn about your culture.|我想了解你們的文化。
language|n.|語言|How many languages do you speak?|你會說幾種語言？
grow up|phr.|長大|I grew up near the sea.|我在海邊長大。
night market|n.|夜市|You have to try the night market.|你一定要去逛夜市。
friendly|adj.|友善的|People here are really friendly.|這裡的人真的很友善。
crowded|adj.|擁擠的|The city is crowded on weekends.|這個城市週末很擠。`,
ph:`I grew up in...|我在……長大。|I grew up in a small town near Taichung.
It's famous for...|它以……聞名。|It's famous for its beef noodles.
Have you ever been to...?|你去過……嗎？|Have you ever been to Taiwan?
You should visit...|你應該去……看看。|You should visit Tainan someday.`,
g:{t:"介紹地方：It's famous for...", p:"It's famous for + 名詞｜It's known for + 名詞｜It's popular with + 人", e:"介紹家鄉最好用的句型。famous for 和 known for 後面接「有名的東西」，popular with 後面接「喜歡它的人」。",
x:`Tainan is [famous for] its street food.|台南以小吃聞名。
My hometown is [known for] its hot springs.|我的家鄉以溫泉聞名。
This beach is [popular with] young people.|這個海灘很受年輕人歡迎。`,
q:`Taiwan is famous ___ bubble tea.|for|with|to|famous for + 有名的東西。
This night market is popular ___ tourists.|with|for|at|popular with + 喜歡它的人。
Hualien is known ___ its beautiful mountains.|for|as|by|known for + 有名的東西。
When I was a kid, I ___ up in a small town.|grew|grow|growed|小時候是過去的事，grow 的過去式是 grew。
Have you ever ___ to Japan?|been|went|go|Have you ever been to...? 是固定問法。`},
sh:`So, where did you grow up?|那你是在哪裡長大的？
I grew up in Tainan, in the south of Taiwan.|我在台灣南部的台南長大。
What's it famous for?|那裡有什麼有名的？
It's famous for its food and old temples.|那裡以美食和古老的廟宇聞名。
Have you ever been to Taiwan?|你去過台灣嗎？
You should visit someday. People are really friendly.|你有機會應該來看看，這裡的人真的很友善。`,
sp:`向剛認識的外國朋友介紹你的家鄉：在哪裡、以什麼聞名、你喜歡它的什麼。|I grew up in Taichung, in the middle of Taiwan. It's famous for bubble tea and night markets. I love it because people are friendly.
外國朋友說下個月要來台灣玩。推薦他一個地方，並說明理由。|You should visit Tainan. It's an old city in the south, and it's famous for its street food. I think you'll love it.`},

{id:23, goal:"能介紹家人和朋友：家裡有誰、做什麼工作、長得像誰、感情好不好。",
w:`parents|n.|父母|My parents live in Taichung.|我爸媽住在台中。
grandparents|n.|祖父母|I visit my grandparents every month.|我每個月去看爺爺奶奶。
husband|n.|丈夫|Her husband is a doctor.|她先生是醫生。
wife|n.|妻子|This is my wife, Amy.|這是我太太 Amy。
daughter|n.|女兒|Their daughter is five years old.|他們的女兒五歲。
cousin|n.|堂／表兄弟姊妹|My cousin lives in Canada.|我表哥住在加拿大。
relative|n.|親戚|I have a lot of relatives in Tainan.|我在台南有很多親戚。
married|adj.|已婚的|My brother got married last year.|我哥哥去年結婚了。
single|adj.|單身的|She's still single.|她還單身。
only child|n.|獨生子女|I'm an only child.|我是獨生子女。
get along|phr.|相處融洽|I get along well with my sister.|我跟我姊姊處得很好。
look like|phr.|長得像|You look like your dad.|你長得像你爸爸。`,
ph:`This is my...|這位是我的……|This is my younger brother, Kevin.
Do you have any brothers or sisters?|你有兄弟姊妹嗎？|So, do you have any brothers or sisters?
We get along well.|我們處得很好。|My sister and I get along well.
She looks like her mom.|她長得像她媽媽。|Everyone says she looks like her mom.`,
g:{t:"所有格：my / his / her / 名字's", p:"my、your、his、her、our、their + 名詞｜名字 + 's + 名詞", e:"說「誰的」家人：男生用 his，女生用 her，「他們的」用 their。人名後面加 's，例如 Amy's husband 是「Amy 的先生」。",
x:`This is my brother. [His] name is Kevin.|這是我哥哥，他叫 Kevin。
My sister lives in Tokyo with [her] husband.|我姊姊跟她先生住在東京。
That's [Amy's] daughter.|那是 Amy 的女兒。`,
q:`My brother loves ___ job.|his|her|he|brother 是男生，用 his。
That's my sister, and that's ___ husband.|her|his|she|sister 是女生，用 her。
My parents live in Tainan. ___ house is near the sea.|Their|They|Them|「他們的」用 their。
This is ___ daughter, Emma.|Tom's|Tom|Toms|人名 + 's 表示「誰的」。
We love ___ grandparents very much.|our|we|us|「我們的」用 our。`},
sh:`Do you have any brothers or sisters?|你有兄弟姊妹嗎？
Yes, I have an older sister and a younger brother.|有，我有一個姊姊和一個弟弟。
This is my sister. Her name is Emily.|這是我姊姊，她叫 Emily。
She's married, and she has a daughter.|她結婚了，有一個女兒。
You look like your sister.|你長得像你姊姊。
Everyone says that. We get along really well.|大家都這麼說，我們感情很好。`,
sp:`給外國同事看家人的照片：介紹照片裡的兩個人（是誰、做什麼、住哪裡）。|This is my dad. He's a taxi driver, and he lives in Taichung. And this is my younger sister. She works for a bank.
有人問你「Do you have a big family?」回答，並說你跟家人的感情。|Not really. I have one brother. He's married, and he lives in Kaohsiung. We get along well, and I visit him every month.`},

{id:24, goal:"能打電話問租屋：房租、設備、押金，還有什麼時候可以搬進去。",
w:`apartment|n.|公寓|I'm looking for a small apartment.|我在找一間小公寓。
rent|n./v.|房租；租|The rent is too high for me.|這個房租對我來說太高了。
landlord|n.|房東|My landlord lives downstairs.|我的房東住在樓下。
roommate|n.|室友|I share the apartment with two roommates.|我跟兩個室友合租公寓。
deposit|n.|押金|The deposit is two months' rent.|押金是兩個月的房租。
furniture|n.|家具|Does the room come with furniture?|房間有附家具嗎？
bedroom|n.|臥室|It has two bedrooms and one bathroom.|有兩間臥室和一間浴室。
balcony|n.|陽台|You can dry your clothes on the balcony.|你可以在陽台晾衣服。
air conditioner|n.|冷氣機|The air conditioner isn't working.|冷氣壞了。
washing machine|n.|洗衣機|Is there a washing machine?|有洗衣機嗎？
utilities|n.|水電瓦斯費|We split the utilities every month.|我們每個月平分水電瓦斯費。
move in|phr.|搬進去|We moved in last weekend.|我們上週末搬進來的。`,
ph:`How much is the rent?|房租多少錢？|How much is the rent per month?
Are utilities included?|有包含水電瓦斯嗎？|Are utilities included in the rent?
Can I see the room?|我可以看房間嗎？|Can I see the room this weekend?
When can I move in?|我什麼時候可以搬進去？|It looks great. When can I move in?`,
g:{t:"問設備：Does it have...?", p:"Does it have + 名詞?｜Does it come with + 名詞?｜Is there a + 名詞?", e:"看房子時問「有沒有」。Does it have...? 和 Does it come with...? 都是問有沒有附這個設備。回答用 Yes, it does. 或 No, it doesn't.",
x:`[Does it have] a balcony?|有陽台嗎？
[Does it come with] furniture?|有附家具嗎？
[Is there] a washing machine in the building?|這棟樓有洗衣機嗎？`,
q:`___ it have an elevator?|Does|Do|Is|it 的問句用 Does 開頭。
Does the room ___ with a bed?|come|comes|coming|Does 後面的動詞用原形。
A: Does it have air conditioning? B: Yes, it ___.|does|is|has|用 Does 問，就用 does 回答。
___ there a washing machine in the building?|Is|Does|Has|Is there...? 是問「有沒有」。
The apartment ___ have a balcony, but it has big windows.|doesn't|don't|isn't|it 的否定用 doesn't。`},
sh:`Hi, I'm calling about the room for rent.|你好，我打來問要出租的房間。
Sure. It's a bright room with a balcony.|好的，那是一間有陽台的明亮房間。
How much is the rent?|房租多少錢？
It's four hundred dollars a month, utilities included.|一個月四百美元，包含水電瓦斯。
Does it come with furniture?|有附家具嗎？
It looks great. When can I move in?|看起來很棒，我什麼時候可以搬進去？`,
sp:`你在國外找房子，打電話給房東：說你想看房間，問房租多少、有沒有包含水電瓦斯。|Hi, I'm calling about the room for rent. Can I see it this weekend? How much is the rent, and are utilities included?
朋友問你現在住的地方怎麼樣。介紹你的房間或公寓：大小、設備、室友。|I live in a small apartment with one roommate. It has two bedrooms and a balcony. It comes with an air conditioner and a washing machine.`},

{id:25, goal:"能買火車票、問月台和要不要轉車，上車後找到自己的座位。",
w:`ticket|n.|車票|I need to buy a train ticket.|我需要買一張火車票。
one-way|adj.|單程的|A one-way ticket to Taichung, please.|一張到台中的單程票，謝謝。
round-trip|adj.|來回的|How much is a round-trip ticket?|來回票多少錢？
platform|n.|月台|The train leaves from platform two.|火車從第二月台出發。
reserved seat|n.|對號座|I'd like a reserved seat, please.|我要對號座，謝謝。
transfer|v.|轉車|You need to transfer at Taipei Station.|你要在台北車站轉車。
depart|v.|發車；出發|The train departs at nine fifteen.|火車九點十五分發車。
arrive|v.|抵達|We arrive in Tainan at noon.|我們中午到台南。
express|n./adj.|快車；快速的|Is this the express train?|這是快車嗎？
timetable|n.|時刻表|Let me check the timetable.|我看一下時刻表。
car|n.|（火車的）車廂|My seat is in car seven.|我的座位在第七車。
direct|adj.|直達的|Is there a direct train to the airport?|有直達機場的火車嗎？`,
ph:`A ticket to..., please.|請給我一張到……的票。|A ticket to Kaohsiung, please.
Which platform is it?|在哪一個月台？|Excuse me, which platform is it?
Do I need to transfer?|我需要轉車嗎？|Do I need to transfer, or is it direct?
Is this seat taken?|這個位子有人坐嗎？|Excuse me, is this seat taken?`,
g:{t:"用現在式說時刻表", p:"The train leaves at + 時間｜It arrives at + 時間｜What time does it + 動詞?", e:"火車、飛機、電影這種固定的時刻表，就算是還沒發生的事也用現在簡單式。問句用 What time does...?，後面的動詞用原形。",
x:`The next train [leaves] at ten twenty.|下一班火車十點二十分開。
It [arrives] in Tainan at noon.|中午到台南。
What time [does] the last train [leave]?|末班車幾點開？`,
q:`The train ___ at 8:15 every morning.|leaves|leave|leaving|the train 是單數，動詞加 -s。
What time does the bus ___?|arrive|arrives|arrived|does 後面用原形 arrive。
What time ___ the next train leave?|does|do|is|the next train 是單數，用 does。
The last train ___ at midnight, so don't be late.|departs|depart|departing|固定的時刻表用現在簡單式，單數主詞加 -s。
Excuse me, ___ this train stop at Hsinchu?|does|is|do|一般動詞 stop 的問句用 does。`},
sh:`A round-trip ticket to Tainan, please.|一張到台南的來回票，謝謝。
Would you like a reserved seat?|你要對號座嗎？
Yes, please. What time does the next train leave?|好的，下一班車幾點開？
It leaves at ten twenty from platform three.|十點二十分從第三月台開。
Do I need to transfer?|我需要轉車嗎？
Excuse me, is this seat taken?|不好意思，這個位子有人坐嗎？`,
sp:`你在國外的火車站售票口：買一張到機場的單程票，問幾點開、在哪個月台。|Hi, a one-way ticket to the airport, please. What time does the next train leave? And which platform is it?
你上車後發現有人坐在你的位子上。禮貌地告訴他。|Excuse me, I think this is my seat. I have seat twelve in car seven. Could you check your ticket, please?`},

{id:26, goal:"能打電話訂外帶、叫外送，並處理餐點送錯或少送的狀況。",
w:`takeout|n.|外帶餐點|Let's get takeout tonight.|我們今晚買外帶吧。
delivery|n.|外送|Do you offer free delivery?|你們有免費外送嗎？
deliver|v.|運送；送達|Can you deliver to my hotel?|可以送到我的飯店嗎？
pick up|phr.|去拿；取餐|I'll pick it up in twenty minutes.|我二十分鐘後去拿。
ready|adj.|準備好的|Your order is ready.|你的餐點好了。
delivery fee|n.|外送費|The delivery fee is three dollars.|外送費是三美元。
extra|adj.|額外的；多加的|Can I get extra sauce?|可以多給我一點醬嗎？
without|prep.|不要；沒有|A burger without onions, please.|一個漢堡不要洋蔥，謝謝。
sauce|n.|醬料|The sauce is a little spicy.|這個醬有一點辣。
utensils|n.|餐具|No utensils, please.|不用餐具，謝謝。
missing|adj.|少了的；不見的|One drink is missing.|少了一杯飲料。
on the way|phr.|在路上|Your food is on the way.|你的餐點在路上了。`,
ph:`I'd like to place an order for pickup.|我想訂餐，自己過去拿。|Hi, I'd like to place an order for pickup.
How long will it take?|要多久？|How long will it take to get here?
Can I get it without...?|可以不要加……嗎？|Can I get it without cheese?
My order is missing...|我的餐點少了……|My order is missing the fries.`,
g:{t:"客製餐點：with / without / no / extra", p:"with + 要加的｜without + 不要的｜no + 名詞, please｜extra + 多加的", e:"點餐時說要加什麼用 with，不要什麼用 without，或直接說 No onions, please. 想多加一點用 extra。",
x:`A chicken burger [with] cheese, please.|一個雞肉漢堡加起司，謝謝。
Can I get the salad [without] dressing?|沙拉可以不要淋醬嗎？
[No] ice, please. And [extra] napkins.|去冰，謝謝，還要多幾張餐巾紙。`,
q:`I'm allergic to peanuts. Can I get it ___ peanuts?|without|with|extra|不要的東西用 without。
I love spicy food. Can I have ___ chili sauce?|extra|without|no|想多加一點用 extra。
I don't drink black coffee. A coffee ___ milk and sugar, please.|with|without|no|要加的東西用 with。
One beef noodle soup, ___ green onions, please. I don't like them.|no|extra|with|不要的東西可以直接說 no + 名詞。
My order came ___ a straw, so I can't drink my bubble tea.|without|with|extra|少了東西用 without。`},
sh:`Hi, I'd like to place an order for pickup.|你好，我想訂餐，自己過去拿。
Sure. What would you like?|好的，你要點什麼？
One chicken burger without onions, and extra sauce, please.|一個雞肉漢堡不要洋蔥，醬多一點，謝謝。
Can I get a name for the order?|請問訂餐的大名是？
It's {name}. How long will it take?|我叫 {name}。要等多久？
It'll be ready in fifteen minutes.|十五分鐘後就好了。`,
sp:`打電話到披薩店訂外帶：點一個披薩，說不要什麼、多加什麼，並問多久會好。|Hi, I'd like to place an order for pickup. One large pizza without mushrooms, and extra cheese, please. How long will it take?
外送到了，但是少了一杯飲料。打電話給店家說明，請他們處理。|Hi, I just got my delivery, but my order is missing a drink. Could you send it, or give me a refund?`},

{id:27, goal:"能在銀行或機場換外幣、用提款機領錢，並問匯率和手續費。",
w:`bank|n.|銀行|Is there a bank near here?|這附近有銀行嗎？
exchange rate|n.|匯率|What's the exchange rate today?|今天的匯率是多少？
currency|n.|貨幣|What currency do they use in Thailand?|泰國用什麼貨幣？
coin|n.|硬幣|I don't have any coins.|我沒有硬幣。
ATM|n.|提款機|Is there an ATM nearby?|附近有提款機嗎？
withdraw|v.|提領|I need to withdraw some cash.|我需要領一些現金。
account|n.|帳戶|I'd like to open an account.|我想開一個帳戶。
fee|n.|手續費|Is there a fee for that?|那個要手續費嗎？
PIN|n.|提款卡密碼|Please enter your PIN.|請輸入你的密碼。
amount|n.|金額|Please check the amount.|請確認金額。
sign|v.|簽名|Please sign here.|請在這裡簽名。
ID|n.|身分證件|Can I see your ID, please?|我可以看一下你的證件嗎？`,
ph:`I'd like to exchange...|我想換……|I'd like to exchange some Taiwan dollars.
What's the exchange rate?|匯率是多少？|What's the exchange rate for US dollars?
Is there a fee?|要手續費嗎？|Is there a fee for using this ATM?
Could I have small bills?|可以給我小面額的鈔票嗎？|Could I have small bills, please?`,
g:{t:"必須做的事：need to / have to", p:"I need to + 動詞｜You have to + 動詞｜Do I need to + 動詞?｜You don't have to + 動詞", e:"need to 和 have to 都是「必須、需要」，後面接動詞原形。問「我需要……嗎？」用 Do I need to...? 否定的 don't have to 是「不必」，不是「不可以」。",
x:`I [need to] withdraw some cash.|我需要領一些現金。
You [have to] show your passport.|你必須出示護照。
You [don't have to] pay a fee.|你不用付手續費。`,
q:`Do I need ___ show my ID?|to|for|at|need to + 動詞原形。
You have to ___ this form first.|sign|signing|signed|have to 後面用動詞原形。
She ___ to go to the bank today.|needs|need|needing|she 後面的 need 要加 -s。
It's free. You ___ have to pay anything.|don't|aren't|not|have to 的否定用 don't。
___ I have to enter my PIN?|Do|Am|Have|have to 的問句用 Do 開頭。`},
sh:`Hi, I'd like to exchange some money.|你好，我想換錢。
Sure. Which currency would you like?|好的，你要換哪一種貨幣？
US dollars, please. What's the exchange rate today?|美元，謝謝。今天的匯率是多少？
Is there a fee?|要手續費嗎？
Do I need to show my passport?|我需要出示護照嗎？
Could I have small bills, please?|可以給我小面額的鈔票嗎？`,
sp:`你在國外機場的換匯櫃台：說你要換多少錢，問匯率和手續費，並要求小鈔。|Hi, I'd like to exchange ten thousand Taiwan dollars for US dollars. What's the exchange rate? Is there a fee? And could I have small bills, please?
提款機吃掉了你的提款卡。走進銀行向行員說明，請他幫忙。|Excuse me, I need some help. The ATM took my card, and I didn't get any cash. What do I need to do?`},

{id:28, goal:"能向客服說明網購的問題：沒收到、送錯、有損壞，並要求退款或換貨。",
w:`online|adj./adv.|在網路上；線上的|I bought these shoes online.|我在網路上買了這雙鞋。
package|n.|包裹|My package arrived this morning.|我的包裹今天早上到了。
shipping|n.|運送；運費|Shipping is free for orders over fifty dollars.|訂單超過五十美元免運費。
track|v.|追蹤|You can track your order here.|你可以在這裡追蹤訂單。
item|n.|商品；品項|This item is out of stock.|這項商品缺貨。
damaged|adj.|損壞的|The box was damaged.|箱子破損了。
replacement|n.|替換品|We'll send you a replacement.|我們會寄一個新的給你。
customer service|n.|客服|I called customer service twice.|我打了兩次客服電話。
review|n.|評價|This product has great reviews.|這個產品的評價很好。
coupon|n.|優惠券|I have a coupon for ten percent off.|我有一張九折優惠券。
receive|v.|收到|I haven't received my order yet.|我還沒收到我訂的東西。
send back|phr.|寄回|Can I send it back for free?|我可以免費寄回去嗎？`,
ph:`I ordered... but...|我訂了……但是……|I ordered a blue jacket, but I got a black one.
It hasn't arrived yet.|還沒送到。|I ordered it two weeks ago, and it hasn't arrived yet.
I'd like a refund.|我想要退款。|The item is damaged, so I'd like a refund.
Can you send a replacement?|可以寄一個新的給我嗎？|Can you send a replacement this week?`,
g:{t:"用過去式說明問題", p:"I ordered + 東西, but + 問題｜It arrived + 狀況｜I didn't receive + 東西", e:"向客服說明問題時，先用過去式說你做了什麼，再用 but 說出了什麼問題。否定用 didn't 加動詞原形。",
x:`I [ordered] a medium, but you [sent] a small.|我訂的是中號，但你們寄了小號。
The package [arrived] yesterday, but it was damaged.|包裹昨天到了，但是有損壞。
I [didn't receive] a confirmation email.|我沒有收到確認信。`,
q:`I ___ two shirts last week, but only one arrived.|ordered|order|ordering|last week 是過去的事，用過去式 ordered。
When I opened the box yesterday, the cup ___ broken.|was|is|were|昨天的狀況、單數主詞，用 was。
I didn't ___ any email from you.|receive|received|receiving|didn't 後面用動詞原形。
Last time, you ___ me the wrong size.|sent|send|sended|send 的過去式是 sent。
I paid for express shipping, ___ it took ten days.|but|so|because|前後相反的事用 but 連接。`},
sh:`Hi, I'm calling about an order I placed last week.|你好，我打來問上週下的一筆訂單。
I ordered a blue jacket, but I got a black one.|我訂的是藍色外套，但收到黑色的。
I'm sorry about that. Can I have your order number?|很抱歉，可以給我你的訂單編號嗎？
Would you like a refund or a replacement?|你想要退款還是換貨？
A replacement, please. Do I need to send it back?|換貨，謝謝。我需要把它寄回去嗎？
How long will the shipping take?|運送要多久？`,
sp:`你在網路上買的耳機過了兩個星期還沒到。打給客服：說明情況，請他查包裹在哪裡。|Hi, I ordered some headphones two weeks ago, but they haven't arrived yet. Could you track my package for me?
你收到的杯子破了。告訴客服，並說你想要退款還是換一個新的。|Hi, I received my order today, but the cup was damaged. I'd like a replacement, please. Do I need to send it back?`},

{id:29, goal:"能跟室友或家人討論家事：輪到誰、請對方幫忙、說自己正在做什麼。",
w:`chores|n.|家事|We share the chores at home.|我們在家一起分擔家事。
laundry|n.|要洗的衣服|I do the laundry on Sundays.|我星期天洗衣服。
dishes|n.|碗盤|I'll wash the dishes tonight.|今晚我來洗碗。
trash|n.|垃圾|Don't forget to take out the trash.|別忘了倒垃圾。
vacuum|v./n.|用吸塵器吸；吸塵器|I vacuum the living room twice a week.|我一個星期用吸塵器吸兩次客廳。
sweep|v.|掃|Can you sweep the floor?|你可以掃地嗎？
mop|v.|拖（地）|I mopped the kitchen this morning.|我今天早上拖了廚房的地。
tidy up|phr.|整理|Let's tidy up before they arrive.|他們到之前我們整理一下吧。
mess|n.|一團亂|Sorry about the mess.|抱歉這裡很亂。
fold|v.|摺|Can you help me fold the clothes?|你可以幫我摺衣服嗎？
take turns|phr.|輪流|We take turns cooking dinner.|我們輪流煮晚餐。
water|v.|澆水|Please water the plants while I'm away.|我不在的時候請幫植物澆水。`,
ph:`Whose turn is it?|輪到誰了？|Whose turn is it to do the dishes?
Can you take out the trash?|你可以去倒垃圾嗎？|Can you take out the trash before you leave?
I'll do the dishes.|我來洗碗。|You cooked, so I'll do the dishes.
Let's take turns.|我們輪流吧。|Let's take turns cleaning the bathroom.`,
g:{t:"現在進行式：正在做什麼", p:"I'm + 動詞-ing｜He's / She's + 動詞-ing｜Are you + 動詞-ing?｜What are you doing?", e:"說「現在正在做」的事，用 be 動詞加動詞 -ing，常常搭配 right now 或 at the moment。",
x:`[I'm doing] the laundry right now.|我現在正在洗衣服。
[She's cleaning] the bathroom.|她正在打掃浴室。
What [are] you [doing] right now?|你現在在做什麼？`,
q:`I can't talk now. I ___ dinner.|am cooking|cook|cooks|現在正在做，用 am + 動詞-ing。
Look! He ___ the floor.|is mopping|mop|mopping|he 用 is + 動詞-ing，少了 is 就不對。
What ___ you doing right now?|are|do|is|you 搭配 are。
She ___ the dishes at the moment.|is washing|washes|wash|at the moment 表示現在正在做。
A: Where's Tom? B: He's ___ out the trash.|taking|take|takes|He's 後面用動詞-ing。`},
sh:`Whose turn is it to take out the trash?|輪到誰倒垃圾了？
I think it's your turn. I did it yesterday.|我覺得輪到你了，我昨天倒過了。
OK, but I'm doing the laundry right now.|好，但我現在正在洗衣服。
Can you sweep the floor, please?|可以請你掃地嗎？
Sure. And I'll do the dishes after dinner.|好啊，晚餐後我來洗碗。
Thanks. Let's take turns every week.|謝謝，我們每個星期輪流吧。`,
sp:`你的室友都不做家事。客氣地跟他談，並提議怎麼分工。|Hey, can we talk about the chores? I think we should take turns. I'll do the dishes this week. Can you take out the trash?
朋友打電話問你在做什麼。說你正在做哪些家事，還有等一下要做什麼。|I'm cleaning my apartment right now. I'm doing the laundry and tidying up my room. After that, I need to mop the floor.`},

{id:30, goal:"檢核 21–29 課：把約時間、介紹家鄉和家人、租屋、搭車、外送、換錢、網購和家事，串成你的日常生活。",
w:`daily|adj.|每天的|Exercise is part of my daily life.|運動是我每天生活的一部分。
routine|n.|固定的作息|What's your morning routine?|你早上的作息是什麼？
errand|n.|要辦的雜事|I have to run a few errands.|我得去辦幾件事。
neighbor|n.|鄰居|My neighbors are very quiet.|我的鄰居很安靜。
borrow|v.|借（入）|Can I borrow your umbrella?|我可以跟你借雨傘嗎？
lend|v.|借（出）|Could you lend me a pen?|你可以借我一支筆嗎？
remind|v.|提醒|Please remind me to call the bank.|請提醒我打電話給銀行。
forget|v.|忘記|Don't forget your keys.|別忘了帶鑰匙。
remember|v.|記得|I can't remember his name.|我想不起來他的名字。
already|adv.|已經|I've already paid the rent.|我已經付房租了。
still|adv.|還；仍然|Are you still at the office?|你還在辦公室嗎？
together|adv.|一起|Let's have dinner together.|我們一起吃晚餐吧。`,
ph:`I have to run some errands.|我得去辦點事。|I have to run some errands this afternoon.
Don't forget to...|別忘了……|Don't forget to lock the door.
Can I borrow...?|我可以借……嗎？|Can I borrow your charger for a minute?
Let me know.|再跟我說。|Let me know when you get home.`,
g:{t:"把句子接起來：and / but / so / because", p:"A and B（而且）｜A, but B（但是）｜A, so B（所以）｜A because B（因為）", e:"會用連接詞，就能從一句一句變成一段話。so 後面接結果，because 後面接原因。英文裡 because 和 so 只能用一個。",
x:`I missed the bus, [so] I was late.|我沒趕上公車，所以遲到了。
I like the apartment, [but] the rent is too high.|我喜歡這間公寓，但是房租太高了。
I'm tired [because] I worked overtime.|我很累，因為我加班了。`,
q:`It was raining, ___ I took a taxi.|so|but|because|後面是結果，用 so。
I called customer service ___ my package didn't arrive.|because|so|but|後面是原因，用 because。
The room is small, ___ it has a nice balcony.|but|so|because|前後相反，用 but。
I went to the bank ___ exchanged some money.|and|but|because|兩件接著做的事用 and。
I overslept, ___ I missed the train.|so|because|but|睡過頭是原因，沒趕上是結果，用 so。`},
sh:`I have to run some errands this afternoon.|我今天下午得去辦點事。
I need to go to the bank and pick up a package.|我要去銀行，還要去領包裹。
Can I borrow your umbrella? I forgot mine.|我可以跟你借雨傘嗎？我忘了帶。
Don't forget to take out the trash before you leave.|出門前別忘了倒垃圾。
I'm running late, so let's meet at half past six.|我會晚到，所以我們六點半見吧。
Let me know when you get home.|到家再跟我說。`,
sp:`說說你這個週末要辦的事：至少三件，用 and、but、so、because 把句子接起來。|This weekend I have to run some errands. I need to go to the bank because I have to exchange some money. Then I'll do the laundry and tidy up my room.
你剛搬到國外，跟新鄰居自我介紹：來自哪裡、跟誰住，並請他推薦附近好吃的地方。|Hi, I'm {name}. I just moved in next door. I'm from Taiwan, and I live with one roommate. Could you recommend a good place to eat around here?`,
test:[21,22,23,24,25,26,27,28,29]},

{id:31, goal:"能說日期、問對方哪天有空、改時間，並再確認一次行程。",
w:`date|n.|日期|What's the date today?|今天幾月幾號？
calendar|n.|行事曆|Let me check my calendar.|我看一下行事曆。
weekday|n.|平日|I'm busy on weekdays.|我平日很忙。
deadline|n.|截止期限|The deadline is next Friday.|截止期限是下星期五。
due|adj.|到期的|The report is due on Monday.|報告星期一要交。
the day after tomorrow|phr.|後天|I'm leaving the day after tomorrow.|我後天出發。
postpone|v.|延期|We have to postpone the meeting.|我們必須把會議延期。
move|v.|改（時間）|Can we move the meeting to Thursday?|我們可以把會議改到星期四嗎？
in advance|phr.|事先|Please book two weeks in advance.|請提前兩個星期預訂。
last-minute|adj.|臨時的|Sorry for the last-minute change.|抱歉臨時改時間。
double-check|v.|再確認一次|Let me double-check the time.|我再確認一下時間。
fully booked|phr.|預約額滿|We're fully booked this week.|我們這個星期都約滿了。`,
ph:`What's the date today?|今天幾月幾號？|Sorry, what's the date today?
Are you free on...?|你……有空嗎？|Are you free on the fifteenth?
Can we move it to...?|我們可以改到……嗎？|Something came up. Can we move it to Friday?
Let me check my calendar.|我看一下行事曆。|Let me check my calendar and get back to you.`,
g:{t:"日期的說法：序數", p:"on + 月份 + 序數（on May fifth）｜the + 序數 + of + 月份｜in + 月份", e:"日期要用序數：一號 first、二號 second、三號 third，其他大多加 -th。有日期的時候前面用 on，只說月份用 in。",
x:`My birthday is [on June third].|我的生日是六月三號。
The deadline is [the twentieth of] May.|截止日是五月二十號。
We're moving [in] August.|我們八月搬家。`,
q:`The meeting is ___ March fifth.|on|in|at|有日期的時候用 on。
My birthday is ___ October.|in|on|at|只說月份用 in。
Today is the ___ of July.|second|two|twice|日期用序數 second。
We'll arrive on May ___.|twenty-first|twenty-one|twenty-oneth|21 號是 twenty-first。
Christmas is on December ___.|twenty-fifth|twenty-five|twenty-fiveth|25 號是 twenty-fifth。`},
sh:`What's the date today?|今天幾月幾號？
It's Tuesday, the fifteenth.|今天十五號星期二。
Are you free on Friday the eighteenth?|你十八號星期五有空嗎？
Let me check my calendar.|我看一下行事曆。
Sorry, something came up. Can we move it to next week?|抱歉，我臨時有事，可以改到下星期嗎？
Sure. Let's double-check the time the day before.|好啊，前一天我們再確認一次時間。`,
sp:`你要約外國同事開會：提議一個日期和時間，並問他有沒有空。|Are you free on Thursday the twelfth? How about two in the afternoon? If not, we can move it to Friday.
你和朋友約好星期六見面，但你臨時有事。打電話道歉並改時間。|Hi, I'm really sorry, but something came up on Saturday. Can we move it to Sunday? I'm free all day.`},

{id:32, goal:"能介紹台灣的節日怎麼過，並用英文祝賀別人。",
w:`holiday|n.|節日；假日|What's your favorite holiday?|你最喜歡哪個節日？
celebrate|v.|慶祝|How do you celebrate your birthday?|你怎麼慶祝生日？
festival|n.|節慶|The Lantern Festival is usually in February.|元宵節通常在二月。
Lunar New Year|n.|農曆新年|Lunar New Year is the biggest holiday in Taiwan.|農曆新年是台灣最大的節日。
tradition|n.|傳統|It's a family tradition.|這是我們家的傳統。
gift|n.|禮物|I bought a gift for my mom.|我買了一個禮物給我媽媽。
red envelope|n.|紅包|Kids get red envelopes from their parents.|小孩會從爸媽那裡拿到紅包。
fireworks|n.|煙火|We watched the fireworks at midnight.|我們在午夜看了煙火。
lantern|n.|燈籠|People light lanterns and make wishes.|大家會點燈籠許願。
wish|n./v.|願望；祝福|Make a wish!|許個願吧！
decorate|v.|裝飾|We decorate the house with red paper.|我們用紅紙裝飾家裡。
day off|n.|休假日|I have three days off next week.|我下星期有三天休假。`,
ph:`Happy New Year!|新年快樂！|Happy New Year! All the best for this year.
How do you celebrate...?|你們怎麼慶祝……？|How do you celebrate Christmas in your country?
We usually...|我們通常會……|We usually have a big dinner with the whole family.
Congratulations!|恭喜！|You got the job? Congratulations!`,
g:{t:"頻率副詞：always / usually / sometimes / never", p:"always、usually、sometimes、never + 一般動詞｜be 動詞 + always、usually、sometimes、never", e:"說習慣和傳統時用頻率副詞。位置在一般動詞前面、be 動詞後面，例如 We usually eat together. 和 The streets are always crowded.",
x:`We [always] have dinner together on New Year's Eve.|除夕我們一定會一起吃晚餐。
I [usually] visit my grandparents during the holiday.|放假時我通常會去看爺爺奶奶。
The night market is [never] empty.|夜市從來不會沒人。`,
q:`We ___ eat dumplings on New Year's Eve. We do it every single year.|always|never|sometimes|每一年都做，用 always。
I'm ___ late for work. I get up early every day.|never|always|usually|每天早起，所以「從不」遲到，用 never。
My parents ___ at home during Lunar New Year.|are always|always are|always|頻率副詞放在 be 動詞後面。
He ___ cooks. He orders delivery every day.|never|always|often|每天都叫外送，所以「從不」煮飯。
We ___ go abroad for the holiday, maybe once every three years.|sometimes|always|never|三年一次是「有時候」，用 sometimes。`},
sh:`How do you celebrate Lunar New Year?|你們怎麼過農曆新年？
We always have a big dinner with the whole family.|我們一定會跟全家人一起吃一頓豐盛的晚餐。
Kids usually get red envelopes from their parents.|小孩通常會從爸媽那裡拿到紅包。
That sounds fun! Do you get any days off?|聽起來很好玩！你們有放假嗎？
Yes, we usually get about a week off.|有，我們通常放一個星期左右。
Happy New Year! I wish you all the best.|新年快樂！祝你一切順利。`,
sp:`外國朋友問你台灣最重要的節日。介紹農曆新年：什麼時候、通常做什麼、吃什麼。|Lunar New Year is the biggest holiday in Taiwan. It's usually in January or February. We always have a big dinner with our family, and kids get red envelopes.
你的外國朋友今天生日，而且剛找到新工作。恭喜他，並問他打算怎麼慶祝。|Happy birthday! And congratulations on your new job! How are you going to celebrate tonight?`},

{id:33, goal:"能說明手機和網路的問題，聽懂對方教你怎麼解決，並請人幫忙設定。",
w:`battery|n.|電池|My battery is almost dead.|我的手機快沒電了。
charge|v.|充電|Can I charge my phone here?|我可以在這裡充電嗎？
screen|n.|螢幕|The screen is cracked.|螢幕裂了。
signal|n.|訊號|There's no signal in here.|這裡面沒有訊號。
connect|v.|連線|I can't connect to the Wi-Fi.|我連不上 Wi-Fi。
download|v.|下載|You need to download the app first.|你要先下載這個 App。
update|v./n.|更新|I need to update my phone.|我需要更新手機。
install|v.|安裝|It takes a minute to install.|安裝需要一分鐘。
log in|phr.|登入|I can't log in to my account.|我無法登入我的帳號。
restart|v.|重新開機|Try restarting your phone.|試試看把手機重新開機。
turn off|phr.|關掉|Please turn off your phone.|請把手機關機。
settings|n.|設定|Go to settings and tap Wi-Fi.|到設定裡點 Wi-Fi。`,
ph:`My phone isn't working.|我的手機不能用了。|Excuse me, my phone isn't working.
How do I...?|我要怎麼……？|How do I connect to the Wi-Fi?
Have you tried...?|你試過……了嗎？|Have you tried turning it off and on again?
It keeps...|它一直……|It keeps turning off by itself.`,
g:{t:"說明故障：can't / won't / keeps + -ing", p:"I can't + 動詞｜It won't + 動詞｜It keeps + 動詞-ing", e:"說明問題的三種說法：I can't...（我沒辦法）、It won't...（它就是不動）、It keeps ...ing（它一直重複發生）。",
x:`I [can't] log in to my account.|我無法登入我的帳號。
My phone [won't] turn on.|我的手機開不了機。
The app [keeps crashing].|這個 App 一直當掉。`,
q:`My phone ___ charge. I think the cable is broken.|won't|keeps|isn't|It won't + 動詞 = 它就是不動。
The video keeps ___.|stopping|stop|stopped|keeps 後面用動詞-ing。
I ___ connect to the Wi-Fi. Is the password right?|can't|am not|keeps|I can't + 動詞原形。
Have you tried ___ your phone?|restarting|restart|restarted|Have you tried 後面用動詞-ing。
The screen ___ turn on, so I can't see anything.|won't|keeps|can|won't = 就是不動，所以什麼都看不到。`},
sh:`Excuse me, my phone isn't working.|不好意思，我的手機不能用了。
What seems to be the problem?|是什麼問題呢？
It keeps turning off, and it won't charge.|它一直自動關機，而且充不了電。
Have you tried restarting it?|你試過重新開機了嗎？
Yes, but it didn't help. How do I back up my photos?|試過了，但沒有用。我要怎麼備份照片？
Can you help me connect to the Wi-Fi?|你可以幫我連上 Wi-Fi 嗎？`,
sp:`你在國外，手機突然連不上網路。到通訊行向店員說明問題。|Excuse me, I need some help. I can't connect to the internet. I restarted my phone, but it still won't work.
外國朋友不會用台灣的點餐 App。用三個步驟教他。|First, download the app and log in. Then choose the food you want. After that, tap the order button and pay by card.`},

{id:34, goal:"能跟朋友約吃飯：決定吃什麼、請客或分帳，還有吃飽了怎麼說。",
w:`treat|n./v.|請客|It's my treat today.|今天我請客。
split|v.|平分|Let's split the bill.|我們平分帳單吧。
share|v.|分享；一起吃|Do you want to share a pizza?|你想一起吃一個披薩嗎？
hungry|adj.|餓的|I'm so hungry. Let's eat.|我好餓，我們去吃吧。
full|adj.|飽的|I'm full. I can't eat any more.|我飽了，吃不下了。
delicious|adj.|好吃的|This soup is delicious.|這個湯很好喝。
taste|v./n.|嚐起來；味道|It tastes a little sweet.|吃起來有點甜。
portion|n.|份量|The portions here are huge.|這裡的份量超大。
leftovers|n.|剩菜|Can we take the leftovers home?|我們可以把剩菜打包回家嗎？
dessert|n.|甜點|Do you have room for dessert?|你還吃得下甜點嗎？
refill|n.|續杯|Can I get a refill?|我可以續杯嗎？
vegetarian|adj./n.|吃素的；素食者|My friend is vegetarian.|我朋友吃素。`,
ph:`It's on me.|我請客。|Put your wallet away. It's on me.
Let's split the bill.|我們平分帳單吧。|Let's split the bill three ways.
What are you in the mood for?|你想吃什麼？|What are you in the mood for tonight?
I'm full.|我吃飽了。|No more for me, thanks. I'm full.`,
g:{t:"提議：Let's... / Why don't we...? / Shall we...?", p:"Let's + 動詞｜Why don't we + 動詞?｜Shall we + 動詞?｜How about + 名詞 / 動詞-ing?", e:"提議一起做某件事。Let's 最直接，Why don't we...? 和 Shall we...? 比較客氣，後面都接動詞原形。How about 後面接名詞或動詞-ing。",
x:`[Let's] order some dessert.|我們點些甜點吧。
[Why don't we] share a pizza?|我們要不要一起吃一個披薩？
[How about] trying the new Thai place?|去試試那家新開的泰式餐廳怎麼樣？`,
q:`Let's ___ the bill.|split|splitting|to split|Let's 後面用動詞原形。
Why don't we ___ somewhere else?|go|going|to go|Why don't we 後面用動詞原形。
How about ___ Japanese food tonight?|having|have|to have|How about 後面用動詞-ing。
___ we order now? I'm really hungry.|Shall|Are|Does|Shall we + 動詞原形？是客氣的提議。
___ get some dessert. I still have room.|Let's|Shall|How about|Let's + 動詞原形，是最直接的提議。`},
sh:`What are you in the mood for?|你想吃什麼？
How about hot pot? I'm really hungry.|吃火鍋怎麼樣？我超餓的。
Why don't we share a few dishes?|我們要不要點幾道菜一起吃？
This is delicious. Do you have room for dessert?|這個好好吃。你還吃得下甜點嗎？
No, thanks. I'm full.|不用了，謝謝，我吃飽了。
It's on me today. You can pay next time.|今天我請客，下次換你。`,
sp:`朋友問你晚餐想吃什麼。提議一家餐廳和原因，並問他的意見。|How about the new Thai place near the station? I heard the food is delicious, and the portions are big. What do you think?
吃完飯要結帳了。跟朋友說今天你請客，或提議平分。|Let me get this. It's on me today. You can treat me next time. Or we can split the bill if you prefer.`},

{id:35, goal:"能用過去式聊上週末做了什麼、發生了什麼事，並對別人說的事做出反應。",
w:`ago|adv.|……以前|I moved here two years ago.|我兩年前搬來這裡。
happen|v.|發生|What happened to your phone?|你的手機怎麼了？
forgot|v.|忘記（forget 的過去式）|Oh no, I forgot my wallet!|糟了，我忘了帶錢包！
lost|v.|弄丟（lose 的過去式）|I lost my keys yesterday.|我昨天把鑰匙弄丟了。
found|v.|找到（find 的過去式）|I found a great coffee shop.|我發現一家很棒的咖啡店。
bought|v.|買（buy 的過去式）|I bought a new jacket last week.|我上星期買了一件新外套。
met|v.|遇見（meet 的過去式）|I met an old friend on the train.|我在火車上遇到一個老朋友。
saw|v.|看見（see 的過去式）|I saw a great movie on Saturday.|我星期六看了一部很棒的電影。
took|v.|搭乘；拿（take 的過去式）|We took the train to Hualien.|我們搭火車去花蓮。
stayed|v.|待；住（stay 的過去式）|I stayed home all weekend.|我整個週末都待在家。
terrible|adj.|很糟的|The weather was terrible.|天氣很糟。
finally|adv.|終於|I finally finished the report.|我終於把報告寫完了。`,
ph:`What happened?|怎麼了？發生什麼事？|You look tired. What happened?
Guess what!|你猜怎麼了！|Guess what! I got a new job.
You won't believe it.|你一定不會相信。|You won't believe it. I met a movie star.
That's too bad.|真糟糕；真可惜。|You lost your phone? That's too bad.`,
g:{t:"過去式問句和否定：Did you...? / I didn't...", p:"Did + 主詞 + 動詞原形?｜主詞 + didn't + 動詞原形｜Yes, I did. / No, I didn't.", e:"問過去的事用 Did 開頭，否定用 didn't。重點：用了 did 或 didn't，後面的動詞要變回原形。要說 Did you go?，不是 Did you went?",
x:`[Did] you [have] a good weekend?|你週末過得好嗎？
I [didn't go] anywhere. I stayed home.|我哪裡都沒去，待在家。
What [did] you [do] last night?|你昨晚做了什麼？`,
q:`Did you ___ the movie?|see|saw|seen|Did 後面用動詞原形 see。
I didn't ___ anything at the mall.|buy|bought|buys|didn't 後面用動詞原形 buy。
___ you meet her parents last weekend?|Did|Do|Were|last weekend 是過去，用 Did。
A: Did you find your keys? B: Yes, I ___.|did|found|do|用 Did 問，就用 did 回答。
We ___ the bus because it was raining.|took|take|taked|take 的過去式是 took。`},
sh:`What did you do last weekend?|你上週末做了什麼？
I went hiking, but I lost my phone.|我去爬山，可是把手機弄丟了。
Oh no! What happened?|天啊！怎麼了？
I left it on the bus. But guess what!|我把它忘在公車上了。不過你猜怎麼了！
Someone found it and called my friend.|有人撿到了，還打電話給我朋友。
I finally got it back two days ago.|我兩天前終於把它拿回來了。`,
sp:`同事問你上週末做了什麼。說三件事，其中一件是沒做成的事（用 didn't）。|I stayed home on Saturday and did the laundry. On Sunday I met a friend, and we saw a movie. I didn't go hiking because the weather was terrible.
說一件最近發生在你身上的倒楣事，還有最後怎麼解決。|Guess what! I lost my wallet last week. I looked everywhere, but I didn't find it. Finally, a taxi driver found it and called me.`},

{id:36, goal:"能描述一個人的外表和個性：身高、頭髮、穿著，還有他是什麼樣的人。",
w:`tall|adj.|高的|He's very tall.|他很高。
slim|adj.|苗條的|She's tall and slim.|她又高又瘦。
curly|adj.|捲的|She has long curly hair.|她有一頭長捲髮。
beard|n.|鬍子|My brother has a beard now.|我哥哥現在留鬍子了。
glasses|n.|眼鏡|I wear glasses for reading.|我看書時會戴眼鏡。
wear|v.|穿；戴|He's wearing a blue shirt.|他穿著一件藍色襯衫。
outgoing|adj.|外向的|My sister is very outgoing.|我妹妹很外向。
shy|adj.|害羞的|I was shy when I was a kid.|我小時候很害羞。
funny|adj.|好笑的|He's really funny.|他真的很好笑。
kind|adj.|親切的；善良的|Everyone says she's kind.|大家都說她人很好。
patient|adj.|有耐心的|My teacher is very patient.|我的老師很有耐心。
hard-working|adj.|認真努力的|She's the most hard-working person I know.|她是我認識最認真的人。`,
ph:`What does he look like?|他長什麼樣子？|I've never met him. What does he look like?
What's she like?|她是個怎麼樣的人？|You know my boss. What's she like?
He's in his thirties.|他三十幾歲。|I think he's in his thirties.
She's wearing...|她穿著……|She's wearing a red jacket and jeans.`,
g:{t:"描述人：用 be 還是 have？", p:"He's + 形容詞（tall、funny）｜She has + 名詞（long hair、glasses）｜He's wearing + 衣服", e:"身高、個性用 be 動詞加形容詞；頭髮、眼睛、鬍子用 have 加名詞；現在穿的衣服用 is wearing。問外表說 What does he look like? 問個性說 What's he like?",
x:`[He's] tall and really funny.|他很高，而且很好笑。
[She has] short black hair.|她有一頭黑色短髮。
[He's wearing] a gray jacket.|他穿著一件灰色外套。`,
q:`My sister ___ long curly hair.|has|is|have|頭髮用 have，she 後面用 has。
He ___ very tall and slim.|is|has|have|身高、身材用 be 動詞。
A: What ___ your new boss like? B: She's kind and patient.|is|does|has|問個性：What is she like?
A: What does he look ___? B: He's tall with a beard.|like|as|for|問外表：What does he look like?
She's ___ a white dress today.|wearing|wear|wears|現在穿著，用 is wearing。`},
sh:`What does your sister look like?|你妹妹長什麼樣子？
She's tall, and she has long curly hair.|她很高，有一頭長捲髮。
And what's she like?|那她是個怎麼樣的人？
She's outgoing and really funny.|她很外向，而且很好笑。
Is that her? The one wearing glasses?|那是她嗎？戴眼鏡的那個？
No, she's the one in the red jacket.|不是，她是穿紅色外套的那個。`,
sp:`你要去機場接一位沒見過面的客戶，他問你長什麼樣子。描述你的外表和今天的穿著。|I'm not very tall, and I have short black hair. I wear glasses. Today I'm wearing a blue shirt and black pants.
介紹你最好的朋友：外表、個性，還有你為什麼喜歡他。|My best friend is Kevin. He's tall and slim, and he has a beard. He's outgoing and really funny. I like him because he's always kind to everyone.`},

{id:37, goal:"能聊電影和影集：是什麼類型、在演什麼、好不好看，並推薦給朋友。",
w:`comedy|n.|喜劇|I feel like watching a comedy.|我想看喜劇。
horror|n.|恐怖片|I can't watch horror movies alone.|我不敢一個人看恐怖片。
series|n.|影集|I'm watching a new series these days.|我最近在追一部新影集。
episode|n.|（影集的）一集|I watched three episodes last night.|我昨晚看了三集。
season|n.|（影集的）一季|Season two comes out next month.|第二季下個月推出。
plot|n.|劇情|The plot is a little slow.|劇情有點慢。
character|n.|角色|Who's your favorite character?|你最喜歡哪個角色？
actor|n.|演員|He's my favorite actor.|他是我最喜歡的演員。
ending|n.|結局|I didn't like the ending.|我不喜歡結局。
subtitles|n.|字幕|I watch it with English subtitles.|我開英文字幕看。
spoiler|n.|劇透|No spoilers, please!|拜託不要劇透！
trailer|n.|預告片|Have you seen the trailer?|你看過預告片了嗎？`,
ph:`What's it about?|它在演什麼？|I've heard of that movie. What's it about?
It's about...|它是在講……|It's about a family that moves to Japan.
No spoilers!|不要劇透！|I haven't finished it yet. No spoilers!
I highly recommend it.|我非常推薦。|It's so good. I highly recommend it.`,
g:{t:"-ing 和 -ed 形容詞", p:"東西、事情 + -ing（boring、exciting、interesting）｜人的感受 + -ed（bored、excited、interested）", e:"-ing 形容「讓人有這種感覺的東西」，-ed 形容「人的感受」。The movie was boring. 是電影很無聊，I was bored. 是我覺得無聊。說 I'm boring 會變成「我這個人很無趣」。",
x:`The ending was [surprising].|結局很出人意料。
I was [surprised] by the ending.|結局讓我很驚訝。
This series is so [exciting]. I'm [excited] about season two.|這部影集好刺激，我很期待第二季。`,
q:`The movie was really ___. I fell asleep.|boring|bored|bore|形容電影用 -ing。
I'm ___ in Korean dramas.|interested|interesting|interest|人的感受用 -ed：be interested in。
The story was very ___. I want to watch it again.|interesting|interested|interest|形容故事用 -ing。
I was ___ when my favorite character died.|shocked|shocking|shock|人的感受用 -ed。shocked 是「很震驚」。
The trailer looks ___. I can't wait to see the movie!|exciting|excited|excite|形容預告片用 -ing。`},
sh:`Have you seen any good movies lately?|你最近有看什麼好看的電影嗎？
Yes! I just finished a great series.|有！我剛追完一部很棒的影集。
What's it about?|它在演什麼？
It's about a detective in London. The plot is so exciting.|是在講倫敦的一個偵探，劇情超刺激。
No spoilers, please! Is the ending good?|拜託不要劇透！結局好看嗎？
I highly recommend it. You should watch it with subtitles.|我非常推薦，你應該開字幕看。`,
sp:`向朋友推薦一部你喜歡的電影或影集：類型、在演什麼（不要劇透）、為什麼好看。|I highly recommend this series. It's a comedy about four friends in New York. The characters are really funny, and every episode is short.
朋友約你看恐怖片，但你不敢看。婉拒，並提議看別的。|Thanks, but I'm not a big fan of horror movies. They're too scary for me. How about a comedy? I heard the new one is really good.`},

{id:38, goal:"能聊喜歡的音樂和歌手，約朋友去聽演唱會，並說出自己的感想。",
w:`band|n.|樂團|What's your favorite band?|你最喜歡哪個樂團？
singer|n.|歌手|She's a famous singer in Taiwan.|她是台灣很有名的歌手。
lyrics|n.|歌詞|I love the lyrics of this song.|我很喜歡這首歌的歌詞。
album|n.|專輯|Their new album comes out in May.|他們的新專輯五月推出。
concert|n.|演唱會|I'm going to a concert this weekend.|我這個週末要去聽演唱會。
live music|n.|現場音樂|This bar has live music on Fridays.|這家酒吧星期五有現場音樂。
stage|n.|舞台|We were close to the stage.|我們離舞台很近。
fan|n.|粉絲|I'm a big fan of jazz.|我超愛爵士樂。
sold out|phr.|賣完了|The tickets sold out in five minutes.|票五分鐘就賣完了。
instrument|n.|樂器|Do you play any instruments?|你會什麼樂器嗎？
playlist|n.|播放清單|I made a playlist for the trip.|我為這趟旅行做了一個播放清單。
perform|v.|表演|They're performing in Taipei next month.|他們下個月在台北表演。`,
ph:`What kind of music do you like?|你喜歡什麼類型的音樂？|So, what kind of music do you like?
I'm a big fan of...|我是……的忠實粉絲。|I'm a big fan of that band.
The tickets are sold out.|票賣完了。|I wanted to go, but the tickets are sold out.
Who's your favorite singer?|你最喜歡的歌手是誰？|Who's your favorite singer right now?`,
g:{t:"喜歡做的事：like / love / enjoy + 動詞-ing", p:"I like + 動詞-ing｜I love + 動詞-ing｜I enjoy + 動詞-ing｜I don't mind + 動詞-ing", e:"說喜歡做什麼事，like、love、enjoy 後面接動詞 -ing。enjoy 後面只能接 -ing，不能接 to。don't mind 是「不介意」，也接 -ing。",
x:`I [love listening] to music on the train.|我很喜歡在火車上聽音樂。
She [enjoys singing] at karaoke.|她很喜歡在 KTV 唱歌。
I [like going] to concerts with friends.|我喜歡跟朋友去聽演唱會。`,
q:`I enjoy ___ to live music.|listening|listen|to listen|enjoy 後面接動詞-ing。
She loves ___ the guitar.|playing|plays|play|love 後面接動詞-ing。
Do you like ___ at karaoke?|singing|sing|sang|like 後面接動詞-ing。
My brother ___ going to concerts.|enjoys|enjoy|enjoying|he 後面的動詞要加 -s。
I don't mind ___ in line for tickets.|waiting|wait|to wait|don't mind 後面接動詞-ing。`},
sh:`What kind of music do you like?|你喜歡什麼類型的音樂？
I love listening to rock. I'm a big fan of this band.|我很愛聽搖滾樂，我是這個樂團的忠實粉絲。
Have you ever been to one of their concerts?|你去過他們的演唱會嗎？
Not yet. The tickets are always sold out.|還沒，票每次都賣完。
They're performing in Taipei next month. Do you want to go?|他們下個月在台北表演，你想去嗎？
I'd love to! Let's buy the tickets together.|我很想去！我們一起買票吧。`,
sp:`向新朋友介紹你喜歡的音樂：類型、最喜歡的歌手或樂團、通常什麼時候聽。|I love listening to pop music. My favorite singer is from Taiwan. I usually listen to music on the train, and I enjoy singing at karaoke, too.
你有兩張演唱會的票，邀請朋友一起去：說是誰的演唱會、什麼時候，並問他有沒有興趣。|Guess what! I have two tickets for a concert next Saturday. It's my favorite band. Are you interested? I'd love to go with you.`},

{id:39, goal:"能在旅遊服務中心問景點、門票和開放時間，並請路人幫忙拍照。",
w:`sightseeing|n.|觀光|We went sightseeing in Kyoto.|我們在京都觀光。
attraction|n.|景點|What's the most popular attraction here?|這裡最受歡迎的景點是什麼？
museum|n.|博物館|The museum is closed on Mondays.|博物館星期一休館。
guide|n.|導遊|Our guide spoke great English.|我們的導遊英文很好。
tour|n.|導覽行程|I'd like to join the walking tour.|我想參加徒步導覽。
entrance|n.|入口|Let's meet at the main entrance.|我們在大門口見。
admission|n.|門票；入場費|Admission is free on Sundays.|星期天免門票。
view|n.|景色|The view from the top is amazing.|從上面看出去的景色超美。
worth|adj.|值得的|It's worth the wait.|值得等。
souvenir|n.|紀念品|I bought some souvenirs for my family.|我買了一些紀念品給家人。
line|n.|排隊的隊伍|The line was really long.|隊伍排得很長。
must-see|adj./n.|必看的（景點）|This temple is a must-see.|這座廟一定要去看。`,
ph:`What's worth seeing around here?|這附近有什麼值得看的？|Excuse me, what's worth seeing around here?
What time does it close?|幾點關門？|What time does the museum close?
Could you take a photo of us?|可以幫我們拍張照嗎？|Excuse me, could you take a photo of us?
Is it within walking distance?|走路可以到嗎？|Is the castle within walking distance?`,
g:{t:"最高級：the best / the most...", p:"the + 短形容詞-est（the oldest）｜the most + 長形容詞（the most famous）｜the best、the worst", e:"問「最……的」用最高級。短的形容詞加 -est，長的形容詞前面加 the most。good 的最高級是 the best。前面一定要有 the。",
x:`What's [the best] way to get there?|去那裡最好的方式是什麼？
This is [the oldest] temple in the city.|這是這個城市最古老的廟。
It's [the most famous] museum in the country.|這是全國最有名的博物館。`,
q:`What's ___ best restaurant around here?|the|a|most|最高級前面要有 the。
This is the ___ building in the city.|tallest|most tall|taller|短形容詞加 -est。
It's the ___ beautiful beach in Taiwan.|most|more|best|長形容詞用 the most。
Where can I find the ___ souvenirs in town?|cheapest|most cheap|cheaper|cheap 是短形容詞，加 -est。
That was the ___ tour of my whole trip.|best|goodest|most good|good 的最高級是 best。`},
sh:`Excuse me, what's worth seeing around here?|不好意思，這附近有什麼值得看的？
The castle is a must-see. It has the best view of the city.|城堡一定要去，那裡看市區的景色最棒。
How much is admission?|門票多少錢？
What time does it close?|幾點關門？
Is it within walking distance?|走路可以到嗎？
Excuse me, could you take a photo of us?|不好意思，可以幫我們拍張照嗎？`,
sp:`你在國外的旅遊服務中心：說你只有一天，問最值得去的景點、門票多少錢和怎麼去。|Hi, I only have one day here. What's the best place to visit? How much is admission, and how do I get there?
外國朋友來台灣玩，問你最推薦哪個景點。推薦一個，並說明原因。|You should visit Taipei 101. It's the tallest building in Taiwan, and the view from the top is amazing. It's worth the trip.`},

{id:40, goal:"檢核 31–39 課：約日期、聊節日、手機求助、聚餐、說過去的事、描述人、聊電影音樂和觀光，並開始說出自己的看法。",
w:`experience|n.|經驗|It was a great experience.|那是一次很棒的經驗。
memory|n.|回憶|I have good memories of that trip.|那趟旅行留下很多美好的回憶。
opinion|n.|看法；意見|What's your opinion?|你的看法是什麼？
describe|v.|描述|Can you describe the man?|你可以描述一下那個人嗎？
compare|v.|比較|Let's compare the two hotels.|我們來比較這兩家飯店。
difference|n.|差別|What's the difference between them?|它們有什麼不一樣？
similar|adj.|相似的|Our tastes are very similar.|我們的喜好很像。
special|adj.|特別的|Today is a special day for me.|今天對我來說是特別的一天。
common|adj.|常見的|That's a common mistake.|那是很常見的錯誤。
especially|adv.|尤其|I love Asian food, especially Thai.|我很愛亞洲菜，尤其是泰國菜。
both|pron./adj.|兩個都|I like both of them.|兩個我都喜歡。
else|adv.|其他|Would you like anything else?|還需要別的嗎？`,
ph:`In my opinion,...|在我看來，……|In my opinion, the book is better.
What do you mean?|你的意思是？|Sorry, what do you mean?
For example,...|例如，……|I like quiet places. For example, small museums.
It depends.|看情況。|I'm not sure. It depends on the price.`,
g:{t:"比較級：-er than / more ... than", p:"短形容詞-er + than（cheaper than）｜more + 長形容詞 + than（more interesting than）｜better than、worse than", e:"比較兩個東西。短形容詞加 -er，長形容詞前面加 more，後面用 than 接比較的對象。good 變 better，bad 變 worse。",
x:`The train is [faster than] the bus.|火車比公車快。
The book is [more interesting than] the movie.|書比電影有趣。
This hotel is [better than] the last one.|這家飯店比上一家好。`,
q:`This phone is ___ than that one.|cheaper|more cheap|cheapest|短形容詞加 -er。
The series is ___ interesting than the movie.|more|most|much|長形容詞用 more ... than。
Today is hotter ___ yesterday.|than|then|that|比較的對象前面用 than。
Her English is ___ than mine.|better|gooder|more good|good 的比較級是 better。
Taipei is ___ crowded than my hometown.|more|very|the most|crowded 用 more ... than。`},
sh:`Which do you like better, movies or series?|電影和影集，你比較喜歡哪一個？
It depends. Series are longer, but movies are more exciting.|看情況。影集比較長，但電影比較刺激。
In my opinion, the book is better than the movie.|在我看來，書比電影好看。
What do you mean? Can you give me an example?|你的意思是？可以舉個例子嗎？
For example, the characters are more interesting in the book.|例如，書裡的角色比較有趣。
That's true. They're both good, though.|說得也是，不過兩個都很好。`,
sp:`比較兩個你去過的城市或國家：哪一個比較大、比較貴、比較好玩，還有你比較喜歡哪一個。|I've been to Tokyo and Bangkok. Tokyo is bigger and more expensive than Bangkok. In my opinion, Bangkok is more fun, especially the night markets.
說一次難忘的經驗（旅行、演唱會或聚會）：什麼時候、跟誰、為什麼特別。|Two years ago, I went to Japan with my family. It was a special trip because it was my first time abroad. I have great memories of the food and the people.`,
test:[31,32,33,34,35,36,37,38,39]},
];
