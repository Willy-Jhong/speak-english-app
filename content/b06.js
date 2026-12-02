// Lessons 101-120: work and opinions (B1). Same pipe-separated rows as b01.js.
// w: en|pos|zh|example|example_zh  ph: en|zh|example  g.x: en|zh  g.q: stem|answer|wrong1|wrong2|explain  sh: en|zh (dialogue lines)  sp: prompt|model
module.exports = [
{id:101, goal:"能在面試中介紹自己的背景和經歷、說出優點和缺點，並說明自己一直在做什麼、做了多久。",
w:`interview|n./v.|面試|I have a job interview on Monday.|我星期一有工作面試。
résumé|n.|履歷|Please send us your résumé.|請把你的履歷寄給我們。
strength|n.|優點；長處|My biggest strength is communication.|我最大的優點是溝通能力。
weakness|n.|缺點；弱點|What's your biggest weakness?|你最大的缺點是什麼？
qualification|n.|資格；學經歷|She has the right qualifications for the job.|她具備這份工作需要的資格。
candidate|n.|應徵者；候選人|We interviewed five candidates.|我們面試了五位應徵者。
hire|v.|錄用；雇用|They decided to hire me.|他們決定錄用我。
position|n.|職位|I'm applying for the sales position.|我要應徵業務的職位。
background|n.|背景；經歷|Tell me about your background.|請說說你的背景。
leadership|n.|領導能力|This job requires leadership skills.|這份工作需要領導能力。
benefits|n.|福利|The company offers great benefits.|這家公司的福利很好。
team player|n.|有團隊精神的人|I'm a team player.|我是很有團隊精神的人。`,
ph:`Tell me about yourself.|請介紹一下你自己。|Thanks for coming in. Tell me about yourself.
I've been working in... for...|我在……工作了……。|I've been working in sales for five years.
Why should we hire you?|我們為什麼應該錄用你？|You have a lot of experience. Why should we hire you?
When can you start?|你什麼時候可以開始上班？|We'd like to offer you the job. When can you start?`,
g:{t:"一直在做：have / has been + 動詞-ing", p:"have / has been + 動詞-ing + for + 一段時間｜have / has been + 動詞-ing + since + 起點｜How long have you been + 動詞-ing?", e:"從過去開始、到現在還在做的事，用 have been 加動詞-ing：I've been working here for three years.（現在還在這裡工作）。和過去式比較：I worked there for three years. 表示已經離開了。know、like、have（擁有）這類狀態動詞不用 -ing，要說 I've known him for years.。",
x:`[I've been working] in marketing for six years.|我在行銷這一行做了六年。
She [has been studying] English since January.|她從一月開始一直在學英文。
How long [have you been looking] for a job?|你找工作找多久了？`,
q:`I ___ at this company for five years now, and I still love it.|have been working|worked|am working|從過去持續到現在還在做，用 have been + 動詞-ing。
How long ___ you been learning Japanese?|have|are|did|How long have you been + 動詞-ing?
He has been ___ for a new job since March.|looking|looked|look|has been 後面接動詞-ing。
I've ___ my manager for ten years.|known|been knowing|knowing|know 是狀態動詞，不用進行式，說 I've known。
She has been teaching here ___ last September.|since|for|from|起點用 since，一段時間才用 for。`},
sh:`Thanks for coming in. Tell me about yourself.|謝謝你來面試。請介紹一下你自己。
Sure. I've been working in sales for five years.|好的。我做業務做了五年。
I see. What's your biggest strength?|了解。你最大的優點是什麼？
I'm a team player, and I work well under pressure.|我很有團隊精神，而且抗壓性很好。
Great. Why do you want this position?|很好。你為什麼想要這個職位？
I've been looking for a new challenge, and I love your products.|我一直在找新的挑戰，而且我很喜歡貴公司的產品。`,
sp:`面試官請你自我介紹。說你的背景、做了多久、最大的優點。|I've been working in customer service for four years. I'm good at solving problems and talking to people. My biggest strength is that I stay calm under pressure. I'm also a team player.
面試官問你為什麼想要這份工作，以及什麼時候可以開始。|I've been looking for a position with more responsibility. I think my background is a good fit for this job. I'd love to grow with your company. I can start next month.`},

{id:102, goal:"能主持或參加會議：說明議程、提出建議、確認大家的理解，並把會議收尾。",
w:`agenda|n.|議程|What's on the agenda today?|今天的議程有什麼？
minutes|n.|會議紀錄|Who's taking the minutes?|誰負責做會議紀錄？
attendee|n.|與會者；出席者|There are ten attendees today.|今天有十位與會者。
brainstorm|v.|腦力激盪；集思廣益|Let's brainstorm some ideas.|我們來集思廣益想一些點子。
action item|n.|會後待辦事項|Let's go over the action items.|我們來看一下會後的待辦事項。
follow up|phr.|後續追蹤|I'll follow up with the client tomorrow.|我明天會跟客戶追蹤後續。
wrap up|phr.|結束；收尾|Let's wrap up the meeting.|我們把會議收個尾吧。
on the same page|phr.|有共識；想法一致|I want to make sure we're on the same page.|我想確認我們的想法一致。
point out|phr.|指出|She pointed out a problem in the plan.|她指出計畫裡的一個問題。
bring up|phr.|提出（話題）|I'd like to bring up one more issue.|我想再提出一個問題。
move on|phr.|接著往下；繼續|Let's move on to the next topic.|我們接著討論下一個主題。
proposal|n.|提案|I like your proposal.|我喜歡你的提案。`,
ph:`Let's get down to business.|我們開始談正事吧。|Everyone's here. Let's get down to business.
Can everyone hear me?|大家聽得到我嗎？|Hi, can everyone hear me?
Sorry to interrupt, but...|抱歉打斷一下，……|Sorry to interrupt, but we only have five minutes left.
Let's take a vote.|我們來表決吧。|We can't agree. Let's take a vote.`,
g:{t:"提出建議：suggest + 動詞-ing / suggest that + 主詞 + 原形動詞", p:"suggest + 動詞-ing｜suggest (that) + 主詞 + 原形動詞｜recommend + 動詞-ing｜不可以說 suggest + 人 + to + 動詞", e:"suggest 後面不能接 to。兩種說法都對：I suggest moving the meeting.（接動詞-ing）或 I suggest that we move the meeting.（接一個句子，動詞用原形）。中文的「我建議你去」不能直接翻成 I suggest you to go，要說 I suggest that you go。recommend 的用法一樣。",
x:`I [suggest moving] the deadline to Friday.|我建議把期限改到星期五。
I [suggest that we take] a short break.|我建議我們休息一下。
She [recommended hiring] two more people.|她建議再多請兩個人。`,
q:`I suggest ___ the meeting until next week.|postponing|to postpone|postpone to|suggest 後面接動詞-ing，不接 to。
He suggested that we ___ a smaller room.|book|to book|booking|suggest that + 主詞 + 原形動詞。
My manager suggested ___ the client first.|calling|to call|called|suggest + 動詞-ing。
I recommend ___ the proposal before the meeting.|reading|to read|readed|recommend 後面也接動詞-ing。
She suggested that he ___ to the manager.|talk|talking|to talk|suggest that 後面的動詞用原形，主詞是 he 也不加 s。`},
sh:`OK, let's get down to business.|好，我們開始談正事吧。
What's the first item on the agenda?|議程的第一項是什麼？
The new proposal. I suggest that we brainstorm some ideas first.|新的提案。我建議我們先集思廣益。
Sorry to interrupt, but can I bring up the budget?|抱歉打斷一下，我可以提一下預算的事嗎？
Good point. Let's move on to that after this.|說得好。這個討論完我們就接著談那個。
Great. I'll take the minutes and follow up by email.|好。我來做會議紀錄，之後用電子郵件追蹤後續。`,
sp:`你在主持會議。開場、說明今天的議程，並請大家提出想法。|Good morning, everyone. Let's get down to business. There are two items on the agenda today. First, the new proposal. Second, the budget. Let's brainstorm some ideas.
會議快結束了。提出一個建議，並說明接下來誰要做什麼。|Before we wrap up, I suggest that we meet again next Monday. I'll send out the minutes today. Amy, could you follow up with the client? Thanks, everyone.`},

{id:103, goal:"能寫出並說出一封得體的工作信件：開頭、說明目的、提出請求、結尾，並分清楚正式和非正式的說法。",
w:`subject line|n.|主旨|Write a clear subject line.|主旨要寫清楚。
recipient|n.|收件人|Check the recipient before you send it.|寄出前先確認收件人。
forward|v.|轉寄|Could you forward me the email?|你可以把那封信轉寄給我嗎？
inbox|n.|收件匣|My inbox is full.|我的收件匣滿了。
spam|n.|垃圾郵件|Your email went to my spam folder.|你的信跑到我的垃圾郵件匣了。
draft|n./v.|草稿；起草|I saved the email as a draft.|我把那封信存成草稿。
formal|adj.|正式的|Use formal language with clients.|對客戶要用正式的語言。
informal|adj.|非正式的|You can be informal with your team.|跟團隊成員可以用非正式的說法。
regards|n.|問候；致意|Please give my regards to your team.|請代我向你的團隊問好。
typo|n.|打錯的字|Sorry, there was a typo in my last email.|抱歉，我上一封信有打錯字。
get back to|phr.|回覆（某人）|I'll get back to you by Friday.|我星期五前回覆你。
proofread|v.|校對|Always proofread before you send.|寄出前一定要校對。`,
ph:`I'm writing to...|我寫這封信是要……|I'm writing to ask about the delivery date.
Please find attached...|附件是……，請查收。|Please find attached the report.
I look forward to hearing from you.|期待你的回覆。|Thank you for your time. I look forward to hearing from you.
Just a quick reminder.|只是簡單提醒一下。|Just a quick reminder. The meeting starts at two.`,
g:{t:"期待：look forward to + 動詞-ing", p:"look forward to + 動詞-ing、名詞｜I'm writing to + 原形動詞（說明來信目的）｜I'm looking forward to + 動詞-ing（比較口語）", e:"look forward to 的 to 是介系詞，不是不定詞，所以後面接動詞-ing 或名詞：I look forward to meeting you.，不是 to meet you。正式信件用 I look forward to...，跟熟人可以說 I'm looking forward to... 或 Looking forward to it!。相反地，I'm writing to ask... 的 to 才是接原形動詞。",
x:`I [look forward to hearing] from you.|期待你的回覆。
We're [looking forward to working] with you.|我們很期待和你合作。
[I'm writing to ask] about my order.|我來信是想詢問我的訂單。`,
q:`I look forward to ___ you next week.|seeing|see|saw|look forward to 後面接動詞-ing。
I'm writing ___ confirm our meeting on Monday.|to|for|about|說明來信目的：I'm writing to + 原形動詞。
We're looking forward ___ your reply.|to|for|at|固定說法：look forward to。
She's looking forward to ___ her new job.|starting|start|started|to 是介系詞，後面接動詞-ing。
I'm writing to ___ you about a change in the schedule.|inform|informing|informed|這裡的 to 接原形動詞。`},
sh:`Did you get my email?|你有收到我的信嗎？
Sorry, it went to my spam folder. I just found it.|抱歉，它跑到垃圾郵件匣了，我剛剛才找到。
No problem. Could you forward it to the client?|沒關係。你可以把它轉寄給客戶嗎？
Sure. Should I be formal or informal?|好。我應該用正式還是非正式的語氣？
Formal, please. And proofread it before you send it.|請用正式的。還有，寄出前先校對一下。
Got it. I'll get back to you by three.|了解。我三點前回覆你。`,
sp:`你要寫信給客戶確認下星期的會議。把這封信的內容說出來：開頭、目的、結尾。|Hello. I'm writing to confirm our meeting next Tuesday at ten. Please find attached the agenda. Let me know if the time doesn't work for you. I look forward to seeing you. Best regards.
同事還沒回你的信，你要傳訊息提醒他。用比較輕鬆的語氣說。|Hi! Just a quick reminder. Did you get my email about the budget? I need your reply by Friday. Could you get back to me today? Thanks a lot!`},

{id:104, goal:"能打客服電話說明問題：提供訂單資料、詢問處理進度、提出要求，並聽懂客服的回應。",
w:`representative|n.|客服人員；代表|Can I speak to a representative?|我可以跟客服人員通話嗎？
hotline|n.|服務專線|Call the customer hotline for help.|需要協助請打客服專線。
inquiry|n.|詢問|Thank you for your inquiry.|感謝您的詢問。
tracking number|n.|貨運追蹤號碼|Do you have the tracking number?|你有貨運追蹤號碼嗎？
defective|adj.|有瑕疵的|The product is defective.|這個產品有瑕疵。
verify|v.|核對；確認身分|I need to verify your address.|我需要核對您的地址。
on hold|phr.|在線上等候|I was on hold for twenty minutes.|我在線上等了二十分鐘。
process|v.|處理|We're processing your refund now.|我們正在處理您的退款。
policy|n.|規定；政策|What's your return policy?|你們的退貨規定是什麼？
inconvenience|n.|不便|We apologize for the inconvenience.|造成不便，我們深感抱歉。
satisfied|adj.|滿意的|I'm not satisfied with the service.|我對這個服務不滿意。
in stock|phr.|有現貨|Is this model in stock?|這個型號有現貨嗎？`,
ph:`How may I help you?|有什麼可以為您服務的？|Thank you for calling. How may I help you?
Could you tell me...?|可以告訴我……嗎？|Could you tell me when it will arrive?
I've been waiting for...|我已經等了……。|I've been waiting for two weeks.
Is there anything else I can help you with?|還有其他需要協助的地方嗎？|Your refund is on the way. Is there anything else I can help you with?`,
g:{t:"請人處理：have / get + 東西 + 過去分詞", p:"have + 東西 + 過去分詞（請別人處理：have it repaired）｜get + 東西 + 過去分詞（比較口語：get it fixed）｜I'd like to have / get + 東西 + 過去分詞（提出要求）｜need to have / get + 東西 + 過去分詞", e:"事情不是自己動手，而是請別人或店家處理時，用 have 或 get 加「東西」，再加過去分詞。I repaired my phone. 是我自己修；I had my phone repaired. 是我請人修。打客服電話時很常用：I'd like to have it replaced.（我想換一個新的。）口語裡 get 比 have 更常見：Can I get it fixed?",
x:`I'd like to [have it replaced].|我想換一個新的。
Can I [get my phone repaired] here?|我的手機可以在這裡修嗎？
I [had my order canceled] yesterday.|我昨天請他們把訂單取消了。`,
q:`I'd like to have this screen ___.|replaced|replace|replacing|have + 東西 + 過去分詞：have this screen replaced。
Where can I get my laptop ___?|fixed|fix|to fix|get + 東西 + 過去分詞：get my laptop fixed。
The tablet was defective, so I ___ it replaced.|had|was|did|請別人處理用 have：I had it replaced。
We need to get the refund ___ before Friday.|processed|process|processing|get + 東西 + 過去分詞：get the refund processed。
A: Did you fix the printer yourself? B: No, I ___.|had it fixed|fixed it myself|have fixed|不是自己修，是請人修：I had it fixed。`},
sh:`Thank you for calling. How may I help you?|感謝您的來電。有什麼可以為您服務的？
Hi. I ordered a tablet, and it's defective.|你好。我訂了一台平板，它有瑕疵。
I'm sorry for the inconvenience. Could you tell me your order number?|造成您的不便很抱歉。可以告訴我您的訂單號碼嗎？
Sure. I'd like to have it replaced, please.|好的。我想換一台新的，麻煩你了。
Of course. We'll send a new one within three days.|當然可以。我們會在三天內寄一台新的給您。
Thank you. I'm glad that was so easy.|謝謝。很高興這麼順利就解決了。`,
sp:`你訂的東西兩個星期還沒到。打客服電話，說明情況並問什麼時候會到。|Hi. I ordered a pair of headphones two weeks ago, and they haven't arrived yet. I've been waiting for a long time. Could you tell me where my package is? I have the tracking number.
你收到的產品有瑕疵。向客服說明問題，並要求換貨或退款。|Hello. I received my order yesterday, but the product is defective. The screen doesn't turn on. I'm not satisfied with it. I'd like to have it replaced, or I'd like to get a refund.`},

{id:105, goal:"能介紹一項新的科技產品：功能、優點和缺點，並用倍數和比較說明它好在哪裡。",
w:`gadget|n.|小型電子產品|He loves buying new gadgets.|他很愛買新的電子產品。
device|n.|裝置|You can use it on any device.|你可以在任何裝置上使用它。
feature|n.|功能；特色|My favorite feature is the camera.|我最喜歡的功能是相機。
launch|v./n.|推出；上市|The company will launch a new phone in May.|這家公司五月會推出新手機。
wireless|adj.|無線的|I bought wireless earphones.|我買了無線耳機。
battery life|n.|電池續航力|The battery life is amazing.|電池續航力很驚人。
touchscreen|n.|觸控螢幕|The touchscreen isn't working.|觸控螢幕沒反應。
upgrade|v./n.|升級|I want to upgrade my laptop.|我想升級我的筆電。
user-friendly|adj.|容易使用的|The app is very user-friendly.|這個 App 非常容易上手。
compatible|adj.|相容的|Is it compatible with my phone?|它跟我的手機相容嗎？
smartwatch|n.|智慧手錶|My smartwatch tracks my sleep.|我的智慧手錶會記錄我的睡眠。
innovative|adj.|創新的|It's a really innovative design.|這個設計真的很創新。`,
ph:`It's worth the money.|這個錢花得值得。|It's expensive, but it's worth the money.
What's so special about it?|它有什麼特別的？|Everyone wants this phone. What's so special about it?
It comes with...|它附有……|It comes with a free case.
I can't live without it.|我不能沒有它。|I use this app every day. I can't live without it.`,
g:{t:"倍數比較：twice as + 形容詞 + as / three times as ... as", p:"twice / three times + as + 形容詞、副詞 + as｜half as + 形容詞 + as（只有一半）｜twice the price / size / speed of + 名詞", e:"說「是……的兩倍」，用 twice as 加形容詞再加 as：This phone is twice as fast as my old one.。三倍以上用 three times、four times。「只有一半」是 half as ... as。也可以用名詞的說法：It's twice the price of the old model.。注意是 as fast as，不可以說 twice faster。",
x:`It's [twice as fast as] my old phone.|它的速度是我舊手機的兩倍。
The battery lasts [three times as long as] before.|電池續航力是以前的三倍。
It's [half the price of] the other model.|它的價錢只有另一款的一半。`,
q:`The new model is twice as ___ as the old one.|fast|faster|fastest|as ... as 中間用形容詞原級。
This tablet is three ___ as expensive as that one.|times|time|twice|三倍以上用 times。
My old laptop was half as fast ___ this one.|as|than|of|as ... as 的第二個字也是 as。
It costs twice the price ___ the basic model.|of|as|than|名詞的說法：twice the price of。
The screen is ___ as big as my old one.|twice|two|second|兩倍用 twice as ... as。`},
sh:`Is that the new smartwatch?|那是新的智慧手錶嗎？
Yes! It launched last week. I love it.|對！上星期才上市的，我超喜歡。
What's so special about it?|它有什麼特別的？
The battery lasts twice as long as my old one.|它的電池續航力是我舊的那支的兩倍。
Nice. Is it compatible with my phone?|不錯。它跟我的手機相容嗎？
It works with any device, and it's really user-friendly.|它任何裝置都能用，而且真的很容易上手。`,
sp:`介紹一個你最近買的或想買的科技產品：它是什麼、有什麼功能、為什麼喜歡。|I just bought a pair of wireless earphones. My favorite feature is the battery life. It lasts twice as long as my old pair. They're also really user-friendly. They're worth the money.
比較你現在的手機和以前的手機，用倍數說明差別。|My new phone is much better than my old one. The screen is twice as big, and it's three times as fast. However, it was also twice the price. I can't live without it now.`},

{id:106, goal:"能轉述一則新聞：發生了什麼事、在哪裡、誰受到影響，並說明消息的來源和自己的看法。",
w:`headline|n.|頭條；新聞標題|Did you see today's headlines?|你有看到今天的頭條嗎？
breaking news|n.|最新消息；突發新聞|We have some breaking news.|我們有一則最新消息。
journalist|n.|記者|She works as a journalist.|她是一名記者。
article|n.|文章；報導|I read an interesting article this morning.|我今天早上看了一篇有趣的報導。
source|n.|消息來源|Always check the source.|一定要查證消息來源。
according to|prep.|根據|According to the report, prices are rising.|根據報導，物價正在上漲。
government|n.|政府|The government announced a new plan.|政府宣布了一項新計畫。
election|n.|選舉|The election is next month.|選舉在下個月。
accident|n.|意外；事故|There was a car accident on the highway.|高速公路上發生了車禍。
injured|adj.|受傷的|Two people were injured.|有兩個人受傷。
announce|v.|宣布|They announced the winner last night.|他們昨晚宣布了得獎者。
rumor|n.|謠言；傳聞|It's just a rumor.|那只是謠言。`,
ph:`Did you hear about...?|你有聽說……嗎？|Did you hear about the earthquake?
It's all over the news.|新聞都在報這件事。|Have you seen it? It's all over the news.
I read it somewhere.|我在某個地方看到的。|I'm not sure it's true. I read it somewhere.
Don't believe everything you read.|不要看到什麼都相信。|That's just a rumor. Don't believe everything you read.`,
g:{t:"新聞裡的被動式：was / were + 過去分詞", p:"was / were + 過去分詞（過去發生）｜has / have been + 過去分詞（剛發生、影響到現在）｜will be + 過去分詞（將會）｜被動句 + by + 做的人", e:"新聞常常不知道是誰做的，或者重點在發生了什麼事，所以愛用被動式：Three people were injured.、The road was closed.。剛發生的事用 has been：A new law has been passed.。要說是誰做的，句尾加 by：The photo was taken by a tourist.。",
x:`Two people [were injured] in the accident.|有兩個人在這起意外中受傷。
The bridge [has been closed] since Monday.|那座橋從星期一就封閉了。
The winner [will be announced] tomorrow.|得獎者明天會公布。`,
q:`The road ___ closed after the accident last night.|was|is|has|last night 是過去，單數主詞用 was。
Three people ___ taken to the hospital.|were|was|did|主詞是複數 people，用 were。
A new bridge has ___ built across the river.|been|be|being|現在完成式的被動：has been + 過去分詞。
The results will be ___ next week.|announced|announce|announcing|will be 後面接過去分詞。
The article was written ___ a famous journalist.|by|from|with|說明是誰做的，用 by。`},
sh:`Did you hear about the accident downtown?|你有聽說市中心的那場意外嗎？
No. What happened?|沒有。發生什麼事了？
A bus hit a truck. Two people were injured.|一輛公車撞上卡車，有兩個人受傷。
That's terrible. Was the road closed?|太可怕了。道路有封閉嗎？
Yes, it was closed for three hours. It's all over the news.|有，封了三個小時。新聞都在報這件事。
I hope everyone is OK. I'll check the latest headlines.|希望大家都平安。我去看一下最新的頭條。`,
sp:`轉述一則你最近看到的新聞：發生什麼事、在哪裡、結果怎麼樣。|Did you hear about the fire downtown? According to the news, it started in a restaurant last night. Luckily, nobody was injured. The street was closed for a few hours.
朋友傳給你一則很誇張的消息。告訴他你覺得不一定是真的，並說明原因。|I'm not sure that's true. It sounds like a rumor. Where did you read it? You should always check the source. Don't believe everything you read.`},

{id:107, goal:"能清楚表達自己的看法並說明理由、分辨肯定和保留的語氣，也能問別人的意見。",
w:`point of view|n.|觀點；立場|I understand your point of view.|我理解你的觀點。
personally|adv.|就我個人而言|Personally, I prefer working from home.|就我個人而言，我比較喜歡在家工作。
frankly|adv.|坦白說|Frankly, I don't like the idea.|坦白說，我不喜歡這個點子。
to be honest|phr.|老實說|To be honest, I'm not sure.|老實說，我不確定。
strongly|adv.|強烈地|I strongly believe we need a change.|我強烈認為我們需要改變。
in favor of|phr.|贊成|I'm in favor of the new plan.|我贊成這個新計畫。
perspective|n.|看事情的角度|Try to see it from a different perspective.|試著從不同的角度來看。
issue|n.|議題；問題|This is a serious issue.|這是一個嚴重的問題。
controversial|adj.|有爭議的|It's a controversial topic.|這是一個有爭議的話題。
argument|n.|論點；爭論|That's a strong argument.|那是一個很有力的論點。
fair|adj.|公平的；合理的|That's a fair point.|這個說法很合理。
reasonable|adj.|合理的；講理的|The price seems reasonable.|這個價錢看起來很合理。`,
ph:`As far as I'm concerned,...|就我來說，……|As far as I'm concerned, it's a waste of time.
If you ask me,...|要我說的話，……|If you ask me, we should wait.
I'm not sure about that.|這我不太確定。|It might work, but I'm not sure about that.
Where do you stand on this?|你對這件事的立場是什麼？|We need to decide. Where do you stand on this?`,
g:{t:"看起來、似乎：It seems that... / seem + 形容詞 / seem to + 動詞", p:"It seems (that) + 句子｜主詞 + seem(s) + 形容詞｜主詞 + seem(s) to + 原形動詞｜It seems to me that + 句子（就我看來）", e:"不想把話說得太滿的時候，用 seem。三種說法：It seems that he's busy.、He seems busy.、He seems to be busy.，意思差不多。加上 to me 就變成「就我看來」：It seems to me that we need more time.。表達意見時這樣說比 I think 更客氣、更有保留。",
x:`[It seems that] everyone agrees.|看起來大家都同意。
She [seems worried] about the plan.|她看起來很擔心這個計畫。
[It seems to me that] we need more time.|就我看來，我們需要更多時間。`,
q:`It ___ that nobody read the email.|seems|seem|seeming|主詞 it 是單數，動詞加 s。
He seems ___ about the new project.|excited|excitedly|excite|seem 後面接形容詞。
They seem ___ a good solution.|to have|having|have|seem 後面接 to + 原形動詞。
It seems ___ me that the price is too high.|to|for|with|就我看來：It seems to me that。
The plan ___ reasonable. Let's try it.|seems|is seeming|seems to|seem 直接接形容詞，也不用進行式。`},
sh:`So, what do you think of the new policy?|那麼，你覺得新規定怎麼樣？
To be honest, it seems unfair to me.|老實說，我覺得不太公平。
Really? Why do you say that?|真的嗎？為什麼這麼說？
Personally, I think it only helps the managers.|就我個人而言，我覺得它只對主管有利。
That's a fair point. But it seems that most people like it.|這個說法很合理。不過看起來大部分的人都喜歡。
Maybe. I'd like to hear a different perspective.|也許吧。我想聽聽不同角度的看法。`,
sp:`說出你對在家工作的看法，並給兩個理由。|Personally, I think working from home is a great idea. It saves time, and it seems that people are more relaxed. To be honest, I work better at home. But it's not for everyone.
同事提出一個你不太同意的計畫。客氣地表達你的保留，並問他的想法。|That's an interesting idea, but I'm not sure about that. It seems to me that it will cost too much. Frankly, I'm a little worried. Where do you stand on the budget?`},

{id:108, goal:"能自然地表示同意、部分同意和不同意，用「我也是、我也不」回應別人，並在意見不同時保持禮貌。",
w:`disagree|v.|不同意|I disagree with you on that.|這一點我不同意你的看法。
exactly|adv.|沒錯；正是|Exactly! That's what I meant.|沒錯！我就是這個意思。
absolutely|adv.|絕對；完全|I absolutely agree.|我完全同意。
totally|adv.|完全地|I totally understand.|我完全理解。
compromise|n./v.|妥協；折衷|We need to find a compromise.|我們需要找到折衷的辦法。
neither|adv.|也不|I don't like it, and neither does she.|我不喜歡，她也不喜歡。
either|adv.|也（不）|I can't swim, and my brother can't either.|我不會游泳，我弟弟也不會。
partly|adv.|部分地|I partly agree with you.|我部分同意你的看法。
objection|n.|反對；異議|Does anyone have any objections?|有人有異議嗎？
common ground|n.|共識；共同點|Let's try to find some common ground.|我們試著找出共識吧。
convince|v.|說服|You've convinced me.|你說服我了。
respect|v./n.|尊重|I respect your opinion.|我尊重你的意見。`,
ph:`I couldn't agree more.|我再同意不過了。|We need a break. I couldn't agree more.
I see your point, but...|我懂你的意思，但是……|I see your point, but I still think it's too risky.
Let's agree to disagree.|我們各自保留意見吧。|We won't change each other's minds. Let's agree to disagree.
You have a point.|你說得有道理。|OK, you have a point. I didn't think of that.`,
g:{t:"我也是、我也不：So do I / Neither do I", p:"附和肯定句：So + 助動詞 + I（So do I. / So am I. / So did I. / So have I.）｜附和否定句：Neither + 助動詞 + I（Neither do I. / Neither am I. / Neither can I.）｜口語：Me too. / Me neither.", e:"附和別人的話，助動詞要跟著對方的句子變：I love coffee. 用 So do I.；I'm tired. 用 So am I.；I went there. 用 So did I.。對方說的是否定句，要用 Neither：I don't like it. 回 Neither do I.。口語最簡單的是 Me too. 和 Me neither.。如果你的情況不一樣，就說 Really? I do. 或 I don't.",
x:`A: I love this idea. B: [So do I.]|A：我很喜歡這個點子。B：我也是。
A: I'm not ready. B: [Neither am I.]|A：我還沒準備好。B：我也還沒。
A: I've never been there. B: [Neither have I.]|A：我從來沒去過那裡。B：我也沒去過。`,
q:`A: I work on weekends. B: So ___ I.|do|am|did|對方用現在簡單式，助動詞用 do。
A: I'm really tired. B: So ___ I.|am|do|have|對方用 be 動詞，附和也用 am。
A: I don't eat meat. B: ___ do I.|Neither|So|Too|附和否定句用 Neither。
A: I watched the game last night. B: So ___ I.|did|do|was|對方用過去式，助動詞用 did。
A: I can't drive. B: Neither ___ I.|can|do|am|對方用 can't，附和用 can。`},
sh:`I think we should work from home on Fridays.|我覺得我們星期五應該在家工作。
So do I. It saves so much time.|我也是，這樣省好多時間。
But I don't think the boss will like it.|可是我覺得老闆不會喜歡。
Neither do I. Maybe we can find a compromise.|我也覺得不會。也許我們可以找個折衷的辦法。
Like one Friday a month? I see your point, but that's not enough.|例如一個月一個星期五？我懂你的意思，但是那樣不夠。
OK, let's agree to disagree. We can ask the team.|好吧，我們各自保留意見，可以問問團隊。`,
sp:`朋友說了三句話：他愛旅行、他不喜歡早起、他昨天很累。用「我也是」或「我也不」一一回應。|You love traveling? So do I. I try to go abroad every year. You don't like getting up early? Neither do I. And you were tired yesterday? So was I.
同事說公司應該取消所有的會議。你只同意一部分。說出你的看法。|I partly agree with you. We do have too many meetings. But I disagree that we should cancel all of them. I see your point, but we still need to talk. Let's find a compromise.`},

{id:109, goal:"能說明問題的狀況、推測可能的原因、提出幾個解決辦法，並決定下一步怎麼做。",
w:`cause|n./v.|原因；造成|What's the cause of the delay?|延誤的原因是什麼？
solve|v.|解決（問題）|We need to solve this problem today.|我們今天必須解決這個問題。
figure out|phr.|弄清楚；想出|I can't figure out what's wrong.|我搞不清楚哪裡出了問題。
come up with|phr.|想出（辦法）|We need to come up with a plan.|我們需要想出一個計畫。
alternative|n./adj.|替代方案；替代的|Is there an alternative?|有替代方案嗎？
prevent|v.|預防；防止|How can we prevent this from happening again?|我們要怎麼防止這種事再發生？
identify|v.|找出；辨識|First, we need to identify the problem.|首先，我們要找出問題在哪裡。
approach|n.|方法；做法|Let's try a different approach.|我們試試不同的做法吧。
handle|v.|處理；應付|I'll handle it.|這個我來處理。
look into|phr.|調查；了解|I'll look into it and get back to you.|我會去了解一下，再回覆你。
backup plan|n.|備案|Do we have a backup plan?|我們有備案嗎？
temporary|adj.|暫時的|This is only a temporary fix.|這只是暫時的解決辦法。`,
ph:`What seems to be the problem?|請問是什麼問題？|You look worried. What seems to be the problem?
Let's think this through.|我們把這件事想清楚。|Don't panic. Let's think this through.
That should do it.|這樣應該就可以了。|I restarted the system. That should do it.
Leave it to me.|交給我吧。|Don't worry about the printer. Leave it to me.`,
g:{t:"推測原因：must be / might be / can't be", p:"must be + 形容詞、名詞（一定是）｜might / could be + 形容詞、名詞（可能是）｜can't be + 形容詞、名詞（不可能是）｜must / might + have + 過去分詞（對過去的推測）", e:"根據線索推測，用這三個等級：很有把握用 must be（It must be the battery. 一定是電池的問題），不確定用 might be 或 could be，覺得不可能用 can't be。注意：推測的「一定不是」是 can't be，不是 mustn't be。推測過去發生的事，後面接 have 加過去分詞：Someone must have unplugged it.",
x:`It [must be] a network problem.|這一定是網路的問題。
It [might be] the cable.|可能是線的問題。
That [can't be] right. I checked it twice.|那不可能是對的，我檢查過兩次了。`,
q:`The lights are off, and nobody answers. They ___ be out.|must|can't|should|很有把握的推測用 must be。
I'm not sure why it's slow. It ___ be the Wi-Fi, or it could be the server.|might|must|can't|不確定的推測用 might。
He ___ be at the office. I just saw him at the gym.|can't|must|might|覺得不可能，用 can't be。
The file is gone. Someone must ___ deleted it.|have|has|be|對過去的推測：must have + 過去分詞。
She's been working all night. She ___ be exhausted.|must|can't|might not|根據線索很有把握，用 must be。`},
sh:`The system is down again. What seems to be the problem?|系統又當機了。是什麼問題？
I'm not sure. It might be the server.|我不確定，可能是伺服器的問題。
It can't be the server. We replaced it last week.|不可能是伺服器，我們上星期才換過。
Then it must be the network. I'll look into it.|那一定是網路的問題，我去查一下。
Thanks. Do we have a backup plan?|謝謝。我們有備案嗎？
Yes. We can use the old system as a temporary fix.|有，我們可以先用舊系統暫時頂著。`,
sp:`辦公室的印表機不能印了。推測兩個可能的原因，並說你打算怎麼處理。|The printer isn't working. It might be out of paper, or it could be the cable. It can't be the power, because the light is on. Leave it to me. I'll look into it.
團隊的專案進度落後。說明原因，並提出一個解決辦法和一個備案。|We're behind schedule. The main cause is that two people were sick last week. I suggest that we come up with a new timeline. As a backup plan, we could hire a temporary assistant.`},

{id:110, goal:"檢核 101–109 課：面試、開會、寫信、客服電話、科技產品、新聞、表達意見、同意與反對和解決問題，把職場上的溝通串起來。",
w:`cooperate|v.|合作|We need to cooperate with the sales team.|我們需要和業務團隊合作。
performance|n.|表現；績效|Your performance this year was excellent.|你今年的表現非常好。
productive|adj.|效率高的；有生產力的|I'm more productive in the morning.|我早上的效率比較高。
workload|n.|工作量|My workload is too heavy this month.|我這個月的工作量太重了。
multitask|v.|同時處理多件事|I can't multitask very well.|我不太會同時處理很多事。
prioritize|v.|排定優先順序|You need to prioritize your tasks.|你需要排定工作的優先順序。
work-life balance|n.|工作與生活的平衡|Work-life balance is important to me.|工作與生活的平衡對我很重要。
attitude|n.|態度|She has a great attitude.|她的態度很好。
punctual|adj.|準時的|He's always punctual.|他總是很準時。
network|n./v.|人脈；建立人脈|It's important to build your network.|建立人脈很重要。
initiative|n.|主動性；主動權|She always takes the initiative.|她總是很主動。
due to|prep.|由於|The meeting was canceled due to the typhoon.|由於颱風，會議取消了。`,
ph:`I'll keep you posted.|有消息我會隨時告訴你。|I haven't heard back yet. I'll keep you posted.
Let's touch base next week.|我們下星期再聯絡一下。|I have to run. Let's touch base next week.
I'm swamped.|我忙翻了。|Can we talk later? I'm swamped.
It's a win-win.|這是雙贏。|You save time, and we save money. It's a win-win.`,
g:{t:"說明原因：because of / due to / thanks to + 名詞", p:"because + 句子（主詞 + 動詞）｜because of / due to + 名詞（中性或負面的原因）｜thanks to + 名詞（多虧，正面的原因）", e:"because 後面接完整的句子；because of 和 due to 後面只能接名詞：We were late because it rained. 等於 We were late because of the rain.。due to 比較正式，常見於公告和信件。thanks to 是「多虧」，用在好的結果：Thanks to your help, we finished on time.",
x:`The flight was delayed [because of] the storm.|因為暴風雨，班機延誤了。
The office is closed [due to] the holiday.|由於假日，辦公室不開放。
[Thanks to] the team, we finished early.|多虧了團隊，我們提早完成。`,
q:`We canceled the event because ___ the weather.|of|to|for|後面是名詞 the weather，用 because of。
I was late ___ the traffic was terrible.|because|because of|due to|後面是完整的句子，用 because。
The delay was due ___ a technical problem.|to|of|for|固定說法：due to + 名詞。
___ your advice, I got the job.|Thanks to|Because|Due|多虧某人或某事，用 thanks to + 名詞。
She missed the meeting because ___.|she was sick|of she was sick|her sick|because 後面接句子：主詞 + 動詞。`},
sh:`How's your workload these days?|你最近的工作量怎麼樣？
Honestly, I'm swamped. Two people quit last month.|老實說，我忙翻了。上個月有兩個人離職。
That's tough. Because of that, you're doing three jobs.|真辛苦。因為這樣，你一個人做三份工作。
Right. I need to prioritize, or I'll burn out.|對啊。我得排好優先順序，不然會累垮。
Have you talked to your manager about it?|你跟主管談過這件事嗎？
Not yet. I'll bring it up at the next meeting and keep you posted.|還沒。我下次開會會提出來，有消息再跟你說。`,
sp:`說說你現在的工作或課業狀況：工作量、最大的困難、你怎麼安排。|My workload is heavy these days. I'm swamped because of a big project. I can't multitask very well, so I prioritize my tasks every morning. Thanks to my team, I'm still on track.
面試官問你是什麼樣的員工。用三個特點回答，並各舉一個例子。|I'm punctual, productive, and easy to work with. I always arrive on time. I take the initiative when there's a problem. I also cooperate well with others, so my performance has been strong.`,
test:[101,102,103,104,105,106,107,108,109]},

{id:111, goal:"能談收入、支出和存錢的方法、說明自己的理財習慣，並用「一些、很少」描述金額和數量。",
w:`invest|v.|投資|I want to invest in stocks.|我想投資股票。
interest|n.|利息；興趣|The bank pays two percent interest.|銀行付百分之二的利息。
loan|n.|貸款|I took out a loan to buy a car.|我貸款買了一台車。
debt|n.|債務|He's trying to get out of debt.|他在努力擺脫債務。
mortgage|n.|房貸|Our mortgage is thirty thousand a month.|我們的房貸一個月三萬。
income|n.|收入|I'm looking for a second income.|我在找第二份收入。
expense|n.|支出；開銷|Rent is my biggest expense.|房租是我最大的開銷。
afford|v.|負擔得起|I can't afford a new car right now.|我現在買不起新車。
stock|n.|股票|She bought some stocks last year.|她去年買了一些股票。
tax|n.|稅|How much tax do you pay?|你要繳多少稅？
pay off|phr.|還清|I finally paid off my student loan.|我終於還清學貸了。
financial|adj.|財務的；金融的|I need some financial advice.|我需要一些理財建議。`,
ph:`I'm broke.|我沒錢了。|I can't go out tonight. I'm broke.
I'm saving for a rainy day.|我在存錢以備不時之需。|I don't spend much. I'm saving for a rainy day.
It costs an arm and a leg.|貴得要命。|I love that bag, but it costs an arm and a leg.
Money doesn't grow on trees.|錢不是從樹上長出來的。|You want another phone? Money doesn't grow on trees.`,
g:{t:"一些和很少：a few / a little / few / little", p:"a few + 可數名詞（有一些）｜a little + 不可數名詞（有一點）｜few + 可數名詞（很少，幾乎沒有）｜little + 不可數名詞（很少，幾乎沒有）", e:"有沒有 a，意思差很多。a few 和 a little 是正面的「有一些」：I have a little money, so I can buy it.。少了 a 就變成負面的「幾乎沒有」：I have little money, so I can't buy it.。可數名詞用 few，不可數名詞（money、time、information）用 little。口語裡負面的意思也常說 not many、not much。",
x:`I have [a little] money saved.|我存了一點錢。
There are [a few] ways to save money.|有幾個方法可以省錢。
He has [little] time and [few] friends.|他時間很少，朋友也很少。`,
q:`I only have ___ dollars left until payday.|a few|a little|little|dollars 是可數名詞，用 a few。
Can you lend me ___ money?|a little|a few|few|money 不可數，用 a little。
She has very ___ debt. She pays for everything in cash.|little|few|a few|debt 不可數，「很少」用 little。
___ people can afford a house in this city.|Few|Little|A little|people 可數；「很少人」用 few。
I have ___ time before the meeting. Let's get coffee.|a little|few|a few|time 不可數，「有一點」用 a little。`},
sh:`Do you want to get dinner downtown?|你想去市中心吃晚餐嗎？
I can't. I'm broke until payday.|不行，發薪日之前我都沒錢。
Already? Where does your money go?|這麼快？你的錢都花到哪裡去了？
Rent is my biggest expense, and I'm paying off a loan.|房租是我最大的開銷，而且我還在還貸款。
I see. Do you save a little every month?|原來如此。你每個月有存一點錢嗎？
I try to. I have a little saved for a rainy day.|我盡量。我存了一點錢以備不時之需。`,
sp:`說說你的理財習慣：你怎麼存錢、最大的開銷是什麼、有沒有投資。|I try to save a little every month. My biggest expense is rent. I don't have much debt, and I invest a little in stocks. I can't afford a house yet, but I'm working toward it.
朋友每個月都把錢花光。給他三個理財的建議。|First, write down your income and your expenses. Second, save a little before you spend. Third, pay off your debt as soon as you can. Remember, money doesn't grow on trees.`},

{id:112, goal:"能談自己的學習經歷和求學過程、比較不同的學習方式，並用「做某件事是……」說出對學習的看法。",
w:`education|n.|教育|Education is very important in my family.|我的家庭非常重視教育。
bachelor's degree|n.|學士學位|I have a bachelor's degree in business.|我有商學的學士學位。
major|n./v.|主修科系；主修|What was your major in college?|你大學主修什麼？
tuition|n.|學費|Tuition is really expensive in the States.|美國的學費真的很貴。
scholarship|n.|獎學金|She got a scholarship to study abroad.|她拿到獎學金出國念書。
semester|n.|學期|I'm taking five classes this semester.|我這學期修五門課。
lecture|n.|講課；演講|The lecture was two hours long.|那堂課有兩個小時。
assignment|n.|作業；指派的工作|I have three assignments due this week.|我這星期有三份作業要交。
grade|n.|成績；年級|I got good grades in math.|我的數學成績很好。
professor|n.|教授|My professor gave me some great advice.|我的教授給了我一些很棒的建議。
cram school|n.|補習班|I went to cram school every night in high school.|我高中的時候每天晚上都去補習班。
knowledge|n.|知識|He has a lot of knowledge about history.|他有很豐富的歷史知識。`,
ph:`What did you major in?|你主修什麼？|You went to college in Tainan? What did you major in?
I pulled an all-nighter.|我熬夜了一整晚。|I had a test this morning, so I pulled an all-nighter.
I learned it the hard way.|我吃過苦頭才學會的。|Always back up your files. I learned it the hard way.
You never stop learning.|學習是一輩子的事。|My grandma is taking a computer class. You never stop learning.`,
g:{t:"做某件事是……：動詞-ing 當主詞", p:"動詞-ing + is / takes / helps + ...（Learning a language takes time.）｜動詞-ing 當主詞時，動詞用單數｜It takes + 時間 + to + 原形動詞（意思相同的另一種說法）", e:"中文說「學語言很花時間」，英文不能用原形動詞當主詞，要改成動詞-ing：Learning a language takes time.，不是 Learn a language takes time。動詞-ing 當主詞算單數，所以動詞要加 s 或用 is。也可以換個說法：It takes time to learn a language.",
x:`[Learning] a language [takes] time.|學一種語言要花時間。
[Studying] abroad [is] expensive.|出國念書很貴。
[Making] mistakes [helps] you learn.|犯錯可以幫助你學習。`,
q:`___ English every day is the best way to improve.|Speaking|Speak|Spoke|動詞當主詞要用動詞-ing。
Reading books ___ my vocabulary.|improves|improve|improving|動詞-ing 當主詞算單數，動詞加 s。
___ notes in class helps me remember things.|Taking|Take|Took|動詞當主詞要用動詞-ing。
Studying all night ___ a good idea.|isn't|aren't|don't|動詞-ing 當主詞算單數，用 isn't。
It takes years ___ a doctor.|to become|becoming|become|It takes + 時間 + to + 原形動詞。`},
sh:`What did you major in?|你主修什麼？
Business. I have a bachelor's degree, but I learned more at work.|商學。我有學士學位，不過我在工作上學到的更多。
Really? Was college useful, then?|真的嗎？那大學有用嗎？
Yes. Studying taught me how to think. But tuition was expensive.|有。念書教會我怎麼思考，不過學費很貴。
Did you go to cram school in high school?|你高中有去補習班嗎？
Every night! Getting good grades was all I cared about.|每天晚上都去！我那時候只在乎拿好成績。`,
sp:`說說你的求學經歷：念什麼、最喜歡和最不喜歡的部分。|I majored in business in college. I liked the group projects, but I didn't like the long lectures. Writing assignments took a lot of time. Still, studying there gave me a lot of knowledge.
你覺得學英文最有效的方法是什麼？給兩個理由。|In my opinion, speaking every day is the best way to learn English. Making mistakes helps you improve. Watching shows without subtitles is also useful. You never stop learning.`},

{id:113, goal:"能說明自己的醫療需求和保險狀況、聽懂醫院和保險公司的說明，並用「除非、只要」說清楚條件。",
w:`health insurance|n.|健康保險；健保|Do you have health insurance?|你有健康保險嗎？
claim|n./v.|理賠申請；申請理賠|I need to file a claim.|我需要申請理賠。
surgery|n.|手術|He had knee surgery last month.|他上個月做了膝蓋手術。
emergency room|n.|急診室|We took him to the emergency room.|我們把他送到急診室。
specialist|n.|專科醫師|You should see a specialist.|你應該去看專科醫師。
treatment|n.|治療|The treatment takes about six weeks.|這個治療大約需要六個星期。
diagnosis|n.|診斷|The doctor gave me a diagnosis.|醫生給了我診斷結果。
recover|v.|康復；恢復|It took me a month to recover.|我花了一個月才康復。
medical bill|n.|醫療費用帳單|The medical bills were really high.|醫療費用非常高。
vaccine|n.|疫苗|Have you had the flu vaccine?|你打過流感疫苗了嗎？
nurse|n.|護理師|The nurse took my temperature.|護理師幫我量了體溫。
injury|n.|傷；傷勢|It's not a serious injury.|這不是很嚴重的傷。`,
ph:`Does my insurance cover this?|我的保險有給付這個嗎？|I need an X-ray. Does my insurance cover this?
How long is the wait?|要等多久？|I'd like to see a doctor. How long is the wait?
I'd like a second opinion.|我想聽聽第二個醫生的意見。|Surgery sounds serious. I'd like a second opinion.
You're in good hands.|你會受到很好的照顧。|Don't worry. You're in good hands.`,
g:{t:"條件：unless（除非）/ as long as（只要）", p:"unless + 現在式 = if ... not（除非）｜as long as + 現在式（只要）｜主要句用 will / can / 現在式", e:"unless 的意思是「除非」，等於 if ... not：You can't see the specialist unless you have an appointment. 就是 if you don't have an appointment。as long as 是「只要」，強調條件滿足就沒問題：You'll be fine as long as you rest.。和 if 一樣，這兩個字後面用現在式，不用 will。unless 本身已經是否定，後面不要再加 not。",
x:`You won't get better [unless you rest].|除非你好好休息，不然不會好起來。
It's covered [as long as you have] insurance.|只要你有保險，就有給付。
[Unless it's] an emergency, please make an appointment.|除非是緊急狀況，否則請先預約。`,
q:`You can't get the medicine ___ you have a prescription.|unless|as long as|because|沒有處方箋就拿不到，用 unless（除非）。
You can go home tomorrow as long as you ___ better.|feel|will feel|felt|as long as 後面用現在式，不用 will。
Unless it ___ serious, you don't need surgery.|is|will be|be|unless 後面用現在式。
The insurance will pay ___ you file the claim on time.|as long as|unless|until|只要準時申請就會理賠，用 as long as。
I won't take the day off unless the doctor ___ me to.|tells|will tell|told|unless 後面用現在式。`},
sh:`The doctor says I need knee surgery.|醫生說我的膝蓋需要動手術。
Oh no. Does your insurance cover it?|天啊。你的保險有給付嗎？
Yes, as long as I use a hospital on their list.|有，只要我去他們名單上的醫院。
That's good. How long will it take to recover?|那還好。要多久才會康復？
About six weeks, unless there's a problem.|大約六個星期，除非出了什麼狀況。
Don't worry. You're in good hands at that hospital.|別擔心，在那家醫院你會受到很好的照顧。`,
sp:`你在國外生病了，要去看醫生。向櫃台說明你的狀況，並問保險和等候時間。|Hello. I've had a high fever since last night, and I'd like to see a doctor. I have travel insurance. Does my insurance cover this visit? And how long is the wait?
跟外國朋友介紹台灣的健保和看病的方式。|In Taiwan, almost everyone has health insurance. You can see a doctor for a small fee as long as you bring your card. You usually don't need an appointment unless you go to a big hospital.`},

{id:114, goal:"能評論一家餐廳：餐點、服務、氣氛和價位，並用不同強度的副詞說出好到什麼程度、差在哪裡。",
w:`rating|n.|評分；評價|This place has a high rating online.|這家店在網路上評價很高。
atmosphere|n.|氣氛|The atmosphere is cozy and relaxed.|氣氛溫馨又放鬆。
service|n.|服務|The service was slow.|服務很慢。
tender|adj.|軟嫩的|The beef was really tender.|牛肉真的很軟嫩。
juicy|adj.|多汁的|The chicken was hot and juicy.|雞肉又燙又多汁。
bland|adj.|沒味道的|The soup was a bit bland.|湯有點沒味道。
greasy|adj.|油膩膩的|The fries were too greasy.|薯條太油了。
overpriced|adj.|價格過高的|The drinks are overpriced.|飲料貴得不合理。
overrated|adj.|名過其實的|I think that restaurant is overrated.|我覺得那家餐廳名過其實。
texture|n.|口感；質地|I love the texture of the noodles.|我很喜歡這個麵的口感。
hidden gem|n.|很少人知道的好店|This noodle shop is a hidden gem.|這家麵店是很少人知道的好店。
value for money|n.|划算；物超所值|The lunch set is great value for money.|午間套餐非常划算。`,
ph:`It was to die for.|好吃到不行。|You have to try the cheesecake. It was to die for.
It didn't live up to the hype.|它沒有傳說中那麼好。|We waited an hour, but it didn't live up to the hype.
I'd give it four out of five.|我會給它四分，滿分五分。|The food was great. I'd give it four out of five.
I'd definitely go back.|我一定會再去。|Good food, good prices. I'd definitely go back.`,
g:{t:"好到什麼程度：absolutely / really / pretty / a bit / way too", p:"absolutely + 很強的形容詞（delicious、amazing、terrible）｜really / very / pretty + 一般形容詞（good、salty、slow）｜a bit / a little + 負面形容詞｜way too + 形容詞（實在太……）｜not + 形容詞 + at all（一點也不）", e:"評論要有層次，就靠程度副詞。由強到弱：absolutely delicious、really good、pretty good、not bad。amazing、awful 這種本身已經很強的形容詞不說 very amazing，要用 absolutely 或 really。a bit 多半用在小小的抱怨：a bit salty。way too 是口語的「實在太……」：way too expensive。",
x:`The steak was [absolutely delicious].|牛排好吃極了。
The service was [pretty good], but [a bit slow].|服務還不錯，但是有點慢。
The drinks are [way too] expensive.|飲料實在太貴了。`,
q:`The dessert was ___ amazing. You have to try it.|absolutely|very|a bit|amazing 本身已經很強，用 absolutely，不用 very。
The soup was ___ salty for me, but I still finished it.|a bit|absolutely|way|小小的抱怨用 a bit。
It's ___ too noisy in there. We couldn't hear each other.|way|very|pretty|口語的「實在太……」是 way too。
The food was ___ good, but not great.|pretty|absolutely|way too|「還不錯」用 pretty good。
The soup wasn't hot ___.|at all|a bit|way|「一點也不」是 not ... at all。`},
sh:`How was the new steakhouse?|那家新的牛排館怎麼樣？
The steak was absolutely delicious. So tender and juicy.|牛排好吃極了，又軟嫩又多汁。
Nice! What about the service?|不錯耶！那服務呢？
Pretty good, but a bit slow. And the drinks are overpriced.|還不錯，但是有點慢。而且飲料貴得不合理。
So, is it worth it?|所以，值得去嗎？
I'd give it four out of five. I'd definitely go back.|我會給它四分，滿分五分。我一定會再去。`,
sp:`評論一家你最近去過的餐廳：餐點、服務、氣氛、價位，最後給一個分數。|I went to a new Italian place last week. The pasta was absolutely delicious, and the atmosphere was cozy. The service was a bit slow, though. It's good value for money. I'd give it four out of five.
說一家你覺得名過其實的店，並說明你失望的原因。|I think that famous bubble tea shop is overrated. We waited forty minutes, and the tea was pretty bland. It was also way too sweet. It didn't live up to the hype.`},

{id:115, goal:"能規劃一趟自由行：查資料、安排路線和預算、決定先後順序，並說清楚到了之後、出發之前要做什麼。",
w:`guidebook|n.|旅遊指南|I bought a guidebook for Japan.|我買了一本日本的旅遊指南。
travel pass|n.|交通周遊券|A three-day travel pass saves a lot of money.|三日周遊券可以省很多錢。
SIM card|n.|SIM 卡；手機網卡|I'll buy a SIM card at the airport.|我會在機場買網卡。
research|n./v.|研究；查資料|I did a lot of research before the trip.|出發前我查了很多資料。
map out|phr.|仔細規劃|Let's map out our route.|我們來規劃一下路線吧。
on a budget|phr.|預算有限|We're traveling on a budget.|我們這趟旅行預算有限。
solo|adj./adv.|單獨的；獨自|I'm planning a solo trip.|我在計畫一趟單獨的旅行。
wander|v.|閒逛；漫步|I love to wander around old towns.|我喜歡在老城區閒逛。
off the beaten path|phr.|遠離熱門路線的；少有人去的|I like places that are off the beaten path.|我喜歡人少的私房景點。
detour|n.|繞路；順道去|We took a detour to see the lake.|我們繞路去看那座湖。
stopover|n.|中途停留|We have a six-hour stopover in Tokyo.|我們在東京中途停留六個小時。
time zone|n.|時區|Japan is in a different time zone.|日本在不同的時區。`,
ph:`Let's play it by ear.|我們到時候再看情況決定。|We don't need a plan for Sunday. Let's play it by ear.
What's the best way to get around?|在當地怎麼移動最方便？|We're staying for a week. What's the best way to get around?
I'll look it up.|我來查一下。|I'm not sure when it opens. I'll look it up.
Let's not rush.|我們不要趕行程。|We have five days. Let's not rush.`,
g:{t:"未來的先後：when / before / after / as soon as + 現在式", p:"When / As soon as / Once + 主詞 + 現在式, 主詞 + will + 原形動詞｜主詞 + will + 原形動詞 + before / after / until + 主詞 + 現在式", e:"講未來的先後順序，when、before、after、as soon as、once、until 後面雖然是未來的事，動詞還是用現在式：I'll call you when I arrive.，不是 when I will arrive。will 只放在主要句。這和第 89 課的 if 句是同一個規則。",
x:`[When we arrive], [we'll buy] a SIM card.|我們到了之後會買網卡。
[I'll book] the hotel [after I check] the reviews.|我看完評論之後會訂飯店。
[As soon as we land], [I'll text] you.|我們一降落，我就傳訊息給你。`,
q:`I'll call you when I ___ at the hotel.|arrive|will arrive|arrived|when 後面用現在式表示未來。
Let's buy the travel pass before we ___ the airport.|leave|will leave|leaving|before 後面用現在式。
As soon as the museum opens, we ___ in line.|will get|got|getting|主要句用 will。
We won't leave until everyone ___ ready.|is|will be|was|until 後面用現在式。
Once we ___ the route, I'll book the tickets.|map out|will map out|mapped out|once 後面用現在式。`},
sh:`So, where do we start with this trip?|那麼，這趟旅行我們從哪裡開始規劃？
Let's map out the route first. I've done some research.|我們先規劃路線吧，我查了一些資料。
Great. Should we book everything in advance?|太好了。我們要全部事先訂好嗎？
Just the hotels. We'll buy a travel pass when we arrive.|訂飯店就好。交通周遊券等我們到了再買。
Sounds good. What about the last two days?|聽起來不錯。那最後兩天呢？
Let's play it by ear. I'd like to wander around a little.|到時候再看情況吧，我想隨意逛逛。`,
sp:`你要規劃一趟五天的自由行。說你會先做什麼、到了之後做什麼。|First, I'll do some research and map out the route. I'll book the hotels before I buy the plane tickets. When I arrive, I'll buy a SIM card and a travel pass. After that, I'll just wander around.
朋友喜歡把行程排得很滿，你喜歡慢慢玩。說出你的旅行方式和原因。|I don't like to rush when I travel. I usually plan two things a day and play the rest by ear. I love places that are off the beaten path. Sometimes the best part of a trip is a detour.`},

{id:116, goal:"能比較不同文化的禮儀和習慣、提醒別人該注意的事，並用「做某件事是……的」說明什麼得體、什麼失禮。",
w:`etiquette|n.|禮儀|Table etiquette is different in every country.|每個國家的餐桌禮儀都不一樣。
manners|n.|禮貌；規矩|It's bad manners to talk with your mouth full.|嘴裡有食物還講話很沒禮貌。
offend|v.|冒犯|I didn't mean to offend you.|我不是故意要冒犯你。
gesture|n.|手勢|That gesture is rude in some countries.|那個手勢在某些國家很沒禮貌。
taboo|n.|禁忌|Talking about money is a taboo there.|在那裡談錢是禁忌。
stereotype|n.|刻板印象|That's just a stereotype.|那只是刻板印象。
greet|v.|打招呼；問候|How do people greet each other in Japan?|日本人怎麼互相打招呼？
personal space|n.|個人空間|People here need more personal space.|這裡的人需要比較多的個人空間。
eye contact|n.|眼神接觸|Make eye contact when you speak.|說話的時候要有眼神接觸。
shake hands|phr.|握手|In business, people usually shake hands.|在商務場合，大家通常會握手。
behavior|n.|行為|That kind of behavior is not acceptable.|那種行為是不能接受的。
open-minded|adj.|心胸開放的|Try to be open-minded when you travel.|旅行的時候試著保持開放的心胸。`,
ph:`When in Rome, do as the Romans do.|入境隨俗。|Just eat with your hands. When in Rome, do as the Romans do.
Is it OK to...?|可以……嗎？|Is it OK to take photos here?
That's not how we do it here.|我們這裡不是這樣做的。|Sorry, that's not how we do it here.
No offense.|無意冒犯。|No offense, but I don't like this dish.`,
g:{t:"做某件事是……的：It's + 形容詞 + to + 原形動詞", p:"It's + 形容詞 + to + 原形動詞（It's rude to point.）｜It's + 形容詞 + for + 人 + to + 原形動詞｜It's considered + 形容詞 + to + 原形動詞（被認為……）", e:"評論一個行為，用 It's 開頭最自然：It's polite to bring a gift.。要說是對誰而言，加 for 加人：It's normal for people to eat late here.。講文化習慣時常用 It's considered（被認為）：It's considered rude to be late.。這和第 112 課的動詞-ing 當主詞意思相同：Being late is rude.",
x:`[It's rude to] point at people.|用手指著人很沒禮貌。
[It's common for] people [to] bow in Japan.|在日本，鞠躬是很普遍的事。
[It's considered polite to] bring a small gift.|帶個小禮物被認為是有禮貌的。`,
q:`It's polite ___ your shoes before you enter.|to take off|taking off|take off|It's + 形容詞 + to + 原形動詞。
It's normal ___ people to tip in the States.|for|to|of|對誰而言，用 for + 人。
It's ___ rude to arrive late.|considered|consider|considering|被認為：It's considered + 形容詞。
It's important ___ eye contact in an interview.|to make|make|made|It's + 形容詞 + to + 原形動詞。
Is it OK ___ with my hands here?|to eat|eat|eating|Is it OK to + 原形動詞。`},
sh:`I'm going to Japan for work. Any tips?|我要去日本出差，有什麼建議嗎？
Sure. It's polite to bring a small gift.|有啊。帶個小禮物是有禮貌的。
Good to know. Should I shake hands?|很有幫助。我應該握手嗎？
People usually bow, but it's OK to shake hands in business.|大家通常是鞠躬，不過在商務場合握手也可以。
And at dinner? I don't want to offend anyone.|那吃飯的時候呢？我不想冒犯到任何人。
It's considered rude to pour your own drink. Pour for others first.|幫自己倒飲料被認為沒禮貌，要先幫別人倒。`,
sp:`外國朋友第一次來台灣。告訴他三件在台灣要注意的禮儀。|Welcome to Taiwan! Here are a few tips. It's polite to take off your shoes at someone's home. It's common to share dishes at dinner. And it's considered rude to write a name in red.
說一個你遇過或聽過的文化差異，以及你的感想。|When I visited the States, I was surprised that people tip everywhere. It's normal for them, but it's not common in Taiwan. I tried to be open-minded. When in Rome, do as the Romans do.`},

{id:117, goal:"能評論一部電影或影集：類型、劇情、演技和最喜歡的一幕，並向朋友推薦或勸退。",
w:`genre|n.|類型|What's your favorite movie genre?|你最喜歡哪一種類型的電影？
sequel|n.|續集|The sequel is even better than the first one.|續集比第一集還好看。
director|n.|導演|The director won an award for this film.|這位導演以這部片得了獎。
cast|n.|演員陣容|The movie has an amazing cast.|這部電影的演員陣容很強。
acting|n.|演技|The acting was excellent.|演技非常出色。
soundtrack|n.|電影配樂；原聲帶|I listen to the soundtrack every day.|我每天都聽這張原聲帶。
special effects|n.|特效|The special effects look so real.|特效看起來好逼真。
scene|n.|場景；一幕|My favorite scene is the ending.|我最喜歡的一幕是結局。
predictable|adj.|老套的；猜得到的|The plot was a little predictable.|劇情有點老套。
masterpiece|n.|傑作|This film is a masterpiece.|這部片是一部傑作。
binge-watch|v.|一口氣追完|I binge-watched the whole series last weekend.|我上個週末一口氣把整部影集追完。
documentary|n.|紀錄片|I watched a documentary about the ocean.|我看了一部關於海洋的紀錄片。`,
ph:`I was on the edge of my seat.|我緊張到坐不住。|The last twenty minutes were so exciting. I was on the edge of my seat.
It's not my cup of tea.|這不是我喜歡的類型。|Horror movies? It's not my cup of tea.
Two thumbs up.|大力推薦。|Great story, great acting. Two thumbs up.
Save your money.|別浪費錢了。|The reviews are terrible. Save your money.`,
g:{t:"更多的關係子句：where / when / whose", p:"地方 + where + 主詞 + 動詞（the scene where they meet）｜時間 + when + 主詞 + 動詞（the moment when he finds out）｜人 + whose + 名詞 + 動詞（an actor whose movies I love）", e:"第 72 和 95 課學了 who、that、which。再加三個：說明地方用 where，說明時間用 when，說明「誰的」用 whose。講電影時很常用：the scene where they say goodbye（他們道別的那一幕）、the part when the music starts（音樂響起的那一段）、a director whose films always make me cry（作品總是讓我哭的導演）。",
x:`I love the scene [where they meet] again.|我很喜歡他們再次相遇的那一幕。
Do you remember the part [when the lights go out]?|你記得燈熄掉的那一段嗎？
She's an actor [whose movies] always surprise me.|她是一位作品總是讓我驚喜的演員。`,
q:`That's the beach ___ they filmed the last scene.|where|which|whose|說明地方，後面是完整的句子，用 where。
He's the director ___ films always win awards.|whose|who|where|「誰的」用 whose，後面接名詞。
I'll never forget the moment ___ she opened the letter.|when|where|whose|說明時間用 when。
It's a story about a girl ___ dream is to be a pilot.|whose|who|which|「她的夢想」：whose + 名詞。
This is the town ___ the series takes place.|where|when|who|說明地方用 where。`},
sh:`Have you seen the new space movie yet?|你看過那部新的太空電影了嗎？
Yes! The special effects are amazing, and the cast is great.|看了！特效很驚人，演員陣容也很棒。
What's your favorite scene?|你最喜歡哪一幕？
The scene where they land on the moon. I was on the edge of my seat.|他們登陸月球的那一幕，我緊張到坐不住。
Was the ending predictable?|結局會很老套嗎？
Not at all. Two thumbs up. You should see it this weekend.|一點也不。大力推薦，你這個週末應該去看。`,
sp:`推薦一部你喜歡的電影或影集：類型、劇情、最喜歡的一幕、為什麼值得看。|I recommend a documentary about the ocean. The soundtrack is beautiful, and every scene looks like a painting. My favorite part is the scene where the whales sing. It's a masterpiece.
說一部讓你失望的電影，並說明原因。|I watched the sequel last week, and I was disappointed. The plot was predictable, and the acting wasn't great. It's not my cup of tea. Save your money.`},

{id:118, goal:"能描述住家環境和鄰居、有禮貌地向鄰居或管理員反映問題，並說明別人哪些習慣讓你困擾。",
w:`next door|adv.|在隔壁|A young couple lives next door.|隔壁住著一對年輕夫妻。
upstairs|adv.|在樓上|The people upstairs are really noisy.|樓上的人真的很吵。
downstairs|adv.|在樓下|There's a bakery downstairs.|樓下有一家麵包店。
hallway|n.|走廊|Someone left a bike in the hallway.|有人把腳踏車放在走廊。
security guard|n.|警衛；保全|The security guard signs for our packages.|警衛會幫我們簽收包裹。
renovation|n.|裝修；整修|The renovation will take two months.|裝修要兩個月。
loud|adj.|大聲的；吵鬧的|The music is too loud.|音樂太大聲了。
bark|v.|吠叫|Their dog barks all night.|他們的狗整晚都在叫。
parking space|n.|停車位|Someone took my parking space.|有人占了我的停車位。
resident|n.|住戶；居民|Residents can use the gym for free.|住戶可以免費使用健身房。
disturb|v.|打擾；妨礙|Sorry to disturb you.|抱歉打擾你。
considerate|adj.|會替人著想的|Our neighbors are very considerate.|我們的鄰居很會替人著想。`,
ph:`Could you keep it down?|可以小聲一點嗎？|It's past midnight. Could you keep it down?
I hate to bring this up, but...|我實在不想提這件事，但是……|I hate to bring this up, but your dog barks all night.
Thanks for understanding.|謝謝你的體諒。|I'll move my car right away. Thanks for understanding.
It's driving me crazy.|這快把我逼瘋了。|The drilling starts at seven every morning. It's driving me crazy.`,
g:{t:"抱怨別人的習慣：be always + 動詞-ing", p:"主詞 + be always / constantly + 動詞-ing（老是……）｜一般的習慣用現在簡單式：He always parks here.｜keep + 動詞-ing（一直、不停地）", e:"always 配現在簡單式只是在說習慣：He always parks here.。換成現在進行式，就多了「我很受不了」的語氣：He's always parking in my space!。這是英文裡表達不耐煩很自然的方式，constantly 也可以這樣用。這種說法語氣很強，當面跟鄰居說的時候要改用客氣的說法。",
x:`[They're always making] noise at night.|他們晚上老是製造噪音。
He [is always parking] in my space.|他老是把車停在我的車位。
Their dog [keeps barking] all night.|他們的狗整晚叫個不停。`,
q:`My neighbors are always ___ loud music.|playing|play|played|抱怨的說法：be always + 動詞-ing。
She ___ always leaving her trash in the hallway.|is|does|has|be always + 動詞-ing，主詞 she 用 is。
The kids upstairs keep ___ on the floor.|jumping|jump|to jump|keep 後面接動詞-ing。
He ___ takes out the trash on Mondays. That's his routine.|always|is always|keeps|只是說習慣，用 always + 現在簡單式。
They're ___ slamming the door. It drives me crazy.|constantly|constant|more|修飾動詞用副詞 constantly。`},
sh:`Hi. Sorry to disturb you. I live downstairs.|你好，抱歉打擾你。我住在樓下。
Oh, hi. Is something wrong?|喔，你好。有什麼問題嗎？
I hate to bring this up, but the music is a little loud at night.|我實在不想提這件事，但是晚上的音樂有點大聲。
I'm so sorry. I didn't realize you could hear it.|真的很抱歉，我不知道你聽得到。
It's OK. Could you keep it down after eleven?|沒關係。十一點以後可以小聲一點嗎？
Of course. Thanks for letting me know.|當然。謝謝你告訴我。`,
sp:`跟朋友抱怨你的鄰居。說兩件他們老是做、讓你很困擾的事。|My neighbors are driving me crazy. The people upstairs are always moving furniture at night. And the man next door is always parking in my space. I haven't slept well for weeks.
你要請樓上的鄰居晚上小聲一點。有禮貌地說明情況。|Hi, sorry to disturb you. I live downstairs. I hate to bring this up, but I can hear footsteps late at night. Could you keep it down after eleven? Thanks for understanding.`},

{id:119, goal:"能描述城市裡的問題：塞車、房價、治安和施工，說明原因和影響，並提出自己的解決想法。",
w:`traffic jam|n.|塞車|I was stuck in a traffic jam for an hour.|我塞車塞了一個小時。
housing|n.|住房；房屋|Housing is really expensive here.|這裡的房子真的很貴。
crime|n.|犯罪|There's very little crime in this area.|這一區的犯罪很少。
construction|n.|施工；建設|The road is under construction.|這條路正在施工。
pedestrian|n.|行人|Drivers should watch out for pedestrians.|開車的人應該注意行人。
sidewalk|n.|人行道|Scooters are parked all over the sidewalk.|人行道上停滿了機車。
bike lane|n.|自行車道|The city needs more bike lanes.|這個城市需要更多自行車道。
crosswalk|n.|行人穿越道；斑馬線|Always use the crosswalk.|一定要走斑馬線。
speed limit|n.|速限|The speed limit here is fifty.|這裡的速限是五十。
fine|n.|罰款|I got a fine for parking here.|我因為停在這裡被罰款。
intersection|n.|十字路口|Turn left at the next intersection.|在下一個十字路口左轉。
subway|n.|地鐵；捷運|The subway is the fastest way to get around.|搭地鐵是最快的移動方式。`,
ph:`Traffic is bumper to bumper.|車子一輛接一輛，塞得動彈不得。|It's five thirty, and traffic is bumper to bumper.
Something has to be done.|一定得想辦法解決。|There were three accidents this month. Something has to be done.
It's getting worse and worse.|情況越來越糟。|Have you seen the rent prices? It's getting worse and worse.
It's a real headache.|這真的很讓人頭痛。|Parking downtown? It's a real headache.`,
g:{t:"越……越……：the + 比較級, the + 比較級", p:"The + 比較級 + 主詞 + 動詞, the + 比較級 + 主詞 + 動詞｜The more + 名詞 ..., the more / the less ...｜簡短說法：The sooner, the better.", e:"兩件事一起變化，用兩個 the 加比較級：The more cars there are, the worse the traffic gets.（車越多，交通越糟）。兩邊都要有 the，都要用比較級。口語裡常省略成短短一句：The sooner, the better.（越快越好）、The more, the merrier.（人越多越熱鬧）。",
x:`[The more] cars there are, [the worse] the traffic gets.|車越多，交通越糟。
[The closer] you live to downtown, [the higher] the rent.|住得離市中心越近，房租越高。
[The sooner], [the better].|越快越好。`,
q:`The more people move here, the ___ housing gets.|more expensive|most expensive|expensive|兩邊都用比較級：the more expensive。
___ you leave, the less traffic you'll see.|The earlier|Earlier|The early|句子開頭也要有 the 加比較級。
The more bike lanes we build, the ___ accidents there will be.|fewer|few|fewest|accidents 可數，比較級用 fewer。
The longer I wait, the ___ I get.|angrier|angry|angriest|the + 比較級：angrier。
A: When do you need it? B: The sooner, the ___.|better|best|good|固定說法：The sooner, the better.`},
sh:`Sorry I'm late. Traffic is bumper to bumper.|抱歉我遲到了，路上塞得動彈不得。
Again? It's getting worse and worse.|又塞？情況越來越糟了。
I know. The more people move here, the worse it gets.|就是啊。搬來的人越多，就塞得越嚴重。
Why don't you take the subway?|你為什麼不搭地鐵？
There's no station near my place. And the road is under construction.|我家附近沒有車站，而且那條路還在施工。
The city needs more bike lanes. Something has to be done.|這個城市需要更多自行車道，一定得想辦法解決。`,
sp:`說一個你住的城市最大的問題：是什麼、原因、對你的影響。|The biggest problem in my city is housing. The closer you live to downtown, the higher the rent. Young people can't afford to buy a home. I spend a third of my income on rent.
如果你是市長，你會怎麼改善交通？說兩個做法和理由。|If I were the mayor, I'd build more bike lanes and make the sidewalks wider. The safer the streets are, the more people will walk. I'd also raise the fines for speeding. Something has to be done.`},

{id:120, goal:"檢核 111–119 課：金錢、教育、醫療、美食評論、自由行、文化差異、影評、鄰居和城市問題，把意見和理由說得完整又有條理。",
w:`in addition|phr.|此外|In addition, the rent is too high.|此外，房租也太高了。
therefore|adv.|因此|It was raining. Therefore, we stayed home.|那天下雨，因此我們待在家。
despite|prep.|儘管|Despite the rain, we had a great time.|儘管下雨，我們還是玩得很開心。
even though|conj.|即使；雖然|Even though it's expensive, I love living here.|雖然很貴，我還是很喜歡住在這裡。
meanwhile|adv.|同時；在這期間|I'll cook dinner. Meanwhile, you can set the table.|我來煮晚餐，同時你可以擺餐具。
in contrast|phr.|相較之下|The city is busy. In contrast, my hometown is quiet.|城市很繁忙。相較之下，我的家鄉很安靜。
to some extent|phr.|在某種程度上|I agree with you to some extent.|在某種程度上我同意你。
obviously|adv.|顯然|Obviously, we need a better plan.|顯然，我們需要更好的計畫。
apparently|adv.|據說；看來|Apparently, the store is closing next month.|聽說那家店下個月要關了。
basically|adv.|基本上|Basically, we have two choices.|基本上，我們有兩個選擇。
in conclusion|phr.|總結來說；最後|In conclusion, I think it's worth the money.|總結來說，我覺得這個錢花得值得。
generally speaking|phr.|一般而言|Generally speaking, people here are friendly.|一般而言，這裡的人很友善。`,
ph:`On top of that,...|除此之外，……|The room was small. On top of that, it was noisy.
Having said that,...|話雖如此，……|It's expensive. Having said that, the quality is great.
Let me give you an example.|我舉個例子。|It's hard to explain. Let me give you an example.
The bottom line is...|重點是……|The bottom line is we need more time.`,
g:{t:"雖然、儘管：although / even though / despite", p:"although / even though + 句子（主詞 + 動詞）｜despite / in spite of + 名詞、動詞-ing｜英文裡 although 和 but 不能同時用", e:"although 和 even though 後面接句子，even though 語氣更強：Even though it rained, we went out.。despite 和 in spite of 後面只能接名詞或動詞-ing：Despite the rain, we went out.。中文習慣說「雖然……但是……」，英文只能選一個：用了 although 就不要再加 but。",
x:`[Although] it's small, the apartment is comfortable.|雖然很小，這間公寓很舒適。
[Even though] I was tired, I finished the report.|即使很累，我還是把報告寫完了。
[Despite] the high price, it sold out quickly.|儘管價格很高，它還是很快就賣完了。`,
q:`___ the traffic, we arrived on time.|Despite|Although|Even though|後面是名詞 the traffic，用 despite。
___ it was expensive, the food was bland.|Although|Despite|In spite of|後面是句子，用 although。
Even though he studied hard, ___ failed the test.|he|but he|so he|用了 even though 就不能再加 but。
In spite ___ the noise, I slept well.|of|to|from|固定說法：in spite of。
Despite ___ tired, she went to the gym.|being|she was|was|despite 後面接名詞或動詞-ing。`},
sh:`So, do you like living in the city?|所以，你喜歡住在城市嗎？
To some extent. Even though it's expensive, everything is convenient.|在某種程度上喜歡。雖然很貴，但是什麼都很方便。
What about the noise and the traffic?|那噪音和交通呢？
Obviously, they're a problem. Having said that, I'm used to it.|顯然那些是問題。話雖如此，我已經習慣了。
So you wouldn't move to the countryside?|所以你不會搬到鄉下？
Basically, no. The bottom line is my job is here.|基本上不會。重點是我的工作在這裡。`,
sp:`有條理地說出你對住在大城市的看法：一個優點、一個缺點、你的結論。|Generally speaking, I like living in a big city. There are more jobs. In addition, public transportation is convenient. Having said that, housing is very expensive. In conclusion, I'd stay, even though it costs a lot.
回顧中級階段：你學到了什麼、還有什麼需要加強、接下來的目標。|Basically, I can discuss work, money, and culture now. Despite my busy schedule, I've practiced almost every day. Obviously, I still need more vocabulary. Therefore, my next goal is to read the news in English.`,
test:[111,112,113,114,115,116,117,118,119]},
];
