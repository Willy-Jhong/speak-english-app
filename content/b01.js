// Lessons 1-20 (Pre-A1): beginner vocabulary by topic. Pipe-separated rows.
// w: en|pos|zh|example|example_zh  ph: en|zh|example  g.x: en|zh  g.q: stem|answer|wrong1|wrong2|explain  sh: en|zh  sp: prompt|model
module.exports = [
 {
  "id": 1,
  "goal": "學會 12 個打招呼和自我介紹的單字，能說出 Hi, I'm... Nice to meet you.",
  "w": "hello|int.|你好|Hello, I'm Ann.|你好，我是 Ann。\nhi|int.|嗨|Hi, Tom!|嗨，Tom！\nname|n.|名字|My name is Willy.|我的名字是 Willy。\nnice|adj.|好的；很高興的|Nice to meet you.|很高興認識你。\nmeet|v.|認識；見面|Nice to meet you, too.|我也很高興認識你。\nfriend|n.|朋友|This is my friend, Ben.|這是我的朋友 Ben。\nfrom|prep.|來自|I'm from Taiwan.|我來自台灣。\nlive|v.|住|I live in Taipei.|我住在台北。\nteacher|n.|老師|She is a teacher.|她是老師。\nstudent|n.|學生|I'm a student.|我是學生。\nmorning|n.|早上|Good morning!|早安！\ngoodbye|int.|再見|Goodbye! See you.|再見！回頭見。",
  "ph": "Nice to meet you.|很高興認識你。|Hi, I'm Willy. Nice to meet you.\nGood morning.|早安。|Good morning, everyone!\nSee you later.|待會見。|Bye! See you later.\nThis is...|這位是……（介紹別人）|This is my friend, Amy.",
  "g": {
   "t": "a / an：一個",
   "p": "a + 子音開頭｜an + 母音開頭（a e i o u）",
   "e": "英文說「一個」時，名詞前要加 a 或 an。後面單字的「發音」是母音開頭就用 an，例如 an apple、an egg；其他用 a，例如 a cat、a bag。",
   "x": "This is [a] cat.|這是一隻貓。\nI have [an] apple.|我有一顆蘋果。\nIt's [a] map.|這是一張地圖。",
   "q": "I have ___ bag.|a|an|-|bag 是子音 b 開頭，用 a。\nThis is ___ apple.|an|a|-|apple 是母音開頭，用 an。\nIt's ___ hat.|a|an|-|hat 是子音 h 開頭，用 a。\nShe has ___ egg.|an|a|-|egg 是母音開頭，用 an。"
  },
  "sh": "Hi! I'm Willy.|嗨！我是 Willy。\nNice to meet you.|很高興認識你。\nI'm from Taiwan.|我來自台灣。\nI live in Taipei.|我住在台北。\nThis is my friend, Ben.|這是我的朋友 Ben。\nGoodbye! See you later.|再見！待會見。",
  "sp": "用英文跟新朋友打招呼，說出名字、來自哪裡。|Hi! I'm Willy. I'm from Taiwan. Nice to meet you.\n介紹你的一位朋友。|This is my friend, Ben. He is a student."
 },
 {
  "id": 2,
  "goal": "學會問「你好嗎」和回答的單字，能說出自己的感受。",
  "w": "fine|adj.|很好的|I'm fine, thank you.|我很好，謝謝。\ngood|adj.|好的|I'm good. How about you?|我很好，你呢？\ngreat|adj.|很棒的|I feel great today.|我今天感覺很棒。\ntired|adj.|累的|I'm tired after work.|我下班後很累。\nhappy|adj.|開心的|I'm happy to see you.|很開心見到你。\nsad|adj.|難過的|Why are you sad?|你為什麼難過？\nbusy|adj.|忙的|I'm busy today.|我今天很忙。\nhungry|adj.|餓的|I'm hungry. Let's eat.|我餓了，我們去吃東西吧。\nthank|v.|謝謝|Thank you very much.|非常謝謝你。\ntoday|adv.|今天|How are you today?|你今天好嗎？\nvery|adv.|非常|I'm very well.|我非常好。\nwell|adv.|好地；健康的|I'm not very well.|我不太舒服。",
  "ph": "How are you?|你好嗎？|Hi, Tom! How are you?\nI'm fine, thanks.|我很好，謝謝。|I'm fine, thanks. And you?\nHow about you?|那你呢？|I'm good. How about you?\nNot bad.|還不錯。|Not bad, thanks.",
  "g": {
   "t": "I am / You are：我是、你是",
   "p": "I + am｜You + are",
   "e": "be 動詞的意思是「是」。主詞是 I（我）用 am，是 you（你）用 are。口說常縮寫成 I'm、you're。",
   "x": "[I'm] good.|我很好。\n[You are] my friend.|你是我的朋友。\n[I am] Ben.|我是 Ben。",
   "q": "I ___ fine.|am|are|is|I 用 am。\nYou ___ nice.|are|am|is|you 用 are。\n___ good, thanks. (I am 縮寫)|I'm|Im|I'am|I am 縮寫為 I'm。\nHow ___ you?|are|am|is|How are you? 固定用 are。"
  },
  "sh": "How are you today?|你今天好嗎？\nI'm fine, thanks. And you?|我很好，謝謝。你呢？\nI'm a little tired.|我有一點累。\nI'm very busy today.|我今天很忙。\nI'm hungry. Let's eat!|我餓了，我們吃東西吧！\nThank you very much.|非常謝謝你。",
  "sp": "朋友問你 How are you? 用兩句話回答並反問他。|I'm good, thanks. I'm a little tired today. How about you?\n說說你今天的感覺，以及為什麼。|I'm happy today. I'm not busy."
 },
 {
  "id": 3,
  "goal": "學會問名字、拼名字、交朋友的單字。",
  "w": "what|pron.|什麼|What's your name?|你叫什麼名字？\nyour|det.|你的|Is this your phone?|這是你的手機嗎？\nmy|det.|我的|My name is Kim.|我的名字是 Kim。\nfirst name|n.|名字（不含姓）|My first name is Willy.|我的名字是 Willy。\nlast name|n.|姓|My last name is Jhong.|我姓鍾。\nspell|v.|拼寫|How do you spell that?|那個怎麼拼？\ncall|v.|稱呼；打電話|Please call me Willy.|請叫我 Willy 就好。\nagain|adv.|再一次|Can you say that again?|你可以再說一次嗎？\nnew|adj.|新的|She is my new classmate.|她是我的新同學。\nclassmate|n.|同學|We are classmates.|我們是同學。\nphone number|n.|電話號碼|What's your phone number?|你的電話號碼是幾號？\nsorry|adj.|抱歉的|Sorry, what's your name again?|抱歉，你剛說你叫什麼名字？",
  "ph": "What's your name?|你叫什麼名字？|Hi, what's your name?\nPlease call me...|請叫我……|Please call me Will.\nHow do you spell it?|怎麼拼？|Willy? How do you spell it?\nSorry?|不好意思，你說什麼？|Sorry? Can you say that again?",
  "g": {
   "t": "my / your：我的、你的",
   "p": "my + 名詞｜your + 名詞",
   "e": "my 表示「我的」，your 表示「你的」，後面直接接名詞，不需要再加 a 或 the。",
   "x": "[My] name is Tim.|我的名字是 Tim。\nWhat's [your] name?|你叫什麼名字？\nThis is [my] fish.|這是我的魚。",
   "q": "What's ___ name? (問對方)|your|my|you|問對方用 your。\n___ name is Kim. (我的)|My|I|Me|「我的」是 My。\nThis is ___ bag. (我的)|my|I|me|「我的」是 my。\nIs this ___ pen? (你的)|your|you|yours|後接名詞用 your。"
  },
  "sh": "What's your name?|你叫什麼名字？\nMy name is Willy.|我的名字是 Willy。\nPlease call me Will.|請叫我 Will。\nHow do you spell that?|那怎麼拼？\nW-I-L-L-Y.|W-I-L-L-Y。\nSorry, can you say that again?|抱歉，你可以再說一次嗎？",
  "sp": "有人問你的名字，說出全名並拼出來。|My name is Willy Jhong. W-I-L-L-Y. Please call me Willy.\n問新朋友的名字和電話。|What's your name? What's your phone number?"
 },
 {
  "id": 4,
  "goal": "學會數字 1–20 和說年齡、數量。",
  "w": "one|num.|一|I have one brother.|我有一個哥哥。\ntwo|num.|二|Two coffees, please.|兩杯咖啡，謝謝。\nthree|num.|三|I have three cats.|我有三隻貓。\nfive|num.|五|It's five dollars.|五塊錢。\nseven|num.|七|I get up at seven.|我七點起床。\nten|num.|十|Count to ten.|數到十。\ntwelve|num.|十二|There are twelve months.|一年有十二個月。\ntwenty|num.|二十|I'm twenty years old.|我二十歲。\nold|adj.|……歲的；老的|How old are you?|你幾歲？\nyear|n.|年|I'm thirty years old.|我三十歲。\nhow many|phr.|多少個|How many people are there?|有多少人？\nnumber|n.|數字；號碼|What's your room number?|你的房號是幾號？",
  "ph": "How old are you?|你幾歲？|How old is your son?\nI'm ... years old.|我……歲。|I'm forty years old.\nHow many...?|有幾個……？|How many books do you have?\nThat's ...|那是……（數量、價錢）|That's twenty dollars.",
  "g": {
   "t": "複數名詞：加 -s / -es",
   "p": "一個：a dog｜兩個以上：dogs｜s, x, sh, ch 結尾加 -es",
   "e": "兩個以上的東西要用複數，大部分名詞加 -s（dogs、pens）；字尾是 s、x、sh、ch 的加 -es（boxes、fishes 常用 fish）。",
   "x": "one dog, two [dogs]|一隻狗，兩隻狗\nthree [boxes]|三個盒子\nI have five [pens].|我有五支筆。",
   "q": "I have two ___.|cats|cat|cates|複數加 -s。\nfour ___|boxes|boxs|box|x 結尾加 -es。\none ___|dog|dogs|doges|一個用單數。\nsix ___|bags|bag|bages|複數加 -s。"
  },
  "sh": "How old are you?|你幾歲？\nI'm thirty-five years old.|我三十五歲。\nI have two children.|我有兩個小孩。\nHow many cats do you have?|你有幾隻貓？\nI have three cats.|我有三隻貓。\nMy number is 0912 345 678.|我的號碼是 0912 345 678。",
  "sp": "說出你的年齡和家裡有幾個人。|I'm forty years old. There are four people in my family.\n用英文數 1 到 20。|one, two, three, four, five, six, seven, eight, nine, ten, eleven, twelve, thirteen, fourteen, fifteen, sixteen, seventeen, eighteen, nineteen, twenty"
 },
 {
  "id": 5,
  "goal": "學會顏色和衣服的單字，能描述自己穿什麼。",
  "w": "red|adj.|紅色的|I like your red shirt.|我喜歡你的紅色襯衫。\nblue|adj.|藍色的|My jeans are blue.|我的牛仔褲是藍色的。\nblack|adj.|黑色的|He has a black jacket.|他有一件黑色外套。\nwhite|adj.|白色的|I want white shoes.|我想要白色的鞋子。\ngreen|adj.|綠色的|The bag is green.|這個包包是綠色的。\ncolor|n.|顏色|What's your favorite color?|你最喜歡什麼顏色？\nshirt|n.|襯衫|This shirt is nice.|這件襯衫很好看。\nT-shirt|n.|T 恤|I wear a T-shirt in summer.|我夏天穿 T 恤。\npants|n.|長褲|These pants are long.|這件褲子很長。\nshoes|n.|鞋子|My shoes are new.|我的鞋子是新的。\njacket|n.|外套|Take a jacket. It's cold.|帶件外套，很冷。\nwear|v.|穿；戴|I wear glasses.|我戴眼鏡。",
  "ph": "What color is it?|那是什麼顏色？|What color is your car?\nMy favorite color is...|我最喜歡的顏色是……|My favorite color is blue.\nI like your...|我喜歡你的……|I like your shoes!\nIt looks nice.|看起來很好看。|Your jacket looks nice.",
  "g": {
   "t": "形容詞放在名詞前面",
   "p": "a + 形容詞 + 名詞｜It is + 形容詞",
   "e": "形容詞（顏色、大小）描述名詞，放在名詞前面：a red cup、a big bus。也可以放在 be 動詞後面：The cup is red.",
   "x": "It's a [blue] cup.|它是一個藍色的杯子。\nThe bus is [yellow].|公車是黃色的。\nI have a [big] [black] dog.|我有一隻大黑狗。",
   "q": "正確的說法是？|a red cup|a cup red|red a cup|形容詞放名詞前。\nThe sun ___ yellow.|is|are|am|單數主詞用 is。\n正確的說法是？|It's a big bus.|It's a bus big.|It big bus.|形容詞在名詞前。\nWhat ___ is it? It's green.|color|name|old|問顏色用 What color。"
  },
  "sh": "What's your favorite color?|你最喜歡什麼顏色？\nMy favorite color is blue.|我最喜歡藍色。\nI'm wearing a white T-shirt.|我穿著一件白色 T 恤。\nI like your red jacket.|我喜歡你的紅色外套。\nMy shoes are black.|我的鞋子是黑色的。\nIt looks nice on you.|你穿起來很好看。",
  "sp": "描述你今天穿的衣服和顏色。|I'm wearing a blue shirt, black pants and white shoes.\n稱讚朋友的衣服。|I like your jacket. It looks nice. What color is it? It's green."
 },
 {
  "id": 6,
  "goal": "學會家人的單字，能介紹自己的家人。",
  "w": "family|n.|家庭；家人|I love my family.|我愛我的家人。\nfather|n.|父親|My father is a doctor.|我爸爸是醫生。\nmother|n.|母親|My mother cooks every day.|我媽媽每天煮飯。\nparents|n.|父母|My parents live in Tainan.|我爸媽住在台南。\nbrother|n.|兄弟|I have an older brother.|我有一個哥哥。\nsister|n.|姊妹|My sister is a nurse.|我姊姊是護士。\nson|n.|兒子|My son is ten.|我兒子十歲。\ndaughter|n.|女兒|Her daughter is very smart.|她女兒很聰明。\nwife|n.|太太|This is my wife, Lisa.|這是我太太 Lisa。\nhusband|n.|先生|Her husband works in a bank.|她先生在銀行工作。\ngrandmother|n.|祖母；外婆|My grandmother is eighty.|我奶奶八十歲。\nchildren|n.|小孩（複數）|They have two children.|他們有兩個小孩。",
  "ph": "This is my...|這是我的……|This is my mother.\nHow many people are in your family?|你家有幾個人？|How many people are in your family? Five.\nolder / younger|年紀較大的／較小的|I have a younger sister.\nlook like|長得像|You look like your father.",
  "g": {
   "t": "he is / she is：他是、她是",
   "p": "He / She / It + is｜We / They + are",
   "e": "說第三個人時，男生用 he，女生用 she，東西用 it，後面的 be 動詞都是 is。兩個人以上（we、they）用 are。",
   "x": "[He is] my brother.|他是我的兄弟。\n[She's] my mom.|她是我的媽媽。\n[They are] my parents.|他們是我的父母。",
   "q": "This is Ben. ___ is my brother.|He|She|It|男生用 He。\nThis is Amy. ___ my sister.|She's|He's|It's|女生用 She's。\nThey ___ my parents.|are|is|am|they 用 are。\nMy grandma ___ kind.|is|are|am|單數第三人稱用 is。"
  },
  "sh": "There are four people in my family.|我家有四個人。\nThis is my wife. She is a teacher.|這是我太太，她是老師。\nI have a son and a daughter.|我有一個兒子和一個女兒。\nMy parents live in Tainan.|我爸媽住在台南。\nHe is my younger brother.|他是我弟弟。\nYou look like your mother.|你長得像你媽媽。",
  "sp": "介紹你的家人（至少三個人）。|There are four people in my family: my wife, my son, my daughter and me. My son is ten.\n問朋友他家有幾個人。|How many people are in your family? Do you have any brothers or sisters?"
 },
 {
  "id": 7,
  "goal": "學會教室和辦公桌上常見物品的單字。",
  "w": "book|n.|書|Open your book.|打開你的書。\npen|n.|原子筆|Can I use your pen?|我可以用你的筆嗎？\npencil|n.|鉛筆|I need a pencil.|我需要一支鉛筆。\ndesk|n.|書桌|The book is on the desk.|書在桌上。\nchair|n.|椅子|Sit on the chair.|坐在椅子上。\npaper|n.|紙|Give me a piece of paper.|給我一張紙。\nnotebook|n.|筆記本|Write it in your notebook.|寫在你的筆記本裡。\nbag|n.|包包|My bag is heavy.|我的包包很重。\ndoor|n.|門|Close the door, please.|請關門。\nwindow|n.|窗戶|Open the window.|打開窗戶。\ncomputer|n.|電腦|I use a computer at work.|我上班用電腦。\nquestion|n.|問題|Can I ask a question?|我可以問一個問題嗎？",
  "ph": "Can I borrow...?|我可以借……嗎？|Can I borrow your pen?\nHere you are.|給你。|Here you are. – Thanks!\nWhat's this in English?|這個英文怎麼說？|What's this in English? – It's a stapler.\nI don't understand.|我不懂。|Sorry, I don't understand.",
  "g": {
   "t": "this / that：這個、那個",
   "p": "This is...（近）｜That is...（遠）｜Is this...?",
   "e": "指近的東西用 this，遠的東西用 that。問句把 is 放前面：Is this your book? 回答 Yes, it is. / No, it isn't.",
   "x": "[This] is my desk.|這是我的書桌。\n[That] is a window.|那是一扇窗戶。\n[Is this] your phone? Yes, it is.|這是你的手機嗎？是的。",
   "q": "___ is my book. (在手上)|This|That|It's|近的用 This。\n___ is the door. (在遠處)|That|This|These|遠的用 That。\n___ this your pen?|Is|Are|Am|問句：Is this...?\nIs this your chair? No, it ___.|isn't|is|aren't|否定簡答 No, it isn't。"
  },
  "sh": "What's this in English?|這個英文怎麼說？\nThis is my notebook.|這是我的筆記本。\nThat is the door.|那是門。\nCan I borrow your pen?|我可以借你的筆嗎？\nHere you are.|給你。\nCan I ask a question?|我可以問一個問題嗎？",
  "sp": "說出你桌上有哪些東西。|On my desk, there is a computer, a notebook and two pens.\n跟同事借東西並道謝。|Excuse me, can I borrow your pen? Thank you!"
 },
 {
  "id": 8,
  "goal": "學會食物和飲料的單字，能說喜歡和不喜歡。",
  "w": "rice|n.|米飯|I eat rice every day.|我每天吃飯。\nnoodles|n.|麵|I like beef noodles.|我喜歡牛肉麵。\nbread|n.|麵包|I have bread for breakfast.|我早餐吃麵包。\negg|n.|蛋|I want two eggs.|我要兩顆蛋。\nchicken|n.|雞肉|Chicken or beef?|雞肉還是牛肉？\nfish|n.|魚|I don't like fish.|我不喜歡吃魚。\nfruit|n.|水果|Fruit is good for you.|水果對你很好。\nvegetable|n.|蔬菜|Eat more vegetables.|多吃蔬菜。\nwater|n.|水|A glass of water, please.|請給我一杯水。\ncoffee|n.|咖啡|I drink coffee in the morning.|我早上喝咖啡。\ntea|n.|茶|Do you want some tea?|你要喝點茶嗎？\ndelicious|adj.|好吃的|This soup is delicious!|這湯好好喝！",
  "ph": "I like...|我喜歡……|I like spicy food.\nI don't like...|我不喜歡……|I don't like fish.\nWhat do you want to eat?|你想吃什麼？|What do you want to eat for lunch?\nIt tastes good.|很好吃。|Try this. It tastes good.",
  "g": {
   "t": "I like / I don't like",
   "p": "I like + 名詞｜I don't like + 名詞｜Do you like...?",
   "e": "說喜歡用 I like，不喜歡用 I don't like（don't = do not）。問別人喜不喜歡：Do you like...? 回答 Yes, I do. / No, I don't.",
   "x": "I [like] rice.|我喜歡米飯。\nI [don't like] milk.|我不喜歡牛奶。\n[Do] you [like] fruit? Yes, I do.|你喜歡水果嗎？喜歡。",
   "q": "I ___ like vegetables.|don't|not|no|否定用 don't。\n___ you like noodles?|Do|Are|Is|問句用 Do。\nDo you like rice? Yes, I ___.|do|like|am|簡答 Yes, I do。\nI ___ fruit very much.|love|loves|loving|I 後面用原形 love。"
  },
  "sh": "I like noodles very much.|我非常喜歡吃麵。\nI don't like fish.|我不喜歡魚。\nDo you like coffee?|你喜歡咖啡嗎？\nYes, I do. I drink it every day.|喜歡，我每天都喝。\nWhat do you want for lunch?|你午餐想吃什麼？\nThis is delicious!|這好好吃！",
  "sp": "說出兩種你喜歡和一種不喜歡的食物。|I like noodles and chicken. I don't like fish.\n問朋友喜歡吃什麼。|What food do you like? Do you like spicy food?"
 },
 {
  "id": 9,
  "goal": "學會動物和寵物的單字，能說動物會做什麼。",
  "w": "dog|n.|狗|My dog is very friendly.|我的狗很友善。\ncat|n.|貓|The cat is sleeping.|貓在睡覺。\nbird|n.|鳥|Birds can fly.|鳥會飛。\npet|n.|寵物|Do you have a pet?|你有養寵物嗎？\nhorse|n.|馬|A horse can run fast.|馬可以跑很快。\ncow|n.|牛|Cows give us milk.|牛提供我們牛奶。\npig|n.|豬|The pig is pink.|這隻豬是粉紅色的。\nrabbit|n.|兔子|My rabbit eats carrots.|我的兔子吃紅蘿蔔。\nanimal|n.|動物|What's your favorite animal?|你最喜歡什麼動物？\nswim|v.|游泳|Fish can swim.|魚會游泳。\nrun|v.|跑|My dog can run very fast.|我的狗跑很快。\ncute|adj.|可愛的|Your cat is so cute!|你的貓好可愛！",
  "ph": "Do you have a pet?|你有養寵物嗎？|Do you have a pet? – Yes, a dog.\nSo cute!|好可愛！|Look at the puppy. So cute!\ntake care of|照顧|I take care of my dog.\nIt can...|牠會……|It can swim.",
  "g": {
   "t": "can / can't：會、不會",
   "p": "主詞 + can / can't + 動詞原形｜Can you...?",
   "e": "can 表示「會、能夠」，後面接動詞原形，所有主詞都一樣（He can swim，不是 He cans swims）。不會用 can't。",
   "x": "Birds [can] fly.|鳥會飛。\nI [can't] swim.|我不會游泳。\n[Can] you [swim]? Yes, I can.|你會游泳嗎？會。",
   "q": "A fish ___ swim.|can|cans|can to|can 不加 s。\nI ___ fly.|can't|don't can|not can|不會用 can't。\nCan you ___?|swim|swims|swimming|can 後接原形。\nCan a dog fly? No, it ___.|can't|can|isn't|簡答 No, it can't。"
  },
  "sh": "Do you have a pet?|你有養寵物嗎？\nYes, I have a dog.|有，我養一隻狗。\nMy cat is so cute.|我的貓好可愛。\nBirds can fly.|鳥會飛。\nFish can swim, but they can't walk.|魚會游泳，但不會走路。\nWhat's your favorite animal?|你最喜歡什麼動物？",
  "sp": "介紹你最喜歡的動物，牠會做什麼？|My favorite animal is the dog. Dogs can run and swim. They are cute.\n問朋友有沒有養寵物。|Do you have a pet? What's its name?"
 },
 {
  "id": 10,
  "goal": "複習 1–9 課：國家、城市、工作，完整說一段自我介紹。",
  "w": "country|n.|國家|What country are you from?|你來自哪個國家？\ncity|n.|城市|Taipei is a big city.|台北是個大城市。\nTaiwan|n.|台灣|I'm from Taiwan.|我來自台灣。\nJapan|n.|日本|She is from Japan.|她來自日本。\nAmerica|n.|美國|He lives in America.|他住在美國。\nEnglish|n.|英文|I'm learning English.|我在學英文。\nChinese|n.|中文|I speak Chinese.|我說中文。\nspeak|v.|說（語言）|Do you speak English?|你會說英文嗎？\nwork|v.|工作|I work in an office.|我在辦公室工作。\njob|n.|工作|What's your job?|你做什麼工作？\nlike|v.|喜歡|I like movies.|我喜歡電影。\nabout|prep.|關於|Tell me about yourself.|說說你自己吧。",
  "ph": "Where are you from?|你來自哪裡？|Where are you from? – I'm from Taiwan.\nTell me about yourself.|說說你自己。|Tell me about yourself, please.\nI'm learning English.|我正在學英文。|I'm learning English every day.\nWhat do you do?|你做什麼工作？|What do you do? – I'm an engineer.",
  "g": {
   "t": "Where are you from? 你來自哪裡",
   "p": "Where are you from?｜I'm from + 地方｜Where do you live?｜I live in + 城市",
   "e": "問來自哪裡：Where are you from? 回答 I'm from Taiwan. 問住哪裡：Where do you live? 回答 I live in Taipei.",
   "x": "[Where are you from]?|你來自哪裡？\n[I'm from] Taiwan.|我來自台灣。\n[I live in] Taichung.|我住在台中。",
   "q": "Where are you ___?|from|in|to|固定說法 Where are you from?\nI'm ___ Japan.|from|in|at|來自用 from。\nI live ___ Taipei.|in|from|on|住在城市用 in。\n___ do you live?|Where|What|Who|問地點用 Where。"
  },
  "sh": "Hi, I'm Willy. I'm from Taiwan.|嗨，我是 Willy，我來自台灣。\nI live in Taipei. It's a big city.|我住在台北，是個大城市。\nI speak Chinese and a little English.|我會說中文和一點英文。\nI'm learning English every day.|我每天學英文。\nI like movies and coffee.|我喜歡電影和咖啡。\nNice to meet you!|很高興認識你！",
  "sp": "用 5 句話做完整的自我介紹（名字、來自哪裡、住哪、家人、喜歡什麼）。|Hi, I'm Willy. I'm from Taiwan and I live in Taipei. There are four people in my family. I like movies and coffee. Nice to meet you!\n問一位外國朋友來自哪裡、說什麼語言。|Where are you from? Do you speak Chinese?",
  "test": [
   1,
   2,
   3,
   4,
   5,
   6,
   7,
   8,
   9
  ]
 },
 {
  "id": 11,
  "goal": "學會身體部位的單字，能說哪裡痛、聽懂簡單指令。",
  "w": "head|n.|頭|My head hurts.|我頭痛。\neye|n.|眼睛|Close your eyes.|閉上眼睛。\near|n.|耳朵|Touch your ears.|摸你的耳朵。\nnose|n.|鼻子|My nose is red.|我的鼻子紅紅的。\nmouth|n.|嘴巴|Open your mouth.|張開嘴巴。\nhand|n.|手|Wash your hands.|洗手。\narm|n.|手臂|My arm is tired.|我的手臂很痠。\nleg|n.|腿|I hurt my leg.|我的腿受傷了。\nfoot|n.|腳（複數 feet）|My feet are cold.|我的腳很冷。\nback|n.|背|My back hurts.|我背痛。\nstomach|n.|肚子；胃|I have a stomachache.|我肚子痛。\nhurt|v.|痛；受傷|Does it hurt?|會痛嗎？",
  "ph": "My ... hurts.|我的……痛。|My back hurts.\nWhat's wrong?|怎麼了？|You look tired. What's wrong?\nAre you OK?|你還好嗎？|Are you OK? – I'm fine.\nTake a rest.|休息一下。|You should take a rest.",
  "g": {
   "t": "祈使句：叫別人做動作",
   "p": "動詞原形開頭：Touch / Open / Wash｜不要：Don't + 動詞",
   "e": "要別人做某個動作時，直接用動詞開頭，不需要主詞：Open your mouth. 要別人不要做時，用 Don't 開頭：Don't touch it.",
   "x": "[Touch] your nose.|摸你的鼻子。\n[Wash] your hands.|洗你的手。\n[Don't] touch your eyes.|不要摸眼睛。",
   "q": "___ your mouth.|Open|Opens|Opening|祈使句用原形。\n___ touch it!|Don't|Not|No|否定祈使句用 Don't。\n___ your hands, please.|Wash|Washes|You wash|原形開頭。\nMy head ___.|hurts|hurt|hurting|my head 是單數，用 hurts。"
  },
  "sh": "What's wrong?|怎麼了？\nMy head hurts.|我頭痛。\nI have a stomachache.|我肚子痛。\nOpen your mouth, please.|請張開嘴巴。\nWash your hands before dinner.|晚餐前洗手。\nAre you OK?|你還好嗎？",
  "sp": "你身體不舒服，告訴朋友哪裡痛。|I don't feel well. My head hurts and my back hurts, too.\n朋友看起來不舒服，關心他。|Are you OK? What's wrong? Take a rest."
 },
 {
  "id": 12,
  "goal": "學會星期和一週計畫的單字，能說哪天做什麼。",
  "w": "Monday|n.|星期一|I work on Monday.|我星期一上班。\nTuesday|n.|星期二|See you on Tuesday.|星期二見。\nWednesday|n.|星期三|Wednesday is busy.|星期三很忙。\nThursday|n.|星期四|I swim on Thursdays.|我每週四游泳。\nFriday|n.|星期五|Thank God it's Friday!|終於星期五了！\nSaturday|n.|星期六|I sleep late on Saturday.|我星期六睡晚一點。\nSunday|n.|星期日|We visit my parents on Sunday.|我們星期日去看爸媽。\nweek|n.|週|I go to the gym three times a week.|我一週去健身房三次。\nweekend|n.|週末|What do you do on the weekend?|你週末做什麼？\ntomorrow|adv.|明天|See you tomorrow.|明天見。\nplan|n.|計畫|Do you have any plans?|你有什麼計畫嗎？\nfree|adj.|有空的；免費的|Are you free on Friday?|你星期五有空嗎？",
  "ph": "What day is it today?|今天星期幾？|What day is it today? – It's Monday.\nAre you free on...?|你……有空嗎？|Are you free on Saturday?\nSee you on...|……見|See you on Monday!\non the weekend|在週末|I relax on the weekend.",
  "g": {
   "t": "on + 星期：在星期幾",
   "p": "on Monday｜on Fridays（每個星期五）｜It's + 星期",
   "e": "說在星期幾做某事，前面加 on：on Monday。星期加 s（on Fridays）表示每週的那一天。星期的第一個字母要大寫。",
   "x": "I play basketball [on] Saturday.|我星期六打籃球。\n[It's] Wednesday today.|今天星期三。\nI go to the gym [on Mondays].|我每週一去健身房。",
   "q": "See you ___ Friday.|on|in|at|星期前用 on。\nWhat day is it today? ___ Sunday.|It's|Is|It|It's + 星期。\nI work ___ Mondays.|on|in|at|on + 星期。\n正確的寫法是？|Tuesday|tuesday|TUESDAY|星期第一個字母大寫。"
  },
  "sh": "What day is it today?|今天星期幾？\nIt's Wednesday.|今天星期三。\nI work from Monday to Friday.|我週一到週五上班。\nAre you free on Saturday?|你星期六有空嗎？\nI visit my parents on Sundays.|我每週日去看爸媽。\nSee you tomorrow!|明天見！",
  "sp": "說出你這週的計畫（至少三天）。|On Monday, I work. On Wednesday, I go to the gym. On Saturday, I watch a movie.\n約朋友週末見面。|Are you free on Saturday? Let's have lunch."
 },
 {
  "id": 13,
  "goal": "學會日常隨身物品的單字，會用 this / these / that / those 指東西。",
  "w": "phone|n.|手機|This is my new phone.|這是我的新手機。\nkey|n.|鑰匙|Where are my keys?|我的鑰匙在哪？\nwallet|n.|錢包|I can't find my wallet.|我找不到我的錢包。\numbrella|n.|雨傘|Take an umbrella.|帶把傘。\nglasses|n.|眼鏡|These are my glasses.|這是我的眼鏡。\nwatch|n.|手錶|That watch is expensive.|那支錶很貴。\ncup|n.|杯子|This cup is mine.|這個杯子是我的。\nbottle|n.|瓶子|A bottle of water, please.|請給我一瓶水。\nbox|n.|盒子；箱子|What's in that box?|那個箱子裡是什麼？\nthing|n.|東西|I have many things in my bag.|我包包裡有很多東西。\nmine|pron.|我的（東西）|That umbrella is mine.|那把傘是我的。\nyours|pron.|你的（東西）|Is this yours?|這是你的嗎？",
  "ph": "Is this yours?|這是你的嗎？|Is this yours? – Yes, thank you!\nWhere are my...?|我的……在哪？|Where are my keys?\nI can't find...|我找不到……|I can't find my phone.\nHere it is!|在這裡！|My wallet? Here it is!",
  "g": {
   "t": "this / these / that / those",
   "p": "近：this（一個）these（多個）｜遠：that（一個）those（多個）",
   "e": "近的東西：一個用 this is，多個用 these are。遠的東西：一個用 that is，多個用 those are。",
   "x": "[These are] my shoes.|這些是我的鞋子。\n[Those are] my friends.|那些是我的朋友。\n[This is] my mother.|這是我媽媽。",
   "q": "___ are my pens. (近，多個)|These|This|Those|近的多個用 These。\n___ is a bird. (遠，一個)|That|Those|These|遠的一個用 That。\nThose ___ my shoes.|are|is|am|those 用 are。\n___ are cats over there.|Those|These|That|遠的多個用 Those。"
  },
  "sh": "Is this your phone?|這是你的手機嗎？\nNo, it isn't. That's my phone.|不是，那支才是我的手機。\nThese are my keys.|這些是我的鑰匙。\nThose are your glasses.|那些是你的眼鏡。\nI can't find my wallet.|我找不到我的錢包。\nHere it is!|在這裡！",
  "sp": "說出你包包裡有什麼。|In my bag, there is a phone, a wallet, my keys and a bottle of water.\n你撿到一把傘，問是不是對方的。|Excuse me, is this yours? Is this your umbrella?"
 },
 {
  "id": 14,
  "goal": "學會問問題的單字：who / what / where / when / why / how。",
  "w": "who|pron.|誰|Who is that man?|那個男人是誰？\nwhere|adv.|哪裡|Where is the bathroom?|洗手間在哪裡？\nwhen|adv.|什麼時候|When is your birthday?|你生日是什麼時候？\nwhy|adv.|為什麼|Why are you late?|你為什麼遲到？\nhow|adv.|如何；怎樣|How is the weather?|天氣怎麼樣？\nwhich|det.|哪一個|Which one do you want?|你要哪一個？\nbirthday|n.|生日|Happy birthday!|生日快樂！\nbathroom|n.|浴室；洗手間|Where's the bathroom?|洗手間在哪？\nlate|adj.|晚的；遲到的|Sorry, I'm late.|抱歉，我遲到了。\nbecause|conj.|因為|I'm late because of the traffic.|我遲到是因為塞車。\nask|v.|問|Can I ask you something?|我可以問你一件事嗎？\nknow|v.|知道|I don't know.|我不知道。",
  "ph": "Excuse me, where is...?|不好意思，……在哪裡？|Excuse me, where is the station?\nI don't know.|我不知道。|Sorry, I don't know.\nWhat time...?|幾點……？|What time is the meeting?\nHow about...?|……怎麼樣？|How about Friday?",
  "g": {
   "t": "Wh- 問句",
   "p": "Who（誰）What（什麼）Where（哪裡）When（何時）Why（為什麼）How（如何）＋ be 動詞 ＋ 主詞?",
   "e": "問問題時，把疑問詞放句首，後面接 is / are 和主詞：Where is my phone? Who are they?",
   "x": "[Who is] that man?|那個男人是誰？\n[Where is] the bus stop?|公車站在哪裡？\n[When is] your birthday?|你的生日是什麼時候？",
   "q": "___ is my bag? It's on the chair.|Where|Who|When|問地點用 Where。\n___ is she? She's my sister.|Who|What|Where|問人用 Who。\n___ is your birthday? In May.|When|Where|Who|問時間用 When。\n___ are you? I'm fine.|How|Who|What|How are you? 問狀況。"
  },
  "sh": "Excuse me, where is the bathroom?|不好意思，洗手間在哪裡？\nWho is that woman?|那位女士是誰？\nWhen is your birthday?|你生日是什麼時候？\nWhy are you so happy?|你為什麼這麼開心？\nWhich one do you like?|你喜歡哪一個？\nSorry, I don't know.|抱歉，我不知道。",
  "sp": "認識新朋友時，用三個不同的 Wh- 問題問他。|Where are you from? What do you do? When is your birthday?\n問路人洗手間在哪。|Excuse me, where is the bathroom?"
 },
 {
  "id": 15,
  "goal": "學會常見動作的單字，能說「現在正在做什麼」。",
  "w": "eat|v.|吃|I'm eating lunch.|我在吃午餐。\ndrink|v.|喝|She's drinking tea.|她在喝茶。\nread|v.|讀|He's reading a book.|他在看書。\nwrite|v.|寫|I'm writing an email.|我在寫電子郵件。\nwatch|v.|看（影片、電視）|We're watching a movie.|我們在看電影。\nlisten|v.|聽|I'm listening to music.|我在聽音樂。\ncook|v.|煮飯|My mom is cooking dinner.|我媽在煮晚餐。\nwalk|v.|走路|They're walking to the park.|他們正走去公園。\nsit|v.|坐|Please sit down.|請坐。\nwait|v.|等|I'm waiting for the bus.|我在等公車。\ntalk|v.|說話；聊天|Who are you talking to?|你在跟誰說話？\nnow|adv.|現在|What are you doing now?|你現在在做什麼？",
  "ph": "What are you doing?|你在做什麼？|Hey, what are you doing?\nI'm on my way.|我在路上了。|I'm on my way. See you soon.\nJust a moment.|等一下。|Just a moment, please.\nright now|就是現在|I'm busy right now.",
  "g": {
   "t": "現在進行式入門：I'm running",
   "p": "主詞 + am / is / are + 動詞-ing",
   "e": "說「現在正在做」用 be 動詞 + 動詞-ing：I'm eating. 字尾是 e 的去 e（make → making），短母音加子音結尾要重複子音（run → running）。",
   "x": "I'm [eating] lunch.|我正在吃午餐。\nShe's [running].|她正在跑步。\nThey're [playing] a game.|他們正在玩遊戲。",
   "q": "I'm ___ now.|eating|eat|eats|進行式用 -ing。\nHe is ___. (run)|running|runing|runs|run 要重複 n。\nThey ___ playing.|are|is|am|they 用 are。\nShe's ___ a book.|reading|read|reads|進行式用 -ing。"
  },
  "sh": "What are you doing now?|你現在在做什麼？\nI'm cooking dinner.|我在煮晚餐。\nHe's watching TV.|他在看電視。\nWe're waiting for the bus.|我們在等公車。\nI'm listening to music.|我在聽音樂。\nSorry, I'm busy right now.|抱歉，我現在在忙。",
  "sp": "朋友打電話問你在做什麼，回答他。|I'm at home. I'm cooking dinner and listening to music.\n描述你身邊的人正在做什麼。|My wife is reading a book. My son is watching TV."
 },
 {
  "id": 16,
  "goal": "學會家裡房間和家具的單字，會用 in / on / under 說位置。",
  "w": "house|n.|房子|My house is small.|我家很小。\napartment|n.|公寓|I live in an apartment.|我住在公寓。\nroom|n.|房間|My room is clean.|我的房間很乾淨。\nbedroom|n.|臥室|There are two bedrooms.|有兩間臥室。\nkitchen|n.|廚房|Mom is in the kitchen.|媽媽在廚房。\nliving room|n.|客廳|We watch TV in the living room.|我們在客廳看電視。\nbed|n.|床|The cat is on the bed.|貓在床上。\ntable|n.|桌子|The keys are on the table.|鑰匙在桌上。\nsofa|n.|沙發|The dog is under the sofa.|狗在沙發底下。\nfloor|n.|地板；樓層|I live on the fifth floor.|我住在五樓。\nclean|adj.|乾淨的|Keep your room clean.|保持房間乾淨。\nbig|adj.|大的|The living room is big.|客廳很大。",
  "ph": "Come in!|請進！|Come in! Welcome to my home.\nMake yourself at home.|當自己家。|Sit down. Make yourself at home.\nThere is / There are...|有……|There are three rooms in my apartment.\nnext to|在……旁邊|The bathroom is next to the kitchen.",
  "g": {
   "t": "in / on / under：位置介系詞",
   "p": "in（在裡面）｜on（在上面）｜under（在下面）",
   "e": "描述東西的位置：in the box（在盒子裡）、on the table（在桌上）、under the bed（在床底下）。",
   "x": "The cat is [in] the box.|貓在盒子裡。\nThe cup is [on] the table.|杯子在桌上。\nMy shoes are [under] the bed.|我的鞋在床底下。",
   "q": "The clock is ___ the wall.|on|in|under|掛在牆上用 on。\nMom is ___ the kitchen.|in|on|under|在房間裡用 in。\nThe dog is ___ the table. (下面)|under|on|in|在下面用 under。\nThe book is ___ the desk. (上面)|on|in|under|在上面用 on。"
  },
  "sh": "I live in an apartment.|我住在公寓。\nThere are three bedrooms.|有三間臥室。\nThe keys are on the table.|鑰匙在桌上。\nThe cat is under the bed.|貓在床底下。\nCome in! Make yourself at home.|請進！當自己家。\nMy kitchen is small but clean.|我的廚房很小但很乾淨。",
  "sp": "介紹你的家：有幾個房間、你最喜歡哪裡。|I live in an apartment. There are three bedrooms and a big living room. I like my living room.\n朋友來你家，歡迎他。|Come in! Welcome to my home. Please sit on the sofa."
 },
 {
  "id": 17,
  "goal": "學會天氣的單字，能聊今天的天氣。",
  "w": "weather|n.|天氣|How's the weather today?|今天天氣如何？\nsunny|adj.|晴朗的|It's sunny today.|今天是晴天。\nrainy|adj.|下雨的|It's rainy in Taipei.|台北在下雨。\ncloudy|adj.|多雲的|It's cloudy this morning.|今天早上多雲。\nwindy|adj.|颳風的|It's very windy.|風很大。\nhot|adj.|熱的|It's so hot in summer.|夏天好熱。\ncold|adj.|冷的|It's cold. Wear a jacket.|很冷，穿外套。\nwarm|adj.|溫暖的|It's warm and sunny.|天氣溫暖晴朗。\nrain|v./n.|下雨；雨|It's raining.|正在下雨。\ntyphoon|n.|颱風|A typhoon is coming.|颱風要來了。\nsummer|n.|夏天|I love summer.|我愛夏天。\nwinter|n.|冬天|Winter in Taiwan is short.|台灣的冬天很短。",
  "ph": "How's the weather?|天氣怎麼樣？|How's the weather in Taipei?\nIt's raining cats and dogs.|下傾盆大雨。|Take an umbrella. It's raining cats and dogs.\nWhat a nice day!|天氣真好！|What a nice day! Let's go out.\nTake an umbrella.|帶把傘。|It looks like rain. Take an umbrella.",
  "g": {
   "t": "It's + 天氣",
   "p": "It's sunny / cloudy / rainy｜It's raining（正在下雨）",
   "e": "英文說天氣時，主詞用 it：It's sunny. 正在下雨可以說 It's raining 或 It's rainy。問天氣：How's the weather?",
   "x": "[It's] sunny today.|今天是晴天。\n[It's raining].|正在下雨。\n[How's the weather] in Tokyo?|東京天氣如何？",
   "q": "___ cold today.|It's|Is|It|天氣用 It's。\nHow's the ___?|weather|sunny|rain|問天氣 How's the weather?\nIt's ___. Take an umbrella.|raining|sunny|hot|帶傘因為在下雨。\nIt's ___. Let's go to the beach!|sunny|rainy|cold|去海邊因為晴天。"
  },
  "sh": "How's the weather today?|今天天氣怎麼樣？\nIt's sunny and hot.|晴天而且很熱。\nIt's raining. Take an umbrella.|在下雨，帶把傘。\nIt's cold. Wear a jacket.|很冷，穿件外套。\nA typhoon is coming.|颱風要來了。\nWhat a nice day!|天氣真好！",
  "sp": "說說今天你那裡的天氣，並建議朋友帶什麼。|It's cloudy and a little cold today. Wear a jacket and take an umbrella.\n說說你最喜歡的季節和原因。|I like winter because it's not hot."
 },
 {
  "id": 18,
  "goal": "學會交通工具的單字，能說怎麼去上班、上學。",
  "w": "bus|n.|公車|I take the bus to work.|我搭公車上班。\ntrain|n.|火車|The train is fast.|火車很快。\nMRT|n.|捷運|I go by MRT.|我搭捷運。\ncar|n.|汽車|I drive a car.|我開車。\ntaxi|n.|計程車|Let's take a taxi.|我們搭計程車吧。\nbike|n.|腳踏車|I ride a bike to school.|我騎腳踏車上學。\nscooter|n.|機車|Many people ride scooters in Taiwan.|台灣很多人騎機車。\nstation|n.|車站|Where is the train station?|火車站在哪？\nticket|n.|票|One ticket, please.|請給我一張票。\ndrive|v.|開車|Can you drive?|你會開車嗎？\nride|v.|騎；搭乘|I ride my scooter every day.|我每天騎機車。\nget to|phr.|到達|How do you get to work?|你怎麼去上班？",
  "ph": "How do you get to work?|你怎麼去上班？|How do you get to work? – By MRT.\ntake the bus / train|搭公車／火車|I take the train to Taichung.\non foot|走路|I go to the station on foot.\nHow long does it take?|要多久？|How long does it take by bus?",
  "g": {
   "t": "by + 交通工具／take the + 交通工具",
   "p": "I go by bus / car / MRT｜I take the bus / train｜走路：on foot",
   "e": "說用什麼方式去：by + 交通工具（不加 the），或 take the + 交通工具。走路是 on foot 或 I walk。",
   "x": "I go to work [by] MRT.|我搭捷運上班。\nI [take the] bus to school.|我搭公車上學。\nI go [on foot].|我走路去。",
   "q": "I go to work ___ car.|by|on|in|搭交通工具用 by。\nI ___ the train every day.|take|by|ride|take the train。\nI go to school ___ foot.|on|by|in|走路是 on foot。\nHow do you ___ to work?|get|go by|take|How do you get to...?"
  },
  "sh": "How do you get to work?|你怎麼去上班？\nI take the MRT.|我搭捷運。\nI ride my scooter to the office.|我騎機車去辦公室。\nWhere is the bus station?|公車站在哪裡？\nOne ticket to Taichung, please.|請給我一張到台中的票。\nIt takes thirty minutes.|要三十分鐘。",
  "sp": "說說你每天怎麼去上班或上學，要多久。|I ride my scooter to work. It takes twenty minutes.\n在車站買票。|Excuse me, one ticket to Kaohsiung, please. How much is it?"
 },
 {
  "id": 19,
  "goal": "學會運動和休閒活動的單字，會用 play / go 說運動。",
  "w": "sport|n.|運動|What sports do you like?|你喜歡什麼運動？\nbasketball|n.|籃球|I play basketball on Sundays.|我週日打籃球。\nbaseball|n.|棒球|Baseball is popular in Taiwan.|棒球在台灣很受歡迎。\nsoccer|n.|足球|Do you play soccer?|你踢足球嗎？\ntennis|n.|網球|Let's play tennis.|我們去打網球吧。\nswimming|n.|游泳|I go swimming in summer.|我夏天去游泳。\nhiking|n.|爬山；健行|We go hiking on weekends.|我們週末去爬山。\ngym|n.|健身房|I go to the gym after work.|我下班後去健身房。\nteam|n.|隊伍|My favorite team won!|我最愛的隊伍贏了！\ngame|n.|比賽；遊戲|Did you watch the game?|你有看比賽嗎？\nwin|v.|贏|We want to win.|我們想贏。\nexercise|v./n.|運動|I exercise three times a week.|我一週運動三次。",
  "ph": "play + 球類|打……球|I play basketball.\ngo + 運動-ing|去做……運動|Let's go swimming.\nwork out|健身|I work out at the gym.\nGood game!|打得好！|Good game, everyone!",
  "g": {
   "t": "play + 球類運動／go + 運動-ing",
   "p": "play basketball / tennis｜go swimming / hiking",
   "e": "球類運動用 play：play basketball。用 -ing 的活動用 go：go swimming、go running。",
   "x": "I [play] basketball.|我打籃球。\nLet's [go swimming].|我們去游泳吧。\nShe [plays] tennis on Sundays.|她星期天打網球。",
   "q": "I ___ soccer with my friends.|play|go|do|球類用 play。\nLet's go ___ this weekend.|swimming|swim|to swim|go + -ing。\nHe ___ baseball.|plays|play|playing|he 用 plays。\nDo you ___ tennis?|play|go|playing|球類用 play。"
  },
  "sh": "What sports do you like?|你喜歡什麼運動？\nI play basketball with my friends.|我跟朋友打籃球。\nLet's go hiking this weekend.|這週末去爬山吧。\nI work out at the gym after work.|我下班後去健身房。\nDid you watch the baseball game?|你有看那場棒球賽嗎？\nOur team won!|我們的隊伍贏了！",
  "sp": "說說你喜歡的運動，多久做一次。|I like hiking. I go hiking every Saturday.\n約朋友一起運動。|Do you want to play tennis on Sunday?"
 },
 {
  "id": 20,
  "goal": "複習 11–19 課：用時間說出你一天做的事。",
  "w": "get up|phr.|起床|I get up at seven.|我七點起床。\nbreakfast|n.|早餐|I have breakfast at home.|我在家吃早餐。\nlunch|n.|午餐|We have lunch at noon.|我們中午吃午餐。\ndinner|n.|晚餐|Dinner is at seven.|晚餐七點。\nshower|n.|淋浴|I take a shower at night.|我晚上洗澡。\ngo to bed|phr.|上床睡覺|I go to bed at eleven.|我十一點睡覺。\no'clock|adv.|……點鐘|It's three o'clock.|現在三點。\nhalf past|phr.|……點半|It's half past six.|現在六點半。\nusually|adv.|通常|I usually walk to work.|我通常走路上班。\nalways|adv.|總是|I always drink coffee.|我總是喝咖啡。\nthen|adv.|然後|I eat breakfast, then I go to work.|我吃早餐，然後去上班。\nevery day|phr.|每天|I study English every day.|我每天學英文。",
  "ph": "What time do you...?|你幾點……？|What time do you get up?\nin the morning|在早上|I exercise in the morning.\nat night|在晚上|I read at night.\nfirst... then...|先……然後……|First I shower, then I eat breakfast.",
  "g": {
   "t": "at + 時間／in the + 時段",
   "p": "at seven｜at 7:30｜in the morning / afternoon / evening｜at night",
   "e": "確切的時間點用 at：at seven。一段時間用 in the：in the morning。晚上可以說 in the evening 或 at night。",
   "x": "I get up [at] seven.|我七點起床。\nI work [in the] afternoon.|我下午工作。\nI go to bed [at] night.|我晚上睡覺。",
   "q": "I get up ___ six thirty.|at|in|on|時間點用 at。\nI study ___ the evening.|in|at|on|in the evening。\nI sleep ___ night.|at|in|on|at night 是固定說法。\nLunch is ___ noon.|at|in|on|at noon。"
  },
  "sh": "I get up at half past six.|我六點半起床。\nFirst I take a shower, then I have breakfast.|我先洗澡，然後吃早餐。\nI take the MRT to work at eight.|我八點搭捷運去上班。\nI have lunch at noon.|我中午吃午餐。\nI usually go to the gym after work.|我下班通常去健身房。\nI go to bed at eleven o'clock.|我十一點睡覺。",
  "sp": "用 6 句話說出你一天的作息（加上時間）。|I get up at seven. I have breakfast at seven thirty. I go to work by MRT. I have lunch at noon. I go home at six. I go to bed at eleven.\n問朋友幾點起床、幾點睡覺。|What time do you get up? What time do you go to bed?",
  "test": [
   11,
   12,
   13,
   14,
   15,
   16,
   17,
   18,
   19
  ]
 }
];
