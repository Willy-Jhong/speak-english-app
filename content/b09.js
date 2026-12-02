// Lessons 161-180: natural spoken English, idioms and real-world topics (B2+). Same pipe-separated rows as b01.js.
// w: en|pos|zh|example|example_zh  ph: en|zh|example  g.x: en|zh  g.q: stem|answer|wrong1|wrong2|explain  sh: en|zh (dialogue lines)  sp: prompt|model
module.exports = [
{id:161, goal:"能聽懂並用上十二個最常見的英文慣用語，像是 a piece of cake、break the ice，並用 There's no point 說出「做了也沒用」。",
w:`a piece of cake|phr.|輕而易舉的事|Don't worry. The test will be a piece of cake.|別擔心，這次考試會很簡單。
break the ice|phr.|打破僵局；化解尷尬|He told a joke to break the ice.|他講了一個笑話來化解尷尬。
under the weather|phr.|身體不太舒服|I'm feeling a little under the weather today.|我今天身體有點不舒服。
once in a blue moon|phr.|難得一次；很少發生|We only eat out once in a blue moon.|我們很難得才外食一次。
spill the beans|phr.|洩漏秘密；說溜嘴|Come on, spill the beans. Who is she dating?|快說啦，別再保密了。她在跟誰交往？
call it a day|phr.|今天到此為止；收工|It's almost eight. Let's call it a day.|快八點了，我們今天就到這裡吧。
the last straw|phr.|讓人忍無可忍的最後一件事|When he forgot my birthday, that was the last straw.|他忘了我的生日，那讓我再也受不了了。
a blessing in disguise|phr.|因禍得福的事|Losing that job was a blessing in disguise.|丟了那份工作反而是因禍得福。
get cold feet|phr.|臨陣退縮|I want to sing on stage, but I always get cold feet.|我想上台唱歌，可是每次都臨陣退縮。
see eye to eye|phr.|看法一致|My dad and I don't see eye to eye on money.|我爸和我對錢的看法不一樣。
hit the books|phr.|用功讀書|I have an exam tomorrow, so I need to hit the books.|我明天有考試，所以得去用功了。
ring a bell|phr.|聽起來耳熟；有印象|Her name rings a bell, but I can't remember her face.|她的名字聽起來很耳熟，可是我想不起她的臉。`,
ph:`Speak of the devil.|說曹操，曹操就到。|Speak of the devil. We were just talking about you.
So far, so good.|到目前為止都還順利。|How's the new job? So far, so good.
Easier said than done.|說比做容易。|Just relax? That's easier said than done.
You can say that again.|你說得太對了。|What a long week! You can say that again.`,
g:{t:"白費力氣：There's no point (in) + 動詞-ing / It's no use + 動詞-ing", p:"There's no point (in) + 動詞-ing｜It's no use + 動詞-ing｜What's the point of + 動詞-ing?", e:"想說「做這件事也沒用」時，用 There's no point (in) + 動詞-ing：There's no point in worrying.（擔心也沒用。）口語常把 in 省略：There's no point waiting.。It's no use + 動詞-ing 意思一樣，語氣更無奈：It's no use crying.。反問時用 What's the point of + 動詞-ing?（……有什麼意義？）。這幾個說法後面的動詞都要加 -ing，不能用 to。朋友為了已經發生的事煩惱時，這是最常用來安慰人的句型。",
x:`[There's no point in] arguing with him.|跟他吵也沒用。
[It's no use] calling. Her phone is off.|打電話也沒用，她的手機關機了。
[What's the point of] buying it if you never use it?|如果你從來不用，買它有什麼意義？`,
q:`There's no point in ___ about it now.|worrying|worry|to worry|There's no point in 後面接動詞-ing。
It's no use ___ him. He never listens.|telling|tell|told|It's no use 後面接動詞-ing。
What's the point ___ saving money if you never enjoy it?|of|to|for|What's the point of + 動詞-ing：……有什麼意義？
There's ___ point waiting any longer. The last bus has gone.|no|not|none|There's no point + 動詞-ing 是固定說法，用 no。
The exam was canceled, so there's no point ___ studying tonight.|in|to|at|There's no point in + 動詞-ing。in 在口語可以省略，但不能換成別的介系詞。`},
sh:`That test was a piece of cake.|那個考試根本輕而易舉。
Speak for yourself. I was under the weather all week.|那是你。我整個星期身體都不舒服。
Well, there's no point in worrying about it now.|好啦，現在擔心也沒用了。
Easier said than done.|說比做容易。
Come on. Let's call it a day and get some food.|走啦，今天就到這裡，我們去吃點東西。
Good idea. I only eat out once in a blue moon.|好主意。我很難得才外食一次。`,
sp:`朋友為了已經考完的考試一直煩惱。用兩個慣用語安慰他，並告訴他現在擔心也沒用。|There's no point in worrying about the test now. It's done. For me it wasn't a piece of cake either. Let's call it a day and get some rest. Next time we can hit the books together.
說一件你原本覺得倒楣、後來發現是好事的經驗，用上因禍得福的說法。|Last year I missed my flight, and I was really upset. But it was a blessing in disguise. I met an old friend at the airport, and we talked for hours. We only see each other once in a blue moon, so I was happy in the end.`},

{id:162, goal:"能用上十二個談工作和做決定時常聽到的慣用語，並用 might as well 說出「反正都這樣了，不如……」。",
w:`go the extra mile|phr.|多付出一分努力|She always goes the extra mile for her customers.|她總是願意為顧客多做一點。
cut corners|phr.|偷工減料；貪快抄捷徑|We can't cut corners on safety.|安全方面我們不能偷工減料。
back to square one|phr.|回到原點；從頭來過|The plan failed, so we're back to square one.|計畫失敗了，所以我們又回到原點。
learn the ropes|phr.|摸熟門路；學會基本做法|It took me a month to learn the ropes.|我花了一個月才摸熟這份工作。
a long shot|phr.|希望不大的嘗試|It's a long shot, but I'll apply anyway.|雖然希望不大，我還是會去應徵。
throw in the towel|phr.|認輸；放棄|Don't throw in the towel yet. You're almost there.|先別放棄，你就快成功了。
up in the air|phr.|懸而未決；還沒確定|Our travel plans are still up in the air.|我們的旅行計畫還沒確定。
on thin ice|phr.|處境危險；如履薄冰|You're on thin ice. Don't be late again.|你現在處境很危險，別再遲到了。
call the shots|phr.|做主；發號施令|My boss calls the shots, so you should ask her.|做主的是我老闆，所以你應該去問她。
miss the boat|phr.|錯失良機|Tickets sold out in an hour. We missed the boat.|票一個小時就賣完了，我們錯過機會了。
bite the bullet|phr.|咬牙面對；硬著頭皮去做|I hate the dentist, but I have to bite the bullet and go.|我討厭看牙醫，可是只能硬著頭皮去。
get out of hand|phr.|失去控制|Things can get out of hand quickly at big parties.|大型派對的場面很容易一下子就失控。`,
ph:`It's not rocket science.|這又不是什麼高深的學問。|Just follow the steps. It's not rocket science.
Let's cut to the chase.|我們直接講重點吧。|We don't have much time, so let's cut to the chase.
The ball is in your court.|現在輪到你決定了。|I've made my offer. The ball is in your court.
It's the best of both worlds.|這樣兩全其美。|I work from home but meet the team on Fridays. It's the best of both worlds.`,
g:{t:"反正……不如：might as well + 原形動詞", p:"主詞 + might as well + 原形動詞｜We might as well...｜Since..., we might as well...｜may as well + 原形動詞", e:"might as well 用在「沒有更好的選擇，反正都這樣了，不如就……」的時候。公車還要等一個小時？We might as well walk.（我們不如用走的。）它不是很熱情的提議，而是帶一點「好吧，那就這樣」的語氣。後面接原形動詞，不加 to。may as well 意思相同，稍微正式一點。常和 since（既然）一起用：Since we're here, we might as well take a look.。注意它和 should 不一樣：should 是「應該」，might as well 是「反正沒差，就這麼辦吧」。",
x:`We [might as well] walk. The next bus is in an hour.|我們不如用走的，下一班公車還要一個小時。
Since you're here, you [might as well] stay for dinner.|既然你都來了，不如留下來吃晚餐。
It's already late. I [might as well] finish it tonight.|反正已經很晚了，我不如今晚把它做完。`,
q:`The movie doesn't start for two hours. We might as well ___ something to eat.|get|to get|getting|might as well 後面接原形動詞。
Nobody else wants the last slice. You ___ as well take it.|might|must|should|might as well 是固定說法：反正……不如……。
Since we're already back to square one, we might ___ well try a new idea.|as|so|very|might as well 中間用 as。
I've already missed the train, so I ___ take my time.|might as well|must not|used to|已經錯過火車了，急也沒用，所以用 might as well：不如慢慢來。
We ___ as well bite the bullet and tell her today.|may|can|do|may as well 和 might as well 意思相同。`},
sh:`The project is back to square one.|這個專案又回到原點了。
Again? Maybe we should throw in the towel.|又來？也許我們該認輸了。
Not yet. We've come this far, so we might as well finish it.|還不行。都走到這裡了，不如把它做完。
Fine. But no cutting corners this time.|好吧。可是這次不能再偷工減料了。
Agreed. Let's cut to the chase. Who does what?|同意。我們直接講重點，誰負責什麼？
I'll learn the ropes of the new system first.|我先把新系統摸熟。`,
sp:`你的計畫失敗，要從頭來過。告訴隊友現在的狀況，並用「反正……不如……」提出下一步。|The plan failed, so we're back to square one. I know it's frustrating, but we can't throw in the towel now. We have two more weeks, so we might as well try a new idea. This time, let's not cut corners.
朋友一直拿不定主意要不要換工作。用兩個慣用語勸他做決定。|You can't sit on the fence forever. If you wait too long, you might miss the boat. I know it's scary, but sometimes you have to bite the bullet. It's a long shot, but you might as well apply. The ball is in your court.`},

{id:163, goal:"能聽懂朋友之間和社群上常見的口語俚語，知道哪些場合可以用，並聽懂 gonna、wanna、gotta、kinda 這些縮讀。",
w:`chill|adj./v.|放鬆的；放輕鬆|Let's just stay home and chill tonight.|我們今晚就待在家放鬆吧。
vibe|n.|氣氛；給人的感覺|I love the vibe of this place.|我很喜歡這個地方的氣氛。
cringe|v./adj.|尷尬到不行；替人覺得尷尬|I cringe every time I watch my old videos.|我每次看自己以前的影片都尷尬到不行。
legit|adj.|真的很棒的；正當可靠的|This noodle shop is legit. You have to try it.|這家麵店是真的好吃，你一定要試試。
ghost|v.|突然不回訊息搞失蹤|We went on two dates, and then he ghosted me.|我們約會了兩次，然後他就搞失蹤了。
flex|v./n.|炫耀|He keeps flexing his new watch online.|他一直在網路上炫耀他的新手錶。
bail|v.|臨時取消；落跑|Sorry, I have to bail on dinner tonight.|抱歉，今晚的晚餐我得臨時取消了。
bummer|n.|令人失望的事；掃興的事|The concert was canceled. What a bummer.|演唱會取消了，真掃興。
low-key|adv./adj.|其實有一點；低調的|I'm low-key excited about the trip.|我其實蠻期待這趟旅行的。
awesome|adj.|超棒的|That show was awesome.|那場表演超棒。
screw up|phr.|搞砸|I really screwed up the interview.|我真的把面試搞砸了。
freak out|phr.|嚇壞；抓狂|Don't freak out, but I lost your keys.|你先別抓狂，我把你的鑰匙弄丟了。`,
ph:`My bad.|我的錯。|Oh, I forgot to text you. My bad.
For real?|真的假的？|You won a free trip? For real?
I'm down.|我可以；算我一份。|Pizza after work? I'm down.
No biggie.|沒什麼大不了的。|You're ten minutes late? No biggie.`,
g:{t:"口語縮讀：gonna / wanna / gotta / kinda", p:"gonna = going to｜wanna = want to｜gotta = (have) got to｜kinda = kind of", e:"母語人士講話快的時候，會把常用的字黏在一起唸：going to 唸成 gonna，want to 唸成 wanna，have got to 唸成 gotta（必須），kind of 唸成 kinda（有一點）。這些寫法只出現在訊息、歌詞和字幕裡，正式的文章和 Email 不要這樣寫。重點是聽得懂，自己講的時候唸完整的 going to、want to 也完全沒問題。注意 gonna 後面接原形動詞，前面的 be 動詞不能省：I'm gonna call her.。wanna 只能用在 I、you、we、they 後面，he 和 she 要說 wants to。這一課的俚語也一樣，只適合朋友之間和輕鬆的場合。",
x:`I'm [gonna] grab a coffee. Do you want one?|我要去買杯咖啡，你要嗎？
Do you [wanna] come with us?|你想跟我們一起去嗎？
It's [kinda] cold in here.|這裡有點冷。`,
q:`"I'm gonna call her" means "I'm ___ call her."|going to|want to|got to|gonna 是 going to 的口語縮讀。
"I gotta go" means "I ___ go."|have to|want to|am going to|gotta 是 have got to 的縮讀，意思是必須。
Which one is correct? She ___ leave early today.|wants to|wanna|want to|wanna 只能用在 I、you、we、they 後面，she 要說 wants to。
"I'm kinda hungry" means "I'm ___ hungry."|a little|very|not|kinda 是 kind of 的縮讀，意思是「有一點」。
You're writing an email to a customer. Which is better? I ___ send the file today.|am going to|gonna|am gonna|正式的 Email 要寫完整的 going to，不寫 gonna。`},
sh:`Are you gonna come to the party tonight?|你今晚會來派對嗎？
I wanna go, but I gotta finish this report first.|我想去，可是我得先把這份報告做完。
That's a bummer. Everyone's gonna be there.|真掃興。大家都會去耶。
I know. I'm kinda stressed about it.|我知道。我有點壓力。
Just chill. Come later. No biggie.|放輕鬆啦。晚點來就好，沒什麼大不了的。
OK, I'm down. I won't bail, I promise.|好，算我一份。我保證不會落跑。`,
sp:`朋友傳訊息約你今晚出去，可是你有事。用輕鬆的口語回覆：道歉、說原因、改約時間。|Hey, my bad. I gotta bail on tonight. I screwed up my schedule, and I have to work late. It's a bummer, because I really wanna see you guys. How about Saturday instead? I'm down for anything.
向朋友推薦一個你覺得很棒的地方，說那裡的氣氛，並約他一起去。|There's a new night market near my place, and it's legit. The vibe is really chill, and the food is awesome. I'm gonna go again this Friday. Do you wanna come with me? Don't freak out about the crowd. It's kinda busy, but it's worth it.`},

{id:164, goal:"能聽懂情境喜劇裡又快又省略的對白，並用省略主詞和助動詞的口語問句自然地聊天。",
w:`sitcom|n.|情境喜劇|I watch an old sitcom every night before bed.|我每天睡前都看一齣老情境喜劇。
catchphrase|n.|招牌台詞；口頭禪|Every character in the show has a catchphrase.|這部劇裡每個角色都有一句招牌台詞。
running joke|n.|反覆出現的老哏|His terrible cooking is a running joke in our family.|他的爛廚藝是我們家講不膩的老哏。
inside joke|n.|只有自己人才懂的笑話|Sorry, it's an inside joke from college.|抱歉，這是我們大學時代才懂的笑話。
rerun|n.|重播|I've seen this rerun a hundred times.|這集重播我已經看過一百遍了。
nosy|adj.|愛管閒事的|My nosy neighbor always asks where I'm going.|我那個愛管閒事的鄰居老是問我要去哪裡。
clumsy|adj.|笨手笨腳的|I'm so clumsy. I spill my coffee every morning.|我真是笨手笨腳，每天早上都把咖啡灑出來。
eavesdrop|v.|偷聽|Stop eavesdropping on my phone calls.|不要再偷聽我講電話了。
weird|adj.|奇怪的；怪怪的|That's weird. The door was locked a minute ago.|真奇怪，門一分鐘前還鎖著。
literally|adv.|真的；一點都不誇張|I literally fell asleep in the meeting.|我真的在會議上睡著了，一點都不誇張。
make fun of|phr.|取笑；拿……開玩笑|My friends make fun of my accent, but I don't mind.|我朋友會取笑我的口音，不過我不介意。
crack up|phr.|笑到不行；笑翻|That scene makes me crack up every time.|那一幕每次都讓我笑翻。`,
ph:`You've got to be kidding me.|你在開玩笑吧。|It's raining again? You've got to be kidding me.
Here we go again.|又來了。|He's talking about his diet. Here we go again.
I can't even.|我真的無言了。|He wore pajamas to the wedding. I can't even.
Story of my life.|我老是遇到這種事。|I missed the bus by one minute. Story of my life.`,
g:{t:"口語省略：(Do you) Want some? / (It) Sounds good. / (Are) You coming?", p:"省略助動詞和主詞：(Do you) Want some?｜(Are) You coming?｜(Have you) Seen my keys?｜省略主詞 It / I：(It) Sounds good.｜(I) Can't wait.", e:"熟人之間講話，句子開頭那些猜得到的字常常直接省略。問句省掉 Do you、Are you、Have you：Want some coffee?、You coming?、Seen my keys?。直述句省掉 It、I：Sounds good.、Can't wait.、Hope so.。這不是錯誤的英文，而是影集和日常對話裡最自然的說法。但是只有句首可以省，而且正式場合和寫作還是要說完整的句子。聽到這種句子時，在心裡把開頭補回去就懂了：看動詞是原形、-ing 還是過去分詞，就知道省掉的是 Do、Are 還是 Have。",
x:`[Want some] popcorn?|要吃點爆米花嗎？
[You coming] or not?|你到底來不來？
[Sounds good]. See you there.|聽起來不錯。到時候見。`,
q:`"Want some coffee?" is short for "___ want some coffee?"|Do you|Are you|Have you|want 是原形動詞，完整的問句用 Do you 開頭。
"You coming tonight?" is short for "___ you coming tonight?"|Are|Do|Have|coming 是動詞-ing，完整的問句用 Are you。
"Seen my phone?" is short for "___ seen my phone?"|Have you|Do you|Are you|seen 是過去分詞，完整的問句用 Have you。
A: Pizza tonight? B: ___ good.|Sounds|Sound|Sounding|完整的句子是 It sounds good。省略 It 以後，動詞還是要加 s。
"Can't wait!" is short for "___ can't wait!"|I|It|There|省略的是主詞 I：我等不及了。`},
sh:`You coming tonight or not?|你今晚到底來不來？
Wish I could. Got to work late again.|我也想啊。又得加班了。
Again? You've got to be kidding me.|又來？你在開玩笑吧。
Story of my life. Save me some pizza?|我老是遇到這種事。幫我留點披薩好嗎？
Will do. Want me to record the funny parts?|沒問題。要我把好笑的部分錄下來嗎？
Yes, please. Can't wait to see them.|好啊，拜託了。等不及要看了。`,
sp:`你正在看一齣很好笑的影集。用輕鬆的口語跟朋友推薦，說你喜歡哪個角色和他的招牌台詞。|You watching anything good these days? I'm watching an old sitcom, and it literally makes me crack up every night. My favorite character is the clumsy neighbor. He has a catchphrase that everybody knows. Want to watch an episode together this weekend?
說一個你和家人或朋友之間講不膩的老哏，並解釋為什麼好笑。|My family has a running joke about my dad's cooking. He burned the rice once, and now we make fun of him every time he enters the kitchen. It's kind of an inside joke, so other people think it's weird. But it cracks us up every time.`},

{id:165, goal:"能聽懂劇情片裡情緒激烈的對白，並用 must have、might have、can't have 推測過去到底發生了什麼事。",
w:`betray|v.|背叛|I trusted him, and he betrayed me.|我那麼信任他，他卻背叛了我。
confess|v.|坦白；招認|She finally confessed that she took the money.|她終於坦白錢是她拿的。
suspicious|adj.|可疑的；起疑心的|The police found a suspicious bag at the station.|警方在車站發現一個可疑的包包。
alibi|n.|不在場證明|He has an alibi. He was at work all night.|他有不在場證明，他整晚都在上班。
revenge|n.|報復；復仇|He wants revenge for what they did to his family.|他想為他們對他家人做的事報仇。
innocent|adj.|無辜的；清白的|I believe she is innocent.|我相信她是清白的。
victim|n.|受害者|The victim was a young doctor.|受害者是一位年輕的醫生。
twist|n.|（劇情的）意外轉折|I did not see that twist coming.|我完全沒料到會有這個轉折。
heartbroken|adj.|心碎的；傷心欲絕的|She was heartbroken when he left.|他離開的時候她傷心欲絕。
whisper|v./n.|低聲說；耳語|He whispered something in her ear.|他在她耳邊低聲說了些什麼。
stare|v.|盯著看|Why are you staring at me like that?|你為什麼那樣盯著我看？
storm out|phr.|氣沖沖地離開|He got angry and stormed out of the room.|他很生氣，氣沖沖地走出房間。`,
ph:`You owe me an explanation.|你欠我一個解釋。|You disappeared for a week. You owe me an explanation.
I had no choice.|我別無選擇。|I'm sorry I lied. I had no choice.
How could you?|你怎麼可以這樣？|You read my diary? How could you?
It's not what it looks like.|事情不是你看到的那樣。|Wait, let me explain. It's not what it looks like.`,
g:{t:"推測過去發生的事：must have / might have / can't have + 過去分詞", p:"must have + 過去分詞（一定是……了）｜might have + 過去分詞（可能……了）｜can't have + 過去分詞（不可能……）", e:"第 109 課學過用 must be、might be、can't be 推測現在的情況。要推測過去發生的事，把 be 換成 have + 過去分詞。很有把握：He must have forgotten.（他一定是忘了。）不確定：She might have missed the bus.（她可能沒趕上公車。）認為不可能：He can't have done it. He was with me.（不可能是他做的，他那時候跟我在一起。）口語裡 must have 常唸成 must've。注意這裡的 must have 是推測，不是「必須」；也不要和第 127 課表示後悔的 should have 弄混。",
x:`She [must have] left early. Her coat is gone.|她一定是提早走了，她的外套不見了。
He [might have] taken the wrong train.|他可能搭錯火車了。
They [can't have] finished already. It's only been an hour.|他們不可能已經做完了，才過一個小時而已。`,
q:`The ground is wet. It must have ___ last night.|rained|rain|raining|must have 後面接過去分詞。
He was with me all evening, so he ___ have taken the money.|can't|must|should|他整晚都跟我在一起，所以不可能是他拿的，用 can't have。
I'm not sure why she's late. She ___ have missed the bus.|might|can't|must not|不確定原因，用 might have：可能……了。
All the lights are off. They ___ gone to bed.|must have|must|must be|推測過去發生的事用 must have + 過去分詞。
You ___ have seen Tom at the mall. He's in Japan this week.|can't|might|must|他這星期在日本，所以你不可能在商場看到他。`},
sh:`You must have known about this.|這件事你一定早就知道了。
I swear I didn't. She might have told someone else.|我發誓我不知道。她可能告訴了別人。
Stop lying. You owe me an explanation.|別再說謊了。你欠我一個解釋。
It's not what it looks like. I had no choice.|事情不是你看到的那樣。我別無選擇。
You betrayed me. How could you?|你背叛了我。你怎麼可以這樣？
Please don't storm out. Let me confess everything.|拜託不要氣沖沖地走掉。讓我把一切都說出來。`,
sp:`你回到家，發現門開著、桌上的蛋糕不見了。用三句推測的話說說可能發生了什麼事。|The door is open, and the cake is gone. Someone must have come in while I was out. It can't have been my roommate, because she's away this week. My brother might have stopped by. He has a key, and he loves cake. I'm going to call him right now.
描述一部劇情片或影集裡最讓你驚訝的一幕，不用說片名。說發生了什麼事，以及你的感覺。|In the last episode, the detective confessed that he was the killer. Nobody saw that twist coming. He must have planned it for years, because he wanted revenge for his brother. I just stared at the screen. Honestly, I was heartbroken for the victim's family.`},

{id:166, goal:"能聽懂脫口秀主持人和來賓一來一往的訪談，並用回聲問句表達驚訝、請對方多說一點。",
w:`applause|n.|掌聲|Let's have a big round of applause for our guest.|讓我們給來賓一個熱烈的掌聲。
autograph|n.|親筆簽名|Can I have your autograph, please?|可以請你幫我簽名嗎？
celebrity|n.|名人|He became a celebrity overnight.|他一夜之間成了名人。
household name|n.|家喻戶曉的人物|After that movie, she became a household name.|那部電影之後，她變得家喻戶曉。
spotlight|n.|聚光燈；眾人的焦點|He doesn't enjoy being in the spotlight.|他不喜歡成為眾人的焦點。
anecdote|n.|趣聞；小故事|He told a funny anecdote about his first job.|他講了一個關於他第一份工作的趣事。
behind the scenes|phr.|在幕後|I want to know what happens behind the scenes.|我想知道幕後發生了什麼事。
premiere|n.|首映；首播|The movie's premiere is next Friday.|這部電影的首映是下星期五。
promote|v.|宣傳；推廣|She's on the show to promote her new book.|她上節目是為了宣傳她的新書。
award|n.|獎；獎項|He won an award for best actor.|他贏得了最佳男演員獎。
humble|adj.|謙虛的|She's very humble for such a big star.|以這麼大牌的明星來說，她非常謙虛。
big break|n.|成名的大好機會|Her big break came when she was twenty.|她在二十歲的時候得到了成名的機會。`,
ph:`Please welcome...|讓我們歡迎……|Please welcome our next guest!
I have to ask, ...|我一定要問……|I have to ask, is the story true?
Thanks for having me.|謝謝你們邀請我。|It's great to be here. Thanks for having me.
That's a great question.|這個問題問得很好。|That's a great question. Let me think.`,
g:{t:"回聲問句：You did what? / She said what?", p:"把不敢相信或沒聽清楚的部分換成疑問詞，語序不變：You did what?｜He went where?｜It cost how much?", e:"聽到讓你驚訝的話，或某個部分沒聽清楚時，英文不用重新造一個問句，直接照原本的語序重複，把那個部分換成 what、where、who、how much，並且加重語氣、語調上揚。朋友說 I quit my job.，你就回 You did what?。這叫回聲問句，脫口秀主持人很常用它表現驚訝，讓來賓多說一點。也可以整句重複當問句：You quit your job?。注意這種問句語氣很強，適合朋友和輕鬆的場合。對長輩或客戶用 Sorry, could you say that again? 比較保險。",
x:`You [did what]?|你做了什麼？
She [said what] to her boss?|她對她老闆說了什麼？
The ticket [cost how much]?|那張票要多少錢？`,
q:`A: This bag cost nine thousand dollars. B: It cost ___?|how much|how many|what much|問價錢用 how much，語序和原句一樣。
A: I'm moving to Iceland. B: You're moving ___?|where|what|who|把地點換成 where，語序和原句一樣。
A: I told the boss he was wrong. B: You told him ___?|what|where|which|把說話的內容換成 what。
A: She married her neighbor. B: She married ___?|who|where|how|把人換成 who。
A: I quit my job today. B: ___|You did what?|What you did?|Did what you?|回聲問句的語序和直述句一樣，把動作換成 did what。`},
sh:`Please welcome our next guest!|讓我們歡迎下一位來賓！
Thanks for having me. I'm a little nervous.|謝謝你們邀請我。我有點緊張。
I have to ask, how did you get your big break?|我一定要問，你是怎麼得到成名機會的？
I sent a video to a director by mistake.|我不小心把一支影片寄給了一位導演。
You did what? By mistake?|你做了什麼？不小心的？
It's true. A week later, he gave me a part in his movie.|是真的。一個星期後，他給了我他電影裡的一個角色。`,
sp:`你是脫口秀主持人。歡迎一位來賓上台，介紹他，並問第一個問題。|Please welcome our next guest! He's a chef, a writer, and the winner of three cooking awards. He's here to promote his new book. Thanks for coming. I have to ask, what really happens behind the scenes in your kitchen?
你是來賓。說一個關於你第一份工作的小故事，要有一個讓人驚訝的地方。|Thanks for having me. Here's a little anecdote. On my first day at a restaurant, I dropped a whole cake in front of a celebrity. I wanted to disappear. But she just laughed and asked for a photo with me. She was so humble. That was my first time in the spotlight.`},

{id:167, goal:"能聽懂英文的笑話和反話，分辨對方是在開玩笑還是認真的，並用現在式把一個笑話或趣事講得生動。",
w:`pun|n.|雙關語；諧音哏|My dad loves bad puns.|我爸超愛爛雙關語。
sarcasm|n.|反話；挖苦|I can't tell if that was sarcasm or a real compliment.|我分不出那是反話還是真的在稱讚。
irony|n.|反諷；諷刺的巧合|The irony is that the fire station burned down.|諷刺的是，消防局自己燒掉了。
witty|adj.|機智風趣的|She always has a witty answer ready.|她總是能馬上給出機智又風趣的回答。
sense of humor|n.|幽默感|He has a great sense of humor.|他很有幽默感。
stand-up|n.|單口喜劇|She does stand-up at a small club on weekends.|她週末在一家小俱樂部表演單口喜劇。
keep a straight face|phr.|忍住不笑|It was so funny that I couldn't keep a straight face.|實在太好笑了，我根本忍不住笑。
punchline|n.|笑點；笑話最後的哏|He forgot the punchline, so nobody laughed.|他忘了笑點，所以沒有人笑。
prank|n.|惡作劇|My coworkers played a prank on me on my birthday.|我同事在我生日那天對我惡作劇。
tease|v.|逗弄；鬧著玩地笑人|My brother always teases me about my singing.|我哥老是拿我唱歌的事鬧我。
hilarious|adj.|超好笑的|That video is hilarious. Watch it.|那支影片超好笑，你看一下。
corny|adj.|老掉牙的；很冷的|It's a corny joke, but I still laughed.|這個笑話很冷，可是我還是笑了。`,
ph:`I'm just kidding.|我只是開玩笑的。|Relax, I'm just kidding.
Very funny.|真好笑喔。（反話）|You hid my shoes again? Very funny.
Yeah, right.|最好是啦。|You ran ten kilometers before breakfast? Yeah, right.
That's a good one.|這個好笑。|Ha! That's a good one. I have to remember it.`,
g:{t:"講笑話和故事用現在式：A man walks into a bar...", p:"主詞 + 現在式動詞（講的是過去或虛構的事）｜So I'm standing there, and this guy comes up to me...｜He says... / She goes...", e:"英文講笑話很常用現在式：A man walks into a bar and orders a coffee.。朋友之間講自己遇到的趣事時，也常常從過去式切換成現在式，讓聽的人覺得事情好像正在眼前發生：So yesterday I'm waiting for the bus, and this dog sits down next to me.。這時候 says 很常用來引述別人的話，更口語的說法是 goes，例如 And he goes, is this your seat?（然後他就說，這是你的位子嗎？）。重點是一旦開始用現在式，就一路用到笑點。寫正式的文章或報告過去的事時，還是要用過去式。",
x:`A man [walks] into a library and asks for a burger.|一個男人走進圖書館，說要點一個漢堡。
So I'm on the train, and this guy [sits] next to me.|我那時候在火車上，然後有個男的坐到我旁邊。
And she [goes], are you serious?|然後她就說，你是認真的嗎？`,
q:`A man walks into a bank and ___ for a pizza.|asks|asked|asking|這個笑話用現在式開頭（walks），後面也要用現在式，主詞是單數所以用 asks。
So I'm sitting in a coffee shop, and my boss ___ in and says hi.|walks|walked|walking|故事用現在式開始講，就一路用現在式。
The waiter looks at me and ___, "We don't serve soup here."|says|said|saying|引述別人的話，現在式用 says。
In a formal report about last week, you should write: The manager ___ the meeting at nine.|opened|opens|is opening|正式報告過去的事要用過去式，現在式只用在講笑話和口語故事。
And then he ___, "That's not my dog." Everybody laughs.|goes|went|going|口語講故事時 goes 就是 says 的意思。後面的 laughs 也是現在式。`},
sh:`A man walks into a library.|一個男人走進圖書館。
He says, "A burger and fries, please."|他說：「請給我一個漢堡和薯條。」
The librarian whispers, "Sir, this is a library."|圖書館員小聲說：「先生，這裡是圖書館。」
So the man whispers, "Sorry. A burger and fries, please."|於是那個男人小聲說：「抱歉。請給我一個漢堡和薯條。」
That's a good one!|這個好笑！
It's corny, but it gets me every time.|很冷，可是每次都戳中我的笑點。`,
sp:`用現在式講一個簡單的笑話或趣事，最後說出笑點。|OK, here's one. A man walks into a doctor's office with a carrot in his ear. The doctor says, "What's wrong?" The man says, "What? I can't hear you. I have a carrot in my ear." It's a corny joke, I know, but my dad loves it.
介紹一位你覺得很有幽默感的人，說他都開什麼樣的玩笑。|My friend has a great sense of humor. She's really witty, and she loves puns. She teases me about my cooking, but she's never mean. Last week she played a prank on me and hid my shoes. I said, "Very funny." Honestly, it was hilarious.`},

{id:168, goal:"能介紹和推薦你聽的節目，說明它的內容和你喜歡的原因，並在聊天時自然地轉換話題、再把話題拉回來。",
w:`podcast|n.|播客；網路廣播節目|I listen to a podcast on my way to work.|我上班途中都會聽一個播客節目。
subscribe|v.|訂閱|I subscribed to her channel last year.|我去年訂閱了她的頻道。
listener|n.|（節目的）聽眾|The show has listeners in over fifty countries.|這個節目在五十多個國家都有聽眾。
transcript|n.|逐字稿|I read the transcript while I listen.|我一邊聽一邊看逐字稿。
earbuds|n.|入耳式耳機|I left my earbuds at the gym.|我把耳機忘在健身房了。
narrator|n.|旁白；敘述者|The narrator has a calm, deep voice.|那位旁白的聲音又沉穩又低沉。
tune in|phr.|收聽；收看|Thousands of people tune in every week.|每個星期都有好幾千人收聽。
in-depth|adj.|深入的|It's an in-depth interview with a scientist.|這是一段和科學家的深入訪談。
release|v./n.|推出；發行|They release a new episode every Monday.|他們每個星期一都推出新的一集。
sponsor|n./v.|贊助商；贊助|This episode is sponsored by a coffee company.|這一集是由一家咖啡公司贊助的。
on the go|phr.|忙個不停；在移動中|I'm always on the go, so I listen while I walk.|我總是忙個不停，所以都邊走邊聽。
hooked|adj.|迷上了的；上癮的|I was hooked after the first episode.|我聽完第一集就迷上了。`,
ph:`Have you heard of it?|你聽過嗎？|It's a podcast about food history. Have you heard of it?
I can't stop listening.|我聽到停不下來。|The story is so good. I can't stop listening.
You should check it out.|你應該去聽聽看。|It's free on every app. You should check it out.
Where was I?|我剛剛講到哪裡了？|Sorry about that call. Where was I?`,
g:{t:"轉換話題和拉回話題：Speaking of... / That reminds me... / As I was saying...", p:"Speaking of + 名詞, ...｜That reminds me, ...｜By the way, ...｜Anyway, as I was saying, ...", e:"聊天時話題常常跳來跳去，英文有幾個固定的說法讓轉彎聽起來很自然。順著對方提到的東西接下去：Speaking of food, have you tried the new ramen place?。突然想到相關的事：That reminds me, I need to call my mom.。岔開去講別的事用 By the way。話題被打斷或扯遠了，想拉回來就說 Anyway, as I was saying, ...，忘了講到哪裡就問 Where was I?。播客主持人整集都在用這幾句。學起來以後，你聊天時就不會卡在不知道怎麼接話。",
x:`[Speaking of] podcasts, have you heard the new one about space?|說到播客，你聽過那個講太空的新節目嗎？
[That reminds me], I need to charge my earbuds.|這讓我想到，我得幫耳機充電。
Anyway, [as I was saying], the host is really funny.|總之，就像我剛剛說的，那個主持人真的很好笑。`,
q:`A: I had ramen last night. B: ___ of ramen, there's a new place near my office.|Speaking|Telling|Saying|Speaking of + 名詞：說到……。
Oh, that ___ me, I have to send you the link.|reminds|remembers|remains|That reminds me：這讓我想到……。
Sorry, my phone rang. Anyway, as I was ___, the first episode is the best.|saying|said|say|As I was saying：就像我剛剛說的。
I got lost in my own story. Where ___ I?|was|were|did|Where was I?：我剛剛講到哪裡了？
___ the way, did you subscribe to that show I told you about?|By|On|In|By the way：對了、順便一提。On the way 是「在路上」。`},
sh:`Have you heard of this podcast?|你聽過這個播客嗎？
No, but speaking of podcasts, I need a new one for the gym.|沒有，不過說到播客，我正需要一個新的在健身房聽。
Then you should check it out. I'm hooked.|那你應該聽聽看。我已經迷上了。
What's it about?|內容是什麼？
It's an in-depth show about food. Oh, that reminds me, I'm hungry.|是一個深入談食物的節目。喔，這讓我想到，我餓了。
Ha. Anyway, as you were saying?|哈。總之，你剛剛說到哪裡？`,
sp:`向朋友推薦一個你常聽或常看的節目。說它的內容、多久更新一次、你為什麼喜歡。|There's a podcast I really like. It's about true stories from history. They release a new episode every Monday, and each one is about thirty minutes. The narrator has a great voice, and the stories are in-depth but easy to follow. I listen on the go. I can't stop listening. You should check it out.
你正在講昨天聽到的一集節目，中途想到別的事，講完之後再把話題拉回來。|Yesterday I listened to an episode about sleep. Oh, that reminds me, I left my earbuds at your place. Can you bring them tomorrow? Anyway, as I was saying, the guest was a doctor. She said most people need more sleep than they think. Speaking of sleep, I should go to bed early tonight.`},

{id:169, goal:"能把親身經歷說成一個有開頭、有轉折、有結尾的好故事，並用 was about to 說出「正要……的時候，事情就發生了」。",
w:`backstory|n.|背景故事|Let me give you a little backstory first.|我先跟你說一點背景故事。
suspense|n.|懸疑；緊張感|Don't keep me in suspense. What happened?|別吊我胃口了，後來怎麼了？
climax|n.|高潮；最精彩的部分|The climax of the story is the car chase.|這個故事的高潮是那場飛車追逐。
cliffhanger|n.|吊人胃口的結尾|The season ended on a huge cliffhanger.|這一季的結尾超級吊人胃口。
opening line|n.|開場白；第一句話|A good opening line grabs people right away.|好的開場白能馬上抓住大家的注意力。
moral|n.|寓意；故事的教訓|The moral of the story is to be kind.|這個故事的寓意是要待人和善。
set the scene|phr.|交代背景；描述場景|Let me set the scene. It was a cold, rainy night.|我先交代一下場景。那是一個又冷又下雨的晚上。
build up|phr.|慢慢鋪陳；逐漸累積|Good storytellers build up the tension slowly.|會說故事的人會慢慢把緊張感鋪陳起來。
all of a sudden|phr.|突然之間|All of a sudden, the lights went out.|突然之間，燈全熄了。
out of nowhere|phr.|不知道從哪裡冒出來；毫無預警地|A dog ran out of nowhere and jumped on me.|一隻狗不知道從哪裡衝出來，撲到我身上。
to my surprise|phr.|出乎我意料的是|To my surprise, she said yes.|出乎我意料的是，她答應了。
storyteller|n.|說故事的人|My grandfather was a wonderful storyteller.|我爺爺是個很會說故事的人。`,
ph:`You'll never guess what happened.|你絕對猜不到發生了什麼事。|You'll never guess what happened at work today.
So there I was, ...|當時我就在那裡……|So there I was, alone in the dark.
To make matters worse, ...|更糟的是……|I missed the bus. To make matters worse, it started to rain.
And that's how I ended up here.|我就是這樣來到這裡的。|I took the wrong train, and that's how I ended up here.`,
g:{t:"本來正要……：was about to / was going to + 原形動詞", p:"was / were about to + 原形動詞（正要……）｜was / were going to + 原形動詞（本來打算……）｜I was about to..., when...", e:"說故事最常用的轉折，是「我正要做某件事，結果事情發生了」。was about to 表示下一秒就要做：I was about to leave when the phone rang.（我正要出門，電話就響了。）was going to 表示原本有這個打算，但後來沒做或有了變化：I was going to call you, but I fell asleep.（我本來要打給你的，可是我睡著了。）兩個說法後面都接原形動詞，而且常常跟 when、but 連在一起，後半句用過去式。現在式的 be about to 則是「馬上就要」：The movie is about to start.",
x:`I [was about to] leave when the phone rang.|我正要出門，電話就響了。
We [were going to] eat out, but it started to rain.|我們本來要出去吃的，可是下起雨來了。
Hurry up. The show [is about to] start.|快一點，表演馬上要開始了。`,
q:`I was about ___ the door when I heard a strange noise.|to open|opening|open|was about to 後面接原形動詞。
We ___ going to visit you last weekend, but the car broke down.|were|are|did|說過去原本的打算用 was / were going to，主詞 We 用 were。
She was about to pay ___ she realized her wallet was gone.|when|while|so|was about to..., when...：正要……的時候，事情就發生了。
I was going to text you, ___ my battery died.|but|so|or|was going to 表示本來的打算，後面常用 but 說為什麼沒做。
Shh! The movie is about ___.|to start|starting|start|be about to + 原形動詞：馬上就要……。`},
sh:`You'll never guess what happened last night.|你絕對猜不到昨晚發生了什麼事。
Don't keep me in suspense. Tell me!|別吊我胃口了，快說！
I was about to go to bed when I heard a noise.|我正要上床睡覺，就聽到一個聲音。
And then? What was it?|然後呢？是什麼？
All of a sudden, a cat jumped in through the window.|突然之間，一隻貓從窗戶跳了進來。
Out of nowhere? That's a great opening line for a story.|就這樣憑空冒出來？這拿來當故事的開場白太棒了。`,
sp:`說一個「正要做某件事，結果發生意外」的親身經歷。先交代背景，再說轉折和結果。|Let me set the scene. It was my first day at a new job. I was about to walk into the meeting room when I spilled coffee all over my shirt. To make matters worse, my new boss was standing right behind me. To my surprise, she laughed and gave me her jacket. The moral of the story is that everyone makes mistakes.
說一件你本來打算做、後來卻沒做成的事，並說明原因。|Last summer I was going to travel around the island by train. I bought the tickets and packed my bag. But all of a sudden, a typhoon came out of nowhere, and every train was canceled. So I stayed home and watched movies for a week. I was disappointed, but I'm going to try again next year.`},

{id:170, goal:"檢核 161–169 課：慣用語、俚語、影集對白、訪談、幽默、播客和說故事，確認你聽得懂道地的口語，也能自然地接話。",
w:`casual|adj.|輕鬆隨意的；非正式的|It's a casual dinner, so jeans are fine.|這是一頓輕鬆的晚餐，穿牛仔褲就可以了。
filler|n.|填充詞；思考時墊檔的字|"Um" and "like" are common fillers in English.|um 和 like 是英文裡常見的填充詞。
rhythm|n.|節奏|English has a very different rhythm from Chinese.|英文的節奏和中文很不一樣。
intonation|n.|語調|Your intonation goes up at the end of a yes-or-no question.|是非問句結尾的語調要上揚。
imitate|v.|模仿|I imitate actors to improve my accent.|我模仿演員來改善我的口音。
mumble|v.|含糊地說；咕噥|Please don't mumble. Nobody can understand you.|請不要含含糊糊地說，沒有人聽得懂。
figure of speech|n.|比喻的說法；修辭|Don't worry, it's just a figure of speech.|別擔心，那只是一種比喻的說法。
pause|n./v.|停頓|Take a short pause before your main point.|講重點之前先停頓一下。
tongue-tied|adj.|（緊張得）說不出話來的|I get tongue-tied when I talk to native speakers.|我跟母語人士說話的時候，常常緊張得說不出話。
colloquial|adj.|口語的|"Gonna" is colloquial, so don't use it in a report.|gonna 是口語的說法，所以不要用在報告裡。
get by|phr.|勉強應付；過得去|I can get by in English when I travel.|旅行的時候，我的英文還應付得來。
slip of the tongue|phr.|口誤；一時說錯話|I called my teacher "Mom." It was a slip of the tongue.|我把老師叫成「媽」了，那是口誤。`,
ph:`I'm not gonna lie, ...|老實說……|I'm not gonna lie, I was really nervous.
Does that sound natural?|這樣說聽起來自然嗎？|I said "I'm down." Does that sound natural?
What's the word?|那個字怎麼說來著？|It's a kind of soup. What's the word? Oh, broth.
How do I put this?|這該怎麼說呢？|How do I put this? Your plan is a little risky.`,
g:{t:"口語的緩衝語：I mean / you know / kind of / sort of", p:"I mean, ...（我的意思是）｜..., you know?（你懂吧）｜kind of / sort of + 形容詞或動詞（有點）｜Well, ...", e:"母語人士講話不會每一句都完美，他們會用一些小詞爭取思考時間、把語氣放軟。I mean 用來修正或補充剛剛的話：It was OK. I mean, it wasn't bad.。you know 用來確認對方跟得上，或在想下一句的時候墊一下。kind of 和 sort of 放在形容詞或動詞前面，表示「有一點、算是」，讓話不要那麼直接：I'm kind of busy.。開口前的 Well 則是給自己一秒鐘。這些詞用一點點會讓你聽起來自然，但每一句都塞就會變成壞習慣。所以重點是聽懂，並在需要時間思考時用一兩個。",
x:`It was fine. [I mean], it could be better.|還可以啦。我的意思是，還有進步的空間。
I'm [kind of] tired today.|我今天有點累。
It's hard to explain, [you know]?|這很難解釋，你懂吧？`,
q:`The movie was OK. ___, it wasn't great, but it wasn't bad.|I mean|I say|I talk|I mean 用來修正或補充剛剛說的話。
I'm kind ___ nervous about the interview.|of|for|to|kind of + 形容詞：有一點……。
It's sort of ___ to explain.|hard|hardly|hardness|sort of 後面接形容詞。
You want to sound less direct. Your idea is ___ risky.|kind of|totally|way too|kind of 可以把語氣放軟：有點冒險。
It's like a small guitar, ___? A ukulele.|you know|I know|you mean|you know 用來確認對方懂你的意思。`},
sh:`I'm not gonna lie, my English is kind of rusty.|老實說，我的英文有點生疏了。
Really? You sound pretty natural to me.|真的嗎？我覺得你聽起來蠻自然的。
Well, I can get by. But I mumble when I'm nervous.|嗯，我還應付得來。可是我一緊張講話就含糊。
I mean, everyone does that, you know?|我的意思是，大家都會這樣，你懂吧？
I guess so. How do I put this? I want to sound less like a textbook.|應該吧。這該怎麼說呢？我不想聽起來那麼像課本。
Then imitate people you like. That's what I did.|那就模仿你喜歡的人。我就是這樣做的。`,
sp:`朋友問你英文學得怎麼樣。用兩三個緩衝語，輕鬆自然地回答你的強項和弱點。|Well, I'm not gonna lie, it's going pretty well. I mean, I can get by when I travel, and I understand most casual conversations. But I'm kind of slow when people use idioms. And I still mumble when I'm nervous, you know? So I imitate actors to work on my rhythm and intonation.
回顧這十課。說出你最喜歡的一個慣用語和一個俚語，並各造一個句子。|My favorite idiom is a blessing in disguise. For example, missing my train was a blessing in disguise, because I met an old friend. My favorite slang word is bummer. I use it when plans get canceled. Like, the concert is off? What a bummer. I think these words make my English sound more natural.`,
test:[161,162,163,164,165,166,167,168,169]},
{id:171, goal:"能討論新聞和社群貼文可不可信：指出來源、質疑標題，並說明為什麼某個說法沒有根據。",
w:`hoax|n.|騙局；捏造的假消息|The photo of the giant shark was a hoax.|那張巨大鯊魚的照片是造假的。
fake news|n.|假新聞|That story about the mayor was fake news.|那則關於市長的報導是假新聞。
clickbait|n.|騙點閱的標題|The headline was pure clickbait.|那個標題純粹是為了騙點閱。
fact-check|v.|查核事實|Always fact-check a story before you share it.|分享一則消息之前，一定要先查核事實。
misleading|adj.|誤導人的|The chart is misleading because the scale is wrong.|這張圖表會誤導人，因為刻度不對。
credible|adj.|可信的|Is this website a credible source?|這個網站是可信的來源嗎？
algorithm|n.|演算法|The algorithm shows you more of what you already like.|演算法會給你看更多你本來就喜歡的內容。
misinformation|n.|錯誤資訊|Misinformation spreads faster than the truth.|錯誤資訊傳得比真相還快。
anonymous|adj.|匿名的|The article quotes an anonymous source.|這篇文章引用了一位匿名的消息來源。
one-sided|adj.|片面的；只講一邊的|The report was one-sided and ignored the workers.|那篇報導很片面，完全忽略了勞工的說法。
out of context|phr.|斷章取義；脫離前後文|His words were taken out of context.|他的話被斷章取義了。
echo chamber|n.|同溫層|Social media can become an echo chamber.|社群媒體可能會變成同溫層。`,
ph:`Where did you hear that?|你是在哪裡聽到的？|Free flights for everyone? Where did you hear that?
Don't take it at face value.|不要只看表面就相信。|It's an ad, so don't take it at face value.
Check the source.|查一下消息來源。|Before you share it, check the source.
That's been debunked.|那個說法已經被證實是假的了。|That story about the moon? That's been debunked.`,
g:{t:"名詞 + that 子句：the fact that / the claim that / no evidence that", p:"the fact that + 句子（……這個事實）｜the claim / idea / rumor that + 句子｜There is no evidence that + 句子", e:"討論新聞時，常要說明「是哪一個說法」。在 fact、claim、idea、rumor、news、evidence 這類名詞後面，直接用 that 接一個完整的句子，說出內容是什麼：The claim that coffee cures colds is false.（「咖啡能治感冒」這個說法是假的。）The fact that... 用來指出一件確定的事：The fact that nobody checked it worries me.。There is no evidence that... 是查核事實時最常用的句子：沒有證據顯示……。注意這裡的 that 不能換成 which，因為後面是在說明內容，不是補充描述。",
x:`[The fact that] it went viral doesn't make it true.|它被瘋傳，並不代表它是真的。
[The claim that] the photo is real has been debunked.|「這張照片是真的」這個說法已經被證實是假的了。
[There is no evidence that] this diet works.|沒有證據顯示這種飲食法有效。`,
q:`The rumor ___ the store is closing is not true.|that|which|what|名詞後面說明內容用 that 子句，不能用 which 或 what。
There is no ___ that the product is dangerous.|evidence|evident|evidently|There is no evidence that...：沒有證據顯示……。
The fact that he ___ an expert doesn't mean he is right.|is|being|be|that 後面要接完整的句子，動詞用 is。
I don't believe the claim ___ this tea can cure cancer.|that|if|who|the claim that + 句子：……這個說法。
___ that so many people shared it worries me.|The fact|The true|It fact|The fact that + 句子可以當整句的主詞。`},
sh:`Chocolate helps you lose weight? Where did you hear that?|巧克力能幫你減重？你在哪裡聽到的？
It's all over social media. Everyone is sharing it.|社群媒體上到處都是，大家都在分享。
The fact that it's popular doesn't make it true.|它很紅，並不代表它是真的。
But the article quotes a doctor.|可是那篇文章引用了一位醫生的話。
An anonymous doctor. There's no evidence that it works.|一位匿名的醫生。沒有證據顯示它有效。
Fair point. I should check the source before I share.|有道理。我分享之前應該先查消息來源。`,
sp:`你看到一則很誇張的健康新聞。說你為什麼懷疑它，以及你會怎麼查證。|I saw a post that says cold water is bad for your heart. I don't take it at face value. The headline looks like clickbait, and the source is anonymous. There is no evidence that it's true. I would fact-check it on a credible website before I share it with my family.
說說社群媒體怎麼影響你看到的新聞，以及你怎麼避免只聽到一種聲音。|The algorithm shows me more of what I already like, so my feed can become an echo chamber. The fact that all my friends agree with me doesn't mean we're right. To avoid one-sided news, I follow people with different opinions. I also read the full article, because quotes are often taken out of context.`},

{id:172, goal:"能談全球化帶來的好處和代價：商品從哪裡來、工作移到哪裡去，並用 most of which、many of whom 補充說明數量。",
w:`globalization|n.|全球化|Globalization has changed the way we shop.|全球化改變了我們購物的方式。
trade|n./v.|貿易；交易|Trade between the two countries is growing.|兩國之間的貿易正在成長。
tariff|n.|關稅|The new tariff makes imported cars more expensive.|新的關稅讓進口車變得更貴。
outsource|v.|外包|The company outsources its customer service.|這家公司把客服外包出去。
multinational|adj./n.|跨國的；跨國企業|She works for a large multinational company.|她在一家大型跨國公司上班。
manufacture|v.|製造；生產|These phones are manufactured in three different countries.|這些手機是在三個不同的國家製造的。
labor|n.|勞力；勞工|Labor is cheaper in some countries.|有些國家的勞力比較便宜。
border|n.|邊界；國界|Goods cross the border every day.|每天都有貨物越過邊界。
diversity|n.|多元；多樣性|I love the diversity of food in this city.|我很喜歡這座城市多元的美食。
domestic|adj.|國內的|Domestic flights are cheaper than international ones.|國內航班比國際航班便宜。
overseas|adv./adj.|在海外；海外的|Many of my classmates work overseas now.|我很多同學現在都在海外工作。
standard of living|n.|生活水準|The standard of living here has improved a lot.|這裡的生活水準提高了很多。`,
ph:`Think global, act local.|放眼全球，在地行動。|My motto for the shop is simple. Think global, act local.
There are two sides to every story.|凡事都有兩面。|Don't judge too fast. There are two sides to every story.
At what cost?|代價是什麼？|Prices are lower, but at what cost?
It's a small world.|世界真小。|You know my cousin? It's a small world.`,
g:{t:"補充說明：..., most of which / many of whom / none of which", p:"..., most / some / many / all / none + of which（指東西）｜..., most / some / many / both + of whom（指人）", e:"先說出一群東西或一群人，再補充「其中有多少怎麼樣」，可以用逗號加上 數量詞 + of which（東西）或 of whom（人）：The company has ten factories, most of which are overseas.（這家公司有十間工廠，大部分在海外。）I have three brothers, two of whom live abroad.。這個句型比分成兩句更緊湊，新聞、簡報和正式的討論都很常用。口語可以拆成兩句：...ten factories. Most of them are overseas.。注意逗號後面用了 which 或 whom，就不能再用 them，也不能再加 and。",
x:`We sell fifty products, [most of which] are made overseas.|我們賣五十種產品，其中大部分是在海外製造的。
I have ten coworkers, [many of whom] are from other countries.|我有十位同事，其中很多來自其他國家。
She gave me three reasons, [none of which] made sense.|她給了我三個理由，沒有一個說得通。`,
q:`The city has six bridges, two of ___ are very old.|which|them|whom|指東西用 of which。逗號後面沒有連接詞，不能用 them。
He has four sisters, all of ___ are teachers.|whom|which|them|指人用 of whom。
They hired twenty workers, most of ___ had no experience.|whom|who|what|介系詞 of 後面要用 whom，不用 who。
She bought five books, ___ of which she has read. They're still in the bag.|none|no|any|none of which：其中一個也沒有。
We visited three factories. Most of ___ were very modern.|them|which|whom|分成兩個句子的時候，用 them。`},
sh:`Where was your phone made?|你的手機是在哪裡製造的？
Good question. It has hundreds of parts, most of which come from overseas.|問得好。它有好幾百個零件，大部分來自海外。
So it crossed a lot of borders to get here.|所以它越過了很多國界才到這裡。
Right. That's globalization. Prices go down, but at what cost?|對，這就是全球化。價格下降了，可是代價是什麼？
Some factories close, and domestic jobs move away.|有些工廠關閉，國內的工作機會就外移了。
True. There are two sides to every story.|沒錯。凡事都有兩面。`,
sp:`說說全球化對你日常生活的影響，舉一個好處和一個壞處。|Globalization affects my life every day. I can buy food from all over the world, most of which is cheaper than before. I also love the diversity of restaurants in my city. But there is a cost. Some companies outsource jobs, and local shops find it hard to compete. There are two sides to every story.
介紹你的公司或你熟悉的一家公司：在哪裡生產、員工來自哪裡。|My company is a small multinational. We manufacture bike parts, most of which are sold overseas. We have about two hundred workers, many of whom come from other countries. Labor costs are rising, so the boss is thinking about outsourcing. I hope the domestic jobs stay here.`},

{id:173, goal:"能介紹一段歷史或一個古蹟的故事：誰統治、發生了什麼事、留下了什麼，並用 would 描述過去反覆發生的事。",
w:`empire|n.|帝國|The empire lasted for over four hundred years.|這個帝國延續了四百多年。
dynasty|n.|朝代；王朝|This vase is from the Ming dynasty.|這個花瓶是明朝的。
colony|n.|殖民地|The island was once a Dutch colony.|這座島曾經是荷蘭的殖民地。
revolution|n.|革命|The revolution changed the country forever.|那場革命永遠改變了這個國家。
war|n.|戰爭|The war ended after six long years.|這場戰爭在漫長的六年後結束了。
invade|v.|入侵|The army invaded from the north.|軍隊從北方入侵。
independence|n.|獨立|The country won its independence in the last century.|這個國家在上個世紀贏得獨立。
civilization|n.|文明|It is one of the oldest civilizations in the world.|這是世界上最古老的文明之一。
ruler|n.|統治者|He was a wise and fair ruler.|他是一位又有智慧又公正的統治者。
heritage|n.|文化遺產；傳承|The old town is a world heritage site.|這座老城是世界文化遺產。
era|n.|時代；年代|It was the end of an era.|那是一個時代的結束。
ruins|n.|遺跡；廢墟|We walked through the ruins of an old temple.|我們走過一座古老寺廟的遺跡。`,
ph:`History repeats itself.|歷史會重演。|Prices are rising again. History repeats itself.
The rest is history.|接下來的事大家都知道了。|They met in a tiny bookstore, and the rest is history.
It stood the test of time.|它經得起時間的考驗。|The bridge is very old, but it stood the test of time.
Back in the day, ...|想當年……|Back in the day, this street was full of markets.`,
g:{t:"過去常常：would + 原形動詞", p:"主詞 + would + 原形動詞（過去反覆做的動作）｜Every summer, we would...｜和 used to 的差別：狀態只能用 used to", e:"第 75 課學過 used to。講過去的回憶或歷史故事時，還有另一個說法：would + 原形動詞，表示過去「反覆、習慣性」做的動作：Every summer, we would visit my grandmother.（每年夏天我們都會去看奶奶。）說故事時通常先用 used to 或一個時間開頭，接下來就用 would 一句一句講下去。重要的差別：would 只能講重複的動作，不能講狀態。可以說 I used to live in Tainan. 或 I used to have long hair.，但不能說 I would live in Tainan.。另外，這裡的 would 和假設無關，看到前後文在講過去的習慣就知道了。",
x:`Every summer, we [would visit] my grandmother by the sea.|每年夏天，我們都會去海邊看奶奶。
Traders [would travel] for months to reach the city.|商人會花好幾個月的路程才到達這座城市。
After dinner, my grandfather [would tell] us stories about the war.|晚餐後，爺爺都會跟我們說戰爭的故事。`,
q:`When I was a kid, my dad ___ take me fishing every Sunday.|would|will|was|講過去反覆做的事用 would + 原形動詞。
Which is correct? I ___ long hair when I was in college.|used to have|would have|would having|have 在這裡是狀態，不是重複的動作，只能用 used to。
In those days, people would ___ for hours to get water.|walk|walked|walking|would 後面接原形動詞。
The king ___ a huge palace. Every morning he would ride around its gardens.|used to own|would own|would owning|擁有是狀態，用 used to。每天騎馬是重複的動作，可以用 would。
Back in the day, we ___ play outside until dark.|would|were|have|Back in the day 是「想當年」，後面常用 would 說以前常做的事。`},
sh:`Back in the day, this was the busiest street in the city.|想當年，這裡是全市最熱鬧的街。
Really? It's so quiet now.|真的嗎？現在好安靜。
Traders would come here from all over the empire.|商人會從帝國各地來到這裡。
What happened to it?|後來怎麼了？
The war destroyed most of it. These ruins are all that's left.|戰爭毀掉了大部分，只剩下這些遺跡。
Still, the old gate stood the test of time.|不過，那座古城門經得起時間的考驗。`,
sp:`介紹一個你去過或知道的古蹟。說它是哪個時代的、以前的人在那裡做什麼。|There's an old fort in my city. It was built in the Dutch era, when the island was a colony. Back in the day, ships would arrive every week, and traders would sell sugar and silk there. Today only the ruins are left, but it's an important part of our heritage.
說說你小時候家裡固定會做的事，用上「以前常常」的兩種說法。|When I was little, we used to live near my grandparents. Every Sunday, my grandmother would cook a big lunch, and my grandfather would tell us stories about the old days. After lunch, we would play cards for hours. That era of my life was really special.`},

{id:174, goal:"能討論沒有標準答案的兩難問題：說出你會怎麼做、理由是什麼，並用混合假設句說明過去的決定怎麼影響現在。",
w:`ethical|adj.|合乎道德的；倫理的|Is it ethical to test products on animals?|用動物測試產品合乎道德嗎？
dilemma|n.|兩難；進退兩難的處境|I'm facing a real dilemma at work.|我在工作上遇到一個真正的兩難。
conscience|n.|良心|My conscience wouldn't let me keep the money.|我的良心不允許我把錢留下來。
principle|n.|原則|She never lies. It's a matter of principle.|她從不說謊，那是原則問題。
integrity|n.|正直；誠信|We need a leader with integrity.|我們需要一位正直的領導者。
cheat|v.|作弊；欺騙|He cheated on the final exam.|他期末考作弊。
bribe|n./v.|賄賂|The officer refused to take a bribe.|那位警官拒絕收受賄賂。
whistleblower|n.|吹哨者；揭發弊端的人|The whistleblower lost her job but saved many lives.|那位吹哨者丟了工作，卻救了很多人的命。
loyalty|n.|忠誠|He stayed out of loyalty to his team.|他因為對團隊的忠誠而留下來。
gray area|n.|灰色地帶|Using a friend's password is a legal gray area.|用朋友的密碼在法律上是個灰色地帶。
at stake|phr.|有風險；攸關成敗|People's jobs are at stake.|這關係到大家的飯碗。
turn a blind eye|phr.|睜一隻眼閉一隻眼；視而不見|The manager turned a blind eye to the problem.|經理對這個問題睜一隻眼閉一隻眼。`,
ph:`What would you have done?|換作是你，你會怎麼做？|I told the teacher. What would you have done?
I couldn't live with myself.|我會良心不安。|If I kept the wallet, I couldn't live with myself.
Two wrongs don't make a right.|別人做錯，不代表你也可以做錯。|He lied to you, but two wrongs don't make a right.
It's the right thing to do.|這是該做的事。|Tell her the truth. It's the right thing to do.`,
g:{t:"混合假設：If + had + 過去分詞, would + 原形動詞（現在）", p:"If + 主詞 + had + 過去分詞, 主詞 + would + 原形動詞（過去的事，影響現在）｜If I had taken the job, I would be rich now.", e:"第 159 課學過 If I had..., I would have...，那是過去的假設、過去的結果。但有時候過去的決定影響的是「現在」，這時候後半句改用 would + 原形動詞：If I had taken that job, I would live in Tokyo now.（要是我當初接了那份工作，我現在就住在東京了。）If he hadn't cheated, he would still be on the team.。判斷的方法很簡單：看結果是發生在過去還是現在。有 now、today、still 這些字，或在談現在的狀況，就用 would + 原形動詞。討論道德兩難時，這個句型用來說明一個選擇的長遠後果。",
x:`If I had taken the money, I [would feel] terrible now.|要是我當初拿了那筆錢，我現在會很難受。
If she hadn't spoken up, the factory [would still be] open.|要是她當初沒有站出來說話，那間工廠現在還開著。
If we had cut corners, people [would be] in danger today.|要是我們當初偷工減料，今天大家就會有危險。`,
q:`If I had studied law, I ___ a lawyer now.|would be|would have been|will be|結果是現在的狀況，用 would + 原形動詞。
If he ___ the bribe last year, he would be in prison today.|had taken|takes|has taken|過去的假設用 had + 過去分詞。
If I hadn't told the truth, I ___ myself now.|would hate|would have hated|hated|結果在現在（now），所以用 would + 原形動詞。
She would still have her job today if she ___ a blind eye back then.|had turned|turns|would turn|過去的事（back then）用 had + 過去分詞，就算 if 子句放在後半句也一樣。
If you had been honest from the start, we ___ this problem now.|wouldn't have|won't have|didn't have|結果是現在的狀況：我們現在就不會有這個問題。這裡的 have 是原形動詞。`},
sh:`My manager changed the safety report. I saw it.|我的經理改了安全報告，我親眼看到的。
That's a real dilemma. How did you handle it?|這真是兩難。你怎麼處理的？
I reported it. I couldn't turn a blind eye.|我舉報了。我沒辦法睜一隻眼閉一隻眼。
That took integrity. People's jobs were at stake.|那需要很正直才做得到。那可是攸關大家的飯碗。
If I had stayed quiet, I would feel terrible now.|要是我當初保持沉默，我現在會很難受。
You did the right thing. I couldn't live with myself either.|你做了對的事。換作是我也會良心不安。`,
sp:`你在路上撿到一個裝了很多現金的錢包。說你會怎麼做，以及為什麼。|If I found a wallet full of cash, I would take it to the police. I know some people would keep the money, but my conscience wouldn't let me. The owner might need it for rent. If I kept it, I couldn't live with myself. For me, it's a matter of principle. It's the right thing to do.
說一個你過去做的決定。如果當初選了另一條路，現在會有什麼不同？|Five years ago, I had a job offer in another city. The pay was great, but I said no out of loyalty to my team. If I had taken that job, I would have more money now. But I would live far from my family, and I wouldn't know my best friends. So I don't regret it.`},

{id:175, goal:"能談幸福、成功、自由這類抽象的大題目：說出你自己的定義、舉例說明，並回應別人不同的看法。",
w:`freedom|n.|自由|For me, freedom means choosing my own path.|對我來說，自由就是選擇自己的路。
happiness|n.|幸福；快樂|Money can't buy happiness.|錢買不到幸福。
fulfillment|n.|成就感；滿足感|I get a real sense of fulfillment from teaching.|教書帶給我很真實的成就感。
justice|n.|正義；公道|The families are still waiting for justice.|那些家屬還在等待正義。
fate|n.|命運|Do you believe in fate?|你相信命運嗎？
wisdom|n.|智慧|Wisdom comes with age and experience.|智慧隨著年紀和經驗而來。
define|v.|下定義；界定|How do you define a good life?|你怎麼定義美好的人生？
concept|n.|概念|Time is a difficult concept to explain.|時間是一個很難解釋的概念。
human nature|n.|人性|It's human nature to want more.|想要更多是人性。
society|n.|社會|Society is changing faster than ever.|社會變化得比以往都快。
belief|n.|信念；信仰|I respect your beliefs, even if I disagree.|就算我不同意，我也尊重你的信念。
in the long run|phr.|長遠來看|In the long run, health matters more than money.|長遠來看，健康比錢重要。`,
ph:`It depends on how you look at it.|這要看你怎麼看。|Is he rich? It depends on how you look at it.
At the end of the day, ...|說到底……|At the end of the day, family comes first.
Life is what you make it.|人生是自己創造的。|Stop waiting for luck. Life is what you make it.
That's a deep question.|這個問題很深。|What is happiness? That's a deep question.`,
g:{t:"給抽象的字下定義：X is about + 動詞-ing / X means + 動詞-ing / It comes down to + 名詞", p:"名詞 + is about + 動詞-ing｜名詞 + means + 動詞-ing｜It (all) comes down to + 名詞｜名詞 + is not about..., it's about...", e:"談抽象的話題時，第一步常常是說出你自己的定義。最自然的說法不是查字典式的 X is a...，而是 X is about + 動詞-ing：Success is about doing what you love.（成功就是做你熱愛的事。）X means + 動詞-ing 意思相近：Freedom means having choices.。要強調「不是那樣，而是這樣」時，用 is not about..., it's about...：Happiness is not about having more, it's about wanting less.。想總結「說到底關鍵是什麼」時，用 It comes down to + 名詞：It all comes down to trust.。about 和 means 後面的動詞都要加 -ing。",
x:`Success [is about] doing what you love.|成功就是做你熱愛的事。
For me, freedom [means] having choices.|對我來說，自由就是有選擇。
In the end, it all [comes down to] trust.|到頭來，一切的關鍵都是信任。`,
q:`For me, happiness is about ___ time with people I love.|spending|spend|to spend|is about 後面接動詞-ing。
Being a good friend means ___ even when you're busy.|listening|listen|listened|means 後面接動詞-ing：就是……的意思。
It all comes down ___ respect.|to|at|for|It comes down to + 名詞：關鍵在於……。
Leadership is not about giving orders, it's about ___ people.|helping|help|helped|is not about..., it's about... 兩邊都接動詞-ing。
In the end, a good marriage comes down to ___.|trust|trusted|be trust|comes down to 後面接名詞。`},
sh:`What does success mean to you?|成功對你來說是什麼？
That's a deep question. For me, it's about freedom.|這個問題很深。對我來說，它跟自由有關。
Freedom? Not money?|自由？不是錢？
Money helps, but success means choosing how I spend my time.|錢有幫助，可是成功是能選擇怎麼運用我的時間。
I see. So it comes down to time.|我懂了。所以關鍵在於時間。
Exactly. At the end of the day, life is what you make it.|沒錯。說到底，人生是自己創造的。`,
sp:`說出你對「幸福」的定義，並舉一個生活中的例子。|For me, happiness is not about having a lot of money. It's about spending time with people I love. For example, last Sunday I cooked dinner with my parents, and we talked for hours. It was simple, but I felt really happy. At the end of the day, it all comes down to the people around you.
有人說「成功就是賺大錢」。說你同不同意，以及你自己的看法。|It depends on how you look at it. Money gives you freedom, and that's important. But I don't think success means being rich. I know wealthy people who are not happy at all. For me, success is about doing work that matters. In the long run, that brings more happiness than money.`},

{id:176, goal:"能像記者一樣訪問一個人：問開放式的問題、追問原因和轉折，並在被訪問時說出自己的故事。",
w:`upbringing|n.|成長背景；家庭教養|My upbringing taught me to work hard.|我的成長背景教會我要努力。
driven|adj.|有衝勁的；企圖心強的|She's the most driven person on our team.|她是我們團隊裡最有衝勁的人。
overcome|v.|克服|She had to overcome many problems to get here.|她克服了很多難題才走到今天。
accomplishment|n.|成就；完成的事|Finishing the marathon was my biggest accomplishment.|跑完馬拉松是我最大的成就。
setback|n.|挫折|We had a few setbacks in the first year.|我們第一年遇到一些挫折。
legacy|n.|留給後人的東西；遺產|What legacy do you want to leave behind?|你想為後人留下什麼？
open-ended|adj.|開放式的|Ask open-ended questions to get longer answers.|問開放式的問題，才能得到比較長的回答。
off the record|phr.|私下說的；不公開的|This is off the record, so please don't print it.|這是私下說的，所以請不要刊出來。
perseverance|n.|毅力；堅持|It takes perseverance to learn a language.|學語言需要毅力。
give back|phr.|回饋（社會）|He wants to give back to his hometown.|他想回饋自己的家鄉。
look back|phr.|回顧；回想|When I look back, I'm proud of what we did.|回頭看，我很以我們做的事為榮。
self-taught|adj.|自學的|He's a self-taught programmer.|他是自學出身的程式設計師。`,
ph:`Take me back to the beginning.|帶我回到一開始的時候。|Take me back to the beginning. How did it all start?
What kept you going?|是什麼讓你堅持下去的？|Those were hard years. What kept you going?
Tell me more about that.|多跟我說一點。|You lived on a boat? Tell me more about that.
If you could do it all over again, ...|如果可以重來一次……|If you could do it all over again, would you change anything?`,
g:{t:"追問原因的口語問法：What made you + 原形動詞? / How come + 句子?", p:"What made you + 原形動詞?（是什麼讓你……？）｜How come + 主詞 + 動詞?（怎麼會……？）｜What was it like to + 原形動詞?", e:"訪問別人時，一直問 Why did you...? 聽起來像在質問。母語人士更常用 What made you + 原形動詞?：What made you start your own company?（是什麼讓你決定自己開公司？）它問的是促成這件事的原因，語氣溫和，也比較容易引出故事。How come 是口語的「怎麼會」，後面直接接一般的句子，不用倒裝，也不加 did：How come you never went back?。想請對方描述感受，用 What was it like to + 原形動詞?：What was it like to start over at forty?。這三個問法都是開放式問題，很適合訪談。",
x:`[What made you] leave your first job?|是什麼讓你離開第一份工作的？
[How come] you never moved back home?|你怎麼一直沒有搬回家鄉？
[What was it like] to start over in a new country?|在一個新的國家重新開始是什麼感覺？`,
q:`What made you ___ to become a nurse?|decide|decided|to decide|What made you 後面接原形動詞。
How come ___ the offer?|you turned down|did you turn down|turned you down|How come 後面接一般的句子語序，不倒裝，也不加 did。
___ made you change your mind?|What|Why|How|What made you...?：是什麼讓你……？
What was it ___ to live alone for the first time?|like|as|how|What was it like to...?：……是什麼感覺？
A: I quit after one week. B: Really? How ___?|come|made|why|How come? 可以單獨用，意思是「怎麼會？」`},
sh:`Take me back to the beginning. What made you start baking?|帶我回到一開始。是什麼讓你開始做烘焙的？
My grandmother. I would watch her in the kitchen for hours.|我奶奶。我以前常常在廚房看她，一看就是好幾個小時。
And you're self-taught. How come you never went to cooking school?|而且你是自學的。你怎麼沒有去念廚藝學校？
We couldn't afford it. That was my first big setback.|我們負擔不起。那是我第一個大挫折。
What kept you going?|是什麼讓你堅持下去的？
Perseverance. And the smell of fresh bread.|毅力。還有剛出爐麵包的香味。`,
sp:`你要訪問一位你很佩服的人。問他幾個開放式的問題，包括起點、困難和未來。|Thank you for talking with me. Take me back to the beginning. What made you choose this career? I know it wasn't easy. What was your biggest setback, and what kept you going? When you look back, what accomplishment are you most proud of? And finally, what legacy do you want to leave?
現在換你被訪問。說說你的成長背景怎麼影響今天的你。|My upbringing shaped who I am. My parents ran a small shop, and I would help them after school every day. That taught me perseverance. I'm mostly self-taught in English, because we couldn't afford extra classes. When I look back, those hard years made me more driven. One day I want to give back to my hometown.`},

{id:177, goal:"能說明常見的網路詐騙手法、提醒家人朋友怎麼保護帳號，並用 not to 說出「叫人不要做某件事」。",
w:`phishing|n.|網路釣魚詐騙|I got a phishing email that looked like it was from my bank.|我收到一封看起來像是銀行寄來的釣魚信。
hacker|n.|駭客|A hacker broke into the company's system.|一名駭客入侵了公司的系統。
malware|n.|惡意軟體|The app was hiding malware.|那個 App 裡藏著惡意軟體。
virus|n.|病毒|My laptop has a virus, so it's very slow.|我的筆電中毒了，所以跑得很慢。
encrypt|v.|加密|This app encrypts all your messages.|這個 App 會把你所有的訊息加密。
vulnerable|adj.|容易受到攻擊的；脆弱的|Old phones are more vulnerable to attacks.|舊手機比較容易受到攻擊。
fraud|n.|詐欺；詐騙案|She lost her savings to online fraud.|她因為網路詐騙失去了存款。
impersonate|v.|冒充；假冒|Someone is impersonating me on social media.|有人在社群媒體上冒充我。
two-step verification|n.|兩步驟驗證|Turn on two-step verification for your email.|幫你的電子信箱開啟兩步驟驗證。
breach|n.|（資料）外洩；破口|The data breach affected two million users.|那次資料外洩影響了兩百萬名用戶。
pop-up|n.|彈出式視窗|Don't click on pop-ups that say you won a prize.|不要點那些說你中獎了的彈出式視窗。
log out|phr.|登出|Always log out when you use a public computer.|使用公用電腦時，一定要登出。`,
ph:`Think before you click.|點下去之前先想一想。|That link looks strange. Think before you click.
When in doubt, don't.|有疑慮就不要做。|Should I open the file? When in doubt, don't.
It's too good to be true.|好得不像真的。|A free phone for answering three questions? It's too good to be true.
I've been hacked.|我被駭了。|Don't open any messages from me. I've been hacked.`,
g:{t:"否定的不定詞：not to + 原形動詞", p:"tell / ask / warn / remind + 人 + not to + 原形動詞｜try / decide / promise + not to + 原形動詞｜be careful not to + 原形動詞", e:"要說「叫某人不要做某件事」，把 not 放在 to 的前面：I told him not to click the link.（我叫他不要點那個連結。）常見的錯誤是直接照中文說成 I told him don't click，這是不對的。tell、ask、warn、remind、advise 後面都是這個語序：The bank warned us not to share our passwords.。主詞自己決定不做，也是一樣：I decided not to reply.、Try not to use the same password.、Be careful not to open strange files.。記得 not to 後面接原形動詞。提醒家人朋友注意安全時，這是最實用的句型。",
x:`I told my mom [not to click] the link.|我叫我媽不要點那個連結。
The bank warned us [not to share] our passwords.|銀行警告我們不要把密碼告訴別人。
Try [not to use] the same password everywhere.|盡量不要到處都用同一組密碼。`,
q:`I told him ___ the email.|not to open|don't open|not open|tell + 人 + not to + 原形動詞。
She warned me ___ my bank details to anyone.|not to give|to not giving|don't give|warn + 人 + not to + 原形動詞。
I decided ___ to the strange message.|not to reply|not reply|no to reply|decide not to + 原形動詞：決定不要……。
Be careful ___ your phone unlocked.|not to leave|to not leaving|don't leave|be careful not to + 原形動詞：小心不要……。
He promised not ___ public Wi-Fi for online banking.|to use|use|using|promise not to + 原形動詞：答應不……。`},
sh:`I just got an email. I won a free phone!|我剛收到一封信。我抽中一支免費的手機！
It's too good to be true. I told you not to trust those emails.|好得不像真的。我跟你說過不要相信那種信。
But it looks so real. It has the company's logo.|可是它看起來好真，上面有那家公司的標誌。
That's phishing. Be careful not to click the link.|那是網路釣魚。小心不要點那個連結。
OK, I won't. What should I do with it?|好，我不點。那我該怎麼處理它？
Delete it. When in doubt, don't.|刪掉。有疑慮就不要做。`,
sp:`你的長輩收到一封可疑的簡訊，說他的包裹卡在海關，要點連結付費。告訴他該怎麼做、不該怎麼做。|This message is a phishing scam. Please don't click the link. Real companies never ask for payment this way. I told you not to share your bank details with strangers. Be careful not to reply, either. Just delete it. If you're worried, call the delivery company yourself. When in doubt, don't.
說三個你保護自己網路帳號的習慣。|First, I use a different password for every account, and I try not to write them down. Second, I turn on two-step verification, so a hacker can't get in with only my password. Third, I keep a backup of my files, and I always log out on public computers. I also remind my parents not to click on pop-ups or strange links.`},

{id:178, goal:"能讀懂並轉述醫學新聞的重點：新的療法是什麼、現在進行到哪個階段、對病人有什麼幫助。",
w:`clinical trial|n.|臨床試驗|The drug is in a clinical trial with two thousand patients.|這種藥正在進行兩千名病人參與的臨床試驗。
transplant|n.|移植（手術）|He is waiting for a heart transplant.|他在等待心臟移植。
gene|n.|基因|Scientists found a gene linked to the disease.|科學家發現了一個和這種疾病有關的基因。
immune system|n.|免疫系統|Sleep helps your immune system stay strong.|睡眠能幫助你的免疫系統保持強健。
antibiotic|n.|抗生素|The doctor gave me antibiotics for the infection.|醫生開了抗生素給我治療感染。
chronic|adj.|慢性的；長期的|She has lived with chronic back pain for years.|她多年來一直有慢性背痛。
tumor|n.|腫瘤|The scan showed a small tumor.|掃描顯示有一個小腫瘤。
infection|n.|感染|Wash the cut well, or you might get an infection.|把傷口洗乾淨，不然可能會感染。
screening|n.|篩檢|Early screening can save lives.|及早篩檢可以救命。
organ|n.|器官|The heart is the hardest-working organ in the body.|心臟是身體裡最辛苦的器官。
dose|n.|劑量；一劑|Take one dose every eight hours.|每八小時服用一劑。
placebo|n.|安慰劑|Half of the patients got a placebo.|有一半的病人拿到的是安慰劑。`,
ph:`Prevention is better than cure.|預防勝於治療。|Wash your hands often. Prevention is better than cure.
It runs in the family.|這是家族遺傳。|My dad and I both have high blood pressure. It runs in the family.
The earlier, the better.|越早越好。|When should I get checked? The earlier, the better.
It's still in the early stages.|現在還在初期階段。|The research looks promising, but it's still in the early stages.`,
g:{t:"正在被……：is / are being + 過去分詞", p:"主詞 + is / are being + 過去分詞（現在正在被……）｜was / were being + 過去分詞（當時正在被……）", e:"第 106 課學過被動式 was / were + 過去分詞，講的是已經發生的事。新聞報導正在進行中的研究或事件時，要用進行式的被動：is / are being + 過去分詞。The drug is being tested on two hundred patients.（這種藥正在兩百名病人身上測試。）New treatments are being developed every year.。重點是做動作的人不重要或不必說，重要的是這件事正在進行。being 不能漏掉：The drug is tested 是指固定、反覆的檢驗，The drug is being tested 才是現在正在測試。過去某個時間正在進行，就說 was / were being + 過去分詞。",
x:`A new vaccine [is being tested] in three countries.|一種新疫苗正在三個國家進行測試。
Thousands of patients [are being treated] with the new drug.|好幾千名病人正在接受這種新藥的治療。
The hospital [was being rebuilt] when I visited.|我去的時候，那間醫院正在重建。`,
q:`Right now, the new drug is ___ tested in a clinical trial.|being|been|be|現在正在被測試：is being + 過去分詞。
New treatments ___ being developed all the time.|are|is|be|主詞 treatments 是複數，用 are being + 過去分詞。
The patient is being ___ for surgery at the moment.|prepared|preparing|prepare|being 後面接過去分詞。
When I arrived, the results ___ being checked by two doctors.|were|are|was|過去某個時間正在進行，主詞是複數，用 were being + 過去分詞。
Please wait outside. Your father ___ by the doctor right now.|is being examined|is examined|has examined|right now 表示正在進行，被動要用 is being + 過去分詞。`},
sh:`Did you read about the new cancer treatment?|你看到那則新的癌症療法的報導了嗎？
Not yet. Is it available now?|還沒。現在已經可以用了嗎？
No. It's being tested in a clinical trial.|還沒有。它正在進行臨床試驗。
How does it work?|它的原理是什麼？
It trains the immune system to attack the tumor.|它訓練免疫系統去攻擊腫瘤。
Amazing. But I guess it's still in the early stages.|太厲害了。不過我猜現在還在初期階段。`,
sp:`轉述一則你看過的醫學新聞：是什麼新療法、進行到哪個階段、可能幫助誰。|I read that a new treatment for chronic pain is being tested right now. It's in a clinical trial with about five hundred patients. Half of them get the real drug, and half get a placebo. Patients only need one dose a month. It's still in the early stages, but the first results look good.
說說你怎麼照顧自己的健康，包括檢查和科技產品。|My family has a history of heart disease. It runs in the family, so I get a health screening every year. The earlier, the better. I also wear a watch that tracks my sleep and heart rate. And I try to exercise, because prevention is better than cure.`},

{id:179, goal:"能聽懂英式和澳式英文裡和美式不同的常用字，遇到聽不懂的口音時知道怎麼確認，並認識 have got 的用法。",
w:`dialect|n.|方言|My grandparents speak a local dialect at home.|我的爺爺奶奶在家說當地的方言。
flat|n.|（英式）公寓|She rents a small flat in London.|她在倫敦租了一間小公寓。
lift|n.|（英式）電梯|The lift is out of order, so take the stairs.|電梯故障了，所以走樓梯吧。
queue|n./v.|（英式）排隊的隊伍；排隊|There was a long queue outside the bakery.|麵包店外面排了很長的隊。
rubbish|n.|（英式）垃圾；胡說|Can you take the rubbish out?|你可以把垃圾拿出去嗎？
petrol|n.|（英式）汽油|We need to stop for petrol.|我們得停下來加油。
fortnight|n.|（英式）兩個星期|I'll be away on holiday for a fortnight.|我會去度假兩個星期。
reckon|v.|（英式、澳式口語）覺得；認為|I reckon it will rain this afternoon.|我覺得今天下午會下雨。
mate|n.|（英式、澳式口語）朋友；老兄|Well done, mate. That was a great game.|幹得好，老兄。那場比賽打得真精彩。
loo|n.|（英式口語）廁所|Excuse me, could you tell me where the loo is?|不好意思，可以告訴我廁所在哪裡嗎？
brekkie|n.|（澳式口語）早餐|Let's grab some brekkie at the café on the corner.|我們去轉角那家咖啡店吃個早餐吧。
arvo|n.|（澳式口語）下午|I'm free this arvo, so let's go to the beach.|我今天下午有空，所以我們去海邊吧。`,
ph:`No worries.|沒關係；不客氣。|You can pay me back later. No worries.
Fancy a cup of tea?|想喝杯茶嗎？（英式說法）|You look tired. Fancy a cup of tea?
How are you going?|你好嗎？（澳式問候）|Hey, mate. How are you going?
Good on you.|做得好；真有你的。|You passed the test? Good on you.`,
g:{t:"英式和美式的說法差異：have got / Have you got...? / at the weekend", p:"英式 I've got = 美式 I have｜Have you got...? = Do you have...?｜I haven't got = I don't have｜at the weekend = on the weekend", e:"英式和澳式英文有幾個文法習慣和美式不同，聽懂就好，不需要改變自己的說法。最常見的是 have got：英國人說 I've got a car.、Have you got a pen?、I haven't got time.，意思就是美式的 I have a car.、Do you have a pen?、I don't have time.。美國人口語也會說 I've got，但問句和否定句通常用 Do you have...? 和 I don't have。這裡的 got 沒有「得到」的意思，而且只用在現在式，講過去要用 had。介系詞也有差異：英式說 at the weekend、in hospital，美式說 on the weekend、in the hospital。英式也常用 shall 提議：Shall we go?。兩種說法都正確，重點是同一段話裡保持一致。",
x:`[I've got] two sisters and a brother.|我有兩個姊妹和一個兄弟。
[Have you got] a minute?|你有空一下嗎？
I [haven't got] any cash on me.|我身上沒有現金。`,
q:`British English: Have you ___ a pen? American English: Do you have a pen?|got|get|getting|英式的 Have you got...? 等於美式的 Do you have...?
"I haven't got time" means the same as "I ___ time."|don't have|didn't get|am not having|I haven't got = I don't have。
She's got a new flat. Here, "She's" means ___.|she has|she is|she was|She's got 的 's 是 has 的縮寫。
In British English, people say "What are you doing ___ the weekend?"|at|on|in|英式說 at the weekend，美式說 on the weekend。
"I've got a cold" is about now. For last week, say: I ___ a cold last week.|had|had got|have got|have got 只用在現在式，講過去要用 had。`},
sh:`Have you got a minute? I need help with my new flat.|你有空一下嗎？我的新公寓需要幫忙。
No worries, mate. What's wrong?|沒問題，老兄。怎麼了？
The lift is broken, and I've got ten boxes downstairs.|電梯壞了，而我樓下有十個箱子。
Ten? I reckon we need more people.|十個？我覺得我們需要更多人。
Good idea. Shall we have a cup of tea first?|好主意。我們要不要先喝杯茶？
Yes, please. I haven't had one all day.|好啊，拜託了。我一整天都還沒喝到茶。`,
sp:`你剛搬到倫敦，用幾個英式的說法跟朋友介紹你的新住處。|I've just moved into a small flat in London. It's on the fifth floor, and the lift is very slow. I've got a nice view of the park, though. The rubbish goes out on Mondays. There's always a queue at the bakery downstairs, so I reckon the bread is good.
說說你覺得哪一種英文口音最好懂、哪一種最難，並舉例說明。|I find American English the easiest, because I watch a lot of American shows. British English is harder for me. People say flat, not apartment, and lift, not elevator. Australian English is the hardest, because they shorten a lot of words. When I don't understand, I just ask people to say it again.`},

{id:180, goal:"檢核 171–179 課：媒體、全球化、歷史、道德兩難、抽象話題、訪談、網路安全、醫學新知和各地口音，確認你能深入討論一個話題。",
w:`nuance|n.|細微的差別|It takes time to hear the nuances of a language.|要聽出一種語言細微的差別需要時間。
spontaneous|adj.|即興的；自然而然的|The best conversations are spontaneous.|最棒的對話都是即興的。
improvise|v.|即興發揮；臨場應變|I forgot my notes, so I had to improvise.|我忘了帶筆記，所以只好臨場發揮。
paraphrase|v.|換句話說；改述|If you forget a word, just paraphrase.|如果忘了某個字，就換個方式說。
eloquent|adj.|口才好的；有說服力的|She gave an eloquent speech at the wedding.|她在婚禮上發表了一段動人的致詞。
plateau|n.|停滯期；高原期|I hit a plateau after two years of study.|我學了兩年以後遇到了停滯期。
immerse|v.|沉浸|The best way to learn is to immerse yourself in the language.|學習最好的方法就是讓自己沉浸在這個語言裡。
exposure|n.|接觸的機會；曝光|You need more exposure to real conversations.|你需要多接觸真實的對話。
second nature|n.|習慣成自然的事|After a year, speaking English became second nature.|一年之後，說英文變成自然而然的事。
think on your feet|phr.|臨場反應；隨機應變|In a debate, you have to think on your feet.|辯論的時候，你必須隨機應變。
self-conscious|adj.|不自在的；在意別人眼光的|I feel self-conscious about my accent.|我對自己的口音很不自在。
get your point across|phr.|把意思表達清楚|Use simple words to get your point across.|用簡單的字把你的意思表達清楚。`,
ph:`It's a marathon, not a sprint.|這是馬拉松，不是短跑。|Don't rush your learning. It's a marathon, not a sprint.
Don't be so hard on yourself.|別對自己那麼嚴格。|Everyone makes mistakes. Don't be so hard on yourself.
Keep up the good work.|繼續保持。|Your speaking improves every week. Keep up the good work.
I've come out of my shell.|我變得比較敢表現自己了。|I used to be shy, but I've come out of my shell.`,
g:{t:"可能性有多高：be likely to / be unlikely to / be bound to + 原形動詞", p:"be likely to + 原形動詞（很可能）｜be unlikely to + 原形動詞（不太可能）｜be bound to + 原形動詞（一定會）｜It is likely that + 句子", e:"第 96 課學過用 will、probably、definitely 做預測。討論和報告裡更常用的說法是 be likely to：Prices are likely to rise.（價格很可能會上漲。）不太可能就用 be unlikely to：He's unlikely to change his mind.。be bound to 表示「一定會、免不了」，把握最高：If you practice every day, you're bound to improve.。這三個說法後面都接原形動詞，be 動詞要跟著主詞變化。也可以用 It is likely that + 句子：It's likely that she'll be late.。和 will 比起來，這些說法聽起來比較客觀，像是根據情況做出的判斷。",
x:`Prices [are likely to] go up next year.|明年價格很可能會上漲。
He [is unlikely to] change his mind.|他不太可能改變主意。
If you practice every day, you [are bound to] improve.|如果你每天練習，一定會進步。`,
q:`With this traffic, we're likely ___ late.|to be|being|be|be likely to 後面接原形動詞。
She studied all month, so she is ___ to pass.|bound|unlikely|hardly|準備得很充分，一定會過：be bound to。
It never snows here, so we are ___ to see snow tomorrow.|unlikely|likely|bound|這裡從不下雪，所以不太可能：be unlikely to。
It is likely ___ the meeting will be canceled.|that|to|for|It is likely that + 句子。
The new rules ___ likely to affect small shops.|are|is|be|主詞 rules 是複數，be 動詞用 are。`},
sh:`I think I've hit a plateau with my English.|我覺得我的英文遇到停滯期了。
Don't be so hard on yourself. Everyone hits one.|別對自己那麼嚴格，每個人都會遇到。
But I still feel self-conscious when I speak.|可是我開口的時候還是很不自在。
That's bound to change with more practice.|多練習以後，那一定會改變的。
You reckon? So what's my next step?|你覺得會嗎？那我下一步該怎麼做？
Immerse yourself. You're likely to improve faster than you think.|讓自己沉浸在英文裡。你很可能會進步得比你想的還快。`,
sp:`朋友覺得自己的英文卡住了，很沮喪。鼓勵他，並用可能性的說法告訴他接下來會怎麼樣。|Don't be so hard on yourself. Everyone hits a plateau. It's a marathon, not a sprint. If you keep talking to people every day, you're bound to improve. You're unlikely to notice it day by day, but in six months you're likely to feel a big difference. Keep up the good work.
回顧這二十課。說說你克服了什麼困難，以及現在怎麼把意思表達清楚。|Before these lessons, I felt self-conscious about speaking. Now I've come out of my shell. I can talk about the news, tell a story, and even understand some slang. When I forget a word, I paraphrase to get my point across. My next goal is to think on my feet in a real debate. I'm likely to make mistakes, but that's fine.`,
test:[171,172,173,174,175,176,177,178,179]},
];
