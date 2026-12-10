// Lessons 141-160: negotiation and presentations (B2). Same pipe-separated rows as b01.js.
// w: en|pos|zh|example|example_zh  ph: en|zh|example  g.x: en|zh  g.q: stem|answer|wrong1|wrong2|explain  sh: en|zh (dialogue lines)  sp: prompt|model
module.exports = [
{id:141, goal:"能和廠商或客戶談條件：報價、還價、用讓步換讓步，並用試探的問法找出雙方都能接受的方案。",
w:`negotiate|v.|談判；協商|We need to negotiate a better price.|我們需要談一個更好的價錢。
counteroffer|n.|還價；反提案|They made a counteroffer the next day.|他們隔天就提出了還價。
terms|n.|條件；條款|Let's go over the terms of the contract.|我們把合約的條款看過一遍吧。
concession|n.|讓步|Both sides had to make concessions.|雙方都必須做出讓步。
leverage|n.|談判籌碼；優勢|We have more leverage because they need us.|我們的籌碼比較多，因為他們需要我們。
walk away|phr.|放棄交易；轉身離開|If the price is too high, be ready to walk away.|如果價錢太高，要有放棄的準備。
supplier|n.|供應商|We're looking for a new supplier.|我們在找新的供應商。
quote|n.|報價|Can you send me a quote by Friday?|你可以星期五前把報價寄給我嗎？
bulk order|n.|大量訂購|Do you offer a discount on bulk orders?|大量訂購有折扣嗎？
meet halfway|phr.|各退一步；折衷|Can we meet halfway on the price?|價錢我們可以各退一步嗎？
non-negotiable|adj.|沒有商量餘地的|The delivery date is non-negotiable.|交貨日期沒有商量的餘地。
upfront|adv.|預先；事先（付款）|We need thirty percent upfront.|我們需要先收三成。`,
ph:`That's my final offer.|這是我最後的出價。|I can do nine hundred. That's my final offer.
I'll have to run it by my boss.|我得先問過我主管。|It sounds good, but I'll have to run it by my boss.
Let's sleep on it.|我們回去考慮一晚再說。|There's a lot to think about. Let's sleep on it.
You drive a hard bargain.|你真會談價錢。|OK, fine. You drive a hard bargain.`,
g:{t:"試探條件：What if we...? / Suppose we... / Would you be willing to...?", p:"What if + 主詞 + 過去式?｜Suppose + 主詞 + 過去式, would you...?｜Would you be willing to + 原形動詞?", e:"談判時不直接要求，而是丟出一個假設讓對方回應，聽起來比較有彈性。What if we ordered more? 和 Suppose we paid upfront, would you lower the price? 都是「假如我們……呢？」的意思。動詞用過去式不是在講過去，而是更客氣、更像在試探。Would you be willing to...? 是客氣地問對方願不願意：Would you be willing to deliver earlier?。回答時常用 That depends on...，或用 If you can..., we can... 來交換條件。",
x:`[What if we] ordered five hundred units?|假如我們訂五百個呢？
[Suppose we] paid upfront, would you give us a discount?|假設我們先付款，你們會給折扣嗎？
[Would you be willing to] deliver a week earlier?|你們願意提早一個星期交貨嗎？`,
q:`What if we ___ the order? Could you lower the price?|doubled|doubling|to double|What if 後面接完整的句子，動詞用過去式比較客氣。
Would you be willing ___ the delivery fee?|to cover|cover|covering|be willing to 後面接原形動詞。
___ we signed a two-year contract, would that change the price?|Suppose|Would|Willing|Suppose + 句子：假設……。
A: What if we paid in cash? B: That ___ on the amount.|depends|depend|is depending|That depends on...：那要看……。主詞 That 是單數，動詞加 s。
Suppose we ordered more, ___ you give us free shipping?|would|did|are|Suppose 的句子用過去式時，後半句用 would 來問。`},
sh:`What if we ordered a thousand units?|假如我們訂一千個呢？
Then I could take five percent off.|那我可以打九五折。
Would you be willing to go to ten?|你們願意給到九折嗎？
Ten is tough. Suppose you paid upfront?|九折有難度。假設你們先付款呢？
We can pay half upfront. Can we meet halfway at eight percent?|我們可以先付一半。那各退一步，九二折可以嗎？
You drive a hard bargain. Let me run it by my boss.|你真會談。我先問過我主管。`,
sp:`你想跟供應商談價錢。用試探的問法提出兩個條件，再說出哪一點沒得商量。|What if we ordered twice as many? Would you be willing to lower the price? Suppose we paid half upfront, could you deliver a week earlier? We can't go above nine hundred per unit. That part is non-negotiable.
對方開的價錢太高。客氣地還價，並說你需要時間考慮。|Thank you for the quote. It's a little higher than we expected. Can we meet halfway on the price? If not, I'll have to run it by my boss. Let's sleep on it and talk again on Monday.`},

{id:142, goal:"能為一場簡報開場：歡迎聽眾、介紹主題、預告流程，並說明什麼時候可以提問。",
w:`audience|n.|聽眾；觀眾|The audience asked a lot of questions.|聽眾問了很多問題。
slide|n.|投影片|I'll go through the slides quickly.|我會很快地把投影片過一遍。
outline|n.|大綱|Here's a quick outline of my talk.|這是我今天演講的簡單大綱。
overview|n.|概覽；概要|Let me start with a short overview.|我先做一個簡短的概要說明。
takeaway|n.|重點；聽完要帶走的收穫|The main takeaway is simple: start early.|最重要的重點很簡單：及早開始。
handout|n.|講義|There are handouts at the back of the room.|會場後面有講義。
microphone|n.|麥克風|Is this microphone on?|這支麥克風有開嗎？
stage fright|n.|怯場|I still get stage fright before every talk.|每次上台前我還是會怯場。
rehearse|v.|排練；預演|I rehearsed my talk three times last night.|我昨晚把演講排練了三次。
attention|n.|注意力；注意|May I have your attention, please?|請大家注意一下好嗎？
briefly|adv.|簡短地|I'll briefly explain how it works.|我會簡短說明它怎麼運作。
on behalf of|phr.|代表|On behalf of the team, I'd like to thank you all.|我代表團隊感謝各位。`,
ph:`Thank you all for coming.|謝謝大家來參加。|Good morning, everyone. Thank you all for coming.
I'll keep this short.|我會長話短說。|I know you're busy, so I'll keep this short.
Feel free to interrupt.|有問題隨時可以打斷我。|If anything is unclear, feel free to interrupt.
Bear with me.|請稍等我一下；請多包涵。|Bear with me. I'm just opening the file.`,
g:{t:"預告接下來的內容：will be + 動詞-ing", p:"主詞 + will be + 動詞-ing｜I'll be talking about...｜We'll be looking at...｜Will you be + 動詞-ing?", e:"簡報開場常用 will be + 動詞-ing 預告接下來要做的事：I'll be talking about our sales this year.。比起 I will talk about...，這個說法聽起來像是「流程已經排好了，等一下就會進行到」，比較自然、不那麼生硬。它也用來說未來某個時間點正在進行的事：This time tomorrow, I'll be flying to Tokyo.。問別人的安排時用 Will you be + 動詞-ing? 會顯得很客氣：Will you be joining us for lunch?",
x:`[I'll be talking] about three things today.|我今天會談三件事。
[We'll be looking] at the results in a moment.|我們等一下會來看結果。
[Will you be taking] questions at the end?|你最後會開放提問嗎？`,
q:`Today I'll be ___ our plan for next year.|presenting|present|presented|will be 後面接動詞-ing。
In the second part, we'll ___ looking at customer feedback.|be|are|been|will 後面接原形 be，再接動詞-ing。
This time next week, I ___ giving my first big presentation.|will be|am be|will|未來某個時間點正在進行的事，用 will be + 動詞-ing。
___ you be using the projector this afternoon?|Will|Are|Do|客氣地問對方的安排：Will you be + 動詞-ing?
I won't ___ covering the budget today. We'll do that next time.|be|being|to be|否定是 won't be + 動詞-ing。`},
sh:`Good afternoon, and thank you all for coming.|午安，謝謝大家來參加。
Today I'll be talking about our new app.|今天我要談的是我們的新 App。
First, I'll give you a short overview.|首先，我會做一個簡短的概要說明。
Then we'll be looking at some early results.|接著我們會看一些初步的成果。
Will you be taking questions at the end?|你最後會開放提問嗎？
Yes, but feel free to interrupt at any time.|會，不過隨時都可以打斷我。`,
sp:`你要對同事做一場十分鐘的簡報。說開場白：歡迎大家、說主題、預告三個部分。|Good morning, everyone, and thank you all for coming. Today I'll be talking about our customer survey. First, I'll give you a short overview. Then we'll be looking at the main results. Finally, I'll be sharing a few ideas for next year.
簡報開始前設備出了一點狀況。請大家稍等，並說明提問的方式。|Bear with me for a second. I'm just connecting my laptop. OK, we're ready. I'll keep this short, about ten minutes. Feel free to interrupt if anything is unclear. There are handouts at the back of the room.`},

{id:143, goal:"能看著圖表說明數字的變化：上升、下降、持平、最高點，並說清楚變了多少、從多少變到多少。",
w:`chart|n.|圖表|This chart shows our sales by month.|這張圖表顯示我們每個月的業績。
figure|n.|數字；數據|The latest figures look promising.|最新的數字看起來很樂觀。
percentage|n.|百分比；比例|A large percentage of users are under thirty.|很大比例的使用者不到三十歲。
peak|n./v.|高峰；達到高峰|Sales peaked in December.|業績在十二月達到高峰。
drop|n./v.|下跌；減少|There was a big drop in visitors last month.|上個月訪客人數大幅減少。
steady|adj.|平穩的；穩定不變的|Prices have stayed steady this year.|今年價格一直很平穩。
sharp|adj.|急遽的；劇烈的|We saw a sharp rise in costs.|我們看到成本急遽上升。
slight|adj.|些微的|There was a slight increase in March.|三月有些微的成長。
double|v.|變成兩倍；加倍|Our users doubled in six months.|我們的使用者在六個月內變成兩倍。
average|n./adj.|平均；平均的|On average, people spend two hours a day on it.|大家平均一天花兩個小時在上面。
roughly|adv.|大約；粗略地|Roughly half of them said yes.|他們大約有一半說好。
revenue|n.|營收|Revenue went up by ten percent.|營收成長了一成。`,
ph:`As you can see, ...|如各位所見……|As you can see, sales went up in the second half.
Let's take a closer look.|我們仔細看一下。|This part is interesting. Let's take a closer look.
The numbers speak for themselves.|數字會說話。|We grew every month. The numbers speak for themselves.
What stands out is...|最顯眼的是……|What stands out is the drop in August.`,
g:{t:"數字變了多少：by / to / from ... to ...", p:"動詞 + by + 變化的量｜動詞 + to + 最後的數字｜動詞 + from + 原本 + to + 後來｜a + 形容詞 + rise / drop + in + 名詞", e:"說數字的變化時，介系詞決定意思：by 是「變了多少」，to 是「變成多少」。Sales rose by ten percent. 是成長了一成；Sales rose to ten million. 是成長到一千萬。要把起點和終點都說出來，用 from ... to ...：from five percent to eight percent。名詞的說法是 a rise in / a drop in + 東西：a sharp drop in sales，in 後面接「什麼東西」變了。",
x:`Sales rose [by] twenty percent last year.|去年業績成長了兩成。
The price fell [to] ninety dollars.|價格跌到九十元。
Our share grew [from ten to fifteen] percent.|我們的市占率從一成成長到一成五。`,
q:`Costs went up ___ five percent, from one hundred dollars to one hundred and five.|by|to|in|by 說的是「變了多少」：多了百分之五。
The number of users fell from three million ___ two million.|to|by|in|from ... to ...：to 後面是最後的數字。
There was a sharp rise ___ food prices last winter.|in|on|by|a rise in + 名詞：什麼東西上漲了，用 in。
Revenue grew ___ four million to six million dollars.|from|since|between|from ... to ...：把起點和終點都說出來。
Our market share is up ___ three points. It was twelve percent, and now it's fifteen.|by|to|from|從百分之十二變成十五，多了三個百分點（points），用 by 說「變了多少」。`},
sh:`As you can see, sales rose sharply this spring.|如各位所見，今年春天業績大幅成長。
How much did they go up?|成長了多少？
They went up by twenty percent.|成長了兩成。
And what happened in the summer?|那夏天怎麼了？
There was a slight drop, from fifty to forty-five million.|有些微的下滑，從五千萬降到四千五百萬。
But overall, revenue has stayed steady.|不過整體來說，營收一直很平穩。`,
sp:`看著一張業績圖表，向同事說明今年上半年的變化。|As you can see, sales were steady in January and February. Then they rose by fifteen percent in March. What stands out is the sharp drop in May. Sales fell from eight million to six million. On average, we made seven million a month.
說說你生活裡一個變了很多的數字，例如房租、體重或手機使用時間。|My rent has gone up a lot. It rose from twelve thousand to fifteen thousand in three years. That's a rise of roughly twenty-five percent. My salary has stayed about the same, so I have to cut other costs.`},

{id:144, goal:"能談領導和帶團隊：好主管做什麼、怎麼激勵和分派工作，並說出你讓誰去做了什麼。",
w:`motivate|v.|激勵|A good leader knows how to motivate people.|好的領導者知道怎麼激勵人。
inspire|v.|啟發；鼓舞|Her story inspired the whole team.|她的故事鼓舞了整個團隊。
vision|n.|願景；遠見|He has a clear vision for the company.|他對公司有清楚的願景。
mentor|n.|導師；指導前輩|My first boss was a great mentor.|我的第一個主管是很棒的導師。
morale|n.|士氣|Team morale has been low since the bad news.|自從那個壞消息之後，團隊士氣一直很低。
decisive|adj.|果斷的|We need a decisive leader right now.|我們現在需要一個果斷的領導者。
micromanage|v.|管太細；事事干涉|Nobody likes a boss who micromanages.|沒有人喜歡管太細的主管。
role model|n.|榜樣；模範|She's a role model for younger employees.|她是年輕員工的榜樣。
accountable|adj.|負起責任的；當責的|Leaders should be accountable for their decisions.|領導者應該為自己的決定負責。
take charge|phr.|接手主導；出面負責|Someone needs to take charge of this project.|這個專案需要有人出面主導。
look up to|phr.|敬佩；尊敬|I've always looked up to my older sister.|我一直很敬佩我姊姊。
give credit|phr.|把功勞歸給；給予肯定|A good manager gives credit to the team.|好主管會把功勞歸給團隊。`,
ph:`My door is always open.|有事隨時可以來找我。|If you have any problems, my door is always open.
I've got your back.|我挺你；有我在。|Don't worry about the meeting. I've got your back.
Lead by example.|以身作則。|If you want people to be on time, lead by example.
Let's play to our strengths.|我們來發揮各自的強項。|You're good with numbers, and I'm good with people. Let's play to our strengths.`,
g:{t:"讓別人去做：get + 人 + to + 動詞 / have + 人 + 原形動詞", p:"have + 人 + 原形動詞（交代、安排某人做）｜get + 人 + to + 原形動詞（說服、設法讓某人做）", e:"要說「我讓某人去做某件事」，英文要看你是怎麼讓的。have + 人 + 原形動詞是交代、安排，通常是對方本來就該做的事：I'll have my assistant send you the file.。get + 人 + to + 原形動詞是說服、想辦法讓對方願意做：I got him to change his mind.。注意 get 後面有 to，have 後面沒有 to。和之前學過的 make（強迫）、let（允許）放在一起比：make 最強硬，have 是交代，get 是說服，let 是允許。",
x:`I'll [have my assistant send] you the details.|我會請我的助理把細節寄給你。
She [got the team to work] together.|她讓團隊願意一起合作。
How do you [get people to listen]?|你怎麼讓大家願意聽你說？`,
q:`I'll have someone ___ you at the airport.|meet|to meet|met|have + 人 + 原形動詞，不加 to。
How did you get him ___ to the plan?|to agree|agree|agreed|get + 人 + to + 原形動詞，要有 to。
The manager ___ everyone to share one idea at the meeting.|got|had|let|後面有 to share，所以用 got；had 和 let 後面接原形動詞，不加 to。
Could you have Amy ___ me back this afternoon?|call|to call|called|have + 人 + 原形動詞：請 Amy 回電。
I can't get my kids ___ their rooms.|to clean|clean|cleaned|get + 人 + to + 原形動詞。`},
sh:`How do you motivate your team?|你怎麼激勵你的團隊？
I try to lead by example.|我盡量以身作則。
And how do you get them to work together?|那你怎麼讓他們願意一起合作？
I have everyone share one win every Monday.|我每個星期一請每個人分享一件做得好的事。
Do you check everything they do?|他們做的每件事你都會檢查嗎？
No. Nobody likes a boss who micromanages.|不會。沒有人喜歡管太細的主管。`,
sp:`說說你遇過最好的主管或老師。他做了什麼讓你敬佩？|The best boss I've had was my first manager. She never micromanaged us. She had us set our own goals every month. She always gave credit to the team. I still look up to her today.
假設你是小組長，有一個組員總是遲交。說你會怎麼處理。|First, I would talk to him in private. I'd have him explain what the problem is. Then I'd get him to set a clear deadline. I would tell him that my door is always open. A leader should be decisive, but also fair.`},

{id:145, goal:"能談創業和做生意：點子、資金、風險和競爭，並說清楚負擔得起什麼、該避免什麼。",
w:`startup|n.|新創公司|She left her job to join a startup.|她辭掉工作去加入一家新創公司。
entrepreneur|n.|創業家|He's a young entrepreneur with big ideas.|他是一個有遠大想法的年輕創業家。
founder|n.|創辦人|The founder started the company in her garage.|創辦人是在自家車庫創立這家公司的。
investor|n.|投資人|They're looking for investors.|他們正在找投資人。
funding|n.|資金|The project lost its funding last year.|這個計畫去年失去了資金。
pitch|n./v.|提案；向人推銷點子|We have ten minutes to pitch our idea.|我們有十分鐘可以提案。
profit|n.|利潤；獲利|The company made a small profit this year.|公司今年有小幅獲利。
break even|phr.|損益兩平；打平|It took us two years to break even.|我們花了兩年才打平。
competitor|n.|競爭對手|Our biggest competitor just lowered its prices.|我們最大的競爭對手剛降價。
market|n.|市場；銷路|Is there a market for this product?|這個產品有市場嗎？
side hustle|n.|副業|She sells cakes online as a side hustle.|她在網路上賣蛋糕當副業。
go bankrupt|phr.|破產；倒閉|Many small shops go bankrupt in their first year.|很多小店第一年就倒閉了。`,
ph:`It's a risk worth taking.|這個險值得冒。|I might lose money, but it's a risk worth taking.
I'm my own boss.|我自己當老闆。|The best part is that I'm my own boss.
Nothing ventured, nothing gained.|不入虎穴，焉得虎子。|I'm going to apply anyway. Nothing ventured, nothing gained.
Think outside the box.|跳脫框架思考。|The old way won't work. We need to think outside the box.`,
g:{t:"動詞後面接 to 還是 -ing：afford to / fail to / risk + -ing / avoid + -ing", p:"afford / fail / refuse + to + 原形動詞｜risk / avoid / consider / keep + 動詞-ing", e:"有些動詞後面只能接 to + 原形動詞，有些只能接動詞-ing，沒有規則，要跟著動詞一起記。接 to 的：afford to（負擔得起）、fail to（沒能做到）、refuse to（拒絕）。接 -ing 的：risk（冒……的險）、avoid（避免）、consider（考慮）、keep（持續）。例如 We can't afford to hire more people.、You risk losing everything.。小訣竅：接 to 的多半是「接下來要不要做」，接 -ing 的多半是在講「這件事本身」。",
x:`We can't [afford to hire] anyone right now.|我們現在請不起人。
You [risk losing] all your savings.|你冒著失去所有存款的風險。
Have you [considered selling] online?|你有沒有考慮過在網路上賣？`,
q:`Most startups fail ___ a profit in the first year.|to make|making|make|fail 後面接 to + 原形動詞：沒能做到。
You should avoid ___ too much money at the start.|borrowing|to borrow|borrow|avoid 後面接動詞-ing。
We can't afford ___ this customer.|to lose|losing|lose|afford 後面接 to + 原形動詞。
If you quit now, you risk ___ everything you've built.|losing|to lose|lose|risk 後面接動詞-ing。
Have you considered ___ a partner?|finding|to find|find|consider 後面接動詞-ing。`},
sh:`I'm thinking of starting my own business.|我在考慮自己創業。
Really? Can you afford to quit your job?|真的嗎？你有本錢辭掉工作嗎？
Not yet. I'll keep it as a side hustle first.|還不行。我會先把它當副業。
Smart. That way you avoid risking your savings.|聰明。這樣就不用拿存款去冒險。
Have you considered finding an investor?|你有沒有考慮過找投資人？
Maybe later. Nothing ventured, nothing gained, right?|也許之後吧。不入虎穴，焉得虎子，對吧？`,
sp:`如果你要創業，你會做什麼生意？說出點子、資金從哪裡來、最大的風險。|I would open a small coffee stand near my office. I can't afford to rent a big shop, so I'd start small. I'd use my own savings and avoid borrowing money. The biggest risk is competition. There are already many competitors in the area.
朋友想辭掉工作全職創業，但是存款不多。給他建議。|I think you should keep your job for now. You risk losing all your savings if you quit today. Have you considered starting it as a side hustle? Most startups fail to make a profit in the first year. Once you break even, you can go full time.`},

{id:146, goal:"能談社會議題：貧富差距、失業、高齡化和歧視，說出哪些人受到影響，並提出自己認為該怎麼做。",
w:`inequality|n.|不平等|Income inequality is getting worse.|收入不平等越來越嚴重。
poverty|n.|貧窮|Millions of people still live in poverty.|還有數百萬人生活在貧窮之中。
homeless|adj.|無家可歸的|The city opened a new shelter for homeless people.|市政府為無家可歸的人開了一間新的收容所。
discrimination|n.|歧視|Age discrimination is common in hiring.|求職時年齡歧視很常見。
welfare|n.|社會福利|Some people depend on welfare to survive.|有些人靠社會福利才能生活。
unemployment|n.|失業；失業率|Unemployment is high among young people.|年輕人的失業率很高。
elderly|adj.|年長的；年邁的|She takes care of her elderly parents.|她照顧年邁的父母。
wealthy|adj.|富有的|He comes from a wealthy family.|他來自富有的家庭。
volunteer|n./v.|志工；當志工|I volunteer at a food bank on weekends.|我週末在食物銀行當志工。
charity|n.|慈善機構；慈善|She gives money to charity every year.|她每年都捐錢給慈善機構。
donate|v.|捐贈；捐款|We donated our old clothes.|我們把舊衣服捐出去了。
awareness|n.|意識；關注|The campaign raised awareness of mental health.|這個活動提高了大家對心理健康的關注。`,
ph:`It's not black and white.|事情不是非黑即白。|Who's right? It's not black and white.
Put yourself in their shoes.|站在他們的立場想想。|Before you judge them, put yourself in their shoes.
There's no easy answer.|這沒有簡單的答案。|How do we fix it? There's no easy answer.
We're all in this together.|我們大家都在同一條船上。|Rich or poor, we're all in this together.`,
g:{t:"用 the + 形容詞指一群人：the rich / the poor / the elderly", p:"the + 形容詞 = 那一類的所有人（當複數用）｜the rich / the poor / the elderly / the young / the unemployed / the homeless｜後面的動詞用複數：are / have / need", e:"the 加形容詞可以指「那一類的人」全體：the rich 是有錢人，the poor 是窮人，the elderly 是年長者，the unemployed 是失業的人。後面的動詞要用複數：The elderly need more support.，不能說 needs。這個說法只指一整群人，不能指一個人：一個窮人要說 a poor person，不能說 a poor。也不能加 s：不說 the poors。",
x:`[The rich] are getting richer.|有錢人越來越有錢。
We should do more for [the elderly].|我們應該為年長者多做一點。
[The unemployed] need training, not just money.|失業的人需要的是培訓，不只是錢。`,
q:`The elderly ___ more help with technology.|need|needs|is needing|the + 形容詞指一群人，動詞用複數。
In winter, the city opens more shelters for ___.|the homeless|homeless|the homelesses|the homeless 指所有無家可歸的人，要有 the，也不加 es。
He gave his seat to ___ on the bus.|an elderly person|an elderly|elderly|指一個人不能只說 an elderly，要說 an elderly person。
The government should create more jobs for ___.|the unemployed|the unemployeds|unemployed|the unemployed 指所有失業的人。
The young ___ often blamed for things that aren't their fault.|are|is|be|The young 指年輕人全體，動詞用複數 are。`},
sh:`The gap between the rich and the poor is growing.|貧富差距越來越大。
I know. Rents are so high that some people end up homeless.|我知道。房租高到有些人最後無家可歸。
So what can the government do about it?|那政府可以怎麼做？
Build more public housing, especially for the elderly.|多蓋一些社會住宅，尤其是給年長者住的。
That costs a lot. Who's going to pay for it?|那要花很多錢。誰來付？
There's no easy answer. But we're all in this together.|這沒有簡單的答案。可是我們大家都在同一條船上。`,
sp:`選一個你關心的社會問題。說出問題是什麼、誰受到影響、你覺得該怎麼做。|I worry about the elderly who live alone. Many of them have no one to talk to. Some can't afford to see a doctor. I think the city should have volunteers visit them every week. It's not black and white, but we have to start somewhere.
有人說「窮人只是不夠努力」。說說你同不同意，為什麼。|I don't agree. Put yourself in their shoes. Many of the poor work two jobs and still can't pay the rent. The unemployed often want to work, but there are no jobs nearby. Poverty is not always a choice.`},

{id:147, goal:"能談科學和未來：新的發現、醫療和太空的進展，並預測到某個時間點之前，哪些事情已經發生了。",
w:`scientist|n.|科學家|Scientists are still studying the virus.|科學家還在研究這種病毒。
experiment|n.|實驗|The experiment took three years.|這個實驗花了三年。
discovery|n.|發現|It was one of the biggest discoveries of the century.|那是本世紀最重大的發現之一。
breakthrough|n.|突破|Doctors made a breakthrough in cancer research.|醫生在癌症研究上有了突破。
technology|n.|科技；技術|Technology changes faster than we do.|科技變得比我們還快。
cure|n.|治癒的方法；療法|There's still no cure for the common cold.|一般感冒到現在還沒有根治的方法。
disease|n.|疾病|Heart disease runs in my family.|我的家族有心臟病史。
space|n.|太空|Would you travel to space if you could?|如果可以的話，你會去太空旅行嗎？
decade|n.|十年|A lot can change in a decade.|十年可以改變很多事。
century|n.|世紀；一百年|This building is over a century old.|這棟建築有一百多年了。
lifespan|n.|壽命|The average lifespan keeps getting longer.|平均壽命越來越長。
science fiction|n.|科幻（小說或電影）|It sounds like science fiction, but it's real.|這聽起來像科幻小說，但它是真的。`,
ph:`Only time will tell.|只有時間能證明。|Will it work? Only time will tell.
It's just around the corner.|這很快就要來了。|Some people say it's just around the corner.
That's the million-dollar question.|這就是最關鍵的問題。|Will it happen in our lifetime? That's the million-dollar question.
Who would have thought?|誰想得到呢？|We can video call anyone for free now. Who would have thought?`,
g:{t:"到那時候已經……：by + 時間 + will have + 過去分詞", p:"By + 未來的時間, 主詞 + will have + 過去分詞｜主詞 + will have + 過去分詞 + by then｜否定：won't have + 過去分詞", e:"要說「到未來某個時間點之前，某件事已經完成了」，用 will have + 過去分詞，常和 by + 時間一起出現：By next year, I will have finished school.（到明年，我已經畢業了）。by 的意思是「不晚於、到……之前」。和單純的 will 比較：I will finish it on Friday. 是星期五那天做完；I will have finished it by Friday. 是最晚星期五，到時候已經做完了。口語裡常縮成 I'll have、we'll have。",
x:`By the end of this decade, we [will have found] a cure.|到這個十年結束前，我們已經找到治療方法了。
By then, robots [will have taken over] many jobs.|到那時候，機器人已經接手很多工作了。
I [won't have finished] the report by Friday.|到星期五我還做不完這份報告。`,
q:`By next summer, I will have ___ from college.|graduated|graduate|graduating|will have 後面接過去分詞。
By the time you read this, we ___ already left.|will have|will|are|到那個時間點已經完成：will have + 過去分詞。
Scientists say that ___ the end of the century, sea levels will have risen a lot.|by|until|since|by + 時間：到……之前。
Don't call at six. I ___ have gotten home by then.|won't|don't|am not|否定是 won't have + 過去分詞：到那時候還沒到家。
In ten years, how much ___ the world have changed?|will|is|does|問句把 will 放到主詞前面：will + 主詞 + have + 過去分詞。`},
sh:`Do you think we'll live on the moon one day?|你覺得我們有一天會住在月球上嗎？
Maybe. By the end of the century, we will have built a base there.|也許。到本世紀結束前，我們已經在那裡蓋好基地了。
That sounds like science fiction.|聽起來像科幻小說。
So did video calls thirty years ago.|三十年前視訊通話也是啊。
Good point. Will we have found a cure for cancer by then?|有道理。到那時候我們已經找到治療癌症的方法了嗎？
Only time will tell.|只有時間能證明。`,
sp:`預測十年後的世界。說出三件到那時候已經發生的事。|In ten years, a lot will have changed. Most people will have stopped using cash. Scientists will have found cures for some diseases. Many of us will have switched to electric cars. It sounds like science fiction, but it's just around the corner.
說說你自己。到明年年底之前，你會完成哪些事？|By the end of next year, I will have finished this English course. I will have saved enough money for a trip. I hope I will have found a better job by then. Only time will tell.`},

{id:148, goal:"能談習慣是怎麼養成和戒掉的：什麼會引發你的習慣、怎麼給自己誘因、破功之後怎麼回到正軌。",
w:`willpower|n.|意志力|It takes willpower to say no to dessert.|對甜點說不需要意志力。
discipline|n.|紀律；自律|Learning a language takes discipline.|學語言需要自律。
temptation|n.|誘惑|I can't resist the temptation to check my phone.|我抗拒不了滑手機的誘惑。
trigger|n./v.|觸發點；引發|Stress is a trigger for my snacking.|壓力是我吃零食的觸發點。
incentive|n.|誘因；動力|A small prize can be a good incentive.|一個小獎品可以是很好的誘因。
craving|n.|強烈的渴望；嘴饞|I get a craving for something sweet at night.|我晚上會很想吃甜的。
mindset|n.|心態|Success starts with the right mindset.|成功從對的心態開始。
resolution|n.|新年新希望；決心|My New Year's resolution is to exercise more.|我的新年新希望是多運動。
streak|n.|連續紀錄|I'm on a thirty-day streak.|我已經連續三十天了。
brain|n.|大腦|Your brain needs sleep to form new habits.|大腦需要睡眠來養成新習慣。
patience|n.|耐心|Changing a habit takes patience.|改變習慣需要耐心。
slip up|phr.|破功；不小心犯錯|Don't give up if you slip up once.|破功一次不要就放棄。`,
ph:`Baby steps.|慢慢來，一小步一小步走。|You don't have to run a marathon. Baby steps.
Don't break the chain.|不要讓紀錄中斷。|I've practiced for ten days in a row. Don't break the chain.
I'm back on track.|我回到正軌了。|I missed a week, but I'm back on track.
I fell off the wagon.|我破功了。|I was doing so well, but I fell off the wagon last night.`,
g:{t:"習慣的觸發點：whenever / every time / once + 句子", p:"Whenever + 句子, 句子（每當……就……）｜Every time + 句子, 句子（每一次……都……）｜Once + 句子, 句子（一旦……就……）", e:"談習慣時，要說「在什麼情況下就會做什麼」。whenever 和 every time 都是「每當、每一次」：Whenever I'm stressed, I eat chips.。once 是「一旦……之後」，像一個開關被打開，後面的事就跟著發生：Once I start, I can't stop.。這三個說法後面都接完整的句子，而且就算在講未來，也用現在式，不用 will：Once I finish this, I'll call you.，不說 Once I will finish。",
x:`[Whenever I'm bored], I open the fridge.|我每次無聊就會去開冰箱。
[Every time I feel stressed], I go for a walk.|我每次覺得有壓力，就去散步。
[Once you start], it gets easier.|一旦開始了，就會越來越容易。`,
q:`___ I see chocolate, I have to buy it.|Whenever|Every|During|Whenever + 句子：每當……。Every 後面要加 time 才能接句子。
Once you ___ the habit, you won't even think about it.|build|will build|built|once 後面講未來的事也用現在式，不用 will。
Every ___ I try to study, my phone rings.|time|when|once|every time + 句子：每一次……。
Whenever she ___ nervous, she bites her nails.|feels|will feel|feeling|whenever 後面用現在式說習慣。
___ I finish dinner, I always want something sweet.|Once|Every|Whatever|Once + 句子：一旦……之後。Every 要加 time 才能接句子。`},
sh:`I slipped up again. I ate a whole bag of chips.|我又破功了。我吃了一整包洋芋片。
What was the trigger?|觸發點是什麼？
Stress. Whenever I work late, I get a craving for junk food.|壓力。我每次加班，就會很想吃垃圾食物。
Try keeping fruit on your desk instead.|試試看改在桌上放水果。
Good idea. Once I start eating chips, I can't stop.|好主意。我一旦開始吃洋芋片就停不下來。
Baby steps. You'll be back on track soon.|慢慢來。你很快就會回到正軌的。`,
sp:`說一個你想戒掉的壞習慣。什麼時候會發生？你打算怎麼改？|I want to stop checking my phone in bed. Whenever I can't sleep, I pick it up. Once I start scrolling, an hour is gone. My plan is to leave my phone in the living room. It takes discipline, but I'll take baby steps.
說一個你成功養成的好習慣。你是怎麼做到的？|I started running two years ago. At first, I had no willpower. So every time I finished a run, I gave myself a small treat. Now I'm on a long streak. If I slip up, I just get back on track the next day.`},

{id:149, goal:"能聽懂並說出委婉的話：不直接批評、不直接拒絕，用客氣的說法提出不同意見和壞消息。",
w:`indirect|adj.|間接的；拐彎抹角的|She gave me an indirect answer.|她給了我一個拐彎抹角的回答。
tactful|adj.|得體的；說話有分寸的|He found a tactful way to say no.|他找到一個得體的方式拒絕。
diplomatic|adj.|圓滑的；有外交手腕的|That was a very diplomatic answer.|那是一個非常圓滑的回答。
soften|v.|使柔和；緩和語氣|Add a smile to soften the message.|加上一個微笑，讓訊息柔和一點。
hint|n./v.|暗示|She kept dropping hints about her birthday.|她一直在暗示她的生日快到了。
imply|v.|暗指；意味著|Are you implying that it's my fault?|你是在暗指這是我的錯嗎？
sensitive|adj.|敏感的|Money is a sensitive topic in my family.|錢在我們家是敏感的話題。
perhaps|adv.|也許；或許|Perhaps we could try a different color.|也許我們可以試試別的顏色。
sugarcoat|v.|粉飾；把話說得好聽|Don't sugarcoat it. Tell me what you really think.|不要粉飾，告訴我你真正的想法。
white lie|n.|善意的謊言|I told a white lie to protect her feelings.|我說了一個善意的謊言，免得她難過。
straightforward|adj.|直截了當的；坦率的|Just be straightforward with me.|跟我直說就好。
harsh|adj.|嚴厲的；刺耳的|That sounded a little harsh.|那聽起來有點刺耳。`,
ph:`With all due respect, ...|恕我直言……|With all due respect, I think there's a better way.
I hate to bother you, but...|不好意思打擾你，不過……|I hate to bother you, but could you turn the music down?
No pressure.|不用有壓力；不勉強。|Let me know if you can come. No pressure.
I'll take a rain check.|這次先不了，改天吧。|I'm exhausted tonight. I'll take a rain check.`,
g:{t:"把話說得委婉：not exactly / not the best / might want to", p:"It's not exactly + 形容詞 / 名詞｜It's not the best + 名詞｜You might want to + 原形動詞｜I'm not sure (that) + 句子", e:"英文要說負面的話時，常常不直接用負面的字，而是把正面的字否定掉：不說 It's expensive，說 It's not exactly cheap；不說 It's a bad idea，說 It's not the best idea。要請對方改，不說 You should，而說 You might want to...。表示不同意時說 I'm not sure that works.。聽到這些說法要聽得出弦外之音：對方其實是在說「不好」「請你改」，只是說得客氣。",
x:`It's [not exactly] cheap.|這不算便宜。
That's [not the best] time to call.|那不是打電話的最佳時機。
You [might want to] check the numbers again.|你可能要再核對一次數字。`,
q:`The hotel was old and noisy. It wasn't ___ what we expected.|exactly|exact|exacting|not exactly + ...：用副詞 exactly。
You ___ want to save your work first.|might|are|must to|might want to 是很委婉的建議，其實是在說「你最好……」。
I'm not ___ that's a good idea.|sure|exactly|the best|I'm not sure (that) + 句子：委婉地表示不同意。
A: Is he a good cook? B: Well, he's not ___ a chef.|exactly|might|the best|not exactly a + 名詞：算不上是……。
You might want ___ that sentence. It sounds a little harsh.|to change|change|changing|might want 後面接 to + 原形動詞。`},
sh:`So, what do you think of my design?|那你覺得我的設計怎麼樣？
It's interesting. But the text is not exactly easy to read.|很有意思。不過字不算好讀。
Oh. Is it that bad?|喔。有那麼糟嗎？
No, not at all. You might want to make the text darker.|不會，一點也不。你可能要把字的顏色調深一點。
I'm not sure that works with the yellow background.|我不確定那樣配黃色背景行得通。
Fair enough. Perhaps we could try a white one.|也對。也許我們可以試試白色的。`,
sp:`同事的報告寫得太長又沒有重點。委婉地告訴他，並給一個建議。|Thanks for sharing your report. It's very detailed. It's not exactly short, though. You might want to cut the second part. I'm not sure the readers need all those numbers. Perhaps you could add a summary at the top.
朋友約你週末去爬山，但你不想去。委婉地拒絕，不要傷感情。|Thanks for asking me. Hiking sounds fun, but it's not the best weekend for me. I've had a long week, and I need some rest. I'll take a rain check. Perhaps we could go next month.`},

{id:150, goal:"檢核 141–149 課：談判、簡報、數據、領導、創業、社會議題、科學、習慣和委婉說法，確認你能在專業場合把重點說清楚。",
w:`expertise|n.|專業知識；專長|We need someone with expertise in marketing.|我們需要有行銷專長的人。
outcome|n.|結果；成果|We're happy with the outcome.|我們對結果很滿意。
target|n.|目標；指標|We hit our sales target this quarter.|我們這一季達到了業績目標。
implement|v.|實施；執行|We'll implement the new system in May.|我們五月會實施新系統。
crucial|adj.|關鍵的；至關重要的|Timing is crucial in this business.|時機在這一行至關重要。
essential|adj.|必要的；不可或缺的|Good communication is essential for teamwork.|良好的溝通對團隊合作不可或缺。
emphasize|v.|強調|She emphasized the importance of safety.|她強調安全的重要性。
in terms of|phr.|就……而言|In terms of cost, the second option is better.|就成本而言，第二個方案比較好。
feasible|adj.|可行的|Is the plan feasible with our budget?|以我們的預算，這個計畫可行嗎？
timeline|n.|時程；時間表|What's the timeline for this project?|這個專案的時程是怎麼排的？
insight|n.|洞察；深入的見解|The survey gave us useful insights.|這份問卷給了我們有用的見解。
input|n.|意見；提供的想法|I'd like your input on this.|我想聽聽你對這件事的意見。`,
ph:`Let me walk you through it.|我一步一步說明給你聽。|It looks complicated, but let me walk you through it.
Let's circle back to that.|這個我們晚點再回來談。|Good question. Let's circle back to that after the break.
Let's not reinvent the wheel.|我們不要重新發明輪子（有現成的就別重做）。|There's already a template. Let's not reinvent the wheel.
Let's get the ball rolling.|我們開始動起來吧。|We've talked enough. Let's get the ball rolling.`,
g:{t:"強調句：It is / was ... that ...", p:"It is / was + 要強調的部分 + that + 句子其他部分｜It was + 人 + who / that...｜It wasn't until + 時間 + that...", e:"想把句子裡的某一個部分特別點出來，可以用 It is / was ... that ... 把它框起來。原句 Price matters most. 變成 It's price that matters most.（最重要的就是價格），重點落在 price。可以強調人、時間、地點、原因：It was Amy who found the mistake.、It was in May that sales dropped.。常用的還有 It wasn't until... that...（直到……才……）：It wasn't until Friday that we got the answer.。之前學過的 What I need is... 也是強調，兩種可以交替使用。",
x:`[It's the timing that] worries me.|讓我擔心的是時機。
[It was the design team who] found the problem.|發現問題的是設計團隊。
[It wasn't until last week that] we saw the results.|直到上星期我們才看到結果。`,
q:`It was the price ___ changed their minds.|that|what|it|強調句：It was + 重點 + that + 句子其他部分。
It ___ in March that we launched the product, not in May.|was|is being|were|講過去的事用 It was ... that ...。
It was my manager ___ suggested the idea.|who|whom|what|強調的是人，可以用 who 或 that。
It wasn't ___ I read the report that I understood the problem.|until|by|since|It wasn't until... that...：直到……才……。
It's customer service ___ makes the difference.|that|who|this|強調的不是人，用 that。`},
sh:`It's the timeline that worries me.|讓我擔心的是時程。
Why? Is six months not feasible?|為什麼？六個月不可行嗎？
Not with our current team. It's expertise that we're missing.|以我們目前的團隊不行。我們缺的是專業。
I see. What if we hired two more engineers?|我懂了。假如我們多請兩位工程師呢？
That would help. Let me walk you through the costs.|那會有幫助。我一步一步跟你說明成本。
Great. Let's get the ball rolling.|太好了。我們開始動起來吧。`,
sp:`你的專案進度落後。向主管說明最關鍵的問題是什麼，並提出下一步。|It's the timeline that worries me most. We're two weeks behind. It wasn't until Monday that we found the problem. In terms of budget, we're still fine. I suggest adding one more person. Let me walk you through the new plan.
回顧這十課。用強調句說出你學到最有用的三件事。|It's the negotiation phrases that I use most. It was the lesson on data that helped me at work. And it's practice that makes the difference. Now I feel ready for a real meeting in English.`,
test:[141,142,143,144,145,146,147,148,149]},

{id:151, goal:"能在起衝突的時候把話說開：不指責對方、說出自己的感受和需要、聽對方的說法，最後和好。",
w:`fall out|phr.|鬧翻；吵架失和|I don't want to fall out with her over money.|我不想為了錢跟她鬧翻。
tension|n.|緊繃的氣氛；緊張關係|You could feel the tension in the room.|你感覺得到房間裡緊繃的氣氛。
resolve|v.|解決；化解|We resolved the problem by talking it over.|我們把事情談開，問題就解決了。
grudge|n.|怨恨；心結|He still holds a grudge against me.|他到現在對我還有心結。
accuse|v.|指責；指控|Don't accuse me of something I didn't do.|不要拿我沒做的事來指責我。
defensive|adj.|防衛心重的；急著辯解的|He gets defensive when I ask about it.|我一問到這件事，他就急著辯解。
confront|v.|當面對質；正面面對|I decided to confront him about the lie.|我決定當面問他說謊的事。
frustrated|adj.|氣惱的；感到挫折的|I get frustrated when nobody listens.|沒有人聽的時候，我會很氣惱。
empathy|n.|同理心|A little empathy goes a long way.|一點點同理心就很有用。
overreact|v.|反應過度|I'm sorry. I overreacted.|對不起，我反應過度了。
escalate|v.|升高；越演越烈|The argument escalated quickly.|爭吵很快就越演越烈。
back down|phr.|退讓；認輸|Neither of us wanted to back down.|我們兩個都不想退讓。`,
ph:`Let's clear the air.|我們把話說開吧。|Things have been strange between us. Let's clear the air.
That came out wrong.|我剛剛說錯話了；我不是那個意思。|Sorry, that came out wrong. Let me try again.
No hard feelings.|我沒有放在心上；別介意。|I know you were stressed. No hard feelings.
Can we start over?|我們可以重新來過嗎？|I don't want to fight. Can we start over?`,
g:{t:"不指責地說出需要：I feel ... when ... / I'd appreciate it if you + 過去式", p:"I feel + 形容詞 + when + 句子｜I'd appreciate it if you + 過去式 / could + 原形動詞｜It would help if you + 過去式", e:"起衝突時，用 You always... 開頭聽起來像指責，對方會馬上防衛。改用 I 開頭說自己的感受：I feel ignored when you look at your phone.（你看手機的時候，我覺得被忽略）。接著客氣地提出具體的要求：I'd appreciate it if you put your phone away.。注意三件事：appreciate 後面要有 it；if 後面的動詞用過去式，這是客氣，不是在講過去；也可以說 if you could + 原形動詞。",
x:`[I feel hurt when] you cancel at the last minute.|你臨時取消的時候，我覺得很受傷。
[I'd appreciate it if you] told me earlier.|如果你早一點告訴我，我會很感謝。
[It would help if you] listened first.|如果你先聽我說，會很有幫助。`,
q:`I feel frustrated ___ you interrupt me.|when|what|during|I feel + 形容詞 + when + 句子。
I'd appreciate ___ if you called before coming over.|it|that|you|appreciate 後面要先接 it，再接 if。
I'd appreciate it if you ___ the door when you leave.|locked|will lock|locking|if 後面用過去式，表示客氣的請求。
It would help if you ___ me know in advance.|let|will let|letting|It would help if you + 過去式；let 的過去式還是 let。
I feel ___ when my ideas are ignored in meetings.|disappointed|disappointing|disappoint|說自己的感受用 -ed 形容詞：disappointed。`},
sh:`Can we talk? I think we need to clear the air.|我們可以談談嗎？我覺得我們需要把話說開。
Sure. What's on your mind?|好啊。你在想什麼？
I feel left out when you make plans without me.|你沒找我就做了安排的時候，我覺得被冷落。
I'm sorry. I didn't realize you felt that way.|對不起。我不知道你有這種感覺。
I'd appreciate it if you asked me first next time.|下次如果你先問我，我會很感謝。
I will. No hard feelings?|我會的。那我們沒事了吧？`,
sp:`室友常常把髒碗盤留在水槽好幾天。用不指責的方式跟他談。|Can we talk for a minute? I feel stressed when the dishes stay in the sink for days. I know you're busy, and I'm not accusing you. I'd appreciate it if you washed them the same day. It would help if we made a simple schedule.
你昨天對朋友說了很重的話，今天想跟他和好。|I want to clear the air about yesterday. What I said came out wrong. I was tired, and I overreacted. I'm really sorry. I don't want to hold a grudge. Can we start over?`},

{id:152, goal:"能談法律和規定：什麼合法、什麼違法、違反了會怎樣，並向外國朋友說明這裡的規定。",
w:`law|n.|法律|It's against the law to drive without a license.|無照駕駛是違法的。
legal|adj.|合法的；法律上的|Is it legal to park here overnight?|在這裡停過夜合法嗎？
illegal|adj.|違法的；非法的|Downloading that movie is illegal.|下載那部電影是違法的。
regulation|n.|法規；規章|There are strict regulations on food safety.|食品安全有嚴格的法規。
ban|n./v.|禁令；禁止|The city banned plastic straws.|市政府禁用塑膠吸管。
court|n.|法院；法庭|The case went to court last month.|這個案子上個月進了法院。
lawyer|n.|律師|You should talk to a lawyer first.|你應該先找律師談談。
guilty|adj.|有罪的；內疚的|The court found him guilty.|法院判他有罪。
arrest|v.|逮捕|The police arrested two people last night.|警方昨晚逮捕了兩個人。
sue|v.|控告；提告|She's suing the company for unfair treatment.|她正在控告公司的不公平對待。
obey|v.|遵守；服從|Drivers must obey the speed limit.|駕駛人必須遵守速限。
loophole|n.|漏洞|They found a loophole in the tax law.|他們在稅法裡找到一個漏洞。`,
ph:`It's against the law.|這是違法的。|You can't sell that here. It's against the law.
Rules are rules.|規定就是規定。|I know it's only five minutes late, but rules are rules.
He got away with it.|他逃過了處罰。|He cheated on the test, and he got away with it.
That's no excuse.|那不是藉口。|You didn't know? That's no excuse.`,
g:{t:"規定與處罰：be required to / be banned from + -ing / be fined for + -ing", p:"be required to + 原形動詞（依規定必須）｜be banned from + 動詞-ing（被禁止）｜be fined for + 動詞-ing（因為……被罰款）", e:"說法律和規定時常用被動式，因為重點是「誰被要求、誰被禁止」，不是誰定的規定。三個常用的搭配要連介系詞一起記：be required to + 原形動詞（依規定必須做）、be banned from + 動詞-ing（被禁止做）、be fined for + 動詞-ing（因為做了某事被罰錢）。例如 Drivers are required to wear seat belts.、He was banned from driving for a year.、She was fined for parking on the sidewalk.。",
x:`All passengers [are required to wear] seat belts.|所有乘客都必須繫安全帶。
He [was banned from driving] for a year.|他被禁止開車一年。
She [was fined for parking] in a bus lane.|她因為停在公車專用道被罰款。`,
q:`Visitors are required ___ their ID at the entrance.|to show|showing|show|be required to + 原形動詞。
He was banned ___ entering the stadium for life.|from|for|to|be banned from + 動詞-ing。
I was fined ___ riding my scooter without a helmet.|for|from|by|be fined for + 動詞-ing：因為……被罰款。
In some places, people ___ banned from smoking in parks.|are|is|do|主詞 people 是複數，被動式用 are banned。
Restaurants are required ___ their kitchens clean.|to keep|keeping|kept|be required to + 原形動詞。`},
sh:`I was fined for eating on the subway yesterday.|我昨天因為在捷運上吃東西被罰款。
Seriously? Is that illegal here?|真的假的？那在這裡違法嗎？
Yes. You're not allowed to eat or drink on the subway.|對啊。捷運上不能吃東西或喝飲料。
How much did you have to pay?|你被罰了多少？
Fifteen hundred. I said I didn't know, but the officer said rules are rules.|一千五。我說我不知道，可是站務人員說規定就是規定。
Well, that's no excuse. At least you'll remember next time.|嗯，那不是藉口。至少你下次會記得。`,
sp:`向剛到台灣的外國朋友介紹三個這裡的規定，以及違反了會怎樣。|Let me tell you a few rules. First, you're not allowed to eat or drink on the subway. You can be fined for that. Second, scooter riders are required to wear helmets. Third, smoking is banned in restaurants. Rules are rules, so be careful.
你覺得哪一條規定應該改？說出理由。|I think the law on electric scooters should change. Right now, people ride them on the sidewalk, and nobody gets fined. Riders should be required to use the bike lane. It's not about punishing people. It's about keeping everyone safe.`},

{id:153, goal:"能談藝術和設計作品：描述你看到的畫面、它讓你想到什麼、你喜不喜歡，並說明好設計好在哪裡。",
w:`portrait|n.|肖像；人像|She painted a portrait of her grandmother.|她畫了一幅祖母的肖像。
landscape|n.|風景畫；風景|I prefer landscapes to portraits.|比起肖像，我比較喜歡風景畫。
abstract|adj.|抽象的|I don't really understand abstract art.|我不太懂抽象藝術。
sketch|n./v.|素描；草圖|He drew a quick sketch on a napkin.|他在餐巾紙上很快畫了一張草圖。
design|n./v.|設計|I love the design of this chair.|我很喜歡這張椅子的設計。
logo|n.|標誌；商標|The new logo is simple and clean.|新的標誌簡單又俐落。
layout|n.|版面配置；格局|The layout of the page is confusing.|這一頁的版面配置讓人看不懂。
pattern|n.|圖案；花紋|I like the pattern on your scarf.|我喜歡你圍巾上的花紋。
shape|n.|形狀|The building has an unusual shape.|這棟建築的形狀很特別。
vivid|adj.|鮮豔的；生動的|The colors in this painting are so vivid.|這幅畫的顏色好鮮豔。
eye-catching|adj.|吸睛的；引人注目的|The poster is really eye-catching.|這張海報真的很吸睛。
elegant|adj.|優雅的；典雅的|It's a simple but elegant solution.|這是一個簡單又優雅的解法。`,
ph:`It speaks to me.|它很打動我。|I love this one. It speaks to me.
Beauty is in the eye of the beholder.|美不美因人而異。|You hate it and I love it. Beauty is in the eye of the beholder.
What's it supposed to be?|這到底是在畫什麼？|I see lines and circles. What's it supposed to be?
I don't get it.|我看不懂。|Everyone says it's a masterpiece, but I don't get it.`,
g:{t:"看起來好像：look like + 名詞 / look as if + 句子 / remind me of", p:"look + 形容詞｜look like + 名詞｜look as if / as though + 句子｜remind + 人 + of + 名詞", e:"描述畫面時，look 後面怎麼接要看後面是什麼。接形容詞：It looks sad.。接名詞要加 like：It looks like a bird.。接完整的句子用 as if 或 as though：It looks as if it's going to rain.（口語也常說 It looks like it's going to rain.）。要說「讓我想到……」用 remind + 人 + of：This painting reminds me of my hometown.，不能漏掉 of。",
x:`From here, it [looks like] a face.|從這裡看，它像一張臉。
She [looks as if] she's about to cry.|她看起來好像快哭了。
This song [reminds me of] high school.|這首歌讓我想起高中。`,
q:`That cloud looks ___ a dragon.|like|as|as if|後面接名詞（a dragon），用 look like。
The man in the painting looks ___ he hasn't slept for days.|as if|as|alike|後面接完整的句子，用 as if。
This logo reminds me ___ an old movie poster.|of|with|to|remind + 人 + of + 名詞。
The colors look ___ in this light.|different|like different|as if different|look 後面直接接形容詞，不加 like。
It looks as ___ someone painted it in five minutes.|if|like|of|as if + 句子：看起來好像……。`},
sh:`What do you think of this painting?|你覺得這幅畫怎麼樣？
Honestly, I don't get it. What's it supposed to be?|老實說，我看不懂。這到底是在畫什麼？
To me, it looks like a city at night.|我覺得它看起來像夜晚的城市。
Really? It looks as if someone spilled paint on it.|真的嗎？它看起來好像有人把顏料打翻在上面。
Ha! Well, it reminds me of the view from my old apartment.|哈！嗯，它讓我想起我以前公寓看出去的景色。
I guess beauty is in the eye of the beholder.|看來美不美真的因人而異。`,
sp:`描述一幅你喜歡的畫、照片或海報。畫面裡有什麼？它讓你想到什麼？|There's a photo on my wall that I love. It shows an old street on a rainy night. The lights look like stars on the wet road. It reminds me of walking home with my grandfather. It's simple, but it speaks to me.
說一個你覺得設計得很好的東西。好在哪裡？|I really like the design of my water bottle. The shape is simple, and it fits in one hand. The logo is small and elegant. It looks as if it costs a lot, but it was cheap. Good design is easy to use and nice to look at.`},

{id:154, goal:"能談經濟和物價：景氣好壞、物價上漲對生活的影響，並拿不同的時間、地方或族群來對照。",
w:`recession|n.|經濟衰退；不景氣|Many people lost their jobs during the recession.|不景氣的時候很多人失業。
growth|n.|成長|Economic growth has slowed down this year.|今年經濟成長趨緩。
consumer|n.|消費者|Consumers are spending less on eating out.|消費者花在外食上的錢變少了。
demand|n.|需求|There's a huge demand for small apartments.|小坪數公寓的需求很大。
supply|n.|供應；供給|The supply of eggs is running low.|雞蛋的供應量快不夠了。
layoff|n.|裁員|The company announced another round of layoffs.|公司宣布了新一波裁員。
paycheck|n.|薪水；薪資支票|Half of my paycheck goes to rent.|我的薪水有一半拿去付房租。
household|n.|家庭；一戶|Most households have two incomes now.|現在大部分的家庭都是雙薪。
middle class|n.|中產階級|The middle class is getting smaller.|中產階級越來越少。
cut back|phr.|縮減；節省開支|We've cut back on eating out.|我們減少了外食的次數。
make ends meet|phr.|收支平衡；勉強維持生活|It's hard to make ends meet on one salary.|靠一份薪水很難維持生活。
sky-high|adj.|高得嚇人的；天價的|Rents in the city are sky-high.|市區的房租高得嚇人。`,
ph:`Prices are through the roof.|物價漲翻天了。|Have you bought eggs lately? Prices are through the roof.
Times are tough.|現在日子不好過。|A lot of shops are closing. Times are tough.
We need to tighten our belts.|我們得勒緊褲帶了。|My hours were cut, so we need to tighten our belts.
I'm living paycheck to paycheck.|我每個月都剛好花光，存不到錢。|I can't save anything. I'm living paycheck to paycheck.`,
g:{t:"拿兩邊來對照：compared with / while / whereas", p:"Compared with + 名詞, 句子｜句子, while + 句子｜句子, whereas + 句子（較正式）", e:"要把兩個時間、地方或族群放在一起比，可以用 compared with（和……相比），後面接名詞：Compared with last year, prices are much higher.。compared to 也通用。while 和 whereas 用來連接兩個形成對比的句子，意思是「而……卻……」：Rents keep rising, while wages stay the same.。whereas 比較正式，常出現在報告和新聞裡。注意這裡的 while 不是「當……的時候」，而是對比。",
x:`[Compared with] last year, food costs a lot more.|和去年相比，食物貴了很多。
Rents keep rising, [while] wages stay the same.|房租一直漲，而薪水卻沒有變。
The rich save more, [whereas] the poor spend almost everything.|有錢人存得多，而窮人幾乎把錢都花光。`,
q:`___ with ten years ago, houses are twice as expensive.|Compared|Compare|Comparison|Compared with + 名詞：和……相比。
Prices went up by five percent, ___ salaries only went up by one.|while|during|compared|連接兩個對比的句子，用 while。
Compared ___ Tokyo, eating out here is cheap.|with|than|from|compared 後面接 with 或 to，不接 than。
Young people rent, ___ their parents' generation owned homes.|whereas|compared|despite|whereas 連接兩個對比的句子。
Compared with last month, sales ___ much better.|are|are more|is|sales 是複數，動詞用 are；much better 已經是比較級，不用再加 more。`},
sh:`Prices are through the roof these days.|最近物價漲翻天了。
Tell me about it. Compared with last year, my lunch costs thirty percent more.|就是啊。和去年相比，我的午餐貴了三成。
And my paycheck hasn't changed at all.|而且我的薪水完全沒變。
Same here. Prices keep rising, while wages stay flat.|我也是。物價一直漲，而薪水卻停在原地。
So how do you make ends meet?|那你怎麼維持生活？
I've cut back on eating out. I cook at home now.|我減少外食了，現在都在家煮。`,
sp:`比較現在和五年前的物價。舉兩個例子，並說這對你的生活有什麼影響。|Compared with five years ago, everything costs more. A bowl of beef noodles was about one hundred back then, whereas now it's one hundred and sixty. My rent has gone up too, while my salary is almost the same. I've cut back on shopping to make ends meet.
說說你們家怎麼因應物價上漲。|Times are tough, so my household has changed a few habits. We cook at home more, and we buy things on sale. We also cut back on trips abroad. Compared with other families, we're still lucky. But we do need to tighten our belts.`},

{id:155, goal:"能談怎麼當一個負責任的旅人：避開人潮、尊重當地、減少垃圾和碳排，並說出「早就該改變了」。",
w:`sustainable|adj.|永續的；可持續的|We need a more sustainable way to travel.|我們需要更永續的旅行方式。
eco-friendly|adj.|環保的；對環境友善的|We stayed at an eco-friendly hotel.|我們住在一間環保旅館。
carbon footprint|n.|碳足跡|Taking the train lowers your carbon footprint.|搭火車可以降低你的碳足跡。
overtourism|n.|過度觀光|Overtourism is ruining the old town.|過度觀光正在毀掉這座老城。
wildlife|n.|野生動物|Please don't feed the wildlife.|請不要餵食野生動物。
national park|n.|國家公園|We hiked in a national park for three days.|我們在國家公園健行了三天。
single-use|adj.|一次性的；用完即丟的|The hotel stopped using single-use plastic.|這家旅館不再使用一次性塑膠。
off-season|n./adj.|淡季；淡季的|Flights are cheaper in the off-season.|淡季的機票比較便宜。
preserve|v.|保存；維護|They're trying to preserve the old buildings.|他們努力保存這些老建築。
litter|n./v.|垃圾；亂丟垃圾|Don't litter on the trail.|不要在步道上亂丟垃圾。
homestay|n.|寄宿家庭；住在當地人家裡|We chose a homestay to meet local people.|我們選擇住在當地人家裡，好認識當地人。
tourist trap|n.|專坑觀光客的地方|That market is a tourist trap.|那個市場專坑觀光客。`,
ph:`Leave no trace.|不留下任何痕跡。|When you camp, remember the rule. Leave no trace.
Go where the locals go.|去當地人會去的地方。|Skip the famous places. Go where the locals go.
Travel light.|輕裝旅行。|You don't need three pairs of shoes. Travel light.
Leave it better than you found it.|離開時讓它比你來的時候更好。|We picked up some trash on the beach. Leave it better than you found it.`,
g:{t:"該是……的時候了：It's time to... / It's time + 主詞 + 過去式", p:"It's time to + 原形動詞｜It's time for + 名詞｜It's (about / high) time + 主詞 + 過去式", e:"It's time to + 原形動詞是「該……了」：It's time to go.。如果要說「某人早就該做某件事了」（帶一點催促或不滿），用 It's time + 主詞 + 過去式：It's time we changed the way we travel.。這裡的過去式不是在講過去，而是表示「現在還沒做、但應該做了」，和 I wish + 過去式是同一種用法。加上 about 或 high 語氣更強：It's about time you took a break.（你早就該休息了）。",
x:`[It's time to] rethink how we travel.|該重新想想我們怎麼旅行了。
[It's time we stopped] using plastic bottles.|我們早就該停止使用寶特瓶了。
[It's about time they did] something.|他們早就該做點什麼了。`,
q:`It's time ___ our habits.|to change|change|changed|It's time to + 原形動詞。
It's time we ___ the train instead of flying.|took|will take|taking|It's time + 主詞 + 過去式：早就該做了。
It's about time the city ___ more bike lanes.|built|will build|is build|It's about time + 主詞 + 過去式。
It's time ___ a change.|for|to|of|It's time for + 名詞。
It's high time you ___ a vacation. You look exhausted.|had|will have|having|It's high time + 主詞 + 過去式，語氣更強。`},
sh:`It's time we changed the way we travel.|我們早就該改變旅行的方式了。
What do you mean?|什麼意思？
Last summer, the beach was covered in litter. It was heartbreaking.|去年夏天，海灘上到處都是垃圾，看了很難過。
I know. Overtourism is a real problem. So what's your plan?|我知道。過度觀光真的是個問題。那你打算怎麼做？
Go in the off-season, stay at a homestay, and go where the locals go.|淡季去、住在當地人家裡，然後去當地人會去的地方。
I like that. It's time to try something different.|我喜歡。是該試點不一樣的了。`,
sp:`說說你下次旅行會怎麼做，才能對當地和環境更友善。說三件事。|Next time, I'll travel in the off-season to avoid the crowds. I'll take the train instead of flying to lower my carbon footprint. I'll bring my own bottle and avoid single-use plastic. And I'll stay at a homestay so my money goes to local people.
你去過一個被觀光客擠爆的地方嗎？說說你看到什麼、你覺得該怎麼辦。|I once visited a famous old street on a holiday. It was so crowded that I couldn't even walk. Most shops were tourist traps, and there was litter everywhere. It's time the city limited the number of visitors. It's time for all of us to travel more carefully.`},

{id:156, goal:"能從店家的角度談餐飲業：人手、尖峰時段、衛生檢查和口碑，並用分詞把「哪一個」說得更精簡。",
w:`chef|n.|主廚；廚師|The chef trained in France for five years.|這位主廚在法國受訓了五年。
server|n.|服務生；外場人員|Our server was friendly and fast.|我們的服務生親切又俐落。
lunch rush|n.|午餐尖峰時段|We need more servers for the lunch rush.|午餐尖峰時段我們需要更多服務生。
hygiene|n.|衛生|Hygiene is the most important thing in a kitchen.|衛生是廚房裡最重要的事。
inspection|n.|檢查；稽查|We passed the health inspection last week.|我們上星期通過了衛生檢查。
signature dish|n.|招牌菜|The beef noodle soup is their signature dish.|牛肉麵是他們的招牌菜。
understaffed|adj.|人手不足的|We're understaffed on weekends.|我們週末人手不足。
word of mouth|n.|口碑；口耳相傳|Most of our customers come by word of mouth.|我們大部分的客人都是口耳相傳來的。
franchise|n.|加盟店；連鎖加盟|He owns three franchises in the city.|他在市區有三家加盟店。
catering|n.|外燴|We do catering for weddings and parties.|我們有做婚禮和派對的外燴。
close down|phr.|歇業；結束營業|The cafe closed down after ten years.|那家咖啡店開了十年後歇業了。
no-show|n.|訂位卻沒來的客人|We had five no-shows last night.|昨晚有五組訂位的客人沒來。`,
ph:`We're fully booked.|我們訂位全滿了。|Sorry, we're fully booked tonight.
The customer is always right.|顧客永遠是對的。|Just give him a new one. The customer is always right.
It's on the house.|這個本店招待。|Sorry for the long wait. Here's a dessert. It's on the house.
Coming right up.|馬上來。|Two iced teas? Coming right up.`,
g:{t:"用分詞說明名詞：the dishes served here / people waiting in line", p:"名詞 + 動詞-ing（主動：正在做的）｜名詞 + 過去分詞（被動：被……的）｜等於省略了 who is / that are", e:"要說明是「哪一個」名詞，除了用 who / that 子句，還可以直接在名詞後面接分詞，句子更精簡。主動的用動詞-ing：the people waiting outside = the people who are waiting outside（在外面等的人）。被動的用過去分詞：the dishes served here = the dishes that are served here（這裡供應的菜）。判斷方法：名詞是「自己做」這個動作就用 -ing，是「被做」就用過去分詞。",
x:`The people [waiting outside] have a reservation.|在外面等的那些人有訂位。
All the vegetables [used here] are local.|這裡用的蔬菜都是本地的。
The woman [taking orders] is the owner.|正在幫客人點餐的那位女士是老闆。`,
q:`The fish ___ in this restaurant comes from the local market.|served|serving|serve|魚是「被供應」的，用過去分詞 served。
The customers ___ by the window asked for the bill.|sitting|sit|sits|客人自己坐著，是主動，用 sitting。
Most of the bread ___ here is baked in the morning.|sold|selling|sells|麵包是「被賣」的，用過去分詞 sold。
Who's the man ___ to the chef?|talking|talked|talks|那個人自己在說話，用 talking。
We only use noodles ___ in our own kitchen.|made|making|make|麵是「被做出來」的，用過去分詞 made。`},
sh:`Sorry, we're fully booked tonight.|不好意思，我們今晚訂位全滿了。
Really? What about the people waiting outside?|真的嗎？那在外面等的那些人呢？
They all have reservations made last week.|他們都是上星期就訂好位的。
I see. Is there anything you can do?|這樣啊。有沒有什麼辦法？
The table booked for seven thirty is still empty. I can give you one hour.|訂七點半的那一桌還沒到，我可以給你們一個小時。
Perfect. We'll have the signature dish, please.|太好了。那我們要點招牌菜，麻煩了。`,
sp:`假設你開了一家小餐廳。介紹你的店：賣什麼、招牌菜、客人怎麼知道你們。|I run a small noodle shop near the station. All the noodles served here are made by hand every morning. Our signature dish is spicy beef noodles. We don't advertise. Most people eating here heard about us by word of mouth.
說說你覺得開餐廳最難的三件事。|First, it's hard to find good staff. Many restaurants are understaffed, especially on weekends. Second, hygiene takes a lot of work, and you never know when an inspection is coming. Third, rent is high. Many places opened last year have already closed down.`},

{id:157, goal:"能談在國外生活的經驗：手續、適應、想家和歸屬感，並說出不管多難你都會怎麼做。",
w:`immigrant|n.|移民（指人）|My grandparents were immigrants.|我的祖父母是移民。
expat|n.|旅居國外的人；外派人員|There's a big expat community in the city.|這個城市有很大的外國人社群。
citizenship|n.|公民身分；國籍|She applied for citizenship last year.|她去年申請了公民身分。
work permit|n.|工作許可證|You need a work permit to get a job here.|你要有工作許可證才能在這裡工作。
adjust|v.|調適；習慣新環境|It took me a year to adjust to the weather.|我花了一年才習慣這裡的天氣。
fit in|phr.|融入|At first, I found it hard to fit in.|一開始我覺得很難融入。
belong|v.|屬於；有歸屬感|I finally feel like I belong here.|我終於覺得自己屬於這裡。
settle in|phr.|安頓下來|How are you settling in?|你安頓得怎麼樣了？
identity|n.|身分認同；身分|Language is a big part of my identity.|語言是我身分認同裡很重要的一部分。
roots|n.|根；出身|I never forget my roots.|我從來不會忘記自己的根。
outsider|n.|外人；局外人|I felt like an outsider for the first few months.|頭幾個月我覺得自己像個外人。
relocate|v.|搬遷；調派到外地|The company relocated him to Singapore.|公司把他調派到新加坡。`,
ph:`It was a big adjustment.|那需要很大的調適。|I moved from a small town to a huge city. It was a big adjustment.
Home is where the heart is.|心在哪裡，家就在哪裡。|I've lived in five countries. Home is where the heart is.
I feel like a fish out of water.|我覺得渾身不自在。|Everyone speaks so fast. I feel like a fish out of water.
It grows on you.|你會漸漸喜歡上它。|I didn't like the food at first, but it grows on you.`,
g:{t:"不管怎樣都：even if / no matter what / no matter how", p:"Even if + 句子, 句子（就算……也……）｜No matter what / where / who + 句子, 句子（不管……都……）｜No matter how + 形容詞 + 主詞 + 動詞, 句子（不管多……都……）", e:"even if 是「就算……也……」，後面說的事不一定是真的：Even if it's hard, I'll stay.。它和 even though 不同：even though 後面是事實（雖然真的很難）。no matter 加疑問詞是「不管……都……」：No matter what happens, call me.、No matter where I live, I miss my mom's cooking.。no matter how 後面要先接形容詞或副詞：No matter how busy I am, I call home every week.，不能說 No matter how I am busy。這些句子講未來也用現在式。",
x:`[Even if] I get homesick, I won't give up.|就算我想家，我也不會放棄。
[No matter where] I live, I'll never forget my roots.|不管住在哪裡，我都不會忘記自己的根。
[No matter how hard] it gets, I'm staying.|不管變得多難，我都要留下來。`,
q:`___ it rains tomorrow, we're still going.|Even if|Even|No matter|even if + 句子：就算……也……。Even 不能單獨接句子。
No matter ___ I go, I always look for a night market.|where|which|even|no matter where：不管去哪裡。
No matter how ___, she calls her parents every Sunday.|busy she is|she is busy|is she busy|no matter how 後面先接形容詞，再接主詞和動詞。
Even if they ___ me the job, I won't take it.|offer|will offer|offering|even if 後面講未來的事用現在式。
No matter ___ happens, you can always come home.|what|how|if|no matter what happens：不管發生什麼事。`},
sh:`How are you settling in?|你安頓得怎麼樣了？
Slowly. Sometimes I still feel like a fish out of water.|慢慢來。有時候我還是覺得渾身不自在。
That's normal. Moving abroad is a big adjustment.|那很正常。搬到國外需要很大的調適。
I know. No matter how hard I try, I can't understand the jokes.|我知道。不管我多努力，就是聽不懂他們的笑話。
Give it time. Even if it feels strange now, it grows on you.|給它一點時間。就算現在覺得奇怪，你也會漸漸喜歡上的。
I hope so. I do want to belong here.|希望如此。我真的很想屬於這裡。`,
sp:`假設你明年要搬到另一個國家生活。說說你最擔心什麼，以及你打算怎麼適應。|I worry about making friends. At first, I'll probably feel like an outsider. But no matter how shy I feel, I'll join a club or a class. Even if my English isn't perfect, I'll keep talking to people. In time, I think I'll fit in.
你認識搬到國外的親友，或是搬來台灣的外國人嗎？說說他們的經驗。|My cousin relocated to Germany three years ago. At first, it was a big adjustment. She couldn't speak the language, and the winters were dark. But the country grew on her. Now she has a work permit and good friends. No matter where she lives, she still cooks Taiwanese food every week.`},

{id:158, goal:"能談線上學習：選課、上課方式、遇到的技術問題，並比較線上和實體課的優缺點。",
w:`online course|n.|線上課程|I'm taking an online course in design.|我在上一門線上設計課。
tutor|n.|家教；個別指導老師|I practice speaking with a tutor twice a week.|我每個星期和家教練兩次口說。
instructor|n.|講師；指導員|The instructor answers questions after class.|講師下課後會回答問題。
quiz|n.|小考；小測驗|There's a short quiz at the end of each unit.|每個單元的最後都有小測驗。
certificate|n.|證書|You get a certificate when you finish.|完成之後會拿到證書。
enroll|v.|註冊；報名（課程）|I enrolled in a coding class.|我報名了一門程式課。
fall behind|phr.|落後；跟不上進度|If you miss a week, you fall behind quickly.|缺一個星期的課，很快就會跟不上。
self-paced|adj.|可自訂進度的|The course is self-paced, so there's no rush.|這門課可以自訂進度，所以不用急。
interactive|adj.|互動式的|The lessons are short and interactive.|課程又短又有互動。
in person|phr.|親自；面對面|I learn better in person.|我面對面學得比較好。
participate|v.|參與|Everyone is expected to participate in the discussion.|每個人都要參與討論。
submit|v.|繳交；提交|Please submit your homework by Sunday night.|請在星期天晚上之前交作業。`,
ph:`You're on mute.|你開了靜音。|We can't hear you. You're on mute.
Can you see my screen?|你們看得到我的畫面嗎？|I'm sharing it now. Can you see my screen?
My connection is unstable.|我的網路不穩。|Sorry, you keep freezing. My connection is unstable.
I'll catch up later.|我晚點再補上進度。|I have to leave early today. I'll catch up later.`,
g:{t:"成對的連接詞：either ... or / neither ... nor / not only ... but also", p:"either A or B（不是 A 就是 B）｜neither A nor B（A 和 B 都不）｜not only A but also B（不只 A，還 B）", e:"這三組連接詞都是成對出現，前後要接同一類的東西（兩個名詞、兩個動詞或兩個形容詞）。either ... or ... 是二選一：You can either watch it now or watch the recording.。neither ... nor ... 是兩個都否定，句子裡不要再加 not：The course is neither cheap nor easy.。not only ... but also ... 是「不只……而且……」，用來加強語氣：It's not only free but also fun.。口語裡 also 常常省略。",
x:`You can [either join now or watch later].|你可以現在加入，也可以之後再看。
The app is [neither fast nor stable].|這個 App 既不快也不穩。
She's [not only a teacher but also] a friend.|她不只是老師，也是朋友。`,
q:`You can either pay monthly ___ pay for the whole year.|or|nor|and|either 和 or 成對。
The course was neither interesting ___ useful.|nor|or|but|neither 和 nor 成對。
He's not only a great instructor ___ a best-selling author.|but also|and also|or also|not only 和 but also 成對。
___ my laptop nor my phone could open the file.|Neither|Either|Not only|後面有 nor，前面用 Neither。
I can't decide. I'll ___ take the design class or learn to code.|either|neither|not only|後面是 or，表示二選一，用 either。`},
sh:`Sorry, you're on mute.|不好意思，你開了靜音。
Oops. Can you hear me now?|哎呀。現在聽得到嗎？
Yes. So, how do you like the course?|可以。那你覺得這門課怎麼樣？
It's not only interactive but also self-paced. I love it.|它不只有互動，還可以自訂進度。我很喜歡。
Lucky you. Mine is neither fun nor useful.|真好。我的課既不好玩也沒用。
Then either talk to the instructor or switch classes.|那你要不是去找講師談，就是換一門課。`,
sp:`比較線上課程和實體課程。各說一個優點和一個缺點，再說你比較喜歡哪一種。|Online courses are flexible. You can either study in the morning or late at night. But it's easy to fall behind, because nobody is watching you. In-person classes are not only more social but also easier to follow. Personally, I prefer learning in person.
介紹一門你上過或想上的線上課程。|I enrolled in an online course in photo editing last month. It's self-paced, with a short quiz after each unit. The instructor is neither boring nor too fast. If I submit all the homework, I'll get a certificate. I'd recommend it to anyone.`},

{id:159, goal:"能談人生裡的遺憾和轉捩點：當初沒做的事、如果當初不一樣會怎樣，並學會放下、往前看。",
w:`chance|n.|機會；機運|I had the chance to study abroad, but I didn't take it.|我曾經有機會出國念書，但是我沒有把握住。
hindsight|n.|後見之明；事後回想|In hindsight, I should have said yes.|事後回想，我當時應該答應的。
turning point|n.|轉捩點|That trip was a turning point in my life.|那趟旅行是我人生的轉捩點。
courage|n.|勇氣|It takes courage to start over.|重新開始需要勇氣。
pursue|v.|追求|She quit her job to pursue her dream.|她辭掉工作去追求夢想。
sacrifice|n./v.|犧牲|My parents made many sacrifices for us.|我爸媽為我們做了很多犧牲。
take for granted|phr.|視為理所當然|Don't take your health for granted.|不要把健康視為理所當然。
cherish|v.|珍惜|I cherish the time I spent with my grandmother.|我很珍惜和奶奶相處的時光。
let go|phr.|放下；放手|It's time to let go of the past.|該放下過去了。
undo|v.|挽回；使恢復原狀|You can't undo what's already done.|已經做了的事是無法挽回的。
youth|n.|年輕的時候；青春|He spent his youth in a small fishing village.|他在一個小漁村度過了青春歲月。
take back|phr.|收回（說過的話）|I wish I could take back what I said.|我真希望能收回我說過的話。`,
ph:`If only I had known.|要是我早知道就好了。|She needed help that night. If only I had known.
What's done is done.|事情做了就做了，後悔也沒用。|Stop blaming yourself. What's done is done.
It is what it is.|事情就是這樣，只能接受。|The flight was canceled. It is what it is.
Better late than never.|遲做總比不做好。|I finally learned to swim at forty. Better late than never.`,
g:{t:"如果當初：I wish I had + 過去分詞 / If I had..., I would have...", p:"I wish + 主詞 + had + 過去分詞（對過去的遺憾）｜If + 主詞 + had + 過去分詞, 主詞 + would have + 過去分詞（如果當初……就會……）", e:"對現在的願望用 I wish + 過去式（I wish I had more time.）。對「過去已經發生的事」感到遺憾，則要再往前退一格，用 had + 過去分詞：I wish I had studied harder.（真希望我當初更用功）。想像「如果當初不一樣，結果會怎樣」，用 If + had + 過去分詞, would have + 過去分詞：If I had left earlier, I would have caught the train.。事實是我當時沒有早點走，也沒搭上車。口語常縮成 I wish I'd、I would've。",
x:`[I wish I had taken] that job.|真希望我當初接了那份工作。
[If I had known], I would have called you.|如果我當時知道，我就會打給你了。
We [would have won] if we had practiced more.|如果我們當初多練習，就會贏了。`,
q:`I wish I ___ harder when I was in school.|had studied|have studied|would study|對過去的遺憾：I wish + had + 過去分詞。
If I had saved more money, I ___ that apartment last year.|would have bought|would buy|had bought|如果當初……就會……：would have + 過去分詞。
If she ___ me, I would have helped her.|had asked|has asked|would ask|if 這一邊用 had + 過去分詞。
I wish I ___ that. I hurt his feelings.|hadn't said|haven't said|wouldn't say|已經說出口的話，後悔時用 I wish I hadn't + 過去分詞。
We ___ have missed the flight if we had left on time.|wouldn't|won't|didn't|如果當初準時出發，就不會錯過班機：wouldn't have + 過去分詞。`},
sh:`Do you have any regrets?|你有什麼遺憾嗎？
A few. I wish I had traveled more when I was young.|有幾個。真希望我年輕的時候多去旅行。
Why didn't you?|那你為什麼沒去？
I was scared to quit my job. If I had been braver, I would have gone.|我不敢辭職。如果我當時勇敢一點，我就去了。
Well, what's done is done. You can still go now.|嗯，事情過了就過了。你現在還是可以去啊。
You're right. Better late than never.|你說得對。遲做總比不做好。`,
sp:`說一件你希望當初有做、或希望當初沒做的事。如果重來，結果會怎樣？|I wish I had learned English earlier. In hindsight, I wasted a lot of time in college. If I had practiced speaking every day, I would have gotten a better job. But what's done is done. I'm learning now, and better late than never.
說說你人生的一個轉捩點。如果當初選了另一條路，現在會怎樣？|The turning point in my life was moving to Taipei. If I had stayed in my hometown, I would have taken over my father's shop. I wouldn't have met my best friends. It took courage to leave, but I have no regrets.`},

{id:160, goal:"檢核 151–159 課：衝突、法律、藝術、經濟、永續旅遊、餐飲業、異國生活、線上學習和遺憾，確認你能有條理地表達觀點。",
w:`objective|adj.|客觀的|Try to be objective when you judge the results.|評斷結果的時候盡量保持客觀。
coherent|adj.|條理分明的；連貫的|His argument was clear and coherent.|他的論點清楚又有條理。
convey|v.|傳達|A photo can convey a lot of feeling.|一張照片可以傳達很多情感。
interpret|v.|解讀；詮釋|People interpret the same data in different ways.|大家會用不同的方式解讀同一份數據。
subtle|adj.|細微的；微妙的|There's a subtle difference between the two words.|這兩個字之間有細微的差別。
precise|adj.|精確的|Can you be more precise about the time?|時間可以說得更精確一點嗎？
accurate|adj.|準確的；正確無誤的|The report wasn't completely accurate.|這份報告不是完全準確。
justify|v.|證明……是合理的；提出理由|How can you justify the high price?|你要怎麼說明這麼高的價格是合理的？
illustrate|v.|舉例說明；用圖說明|Let me illustrate this with a story.|我用一個故事來說明。
nevertheless|adv.|儘管如此；然而|It was risky. Nevertheless, they went ahead.|那很冒險，儘管如此，他們還是做了。
take into account|phr.|把……列入考慮|We need to take the weather into account.|我們必須把天氣列入考慮。
critical thinking|n.|批判性思考|Schools should teach critical thinking.|學校應該教批判性思考。`,
ph:`By and large, ...|大體上來說……|By and large, people here are friendly.
Correct me if I'm wrong.|如果我說錯了請糾正我。|Correct me if I'm wrong, but the meeting is on Thursday.
To put it simply, ...|簡單來說……|To put it simply, we need more time.
That's a matter of opinion.|這是見仁見智的事。|Is it the best city in the world? That's a matter of opinion.`,
g:{t:"據說、一般認為：It is said / believed that... / be said to + 原形動詞", p:"It is said / believed / thought / expected + that + 句子｜主詞 + is said / believed / known + to + 原形動詞", e:"不知道、不想說，或不必說「是誰說的」時，可以用 It is said that...（據說）、It is believed that...（一般認為）、It is expected that...（預計）。這種說法客觀、正式，新聞和報告裡很常見：It is believed that the fire started in the kitchen.。同一個意思也可以把主詞搬到前面，後面接 to + 原形動詞：He is said to be very rich.、The area is known to be safe.。口語裡比較隨意的說法是 They say... 或 People say...。",
x:`[It is said that] the first step is the hardest.|據說第一步是最難的。
[It is believed that] the bridge is over a century old.|一般認為這座橋有一百多年的歷史。
She [is said to be] the best lawyer in town.|據說她是城裡最好的律師。`,
q:`It is ___ that the new law will take effect next year.|expected|expecting|expect|It is expected that...：預計……，用過去分詞。
It ___ said that laughter is the best medicine.|is|has|does|It is said that...：據說。
He is said ___ over ten companies.|to own|owning|that owns|主詞 + is said + to + 原形動詞。
It is widely believed ___ sleep helps memory.|that|what|to|It is believed + that + 句子。
The restaurant is known ___ the best dumplings in the city.|to have|having|that has|be known + to + 原形動詞。`},
sh:`It is said that travel changes you. Do you agree?|據說旅行會改變一個人。你同意嗎？
By and large, yes. But that's a matter of opinion.|大體上同意。不過這是見仁見智的事。
Correct me if I'm wrong, but you lived abroad, right?|如果我說錯了請糾正我，你在國外住過，對吧？
For two years. It wasn't easy. Nevertheless, I'd do it again.|住了兩年。那並不容易，儘管如此，我還是會再做一次。
Any regrets?|有什麼遺憾嗎？
Only one. I wish I had gone sooner.|只有一個。真希望我當初早一點去。`,
sp:`選一個你有看法的話題。先說一般人怎麼想，再說你自己的看法和理由。|It is said that online classes are worse than in-person classes. By and large, I disagree. Online classes are not only cheaper but also more flexible. Nevertheless, we should take one thing into account. No matter how good the course is, you need discipline to finish it.
回顧這二十課。說出你現在能用英文做到、以前做不到的三件事。|Compared with a few months ago, I can do much more in English. I can negotiate a price and present numbers at work. I can talk about the law, the economy, and art. To put it simply, I can now explain what I think and justify my opinion.`,
test:[151,152,153,154,155,156,157,158,159]},
];
