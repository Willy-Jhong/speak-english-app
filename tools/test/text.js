// Pulls the text-comparison helpers out of app.js and checks them in Node. usage: node tools/test/text.js
const fs = require('fs'); const src = fs.readFileSync(process.argv[2] || require('path').join(__dirname, '../../app.js'), 'utf8');
const a = src.indexOf('const CONTR = '), b = src.indexOf('function scoreView(');
const kw = src.slice(src.indexOf('function kwCheck('), src.indexOf('/* ========== STEP: sentence drill'));
const plain = s => s.replace(/[\[\]]/g, ""), clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const api = new Function('plain', 'clamp', src.slice(a, b) + kw + '; return { norm, parse, scoreSpeech, kwCheck, canon };')(plain, clamp);
module.exports = api;
if (require.main === module) {
  const { norm, scoreSpeech, kwCheck } = api; let bad = 0;
  const eq = (x, y, why) => { const X = JSON.stringify(x), Y = JSON.stringify(y); if (X !== Y) { bad++; console.log('FAIL', why, X, '!=', Y); } };
  const same = (t, h) => { const s = scoreSpeech(t, h); if (s.score !== 100 || s.said.some(x => x === false)) { bad++; console.log('NOT 100:', t, '<=', h, s.score, norm(t).join(' '), '//', norm(h).join(' ')); } };
  eq(norm("Let's meet at half past six."), ["let","us","meet","at","half","past","6"], 'half past six');
  same("Let's meet at seven thirty sharp.", "let's meet at 7:30 sharp");
  same("I'll be there in ten minutes.", "I'll be there in 10 minutes");
  same("I'll be there in ten minutes.", "I will be there in ten minutes");
  same("It's four hundred dollars a month, utilities included.", "it's $400 a month utilities included");
  same("The rent is twelve thousand Taiwan dollars a month.", "the rent is 12,000 Taiwan dollars a month");
  same("The rent is nine hundred and fifty dollars a month.", "the rent is $950 a month");
  same("The rent is about six hundred dollars a month.", "the rent is about 600 dollars a month");
  same("It's Tuesday, the fifteenth.", "it's Tuesday the 15th");
  same("Are you free on Friday the eighteenth?", "are you free on Friday the 18th");
  same("We'll arrive on May twenty-first.", "we'll arrive on May 21st");
  same("My birthday is on June third.", "my birthday is on June 3rd");
  same("I have seat twelve in car seven.", "I have seat 12 in car 7");
  same("Two tickets for the ten o'clock train, please.", "2 tickets for the 10 o'clock train please");
  same("A one-way ticket to Tainan, please.", "a one way ticket to Tainan please");
  same("I can't connect to the Wi-Fi.", "I can't connect to the WiFi");
  same("I can't connect to the Wi-Fi.", "I cannot connect to the wi-fi");
  same("I have a coupon for ten percent off.", "I have a coupon for 10% off");
  same("Ten thousand Taiwan dollars, please.", "10000 Taiwan dollars please");
  same("Ten thousand Taiwan dollars, please.", "10 thousand Taiwan dollars please");
  same("It's a quarter past six.", "it's a quarter past 6");
  same("The train departs at nine fifteen.", "the train departs at 9:15");
  same("I moved here two years ago.", "I moved here 2 years ago");
  same("Two thousand five hundred and twenty people came.", "2520 people came");
  same("It costs a hundred dollars.", "it costs $100");
  same("That's the twenty-fifth.", "that is the 25th");
  same("OK, but I'm doing the laundry right now.", "okay but I'm doing the laundry right now");
  eq(norm("the constructor said toString"), ["the","constructor","said","tostring"], 'prototype words');
  eq(norm("one two three"), ["1","2","3"], 'digits stay separate');
  eq(norm("seven thirty"), ["7","30"], 'time not merged');
  eq(norm("twenty twenty"), ["20","20"], 'no year merge');
  eq(norm("three hundred and I left"), ["300","and","i","left"], 'and kept');
  eq(norm("the first and the twenty-second"), ["the","1st","and","the","22nd"], 'ordinals');
  eq(norm("eleventh twelfth thirteenth"), ["11th","12th","13th"], 'teens');
  eq(norm("at 10 a.m. or 3pm"), ["at","10","am","or","3","pm"], 'am pm');
  eq(kwCheck("I'll be there around 7:10", "seven,ten").map(x => x.ok), [true, true], 'kw 7:10');
  eq(kwCheck("10,000 Taiwan dollars please", "ten thousand").map(x => x.ok), [true], 'kw 10,000');
  eq(kwCheck("Tuesday the 10th at 10", "tuesday,ten/tenth").map(x => x.ok), [true, true], 'kw tenth');
  eq(kwCheck("it's this Wednesday at 3:00", "wednesday,three").map(x => x.ok), [true, true], 'kw three');
  eq(kwCheck("okay I'll take it", "take/rent/want/problem/ok/okay/deal").map(x => x.ok), [true], 'kw ok');
  eq(kwCheck("it is on me today", "on me/treat/pay/my").map(x => x.ok), [true], 'kw on me');
  const s = scoreSpeech("Sorry, I'm running late. I missed my bus.", "sorry I am running late I miss my bus");
  eq(s.W, ["Sorry,","I'm","running","late.","I","missed","my","bus."], 'written words kept'); eq(s.said, [true,true,true,true,true,false,true,true], 'missed word flagged');
  same("It's about twenty-eight degrees, but it gets chilly at night.", "it's about 28° but it gets chilly at night");
  same("It's hot, about thirty degrees.", "it's hot about 30°C");
  same("It's thirty degrees outside.", "it's 30 degrees outside");
  same("Two tickets for the eight o'clock show, please.", "two tickets for the 8:00 show please");
  same("Two tickets for the eight o'clock show, please.", "2 tickets for the 8 o’clock show please");
  same("They're thirty dollars each. Row twelve.", "they're $30 each row 12");
  same("At seven. Just show your e-ticket at the door.", "at 7 just show your e-ticket at the door");
  same("After that, stir-fry the vegetables for two minutes.", "after that stir fry the vegetables for 2 minutes");
  same("Of course. Just scan my QR code.", "of course just scan my QR code");
  same("We need to take an X-ray.", "we need to take an x-ray");
  eq(norm("at 7:00pm"), ["at","7","o'clock","pm"], 'o clock with pm');
  eq(norm("12:00 sharp"), ["12","o'clock","sharp"], 'noon');
  eq(norm("7:05"), ["7","05"], 'not o clock');
  eq(kwCheck("it's hot about 30°", "hot/warm,thirty/degrees").map(x => x.ok), [true, true], 'kw degrees');
  same("The café is next to the hotel.", "the cafe is next to the hotel");
  same("The café is next to the hotel.", "the café is next to the hotel");
  same("My dream is to open a café.", "my dream is to open a cafe");
  same("I didn't use to care about privacy.", "I didn't used to care about privacy");
  same("Did you use to play this game?", "did you used to play this game");
  same("I used to post every day.", "I use to post every day");
  same("You mustn't sign before you read it.", "you must not sign before you read it");
  same("She'd rather spend more money.", "she would rather spend more money");
  same("That'll be twenty dollars.", "that will be $20");
  eq(kwCheck("someday I would like to open a cafe", "open/own,café/coffee").map(x => x.ok), [true, true], 'kw accent');
  same("I haven't had a checkup for three years.", "I haven't had a check-up for 3 years");
  same("I haven't had a checkup for three years.", "I have not had a check up for three years");
  same("I'd rather fly nonstop.", "I'd rather fly non-stop");
  same("It won't let me log in.", "it won't let me login");
  same("Back up your photos first.", "backup your photos first");
  same("I write a to-do list every morning.", "I write a todo list every morning");
  same("I may be late tomorrow.", "I maybe late tomorrow");
  same("I said sorry and walked away quickly.", "I said sorry and walked a way quickly");
  same("I gotta work late. How about eight?", "I got to work late how about 8");
  same("Don't worry. I'm gonna be on time.", "don't worry I'm going to be on time");
  same("Slang is kind of hard. I mean, I don't always get it.", "slang is kinda hard I mean I don't always get it");
  same("Can't. Got to get up early tomorrow.", "can't gotta get up early tomorrow");
  same("It must have been you. Only you knew.", "it must've been you only you knew");
  same("I would have reported it. I couldn't live with myself.", "I would've reported it I couldn't live with myself");
  same("If she hadn't spoken up, we would still be in danger.", "if she had not spoken up we would still be in danger");
  same("Let me think. I don't know.", "lemme think I dunno");
  same("Change your password right now, and turn on two-step verification.", "change your password right now and turn on 2-step verification");
  same("Change your password right now, and turn on two-step verification.", "change your password right now and turn on two step verification");
  same("I used to feel self-conscious, but I've come out of my shell.", "I used to feel self conscious but I've come out of my shell");
  same("The data breach affected two million users.", "the data breach affected 2 million users");
  same("The data breach affected two million users.", "the data breach affected 2,000,000 users");
  same("We need five million to hire more people.", "we need 5,000,000 to hire more people");
  same("The city has a million people.", "the city has 1 million people");
  same("It cost three hundred million dollars.", "it cost $300 million");
  same("It cost three hundred million dollars.", "it cost 300,000,000 dollars");
  same("Seven billion people live on Earth.", "7 billion people live on earth");
  same("I wish I had traveled more in my twenties.", "I wish I had traveled more in my 20s");
  same("She started her company in her thirties.", "she started her company in her 30's");
  eq(norm("two thousand five hundred"), ["2500"], 'thousands still fold');
  eq(norm("twenty dollars"), ["20", "dollars"], 'twenty is not a decade');
  { const s4 = scoreSpeech("We need five million.", "we need 5 thousand"); if (s4.score === 100) { bad++; console.log('FAIL million and thousand must differ'); } }
  eq(kwCheck("it is fishing hackers are pretending to be the bank", "phishing/fishing/scam,hackers/someone,impersonating/pretending").map(x => x.ok), [true, true, true], 'kw phishing homophone');
  eq(kwCheck("it will not let me login", "log in/sign in").map(x => x.ok), [true], 'kw login');
  eq(kwCheck("I have not had a check up for years", "checkup").map(x => x.ok), [true], 'kw check up');
  eq(kwCheck("I would rather fly non stop", "nonstop/direct").map(x => x.ok), [true], 'kw non stop');
  eq(kwCheck("I do not know", "checkup,log in").map(x => x.ok), [false, false], 'kw still strict');
  { const s3 = scoreSpeech("I haven't had a checkup.", "I haven't had a check"); if (s3.score === 100) { bad++; console.log('FAIL half a compound must not count'); } }
  { const s2 = scoreSpeech("I used it every day.", "I use it every day"); if (s2.score === 100) { bad++; console.log('FAIL used/use without "to" must still differ'); } }
  eq(kwCheck("where is gate 12", "gate,twelve/where").map(x => x.ok), [true, true], 'kw gate 12');
  /* the hint beside a film is shown in parts (what to watch for, a correction, the task): no text may be lost,
     a label only counts at the start of a sentence, and every lesson's main film ends on its task;
     and a film's accent label is one the app can name */
  {
    const hp = new Function(src.slice(src.indexOf('function hintParts('), src.indexOf('const note = ')) + '; return hintParts;')();
    const root = require('path').join(__dirname, '../..'), read = f => JSON.parse(fs.readFileSync(require('path').join(root, f), 'utf8'));
    const lib = read('data/library.json'), mainOf = {}; read('data/index.json').stages.forEach(s => { mainOf[s.id] = s.v; });
    const bare = s => s.replace(/[\s：，]/g, '');
    for (const c of lib) {
      const ps = hp(c.focus), labels = ps.map(x => x[0]);
      if (bare(ps.map(([l, t]) => (l === '看點' ? '' : l) + t).join('')) !== bare(c.focus)) { bad++; console.log('FAIL hint parts lose text: lesson', c.stage, c.yt); }
      if (labels[0] !== '看點' || labels.some(l => !/^(看點|注意([兩三四五]處)?|練習|檢核)$/.test(l))) { bad++; console.log('FAIL hint part labels: lesson', c.stage, c.yt, labels.join('/')); }
      if (mainOf[c.stage] === c.yt && labels[labels.length - 1] !== (c.stage % 10 ? '練習' : '檢核')) { bad++; console.log('FAIL the main film of lesson ' + c.stage + ' does not end on its task: ' + labels.join('/')); }
      if (!['', 'US', 'UK', 'CA', 'MIX'].includes(c.acc || '')) { bad++; console.log('FAIL an accent the course no longer carries: lesson', c.stage, c.yt, c.acc); }   // British, American, Canadian, or both British and American
      const task = ps.find(x => x[0] === '練習' || x[0] === '檢核');   // corrections and viewing advice come before the task, never after it
      if (task && /(^|[。.?!）」…]\s?)注意([兩三四五]處)?[：，]|可以略過|可以跳過|以聽為主|聽大意就好|分兩次看|在課文裡/.test(task[1])) { bad++; console.log('FAIL something other than the task comes after the task: lesson', c.stage, c.yt); }
    }
    eq(hp('老師教五個練習：silence 和 RASA。'), [['看點', '老師教五個練習：silence 和 RASA。']], 'a label inside a sentence is not a part');
    eq(hp('先看 A。注意兩處：B 不對。練習：暫停後說 C。'), [['看點', '先看 A。'], ['注意兩處', 'B 不對。'], ['練習', '暫停後說 C。']], 'a hint in three parts');
    eq(hp('Say Sounds good. 注意，有一個字不對：X。'), [['看點', 'Say Sounds good.'], ['注意', '有一個字不對：X。']], 'a correction after an English sentence');
    eq(hp('先聽一遍。檢核：暫停後回答 Why do you want this job? 再說一個例子。'), [['看點', '先聽一遍。'], ['檢核', '暫停後回答 Why do you want this job? 再說一個例子。']], 'a checkpoint task');
  }
  console.log(bad ? bad + ' FAILED' : 'all text checks passed');
  process.exit(bad ? 1 : 0);
}
