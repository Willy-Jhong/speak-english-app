// Lessons 61-80: everyday tasks (A2). Same pipe-separated rows as b01.js.
// w: en|pos|zh|example|example_zh  ph: en|zh|example  g.x: en|zh  g.q: stem|answer|wrong1|wrong2|explain  sh: en|zh (dialogue lines)  sp: prompt|model
module.exports = [
{id:61, goal:"能說出自己的短期和長期計畫、希望和夢想，並問別人接下來的打算。",
w:`future|n.|未來|What do you want to do in the future?|你未來想做什麼？
dream|n./v.|夢想|My dream is to open a café.|我的夢想是開一間咖啡店。
hope|v./n.|希望|I hope to see you again soon.|我希望很快能再見到你。
save up|phr.|存錢|I'm saving up for a new car.|我在存錢買新車。
career|n.|職涯；事業|She wants a career in design.|她想往設計這一行發展。
retire|v.|退休|My dad is going to retire next year.|我爸爸明年要退休了。
settle down|phr.|安定下來|I'd like to settle down in a small town.|我想在小鎮安定下來。
someday|adv.|總有一天|Someday, I want to travel around the world.|總有一天，我要環遊世界。
graduate from|phr.|從……畢業|She'll graduate from college in June.|她六月會從大學畢業。
achieve|v.|達成；實現|You can achieve anything if you work hard.|只要努力，你什麼都能達成。
promotion|n.|升遷|He got a promotion last month.|他上個月升職了。
choice|n.|選擇|It's a hard choice.|這是一個困難的選擇。`,
ph:`What are your plans for...?|你……有什麼計畫？|What are your plans for next year?
I'm planning to...|我打算……|I'm planning to study abroad.
I haven't decided yet.|我還沒決定。|Maybe Japan, maybe Korea. I haven't decided yet.
We'll see how it goes.|再看看情況吧。|I might change jobs next year. We'll see how it goes.`,
g:{t:"計畫與希望：plan / hope / would like + to + 動詞", p:"plan to + 原形動詞（打算）｜hope to + 原形動詞（希望）｜would like to + 原形動詞（想要）｜be thinking of + 動詞-ing（在考慮）", e:"說未來的打算，plan、hope、want、would like 後面都接 to + 原形動詞。只有 be thinking of 後面接動詞-ing，表示還在考慮、還沒決定。",
x:`I [plan to] save up for a house.|我打算存錢買房子。
She [hopes to] graduate next June.|她希望明年六月畢業。
I'm [thinking of changing] jobs.|我在考慮換工作。`,
q:`I hope ___ my own café someday.|to open|open|opening|hope 後面接 to + 原形動詞。
She's thinking of ___ to Canada.|moving|move|to move|be thinking of 後面接動詞-ing。
We plan ___ married next spring.|to get|getting|get|plan 後面接 to + 原形動詞。
I'd like ___ my own business in five years.|to start|start|starting|would like 後面接 to + 原形動詞。
He ___ to retire at sixty.|wants|want|wanting|主詞是 he，動詞加 s：wants to。`},
sh:`What are your plans for next year?|你明年有什麼計畫？
I'm planning to change jobs. I'd like to work abroad.|我打算換工作，我想到國外工作。
Really? Where do you hope to go?|真的嗎？你希望去哪裡？
I haven't decided yet. Maybe Japan or Australia.|我還沒決定，可能是日本或澳洲。
That's a big step. What about your career here?|這是很大的一步。那你在這裡的事業呢？
It depends. I hope to save up first, and then decide.|看情況。我希望先存錢，然後再決定。`,
sp:`朋友問你未來五年的計畫。說工作、存錢和一個夢想。|In five years, I hope to get a promotion. I'm planning to save up for an apartment. Someday, I'd like to travel around the world. That's my dream.
你在考慮要不要出國念書，還沒決定。跟朋友說你的想法，並問他的意見。|I'm thinking of studying abroad next year, but I haven't decided yet. It's expensive, so I need to save up first. What do you think?`},

{id:62, goal:"能描述自己上班一天做的事：開會、回信、應對客戶，並說明自己負責什麼、擅長什麼。",
w:`task|n.|任務；工作項目|I have three tasks to finish today.|我今天有三項工作要完成。
project|n.|專案|We're working on a new project.|我們在做一個新專案。
presentation|n.|簡報|I have to give a presentation tomorrow.|我明天要做簡報。
client|n.|客戶|I'm meeting a client at three.|我三點要見一位客戶。
department|n.|部門|Which department do you work in?|你在哪個部門工作？
attend|v.|出席；參加|I need to attend a meeting at ten.|我十點要參加一個會議。
reply|v./n.|回覆|I'll reply to your email this afternoon.|我今天下午會回你的信。
deal with|phr.|應對；處理|I deal with customers every day.|我每天都要應對顧客。
responsible|adj.|負責的|Who's responsible for this project?|這個專案是誰負責的？
team|n.|團隊|There are six people on my team.|我的團隊有六個人。
lunch break|n.|午休時間|I usually take a short lunch break.|我午休通常休得很短。
commute|v./n.|通勤|I commute by train every day.|我每天搭火車通勤。`,
ph:`What's a typical day like?|平常的一天是什麼樣子？|What's a typical day like at your company?
I'm in a meeting right now.|我現在在開會。|Can I call you back? I'm in a meeting right now.
I have a lot on my plate.|我手上的事情很多。|Sorry, I can't help today. I have a lot on my plate.
Let's get started.|我們開始吧。|Everyone's here. Let's get started.`,
g:{t:"介系詞後面接動詞-ing：responsible for / good at / interested in", p:"be responsible for + 名詞、動詞-ing（負責）｜be good at + 名詞、動詞-ing（擅長）｜be interested in + 名詞、動詞-ing（有興趣）", e:"for、at、in 這些介系詞後面如果接動作，動詞要加 -ing。說 I'm responsible for training new people.，不是 for train。後面接名詞也可以：I'm good at math.",
x:`I'm [responsible for] replying to clients.|我負責回覆客戶。
She's [good at] giving presentations.|她很擅長做簡報。
I'm [interested in] joining the project.|我有興趣加入這個專案。`,
q:`I'm responsible for ___ new team members.|training|train|to train|介系詞 for 後面的動詞加 -ing。
He's really good ___ dealing with clients.|at|for|to|擅長是 be good at。
Are you interested ___ working with our team?|in|at|on|有興趣是 be interested in。
She's responsible ___ the whole department.|for|at|in|負責是 be responsible for。
I'm not good at ___ in front of people.|speaking|speak|spoke|at 後面的動詞加 -ing。`},
sh:`What's a typical day like at work?|你上班平常的一天是什麼樣子？
I reply to emails first, and then I attend a team meeting.|我先回電子郵件，然後參加團隊會議。
What are you responsible for?|你負責什麼？
I'm responsible for dealing with our clients.|我負責應對我們的客戶。
Sounds busy. Do you have time for a lunch break?|聽起來很忙。你有時間午休嗎？
Not today. I have a presentation at two.|今天沒有，我兩點有一場簡報。`,
sp:`新同事問你一天的工作內容。從早上到下午說三件事。|In the morning, I reply to emails and attend a meeting. After my lunch break, I work on my project. I'm responsible for dealing with clients, so I'm on the phone a lot.
面試官問你擅長什麼、對什麼有興趣。用 good at 和 interested in 回答。|I'm good at working with a team and giving presentations. I'm also interested in learning new things. In my last job, I was responsible for three big projects.`},

{id:63, goal:"能向主管請假、說明原因、安排代班，並客氣地請同事跟你換班。",
w:`sick leave|n.|病假|I need to take sick leave today.|我今天需要請病假。
annual leave|n.|特休；年假|I have ten days of annual leave.|我有十天特休。
shift|n.|班；輪班|I work the night shift this week.|我這個星期上晚班。
cover|v.|代班|Can you cover my shift on Friday?|你星期五可以幫我代班嗎？
swap|v.|交換|Can we swap shifts this weekend?|我們這個週末可以換班嗎？
permission|n.|許可|You need permission from your manager.|你需要主管的許可。
approve|v.|批准|My boss approved my leave.|我老闆准了我的假。
request|n./v.|申請；請求|Please send your request by email.|請用電子郵件提出申請。
personal|adj.|個人的|I need a day off for personal reasons.|我因為個人因素需要請一天假。
notice|n.|（事先的）通知|Please give us two weeks' notice.|請提前兩個星期通知我們。
hand over|phr.|交接|I'll hand over my work before I leave.|我離開前會把工作交接好。
supervisor|n.|主管|I need to ask my supervisor first.|我需要先問我的主管。`,
ph:`I need to take a day off.|我需要請一天假。|I need to take a day off next Friday.
Is it OK if I...?|我可以……嗎？|Is it OK if I leave early today?
Can you cover for me?|你可以幫我代班嗎？|I have a doctor's appointment. Can you cover for me?
I'll make it up to you.|我會補償你的。|Thanks for covering my shift. I'll make it up to you.`,
g:{t:"請求許可：Is it OK if I...? / Would it be possible to...?", p:"Is it OK if I + 現在式?（口語）｜Would it be possible to + 原形動詞?（正式）｜Do you mind if I + 現在式?（客氣）", e:"向主管開口請假，直接說 I want... 太硬。用 Is it OK if I...? 比較自然，更正式可以說 Would it be possible to...? 注意 if I 後面用現在式，to 後面用原形動詞。",
x:`[Is it OK if I] take Friday off?|我星期五請假可以嗎？
[Would it be possible to] swap shifts this week?|這個星期有可能換班嗎？
[Do you mind if I] leave an hour early?|你介意我提早一小時走嗎？`,
q:`Is it OK if I ___ tomorrow off?|take|taking|to take|if I 後面用現在式 take。
Would it be possible ___ my shift?|to change|change|changing|possible 後面接 to + 原形動詞。
Do you mind ___ I work from home on Monday?|if|that|when|固定說法：Do you mind if I...?
A: Do you mind if I leave early? B: ___. Go ahead.|Not at all|Yes, I do|Yes, please|不介意要說 Not at all。
Would it ___ possible to take annual leave next week?|be|is|being|固定說法：Would it be possible to...?`},
sh:`Excuse me, do you have a minute?|不好意思，你現在有空嗎？
Is it OK if I take next Friday off? I have a family event.|我下星期五請假可以嗎？我家裡有事。
That should be fine. Who's going to cover your shift?|應該沒問題。誰會幫你代班？
My colleague said she can cover for me.|我同事說她可以幫我代班。
OK. Please send me a request by email.|好，請用電子郵件把申請寄給我。
Thank you. I'll hand over my work before I go.|謝謝。我走之前會把工作交接好。`,
sp:`你下星期一要去看醫生，需要請半天假。向主管開口，並說明工作怎麼安排。|Excuse me, is it OK if I take Monday morning off? I have a doctor's appointment. I'll finish my tasks on Friday, and my colleague can cover for me.
你想跟同事換班，因為星期六要參加朋友的婚禮。客氣地問他。|Hi, would it be possible to swap shifts with me this Saturday? I have a friend's wedding. I can cover your shift on Sunday. I'll make it up to you!`},

{id:64, goal:"能預約看牙和健康檢查、說明哪裡不舒服多久了，並聽懂醫生的指示。",
w:`dentist|n.|牙醫|I'm afraid of going to the dentist.|我很怕看牙醫。
toothache|n.|牙痛|I have a terrible toothache.|我牙痛得很厲害。
cavity|n.|蛀牙|The dentist found two cavities.|牙醫發現兩顆蛀牙。
filling|n.|補牙的填充物|I need a new filling.|我需要重新補牙。
gum|n.|牙齦|My gums bleed when I brush my teeth.|我刷牙的時候牙齦會流血。
floss|n./v.|牙線；用牙線|You should floss every night.|你應該每天晚上用牙線。
cleaning|n.|洗牙|I get a cleaning every six months.|我每六個月洗一次牙。
checkup|n.|健康檢查|I have a checkup once a year.|我一年做一次健康檢查。
blood test|n.|驗血|You need a blood test before breakfast.|你需要在早餐前驗血。
blood pressure|n.|血壓|Your blood pressure is a little high.|你的血壓有一點高。
result|n.|結果|The results will be ready on Friday.|結果星期五會出來。
numb|adj.|麻麻的；沒有感覺的|My mouth is still numb.|我的嘴巴還是麻麻的。`,
ph:`Will it hurt?|會痛嗎？|I've never had a filling before. Will it hurt?
Open wide, please.|請張大嘴巴。|Open wide, please. This won't hurt.
I'd like to get my teeth cleaned.|我想洗牙。|Hi, I'd like to get my teeth cleaned this week.
When will I get the results?|我什麼時候可以拿到結果？|When will I get the results of the blood test?`,
g:{t:"持續多久：have + 過去分詞 + for / since", p:"have / has + 過去分詞 + for + 一段時間（for three days）｜have / has + 過去分詞 + since + 開始的時間（since Monday）｜How long have you + 過去分詞?", e:"從過去一直持續到現在的狀況，用 have 或 has 加過去分詞。for 接「多久」（for a week），since 接「從什麼時候開始」（since last night）。問多久了，用 How long have you...?",
x:`[I've had] a toothache [for] three days.|我牙痛三天了。
It [has hurt] [since] last night.|從昨晚就開始痛了。
[How long have] you [had] this problem?|你這個問題多久了？`,
q:`I've had this pain ___ two weeks.|for|since|ago|two weeks 是一段時間，用 for。
She has been sick ___ Monday.|since|for|ago|Monday 是開始的時間，用 since。
How long ___ you had this toothache?|have|did|are|問持續多久：How long have you + 過去分詞？
He ___ had a checkup since last year.|hasn't|haven't|didn't|he 搭配 hasn't + 過去分詞。
I haven't seen a dentist ___ a long time.|for|since|at|a long time 是一段時間，用 for。`},
sh:`I have a terrible toothache.|我牙痛得很厲害。
How long have you had it?|痛多久了？
I've had it for three days. It hurts when I eat.|三天了，吃東西的時候會痛。
Open wide, please. I see a cavity. You need a filling.|請張大嘴巴。我看到一顆蛀牙，需要補牙。
Will it hurt?|會痛嗎？
No, your mouth will be numb. Don't eat for two hours.|不會，你的嘴巴會麻麻的。兩個小時內不要吃東西。`,
sp:`打電話到牙醫診所預約。說明你牙痛多久了，問最快什麼時候可以看。|Hi, I'd like to make an appointment. I've had a toothache since Monday, and it's getting worse. When is the earliest time I can come in?
你去做健康檢查。跟護理師說你的狀況：很久沒檢查了、最近常頭痛，並問結果什麼時候出來。|I haven't had a checkup for three years. I've had headaches for about a month. I'd like a blood test, too. When will I get the results?`},

{id:65, goal:"能跟房東談租約細節、說明搬家的安排，並請朋友或搬家公司幫忙。",
w:`lease|n.|租約|The lease is for one year.|租約是一年。
tenant|n.|房客|The last tenant moved out in May.|上一位房客五月搬走了。
contract|n.|合約|Please read the contract before you sign it.|簽名前請先看過合約。
move out|phr.|搬出去|I have to move out by the end of the month.|我月底前必須搬出去。
moving company|n.|搬家公司|We hired a moving company.|我們請了搬家公司。
heavy|adj.|重的|This box is really heavy.|這個箱子真的很重。
carry|v.|搬；提|Can you help me carry this upstairs?|你可以幫我把這個搬上樓嗎？
throw away|phr.|丟掉|Don't throw away that box. I still need it.|不要把那個箱子丟掉，我還要用。
truck|n.|貨車|The truck will be here at nine.|貨車九點會到。
renew|v.|續約；更新|I'd like to renew my lease.|我想續租。
furnished|adj.|附家具的|Is the apartment furnished?|這間公寓有附家具嗎？
stairs|n.|樓梯|There's no elevator, only stairs.|沒有電梯，只有樓梯。`,
ph:`When does the lease start?|租約什麼時候開始？|I like the apartment. When does the lease start?
Can you help me move?|你可以幫我搬家嗎？|I'm moving on Saturday. Can you help me move?
Be careful with that.|那個要小心。|Be careful with that box. It's heavy.
Where should I put this?|這個要放哪裡？|Where should I put this lamp?`,
g:{t:"請人做事：ask / want / help + 人 + to + 動詞", p:"ask + 人 + to + 原形動詞（請某人……）｜want + 人 + to + 原形動詞（要某人……）｜help + 人 + (to) + 原形動詞（幫某人……）", e:"要說「請某人做某事」，句型是 動詞 + 人 + to + 原形動詞。人要用受詞：ask him、want me、help us。help 後面的 to 可以省略：help me carry 和 help me to carry 都對。",
x:`The landlord [asked me to] sign the lease.|房東要我簽租約。
Do you [want me to] carry this box?|你要我搬這個箱子嗎？
Can you [help me move] the sofa?|你可以幫我搬沙發嗎？`,
q:`I asked my friend ___ me on Saturday.|to help|help|helping|ask + 人 + to + 原形動詞。
The landlord wants ___ to pay a deposit.|us|we|our|want 後面的人要用受詞 us。
Can you help me ___ these boxes upstairs?|carry|carrying|carried|help + 人 + 原形動詞。
Do you want ___ to call the moving company?|me|I|my|want 後面的人要用受詞 me。
She asked the movers ___ careful with the TV.|to be|be|being|ask + 人 + to + 原形動詞。`},
sh:`I'm moving out next Saturday. Can you help me move?|我下星期六要搬出去，你可以幫我搬家嗎？
Sure. Do you want me to bring my car?|當然。你要我開車去嗎？
No, thanks. I asked a moving company to bring a truck.|不用，謝謝。我請搬家公司開貨車來了。
Good idea. Is your new place furnished?|好主意。你的新家有附家具嗎？
Yes, but it's on the fourth floor, and there are only stairs.|有，但是在四樓，而且只有樓梯。
Wow. Those boxes look heavy. Be careful with your back!|哇，那些箱子看起來很重。小心你的背！`,
sp:`你看中一間公寓，打電話給房東。問租約多長、什麼時候可以搬進去、押金怎麼付。|Hi, I'm interested in the apartment. How long is the lease? When can I move in? And do you want me to pay the deposit before I sign the contract?
搬家當天，你請朋友幫忙：哪個箱子重、要搬去哪裡、什麼要小心。|Thanks for helping me move! Can you help me carry this box? It's heavy. Please put it in the bedroom. And be careful with that one. It's fragile.`},

{id:66, goal:"能在櫃台辦證件：問要帶什麼文件、怎麼填表、什麼時候可以拿，並聽懂規定。",
w:`document|n.|文件|Please bring all your documents.|請把所有的文件帶來。
apply for|phr.|申請|I'd like to apply for a new passport.|我想申請新護照。
fill out|phr.|填寫|Please fill out this form.|請填寫這張表格。
signature|n.|簽名（名詞）|We need your signature here.|這裡需要你的簽名。
copy|n.|影本|I need a copy of your ID.|我需要你的身分證影本。
original|n./adj.|正本；原本的|Please bring the original, not a copy.|請帶正本，不要帶影本。
required|adj.|規定要有的；必須的|A photo is required.|規定要附照片。
expire|v.|到期；過期|My passport expires next month.|我的護照下個月到期。
valid|adj.|有效的|Your visa is valid for ninety days.|你的簽證效期是九十天。
stamp|n./v.|印章；蓋章|You need a stamp on this page.|這一頁需要蓋章。
counter|n.|櫃台；窗口|Please go to counter five.|請到五號櫃台。
take a number|phr.|抽號碼牌|Please take a number and have a seat.|請抽號碼牌，然後坐著等。`,
ph:`What documents do I need?|我需要什麼文件？|I'd like to apply for a visa. What documents do I need?
Please fill out this form.|請填寫這張表格。|Please fill out this form and sign here.
Sign here, please.|請在這裡簽名。|Sign here, please, and write the date.
When can I pick it up?|我什麼時候可以來拿？|When can I pick it up? Next week?`,
g:{t:"規定：must / mustn't / don't have to", p:"must + 原形動詞（一定要）｜mustn't + 原形動詞（不可以）｜don't have to + 原形動詞（不必）", e:"must 是規定一定要做，mustn't 是禁止。最容易錯的是 don't have to：意思是「不必、不用」，不是「不可以」。You don't have to wait. 是你不用等，不是不准等。",
x:`You [must] bring your passport.|你一定要帶護照。
You [mustn't] sign before you read it.|看完之前不可以簽名。
You [don't have to] make an appointment.|你不必預約。`,
q:`You ___ bring the original. A copy is not OK.|must|mustn't|don't have to|一定要帶正本，用 must。
You ___ write in pencil. Use a black pen.|mustn't|must|don't have to|不可以用鉛筆寫，用 mustn't。
It's free. You ___ pay anything.|don't have to|mustn't|must|免費，所以「不必」付錢：don't have to。
She ___ renew her passport. It expires next month.|must|mustn't|doesn't have to|護照快到期了，一定要換：must。
You don't ___ to come in person. You can apply online.|have|must|be|固定說法：don't have to + 原形動詞。`},
sh:`Hi, I'd like to apply for a new ID card. What documents do I need?|你好，我想申請新的身分證，需要什麼文件？
You must bring your old card and two photos.|你一定要帶舊的證件和兩張照片。
Do I have to make an appointment?|我需要預約嗎？
No, you don't have to. Just take a number and wait.|不用，不必預約。抽號碼牌等就可以了。
OK. And when can I pick up the new card?|好。那新的證件什麼時候可以拿？
In about a week. Please fill out this form and sign here.|大概一個星期。請填寫這張表格，並在這裡簽名。`,
sp:`你要辦一張新的證件。到櫃台問需要帶什麼、要不要帶正本、多久可以拿到。|Hi, I'd like to apply for a new card. What documents do I need? Do I have to bring the originals? And when can I pick it up?
外國朋友要在台灣辦手機門號。告訴他一定要帶什麼、哪些不用帶。|You must bring your passport and one more ID. You don't have to bring cash, because you can pay by card. And you mustn't forget to sign the contract!`},

{id:67, goal:"能把壞掉的東西送修：說明哪裡故障、問保固和費用，並問什麼時候修好。",
w:`warranty|n.|保固|It comes with a two-year warranty.|它有兩年保固。
repair|v./n.|維修；修理|How long will the repair take?|維修需要多久？
covered|adj.|在保固範圍內的|Is the screen covered?|螢幕在保固範圍內嗎？
cracked|adj.|裂開的|My phone screen is cracked.|我的手機螢幕裂了。
leak|v./n.|漏水|The washing machine is leaking.|洗衣機在漏水。
part|n.|零件|We need to order a new part.|我們需要訂一個新零件。
repair estimate|n.|維修估價|Can I get a repair estimate first?|我可以先拿到維修估價嗎？
technician|n.|維修人員|A technician will call you tomorrow.|維修人員明天會打電話給你。
serial number|n.|序號|The serial number is on the back.|序號在背面。
proof of purchase|n.|購買證明|Do you have proof of purchase?|你有購買證明嗎？
overheat|v.|過熱|My laptop overheats after ten minutes.|我的筆電用十分鐘就過熱。
turn on|phr.|打開（電源）|I can't turn on the TV.|我沒辦法打開電視。`,
ph:`It's still under warranty.|還在保固期內。|I bought it in March, so it's still under warranty.
It won't turn on.|它開不了機。|I charged it all night, but it won't turn on.
How much will it cost to fix?|修理要多少錢？|The screen is cracked. How much will it cost to fix?
When will it be ready?|什麼時候可以修好？|When will it be ready? I need it for work.`,
g:{t:"已經、還沒、還是：already / yet / still", p:"have already + 過去分詞（已經……了）｜haven't + 過去分詞 + yet（還沒……）｜still + 動詞（還是、仍然）｜still haven't + 過去分詞（到現在還沒）", e:"already 放在 have 和過去分詞中間，表示「已經」。yet 放在否定句的最後，表示「還沒」。still 表示狀況沒變：It's still broken. 是「還是壞的」。",
x:`I've [already] tried restarting it.|我已經試過重新開機了。
The part hasn't arrived [yet].|零件還沒到。
It's [still] making a strange noise.|它還是會發出奇怪的聲音。`,
q:`I've ___ sent you the receipt. Please check your email.|already|yet|still|「已經寄了」用 already，放在 have 後面。
The part ___ hasn't arrived. It's been two weeks!|still|yet|already|「到現在還沒到」：still 放在 hasn't 前面。
I haven't picked up my laptop ___. Is the shop open on Sunday?|yet|already|still|否定句最後用 yet：還沒。
We fixed it last week, but it's ___ leaking.|still|yet|already|狀況沒變，「還是在漏」用 still。
A: Should I restart it? B: I've ___ tried that. It didn't work.|already|yet|still|「已經試過了」用 already。`},
sh:`Hi, my laptop won't turn on. It's still under warranty.|你好，我的筆電開不了機，還在保固期內。
Do you have the receipt or proof of purchase?|你有收據或購買證明嗎？
Yes, here it is. I've already tried charging it.|有，在這裡。我已經試過充電了。
OK. Our technician will take a look. Is the screen cracked?|好，我們的維修人員會看一下。螢幕有裂嗎？
No, it isn't. When will it be ready?|沒有。什麼時候可以修好？
We haven't checked it yet, but I'll call you tomorrow.|我們還沒檢查，不過我明天會打電話給你。`,
sp:`你的手機螢幕裂了。到維修店說明狀況，問保固有沒有包含、修理要多少錢、要多久。|Hi, my phone screen is cracked. I dropped it yesterday. Is it covered by the warranty? If not, how much will it cost to fix? And when will it be ready?
你送修的筆電已經過了兩個星期還沒好。打電話去問進度。|Hi, I brought my laptop in two weeks ago, but I haven't heard from you yet. Has the part arrived? I've already waited a long time, and I still need it for work.`},

{id:68, goal:"能談自己的飲食習慣、說哪些吃太多或太少，並在點餐時提出健康的要求。",
w:`healthy|adj.|健康的|I'm trying to eat healthy food.|我在試著吃健康的食物。
diet|n.|飲食；節食|A good diet is important.|良好的飲食很重要。
balanced|adj.|均衡的|Try to eat a balanced meal.|盡量吃得均衡。
protein|n.|蛋白質|Eggs have a lot of protein.|蛋含有很多蛋白質。
vitamin|n.|維他命|Oranges are full of vitamin C.|柳橙含有豐富的維他命 C。
calorie|n.|熱量；卡路里|This cake has too many calories.|這塊蛋糕的熱量太高了。
junk food|n.|垃圾食物|I eat too much junk food.|我吃太多垃圾食物了。
oily|adj.|油膩的|This dish is too oily for me.|這道菜對我來說太油了。
low-fat|adj.|低脂的|I'd like low-fat milk, please.|我要低脂牛奶，謝謝。
sugar-free|adj.|無糖的|Do you have sugar-free drinks?|你們有無糖飲料嗎？
cut down on|phr.|減少（吃、喝）|I'm trying to cut down on coffee.|我在試著少喝咖啡。
skip|v.|跳過；不吃|Don't skip breakfast.|不要不吃早餐。`,
ph:`I'm trying to eat healthy.|我在試著吃健康一點。|No dessert for me. I'm trying to eat healthy.
I'm on a diet.|我在節食。|No fries, thanks. I'm on a diet.
Can I get the dressing on the side?|醬可以另外放嗎？|I'll have the salad. Can I get the dressing on the side?
Less sugar, please.|少糖，謝謝。|One iced tea. Less sugar, please.`,
g:{t:"太多和不夠：too much / too many / not enough", p:"too much + 不可數名詞（too much sugar）｜too many + 可數複數名詞（too many snacks）｜not enough + 名詞（not enough vegetables）", e:"吃太多用 too much 或 too many：數不出來的（sugar、salt、oil）用 too much，數得出來的（snacks、eggs）用 too many。吃得不夠用 not enough，可數和不可數都能接。",
x:`I eat [too much] sugar.|我吃太多糖了。
He eats [too many] snacks at night.|他晚上吃太多零食了。
You're [not] eating [enough] vegetables.|你蔬菜吃得不夠。`,
q:`There's too ___ salt in this soup.|much|many|enough|salt 不可數，用 too much。
I ate too ___ cookies last night.|many|much|enough|cookies 可數，用 too many。
You don't drink ___ water. Try eight glasses a day.|enough|too much|too many|喝得不夠，用 not ... enough。
She drinks too ___ coffee. Five cups a day!|much|many|enough|coffee 不可數，用 too much。
There are too ___ calories in this cake.|many|much|enough|calories 可數，用 too many。`},
sh:`I'm trying to eat healthy, but it's hard.|我在試著吃健康一點，但是好難。
What do you usually eat?|你平常都吃什麼？
Too much junk food, and not enough vegetables.|太多垃圾食物，蔬菜又吃得不夠。
You should cut down on sugar, too.|你也應該少吃糖。
I know. I drink too many sweet drinks.|我知道，我喝太多含糖飲料了。
Start small. Don't skip breakfast, and eat more protein.|從小地方開始。不要不吃早餐，多吃一點蛋白質。`,
sp:`醫生問你的飲食習慣。說你常吃什麼、哪些吃太多、哪些吃得不夠。|I usually skip breakfast, and I eat too much junk food. I drink too many sweet drinks, and I don't eat enough vegetables. I want to have a more balanced diet.
你在餐廳點餐，想吃得健康一點。向服務生提出三個要求。|I'll have the grilled chicken salad, please. Can I get the dressing on the side? And less oil, please. Do you have any sugar-free drinks?`},

{id:69, goal:"能談自己的運動習慣和目標，並在健身房詢問費用、教練和課程。",
w:`gym|n.|健身房|I go to the gym after work.|我下班後去健身房。
work out|phr.|健身；鍛鍊|I work out three times a week.|我一個星期健身三次。
exercise|n./v.|運動|You should exercise more.|你應該多運動。
trainer|n.|教練|My trainer is really strict.|我的教練真的很嚴格。
treadmill|n.|跑步機|I run on the treadmill for thirty minutes.|我在跑步機上跑三十分鐘。
lift weights|phr.|做重量訓練|He lifts weights every morning.|他每天早上做重量訓練。
stretch|v.|伸展|Always stretch before you run.|跑步前一定要伸展。
warm up|phr.|熱身|Let's warm up for five minutes.|我們熱身五分鐘吧。
muscle|n.|肌肉|My muscles hurt after the class.|上完課我的肌肉好痠痛。
lose weight|phr.|減重|I want to lose weight before summer.|我想在夏天之前減重。
in shape|phr.|體能好；身材好|She swims to stay in shape.|她游泳來保持體能。
sweat|v./n.|流汗|I sweat a lot when I run.|我跑步的時候流很多汗。`,
ph:`How often do you work out?|你多久健身一次？|You look great. How often do you work out?
I'm trying to get in shape.|我想把體能練好。|I joined a gym. I'm trying to get in shape.
Can I try a free class?|我可以試上一堂免費的課嗎？|I'm new here. Can I try a free class?
No pain, no gain.|沒有付出就沒有收穫。|My legs hurt, but no pain, no gain.`,
g:{t:"說目的：to + 原形動詞（為了……）", p:"動作 + to + 原形動詞（為了……）｜Why...? → To + 原形動詞.｜in order to + 原形動詞（比較正式）", e:"說「為了什麼」，直接用 to + 原形動詞：I go to the gym to lose weight. 不可以說 for lose 或 for to lose。回答 Why 的問題，也可以直接用 To... 開頭。",
x:`I go to the gym [to lose] weight.|我去健身房是為了減重。
She stretches [to warm up] before running.|她跑步前會伸展來熱身。
Why do you get up so early? [To exercise.]|你為什麼這麼早起？為了運動。`,
q:`I joined a gym ___ in shape.|to get|for get|getting|說目的用 to + 原形動詞。
He lifts weights ___ muscle.|to build|for build|builds|說目的用 to + 原形動詞。
A: Why are you running every day? B: ___ for a race.|To train|For train|Train|回答目的，用 To + 原形動詞開頭。
I drink a lot of water ___ healthy.|to stay|stay|for stay|說目的用 to + 原形動詞。
She hired a trainer ___ her lose weight.|to help|helping|for help|說目的用 to + 原形動詞。`},
sh:`How often do you work out?|你多久健身一次？
Three times a week. I go to the gym to stay in shape.|一個星期三次。我去健身房保持體能。
What do you usually do there?|你在那裡通常做什麼？
I warm up on the treadmill, and then I lift weights.|我先在跑步機上熱身，然後做重量訓練。
I want to lose weight. Should I get a trainer?|我想減重，我應該請教練嗎？
Good idea. And don't forget to stretch after you exercise.|好主意。運動完也別忘了伸展。`,
sp:`朋友問你的運動習慣。說你多久運動一次、做什麼、為了什麼。|I work out three times a week. I usually run in the park, and sometimes I lift weights. I exercise to stay in shape and to feel less stressed.
你到健身房詢問入會。問月費、有沒有教練、可不可以先試上一堂課。|Hi, I'd like to join the gym to lose weight. How much is it per month? Do you have trainers? And can I try a free class first?`},

{id:70, goal:"檢核 61–69 課：說未來的計畫、上班的一天、請假、看牙醫、搬家、辦證件、送修、健康飲食和運動，把生活裡的任務一件一件辦好。",
w:`to-do list|n.|待辦清單|I write a to-do list every morning.|我每天早上寫待辦清單。
priority|n.|優先要做的事|My health is my top priority.|健康是我最優先的事。
organized|adj.|有條理的|She's very organized.|她非常有條理。
on track|phr.|進度正常|The project is on track.|這個專案進度正常。
get things done|phr.|把事情做完|I get more things done in the morning.|我早上能做完比較多事情。
sort out|phr.|處理好；解決|I need to sort out my visa this week.|我這個星期要把簽證處理好。
habit|n.|習慣|Reading before bed is a good habit.|睡前閱讀是個好習慣。
put off|phr.|拖延|Don't put off your checkup.|不要把健康檢查一拖再拖。
stress|n.|壓力|I'm under a lot of stress at work.|我工作壓力很大。
manage|v.|管理；設法做到|How do you manage your time?|你怎麼管理你的時間？
efficient|adj.|有效率的|This is a more efficient way.|這是比較有效率的方法。
waste|v./n.|浪費|Don't waste your time.|不要浪費你的時間。`,
ph:`I've got a lot to do.|我有很多事要做。|Sorry, I can't go out tonight. I've got a lot to do.
One thing at a time.|一次做一件事。|Don't panic. One thing at a time.
I'll get it done by Friday.|我星期五前會做完。|Don't worry. I'll get it done by Friday.
That's one less thing to worry about.|少一件要擔心的事了。|I paid the rent. That's one less thing to worry about.`,
g:{t:"情態動詞總整理：can / should / must / might / don't have to", p:"can（可以、能）｜should（應該）｜must（一定要）｜might（可能）｜don't have to（不必）", e:"這幾個字後面都接原形動詞，主詞是 he、she 也不加 s。差別在語氣：should 是建議，must 是規定，might 是不確定，don't have to 是不必。",
x:`You [should] make a to-do list.|你應該列一張待辦清單。
I [must] renew my passport this month.|我這個月一定要換護照。
It's Saturday. You [don't have to] get up early.|今天星期六，你不必早起。`,
q:`Your tooth hurts? You ___ see a dentist.|should|might|don't have to|給建議用 should。
I'm not sure, but I ___ be late tomorrow.|might|must|should|不確定，用 might。
This form is required. You ___ sign it.|must|might|don't have to|規定一定要，用 must。
The gym is free for members. You ___ pay.|don't have to|must|should|免費，所以不必付錢。
She ___ speak three languages.|can|cans|can to|can 不加 s，後面也不加 to。`},
sh:`You look stressed. What's wrong?|你看起來壓力很大，怎麼了？
I've got a lot to do, and I keep putting things off.|我有很多事要做，而且我一直拖延。
You should make a to-do list. One thing at a time.|你應該列一張待辦清單，一次做一件事。
You're right. I must renew my passport this week.|你說得對。我這個星期一定要換護照。
You don't have to do everything today.|你不必今天把所有的事都做完。
True. I'll get the most important things done first.|也對，我先把最重要的事做完。`,
sp:`你這個星期有很多事要辦。說出三件，並說哪一件最優先。|I've got a lot to do this week. I must renew my passport, I should see the dentist, and I have to finish a report. The passport is my top priority.
朋友總是拖延，事情越積越多。給他三個建議。|You should make a to-do list every morning. You don't have to do everything in one day. Start with the most important task, and don't put it off.`,
test:[61,62,63,64,65,66,67,68,69]},

{id:71, goal:"能在朋友有煩惱時聽他說、給出建議，並用不同的語氣說「我覺得你可以……」。",
w:`advice|n.|建議；忠告|Can you give me some advice?|你可以給我一些建議嗎？
worry|v./n.|擔心|Don't worry. It'll be fine.|別擔心，會沒事的。
upset|adj.|難過的；不高興的|She was upset about the news.|她聽到那個消息很難過。
situation|n.|狀況；處境|It's a difficult situation.|這是一個很為難的狀況。
honest|adj.|誠實的|Please be honest with me.|請對我說實話。
solution|n.|解決辦法|There must be a solution.|一定有解決的辦法。
option|n.|選項|You have two options.|你有兩個選項。
instead|adv.|改成；作為替代|Let's take the train instead.|我們改搭火車吧。
give up|phr.|放棄|Don't give up. Try again.|不要放棄，再試一次。
trust|v./n.|信任|I trust my best friend.|我信任我最好的朋友。
regret|v./n.|後悔|You won't regret it.|你不會後悔的。
make sense|phr.|有道理|That doesn't make sense.|那沒有道理。`,
ph:`Can I ask your advice?|我可以請教你的意見嗎？|I have a problem. Can I ask your advice?
If I were you, I'd...|如果我是你，我會……|If I were you, I'd talk to her.
What would you do?|換作是你，你會怎麼做？|I can't decide. What would you do?
That makes sense.|有道理。|Wait a few days? That makes sense.`,
g:{t:"給建議的三種語氣：You could... / Why don't you...? / If I were you, I'd...", p:"You could + 原形動詞（溫和）｜Why don't you + 原形動詞?（提議）｜If I were you, I'd + 原形動詞（明確）", e:"建議不一定要用 should。You could... 最溫和，只是提供一個選項；Why don't you...? 是提議；If I were you, I'd... 最明確。注意是 If I were you，不是 If I was you；I'd 是 I would。",
x:`[You could] talk to your manager.|你可以跟主管談談。
[Why don't you] take a few days off?|你何不休幾天假？
[If I were you, I'd] tell her the truth.|如果我是你，我會跟她說實話。`,
q:`If I ___ you, I'd look for a new job.|were|am|be|固定說法：If I were you。
Why don't you ___ him directly?|ask|asking|to ask|Why don't you 後面接原形動詞。
If I were you, I ___ apologize first.|would|will|am|If I were you 後面用 I would（I'd）。
You ___ try calling her. It's just an idea.|could|must|are|溫和的建議用 could。
If I were you, I'd ___ a few days before deciding.|wait|waiting|waited|I'd 後面接原形動詞。`},
sh:`You look upset. What's wrong?|你看起來不太開心，怎麼了？
I had a fight with my best friend. Can I ask your advice?|我跟最好的朋友吵架了，可以請教你的意見嗎？
Of course. Have you tried talking to her?|當然。你試過跟她談談嗎？
Not yet. I'm worried she's still angry.|還沒，我擔心她還在生氣。
If I were you, I'd send her a message first.|如果我是你，我會先傳訊息給她。
That makes sense. Thanks for the advice.|有道理，謝謝你的建議。`,
sp:`朋友說他工作壓力很大，想辭職。聽完之後給他兩個建議。|That sounds really hard. Why don't you talk to your manager first? You could also take a few days off. If I were you, I wouldn't give up so quickly.
你自己有個煩惱：不知道要不要搬到別的城市工作。跟朋友說明狀況，請他給意見。|Can I ask your advice? I got a job offer in another city. The salary is better, but I'd miss my family. I'm worried I'll regret it. What would you do?`},

{id:72, goal:"能描述朋友的個性、你們怎麼認識的、為什麼合得來，並聊人際關係裡的大小事。",
w:`close friend|n.|好朋友；密友|She's one of my close friends.|她是我的好朋友之一。
personality|n.|個性|He has a great personality.|他的個性很好。
reliable|adj.|可靠的|She's the most reliable person I know.|她是我認識最可靠的人。
generous|adj.|大方的|He's generous with his time.|他很願意花時間幫別人。
easygoing|adj.|隨和的|My roommate is very easygoing.|我的室友非常隨和。
talkative|adj.|愛說話的|My sister is really talkative.|我妹妹真的很愛說話。
selfish|adj.|自私的|Don't be so selfish.|不要這麼自私。
have in common|phr.|有共同點|What do you two have in common?|你們兩個有什麼共同點？
hang out|phr.|一起出去玩|We hang out every weekend.|我們每個週末都一起出去玩。
argue|v.|爭吵|We sometimes argue about money.|我們有時候會為了錢爭吵。
make up|phr.|和好|Let's make up. I hate fighting with you.|我們和好吧，我不喜歡跟你吵架。
support|v./n.|支持|My friends always support me.|我的朋友總是支持我。`,
ph:`How did you two meet?|你們兩個是怎麼認識的？|You're so close. How did you two meet?
We have a lot in common.|我們有很多共同點。|We both love hiking. We have a lot in common.
She's always there for me.|她總是在我身邊支持我。|When I'm sad, she's always there for me.
We don't talk much anymore.|我們現在不太聯絡了。|We were close in school, but we don't talk much anymore.`,
g:{t:"說「……的人」：who / that", p:"a friend who + 動詞（……的朋友）｜someone who + 動詞（……的人）｜the person that + 主詞 + 動詞（我……的那個人）", e:"要說「什麼樣的人」，在人的後面加 who 再接說明：a friend who listens 是「會聽我說話的朋友」。who 後面的動詞跟著前面的人變化：a friend who lives...、friends who live...。",
x:`She's a friend [who always listens].|她是一個總是願意聽我說話的朋友。
I like people [who are] easygoing.|我喜歡隨和的人。
He's the person [that I trust] the most.|他是我最信任的人。`,
q:`I have a friend ___ lives in Canada.|who|which|where|說明「人」用 who。
She's someone who ___ everyone feel welcome.|makes|make|making|someone 是單數，動詞加 s。
I like friends who ___ honest with me.|are|is|be|friends 是複數，用 are。
He's the kind of person ___ never gives up.|who|what|he|說明「人」用 who，不可以再加 he。
A reliable friend is someone ___ you can trust.|that|what|where|「你可以信任的人」用 that（或 who）。`},
sh:`How did you two meet?|你們兩個是怎麼認識的？
We met in college. She's the friend who helped me the most.|我們是大學認識的。她是幫我最多的朋友。
What's her personality like?|她的個性怎麼樣？
She's easygoing and reliable. We have a lot in common.|她很隨和又可靠，我們有很多共同點。
Do you ever argue?|你們會吵架嗎？
Sometimes, but we always make up. She's always there for me.|有時候會，但是我們都會和好。她總是在我身邊支持我。`,
sp:`介紹你最好的朋友：怎麼認識的、他的個性、為什麼你們合得來。|My best friend is someone who always makes me laugh. We met in high school. He's generous and easygoing. We have a lot in common, so we hang out every weekend.
你理想的朋友是什麼樣的人？用 who 說出三個特點。|I like friends who are honest and reliable. I want a friend who listens to me and who supports me when I'm sad. I don't like people who are selfish.`},

{id:73, goal:"能向外國朋友介紹台灣的美食、景點和習俗，並回答他們最常問的問題。",
w:`temple|n.|廟宇|There's a famous temple near my house.|我家附近有一間有名的廟。
hot spring|n.|溫泉|Let's go to a hot spring this winter.|今年冬天我們去泡溫泉吧。
population|n.|人口|What's the population of Taiwan?|台灣的人口有多少？
convenience store|n.|便利商店|There's a convenience store on every corner.|每個轉角都有便利商店。
bubble tea|n.|珍珠奶茶|Bubble tea comes from Taiwan.|珍珠奶茶來自台灣。
scooter|n.|機車|Most people here ride scooters.|這裡大部分的人都騎機車。
high-speed rail|n.|高鐵|The high-speed rail is fast and clean.|高鐵又快又乾淨。
be known for|phr.|以……聞名|Taiwan is known for its night markets.|台灣以夜市聞名。
be made of|phr.|用……做的|This table is made of wood.|這張桌子是木頭做的。
worship|v.|祭拜；拜拜|People come here to worship.|人們來這裡拜拜。
coast|n.|海岸|The east coast is beautiful.|東海岸很美。
earthquake|n.|地震|We sometimes have earthquakes.|我們這裡有時候會有地震。`,
ph:`You have to try...|你一定要試試……|You have to try the beef noodles.
It's a must.|一定要去（吃）。|Go to a night market. It's a must.
What's it like?|那裡是什麼樣子？|I've never been to the east coast. What's it like?
It's about two hours from here.|從這裡過去大概兩個小時。|It's about two hours from here by train.`,
g:{t:"被動式入門：is called / is made of / was built", p:"is / are + 過去分詞（is called、is made of、is known for）｜was / were + 過去分詞（was built、was invented）｜by + 做的人（可以省略）", e:"介紹東西時，重點常常是「東西」而不是「誰做的」，這時候用被動式：be 動詞 + 過去分詞。現在的事用 is / are，過去的事用 was / were。說材質用 made of（made of wood），說食物放了什麼常用 made with（made with milk tea）。",
x:`This drink [is called] bubble tea.|這種飲料叫做珍珠奶茶。
It [is made with] milk tea and tapioca balls.|它是用奶茶和粉圓做的。
This temple [was built] three hundred years ago.|這座廟是三百年前建的。`,
q:`Taiwan ___ known for its night markets.|is|are|be|Taiwan 是單數，用 is known for。
This temple was ___ over two hundred years ago.|built|build|building|被動式：was + 過去分詞 built。
These lanterns ___ made of paper.|are|is|was|lanterns 是複數，用 are made of。
What is this dish ___?|called|call|calling|「叫做什麼」：What is it called?
The high-speed rail ___ opened about twenty years ago.|was|is|were|過去的事、單數，用 was + 過去分詞。`},
sh:`What is Taiwan known for?|台灣以什麼聞名？
It's known for its food, its mountains, and its friendly people.|以美食、高山和友善的人聞名。
What's this drink called?|這種飲料叫什麼？
It's called bubble tea. It's made with milk tea and tapioca balls.|叫做珍珠奶茶，是用奶茶和粉圓做的。
And this temple looks very old.|還有這座廟看起來很古老。
It was built about three hundred years ago. People still worship here.|大約是三百年前建的，現在還是有人來這裡拜拜。`,
sp:`外國朋友第一次來台灣，問你台灣有什麼特別的。介紹三樣東西。|Taiwan is known for its night markets and its convenience stores. You have to try bubble tea. It was invented here! And the hot springs are a must in winter.
帶外國朋友參觀一座廟。說明它的歷史、人們來這裡做什麼。|This temple was built about two hundred years ago. It's made of wood and stone. People come here to worship and to pray for good luck. It's one of the oldest temples in the city.`},

{id:74, goal:"能訂機票、比較不同的班次和價錢，並跟旅伴討論行程怎麼排。",
w:`layover|n.|轉機停留|There's a three-hour layover in Hong Kong.|在香港要轉機停留三個小時。
nonstop|adj.|直飛的|Is there a nonstop flight to London?|有直飛倫敦的班機嗎？
economy class|n.|經濟艙|We always fly economy class.|我們都搭經濟艙。
baggage allowance|n.|行李限額|What's the baggage allowance?|行李限額是多少？
red-eye flight|n.|紅眼班機|I took a red-eye flight to save money.|我為了省錢搭紅眼班機。
travel agency|n.|旅行社|I booked the trip through a travel agency.|我透過旅行社訂了這趟行程。
confirmation number|n.|訂位代號|Please write down your confirmation number.|請記下你的訂位代號。
flexible|adj.|有彈性的|My dates are flexible.|我的日期可以彈性調整。
low season|n.|淡季|Tickets are cheaper in low season.|淡季的機票比較便宜。
route|n.|路線|This is the fastest route.|這是最快的路線。
day trip|n.|一日遊|Let's take a day trip to the coast.|我們去海邊一日遊吧。
accommodation|n.|住宿|Have you booked your accommodation?|你訂好住宿了嗎？`,
ph:`I'd like to book a flight to...|我想訂一張到……的機票。|I'd like to book a flight to Tokyo.
Is there a layover?|需要轉機嗎？|It's so cheap. Is there a layover?
What's the cheapest option?|最便宜的選擇是哪一個？|We're on a budget. What's the cheapest option?
Let's plan the trip together.|我們一起來排行程吧。|Are you free tonight? Let's plan the trip together.`,
g:{t:"比較想要：I'd rather / I'd prefer to", p:"I'd rather + 原形動詞（我寧願）｜I'd rather not + 原形動詞（我不太想）｜I'd prefer to + 原形動詞（我比較想）｜I'd rather A than B（寧願 A 也不要 B）", e:"討論行程時要說「我比較想……」，用 I'd rather 加原形動詞，不加 to。I'd prefer 後面則要加 to。兩個選項比較時用 than：I'd rather take the train than fly.",
x:`[I'd rather] take a nonstop flight.|我寧願搭直飛的班機。
[I'd rather not] leave at five in the morning.|我不太想早上五點出發。
[I'd prefer to] stay near the station.|我比較想住在車站附近。`,
q:`I'd rather ___ in the morning.|leave|to leave|leaving|I'd rather 後面接原形動詞，不加 to。
I'd prefer ___ a window seat.|to have|have|having|I'd prefer 後面接 to + 原形動詞。
I'd rather take the train ___ fly.|than|to|then|兩個選項比較用 than。
I'd rather ___ take a red-eye flight. I can't sleep on planes.|not|don't|no|否定是 I'd rather not + 原形動詞。
She'd ___ spend more money and have a shorter layover.|rather|prefer|want|後面是原形動詞 spend，所以用 rather。`},
sh:`I'd like to book a flight to Tokyo for next month.|我想訂下個月到東京的機票。
Would you like a nonstop flight or one with a layover?|你要直飛的，還是要轉機的？
I'd rather fly nonstop. What's the cheapest option?|我寧願搭直飛的。最便宜的選擇是哪一個？
There's a red-eye flight for two hundred dollars.|有一班紅眼班機，兩百美元。
Hmm. I'd prefer to leave in the morning. My dates are flexible.|嗯，我比較想早上出發，我的日期可以調整。
OK, I found a morning flight. Here's your confirmation number.|好，我找到一班早上的班機。這是你的訂位代號。`,
sp:`打電話給旅行社訂機票。說目的地、時間、想要直飛還是轉機，並問行李限額。|Hi, I'd like to book a round-trip flight to Seoul in May. I'd rather fly nonstop, and I'd prefer to leave in the morning. What's the baggage allowance for economy class?
你和朋友在排行程，意見不同：他想一天跑很多景點，你想輕鬆一點。說出你的想法。|I'd rather not visit five places in one day. I'd prefer to stay in one area and relax. Why don't we take a day trip on Saturday and keep Sunday flexible?`},

{id:75, goal:"能聊自己怎麼用社群媒體：發文、留言、追蹤，並說出以前和現在使用習慣的不同。",
w:`post|v./n.|發文；貼文|I posted a photo of my lunch.|我發了一張午餐的照片。
comment|n./v.|留言|Thanks for your nice comment.|謝謝你的暖心留言。
upload|v.|上傳|I'll upload the video tonight.|我今晚會上傳影片。
profile|n.|個人檔案|I changed my profile photo.|我換了大頭貼。
go viral|phr.|爆紅|I hope this video will go viral.|我希望這支影片會爆紅。
tag|v./n.|標記|Don't tag me in that photo!|不要在那張照片標記我！
scroll|v.|滑（手機）|I scroll through my phone before bed.|我睡前會滑手機。
notification|n.|通知|I turned off all my notifications.|我把所有的通知都關掉了。
addicted|adj.|上癮的|I'm addicted to short videos.|我看短影片看上癮了。
privacy|n.|隱私|I care about my privacy online.|我很在意自己在網路上的隱私。
influencer|n.|網紅|She's a famous travel influencer.|她是有名的旅遊網紅。
delete|v.|刪除|I deleted the app from my phone.|我把那個 App 從手機刪掉了。`,
ph:`Did you see my post?|你有看到我的貼文嗎？|I'm in Japan! Did you see my post?
I'll tag you.|我會標記你。|Nice photo! I'll tag you.
I'm taking a break from social media.|我暫時不用社群媒體了。|I deleted the app. I'm taking a break from social media.
It went viral.|它爆紅了。|My cat video got a million views. It went viral.`,
g:{t:"以前常常：used to + 原形動詞", p:"used to + 原形動詞（以前常常，現在不了）｜didn't use to + 原形動詞（以前不……）｜Did you use to + 原形動詞?", e:"used to 說的是「以前的習慣，現在已經不一樣了」，後面接原形動詞。否定句和問句因為有 did，要變回 use：I didn't use to...、Did you use to...?",
x:`I [used to] post every day.|我以前每天發文。
She [didn't use to] care about followers.|她以前不在意追蹤人數。
[Did] you [use to] play this game?|你以前常玩這個遊戲嗎？`,
q:`I ___ to check my phone every five minutes.|used|use|using|以前的習慣用 used to。
I didn't ___ to like taking selfies.|use|used|using|有 didn't，要變回 use to。
She used to ___ three hours a day on her phone.|spend|spent|spending|used to 後面接原形動詞。
___ you use to have a blog?|Did|Do|Were|問以前的習慣：Did you use to...?
We used to ___ letters. Now we just text.|write|wrote|writing|used to 後面接原形動詞。`},
sh:`Did you see my post last night?|你有看到我昨晚的貼文嗎？
No, I'm taking a break from social media.|沒有，我暫時不用社群媒體了。
Really? You used to post every day!|真的嗎？你以前每天都發文耶！
I know. I used to scroll for hours. I was addicted.|我知道。我以前一滑就是好幾個小時，我上癮了。
So you turned off your notifications?|所以你把通知關掉了？
Yes, and I feel great. But tag me in the photos anyway!|對，而且我覺得很棒。不過照片還是要標記我喔！`,
sp:`說說你用社群媒體的習慣：以前怎麼用、現在怎麼用、有什麼改變。|I used to post photos every day, and I used to check my notifications all the time. Now I only scroll for a few minutes at night. I care more about my privacy now.
朋友每天滑手機五個小時，覺得很累。給他建議，並分享你自己的做法。|If I were you, I'd turn off the notifications. I used to be addicted, too. Why don't you delete one app for a week? You could read a book instead.`},

{id:76, goal:"能說明電腦或 App 出了什麼問題、請別人教你怎麼操作，並一步一步教別人使用。",
w:`app|n.|應用程式|I use this app to order food.|我用這個 App 訂餐。
file|n.|檔案|I can't open this file.|我打不開這個檔案。
folder|n.|資料夾|Put the photos in a new folder.|把照片放進新的資料夾。
browser|n.|瀏覽器|Try a different browser.|換一個瀏覽器試試看。
click|v.|點擊|Click here to download the form.|點這裡下載表格。
link|n.|連結|Can you send me the link?|你可以把連結傳給我嗎？
attachment|n.|附件|I can't open the attachment.|我打不開附件。
back up|phr.|備份|Back up your photos every month.|每個月把照片備份一次。
crash|v.|當機|My computer crashed again.|我的電腦又當機了。
error message|n.|錯誤訊息|I keep getting an error message.|我一直收到錯誤訊息。
storage|n.|儲存空間|My phone has no storage left.|我的手機沒有儲存空間了。
search|v./n.|搜尋|Search for the name of the restaurant.|搜尋那家餐廳的名字。`,
ph:`It's not working.|它不能用了。|I opened the app, but it's not working.
Can you show me how?|你可以教我怎麼做嗎？|I've never used this app. Can you show me how?
Have you tried turning it off and on again?|你試過關掉再重開嗎？|It's frozen? Have you tried turning it off and on again?
It keeps crashing.|它一直當機。|I updated the app, but it keeps crashing.`,
g:{t:"let 和 make：It won't let me... / It makes...", p:"let + 人 + 原形動詞（讓、允許）｜won't let me + 原形動詞（不讓我……）｜make + 人、物 + 原形動詞（使……）", e:"let 是「允許」，make 是「使得」。兩個後面都先接人或東西，再接原形動詞，不加 to。App 不讓你做某件事，最道地的說法是 It won't let me...。",
x:`It won't [let me log in].|它不讓我登入。
[Let me show] you how to save the file.|我來教你怎麼存檔。
This app [makes my phone run] slowly.|這個 App 讓我的手機變慢。`,
q:`The website won't let me ___ my password.|change|to change|changing|let + 人 + 原形動詞，不加 to。
Too many apps make my phone ___ slowly.|run|runs|to run|make + 物 + 原形動詞。
___ me help you with that file.|Let|Make|Lets|「我來幫你」是 Let me + 原形動詞。
This update makes the battery ___ faster.|die|dies|to die|make + 物 + 原形動詞。
It won't let ___ download the attachment.|me|I|my|let 後面的人用受詞 me。`},
sh:`Can you help me? This app keeps crashing.|你可以幫我嗎？這個 App 一直當機。
Have you tried turning it off and on again?|你試過關掉再重開嗎？
Yes, but it still won't let me log in.|試過了，但是它還是不讓我登入。
Let me see. You don't have enough storage.|我看看。你的儲存空間不夠。
Oh! Should I delete some files?|喔！我應該刪掉一些檔案嗎？
Yes, but back up your photos first. Then click here to update.|對，但是先備份你的照片，然後點這裡更新。`,
sp:`你的電腦出問題：打不開附件，還一直跳出錯誤訊息。向同事說明並請他幫忙。|Can you help me? I can't open this attachment. I clicked on it, but I keep getting an error message. It won't let me save the file, either.
教長輩用手機 App 訂餐。一步一步說。|Let me show you how. First, open the app and search for the restaurant. Then click on the food you want. After that, click here to pay. It's easy!`},

{id:77, goal:"能把一件發生過的事從頭到尾說清楚：先交代背景，再說發生了什麼、最後怎麼了。",
w:`suddenly|adv.|突然|Suddenly, the lights went out.|突然，燈熄了。
at first|phr.|一開始|At first, I didn't believe him.|一開始我不相信他。
luckily|adv.|幸好|Luckily, nobody was hurt.|幸好沒有人受傷。
unfortunately|adv.|可惜；不幸地|Unfortunately, the shop was closed.|可惜那家店沒開。
surprised|adj.|驚訝的|I was surprised to see her there.|在那裡看到她，我很驚訝。
embarrassed|adj.|尷尬的|I felt so embarrassed.|我覺得好尷尬。
scared|adj.|害怕的|I was too scared to move.|我害怕得不敢動。
realize|v.|發現；意識到|I realized I was on the wrong train.|我發現自己搭錯火車了。
by accident|phr.|不小心|I deleted the photo by accident.|我不小心把照片刪掉了。
turn out|phr.|結果是|Don't worry. Everything will turn out fine.|別擔心，結果一切都會很好的。
eventually|adv.|最後；終於|Eventually, we found the hotel.|最後我們終於找到飯店了。
the other day|phr.|前幾天|I saw your brother the other day.|我前幾天看到你哥哥。`,
ph:`You won't believe what happened.|你不會相信發生了什麼事。|You won't believe what happened this morning.
And then what?|然後呢？|He opened the door? And then what?
To make a long story short,...|長話短說，……|To make a long story short, I missed my flight.
No way!|不會吧！|You met her on the plane? No way!`,
g:{t:"故事的先後：while / as soon as / until", p:"while + 過去進行式（正在……的時候）｜as soon as + 過去式（一……就……）｜until + 過去式（直到……）", e:"說故事要讓人聽懂先後。while 接「正在進行的背景」；as soon as 是「一發生就馬上」；until 是「一直到某件事才停」。",
x:`[While] I was waiting, I saw an old friend.|我在等的時候，看到一個老朋友。
[As soon as] I got home, I called her.|我一到家就打電話給她。
I waited [until] the rain stopped.|我一直等到雨停。`,
q:`___ I was cooking, the phone rang.|While|Until|As soon|「正在煮飯的時候」用 While。
As soon as I ___ the door, the cat ran out.|opened|open|opening|as soon as 後面接過去式。
We stayed at the café ___ it closed.|until|while|as soon|「一直到關門」用 until。
I realized my mistake as ___ as I sent the email.|soon|fast|quick|固定說法：as soon as。
While she ___ a shower, someone knocked on the door.|was taking|is taking|takes|while 後面接過去進行式。`},
sh:`You won't believe what happened the other day.|你不會相信前幾天發生了什麼事。
What happened?|發生了什麼事？
While I was having lunch, I suddenly saw my old teacher.|我在吃午餐的時候，突然看到我以前的老師。
No way! And then what?|不會吧！然後呢？
As soon as I said hello, I realized it wasn't him.|我一打招呼，就發現那不是他。
Oh no! That's so embarrassing!|天啊！那也太尷尬了吧！`,
sp:`說一件最近發生在你身上的小意外或趣事。交代時間、發生了什麼、最後怎麼了。|The other day, I was walking to work. Suddenly, it started to rain. I waited at a café until the rain stopped. Luckily, I wasn't late. It turned out to be a nice morning.
朋友問你上次旅行最難忘的一件事。用 while 和 as soon as 說故事。|While we were hiking, we got lost. At first, I was scared. But as soon as we found the road, a kind driver stopped and helped us. To make a long story short, we got back safely.`},

{id:78, goal:"能為不同程度的錯誤道歉、說明原因、提出補救，並大方地接受別人的道歉。",
w:`forgive|v.|原諒|Please forgive me.|請原諒我。
fault|n.|過錯；責任|It's not your fault.|這不是你的錯。
blame|v.|責怪|Don't blame yourself.|不要責怪自己。
make an excuse|phr.|找藉口|He always makes an excuse for being late.|他遲到總是找藉口。
on purpose|phr.|故意地|I didn't do it on purpose.|我不是故意的。
misunderstanding|n.|誤會|It was just a misunderstanding.|那只是一場誤會。
feelings|n.|感受|I didn't want to hurt your feelings.|我不想傷害你的感受。
rude|adj.|沒禮貌的|I'm sorry I was rude to you.|很抱歉我對你沒禮貌。
sincere|adj.|真誠的|It was a sincere apology.|那是很真誠的道歉。
accept|v.|接受|I accept your apology.|我接受你的道歉。
admit|v.|承認|I admit I was wrong.|我承認我錯了。
careless|adj.|粗心的|It was careless of me.|是我太粗心了。`,
ph:`It was my fault.|是我的錯。|I'm so sorry. It was my fault.
I didn't mean to.|我不是故意的。|Did I step on your foot? Sorry, I didn't mean to.
Don't worry about it.|別放在心上。|It's just a cup. Don't worry about it.
It won't happen again.|不會再發生了。|I'm sorry I was late. It won't happen again.`,
g:{t:"道歉的句型：sorry for / sorry about / I didn't mean to", p:"I'm sorry for + 動詞-ing（為做了某事道歉）｜I'm sorry about + 名詞（為某件事道歉）｜I'm sorry (that) + 句子｜I didn't mean to + 原形動詞（我不是故意……）", e:"道歉要說清楚是為了什麼。for 後面接動詞-ing，about 後面接名詞，也可以直接接一個句子。想說「不是故意的」，用 I didn't mean to 加原形動詞。",
x:`I'm [sorry for being] late.|抱歉我遲到了。
I'm [sorry about] the misunderstanding.|很抱歉造成誤會。
I [didn't mean to] hurt your feelings.|我不是故意要傷害你的感受。`,
q:`I'm sorry for ___ your birthday.|forgetting|forget|forgot|for 後面的動詞加 -ing。
I'm sorry ___ the noise last night.|about|at|with|about 後面接名詞 the noise。
I didn't mean ___ rude.|to be|being|be|I didn't mean to + 原形動詞。
I'm sorry ___ I didn't call you back.|that|for|about|後面是完整的句子，用 that（也可以省略）。
She apologized for ___ so careless.|being|be|to be|for 後面的動詞加 -ing。`},
sh:`I'm so sorry for being late. It was my fault.|真的很抱歉我遲到了，是我的錯。
You're an hour late. What happened?|你遲到一個小時。發生了什麼事？
I forgot to set my alarm. I didn't mean to keep you waiting.|我忘了設鬧鐘，我不是故意讓你等的。
It's OK. I was just worried about you.|沒關係，我只是擔心你。
It won't happen again. Let me buy you dinner.|不會再發生了。我請你吃晚餐吧。
Don't worry about it. I forgive you.|別放在心上，我原諒你。`,
sp:`你忘了好朋友的生日。向他道歉，說明原因，並提出補償。|I'm so sorry for forgetting your birthday. It was my fault. I was really busy at work, but that's no excuse. Let me take you to dinner this weekend.
同事為了開會遲到向你道歉。大方地接受，並請他下次注意。|Don't worry about it. I know you didn't do it on purpose. It was just a misunderstanding. But next time, please send me a message.`},

{id:79, goal:"能在酒吧或咖啡廳點飲料：問有什麼、說要哪一種、再來一杯，並跟朋友乾杯。",
w:`bartender|n.|調酒師|The bartender made me a great drink.|調酒師幫我調了一杯很棒的飲料。
cocktail|n.|調酒|I'd like a fruit cocktail.|我要一杯水果調酒。
draft beer|n.|生啤酒|Two draft beers, please.|兩杯生啤酒，謝謝。
red wine|n.|紅酒|A glass of red wine, please.|一杯紅酒，謝謝。
soft drink|n.|汽水；軟性飲料|Soft drinks are free with the meal.|餐點附免費的汽水。
non-alcoholic|adj.|不含酒精的|Do you have non-alcoholic beer?|你們有無酒精啤酒嗎？
sparkling water|n.|氣泡水|I'll just have sparkling water.|我喝氣泡水就好。
on the rocks|phr.|加冰塊|I'll have it on the rocks.|我要加冰塊。
happy hour|n.|優惠時段|Happy hour is from five to seven.|優惠時段是五點到七點。
round|n.|一輪（飲料）|The next round is on me.|下一輪我請。
cheers|interj.|乾杯|Cheers! Happy birthday!|乾杯！生日快樂！
tab|n.|（酒吧的）帳單|Can I close my tab, please?|我可以結帳了嗎？`,
ph:`What do you have on tap?|你們有哪些生啤酒？|What do you have on tap tonight?
I'll have the same.|我要一樣的。|That looks good. I'll have the same.
Can we get another round?|可以再來一輪嗎？|Excuse me, can we get another round?
This round is on me.|這一輪我請。|Put your wallet away. This round is on me.`,
g:{t:"再一個、另一個、一樣的：another / the other / the same", p:"another + 單數名詞（再一個）｜the other + 名詞（兩個之中的另一個）｜the same（一樣的）｜something different（不一樣的）", e:"再來一杯是 another one；兩種裡面的「另外那一種」是 the other one；跟剛才或跟別人一樣是 the same。another 後面接單數名詞（another beer）；加了數字才接複數（another two beers，再兩杯啤酒）。",
x:`Can I have [another] glass of water?|可以再給我一杯水嗎？
I don't like this one. Can I try [the other] one?|我不喜歡這一個，可以試另外那個嗎？
I'll have [the same] as her.|我要跟她一樣的。`,
q:`This cocktail is great. I'll have ___ one.|another|other|others|「再來一杯」用 another one。
We have two beers on tap. This is one, and ___ is darker.|the other|another|other|兩個之中的另一個用 the other。
A: I'll have a red wine. B: Good choice. I'll have ___.|the same|other|the others|「跟你一樣」用 the same。
Can we get ___ round of drinks?|another|other|the others|another + 單數名詞：another round。
I don't want beer again. I'd like something ___.|different|another|same|「不一樣的東西」是 something different。`},
sh:`What can I get you?|要喝點什麼？
What do you have on tap?|你們有哪些生啤酒？
We have two draft beers. One is light, and the other is dark.|我們有兩種生啤酒，一種比較淡，另一種是黑啤酒。
I'll have the light one. And a sparkling water for my friend.|我要淡的那種，我朋友要一杯氣泡水。
Sure. Would you like to start a tab?|好的。要先記帳，最後再一起結嗎？
Yes, please. Can we get another round later? Cheers!|好，麻煩你。等一下可以再來一輪嗎？乾杯！`,
sp:`你和朋友在酒吧，你不喝酒。點一杯無酒精飲料，並幫朋友點一樣的。|Hi, do you have any non-alcoholic cocktails? I'll have one of those, please. And my friend will have the same. Can we start a tab?
輪到你請客。向朋友提議再來一輪，並跟調酒師點飲料。|This round is on me! What would you like? Excuse me, can we get another round, please? Two draft beers and one red wine. Cheers, everyone!`},

{id:80, goal:"檢核 71–79 課：給建議、聊朋友、介紹台灣、訂機票、社群媒體、電腦問題、說故事、道歉和點飲料，把基礎階段學到的說法全部串起來。",
w:`communicate|v.|溝通|We communicate in English at work.|我們上班用英文溝通。
topic|n.|話題|Let's change the topic.|我們換個話題吧。
discuss|v.|討論|We need to discuss the plan.|我們需要討論這個計畫。
translate|v.|翻譯|I try not to translate every word.|我盡量不要每個字都翻譯。
in other words|phr.|換句話說|In other words, we need more time.|換句話說，我們需要更多時間。
clear|adj.|清楚的|Is that clear?|這樣清楚嗎？
vocabulary|n.|字彙|I'm trying to build my vocabulary.|我在努力增加字彙量。
grammar|n.|文法|My grammar isn't perfect.|我的文法不是很完美。
expression|n.|說法；表達方式|That's a useful expression.|那是一個很實用的說法。
look up|phr.|查（資料）|I look up new words on my phone.|我用手機查新的單字。
level|n.|程度；等級|What's your English level?|你的英文程度到哪裡？
challenge|n.|挑戰|Speaking is my biggest challenge.|口說是我最大的挑戰。`,
ph:`What I mean is...|我的意思是……|Sorry, that wasn't clear. What I mean is, I need more time.
How do you say... in English?|……的英文怎麼說？|How do you say this in English?
Let me put it another way.|我換個方式說。|Let me put it another way. It's too expensive for me.
I've come a long way.|我進步了很多。|I couldn't say a word last year. I've come a long way.`,
g:{t:"過去式和現在完成式：I did / I have done", p:"過去式 + 明確的過去時間（yesterday、last year、two years ago）｜現在完成式：經驗或到現在的結果（already、yet、for、since）", e:"有明確的過去時間（yesterday、last week、two years ago）一定用過去式。沒有說時間、重點在「到現在的結果或經驗」，用現在完成式。I lost my key yesterday. 是昨天的事；I've lost my key. 是現在還找不到。",
x:`I [went] to Japan last year.|我去年去了日本。
[I've been] to Japan twice.|我去過日本兩次。
She [has lived] here since March.|她從三月就住在這裡了。`,
q:`I ___ my wallet yesterday.|lost|have lost|lose|yesterday 是明確的過去時間，用過去式。
She ___ here for three years. She loves it.|has lived|live|living|從過去持續到現在，用現在完成式。
We ___ the movie last night.|watched|have watched|watch|last night 是明確的過去時間，用過去式。
I've ___ finished my homework. Let's go!|already|yesterday|ago|現在完成式常搭配 already。
When ___ you start learning English?|did|have|are|問過去的時間點用過去式：When did you...?`},
sh:`Your English has improved a lot!|你的英文進步好多！
Thanks! I've studied almost every day since January.|謝謝！我從一月開始幾乎每天都念。
What was the biggest challenge?|最大的挑戰是什麼？
Grammar. At first, I made a lot of mistakes.|文法。一開始我犯了很多錯。
And now you can discuss almost any topic.|而現在你幾乎什麼話題都能討論了。
I've come a long way, but I still look up new words every day.|我進步了很多，不過我還是每天查新的單字。`,
sp:`回顧你學英文到現在的過程：什麼時候開始、學了什麼、現在能做到什麼。|I started learning English seriously last year. Since then, I've learned a lot of new vocabulary and expressions. Now I can discuss everyday topics. I've come a long way.
你說了一句話，對方聽不懂。換個方式解釋清楚。|Sorry, that wasn't clear. Let me put it another way. What I mean is, I can't come on Friday. In other words, I need to change the date.`,
test:[71,72,73,74,75,76,77,78,79]},
];
