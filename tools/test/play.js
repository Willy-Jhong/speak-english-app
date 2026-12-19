// The games, the day's challenge, the awards, the stars of a lesson and today's extra film, played in a browser from start to finish.
// usage: node play.js [dark]
const { open, voice, cards } = require('./harness.js');
const fails = [];
const check = (name, cond, extra = '') => { if (!cond) fails.push(name + ' ' + extra); console.log((cond ? 'ok   ' : 'FAIL ') + name + (extra ? '  ' + extra : '')); };
(async () => {
  const { b, p, errs, go } = await open({ dark: process.argv.includes('dark'), scale: 1, wait: 350 });
  await p.addInitScript(voice, 'ok');
  const { kindOf, answer } = cards(p);
  const main = () => p.locator('.stepnav .btn.primary');
  const text = async sel => (await p.locator(sel).first().innerText()).replace(/\s+/g, ' ').trim();
  const head = () => text('.qhead > span');
  const hash = () => p.evaluate(() => location.hash);
  const wordsNow = () => p.evaluate(() => JSON.parse(JSON.stringify(S.words)));
  // what a screen must never show: a stray value, or anything wider than the screen
  const look = async where => {
    const r = await p.evaluate(() => { const w = document.documentElement.clientWidth, m = document.body.innerText.match(/\bnull\b|\bundefined\b|\bNaN\b|\[object /); return { junk: m && m[0], wide: document.documentElement.scrollWidth > w || [...document.querySelectorAll('#app *')].filter(e => { const r = e.getBoundingClientRect(); return r.width > 0 && (r.right > w + 1 || r.left < -1) && !e.closest('.steps,.confetti,.hscroll'); }).slice(0, 3).map(e => e.tagName + '.' + e.className) }; });
    if (r.junk || r.wide === true || r.wide.length) check('nothing stray and nothing too wide at ' + where, false, JSON.stringify(r));
  };
  // the keys of the words whose record differs between two copies of the word book
  const changed = (a, c) => Object.keys(c).filter(k => JSON.stringify(a[k]) !== JSON.stringify(c[k]));
  // a miss in a game: the word is due today with nothing else about it changed, and no other word has moved since the copy `was`
  // (a word missed in an earlier game is already due today, and then nothing changes at all)
  const softly = (was, now, en) => { const ks = keysOf(en); return ks.length > 0 && ks.every(k => now[k].due === day && now[k].b === 2 && now[k].n === 2 && !now[k].e && !now[k].bad) && changed(was, now).every(k => ks.includes(k)); };

  /* ---------- a new learner: the games are closed, no award is announced ---------- */
  await go('home'); await p.click('text=直接從第 1 課開始'); await p.waitForTimeout(400);
  check('a new learner starts with no award, and none is announced', await p.evaluate(() => !!S.aw && Object.keys(S.aw).length === AWARDS.length && Object.values(S.aw).every(v => v === 0) && awardsNew().length === 0), await p.evaluate(() => JSON.stringify(S.aw)));
  check('home before any word is learned: no challenge in today\'s plan and no extra film, the games and the awards one tap away', await p.locator('.plan-today a[href="#play-daily"]').count() === 0 && await p.locator('.upnext.extra').count() === 0 && await p.locator('.list a[href="#play"]').count() === 1 && await p.locator('.list a[href="#awards"]').count() === 1);
  await go('play');
  check('games: closed until the first twelve words are learned', await p.locator('.list.games > .locked').count() === 5 && await p.locator('a[href^="#play-"]').count() === 0 && (await text('#app .notice')).includes('上完第 1 課的單字預習'), await text('#app .view'));
  await look('games, closed');
  await go('play-match'); await p.waitForTimeout(250);
  check('games: a game opened by its address goes back to the list while the games are closed', await hash() === '#play' && await p.locator('.list.games > .locked').count() === 5 && !(await p.evaluate(() => document.body.classList.contains('focus'))), await hash());
  await go('words');
  check('word book: the row to the games says how to open them', (await text('.list a[href="#play"]')).includes('上完第 1 課的單字預習就能玩'), await text('.list a[href="#play"]'));
  await go('awards');
  check('awards: nine kinds, none reached yet', await p.locator('.awards .aw').count() === 9 && await p.locator('.awards .aw.got').count() === 0 && (await text('.aw-sum .big-num')) === '0' && await p.locator('.aw-steps span.on').count() === 0 && await p.locator('.awards .bar i').count() === 9);
  await look('awards, none yet');

  /* ---------- a learner with the thirty-six words of lessons 1 to 3, each one not due for three days ---------- */
  const key = await p.evaluate(async () => {
    const key = { w: [], ph: [], g: { q: [] }, clash: [] };
    for (const id of [1, 2, 3]) {
      const s = await stageData(id);
      s.w.forEach(w => { addWord(id + ':' + w[0], w[0], w[2], w[3], 'stage:' + id); Object.assign(S.words[id + ':' + w[0]], { b: 2, n: 2, due: addDays(today(), 3) }); });
      S.done[id] = { date: today(), steps: 9, of: 9 }; S.prog[id] = STEPS.map(x => x[0]);
      key.w.push(...s.w); key.ph.push(...s.ph);
    }
    key.w.forEach((a, i) => key.w.forEach((c, j) => { if (i < j && pairClash(a, c)) key.clash.push(a[0] + '/' + c[0]); }));
    S.stage = 4; S.ob = 1; save(); return key;
  });
  const day = await p.evaluate(() => today()), keysOf = en => Object.keys(key.w.reduce((o, w, i) => (w[0] === en ? { ...o, [(1 + Math.floor(i / 12)) + ':' + en]: 1 } : o), {}));
  check('the test\'s learner: no two of the thirty-six words clash, so every board is full', key.clash.length === 0, key.clash.join(' '));
  await go('play');
  check('games: open with thirty-six words: the day\'s challenge on top, five games, no best kept yet', await p.locator('a.callout[href="#play-daily"]').count() === 1 && (await p.$$eval('.list.games > a', as => as.map(a => a.getAttribute('href')))).join() === '#play-match,#play-cloze,#play-build,#play-speed,#play-spell'
    && await p.locator('.pill.best').count() === 0 && await p.locator('.list.games > .locked').count() === 0 && await p.locator('.list a[href="#awards"]').count() === 1);
  await look('games, open');
  await go('play-nothing'); await p.waitForTimeout(250);
  check('games: an address that names no game goes back to the list', await hash() === '#play');

  /* ---------- pairs ---------- */
  await go('play-match');
  check('pairs: a game against the clock waits for the learner to start it', await p.locator('[data-go]').count() === 1 && await p.locator('.q').count() === 0 && await p.locator('.stepnav .btn').count() === 0 && await p.evaluate(() => document.body.classList.contains('focus')));
  await look('pairs, before the start');
  const book0 = await wordsNow();
  await p.locator('[data-go]').click(); await p.waitForTimeout(200);
  check('pairs: twelve words on two boards, and the button that moves on waits at the foot of the screen', (await head()) === 'Q 01–06 / 12' && await kindOf() === 'match' && await p.locator('.q .mt.en').count() === 6 && await main().isDisabled() && (await main().innerText()).includes('下一題'), await head());
  await look('pairs, first board');
  await answer(key);
  check('pairs: a board without a miss says so and opens the way on', (await text('.q .fb.good strong')) === '6 組都一次配對' && !(await main().isDisabled()));
  await main().click(); await p.waitForTimeout(150);
  check('pairs: the second board is the last card', (await head()) === 'Q 07–12 / 12' && (await main().innerText()).includes('看結果'), await head());
  await answer(key); await main().click(); await p.waitForTimeout(350);
  const g1 = await p.evaluate(() => S.game.match), r1 = await text('.result');
  check('pairs: a clean game is timed and kept as the best', r1.includes('答對 12 / 12') && /用時 00:\d\d・最佳 00:\d\d/.test(r1) && !r1.includes('新的最佳紀錄') && g1.n === 1 && g1.best >= 0 && g1.best < 60 && await p.locator('.result [data-again].primary').count() === 1 && await p.locator('.result a[href="#play"]').count() === 1 && await p.locator('.stepnav .btn').count() === 0, r1);
  const prize1 = (await p.locator('.result .prize').allInnerTexts()).join(' ').replace(/\s+/g, ' ');
  check('awards: the steps reached since the last card are named on this one, on one slip', await p.locator('.result .prize').count() === 1 && prize1.includes('新獎項 2 個') && prize1.includes('完成的課 1 課') && prize1.includes('三星課 1 課'), prize1);
  check('pairs: right answers in a game change nothing in the word book', JSON.stringify(await wordsNow()) === JSON.stringify(book0));
  await look('pairs, result');
  // again, with one word mismatched: no record, and the word is only brought back today
  await p.locator('.result [data-again]').click(); await p.waitForTimeout(200);
  const missed = (await p.locator('.q .mt.en[data-i="0"]').innerText()).trim();
  await answer(key, 'wrong');
  check('pairs: a mismatched word is named, and in a game it is put into today\'s review', (await text('.q .fb.bad strong')) === '配錯過 1 個字' && (await text('.q .fb.bad')).includes(missed + '。已排進今天的複習'), await text('.q .fb'));
  await main().click(); await p.waitForTimeout(150); await answer(key); await main().click(); await p.waitForTimeout(350);
  const g2 = await p.evaluate(() => S.game.match), r2 = await text('.result'), book1 = await wordsNow(), ch1 = changed(book0, book1);
  check('pairs: a game with a miss is no record', r2.includes('答對 11 / 12') && r2.includes('全部一次配對才算紀錄') && /・最佳 00:\d\d/.test(r2) && g2.n === 2 && g2.best === g1.best && await p.locator('.result .prize').count() === 0, r2);
  check('pairs: the miss brings that one word back today and changes nothing else about it', ch1.join() === keysOf(missed).join() && softly(book0, book1, missed), ch1.join() + ' ' + JSON.stringify(ch1.map(k => book1[k])));

  /* ---------- a still with a gap ---------- */
  await go('play-cloze'); await p.waitForTimeout(250);
  await p.waitForFunction(() => { const im = document.querySelector('.q .cz img'); return im && im.complete && im.naturalWidth > 0; }, null, { timeout: 4000 }).catch(() => { });
  check('stills: eight of the learner\'s words, each as a photograph with a gap in its line', (await head()) === 'Q 01 / 08' && await kindOf() === 'cloze' && await p.evaluate(() => { const im = document.querySelector('.q .cz img'); return im.complete && im.naturalWidth > 0 && document.querySelectorAll('.q .cz .gap').length >= 1 && document.querySelectorAll('.q .opt').length === 4; }) && await main().isDisabled(), await head());
  await look('stills, first card');
  const stills = []; let missedStill = '';
  for (let i = 0; i < 8; i++) { const a = await answer(key, i === 1 ? 'wrong' : 'right'); stills.push(a); if (i === 1) { missedStill = a; check('stills: a wrong answer shows the word in its place', (await text('.q .fb.bad strong')) === '正確答案：' + a && await p.locator('.q .cz .gap.in').count() >= 1); } await main().click(); await p.waitForTimeout(120); }
  await p.waitForTimeout(250);
  const r3 = await text('.result'), book2 = await wordsNow(), ch2 = changed(book1, book2);
  check('stills: every answer could be told from the lessons, and the eight words differ', stills.every(Boolean) && new Set(stills).size === 8, stills.join());
  check('stills: seven of eight, kept as the best', r3.includes('答對 7 / 8') && r3.includes('最佳 7 / 8') && JSON.stringify(await p.evaluate(() => S.game.cloze)) === '{"n":1,"best":7,"of":8}', r3);
  check('stills: the word answered wrong comes back today, and no other word moves', softly(book1, book2, missedStill), missedStill + ' | ' + ch2.join());

  /* ---------- a sentence to put back in order ---------- */
  await go('play-build'); await p.waitForTimeout(450);
  const tiles = () => p.evaluate(() => [...document.querySelectorAll('.q .tiles .tile')].sort((a, c) => a.dataset.k - c.dataset.k).map(t => t.textContent));
  const bw = await tiles(), odd = bw.findIndex((w, i) => i > 0 && w !== bw[0]), wrongOrder = [odd, ...bw.map((_, k) => k).filter(k => k !== odd)];
  check('sentences: five of the sentences the learner has met, the first one as tiles', (await head()) === 'Q 01 / 05' && await kindOf() === 'build' && bw.length >= 3 && bw.length <= 10 && odd > 0 && await main().isDisabled(), (await head()) + ' ' + bw.join(' '));
  await look('sentences, first card');
  for (let t = 0; t < 3; t++) { for (const k of wrongOrder) await p.locator(`.q .tiles .tile[data-k="${k}"]`).click(); await p.waitForTimeout(700); }
  const told = await p.evaluate(() => { const f = document.querySelector('.q .fb'), s = f.querySelector('strong'); return { cls: f.className, head: s.textContent, line: s.nextElementSibling ? s.nextElementSibling.textContent : '', hid: document.querySelector('.q .build.all').hidden && document.querySelector('.q .tiles').hidden }; });
  check('sentences: after three wrong orders the sentence is shown', told.cls === 'fb bad' && told.head === '正確的句子' && told.hid && (await p.evaluate(t => tileWords(t).join(' '), told.line)) === bw.join(' ') && !(await main().isDisabled()), JSON.stringify(told));
  await main().click(); await p.waitForTimeout(150);
  for (let i = 1; i < 5; i++) { await answer(key); if (i === 1) check('sentences: put in order at the first try', (await text('.q .fb.good strong')) === '一次就排對' && await p.locator('.q .build.all.done').count() === 1); await main().click(); await p.waitForTimeout(150); }
  await p.waitForTimeout(250);
  const r4 = await text('.result');
  check('sentences: four of five, kept as the best', r4.includes('答對 4 / 5') && r4.includes('最佳 4 / 5') && JSON.stringify(await p.evaluate(() => S.game.build)) === '{"n":1,"best":4,"of":5}', r4);

  /* ---------- letters to spell ---------- */
  await go('play-spell'); await p.waitForTimeout(300);
  check('spelling: eight words', (await head()) === 'Q 01 / 08' && await kindOf() === 'spell', await head());
  await look('spelling, first card');
  const spelled = [];
  for (let i = 0; i < 8; i++) {
    const sp = await p.evaluate(() => { const ts = [...document.querySelectorAll('.q .tiles .tile')], by = ts.slice().sort((a, c) => a.dataset.k - c.dataset.k), o = ts.find(t => t.textContent !== by[0].textContent); return { word: by.map(t => t.textContent).join(''), order: ts.map(t => +t.dataset.k), cells: document.querySelectorAll('.q .spell .sp-c').length, zh: document.querySelector('.q .stem').textContent, other: o ? o.dataset.k : '' }; });
    const slips = i < 3 && sp.other ? i + 1 : 0; spelled.push(sp.word);
    if (!(key.w.some(w => w[0] === sp.word && w[2] === sp.zh) && sp.cells === sp.word.length && sp.order.some((x, k) => x !== k) && /^[a-z]{3,10}$/.test(sp.word))) check('spelling: the card shows a word of the learner\'s by its meaning, its letters out of order', false, JSON.stringify(sp));
    for (let n = 0; n < slips; n++) { await p.locator(`.q .tiles .tile[data-k="${sp.other}"]`).click(); await p.waitForTimeout(60); }
    if (slips < 3) for (let k = 0; k < sp.word.length; k++) await p.locator(`.q .tiles .tile[data-k="${k}"]`).click();
    await p.waitForTimeout(80);
    const fb = await p.evaluate(() => { const f = document.querySelector('.q .fb'), s = f.querySelector('strong'); return { cls: f.className, head: s.textContent, more: s.nextElementSibling.textContent, cells: [...document.querySelectorAll('.q .spell .sp-c')].map(c => c.textContent).join(''), told: document.querySelectorAll('.q .spell .sp-c.told').length, off: document.querySelector('.q .tiles').hidden }; });
    const want = [['fb good', '一次就拼對'], ['fb good', '拼出來了，中間點錯 1 次'], ['fb bad', '拼出來了，中間點錯 2 次'], ['fb bad', '正確的拼法：' + sp.word]][slips];
    check(`spelling: ${['no slip', 'one slip is forgiven', 'two slips count as a miss', 'after three slips the word is shown'][slips]} (#${i + 1})`, fb.cls === want[0] && fb.head === want[1] && fb.more === `${sp.word}　${sp.zh}` && fb.cells === sp.word && fb.off && fb.told === (slips === 3 ? sp.word.length : 0) && !(await main().isDisabled()), JSON.stringify(fb));
    if (i === 2) await look('spelling, the word shown');
    await main().click(); await p.waitForTimeout(120);
  }
  await p.waitForTimeout(250);
  const r5 = await text('.result');
  check('spelling: six of eight different words, kept as the best', new Set(spelled).size === 8 && r5.includes('答對 6 / 8') && r5.includes('最佳 6 / 8') && JSON.stringify(await p.evaluate(() => S.game.spell)) === '{"n":1,"best":6,"of":8}', r5);

  /* ---------- the quick round (eight seconds here instead of sixty) ---------- */
  await p.evaluate(() => { SPEED_SECS = 8; });
  await go('play-speed');
  check('quick round: waits for the learner to start it', await p.locator('[data-go]').count() === 1 && await p.locator('.q').count() === 0);
  const book3 = await wordsNow();
  await p.locator('[data-go]').click(); await p.waitForTimeout(120);
  check('quick round: a clock, a count and the first question', (await p.locator('.speed-h .num').allInnerTexts()).join() === '8,0' && await p.locator('.q .opt').count() === 4 && await p.locator('.stepnav .btn').count() === 0, (await p.locator('.speed-h .num').allInnerTexts()).join());
  await look('quick round');
  let slow = '';
  for (const how of ['right', 'right', 'wrong']) {
    await p.waitForSelector('.q .opt:not([disabled])', { timeout: 3000 });
    const stem = await text('.q .stem'), a = await answer(key, how);
    if (a == null) check('quick round: the answer of every question can be told', false, stem);
    if (how === 'wrong') slow = (stem.match(/「(.+)」是什麼意思/) || [])[1] || '';
  }
  check('quick round: right answers are counted as they are given', (await p.locator('.speed-h .num').nth(1).innerText()) === '2');
  await p.waitForSelector('.result', { timeout: 12000 });
  const r6 = await text('.result'), book4 = await wordsNow(), ch4 = changed(book3, book4);
  check('quick round: when the time is up the count is shown and kept as the best', (await text('.result-big')) === '2' && r6.includes('8 秒答對 2 題') && r6.includes('最佳紀錄 2 題・共答 3 題') && JSON.stringify(await p.evaluate(() => S.game.speed)) === '{"n":1,"best":2}' && await p.locator('.q').count() === 0 && await p.locator('.result [data-again].primary').count() === 1, r6);
  check('quick round: the word answered wrong is listed and comes back today, and no other word moves', !!slow && (await text('.result .missed')).includes(slow) && softly(book3, book4, slow), slow + ' | ' + ch4.join());
  await look('quick round, result');
  // a round with no answer keeps the best; a round that is left stops its clock and counts for nothing
  await p.evaluate(() => { SPEED_SECS = 2; });
  await p.locator('.result [data-again]').click(); await p.waitForSelector('.result', { timeout: 6000 });
  check('quick round: a round with no answer leaves the best as it was', (await text('.result-big')) === '0' && (await text('.result')).includes('最佳紀錄 2 題・共答 0 題') && JSON.stringify(await p.evaluate(() => S.game.speed)) === '{"n":2,"best":2}', await text('.result'));
  await p.locator('.result [data-again]').click(); await p.waitForTimeout(150); await go('play'); await p.waitForTimeout(2600);
  check('quick round: a round that is left stops its clock and counts for nothing', await p.evaluate(() => S.game.speed.n) === 2 && await p.locator('.result').count() === 0 && await hash() === '#play');
  await p.evaluate(() => { SPEED_SECS = 60; });

  /* ---------- the day's challenge ---------- */
  const dailyNow = async () => { await p.waitForSelector('.q .match'); return { head: await head(), words: (await p.$$eval('.q .mt.en', es => es.map(e => e.textContent.trim()))).sort().join() }; };
  await go('play-daily'); const d1 = await dailyNow();
  await go('play'); await go('play-daily'); const d2 = await dailyNow();
  check('challenge: twelve points, and the same cards however often it is opened that day', d1.head === 'Q 01–06 / 12' && d2.head === d1.head && d2.words === d1.words && d1.words.split(',').length === 6, JSON.stringify([d1, d2]));
  await look('challenge, first card');
  const dk = [];
  for (let n = 0; n < 20 && await p.locator('.q').count(); n++) { dk.push(await kindOf()); if (await answer(key) == null) check('challenge: the answer of every card can be told', false, await text('.q')); await main().click(); await p.waitForTimeout(150); }
  await p.waitForTimeout(250);
  const r7 = await text('.result');
  check('challenge: a board, four stills and two sentences', dk.join() === 'match,cloze,cloze,cloze,cloze,build,build', dk.join());
  check('challenge: done for the day, with the way home first', r7.includes('答對 12 / 12') && r7.includes('連續 1 天完成每日挑戰') && JSON.stringify(await p.evaluate(() => S.daily[today()])) === '[12,12]' && await p.locator('.result a.primary[href="#home"]').count() === 1 && await p.locator('.result [data-again]:not(.primary)').count() === 1
    && (await text('.result .prize')).includes('每日挑戰 1 天'), r7);
  await look('challenge, result');
  await go('play');
  check('games: the list says the challenge is done, and shows the best of every game played', (await text('a.card[href="#play-daily"]')).includes('今天的每日挑戰完成了') && (await text('a.card[href="#play-daily"]')).includes('答對 12 / 12・連續 1 天') && await p.locator('a.callout').count() === 0
    && /^最佳 00:\d\d,最佳 7 \/ 8,最佳 4 \/ 5,最佳 2 題,最佳 6 \/ 8$/.test((await p.locator('.list.games .pill.best').allInnerTexts()).join()), (await p.locator('.list.games .pill.best').allInnerTexts()).join());
  await look('games, with bests');
  await go('home');
  check('home: the challenge is ticked off in today\'s plan', (await text('.plan-today > a.ok[href="#play"]')).includes('每日挑戰') && (await text('.plan-today > a.ok[href="#play"]')).includes('完成・答對 12 / 12') && await p.locator('.plan-today a[href="#play-daily"]').count() === 0, await text('.plan-today'));
  await go('play-daily');
  check('challenge: opened again it says it is done, and offers the other games first', (await text('.result')).includes('今天的挑戰完成了') && (await text('.result')).includes('答對 12 / 12・連續 1 天') && await p.locator('.result a.primary[href="#play"]').count() === 1 && await p.locator('.q').count() === 0);
  await p.locator('.result [data-again]').click(); await p.waitForSelector('.q .match');
  for (let n = 0; n < 20 && await p.locator('.q').count(); n++) { await answer(key, n === 1 ? 'wrong' : 'right'); await main().click(); await p.waitForTimeout(150); }
  await p.waitForTimeout(250);
  check('challenge: played again with a miss, the day keeps its better result', (await text('.result')).includes('答對 11 / 12') && JSON.stringify(await p.evaluate(() => S.daily[today()])) === '[12,12]', await text('.result'));
  check('challenge: days in a row are counted back from today, or from yesterday while today is open', await p.evaluate(() => { const t = today(), keep = S.daily; S.daily = { [t]: [12, 12], [addDays(t, -1)]: [9, 12], [addDays(t, -3)]: [9, 12] }; const a = dailyRun(); delete S.daily[t]; const c = dailyRun(); delete S.daily[addDays(t, -1)]; const d = dailyRun(); S.daily = keep; return [a, c, d].join(); }) === '2,1,0');

  /* ---------- awards ---------- */
  await go('awards');
  const st = await p.evaluate(() => awardState().map(a => [a.k, a.v, a.tier]));
  check('awards: every kind shows its count and the steps reached', await p.locator('.awards .aw').count() === 9 && await p.locator('.awards .aw.got').count() === st.filter(a => a[2]).length && +(await text('.aw-sum .big-num')) === st.reduce((a, x) => a + x[2], 0)
    && (await p.$$eval('.awards .aw', els => els.map(e => e.querySelectorAll('.aw-steps span.on').length))).join() === st.map(a => a[2]).join() && st.find(a => a[0] === 'lessons')[2] === 1 && st.find(a => a[0] === 'stars')[2] === 1 && st.find(a => a[0] === 'daily')[2] === 1, JSON.stringify(st));
  await look('awards');
  const once = await p.evaluate(() => { for (let id = 4; id <= 10; id++) S.done[id] = { date: today(), steps: 9, of: 9 }; S.stage = 11; save(); return [awardsNew().map(prizeText).join(), awardsNew().length]; });
  check('awards: a step is named once, when it is reached', once[0] === '完成的課 10 課,三星課 5 課' && once[1] === 0, JSON.stringify(once));
  await p.evaluate(() => { for (let id = 11; id <= 20; id++) S.done[id] = { date: today(), steps: 9, of: 9 }; S.stage = 21; save(); });
  await go('home'); await p.waitForSelector('.toast', { timeout: 3000 }).catch(() => { });
  check('home: steps reached where no card says so are told by a note', await p.locator('.toast').count() === 1 && (await text('.toast')) === '拿到 2 個新獎項' && (await text('.list a[href="#awards"]')).includes('已得'), await p.locator('.toast').allInnerTexts().then(a => a.join('|')));
  await p.waitForTimeout(2800); await go('map'); await go('home'); await p.waitForTimeout(700);
  check('home: and only once', await p.locator('.toast').count() === 0);
  await go('report');
  check('report: the awards are one tap away', await p.locator('.list a[href="#awards"]').count() === 1 && (await text('.list a[href="#awards"]')).includes('已得'));

  /* ---------- the stars of a lesson ---------- */
  const stars = await p.evaluate(() => {
    const keep = S.qs; S.qs = { 50: { words: 90, phrases: 80, grammar: 90 }, 51: { words: 70, phrases: 60, grammar: 70 }, 52: { words: 50 } };
    const out = [lessonStars(50, 9, 9), lessonStars(50, 8, 9), lessonStars(50, 7, 9), lessonStars(50, 6, 9), lessonStars(51, 9, 9), lessonStars(52, 9, 9), lessonStars(53, 9, 9), lessonStars(53, 10, 10), quizAvg(50), quizAvg(53)];
    S.qs = keep; S.done[2].stars = 2; S.done[3] = { date: today(), steps: 6, of: 9 }; save();
    return out.join() + ' | ' + [1, 2, 3, 4].map(starsOf).join();
  });
  check('stars: three for every step and 85 points, two for at most two steps skipped and 65 points, one otherwise; a lesson from before the quizzes were scored goes by its steps', stars === '3,2,2,1,2,1,3,3,87, | 3,2,1,3', stars);
  await go('map'); await p.waitForTimeout(200);
  const mapStars = await p.$$eval('a.lrow', rows => rows.slice(0, 4).map(r => r.querySelectorAll('.lstate .stars span.on').length + '/' + r.querySelectorAll('.lstate .stars span').length).join());
  check('map: a finished lesson shows its stars', mapStars === '3/3,2/3,1/3,3/3', mapStars);
  await look('map');
  await go('stage-2'); await p.waitForTimeout(300);
  check('cover: a finished lesson shows its stars', await p.locator('.cover-meta .pill .stars span.on').count() === 2 && await p.locator('.cover-meta .pill .stars span').count() === 3);
  await go('stage-21'); await p.waitForTimeout(300);
  check('cover: a lesson not finished yet shows none', await p.locator('.cover-meta').count() === 1 && await p.locator('.cover-meta .stars').count() === 0);
  // lesson 1 was finished before lessons had stars (it shows three, by its steps); done again with poor quizzes it keeps them
  await p.evaluate(() => { S.done[1] = { date: today(), steps: 9, of: 9 }; S.prog[1] = STEPS.map(x => x[0]); S.qs = Object.assign(S.qs || {}, { 1: { words: 40, phrases: 40, grammar: 40 } }); save(); });
  await go('stage-1'); await p.waitForTimeout(300);
  await p.locator('.cues button').last().click(); await p.waitForTimeout(300); await main().click(); await p.waitForTimeout(700);
  check('stars: a lesson done again keeps its best, also one finished before lessons had stars', await p.evaluate(() => S.done[1].stars === 3 && quizAvg(1) === 40 && lessonStars(1, 9, 9) === 1) && await p.locator('.result .stars span.on').count() === 3 && (await text('.result .strip.fin')).includes('40'), await p.evaluate(() => JSON.stringify(S.done[1])) + ' ' + await text('.result .strip.fin'));

  /* ---------- today's extra film ---------- */
  await go('home'); await p.waitForSelector('.upnext.extra', { timeout: 4000 }).catch(() => { });
  const ex = await p.evaluate(async () => { const x = S.extra, s = x && x.c ? await stageData(x.id) : null; return x && x.c ? { d: x.d, id: x.id, yt: x.c.yt, title: x.c.title, done: !!S.done[x.id], main: s.clips[s.main || 0].yt, inLesson: s.clips.some(c => c.yt === x.c.yt), seen: !!(S.lib || {})[x.c.yt] } : null; });
  check('extra film: one film a day from a finished lesson, never its main film and never one already seen', !!ex && ex.d === day && ex.done && ex.inLesson && ex.yt !== ex.main && !ex.seen && await p.locator('.upnext.extra').count() === 1 && (await text('.upnext.extra .eyebrow')) === `第 ${ex.id} 課的延伸影片` && (await text('.upnext.extra .lt')) === ex.title.replace(/\s+/g, ' ').trim(), JSON.stringify(ex));
  await look('home, with the extra film');
  const films0 = await p.evaluate(() => filmsSeen());
  await p.locator('.upnext.extra').click(); await p.waitForTimeout(500);
  check('extra film: a tap opens the library with that film playing, and it counts as seen', await hash() === '#lib' && await p.locator('.video').count() === 1 && await p.evaluate(yt => S.lib[yt] === 1, ex.yt) && await p.evaluate(() => filmsSeen()) === films0 + 1);
  await go('home'); await p.waitForSelector('.upnext.extra', { timeout: 4000 }).catch(() => { });
  check('extra film: the same film stays for the day, ticked once it was opened', await p.evaluate(() => S.extra.c.yt) === ex.yt && await p.locator('.upnext.extra .state.done').count() === 1);
  const next = await p.evaluate(async () => { S.extra.d = addDays(today(), -1); const x = await extraPick(); return x ? x.c.yt : ''; });
  check('extra film: the next day brings another one', !!next && next !== ex.yt, next);

  const real = errs.filter(e => !/youtube|ytimg|fonts|ERR_|net::|Failed to load resource/i.test(e));
  check('no page errors', real.length === 0, JSON.stringify(real));
  console.log(fails.length ? '\nFAILED ' + fails.length + '\n' + fails.join('\n') : '\nALL PASSED');
  await b.close(); process.exit(fails.length ? 1 : 0);
})().catch(e => { console.error('FATAL', e); process.exit(2); });
