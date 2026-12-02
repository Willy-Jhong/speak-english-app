// Lessons 181-200: advanced expression, debate, public speaking and free conversation (C1). Same pipe-separated rows as b01.js.
// w: en|pos|zh|example|example_zh  ph: en|zh|example  g.x: en|zh  g.q: stem|answer|wrong1|wrong2|explain  sh: en|zh (dialogue lines)  sp: prompt|model
module.exports = [
{id:181, goal:"能在辯論或意見不同的討論裡站穩立場：指出對方論點的漏洞、先讓步再反駁，並保持風度。",
w:`rebuttal|n.|反駁；辯駁|Each speaker has two minutes for a rebuttal.|每位講者有兩分鐘可以反駁。
premise|n.|前提|Your argument starts from a false premise.|你的論點是從一個錯誤的前提出發的。
flaw|n.|漏洞；缺陷|There's a serious flaw in that argument.|那個論點有一個嚴重的漏洞。
contradict|v.|與……矛盾；牴觸|You're contradicting what you said a minute ago.|你現在說的和你一分鐘前說的互相矛盾。
jump to conclusions|phr.|妄下結論；太快下定論|Let's not jump to conclusions before we see the data.|在看到數據之前，我們先不要妄下結論。
stance|n.|立場|What's your stance on nuclear power?|你對核能的立場是什麼？
refute|v.|駁斥；證明……是錯的|She refuted his claim with hard numbers.|她用確切的數字駁斥了他的說法。
fallacy|n.|謬誤；似是而非的推論|It's a common fallacy that money always brings happiness.|「有錢就一定幸福」是一個常見的謬誤。
play devil's advocate|phr.|故意唱反調（來檢驗論點）|I agree with you, but let me play devil's advocate for a moment.|我同意你的看法，不過讓我先故意唱一下反調。
burden of proof|n.|舉證責任|The burden of proof is on the person who makes the claim.|舉證責任在提出主張的人身上。
undermine|v.|削弱；動搖|One weak example can undermine your whole argument.|一個薄弱的例子就可能動搖你整個論點。
hold water|phr.|站得住腳；說得通|That excuse doesn't hold water.|那個藉口站不住腳。`,
ph:`You're missing the point.|你沒抓到重點。|You're missing the point. I'm not talking about money.
Where's the evidence?|證據在哪裡？|Where's the evidence? I need more than one story.
Fair enough.|有道理；我可以接受。|You need more time? Fair enough.
I'm not convinced.|我沒有被說服。|I'm not convinced. The numbers don't add up.`,
g:{t:"先讓步再反駁：That may be true, but... / While I agree that..., ... / Granted, ...", p:"That may be true, but + 句子｜While I agree that + 句子, + 句子｜Granted, + 句子. However, ...｜Even so, + 句子", e:"辯論時直接說「你錯了」很難說服人。高手會先承認對方說對的部分，再提出自己的反駁，這樣聽起來講理，也更有說服力。最常用的是 That may be true, but...（也許是這樣，可是……）。比較正式的說法是 While I agree that + 句子，後面直接接你真正的重點：While I agree that it's expensive, it will save money in the long run.。Granted 放在句首，意思是「我承認」，後面常接 However 或 but。讓步之後想強調自己的看法不變，可以用 Even so（即使如此）。注意 While 放在句首表示讓步時，兩個子句之間用逗號，不要再加 but。",
x:`[That may be true, but] it doesn't solve the problem.|也許是這樣，可是這並沒有解決問題。
[While I agree that] the plan is risky, I still think we should try.|雖然我同意這個計畫有風險，我還是認為我們應該試試看。
[Granted], it costs more. However, it lasts twice as long.|我承認它比較貴。不過，它的壽命是兩倍。`,
q:`___ I agree that it's expensive, it will save money in the long run.|While|But|However|While 放在句首表示讓步：雖然……。But 和 However 不能這樣連接兩個子句。
That may be true, ___ it doesn't solve the problem.|but|so|because|先讓步再反駁，用 but 轉折。
Granted, the old system was slow. ___, it never crashed.|However|Because|Unless|用 Granted 承認對方的重點之後，再用 However 提出反駁。
While I see your point, ___ think you're ignoring the cost.|I still|but I still|and I|While 開頭的句子，後半句不要再加 but 或 and。
The plan has risks. Even ___, I think it's worth trying.|so|though|if|Even so：即使如此。它單獨放在句首，後面加逗號。`},
sh:`Working from home is bad for teamwork.|在家工作對團隊合作不好。
That's a big claim. Where's the evidence?|這個說法很大膽。證據在哪裡？
Granted, I don't have numbers. But people talk less online.|我承認我沒有數字。可是大家在線上比較少交談。
That may be true, but less talk doesn't mean worse work.|也許是這樣，可是交談比較少不代表工作比較差。
Fair enough. I'll back down on that one.|有道理。這一點我讓步。
And I admit that some teams really need an office.|我也承認有些團隊確實需要辦公室。`,
sp:`有人說「學生不應該帶手機到學校」。先承認對方有道理的地方，再提出你的反駁。|That may be true for young children, but teenagers are different. While I agree that phones can be a distraction, they are also useful tools for learning. Granted, some students will play games in class. Even so, a total ban doesn't hold water, because students need to learn self-control. My stance is simple. Teach them how to use phones well.
朋友說「英文只要背單字就會進步」。指出這個說法的漏洞，並說明你的看法。|I'm not convinced. There's a flaw in that argument. Knowing a word and using it are two different things. If you only memorize lists, you won't be able to speak. Granted, vocabulary matters a lot. But the premise that words alone are enough is a fallacy. You also need to listen and speak every day.`},

{id:182, goal:"能聽懂知名演講的開場、轉折和結尾手法，說出一場演講最打動你的重點，並用倒裝句強調關鍵的一句話。",
w:`keynote|n.|主題演講|She gave the keynote at this year's conference.|她在今年的大會上發表了主題演講。
thought-provoking|adj.|發人深省的|It was a thought-provoking talk about failure.|那是一場關於失敗、發人深省的演講。
compelling|adj.|很有說服力的；引人入勝的|He made a compelling case for sleeping more.|他提出了很有說服力的理由，說明為什麼要多睡。
captivate|v.|迷住；使著迷|Her opening story captivated the whole room.|她開場的故事迷住了全場。
resonate|v.|引起共鳴|His message really resonated with young people.|他傳達的訊息在年輕人之間引起很大的共鳴。
eye-opening|adj.|令人大開眼界的|The numbers in her talk were eye-opening.|她演講裡的數字令人大開眼界。
groundbreaking|adj.|開創性的；突破性的|The talk was based on groundbreaking research.|這場演講是以突破性的研究為基礎。
counterintuitive|adj.|違反直覺的|It sounds counterintuitive, but resting more helps you do more.|聽起來違反直覺，可是多休息反而讓你做得更多。
food for thought|phr.|值得深思的事|Her last question gave us food for thought.|她最後的問題很值得我們深思。
call to action|n.|行動呼籲|Every good talk ends with a clear call to action.|每一場好的演講都以清楚的行動呼籲作結。
stage presence|n.|舞台魅力；台風|He's shy in private, but he has amazing stage presence.|他私底下很害羞，可是台風非常迷人。
standing ovation|n.|起立鼓掌|The audience gave her a standing ovation.|觀眾起立為她鼓掌。`,
ph:`Let me start with a story.|讓我從一個故事說起。|Let me start with a story. It happened on my first day of work.
Here's the thing.|重點是這樣的。|Here's the thing. Nobody remembers slides.
Let that sink in.|好好想一想這句話。|Most people check their phones before they get out of bed. Let that sink in.
I'll leave you with this.|最後我想留給各位一句話。|I'll leave you with this. Be curious, not afraid.`,
g:{t:"倒裝強調：Never have I... / Not only did we... / Rarely do people...", p:"Never / Rarely / Seldom + 助動詞 + 主詞 + 動詞｜Not only + 助動詞 + 主詞 + 動詞, but + 主詞 + also ...｜Little did I know + 句子", e:"演講者想讓一句話特別有力的時候，會把 never、rarely、not only 這類否定或限制的字搬到句首，後面的主詞和助動詞跟著對調，就像問句的語序：I have never seen such courage. 變成 Never have I seen such courage.。一般動詞要借用 do、does、did：We rarely stop to think. 變成 Rarely do we stop to think.。第 158 課學過 not only ... but also，放到句首就要倒裝：Not only did she finish, but she also won.。說故事時常用 Little did I know（我當時完全不知道），後面接一般的句子。這種句型很正式、很戲劇化，適合演講和寫作，平常聊天用太多會顯得誇張。",
x:`[Never have I] felt so alive.|我從來沒有覺得這麼有活力過。
[Not only did] she finish the race, but she also won it.|她不只跑完了比賽，還贏了。
[Rarely do we] stop and ask why.|我們很少停下來問為什麼。`,
q:`Never ___ such a powerful speech.|have I heard|I have heard|I heard|Never 放在句首，後面要倒裝：助動詞 have 在主詞前面。
Rarely ___ people change their minds because of numbers alone.|do|are|have|一般動詞 change 的倒裝要借用助動詞 do。
Not only ___ the talk go viral, but it also changed the law.|did|was|has|過去的事用 did，後面的動詞 go 用原形。
Little ___ that the talk would change my life.|did I know|I knew|I did know|Little did I know：我當時完全不知道。Little 在句首也要倒裝。
___ thank our teachers.|Seldom do we|Seldom we|Seldom we do|Seldom 放在句首要倒裝：do + 主詞 + 原形動詞。`},
sh:`Did you watch the talk I sent you?|你看了我傳給你的那場演講嗎？
I did. Never have I seen such stage presence.|看了。我從來沒看過台風這麼好的人。
Right? Her message about failure really resonated with me.|對吧？她關於失敗的那段話讓我很有共鳴。
It was eye-opening. Not only did she fail, but she also lost everything.|真的讓人大開眼界。她不只失敗了，還失去了一切。
And she still ended with a call to action.|而她最後還是以行動呼籲作結。
No wonder she got a standing ovation.|難怪她得到全場起立鼓掌。`,
sp:`介紹一場讓你印象深刻的演講或影片。說它的主題、最打動你的地方，以及你學到什麼。|I recently watched a thought-provoking talk about sleep. The speaker started with a story about her own mistakes, and it captivated me right away. Her main idea was counterintuitive. If you rest more, you get more done. That really resonated with me, because I'm always tired. Never have I thought about sleep that way. It gave me a lot of food for thought.
你要做一場三分鐘的短講。說出你的開場、一個重點，和最後的行動呼籲。|Let me start with a story. Last year, I was afraid to speak English in front of anyone. Then a stranger asked me for directions, and I had to answer. Here's the thing. Not only did I survive, but I also enjoyed it. So here is my call to action. Speak to one new person this week. I'll leave you with this. Courage grows when you use it.`},

{id:183, goal:"被突然問到沒準備的問題時，能先爭取幾秒鐘思考，再有條理地說出看法，不會腦袋一片空白。",
w:`off the cuff|phr.|即興地；沒有準備地|I had no notes, so I spoke off the cuff.|我沒有帶稿，所以就即興發揮了。
impromptu|adj.|臨時的；即席的|The boss asked me to give an impromptu speech.|老闆要我臨時上去講幾句話。
on the spot|phr.|當場；立刻|I had to make a decision on the spot.|我必須當場做決定。
go blank|phr.|腦袋一片空白|I always go blank when the teacher calls my name.|老師一叫到我的名字，我的腦袋就一片空白。
ramble|v.|東拉西扯；講話沒重點|I tend to ramble when I'm nervous.|我一緊張就容易東拉西扯。
composed|adj.|沉著的；鎮定的|She stayed composed even when the questions got tough.|就算問題變得很尖銳，她還是很沉著。
wing it|phr.|臨場發揮；沒準備就上|I didn't prepare, so I'll just wing it.|我沒有準備，所以就臨場發揮吧。
think out loud|phr.|邊想邊說；把想法說出來|Sorry, I'm just thinking out loud.|抱歉，我只是邊想邊說。
buy time|phr.|爭取時間；拖延時間|I asked a question back to buy time.|我反問了一個問題來爭取時間。
tangent|n.|離題的話；岔出去的話題|Sorry, I went off on a tangent. Back to your question.|抱歉，我離題了。回到你的問題。
get to the point|phr.|講重點；切入正題|We only have a minute, so please get to the point.|我們只有一分鐘，所以請講重點。
beat around the bush|phr.|拐彎抹角|Stop beating around the bush and tell me the truth.|別再拐彎抹角了，告訴我實話。`,
ph:`That's a tough one.|這題有點難。|What's my biggest weakness? That's a tough one.
Off the top of my head, ...|我一時想到的是……|Off the top of my head, I'd say about fifty people.
Give me a second.|給我一點時間想一下。|Give me a second. I want to answer this properly.
I'm drawing a blank.|我一時想不起來。|What's her name again? I'm drawing a blank.`,
g:{t:"被逼著選的時候：If I had to choose, I'd say... / I'd have to say... / I suppose...", p:"If I had to + 原形動詞, I'd say + 答案｜I'd have to say + 答案｜I suppose + 句子｜Let me see. / Let me think.", e:"被突然問到沒想過的問題時，最怕的是沉默。母語人士會先說一句話爭取時間，再給答案。最好用的是 If I had to choose, I'd say...（如果一定要選的話，我會說……）：它用第 99 課的假設句型，表示「我還沒有完全確定，不過我的答案是這個」。I'd have to say... 意思相近，語氣更肯定一點。I suppose...（我想應該是……）聽起來比 I think 更像是邊想邊說。開口前也可以先說 Let me see. 或 Let me think.。這些說法不是在逃避問題，而是告訴對方你正在認真想。記得說完之後一定要給出答案和一個理由，不要一直繞圈子。",
x:`[If I had to choose], I'd say the mountains.|如果一定要選的話，我會說山上。
[I'd have to say] my first job taught me the most.|我得說，我的第一份工作教我最多。
[I suppose] it depends on the weather.|我想這應該要看天氣。`,
q:`If I ___ to pick one, I'd say the second design.|had|have|would have|If I had to...：假設的說法，用過去式 had。
If I had to choose, I ___ say coffee over tea.|would|will|did|If I had to..., I would say...，口語縮寫成 I'd say。
A: What's the best city you've visited? B: Hmm, let me ___.|see|look|watch|Let me see. 是「讓我想一下」，不能換成 look 或 watch。
I'd have ___ say the ending surprised me most.|to|for|that|I'd have to say...：我得說……。
I ___ it depends on who you ask.|suppose|supposed to|am supposing|I suppose + 句子：我想應該是……。這裡不用進行式。`},
sh:`Quick question. What's the best meal you've ever had?|問你一個問題。你吃過最棒的一餐是什麼？
Wow, that's a tough one. Give me a second.|哇，這題有點難。給我一點時間。
No rush. Just think out loud.|不急。邊想邊說就好。
If I had to choose, I'd say my grandmother's beef noodles.|如果一定要選的話，我會說是我奶奶的牛肉麵。
Why that one? And please get to the point.|為什麼是那個？請講重點。
Ha. Because it tasted like home. That's it.|哈。因為它有家的味道。就這樣。`,
sp:`有人突然問你：「如果只能帶一樣東西去無人島，你會帶什麼？」先爭取一點時間，再回答並說明理由。|Wow, that's a tough one. Let me think. Off the top of my head, I'd say a knife, because I could cook and build things with it. But if I had to choose only one thing, I'd have to say a good book. I suppose I can find food somehow, but I can't live without stories.
面試官突然問你一個沒準備的問題：「你最大的缺點是什麼？」不要拐彎抹角，沉著地回答。|That's a fair question. Give me a second to think. If I had to choose one, I'd say I tend to ramble when I'm nervous. I sometimes go off on a tangent instead of getting to the point. So now I pause, take a breath, and say my main idea first. It's not perfect yet, but I'm getting better.`},

{id:184, goal:"能分辨正式和口語的說法，看對象調整用字，並把一句很口語的話改寫成適合電子郵件和正式場合的版本。",
w:`obtain|v.|取得；獲得（正式）|You can obtain the form at the front desk.|你可以在櫃台取得這份表格。
ensure|v.|確保（正式）|Please ensure that all the doors are locked.|請確保所有的門都已上鎖。
inform|v.|告知（正式）|Please inform us of any changes.|如有任何變更，請告知我們。
wording|n.|措辭；用字|The wording of this email is too casual.|這封信的措辭太隨便了。
regarding|prep.|關於（正式）|I have a question regarding my order.|我有一個關於訂單的問題。
prior to|prep.|在……之前（正式）|Please arrive ten minutes prior to the meeting.|請在會議開始前十分鐘到達。
sufficient|adj.|足夠的（正式）|We do not have sufficient time to finish today.|我們沒有足夠的時間在今天完成。
commence|v.|開始（正式）|The ceremony will commence at noon.|典禮將在中午開始。
refrain from|phr.|避免；請勿（正式）|Please refrain from using your phone during the show.|表演期間請勿使用手機。
furthermore|adv.|此外；再者（正式）|The new system is faster. Furthermore, it is cheaper to run.|新系統比較快。此外，它的運作成本也比較低。
approximately|adv.|大約（正式）|The repair will take approximately two weeks.|維修大約需要兩個星期。
at your earliest convenience|phr.|請您方便時盡快|Please call me back at your earliest convenience.|請您方便時盡快回電給我。`,
ph:`Thank you for your prompt reply.|感謝您迅速的回覆。|Thank you for your prompt reply. I will send the form today.
Please do not hesitate to contact me.|如有需要，請隨時與我聯絡。|Please do not hesitate to contact me if you have any questions.
I regret to inform you that...|很遺憾通知您……|I regret to inform you that the event has been canceled.
I would be grateful if you could...|如果您能……，我會非常感激。|I would be grateful if you could send me the details.`,
g:{t:"口語換成正式：find out / discover、ask for / request、get / receive，不用縮寫", p:"口語：片語動詞、縮寫、get｜正式：單一動詞、完整寫出、精確的動詞｜find out → discover｜put off → postpone｜ask for → request｜make sure → ensure｜start → commence｜get → receive / obtain", e:"英文的正式程度主要看三件事。第一，口語愛用片語動詞，正式場合改用單一個動詞：find out 換成 discover，put off 換成 postpone，ask for 換成 request，go up 換成 increase，make sure 換成 ensure，start 換成 commence。第二，口語用縮寫，正式的信件把字寫完整：I'm、don't、we'll 寫成 I am、do not、we will。第三，get 是最口語的動詞，正式場合依意思換成 receive（收到）或 obtain（取得）。對朋友說 Can you get back to me soon?，對客戶就寫 I would be grateful if you could reply at your earliest convenience.。正式不代表句子要長，重點是用字精確、語氣客氣。反過來說，跟朋友聊天用太正式的字會顯得有距離。",
x:`We need to [postpone] the meeting.|我們需要把會議延期。
I [received] your email this morning.|我今天早上收到您的電子郵件。
Please [do not] share this document.|請勿分享這份文件。`,
q:`Which is more formal? Prices will ___ next month.|increase|go up|shoot up|正式場合用 increase，不用片語動詞 go up。
Which is more formal? I am writing to ___ a refund.|request|ask for|get|ask for 的正式說法是 request。
Which is more formal? We ___ your payment yesterday.|received|got|picked up|get 在這裡的正式說法是 receive：收到。
In a formal letter, write: I ___ attend the meeting.|will not|won't|am not gonna|正式的信件不用縮寫，won't 要寫成 will not。
You are texting a close friend. Which sounds natural? ___ for the help!|Thanks|I am most grateful|I wish to thank you|跟朋友傳訊息用簡單的口語就好，太正式的說法會顯得有距離。`},
sh:`Can you check my email to the client?|你可以幫我看一下我寫給客戶的信嗎？
Sure. Hmm, the wording is too casual for a client.|好啊。嗯，對客戶來說，這個措辭太隨便了。
How do I say that I want more details?|「我想要更多細節」要怎麼說？
Try this. I would be grateful if you could send additional details.|試試這句：如果您能提供更多細節，我會非常感激。
Nice. And how should I end it?|不錯。那結尾要怎麼寫？
Please do not hesitate to contact me. It always works.|「如有需要，請隨時與我聯絡。」這句永遠適用。`,
sp:`你要打電話給飯店，正式地詢問會議場地：說明來意、問價錢，並請對方回覆。|Good morning. I am calling to inquire about your meeting rooms. We need a room for approximately thirty people next month. Could you inform me of the price and any additional charges? I would be grateful if you could reply at your earliest convenience. Thank you very much for your time.
把這段很口語的話改成正式的說法：「嗨，我明天沒辦法去開會，可以改到下星期嗎？有問題再跟我說。」|I regret to inform you that I am unable to attend the meeting tomorrow. Would it be possible to postpone it until next week? Furthermore, I will ensure that you receive the report prior to the new date. Please do not hesitate to contact me if you have any questions.`},

{id:185, goal:"能做一段有說服力的短講：用反問和故事打動人、用三個一組的排比加強節奏，最後清楚呼籲大家行動。",
w:`rhetorical question|n.|反問句；不需要回答的問句|He opened with a rhetorical question to make us think.|他用一個反問句開場，讓我們思考。
appeal|v./n.|訴諸；打動；呼籲|The ad appeals to our fear of missing out.|這個廣告訴諸我們害怕錯過的心理。
urge|v.|強烈呼籲；力勸|I urge you to vote this Saturday.|我強烈呼籲各位這個星期六去投票。
pledge|n./v.|承諾；保證|I pledge to plant one tree every month.|我承諾每個月種一棵樹。
empower|v.|賦予能力；使有自主權|Education empowers people to change their lives.|教育讓人有能力改變自己的人生。
slogan|n.|口號；標語|A good slogan is short and easy to repeat.|好的口號又短又容易複誦。
momentum|n.|氣勢；動能|The campaign is gaining momentum.|這場活動的氣勢越來越強。
win over|phr.|爭取到……的支持；打動|She used humor to win over the audience.|她用幽默贏得了觀眾的心。
take a stand|phr.|表明立場；挺身而出|It's time to take a stand against bullying.|是時候挺身而出反對霸凌了。
speak up|phr.|勇於發聲；大聲說出來|If you see something wrong, speak up.|如果你看到不對的事，就要說出來。
rally|v./n.|號召；團結起來；集會|She rallied the whole town behind the plan.|她號召全鎮的人一起支持這個計畫。
drive home|phr.|把（重點）講到讓人牢牢記住|He repeated the number to drive home his point.|他重複那個數字，好讓大家牢牢記住他的重點。`,
ph:`The time to act is now.|現在就是行動的時候。|The time to act is now. We have talked for years.
Ask yourself this.|請問問自己這個問題。|Ask yourself this. What kind of city do you want?
Together, we can make a difference.|只要一起努力，我們就能帶來改變。|Together, we can make a difference. Let's start today.
Make no mistake.|請不要搞錯；我說得很清楚。|Make no mistake. This problem will not fix itself.`,
g:{t:"排比：三個一組的平行結構 faster, cheaper, and safer / to listen, to learn, and to act", p:"形容詞, 形容詞, and 形容詞｜to + 動詞, to + 動詞, and to + 動詞｜動詞-ing, 動詞-ing, and 動詞-ing｜We will..., we will..., and we will...", e:"有說服力的演講常常把重點三個一組排在一起，聽起來有節奏，也容易記住：It's faster, cheaper, and safer.。這叫排比。關鍵是三個項目的形式要一樣：都是形容詞、都是 to + 動詞，或都是動詞-ing。We came to listen, to learn, and to help. 聽起來很有力；如果說成 to listen, learning, and help 就亂掉了。也可以重複同一個開頭來加強語氣：We will work harder, we will work smarter, and we will not give up.。最後一項前面加 and，通常放最重要或最有力的一點。寫履歷、做簡報和列清單的時候，同樣要注意形式一致。",
x:`Our plan is [simple, fair, and safe].|我們的計畫簡單、公平，而且安全。
We are here [to listen, to learn, and to act].|我們來這裡是為了傾聽、學習和行動。
She spends her days [teaching, writing, and helping] others.|她每天教書、寫作，還有幫助別人。`,
q:`The new system is faster, cheaper, and ___.|safer|safety|more safely|三個項目的形式要一致：都是形容詞比較級。
He promised to cut costs, to create jobs, and ___ the park.|to protect|protecting|protection of|前兩項是 to + 動詞，第三項也要用 to + 動詞。
I enjoy hiking, swimming, and ___.|cooking|to cook|cook|前兩項是動詞-ing，第三項也用動詞-ing。
We need people who are honest, hard-working, and ___.|creative|creativity|create|三項都要是形容詞。
We will not wait, we will not hide, and we ___ give up.|will not|are not|have not|重複同一個開頭 we will not，三句的形式要一樣。`},
sh:`Friends, ask yourself this. Who cleans our beaches?|各位朋友，請問問自己：是誰在清理我們的海灘？
Not the tourists, not the hotels, and not the city.|不是遊客，不是飯店，也不是市政府。
We do. And we are tired, angry, and ready for change.|是我們。而我們累了、生氣了，也準備好要改變了。
So I urge you to take a stand today.|所以我呼籲各位，今天就表明立場。
Sign the pledge, bring a friend, and speak up.|簽下承諾書、帶一位朋友來，並且大聲說出來。
Together, we can make a difference.|只要一起努力，我們就能帶來改變。`,
sp:`你要說服同學或同事一起參加淨灘活動。用一個反問句開場，說三個理由，最後呼籲行動。|Ask yourself this. When was the last time you saw a clean beach? Our beaches are dirty, dangerous, and getting worse. A beach cleanup is free, fun, and good for everyone. Last year was a wake-up call, because we filled a hundred bags with trash in one morning. So I urge you to take a stand. Come this Saturday, bring a friend, and make a difference.
用一分鐘說服大家每天花十五分鐘開口說英文。要有一個口號和一個承諾。|Here is my slogan. Speak a little, every day. You don't need a teacher, a classroom, or a perfect accent. You only need fifteen minutes. Speaking every day will empower you to travel, to work, and to make new friends. Make no mistake. It will feel strange at first. But the momentum builds quickly. So make a pledge with me today. Fifteen minutes, every single day.`},

{id:186, goal:"能向外行人說明自己的專業：把術語換成白話、界定談話的範圍，並聽懂別的領域的人怎麼描述他們的工作。",
w:`jargon|n.|行話；專業術語|Try to explain it without any jargon.|試著不用任何術語來解釋。
in layman's terms|phr.|用白話來說|In layman's terms, the app saves your files online.|用白話來說，這個 App 會把你的檔案存到網路上。
hands-on|adj.|實際動手做的；實務的|I learn best from hands-on experience.|我從實際動手做的經驗學得最好。
state-of-the-art|adj.|最先進的|The lab has state-of-the-art equipment.|這間實驗室有最先進的設備。
best practice|n.|業界公認的最佳做法|Saving your work every hour is a best practice.|每個小時存一次檔是業界公認的好做法。
benchmark|n.|基準；衡量標準|We use last year's sales as a benchmark.|我們用去年的業績當作基準。
stakeholder|n.|利害關係人|We need to talk to every stakeholder before we decide.|做決定之前，我們需要和每一位利害關係人談過。
compliance|n.|法規遵循；合規|She works in compliance at a bank.|她在銀行負責法規遵循的工作。
bottleneck|n.|瓶頸|The testing stage is the bottleneck in our process.|測試階段是我們流程裡的瓶頸。
track record|n.|過去的實績|The firm has a strong track record in this field.|這家公司在這個領域有很好的實績。
rule of thumb|n.|經驗法則|As a rule of thumb, save three months of pay.|依照經驗法則，要存下三個月的薪水。
learning curve|n.|學習曲線；上手的難度|The new software has a steep learning curve.|這套新軟體很難上手。`,
ph:`Let me break it down.|讓我一步一步說明。|Let me break it down. First, we collect the data.
What that means is...|這句話的意思是……|What that means is you pay less tax.
Think of it as...|你可以把它想成……|Think of it as a library for your photos.
It's not my area of expertise.|這不是我的專業領域。|It's not my area of expertise, but I can ask a colleague.`,
g:{t:"界定談話範圍：when it comes to / as far as ... is concerned / in terms of", p:"when it comes to + 名詞 / 動詞-ing｜as far as + 名詞 + is concerned｜in terms of + 名詞｜from a + 形容詞 + point of view", e:"專業人士談事情時，常常先說清楚「我現在講的是哪一個面向」。第 150 課學過 in terms of + 名詞（就……來說）：In terms of salary, the two jobs are about the same.。這一課再加兩個。when it comes to 是「說到、談到」，後面接名詞或動詞-ing，注意這裡的 to 是介系詞，所以動詞要加 -ing：When it comes to hiring, experience matters most.。as far as ... is concerned 是「就……而言」：As far as safety is concerned, we follow every rule.。也可以用第 107 課的 point of view，說 from a legal point of view（從法律的角度來看）。這些說法讓你的話聽起來有條理，也避免把話說得太滿：你只對這個面向下結論，不是對所有事情。",
x:`[In terms of] salary, the two jobs are about the same.|就薪水來說，這兩份工作差不多。
[When it comes to] hiring, experience matters most.|說到徵才，經驗最重要。
[As far as safety is concerned], we follow every rule.|就安全而言，我們遵守每一條規定。`,
q:`In terms ___ speed, the new model is twice as fast.|of|for|with|in terms of + 名詞：就……來說。
When it comes to ___ a team, patience is key.|managing|manage|managed|when it comes to 的 to 是介系詞，後面的動詞要加 -ing。
As far as the budget is ___, we have no problems.|concerned|concerning|concern|as far as ... is concerned：就……而言。
___ a legal point of view, the contract is fine.|From|In|At|from a ... point of view：從……的角度來看。
___ it comes to customer service, they are the benchmark.|When|What|While|when it comes to：說到……。`},
sh:`So what exactly do you do at the bank?|所以你在銀行到底是做什麼的？
I work in compliance. In layman's terms, I make sure we follow the rules.|我做法規遵循。用白話來說，就是確保我們遵守規定。
Is it hard to learn?|很難學嗎？
The learning curve is steep. There's a lot of jargon.|很難上手，有很多術語。
And when it comes to new rules?|那遇到新規定的時候呢？
Let me break it down. We read them, test our systems, and train the staff.|讓我一步一步說。我們先讀條文、測試系統，再訓練員工。`,
sp:`向一位完全不懂你這一行的朋友介紹你的工作，或你熟悉的一種工作。不要用術語，舉一個生活化的比喻。|I work as a software tester. In layman's terms, I try to break apps before customers do. Think of it as checking a new car before it leaves the factory. In terms of skills, you need patience and a sharp eye. The learning curve is steep at first, but hands-on practice helps a lot. As a rule of thumb, if something can go wrong, I test it.
比較兩家廠商或兩種做法。分別從成本、速度和品質來說，最後給建議。|Let me compare two suppliers. In terms of cost, the first one is cheaper. When it comes to speed, though, the second one delivers in half the time. As far as quality is concerned, both have a good track record. The real bottleneck is shipping. So my advice is simple. If time matters most, choose the second one.`},

{id:187, goal:"能深入評論一本書或一部電影：介紹背景、分析角色和主題，並說出它為什麼打動你或讓你失望。",
w:`protagonist|n.|主角|The protagonist is a shy girl from a fishing village.|主角是一個來自漁村的害羞女孩。
villain|n.|反派；壞人|The villain is scary because he seems so normal.|這個反派之所以可怕，是因為他看起來那麼正常。
dialogue|n.|對白；對話|The dialogue is sharp, funny, and full of life.|對白犀利、有趣，而且充滿生命力。
metaphor|n.|隱喻；比喻|The storm is a metaphor for her anger.|那場暴風雨是在比喻她的憤怒。
adaptation|n.|改編作品|The film is an adaptation of a famous novel.|這部電影是改編自一本著名的小說。
portray|v.|飾演；刻畫|She portrays a mother who has lost everything.|她飾演一位失去一切的母親。
foreshadow|v.|預示；埋下伏筆|The opening scene foreshadows the ending.|開場那一幕為結局埋下了伏筆。
flashback|n.|倒敘；回憶片段|We learn about his childhood through flashbacks.|我們透過回憶片段了解他的童年。
coming-of-age|adj.|描寫成長的|It's a coming-of-age story about two brothers.|這是一個關於兩兄弟的成長故事。
theme|n.|主題|The main theme of the book is forgiveness.|這本書的主題是寬恕。
critically acclaimed|adj.|備受評論家好評的|It's a critically acclaimed film that few people have seen.|這是一部備受影評人好評、卻很少人看過的電影。
gripping|adj.|扣人心弦的|The first chapter is so gripping that I read it twice.|第一章太扣人心弦了，我讀了兩遍。`,
ph:`I didn't see that coming.|我完全沒料到會這樣。|I didn't see that coming. The quiet neighbor was the thief.
It lives up to the hype.|它名不虛傳。|It lives up to the hype. The acting is amazing.
It stayed with me for days.|它讓我回味了好幾天。|It stayed with me for days. I couldn't stop thinking about the ending.
It moved me to tears.|它讓我感動落淚。|It moved me to tears. The last scene was beautiful.`,
g:{t:"用分詞開頭介紹作品：Set in... / Based on... / Directed by..., the film...", p:"Set in + 地點 / 時代, + 主句｜Based on + 名詞, + 主句｜Directed by / Written by + 人, + 主句｜介紹內容用現在式：The film follows...", e:"影評和書評的第一句，常常用過去分詞開頭，把背景資訊壓縮在主句前面：Set in Paris, the film follows a young painter.（故事發生在巴黎，這部電影描述一位年輕畫家。）Based on a true story, the book is hard to put down.。第 156 課學過用分詞說明名詞，這裡是把分詞片語搬到句首，後面加逗號，再接主句。最重要的規則是：分詞片語說的，必須就是主句的主詞。Directed by a first-time director, the film won three awards. 是對的，因為被執導的是 the film。如果寫成 Directed by a first-time director, I loved the film. 就錯了，因為被執導的不是 I。另外，介紹作品的內容時，習慣用現在式：The film follows...、The story takes place in...。",
x:`[Set in] a small fishing village, the film follows two sisters.|故事發生在一個小漁村，這部電影描述一對姊妹。
[Based on] a true story, the book is hard to forget.|這本書根據真實故事寫成，讓人難以忘懷。
[Directed by] a first-time director, the film won three awards.|這部電影由一位首次執導的導演拍攝，贏得了三個獎項。`,
q:`___ in the future, the story follows a robot who wants to be human.|Set|Setting|Sets|用過去分詞 Set in 開頭，說明故事的背景。
Based ___ a best-selling novel, the series has millions of fans.|on|in|from|Based on：根據……改編。
___ by a famous poet, the book is full of beautiful images.|Written|Writing|Wrote|書是「被寫」的，用過去分詞 Written by。
Directed by a young woman, ___.|the film surprised everyone|I was surprised by the film|everyone was surprised|分詞片語說的必須是主句的主詞：被執導的是 the film。
In reviews, the plot is told in the present. The film ___ a teacher who returns to her hometown.|follows|following|is followed|介紹作品的內容，習慣用現在式。`},
sh:`Have you seen that new film about the lighthouse?|你看過那部關於燈塔的新電影嗎？
Not yet. Is it any good?|還沒。好看嗎？
It lives up to the hype. Set on a tiny island, it follows an old man and his dog.|它名不虛傳。故事發生在一座小島上，描述一位老人和他的狗。
Sounds slow. What's the theme?|聽起來步調很慢。主題是什麼？
Loneliness. The sea is a metaphor for his memories.|孤獨。大海是在比喻他的回憶。
OK, you've sold me. No spoilers, please.|好，你說服我了。拜託不要劇透。`,
sp:`介紹一部你很喜歡的電影或影集。用分詞開頭說明背景，再說主角、主題和你喜歡的原因。|Set in a small town by the sea, the film follows a young chef who returns home after ten years. The protagonist is stubborn but kind, and the actor portrays her beautifully. The main theme is forgiveness. The story is told through flashbacks, so we slowly learn why she left. It's a quiet film, but it stayed with me for days.
說一本書或一部電影讓你失望的地方：大家的評價、你的期待，以及問題出在哪裡。|Everyone told me the book was gripping, so I expected a lot. Based on a true story, it starts well. But the villain is boring, and the middle part is too slow. The opening scene foreshadows the ending so clearly that there are no surprises. It's a critically acclaimed novel, but for me it didn't live up to the hype.`},

{id:188, goal:"能談未來十年的趨勢：哪些東西正在興起、哪些會被淘汰，並說明這些改變對生活和工作的影響。",
w:`emerging|adj.|新興的|Many jobs will come from emerging industries.|很多工作機會會來自新興產業。
obsolete|adj.|過時的；被淘汰的|Paper maps are almost obsolete now.|紙本地圖現在幾乎被淘汰了。
disrupt|v.|顛覆；打亂|Online video disrupted the whole TV industry.|網路影片顛覆了整個電視產業。
mainstream|adj./n.|主流的；主流|Electric cars are becoming mainstream.|電動車正在變成主流。
phase out|phr.|逐步淘汰|The city will phase out its old buses by next year.|市政府將在明年以前逐步淘汰舊公車。
catch on|phr.|流行起來；被大家接受|I didn't think video calls would catch on so fast.|我沒想到視訊通話會這麼快流行起來。
skyrocket|v.|暴漲；飆升|Rents in the city center have skyrocketed.|市中心的房租已經暴漲。
tipping point|n.|臨界點|We have reached a tipping point for online shopping.|網路購物已經到了一個臨界點。
on the horizon|phr.|即將來臨；就在不久的將來|Big changes are on the horizon for the car industry.|汽車產業即將出現重大的改變。
inevitable|adj.|不可避免的|Some job losses are inevitable.|有些工作的流失是不可避免的。
unprecedented|adj.|前所未有的|Cities are growing at an unprecedented speed.|城市正以前所未有的速度成長。
here to stay|phr.|會一直存在；不會消失|Like it or not, remote work is here to stay.|不管你喜不喜歡，遠距工作都會一直存在。`,
ph:`The future is already here.|未來已經來了。|The future is already here. My watch pays for my coffee.
Who knows what the future holds?|誰知道未來會怎麼樣？|Who knows what the future holds? Maybe we'll all work from the moon.
Mark my words.|記住我說的話。|Mark my words. In ten years, nobody will carry a wallet.
Sooner or later, ...|遲早……|Sooner or later, every shop will take phone payments.`,
g:{t:"已經不再、還沒有：no longer / not ... anymore / have yet to + 原形動詞", p:"主詞 + no longer + 動詞｜主詞 + 否定 + ... + anymore｜主詞 + have / has yet to + 原形動詞｜It remains to be seen whether + 句子", e:"談趨勢的時候，最常說的就是「以前有，現在沒有了」和「大家都在等，可是還沒發生」。no longer 放在一般動詞前面、be 動詞後面，是比較正式的「不再」：People no longer carry cash.、Paper maps are no longer needed.。口語常用否定句加 anymore，放在句尾：People don't carry cash anymore.。兩個不要混在一起用，不能說 don't no longer。have yet to + 原形動詞 是「到現在還沒有」，暗示這件事將來應該會發生：Robots have yet to replace teachers.，意思和 Robots haven't replaced teachers yet. 一樣，但是更正式。不確定未來會怎樣的時候，可以說 It remains to be seen whether...（……還有待觀察）。",
x:`People [no longer] need a bank card to pay.|大家付錢不再需要金融卡了。
I don't buy newspapers [anymore].|我已經不買報紙了。
Robots [have yet to] replace human teachers.|機器人到現在還沒有取代真人老師。`,
q:`Most people ___ longer use paper maps.|no|not|don't|no longer：不再。它本身就是否定，前面不再加 don't。
We don't go to the video store ___.|anymore|no longer|already|否定句的句尾用 anymore：已經不……了。
Self-driving cars have yet ___ common in my city.|to become|become|becoming|have yet to + 原形動詞：到現在還沒有……。
Fax machines are ___ needed in most offices.|no longer|not anymore|yet to|no longer 放在 be 動詞後面。
It remains to be ___ whether people will accept robot doctors.|seen|see|seeing|It remains to be seen whether...：……還有待觀察。`},
sh:`Do you still carry cash?|你還會帶現金出門嗎？
Not anymore. I pay for everything with my phone.|不帶了。我什麼都用手機付。
Same here. Cash is almost obsolete.|我也是。現金幾乎被淘汰了。
But my grandma has yet to try it. She thinks it won't last.|可是我奶奶到現在還沒試過。她覺得這不會長久。
Sooner or later, she'll have no choice.|遲早她會沒得選。
True. Like it or not, phone payments are here to stay.|沒錯。不管喜不喜歡，手機支付都會一直存在。`,
sp:`說一個你認為十年後會消失的東西，和一個會變成主流的東西，並說明理由。|I think paper tickets will be obsolete in ten years. People no longer want to print anything, and most stations have already started to phase them out. On the other hand, electric scooters will become mainstream. Gas prices have skyrocketed, and charging stations are everywhere now. Sooner or later, the change is inevitable.
說一個大家談了很久、可是還沒有真正實現的科技。你覺得它會流行起來嗎？|People have talked about self-driving cars for years, but they have yet to arrive in my city. The technology is impressive, but most drivers don't trust it. It remains to be seen whether it will catch on. I think a tipping point is on the horizon, though. Mark my words. Once it's cheaper than a taxi, it will be here to stay.`},

{id:189, goal:"能比較不同文化的習慣和溝通方式，在可能失禮的時候先問清楚，並得體地化解誤會。",
w:`norm|n.|常規；社會規範|Tipping is the norm in some countries.|在有些國家，給小費是常規。
faux pas|n.|失禮的行為；社交上的失誤|Wearing shoes inside was a real faux pas.|在室內穿鞋真的很失禮。
hospitality|n.|好客；款待|I was touched by the hospitality of the local people.|當地人的好客讓我很感動。
hierarchy|n.|階級；上下關係|In some offices, hierarchy matters more than ideas.|在有些辦公室，階級比想法更重要。
lose face|phr.|丟臉；沒面子|He didn't want to lose face in front of his team.|他不想在團隊面前丟臉。
read between the lines|phr.|聽出言外之意|She said it was fine, but you have to read between the lines.|她說沒關係，可是你得聽出她的言外之意。
stand out|phr.|顯眼；與眾不同|With my bright red coat, I really stand out here.|穿著鮮紅色的外套，我在這裡真的很顯眼。
outspoken|adj.|直言不諱的|She's outspoken, which surprises some of her coworkers.|她說話很直，這讓一些同事很驚訝。
reserved|adj.|含蓄的；內斂的|People here seem reserved at first, but they're very warm.|這裡的人一開始看起來很含蓄，其實非常熱情。
unspoken rule|n.|不成文的規定；潛規則|It's an unspoken rule that the youngest person pours the tea.|最年輕的人負責倒茶，這是一條不成文的規定。
lost in translation|phr.|翻譯後走了樣；意思沒有傳達到|The joke was completely lost in translation.|那個笑話翻譯之後完全走樣了。
bridge the gap|phr.|拉近差距；消除隔閡|Food can bridge the gap between cultures.|食物可以拉近不同文化之間的距離。`,
ph:`None taken.|我沒有覺得被冒犯。|None taken. I know you were only joking.
It's a cultural thing.|這是文化上的差異。|It's a cultural thing. We always arrive early.
I hope I didn't offend you.|希望我沒有冒犯到你。|I hope I didn't offend you with my question.
Is that considered rude here?|這在這裡算失禮嗎？|Is that considered rude here? I usually eat with my hands.`,
g:{t:"被當成……：be considered + 形容詞 / be seen as + 名詞 / It's customary to + 原形動詞", p:"be considered + 形容詞 / 名詞｜be seen as + 名詞 / 形容詞｜be regarded as + 名詞｜It is customary to + 原形動詞｜Is it considered rude to + 原形動詞?", e:"比較文化的時候，要小心不要把自己的習慣說成唯一的標準。英文用被動式來說「在這個文化裡，這件事被當成什麼」：In Japan, slurping noodles is considered polite.（在日本，吸麵發出聲音被認為是有禮貌的。）be considered 後面直接接形容詞或名詞，不用加 as；be seen as 和 be regarded as 則一定要有 as：Silence is seen as a sign of respect.。說某個地方的習俗，可以用 It is customary to + 原形動詞（習慣上會……）：It's customary to bring a small gift.。想先確認會不會失禮，就問 Is it considered rude to + 原形動詞?。這些說法只描述現象，不評斷好壞，所以談文化差異時聽起來客觀又尊重。",
x:`In many countries, being late [is considered] rude.|在很多國家，遲到被認為是不禮貌的。
Silence [is seen as] a sign of respect.|沉默被視為尊重的表現。
[It's customary to] bring a small gift when you visit.|拜訪別人的時候，習慣上會帶一份小禮物。`,
q:`In some cultures, direct eye contact is considered ___.|rude|as rude|rudely|be considered 後面直接接形容詞，不加 as。
A firm handshake is seen ___ a sign of confidence.|as|like|to|be seen as + 名詞：被視為……。
It's customary ___ your shoes before you enter.|to take off|taking off|take off|It's customary to + 原形動詞。
Is it considered rude ___ a question about salary?|to ask|ask|asked|Is it considered rude to + 原形動詞?：……算失禮嗎？
Tipping ___ regarded as an insult in some places.|is|has|does|be regarded as：被認為是……。被動式要用 be 動詞。`},
sh:`Before we eat, is it considered rude to finish all the food?|開動之前想先問一下，把菜全部吃光算失禮嗎？
Not at all. Here, an empty plate is seen as a compliment.|完全不會。在這裡，盤子吃光被視為一種讚美。
Good. Back home, it means the host didn't cook enough.|那就好。在我的家鄉，那表示主人煮得不夠。
Really? It's a cultural thing, I guess.|真的嗎？我想這是文化上的差異。
I hope I didn't offend you by asking.|希望我這樣問沒有冒犯到你。
None taken. Asking is the best way to bridge the gap.|沒有的事。開口問是拉近距離最好的方法。`,
sp:`向外國朋友介紹你的文化裡一個不成文的規定，並說明如果不知道可能會發生什麼誤會。|Here's an unspoken rule in my culture. When someone gives you a gift, it's customary to refuse once or twice before you accept it. Taking it right away is seen as greedy. Foreign guests often don't know this, so they stand out. We also don't open gifts in front of the giver, because nobody wants to lose face. It's a cultural thing.
說一次你和外國人相處時，因為文化差異而尷尬的經驗，以及你學到什麼。|On my first trip abroad, I made a real faux pas. I asked a new colleague how much money he made. In my culture, that question is considered normal, but there it is regarded as very rude. He was too reserved to say anything, so I had to read between the lines. I apologized, and he laughed. Since then, I always ask first.`},

{id:190, goal:"檢核 181–189 課：辯論、演講、即興回答、正式用語、說服、專業說明、作品賞析、未來趨勢和文化比較，確認你能有條理地表達複雜的想法。",
w:`sophisticated|adj.|有深度的；精緻複雜的|She uses sophisticated language without sounding stiff.|她用字很有深度，聽起來卻不生硬。
command|n.|（對語言的）掌握能力|He has an excellent command of English.|他的英文掌握得非常好。
proficient|adj.|熟練的；精通的|She's proficient in three languages.|她精通三種語言。
versatile|adj.|多才多藝的；能應付各種場合的|He's a versatile speaker who can be funny or serious.|他是一位很全面的講者，可以幽默也可以嚴肅。
connotation|n.|字的隱含意味；言外之意|The word cheap has a negative connotation.|cheap 這個字帶有負面的意味。
infer|v.|推斷；推論|From her tone, I inferred that she was upset.|從她的語氣，我推斷她不太高興。
a way with words|phr.|很會說話；口才好|My grandfather had a way with words.|我爺爺很會說話。
lost for words|phr.|一時說不出話來|When I saw the gift, I was lost for words.|我看到禮物的時候，一時說不出話來。
in my element|phr.|如魚得水；在擅長的領域裡|I'm in my element when I'm teaching.|教書的時候，我如魚得水。
hold my own|phr.|不落下風；應付得來|I can hold my own in a meeting with native speakers.|和母語人士開會的時候，我應付得來。
polish|v.|潤飾；使更完美|I need to polish my presentation before Friday.|星期五以前我得把簡報再潤飾一下。
grasp|v./n.|理解；掌握|It took me a while to grasp the main idea.|我花了一點時間才理解主要的意思。`,
ph:`What I'm trying to say is...|我想說的是……|What I'm trying to say is we need more time.
If I may, ...|如果可以的話，容我……|If I may, I'd like to add one more point.
That's exactly my point.|這正是我的重點。|That's exactly my point. Nobody has time to read it all.
I beg to differ.|恕我不能同意。|I beg to differ. It's not too late at all.`,
g:{t:"用一個副詞表明態度：Frankly, ... / Admittedly, ... / Surprisingly, ... / Ideally, ...", p:"Frankly, + 句子（老實說）｜Admittedly, + 句子（不可否認）｜Surprisingly, + 句子（出乎意料的是）｜Ideally, + 句子（理想上）｜Apparently, + 句子（聽說、看來）", e:"高級的說話者常常在句子開頭放一個副詞，先讓聽的人知道自己對這件事的態度，再說內容。Frankly 是「老實說」，後面通常是不太好聽的實話：Frankly, the plan won't work.。Admittedly 是「不可否認」，用來先承認一個弱點：Admittedly, I was wrong about the cost.。Surprisingly 是「出乎意料的是」；Ideally 是「理想上」，暗示現實可能做不到；Apparently 是「聽說、看來」，表示消息是聽來的，自己不完全確定。這些副詞放在句首，後面加逗號，說的時候稍微停頓一下。一個字就能表達態度，比 I think、I feel 更簡潔，也更有變化。",
x:`[Frankly], I don't think the plan will work.|老實說，我不認為這個計畫行得通。
[Admittedly], the first version had some problems.|不可否認，第一版有一些問題。
[Ideally], we would finish by Friday.|理想上，我們會在星期五以前完成。`,
q:`___, I was wrong about the price. It was much higher.|Admittedly|Ideally|Hopefully|先承認自己的錯誤，用 Admittedly：不可否認。
Nobody expected it. ___, the shy new intern gave the best presentation.|Surprisingly|Ideally|Hopefully|結果出乎意料，用 Surprisingly。
___, we would have a bigger budget, but we have to use what we have.|Ideally|Apparently|Surprisingly|理想上會怎樣、但現實不是，用 Ideally。
I haven't seen the email myself. ___, the meeting has been moved to Monday.|Apparently|Frankly|Ideally|消息是聽來的，自己不確定，用 Apparently。
You want my honest opinion? ___, the design looks cheap.|Frankly|Apparently|Ideally|要說不太好聽的實話，用 Frankly：老實說。`},
sh:`How was the debate club last night?|昨晚的辯論社怎麼樣？
Frankly, I was lost for words at first.|老實說，我一開始不知道該說什麼。
Really? You usually have a way with words.|真的嗎？你平常很會說話啊。
Admittedly, I got better after ten minutes.|不可否認，十分鐘之後我就好多了。
So you managed to hold your own in the end?|所以你最後還是應付過來了？
I did. Surprisingly, I even won the last round.|對。出乎意料的是，我還贏了最後一輪。`,
sp:`評估你現在的英文能力：強項、弱點，以及下一步想加強什麼。用上表明態度的副詞。|Frankly, I'm proud of my progress. I have a good command of everyday English, and I can hold my own in most conversations. Admittedly, I still struggle to grasp fast speech and to infer what people really mean. Ideally, I would practice with native speakers every week. For now, I polish my speaking by recording myself.
回顧這十課。說出你覺得最有用的一個技巧，並說明它怎麼幫助你。|The most useful skill for me was buying time before I answer. I used to go blank when someone asked a hard question. Now I say that it's a tough one, and I think out loud. Surprisingly, people don't mind waiting. What I'm trying to say is that a short pause sounds confident, not weak. I'm finally in my element when I speak.`,
test:[181,182,183,184,185,186,187,188,189]},

{id:191, goal:"能說出複雜、甚至互相矛盾的感受，不再只用 happy 和 sad，並用 It's not that..., it's just that... 解釋自己真正的心情。",
w:`nostalgic|adj.|懷舊的；懷念過去的|This song makes me feel nostalgic.|這首歌讓我很懷念過去。
bittersweet|adj.|苦樂參半的；又甜又苦的|Graduation day was bittersweet.|畢業那天的心情苦樂參半。
ambivalent|adj.|心情矛盾的；拿不定態度的|I feel ambivalent about moving abroad.|對於搬到國外，我的心情很矛盾。
resent|v.|怨恨；感到不滿|I resent being treated like a child.|我很不滿被當成小孩對待。
uneasy|adj.|不安的；心神不寧的|Something about his smile made me uneasy.|他的笑容有種讓我不安的感覺。
dread|v./n.|非常害怕；擔心得要命|I'm dreading the conversation with my landlord.|我很怕要跟房東談那件事。
devastated|adj.|悲痛欲絕的；深受打擊的|She was devastated when her dog died.|她的狗過世的時候，她難過到不行。
on edge|phr.|緊張不安；神經緊繃|I've been on edge all week because of the exam.|因為考試，我整個星期都很緊繃。
bottle up|phr.|把（情緒）壓在心裡|Don't bottle up your feelings. Talk to someone.|不要把情緒壓在心裡，找個人聊聊。
put on a brave face|phr.|強顏歡笑；故作堅強|He put on a brave face, but I knew he was hurt.|他故作堅強，可是我知道他很受傷。
a lump in my throat|phr.|哽咽；喉嚨像被什麼堵住|I had a lump in my throat when I said goodbye.|說再見的時候，我哽咽了。
a weight off my shoulders|phr.|如釋重負；心裡的石頭放下了|Telling the truth was a weight off my shoulders.|說出實話之後，我如釋重負。`,
ph:`I have mixed feelings about it.|我對這件事的心情很複雜。|I have mixed feelings about it. I'm happy, but I'm scared too.
I can't put it into words.|我沒辦法用言語形容。|I can't put it into words. You had to be there.
Part of me wants to...|有一部分的我想要……|Part of me wants to stay, and part of me wants to run.
I'm torn.|我很掙扎；兩邊都放不下。|I'm torn. Both jobs sound great.`,
g:{t:"說出複雜的感受：It's not that..., it's just that... / I can't help + 動詞-ing", p:"It's not that + 句子, it's just that + 句子｜I can't help + 動詞-ing｜I can't help but + 原形動詞｜I can't help it.", e:"真實的感受常常不是一句 I'm sad 就說得完。想澄清「不是你想的那樣」時，英文用 It's not that..., it's just that...：先否定對方可能的誤會，再說出真正的原因。It's not that I don't like the job, it's just that I'm exhausted.（不是我不喜歡這份工作，只是我累壞了。）兩個 that 後面都接完整的句子。另一個常用的說法是 I can't help + 動詞-ing（我忍不住……、我沒辦法不……）：I can't help worrying about her.。口語也常說 I can't help but + 原形動詞，意思一樣：I can't help but feel a little jealous.。注意兩種不要混在一起，不說 can't help to worry。如果只想說「我控制不了」，可以直接說 I can't help it.。",
x:`[It's not that] I'm angry, it's just that I'm tired.|我不是在生氣，只是累了。
I [can't help worrying] about the future.|我忍不住會擔心未來。
I [can't help but] feel a little jealous.|我忍不住覺得有點嫉妒。`,
q:`It's not that I don't care, it's just ___ I have no time.|that|what|which|It's not that..., it's just that...：兩邊都用 that 接句子。
I can't help ___ about what she said.|thinking|to think|think|I can't help 後面接動詞-ing。
I can't help but ___ when I see that photo.|smile|smiling|to smile|can't help but 後面接原形動詞。
It's not ___ I dislike him, it's just that we have nothing in common.|that|what|if|先否定對方可能的誤會：It's not that + 句子。
A: Why are you laughing? B: Sorry, I can't help ___.|it|me|to|I can't help it.：我控制不了、我忍不住。`},
sh:`How do you feel about leaving your old job?|離開原本的工作，你有什麼感覺？
Honestly, I have mixed feelings about it.|老實說，我的心情很複雜。
Really? I thought you couldn't wait to go.|真的嗎？我以為你等不及要走了。
It's not that I'm sad, it's just that I'll miss the people.|不是我難過，只是我會想念那些人。
That makes sense. Goodbyes are always bittersweet.|可以理解。道別總是苦樂參半。
They are. Still, it's a weight off my shoulders.|是啊。不過，我還是覺得如釋重負。`,
sp:`說一件讓你心情很複雜的事，例如畢業、搬家或換工作。說出兩種不同的感受，並解釋原因。|Last month, I moved out of my family home. I have mixed feelings about it. Part of me wants to be free, and part of me already feels nostalgic. It's not that I was unhappy at home, it's just that I needed my own space. On the last night, I had a lump in my throat. It was a bittersweet day, but I can't help feeling excited.
朋友最近看起來悶悶不樂，卻說自己沒事。關心他，鼓勵他把心事說出來。|You've seemed on edge all week, and I'm a little worried. You don't have to put on a brave face with me. It's not that I want to push you, it's just that I care about you. If you bottle up your feelings, they only get heavier. Whatever it is, you can tell me. Getting it out might be a weight off your shoulders.`},

{id:192, goal:"能討論政府的政策和社會議題：說明一項政策的目的、誰受益、錢從哪裡來，並聽懂正式場合常用的倒裝假設句。",
w:`subsidy|n.|補助；補貼|The government offers a subsidy for electric scooters.|政府提供電動機車的補助。
reform|n./v.|改革|The school system needs serious reform.|學校制度需要認真改革。
legislation|n.|法規；立法|New legislation will protect delivery workers.|新的法規將保障外送員。
pension|n.|退休金；年金|He lives on a small pension.|他靠一小筆退休金過日子。
campaign|n./v.|（競選或宣傳）活動；發起運動|She is running a campaign for cleaner air.|她正在推動一項爭取乾淨空氣的活動。
referendum|n.|公民投票；公投|The city will hold a referendum on the new airport.|這座城市將針對新機場舉行公投。
petition|n.|請願書；連署|Thousands of people signed the petition.|好幾千人簽了這份請願書。
allocate|v.|分配；撥（款）|The city allocated more money to public parks.|市政府撥了更多錢給公園。
infrastructure|n.|基礎建設|Good infrastructure attracts new businesses.|良好的基礎建設會吸引新的企業。
safety net|n.|安全網；最基本的保障|Unemployment pay is a safety net for workers.|失業給付是勞工的一張安全網。
red tape|n.|繁瑣的手續；官僚程序|It took months to open my shop because of red tape.|因為手續繁瑣，我花了好幾個月才把店開起來。
crack down on|phr.|嚴加取締；大力掃蕩|The police are cracking down on drunk driving.|警方正在大力取締酒駕。`,
ph:`Something has to change.|一定要有所改變。|Something has to change. Rents are out of control.
It looks good on paper.|紙上看起來很不錯（實際上不一定）。|It looks good on paper, but will it work in real life?
It's a step in the right direction.|這是往正確的方向邁出一步。|It's a step in the right direction, but it's not enough.
The devil is in the details.|魔鬼藏在細節裡。|The devil is in the details, so read the whole plan first.`,
g:{t:"倒裝的假設句：Had we acted sooner, ... / Were I in charge, ... / Should prices rise, ...", p:"Had + 主詞 + 過去分詞, 主詞 + would have + 過去分詞｜Were + 主詞 + ..., 主詞 + would + 原形動詞｜Should + 主詞 + 原形動詞, 主詞 + will + 原形動詞｜Should you have any questions, please ...", e:"在正式的演講、新聞評論和公文裡，假設句常常把 if 省略，改把助動詞搬到主詞前面，這就是倒裝的假設句。第 159 課的 If we had acted sooner, we would have saved more. 可以說成 Had we acted sooner, we would have saved more.。第 99 課的 If I were in charge 變成 Were I in charge, I would cut the red tape.。談未來萬一發生的事，用 Should 開頭：Should prices rise again, the government will step in.，意思是 If prices rise again，語氣更正式，也暗示可能性不高。客服信件常見的 Should you have any questions, please contact us. 就是這個句型。這三種都只能用 had、were、should 開頭，不能說 Did we act sooner。平常聊天用 if 就好，可是聽懂這種句型，對看新聞和讀正式文件很有幫助。",
x:`[Had we] acted sooner, we would have saved more jobs.|要是我們早點行動，就能保住更多工作了。
[Were I] in charge, I would cut the red tape.|如果由我負責，我會簡化那些繁瑣的手續。
[Should] prices rise again, the government will step in.|萬一物價再上漲，政府就會介入。`,
q:`___ the city built more housing, rents would not have gone up so fast.|Had|Did|Would|倒裝的假設句：Had + 主詞 + 過去分詞，等於 If the city had built...。
___ I the mayor, I would spend more on public transportation.|Were|Was|Am|Were I... 等於 If I were...。倒裝只能用 were。
___ you have any questions, please call our office.|Should|Would|Had|Should you... 等於 If you...，是正式的說法。
Had they listened to the experts, the reform ___ worked.|would have|will have|had|Had 開頭的句子談過去，主句用 would have + 過去分詞。
Should the plan ___, the public will pay the price.|fail|fails|failed|Should + 主詞 + 原形動詞，動詞不加 s。`},
sh:`Did you hear about the new housing subsidy?|你聽說新的住宅補助了嗎？
I did. It's a step in the right direction.|聽說了。這是往正確的方向邁出一步。
Maybe. It looks good on paper, at least.|也許吧。至少紙上看起來不錯。
Right. The city still has to allocate the money.|對啊。市政府還得撥出這筆錢才行。
Had they started the reform earlier, we wouldn't be in this mess.|要是他們早一點開始改革，我們現在就不會這麼慘。
Exactly. Something has to change, and fast.|沒錯。一定要有所改變，而且要快。`,
sp:`介紹一項你支持或反對的政策：它的目的、誰會受益，以及你擔心的地方。|I support the new subsidy for young families. Raising children is expensive, and many couples simply can't afford it. The policy is a step in the right direction, but the devil is in the details. It looks good on paper, but if the city doesn't allocate enough money, it will only be a slogan. Had we started this reform ten years ago, more young people would have stayed here.
如果你是市長，你會優先改變哪一件事？用倒裝的假設句開頭，說明做法和理由。|Were I the mayor, I would start with public transportation. Our infrastructure is old, and the buses are always late. First, I would cut the red tape so new routes can open faster. Second, I would crack down on illegal parking near bus stops. Should the budget be too small, I would ask the public to vote in a referendum. Something has to change.`},

{id:193, goal:"能討論科技帶來的道德問題：隱私、監控、假影片和人工智慧，權衡好處和風險，並說出界線應該畫在哪裡。",
w:`surveillance|n.|監控；監視|There are surveillance cameras on every corner.|每個街角都有監視器。
consent|n./v.|同意；許可|The app shared my data without my consent.|這個 App 沒有經過我的同意就分享了我的資料。
oversight|n.|監督；把關|New technology needs public oversight.|新科技需要大眾的監督。
autonomy|n.|自主權；自主性|Patients should have autonomy over their own care.|病人對自己的醫療應該有自主權。
deepfake|n.|深度偽造的影片；深偽|The video of the president was a deepfake.|那段總統的影片是深偽影片。
safeguard|n./v.|防護措施；保護|We need safeguards to protect children online.|我們需要防護措施來保護上網的兒童。
trade-off|n.|取捨；權衡|There's a trade-off between convenience and privacy.|便利和隱私之間必須有所取捨。
manipulate|v.|操縱；操弄|Some apps are designed to manipulate our emotions.|有些 App 的設計就是要操弄我們的情緒。
monopoly|n.|壟斷；獨占|One company has a monopoly on online search.|有一家公司壟斷了網路搜尋。
plagiarism|n.|抄襲；剽竊|The student was punished for plagiarism.|那個學生因為抄襲而受到處分。
copyright|n.|著作權；版權|You can't use that song. It's protected by copyright.|你不能用那首歌，它受到著作權保護。
opt out|phr.|選擇退出；選擇不參加|You can opt out of the emails at any time.|你隨時可以選擇不再收到這些電子郵件。`,
ph:`Just because we can doesn't mean we should.|做得到不代表就應該做。|Just because we can doesn't mean we should. Think about the risks.
Where do we draw the line?|界線要畫在哪裡？|Where do we draw the line? Should parents read every message?
It's a double-edged sword.|這是一把雙面刃。|It's a double-edged sword. It saves time, but it costs jobs.
It's a slippery slope.|開了頭就很難收手；會越陷越深。|It's a slippery slope. First they read your messages, then everything.`,
g:{t:"能做不代表該做：Just because..., it doesn't mean... / The question is not whether..., but whether...", p:"Just because + 句子, it doesn't mean + 句子｜Just because + 句子 doesn't mean + 句子（口語）｜The question is not whether + 句子, but whether + 句子｜The issue isn't + 名詞. It's + 名詞.", e:"討論倫理問題時，最常見的錯誤推論是「因為 A，所以一定 B」。英文用 Just because..., it doesn't mean... 來拆穿這種推論：Just because it's legal, it doesn't mean it's right.（合法不代表就是對的。）口語常把 it 省略，直接說 Just because it's legal doesn't mean it's right.。另一個高級的說法是把問題重新定義：The question is not whether we can build it, but whether we should.（問題不在於我們能不能做，而在於該不該做。）whether 後面接完整的句子，兩邊的形式要一致，這和第 185 課的排比是同一個道理。也可以用比較短的說法：The issue isn't the technology. It's how we use it.。這些句型幫你把討論從「做不做得到」拉到真正重要的問題上。",
x:`[Just because] it's legal, it doesn't mean it's right.|合法不代表就是對的。
The question is [not whether] we can, but whether we should.|問題不在於我們能不能，而在於我們該不該。
The issue [isn't] the technology. It's how we use it.|問題不在科技，而在我們怎麼使用它。`,
q:`Just because a tool is free, it ___ mean it's safe.|doesn't|isn't|won't be|Just because..., it doesn't mean...：……不代表……。
___ because everyone does it doesn't mean it's right.|Just|Only|Even|固定說法是 Just because。
The question is not whether the camera works, ___ whether we need it.|but|and|or|not whether..., but whether...：不在於……，而在於……。
The question is not ___ robots can do the job, but whether they should.|whether|what|that|whether + 句子：是否……。
Just because you agreed to the terms, it doesn't mean you ___ them.|understood|understand to|understanding|doesn't mean 後面接完整的句子，動詞要有時態。`},
sh:`My company wants to put cameras in the office.|我的公司想在辦公室裝攝影機。
Really? Did they ask for your consent?|真的嗎？他們有徵求你們的同意嗎？
No. They say it's for safety, so we can't opt out.|沒有。他們說這是為了安全，所以我們不能拒絕。
Just because it's for safety, it doesn't mean it's fair.|就算是為了安全，也不代表這樣就公平。
I know. It's a slippery slope.|我知道。這種事開了頭就很難收手。
Exactly. Where do we draw the line?|沒錯。界線要畫在哪裡？`,
sp:`你怎麼看用人臉辨識來抓罪犯這件事？說出好處、風險和你認為需要的限制。|Facial recognition is a double-edged sword. It can help the police find criminals quickly, and that makes people feel safe. But constant surveillance has a cost. There's a trade-off between safety and privacy. Just because we can track everyone, it doesn't mean we should. We need clear safeguards and public oversight. The question is not whether the technology works, but whether we can trust the people who use it.
有人用人工智慧寫作業或做假影片。你覺得界線應該畫在哪裡？舉例說明。|Where do we draw the line? Using a tool to check your grammar is fine. But if a machine writes the whole essay and you sign your name, that's plagiarism. Deepfakes are even worse, because they can manipulate what people believe. Nobody should use your face or your voice without your consent. Just because the tool is free, it doesn't mean the result is yours.`},

{id:194, goal:"能談自己的職涯規劃：目前的位置、想去的方向、可能的風險和退路，並用 If I were to... 說出還在考慮的下一步。",
w:`aspiration|n.|抱負；志向|What are your career aspirations?|你在職涯上有什麼抱負？
pivot|v./n.|轉換方向；轉型|After ten years in sales, she pivoted to teaching.|做了十年業務之後，她轉行去教書。
sabbatical|n.|長假；進修假|He took a sabbatical to write a book.|他請了長假去寫書。
resign|v.|辭職|She resigned to start her own business.|她辭職去創業了。
freelance|adj./v.|自由接案的；接案|I do freelance design work on weekends.|我週末會接一些設計的案子。
portfolio|n.|作品集|Bring your portfolio to the interview.|面試的時候請帶你的作品集。
headhunter|n.|獵人頭顧問；獵才專員|A headhunter called me about a job in Singapore.|有一位獵人頭顧問打電話給我，談一份在新加坡的工作。
glass ceiling|n.|玻璃天花板；看不見的升遷障礙|She broke the glass ceiling and became the first female president of the bank.|她打破了玻璃天花板，成為這家銀行第一位女性總裁。
stepping stone|n.|踏腳石；跳板|This job is a stepping stone to something bigger.|這份工作是通往更大目標的跳板。
foot in the door|phr.|入門的機會；踏進去的第一步|An internship is a good way to get your foot in the door.|實習是踏進這一行很好的第一步。
fall back on|phr.|（有困難時）可以依靠；當作退路|If the business fails, I can fall back on my savings.|如果生意失敗，我還有存款可以當退路。
take the plunge|phr.|下定決心放手一搏|It's time to take the plunge and open my own shop.|該是下定決心、自己開店的時候了。`,
ph:`Where do you see yourself in five years?|你覺得五年後的自己會在哪裡？|Where do you see yourself in five years? Still in this city?
I'm at a crossroads.|我正站在人生的十字路口。|I'm at a crossroads. I could stay, or I could start over.
I'm keeping my options open.|我想保留各種可能。|I'm keeping my options open. I haven't said yes to anyone yet.
What's holding you back?|是什麼讓你裹足不前？|What's holding you back? Is it the money?`,
g:{t:"假設未來的一步：If I were to + 原形動詞, I would... / I can see myself + 動詞-ing", p:"If + 主詞 + were to + 原形動詞, 主詞 + would + 原形動詞｜Were I to + 原形動詞, ...（更正式）｜I can see myself + 動詞-ing｜I can't see myself + 動詞-ing", e:"談還沒決定、只是在腦中模擬的未來，英文用 If I were to + 原形動詞：If I were to quit, I would travel for a year.（假如我真的辭職，我會去旅行一年。）它比第 99 課的 If I quit, I would... 更有距離感，表示「這只是假設，我還沒有打算這麼做」，所以很適合談職涯上的重大決定，也適合在面試裡回答假設性的問題。不管主詞是誰，都用 were：If she were to leave, the team would fall apart.。正式的場合可以用第 192 課學的倒裝：Were I to start again, I would study design.。想像自己未來的樣子，可以說 I can see myself + 動詞-ing：I can see myself running a small bookstore.；覺得不可能，就說 I can't see myself working here in ten years.。",
x:`[If I were to] quit, I would travel for a year.|假如我真的辭職，我會去旅行一年。
[Were I to] start again, I would study design.|假如能重新開始，我會去學設計。
I [can see myself] running a small bookstore.|我可以想像自己經營一家小書店的樣子。`,
q:`If I ___ to change careers, I would become a nurse.|were|will be|am|If I were to + 原形動詞：假設未來可能的一步，用 were。
If she were to resign, who ___ her place?|would take|will take|takes|If ... were to..., 主句用 would + 原形動詞。
I can see myself ___ abroad in a few years.|living|to live|live|I can see myself + 動詞-ing：我可以想像自己……。
If the company were ___ close, I would fall back on my savings.|to|for|going|were to + 原形動詞。
I can't see myself ___ the same job for thirty years.|doing|to do|done|I can't see myself + 動詞-ing：我無法想像自己……。`},
sh:`Where do you see yourself in five years?|你覺得五年後的自己會在哪裡？
Honestly, I'm at a crossroads right now.|老實說，我現在正站在十字路口。
What's holding you back?|是什麼讓你裹足不前？
Money, mostly. If I were to resign, I would need a plan.|主要是錢。假如我真的辭職，我需要一個計畫。
Do you have anything to fall back on?|你有什麼退路嗎？
Some savings. Maybe it's time to take the plunge.|有一些存款。也許是該放手一搏的時候了。`,
sp:`說說你未來五年的職涯規劃：現在的位置、想去的方向，以及你打算怎麼做到。|Right now, I work in customer service, and it's a good stepping stone. My aspiration is to become a designer. I'm building a portfolio and doing some freelance work on weekends to get my foot in the door. In five years, I can see myself leading a small design team. If I were to fail, I could always fall back on my current skills.
朋友想辭掉穩定的工作去創業，來問你的意見。說出你的看法、風險和建議。|It sounds like you're at a crossroads. What's holding you back? If I were to start a business, I would save enough money for one year first. Don't resign right away. Keep your options open and test the idea on weekends. If it grows, take the plunge. If it doesn't, you'll still have something to fall back on.`},

{id:195, goal:"能說出一件作品為什麼打動你：描述它的美感和它喚起的感受，並從藝術談到自己對生活的體會。",
w:`aesthetic|adj./n.|美感的；美學風格|I love the clean aesthetic of this room.|我很喜歡這個房間簡潔的美感。
canvas|n.|畫布|She paints on huge canvases.|她在巨大的畫布上作畫。
curator|n.|策展人|The curator explained the idea behind the show.|策展人說明了這個展覽背後的想法。
evoke|v.|喚起；引起（情感或回憶）|The smell of rain evokes memories of my childhood.|下雨的味道喚起我童年的回憶。
capture|v.|捕捉；刻畫出|The photo captures the joy of that day.|這張照片捕捉到那一天的喜悅。
contemporary|adj.|當代的|The museum focuses on contemporary art.|這間美術館以當代藝術為主。
timeless|adj.|永恆的；不會過時的|A simple black dress is timeless.|簡單的黑色洋裝永遠不會過時。
profound|adj.|深刻的；深遠的|The film had a profound effect on me.|這部電影對我有很深的影響。
striking|adj.|引人注目的；令人驚豔的|The colors in this painting are striking.|這幅畫的色彩令人驚豔。
craftsmanship|n.|工藝；手藝|You can see the craftsmanship in every detail.|每一個細節都看得出手藝。
fleeting|adj.|短暫的；稍縱即逝的|He tries to paint fleeting moments of light.|他試著畫下稍縱即逝的光影。
mundane|adj.|平凡的；日常瑣碎的|She finds beauty in mundane things like doing the dishes.|她在洗碗這種平凡的小事裡找到美。`,
ph:`It takes my breath away.|它美得讓我屏息。|It takes my breath away every time I see it.
What do you make of it?|你怎麼解讀它？|What do you make of it? I can't tell if it's happy or sad.
To each their own.|各有所好；每個人喜歡的不一樣。|To each their own. I prefer the older paintings.
Stop and smell the roses.|停下腳步，享受生活中的美好。|Stop and smell the roses. Life isn't a race.`,
g:{t:"說出打動你的地方：There's something + 形容詞 + about... / I love the way + 句子", p:"There's something + 形容詞 + about + 名詞｜There's something about + 名詞 + that + 動詞｜I love the way + 主詞 + 動詞｜the way + 主詞 + 動詞（……的方式）", e:"談藝術最難的是說出「為什麼喜歡」。當你感覺到一種說不太清楚的特質時，英文用 There's something + 形容詞 + about...：There's something peaceful about this painting.（這幅畫有一種平靜的感覺。）形容詞要放在 something 後面，不說 a peaceful something。連形容詞都想不到的時候，可以說 There's something about her voice that moves me.（她的聲音有某種打動我的東西。）想具體指出喜歡的手法，用 I love the way + 句子：I love the way the light falls on her face.（我喜歡光線落在她臉上的樣子。）the way 後面直接接主詞和動詞，不需要加 how 或 that。這兩個句型不只適用於藝術，談人、談城市、談食物都很好用：There's something special about this place.。",
x:`[There's something peaceful about] this painting.|這幅畫有一種平靜的感覺。
There's [something about] her voice that moves me.|她的聲音有某種打動我的東西。
[I love the way] the light falls on her face.|我喜歡光線落在她臉上的樣子。`,
q:`There's ___ about old train stations.|something romantic|romantic something|some romantic|形容詞要放在 something 後面。
I love the way she ___ color.|uses|using|to use|the way 後面接主詞和動詞，動詞要有時態。
There's something about this song ___ makes me cry.|that|what|it|There's something about + 名詞 + that + 動詞。
I love ___ the artist plays with light.|the way|the way how|how way|the way 後面直接接句子，不加 how。
There's something strange ___ this photo. I can't explain it.|about|of|at|There's something + 形容詞 + about + 名詞。`},
sh:`What do you make of this one?|你怎麼解讀這一幅？
I'm not sure. But there's something sad about it.|我不確定。可是它有一種悲傷的感覺。
I love the way the artist uses blue.|我喜歡這位畫家用藍色的方式。
Me too. It evokes a rainy afternoon.|我也是。它讓人想起下雨的午後。
My brother thinks contemporary art is nonsense.|我哥覺得當代藝術都是胡鬧。
To each their own. It takes my breath away.|各有所好吧。我覺得它美得讓人屏息。`,
sp:`介紹一件打動你的作品，可以是畫、照片、音樂或建築。描述它的樣子，並說出它喚起的感受。|There's a photo in my living room that I never get tired of. It shows an old man repairing a bicycle on a quiet street. There's something timeless about it. I love the way the light falls on his hands. It captures a fleeting moment, but it evokes a whole way of life. The craftsmanship is simple, yet the effect on me is profound.
有人說「藝術沒有用」。你同意嗎？說出藝術對你的生活有什麼影響。|I beg to differ. Art doesn't pay the bills, but it changes how we see. After I visit a gallery, even mundane things look different. I notice colors, faces, and the way shadows move. Art reminds me to stop and smell the roses. Life is fleeting, and a good painting helps us slow down. To each their own, but for me, that is useful enough.`},

{id:196, goal:"能主持或接受一場深入的訪談：有禮貌地問出尖銳的問題、追問細節，被問到不想回答的事也能得體地回應。",
w:`probe|v.|追問；深入探查|The reporter kept probing for more details.|那位記者一直追問更多細節。
candid|adj.|坦率的；直言不諱的|Thank you for being so candid about your mistakes.|謝謝你這麼坦率地談自己的錯誤。
rapport|n.|融洽的關係；默契|A good host builds rapport with every guest.|好的主持人會和每一位來賓建立融洽的關係。
dodge|v.|閃避；迴避|The mayor dodged the question about taxes.|市長迴避了關於稅的問題。
evasive|adj.|閃爍其詞的|He gave an evasive answer and moved on.|他回答得閃爍其詞，然後就跳到下一題了。
shed light on|phr.|說明；讓人更了解|Can you shed some light on what happened that night?|你可以說明一下那天晚上發生了什麼事嗎？
touch on|phr.|略為提到；談到|You touched on your childhood earlier.|你剛才稍微提到了你的童年。
set the record straight|phr.|澄清事實；把話說清楚|I want to set the record straight about why I left.|關於我離開的原因，我想把事實說清楚。
in retrospect|phr.|現在回想起來|In retrospect, I should have asked for help.|現在回想起來，我當時應該求助的。
defining moment|n.|決定性的一刻|Losing that game was a defining moment in my career.|輸掉那場比賽是我職業生涯中決定性的一刻。
off-limits|adj.|不能碰的；禁止談論的|My family is off-limits. Please ask about something else.|我的家人是不能談的話題，請問別的。
open book|n.|毫無隱瞞的人|Ask me anything. I'm an open book.|想問什麼都可以，我這個人沒有什麼好隱瞞的。`,
ph:`If you don't mind my asking, ...|如果你不介意我問的話，……|If you don't mind my asking, how old were you then?
Let me push back on that.|這一點我想提出不同的看法。|Let me push back on that. The numbers tell a different story.
I'd rather not say.|我不太想說。|I'd rather not say. It's a private matter.
I'm glad you asked.|很高興你問了這個問題。|I'm glad you asked. Nobody ever asks about that.`,
g:{t:"有禮貌地問尖銳的問題：Would it be fair to say...? / Some would argue that... / What do you say to people who...?", p:"Would it be fair to say (that) + 句子?｜Some (people) would argue that + 句子. How do you respond?｜What do you say to people who + 動詞?｜That's fair. / I wouldn't say that.", e:"好的訪問者不會直接說 You failed.，而是把尖銳的話包裝成問題，讓對方有機會解釋。第一招是 Would it be fair to say...?（這樣說公平嗎？）：Would it be fair to say that the project failed?。用 would 而不用 is，語氣比較委婉，對方可以回答 That's fair. 或 I wouldn't say that.。第二招是把批評推給第三者：Some would argue that you left too early. How do you respond?（有人會說你太早離開了，你怎麼回應？）這裡的 would 表示「可能會這麼說」，你只是轉述，不是在指控。第三招是 What do you say to people who...?：What do you say to people who call you lucky?。這些句型在工作上也很好用，開會時想提出質疑，用 Would it be fair to say...? 開頭，就不會顯得咄咄逼人。",
x:`[Would it be fair to say] that the project failed?|說這個計畫失敗了，這樣公平嗎？
[Some would argue that] you left too early.|有人會說你太早離開了。
[What do you say to] people who call you lucky?|有人說你只是運氣好，你怎麼回應？`,
q:`Would it be fair ___ that you regret the decision?|to say|saying|say|Would it be fair to say...?：這樣說公平嗎？
Some ___ argue that the price is too high. How do you respond?|would|did|are|Some would argue that...：有人會說……。would 讓語氣更委婉。
What do you say ___ people who think you were just lucky?|to|for|with|What do you say to people who...?：對那些……的人，你會怎麼說？
Would it ___ fair to say that you were not ready?|be|is|being|Would it be fair to say...?
Some would argue ___ fame changed you. Is that true?|that|what|if|argue that + 句子。`},
sh:`Thank you for being so candid today.|謝謝你今天這麼坦率。
Of course. I'm an open book.|當然。我這個人沒有什麼好隱瞞的。
Would it be fair to say that your first company failed?|說你的第一家公司失敗了，這樣公平嗎？
That's fair. In retrospect, I grew too fast.|很公平。現在回想起來，我擴張得太快了。
If you don't mind my asking, how much did you lose?|如果你不介意我問的話，你賠了多少？
I'd rather not say. But it was a defining moment.|我不太想說。不過那是決定性的一刻。`,
sp:`你要訪問一位你很佩服的人。說出你想問的三個問題，其中一個要用委婉的方式問尖銳的事。|First, I would build rapport with an easy question about her childhood. Then I would probe a little deeper. If you don't mind my asking, what was the hardest year of your career? Finally, I would ask a tough one. Some would argue that you were simply lucky. How do you respond? I hope she would be candid and not dodge the question.
你正在接受訪問，被問到一個你不想回答的私人問題。得體地拒絕，再把話題帶回你想談的事。|I'm glad you asked, but my family is off-limits. I'd rather not say more about that. What I can do is shed some light on my work. Let me set the record straight. I didn't leave because of money. In retrospect, I simply needed a new challenge. That was the defining moment for me.`},

{id:197, goal:"能和朋友天南地北地聊天：自然地接話、插話、轉換話題，並用簡短的問句讓對方知道你在聽。",
w:`chit-chat|n.|閒聊；閒話家常|We spent an hour on chit-chat before the meeting started.|會議開始之前，我們閒聊了一個小時。
banter|n.|（朋友間的）鬥嘴；互相開玩笑|I miss the banter with my old coworkers.|我很想念和老同事互相開玩笑的時光。
rant|v./n.|（激動地）抱怨個不停|Sorry for ranting about my boss again.|抱歉，我又在抱怨我老闆了。
digress|v.|離題|I digress. Let's get back to the story.|我離題了。我們回到剛才的故事吧。
butt in|phr.|插嘴；打岔|Sorry to butt in, but your phone is ringing.|抱歉打岔一下，你的手機在響。
chime in|phr.|插話加入；附和|Feel free to chime in if you have an idea.|如果你有想法，隨時可以加入討論。
change the subject|phr.|轉移話題|Every time I ask about his job, he changes the subject.|每次我問到他的工作，他就轉移話題。
get a word in|phr.|插得上話|He talks so much that I can't get a word in.|他話太多了，我根本插不上話。
strike up a conversation|phr.|主動搭話；聊了起來|I never know how to strike up a conversation at parties.|在聚會上，我從來不知道該怎麼開口搭話。
on the same wavelength|phr.|想法很合拍；頻率相同|We're on the same wavelength about most things.|我們對大部分的事情想法都很合拍。
lose track of time|phr.|忘了時間|We were talking and completely lost track of time.|我們聊著聊著，完全忘了時間。
talk my ear off|phr.|對我講個沒完|She talked my ear off about her new boyfriend.|她一直跟我講她的新男友，講個沒完。`,
ph:`That makes two of us.|我也是；我們兩個一樣。|That makes two of us. I can't stand long meetings either.
I'm all ears.|我洗耳恭聽。|I'm all ears. What did she say to you?
Fill me in.|把來龍去脈告訴我。|Fill me in. What did I miss?
I lost my train of thought.|我忘了我剛才講到哪裡。|I lost my train of thought. What was I saying?`,
g:{t:"用短問句表示在聽：Did you? / Have you? / Is it?", p:"現在式的一般動詞 → Do you? / Does she?｜過去式 → Did you? / Did he?｜be 動詞 → Are you? / Is it? / Was it?｜完成式和助動詞 → Have you? / Can she? / Will they?｜否定句 → Don't you? / Isn't it? / Haven't you?", e:"聊天時如果只會說 Really? 和 Oh.，對話很快就乾掉。母語人士常用一個很短的問句回應，表示「我在聽，請繼續說」：A: I ran into Kelly yesterday. B: Did you?。做法和第 108 課的 So do I. 很像：抓出對方句子裡的助動詞或 be 動詞，再加上代名詞。對方說 I'm thinking of moving.，你回 Are you?；對方說 I've never tried sushi.，你回 Haven't you?；一般動詞就借用 do、does、did：She works nights. 回 Does she?。語調上揚表示驚訝或很有興趣，語調下降只是表示「嗯，我在聽」。它和第 16 課的附加問句不一樣：附加問句接在自己的句子後面，短問句是用來回應別人的話。說完短問句之後，最好再補一個問題，例如 Did you? How is she?，對話就能繼續下去。",
x:`A: I ran into Kelly yesterday. B: [Did you?] How is she?|A：我昨天遇到凱莉。B：是嗎？她好嗎？
A: I'm thinking of moving. B: [Are you?] Where to?|A：我在考慮搬家。B：是嗎？要搬去哪裡？
A: I've never tried sushi. B: [Haven't you?] You should.|A：我從來沒吃過壽司。B：沒吃過嗎？你應該試試。`,
q:`A: I saw a great film last night. B: ___ you? What was it?|Did|Do|Were|對方用過去式 saw，短問句用 Did you?。
A: My sister is moving to Canada. B: ___ she? When?|Is|Does|Has|對方用 be 動詞 is，短問句也用 Is she?。
A: I've just quit my job. B: ___ you? Wow.|Have|Did|Are|對方用現在完成式 I've，短問句用 Have you?。
A: Tom works on Sundays. B: ___ he? Poor guy.|Does|Is|Do|一般動詞 works 的短問句，第三人稱用 Does he?。
A: I can't stand small talk. B: ___ you? I love it.|Can't|Don't|Aren't|對方用 can't，短問句也用 Can't you?。`},
sh:`You'll never believe who I met at the gym.|你絕對不會相信我在健身房遇到誰。
Who? I'm all ears.|誰？我洗耳恭聽。
My old math teacher. We talked for an hour.|我以前的數學老師。我們聊了一個小時。
Did you? How is he doing these days?|真的嗎？他最近過得怎麼樣？
Great. He talked my ear off about his garden.|很好。他一直跟我講他的花園，講個沒完。
Sorry to butt in, but your coffee is getting cold.|抱歉打個岔，你的咖啡快涼了。`,
sp:`說一次你和朋友聊到忘了時間的經驗：你們在哪裡、聊了什麼、為什麼聊得這麼開心。|Last Friday, I met an old classmate for coffee. We started with a little chit-chat, but soon we were talking about everything. We're on the same wavelength, so the banter never stops. I ranted about my boss, and she talked my ear off about her new apartment. We completely lost track of time. When we finally looked up, the café was closing.
你在聚會上遇到一個不認識的人。說說你會怎麼開口搭話、怎麼讓對話繼續下去。|I usually strike up a conversation with a simple question about the food or the music. Then I listen and react. If someone says she just moved here, I ask where she is from. Short questions show that I'm all ears. If I digress, I just say sorry and change the subject. I never butt in when someone else is talking, but I chime in when I have something to add.`},

{id:198, goal:"能自然地結束一段對話：找台階收尾、約好下次見面、得體地道別，並在久別重逢時很快接上話。",
w:`get-together|n.|（非正式的）聚會|We're having a small get-together on Saturday.|我們星期六有一個小聚會。
drop by|phr.|順道拜訪；過來坐坐|Drop by anytime. I'm usually home after six.|隨時過來坐坐，我通常六點以後在家。
drift apart|phr.|漸行漸遠；慢慢疏遠|We drifted apart after college.|大學畢業後，我們就慢慢疏遠了。
likewise|adv.|我也是；彼此彼此|Likewise. It was great to see you too.|我也是。能見到你，我也很高興。
out of the blue|phr.|突然地；出乎意料地|She called me out of the blue after ten years.|過了十年，她突然打電話給我。
see off|phr.|送行|My whole family came to the airport to see me off.|我們全家人都到機場來送我。
hit the road|phr.|上路；出發|It's getting late. We should hit the road.|時間不早了，我們該上路了。
pick up where we left off|phr.|從上次停下的地方接下去|Even after five years, we picked up where we left off.|就算過了五年，我們還是馬上接上話，好像從來沒有分開過。
overstay my welcome|phr.|待太久惹人嫌|I should go. I don't want to overstay my welcome.|我該走了，我不想待太久惹人嫌。
tied up|adj.|忙得走不開；被事情纏住|I'm tied up all morning, but I'm free after lunch.|我整個早上都走不開，不過午餐之後有空。
long overdue|adj.|早就該做的；拖了很久的|This dinner is long overdue.|這頓飯早就該吃了。
cross paths|phr.|不期而遇；碰面|I'm sure we'll cross paths again someday.|我相信我們有一天會再相遇的。`,
ph:`I won't keep you.|我就不耽誤你了。|I won't keep you. I know you're busy.
Let's do this again soon.|我們改天再聚。|Let's do this again soon. Maybe next month?
Don't be a stranger.|要常聯絡喔。|Don't be a stranger. Call me when you're in town.
Safe travels.|一路平安。|Safe travels. Text me when you land.`,
g:{t:"得體地結束對話：I'd better + 原形動詞 / I should let you go / It was great + 動詞-ing", p:"I'd better + 原形動詞（= I had better）｜I'd better not + 原形動詞｜I should get going. / I should let you go.｜It was great + 動詞-ing + ...｜Anyway, ...（準備收尾的訊號）", e:"英文的對話很少突然結束，通常分三步。第一步是放出收尾的訊號，最常見的是 Anyway 或 Well，語調下降。第二步是給一個離開的理由，用 I'd better + 原形動詞：I'd better get back to work.。I'd 是 I had 的縮寫，可是它說的是現在或馬上要做的事，不是過去；後面接原形動詞，不加 to。否定是 I'd better not：I'd better not stay too long.。它帶有「不這樣做會有不好的結果」的意思，所以比 I should 更強。體貼一點的說法是把理由放在對方身上：I should let you go.（我不耽誤你了。）第三步是說一句好話再道別：It was great + 動詞-ing，例如 It was great seeing you. 或 It was great talking to you.。三步都做到，對方就不會覺得你急著走。",
x:`[I'd better] get back to work.|我該回去工作了。
[I'd better not] stay too long.|我最好不要待太久。
[It was great seeing] you again.|很高興再見到你。`,
q:`It's almost midnight. I'd better ___ home.|go|to go|going|I'd better 後面接原形動詞，不加 to。
I'd ___ not drink any more coffee. I need to sleep tonight.|better|good|should|I'd better not + 原形動詞：最好不要……。
It was great ___ to you. Let's do this again soon.|talking|talk|talked|It was great + 動詞-ing。
"I'd better hurry." Here, I'd is short for ___.|I had|I would|I did|I'd better 是 I had better 的縮寫，可是說的是現在該做的事。
Your friend keeps looking at the clock. You say: I should let you ___.|go|to go|going|let + 人 + 原形動詞。I should let you go. 是體貼的收尾說法。`},
sh:`Wow, is it five already? I lost track of time.|哇，已經五點了嗎？我都忘了時間。
Me too. Anyway, I won't keep you.|我也是。好啦，我就不耽誤你了。
I'd better head home. My sister is waiting.|我該回家了。我妹妹在等我。
Of course. It was great seeing you again.|當然。很高興再見到你。
Likewise. Let's do this again soon.|我也是。我們改天再聚。
Definitely. And don't be a stranger.|一定。要常聯絡喔。`,
sp:`你在路上巧遇多年不見的老朋友，聊了幾分鐘後必須離開。得體地結束對話，並約好下次見面。|Wow, I can't believe we crossed paths here. It's been years. I'd love to hear more, but I'd better get back to the office. I'm tied up all afternoon. A real get-together is long overdue, so let's have dinner next week. It was great seeing you. Don't be a stranger.
朋友要搬到國外，你去機場送行。說幾句道別的話：回憶、祝福，以及保持聯絡的約定。|I can't believe I'm here to see you off. I hate goodbyes, so I'll keep this short. We've been friends for ten years, and I'm not going to let us drift apart. Call me every weekend, and drop by whenever you're back in town. I know we'll pick up where we left off. Safe travels, my friend.`},

{id:199, goal:"能完整說出自己學英文的故事：起點、最難熬的階段、有效的方法和現在的改變，並用 had been + 動詞-ing 說明在那之前已經持續了多久。",
w:`mother tongue|n.|母語|Mandarin is my mother tongue.|中文是我的母語。
from scratch|phr.|從零開始；從頭做起|I learned English from scratch at the age of thirty.|我三十歲的時候從零開始學英文。
trial and error|n.|反覆嘗試；從錯誤中摸索|I found my study method through trial and error.|我是在反覆嘗試中找到自己的讀書方法。
rewarding|adj.|很有成就感的；值得的|Teaching children is hard but rewarding.|教小孩很辛苦，可是很有成就感。
daunting|adj.|令人卻步的；嚇人的|Speaking to a native speaker felt daunting at first.|一開始，跟母語人士說話讓我很卻步。
stumble|v.|結結巴巴；說話卡住|I stumbled over the long words, but nobody laughed.|我念到長單字的時候卡住了，可是沒有人笑。
rusty|adj.|生疏的；荒廢了的|My English is a little rusty. I haven't used it for years.|我的英文有點生疏了，已經好幾年沒用了。
brush up on|phr.|重新溫習；把……練回來|I need to brush up on my grammar before the trip.|出發之前，我需要把文法重新溫習一下。
get the hang of|phr.|抓到訣竅；上手|It took me a month to get the hang of it.|我花了一個月才抓到訣竅。
shy away from|phr.|（因為害怕而）不敢去做|I used to shy away from phone calls in English.|我以前不敢用英文講電話。
make a fool of myself|phr.|出糗；出洋相|I was afraid to make a fool of myself in class.|我以前很怕在課堂上出糗。
keep at it|phr.|堅持下去；繼續努力|It's hard at first, but keep at it.|一開始很難，可是要堅持下去。`,
ph:`It didn't happen overnight.|這不是一夜之間發生的。|It didn't happen overnight. It took me three years.
Never in a million years.|做夢也想不到；絕對不可能。|Never in a million years did I think I could do this.
Little by little, ...|一點一點地，……|Little by little, the words started to make sense.
If I can do it, so can you.|我做得到，你也可以。|If I can do it, so can you. Just start today.`,
g:{t:"在那之前一直在做：had been + 動詞-ing", p:"主詞 + had been + 動詞-ing + for / since ...｜had been + 動詞-ing + when / before + 過去式｜How long had you been + 動詞-ing?｜hadn't been + 動詞-ing", e:"說自己的故事時，常常需要說「在某個過去的時間點之前，我已經持續做了一陣子」。這時用 had been + 動詞-ing：I had been studying English for six years before I spoke to a foreigner.（在我第一次跟外國人說話之前，我已經學了六年英文。）第 101 課的 have been + 動詞-ing 是從過去持續到「現在」；這一課的 had been + 動詞-ing 是持續到「過去的某個時間點」。和第 128 課的 had + 過去分詞比較：had studied 強調在那之前「做完了」，had been studying 強調「一直在做」的過程和持續的時間，所以常常搭配 for 和 since。它也常用來解釋過去的狀態：I was tired because I had been working all night.。問句是 How long had you been...?。",
x:`I [had been studying] English for six years before I spoke to a foreigner.|在我第一次跟外國人說話之前，我已經學了六年英文。
She was tired because she [had been working] all night.|她很累，因為她工作了一整夜。
How long [had you been waiting] when the bus came?|公車來的時候，你已經等多久了？`,
q:`I ___ English for ten years before I finally spoke it.|had been learning|have been learning|was learned|持續到過去某個時間點，用 had been + 動詞-ing。
My eyes were red because I had been ___ all night.|reading|read|to read|had been 後面接動詞-ing。
How long ___ you been living there when you met her?|had|have|did|問「到那時候為止持續了多久」：How long had you been...?
We had been walking ___ two hours when it started to rain.|for|since|during|一段時間用 for。
I love this city. I ___ here since last year, and I don't want to leave.|have been living|had been living|was living|從過去持續到現在，用 have been + 動詞-ing，不是 had been。`},
sh:`Your English is so good. Were you born abroad?|你的英文好好。你是在國外出生的嗎？
Not at all. I learned it from scratch.|完全不是。我是從零開始學的。
Really? How long had you been studying before you felt confident?|真的嗎？你學了多久才覺得有自信？
About three years. It didn't happen overnight.|大概三年。這不是一夜之間發生的。
I always shy away from speaking. I hate making mistakes.|我總是不敢開口。我很討厭犯錯。
I used to be the same. Keep at it. If I can do it, so can you.|我以前也一樣。堅持下去。我做得到，你也可以。`,
sp:`說出你學英文的故事：什麼時候開始、最難熬的階段、後來是什麼方法讓你進步。|English is not my mother tongue, and I started almost from scratch. I had been studying grammar for years before I dared to speak. At first, every conversation felt daunting, and I was afraid to make a fool of myself. Then I started speaking for fifteen minutes every day. Little by little, I got the hang of it. It didn't happen overnight, but it has been a rewarding journey.
鼓勵一位剛開始學英文、很怕開口的朋友。分享你的經驗，並給他兩個具體的建議。|I know how you feel, because I used to shy away from speaking too. I stumbled over every sentence. But nobody cares about your mistakes as much as you do. First, speak a little every day, even to yourself. Second, learn through trial and error and don't wait until you're perfect. Keep at it. If I can do it, so can you.`},

{id:200, goal:"檢核 191–199 課：情緒、政策、科技倫理、職涯、藝術、訪談、自由對話和你自己的英文故事，確認你能自在地用英文聊各種話題，說錯了也能馬上修正。",
w:`dedication|n.|全心投入；奉獻|It takes real dedication to study every single day.|每天都念書需要真正的投入。
commitment|n.|承諾；決心|Learning a language is a long-term commitment.|學語言是一個長期的承諾。
hard-earned|adj.|辛苦得來的|Enjoy your hard-earned rest.|好好享受你辛苦換來的休息吧。
embark|v.|開始（一段旅程或新的階段）|She is about to embark on a new career.|她即將展開新的職業生涯。
reminisce|v.|回憶往事；話當年|We stayed up late reminiscing about our school days.|我們熬夜聊起學生時代的往事。
toast|n./v.|敬酒；舉杯祝賀|I'd like to make a toast to our teacher.|我想舉杯敬我們的老師。
raise the bar|phr.|提高標準|Each new goal raises the bar a little higher.|每一個新目標都把標準再提高一點。
pay it forward|phr.|把善意傳下去；回饋給別人|A stranger helped me, so now I try to pay it forward.|曾經有個陌生人幫過我，所以我現在想把這份善意傳下去。
come full circle|phr.|繞了一圈回到原點|I studied here, and now I teach here. I've come full circle.|我當年在這裡念書，現在在這裡教書，繞了一圈又回到原點。
pat on the back|n.|（口頭的）稱讚；鼓勵|You finished all two hundred lessons. Give yourself a pat on the back.|你完成了全部兩百課，給自己一個鼓勵吧。
icing on the cake|phr.|錦上添花；額外的好事|I passed the test, and the high score was the icing on the cake.|我通過了考試，高分更是錦上添花。
broaden my horizons|phr.|開拓眼界|Learning English has broadened my horizons.|學英文開拓了我的眼界。`,
ph:`Here's to new beginnings.|敬新的開始。|Here's to new beginnings. Raise your glass.
I couldn't have done it without you.|沒有你，我不可能做到。|I couldn't have done it without you. Thank you for everything.
This is just the beginning.|這只是開始而已。|This is just the beginning. The real fun starts now.
The best is yet to come.|最好的還在後頭。|The best is yet to come. Keep going.`,
g:{t:"說錯了怎麼修正：Or rather, ... / Let me rephrase that. / What I meant was...", p:"..., or rather, + 更準確的說法｜Let me rephrase that. + 重說一次｜What I meant was + 句子｜Sorry, I meant + 正確的字｜Let me start over.", e:"流利不代表不會說錯，而是說錯之後能自然地接下去。母語人士也常常講到一半改口，他們不會停下來道歉，而是用一句話修正，然後繼續說。第 170 課學過 I mean，這一課再加幾個更清楚的說法。發現用字不夠準確，用 or rather 換成更好的說法：It was expensive, or rather, overpriced.（它很貴，或者應該說，貴得不合理。）整句話說得亂七八糟，就說 Let me rephrase that.（讓我換個方式說。）然後重說一次。對方誤會你的意思時，用 What I meant was...（我的意思其實是……）。只是說錯一個字，簡單說 Sorry, I meant Tuesday. 就夠了。想整段重來，可以說 Let me start over.。記住：修正的時候語氣要輕鬆，停太久或一直道歉，反而會讓對方更注意你的錯誤。",
x:`It was expensive, [or rather], overpriced.|它很貴，或者應該說，貴得不合理。
[Let me rephrase that.] We need more time, not more money.|讓我換個方式說。我們需要的是更多時間，不是更多錢。
[What I meant was] that we should wait.|我的意思其實是我們應該等一等。`,
q:`I'll see you on Monday. Sorry, I ___ Tuesday.|meant|mean to|was meaning|說錯一個字，用 Sorry, I meant + 正確的字。
He's my boss, or ___, my former boss.|rather|better|instead|or rather：或者應該說……，用來換成更準確的說法。
That came out wrong. Let me ___ that.|rephrase|retell to|talk|Let me rephrase that.：讓我換個方式說。
No, no. What I ___ was that the plan needs more work, not that it's bad.|meant|mean|meaning|澄清剛才說過的話，用過去式 What I meant was...。
I've lost my place. Let me start ___.|over|off|up|Let me start over.：讓我從頭再說一次。`},
sh:`So this is it. The last lesson.|所以就是這一課了。最後一課。
I know. I couldn't have done it without you.|是啊。沒有你，我不可能做到。
You did the hard part. Or rather, you did all of it.|最難的部分是你做的。或者應該說，全部都是你做的。
Thank you. It took real commitment.|謝謝。這真的需要很大的決心。
Here's to new beginnings. What will you do next?|敬新的開始。你接下來要做什麼？
Keep talking. This is just the beginning.|繼續開口說。這只是開始而已。`,
sp:`回顧整個學習過程：你一開始的程度、最大的改變，以及你最想感謝的人或事。|When I started, I could only say a few simple sentences. Or rather, I could say them, but I was too afraid to try. It took dedication and a real commitment, but I kept going. Now I can talk about my feelings, my work, and my ideas. Learning English has broadened my horizons. I couldn't have done it without the people who listened patiently. This is just the beginning.
在慶祝會上舉杯致詞：感謝大家、回憶一路上的點滴，並說出你的下一個目標。|I'd like to make a toast. We've spent months together, and tonight we can finally reminisce and laugh about our mistakes. Give yourselves a pat on the back, because this success is hard-earned. Now it's time to raise the bar and embark on something new. My next goal is to help a beginner and pay it forward. Here's to new beginnings. The best is yet to come.`,
test:[191,192,193,194,195,196,197,198,199]},
];
