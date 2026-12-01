// Stages 1-20 (Pre-A1). Pipe-separated rows. w: en|pos|zh|example|example_zh  ph: en|zh|example  sh: en|zh  sp: prompt|model
// pho.words: word (brackets mark the target letters)|zh ; g.x: en|zh ; g.q: stem|answer|wrong1|wrong2|explain
module.exports = [
{id:1, goal:"聽懂並唸出短母音 a，會用 Hi / Hello 打招呼。",
pho:{t:"短母音 a：/æ/ 像「欸」嘴巴張大", e:"a 在短單字中間（子音＋a＋子音）通常唸 /æ/。嘴角往兩邊拉、下巴往下，發出介於「欸」和「啊」之間的聲音。", words:`c[a]t|貓
h[a]t|帽子
m[a]p|地圖
b[a]g|袋子
f[a]n|電風扇
d[a]d|爸爸`, read:"Dad has a black cat and a bag."},
w:`hi|int.|嗨|Hi, Sam!|嗨，Sam！
hello|int.|你好|Hello, I'm Ann.|你好，我是 Ann。
cat|n.|貓|I have a cat.|我有一隻貓。
hat|n.|帽子|This is my hat.|這是我的帽子。
bag|n.|袋子；包包|My bag is red.|我的包包是紅色的。
map|n.|地圖|Look at the map.|看地圖。
dad|n.|爸爸|This is my dad.|這是我爸爸。
and|conj.|和|a cat and a hat|一隻貓和一頂帽子`,
ph:`Hi there!|嗨！（親切打招呼）|Hi there! How's it going?
Good morning.|早安。|Good morning, Dad.
Bye!|再見！|Bye! See you!`,
g:{t:"a / an：一個", p:"a + 子音開頭｜an + 母音開頭（a e i o u）", e:"英文說「一個」時，名詞前要加 a 或 an。後面單字的「發音」是母音開頭就用 an，例如 an apple、an egg；其他用 a，例如 a cat、a bag。",
x:`This is [a] cat.|這是一隻貓。
I have [an] apple.|我有一顆蘋果。
It's [a] map.|這是一張地圖。`,
q:`I have ___ bag.|a|an|-|bag 是子音 b 開頭，用 a。
This is ___ apple.|an|a|-|apple 是母音開頭，用 an。
It's ___ hat.|a|an|-|hat 是子音 h 開頭，用 a。
She has ___ egg.|an|a|-|egg 是母音開頭，用 an。`},
sh:`Hi! I'm Ann.|嗨！我是 Ann。
Hello, Dad!|哈囉，爸爸！
This is my cat.|這是我的貓。
I have a red bag.|我有一個紅色的包包。
Look at the map.|看地圖。
Good morning!|早安！`,
sp:`用英文打招呼並說出你的名字。|Hi! I'm Willy. Nice to meet you.
介紹你身邊的一樣東西（用 This is a...）。|This is a bag. This is my bag.`},

{id:2, goal:"唸出短母音 e，會說 How are you? 並回答。",
pho:{t:"短母音 e：/ɛ/ 像「ㄝ」", e:"e 在短單字中間唸 /ɛ/，嘴巴微開、比 a 的 /æ/ 小一點，像注音「ㄝ」。注意 bed 和 bad 的差別。", words:`b[e]d|床
p[e]n|筆
r[e]d|紅色
t[e]n|十
l[e]g|腿
h[e]n|母雞`, read:"Ten red pens are on the bed."},
w:`good|adj.|好的|I'm good.|我很好。
fine|adj.|不錯的|I'm fine, thanks.|我很好，謝謝。
thanks|int.|謝謝|Thanks a lot!|非常謝謝！
pen|n.|筆|I need a pen.|我需要一支筆。
red|adj.|紅色的|I like red.|我喜歡紅色。
ten|num.|十|I have ten pens.|我有十支筆。
bed|n.|床|Go to bed.|去睡覺。
yes|adv.|是；對|Yes, I am.|是的，我是。`,
ph:`How are you?|你好嗎？|Hi, Ben. How are you?
I'm good, thanks.|我很好，謝謝。|I'm good, thanks. And you?
Not bad.|還不錯。|How are you? Not bad.`,
g:{t:"I am / You are：我是、你是", p:"I + am｜You + are", e:"be 動詞的意思是「是」。主詞是 I（我）用 am，是 you（你）用 are。口說常縮寫成 I'm、you're。",
x:`[I'm] good.|我很好。
[You are] my friend.|你是我的朋友。
[I am] Ben.|我是 Ben。`,
q:`I ___ fine.|am|are|is|I 用 am。
You ___ nice.|are|am|is|you 用 are。
___ good, thanks. (I am 縮寫)|I'm|Im|I'am|I am 縮寫為 I'm。
How ___ you?|are|am|is|How are you? 固定用 are。`},
sh:`How are you?|你好嗎？
I'm good, thanks.|我很好，謝謝。
And you?|那你呢？
I'm fine.|我很好。
I have ten red pens.|我有十支紅筆。
Good night!|晚安！`,
sp:`朋友問你 How are you?，回答並反問他。|I'm good, thanks. How are you?
說出你有幾樣東西（用 I have...）。|I have ten pens and a red bag.`},

{id:3, goal:"唸出短母音 i，會問和回答名字。",
pho:{t:"短母音 i：/ɪ/ 短而放鬆的「一」", e:"i 在短單字中間唸 /ɪ/，比中文的「一」更短、嘴巴更放鬆。sit 和 seat 的差別就在這裡。", words:`s[i]t|坐
p[i]g|豬
b[i]g|大的
f[i]sh|魚
s[i]x|六
k[i]d|小孩`, read:"Six big pigs sit in a pit."},
w:`name|n.|名字|My name is Kim.|我的名字是 Kim。
what|pron.|什麼|What is it?|那是什麼？
my|det.|我的|My name is Tim.|我的名字是 Tim。
your|det.|你的|What's your name?|你叫什麼名字？
big|adj.|大的|It's a big pig.|那是一隻大豬。
six|num.|六|I am six.|我六歲。
sit|v.|坐|Sit down, please.|請坐。
fish|n.|魚|I like fish.|我喜歡魚。`,
ph:`What's your name?|你叫什麼名字？|Hi! What's your name?
My name is...|我的名字是…|My name is Tim.
Nice to meet you.|很高興認識你。|I'm Kim. Nice to meet you.`,
g:{t:"my / your：我的、你的", p:"my + 名詞｜your + 名詞", e:"my 表示「我的」，your 表示「你的」，後面直接接名詞，不需要再加 a 或 the。",
x:`[My] name is Tim.|我的名字是 Tim。
What's [your] name?|你叫什麼名字？
This is [my] fish.|這是我的魚。`,
q:`What's ___ name? (問對方)|your|my|you|問對方用 your。
___ name is Kim. (我的)|My|I|Me|「我的」是 My。
This is ___ bag. (我的)|my|I|me|「我的」是 my。
Is this ___ pen? (你的)|your|you|yours|後接名詞用 your。`},
sh:`What's your name?|你叫什麼名字？
My name is Tim.|我的名字是 Tim。
Nice to meet you.|很高興認識你。
Nice to meet you, too.|我也很高興認識你。
Please sit down.|請坐。
It's a big fish!|好大一條魚！`,
sp:`問對方的名字，再介紹你自己。|What's your name? My name is Willy. Nice to meet you.
朋友說 Nice to meet you，回應他。|Nice to meet you, too!`},

{id:4, goal:"唸出短母音 o，會數 1 到 10、說年齡。",
pho:{t:"短母音 o：/ɑ/ 張大嘴的「啊」", e:"o 在短單字中間，美式發音唸 /ɑ/，嘴巴張大像「啊」。例如 hot、dog、box。", words:`h[o]t|熱的
d[o]g|狗
b[o]x|盒子
t[o]p|頂端
m[o]m|媽媽
st[o]p|停止`, read:"Mom has a hot dog in a box."},
w:`one|num.|一|I have one dog.|我有一隻狗。
two|num.|二|two boxes|兩個盒子
three|num.|三|three cats|三隻貓
four|num.|四|four pens|四支筆
five|num.|五|five fish|五條魚
old|adj.|…歲的；老的|I am ten years old.|我十歲。
dog|n.|狗|My dog is big.|我的狗很大。
mom|n.|媽媽|I love my mom.|我愛我媽媽。`,
ph:`How old are you?|你幾歲？|How old are you? I'm thirty.
Here you go.|給你。|Here you go. One box.
Count to ten.|數到十。|Let's count to ten!`,
g:{t:"複數名詞：加 -s / -es", p:"一個：a dog｜兩個以上：dogs｜s, x, sh, ch 結尾加 -es", e:"兩個以上的東西要用複數，大部分名詞加 -s（dogs、pens）；字尾是 s、x、sh、ch 的加 -es（boxes、fishes 常用 fish）。",
x:`one dog, two [dogs]|一隻狗，兩隻狗
three [boxes]|三個盒子
I have five [pens].|我有五支筆。`,
q:`I have two ___.|cats|cat|cates|複數加 -s。
four ___|boxes|boxs|box|x 結尾加 -es。
one ___|dog|dogs|doges|一個用單數。
six ___|bags|bag|bages|複數加 -s。`},
sh:`One, two, three, four, five.|一、二、三、四、五。
How old are you?|你幾歲？
I'm thirty years old.|我三十歲。
I have two dogs.|我有兩隻狗。
It's hot today.|今天很熱。
Stop!|停！`,
sp:`用英文從一數到十，再說你幾歲。|One, two, three, four, five, six, seven, eight, nine, ten. I'm thirty years old.
說你家有幾個人或幾隻寵物。|I have one dog and two cats.`},

{id:5, goal:"唸出短母音 u，會說顏色並描述東西。",
pho:{t:"短母音 u：/ʌ/ 短促的「ㄜ」", e:"u 在短單字中間唸 /ʌ/，嘴巴半開、短短地發「ㄜ」。例如 cup、bus、sun。", words:`c[u]p|杯子
b[u]s|公車
s[u]n|太陽
r[u]n|跑
f[u]n|好玩
d[u]ck|鴨子`, read:"The duck runs in the sun. It's fun!"},
w:`color|n.|顏色|What color is it?|它是什麼顏色？
blue|adj.|藍色的|The sky is blue.|天空是藍色的。
green|adj.|綠色的|a green cup|一個綠色的杯子
yellow|adj.|黃色的|The sun is yellow.|太陽是黃色的。
black|adj.|黑色的|a black bus|一台黑色的公車
white|adj.|白色的|a white duck|一隻白色的鴨子
cup|n.|杯子|a cup of tea|一杯茶
bus|n.|公車|I take the bus.|我搭公車。`,
ph:`What color is it?|它是什麼顏色？|What color is your bag?
I like blue.|我喜歡藍色。|What's your favorite color? I like blue.
It's fun!|很好玩！|Let's run! It's fun!`,
g:{t:"形容詞放在名詞前面", p:"a + 形容詞 + 名詞｜It is + 形容詞", e:"形容詞（顏色、大小）描述名詞，放在名詞前面：a red cup、a big bus。也可以放在 be 動詞後面：The cup is red.",
x:`It's a [blue] cup.|它是一個藍色的杯子。
The bus is [yellow].|公車是黃色的。
I have a [big] [black] dog.|我有一隻大黑狗。`,
q:`正確的說法是？|a red cup|a cup red|red a cup|形容詞放名詞前。
The sun ___ yellow.|is|are|am|單數主詞用 is。
正確的說法是？|It's a big bus.|It's a bus big.|It big bus.|形容詞在名詞前。
What ___ is it? It's green.|color|name|old|問顏色用 What color。`},
sh:`What color is it?|它是什麼顏色？
It's blue.|它是藍色的。
I like green.|我喜歡綠色。
The bus is yellow.|公車是黃色的。
I have a white cup.|我有一個白色的杯子。
Run! It's fun!|跑！很好玩！`,
sp:`說出你最喜歡的顏色和一樣那個顏色的東西。|I like blue. My bag is blue.
描述你身邊的兩樣東西（顏色＋名詞）。|I have a black phone and a white cup.`},

{id:6, goal:"分辨 b 和 p 的發音，會介紹家人。",
pho:{t:"子音 b / p：嘴唇爆開的聲音", e:"b 和 p 都是雙唇閉起再爆開。p 是無聲（送很多氣，手放嘴前會感覺到風），b 是有聲（喉嚨會震動）。比較 pig 和 big、pen 和 Ben。", words:`[b]ig / [p]ig|大的／豬
[b]en / [p]en|Ben（人名）／筆
[b]aby|嬰兒
[p]apa|爸爸（口語）
[b]rother|兄弟
[p]arents|父母`, read:"Ben's baby brother has a big pink pig."},
w:`family|n.|家人|I love my family.|我愛我的家人。
brother|n.|兄弟|I have a brother.|我有一個兄弟。
sister|n.|姊妹|My sister is nice.|我姊姊人很好。
parents|n.|父母|My parents are kind.|我父母很親切。
baby|n.|嬰兒|The baby is cute.|那個嬰兒好可愛。
grandma|n.|奶奶；外婆|My grandma cooks.|我奶奶會煮飯。
grandpa|n.|爺爺；外公|My grandpa is old.|我爺爺年紀大了。
he / she|pron.|他／她|She is my sister.|她是我姊姊。`,
ph:`This is my...|這是我的…|This is my brother, Ben.
He's / She's...|他是／她是…|She's my mom.
I love you.|我愛你。|I love you, Mom.`,
g:{t:"he is / she is：他是、她是", p:"He / She / It + is｜We / They + are", e:"說第三個人時，男生用 he，女生用 she，東西用 it，後面的 be 動詞都是 is。兩個人以上（we、they）用 are。",
x:`[He is] my brother.|他是我的兄弟。
[She's] my mom.|她是我的媽媽。
[They are] my parents.|他們是我的父母。`,
q:`This is Ben. ___ is my brother.|He|She|It|男生用 He。
This is Amy. ___ my sister.|She's|He's|It's|女生用 She's。
They ___ my parents.|are|is|am|they 用 are。
My grandma ___ kind.|is|are|am|單數第三人稱用 is。`},
sh:`This is my family.|這是我的家人。
This is my dad. He's tall.|這是我爸爸。他很高。
This is my mom. She's kind.|這是我媽媽。她很親切。
I have a baby sister.|我有一個小妹妹。
They are my parents.|他們是我的父母。
I love my family.|我愛我的家人。`,
sp:`介紹你的家人有誰。|This is my family. This is my mom, and this is my dad. I have one sister.
用 He is / She is 介紹一位家人。|This is my sister. She is kind. She is a teacher.`},

{id:7, goal:"分辨 d 和 t 的發音，會說教室和桌上的物品。",
pho:{t:"子音 d / t：舌尖頂上牙齦", e:"d 和 t 都是舌尖頂住上排牙齒後面的牙齦再彈開。t 無聲送氣，d 有聲。比較 ten 和 den、tie 和 die。", words:`[d]esk|書桌
[t]able|桌子
[d]oor|門
[t]en|十
bed / be[t]|床／打賭
re[d]|紅色`, read:"The red desk is next to the table and the door."},
w:`desk|n.|書桌|My desk is big.|我的書桌很大。
table|n.|桌子|The cup is on the table.|杯子在桌上。
book|n.|書|This is my book.|這是我的書。
door|n.|門|Open the door.|開門。
window|n.|窗戶|Close the window.|關窗戶。
chair|n.|椅子|Sit on the chair.|坐在椅子上。
phone|n.|手機；電話|Where's my phone?|我的手機在哪？
on|prep.|在…上面|The book is on the desk.|書在書桌上。`,
ph:`Open the door, please.|請開門。|It's hot. Open the door, please.
Where is it?|它在哪裡？|My phone! Where is it?
Here it is!|在這裡！|Here it is! It's on the desk.`,
g:{t:"this / that：這個、那個", p:"This is...（近）｜That is...（遠）｜Is this...?", e:"指近的東西用 this，遠的東西用 that。問句把 is 放前面：Is this your book? 回答 Yes, it is. / No, it isn't.",
x:`[This] is my desk.|這是我的書桌。
[That] is a window.|那是一扇窗戶。
[Is this] your phone? Yes, it is.|這是你的手機嗎？是的。`,
q:`___ is my book. (在手上)|This|That|It's|近的用 This。
___ is the door. (在遠處)|That|This|These|遠的用 That。
___ this your pen?|Is|Are|Am|問句：Is this...?
Is this your chair? No, it ___.|isn't|is|aren't|否定簡答 No, it isn't。`},
sh:`This is my desk.|這是我的書桌。
That is the door.|那是門。
Is this your phone?|這是你的手機嗎？
Yes, it is.|是的。
The book is on the table.|書在桌子上。
Here it is!|在這裡！`,
sp:`介紹你房間裡的三樣東西（用 This is / That is）。|This is my desk. That is my bed. This is my phone.
問別人某樣東西是不是他的。|Is this your book? Is that your bag?`},

{id:8, goal:"分辨 f 和 v，會說喜歡和不喜歡的食物。",
pho:{t:"子音 f / v：上齒輕咬下唇", e:"f 和 v 都是上排牙齒輕碰下唇，讓氣從縫中出來。f 無聲，v 有聲（喉嚨震動）。注意不要把 v 唸成 b，very 不是 berry。", words:`[f]ood|食物
[f]ruit|水果
[v]egetables|蔬菜
[v]ery|非常
[f]ive|五
lo[v]e|愛`, read:"I love five fruits very much."},
w:`food|n.|食物|I like Taiwanese food.|我喜歡台灣食物。
rice|n.|米飯|I eat rice every day.|我每天吃飯。
noodles|n.|麵|Beef noodles are good.|牛肉麵很好吃。
fruit|n.|水果|I eat fruit.|我吃水果。
vegetables|n.|蔬菜|Eat your vegetables.|把你的蔬菜吃掉。
milk|n.|牛奶|I drink milk.|我喝牛奶。
like|v.|喜歡|I like noodles.|我喜歡麵。
very|adv.|非常|It's very good.|非常好吃。`,
ph:`I love it!|我好愛！|Beef noodles? I love them!
I don't like...|我不喜歡…|I don't like milk.
Yummy!|好吃！|This cake is yummy!`,
g:{t:"I like / I don't like", p:"I like + 名詞｜I don't like + 名詞｜Do you like...?", e:"說喜歡用 I like，不喜歡用 I don't like（don't = do not）。問別人喜不喜歡：Do you like...? 回答 Yes, I do. / No, I don't.",
x:`I [like] rice.|我喜歡米飯。
I [don't like] milk.|我不喜歡牛奶。
[Do] you [like] fruit? Yes, I do.|你喜歡水果嗎？喜歡。`,
q:`I ___ like vegetables.|don't|not|no|否定用 don't。
___ you like noodles?|Do|Are|Is|問句用 Do。
Do you like rice? Yes, I ___.|do|like|am|簡答 Yes, I do。
I ___ fruit very much.|love|loves|loving|I 後面用原形 love。`},
sh:`I like noodles.|我喜歡麵。
I don't like milk.|我不喜歡牛奶。
Do you like fruit?|你喜歡水果嗎？
Yes, I do.|喜歡。
It's very good!|非常好吃！
I love Taiwanese food.|我愛台灣食物。`,
sp:`說兩樣你喜歡和一樣你不喜歡的食物。|I like rice and fruit. I don't like milk.
問朋友喜不喜歡某種食物。|Do you like beef noodles? Do you like vegetables?`},

{id:9, goal:"分辨 s 和 z，會說動物和 can（會）。",
pho:{t:"子音 s / z：像蛇和蜜蜂的聲音", e:"s 是無聲的「嘶」，z 是有聲的「滋」（像蜜蜂嗡嗡）。注意單字結尾的 s 有時唸 /z/，例如 dogs、zoos。", words:`[s]un|太陽
[s]nake|蛇
[z]oo|動物園
[z]ebra|斑馬
do[g]s → /z/|狗（複數）
bu[s] → /s/|公車`, read:"Six zebras and seven snakes are at the zoo."},
w:`animal|n.|動物|I love animals.|我愛動物。
zoo|n.|動物園|Let's go to the zoo.|我們去動物園吧。
bird|n.|鳥|The bird can fly.|鳥會飛。
snake|n.|蛇|I don't like snakes.|我不喜歡蛇。
monkey|n.|猴子|The monkey is funny.|猴子好好笑。
can|aux.|會；能|I can swim.|我會游泳。
swim|v.|游泳|Fish can swim.|魚會游泳。
fly|v.|飛|Birds can fly.|鳥會飛。`,
ph:`Look at that!|你看那個！|Look at that monkey!
So cute!|好可愛！|The baby panda! So cute!
Let's go!|走吧！|Let's go to the zoo!`,
g:{t:"can / can't：會、不會", p:"主詞 + can / can't + 動詞原形｜Can you...?", e:"can 表示「會、能夠」，後面接動詞原形，所有主詞都一樣（He can swim，不是 He cans swims）。不會用 can't。",
x:`Birds [can] fly.|鳥會飛。
I [can't] swim.|我不會游泳。
[Can] you [swim]? Yes, I can.|你會游泳嗎？會。`,
q:`A fish ___ swim.|can|cans|can to|can 不加 s。
I ___ fly.|can't|don't can|not can|不會用 can't。
Can you ___?|swim|swims|swimming|can 後接原形。
Can a dog fly? No, it ___.|can't|can|isn't|簡答 No, it can't。`},
sh:`Look at the monkey!|看那隻猴子！
Birds can fly.|鳥會飛。
I can swim.|我會游泳。
I can't fly.|我不會飛。
Can you swim?|你會游泳嗎？
Let's go to the zoo!|我們去動物園吧！`,
sp:`說出你會和不會的兩件事。|I can swim. I can't play the piano.
說你喜歡的動物，以及牠會做什麼。|I like birds. Birds can fly.`},

{id:10, test:[1,2,3,4,5,6,7,8,9], goal:"綜合 1–9 階段：完整自我介紹。",
pho:{t:"複習：五個短母音 a e i o u", e:"短母音是拼讀的基礎：a /æ/、e /ɛ/、i /ɪ/、o /ɑ/、u /ʌ/。把下面五個字唸清楚，你就掌握了短母音。", words:`b[a]t|球棒
b[e]t|打賭
b[i]t|一點點
b[o]x|盒子
b[u]s|公車
p[e]t|寵物`, read:"Pat the cat sat on a big red box on the bus."},
w:`I|pron.|我|I am Willy.|我是 Willy。
from|prep.|來自|I'm from Taiwan.|我來自台灣。
live|v.|住|I live in Taipei.|我住在台北。
Taiwan|n.|台灣|Taiwan is beautiful.|台灣很美。
friend|n.|朋友|You are my friend.|你是我的朋友。
pet|n.|寵物|Do you have a pet?|你有養寵物嗎？
favorite|adj.|最喜歡的|My favorite color is blue.|我最喜歡的顏色是藍色。
about|prep.|關於|Tell me about you.|跟我說說你自己。`,
ph:`I'm from Taiwan.|我來自台灣。|Hi! I'm Willy. I'm from Taiwan.
Where are you from?|你來自哪裡？|Nice to meet you. Where are you from?
Tell me about yourself.|說說你自己。|So, tell me about yourself.`,
g:{t:"Where are you from? 你來自哪裡", p:"Where are you from?｜I'm from + 地方｜Where do you live?｜I live in + 城市", e:"問來自哪裡：Where are you from? 回答 I'm from Taiwan. 問住哪裡：Where do you live? 回答 I live in Taipei.",
x:`[Where are you from]?|你來自哪裡？
[I'm from] Taiwan.|我來自台灣。
[I live in] Taichung.|我住在台中。`,
q:`Where are you ___?|from|in|to|固定說法 Where are you from?
I'm ___ Japan.|from|in|at|來自用 from。
I live ___ Taipei.|in|from|on|住在城市用 in。
___ do you live?|Where|What|Who|問地點用 Where。`},
sh:`Hi! My name is Willy.|嗨！我的名字是 Willy。
I'm from Taiwan.|我來自台灣。
I live in Taipei.|我住在台北。
I have a dog and a cat.|我有一隻狗和一隻貓。
My favorite color is blue.|我最喜歡的顏色是藍色。
Nice to meet you!|很高興認識你！`,
sp:`做一段完整的自我介紹（名字、來自哪裡、住哪、喜歡什麼）。|Hi! My name is Willy. I'm from Taiwan, and I live in Taipei. I like noodles and my favorite color is blue.
問新朋友三個問題。|What's your name? Where are you from? Do you have a pet?`},

{id:11, goal:"唸出 sh 音，會說身體部位。",
pho:{t:"子音組合 sh：/ʃ/「噓」", e:"s 和 h 放在一起唸 /ʃ/，嘴唇嘟起、像叫人安靜的「噓」。注意和 s 的差別：see / she、sip / ship。", words:`[sh]e|她
[sh]oe|鞋子
[sh]ip|船
fi[sh]|魚
wa[sh]|洗
[sh]oulder|肩膀`, read:"She washes her shoes on the ship."},
w:`head|n.|頭|My head hurts.|我頭痛。
eye|n.|眼睛|She has blue eyes.|她有藍眼睛。
ear|n.|耳朵|I have two ears.|我有兩隻耳朵。
nose|n.|鼻子|Touch your nose.|摸你的鼻子。
mouth|n.|嘴巴|Open your mouth.|張開嘴巴。
hand|n.|手|Wash your hands.|洗手。
shoulder|n.|肩膀|My shoulders are tired.|我的肩膀好累。
hurt|v.|痛|My leg hurts.|我的腿好痛。`,
ph:`Wash your hands.|洗手。|Before dinner, wash your hands.
Are you OK?|你還好嗎？|You look sick. Are you OK?
My ... hurts.|我的…好痛。|My head hurts.`,
g:{t:"祈使句：叫別人做動作", p:"動詞原形開頭：Touch / Open / Wash｜不要：Don't + 動詞", e:"要別人做某個動作時，直接用動詞開頭，不需要主詞：Open your mouth. 要別人不要做時，用 Don't 開頭：Don't touch it.",
x:`[Touch] your nose.|摸你的鼻子。
[Wash] your hands.|洗你的手。
[Don't] touch your eyes.|不要摸眼睛。`,
q:`___ your mouth.|Open|Opens|Opening|祈使句用原形。
___ touch it!|Don't|Not|No|否定祈使句用 Don't。
___ your hands, please.|Wash|Washes|You wash|原形開頭。
My head ___.|hurts|hurt|hurting|my head 是單數，用 hurts。`},
sh:`Touch your head.|摸你的頭。
Wash your hands.|洗手。
Are you OK?|你還好嗎？
My shoulder hurts.|我的肩膀好痛。
She has big eyes.|她有大眼睛。
Don't touch your eyes.|不要摸眼睛。`,
sp:`告訴別人三個動作（例如摸頭、張嘴）。|Touch your head. Open your mouth. Wash your hands.
說你哪裡痛。|My shoulder hurts, and my head hurts too.`},

{id:12, goal:"唸出 ch 音，會說一週七天和今天星期幾。",
pho:{t:"子音組合 ch：/tʃ/「七」的感覺", e:"c 和 h 放在一起通常唸 /tʃ/，像短促的「七」或「去」，嘴唇微嘟。比較 ship / chip、shoe / chew。", words:`[ch]air|椅子
[ch]eese|起司
lun[ch]|午餐
tea[ch]er|老師
wat[ch]|手錶；看
[ch]icken|雞肉`, read:"The teacher eats chicken and cheese for lunch."},
w:`Monday|n.|星期一|I work on Monday.|我星期一上班。
Tuesday|n.|星期二|See you on Tuesday.|星期二見。
Wednesday|n.|星期三|Today is Wednesday.|今天星期三。
Thursday|n.|星期四|Thursday is busy.|星期四很忙。
Friday|n.|星期五|I love Friday!|我愛星期五！
Saturday|n.|星期六|I sleep late on Saturday.|我星期六睡晚。
Sunday|n.|星期日|Sunday is family day.|星期天是家庭日。
today|adv.|今天|What day is it today?|今天星期幾？`,
ph:`What day is it today?|今天星期幾？|What day is it today? It's Friday.
See you on Monday!|星期一見！|Have a nice weekend. See you on Monday!
Thank God it's Friday!|感謝老天，星期五了！|Thank God it's Friday!`,
g:{t:"on + 星期：在星期幾", p:"on Monday｜on Fridays（每個星期五）｜It's + 星期", e:"說在星期幾做某事，前面加 on：on Monday。星期加 s（on Fridays）表示每週的那一天。星期的第一個字母要大寫。",
x:`I play basketball [on] Saturday.|我星期六打籃球。
[It's] Wednesday today.|今天星期三。
I go to the gym [on Mondays].|我每週一去健身房。`,
q:`See you ___ Friday.|on|in|at|星期前用 on。
What day is it today? ___ Sunday.|It's|Is|It|It's + 星期。
I work ___ Mondays.|on|in|at|on + 星期。
正確的寫法是？|Tuesday|tuesday|TUESDAY|星期第一個字母大寫。`},
sh:`What day is it today?|今天星期幾？
It's Friday!|今天星期五！
I work on Monday.|我星期一上班。
See you on Sunday.|星期天見。
I have lunch with my teacher.|我和老師一起吃午餐。
Thank God it's Friday!|感謝老天，星期五了！`,
sp:`說今天星期幾，以及你今天要做什麼。|Today is Friday. I have lunch with my friend.
說出你星期六和星期天通常做什麼。|On Saturday I sleep late. On Sunday I see my family.`},

{id:13, goal:"唸出 th 音，會用 this / that / these / those。",
pho:{t:"子音組合 th：舌頭放在上下牙齒之間", e:"th 有兩種：無聲 /θ/（think, three）和有聲 /ð/（this, that, the）。舌尖輕放在上下牙齒之間吹氣，不要唸成 s 或 z。", words:`[th]ink|想
[th]ree|三
[th]ank|謝謝
[th]is|這個
[th]at|那個
mo[th]er|媽媽`, read:"I think these three things are for my mother."},
w:`this|pron.|這個|This is good.|這個很好。
that|pron.|那個|What's that?|那是什麼？
these|pron.|這些|These are my shoes.|這些是我的鞋。
those|pron.|那些|Those are birds.|那些是鳥。
thing|n.|東西|What's this thing?|這是什麼東西？
think|v.|想；認為|I think so.|我想是的。
three|num.|三|three things|三樣東西
mother|n.|母親|My mother is a nurse.|我媽媽是護理師。`,
ph:`I think so.|我想是的。|Is it Monday? I think so.
Thank you so much!|真的很謝謝你！|A gift for me? Thank you so much!
What's that?|那是什麼？|Look! What's that?`,
g:{t:"this / these / that / those", p:"近：this（一個）these（多個）｜遠：that（一個）those（多個）", e:"近的東西：一個用 this is，多個用 these are。遠的東西：一個用 that is，多個用 those are。",
x:`[These are] my shoes.|這些是我的鞋子。
[Those are] my friends.|那些是我的朋友。
[This is] my mother.|這是我媽媽。`,
q:`___ are my pens. (近，多個)|These|This|Those|近的多個用 These。
___ is a bird. (遠，一個)|That|Those|These|遠的一個用 That。
Those ___ my shoes.|are|is|am|those 用 are。
___ are cats over there.|Those|These|That|遠的多個用 Those。`},
sh:`What's that?|那是什麼？
These are my shoes.|這些是我的鞋子。
Those are my friends.|那些是我的朋友。
I think so.|我想是的。
Thank you so much!|真的很謝謝你！
This is my mother.|這是我的母親。`,
sp:`指著身邊的東西說 this / these 各一句。|This is my phone. These are my books.
有人送你禮物，向他道謝。|Thank you so much! I love it!`},

{id:14, goal:"唸出 wh 和 ph，會用 who / what / where 問問題。",
pho:{t:"wh 與 ph：wh 唸 /w/、ph 唸 /f/", e:"wh 開頭的問句字通常唸 /w/（what, where, when）；who 例外唸 /h/。ph 唸 /f/，例如 phone、photo。", words:`[wh]at|什麼
[wh]ere|哪裡
[wh]en|什麼時候
[wh]o（唸 /h/）|誰
[ph]one|電話
[ph]oto|照片`, read:"Who took this photo? Where is my phone?"},
w:`who|pron.|誰|Who is she?|她是誰？
where|adv.|哪裡|Where is my phone?|我的手機在哪？
when|adv.|什麼時候|When is lunch?|什麼時候吃午餐？
why|adv.|為什麼|Why are you sad?|你為什麼難過？
how|adv.|如何；怎樣|How are you?|你好嗎？
photo|n.|照片|Take a photo.|拍張照片。
here|adv.|這裡|Come here.|過來這裡。
there|adv.|那裡|It's over there.|在那邊。`,
ph:`Over there.|在那邊。|Where is the bus? Over there.
Who's that?|那是誰？|Who's that girl?
Say cheese!|笑一個（拍照時）！|OK, everyone, say cheese!`,
g:{t:"Wh- 問句", p:"Who（誰）What（什麼）Where（哪裡）When（何時）Why（為什麼）How（如何）＋ be 動詞 ＋ 主詞?", e:"問問題時，把疑問詞放句首，後面接 is / are 和主詞：Where is my phone? Who are they?",
x:`[Who is] that man?|那個男人是誰？
[Where is] the bus stop?|公車站在哪裡？
[When is] your birthday?|你的生日是什麼時候？`,
q:`___ is my bag? It's on the chair.|Where|Who|When|問地點用 Where。
___ is she? She's my sister.|Who|What|Where|問人用 Who。
___ is your birthday? In May.|When|Where|Who|問時間用 When。
___ are you? I'm fine.|How|Who|What|How are you? 問狀況。`},
sh:`Who's that?|那是誰？
Where is my phone?|我的手機在哪裡？
It's over there.|在那邊。
When is your birthday?|你的生日是什麼時候？
Why are you happy?|你為什麼那麼開心？
Say cheese!|笑一個！`,
sp:`用三個不同的 Wh- 問題問朋友。|Who is your best friend? Where do you live? When is your birthday?
你找不到手機，問家人它在哪裡。|Where is my phone? Is it over there?`},

{id:15, goal:"熟練 CVC 拼讀，會說常見的動作。",
pho:{t:"CVC 拼讀：子音＋母音＋子音", e:"大部分三個字母的單字都是「子音＋短母音＋子音」。先唸每個字母的音，再快速連起來：r-u-n → run。學會這招，看到新字也能唸出來。", words:`r-u-n → [run]|跑
j-u-mp → [jump]|跳
s-i-t → [sit]|坐
h-o-p → [hop]|單腳跳
g-e-t → [get]|拿到
p-u-t → [put]|放`, read:"Get up, run, jump, hop, and then sit down."},
w:`run|v.|跑|I run every morning.|我每天早上跑步。
jump|v.|跳|Kids love to jump.|小孩愛跳。
walk|v.|走路|I walk to work.|我走路上班。
eat|v.|吃|Let's eat!|我們吃飯吧！
drink|v.|喝|Drink some water.|喝點水。
sleep|v.|睡覺|I sleep at eleven.|我十一點睡。
read|v.|閱讀|I read books.|我讀書。
play|v.|玩|Let's play a game.|我們來玩遊戲。`,
ph:`Let's...|我們來…吧|Let's play a game!
Come on!|快點！加油！|Come on! Let's go!
Good job!|做得好！|You can jump so high. Good job!`,
g:{t:"現在進行式入門：I'm running", p:"主詞 + am / is / are + 動詞-ing", e:"說「現在正在做」用 be 動詞 + 動詞-ing：I'm eating. 字尾是 e 的去 e（make → making），短母音加子音結尾要重複子音（run → running）。",
x:`I'm [eating] lunch.|我正在吃午餐。
She's [running].|她正在跑步。
They're [playing] a game.|他們正在玩遊戲。`,
q:`I'm ___ now.|eating|eat|eats|進行式用 -ing。
He is ___. (run)|running|runing|runs|run 要重複 n。
They ___ playing.|are|is|am|they 用 are。
She's ___ a book.|reading|read|reads|進行式用 -ing。`},
sh:`Let's play a game!|我們來玩遊戲吧！
I'm eating lunch.|我正在吃午餐。
She's running.|她正在跑步。
Come on! Jump!|快！跳！
Good job!|做得好！
I walk to work every day.|我每天走路上班。`,
sp:`說出你現在正在做什麼。|I'm learning English. I'm drinking coffee.
邀請朋友一起做一件事（用 Let's）。|Let's play a game! Let's go for a walk!`},

{id:16, goal:"唸出 -ck / -ll / -ss 字尾，會介紹自己的家。",
pho:{t:"字尾 -ck、-ll、-ss：短母音後面的雙寫", e:"短母音後面常出現雙寫字尾：-ck 唸 /k/（back, clock）、-ll 唸 /l/（ball, wall）、-ss 唸 /s/（glass, dress）。看到雙寫，前面的母音通常是短母音。", words:`clo[ck]|時鐘
ba[ck]|後面
wa[ll]|牆
be[ll]|鈴
gla[ss]|玻璃杯
dre[ss]|洋裝`, read:"The clock is on the wall, and the glass is on the desk."},
w:`home|n.|家|Welcome to my home.|歡迎來我家。
house|n.|房子|My house is small.|我的房子很小。
room|n.|房間|This is my room.|這是我的房間。
kitchen|n.|廚房|Mom is in the kitchen.|媽媽在廚房。
bathroom|n.|浴室|Where's the bathroom?|浴室在哪？
living room|n.|客廳|We watch TV in the living room.|我們在客廳看電視。
clock|n.|時鐘|The clock is on the wall.|時鐘在牆上。
in|prep.|在…裡面|The cat is in the box.|貓在盒子裡。`,
ph:`Welcome to my home!|歡迎來我家！|Come in! Welcome to my home!
Make yourself at home.|當自己家，別客氣。|Sit down. Make yourself at home.
Where's the bathroom?|洗手間在哪裡？|Excuse me, where's the bathroom?`,
g:{t:"in / on / under：位置介系詞", p:"in（在裡面）｜on（在上面）｜under（在下面）", e:"描述東西的位置：in the box（在盒子裡）、on the table（在桌上）、under the bed（在床底下）。",
x:`The cat is [in] the box.|貓在盒子裡。
The cup is [on] the table.|杯子在桌上。
My shoes are [under] the bed.|我的鞋在床底下。`,
q:`The clock is ___ the wall.|on|in|under|掛在牆上用 on。
Mom is ___ the kitchen.|in|on|under|在房間裡用 in。
The dog is ___ the table. (下面)|under|on|in|在下面用 under。
The book is ___ the desk. (上面)|on|in|under|在上面用 on。`},
sh:`Welcome to my home!|歡迎來我家！
This is my living room.|這是我的客廳。
Mom is in the kitchen.|媽媽在廚房。
Where's the bathroom?|洗手間在哪？
My cat is under the bed.|我的貓在床底下。
Make yourself at home.|當自己家，別客氣。`,
sp:`帶朋友參觀你家，介紹兩個房間。|Welcome to my home! This is the living room, and that is the kitchen.
說出你房間裡三樣東西的位置。|My phone is on the desk. My bag is under the chair. My clothes are in the closet.`},

{id:17, goal:"唸出 bl / cl / fl 等 L 混合音，會聊天氣。",
pho:{t:"L 混合音：bl、cl、fl、pl、sl", e:"兩個子音連在一起時，兩個音都要唸出來，中間不要加母音：blue 不是「布魯」，是 bl-ue 一口氣。", words:`[bl]ue|藍色
[cl]oud|雲
[fl]ower|花
[pl]ay|玩
[sl]eep|睡
[cl]ean|乾淨`, read:"Blue sky, white clouds, and flowers. Let's play!"},
w:`weather|n.|天氣|How's the weather?|天氣如何？
sunny|adj.|晴朗的|It's sunny today.|今天是晴天。
cloudy|adj.|多雲的|It's cloudy.|天氣多雲。
rainy|adj.|下雨的|It's a rainy day.|今天是雨天。
windy|adj.|有風的|It's windy outside.|外面風很大。
hot|adj.|熱的|It's so hot!|好熱！
cold|adj.|冷的|It's cold in winter.|冬天很冷。
umbrella|n.|雨傘|Take an umbrella.|帶把傘。`,
ph:`How's the weather?|天氣怎麼樣？|How's the weather in Taipei?
It's raining.|正在下雨。|Take an umbrella. It's raining.
What a nice day!|天氣真好！|Sunny and warm. What a nice day!`,
g:{t:"It's + 天氣", p:"It's sunny / cloudy / rainy｜It's raining（正在下雨）", e:"英文說天氣時，主詞用 it：It's sunny. 正在下雨可以說 It's raining 或 It's rainy。問天氣：How's the weather?",
x:`[It's] sunny today.|今天是晴天。
[It's raining].|正在下雨。
[How's the weather] in Tokyo?|東京天氣如何？`,
q:`___ cold today.|It's|Is|It|天氣用 It's。
How's the ___?|weather|sunny|rain|問天氣 How's the weather?
It's ___. Take an umbrella.|raining|sunny|hot|帶傘因為在下雨。
It's ___. Let's go to the beach!|sunny|rainy|cold|去海邊因為晴天。`},
sh:`How's the weather today?|今天天氣怎麼樣？
It's sunny and hot.|晴天而且很熱。
It's raining. Take an umbrella.|在下雨。帶把傘。
It's cloudy and windy.|多雲又有風。
What a nice day!|天氣真好！
It's cold in winter.|冬天很冷。`,
sp:`描述今天你那裡的天氣。|It's sunny today, but it's very hot.
說你最喜歡什麼天氣、為什麼。|I like cloudy days. It's not too hot.`},

{id:18, goal:"唸出 br / cr / tr 等 R 混合音，會說交通工具。",
pho:{t:"R 混合音：br、cr、dr、gr、tr", e:"子音後面接 r 時，舌頭往後捲、不碰上顎。tr 和 dr 常聽起來像「ㄔ」「ㄓ」：train、drive。", words:`[tr]ain|火車
[dr]ive|開車
[br]idge|橋
[cr]oss|穿越
[gr]een|綠色
[tr]uck|卡車`, read:"Drive the green truck across the bridge to the train."},
w:`car|n.|汽車|I go by car.|我開車去。
train|n.|火車|Take the train.|搭火車。
MRT|n.|捷運|I take the MRT.|我搭捷運。
taxi|n.|計程車|Let's get a taxi.|我們叫計程車吧。
bike|n.|腳踏車|I ride a bike.|我騎腳踏車。
drive|v.|開車|Can you drive?|你會開車嗎？
take|v.|搭乘|I take the bus to work.|我搭公車上班。
by|prep.|搭乘（交通工具）|I go to work by MRT.|我搭捷運上班。`,
ph:`How do you get to work?|你怎麼去上班？|How do you get to work? By MRT.
I'm on my way.|我在路上了。|Don't worry, I'm on my way.
Let's get a taxi.|我們叫計程車吧。|It's late. Let's get a taxi.`,
g:{t:"by + 交通工具／take the + 交通工具", p:"I go by bus / car / MRT｜I take the bus / train｜走路：on foot", e:"說用什麼方式去：by + 交通工具（不加 the），或 take the + 交通工具。走路是 on foot 或 I walk。",
x:`I go to work [by] MRT.|我搭捷運上班。
I [take the] bus to school.|我搭公車上學。
I go [on foot].|我走路去。`,
q:`I go to work ___ car.|by|on|in|搭交通工具用 by。
I ___ the train every day.|take|by|ride|take the train。
I go to school ___ foot.|on|by|in|走路是 on foot。
How do you ___ to work?|get|go by|take|How do you get to...?`},
sh:`How do you get to work?|你怎麼去上班？
I take the MRT.|我搭捷運。
I go by bike.|我騎腳踏車去。
I'm on my way.|我在路上了。
Let's get a taxi.|我們叫計程車吧。
Can you drive?|你會開車嗎？`,
sp:`說你每天怎麼去上班或上學。|I go to work by MRT. It takes thirty minutes.
朋友在等你，傳一句話告訴他你在路上。|Sorry! I'm on my way. I'm on the bus.`},

{id:19, goal:"唸出 st / sp / sn 等 S 混合音，會聊運動。",
pho:{t:"S 混合音：st、sp、sn、sw、sk", e:"s 後面接子音時，s 要輕輕帶出、不要加「ㄙ」母音：sport 不是「斯波特」，而是 sp-ort 一口氣。", words:`[sp]ort|運動
[st]op|停
[sw]im|游泳
[sk]ate|溜冰
[sn]ow|雪
be[st]|最好的`, read:"Swim, skate, and play sports. Don't stop!"},
w:`sport|n.|運動|What's your favorite sport?|你最喜歡什麼運動？
basketball|n.|籃球|I play basketball.|我打籃球。
baseball|n.|棒球|Baseball is big in Taiwan.|棒球在台灣很熱門。
soccer|n.|足球|Do you play soccer?|你踢足球嗎？
tennis|n.|網球|I play tennis on Sundays.|我星期天打網球。
team|n.|隊伍|Our team won!|我們隊贏了！
win|v.|贏|We can win!|我們會贏的！
watch|v.|看（比賽）|I watch games on TV.|我在電視上看比賽。`,
ph:`Let's go!|加油！走吧！|Let's go, team!
Nice shot!|好球！|Wow, nice shot!
Who's winning?|誰贏了？誰領先？|Who's winning the game?`,
g:{t:"play + 球類運動／go + 運動-ing", p:"play basketball / tennis｜go swimming / hiking", e:"球類運動用 play：play basketball。用 -ing 的活動用 go：go swimming、go running。",
x:`I [play] basketball.|我打籃球。
Let's [go swimming].|我們去游泳吧。
She [plays] tennis on Sundays.|她星期天打網球。`,
q:`I ___ soccer with my friends.|play|go|do|球類用 play。
Let's go ___ this weekend.|swimming|swim|to swim|go + -ing。
He ___ baseball.|plays|play|playing|he 用 plays。
Do you ___ tennis?|play|go|playing|球類用 play。`},
sh:`What's your favorite sport?|你最喜歡什麼運動？
I play basketball.|我打籃球。
Let's go swimming!|我們去游泳吧！
Who's winning?|誰贏了？
Nice shot!|好球！
Our team won!|我們隊贏了！`,
sp:`說你喜歡什麼運動、多久做一次。|I like basketball. I play basketball on Saturdays.
約朋友週末一起去運動。|Let's go swimming this Sunday! Are you free?`},

{id:20, test:[11,12,13,14,15,16,17,18,19], goal:"綜合 11–19 階段：描述你的一天。",
pho:{t:"複習：子音組合與混合音", e:"複習 sh、ch、th、wh、ph 以及 L、R、S 混合音。唸慢一點，每個音都要清楚。", words:`[sh]ip / [ch]ip|船／洋芋片
[th]ink / [s]ink|想／水槽
[bl]ack / [cl]ock|黑色／時鐘
[tr]ain / [dr]ain|火車／排水管
[st]op / [sp]ot|停／斑點
[ph]one|電話`, read:"I think the black train will stop at three."},
w:`morning|n.|早上|I get up in the morning.|我早上起床。
afternoon|n.|下午|I work in the afternoon.|我下午工作。
evening|n.|晚上|I relax in the evening.|我晚上放鬆。
get up|phr.|起床|I get up at seven.|我七點起床。
go to bed|phr.|上床睡覺|I go to bed at eleven.|我十一點睡覺。
work|v.|工作|I work in an office.|我在辦公室工作。
every day|phr.|每天|I study English every day.|我每天學英文。
then|adv.|然後|I eat breakfast, then I go to work.|我吃早餐，然後去上班。`,
ph:`What time is it?|現在幾點？|Excuse me, what time is it?
It's seven o'clock.|七點整。|What time is it? It's seven o'clock.
I'm busy.|我很忙。|Sorry, I'm busy today.`,
g:{t:"at + 時間／in the + 時段", p:"at seven｜at 7:30｜in the morning / afternoon / evening｜at night", e:"確切的時間點用 at：at seven。一段時間用 in the：in the morning。晚上可以說 in the evening 或 at night。",
x:`I get up [at] seven.|我七點起床。
I work [in the] afternoon.|我下午工作。
I go to bed [at] night.|我晚上睡覺。`,
q:`I get up ___ six thirty.|at|in|on|時間點用 at。
I study ___ the evening.|in|at|on|in the evening。
I sleep ___ night.|at|in|on|at night 是固定說法。
Lunch is ___ noon.|at|in|on|at noon。`},
sh:`I get up at seven.|我七點起床。
I eat breakfast, then I go to work.|我吃早餐，然後去上班。
I work in the afternoon.|我下午工作。
I relax in the evening.|我晚上放鬆。
I go to bed at eleven.|我十一點睡覺。
I study English every day.|我每天學英文。`,
sp:`用至少五句描述你的一天。|I get up at seven. I eat breakfast, then I go to work by MRT. I work in the afternoon. In the evening I study English. I go to bed at eleven.
問朋友他的作息（兩個問題）。|What time do you get up? What do you do in the evening?`},
];
