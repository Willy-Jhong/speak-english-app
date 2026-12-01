// Lessons 81-100: experiences and feelings (A2+). Same pipe-separated rows as b01.js.
// w: en|pos|zh|example|example_zh  ph: en|zh|example  g.x: en|zh  g.q: stem|answer|wrong1|wrong2|explain  sh: en|zh (dialogue lines)  sp: prompt|model
module.exports = [
{id:81, goal:"能問別人有沒有做過某件事、說出自己的經驗和次數，並對沒做過的事表示興趣。",
w:`ever|adv.|曾經|Have you ever been to Japan?|你去過日本嗎？
never|adv.|從來沒有|I've never tried surfing.|我從來沒有試過衝浪。
once|adv.|一次；曾經|I've been there once.|我去過那裡一次。
twice|adv.|兩次|She's seen that movie twice.|那部電影她看過兩次。
several|adj.|好幾個|I've visited Korea several times.|我去過韓國好幾次。
try|v.|嘗試|You should try it. It's fun!|你應該試試看，很好玩！
ride|v./n.|騎；搭乘|Have you ever ridden a horse?|你騎過馬嗎？
climb|v.|爬|We climbed the mountain in four hours.|我們花四個小時爬上那座山。
win|v.|贏；贏得|I want to win! Have you ever won a prize?|我想贏！你得過獎嗎？
prize|n.|獎；獎品|He won first prize in the contest.|他在比賽中得到第一名。
roller coaster|n.|雲霄飛車|I'm too scared to ride a roller coaster.|我不敢坐雲霄飛車。
so far|phr.|到目前為止|So far, I've visited ten countries.|到目前為止，我去過十個國家。`,
ph:`Have you ever...?|你曾經……嗎？|Have you ever tried stinky tofu?
I've never done that.|我從來沒做過那件事。|Skydiving? I've never done that.
What was it like?|那是什麼感覺？|You climbed that mountain? What was it like?
I've always wanted to...|我一直很想……|I've always wanted to try surfing.`,
g:{t:"問經驗：Have you ever + 過去分詞？", p:"Have you ever + 過去分詞?（你曾經……嗎）｜I've never + 過去分詞（我從來沒有）｜I've + 過去分詞 + once / twice / many times（次數）", e:"問別人有沒有某個經驗，用 Have you ever 加過去分詞。回答 Yes, I have. 或 No, I haven't.；從來沒有用 never。注意不可以和明確的過去時間一起用：說 I went there last year.，不是 I've been there last year.",
x:`[Have you ever tried] bungee jumping?|你試過高空彈跳嗎？
[I've never ridden] a roller coaster.|我從來沒坐過雲霄飛車。
[I've climbed] that mountain [twice].|那座山我爬過兩次。`,
q:`Have you ever ___ to Australia?|been|be|went|Have you ever 後面接過去分詞 been。
I've never ___ sushi.|eaten|ate|eat|have 加 never 之後接過去分詞 eaten。
A: Have you ever ridden a horse? B: Yes, I ___.|have|did|am|Have you...? 的簡答用 Yes, I have.
She ___ never seen snow.|has|have|is|主詞是 she，用 has。
I ___ to Korea last year.|went|have been|have gone|last year 是明確的過去時間，用過去式 went。`},
sh:`Have you ever been abroad?|你出過國嗎？
Yes, I have. I've been to Japan twice.|有，我去過日本兩次。
Really? What was it like?|真的嗎？那裡怎麼樣？
It was amazing. Have you ever tried the hot springs there?|很棒。你泡過那裡的溫泉嗎？
No, I've never done that, but I've always wanted to try it.|沒有，我從來沒泡過，但是我一直很想試試看。
You should go in winter. It's the best time.|你應該冬天去，那是最好的時候。`,
sp:`朋友問你有沒有出過國。說你去過哪裡、去過幾次、最喜歡哪一次。|Yes, I've been abroad several times. I've been to Japan twice and Korea once. My favorite trip so far was Kyoto. Have you ever been there?
說一件你從來沒做過、但很想試試看的事，並說明原因。|I've never ridden a roller coaster. I've always been too scared. But my friends say it's really fun, so I'd love to try it someday.`},

{id:82, goal:"能分享一趟旅行的經過：最棒和最慘的經驗、發生了什麼事，並用「我去過最……的地方」來形容。",
w:`amazing|adj.|很棒的；令人驚豔的|The view from the top was amazing.|山頂的景色美極了。
awful|adj.|糟透的|The weather was awful all week.|整個星期的天氣都糟透了。
disaster|n.|災難；一團糟|The first day was a disaster.|第一天簡直是一場災難。
highlight|n.|最精彩的部分|The night market was the highlight of the trip.|夜市是這趟旅行最精彩的部分。
sunrise|n.|日出|We got up at four to see the sunrise.|我們四點起床看日出。
waterfall|n.|瀑布|There's a beautiful waterfall near the village.|村子附近有一座很美的瀑布。
beach|n.|海灘|We spent the whole day at the beach.|我們一整天都待在海灘。
village|n.|村莊|We stayed in a small fishing village.|我們住在一個小漁村。
road trip|n.|公路旅行|We took a road trip along the east coast.|我們沿著東海岸來了一趟公路旅行。
culture shock|n.|文化衝擊|I had culture shock when I first arrived.|我剛到的時候感受到文化衝擊。
carsick|adj.|暈車的|I get carsick on mountain roads.|我在山路上會暈車。
once in a lifetime|phr.|一生一次的|It was a once-in-a-lifetime experience.|那是一生一次的體驗。`,
ph:`It was the trip of a lifetime.|那是一生難忘的旅行。|We saw the northern lights. It was the trip of a lifetime.
You should have seen it.|你真該看看的。|The sunset was incredible. You should have seen it.
Everything went wrong.|所有的事都出錯了。|We missed the bus, and it rained. Everything went wrong.
I'd go back in a heartbeat.|我會毫不猶豫再去一次。|I loved that island. I'd go back in a heartbeat.`,
g:{t:"最……的一次：the + 最高級 + I've ever + 過去分詞", p:"the best / the worst + 名詞 + I've ever + 過去分詞｜the most + 形容詞 + 名詞 + I've ever + 過去分詞｜one of the + 最高級 + 複數名詞", e:"要說「這是我……過最……的」，用最高級加 I've ever 和過去分詞：the best meal I've ever had。短的形容詞加 -est（the nicest），長的形容詞用 the most（the most beautiful）。good 和 bad 是不規則：the best、the worst。",
x:`It's [the best trip I've ever taken].|這是我去過最棒的一趟旅行。
That was [the worst hotel I've ever stayed] in.|那是我住過最糟的飯店。
It's [the most beautiful beach I've ever seen].|這是我看過最美的海灘。`,
q:`It's the best food I've ever ___.|eaten|ate|eat|I've ever 後面接過去分詞 eaten。
That was the ___ flight I've ever taken. I was sick the whole time.|worst|baddest|most bad|bad 的最高級是 worst。
It's the most ___ city I've ever visited.|interesting|interested|interest|形容地方用 interesting。
This is ___ most beautiful waterfall I've ever seen.|the|a|one|最高級前面要加 the。
It was one of the ___ days of my life.|happiest|most happy|happier|happy 的最高級是 happiest。`},
sh:`How was your trip to the east coast?|你的東海岸之旅怎麼樣？
It was the best trip I've ever taken.|那是我去過最棒的一趟旅行。
Wow! What was the highlight?|哇！最精彩的是什麼？
We watched the sunrise on the beach. It was amazing.|我們在海灘上看日出，美極了。
That sounds perfect. Did anything go wrong?|聽起來好完美。有什麼事出狀況嗎？
Well, I got carsick on the mountain road. That was awful!|嗯，我在山路上暈車，那真的很慘！`,
sp:`說一趟你印象最深的旅行：去了哪裡、最精彩的是什麼、你的感想。|Last year, I took a road trip along the east coast. The highlight was the sunrise at the beach. It was the most beautiful view I've ever seen. I'd go back in a heartbeat.
說一次不太順利的旅行經驗：發生了什麼事、後來怎麼解決。|It was the worst trip I've ever taken. Everything went wrong. We missed our train, and the hotel was awful. Luckily, a local family helped us find a better place.`},

{id:83, goal:"能說出自己的心情和原因、關心朋友的感受，並說清楚是對什麼事期待、失望或驕傲。",
w:`excited|adj.|興奮的；期待的|I'm so excited about the concert.|我好期待那場演唱會。
bored|adj.|覺得無聊的|I'm bored. Let's go out.|我好無聊，我們出去吧。
disappointed|adj.|失望的|I was disappointed with the movie.|我對那部電影很失望。
proud|adj.|驕傲的|I'm so proud of you.|我真為你感到驕傲。
jealous|adj.|嫉妒的；羨慕的|I'm jealous of your new job.|我好羨慕你的新工作。
lonely|adj.|寂寞的|He felt lonely in the new city.|他在新城市裡覺得很寂寞。
relieved|adj.|鬆了一口氣的|I'm relieved the test is over.|考試結束了，我鬆了一口氣。
annoyed|adj.|覺得煩的；惱怒的|She was annoyed by the noise.|那個噪音讓她很煩。
confused|adj.|困惑的|I'm confused. Can you explain it again?|我搞不懂，你可以再解釋一次嗎？
mood|n.|心情|I'm in a good mood today.|我今天心情很好。
cheer up|phr.|打起精神|Cheer up! It's not the end of the world.|打起精神！又不是世界末日。
cry|v.|哭|The ending made me cry.|那個結局讓我哭了。`,
ph:`How are you feeling?|你現在覺得怎麼樣？|You look tired. How are you feeling?
I'm in a good mood.|我心情很好。|The sun is out, and I'm in a good mood.
I know how you feel.|我懂你的感受。|That's hard. I know how you feel.
It made my day.|這讓我開心了一整天。|Thanks for the message. It made my day.`,
g:{t:"感受加介系詞：excited about / proud of / disappointed with", p:"excited / worried / confused + about + 名詞、動詞-ing｜proud / jealous / tired / scared + of + 名詞、動詞-ing｜disappointed / bored / annoyed + with + 名詞｜be + 形容詞 + (that) + 句子（I'm relieved that...）", e:"要說「對什麼事」有某種感受時，形容詞後面的介系詞是固定搭配，要整組一起記：excited about（期待）、worried about（擔心）、proud of（驕傲）、jealous of（羨慕）、tired of（厭倦）、disappointed with（失望）、annoyed with（不高興）。介系詞後面接名詞或動詞-ing：I'm tired of waiting. 想用一整句話說原因，就用 that 接句子，口語常把 that 省略：I'm relieved (that) the test is over.",
x:`I'm [excited about] starting my new job.|我很期待開始新工作。
She's [proud of] her son.|她為兒子感到驕傲。
We were [disappointed with] the food.|我們對那裡的餐點很失望。`,
q:`I'm so proud ___ you. You worked really hard.|of|at|with|proud 固定搭配 of：proud of you。
We're excited ___ our trip to Japan next week.|about|of|from|excited 搭配 about：excited about our trip。
He was disappointed ___ his test result.|with|of|to|disappointed 搭配 with，不能用 of 或 to。
My sister is jealous ___ my new phone.|of|with|to|jealous 搭配 of：jealous of my new phone。
I'm tired of ___ for the bus every morning.|waiting|wait|to wait|介系詞 of 後面的動詞要加 -ing：tired of waiting。`},
sh:`How are you feeling today?|你今天心情怎麼樣？
Not great. I'm disappointed. I didn't get the job.|不太好。我很失望，我沒有錄取那份工作。
Oh no. I know how you feel.|天啊，我懂你的感受。
I was so excited about it. Now I'm just confused.|我本來好期待，現在只覺得很困惑。
Cheer up. You did your best, and I'm proud of you.|打起精神。你盡力了，我為你感到驕傲。
Thanks. That made my day.|謝謝，你這句話讓我開心多了。`,
sp:`說說你今天的心情，以及是什麼事讓你有這種感覺。|I'm in a good mood today. I finished a big project, so I feel relieved. My boss said he was proud of our team. It really made my day.
朋友考試沒考好，心情很差。安慰他，並說一件你自己類似的經驗。|Cheer up. I know how you feel. I was really disappointed when I failed my driving test. It was embarrassing, but I tried again and passed. You can do it, too.`},

{id:84, goal:"能比較以前和現在的生活習慣、說自己已經習慣了什麼，以及哪些事現在不做了。",
w:`anymore|adv.|不再|I don't eat meat anymore.|我現在不吃肉了。
quit|v.|戒掉；辭掉|He quit his job last month.|他上個月辭職了。
smoke|v.|抽菸|My dad used to smoke a lot.|我爸爸以前菸抽得很兇。
stay up late|phr.|熬夜|I used to stay up late every night.|我以前每天晚上都熬夜。
early bird|n.|早起的人|My mom is an early bird.|我媽媽是個早起的人。
night owl|n.|夜貓子|I'm a night owl. I work best at night.|我是夜貓子，晚上工作效率最好。
lifestyle|n.|生活方式|I want a healthier lifestyle.|我想要更健康的生活方式。
get used to|phr.|漸漸習慣|You'll get used to the weather.|你會習慣這裡的天氣的。
these days|phr.|最近；現在|I'm really busy these days.|我最近真的很忙。
back then|phr.|當時；那時候|Back then, we didn't have smartphones.|那時候我們沒有智慧型手機。
screen time|n.|看螢幕的時間|I'm trying to cut down on screen time.|我在試著減少看螢幕的時間。
regularly|adv.|規律地；定期地|I exercise regularly now.|我現在有規律地運動。`,
ph:`I'm used to it.|我習慣了。|The traffic is terrible, but I'm used to it.
I don't do that anymore.|我現在不那樣做了。|I used to eat late at night, but I don't do that anymore.
Old habits die hard.|老習慣很難改。|I still check my phone every five minutes. Old habits die hard.
Things have changed.|情況不一樣了。|I used to hate vegetables, but things have changed.`,
g:{t:"習慣了：be used to / get used to + 動詞-ing", p:"used to + 原形動詞（以前常常，現在不了）｜be used to + 名詞、動詞-ing（已經習慣）｜get used to + 名詞、動詞-ing（漸漸習慣）｜not ... anymore（不再）", e:"這兩個長得很像，意思完全不同。I used to get up early. 是「我以前很早起」（現在不了）。I'm used to getting up early. 是「我習慣早起」（現在的狀態）。be used to 和 get used to 後面接名詞或動詞-ing，不是原形動詞。",
x:`I'm [used to getting] up at six.|我習慣六點起床。
She's [getting used to] her new job.|她漸漸習慣新工作了。
I [don't] drink coffee [anymore].|我現在不喝咖啡了。`,
q:`I'm used to ___ alone. I've done it for years.|living|live|lived|be used to 後面接動詞-ing。
I used to ___ a lot of soda, but now I drink water.|drink|drinking|drank|used to 後面接原形動詞。
It's noisy here, but you'll get used ___ it.|to|for|with|固定說法：get used to。
I don't smoke ___. I quit two years ago.|anymore|already|yet|「不再」用 not ... anymore。
He ___ used to working at night. He's a night owl.|is|does|did|「習慣」是 be used to，主詞 he 用 is。`},
sh:`You look great these days. What changed?|你最近氣色很好，有什麼改變嗎？
I changed my lifestyle. I don't stay up late anymore.|我改變了生活方式，我現在不熬夜了。
Really? You used to be a night owl!|真的嗎？你以前是夜貓子耶！
I know. Now I get up at six, and I'm used to it.|我知道。現在我六點起床，而且已經習慣了。
Wasn't it hard at first?|一開始不會很難嗎？
It was, but I got used to it after a month.|會啊，但是一個月之後我就習慣了。`,
sp:`比較你以前和現在的生活習慣。說兩件以前會做、現在不做的事。|I used to stay up late and eat a lot of junk food. I don't do that anymore. These days, I go to bed early and exercise regularly. I feel much better now.
你剛搬到新城市或換新工作。說你已經習慣了什麼、還在適應什麼。|I moved here three months ago. I'm used to the weather now, but I'm still getting used to the food. Back then, everything was new. Things have changed, and I like it here.`},

{id:85, goal:"能聊自己的童年：在哪裡長大、常玩什麼、記得哪些事，並問別人小時候的回憶。",
w:`childhood|n.|童年|I had a happy childhood.|我有一個快樂的童年。
kid|n.|小孩|I was a shy kid.|我小時候是個害羞的孩子。
elementary school|n.|小學|We met in elementary school.|我們是小學認識的。
toy|n.|玩具|My favorite toy was a red car.|我最喜歡的玩具是一台紅色的車。
cartoon|n.|卡通|I watched cartoons every Sunday morning.|我每個星期天早上都看卡通。
playground|n.|遊樂場|We played in the playground after school.|我們放學後在遊樂場玩。
hide-and-seek|n.|捉迷藏|We used to play hide-and-seek in the park.|我們以前常在公園玩捉迷藏。
naughty|adj.|調皮的|My brother was really naughty.|我弟弟以前真的很調皮。
strict|adj.|嚴格的|My parents were very strict.|我爸媽非常嚴格。
pocket money|n.|零用錢|I got pocket money every week.|我每個星期都有零用錢。
nickname|n.|綽號|What was your nickname as a kid?|你小時候的綽號是什麼？
neighborhood|n.|住家附近；社區|I grew up in a quiet neighborhood.|我在一個安靜的社區長大。`,
ph:`When I was a kid,...|我小時候，……|When I was a kid, I wanted to be a pilot.
I remember that!|我記得那個！|That old candy shop? I remember that!
Those were the days.|那真是美好的時光。|We played outside until dark. Those were the days.
It brings back memories.|這讓我想起好多回憶。|I love this song. It brings back memories.`,
g:{t:"回想小時候：I remember + 動詞-ing / When I was...", p:"I remember + 動詞-ing（我記得以前……）｜When I was + 年紀、a kid, I + 過去式｜remember to + 原形動詞（記得要去做）", e:"說「我記得做過某件事」，remember 後面接動詞-ing：I remember playing here.。如果是「記得要去做」，才用 to：Remember to call me.。講小時候的背景用 When I was a kid 或 When I was ten 開頭，後面用過去式。",
x:`[I remember playing] in this park.|我記得以前在這個公園玩。
[When I was] ten, I got my first bike.|我十歲的時候，有了第一台腳踏車。
[I remember] my grandma [making] dumplings.|我記得奶奶包水餃的樣子。`,
q:`I remember ___ to school with my sister every day.|walking|walk|walked|回想做過的事：remember + 動詞-ing。
When I ___ a kid, I hated vegetables.|was|am|were|講小時候用過去式，I 搭配 was。
When I was eight, we ___ to a new city.|moved|move|moving|When I was... 後面的句子用過去式。
Please remember ___ the door when you leave.|to lock|locking|locked|「記得要去做」用 remember to + 原形動詞。
I remember ___ so happy on my first day of school.|feeling|feel|to feel|回想以前的感受：remember + 動詞-ing。`},
sh:`Where did you grow up?|你在哪裡長大的？
In a small town. I had a happy childhood.|在一個小鎮，我有一個快樂的童年。
What did you do for fun when you were a kid?|你小時候都玩什麼？
I remember playing hide-and-seek with the kids in my neighborhood.|我記得常跟住附近的小孩玩捉迷藏。
Were your parents strict?|你爸媽很嚴格嗎？
A little. I had to finish my homework before I could watch cartoons.|有一點。我要先寫完功課才能看卡通。`,
sp:`說說你的童年：在哪裡長大、常玩什麼、最記得哪一件事。|I grew up in a small town. When I was a kid, I played in the playground every day. I remember riding my bike with my friends. Those were the days.
說一個你小時候的規定或習慣，以及你當時的感覺。|My parents were strict. I only got a little pocket money every week. When I was ten, I had to go to bed at nine. I hated it back then, but now I understand.`},

{id:86, goal:"能介紹辦公室環境和同事、說明公司的規定（應該做什麼、不該做什麼），並請同事幫忙。",
w:`printer|n.|印表機|The printer is out of paper again.|印表機又沒紙了。
meeting room|n.|會議室|The meeting room is on the third floor.|會議室在三樓。
break room|n.|休息室；茶水間|There's free coffee in the break room.|茶水間有免費的咖啡。
coworker|n.|同事（口語常用）|I have lunch with my coworkers every day.|我每天和同事一起吃午餐。
intern|n.|實習生|We have two new interns this summer.|今年夏天我們有兩位新的實習生。
assistant|n.|助理|Ask my assistant to arrange a meeting.|請我的助理安排會議。
dress code|n.|服裝規定|Is there a dress code at your office?|你們辦公室有服裝規定嗎？
gossip|n./v.|八卦；閒話|I try to stay away from office gossip.|我盡量不碰辦公室的八卦。
teamwork|n.|團隊合作|Good teamwork makes the job easier.|好的團隊合作讓工作更輕鬆。
helpful|adj.|樂於助人的；有幫助的|Everyone on my team is really helpful.|我團隊裡的每個人都很樂意幫忙。
professional|adj.|專業的|She's always calm and professional.|她總是冷靜又專業。
feedback|n.|回饋；意見|Thanks for the feedback on my report.|謝謝你對我的報告給的回饋。`,
ph:`Do you have a minute?|你有空嗎？可以打擾一下嗎？|Hi Amy, do you have a minute?
I'm new here.|我是新來的。|Hi, I'm new here. Where's the break room?
Who should I ask about...?|……的事我該問誰？|Who should I ask about the printer?
Thanks for the heads-up.|謝謝你先告訴我。|The meeting moved to two? Thanks for the heads-up.`,
g:{t:"規定和預期：be supposed to + 原形動詞", p:"be supposed to + 原形動詞（照規定、照理應該）｜be not supposed to + 原形動詞（照規定不可以）｜was / were supposed to + 原形動詞（本來應該，結果沒有）", e:"be supposed to 用來說規定或大家的預期，語氣比 must 輕。We're supposed to be here by nine. 是「照規定九點前要到」。否定 You're not supposed to eat here. 是「這裡照規定不能吃東西」。過去式 was supposed to 常表示本來應該、結果沒做到：He was supposed to call me.",
x:`[We're supposed to] be here by nine.|我們照規定九點前要到。
[You're not supposed to] eat at your desk.|照規定不可以在座位上吃東西。
He [was supposed to] send the report yesterday.|他昨天本來應該把報告寄出去的。`,
q:`We're supposed ___ the meeting room in advance.|to book|book|booking|be supposed to 後面接原形動詞，to 不能省略。
You ___ not supposed to use your phone in meetings.|are|do|have|be supposed to 的否定是 be 動詞加 not。
The intern ___ supposed to start at nine every day.|is|are|does|主詞 the intern 是單數，用 is。
I ___ supposed to call the client yesterday, but I forgot.|was|am|will be|yesterday 是過去，用 was supposed to，表示本來應該做卻沒做。
What time are we supposed to ___ the report?|finish|finishing|finished|supposed to 後面接原形動詞 finish。`},
sh:`Hi, I'm new here. Do you have a minute?|嗨，我是新來的。你有空嗎？
Sure. Welcome to the team! What do you need?|當然。歡迎加入團隊！你需要什麼？
Is there a dress code? What are we supposed to wear?|這裡有服裝規定嗎？我們應該穿什麼？
It's casual, but you're supposed to dress up for client meetings.|平常很隨興，但是跟客戶開會的時候要穿正式一點。
Got it. And who should I ask about the printer?|了解。那印表機的事我該問誰？
Ask Kevin, our assistant. He's really helpful.|問凱文，我們的助理。他很樂意幫忙。`,
sp:`介紹你的辦公室或上課的地方：有哪些空間、同事或同學是什麼樣的人。|My office is small but comfortable. My desk is next to the window, and there's a break room with free coffee. My coworkers are friendly and helpful. We have great teamwork.
跟新同事說明公司的兩條規定：一件應該做的事、一件不能做的事。|Welcome to the team. We're supposed to be here by nine, and we're supposed to book the meeting room in advance. You're not supposed to eat at your desk. Use the break room instead.`},

{id:87, goal:"能說明自己的壓力和睡眠狀況、用「太……以至於」描述程度，並給朋友放鬆的建議。",
w:`exhausted|adj.|累壞的；筋疲力盡的|I'm exhausted. I worked twelve hours today.|我累壞了，今天工作了十二個小時。
insomnia|n.|失眠|I've had insomnia for a week.|我已經失眠一個星期了。
fall asleep|phr.|睡著|I can't fall asleep before midnight.|我午夜之前都睡不著。
nap|n.|小睡；午睡|I take a short nap after lunch.|我午餐後會小睡一下。
nightmare|n.|惡夢|I had a nightmare last night.|我昨晚做了惡夢。
snore|v.|打呼|My husband snores so loudly.|我先生打呼好大聲。
anxious|adj.|焦慮的|I feel anxious before big meetings.|重要會議前我都會覺得焦慮。
burned out|adj.|身心俱疲的|She felt burned out after years of overtime.|加了好幾年的班之後，她覺得身心俱疲。
meditate|v.|冥想；靜坐|I meditate for ten minutes every morning.|我每天早上冥想十分鐘。
awake|adj.|醒著的|I was awake until three in the morning.|我到凌晨三點都還醒著。
caffeine|n.|咖啡因|Too much caffeine keeps me up at night.|太多咖啡因會讓我晚上睡不著。
bedtime|n.|就寢時間|My bedtime is eleven o'clock.|我的就寢時間是十一點。`,
ph:`I couldn't sleep a wink.|我整晚完全沒睡。|It was so noisy that I couldn't sleep a wink.
I'm under a lot of pressure.|我壓力很大。|I'm under a lot of pressure at work these days.
Take a deep breath.|深呼吸一下。|Take a deep breath. Everything will be fine.
Take it easy.|放輕鬆；別太累。|You look exhausted. Take it easy this weekend.`,
g:{t:"太……以至於：so + 形容詞 + that / such a + 名詞 + that", p:"so + 形容詞、副詞 + that + 句子｜such a / an + 形容詞 + 名詞 + that + 句子｜so much / so many + 名詞 + that + 句子", e:"要說程度高到造成某個結果，形容詞前面用 so：I was so tired that I fell asleep on the bus.。如果後面有名詞，改用 such a：It was such a long day that I went straight to bed.。口語裡 that 常常省略。",
x:`I was [so tired that] I fell asleep at my desk.|我累到在辦公桌上睡著了。
It was [such a stressful week that] I couldn't sleep.|那個星期壓力大到我睡不著。
I drank [so much coffee that] I was awake all night.|我喝了太多咖啡，結果整晚都醒著。`,
q:`I was ___ tired that I went to bed at eight.|so|such|very|形容詞 tired 前面用 so，後面接 that。
It was ___ a noisy night that nobody slept well.|such|so|too|後面有名詞 night，用 such a。
He was so anxious ___ he couldn't eat.|that|than|which|so ... that 表示「太……以至於」。
She has ___ work that she never takes a break.|so much|such|so many|work 不可數，用 so much。
It was such ___ long meeting that I almost fell asleep.|a|an|the|such a 加形容詞和單數名詞；long 是子音開頭，用 a。`},
sh:`You look exhausted. Are you OK?|你看起來累壞了，你還好嗎？
Not really. I was so anxious that I couldn't sleep a wink.|不太好。我焦慮到整晚完全沒睡。
What's wrong? Are you under a lot of pressure?|怎麼了？你壓力很大嗎？
Yes. It's such a big project that I think about it all night.|對。這個專案大到我整個晚上都在想。
Take it easy. Have you tried meditating before bedtime?|放輕鬆。你試過睡前冥想嗎？
No, but I'll try it tonight. I'll skip the caffeine, too.|沒有，不過我今晚會試試看。我也會先不碰咖啡因。`,
sp:`說說你最近的睡眠狀況：幾點睡、睡得好不好、原因是什麼。|My bedtime is usually midnight, but I can't fall asleep easily these days. I'm under a lot of pressure at work. Last night, I was so anxious that I was awake until three.
朋友最近壓力很大又睡不好。給他兩個放鬆的建議。|Take it easy. You look exhausted. Try to meditate for ten minutes before bedtime, and don't drink caffeine after lunch. Take a short nap if you're tired.`},

{id:88, goal:"能介紹不同國家的料理、用看起來、聞起來、吃起來形容食物，並說出自己喜歡的口味。",
w:`cuisine|n.|料理；菜系|Thai cuisine is my favorite.|泰國料理是我的最愛。
curry|n.|咖哩|This curry is too spicy for me.|這個咖哩對我來說太辣了。
sushi|n.|壽司|Let's get sushi for dinner.|我們晚餐吃壽司吧。
pasta|n.|義大利麵|I made pasta with tomato sauce.|我做了番茄醬汁的義大利麵。
noodles|n.|麵；麵條|I'd like the beef noodles, please.|我想要牛肉麵，謝謝。
seafood|n.|海鮮|The seafood here is really fresh.|這裡的海鮮真的很新鮮。
bitter|adj.|苦的|This tea tastes a little bitter.|這個茶喝起來有點苦。
sweet|adj.|甜的|The cake is too sweet for me.|這個蛋糕對我來說太甜了。
crispy|adj.|酥脆的|I love crispy fried chicken.|我很愛酥脆的炸雞。
raw|adj.|生的|I can't eat raw fish.|我不敢吃生魚。
flavor|n.|口味；風味|Which flavor do you want, mango or strawberry?|你要哪個口味，芒果還是草莓？
authentic|adj.|道地的|This place serves authentic Italian food.|這家店賣道地的義大利菜。`,
ph:`It tastes like...|吃起來像……|It tastes like chicken.
It smells amazing.|聞起來好香。|What are you cooking? It smells amazing.
I've never had... before.|我以前沒吃過……。|I've never had Indian food before.
It's not really my thing.|這不太合我的胃口。|Raw fish? It's not really my thing.`,
g:{t:"感官動詞：looks / smells / tastes / sounds + 形容詞", p:"look / smell / taste / sound / feel + 形容詞｜look / smell / taste / sound + like + 名詞｜What does it taste like?", e:"形容看起來、聞起來、吃起來、聽起來怎麼樣，動詞後面直接接形容詞，不是副詞：It smells good.，不是 It smells well.。要說像某個東西，加 like 再接名詞：It tastes like chicken.。",
x:`This soup [smells amazing].|這個湯聞起來好香。
It [looks spicy], but it [tastes sweet].|它看起來很辣，但是吃起來是甜的。
It [tastes like] coconut.|它吃起來像椰子。`,
q:`This curry smells ___.|good|well|goodly|感官動詞後面接形容詞 good，不是副詞 well。
These noodles ___ really spicy.|look|looks|looking|主詞 noodles 是複數，動詞不加 s。
It tastes ___ chicken, but it's actually tofu.|like|as|same|像某個東西：taste like + 名詞。
That ___ good. Let's order it.|sounds|hears|listens|聽到一個點子覺得不錯，說 That sounds good.
What ___ it taste like?|does|is|do|問句用助動詞 does，主詞是 it。`},
sh:`What are you eating? It smells amazing.|你在吃什麼？聞起來好香。
It's green curry. Have you tried Thai cuisine?|這是綠咖哩。你吃過泰國料理嗎？
No, I've never had Thai food before. Is it spicy?|沒有，我以前沒吃過泰國菜。會辣嗎？
A little. It looks spicy, but it tastes sweet, too.|有一點。它看起來很辣，但是吃起來也帶甜味。
It tastes like coconut. I love the flavor!|吃起來像椰子。我很喜歡這個味道！
Right? This place is really authentic.|對吧？這家店真的很道地。`,
sp:`介紹一種你喜歡的外國料理：是哪一國的、吃起來怎麼樣、你通常點什麼。|I love Japanese cuisine. The seafood is fresh, and the flavors are light. I usually order sushi and noodles. It looks simple, but it tastes amazing.
朋友沒吃過臭豆腐。形容它看起來、聞起來和吃起來怎麼樣，並勸他試試看。|It's stinky tofu. It smells strong, but it tastes great. It's crispy on the outside and soft on the inside. You have to try it at the night market.`},

{id:89, goal:"能看懂並詢問各種優惠、比較價錢，並用「如果……就……」談條件和做決定。",
w:`buy one get one free|phr.|買一送一|These socks are buy one get one free.|這些襪子買一送一。
half price|n.|半價|Everything is half price after eight.|八點以後所有東西都半價。
percent off|phr.|減價百分之……|These shoes are thirty percent off.|這些鞋子便宜百分之三十，也就是打七折。
clearance|n.|清倉拍賣|I found this coat on clearance.|我在清倉拍賣找到這件外套。
limited|adj.|限量的；有限的|It's a limited offer, so hurry.|這是限時優惠，所以動作要快。
brand|n.|品牌|Which brand do you usually buy?|你通常買哪個牌子？
installment|n.|分期付款的一期|Can I pay in installments?|我可以分期付款嗎？
reward points|n.|紅利點數|You can use your reward points to pay.|你可以用紅利點數付款。
cashback|n.|現金回饋|This card gives you five percent cashback.|這張卡有百分之五的現金回饋。
save|v.|省下；存|You'll save two hundred dollars if you buy today.|如果今天買，你可以省兩百元。
spend|v.|花（錢、時間）|I spent too much money last month.|我上個月花太多錢了。
regular price|n.|原價|The regular price is two thousand dollars.|原價是兩千元。`,
ph:`Is this on sale?|這個有特價嗎？|Excuse me, is this on sale?
That's a great deal.|那真划算。|Half price? That's a great deal.
It's a rip-off.|這根本是坑人。|Fifty dollars for a coffee? It's a rip-off.
Does the price include tax?|價錢含稅嗎？|Does the price include tax, or is it extra?`,
g:{t:"如果……就……：If + 現在式, will + 原形動詞", p:"If + 主詞 + 現在式, 主詞 + will + 原形動詞｜主詞 + will + 原形動詞 + if + 主詞 + 現在式｜If + 現在式, 主詞 + can / might + 原形動詞", e:"說未來有可能發生的條件，if 那一邊用現在式，另一邊才用 will：If you buy two, you'll get one free.。if 後面不可以加 will，不說 If it will rain。兩邊可以對調，if 放在後面時不用逗號。",
x:`[If you buy] two, [you'll get] one free.|如果你買兩個，就會送一個。
[I'll buy] it [if it's] on sale.|如果有特價，我就買。
[If you pay] by card, [you can use] your points.|如果你刷卡，就可以用點數。`,
q:`If you ___ today, you'll get ten percent off.|order|will order|ordered|if 那一邊用現在式，不加 will。
If it's too expensive, I ___ buy it.|won't|am not|didn't|結果那一邊用 will 或 won't。
You'll save money if you ___ the prices first.|compare|will compare|comparing|if 後面用現在式 compare。
If she ___ a member, she'll get free shipping.|becomes|will become|become|主詞 she 用現在式第三人稱 becomes。
What ___ you do if the store is closed?|will|did|are|問未來可能的情況，用 will。`},
sh:`Excuse me, is this jacket on sale?|不好意思，這件外套有特價嗎？
Yes, it's thirty percent off today.|有，今天打七折。
That's a great deal. What's the regular price?|真划算。原價是多少？
Three thousand. And if you buy two, you'll get another ten percent off.|三千元。而且如果你買兩件，可以再減百分之十。
If I pay by card, can I use my reward points?|如果我刷卡，可以用紅利點數嗎？
Of course. You'll save even more.|當然可以，那您會省更多。`,
sp:`你在店裡看到一件喜歡的衣服。問店員有沒有特價、原價多少、能不能用點數。|Excuse me, is this on sale? What's the regular price? If I buy two, will I get a discount? And can I use my reward points?
說說你的購物習慣：你會比價嗎？什麼情況下你才會買？|I always compare prices before I buy something. I don't like to spend too much. If it's half price, I'll buy it right away. If it's a famous brand, I'll wait for a clearance sale.`},

{id:90, goal:"檢核 81–89 課：聊經驗、旅行故事、心情、以前和現在的習慣、童年、辦公室、壓力與睡眠、各國料理和優惠，把經驗和感受說得更完整。",
w:`just|adv.|剛剛；只是|I've just finished my report.|我剛寫完報告。
yet|adv.|還（沒）；已經……了嗎|I haven't tried it yet.|我還沒試過。
for the first time|phr.|第一次|I tried sushi for the first time last week.|我上星期第一次吃壽司。
bucket list|n.|人生願望清單|Seeing the northern lights is on my bucket list.|看極光在我的人生願望清單上。
skill|n.|技能|Cooking is a useful skill.|做菜是一項實用的技能。
brave|adj.|勇敢的|You were so brave to try it.|你敢嘗試真的很勇敢。
risk|n./v.|風險；冒險|I don't like to take risks.|我不喜歡冒險。
comfort zone|n.|舒適圈|Try to step out of your comfort zone.|試著走出你的舒適圈。
lesson|n.|教訓；一堂課|I learned an important lesson from that trip.|那趟旅行讓我學到重要的一課。
fail|v.|失敗；沒通過|I failed my first driving test.|我第一次考駕照沒過。
succeed|v.|成功|If you keep trying, you'll succeed.|只要繼續努力，你就會成功。
recently|adv.|最近；不久前|I've recently started learning to swim.|我最近開始學游泳。`,
ph:`Been there, done that.|這我早就經歷過了。|Staying up all night to study? Been there, done that.
It was a first for me.|那是我的第一次。|I sang in front of fifty people. It was a first for me.
I learned my lesson.|我學到教訓了。|I didn't back up my files. I learned my lesson.
You only live once.|人生只有一次。|Just book the ticket. You only live once.`,
g:{t:"現在完成式的小字：just / already / yet / never", p:"have / has + just + 過去分詞（剛剛）｜have / has + already + 過去分詞（已經）｜haven't / hasn't + 過去分詞 + yet（還沒）｜Have you + 過去分詞 + yet?（……了嗎）", e:"這幾個字讓現在完成式的意思更清楚。just 是「剛剛」，already 是「已經」，都放在 have 和過去分詞中間。yet 放在句尾，用在否定句是「還沒」，用在問句是「……了嗎」。never 是「從來沒有」，本身已經是否定，不要再加 not。",
x:`I've [just] booked the tickets.|我剛訂好票。
She's [already] seen that movie.|她已經看過那部電影了。
Have you tried it [yet]? No, [not yet].|你試過了嗎？還沒。`,
q:`I haven't finished my homework ___.|yet|already|just|否定句的「還沒」用 yet，放在句尾。
Wait! I've ___ sent you the file. Check your email.|just|yet|ever|「剛剛」用 just，放在 have 和過去分詞中間。
A: Have you ever tried surfing? B: No, I've ___ tried it.|never|ever|yet|「從來沒有」用 never。
She has ___ eaten, so she isn't hungry.|already|yet|ever|「已經」用 already。
Has the package arrived ___?|yet|just|never|問「……了嗎」，yet 放在問句句尾。`},
sh:`You look happy. What's new?|你看起來很開心，有什麼新鮮事嗎？
I've just come back from my first solo trip.|我剛結束第一次的單獨旅行回來。
Wow, that's brave! Have you ever traveled alone before?|哇，好勇敢！你以前自己旅行過嗎？
No, never. It was a first for me, and I was so nervous.|沒有，從來沒有。那是我的第一次，我超緊張的。
Did anything go wrong?|有出什麼狀況嗎？
I got lost twice, but I learned a lot. It was the best trip I've ever taken.|我迷路了兩次，但是學到很多。那是我去過最棒的一趟旅行。`,
sp:`說一件你最近第一次嘗試的事：是什麼、當時的心情、學到什麼。|I've recently tried rock climbing for the first time. I was so nervous that my hands were shaking. But it was amazing. I learned that I'm braver than I thought.
說說你的人生願望清單：哪些已經完成、哪些還沒。|I have a long bucket list. I've already been to Japan, and I've just learned to swim. I haven't seen the northern lights yet. I've never tried skydiving, but I'd love to.`,
test:[81,82,83,84,85,86,87,88,89]},

{id:91, goal:"能客氣地請別人幫忙、詢問可不可以做某件事，並得體地答應或拒絕別人的請求。",
w:`possible|adj.|可能的；可以的|Is it possible to change my seat?|可以換座位嗎？
allow|v.|允許|Pets are not allowed in the hotel.|飯店不允許帶寵物。
go ahead|phr.|請便；去做吧|Can I open the window? Sure, go ahead.|我可以開窗戶嗎？當然，請便。
feel free|phr.|別客氣；儘管|Feel free to ask me anything.|有什麼問題儘管問我。
politely|adv.|有禮貌地|She politely asked him to move.|她很有禮貌地請他讓一下。
turn down|phr.|調小聲；拒絕|Could you turn down the music?|你可以把音樂關小聲一點嗎？
volume|n.|音量|Can you turn up the volume?|你可以把音量調大一點嗎？
interrupt|v.|打斷|Sorry to interrupt, but you have a call.|抱歉打斷一下，有你的電話。
quiet|adj.|安靜的|Please be quiet in the library.|在圖書館請保持安靜。
charger|n.|充電器|Can I borrow your charger?|我可以借你的充電器嗎？
a moment|phr.|一下子；片刻|Could you wait a moment, please?|可以請你等一下嗎？
certainly|adv.|當然；沒問題|Certainly. I'll bring it right away.|當然，我馬上拿過來。`,
ph:`Do you mind if I...?|你介意我……嗎？|Do you mind if I sit here?
I was wondering if you could...|不知道你能不能……|I was wondering if you could help me with this.
Not at all.|一點也不介意。|Do you mind if I open the window? Not at all.
I'd rather you didn't.|希望你不要。|Do you mind if I smoke? I'd rather you didn't.`,
g:{t:"更客氣的請求：Would you mind if I + 過去式?", p:"Would you mind if I + 過去式?（問自己可不可以做，最客氣）｜I was wondering if you could + 原形動詞（客氣地請對方做）｜Is there any chance you could + 原形動詞?（有沒有可能……）｜答應：Not at all. / Sure, go ahead.｜婉拒：I'd rather you didn't.", e:"越客氣的請求，時態越往過去退。Do you mind if I open the window? 已經很有禮貌；Would you mind if I opened the window? 用過去式 opened，語氣更保留，適合對不熟的人，或是要麻煩別人的時候。I was wondering if you could... 也是用 was 和 could 讓請求聽起來不強迫。回答 mind 的問句要小心：不介意說 Not at all.，說 Yes 反而是介意。",
x:`[Would you mind if I opened] the window?|你介意我開個窗戶嗎？
[I was wondering if you could] help me.|不知道你能不能幫我一個忙。
[Is there any chance you could] wait a moment?|有沒有可能請你等一下？`,
q:`Would you mind if I ___ your charger for a moment?|used|using|to use|Would you mind if I 後面用過去式 used，語氣最客氣。
I was wondering if you ___ lend me your notes.|could|can to|will to|I was wondering if you could 是很客氣的請求。
A: Would you mind if I sat here? B: ___ Go ahead.|Not at all.|Yes, I would.|Yes, please.|不介意要說 Not at all.，說 Yes 反而是介意。
Is there any chance you ___ turn down the music?|could|to|are|Is there any chance you could 加原形動詞，是「有沒有可能」的客氣問法。
A: Do you mind if I smoke here? B: ___ This is a non-smoking area.|I'd rather you didn't.|Not at all.|Go ahead.|婉拒請求可以說 I'd rather you didn't.，比直接說 No 客氣。`},
sh:`Excuse me, would you mind if I sat here?|不好意思，你介意我坐這裡嗎？
Not at all. Go ahead.|一點也不介意，請坐。
Thanks. Would you mind turning down the volume a little?|謝謝。可以麻煩你把音量調小一點嗎？
Oh, sorry! I didn't realize it was so loud.|喔，抱歉！我沒注意到這麼大聲。
No problem. And I was wondering if you could lend me your charger.|沒關係。另外，不知道你能不能借我充電器。
Certainly. Feel free to use it.|當然可以，儘管用。`,
sp:`你在咖啡店，想坐在別人旁邊的空位，還想借充電器。客氣地開口。|Excuse me, would you mind if I sat here? Thank you. Sorry to interrupt, but I was wondering if you could lend me your charger for a moment. My phone is almost dead.
室友的音樂太大聲，你要念書。有禮貌地請他小聲一點，並說明原因。|Hey, sorry to bother you. Would you mind turning down the music a little? I have a test tomorrow, and I need a quiet place to study. Thanks, I really appreciate it.`},

{id:92, goal:"能談送禮的場合和怎麼挑禮物、在送禮和收禮時說得體的話，並真誠地表達感謝。",
w:`gift card|n.|禮物卡；禮券|I gave her a gift card for her birthday.|她生日的時候我送她一張禮物卡。
wrapping paper|n.|包裝紙|Do you have any wrapping paper?|你們有包裝紙嗎？
thoughtful|adj.|體貼的；用心的|What a thoughtful gift!|好用心的禮物！
grateful|adj.|感激的|I'm so grateful for your help.|我非常感激你的幫忙。
thank-you card|n.|感謝卡|I wrote her a thank-you card.|我寫了一張感謝卡給她。
anniversary|n.|週年紀念日|It's our fifth wedding anniversary.|今天是我們結婚五週年紀念日。
housewarming|n.|喬遷派對；入厝|We're having a housewarming party on Saturday.|我們星期六要辦喬遷派對。
bouquet|n.|花束|He bought her a bouquet of roses.|他買了一束玫瑰花給她。
chocolate|n.|巧克力|I brought some chocolate from Belgium.|我從比利時帶了一些巧克力。
perfume|n.|香水|She loves the perfume you gave her.|她很喜歡你送她的香水。
pick out|phr.|挑選|Can you help me pick out a gift for my mom?|你可以幫我挑一個禮物給我媽媽嗎？
owe|v.|欠|Thanks for covering for me. I owe you one.|謝謝你幫我代班，我欠你一次。`,
ph:`This is for you.|這是送你的。|Happy birthday! This is for you.
You shouldn't have!|你太客氣了！不用這麼破費的。|Flowers? You shouldn't have!
It's just what I wanted.|這正是我想要的。|A new wallet! It's just what I wanted.
I can't thank you enough.|我真不知道怎麼感謝你。|You saved my trip. I can't thank you enough.`,
g:{t:"送東西給人：give + 人 + 物 / give + 物 + to + 人", p:"give / send / show / lend / bring + 人 + 物｜give / send / show / lend / bring + 物 + to + 人｜buy / make / get + 物 + for + 人", e:"英文說「給某人某物」有兩種語序，意思一樣：I gave my mom a scarf. 或 I gave a scarf to my mom.。把東西放前面時，give、send、show、lend 用 to，buy、make、get 用 for。如果東西是 it 或 them，只能說 I gave it to her.，不說 I gave her it.",
x:`I [gave my sister a gift card].|我送了我妹妹一張禮物卡。
I [gave a gift card to my sister].|我送了一張禮物卡給我妹妹。
He [bought some flowers for his wife].|他買了一些花給他太太。`,
q:`I sent a thank-you card ___ my teacher.|to|for|at|send 把東西放前面時，人的前面用 to。
My dad bought a new bike ___ me.|for|to|at|buy 把東西放前面時，人的前面用 for。
Can you show ___ the photos?|me|to me|for me|show 後面直接接人再接東西：show me the photos。
I love this book. My friend gave ___.|it to me|to me it|it for me|東西是 it 的時候，要說 give it to + 人。
She made a cake ___ her grandmother.|for|to|at|make 把東西放前面時，人的前面用 for。`},
sh:`Happy birthday! This is for you.|生日快樂！這是送你的。
You shouldn't have! Can I open it now?|你太客氣了！我可以現在打開嗎？
Go ahead. I picked it out myself.|打開吧，這是我自己挑的。
A bottle of perfume! It's just what I wanted.|一瓶香水！這正是我想要的。
I'm glad you like it. I bought some chocolate for you, too.|很高興你喜歡。我還買了一些巧克力給你。
That's so thoughtful. I can't thank you enough.|你真的好用心，我真不知道怎麼感謝你。`,
sp:`你要送朋友生日禮物。把禮物交給他，並說明你為什麼選這個。|Happy birthday! This is for you. I picked it out myself. I know you love coffee, so I bought you a nice mug and a gift card for your favorite coffee shop.
說一個你收過最棒的禮物：是誰送的、什麼場合、為什麼特別。|The best gift I've ever received was a watch. My parents gave it to me for my graduation. It was so thoughtful. I wear it every day, and I'm really grateful.`},

{id:93, goal:"能比較城市和鄉下的生活：優點、缺點、物價和步調，並說出自己想住在哪裡和原因。",
w:`countryside|n.|鄉下；鄉間|My grandparents live in the countryside.|我的爺爺奶奶住在鄉下。
suburb|n.|郊區|We moved to the suburbs last year.|我們去年搬到郊區。
fresh air|n.|新鮮空氣|I need some fresh air.|我需要呼吸一點新鮮空氣。
cost of living|n.|生活費；生活開銷|The cost of living is high in big cities.|大城市的生活費很高。
public transportation|n.|大眾運輸|Public transportation is very convenient here.|這裡的大眾運輸非常方便。
skyscraper|n.|摩天大樓|The city is full of skyscrapers.|這個城市到處都是摩天大樓。
farm|n.|農場|My uncle has a small farm.|我叔叔有一個小農場。
field|n.|田地；原野|There are rice fields behind the house.|房子後面有稻田。
pace|n.|步調；速度|I like the slow pace of life here.|我喜歡這裡緩慢的生活步調。
rush hour|n.|尖峰時間|The subway is packed during rush hour.|尖峰時間地鐵擠滿了人。
community|n.|社區；群體|It's a small, friendly community.|這是一個小而友善的社區。
nightlife|n.|夜生活|This city is famous for its nightlife.|這個城市以夜生活聞名。`,
ph:`I'm a city person.|我是喜歡都市的人。|I love the noise and the lights. I'm a city person.
It's in the middle of nowhere.|那裡很偏僻。|I can't find the hotel. It's in the middle of nowhere.
There's nothing to do.|沒什麼事可以做。|It's a nice town, but there's nothing to do at night.
Everything is within reach.|什麼都很近、很方便。|I live downtown, so everything is within reach.`,
g:{t:"比較數量：more / fewer / less + 名詞", p:"more + 名詞 + than（比較多）｜fewer + 可數名詞 + than（比較少）｜less + 不可數名詞 + than（比較少）｜much / a lot + 比較級（……得多）", e:"比較數量的多少：多用 more，可數和不可數都可以。少要分清楚：可數名詞用 fewer（fewer cars），不可數名詞用 less（less traffic）。要強調差很多，在比較級前面加 much 或 a lot：much cheaper、a lot quieter，不可以用 very。",
x:`There are [more jobs] in the city.|城市裡有比較多工作機會。
The countryside has [fewer cars] and [less noise].|鄉下的車比較少，噪音也比較少。
Life here is [much cheaper] than in Taipei.|這裡的生活比台北便宜得多。`,
q:`There are ___ people in the countryside than in the city.|fewer|less|much|people 是可數名詞，用 fewer。
I want to live somewhere with ___ traffic.|less|fewer|few|traffic 不可數，用 less。
The city has ___ restaurants than my hometown.|more|much|many|比較多用 more ... than。
The air is ___ cleaner in the mountains.|much|very|more|強調比較級用 much，不用 very。
There is ___ noise in small towns.|less|fewer|many|noise 在這裡不可數，用 less。`},
sh:`Do you like living in the city?|你喜歡住在城市嗎？
Yes, I'm a city person. Everything is within reach.|喜歡，我是喜歡都市的人，什麼都很方便。
But isn't the cost of living much higher?|可是生活費不是高很多嗎？
It is. But there are more jobs and better public transportation.|是啊，不過工作機會比較多，大眾運輸也比較好。
True. I prefer the countryside. There's less noise and more fresh air.|也對。我比較喜歡鄉下，比較不吵，空氣也比較新鮮。
I'd get bored. There's nothing to do at night!|我會覺得無聊，晚上都沒事可以做！`,
sp:`比較城市和鄉下的生活，各說一個優點和一個缺點。|In the city, there are more jobs and better public transportation, but the cost of living is much higher. In the countryside, there's more fresh air and less noise, but there's nothing to do at night.
你想住在城市、郊區還是鄉下？說出你的選擇和兩個原因。|I'd like to live in the suburbs. It's much quieter than downtown, and there are fewer cars. But it's still close to the city, so I can enjoy the nightlife on weekends.`},

{id:94, goal:"能談環保的日常做法、說明怎麼回收和減少垃圾，並用「藉由……」和「不要……而是……」提出具體的做法。",
w:`environment|n.|環境|Plastic is bad for the environment.|塑膠對環境不好。
recycle|v.|回收|Do you recycle your bottles?|你會回收瓶子嗎？
pollution|n.|污染|Air pollution is a big problem here.|空氣污染在這裡是個大問題。
plastic|n./adj.|塑膠；塑膠的|I try not to use plastic bags.|我盡量不用塑膠袋。
reusable|adj.|可重複使用的|I always carry a reusable cup.|我都會帶環保杯。
garbage truck|n.|垃圾車|The garbage truck comes at seven.|垃圾車七點來。
recycling bin|n.|回收桶|Put the cans in the recycling bin.|把罐子丟進回收桶。
energy|n.|能源；精力|Solar energy is clean.|太陽能很乾淨。
electricity|n.|電；電力|Turn off the lights to save electricity.|關燈節省電力。
climate change|n.|氣候變遷|Climate change affects everyone.|氣候變遷影響每一個人。
protect|v.|保護|We should protect the ocean.|我們應該保護海洋。
reduce|v.|減少|We need to reduce food waste.|我們需要減少食物浪費。`,
ph:`Every little bit helps.|一點一滴都有幫助。|I bring my own bag. Every little bit helps.
Do you need a bag?|你需要袋子嗎？|That's two hundred dollars. Do you need a bag?
I brought my own.|我自己帶了。|No bag, thanks. I brought my own.
It's bad for the environment.|這對環境不好。|Don't use so much plastic. It's bad for the environment.`,
g:{t:"怎麼做到：by + 動詞-ing / instead of + 動詞-ing", p:"by + 動詞-ing（藉由……的方式）｜instead of + 動詞-ing、名詞（不要……而是……）｜介系詞後面的動詞都用 -ing", e:"說明用什麼方法做到，用 by 加動詞-ing：You can save energy by turning off the lights.。說「不做 A，改做 B」，用 instead of 加動詞-ing：I walk instead of driving.。by、of 這類介系詞後面的動詞一定要用 -ing。",
x:`You can save money [by bringing] your own cup.|自己帶杯子可以省錢。
I take the bus [instead of driving].|我搭公車，不開車。
We can reduce waste [by recycling] more.|我們可以多回收來減少垃圾。`,
q:`We can save electricity by ___ off the lights.|turning|turn|turned|by 後面接動詞-ing。
I use a reusable bottle instead of ___ plastic ones.|buying|buy|to buy|instead of 後面接動詞-ing。
You can help ___ sorting your trash.|by|for|to|說明方法用 by + 動詞-ing。
Let's walk instead ___ taking a taxi.|of|for|to|固定說法：instead of。
She reduces waste by ___ leftovers for lunch.|taking|takes|take|by 後面接動詞-ing。`},
sh:`Do you need a bag?|你需要袋子嗎？
No, thanks. I brought my own.|不用，謝謝。我自己帶了。
Good for you. Plastic is so bad for the environment.|真不錯。塑膠對環境很不好。
I know. I'm trying to reduce waste by using reusable cups, too.|我知道。我也在試著用環保杯來減少垃圾。
Do you recycle at home?|你在家會做回收嗎？
Of course. Every little bit helps.|當然，一點一滴都有幫助。`,
sp:`說說你平常做哪些環保的事，至少說三件。|I try to protect the environment in small ways. I bring my own bag instead of using plastic ones. I save electricity by turning off the lights. I also recycle bottles and cans. Every little bit helps.
跟外國朋友說明台灣怎麼倒垃圾和做回收。|In Taiwan, the garbage truck comes every evening and plays music. We bring our trash out ourselves. We sort it first by putting bottles, cans, and paper in different bags. Food waste goes in its own bin.`},

{id:95, goal:"能聊自己的閱讀習慣、介紹一本書的內容和作者，並用「那本……的書」把話說得更清楚。",
w:`novel|n.|小說|I'm reading a great novel right now.|我現在在看一本很棒的小說。
author|n.|作者|Who's the author of this book?|這本書的作者是誰？
chapter|n.|章；章節|I read one chapter every night.|我每天晚上看一章。
bookstore|n.|書店|There's a nice bookstore near my office.|我辦公室附近有一家不錯的書店。
library|n.|圖書館|I borrowed it from the library.|我從圖書館借的。
e-book|n.|電子書|I read e-books on my phone.|我用手機看電子書。
fiction|n.|虛構作品；小說類|I prefer fiction to self-help books.|比起勵志書，我更喜歡小說類的書。
bestseller|n.|暢銷書|Her new book is a bestseller.|她的新書是暢銷書。
title|n.|書名；標題|I can't remember the title.|我想不起來書名。
biography|n.|傳記|I'm reading a biography of a famous chef.|我在看一位名廚的傳記。
comic book|n.|漫畫書|I read a lot of comic books as a kid.|我小時候看很多漫畫書。
bookworm|n.|書蟲；愛看書的人|My sister is a real bookworm.|我姊姊是個不折不扣的書蟲。`,
ph:`I couldn't put it down.|我看到停不下來。|The story was so good that I couldn't put it down.
It's a real page-turner.|這本書讓人一頁接一頁停不下來。|You'll love this novel. It's a real page-turner.
What's it called?|它叫什麼名字？|That sounds interesting. What's it called?
Don't judge a book by its cover.|不要以貌取人。|He looks serious, but he's really funny. Don't judge a book by its cover.`,
g:{t:"說明是哪一個：that / which 子句", p:"名詞（物）+ that / which + 動詞（the book that changed my life）｜名詞（物）+ (that) + 主詞 + 動詞（the book I bought）｜名詞（人）+ who / that + 動詞", e:"要說明是哪一本書、哪一個東西，在名詞後面加 that 或 which 開頭的句子：This is the book that changed my life.。如果 that 後面已經有主詞，that 可以省略：the book (that) I bought yesterday。講人用 who，講東西用 that 或 which，口語裡 that 最常用。",
x:`This is the book [that changed] my life.|這是改變我人生的那本書。
The novel [that I'm reading] is really long.|我正在看的那本小說真的很長。
I like stories [which have] happy endings.|我喜歡有快樂結局的故事。`,
q:`It's a book ___ makes you think.|that|who|what|講東西用 that 或 which，不用 who 或 what。
The author ___ wrote this novel is from Japan.|who|which|what|講人用 who。
Where's the comic book ___ I lent you?|that|who|where|講東西用 that，這裡也可以省略。
I want a story which ___ a happy ending.|has|have|having|a story 是單數，動詞用 has。
The bookstore ___ I usually go to is closed today.|that|who|what|說明是哪一家書店，用 that。`},
sh:`What are you reading?|你在看什麼書？
It's a novel that my friend recommended.|是我朋友推薦的一本小說。
Is it good? What's it called?|好看嗎？書名是什麼？
It's called The Long Road. I couldn't put it down last night.|叫做《漫漫長路》。我昨晚看到停不下來。
Who's the author?|作者是誰？
A writer from Canada. It's her first book, and it's already a bestseller.|一位加拿大作家。這是她的第一本書，而且已經是暢銷書了。`,
sp:`說說你的閱讀習慣：你常看書嗎？喜歡哪一類？在哪裡看？|I'm not a bookworm, but I read a little every night. I like novels that have a lot of action. I usually read e-books on my phone because it's convenient.
介紹一本你喜歡的書：內容是什麼、作者是誰、為什麼推薦。|My favorite book is a biography of a famous chef. It's about a man who grew up poor and opened his own restaurant. It's a real page-turner. I couldn't put it down.`},

{id:96, goal:"能聊正在看的比賽：比數、誰贏誰輸、支持哪一隊，並預測比賽的結果。",
w:`match|n.|一場比賽；球賽|Did you watch the match last night?|你昨晚有看那場比賽嗎？
score|n./v.|比數；得分|He scored two goals in the first half.|他上半場進了兩球。
player|n.|球員；選手|He's the best player on the team.|他是隊上最好的球員。
coach|n.|球隊的教練|The coach looks angry.|教練看起來很生氣。
referee|n.|裁判|The referee made a bad call.|裁判做了一個誤判。
championship|n.|冠軍賽；冠軍|They won the championship last year.|他們去年贏得冠軍。
tie|n./v.|平手|The game ended in a tie.|比賽以平手結束。
beat|v.|打敗|Japan beat Korea three to two.|日本以三比二打敗韓國。
lose|v.|輸掉|I hope we don't lose tonight.|希望我們今晚不要輸。
root for|phr.|支持；為……加油|Which team are you rooting for?|你支持哪一隊？
baseball|n.|棒球|Baseball is really popular in Taiwan.|棒球在台灣非常受歡迎。
halftime|n.|中場休息|It's two to one at halftime.|中場休息時是二比一。`,
ph:`What's the score?|現在比數多少？|I just got here. What's the score?
Who's winning?|現在誰領先？|I missed the first half. Who's winning?
It was a close game.|比數很接近，比賽很激烈。|We lost by one point. It was a close game.
What a game!|好精彩的比賽！|They won in the last minute. What a game!`,
g:{t:"預測：I think ... will / probably / definitely", p:"I think + 主詞 + will + 原形動詞｜I don't think + 主詞 + will + 原形動詞｜主詞 + will probably / definitely + 原形動詞｜主詞 + probably / definitely won't + 原形動詞", e:"預測未來用 will。沒把握的時候加 I think 或 probably，很有把握用 definitely。注意位置：肯定句放在 will 後面（will probably win），否定句放在 won't 前面（probably won't win）。要說「我覺得不會」，英文習慣說 I don't think they'll win.，不說 I think they won't win.",
x:`[I think] Japan [will win] tonight.|我覺得日本今晚會贏。
[They'll probably] lose this game.|他們這場大概會輸。
He [definitely won't] play tomorrow.|他明天一定不會上場。`,
q:`I think they ___ win the championship this year.|will|are|do|預測未來用 will。
She ___ probably score in the second half.|will|is|does|will 放在 probably 前面：will probably。
They probably ___ beat us. We're much stronger.|won't|don't|aren't|否定的預測：probably won't。
I ___ think it will be a close game.|don't|won't|am not|「我覺得不會」說 I don't think ... will。
He'll ___ be the best player next season.|definitely|definite|define|修飾動詞用副詞 definitely。`},
sh:`Who's winning?|現在誰領先？
It's a tie. Two to two at halftime.|平手，中場休息時是二比二。
Which team are you rooting for?|你支持哪一隊？
The blue team. I think they'll win in the end.|藍隊。我覺得他們最後會贏。
I don't think so. Their best player is hurt.|我不這麼認為。他們最好的球員受傷了。
True, but they'll probably score again soon. Just watch!|也對，不過他們大概很快又會得分，你看著吧！`,
sp:`你和朋友在看一場比賽。說現在的比數、你支持誰、你覺得誰會贏。|It's two to one right now. I'm rooting for the home team. Their coach is great, and they have the best player. I think they'll definitely win tonight.
說說你喜歡看的運動：是什麼、通常怎麼看、最難忘的一場比賽。|I love watching baseball. I usually watch the games on TV with my dad. The best match I've ever seen was the championship last year. We beat Japan. What a game!`},

{id:97, goal:"能規劃一趟露營：要帶什麼、為什麼要帶，並描述大自然的景色和提醒同伴注意安全。",
w:`tent|n.|帳篷|Can you help me put up the tent?|你可以幫我搭帳篷嗎？
campfire|n.|營火|We sat around the campfire and talked.|我們圍著營火聊天。
sleeping bag|n.|睡袋|Don't forget your sleeping bag.|別忘了你的睡袋。
flashlight|n.|手電筒|Bring a flashlight. It gets really dark.|帶手電筒，那裡會變得很暗。
campsite|n.|營地|The campsite has showers and toilets.|營地有淋浴間和廁所。
nature|n.|大自然|I love being in nature.|我喜歡待在大自然裡。
forest|n.|森林|We walked through the forest for two hours.|我們在森林裡走了兩個小時。
lake|n.|湖|You can swim in the lake.|你可以在湖裡游泳。
mosquito|n.|蚊子|The mosquitoes are terrible here.|這裡的蚊子好可怕。
bug spray|n.|防蚊液|Did you pack the bug spray?|你有帶防蚊液嗎？
trail|n.|步道；山徑|This trail goes to the top of the mountain.|這條步道通往山頂。
set up|phr.|搭設；架設|Let's set up camp before it gets dark.|我們趁天黑前把營地搭好吧。`,
ph:`Just in case.|以防萬一。|Take an umbrella, just in case.
Watch your step.|小心腳下。|The rocks are wet. Watch your step.
Let's head back.|我們回去吧。|It's getting dark. Let's head back.
It's so peaceful out here.|這裡好寧靜。|Listen to the birds. It's so peaceful out here.`,
g:{t:"預防和目的：in case + 現在式 / so that + can", p:"in case + 主詞 + 現在式（以防……）｜so (that) + 主詞 + can / will + 原形動詞（這樣才能……）｜just in case（以防萬一，放句尾）", e:"in case 是「以防萬一」，後面用現在式，不用 will：Bring a jacket in case it gets cold.。so that 說的是目的，後面常接 can：Let's leave early so that we can see the sunrise.，口語裡 that 常省略。差別在：in case 是預防不一定會發生的事，so that 是你想達到的結果。",
x:`Bring a flashlight [in case it gets] dark.|帶手電筒，以防天黑。
Let's leave early [so that we can] find a good spot.|我們早點出發，這樣才能找到好位置。
I packed extra food, [just in case].|我多帶了一些食物，以防萬一。`,
q:`Take a raincoat in case it ___.|rains|will rain|rained|in case 後面用現在式，不用 will。
Let's set up the tent now so that we ___ relax later.|can|are|did|so that 後面常接 can，表示目的。
I'll bring bug spray ___ there are mosquitoes.|in case|so that|instead of|預防可能發生的事，用 in case。
Speak louder ___ everyone can hear you.|so that|in case|because of|說明目的，用 so that。
Write down my number in case you ___ lost.|get|will get|got|in case 後面用現在式 get。`},
sh:`Did you pack everything for the camping trip?|露營要帶的東西你都帶了嗎？
I think so. I packed a flashlight in case it gets dark.|應該都帶了。我帶了手電筒，以防天黑。
What about bug spray? The mosquitoes are terrible by the lake.|防蚊液呢？湖邊的蚊子很可怕。
Good idea. I'll bring extra, just in case.|好主意。我會多帶一些，以防萬一。
Let's leave early so that we can set up before dark.|我們早點出發，這樣才能在天黑前搭好。
Sounds good. I can't wait to sit by the campfire.|聽起來不錯。我等不及要坐在營火旁邊了。`,
sp:`你要和朋友去露營。說你會帶哪些東西，以及為什麼要帶。|I'll bring a tent and two sleeping bags. I'll also pack a flashlight in case it gets dark, and bug spray in case there are mosquitoes. I'll bring extra food, just in case.
描述一個你去過的大自然景點：那裡有什麼、你做了什麼、感覺如何。|Last summer, I went camping by a lake. We walked along a trail through the forest and set up our tent near the water. It was so peaceful out there. I love being in nature.`},

{id:98, goal:"能說出自己正在猶豫什麼、比較優缺點、請別人給意見，並說出最後的決定。",
w:`decision|n.|決定（名詞）|It was a hard decision.|那是一個很難的決定。
pros and cons|n.|優缺點；利弊|Let's list the pros and cons.|我們把優缺點列出來吧。
advantage|n.|優點；優勢|One advantage is the short commute.|其中一個優點是通勤時間短。
disadvantage|n.|缺點；劣勢|The only disadvantage is the price.|唯一的缺點是價錢。
make up my mind|phr.|拿定主意|I can't make up my mind.|我拿不定主意。
hesitate|v.|猶豫|Don't hesitate to ask for help.|需要幫忙就不要猶豫，儘管開口。
consider|v.|考慮|I'm considering a new job.|我在考慮換一份新工作。
think it over|phr.|仔細考慮|Take your time and think it over.|慢慢來，仔細考慮一下。
whether|conj.|是否|I don't know whether to stay or go.|我不知道該留下來還是離開。
choose|v.|選擇；挑選|It's hard to choose between the two.|這兩個很難選。
on the fence|phr.|猶豫不決|I'm still on the fence about moving.|搬不搬家我還在猶豫。
gut feeling|n.|直覺|My gut feeling says yes.|我的直覺告訴我可以。`,
ph:`I can't decide.|我決定不了。|Tea or coffee? I can't decide.
It's up to you.|由你決定。|We can eat in or go out. It's up to you.
Let me sleep on it.|讓我考慮一個晚上。|It's a big decision. Let me sleep on it.
Go with your gut.|相信你的直覺。|You know what you want. Go with your gut.`,
g:{t:"不知道該怎麼辦：疑問詞 + to + 原形動詞", p:"what / where / when / how / which + to + 原形動詞｜whether to + 原形動詞 (+ or not)｜I don't know / I can't decide / Tell me + 疑問詞 + to", e:"「不知道該做什麼、該去哪裡」，英文用疑問詞加 to 加原形動詞，很簡潔：I don't know what to do.、I can't decide where to go.。「要不要」用 whether to：I'm not sure whether to accept the offer.。注意沒有 why to 這種說法。",
x:`I don't know [what to do].|我不知道該怎麼辦。
She can't decide [where to go] for vacation.|她決定不了要去哪裡度假。
I'm not sure [whether to take] the job.|我不確定要不要接受這份工作。`,
q:`I can't decide what ___ for dinner.|to eat|eating|eat|疑問詞後面接 to + 原形動詞。
Can you tell me ___ to get to the station?|how|what|who|問方法用 how to。
He doesn't know ___ to accept the offer or not.|whether|what|which|「要不要」用 whether to ... or not。
I'm not sure ___ to call, my boss or my manager.|who|how|where|問「哪個人」用 who to。
Tell me when ___ the meeting.|to start|starting|start|疑問詞 when 後面接 to + 原形動詞。`},
sh:`You look worried. What's on your mind?|你看起來很煩惱，在想什麼？
I got a job offer, but I don't know whether to take it.|我拿到一個工作機會，但是不知道要不要接受。
What are the pros and cons?|優缺點是什麼？
The salary is better, but the commute is much longer.|薪水比較好，但是通勤時間長很多。
That's a hard decision. What does your gut feeling say?|這很難決定。你的直覺怎麼說？
I'm still on the fence. Let me sleep on it.|我還在猶豫，讓我考慮一個晚上。`,
sp:`說一個你最近很難做的決定：你在猶豫什麼、優缺點各是什麼。|I can't decide whether to move to a new apartment. The advantage is that it's closer to work. The disadvantage is the higher rent. I'm still on the fence.
朋友不知道該不該換工作。問他幾個問題，並給他建議。|What are the pros and cons? Do you know what to do next? Don't hesitate to ask for advice. Take your time and think it over. In the end, go with your gut.`},

{id:99, goal:"能說出自己的夢想和目標、用「如果我……我就會……」談假設的情況，並說明打算怎麼一步一步做到。",
w:`ambition|n.|抱負；企圖心|Her ambition is to start her own company.|她的抱負是創立自己的公司。
motivation|n.|動力；動機|I lost my motivation after a month.|一個月之後我就失去動力了。
step by step|phr.|一步一步地|We'll get there step by step.|我們會一步一步達成的。
come true|phr.|實現；成真|I hope your dream comes true.|希望你的夢想成真。
long-term|adj.|長期的|What's your long-term goal?|你的長期目標是什麼？
obstacle|n.|障礙；阻礙|Money is the biggest obstacle.|錢是最大的障礙。
passion|n.|熱情；熱愛的事|Music is my passion.|音樂是我熱愛的事。
effort|n.|努力；心力|It takes a lot of effort to learn a language.|學一種語言要花很多心力。
opportunity|n.|機會|It's a great opportunity to learn.|這是一個學習的好機會。
imagine|v.|想像|Imagine living by the beach.|想像一下住在海邊的生活。
lottery|n.|樂透；彩券|What would you do if you won the lottery?|如果你中了樂透，你會做什麼？
work toward|phr.|朝……努力|I'm working toward my goal.|我正朝著我的目標努力。`,
ph:`If I had more time, I'd...|如果我有更多時間，我就會……|If I had more time, I'd learn to play the piano.
It's never too late.|永遠不嫌晚。|You can still learn to swim. It's never too late.
One day, I'd like to...|有一天，我想要……|One day, I'd like to live abroad.
The sky's the limit.|沒有極限，什麼都有可能。|You're young and smart. The sky's the limit.`,
g:{t:"假設的情況：If + 過去式, would + 原形動詞", p:"If + 主詞 + 過去式, 主詞 + would + 原形動詞｜主詞 + would + 原形動詞 + if + 主詞 + 過去式｜What would you do if + 過去式?", e:"談不太可能發生、或和現在事實相反的假設，if 那一邊用過去式，另一邊用 would：If I won the lottery, I'd travel the world.。這裡的過去式不是指過去，而是表示這只是想像。be 動詞習慣都用 were：If I were rich...。和第 89 課比較：If I have time, I'll go.（有可能）；If I had time, I'd go.（其實沒有時間）。",
x:`[If I won] the lottery, [I'd buy] a house.|如果我中了樂透，我會買一棟房子。
[I'd travel] more [if I had] more money.|如果我有更多錢，我會更常旅行。
What [would you do if you were] the boss?|如果你是老闆，你會怎麼做？`,
q:`If I ___ more free time, I'd learn Japanese.|had|have|will have|假設的情況，if 那一邊用過去式 had。
If she lived closer, we ___ see each other more often.|would|will|did|假設的結果用 would。
What would you do if you ___ a million dollars?|won|win|will win|if 那一邊用過去式 won。
If I ___ you, I'd take the opportunity.|were|am|will be|假設語氣的 be 動詞用 were。
I ___ quit my job if I didn't need the money.|would|will|am|和現在事實相反的假設，用 would。`},
sh:`What would you do if you won the lottery?|如果你中了樂透，你會做什麼？
I'd quit my job and travel the world. What about you?|我會辭掉工作去環遊世界。你呢？
I'd start my own business. It's my long-term goal.|我會自己創業，那是我的長期目標。
Why don't you start now? It's never too late.|你為什麼不現在開始？永遠不嫌晚。
Money is the biggest obstacle. But I'm working toward it step by step.|錢是最大的障礙，不過我正一步一步朝目標努力。
Good for you. I hope your dream comes true.|真不錯，希望你的夢想成真。`,
sp:`如果你中了樂透，你會做哪三件事？|If I won the lottery, I'd buy a house for my parents. I'd also quit my job and travel the world. Then I'd start my own business. Imagine that!
說一個你的長期目標：是什麼、最大的障礙、你打算怎麼做到。|My long-term goal is to speak English fluently. The biggest obstacle is time. If I had more time, I'd practice two hours a day. For now, I'm working toward it step by step.`},

{id:100, goal:"檢核 91–99 課：客氣地請求、送禮與感謝、城市與鄉下、環保、閱讀、看球賽、露營、做決定和夢想，把想法有條理地說清楚。",
w:`overall|adv./adj.|整體來說|Overall, it was a great year.|整體來說，這是很棒的一年。
in general|phr.|一般來說|In general, I prefer the city.|一般來說，我比較喜歡城市。
for instance|phr.|舉例來說|I love outdoor activities, for instance, camping.|我喜歡戶外活動，例如露營。
however|adv.|然而；不過|I like the job. However, the pay is low.|我喜歡這份工作，不過薪水很低。
although|conj.|雖然|Although it rained, we had fun.|雖然下雨了，我們還是玩得很開心。
as a result|phr.|結果；因此|I practiced every day. As a result, I improved a lot.|我每天練習，結果進步了很多。
on the other hand|phr.|另一方面|The city is exciting. On the other hand, it's expensive.|城市很刺激，但另一方面，物價很貴。
summary|n.|摘要；總結|Can you give me a short summary?|你可以給我一個簡短的摘要嗎？
main point|n.|重點|What's the main point of the story?|這個故事的重點是什麼？
detail|n.|細節|Tell me more details.|多告訴我一些細節。
intermediate|adj.|中級的|I'm ready for the intermediate level.|我準備好進入中級了。
advanced|adj.|高級的；進階的|My goal is to reach the advanced level.|我的目標是達到高級程度。`,
ph:`To sum up,...|總結來說，……|To sum up, we need more time and more people.
First of all,...|首先，……|First of all, thank you for coming.
That's a good point.|你說得有道理。|That's a good point. I didn't think of that.
As far as I know,...|就我所知，……|As far as I know, the store closes at nine.`,
g:{t:"兩種如果：If I have... I'll / If I had... I'd", p:"有可能發生：If + 現在式, will + 原形動詞｜純粹想像：If + 過去式, would + 原形動詞", e:"兩種 if 句的差別在可能性。你覺得真的有可能，用現在式加 will：If it rains tomorrow, I'll stay home.。只是想像、或和事實相反，用過去式加 would：If I had a car, I'd drive you home.（其實我沒有車）。選哪一種，看的是說話的人覺得可不可能。",
x:`[If I have] time tonight, [I'll call] you.|如果我今晚有空，我會打給你。
[If I had] a car, [I'd drive] you home.|如果我有車，我就會載你回家。
[If you practice] every day, [you'll get] better.|如果你每天練習，就會進步。`,
q:`If it ___ tomorrow, we'll cancel the picnic.|rains|rained|will rain|真的有可能發生，if 那一邊用現在式。
If I ___ a bird, I'd fly around the world.|were|am|will be|不可能的想像，用過去式；be 動詞用 were。
If you study hard, you ___ pass the test.|will|would|did|有可能發生的結果用 will。
I ___ buy that car if I had enough money.|would|will|do|和事實相反的假設，結果用 would。
What will you do if you ___ the last train?|miss|missed|will miss|主要句用 will，if 那一邊用現在式。`},
sh:`So, how do you feel about your English now?|所以，你覺得你現在的英文怎麼樣？
Overall, I've improved a lot. However, I still make mistakes.|整體來說，我進步了很多。不過，我還是會犯錯。
That's normal. Can you give me an example?|那很正常。你可以舉個例子嗎？
For instance, I sometimes forget the past tense.|舉例來說，我有時候會忘記用過去式。
That's a good point. If you keep practicing, you'll get it.|你說得對。只要繼續練習，你就會學起來的。
Thanks. I'm ready for the intermediate level!|謝謝。我準備好進入中級了！`,
sp:`總結你到目前為止學英文的心得：進步了什麼、還有什麼困難、下一個目標。|Overall, my English has improved a lot. For instance, I can talk about my experiences and feelings now. However, I still speak slowly. My next goal is to reach the intermediate level.
比較一件有可能發生的事和一件純粹想像的事，各說一句並說明。|If I have time this weekend, I'll go hiking. That's possible. On the other hand, if I had a million dollars, I'd travel the world. That's just a dream.`,
test:[91,92,93,94,95,96,97,98,99]},
];

