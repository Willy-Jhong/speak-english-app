// Lessons 41-60: a whole trip, start to finish (A1+). Same pipe-separated rows as b01.js.
// w: en|pos|zh|example|example_zh  ph: en|zh|example  g.x: en|zh  g.q: stem|answer|wrong1|wrong2|explain  sh: en|zh (dialogue lines)  sp: prompt|model
module.exports = [
{id:41, goal:"能聽懂安檢人員的指示、回答問題，並找到登機門準時登機。",
w:`liquid|n.|液體|Do you have any liquids in your bag?|你的包包裡有液體嗎？
laptop|n.|筆記型電腦|Please take out your laptop.|請把筆電拿出來。
tray|n.|置物盤|Put your phone in the tray.|把手機放進置物盤。
belt|n.|皮帶|Do I need to take off my belt?|我需要解下皮帶嗎？
pocket|n.|口袋|Is there anything in your pockets?|你的口袋裡有東西嗎？
remove|v.|脫下；拿掉|Please remove your jacket.|請脫下外套。
empty|v./adj.|清空；空的|Please empty your water bottle.|請把水壺裡的水倒掉。
scan|v.|掃描|Scan your boarding pass here.|在這裡掃描登機證。
terminal|n.|航廈|My flight leaves from Terminal Two.|我的班機從第二航廈出發。
departure|n.|出發；出境|Check the departure board for your gate.|看出發資訊看板找你的登機門。
boarding time|n.|登機時間|Boarding time is ten forty.|登機時間是十點四十分。
final call|n.|最後登機廣播|This is the final call for passengers to Tokyo.|這是前往東京旅客的最後登機廣播。`,
ph:`Please take off your shoes.|請脫鞋。|Please take off your shoes and your belt.
Do I need to take out my laptop?|我需要把筆電拿出來嗎？|Excuse me, do I need to take out my laptop?
Which gate is it?|是哪一個登機門？|Excuse me, which gate is it for the flight to Seoul?
Now boarding.|現在開始登機。|The flight to London is now boarding at gate twelve.`,
g:{t:"片語動詞：take off / take out / put ... in", p:"take off + 衣物｜take out + 東西｜put + 東西 + in + 地方｜take it off、take it out（it 放中間）", e:"安檢最常聽到的三個片語動詞：take off（脫下）、take out（拿出來）、put ... in（放進去）。受詞是 it 或 them 時要放在中間，要說 take it out，不是 take out it。",
x:`Please [take off] your jacket.|請脫下外套。
[Take out] your laptop and [put] it [in] the tray.|把筆電拿出來，放進置物盤。
Should I [take] them [off]?|我要把它們脫掉嗎？`,
q:`Please take ___ your shoes.|off|out|in|脫下衣物、鞋子用 take off。
Take ___ your laptop and your phone.|out|off|up|從包包裡拿出來用 take out。
Put your keys ___ the tray.|in|off|out|放進去用 put ... in。
This is my belt. Do I need to take ___?|it off|off it|it up|代名詞 it 要放在中間：take it off。
Your liquids are in your bag. Please take ___.|them out|out them|they out|代名詞 them 放在中間：take them out。`},
sh:`Please take off your shoes and put them in the tray.|請脫鞋，放進置物盤。
Do I need to take out my laptop?|我需要把筆電拿出來嗎？
Yes, please. Do you have any liquids?|要，麻煩你。你有帶液體嗎？
Just this small bottle of water.|只有這一小瓶水。
Excuse me, which gate is it for the flight to Seoul?|不好意思，飛首爾的班機是哪一個登機門？
It's gate twelve. Boarding time is ten forty.|十二號登機門，登機時間是十點四十分。`,
sp:`安檢人員問你包包裡有沒有液體和電子產品。回答，並問要不要脫鞋。|I have a small bottle of water and a laptop. Do I need to take them out? And should I take off my shoes?
你找不到登機門，而且快要登機了。問機場人員登機門在哪裡、走過去要多久。|Excuse me, I can't find my gate. It's the flight to Seoul. Which gate is it, and how long does it take to walk there?`},

{id:42, goal:"能在飛機上找座位、跟空服員要東西、點餐，並客氣地請別人幫忙。",
w:`flight attendant|n.|空服員|The flight attendant brought me some water.|空服員拿了一些水給我。
blanket|n.|毯子|Could I have a blanket, please?|可以給我一條毯子嗎？
pillow|n.|枕頭|I need a pillow for my neck.|我需要一個枕頭墊脖子。
headphones|n.|耳機|My headphones aren't working.|我的耳機壞了。
overhead bin|n.|座位上方的行李櫃|Put your bag in the overhead bin.|把你的包包放進上方的行李櫃。
tray table|n.|餐桌板|Please put up your tray table.|請收起餐桌板。
fasten|v.|繫上|Please fasten your seat belt.|請繫上安全帶。
take off|phr.|起飛|The plane takes off in ten minutes.|飛機十分鐘後起飛。
land|v.|降落|We land at six in the morning.|我們早上六點降落。
turbulence|n.|亂流|There was a lot of turbulence.|亂流很多。
lavatory|n.|（飛機上的）洗手間|The lavatory is at the back.|洗手間在後面。
switch seats|phr.|換座位|Would you mind switching seats with me?|你介意跟我換座位嗎？`,
ph:`What drinks do you have?|有什麼飲料？|Excuse me, what drinks do you have?
Chicken or beef?|雞肉還是牛肉？|Would you like chicken or beef?
Would you mind...?|你介意……嗎？|Would you mind switching seats?
Excuse me, I think this is my seat.|不好意思，這好像是我的位子。|Excuse me, I think this is my seat. I have the window seat.`,
g:{t:"客氣地請人幫忙：Would you mind + 動詞-ing?", p:"Would you mind + 動詞-ing?｜Not at all.（不介意）｜Sorry, but...（婉拒）", e:"Would you mind...? 是很客氣的請求，後面接動詞 -ing。注意回答：不介意要說 Not at all. 或 No problem. 說 Yes 反而是「我介意」。",
x:`[Would you mind] switching seats with me?|你介意跟我換座位嗎？
[Would you mind] closing the window shade?|你介意把遮陽板拉下來嗎？
[Not at all.] Go ahead.|一點也不介意，請便。`,
q:`Would you mind ___ your seat up?|putting|put|to put|Would you mind 後面接動詞-ing。
Would you mind ___ me with my bag?|helping|help|helped|Would you mind 後面接動詞-ing。
A: Would you mind switching seats? B: ___. I'm happy to.|Not at all|Yes, I would|Yes, please|不介意要說 Not at all。
___ you mind turning down the volume?|Would|Are|Could|固定說法：Would you mind...?
Would you mind ___ a little? I can't get out.|moving|move|moves|Would you mind 後面接動詞-ing。`},
sh:`Excuse me, I think this is my seat.|不好意思，這好像是我的位子。
Oh, sorry! Let me check my boarding pass.|喔，抱歉！我看一下我的登機證。
Could I have a blanket and some water, please?|可以給我一條毯子和一些水嗎？
Would you like chicken or beef?|你要雞肉還是牛肉？
Chicken, please. And an orange juice.|雞肉，謝謝，還要一杯柳橙汁。
Would you mind switching seats so I can sit with my friend?|你介意換個位子，讓我跟朋友坐一起嗎？`,
sp:`你想睡覺，但旁邊乘客的閱讀燈很亮。客氣地請他幫忙。|Excuse me, sorry to bother you. Would you mind turning off the light? I'd like to sleep for a while.
空服員來送餐。點餐，並多要一條毯子和一杯水。|Chicken, please. And could I have some water? Also, could I have another blanket? It's a little cold.`},

{id:43, goal:"能回答入境審查的問題：來做什麼、待多久、住哪裡，並順利通過海關。",
w:`immigration|n.|入境審查|The line at immigration was long.|入境審查排了很長的隊。
customs|n.|海關|We went through customs quickly.|我們很快就通過海關了。
officer|n.|官員；警官|The officer asked me a few questions.|官員問了我幾個問題。
purpose|n.|目的|What's the purpose of your visit?|你這次來的目的是什麼？
vacation|n.|假期；度假|I'm here on vacation.|我是來度假的。
business|n.|公事；生意|Are you here on business?|你是來出差的嗎？
visa|n.|簽證|Do I need a visa for Japan?|去日本需要簽證嗎？
declare|v.|申報|Do you have anything to declare?|你有東西要申報嗎？
form|n.|表格|Please fill out this form.|請填寫這張表格。
fingerprint|n.|指紋|Please scan your fingerprints here.|請在這裡掃描指紋。
arrival card|n.|入境卡|I forgot to fill out the arrival card.|我忘了填入境卡。
return ticket|n.|回程機票|Can I see your return ticket?|我可以看你的回程機票嗎？`,
ph:`What's the purpose of your visit?|你這次來的目的是什麼？|What's the purpose of your visit to the US?
I'm here on vacation.|我是來度假的。|I'm here on vacation with my family.
How long will you be staying?|你會待多久？|How long will you be staying in Canada?
Nothing to declare.|沒有東西要申報。|No, I have nothing to declare.`,
g:{t:"說計畫：be going to + 動詞", p:"I'm going to + 動詞｜We're going to + 動詞｜Are you going to + 動詞?｜I'm not going to + 動詞", e:"已經決定好的計畫用 be going to。入境時說你打算做什麼、住哪裡、待多久，都用這個句型。",
x:`[I'm going to] stay for five days.|我打算待五天。
[We're going to] visit some friends in Boston.|我們要去波士頓拜訪朋友。
Where [are] you [going to] stay?|你打算住哪裡？`,
q:`I'm going ___ stay at a hotel downtown.|to|for|at|be going to + 動詞原形。
We ___ going to travel around the country.|are|is|am|we 搭配 are。
How long are you going to ___ here?|stay|staying|stayed|going to 後面用動詞原形。
She ___ going to visit her sister in Sydney.|is|are|be|she 搭配 is。
I'm ___ going to work here. I'm just a tourist.|not|no|don't|否定是 I'm not going to...`},
sh:`What's the purpose of your visit?|你這次來的目的是什麼？
I'm here on vacation.|我是來度假的。
How long are you going to stay?|你打算待多久？
I'm going to stay for five days.|我打算待五天。
Where are you going to stay?|你打算住哪裡？
At a hotel downtown. Here's my return ticket.|住市中心的飯店，這是我的回程機票。`,
sp:`入境審查官問你來做什麼、待多久、住哪裡。一次回答完。|I'm here on vacation. I'm going to stay for one week. I'm going to stay at a hotel near the station, and here's my return ticket.
海關人員問你行李裡有沒有食物或要申報的東西。回答他。|No, I have nothing to declare. I only have some clothes and a few snacks. There's no fresh food in my bag.`},

{id:44, goal:"能比較住宿的價錢、地點和設備，說出哪裡不夠好，並打電話或在櫃台訂房。",
w:`hostel|n.|青年旅館|Hostels are cheap and fun.|青年旅館又便宜又好玩。
guesthouse|n.|民宿|We stayed at a small guesthouse by the sea.|我們住在海邊的一間小民宿。
double room|n.|雙人房（一張大床）|I'd like a double room for two nights.|我要一間雙人房，住兩晚。
twin room|n.|雙床房|Do you have a twin room?|你們有雙床房嗎？
per night|phr.|每晚|It's ninety dollars per night.|一個晚上九十美元。
location|n.|地點|The location is perfect.|地點非常好。
convenient|adj.|方便的|It's convenient for the subway.|搭地鐵很方便。
downtown|adv./n.|市中心|I want to stay downtown.|我想住在市中心。
facilities|n.|設施|The hotel has great facilities.|這家飯店的設施很棒。
private|adj.|私人的；獨立的|I'd like a private bathroom.|我要獨立的浴室。
shared|adj.|共用的|The kitchen is shared.|廚房是共用的。
cancellation|n.|取消|Is there free cancellation?|可以免費取消嗎？`,
ph:`Do you have any rooms available?|你們還有空房嗎？|Do you have any rooms available for tonight?
How much is it per night?|一個晚上多少錢？|How much is it per night with breakfast?
Is there free cancellation?|可以免費取消嗎？|Is there free cancellation before Friday?
I'd like to book a room.|我想訂一間房。|I'd like to book a room for three nights.`,
g:{t:"夠不夠：形容詞 + enough", p:"形容詞 + enough（big enough）｜not + 形容詞 + enough（not quiet enough）｜too + 形容詞（too far）", e:"enough 放在形容詞後面，表示「夠……」。not big enough 是「不夠大」，意思和 too small 一樣。比較住宿時很好用。",
x:`The room is big [enough] for two people.|這間房夠兩個人住。
It's cheap, but it's [not] clean [enough].|很便宜，但是不夠乾淨。
The hostel is [too far] from the station.|這間青年旅館離車站太遠了。`,
q:`The bed isn't big ___ for both of us.|enough|too|very|enough 放在形容詞後面。
This hotel is ___ expensive. Let's find a cheaper one.|too|enough|not|太貴用 too + 形容詞。
Is the room quiet ___ to sleep in?|enough|too|much|夠安靜是 quiet enough。
The location isn't ___ enough. It's an hour from downtown.|convenient|convenience|more convenient|enough 前面用形容詞原級。
It's ___ small for four people. We need a bigger room.|too|enough|not enough|太小用 too small。`},
sh:`Do you have any rooms available for this weekend?|這個週末還有空房嗎？
Yes, we have a double room and a twin room.|有，我們有一間雙人房和一間雙床房。
How much is the double room per night?|雙人房一個晚上多少錢？
It's ninety dollars, and breakfast is included.|九十美元，含早餐。
Is it big enough for two people and a child?|夠兩個大人和一個小孩住嗎？
Great. I'd like to book it for two nights.|太好了，我想訂兩個晚上。`,
sp:`打電話到飯店：問這個週末有沒有空房、一晚多少錢、有沒有含早餐。|Hi, do you have any rooms available for this weekend? How much is a double room per night? And is breakfast included?
朋友推薦一間很便宜的青年旅館，但你覺得不適合。說出兩個理由。|Thanks, but I don't think it's right for me. It's too far from downtown, and the room isn't quiet enough. I'd like a private bathroom, too.`},

{id:45, goal:"能在機場說明行李沒到、描述行李的樣子，並在班機延誤或取消時問清楚怎麼辦。",
w:`baggage claim|n.|行李提領處|Where is the baggage claim?|行李提領處在哪裡？
suitcase|n.|行李箱|My suitcase is black with a red tag.|我的行李箱是黑色的，有紅色吊牌。
baggage tag|n.|行李條|Here's my baggage tag.|這是我的行李條。
lost and found|n.|失物招領處|Try the lost and found office.|去失物招領處問問看。
report|v./n.|申報；報告|I'd like to report a missing bag.|我要申報行李遺失。
connecting flight|n.|轉機班機|I missed my connecting flight.|我沒趕上轉機的班機。
rebook|v.|重新訂位|Can you rebook me on the next flight?|可以幫我改訂下一班飛機嗎？
compensation|n.|賠償|Can I get compensation for the delay?|班機延誤可以拿到賠償嗎？
voucher|n.|兌換券|They gave us a meal voucher.|他們給了我們一張餐券。
contact|v.|聯絡|We'll contact you when we find it.|找到之後我們會聯絡你。
overnight|adv./adj.|過夜；一整夜|We had to stay overnight in Dubai.|我們不得不在杜拜過夜。
stuck|adj.|被困住的|We're stuck at the airport.|我們被困在機場了。`,
ph:`My bag didn't arrive.|我的行李沒有到。|Excuse me, my bag didn't arrive.
What does it look like?|它長什麼樣子？|What does your suitcase look like?
When is the next flight?|下一班飛機是什麼時候？|When is the next flight to Taipei?
How long is the delay?|會延誤多久？|Excuse me, how long is the delay?`,
g:{t:"現在完成式入門：have / has + 過去分詞", p:"I've lost + 東西｜My bag hasn't arrived｜The flight has been delayed / canceled", e:"事情已經發生，而且現在還有影響時，用 have 或 has 加過去分詞。先把這幾句當成固定說法記起來：I've lost...、It hasn't arrived.、It has been delayed.",
x:`[I've lost] my baggage tag.|我把行李條弄丟了。
My suitcase [hasn't arrived] yet.|我的行李箱還沒到。
The flight [has been canceled].|班機被取消了。`,
q:`My bag ___ arrived yet.|hasn't|haven't|didn't|my bag 是單數，用 hasn't + 過去分詞。
I ___ lost my passport. What should I do?|have|has|am|I 搭配 have。
Our flight has ___ delayed for three hours.|been|be|being|has been + 過去分詞，表示被延誤。
We ___ missed our connecting flight.|have|has|are|we 搭配 have。
She has ___ her phone. She can't find it anywhere.|lost|lose|losing|has 後面用過去分詞 lost。`},
sh:`Excuse me, my suitcase hasn't arrived.|不好意思，我的行李箱沒有到。
I'm sorry about that. What does it look like?|很抱歉，它長什麼樣子？
It's a large black suitcase with a red tag.|是一個黑色的大行李箱，有紅色吊牌。
Please fill out this form. We'll contact you.|請填這張表格，我們會聯絡你。
The flight has been delayed. When is the next one?|班機延誤了，下一班是什麼時候？
Can you rebook me on the next flight, please?|可以幫我改訂下一班飛機嗎？`,
sp:`你在行李轉盤等了很久，行李沒出來。到櫃台說明，並描述你的行李。|Excuse me, my suitcase hasn't arrived. It's a medium-sized blue suitcase with a yellow tag. Here's my baggage tag. I'm staying at the Park Hotel.
你的班機取消了。問航空公司櫃台下一班是幾點、能不能改訂、有沒有餐券。|My flight has been canceled. When is the next flight to Taipei? Can you rebook me, please? And can I get a meal voucher?`},

{id:46, goal:"能在夜市或市場指著東西點餐、問裡面有什麼、問味道，並說要幾個。",
w:`stall|n.|攤位|This stall sells the best dumplings.|這個攤位賣的水餃最好吃。
vendor|n.|攤販|The vendor gave me a free sample.|攤販給了我免費試吃。
snack|n.|小吃；點心|Let's get a snack at the night market.|我們去夜市買點小吃吧。
grilled|adj.|烤的|I'd like the grilled chicken.|我要烤雞。
fried|adj.|炸的；炒的|Fried rice is my favorite.|炒飯是我的最愛。
steamed|adj.|蒸的|These steamed buns are still hot.|這些包子還熱熱的。
dumpling|n.|水餃|Ten dumplings, please.|十個水餃，謝謝。
skewer|n.|串燒|Two chicken skewers, please.|兩串雞肉串，謝謝。
sour|adj.|酸的|This sauce is a little sour.|這個醬有一點酸。
salty|adj.|鹹的|The soup is too salty for me.|這個湯對我來說太鹹了。
bite|n.|一口|Do you want a bite?|你要吃一口嗎？
sample|n.|試吃品|Can I try a sample?|我可以試吃嗎？`,
ph:`What's in it?|裡面有什麼？|It looks good. What's in it?
What's this called?|這個叫什麼？|Excuse me, what's this called?
I'll take two of these.|這個我要兩個。|I'll take two of these and one of those.
Is it spicy?|這個會辣嗎？|Is it spicy? I can't eat spicy food.`,
g:{t:"指著東西點：this / that / these / those", p:"this + 單數（近）｜that + 單數（遠）｜these + 複數（近）｜those + 複數（遠）｜two of these、one of those", e:"不知道食物的名字時，指著說就可以。近的用 this（一個）和 these（好幾個），遠的用 that 和 those。要幾個就說 two of these.",
x:`What's [this] called?|這個叫什麼？
How much are [those] skewers?|那些串燒多少錢？
I'll take three of [these], please.|這個我要三個，謝謝。`,
q:`How much is ___ one over there?|that|this|these|遠的、單數用 that。
___ dumplings here look delicious.|These|This|That|近的、複數用 these。
I'll take two of ___ on the top shelf.|those|that|this|遠的、複數用 those。
What's ___ in my hand? Is it sweet or salty?|this|those|these|手上的、單數用 this。
Are ___ buns over there steamed or fried?|those|this|that|遠的、複數用 those。`},
sh:`Excuse me, what's this called?|不好意思，這個叫什麼？
It's a scallion pancake. Would you like a sample?|這是蔥油餅，要試吃嗎？
It's delicious! What's in it?|好好吃！裡面有什麼？
I'll take two of these and one of those.|這個我要兩個，那個要一個。
Is it spicy? I can't eat spicy food.|這個會辣嗎？我不能吃辣。
Not at all. That's five dollars, please.|一點也不辣。一共五美元，謝謝。`,
sp:`你帶外國朋友逛夜市。指著一樣小吃介紹：叫什麼、裡面有什麼、是什麼味道。|This is stinky tofu. It's fried tofu with a sour and spicy sauce. It smells strong, but it's delicious. Do you want a bite?
你在國外的市場看到沒吃過的東西。問老闆這是什麼、會不會辣，然後買兩個。|Excuse me, what's this called? What's in it? Is it spicy? OK, I'll take two of these, please.`},

{id:47, goal:"能在市集問價錢、客氣地殺價、決定買或不買，並請老闆包裝。",
w:`bargain|v./n.|殺價；划算的東西|You can bargain at this market.|這個市場可以殺價。
handmade|adj.|手工的|These bags are all handmade.|這些包包都是手工做的。
postcard|n.|明信片|I want to send a postcard to my mom.|我想寄一張明信片給我媽媽。
magnet|n.|磁鐵|I collect magnets from every country.|我蒐集每個國家的磁鐵。
keychain|n.|鑰匙圈|This keychain is a gift for my friend.|這個鑰匙圈是要送朋友的禮物。
deal|n.|交易；划算的價錢|That's a good deal.|這個價錢很划算。
offer|v./n.|出價；提供|I can offer you fifteen dollars.|我可以出十五美元。
final price|n.|最後的價錢|Is that your final price?|這是你最後的價錢嗎？
wrap|v.|包裝|Could you wrap it for me?|可以幫我包起來嗎？
fragile|adj.|易碎的|Be careful. It's fragile.|小心，這個易碎。
quality|n.|品質|The quality is really good.|品質真的很好。
cash only|phr.|只收現金|Sorry, it's cash only.|抱歉，只收現金。`,
ph:`Can you give me a discount?|可以算便宜一點嗎？|It's a little expensive. Can you give me a discount?
That's too expensive.|太貴了。|Thirty dollars? That's too expensive.
I'll think about it.|我考慮一下。|Thanks. I'll think about it.
It's a deal.|成交。|Twenty for two? OK, it's a deal.`,
g:{t:"談條件：If I..., can you...?", p:"If + 現在式, can you / will you + 動詞?｜If you + 現在式, I'll + 動詞", e:"殺價最好用的句型：先說條件，再說要求。If 後面用現在式，不用 will。例如 If I buy two, can you give me a discount?",
x:`[If] I buy two, [can you] give me a discount?|如果我買兩個，可以算便宜一點嗎？
[If] you pay cash, [I'll] give you ten percent off.|如果你付現，我給你打九折。
[If] it's too expensive, [I won't] buy it.|如果太貴，我就不買了。`,
q:`If I ___ three, can I get one free?|buy|will buy|bought|if 後面用現在式，不用 will。
If you pay cash, I ___ give you a better price.|will|am|did|結果的那一句用 will + 動詞。
If it ___ handmade, I'll take it.|is|will be|was|if 後面用現在式 is。
___ I buy two, can you give me a discount?|If|So|But|說條件用 If 開頭。
If you don't like it, you ___ return it tomorrow.|can|did|are|if 句的結果可以用 can + 動詞。`},
sh:`How much is this handmade bag?|這個手工包多少錢？
It's forty dollars. The quality is very good.|四十美元，品質非常好。
That's too expensive. Can you give me a discount?|太貴了，可以算便宜一點嗎？
If I buy two, can you make it sixty?|如果我買兩個，可以算六十嗎？
OK, it's a deal. Sixty dollars for two.|好，成交。兩個六十美元。
Great. Could you wrap them for me? They're gifts.|太好了，可以幫我包起來嗎？這是要送人的。`,
sp:`你在國外市集看上一個手工杯子，老闆開價三十美元。客氣地殺價。|It's very nice, but thirty dollars is too expensive for me. Can you give me a discount? If I buy two, can you make it fifty?
老闆不肯降價，你決定不買。客氣地結束對話。|I see. Thank you, but that's still too expensive for me. I'll think about it. Have a nice day!`},

{id:48, goal:"能在租車公司租車：說要租幾天、問保險和還車，並在加油站加油。",
w:`driver's license|n.|駕照|Can I see your driver's license?|我可以看你的駕照嗎？
insurance|n.|保險|Does the price include insurance?|價錢有含保險嗎？
automatic|adj./n.|自排的；自排車|I'd like an automatic, please.|我要自排車，謝謝。
gas station|n.|加油站|Is there a gas station near here?|這附近有加油站嗎？
fill up|phr.|加滿|Fill it up, please.|請加滿。
tank|n.|油箱|Please return the car with a full tank.|還車時請把油加滿。
parking lot|n.|停車場|The car is in the parking lot.|車子在停車場。
GPS|n.|衛星導航|Does the car have GPS?|車上有導航嗎？
drop off|phr.|歸還；放下|Can I drop off the car at the airport?|我可以在機場還車嗎？
scratch|n./v.|刮痕；刮傷|There's a scratch on the door.|門上有一道刮痕。
highway|n.|高速公路|Take the highway to the coast.|走高速公路到海邊。
toll|n.|過路費|Is there a toll on this road?|這條路要收過路費嗎？`,
ph:`I'd like to rent a car.|我想租車。|Hi, I'd like to rent a car for three days.
Is insurance included?|有含保險嗎？|Is insurance included in the price?
Where do I return it?|要在哪裡還車？|Where do I return it on Friday?
Fill it up, please.|請加滿。|Fill it up with regular, please.`,
g:{t:"說多久：for / until / from ... to", p:"for + 一段時間（for three days）｜until + 時間點（until Friday）｜from + 開始 + to + 結束", e:"for 接「多長」，until 接「到什麼時候為止」，from ... to ... 接開始和結束。租車、訂房、請假都會用到。",
x:`I'd like to rent a car [for] three days.|我想租三天的車。
I need it [until] Friday morning.|我要用到星期五早上。
The office is open [from] eight [to] six.|辦公室從八點開到六點。`,
q:`I'd like to rent it ___ a week.|for|until|from|一段時間用 for。
You can keep the car ___ Sunday night.|until|in|at|到某個時間點為止用 until。
We're open from nine ___ five.|to|for|at|from ... to ... 是一組。
We drove ___ six hours without a break.|for|until|from|一段時間用 for。
The gas station is open ___ midnight.|until|for|in|到午夜為止用 until。`},
sh:`Hi, I'd like to rent a car for three days.|你好，我想租三天的車。
Sure. Can I see your driver's license?|好的，我可以看你的駕照嗎？
Here you are. Is insurance included?|在這裡。有含保險嗎？
Yes, it is. Please return it with a full tank.|有。還車時請把油加滿。
Can I drop it off at the airport on Friday?|我星期五可以在機場還車嗎？
Fill it up, please. And can I pay by card?|請加滿，可以刷卡嗎？`,
sp:`你在國外機場的租車櫃台：說要租幾天、要自排車，問保險和在哪裡還車。|Hi, I'd like to rent a car for five days. I'd like an automatic, please. Is insurance included? And can I drop it off downtown?
取車時你發現車門有刮痕。告訴租車人員，請他記下來。|Excuse me, there's a scratch on the door. It was there before I took the car. Could you write it down, please?`},

{id:49, goal:"能報名當地行程：問集合地點、時間、包含什麼，並聽懂導遊說接下來的安排。",
w:`group|n.|團體；一團人|We're a group of six.|我們一行六個人。
itinerary|n.|行程表|Can I see the itinerary?|我可以看行程表嗎？
meeting point|n.|集合地點|The meeting point is the hotel lobby.|集合地點是飯店大廳。
half-day|adj.|半天的|We booked a half-day tour.|我們訂了半日遊。
full-day|adj.|一整天的|The full-day tour includes lunch.|一日遊有含午餐。
sign up|phr.|報名|I'd like to sign up for the boat tour.|我想報名搭船的行程。
landmark|n.|地標|This tower is a famous landmark.|這座塔是有名的地標。
scenery|n.|風景|The scenery along the coast is amazing.|沿海的風景美極了。
sunset|n.|日落|We watched the sunset from the hill.|我們在山丘上看日落。
ferry|n.|渡輪|The ferry leaves every thirty minutes.|渡輪每三十分鐘一班。
cable car|n.|纜車|Let's take the cable car to the top.|我們搭纜車到山頂吧。
on foot|phr.|步行|We explored the old town on foot.|我們用走的逛舊城區。`,
ph:`What does the tour include?|行程包含什麼？|What does the tour include? Is lunch included?
Where do we meet?|我們在哪裡集合？|Where do we meet in the morning?
How long is the tour?|行程多長？|How long is the tour, about three hours?
Is there free time?|有自由活動時間嗎？|Is there free time for shopping?`,
g:{t:"說接下來的安排：will + 動詞", p:"We'll + 動詞｜The bus will + 動詞｜Will we + 動詞?｜We won't + 動詞", e:"導遊說明接下來的行程時常用 will。will 後面接動詞原形，口語常縮成 'll，否定是 won't。",
x:`[We'll] meet in the hotel lobby at eight.|我們八點在飯店大廳集合。
The bus [will] leave at eight fifteen.|巴士八點十五分出發。
We [won't] have time for shopping today.|我們今天不會有時間逛街。`,
q:`We ___ meet in front of the hotel tomorrow.|will|are|did|說接下來的安排用 will。
The tour will ___ at nine o'clock.|start|starts|starting|will 後面用動詞原形。
___ we have time for lunch?|Will|Are|Did|問接下來的事用 Will we...?
We ___ be back before sunset, so bring a jacket.|won't|aren't|don't|will 的否定是 won't。
After lunch, we'll ___ the cable car to the top.|take|took|taking|'ll 後面用動詞原形。`},
sh:`I'd like to sign up for the full-day tour.|我想報名一日遊。
What does the tour include?|行程包含什麼？
It includes lunch, the ferry, and the cable car.|包含午餐、渡輪和纜車。
Where do we meet?|我們在哪裡集合？
We'll meet in the hotel lobby at eight.|我們八點在飯店大廳集合。
We'll be back before sunset.|我們會在日落前回來。`,
sp:`你想報名當地的半日遊。問旅行社：幾點出發、在哪裡集合、有沒有含午餐。|Hi, I'd like to sign up for the half-day tour tomorrow. What time does it start? Where do we meet? And is lunch included?
你當導遊帶外國朋友在台北玩一天。用 will 說明早上、中午、下午的安排。|We'll meet at the station at nine. First, we'll visit a temple. Then we'll have beef noodles for lunch. In the afternoon, we'll take the cable car and watch the sunset.`},

{id:50, goal:"檢核 41–49 課：從安檢、飛機上、入境、訂房、行李、小吃、殺價、租車到跟團，把一趟旅行從頭走到尾。",
w:`journey|n.|旅程|It was a long journey.|那是一段很長的旅程。
destination|n.|目的地|What's your final destination?|你最後的目的地是哪裡？
adventure|n.|冒險|Our trip was a real adventure.|我們的旅行真是一場冒險。
explore|v.|探索|I love exploring new cities.|我很喜歡探索新的城市。
backpacker|n.|背包客|The hostel was full of backpackers.|青年旅館裡都是背包客。
budget|n.|預算|We're traveling on a small budget.|我們用很少的預算旅行。
peak season|n.|旺季|Prices are higher in peak season.|旺季的價格比較高。
jet lag|n.|時差造成的疲倦|I still have jet lag.|我的時差還沒調過來。
time difference|n.|兩地的時差|There's an eight-hour time difference.|有八個小時的時差。
unpack|v.|打開行李整理|I haven't unpacked my suitcase yet.|我還沒整理行李箱。
homesick|adj.|想家的|I felt homesick after two weeks.|兩個星期後我開始想家。
unforgettable|adj.|難忘的|It was an unforgettable trip.|那是一趟難忘的旅行。`,
ph:`How was your trip?|你的旅行怎麼樣？|Welcome back! How was your trip?
I had a great time.|我玩得很開心。|I had a great time in Japan.
It was worth it.|很值得。|It was expensive, but it was worth it.
I can't wait to go back.|我等不及要再去了。|I loved it. I can't wait to go back.`,
g:{t:"問句總整理：Where / When / How / Which", p:"Where + 地點｜When、What time + 時間｜How much、How long + 多少、多久｜Which + 哪一個", e:"旅行最重要的是會問。問地點用 Where，問時間用 When 或 What time，問價錢用 How much，問多久用 How long，問哪一個用 Which。",
x:`[Where] do I return the car?|我要在哪裡還車？
[How long] is the delay?|會延誤多久？
[Which] gate is it?|是哪一個登機門？`,
q:`A: ___ is the baggage claim? B: It's downstairs.|Where|When|Which|回答是地點，用 Where 問。
A: ___ does the tour start? B: At nine o'clock.|What time|How long|Where|回答是時間，用 What time 問。
A: ___ is it per night? B: Ninety dollars.|How much|How many|How long|回答是價錢，用 How much 問。
A: ___ platform does the train leave from? B: Platform two.|Which|Where|When|問哪一個月台，用 Which。
A: ___ are you going to stay? B: For two weeks.|How long|How much|What time|回答是一段時間，用 How long 問。`},
sh:`Welcome back! How was your trip?|歡迎回來！你的旅行怎麼樣？
It was unforgettable. I had a great time.|很難忘，我玩得很開心。
Where did you stay?|你住在哪裡？
At a small guesthouse near the beach.|住在海邊附近的一間小民宿。
How long was the flight?|飛機飛了多久？
Twelve hours. I still have jet lag, but it was worth it.|十二個小時。我的時差還沒調過來，但是很值得。`,
sp:`朋友問你上一次旅行的事。說去哪裡、住哪裡、最難忘的是什麼。|I went to Japan for five days. I stayed at a guesthouse in Kyoto. The food was unforgettable, and I had a great time. I can't wait to go back.
你剛到國外的飯店，但問題一大堆：行李沒到、房間不夠大。向櫃台說明並請他幫忙。|Hi, I have two problems. My suitcase hasn't arrived, so the airline will deliver it here. Also, my room isn't big enough for three people. Do you have a bigger one?`,
test:[41,42,43,44,45,46,47,48,49]},

{id:51, goal:"能在國外說明受傷或生病的狀況、聽懂醫生的建議，並在緊急時求救。",
w:`emergency|n.|緊急狀況|This is an emergency!|這是緊急狀況！
ambulance|n.|救護車|Please call an ambulance.|請叫救護車。
clinic|n.|診所|Is there a clinic near here?|這附近有診所嗎？
hospital|n.|醫院|We took him to the hospital.|我們把他送到醫院。
hurt|v.|弄傷；痛|I hurt my knee yesterday.|我昨天弄傷了膝蓋。
ankle|n.|腳踝|I twisted my ankle on the stairs.|我在樓梯上扭到腳踝。
sprain|n./v.|扭傷|It's just a sprain.|只是扭傷而已。
swollen|adj.|腫起來的|My foot is swollen.|我的腳腫起來了。
bleed|v.|流血|Your hand is bleeding.|你的手在流血。
X-ray|n.|X 光|We need to take an X-ray.|我們需要照一張 X 光。
food poisoning|n.|食物中毒|I think I have food poisoning.|我想我食物中毒了。
throw up|phr.|嘔吐|I threw up twice last night.|我昨晚吐了兩次。`,
ph:`I need to see a doctor.|我需要看醫生。|I feel terrible. I need to see a doctor.
It hurts when I walk.|我走路的時候會痛。|My ankle is swollen, and it hurts when I walk.
Is it serious?|嚴重嗎？|Doctor, is it serious?
Call an ambulance!|叫救護車！|Somebody call an ambulance!`,
g:{t:"給建議：should / shouldn't", p:"should + 原形動詞（應該）｜shouldn't + 原形動詞（不應該）｜Should I + 原形動詞?（我該……嗎？）", e:"醫生給建議最常用 should 和 shouldn't，後面一律接原形動詞，主詞是 he、she 也不加 s。想問該不該做，把 should 放到句首：Should I...?",
x:`You [should] rest for a few days.|你應該休息幾天。
You [shouldn't] walk too much.|你不應該走太多路。
[Should] I take this medicine?|我應該吃這個藥嗎？`,
q:`You have a fever. You ___ drink lots of water.|should|shouldn't|are|發燒應該多喝水，用 should。
Your stomach hurts. You ___ eat spicy food today.|shouldn't|should|aren't|肚子痛不應該吃辣，用 shouldn't。
___ I take this medicine before meals?|Should|Am|Have|問該不該做：Should I + 原形動詞？
She should ___ a doctor today.|see|sees|seeing|should 後面接原形動詞，不加 s。
Your ankle is swollen. You ___ put some ice on it.|should|shouldn't|doesn't|腳踝腫了應該冰敷，用 should。`},
sh:`I need to see a doctor. I hurt my ankle.|我需要看醫生，我的腳踝受傷了。
What happened?|發生了什麼事？
I fell on the stairs, and now it's swollen.|我在樓梯上跌倒，現在腫起來了。
It hurts when I walk. Is it serious?|走路的時候會痛。嚴重嗎？
It's a sprain. You should rest for a few days.|是扭傷，你應該休息幾天。
You shouldn't walk too much. Do you have travel insurance?|你不應該走太多路。你有保旅遊保險嗎？`,
sp:`你在國外吃了路邊攤之後肚子很痛、一直吐。到診所跟醫生說明狀況，並問嚴不嚴重。|I think I have food poisoning. My stomach hurts, and I threw up three times last night. Is it serious? Should I take any medicine?
你的朋友在路上跌倒，腳在流血、站不起來。請路人幫忙叫救護車。|Excuse me, please help! My friend fell, and her leg is bleeding. She can't stand up. Could you call an ambulance, please?`},

{id:52, goal:"能比較兩個城市或兩個選擇的差別，說出哪個比較好、你比較喜歡哪一個。",
w:`modern|adj.|現代的|Tokyo is a very modern city.|東京是一個很現代的城市。
traditional|adj.|傳統的|I like traditional markets.|我喜歡傳統市場。
lively|adj.|熱鬧的|This street is lively at night.|這條街晚上很熱鬧。
peaceful|adj.|寧靜的|The countryside is so peaceful.|鄉下非常寧靜。
safe|adj.|安全的|Is this area safe at night?|這一帶晚上安全嗎？
dangerous|adj.|危險的|It's dangerous to swim here.|在這裡游泳很危險。
comfortable|adj.|舒服的|This sofa is really comfortable.|這張沙發真的很舒服。
spacious|adj.|寬敞的|The new apartment is more spacious.|新公寓比較寬敞。
affordable|adj.|價格實惠的|The food here is affordable.|這裡的食物價格很實惠。
popular|adj.|受歡迎的|This café is popular with students.|這家咖啡店很受學生歡迎。
worse|adj.|更糟的|The traffic is worse than last year.|交通比去年更糟。
the same as|phr.|和……一樣|The price is the same as before.|價錢和以前一樣。`,
ph:`Which one is better?|哪一個比較好？|This one or that one? Which one is better?
It's not as good as...|它沒有……那麼好。|The new one is not as good as the old one.
They're about the same.|它們差不多。|I tried both. They're about the same.
I prefer this one.|我比較喜歡這一個。|Both are nice, but I prefer this one.`,
g:{t:"一樣與不一樣：as ... as / not as ... as", p:"A is as + 形容詞 + as B（一樣）｜A is not as + 形容詞 + as B（A 沒有 B 那麼……）｜the same as（和……一樣）", e:"說兩個東西一樣，用 as + 形容詞原形 + as。加上 not 就是「沒有那麼……」。注意中間放形容詞原形，不是比較級：說 as big as，不是 as bigger as。",
x:`Kyoto is [as beautiful as] Tokyo.|京都和東京一樣美。
This room is [not as big as] that one.|這間房間沒有那間大。
The price is [the same as] last year.|價錢和去年一樣。`,
q:`This hotel is as ___ as that one.|clean|cleaner|cleanest|as ... as 中間放形容詞原形。
The bus is not as fast ___ the train.|as|than|like|固定說法：not as ... as。
My phone is the same ___ yours.|as|than|with|和……一樣：the same as。
Taipei is more crowded ___ my hometown.|than|as|that|前面是比較級 more crowded，後面用 than。
The night market is ___ as lively as before. It's quieter now.|not|more|very|現在比較安靜，所以是「沒有以前那麼熱鬧」：not as ... as。`},
sh:`Which city do you like better, Tokyo or Kyoto?|你比較喜歡哪個城市，東京還是京都？
Tokyo is more modern, but Kyoto is more peaceful.|東京比較現代，但是京都比較寧靜。
Is Kyoto as expensive as Tokyo?|京都和東京一樣貴嗎？
No, it's not as expensive. The food is more affordable.|沒有，沒有那麼貴，吃的比較實惠。
Which one is better for a weekend trip?|週末去玩的話，哪一個比較好？
They're about the same, but I prefer Kyoto.|差不多，但是我比較喜歡京都。`,
sp:`比較你住的城市和另一個你去過的城市：哪個比較熱鬧、哪個比較安全、你比較喜歡哪個。|My city is not as modern as Tokyo, but it's more peaceful. The food is as good as in Tokyo, and it's more affordable. Both are safe, but I prefer my city.
朋友在兩間公寓之間猶豫：一間比較寬敞但比較遠，一間比較近但比較貴。給他建議。|The first one is more spacious, but it's not as close to the station. The second one is more comfortable, but it's not as affordable. I think the first one is better for you.`},

{id:53, goal:"能客氣地向陌生人開口：請他幫忙看東西、拍照、問哪裡有洗手間，並好好道謝。",
w:`stranger|n.|陌生人|It's hard to talk to strangers.|跟陌生人說話很難。
favor|n.|請人幫的忙|Could you do me a favor?|可以請你幫我一個忙嗎？
bother|v.|打擾|Sorry to bother you.|不好意思打擾你。
mind|v.|介意|Do you mind if I sit here?|你介意我坐這裡嗎？
give me a hand|phr.|幫我一下|Could you give me a hand with this bag?|可以幫我搬一下這個包包嗎？
hold|v.|拿著；握住|Can you hold this for a second?|可以幫我拿一下這個嗎？
keep an eye on|phr.|幫忙看著|Could you keep an eye on my bag?|可以幫我看一下包包嗎？
save a seat|phr.|留位子|Can you save a seat for me?|可以幫我留個位子嗎？
restroom|n.|洗手間|Where's the nearest restroom?|最近的洗手間在哪裡？
directions|n.|路線指引|Could you give me directions to the station?|可以告訴我去車站怎麼走嗎？
nearest|adj.|最近的|Where's the nearest ATM?|最近的提款機在哪裡？
reach|v.|搆得到；拿得到|I can't reach the top shelf.|我搆不到最上層的架子。`,
ph:`Sorry to bother you.|不好意思打擾你。|Sorry to bother you, but could you help me?
Could you do me a favor?|可以請你幫我一個忙嗎？|Excuse me, could you do me a favor?
Do you know where... is?|你知道……在哪裡嗎？|Do you know where the bus stop is?
Thanks, I really appreciate it.|謝謝，真的很感謝你。|Thanks for your help. I really appreciate it.`,
g:{t:"客氣地問：Do you know where ... is?", p:"Do you know where + 主詞 + be 動詞?｜Could you tell me how to + 原形動詞?｜Do you know if + 主詞 + 動詞?（是不是……）", e:"直接問 Where is the station? 有點突然。前面加 Do you know 或 Could you tell me 就客氣多了。注意後半句要變回一般句子的順序：主詞在前、動詞在後，說 where the station is，不是 where is the station。",
x:`Do you know [where the station is]?|你知道車站在哪裡嗎？
Could you tell me [how to get to] the museum?|可以告訴我怎麼去博物館嗎？
Do you know [if this bus goes] downtown?|你知道這班公車有沒有到市中心嗎？`,
q:`Do you know where ___?|the restroom is|is the restroom|the restroom|間接問句用一般句子的順序：主詞 + 動詞。
Could you tell me how ___ get to the airport?|to|for|do|how to + 原形動詞：怎麼去。
Do you know what time ___?|the bank opens|does the bank open|opens the bank|間接問句不用 does，直接說 the bank opens。
Do you know ___ this bus goes to the airport?|if|what|does|問「是不是、有沒有」用 if。
Could you tell me where ___?|I can buy a ticket|can I buy a ticket|I can to buy a ticket|間接問句：主詞 I 在前，can 在後。`},
sh:`Sorry to bother you. Could you do me a favor?|不好意思打擾你，可以請你幫我一個忙嗎？
Could you keep an eye on my bag for a minute?|可以幫我看一下包包嗎？一下子就好。
Do you know where the nearest restroom is?|你知道最近的洗手間在哪裡嗎？
Could you tell me how to get to the station?|可以告訴我怎麼去車站嗎？
Sure. Go straight and turn left at the bank.|當然。直走，在銀行那裡左轉。
Thanks. I really appreciate it.|謝謝，真的很感謝你。`,
sp:`你一個人在咖啡店，想去洗手間，但是筆電還在桌上。請隔壁桌的人幫忙看一下。|Excuse me, sorry to bother you. Could you keep an eye on my laptop for a minute? I just need to go to the restroom. Thanks, I really appreciate it.
你在國外迷路了，手機也沒電。向路人問最近的地鐵站在哪裡、怎麼走。|Excuse me, could you do me a favor? I'm lost, and my phone is dead. Do you know where the nearest subway station is? Could you tell me how to get there?`},

{id:54, goal:"能跟新朋友交換聯絡方式：問帳號、請對方拼出來，並約好保持聯絡。",
w:`email|n./v.|電子郵件；寄電子郵件|What's your email address?|你的電子郵件地址是什麼？
text|v./n.|傳訊息；簡訊|Text me when you get home.|到家傳訊息給我。
add|v.|加（好友）|Can I add you as a friend?|我可以加你好友嗎？
social media|n.|社群媒體|Are you on social media?|你有在用社群媒體嗎？
username|n.|帳號名稱|What's your username?|你的帳號是什麼？
QR code|n.|QR 碼（行動條碼）|Just scan my QR code.|掃我的 QR 碼就可以了。
keep in touch|phr.|保持聯絡|Let's keep in touch!|我們保持聯絡吧！
follow|v.|追蹤（帳號）|I'll follow you back.|我也會追蹤你。
group chat|n.|聊天群組|I'll add you to our group chat.|我把你加進我們的群組。
selfie|n.|自拍照|Let's take a selfie!|我們來自拍吧！
send|v.|傳送；寄|Can you send me that photo?|你可以把那張照片傳給我嗎？
spell|v.|拼（字）|How do you spell your name?|你的名字怎麼拼？`,
ph:`What's your number?|你的電話號碼是幾號？|I'll call you. What's your number?
Can I add you?|我可以加你嗎？|Are you on social media? Can I add you?
Let's keep in touch.|我們保持聯絡。|It was great meeting you. Let's keep in touch.
How do you spell that?|那個怎麼拼？|Sorry, how do you spell that?`,
g:{t:"受詞代名詞：me / you / him / her / us / them", p:"動詞 + me、you、him、her、it、us、them｜介系詞 + 受詞代名詞（with us、for her、to them）", e:"動詞或介系詞後面要用受詞代名詞：I 變 me、he 變 him、she 變 her、we 變 us、they 變 them。說 Text me，不是 Text I；說 with us，不是 with we。",
x:`Can you send [me] the photo?|你可以把照片傳給我嗎？
I'll text [her] tonight.|我今晚會傳訊息給她。
Come with [us]!|跟我們一起來吧！`,
q:`That's Daniel. Do you know ___?|him|he|his|動詞後面用受詞 him。
My parents live in Taichung. I call ___ every week.|them|they|their|動詞後面用受詞 them。
We're going to dinner. Do you want to come with ___?|us|we|our|介系詞 with 後面用受詞 us。
Emma is really nice. I'll introduce you to ___.|her|she|hers|介系詞 to 後面用受詞 her。
Please text ___ when you arrive. I'll pick you up.|me|I|my|動詞後面用受詞 me。`},
sh:`It was great meeting you. Let's keep in touch.|很高興認識你，我們保持聯絡吧。
Sure! Are you on social media? Can I add you?|好啊！你有在用社群媒體嗎？我可以加你嗎？
Of course. Just scan my QR code.|當然。掃我的 QR 碼就可以了。
Got it. I'll send you the photos tonight.|加好了。我今晚把照片傳給你。
Thanks! Text me when you come to Taipei.|謝謝！你來台北的時候傳訊息給我。
I will. Let's take a selfie before you go!|我會的。你走之前我們來自拍一張吧！`,
sp:`你在旅途中認識了一個新朋友，明天就要分開了。跟他要聯絡方式，並約好保持聯絡。|It was great meeting you! Are you on social media? Can I add you? Let's keep in touch. Text me if you ever come to Taiwan.
你沒聽清楚對方的電子郵件地址。請他再說一次、拼出來，然後說你今晚會把照片寄給他。|Sorry, could you say your email address again? How do you spell that? Got it. I'll send you the photos tonight.`},

{id:55, goal:"能用英文說明一道菜怎麼做：需要的食材、步驟的先後順序、要煮多久。",
w:`recipe|n.|食譜|Can you give me the recipe?|你可以給我食譜嗎？
ingredient|n.|食材；材料|What are the main ingredients?|主要的食材是什麼？
chop|v.|切碎|Chop the onions first.|先把洋蔥切碎。
slice|v./n.|切片；一片|Slice the tomatoes.|把番茄切片。
boil|v.|煮沸；水煮|Boil the water first.|先把水煮開。
stir-fry|v./n.|快炒；炒的菜|Stir-fry the vegetables for two minutes.|把青菜炒兩分鐘。
bake|v.|烘烤|Bake it for twenty minutes.|烤二十分鐘。
mix|v.|混合；攪拌|Mix the eggs and the milk.|把蛋和牛奶混在一起。
pour|v.|倒|Pour the sauce over the rice.|把醬汁淋在飯上。
pan|n.|平底鍋|Heat some oil in a pan.|在平底鍋裡熱一些油。
pot|n.|（深的）鍋子|Put the noodles in the pot.|把麵放進鍋子裡。
oven|n.|烤箱|Put the chicken in the oven.|把雞肉放進烤箱。`,
ph:`How do you make it?|這個怎麼做？|This soup is great. How do you make it?
First,... Then,...|首先……然後……|First, wash the rice. Then, add water.
It takes about ten minutes.|大概要十分鐘。|It's quick. It takes about ten minutes.
Can I help with anything?|有什麼我可以幫忙的嗎？|It smells great! Can I help with anything?`,
g:{t:"說明步驟：First / Then / After that / Finally", p:"First, + 原形動詞｜Then, + 原形動詞｜After that, + 原形動詞｜Finally, + 原形動詞", e:"教別人做事，直接用原形動詞開頭（Chop the garlic.），不用加主詞。步驟的先後用 First、Then、After that、Finally 連起來，聽的人就不會亂。",
x:`[First,] chop the garlic.|首先，把大蒜切碎。
[Then,] heat some oil in a pan.|然後，在平底鍋裡熱一些油。
[Finally,] add a little salt.|最後，加一點鹽。`,
q:`Here's how to start. ___, wash the vegetables. Then, chop them.|First|Finally|After that|第一個步驟用 First。
First, boil the water. ___, add the noodles. Finally, add the sauce.|Then|First|Finally|中間的步驟用 Then。
Mix the eggs. After that, ___ them into the pan.|pour|pours|pouring|步驟用原形動詞開頭。
Stir-fry the rice for two minutes. ___, add some salt and serve.|Finally|First|Before|最後一個步驟用 Finally。
___ the onions before you cook them.|Chop|Chops|Chopping|教別人做事，用原形動詞開頭。`},
sh:`This is delicious. How do you make it?|這個好好吃，是怎麼做的？
It's easy. First, chop the garlic and the onions.|很簡單。首先，把大蒜和洋蔥切碎。
Then, heat some oil in a pan.|然後，在平底鍋裡熱一些油。
After that, stir-fry the vegetables for two minutes.|接著，把青菜炒兩分鐘。
Finally, pour the sauce over the rice.|最後，把醬汁淋在飯上。
It takes about ten minutes.|大概要十分鐘。`,
sp:`外國朋友問你怎麼煮泡麵加蛋。用 First、Then、Finally 說明步驟。|It's easy. First, boil some water in a pot. Then, add the noodles and cook them for three minutes. After that, add an egg. Finally, pour everything into a bowl.
介紹一道你會做的菜：需要哪些食材、要花多久。|I can make fried rice. The ingredients are rice, eggs, and some vegetables. First, chop the vegetables. Then, stir-fry everything in a pan. It takes about fifteen minutes.`},

{id:56, goal:"能問天氣、聽懂氣象預報，並建議別人該穿什麼、帶什麼。",
w:`forecast|n.|（天氣）預報|What's the forecast for tomorrow?|明天的天氣預報怎麼說？
sunny|adj.|晴朗的|It's sunny today.|今天是晴天。
cloudy|adj.|多雲的|It's cloudy, but it's not raining.|天氣多雲，但是沒有下雨。
windy|adj.|風很大的|It's really windy by the sea.|海邊的風真的很大。
typhoon|n.|颱風|A typhoon is coming this weekend.|這個週末有颱風要來。
temperature|n.|氣溫；溫度|What's the temperature today?|今天氣溫幾度？
degrees|n.|（溫度的）度|It's thirty degrees outside.|外面三十度。
chilly|adj.|涼涼的；有點冷的|It gets chilly at night.|晚上會變涼。
freezing|adj.|非常冷的|It's freezing in here!|這裡面冷死了！
umbrella|n.|雨傘|Don't forget your umbrella.|別忘了帶雨傘。
raincoat|n.|雨衣|I wear a raincoat on my scooter.|我騎機車會穿雨衣。
sunscreen|n.|防曬乳|Put on some sunscreen.|擦一點防曬乳。`,
ph:`What's the weather like?|天氣怎麼樣？|What's the weather like in Taipei today?
It looks like rain.|看起來要下雨了。|Look at those clouds. It looks like rain.
You'd better bring a jacket.|你最好帶件外套。|It's cold at night. You'd better bring a jacket.
Stay warm!|注意保暖！|It's freezing today. Stay warm!`,
g:{t:"不確定的事：might + 原形動詞", p:"might + 原形動詞（可能會）｜might not + 原形動詞（可能不會）｜will（確定會）和 might（不確定）", e:"天氣說不準，所以很常用 might，意思是「可能會」。後面接原形動詞，主詞是 it、he、she 也不加 s。很確定才用 will。",
x:`It [might rain] this afternoon.|今天下午可能會下雨。
It [might not] be sunny tomorrow.|明天可能不會是晴天。
You [might need] a jacket tonight.|你今晚可能會需要外套。`,
q:`Take an umbrella. It ___ rain later.|might|is|has|不確定會不會下雨，用 might。
It might ___ cold tonight.|be|is|being|might 後面接原形動詞 be。
It ___ not be warm enough. Bring a sweater just in case.|might|is|does|「可能不夠暖」：might not + 原形動詞。
He ___ come to the picnic. He's not sure yet.|might|mights|might to|might 不加 s，後面也不加 to。
The forecast says fifty percent. It ___ rain tomorrow.|might|doesn't|isn't|一半的機率，不確定，用 might。`},
sh:`What's the weather like in Taipei this week?|台北這個星期天氣怎麼樣？
It's sunny today, but it might rain tomorrow.|今天是晴天，但是明天可能會下雨。
What's the temperature?|氣溫幾度？
It's about twenty-eight degrees, but it gets chilly at night.|大概二十八度，但是晚上會變涼。
What should I wear?|我該穿什麼？
You'd better bring a jacket and an umbrella.|你最好帶一件外套和一把雨傘。`,
sp:`外國朋友下週要來台灣玩，問你天氣怎麼樣、要帶什麼衣服。|It's hot and sunny in the daytime, about thirty degrees. But it might rain in the afternoon, so you'd better bring an umbrella. Don't forget your sunscreen!
你和朋友明天要去爬山，但是氣象預報說可能會下雨。跟朋友討論要不要去、要帶什麼。|The forecast says it might rain tomorrow afternoon. It's going to be windy and chilly on the mountain. We should bring raincoats and warm jackets. If it rains a lot, let's go next week.`},

{id:57, goal:"能在售票處買票：問還有沒有票、選座位、問幾點進場，並問能不能退票。",
w:`event|n.|活動|Are there any events this weekend?|這個週末有什麼活動嗎？
show|n.|表演；節目|The show starts at eight.|表演八點開始。
game|n.|比賽|Do you want to go to the baseball game?|你想去看棒球比賽嗎？
stadium|n.|體育場|The stadium is huge.|這座體育場非常大。
box office|n.|售票處|You can pick up your tickets at the box office.|你可以在售票處取票。
row|n.|（座位的）排|We're in row twelve.|我們在第十二排。
section|n.|（座位的）區|Our seats are in section B.|我們的座位在 B 區。
e-ticket|n.|電子票|Just show your e-ticket at the door.|在門口出示電子票就可以了。
at the door|phr.|在門口；現場|Can I buy tickets at the door?|可以現場買票嗎？
adult|n.|成人|Two adults and one child, please.|兩張全票、一張兒童票，謝謝。
senior|n.|年長者|Is there a discount for seniors?|年長者有優惠嗎？
refundable|adj.|可退費的|Are the tickets refundable?|票可以退費嗎？`,
ph:`Are there any tickets left?|還有票嗎？|Are there any tickets left for tonight?
Two tickets, please.|兩張票，謝謝。|Two tickets for the eight o'clock show, please.
What time do the doors open?|幾點開放進場？|What time do the doors open tonight?
Where are our seats?|我們的座位在哪裡？|Excuse me, where are our seats?`,
g:{t:"還有沒有：any ... left / a few left / none left", p:"Are there any + 複數名詞 + left?｜There are a few left.（還有幾個）｜There are none left.（一個都沒有了）｜sold out（賣完了）", e:"left 放在名詞後面，意思是「剩下的」。問還有沒有，用 Are there any ... left? 還有幾張說 a few left，都沒了說 none left 或 sold out。",
x:`Are there [any tickets left]?|還有票嗎？
There are only [a few left].|只剩幾張了。
Sorry, there are [none left]. We're sold out.|抱歉，一張都沒有了，我們賣完了。`,
q:`Are there ___ seats left in the front?|any|a|much|問句裡的複數名詞用 any。
A: Are there any tickets left? B: Yes, but only a ___.|few|little|any|票是可數的，用 a few。
Sorry, we're sold out. There are ___ left.|none|some|a few|賣完了，所以是 none left。
There are two tickets ___.|left|leave|leaving|「剩下的」用 left，放在名詞後面。
A: Is the concert sold out? B: No, there are still ___ tickets left.|some|none|any|肯定句說「還有一些」用 some。`},
sh:`Are there any tickets left for tonight's show?|今晚的表演還有票嗎？
There are only a few left. How many do you need?|只剩幾張了。你需要幾張？
Two adults, please. How much are they?|兩張全票，謝謝。多少錢？
They're thirty dollars each. Row twelve.|一張三十美元，在第十二排。
What time do the doors open?|幾點開放進場？
At seven. Just show your e-ticket at the door.|七點。在門口出示電子票就可以了。`,
sp:`你想買今晚棒球比賽的票。問還有沒有票、多少錢、幾點可以進場。|Hi, are there any tickets left for tonight's game? How much are they? Two adults, please. What time do the doors open?
你買了票但是臨時不能去。打電話問票能不能退，或是改成別天。|Hi, I bought two tickets for Saturday's show, but I can't go. Are the tickets refundable? If not, can I change them to another day?`},

{id:58, goal:"能在博物館買票、租語音導覽、寄放包包，並問清楚哪裡可以拍照。",
w:`exhibition|n.|展覽|There's a new exhibition this month.|這個月有一個新的展覽。
gallery|n.|美術館；展覽室|The gallery is on the second floor.|展覽室在二樓。
painting|n.|畫作|This painting is three hundred years old.|這幅畫有三百年的歷史。
sculpture|n.|雕塑|Please don't touch the sculptures.|請不要觸摸雕塑。
artist|n.|藝術家|Who's the artist?|這位藝術家是誰？
ancient|adj.|古代的|I love ancient temples.|我很喜歡古代的廟宇。
history|n.|歷史|This museum is about the history of the city.|這間博物館介紹這座城市的歷史。
audio guide|n.|語音導覽|Is there an audio guide in Chinese?|有中文的語音導覽嗎？
locker|n.|置物櫃|You can leave your bag in a locker.|你可以把包包放在置物櫃。
flash|n.|閃光燈|Please don't use flash.|請不要使用閃光燈。
opening hours|n.|開放時間|What are the opening hours?|開放時間是幾點到幾點？
gift shop|n.|紀念品店|The gift shop is next to the exit.|紀念品店在出口旁邊。`,
ph:`Can I take photos here?|這裡可以拍照嗎？|Excuse me, can I take photos here?
Is there an audio guide?|有語音導覽嗎？|Is there an audio guide in Chinese?
What time do you close?|你們幾點關門？|What time do you close today?
Where does the tour start?|導覽從哪裡開始？|Excuse me, where does the tour start?`,
g:{t:"可以和不可以：can / can't / be allowed to", p:"can + 原形動詞（可以）｜can't + 原形動詞（不可以）｜be (not) allowed to + 原形動詞（規定可以、不可以）", e:"問規定最簡單的說法是 Can I...? 告示牌和工作人員常說 You're not allowed to...，意思一樣是「不可以」，只是更正式。allowed 後面要加 to 再接原形動詞。",
x:`[Can I] take photos here?|這裡可以拍照嗎？
You [can't] bring food inside.|不可以帶食物進去。
You're [not allowed to] use flash.|不可以使用閃光燈。`,
q:`You're not allowed ___ touch the paintings.|to|for|of|be allowed to + 原形動詞。
Can I ___ my bag in a locker?|leave|to leave|leaving|can 後面接原形動詞。
Sorry, you ___ eat in the gallery. It's a rule.|can't|can|are|這是規定，所以是不可以：can't。
Are we allowed ___ videos here?|to take|take|taking|allowed 後面用 to + 原形動詞。
A: Can I use flash? B: No, you ___.|can't|aren't|don't|用 can 問，就用 can't 回答。`},
sh:`Two tickets for the exhibition, please.|兩張展覽的票，謝謝。
Is there an audio guide in Chinese?|有中文的語音導覽嗎？
Yes, it's five dollars. You can leave your bag in a locker.|有，五美元。你可以把包包放在置物櫃。
Can I take photos here?|這裡可以拍照嗎？
Yes, but you're not allowed to use flash.|可以，但是不可以使用閃光燈。
This painting is amazing. Who's the artist?|這幅畫太棒了。是哪位藝術家畫的？`,
sp:`你到博物館買票。問有沒有中文語音導覽、包包可以放哪裡、幾點關門。|Hi, two tickets, please. Is there an audio guide in Chinese? Where can I leave my bag? And what time do you close today?
你看到有人在展覽室裡用閃光燈拍照。客氣地提醒他這裡的規定。|Excuse me, sorry to bother you. I think we're not allowed to use flash in this gallery. You can take photos, but without flash.`},

{id:59, goal:"能在國外處理突發狀況：東西被偷時報案、說清楚事情的經過，並問下一步該怎麼辦。",
w:`steal|v.|偷|Someone stole my bag.|有人偷了我的包包。
thief|n.|小偷|The thief ran away.|小偷跑掉了。
pickpocket|n.|扒手|Watch out for pickpockets.|小心扒手。
police station|n.|警察局|Where's the nearest police station?|最近的警察局在哪裡？
embassy|n.|大使館|You should call your embassy.|你應該打電話給你們的大使館。
wallet|n.|皮夾|I can't find my wallet.|我找不到我的皮夾。
locked out|phr.|被鎖在門外|I'm locked out of my room.|我被鎖在房間外面了。
break down|phr.|（車子）拋錨|Our car broke down on the highway.|我們的車在高速公路上拋錨了。
flat tire|n.|沒氣的輪胎；爆胎|We have a flat tire.|我們的輪胎沒氣了。
urgent|adj.|緊急的|It's urgent. Please hurry.|很緊急，請快一點。
panic|v./n.|驚慌|Don't panic. We'll find it.|別慌，我們會找到的。
calm down|phr.|冷靜下來|Calm down and tell me what happened.|冷靜下來，告訴我發生了什麼事。`,
ph:`Someone stole my...|有人偷了我的……|Help! Someone stole my phone!
I've lost my passport.|我的護照不見了。|I've lost my passport. What should I do?
I'd like to report a theft.|我要報案，我的東西被偷了。|Excuse me, officer. I'd like to report a theft.
What should I do?|我該怎麼辦？|My wallet is gone. What should I do?`,
g:{t:"事情發生的時候：was / were + 動詞-ing ... when ...", p:"I was + 動詞-ing + when + 過去式｜We were + 動詞-ing + when + 過去式｜What were you doing when...?", e:"報案時要說「我正在做什麼的時候，發生了什麼事」。正在進行的背景用 was / were + 動詞-ing，突然發生的事用過去式，中間用 when 連起來。",
x:`I [was taking] a photo when someone stole my wallet.|我正在拍照的時候，有人偷了我的皮夾。
We [were driving] to the hotel when the car broke down.|我們正開車去飯店的時候，車子拋錨了。
What [were you doing] when it happened?|事情發生的時候你在做什麼？`,
q:`I ___ waiting for the bus when I lost my phone.|was|were|am|主詞 I 用 was。
We were ___ dinner when the thief took my bag.|having|have|had|were 後面接動詞-ing。
I was walking to the station when someone ___ my wallet.|stole|steal|stealing|突然發生的事用過去式 stole。
What ___ you doing when it happened?|were|was|did|主詞 you 用 were。
I was sleeping on the train ___ someone took my backpack.|when|what|who|用 when 連接：正在……的時候，發生了……。`},
sh:`Excuse me, I'd like to report a theft.|不好意思，我要報案，我的東西被偷了。
Calm down. Tell me what happened.|冷靜下來，告訴我發生了什麼事。
I was taking a photo when someone stole my wallet.|我正在拍照的時候，有人偷了我的皮夾。
Where did it happen?|在哪裡發生的？
In front of the station, about ten minutes ago.|在車站前面，大概十分鐘前。
My passport was in it. What should I do?|我的護照在裡面。我該怎麼辦？`,
sp:`你的手機在地鐵上被偷了。到警察局報案，說明當時你在做什麼、在哪裡發生的。|I'd like to report a theft. Someone stole my phone on the subway. I was standing near the door when it happened, about twenty minutes ago. What should I do now?
你把房卡忘在房間裡，被鎖在門外了。到櫃台請他們幫忙。|Hi, sorry to bother you. I'm locked out of my room. I left my key card inside. I'm in room twelve. Could you help me, please?`},

{id:60, goal:"檢核 51–59 課：生病受傷、比較、請人幫忙、交換聯絡方式、做菜、天氣、買票、看展覽和旅途意外，並說出自己學英文的進步。",
w:`improve|v.|改善；提升|I want to improve my English.|我想提升我的英文。
practice|v./n.|練習|I practice speaking every day.|我每天練習口說。
confident|adj.|有自信的|I feel more confident now.|我現在比較有自信了。
nervous|adj.|緊張的|I get nervous when I speak English.|我說英文的時候會緊張。
mistake|n.|錯誤|Don't be afraid of making mistakes.|不要怕犯錯。
fluent|adj.|流利的|She's fluent in English.|她的英文很流利。
accent|n.|口音|I love your accent.|我很喜歡你的口音。
pronounce|v.|發音|How do you pronounce this word?|這個字怎麼發音？
conversation|n.|對話|We had a long conversation.|我們聊了很久。
native speaker|n.|母語人士|He sounds like a native speaker.|他聽起來像母語人士。
progress|n.|進步|You're making great progress.|你進步很多。
goal|n.|目標|My goal is to speak English fluently.|我的目標是說一口流利的英文。`,
ph:`How long have you been learning English?|你學英文多久了？|Your English is great. How long have you been learning English?
I'm still learning.|我還在學。|Sorry, my English isn't perfect. I'm still learning.
Could you correct me?|你可以糾正我嗎？|If I make a mistake, could you correct me?
Practice makes perfect.|熟能生巧。|Keep going. Practice makes perfect.`,
g:{t:"時態總整理：過去、現在、未來", p:"過去：動詞過去式（last year、ago）｜習慣：現在簡單式（every day、these days）｜正在：am / is / are + 動詞-ing（right now）｜未來：be going to + 動詞（next month）", e:"說自己的故事會用到三種時間。看到 last year、two years ago 用過去式；every day、these days 用現在簡單式；right now 用現在進行式；next month、tomorrow 用 be going to。先找時間的字，再決定動詞。",
x:`I [started] learning English last year.|我去年開始學英文。
I [practice] a little every day.|我每天練習一點。
Next year [I'm going to travel] abroad.|明年我要出國旅行。`,
q:`I ___ to Japan two years ago.|went|go|am going|two years ago 是過去，用過去式 went。
These days, she ___ English every morning.|practices|practicing|practice|習慣用現在簡單式，she 後面的動詞加 s。
Next month, I ___ take an English test.|am going to|went to|going|next month 是未來，用 be going to。
Please be quiet. Right now, I ___ my speaking.|am practicing|practiced|practice|right now 是正在做，用現在進行式。
We ___ at a hostel last summer.|met|meet|are meeting|last summer 是過去，用過去式 met。`},
sh:`How long have you been learning English?|你學英文多久了？
About one year. I practice a little every day.|大概一年。我每天練習一點。
Last year I was too nervous to speak.|去年我緊張到不敢開口。
Now I feel more confident, but I still make mistakes.|現在我比較有自信了，但是還是會犯錯。
You're making great progress.|你進步很多。
Thanks. Next year I'm going to travel abroad alone.|謝謝。明年我要一個人出國旅行。`,
sp:`外國朋友稱讚你的英文，問你學了多久、怎麼練習的。|Thank you! I've been learning for about a year. I practice speaking every day, and I watch videos in English. I still make mistakes, but I feel more confident now.
說說你學英文的目標：為什麼學、下一步想做到什麼。|My goal is to speak English fluently. Last year I was too nervous to talk to strangers. Now I can have a simple conversation. Next year, I'm going to travel abroad alone.`,
test:[51,52,53,54,55,56,57,58,59]},
];
