// Lessons 1-20: practical communication situations (A1). Pipe-separated rows.
// w: en|pos|zh|example|example_zh  ph: en|zh|example  g.x: en|zh  g.q: stem|answer|wrong1|wrong2|explain  sh: en|zh (dialogue lines)  sp: prompt|model
module.exports = [
{id:1, goal:"能跟外國人自我介紹並開啟閒聊：名字、工作、來自哪裡、接著問對方。",
w:`introduce|v.|介紹|Let me introduce myself.|讓我自我介紹一下。
myself|pron.|我自己|I'm here by myself.|我自己一個人來的。
originally|adv.|原本；最初|I'm originally from Tainan.|我老家在台南。
engineer|n.|工程師|I'm an engineer at a tech company.|我在科技公司當工程師。
company|n.|公司|What company do you work for?|你在哪家公司上班？
visit|v./n.|拜訪；遊覽|Is this your first visit to Taiwan?|這是你第一次來台灣嗎？
trip|n.|旅行|How was your trip?|你的旅程怎麼樣？
actually|adv.|其實|Actually, I live near here.|其實我住在這附近。
interesting|adj.|有趣的|That sounds interesting!|聽起來很有趣！
enjoy|v.|享受；喜歡|Are you enjoying Taipei?|你喜歡台北嗎？
weekend|n.|週末|Any plans for the weekend?|週末有什麼計畫嗎？
chat|v./n.|聊天|Nice chatting with you.|很高興跟你聊天。`,
ph:`Nice to meet you.|很高興認識你。|Hi, I'm {name}. Nice to meet you.
What do you do?|你做什麼工作？|So, what do you do?
Where are you from?|你來自哪裡？|Where are you from originally?
Nice talking to you.|很高興跟你聊天（道別用）。|Nice talking to you. See you around!`,
g:{t:"問句接力：回答後反問 And you?", p:"I'm from... And you?｜What about you?｜How about you?", e:"聊天要能接下去：回答完對方的問題，馬上用 And you? / What about you? 把問題丟回去，對話就不會冷場。",
x:`I'm from Taiwan. [And you]?|我來自台灣，你呢？
I work in sales. [What about you]?|我做業務，你呢？
I love it here. [How about you]?|我很喜歡這裡，你呢？`,
q:`A: Where are you from? B: I'm from Taiwan. ___ you?|And|But|So|回答後用 And you? 反問。
A: What do you do? B: I'm a teacher. What ___ you?|about|for|to|What about you? = 那你呢？
___ to meet you.|Nice|Well|Fine|固定說法：Nice to meet you.
A: I have to go now. B: OK. Nice ___ to you.|talking|talk|talked|道別時說 Nice talking to you.
I'm on vacation. How about ___?|you|your|you're|How about you? = 那你呢？`},
sh:`Hi, I'm {name}. Nice to meet you.|嗨，我是 {name}，很高興認識你。
Nice to meet you too. I'm Sarah.|我也很高興認識你，我是 Sarah。
So, what do you do?|那你做什麼工作呢？
I'm an engineer. How about you?|我是工程師，你呢？
Is this your first time in Taiwan?|這是你第一次來台灣嗎？
Nice talking to you. See you around!|很高興跟你聊天，再見！`,
sp:`在聚會上遇到外國人：介紹自己（名字、工作、來自哪裡）並反問他兩個問題。|Hi, I'm {name}. I'm an engineer and I live in Taipei. Where are you from? What do you do?
對方說他是第一次來台灣，接著聊下去。|Oh, really? Welcome! How do you like Taipei so far? Have you tried the night markets?`},

{id:2, goal:"能在咖啡店點飲料：選大小、冰熱、內用外帶、付款。",
w:`order|v./n.|點餐；訂單|Are you ready to order?|你準備好點餐了嗎？
latte|n.|拿鐵|A hot latte, please.|請給我一杯熱拿鐵。
iced|adj.|冰的|I'd like an iced americano.|我要一杯冰美式。
size|n.|尺寸|What size would you like?|你要什麼尺寸？
small|adj.|小的|A small one, please.|小杯的，謝謝。
large|adj.|大的|Can I get a large coffee?|我可以點一杯大杯咖啡嗎？
sugar|n.|糖|No sugar, please.|不要加糖。
milk|n.|牛奶|With oat milk, please.|請加燕麥奶。
for here|phr.|內用|For here or to go?|內用還是外帶？
to go|phr.|外帶|It's to go, thanks.|外帶，謝謝。
pay|v.|付錢|Can I pay by card?|我可以刷卡嗎？
receipt|n.|收據|Do you need a receipt?|你需要收據嗎？`,
ph:`Can I get...?|我可以點……嗎？|Can I get a medium latte?
I'd like...|我想要……|I'd like an iced tea, please.
For here or to go?|內用還是外帶？|For here or to go? – To go, please.
That's all.|就這樣。|That's all, thanks.`,
g:{t:"禮貌點餐：I'd like... / Can I get...?", p:"I'd like + 東西｜Can I get + 東西?｜..., please", e:"點餐時用 I'd like（我想要）或 Can I get...?（我可以點……嗎）比 I want 更禮貌自然，最後加 please。",
x:`[I'd like] a hot latte, please.|我想要一杯熱拿鐵。
[Can I get] a large iced coffee?|可以給我一杯大杯冰咖啡嗎？
[Could I have] some water, please?|可以給我一些水嗎？`,
q:`___ like a cappuccino, please.|I'd|I|I'm|I'd like = I would like，禮貌說法。
Can I ___ a small tea?|get|got|getting|Can I + 動詞原形。
For here or ___ go?|to|for|at|固定說法 to go = 外帶。
Could I ___ the bill?|have|has|having|Could I + 動詞原形。
I'd ___ a hot tea, please.|like|likes|liking|I'd like + 東西 = 我想要……`},
sh:`Hi, what can I get for you?|嗨，你要點什麼？
Can I get a medium iced latte?|可以給我一杯中杯冰拿鐵嗎？
Sure. Any sugar?|好的，要加糖嗎？
No sugar, thanks.|不用加糖，謝謝。
For here or to go?|內用還是外帶？
To go, please. Can I pay by card?|外帶，可以刷卡嗎？`,
sp:`在咖啡店點一杯你常喝的飲料（大小、冰熱、加不加糖、內用外帶）。|Hi, can I get a large hot americano, no sugar? It's to go, please.
店員問你還要什麼，再點一個點心並付款。|Can I also get a blueberry muffin? That's all. Can I pay by card?`},

{id:3, goal:"能在餐廳訂位入座、點主餐與飲料、提出需求並買單。",
w:`table|n.|桌子；座位|A table for two, please.|兩位，謝謝。
menu|n.|菜單|Could we see the menu?|可以給我們看菜單嗎？
recommend|v.|推薦|What do you recommend?|你推薦什麼？
dish|n.|一道菜|This dish is very popular.|這道菜很受歡迎。
starter|n.|前菜|Let's share a starter.|我們分一道前菜吧。
main course|n.|主菜|For the main course, I'll have the steak.|主菜我要牛排。
spicy|adj.|辣的|Is it spicy?|會辣嗎？
allergic|adj.|過敏的|I'm allergic to peanuts.|我對花生過敏。
waiter|n.|服務生|Let's ask the waiter.|我們問一下服務生吧。
bill|n.|帳單|Could we have the bill, please?|可以買單嗎？
tip|n.|小費|Is the tip included?|有含小費嗎？
separately|adv.|分開地|Can we pay separately?|我們可以分開付嗎？`,
ph:`A table for two, please.|兩位，謝謝。|Hi, a table for two, please.
I'll have...|我要點……|I'll have the chicken salad.
What do you recommend?|你推薦什麼？|It's our first time here. What do you recommend?
Could we have the bill?|可以買單嗎？|Excuse me, could we have the bill, please?`,
g:{t:"I'll have...：決定點什麼", p:"I'll have + 餐點｜I'll go with...｜Same for me.", e:"在餐廳決定要點什麼時，最常用 I'll have...。朋友點了一樣的，就說 Same for me.",
x:`[I'll have] the beef noodles.|我要牛肉麵。
[I'll go with] the fish.|我選魚。
[Same for me], please.|我也一樣。`,
q:`I'll ___ the pasta, please.|have|having|had|I'll + 動詞原形。
Could we ___ the bill?|have|has|to have|Could we + 動詞原形。
I'm allergic ___ shrimp.|to|of|with|allergic to + 東西。
A table ___ three, please.|for|of|to|a table for + 人數。
A: I'll have the steak. B: Same ___ me, please.|for|to|at|Same for me. = 我也一樣。`},
sh:`Hi, do you have a table for two?|嗨，有兩位的座位嗎？
Are you ready to order?|可以點餐了嗎？
What do you recommend?|你推薦什麼？
I'll have the steak, medium, please.|我要牛排，五分熟。
Is it spicy? I can't eat spicy food.|會辣嗎？我不能吃辣。
Could we have the bill, please?|可以買單嗎？`,
sp:`走進餐廳：要座位、問推薦、點一道主餐和飲料。|Hi, a table for two, please. What do you recommend? OK, I'll have the chicken curry and an iced tea.
吃完要買單，並問能不能刷卡、分開付。|Excuse me, could we have the bill, please? Can we pay separately? Can I pay by card?`},

{id:4, goal:"能在商店問價錢、問有沒有、議價與付款。",
w:`price|n.|價格|What's the price of this?|這個多少錢？
cost|v.|花費|How much does it cost?|這要多少錢？
expensive|adj.|貴的|It's a bit expensive.|有點貴。
cheap|adj.|便宜的|Do you have anything cheaper?|有便宜一點的嗎？
discount|n.|折扣|Is there a discount?|有折扣嗎？
sale|n.|特價|Is this on sale?|這有特價嗎？
cash|n.|現金|I'll pay in cash.|我付現金。
credit card|n.|信用卡|Do you take credit cards?|你們收信用卡嗎？
change|n.|找零|Here's your change.|這是找你的錢。
bag|n.|袋子|Do you need a bag?|你需要袋子嗎？
look for|phr.|尋找|I'm looking for a gift.|我在找禮物。
just looking|phr.|只是看看|I'm just looking, thanks.|我只是看看，謝謝。`,
ph:`How much is this?|這個多少錢？|Excuse me, how much is this?
I'm just looking.|我只是看看。|No thanks, I'm just looking.
Do you have...?|你們有……嗎？|Do you have this in black?
I'll take it.|我要買這個。|OK, I'll take it.`,
g:{t:"How much is / are...?", p:"How much is + 單數｜How much are + 複數｜It's... / They're...", e:"問價錢時看東西是單數還是複數：一件用 is，多件用 are。回答用 It's... 或 They're...。",
x:`How much [is] this jacket? – [It's] fifty dollars.|這件外套多少錢？50 元。
How much [are] these shoes? – [They're] eighty dollars.|這雙鞋多少錢？80 元。
Do you [take] credit cards?|你們收信用卡嗎？`,
q:`How much ___ these socks?|are|is|be|socks 是複數，用 are。
How much ___ this bag?|is|are|am|bag 是單數，用 is。
I'm ___ for a present.|looking|look|looked|be looking for = 正在找。
Do you have this ___ a smaller size?|in|on|at|in + 尺寸／顏色。
A: How much is this hat? B: ___ twenty dollars.|It's|They're|Its|hat 是單數，用 It's 回答。`},
sh:`Hi, can I help you?|嗨，需要幫忙嗎？
I'm just looking, thanks.|我只是看看，謝謝。
Excuse me, how much is this?|不好意思，這個多少錢？
It's 1,200 dollars. It's on sale.|1200 元，在特價。
Do you have anything cheaper?|有便宜一點的嗎？
OK, I'll take it. Can I pay by card?|好，我要買，可以刷卡嗎？`,
sp:`在店裡看到想買的東西，問價錢、問有沒有折扣，最後決定買。|Excuse me, how much is this? Is there a discount? OK, I'll take it.
店員來招呼，你只想看看；之後再問有沒有其他顏色。|I'm just looking, thanks. Actually, do you have this in blue?`},

{id:5, goal:"能買衣服：問尺寸、顏色、試穿、說合不合身、退換貨。",
w:`try on|phr.|試穿|Can I try this on?|我可以試穿這件嗎？
fitting room|n.|試衣間|Where's the fitting room?|試衣間在哪裡？
medium|adj./n.|中號的；中號|Do you have a medium?|有 M 號嗎？
fit|v.|合身|It fits perfectly.|非常合身。
tight|adj.|緊的|These jeans are too tight.|這件牛仔褲太緊了。
loose|adj.|鬆的|It's a little loose.|有點鬆。
bigger|adj.|大一點的|Do you have a bigger size?|有大一點的尺寸嗎？
style|n.|款式|I like this style.|我喜歡這個款式。
look good|phr.|好看|It looks good on you.|你穿很好看。
return|v.|退貨|Can I return it?|可以退貨嗎？
exchange|v.|換貨|I'd like to exchange this.|我想換這件。
another color|phr.|另一個顏色|Do you have this in another color?|這件有別的顏色嗎？`,
ph:`Can I try this on?|我可以試穿嗎？|Excuse me, can I try this on?
It's too small.|太小了。|It's too small. Do you have a large?
It looks good on you.|你穿很好看。|Wow, it looks good on you!
I'd like to return this.|我想退這個。|Hi, I'd like to return this shirt.`,
g:{t:"too + 形容詞：太……", p:"It's too big / small / tight｜It's not big enough", e:"衣服不合身時用 too（太）＋形容詞。要說「不夠……」就用 not + 形容詞 + enough。",
x:`It's [too] tight.|太緊了。
These pants are [too] long.|這褲子太長了。
It's not big [enough].|不夠大。`,
q:`This shirt is ___ small. I need a bigger one.|too|to|two|too + 形容詞 = 太……
Can I try it ___?|on|in|at|try on = 試穿。
It's not long ___.|enough|too|very|not + 形容詞 + enough = 不夠……
It looks great ___ you.|on|in|at|look good on + 人 = 某人穿很好看。
These shoes are too ___. Do you have a bigger size?|small|big|long|要換大一點的，表示鞋子太小：too small。`},
sh:`Excuse me, can I try this on?|不好意思，我可以試穿這件嗎？
Sure. The fitting room is over there.|當然，試衣間在那邊。
How is it?|怎麼樣？
It's a little tight. Do you have a bigger size?|有點緊，有大一點的嗎？
It looks good on you!|你穿很好看！
Great. I'll take it.|太好了，我要買。`,
sp:`你想買一件外套：問有沒有你的尺寸和其他顏色，然後要求試穿。|Hi, do you have this jacket in a medium? Do you have it in black? Can I try it on?
試穿後太緊，請店員拿大一號。|It's too tight. Can I try a large, please?`},

{id:6, goal:"能問路並聽懂指路：直走、左轉、右轉、在旁邊、走幾分鐘。",
w:`station|n.|車站|Where's the nearest MRT station?|最近的捷運站在哪？
straight|adv.|直直地|Go straight for two blocks.|直走兩個路口。
turn|v.|轉彎|Turn left at the corner.|在轉角左轉。
left|n./adv.|左邊|It's on your left.|在你的左手邊。
right|n./adv.|右邊|Turn right at the traffic light.|在紅綠燈右轉。
corner|n.|轉角|It's on the corner.|在轉角。
block|n.|街區；路口|It's three blocks away.|離這裡三個路口。
across from|phr.|在……對面|It's across from the bank.|在銀行對面。
next to|phr.|在……旁邊|The café is next to the hotel.|咖啡店在飯店旁邊。
far|adj.|遠的|Is it far from here?|離這裡遠嗎？
walk|v./n.|走路|It's a five-minute walk.|走路五分鐘。
get lost|phr.|迷路|I always get lost in this city.|我在這個城市老是迷路。`,
ph:`Excuse me, how do I get to...?|不好意思，……怎麼去？|Excuse me, how do I get to Taipei 101?
Is it far from here?|離這裡遠嗎？|Is it far from here?
You can't miss it.|你一定看得到。|It's right there. You can't miss it.
Could you show me on the map?|可以在地圖上指給我看嗎？|Sorry, could you show me on the map?`,
g:{t:"指路用祈使句", p:"Go straight｜Turn left / right｜Take the second right｜It's on your left", e:"指路時直接用動詞開頭（祈使句）：Go、Turn、Take、Walk。說位置用 on your left / right。",
x:`[Go straight] for two blocks.|直走兩個路口。
[Turn right] at the traffic light.|在紅綠燈右轉。
It's [on your left].|在你左手邊。`,
q:`___ left at the corner.|Turn|Turns|Turning|指路用動詞原形開頭。
It's ___ your right.|on|in|at|on your right = 在你右手邊。
It's across ___ the post office.|from|of|to|across from = 在對面。
How do I ___ to the station?|get|reach|arrive|how do I get to... = 怎麼到……
___ the second right.|Take|Takes|Taking|指路用動詞原形開頭：Take the second right.`},
sh:`Excuse me, how do I get to the train station?|不好意思，火車站怎麼走？
Go straight for two blocks.|直走兩個路口。
Then turn left at the traffic light.|然後在紅綠燈左轉。
It's across from the park.|在公園對面。
Is it far from here?|離這裡遠嗎？
No, it's about a ten-minute walk.|不會，走路大約十分鐘。`,
sp:`你在台北迷路了，問路人怎麼去最近的捷運站，並問遠不遠。|Excuse me, I think I'm lost. How do I get to the nearest MRT station? Is it far from here?
外國人問你便利商店在哪，幫他指路。|Go straight and turn right at the corner. It's next to the bank. You can't miss it.`},

{id:7, goal:"能搭計程車和公車：說目的地、問時間和價錢、請司機停車。",
w:`taxi|n.|計程車|Let's take a taxi.|我們搭計程車吧。
driver|n.|司機|The driver was very friendly.|司機很友善。
address|n.|地址|Here's the address.|這是地址。
airport|n.|機場|Please take me to the airport.|請載我去機場。
traffic|n.|交通；車流|The traffic is terrible today.|今天交通很糟。
fare|n.|車資|How much is the fare?|車資多少？
stop|n./v.|站牌；停|Please stop here.|請在這裡停。
get off|phr.|下車|I'll get off at the next stop.|我下一站下車。
get on|phr.|上車|Get on the bus at the front.|從前門上車。
how long|phr.|多久|How long does it take?|要多久？
hurry|n./v.|趕時間|I'm in a hurry.|我在趕時間。
seat belt|n.|安全帶|Please fasten your seat belt.|請繫好安全帶。`,
ph:`Take me to..., please.|請載我去……|Take me to the Grand Hotel, please.
How long does it take?|要多久？|How long does it take to get there?
Can you stop here?|可以在這裡停嗎？|Can you stop here, please?
Keep the change.|不用找了。|Here you go. Keep the change.`,
g:{t:"How long does it take?", p:"How long does it take (to + 動詞)?｜It takes + 時間", e:"問「要花多久」用 How long does it take?，回答用 It takes + 時間。",
x:`[How long does it take] to get to the airport?|到機場要多久？
[It takes] about thirty minutes.|大約三十分鐘。
It usually [takes] an hour by bus.|搭公車通常要一小時。`,
q:`How long does it ___?|take|takes|took|does 後面用原形 take。
It ___ twenty minutes.|takes|take|taking|It + takes + 時間。
I want to get ___ at the next stop.|off|up|over|下公車 = get off。
Please take me ___ this address.|to|at|in|take me to + 地點。
It takes an hour ___ get there by bus.|to|for|at|It takes + 時間 + to + 動詞原形。`},
sh:`Hi, please take me to Taipei Main Station.|嗨，請載我到台北車站。
Sure. Please fasten your seat belt.|好的，請繫好安全帶。
How long does it take?|要多久？
About twenty minutes, but there's a lot of traffic.|大約二十分鐘，但車很多。
Can you stop here, please?|可以停這裡嗎？
How much is it? Keep the change.|多少錢？不用找了。`,
sp:`上計程車：告訴司機地址、問要多久，說你在趕時間。|Hi, please take me to this address. How long does it take? I'm in a bit of a hurry.
搭公車時問司機這班車有沒有到台北車站、在哪一站下。|Excuse me, does this bus go to Taipei Main Station? Where should I get off?`},

{id:8, goal:"能在機場辦理報到、託運行李、選座位、找登機門。",
w:`passport|n.|護照|May I see your passport?|可以看一下您的護照嗎？
check in|phr.|辦理報到|Where do I check in?|在哪裡辦理報到？
luggage|n.|行李|How many pieces of luggage?|有幾件行李？
carry-on|n.|手提行李|This is my carry-on.|這是我的手提行李。
boarding pass|n.|登機證|Here's your boarding pass.|這是您的登機證。
gate|n.|登機門|Your gate is B12.|您的登機門是 B12。
flight|n.|班機|My flight is delayed.|我的班機延誤了。
window seat|n.|靠窗座位|Can I have a window seat?|可以給我靠窗的位子嗎？
aisle seat|n.|走道座位|I'd prefer an aisle seat.|我比較想要走道的位子。
delayed|adj.|延誤的|The flight is delayed by an hour.|班機延誤一小時。
board|v.|登機|We start boarding at 9:30.|我們 9:30 開始登機。
security|n.|安檢|Security is over there.|安檢在那邊。`,
ph:`I'd like to check in.|我要辦理報到。|Hi, I'd like to check in for my flight to Tokyo.
Can I have a window seat?|可以給我靠窗座位嗎？|Can I have a window seat, please?
What time does boarding start?|幾點開始登機？|What time does boarding start?
Is the flight on time?|班機準時嗎？|Excuse me, is the flight to Osaka on time?`,
g:{t:"Can I / Could I...?：提出請求", p:"Can I have...?｜Could I...?｜Is it possible to...?", e:"在機場、飯店提出請求時，用 Can I...? 或更禮貌的 Could I...?，後面接動詞原形。",
x:`[Can I have] an aisle seat?|可以給我走道座位嗎？
[Could I] take this on the plane?|我可以帶這個上飛機嗎？
[Is it possible to] change my seat?|可以換座位嗎？`,
q:`Could I ___ a window seat?|have|having|has|Could I + 動詞原形。
What time ___ boarding start?|does|is|do|boarding 是單數，用 does。
My flight is ___ by two hours.|delayed|delay|delaying|be delayed = 被延誤。
I'd like to check ___.|in|on|at|check in = 辦理報到。
Is it possible ___ get an earlier flight?|to|for|of|Is it possible to + 動詞原形。`},
sh:`Hi, I'd like to check in. Here's my passport.|嗨，我要辦理報到，這是我的護照。
Do you have any luggage to check?|有要託運的行李嗎？
Just one suitcase. Can I have a window seat?|只有一個行李箱。可以給我靠窗的位子嗎？
Sure. Here's your boarding pass.|好的，這是您的登機證。
Boarding starts at 9:30 at gate B12.|9:30 在 B12 登機門開始登機。
Thank you. Where is security?|謝謝，安檢在哪裡？`,
sp:`在機場櫃台報到：給護照、託運一件行李、要求座位。|Hi, I'd like to check in for my flight to Tokyo. Here's my passport. I have one bag to check. Could I have an aisle seat?
聽到班機延誤，問地勤人員新的登機時間。|Excuse me, is the flight to Tokyo delayed? What time does boarding start now?`},

{id:9, goal:"能在飯店入住：報訂房名字、問早餐和 Wi-Fi、提出需求、退房。",
w:`reservation|n.|預訂|I have a reservation under {fullname}.|我用 {fullname} 的名字訂了房。
check out|phr.|退房|What time do I have to check out?|我幾點要退房？
room|n.|房間|I'd like a quiet room.|我想要安靜的房間。
key card|n.|房卡|Here's your key card.|這是您的房卡。
floor|n.|樓層|Your room is on the 8th floor.|您的房間在八樓。
breakfast|n.|早餐|Is breakfast included?|有含早餐嗎？
included|adj.|包含的|Wi-Fi is included.|包含 Wi-Fi。
password|n.|密碼|What's the Wi-Fi password?|Wi-Fi 密碼是什麼？
elevator|n.|電梯|The elevator is on your right.|電梯在您右邊。
towel|n.|毛巾|Could I have some extra towels?|可以多給我幾條毛巾嗎？
late|adj.|晚的|Can I have a late check-out?|可以晚點退房嗎？
front desk|n.|櫃台|Please call the front desk.|請打給櫃台。`,
ph:`I have a reservation.|我有訂房。|Hi, I have a reservation for two nights.
Is breakfast included?|有含早餐嗎？|Is breakfast included in the price?
Could I have...?|可以給我……嗎？|Could I have an extra pillow?
Can I leave my bags here?|行李可以寄放這裡嗎？|Can I leave my bags here after check-out?`,
g:{t:"There is / There are：有……", p:"Is there...?（單數）｜Are there...?（複數）｜There's a... / There are some...", e:"問飯店有沒有某個設施用 Is there...? / Are there...?，回答用 There is / There are。",
x:`[Is there] a gym in the hotel?|飯店有健身房嗎？
[Are there] any restaurants nearby?|附近有餐廳嗎？
[There's] a pool on the top floor.|頂樓有游泳池。`,
q:`___ there a laundry room?|Is|Are|Do|laundry room 單數，用 Is there。
___ there any good restaurants near here?|Are|Is|Does|restaurants 複數，用 Are there。
Is breakfast ___?|included|include|including|be included = 包含在內。
I have a reservation ___ the name {fullname}.|under|on|at|用某名字訂位 = under the name...
There ___ two restaurants in the hotel.|are|is|have|restaurants 複數，用 There are。`},
sh:`Hi, I have a reservation under {fullname}.|嗨，我用 {fullname} 的名字訂了房。
Welcome. May I see your passport?|歡迎，可以看一下您的護照嗎？
Is breakfast included?|有含早餐嗎？
Yes, from 6:30 to 10:00 on the second floor.|有，6:30 到 10:00 在二樓。
What's the Wi-Fi password?|Wi-Fi 密碼是什麼？
Could I have a late check-out tomorrow?|明天可以晚一點退房嗎？`,
sp:`到飯店櫃台辦入住：報名字、問早餐時間和 Wi-Fi。|Hi, I have a reservation under {fullname} for two nights. Is breakfast included? What's the Wi-Fi password?
退房時想寄放行李到下午。|Hi, I'd like to check out. Can I leave my bags here until 3 p.m.?`},

{id:10, goal:"檢核 1–9 課：把自我介紹、點餐、購物、問路、交通、機場、飯店串成一趟旅程。",
w:`travel|v.|旅行|I love to travel.|我喜歡旅行。
abroad|adv.|在國外|Have you been abroad?|你出過國嗎？
plan|n./v.|計畫|What's your plan for tomorrow?|你明天有什麼計畫？
country|n.|國家|Which country do you want to visit?|你想去哪個國家？
local|adj.|當地的|I want to try local food.|我想吃當地的食物。
tourist|n.|觀光客|This place is full of tourists.|這裡都是觀光客。
map|n.|地圖|Can I have a map?|可以給我一張地圖嗎？
help|n./v.|幫忙|Could you help me?|你可以幫我嗎？
understand|v.|理解|Sorry, I don't understand.|抱歉，我聽不懂。
slowly|adv.|慢慢地|Could you speak more slowly?|可以說慢一點嗎？
repeat|v.|重複|Could you repeat that?|可以再說一次嗎？
mean|v.|意思是|What does that mean?|那是什麼意思？`,
ph:`Could you speak more slowly?|可以說慢一點嗎？|Sorry, could you speak more slowly?
Could you repeat that?|可以再說一次嗎？|Sorry, could you repeat that?
What does ... mean?|……是什麼意思？|What does "to go" mean?
Thanks for your help.|謝謝你的幫忙。|Thanks for your help. Have a nice day!`,
g:{t:"聽不懂時的救命句", p:"Sorry?｜Could you repeat that?｜Could you speak more slowly?｜What does... mean?", e:"真實溝通一定會遇到聽不懂。不要沉默，用這幾句請對方重複、放慢或解釋，就能把對話接下去。",
x:`[Could you repeat that], please?|可以請你再說一次嗎？
[Could you speak more slowly]?|可以說慢一點嗎？
[What does] "receipt" [mean]?|receipt 是什麼意思？`,
q:`Could you speak more ___?|slowly|slow|slower|動詞 speak 用副詞 slowly 修飾。
What does this word ___?|mean|means|meaning|does + 原形 mean。
Could you ___ that, please?|repeat|repeats|repeating|Could you + 原形。
I don't ___. Could you explain?|understand|understood|understanding|don't + 原形。
Sorry? Could you say that ___?|again|against|more|請對方再說一次：Could you say that again?`},
sh:`Hi, I'm {name}. I'm traveling in London for a week.|嗨，我是 {name}，在倫敦旅行一週。
Sorry, could you speak more slowly?|抱歉，可以說慢一點嗎？
Excuse me, how do I get to the museum?|不好意思，博物館怎麼去？
Can I get a latte to go, please?|可以給我一杯外帶拿鐵嗎？
I have a reservation under {fullname}.|我用 {fullname} 的名字訂了房。
Thanks for your help. Have a nice day!|謝謝你的幫忙，祝你有美好的一天！`,
sp:`想像你剛到國外機場：跟計程車司機說飯店地址，問要多久。|Hi, please take me to the Park Hotel. Here's the address. How long does it take?
到飯店後聽不懂櫃台說的話，請他重複並說慢一點，然後問早餐時間。|Sorry, could you repeat that? Could you speak more slowly? What time is breakfast?`, test:[1,2,3,4,5,6,7,8,9]},

{id:11, goal:"能打電話訂位、預約、留言，並聽懂電話裡的回應。",
w:`call|v.|打電話|I'll call you back.|我再回電給你。
book|v.|預訂|I'd like to book a table.|我想訂位。
appointment|n.|預約|I have an appointment at 3.|我三點有預約。
available|adj.|有空的；可用的|Is 7 p.m. available?|晚上七點有位子嗎？
speak to|phr.|跟……說話|Could I speak to Ms. Lee?|可以請李小姐聽電話嗎？
hold on|phr.|稍等|Hold on, please.|請稍等。
message|n.|留言；訊息|Can I leave a message?|我可以留言嗎？
number|n.|號碼|What's your phone number?|你的電話號碼是？
confirm|v.|確認|I'm calling to confirm my booking.|我打來確認我的預訂。
cancel|v.|取消|I need to cancel my appointment.|我需要取消預約。
voicemail|n.|語音信箱；語音留言|I left you a voicemail.|我留了語音留言給你。
tonight|adv./n.|今晚|Do you have a table for tonight?|今晚有位子嗎？`,
ph:`I'm calling to...|我打來是要……|I'm calling to book a table.
Could I speak to...?|請……聽電話好嗎？|Could I speak to the manager?
Can I leave a message?|我可以留言嗎？|He's not here? Can I leave a message?
I'll call back later.|我晚點再打。|OK, I'll call back later.`,
g:{t:"I'd like to... / I'm calling to...", p:"I'd like to + 動詞｜I'm calling to + 動詞", e:"電話開頭直接說目的：I'm calling to book / change / cancel...。I'd like to... 也是禮貌提出需求的好用句。",
x:`[I'm calling to] book a table for four.|我打來訂四位的位子。
[I'd like to] change my appointment.|我想更改預約。
[I'd like to] cancel my booking.|我想取消預訂。`,
q:`I'm calling ___ make an appointment.|to|for|at|I'm calling to + 動詞原形。
I'd like ___ book a table.|to|for|with|I'd like to + 動詞原形。
Hold ___, please.|on|in|at|hold on = 稍等。
Could I ___ to Mr. Chen?|speak|speaks|speaking|Could I + 原形。
I'm ___ to cancel my booking.|calling|call|calls|打電話說明目的：I'm calling to + 動詞原形。`},
sh:`Hello, I'm calling to book a table for tonight.|你好，我打來訂今晚的位子。
For how many people?|幾位？
Four people, at seven o'clock.|四位，七點。
Let me check. Hold on, please.|我查一下，請稍等。
Sorry, we're full at seven. Is eight OK?|抱歉七點滿了，八點可以嗎？
Eight is fine. My name is {name}.|八點可以，我叫 {name}。`,
sp:`打電話到餐廳訂週六晚上的位子（人數、時間、名字）。|Hi, I'm calling to book a table for Saturday night. Four people at 7 p.m. My name is {name}.
打給診所把明天的預約改到下週。|Hello, I have an appointment tomorrow at 10. I'd like to change it to next week. Is Monday available?`},

{id:12, goal:"能看醫生：說症狀、多久了、聽懂醫生的指示。",
w:`symptom|n.|症狀|What are your symptoms?|你有什麼症狀？
fever|n.|發燒|I have a fever.|我發燒了。
headache|n.|頭痛|I've had a headache since yesterday.|我從昨天開始頭痛。
cough|n./v.|咳嗽|I have a bad cough.|我咳得很嚴重。
sore throat|n.|喉嚨痛|I have a sore throat.|我喉嚨痛。
runny nose|n.|流鼻水|My son has a runny nose.|我兒子流鼻水。
dizzy|adj.|頭暈的|I feel dizzy.|我覺得頭暈。
pain|n.|疼痛|I have a pain in my back.|我背痛。
since|prep.|自從|Since Monday.|從星期一開始。
rest|n./v.|休息|Get some rest.|多休息。
medicine|n.|藥|Take this medicine after meals.|飯後吃這個藥。
prescription|n.|處方箋|Here's your prescription.|這是您的處方箋。`,
ph:`I don't feel well.|我不太舒服。|I don't feel well today.
I have a...|我有……（症狀）|I have a fever and a cough.
How long have you had it?|這樣多久了？|How long have you had the cough?
Get well soon!|早日康復！|Take care. Get well soon!`,
g:{t:"I have + 症狀 / since + 時間點", p:"I have a fever / a headache｜since Monday｜for three days", e:"說症狀用 I have + 症狀。說「多久了」：since + 開始的時間點，for + 一段時間。",
x:`[I have] a sore throat.|我喉嚨痛。
I've had a cough [since] Friday.|我從星期五開始咳嗽。
I've had a headache [for] two days.|我頭痛兩天了。`,
q:`I ___ a fever.|have|am|has|說症狀用 I have。
I've been sick ___ Monday.|since|for|from|since + 時間點。
I've had this cough ___ three days.|for|since|in|for + 一段時間。
I feel ___. The room is spinning.|dizzy|dizziness|dizzily|feel + 形容詞。
I've had a fever ___ last night.|since|for|at|since + 開始的時間點（last night）。`},
sh:`What seems to be the problem?|哪裡不舒服？
I have a sore throat and a fever.|我喉嚨痛又發燒。
How long have you had it?|多久了？
Since yesterday morning.|從昨天早上開始。
Take this medicine three times a day.|這個藥一天吃三次。
Get some rest and drink lots of water.|多休息、多喝水。`,
sp:`在國外看醫生：說出你的兩個症狀和開始的時間。|I don't feel well. I have a headache and a bad cough. I've had them since Monday.
問醫生藥怎麼吃、要不要回診。|How often should I take this medicine? Do I need to come back?`},

{id:13, goal:"能在藥局說明需要什麼藥、問用法和副作用。",
w:`pharmacy|n.|藥局|Is there a pharmacy near here?|附近有藥局嗎？
pharmacist|n.|藥師|Ask the pharmacist.|問藥師。
painkiller|n.|止痛藥|Do you have any painkillers?|你們有止痛藥嗎？
cold|n.|感冒|I think I have a cold.|我好像感冒了。
allergy|n.|過敏|I have a pollen allergy.|我對花粉過敏。
tablet|n.|藥片|Take two tablets a day.|一天吃兩顆。
side effect|n.|副作用|Are there any side effects?|有副作用嗎？
sleepy|adj.|想睡的|This medicine may make you sleepy.|這藥可能會讓你想睡。
before meals|phr.|飯前|Take it before meals.|飯前吃。
after meals|phr.|飯後|Take it after meals.|飯後吃。
stomachache|n.|胃痛；肚子痛|I have a stomachache.|我肚子痛。
bandage|n.|繃帶；OK 繃|I need some bandages.|我需要一些 OK 繃。`,
ph:`Do you have something for...?|你們有治……的藥嗎？|Do you have something for a cold?
How many should I take?|要吃幾顆？|How many should I take a day?
Does it have side effects?|有副作用嗎？|Does it have any side effects?
Do I need a prescription?|需要處方箋嗎？|Do I need a prescription for this?`,
g:{t:"How often / How many?", p:"How often...?（多常）｜How many...?（幾個）｜once / twice / three times a day", e:"問吃藥頻率用 How often，問數量用 How many。回答用 once a day（一天一次）、twice a day（兩次）、three times a day（三次）。",
x:`[How often] should I take it? – [Twice a day].|多久吃一次？一天兩次。
[How many] tablets? – Two.|吃幾顆？兩顆。
Take one [three times a day].|一天三次，每次一顆。`,
q:`How ___ should I take this? – Twice a day.|often|many|much|問頻率用 How often。
How ___ tablets should I take?|many|much|often|tablets 可數，用 How many。
Take it ___ a day.|once|one|first|一天一次 = once a day。
Do you have something ___ a headache?|for|to|with|something for + 症狀。
Take two tablets ___ a day, in the morning and at night.|twice|two|second|一天兩次 = twice a day。`},
sh:`Hi, do you have something for a cold?|嗨，有治感冒的藥嗎？
Do you have a fever?|你有發燒嗎？
No, just a runny nose and a sore throat.|沒有，只是流鼻水和喉嚨痛。
Try this. Take one tablet three times a day.|試試這個，一天三次，一次一顆。
Does it make you sleepy?|會讓人想睡嗎？
A little. Don't drive after taking it.|有一點，吃完不要開車。`,
sp:`你在國外胃痛，到藥局說明狀況並買藥。|Hi, I have a stomachache. Do you have something for it? How often should I take it?
問藥師這個藥要飯前還是飯後吃、有沒有副作用。|Should I take it before or after meals? Are there any side effects?`},

{id:14, goal:"能約朋友、答應或婉拒邀請、改約時間。",
w:`invite|v.|邀請|I want to invite you to dinner.|我想邀你吃晚餐。
free|adj.|有空的|Are you free on Friday?|你星期五有空嗎？
busy|adj.|忙的|Sorry, I'm busy that day.|抱歉，那天我很忙。
join|v.|加入|Do you want to join us?|你要加入我們嗎？
party|n.|派對|We're having a party on Saturday.|我們星期六開派對。
sounds good|phr.|聽起來不錯|Sounds good to me!|我覺得不錯！
maybe|adv.|也許|Maybe next time.|也許下次吧。
another time|phr.|改天|Can we do it another time?|我們可以改天嗎？
meet|v.|碰面|Where should we meet?|我們在哪裡碰面？
o'clock|adv.|……點鐘|Let's meet at seven o'clock.|我們七點見。
promise|v.|答應；保證|I promise I'll come.|我保證會去。
can't make it|phr.|沒辦法去|Sorry, I can't make it.|抱歉，我沒辦法去。`,
ph:`Do you want to...?|你想要……嗎？|Do you want to grab a coffee?
I'd love to!|我很樂意！|Dinner on Friday? I'd love to!
I'm afraid I can't.|恐怕我不行。|I'm afraid I can't. I have to work.
How about...?|……怎麼樣？|How about Sunday instead?`,
g:{t:"邀約與回應：Do you want to...? / How about...?", p:"Do you want to + 動詞?｜Let's + 動詞｜How about + 名詞/動詞-ing?", e:"邀約用 Do you want to...? 或 Let's...。提出其他時間或選項用 How about...?，後面接名詞或動詞-ing。",
x:`[Do you want to] see a movie tonight?|你今晚想看電影嗎？
[Let's] meet at the station.|我們在車站碰面吧。
[How about] Saturday afternoon?|星期六下午怎麼樣？`,
q:`Do you want ___ have lunch together?|to|for|at|Do you want to + 原形。
How about ___ hiking on Sunday?|going|go|to go|How about + 動詞-ing。
___ meet at 6:30.|Let's|Let|Lets|Let's = Let us，後接原形。
Sorry, I can't ___ it on Friday.|make|come|go|can't make it = 沒辦法赴約。
How ___ Sunday morning?|about|for|with|How about + 名詞 = ……怎麼樣？`},
sh:`Hey, are you free this Saturday?|嘿，你這星期六有空嗎？
I think so. Why?|應該有，怎麼了？
Do you want to go hiking with us?|你想跟我們去爬山嗎？
I'd love to! What time?|好啊！幾點？
How about nine o'clock at the MRT station?|九點在捷運站怎麼樣？
Sounds good. See you then!|好，到時見！`,
sp:`約一位外國同事這週五下班去吃飯，說時間地點。|Hey, are you free on Friday after work? Do you want to have dinner? How about 7 p.m. at the hot pot place near the office?
朋友約你，但你沒空，婉拒並提出改天。|Thanks for asking, but I'm afraid I can't make it. I have to work. How about next weekend?`},

{id:15, goal:"能聊興趣和週末做了什麼，讓閒聊更自然。",
w:`hobby|n.|嗜好|What are your hobbies?|你的嗜好是什麼？
free time|n.|空閒時間|What do you do in your free time?|你空閒時做什麼？
into|prep.|熱衷於|I'm really into photography.|我很迷攝影。
hiking|n.|健行|I go hiking on weekends.|我週末去健行。
movie|n.|電影|I watched a great movie.|我看了一部很棒的電影。
relax|v.|放鬆|I just relaxed at home.|我就在家放鬆。
went|v.|去（go 的過去式）|I went to Yilan last weekend.|我上週末去了宜蘭。
had|v.|有；吃（have 的過去式）|We had a great time.|我們玩得很開心。
fun|n./adj.|樂趣；好玩的|It was so much fun!|超好玩的！
boring|adj.|無聊的|The movie was boring.|那部電影很無聊。
usually|adv.|通常|I usually play badminton on Sundays.|我星期天通常打羽毛球。
sport|n.|運動（項目）|What sports do you like?|你喜歡什麼運動？`,
ph:`How was your weekend?|週末過得怎樣？|Hi! How was your weekend?
I'm into...|我很喜歡……|I'm into cooking these days.
It was great / OK / boring.|很棒／還好／很無聊|It was great, thanks!
What about you?|你呢？|I stayed home. What about you?`,
g:{t:"過去式：說週末做了什麼", p:"went / had / watched / stayed｜Did you...?｜How was...? – It was...", e:"說已經發生的事用過去式：規則動詞加 -ed（watched、stayed），常用不規則動詞要背（go→went、have→had、see→saw）。",
x:`I [went] to the beach.|我去了海邊。
We [watched] a movie and [had] dinner.|我們看了電影、吃了晚餐。
[How was] it? – It [was] fun!|怎麼樣？很好玩！`,
q:`Last weekend I ___ to Taichung.|went|go|goes|last weekend 用過去式 went。
___ you do anything fun last weekend?|Did|Do|Were|last weekend 是過去的時間，問句用 Did。
A: How was your trip? B: It ___ really relaxing.|was|is|were|問的是過去的事，It 的過去式用 was。
I'm really ___ jazz music.|into|in|on|be into = 很喜歡。
We ___ a movie last night.|watched|watch|watching|last night 用過去式 watched。`},
sh:`Hi! How was your weekend?|嗨！週末過得怎麼樣？
It was great. I went hiking in Yangmingshan.|很棒，我去陽明山爬山。
Nice! What about you?|不錯！你呢？
I just stayed home and watched Netflix.|我就待在家看 Netflix。
What did you watch?|你看了什麼？
A new drama. It was really good!|一部新的影集，很好看！`,
sp:`同事問你週末過得怎樣，說說你做了兩件事，並反問他。|It was good, thanks. I went to the night market on Saturday and watched a movie on Sunday. How about you?
聊你的興趣：做什麼、多久做一次、為什麼喜歡。|I'm really into hiking. I usually go every Sunday because I love nature.`},

{id:16, goal:"能跟陌生人或同事閒聊：天氣、交通、最近怎樣，自然開啟與結束對話。",
w:`small talk|n.|閒聊|I'm not good at small talk.|我不太會閒聊。
lovely|adj.|很好的；宜人的|Lovely day, isn't it?|天氣真好，對吧？
humid|adj.|潮濕的|It's so humid today.|今天好潮濕。
crazy|adj.|瘋狂的；誇張的|The traffic was crazy this morning.|今天早上交通好誇張。
lately|adv.|最近|What have you been up to lately?|你最近在忙什麼？
weather|n.|天氣|The weather is lovely today.|今天天氣很好。
anyway|adv.|總之；不管怎樣|Anyway, I have to go.|總之，我得走了。
catch up|phr.|敘舊；聊近況|Let's catch up soon.|改天聊聊近況吧。
by the way|phr.|順便一提|By the way, how's your new job?|對了，你新工作怎麼樣？
same here|phr.|我也是|Same here!|我也是！
take care|phr.|保重|Take care!|保重！
rainy|adj.|下雨的；多雨的|It's rainy again today, isn't it?|今天又下雨了，對吧？`,
ph:`How's it going?|最近怎樣？|Hey Tom, how's it going?
Nice weather today, isn't it?|今天天氣很好，對吧？|Nice weather today, isn't it?
What have you been up to?|你最近在忙什麼？|Long time no see! What have you been up to?
I'd better get going.|我得走了。|Well, I'd better get going. Nice talking to you!`,
g:{t:"附加問句：..., isn't it?", p:"It's hot, isn't it?｜You're new here, aren't you?｜肯定句 + 否定尾巴", e:"閒聊時用附加問句邀請對方回應：前面肯定，後面就用否定的短問句（isn't it? / aren't you? / don't you?）。",
x:`It's really hot today, [isn't it]?|今天真熱，對吧？
You work on the fifth floor, [don't you]?|你在五樓上班，對吧？
The coffee here is great, [isn't it]?|這裡的咖啡很棒，對吧？`,
q:`It's a lovely day, ___ it?|isn't|is|doesn't|肯定句 It's → 尾巴 isn't it?
You're from Canada, ___ you?|aren't|are|don't|You're → aren't you?
You like spicy food, ___ you?|don't|aren't|do|一般動詞 like → don't you?
What have you been ___ to lately?|up|on|in|be up to = 在忙什麼。
She works here, ___ she?|doesn't|isn't|don't|一般動詞 works → 尾巴用 doesn't she?`},
sh:`Hey, how's it going?|嘿，最近怎樣？
Not bad. It's so humid today, isn't it?|還不錯。今天好潮濕喔，對吧？
I know! And the traffic was crazy this morning.|對啊！而且今天早上交通好誇張。
By the way, how's your new project?|對了，你的新專案怎麼樣？
Busy, but good. Anyway, I'd better go.|很忙但還不錯。總之我得走了。
OK, let's catch up soon. Take care!|好，改天再聊，保重！`,
sp:`在電梯遇到外國同事，用天氣開啟閒聊，再問他最近怎樣。|Hi! It's really hot today, isn't it? How's it going? What have you been up to lately?
聊了一下後禮貌結束對話。|Anyway, I'd better get going. Nice talking to you. Let's catch up soon!`},

{id:17, goal:"能介紹自己的工作：做什麼、在哪裡、喜歡和不喜歡的地方。",
w:`job|n.|工作|What's your job?|你的工作是什麼？
work for|phr.|為……工作|I work for a bank.|我在銀行上班。
in charge of|phr.|負責|I'm in charge of sales.|我負責業務。
colleague|n.|同事|My colleagues are friendly.|我的同事很友善。
boss|n.|老闆；主管|My boss is very strict.|我的主管很嚴格。
office|n.|辦公室|I work in an office downtown.|我在市中心的辦公室上班。
customer|n.|客戶；顧客|I talk to customers every day.|我每天跟客戶講話。
meeting|n.|會議|I have a lot of meetings.|我有很多會議。
overtime|n.|加班|I often work overtime.|我常加班。
salary|n.|薪水|The salary is good.|薪水不錯。
stressful|adj.|有壓力的|My job is a bit stressful.|我的工作有點壓力。
full-time|adj.|全職的|I have a full-time job at a bank.|我在銀行有一份全職工作。`,
ph:`What do you do for a living?|你從事什麼工作？|So, what do you do for a living?
I work in...|我在……行業／部門工作|I work in marketing.
I'm responsible for...|我負責……|I'm responsible for training new staff.
How do you like your job?|你喜歡你的工作嗎？|How do you like your new job?`,
g:{t:"現在簡單式：說工作日常", p:"I work / He works｜I don't... / He doesn't...｜Do you...? / Does she...?", e:"說平常的工作內容用現在簡單式。主詞是 he / she / it 時動詞加 -s，否定用 doesn't。",
x:`I [work] for a tech company.|我在科技公司上班。
My wife [teaches] English.|我太太教英文。
I [don't work] on weekends.|我週末不上班。`,
q:`She ___ for an airline.|works|work|working|she 後面動詞加 -s。
___ you work overtime a lot?|Do|Does|Are|you 用 Do 開頭問。
He ___ like his boss.|doesn't|don't|isn't|he 的否定用 doesn't。
I'm in charge ___ marketing.|of|for|with|in charge of = 負責。
___ she work on weekends?|Does|Do|Is|she 用 Does 開頭問。`},
sh:`So, what do you do for a living?|那你做什麼工作？
I work for a tech company in Neihu.|我在內湖一家科技公司上班。
What do you do there?|你在那裡做什麼？
I'm in charge of customer support.|我負責客戶支援。
How do you like it?|你喜歡嗎？
I like my colleagues, but it's a bit stressful.|我喜歡我的同事，但有點壓力。`,
sp:`向外國朋友介紹你的工作：公司、負責什麼、喜不喜歡。|I work for a tech company in Taipei. I'm in charge of sales. I like my colleagues, but I often work overtime.
問對方的工作並追問一個問題。|What do you do for a living? Oh, that sounds interesting. How long have you been doing that?`},

{id:18, goal:"能有禮貌地抱怨與請求協助：房間問題、上錯菜、東西壞了。",
w:`problem|n.|問題|There's a problem with my room.|我的房間有問題。
broken|adj.|壞掉的|The air conditioner is broken.|冷氣壞了。
work|v.|運作|The shower doesn't work.|蓮蓬頭不能用。
noisy|adj.|吵的|The room is too noisy.|房間太吵了。
dirty|adj.|髒的|The towels are dirty.|毛巾是髒的。
wrong|adj.|錯的|I think this is the wrong order.|我想這份餐送錯了。
fix|v.|修理|Could someone fix it?|可以請人來修嗎？
smell|n./v.|氣味；聞起來|There's a bad smell in the bathroom.|浴室裡有臭味。
complain|v.|抱怨|I'm sorry to complain, but...|抱歉要抱怨一下，但……
manager|n.|經理|Could I speak to the manager?|可以請經理來嗎？
refund|n.|退款|Can I get a refund?|可以退款嗎？
apologize|v.|道歉|We apologize for the trouble.|造成困擾，我們很抱歉。`,
ph:`Excuse me, there's a problem with...|不好意思，……有問題。|Excuse me, there's a problem with my room.
...doesn't work.|……不能用。|The TV doesn't work.
Could you send someone?|可以派人來嗎？|Could you send someone to fix it?
I'm afraid...|恐怕……（委婉帶出壞消息）|I'm afraid this isn't what I ordered.`,
g:{t:"委婉抱怨：I'm afraid... / Could you...?", p:"I'm afraid + 句子｜Could you please + 動詞?｜I was wondering if...", e:"抱怨時先用 Excuse me / I'm afraid... 軟化語氣，再用 Could you please...? 提出具體要求，比直接說 This is bad 有效又禮貌。",
x:`[I'm afraid] the shower doesn't work.|恐怕蓮蓬頭不能用。
[Could you please] bring me a new one?|可以請你幫我換一個新的嗎？
[I was wondering if] I could change rooms.|我在想能不能換房間。`,
q:`The air conditioner doesn't ___.|work|works|working|doesn't + 原形。
Could you please ___ someone to fix it?|send|sending|sent|Could you please + 原形。
I'm ___ this isn't what I ordered.|afraid|sorry for|scared|I'm afraid... = 恐怕……（委婉）。
There's a problem ___ my bill.|with|of|at|a problem with + 東西。
I was wondering ___ I could have another towel.|if|that|what|I was wondering if... = 我在想能不能……`},
sh:`Excuse me, there's a problem with my room.|不好意思，我的房間有問題。
The air conditioner doesn't work.|冷氣不能用。
I'm so sorry. I'll send someone right away.|非常抱歉，我馬上派人過去。
Also, I'm afraid the room is very noisy.|還有，恐怕房間很吵。
Could I change to a quieter room?|可以換到安靜一點的房間嗎？
Of course. We apologize for the trouble.|當然可以，造成困擾很抱歉。`,
sp:`打給飯店櫃台：房間淋浴沒熱水，請他們派人修。|Hi, this is room 805. I'm afraid there's no hot water in the shower. Could you please send someone to fix it?
餐廳上錯菜，禮貌地告訴服務生。|Excuse me, I'm afraid this isn't what I ordered. I ordered the chicken, not the fish.`},

{id:19, goal:"能在超市與便利商店找東西、問位置、結帳和處理會員、袋子等問題。",
w:`aisle|n.|走道（貨架間）|It's in aisle 5.|在第五排走道。
shelf|n.|貨架|It's on the top shelf.|在最上層貨架。
fresh|adj.|新鮮的|Is the fish fresh?|魚新鮮嗎？
frozen|adj.|冷凍的|Frozen food is over there.|冷凍食品在那邊。
bottle|n.|瓶|A bottle of water, please.|一瓶水，謝謝。
pack|n.|包；盒|A pack of gum.|一包口香糖。
checkout|n.|結帳櫃台|Where's the checkout?|結帳櫃台在哪？
cashier|n.|收銀員|The cashier was very kind.|收銀員很親切。
membership card|n.|會員卡|Do you have a membership card?|您有會員卡嗎？
heat up|phr.|加熱|Could you heat this up?|可以幫我加熱嗎？
out of stock|phr.|缺貨|Sorry, it's out of stock.|抱歉，缺貨了。
total|n.|總共|Your total is 230 dollars.|總共 230 元。`,
ph:`Where can I find...?|……在哪裡可以找到？|Excuse me, where can I find the milk?
Which aisle is it in?|在第幾排走道？|I'm looking for the rice. Which aisle is it in?
Could you heat this up?|可以幫我加熱嗎？|Could you heat this up, please?
That's everything.|就這些。|That's everything, thanks.`,
g:{t:"some / any：有沒有", p:"肯定：some｜問句、否定：any｜a bottle / a pack / a bag of...", e:"肯定句用 some，問句和否定句用 any。說數量時用容器：a bottle of water、a pack of gum、a bag of rice。",
x:`Do you have [any] fresh bread?|你們有新鮮麵包嗎？
I'd like [some] apples.|我想要一些蘋果。
A [bottle of] water and a [pack of] tissues.|一瓶水和一包衛生紙。`,
q:`Do you have ___ soy milk?|any|many|a|問句用 any；soy milk 不可數，不能用 many 或 a。
I need ___ eggs.|some|any|a|肯定句用 some。
Sorry, we don't have ___ left.|any|some|no|否定句用 any。
A ___ of chips, please.|bag|bottle|glass|洋芋片用 a bag of。
Can I have a ___ of water, please?|bottle|bag|piece|水用 a bottle of。`},
sh:`Excuse me, where can I find the coffee?|不好意思，咖啡在哪裡？
It's in aisle 3, on the top shelf.|在第三排最上層。
Do you have any oat milk?|你們有燕麥奶嗎？
Sorry, it's out of stock today.|抱歉，今天缺貨。
Do you need a bag?|需要袋子嗎？
No, thanks. Could you heat this up?|不用，謝謝。可以幫我加熱這個嗎？`,
sp:`在國外超市找不到牛奶，問店員在哪裡，再問有沒有低脂的。|Excuse me, where can I find the milk? Do you have any low-fat milk?
在便利商店結帳：不要袋子、請店員加熱便當、問可不可以刷卡。|I don't need a bag, thanks. Could you heat this up? Can I pay by card?`},

{id:20, goal:"檢核 11–19 課：電話、看醫生、藥局、邀約、閒聊、工作、抱怨、購物，一次綜合練習。",
w:`schedule|n.|行程；時間表|My schedule is full this week.|我這週行程很滿。
arrange|v.|安排|Let's arrange a time to meet.|我們約個時間碰面吧。
reason|n.|原因；理由|What's the reason?|原因是什麼？
suggest|v.|建議|What do you suggest?|你有什麼建議？
decide|v.|決定|I can't decide.|我決定不了。
prefer|v.|比較喜歡|I prefer tea to coffee.|比起咖啡我比較喜歡茶。
explain|v.|解釋|Could you explain that again?|你可以再解釋一次嗎？
agree|v.|同意|I agree with you.|我同意你。
sure|adj.|確定的|Are you sure?|你確定嗎？
important|adj.|重要的|This meeting is important to me.|這場會議對我很重要。
appreciate|v.|感激|I really appreciate your help.|非常感謝你的幫忙。
in the end|phr.|最後|In the end, we had a great time.|最後我們玩得很開心。`,
ph:`What do you think?|你覺得呢？|Let's go on Saturday. What do you think?
I'd prefer...|我比較想……|I'd prefer to meet in the afternoon.
That works for me.|這樣我可以。|Friday at 7? That works for me.
I really appreciate it.|非常感謝。|Thanks for helping me. I really appreciate it.`,
g:{t:"表達偏好與建議", p:"I'd prefer (to)...｜Why don't we...?｜What do you think?", e:"溝通時常要商量：用 Why don't we...? 提議，用 I'd prefer... 說你比較想要的，再問 What do you think? 讓對方表達意見。",
x:`[Why don't we] meet at the station?|我們何不在車站碰面？
[I'd prefer] to go in the morning.|我比較想早上去。
Let's try the new place. [What do you think]?|我們試試那家新店，你覺得呢？`,
q:`Why don't we ___ a taxi?|take|taking|to take|Why don't we + 原形。
I'd prefer ___ stay home tonight.|to|for|of|I'd prefer to + 原形。
I really ___ your help.|appreciate|appreciated by|thank for|appreciate + 東西。
That ___ for me.|works|work|working|That works for me = 我可以。
Let's take the train. What do you ___?|think|thinking|thought|What do you think? = 你覺得呢？`},
sh:`Hi, I'm calling to change my appointment.|你好，我打來是要改預約。
I have a bad cold. I have a fever and a cough.|我感冒很嚴重，發燒又咳嗽。
Are you free on Saturday? Why don't we have lunch?|你星期六有空嗎？我們何不一起吃午餐？
I'm afraid there's a problem with my order.|恐怕我的訂單有點問題。
Excuse me, where can I find the bread?|不好意思，麵包在哪裡？
Thanks so much. I really appreciate it.|非常謝謝，真的很感激。`,
sp:`打電話給朋友：說你感冒了所以要取消明天的約，提議改到下週。|Hi, it's {name}. I'm sorry, but I have a bad cold and a fever. I can't make it tomorrow. Why don't we meet next week instead?
跟外國同事說說你這週的工作和週末計畫，並問他的意見。|This week was busy. I had a lot of meetings. This weekend I want to go hiking. What do you think? Do you want to join?`, test:[11,12,13,14,15,16,17,18,19]}
];
