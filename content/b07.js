// Lessons 121-140: discussion and culture (B1+). Same pipe-separated rows as b01.js.
// w: en|pos|zh|example|example_zh  ph: en|zh|example  g.x: en|zh  g.q: stem|answer|wrong1|wrong2|explain  sh: en|zh (dialogue lines)  sp: prompt|model
module.exports = [
{id:121, goal:"能把別人說的話轉述給第三個人：他說了什麼、答應了什麼，並分清楚哪些是事實、哪些只是聽說。",
w:`mention|v.|提到|She mentioned that she was moving to Canada.|她提到她要搬去加拿大。
insist|v.|堅持|He insisted that he was right.|他堅持說他是對的。
warn|v.|警告；提醒注意|My boss warned me not to be late again.|主管警告我不要再遲到。
deny|v.|否認|He denied saying that.|他否認說過那句話。
overhear|v.|無意中聽到|I overheard them talking about the party.|我無意中聽到他們在聊派對的事。
exaggerate|v.|誇大；講得太誇張|Don't believe him. He always exaggerates.|別信他，他講話總是很誇張。
secret|n.|祕密|Can you keep a secret?|你能保守祕密嗎？
truth|n.|真相；實話|Just tell me the truth.|跟我說實話就好。
spread|v.|散播；傳開|The news spread quickly around the office.|這個消息很快就在辦公室傳開了。
supposedly|adv.|據說；照理說|Supposedly, they're getting married next year.|據說他們明年要結婚。
pass on|phr.|轉達；傳下去|I'll pass on your message to her.|我會把你的話轉達給她。
word for word|phr.|一字不差地|I can't remember what he said word for word.|我沒辦法一字不差地記得他說了什麼。`,
ph:`Guess what she told me.|你猜她跟我說了什麼。|Guess what she told me. She's quitting her job!
From what I heard, ...|就我聽到的……|From what I heard, the store is closing next month.
Don't quote me on that.|我不敢打包票，別說是我說的。|I think it starts at seven, but don't quote me on that.
Between you and me, ...|這話只跟你說……|Between you and me, I don't think he'll stay long.`,
g:{t:"轉述別人的話：said (that) / told + 人 + (that)，時態往後退", p:"主詞 + said (that) + 句子｜主詞 + told + 人 + (that) + 句子｜時態往後退一格：am / is 變 was，will 變 would，can 變 could，現在式變過去式", e:"轉述別人說過的話時，動詞通常往過去退一格：「I'm tired.」變成 She said she was tired.；「I'll call you.」變成 He said he would call me.。say 後面不接人，tell 後面一定要接人：She said that...、She told me that...，不能說 She said me。人稱也要跟著換：I 變成 he 或 she，my 變成 his 或 her。口語裡 that 常常省略。",
x:`She [said she was] tired.|她說她很累。
He [told me he would] call back later.|他跟我說他晚點會回電。
They [said they couldn't] come to the party.|他們說他們不能來派對。`,
q:`She said, "I'm busy." She said she ___ busy.|was|be|been|轉述時 am 往後退一格，變成 was。
He ___ me that he was moving to Tainan.|told|said|spoke|後面接了人（me），要用 told；said 後面不接人。
Amy said, "I'll help you." Amy said she ___ help me.|would|will be|is|will 往後退一格，變成 would。
He said, "I can't find my keys." He said he ___ find his keys.|couldn't|wasn't|hadn't|can't 往後退一格，變成 couldn't。
She ___ that she didn't know anything about it.|said|told|asked|後面直接接 that 子句、沒有接人，用 said。`},
sh:`Did you hear about the office party?|你聽說辦公室派對的事了嗎？
No. What happened?|沒有，怎麼了？
The manager told me it was canceled.|主管跟我說取消了。
Really? She said she would book a restaurant.|真的嗎？她說她會訂餐廳啊。
I know. Supposedly, the budget was cut.|我知道。據說是預算被砍了。
Hmm. Between you and me, I'm not surprised.|嗯。這話只跟你說，我一點也不意外。`,
sp:`朋友昨天告訴你一個消息。把他說的話轉述給另一個朋友聽。|My friend told me he was quitting his job. He said he wanted to start his own business. He also mentioned that he would move to Tainan. Don't quote me on that, but I think he's serious.
你聽到一個不確定的傳言。說你聽到什麼、是誰說的、你相不相信。|From what I heard, our company is moving to a new office. A coworker said the rent was too high here. Supposedly, we'll move next spring. I'm not sure it's true, because people always exaggerate.`},

{id:122, goal:"能在茶水間、電梯或午餐時和同事自然地閒聊：週末、假期、近況，並說出已經排好的計畫。",
w:`long weekend|n.|連假|Do you have any plans for the long weekend?|連假你有什麼計畫嗎？
hectic|adj.|忙亂的；非常忙碌的|It's been a hectic week.|這個星期真是忙翻了。
awkward|adj.|尷尬的；彆扭的|There was an awkward silence in the elevator.|電梯裡一陣尷尬的沉默。
payday|n.|發薪日|Friday is payday, so lunch is on me.|星期五發薪水，所以午餐我請。
bonus|n.|獎金|We get a bonus at the end of the year.|我們年底會領到獎金。
raise|n.|加薪|I'm going to ask for a raise.|我打算要求加薪。
business trip|n.|出差|I'm going on a business trip to Singapore next week.|我下星期要去新加坡出差。
cafeteria|n.|員工餐廳；自助餐廳|The cafeteria food is actually pretty good.|員工餐廳的東西其實還不錯。
microwave|n.|微波爐|There's always a line for the microwave at noon.|中午微波爐前面總是在排隊。
vending machine|n.|自動販賣機|The vending machine ate my coins again.|自動販賣機又吃了我的硬幣。
farewell party|n.|歡送會|We're having a farewell party for him on Friday.|我們星期五要幫他辦歡送會。
carpool|v.|共乘|I carpool with two coworkers.|我和兩個同事一起共乘。`,
ph:`Keeping busy?|最近忙嗎？|Hey, I haven't seen you all week. Keeping busy?
Same old, same old.|老樣子。|How's work? Same old, same old.
Can't complain.|還不錯，沒什麼好抱怨的。|How's it going? Can't complain.
Time flies.|時間過得真快。|It's December already? Time flies.`,
g:{t:"已經排好的事：用現在進行式說未來", p:"主詞 + am / is / are + 動詞-ing + 未來的時間｜Are you doing anything + 時間?｜What are you doing + 時間?", e:"已經約好、排進行事曆的事，英文常用現在進行式，再加上未來的時間：I'm meeting a client on Friday.（已經約好了）。和 be going to 比較：I'm going to call him. 是心裡的打算；I'm meeting him at three. 是已經講定的安排。句子裡一定要有未來的時間，或是從前後文看得出來，不然會被當成「現在正在做」。",
x:`[I'm flying] to Singapore on Monday.|我星期一要飛新加坡。
[Are you doing] anything this weekend?|你這個週末有事嗎？
[We're having] lunch with the new team tomorrow.|我們明天要和新團隊吃午餐。`,
q:`I ___ my dentist at four tomorrow. I made the appointment last week.|am seeing|saw|have seen|已經約好的事，用現在進行式：am seeing。
What ___ you doing this Saturday?|are|do|will|問已經排好的計畫：What are you doing + 時間?
We ___ a farewell party for him on Friday night.|are having|having|are have|現在進行式是 be 動詞加動詞-ing，兩個都要有。
A: Are you free tonight? B: Sorry, I ___ dinner with my parents.|am having|had|have had|今晚已經有安排，用現在進行式。
She ___ on a business trip next week, so she can't join us.|is going|go|went|下星期已經排好的行程：is going。`},
sh:`Morning. How was the long weekend?|早安。連假過得怎麼樣？
Too short. Time flies when you're not working.|太短了。不用上班的時候，時間過得特別快。
Tell me about it. Are you doing anything this Friday?|就是啊。你這個星期五有事嗎？
Not really. Why?|沒什麼事，怎麼了？
We're having a farewell party for the intern. You should come.|我們要幫實習生辦歡送會，你也來吧。
Sure, count me in. It's payday, so I'll bring a cake.|好啊，算我一份。那天發薪水，我帶蛋糕去。`,
sp:`同事在茶水間問你週末過得怎麼樣。回答並反問對方這個週末的計畫。|It was nice and quiet. I stayed home and watched a few movies. Can't complain. Are you doing anything this weekend?
說說你下星期已經排好的三件事。|I have a hectic week ahead. I'm meeting a client on Monday morning. I'm going on a business trip to Taichung on Wednesday. And I'm having dinner with my team on Friday.`},

{id:123, goal:"能給同事具體又不傷人的回饋：先說優點、再說可以改進的地方，也能自在地接受別人的意見。",
w:`praise|n./v.|稱讚|She praised the team for their hard work.|她稱讚團隊的努力。
criticism|n.|批評|I'm open to criticism.|我很樂意接受批評。
constructive|adj.|有建設性的|Thanks for the constructive feedback.|謝謝你有建設性的回饋。
specific|adj.|具體的；明確的|Could you be more specific about the problem?|你可以把問題說得更具體一點嗎？
vague|adj.|模糊的；不明確的|The instructions were too vague.|那些指示太模糊了。
concise|adj.|簡潔的|Try to keep your slides concise.|盡量讓投影片簡潔一點。
thorough|adj.|仔細周到的|Your report was very thorough.|你的報告做得非常仔細。
impressive|adj.|令人佩服的；很出色的|That was an impressive presentation.|那場簡報很出色。
revise|v.|修改；修訂|I'll revise the report and send it again.|我會修改報告再寄一次。
encourage|v.|鼓勵|My manager always encourages us to ask questions.|我的主管總是鼓勵我們發問。
blunt|adj.|說話直接的；不拐彎抹角的|Sorry to be blunt, but this isn't ready yet.|抱歉我說得直接一點，這還沒準備好。
structure|n.|結構；架構|The structure of your talk was clear.|你這場演講的架構很清楚。`,
ph:`Can I give you some feedback?|我可以給你一些回饋嗎？|Do you have a minute? Can I give you some feedback?
You're on the right track.|你的方向是對的。|Don't worry. You're on the right track.
There's room for improvement.|還有進步的空間。|It's a good start, but there's room for improvement.
Point taken.|我明白了，你說得對。|Point taken. I'll make it shorter.`,
g:{t:"強調重點：What I liked was... / What you need is...", p:"What I liked (most) was + 名詞｜What you need is + 名詞｜What you could do is + 原形動詞", e:"想把重點放在句子最後、讓對方聽清楚，可以用 What 開頭：I liked the opening. 變成 What I liked was the opening.，語氣更強，聽的人會等著聽後面的重點。給回饋時很好用：先說 What I really liked was...，再說 What you could do is...。動詞跟著時間走：現在用 is，過去用 was。後面如果是動作，用原形動詞：What you could do is add more examples.。",
x:`[What I liked was] your opening story.|我喜歡的是你開場的故事。
[What you need is] a clear example.|你需要的是一個清楚的例子。
[What you could do is] add a short summary.|你可以做的是加一段簡短的摘要。`,
q:`What I really liked ___ the ending.|was|were|did|What I liked 整個當主詞，動詞用單數 was。
___ you need is more practice.|What|That|Which|強調重點的句型用 What 開頭：What you need is...
What you could do is ___ the first slide.|change|changed|changing|What you could do is 後面接原形動詞。
What we need now ___ a better plan.|is|are|be|現在的需要用 is；What 子句當主詞算單數。
A: What did you think of my talk? B: What I liked most was ___.|the clear structure|clearly structure|structured clear|was 後面接名詞：the clear structure。`},
sh:`Do you have a minute? Can I give you some feedback?|你有空嗎？我可以給你一些回饋嗎？
Of course. Be honest with me.|當然，你老實說沒關係。
What I really liked was your opening. It was clear and concise.|我最喜歡的是你的開場，清楚又簡潔。
Thank you. And what could I improve?|謝謝。那我有什麼可以改進的？
The second part was a bit vague. What you need is a specific example.|第二部分有點模糊。你需要的是一個具體的例子。
Point taken. I'll revise it tonight.|我明白了，我今晚就修改。`,
sp:`同事請你看他的簡報。說一個優點、一個可以改進的地方，再鼓勵他。|What I really liked was the structure. It was clear and easy to follow. The last part was a bit vague, so what you could do is add a specific example. Overall, you're on the right track.
主管說你的報告太長了。接受意見，並說你會怎麼修改。|Thanks for the constructive feedback. You're right, it's too long. I'll make it more concise and cut the second part. I'll revise it and send it to you by Friday.`},

{id:124, goal:"能有禮貌地說服別人：提出好處、回應對方的疑慮、用反問句引導，並在說不動的時候退一步。",
w:`persuade|v.|說服；勸服|I persuaded my dad to see a doctor.|我說服了我爸去看醫生。
pushy|adj.|咄咄逼人的；強迫推銷的|I don't want to sound pushy, but you should really try it.|我不想顯得咄咄逼人，不過你真的應該試試看。
stubborn|adj.|固執的|My grandfather is really stubborn.|我爺爺真的很固執。
reluctant|adj.|不情願的；勉強的|She was reluctant to try it at first.|她一開始不太願意嘗試。
skeptical|adj.|半信半疑的；抱持懷疑的|I was skeptical about online courses.|我原本對線上課程半信半疑。
tempting|adj.|誘人的；吸引人的|That's a tempting offer.|這個條件很誘人。
doubt|n./v.|疑慮；懷疑|I have some doubts about this plan.|我對這個計畫有些疑慮。
guarantee|v./n.|保證|I guarantee you'll love it.|我保證你會喜歡。
downside|n.|缺點；壞處|The only downside is the price.|唯一的缺點是價錢。
give in|phr.|讓步；屈服|He kept asking, but I didn't give in.|他一直拜託，但我沒有讓步。
talk into|phr.|說服（某人）去做|My friends talked me into joining the gym.|朋友說服我加入健身房。
second thoughts|n.|重新考慮的念頭；猶豫|I'm having second thoughts about the trip.|我在重新考慮這趟旅行。`,
ph:`Trust me on this.|這件事相信我。|Trust me on this. You won't regret it.
What do you have to lose?|你有什麼好損失的？|It's free for a month. What do you have to lose?
Just hear me out.|先聽我說完。|I know it sounds crazy, but just hear me out.
Fine, you win.|好啦，你贏了。|Fine, you win. I'll come with you.`,
g:{t:"用反問句說服：Don't you think...? / Wouldn't it be...? / Why not...?", p:"Don't you think + 句子?｜Wouldn't it be + 比較級 + to + 原形動詞?｜Why not + 原形動詞?", e:"想說服別人時，直接說 You should... 聽起來像命令。改用否定的問句，是在邀請對方同意你：Don't you think it's too expensive?（你不覺得太貴了嗎？）。Wouldn't it be better to wait? 比 We should wait. 委婉。Why not 後面直接接原形動詞，不加 to、也不加主詞：Why not try it?。同意對方時，回答 Yes, I do. 或 You're right.。",
x:`[Don't you think] it's worth a try?|你不覺得值得試試看嗎？
[Wouldn't it be] easier to take the train?|搭火車不是比較輕鬆嗎？
[Why not] ask for a discount?|為什麼不問問看能不能打折？`,
q:`___ you think we should leave earlier?|Don't|Aren't|Not|反問對方的想法：Don't you think...?
Wouldn't it ___ cheaper to cook at home?|be|is|being|would 後面接原形動詞 be：Wouldn't it be + 比較級。
Why not ___ a different color?|try|to try|trying|Why not 後面直接接原形動詞。
A: Don't you think it's too risky? B: ___. Let's wait.|Yes, I do|Yes, I don't|No, I am|同意對方的看法，回答 Yes, I do.。
___ it be nice to have a day off?|Wouldn't|Don't|Isn't|後面有原形的 be，前面用 Wouldn't：Wouldn't it be nice...?`},
sh:`Come on, join the dance class with me.|來嘛，跟我一起去上舞蹈課。
I don't know. I'm a terrible dancer.|我不知道耶，我跳舞跳得很爛。
Just hear me out. The first class is free. What do you have to lose?|先聽我說完。第一堂課免費，你有什麼好損失的？
That's tempting, but I'm so busy these days.|很誘人，可是我最近好忙。
Don't you think you need a break? It's only one hour a week.|你不覺得你需要休息一下嗎？一個星期才一個小時。
Fine, you win. But if I hate it, dinner is on you.|好啦，你贏了。不過如果我不喜歡，晚餐你請。`,
sp:`說服朋友跟你一起去旅行。說兩個好處，並用一個反問句。|Come to Japan with me this spring. The flights are cheap right now, and the weather is perfect. Don't you think you need a vacation? Trust me on this. You won't regret it.
朋友想說服你買一支很貴的手機，但你有疑慮。說你的想法，最後決定不讓步。|It's a tempting offer, but I have some doubts. My phone still works fine. Wouldn't it be better to wait for a sale? I'm not going to give in this time.`},

{id:125, goal:"能說明一件事的原因和結果：物價上漲、少子化、缺工這類話題，並說出它對自己生活的影響。",
w:`effect|n.|影響；效果|The new law had a big effect on small shops.|新法律對小店影響很大。
affect|v.|影響到；波及|Rising prices affect everyone.|物價上漲影響每一個人。
consequence|n.|後果|Every decision has consequences.|每個決定都有後果。
impact|n.|衝擊；重大影響|Social media has a huge impact on teenagers.|社群媒體對青少年有很大的衝擊。
factor|n.|因素|Cost is the most important factor.|成本是最重要的因素。
shortage|n.|短缺|There's a shortage of nurses.|護理師人手短缺。
inflation|n.|通貨膨脹|Inflation makes everything more expensive.|通貨膨脹讓所有東西都變貴。
birth rate|n.|出生率|The birth rate keeps falling.|出生率持續下降。
trend|n.|趨勢|Working from home is a growing trend.|在家工作是越來越明顯的趨勢。
economy|n.|經濟|The economy is slowly recovering.|經濟正在慢慢復甦。
wage|n.|工資；薪資|Wages haven't gone up in years.|薪資已經好幾年沒漲了。
decline|v./n.|下降；衰退|Sales declined after the price went up.|價格上漲之後，銷量下降了。`,
ph:`That explains a lot.|這就說得通了。|Oh, he didn't sleep last night? That explains a lot.
It's a vicious cycle.|這是惡性循環。|Low pay means fewer workers, and fewer workers means more stress. It's a vicious cycle.
One thing leads to another.|事情一件接著一件發生。|First the price went up, then people stopped coming. One thing leads to another.
No wonder.|難怪。|He works twelve hours a day. No wonder he's tired.`,
g:{t:"從原因說到結果：lead to / cause ... to / That's why", p:"原因 + lead to / result in + 名詞｜原因 + cause + 人事物 + to + 原形動詞｜句子. That's why + 句子（結果）", e:"because 是從結果往回說原因；這一課反過來，從原因往後說結果。lead to 和 result in 後面接名詞：Higher prices lead to lower sales.。cause 可以接「人事物 + to + 動詞」：The storm caused the river to rise.。口語裡最常用的是 That's why：先說原因，再用 That's why 帶出結果：Rent is too high. That's why young people move away.。注意 That's why 後面接的是結果，That's because 後面接的才是原因。",
x:`Low wages [lead to] a shortage of workers.|低薪造成人手短缺。
The heat [caused] the trains [to stop].|高溫導致火車停駛。
Houses are too expensive. [That's why] people don't have kids.|房子太貴了，所以大家不生小孩。`,
q:`Too much screen time can lead ___ sleep problems.|to|in|for|固定搭配：lead to + 名詞。
The heavy rain caused the river ___.|to rise|rise|rising|cause + 東西 + to + 原形動詞。
Prices went up. ___ people are buying less.|That's why|That's because|Why|後面是結果，用 That's why。
The new policy resulted ___ higher taxes.|in|to|of|固定搭配：result in + 名詞。
I missed the bus. That's ___ I was late.|why|because|what|先說原因（沒搭上公車），再用 That's why 說結果。`},
sh:`Did you see the news? The birth rate dropped again.|你看到新聞了嗎？出生率又下降了。
No wonder. Houses are expensive, and wages are low.|難怪。房子貴，薪水又低。
Right. That's why so many young people don't want kids.|對啊，所以這麼多年輕人不想生小孩。
And fewer kids will lead to a shortage of workers.|小孩變少，以後又會造成人手短缺。
It's a vicious cycle. What do you think the government should do?|這是惡性循環。你覺得政府應該怎麼做？
Lower housing prices would have the biggest impact.|降低房價的影響會最大。`,
sp:`說一個你注意到的社會趨勢：是什麼、原因、造成什麼結果。|More and more people in my city live alone. One factor is that housing is expensive and wages are low. That's why many people marry late. In the long run, this will lead to a lower birth rate.
物價上漲對你的生活有什麼影響？說兩個具體的改變。|Inflation affects my life a lot. Lunch costs much more than before. That's why I cook at home now. Higher prices also caused me to cancel my gym membership.`},

{id:126, goal:"能介紹家鄉的飲食文化：大家通常吃什麼、怎麼吃、哪些口味不是每個人都能接受，並比較不同國家的習慣。",
w:`chopsticks|n.|筷子|Can you use chopsticks?|你會用筷子嗎？
broth|n.|湯頭；高湯|The broth takes eight hours to make.|這個湯頭要熬八個小時。
staple|n.|主食|Rice is a staple in most of Asia.|米飯是亞洲大部分地區的主食。
side dish|n.|配菜；小菜|The meal comes with three side dishes.|這份餐附三樣小菜。
hot pot|n.|火鍋|We always eat hot pot in winter.|我們冬天都會吃火鍋。
street food|n.|街頭小吃|Taiwan is famous for its street food.|台灣以街頭小吃聞名。
savory|adj.|鹹香的；鹹的（不是甜的）|I prefer savory snacks to sweet ones.|比起甜的，我比較喜歡鹹的點心。
chewy|adj.|有嚼勁的|The noodles are thick and chewy.|這麵條又粗又有嚼勁。
homemade|adj.|自家做的；手工的|Nothing beats homemade dumplings.|什麼都比不上自己包的水餃。
comfort food|n.|療癒食物；吃了安心的家常菜|Beef noodle soup is my comfort food.|牛肉麵是我的療癒食物。
host|n./v.|主人；招待|The host usually orders for everyone.|通常是主人幫大家點菜。
slurp|v.|出聲地吸（麵或湯）|In Japan, it's fine to slurp your noodles.|在日本，吃麵發出聲音是可以的。`,
ph:`Dig in!|開動吧！|Everything's ready. Dig in!
It's an acquired taste.|這要吃習慣了才會喜歡。|Stinky tofu? It's an acquired taste.
It goes well with...|它和……很搭。|Try this sauce. It goes well with dumplings.
Save room for dessert.|留點肚子吃甜點。|Don't eat too much bread. Save room for dessert.`,
g:{t:"談一般的習慣：tend to + 原形動詞 / most people / not everyone", p:"主詞 + tend to + 原形動詞｜主詞 + don't / doesn't tend to + 原形動詞｜Most people + 動詞（大部分的人）｜Not everyone + 單數動詞（不是每個人都……）｜Hardly anyone + 單數動詞（幾乎沒有人）", e:"介紹文化時，說「所有人都這樣」太絕對。用 tend to 表示「通常、傾向」比較準確：People here tend to eat dinner early.。否定是 don't tend to。主詞也可以換成比較精確的說法：Most people eat out.（大部分的人）、Not everyone likes spicy food.（不是每個人都喜歡）、Hardly anyone cooks at home.（幾乎沒有人）。注意 everyone 和 anyone 後面的動詞要用單數：Not everyone likes，不說 Not everyone like。",
x:`People here [tend to] eat dinner early.|這裡的人通常很早吃晚餐。
We [don't tend to] drink cold water with meals.|我們吃飯時通常不太喝冰水。
[Not everyone] likes stinky tofu.|不是每個人都喜歡臭豆腐。`,
q:`Taiwanese people tend ___ out a lot.|to eat|eating|eat|tend to + 原形動詞。
Not everyone ___ spicy food.|likes|like|liking|everyone 當主詞，動詞用單數 likes。
My brother ___ tend to eat spicy food.|doesn't|isn't|not|tend 是一般動詞，否定用 doesn't。
___ people here use chopsticks, but some use a fork.|Most|Most of|Almost|大部分的人是 Most people，中間不加 of。
Hardly ___ eats breakfast at home these days.|anyone|someone|everyone|幾乎沒有人：hardly anyone，後面的動詞用單數。`},
sh:`Everything's ready. Dig in!|都好了，開動吧！
Wow. So everyone shares the same pot?|哇，所以大家一起吃同一鍋嗎？
Yes. We tend to share dishes here. It's more fun.|對啊，我們這裡習慣大家分著吃，比較好玩。
I love that. Is this one spicy?|我很喜歡。這一鍋會辣嗎？
A little. Not everyone likes it hot, so we ordered two kinds of broth.|有一點。不是每個人都愛吃辣，所以我們點了兩種湯頭。
Perfect. And this sauce is amazing. It goes well with everything.|太好了。還有這個醬太好吃了，配什麼都搭。`,
sp:`向外國朋友介紹你們的飲食習慣：主食、大家怎麼吃、最有名的食物。|Rice and noodles are staples here. We tend to share dishes, so everyone orders together. Taiwan is famous for its street food, like fried chicken and bubble tea. You have to try hot pot in winter.
比較你們和另一個國家的飲食習慣，說兩個不同的地方。|People in Taiwan tend to eat out, because street food is cheap and fast. We also tend to share dishes. In the States, most people order their own plate. Not everyone likes sharing, but I love it.`},

{id:127, goal:"能和朋友聊比賽：誰贏了、關鍵的一球、誰表現得好，並評論「當時應該怎麼做」。",
w:`tournament|n.|錦標賽；巡迴賽|She won her first tournament at sixteen.|她十六歲就贏得第一個錦標賽。
league|n.|聯盟|He's the best player in the league.|他是聯盟裡最強的球員。
playoffs|n.|季後賽|Do you think they'll make the playoffs?|你覺得他們會打進季後賽嗎？
opponent|n.|對手|Their opponent was much stronger.|他們的對手強多了。
underdog|n.|不被看好的一方；黑馬|Everyone loves an underdog.|大家都喜歡不被看好的黑馬。
comeback|n.|逆轉；東山再起|What a comeback! They were down by twenty.|好精彩的逆轉！他們原本落後二十分。
rival|n.|勁敵；競爭對手|The two teams have been rivals for years.|這兩隊多年來一直是勁敵。
defense|n.|防守|Their defense was terrible tonight.|他們今晚的防守糟透了。
foul|n.|犯規|That was clearly a foul.|那很明顯是犯規。
penalty|n.|罰球；判罰|The referee gave them a penalty.|裁判判給他們一個罰球。
rookie|n.|新人；菜鳥|He's only a rookie, but he plays like a star.|他只是新人，但打起來像球星。
medal|n.|獎牌|She won a gold medal at the Olympics.|她在奧運拿下金牌。`,
ph:`Did you catch the game last night?|你昨晚有看比賽嗎？|Did you catch the game last night? It was crazy.
It was neck and neck.|雙方一路緊咬，不相上下。|It was neck and neck until the last minute.
They blew it.|他們搞砸了。|They were ahead by ten, and then they blew it.
It came down to the last second.|一直到最後一秒才分出勝負。|What a final! It came down to the last second.`,
g:{t:"事後評論：should have / could have + 過去分詞", p:"should have + 過去分詞（當時應該做，但沒做）｜shouldn't have + 過去分詞（當時不該做，但做了）｜could have + 過去分詞（當時有機會做到，但沒有）", e:"事情已經發生，回頭評論「當時應該怎樣」，用 should have 加過去分詞：He should have passed the ball.（他當時應該傳球，但他沒傳）。shouldn't have 表示做了不該做的事：She shouldn't have taken that shot.。could have 表示本來有機會，但沒有發生：They could have won.（本來可以贏的）。口語裡 should have 常唸成 should've，聽起來像 should of，但寫的時候一定是 have。",
x:`He [should have passed] the ball.|他當時應該傳球的。
They [shouldn't have changed] the goalkeeper.|他們不該換守門員的。
We [could have won] that game.|那場比賽我們本來可以贏的。`,
q:`They lost by one point. They should have ___ harder.|tried|try|trying|should have 後面接過去分詞：tried。
He missed the shot. He ___ have passed to his teammate.|should|shall|can|事後評論當時應該做的事：should have + 過去分詞。
The coach shouldn't have ___ the rookie out.|taken|took|take|have 後面要用過去分詞 taken，不是過去式 took。
We were ahead by ten points. We ___ won!|could have|could|can have|本來有機會贏卻沒贏：could have + 過去分詞。
I ___ have stayed up to watch the game. I'm so tired now.|shouldn't|couldn't|didn't|做了不該做的事（熬夜），用 shouldn't have。`},
sh:`Did you catch the game last night?|你昨晚有看比賽嗎？
Of course. I can't believe they lost in the last second.|當然有。真不敢相信他們在最後一秒輸掉。
I know. He should have passed the ball.|就是啊，他當時應該傳球的。
And the defense was terrible. They could have won easily.|而且防守糟透了，他們本來可以輕鬆贏的。
Well, the other team was the underdog. What a comeback.|不過對方本來不被看好，真是精彩的逆轉。
True. I just hope they still make the playoffs.|也是。我只希望他們還是能打進季後賽。`,
sp:`說一場你看過的精彩比賽：誰對誰、過程、結果。|Last month I watched the final of a basketball tournament. One team was down by fifteen at halftime, but they made a great comeback. After that, it was neck and neck. It came down to the last second.
你支持的隊伍輸了。評論他們當時應該怎麼做。|They should have played better defense. The coach shouldn't have taken out the best player so early. They also missed too many shots. They could have won that game.`},

{id:128, goal:"能在旅途中出狀況後向保險公司說明：事情的先後經過、損失了什麼、已經做了哪些處理，並問清楚理賠和退費。",
w:`coverage|n.|保障範圍；承保內容|Does the coverage include lost luggage?|保障範圍包含行李遺失嗎？
stolen|adj.|被偷的|I'd like to report a stolen wallet.|我要報案，我的錢包被偷了。
theft|n.|竊盜；偷竊|Bike theft is common in this area.|這一帶很常發生腳踏車竊盜。
police report|n.|報案證明；警方的報案紀錄|You'll need a police report for the insurance company.|保險公司會要你提供報案證明。
reimburse|v.|把（墊付的錢）退還|The company will reimburse you for the taxi.|公司會把計程車費退給你。
valuables|n.|貴重物品|Keep your valuables in the hotel safe.|把貴重物品放在飯店的保險箱。
incident|n.|事件；事故|Please describe the incident in detail.|請詳細描述事情的經過。
witness|n./v.|目擊者；目擊|Were there any witnesses?|當時有目擊者嗎？
purse|n.|手提包；女用錢包|Someone grabbed her purse and ran.|有人搶了她的手提包就跑。
scam|n.|詐騙；騙局|It was a scam. The ticket was fake.|那是詐騙，票是假的。
stitches|n.|縫針|I cut my hand and needed five stitches.|我割傷了手，縫了五針。
out of pocket|phr.|自掏腰包；自己先墊錢|I had to pay out of pocket and claim it later.|我得自己先墊錢，之後再申請理賠。`,
ph:`Can I get that in writing?|可以給我書面的資料嗎？|You'll pay for the repair? Can I get that in writing?
It could have been worse.|還好沒有更糟。|I only lost my sunglasses. It could have been worse.
It all happened so fast.|一切都發生得太快了。|I didn't see his face. It all happened so fast.
Keep all your receipts.|收據全部留著。|You can get the money back later. Keep all your receipts.`,
g:{t:"更早發生的事：had + 過去分詞", p:"過去式 + 另一件更早的事（had + 過去分詞）｜When I + 過去式, ... had already + 過去分詞｜I realized (that) I had + 過去分詞｜問句：Had you + 過去分詞 + before...?", e:"講過去的事情時，如果要提到「在那之前就已經發生」的另一件事，用 had 加過去分詞：When I got to the gate, the plane had already left.（我到的時候，飛機早就飛走了）。兩件事都是過去，had left 比 got 更早。向警察或保險公司說明經過時很常用：I realized someone had taken my wallet.。如果只是照順序講，用過去式就好：I got up, had breakfast, and left.。",
x:`When I got back, someone [had taken] my bag.|我回來的時候，有人已經把我的包包拿走了。
I realized I [had left] my passport at the hotel.|我發現我把護照忘在飯店了。
The train [had already left] when we arrived.|我們到的時候，火車已經開走了。`,
q:`When I reached the counter, the flight had already ___.|closed|close|closing|had 後面接過去分詞。
I opened my bag and saw that someone ___ my camera.|had stolen|has stolen|steals|在「我打開包包」之前就被偷了，用 had + 過去分詞。
She didn't have any cash because she ___ her purse on the bus.|had left|leaves|was leave|在沒有現金之前，她已經把包包忘在公車上：had left。
By the time the police arrived, the thief ___.|had run away|runs away|has run away|警察到之前小偷已經跑了：had run away。
I ___ never lost anything before that trip.|had|have|was|在那趟旅行之前的經驗，用 had never + 過去分詞。`},
sh:`Hi, I'd like to file a claim. I had an accident on my trip.|你好，我想申請理賠。我在旅途中出了意外。
I'm sorry about that. What happened exactly?|很遺憾。請問到底發生了什麼事？
I slipped at the hotel and cut my hand. I needed five stitches.|我在飯店滑倒，割傷了手，縫了五針。
I see. Had you bought the insurance before you left?|了解。你出發前就已經買好保險了嗎？
Yes. I had bought it online two days before the flight.|有，我在搭機前兩天就在網路上買好了。
Great. Then we'll reimburse you. Keep all your receipts.|太好了，那我們會把費用退給你。收據全部留著。`,
sp:`你旅行回來後向保險公司說明：出了什麼事、你當時已經做了哪些準備。|My bag was stolen on the second day of my trip. When I noticed, the thief had already left. Luckily, I had put my passport in the hotel safe, so I only lost my camera. I went to the police and got a report that night.
打電話給保險公司，說明發生什麼事，並問能不能理賠。|Hello, I have travel insurance with your company. My bag was stolen in Paris yesterday. I already have a police report. Am I covered for this, and how do I file a claim?`},

{id:129, goal:"能聽懂並用上日常對話和影集裡最常見的片語動詞，也知道 it、them 這類代名詞要放在哪裡。",
w:`run out of|phr.|用完；沒有了|We've run out of milk.|我們的牛奶喝完了。
show up|phr.|出現；到場|He showed up an hour late.|他晚了一個小時才出現。
find out|phr.|發現；查明|I need to find out what time it starts.|我得查一下幾點開始。
run into|phr.|巧遇；碰到|I often run into my old classmates downtown.|我常在市區巧遇以前的同學。
end up|phr.|結果變成；最後做了|We missed the bus and ended up walking home.|我們錯過公車，最後走路回家。
get over|phr.|克服；走出（傷痛）|It took me months to get over the breakup.|我花了好幾個月才走出分手的傷痛。
call off|phr.|取消（活動）|They called off the concert because of the rain.|因為下雨，他們取消了演唱會。
keep up with|phr.|跟上（進度或流行）|I can't keep up with all these new shows.|這麼多新影集，我根本追不完。
let down|phr.|讓（某人）失望|I promise I won't let you down.|我保證不會讓你失望。
count on|phr.|依靠；指望|You can always count on me.|你隨時都可以靠我。
get rid of|phr.|丟掉；擺脫|I need to get rid of these old clothes.|我得把這些舊衣服處理掉。
come across|phr.|偶然發現；偶然遇到|I come across great recipes online all the time.|我常常在網路上偶然看到很棒的食譜。`,
ph:`What are you up to?|你在忙什麼？|Hey, what are you up to this weekend?
I'm not up for it.|我沒那個心情。|A horror movie? I'm not up for it tonight.
Hang in there.|撐下去，加油。|I know this week is hard. Hang in there.
Knock it off.|別鬧了。|You two, knock it off. I'm trying to watch this.`,
g:{t:"片語動詞加受詞：turn it down / run into him", p:"可分開：turn the music down 或 turn down the music｜代名詞一定放中間：turn it down｜不可分開：run into him / count on me / get rid of them", e:"片語動詞分成兩種。第一種可以分開，像 turn down、throw away、call off：名詞放中間或放後面都可以，但是受詞是 it、them、me 這類代名詞時，一定要放中間：Turn it down.，不能說 Turn down it.。第二種不可分開，像 run into、count on、get over：受詞一定跟在最後面，Run into him.，不能說 Run him into.。三個字的片語動詞（run out of、get rid of）也都不可分開。",
x:`I love this song. Can you [turn it up]?|我好愛這首歌，你可以開大聲一點嗎？
I [ran into her] at the supermarket.|我在超市巧遇她。
These boxes are old. Let's [get rid of them].|這些箱子很舊了，我們把它們丟掉吧。`,
q:`The TV is too loud. Please ___.|turn it down|turn down it|turn it|代名詞 it 要放在 turn 和 down 中間。
I can always count ___.|on him|him on|on to him|count on 不可分開，受詞放最後面。
They had to call ___ because of the typhoon.|it off|off it|it of|call off 可分開，代名詞放中間：call it off。
I don't need these shoes. I'll get rid ___.|of them|them of|them|get rid of 三個字不可分開，受詞放最後。
He promised to help, but he let ___.|me down|down me|down to me|let down 的代名詞放中間：let me down。`},
sh:`Hey, what are you up to? You look tired.|嘿，你在忙什麼？你看起來很累。
I stayed up all night trying to keep up with that new show.|我熬了一整晚，想追上那部新影集的進度。
Again? How did it end?|又來？結局怎麼樣？
I don't know. I ended up falling asleep before the last episode.|我不知道。我最後在最後一集之前睡著了。
Ha! Well, we've run out of snacks. Want to go to the store?|哈！對了，我們的零食吃完了。要不要去一趟商店？
Sure. And don't tell me the ending if you find out.|好啊。還有，如果你知道結局了，不要跟我說。`,
sp:`說說你上個週末做了什麼，用上三個片語動詞。|On Saturday I ran into an old friend at the mall. We ended up having dinner together. Then I stayed up late watching a movie. On Sunday I finally got rid of my old clothes.
朋友臨時取消約會，讓你很失望。告訴他你的感受，並約下一次。|You called off our plans again. Honestly, you let me down. I know you're busy, but I want to count on you. Let's find out when we're both free and try again.`},

{id:130, goal:"檢核 121–129 課：轉述、閒聊、回饋、說服、因果、飲食文化、運動、旅遊意外和片語動詞，把討論一件事的能力串起來。",
w:`debate|n./v.|辯論；爭論|There's a big debate about working from home.|關於在家工作，有很大的爭論。
fact|n.|事實|Is that a fact or just your opinion?|那是事實，還是只是你的意見？
evidence|n.|證據|There's no evidence for that.|那件事沒有證據。
example|n.|例子|Can you think of a better example?|你想得到更好的例子嗎？
bias|n.|偏見；偏頗|Everyone has some bias, so check the facts.|每個人多少都有偏見，所以要查證事實。
summarize|v.|總結；摘要|Let me summarize the main points.|讓我總結一下重點。
clarify|v.|澄清；說清楚|Let me clarify what I meant.|讓我把我的意思說清楚。
assume|v.|假設；以為|Don't assume everyone agrees with you.|不要以為每個人都同意你。
relevant|adj.|相關的；切題的|That's interesting, but is it relevant?|那很有趣，但是和主題有關嗎？
complex|adj.|複雜的；多面向的|It's a complex issue with no easy answer.|這是個複雜的議題，沒有簡單的答案。
majority|n.|多數；大部分|The majority of people support the idea.|大多數人支持這個想法。
besides|adv.|此外；而且|I'm too tired to go. Besides, it's late.|我太累了不想去，而且也很晚了。`,
ph:`Let me put it this way.|我換個方式說。|Let me put it this way. We can't afford it.
It's not that simple.|事情沒那麼簡單。|Just raise the price? It's not that simple.
That's beside the point.|那不是重點。|He's a nice guy, but that's beside the point.
In a nutshell, ...|簡單來說……|In a nutshell, it's cheaper and faster.`,
g:{t:"正反兩面與補充：On the one hand... On the other hand... / Besides / What's more", p:"On the one hand, + 句子. On the other hand, + 句子.｜句子. Besides, + 句子.（補充另一個理由）｜句子. What's more, + 句子.（再加一點）", e:"討論時要讓對方跟得上你的思路，靠的是這些小路標。說正反兩面，用 On the one hand... On the other hand...：兩句的方向相反。補充同方向的理由，用 Besides 或 What's more：It's too far. Besides, it's expensive.。這些詞放在句子開頭，後面加逗號，然後接完整的句子。注意 besides（此外）和 beside（在旁邊）差一個 s，意思完全不同。",
x:`[On the one hand], the pay is good. [On the other hand], the hours are long.|一方面薪水不錯，另一方面工時很長。
I don't want to go out. [Besides], it's raining.|我不想出門，而且外面在下雨。
The plan is cheap. [What's more], it's easy to start.|這個方案很便宜，更重要的是很容易開始。`,
q:`On the one hand, I love the city. On the ___ hand, it's too crowded.|other|another|second|固定說法：On the one hand... On the other hand...
It's too late to call her. ___, she's probably asleep.|Besides|Beside|Although|補充另一個理由，用 Besides（有 s）。
The food was great. What's ___, the service was fast.|more|most|much|固定說法：What's more（而且、更重要的是）。
On the one hand, remote work saves time. ___, it can be lonely.|On the other hand|Besides|What's more|後面是相反的一面，用 On the other hand。
The phone is cheap. ___, the battery lasts two days.|What's more|On the other hand|Although|後面是同方向的優點，用 What's more 補充。`},
sh:`Where do you stand on the four-day work week?|你對週休三日的立場是什麼？
On the one hand, people would be less tired.|一方面，大家會比較不累。
And on the other hand?|那另一方面呢？
Some companies can't afford it. Besides, customers still need service on Fridays.|有些公司負擔不起。而且，客人星期五還是需要服務。
Good point. Is there any evidence that it works?|說得好。有任何證據顯示它行得通嗎？
A few studies say yes, but it's not that simple.|有幾個研究說可以，但事情沒那麼簡單。`,
sp:`你對「在家工作」有什麼看法？說正反兩面，再說你的結論。|On the one hand, working from home saves time and money. On the other hand, it can be lonely. Besides, it's hard to stop working at night. In a nutshell, I think two days at home is the best balance.
朋友說「大家都應該吃素」。回應他：先確認他的意思，再說你同意和不同意的地方。|Let me clarify. Do you mean everyone, or just most people? I agree that eating less meat is good for the planet. But it's not that simple. Don't assume everyone can afford fresh vegetables every day.`,
test:[121,122,123,124,125,126,127,128,129]},
{id:131, goal:"能討論 AI 對工作的影響：哪些工作會被取代、哪些能力取代不了，以及自己該怎麼準備。",
w:`artificial intelligence|n.|人工智慧（AI）|Artificial intelligence is changing every industry.|人工智慧正在改變每一個產業。
automate|v.|自動化|We automated most of the boring tasks.|我們把大部分無聊的工作自動化了。
replace|v.|取代；更換|Machines can't replace good teachers.|機器取代不了好老師。
robot|n.|機器人|A robot delivers the food in this restaurant.|這家餐廳是機器人送餐。
data|n.|資料；數據|The app collects a lot of data about you.|這個 App 會蒐集很多關於你的資料。
repetitive|adj.|重複性高的|AI is great at repetitive work.|AI 很擅長重複性高的工作。
creativity|n.|創造力；創意|This job requires a lot of creativity.|這份工作需要很多創意。
adapt|v.|適應；調整|We have to adapt to new technology.|我們必須適應新科技。
threat|n.|威脅|Some people see AI as a threat to their jobs.|有些人把 AI 看成對工作的威脅。
take over|phr.|接管；搶走|Will machines take over our jobs?|機器會搶走我們的工作嗎？
rely on|phr.|依賴|We rely on our phones for everything.|我們什麼事都依賴手機。
tool|n.|工具|It's just a tool. You still have to think.|它只是工具，你還是得自己思考。`,
ph:`It's a game changer.|這會徹底改變局面。|This new tool saves me two hours a day. It's a game changer.
It's only a matter of time.|這只是時間早晚的問題。|Self-driving taxis are coming. It's only a matter of time.
I use it all the time.|我一天到晚都在用。|Do I use AI at work? I use it all the time.
That's the scary part.|這就是可怕的地方。|It writes better than I do. That's the scary part.`,
g:{t:"未來會被怎樣：will be / can be / might be + 過去分詞", p:"will be + 過去分詞（將會被……）｜can be + 過去分詞（可以被……）｜might be + 過去分詞（可能會被……）｜否定：won't be / can't be + 過去分詞", e:"談未來的變化時，重點常常是「什麼東西會被怎麼樣」，不是誰去做，所以用被動：Many jobs will be replaced.（很多工作將會被取代）。在 will、can、might、should 這些助動詞後面，被動式一律是 be 加過去分詞，be 不變化：This task can be done by a machine.、Some jobs can't be automated.。想說是被誰，用 by：will be replaced by AI。",
x:`Many jobs [will be replaced] by machines.|很多工作將會被機器取代。
This kind of work [can be done] in seconds.|這種工作幾秒鐘就可以完成。
Some skills [can't be automated].|有些技能是沒辦法自動化的。`,
q:`A lot of repetitive work will ___ automated soon.|be|is|been|助動詞 will 後面的被動式：will be + 過去分詞。
This report can be ___ by AI in one minute.|written|wrote|writing|can be 後面接過去分詞：written。
Good nurses ___ replaced by robots.|can't be|can't|aren't be|不能被取代：can't be + 過去分詞。
New laws might ___ next year.|be passed|passed|be pass|可能會被通過：might be + 過去分詞。
Your data will be ___ safely, I promise.|stored|store|storing|will be 後面接過去分詞：stored。`},
sh:`Do you use AI at work?|你工作上會用 AI 嗎？
All the time. My emails can be written in seconds now.|一天到晚都在用。現在我的電子郵件幾秒鐘就可以寫好。
Aren't you worried? Your job might be replaced someday.|你不擔心嗎？你的工作有一天可能會被取代。
A little. But creativity can't be automated.|有一點。不過創意是沒辦法自動化的。
I hope you're right. It's changing so fast.|希望你是對的。它變得太快了。
That's the scary part. We just have to adapt.|這就是可怕的地方。我們只能去適應。`,
sp:`你覺得 AI 會取代你的工作嗎？說你的看法和理由。|Part of my job will be replaced, I think. Repetitive tasks can be done by machines now. But talking to customers still needs a real person. So I see AI as a tool, not a threat.
說說你平常怎麼用 AI 或新科技，還有你擔心什麼。|I use it all the time. It helps me write emails and translate documents. But I'm afraid we rely on it too much. My data might be used without my permission.`},

{id:132, goal:"能談自己的壓力和情緒：說出哪裡不對勁、關心身邊的人，並建議對方尋求幫助。",
w:`mental health|n.|心理健康|Mental health is just as important as physical health.|心理健康和身體健康一樣重要。
anxiety|n.|焦慮|I get a lot of anxiety before exams.|我考試前會非常焦慮。
depressed|adj.|憂鬱的；沮喪的|He's been depressed since he lost his job.|他失業以後一直很憂鬱。
overwhelmed|adj.|壓力大到受不了的；不知所措的|I feel overwhelmed by all this work.|這麼多工作讓我快受不了了。
therapist|n.|心理治療師；諮商師|I've been seeing a therapist for a few months.|我這幾個月都有在看心理諮商師。
cope|v.|應付；調適|How do you cope with stress?|你都怎麼調適壓力？
struggle|v./n.|掙扎；辛苦地應付|I'm struggling to stay focused.|我很難保持專注。
open up|phr.|敞開心房；說出心裡話|It's hard for him to open up about his feelings.|要他說出自己的感受很難。
reach out|phr.|主動聯絡；尋求協助|If you ever need to talk, just reach out.|如果你想找人聊聊，就跟我說。
drained|adj.|精疲力盡的；被掏空的|I feel completely drained after work.|下班後我覺得整個人被掏空。
self-care|n.|自我照顧|Self-care isn't selfish.|照顧自己不是自私。
vent|v.|發洩；吐苦水|Sorry, I just need to vent for a minute.|抱歉，我只是需要發洩一下。`,
ph:`I'm not myself lately.|我最近不太對勁。|Sorry I've been quiet. I'm not myself lately.
You're not alone.|你不是一個人。|A lot of people feel this way. You're not alone.
Take it one day at a time.|一天一天慢慢來。|Don't think about next year. Take it one day at a time.
It's OK not to be OK.|狀況不好也沒關係。|You don't have to smile all the time. It's OK not to be OK.`,
g:{t:"說出狀態：have trouble / can't stop / feel like + 動詞-ing", p:"have trouble + 動詞-ing（做某事有困難）｜can't stop + 動詞-ing（停不下來）｜feel like + 動詞-ing（想要做）｜don't feel like + 動詞-ing（提不起勁）", e:"這三個說法後面都接動詞-ing，很適合用來描述自己的狀態。have trouble 是「做起來有困難」：I have trouble sleeping.。can't stop 是「控制不了一直做」：I can't stop worrying.。feel like 是「想做」，否定的 don't feel like 是「沒有心情做」：I don't feel like going out.。注意都不能接 to：不說 I have trouble to sleep。",
x:`I [have trouble sleeping] these days.|我最近睡不好。
I [can't stop thinking] about work.|我沒辦法不去想工作的事。
I [don't feel like talking] right now.|我現在不想說話。`,
q:`I have trouble ___ in the morning.|getting up|to get up|get up|have trouble 後面接動詞-ing。
She can't stop ___ about her exam.|worrying|to worry|worried|can't stop 後面接動詞-ing。
I don't feel like ___ tonight. Let's order in.|cooking|to cook|cook|feel like 後面接動詞-ing。
Do you ___ trouble concentrating at work?|have|feel|make|固定說法：have trouble + 動詞-ing。
He's been so stressed that he ___ eating junk food.|can't stop|can't stopping|doesn't stop to|停不下來：can't stop + 動詞-ing。`},
sh:`You've been quiet lately. Is everything OK?|你最近很安靜，一切都還好嗎？
Honestly, I'm not myself lately. I have trouble sleeping.|老實說，我最近不太對勁，睡不好。
I'm sorry to hear that. Is it work?|聽到這個我很難過。是工作的關係嗎？
Yes. I can't stop thinking about it, even on weekends.|對。我連週末都沒辦法不去想。
That sounds exhausting. Have you thought about seeing a therapist?|聽起來好累。你有想過去看心理諮商師嗎？
Maybe I should. Thanks for listening. I needed to vent.|也許我該去。謝謝你聽我說，我需要發洩一下。`,
sp:`你最近壓力很大。跟朋友說你的狀況：哪裡不對勁、多久了、你打算怎麼辦。|I've been feeling overwhelmed for about a month. I have trouble sleeping, and I can't stop thinking about work. I feel drained every evening. I'm going to take a few days off and talk to a therapist.
朋友看起來很憂鬱。關心他，並給他兩個建議。|You seem a little down lately. I'm here if you want to open up. Maybe you could take a short break and get some rest. And if it doesn't get better, don't be afraid to reach out for help.`},

{id:133, goal:"能談氣候變遷：天氣越來越極端的現象、原因、對生活的影響，以及個人和政府可以做什麼。",
w:`global warming|n.|全球暖化|Global warming is making summers longer.|全球暖化讓夏天變得更長。
emissions|n.|排放量；排放物|We need to cut carbon emissions.|我們需要減少碳排放。
fossil fuel|n.|化石燃料|Most of our power still comes from fossil fuels.|我們大部分的電力還是來自化石燃料。
renewable energy|n.|再生能源|The country is investing in renewable energy.|這個國家正在投資再生能源。
solar panel|n.|太陽能板|They put solar panels on the roof.|他們在屋頂上裝了太陽能板。
drought|n.|乾旱|The drought lasted for six months.|這場乾旱持續了六個月。
flood|n./v.|水災；淹水|The streets flood every time it rains hard.|每次下大雨，街道就會淹水。
heat wave|n.|熱浪|Europe had another heat wave this summer.|歐洲今年夏天又有熱浪。
sea level|n.|海平面|The sea level is rising every year.|海平面每年都在上升。
melt|v.|融化|The ice is melting faster than expected.|冰融化的速度比預期的還快。
extreme|adj.|極端的|Extreme weather is becoming normal.|極端天氣漸漸變成常態。
planet|n.|星球；地球|We only have one planet.|我們只有一個地球。`,
ph:`It's a wake-up call.|這是個警訊。|Three floods in one year? It's a wake-up call.
We're running out of time.|我們快沒時間了。|We need to act now. We're running out of time.
It's now or never.|現在不做就來不及了。|If we want to save the forests, it's now or never.
Do your part.|盡你自己的一份力。|You can't fix everything, but you can do your part.`,
g:{t:"越來越……：hotter and hotter / more and more + 形容詞", p:"get / become + 短形容詞比較級 + and + 比較級（hotter and hotter）｜more and more + 長形容詞（more and more expensive）｜more and more + 名詞（more and more people）｜fewer and fewer / less and less", e:"一件事持續往同一個方向變化，中文說「越來越……」，英文把比較級說兩次：Summers are getting hotter and hotter.。短的形容詞直接重複比較級；長的形容詞只重複 more：more and more dangerous，不說 more dangerous and more dangerous。後面接名詞時，也可以說 more and more people、fewer and fewer trees。動詞常用進行式 is getting、are becoming，表示變化正在發生。",
x:`Summers are getting [hotter and hotter].|夏天越來越熱。
Typhoons are becoming [more and more dangerous].|颱風變得越來越危險。
[More and more] people are buying electric cars.|越來越多人買電動車。`,
q:`The summers here are getting ___ every year.|longer and longer|more long and long|longest and longest|短形容詞把比較級說兩次：longer and longer。
Clean water is becoming ___ expensive.|more and more|more and most|most and more|長形容詞用 more and more + 形容詞。
___ people are riding bikes to work.|More and more|Most and most|Many and many|越來越多人：more and more + 名詞。
The ice is melting faster and ___.|faster|fast|fastest|比較級說兩次：faster and faster。
There are fewer and ___ birds in this park.|fewer|few|less|可數名詞 birds 變少，用 fewer and fewer。`},
sh:`It's November, and it's still thirty degrees.|都十一月了，還有三十度。
I know. Summers are getting longer and longer.|就是啊，夏天越來越長。
And the typhoons are more and more extreme. Is it all global warming?|而且颱風越來越極端。這都是全球暖化造成的嗎？
Mostly. We burn too many fossil fuels.|大部分是。我們燒了太多化石燃料。
So what can we do? I already take the bus every day.|那我們能做什麼？我已經每天搭公車了。
That's a good start. Everyone has to do their part.|這是很好的開始，每個人都要盡一份力。`,
sp:`說說你注意到的氣候變化，還有它怎麼影響你的生活。|Summers here are getting hotter and hotter. Last year we had a heat wave for three weeks. My electricity bill is getting higher and higher. And more and more streets flood when it rains hard.
個人和政府可以為環境做什麼？各說一件事。|I think everyone can do their part. I take the train and bring my own cup. The government should invest in renewable energy and put solar panels on public buildings. We're running out of time.`},

{id:134, goal:"能向外國朋友介紹節慶和傳統：什麼時候、大家做什麼、吃什麼、背後的意義，以及自己家的習慣。",
w:`custom|n.|習俗|It's a custom to give red envelopes to children.|給小孩紅包是一種習俗。
ceremony|n.|典禮；儀式|The wedding ceremony was short and sweet.|婚禮儀式簡短又溫馨。
ancestor|n.|祖先|We honor our ancestors on this day.|我們在這一天祭拜祖先。
firecracker|n.|鞭炮|People set off firecrackers to scare away bad luck.|大家放鞭炮來趕走壞運。
reunion|n.|團圓；團聚|The whole family comes home for the reunion dinner.|全家人都會回家吃團圓飯。
symbol|n.|象徵；符號|Fish is a symbol of having more than enough.|魚象徵年年有餘。
superstition|n.|迷信|It's just a superstition, but I still follow it.|那只是迷信，但我還是會照做。
generation|n.|世代；一代人|Three generations live under one roof.|三代同堂住在一起。
legend|n.|傳說|According to legend, a monster came every winter.|根據傳說，每年冬天都會有怪獸出現。
mooncake|n.|月餅|We eat mooncakes and look at the full moon.|我們吃月餅、賞月。
pass down|phr.|傳承；傳下來|This recipe was passed down from my grandmother.|這份食譜是我奶奶傳下來的。
pray|v.|祈禱；拜拜|People go to temples to pray for good luck.|大家會去廟裡拜拜祈求好運。`,
ph:`We've always done it this way.|我們一直以來都是這樣做的。|Why do we eat the fish last? We've always done it this way.
It's said to bring good luck.|據說會帶來好運。|Wear something red. It's said to bring good luck.
It dates back hundreds of years.|這可以追溯到好幾百年前。|The festival is very old. It dates back hundreds of years.
Knock on wood.|老天保佑，希望好運繼續。|I haven't been sick all year. Knock on wood.`,
g:{t:"每個、所有、兩個都：each / every / all / both", p:"every + 單數名詞 + 單數動詞（every family has...）｜each + 單數名詞，或 each of + 複數名詞（each child gets...）｜all (of) the + 複數名詞 + 複數動詞｜both (of) + 兩個人或東西 + 複數動詞", e:"every 和 each 後面都接單數名詞，動詞也用單數：Every family has its own traditions.。every 把大家看成一整群，each 強調一個一個來：Each child gets a red envelope.。all 後面接複數名詞和複數動詞：All the shops are closed.。both 只用在兩個：Both my parents cook.。常見的錯誤是 every 後面接複數，要說 every year、every family，不說 every families。",
x:`[Every family] has its own traditions.|每個家庭都有自己的傳統。
[Each child] gets a red envelope.|每個小孩都會拿到一個紅包。
[All] my cousins and [both] my grandparents come home.|我所有的表兄弟姊妹和爺爺奶奶兩個人都會回家。`,
q:`Every house ___ red decorations on the door.|has|have|are|every + 單數名詞，動詞用單數 has。
___ the shops are closed during the holiday.|All|Every|Each|後面是複數名詞 the shops 和複數動詞 are，用 All。
Each of the children ___ a small gift.|gets|get|getting|each 當主詞時，動詞用單數 gets。
___ my parents were born in Tainan.|Both|Every|Each|兩個人都，用 Both，後面接複數動詞。
We visit my grandmother every ___.|year|years|the year|every 後面接單數名詞：every year。`},
sh:`So what do people do for Lunar New Year?|所以大家過農曆新年都做什麼？
Every family has a big reunion dinner on New Year's Eve.|每個家庭在除夕都會吃一頓豐盛的團圓飯。
That sounds nice. Why is everything red?|聽起來很棒。為什麼到處都是紅色的？
Red is a symbol of good luck. According to legend, it scares away a monster.|紅色象徵好運。根據傳說，它可以嚇跑怪獸。
Interesting! And the kids get money, right?|好有趣！然後小孩會拿到錢，對嗎？
Yes. Each child gets a red envelope. We've always done it this way.|對，每個小孩都會拿到紅包，我們一直以來都是這樣做的。`,
sp:`向外國朋友介紹一個你們的節日：什麼時候、做什麼、吃什麼。|The Moon Festival is in fall. Every family gets together for a barbecue. We eat mooncakes and look at the full moon. It's a time for family reunion.
說一個你們家代代相傳的習慣或傳統，還有它對你的意義。|Every New Year's Eve, we make dumplings together. The recipe was passed down from my grandmother. Three generations sit at the same table. It reminds me where I come from.`},

{id:135, goal:"能談自己怎麼安排時間：時間花在哪裡、什麼最容易讓你分心、怎麼避免拖延，並請別人給你建議。",
w:`procrastinate|v.|拖延；一拖再拖|I always procrastinate when I have a big project.|每次有大案子我都會拖延。
distraction|n.|讓人分心的事物|My phone is my biggest distraction.|手機是最容易讓我分心的東西。
time-consuming|adj.|很花時間的|Answering emails is so time-consuming.|回電子郵件真的很花時間。
squeeze in|phr.|擠出時間做；硬排進去|Can you squeeze in a quick meeting at two?|你兩點可以擠出時間開個短會嗎？
timer|n.|計時器|I set a timer for twenty-five minutes and start working.|我把計時器設定二十五分鐘，然後開始工作。
time management|n.|時間管理|Good time management reduces stress.|做好時間管理可以減輕壓力。
behind schedule|phr.|進度落後|We're two days behind schedule.|我們的進度落後兩天。
set aside|phr.|撥出（時間或錢）|I set aside an hour every morning to study.|我每天早上撥出一個小時讀書。
concentrate|v.|專心|I can't concentrate with all this noise.|這麼吵我沒辦法專心。
focus|v./n.|專注；焦點|Let's focus on one thing at a time.|我們一次專注在一件事情上。
realistic|adj.|實際的；務實的|Make sure your plan is realistic.|要確定你的計畫是實際可行的。
stick to|phr.|堅持；遵守|It's hard to stick to a schedule.|要照著時間表走很難。`,
ph:`I'm running behind.|我進度落後了，來不及了。|Can we move the meeting? I'm running behind.
First things first.|要事先辦。|First things first. Let's finish the report.
There aren't enough hours in the day.|一天的時間根本不夠用。|Work, kids, housework. There aren't enough hours in the day.
I'll get to it.|我會去處理的。|I know the email is important. I'll get to it this afternoon.`,
g:{t:"時間花在哪裡：spend / waste + 時間 + 動詞-ing", p:"spend + 時間 + 動詞-ing（花時間做某事）｜waste + 時間 + 動詞-ing（浪費時間做某事）｜spend + 時間 + on + 名詞｜How much time do you spend + 動詞-ing?", e:"說時間花在什麼動作上，spend 和 waste 後面先放時間，再接動詞-ing：I spend two hours commuting every day.。不能接 to：不說 spend two hours to commute。如果後面是名詞，中間加 on：I spend too much time on social media.。waste 的用法一樣，但帶有「不值得」的意思：I wasted the whole morning looking for my keys.。spend 的過去式是 spent。",
x:`I [spend two hours commuting] every day.|我每天花兩個小時通勤。
She [wasted the whole morning looking] for a file.|她浪費了一整個早上找一個檔案。
How much time do you [spend on] email?|你花多少時間在電子郵件上？`,
q:`I spend an hour ___ emails every morning.|answering|to answer|answer|spend + 時間 + 動詞-ing。
Don't waste your time ___ about it.|worrying|to worry|worried|waste + 時間 + 動詞-ing。
He spends too much time ___ his phone.|on|in|at|後面是名詞，用 spend time on + 名詞。
We ___ three hours waiting at the airport yesterday.|spent|spend|spended|昨天的事用過去式，spend 的過去式是 spent。
How much time do you spend ___ every week?|exercising|to exercise|exercise|問時間花在哪個動作上：spend + 動詞-ing。`},
sh:`You look stressed. Are you behind schedule again?|你看起來壓力很大，進度又落後了嗎？
Yes. I spent the whole morning answering emails.|對。我花了一整個早上回電子郵件。
That's so time-consuming. Why don't you set aside one hour for it?|那真的很花時間。你要不要固定撥出一個小時來處理？
I've tried, but it's hard to stick to a schedule.|我試過，但是要照著時間表走很難。
Turn off your notifications. They're a huge distraction.|把通知關掉吧，那很容易讓人分心。
Good idea. First things first. I'll finish this report.|好主意。要事先辦，我先把這份報告完成。`,
sp:`說說你一天的時間都花在哪裡，還有你最浪費時間的事。|I spend about eight hours working and one hour commuting. I also spend an hour studying English every night. My biggest distraction is my phone. I waste too much time watching short videos.
朋友老是把事情拖到最後一刻。給他三個時間管理的建議。|First, make a realistic plan and stick to it. Second, set a timer and focus on one task at a time. Third, don't leave things until the last minute. Set aside time for the hard tasks first.`},

{id:136, goal:"能聊感情的事：怎麼認識的、約會的經過、對方問了什麼，以及一段關係裡什麼對你最重要。",
w:`relationship|n.|感情；交往關係|They've been in a relationship for three years.|他們交往三年了。
crush|n.|暗戀的對象；迷戀|I had a crush on him in high school.|我高中的時候暗戀他。
ask out|phr.|約（某人）出去|He finally asked her out.|他終於約她出去了。
break up|phr.|分手|They decided to break up after the holidays.|他們決定過完節就分手。
propose|v.|求婚|He's going to propose on her birthday.|他打算在她生日那天求婚。
engaged|adj.|訂婚的|Guess what? We're engaged!|你猜怎麼了？我們訂婚了！
romantic|adj.|浪漫的|He's not very romantic, but he's kind.|他不太浪漫，但是人很好。
blind date|n.|相親；和沒見過面的人約會|My aunt set me up on a blind date.|我阿姨幫我安排了一場相親。
dating app|n.|交友軟體|They met on a dating app.|他們是在交友軟體上認識的。
first impression|n.|第一印象|My first impression of him was terrible.|我對他的第一印象很差。
fall in love|phr.|墜入愛河；愛上|It's easy to fall in love on vacation.|度假的時候很容易愛上一個人。
red flag|n.|危險訊號；警訊|He never asks about my day. That's a red flag.|他從來不問我今天過得怎樣，那是個警訊。`,
ph:`Are you seeing anyone?|你有交往的對象嗎？|So, are you seeing anyone these days?
We really hit it off.|我們一拍即合。|We talked for three hours. We really hit it off.
He's not my type.|他不是我的菜。|He's nice, but he's not my type.
It didn't work out.|後來沒有結果。|We dated for a year, but it didn't work out.`,
g:{t:"轉述問題：asked if... / asked + 疑問詞 + 主詞 + 動詞", p:"Yes / No 問句：asked (me) if + 主詞 + 動詞（時態往後退）｜疑問詞問句：asked (me) + what / where / when + 主詞 + 動詞｜語序和直述句一樣，不倒裝、不加 do / did", e:"轉述別人問的問題時，有兩個重點。第一，沒有疑問詞的問題用 if 接：「Do you like coffee?」變成 He asked if I liked coffee.。第二，語序要改回「主詞 + 動詞」，不再倒裝，也不用 do、does、did：「Where do you live?」變成 She asked where I lived.，不說 asked where did I live。時態和第 121 課一樣往後退一格。",
x:`He [asked if I was] free on Saturday.|他問我星期六有沒有空。
She [asked where I lived].|她問我住在哪裡。
They [asked what I did] for a living.|他們問我是做什麼工作的。`,
q:`He asked ___ I wanted to have dinner with him.|if|that|do|沒有疑問詞的問題，用 if 接。
She asked me where ___.|I worked|did I work|do I work|轉述問題用「主詞 + 動詞」的語序，不倒裝。
He said, "Are you single?" He asked if I ___ single.|was|did|be|be 動詞往後退一格：am 變成 was。
My mom asked ___ I would get married.|when|that|did|有疑問詞 when，後面接主詞 + 動詞。
She asked me what my name ___.|was|is it|did|疑問詞後面是「主詞 + 動詞」：what my name was。`},
sh:`So, how was your date last night?|所以，你昨晚的約會怎麼樣？
Really good. We really hit it off.|非常好，我們一拍即合。
Tell me everything. What did you talk about?|全部告訴我。你們聊了什麼？
He asked what I did for fun, and I asked where he grew up.|他問我平常喜歡做什麼，我問他在哪裡長大。
And? Did he ask you out again?|然後呢？他有再約你嗎？
Yes! He asked if I was free on Saturday.|有！他問我星期六有沒有空。`,
sp:`說說你（或朋友）第一次約會的經過：怎麼認識的、聊了什麼、結果怎麼樣。|We met on a dating app last year. On our first date, he asked what I did for a living. I asked if he liked hiking. We really hit it off, and now we're in a relationship.
你覺得一段感情裡什麼最重要？什麼是警訊？|For me, trust is the most important thing in a relationship. A good partner listens and keeps promises. If someone lies about small things, that's a red flag. Being romantic is nice, but being kind matters more.`},

{id:137, goal:"能談自己的消費習慣：錢都花在哪裡、什麼東西值得花、什麼是衝動購物，並說出自己的省錢方法。",
w:`impulse buy|n.|衝動之下買的東西|This jacket was an impulse buy.|這件外套是衝動之下買的。
luxury|n.|奢侈品；奢華|Eating out is a luxury for us these days.|這陣子外食對我們來說是一種奢侈。
savings|n.|存款；積蓄|I used my savings to buy a scooter.|我用存款買了一台機車。
splurge|v.|揮霍；花大錢犒賞自己|I splurged on a nice dinner for my birthday.|生日那天我花大錢吃了一頓好的。
frugal|adj.|節儉的|My parents are very frugal.|我爸媽非常節儉。
secondhand|adj.|二手的|I bought a secondhand bike online.|我在網路上買了一台二手腳踏車。
overspend|v.|超支；花太多|I always overspend during the holidays.|我過節的時候總是花太多。
necessity|n.|必需品|Spend on necessities first.|先把錢花在必需品上。
purchase|n./v.|購買；買的東西|It was the best purchase I made this year.|這是我今年買過最值得的東西。
value|n.|價值；划算的程度|This set is great value for the price.|以這個價錢來說，這一組很划算。
rip-off|n.|坑人的價格；敲竹槓|Two hundred for a coffee? What a rip-off!|一杯咖啡兩百塊？根本是坑人！
pricey|adj.|偏貴的|It's a bit pricey, but the quality is great.|有點貴，但品質很好。`,
ph:`It's worth every penny.|每一分錢都花得值得。|I love this mattress. It's worth every penny.
I'm on a tight budget.|我的預算很緊。|Let's cook at home. I'm on a tight budget this month.
It was a steal.|這價錢根本是撿到便宜。|Half price for a new coat? It was a steal.
I couldn't resist.|我忍不住。|It was fifty percent off. I couldn't resist.`,
g:{t:"值不值得：be worth + 名詞 / 動詞-ing", p:"be worth + 金額或名詞（It's worth the money.）｜be worth + 動詞-ing（It's worth waiting for.）｜be not worth + 名詞 / 動詞-ing｜Is it worth it?", e:"worth 是「值得」，前面一定要有 be 動詞：It is worth it.，不說 It worths it.。後面可以接名詞或金額：It's worth the price.；也可以接動詞-ing：This book is worth reading.（值得一讀）。不能接 to：不說 worth to read。最常用的整句是 It's worth it.（值得）和 It's not worth it.（不值得），it 指的是花下去的錢、時間或力氣。",
x:`This bag [is worth] the price.|這個包包值這個價錢。
That museum [is worth visiting].|那間博物館值得一去。
[It's not worth] the trouble.|不值得這麼麻煩。`,
q:`This phone is expensive, but it's worth ___.|it|for it|to it|固定說法：It's worth it.。
The movie is worth ___ twice.|watching|to watch|watch|be worth + 動詞-ing。
Is it worth ___ for the sale?|waiting|to wait|waited|be worth 後面的動詞用 -ing。
A new battery ___ worth the money.|isn't|doesn't|don't|worth 前面用 be 動詞，否定是 isn't worth。
That course ___ worth every penny.|was|did|had|worth 前面要用 be 動詞：was worth。`},
sh:`Nice headphones! Are they new?|耳機不錯耶！新的嗎？
Yes. They were an impulse buy. I couldn't resist.|對，是衝動之下買的，我忍不住。
They look pricey. Were they worth it?|看起來不便宜。值得嗎？
Worth every penny. I use them every single day.|每一分錢都值得，我每天都在用。
I'm on a tight budget, so I only buy secondhand.|我的預算很緊，所以我只買二手的。
That's smart. Some new things aren't worth the price.|很聰明啊，有些新的東西不值那個價錢。`,
sp:`說說你的消費習慣：錢主要花在哪裡、你是節儉還是愛花錢的人。|I'm pretty frugal most of the time. I spend most of my money on rent and food. But I sometimes splurge on travel, because I think it's worth it. I never buy luxury brands.
說一個你買過最值得或最後悔的東西，並說明原因。|My best purchase was a good office chair. It was a bit pricey, but it was worth every penny. I sit on it eight hours a day. My worst purchase was a gym membership, because I only went twice.`},

{id:138, goal:"能聊電玩和電競：你玩什麼、和誰玩、破關的經過，並說出終於做到或一直做不到的事。",
w:`video game|n.|電玩；電動遊戲|I play video games to relax after work.|我下班後會打電動放鬆。
console|n.|遊戲主機|Which console do you have?|你有哪一台遊戲主機？
controller|n.|手把；控制器|Pass me the other controller.|把另一支手把拿給我。
multiplayer|adj.|多人連線的|It's more fun in multiplayer mode.|多人模式比較好玩。
esports|n.|電競|Esports tournaments fill whole stadiums now.|現在電競比賽可以坐滿整個體育場。
streamer|n.|實況主|My favorite streamer plays every night.|我最喜歡的實況主每天晚上都會開台。
strategy|n.|策略；戰術|You need a good strategy to win this level.|你需要好的策略才能過這一關。
graphics|n.|畫面；繪圖|The graphics in this game are incredible.|這款遊戲的畫面好得不可思議。
addictive|adj.|讓人上癮的|This game is so addictive.|這遊戲太讓人上癮了。
level up|phr.|（遊戲裡）升級|I finally leveled up last night.|我昨晚終於升級了。
lag|n./v.|延遲；卡頓|The lag is terrible tonight.|今晚延遲得很嚴重。
teammate|n.|隊友|My teammates keep leaving the game.|我的隊友一直跳出遊戲。`,
ph:`One more round.|再一局就好。|I know it's late. One more round.
I can't put it down.|我停不下來。|This game is amazing. I can't put it down.
Game over.|遊戲結束；完蛋了。|If the boss catches you, it's game over.
Nice one!|漂亮！|You beat the boss? Nice one!`,
g:{t:"做到了沒：managed to / was able to / couldn't + 原形動詞", p:"managed to + 原形動詞（費了一番力氣，終於做到）｜was / were able to + 原形動詞（那一次做到了）｜couldn't + 原形動詞（那一次沒做到）", e:"could 是「以前一直有的能力」：I could swim when I was five.。但是說「某一次終於成功了」，不用 could，要用 managed to 或 was able to：After ten tries, I managed to beat the boss.。managed to 多了一層「不容易、費了力」的感覺。否定就沒有這個限制，那一次沒做到，直接說 couldn't：I couldn't finish the level.。三個後面都接原形動詞。",
x:`I finally [managed to beat] the last boss.|我終於打敗了最後的魔王。
We [were able to win] three games in a row.|我們成功連贏了三場。
I [couldn't finish] the level in time.|我沒能在時間內過關。`,
q:`After two hours, I finally managed ___ the puzzle.|to solve|solving|solve|managed to + 原形動詞。
The game was hard, but we ___ able to finish it.|were|did|could|was / were able to：主詞 we 用 were。
I tried five times, but I ___ beat him.|couldn't|managed|wasn't|那一次沒做到，用 couldn't + 原形動詞。
She ___ to reach the top rank last season.|managed|could|able|費了力終於做到：managed to。
Were you able ___ your old account?|to find|find|finding|be able to + 原形動詞。`},
sh:`You look sleepy. Were you gaming all night again?|你看起來很睏。又打了一整晚的電動嗎？
Guilty. But I finally managed to beat the last boss.|被你發現了。不過我終於打敗最後的魔王了。
Nice one! How many tries did it take?|漂亮！你試了幾次？
About thirty. I couldn't do it alone, so I asked a teammate for help.|大概三十次。我一個人打不過，所以找了一個隊友幫忙。
Is it that good? I'm looking for a new game.|有那麼好玩嗎？我正在找新遊戲。
It's so addictive. The graphics are incredible, and I can't put it down.|超級讓人上癮。畫面好得不可思議，我根本停不下來。`,
sp:`介紹一款你喜歡的遊戲（或朋友愛玩的遊戲）：是什麼類型、為什麼好玩。|My favorite game is a multiplayer cooking game. You need a good strategy and good teammates. The graphics are cute, and each round is only five minutes. It's really addictive.
說一次你在遊戲、運動或考試裡，試了很多次終於成功的經驗。|Last year I tried to pass my driving test. I couldn't pass the first two times, because I was too nervous. I practiced every weekend for a month. Finally, I managed to pass on my third try.`},

{id:139, goal:"能描述自己理想的家和生活方式：空間、佈置、整理習慣，並說出「要是……就好了」的願望。",
w:`minimalist|adj./n.|極簡的；極簡主義者|I like a minimalist style with very few things.|我喜歡東西很少的極簡風格。
declutter|v.|清掉雜物；斷捨離|I declutter my closet every spring.|我每年春天都會清一次衣櫃。
cramped|adj.|狹窄擁擠的|My apartment is small and cramped.|我的公寓又小又擠。
cozy|adj.|溫馨舒適的|Your living room is so cozy.|你的客廳好溫馨。
houseplant|n.|室內植物；盆栽|Houseplants make a room feel alive.|室內植物讓房間有生氣。
natural light|n.|自然光；採光|This room gets a lot of natural light.|這個房間採光很好。
rug|n.|小地毯|I bought a soft rug for the bedroom.|我幫臥室買了一塊柔軟的地毯。
curtain|n.|窗簾|Can you close the curtains?|你可以把窗簾拉上嗎？
couch|n.|沙發|I fell asleep on the couch again.|我又在沙發上睡著了。
home office|n.|居家辦公室；書房|I turned the spare room into a home office.|我把多出來的房間改成居家辦公室。
homebody|n.|喜歡待在家的人；很宅的人|I'm a homebody. I love quiet weekends.|我很宅，喜歡安靜的週末。
housework|n.|家務；家事|We share the housework equally.|我們平均分擔家事。`,
ph:`There's no place like home.|哪裡都比不上自己的家。|The trip was fun, but there's no place like home.
Less is more.|少即是多。|I only keep things I use. Less is more.
It's a work in progress.|還在慢慢整理中，還沒完成。|Sorry about the boxes. It's a work in progress.
It feels like home.|這裡有家的感覺。|I've only lived here a month, but it feels like home.`,
g:{t:"要是……就好了：I wish + 過去式", p:"I wish + 主詞 + 過去式（I wish I had...）｜I wish + 主詞 + could + 原形動詞｜be 動詞常用 were：I wish it were bigger.", e:"說「和現在的事實相反」的願望，用 I wish 加過去式。動詞用過去式不是在講過去，而是表示「這不是真的」：I wish I had a balcony.（可是我沒有陽台）。想要有某種能力或機會，用 could：I wish I could work from home.。be 動詞不管主詞是誰，正式說法都用 were：I wish my room were bigger.，口語也聽得到 was。對照一下：I hope 是可能成真的希望，I wish 是現在做不到的願望。",
x:`[I wish I had] a bigger kitchen.|要是我有大一點的廚房就好了。
[I wish I could] work from home.|要是我可以在家工作就好了。
[I wish] my room [were] brighter.|要是我的房間亮一點就好了。`,
q:`I wish I ___ a balcony. I'd grow tomatoes.|had|have|will have|和現在事實相反的願望，用過去式 had。
I wish I ___ afford a bigger place.|could|can|will|想要有能力做到：I wish I could + 原形動詞。
I wish this apartment ___ closer to the station.|were|is|will be|I wish 後面的 be 動詞用 were。
She wishes she ___ so much stuff.|didn't have|doesn't have|won't have|否定的願望也用過去式：didn't have。
I ___ I lived near the beach.|wish|hope|want|後面是過去式 lived，表示和事實相反，用 wish。`},
sh:`Welcome to my new place. It's still a work in progress.|歡迎來我的新家，還在慢慢整理中。
I love it! It's so cozy, and you get so much natural light.|我好喜歡！好溫馨，而且採光很好。
Thanks. I just wish I had a bigger kitchen.|謝謝。要是廚房大一點就好了。
It's fine. You hardly have any stuff. Are you a minimalist now?|還好啊。你的東西好少，你現在走極簡風嗎？
Kind of. I decluttered before I moved. Less is more.|算是吧。我搬家前清掉了很多東西，少即是多。
I wish I could do that. My apartment is so cramped.|要是我也做得到就好了，我的公寓好擠。`,
sp:`描述你現在住的地方：大小、風格、你最喜歡的角落。|I live in a small apartment near the station. It's a bit cramped, but it's cozy. My favorite spot is the couch by the window, because it gets a lot of natural light. I have a few houseplants there.
說三個你對住處的願望，用 I wish 開頭。|I wish I had a balcony, so I could grow some plants. I wish my kitchen were bigger. I also wish I could have a home office, because I work from home twice a week.`},

{id:140, goal:"檢核 131–139 課：AI、心理健康、氣候、節慶、時間管理、感情、消費、遊戲和居家，確認你能把一件事說清楚、說完整。",
w:`pronunciation|n.|發音方式；咬字|Your pronunciation is very clear.|你的發音很清楚。
context|n.|上下文；情境|You can guess the meaning from the context.|你可以從上下文猜出意思。
tone|n.|語氣；語調|I didn't like the tone of his message.|我不喜歡他訊息裡的語氣。
slang|n.|俚語|Teenagers use a lot of slang.|青少年很常用俚語。
idiom|n.|慣用語；成語|This idiom doesn't make sense word for word.|這個慣用語照字面看不出意思。
milestone|n.|里程碑|Finishing this level is a big milestone.|完成這個等級是一個重要的里程碑。
rephrase|v.|換個說法|Sorry, let me rephrase that.|抱歉，我換個說法。
body language|n.|肢體語言|Her body language says she's nervous.|她的肢體語言顯示她很緊張。
respond|v.|回應；回覆|He didn't respond to my question.|他沒有回應我的問題。
bilingual|adj.|雙語的；會說兩種語言的|Her kids are bilingual.|她的小孩會說兩種語言。
language barrier|n.|語言隔閡|We became friends in spite of the language barrier.|儘管有語言隔閡，我們還是成了朋友。
consistent|adj.|持續穩定的；始終如一的|The key is to be consistent every day.|關鍵是每天都要持續。`,
ph:`I'm getting the hang of it.|我漸漸抓到訣竅了。|It was hard at first, but I'm getting the hang of it.
It finally clicked.|我終於開竅了。|I listened to it ten times, and it finally clicked.
It's on the tip of my tongue.|話到嘴邊就是想不起來。|What's that actor's name? It's on the tip of my tongue.
Does that make sense?|這樣說你懂嗎？|You pay first, and then you pick it up. Does that make sense?`,
g:{t:"加強語氣：I do think... / She does work hard / I did call you", p:"主詞 + do / does + 原形動詞（現在）｜主詞 + did + 原形動詞（過去）｜說的時候把 do / does / did 唸重一點", e:"肯定句平常不加 do。但是想強調「真的」、或是反駁對方的話時，可以在動詞前面加上 do、does、did，並且唸重一點：I do like it.（我是真的喜歡）。A: You never called me. B: I did call you!（我明明有打）。加了之後，後面的動詞要變回原形：She does work hard.，不說 She does works hard.。這個用法只用在肯定句，是口語裡很自然的強調方式。",
x:`I [do think] you've improved a lot.|我真的覺得你進步很多。
She [does speak] English very well.|她的英文確實說得很好。
I [did call] you, but you didn't answer.|我真的有打給你，但是你沒接。`,
q:`A: You don't like my cooking. B: I ___ like it! I'm just full.|do|am|does|主詞是 I，強調「真的喜歡」：do + 原形動詞。
He ___ work hard. He's just slow.|does|do|is|主詞是 he，現在式的強調用 does。
I did ___ the email. Check your inbox.|send|sent|sending|did 後面接原形動詞 send。
We ___ have a problem, and we need to talk about it.|do|does|are|主詞是 we，用 do 強調真的有。
She does ___ a lot of mistakes, but she never gives up.|make|makes|making|does 後面的動詞要用原形 make。`},
sh:`Can you believe it? We've finished one hundred and forty lessons.|你相信嗎？我們已經上完一百四十課了。
I know. I couldn't even order a coffee before. Now I'm getting the hang of it.|就是啊。我以前連點一杯咖啡都不會，現在漸漸抓到訣竅了。
Your pronunciation is so much better now.|你現在的發音好太多了。
Thanks. I do still get nervous, though.|謝謝。不過我還是真的會緊張。
Me too. Sometimes a word is on the tip of my tongue, and I just freeze.|我也是。有時候話到嘴邊，我整個人就卡住了。
Then just rephrase it. That's what I do.|那就換個說法啊，我都是這樣做的。`,
sp:`回顧你學英文的過程：以前和現在有什麼不同、最大的進步是什麼。|Before, I couldn't understand people without subtitles. Then one day, it finally clicked. Now I can follow a conversation from the context. I do still make mistakes, but I'm getting the hang of it.
朋友想開始學英文，請你給建議。說三個你覺得最有用的方法。|First, be consistent. Twenty minutes every day is better than three hours on Sunday. Second, don't translate word for word. If you get stuck, just rephrase it. Third, watch real videos and copy the tone and the body language.`,
test:[131,132,133,134,135,136,137,138,139]},
];
