// End-to-end walk: first run, placement, whole lessons through the dock (with a video, without one, and a checkpoint),
// reviews, every lesson's every step, and a consistency check of the lesson content.
// usage: node walk.js [dark] [sr] [noshots] [full=61-80 | full=1-20,87-94,101] [nosweep]
const { open, seed, voice, cards, SP } = require('./harness.js');
const fs = require('fs'), path = require('path');
const OUT = SP + 'shots/'; fs.mkdirSync(OUT, { recursive: true });
const args = process.argv.slice(2), dark = args.includes('dark'), sr = args.includes('sr'), noshots = args.includes('noshots');
const tag = (dark ? 'd' : 'l') + (sr ? 's' : '');
const fails = [];
const check = (name, cond, extra = '') => { if (!cond) fails.push(name + ' ' + extra); console.log((cond ? 'ok   ' : 'FAIL ') + name + (extra ? '  ' + extra : '')); };
(async () => {
  const { b, p, errs, go } = await open({ dark, scale: +(process.env.SCALE || 1), noSR: !sr, wait: 450 });
  if (sr) await p.addInitScript(() => {
    window.SpeechRecognition = window.webkitSpeechRecognition = class { start() { this._t = setTimeout(() => { const t = window.__say || ''; if (t) this.onresult && this.onresult({ resultIndex: 0, results: [Object.assign([{ transcript: t }], { isFinal: true })] }); this.onend && this.onend(); }, 250); } stop() { clearTimeout(this._t); this.onend && this.onend(); } };
  });
  // a stand-in voice: what the page asks the phone to say is written down, so that a play button can be checked without sound
  await p.addInitScript(voice, 'ok');
  // every stop checks that nothing lies over a control (each one is brought to the middle of the screen and the point at its
  // centre is asked what is there), and presses the play buttons on screen to see that each one speaks
  let tapStops = 0, tapped = 0, played = 0;
  const taps = async where => {
    const r = await p.evaluate(() => {
      const bad = [], sx = scrollX, sy = scrollY, strips = [...document.querySelectorAll('.hscroll')].map(e => [e, e.scrollLeft]);
      const name = el => ((el.getAttribute && el.getAttribute('aria-label')) || el.innerText || '').trim().replace(/\s+/g, ' ').slice(0, 24) || (el.className && el.className.baseVal !== undefined ? el.className.baseVal : el.className) || el.tagName;
      let n = 0;
      for (const el of document.querySelectorAll('button, a[href], input, select, textarea, summary')) {
        const cs = getComputedStyle(el);
        if (el.disabled || el.closest('[hidden]') || cs.display === 'none' || cs.visibility === 'hidden') continue;
        const shut = el.closest('details:not([open])'); if (shut && el.closest('summary') !== shut.querySelector('summary')) continue;   // folded away
        el.scrollIntoView({ block: 'center', inline: 'center', behavior: 'instant' });
        const b = el.getBoundingClientRect(); if (b.width < 2 || b.height < 2) continue;
        if (cs.pointerEvents === 'none') { if (!el.matches('.tile.in')) bad.push(name(el) + ' takes no taps'); continue; }
        const x = Math.min(Math.max(b.left + b.width / 2, 0), innerWidth - 1), y = Math.min(Math.max(b.top + b.height / 2, 0), innerHeight - 1), hit = document.elementFromPoint(x, y);
        n++;
        if (!hit || !(hit === el || el.contains(hit))) bad.push(name(el) + ' is under ' + (hit ? name(hit) : 'nothing'));
      }
      strips.forEach(([e, l]) => e.scrollLeft = l); scrollTo(sx, sy);
      return { bad, n };
    });
    tapStops++; tapped += r.n;
    if (r.bad.length) check('every control can be tapped at ' + where, false, r.bad.slice(0, 6).join(' | '));
    for (const sel of ['[aria-label="播放發音"]', '[aria-label="播放示範"]', '[aria-label="慢速播放"]']) {
      const bs = p.locator(sel + ':visible'), n = Math.min(await bs.count(), 3);
      for (let i = 0; i < n; i++) {
        const before = await p.evaluate(() => window.__spoken.length);
        try { await bs.nth(i).click({ timeout: 1500 }); } catch (e) { check('a play button can be pressed at ' + where, false, sel + ' #' + (i + 1) + ': ' + String(e.message).split('\n')[0]); continue; }
        played++;   // a line that cuts another off is held back for a moment, so the voice is given time to be asked
        try { await p.waitForFunction(n => window.__spoken.length > n, before, { timeout: 800 }); } catch (e) { check('a play button speaks at ' + where, false, sel + ' #' + (i + 1)); }
      }
    }
  };
  // every stop also checks that no stray value was printed into the page
  const junk = async where => { const m = (await p.evaluate(() => document.body.innerText)).match(/\bnull\b|\bundefined\b|\bNaN\b|\[object /); if (m) check('no stray text at ' + where, false, m[0]); await taps(where); };
  const shot = async (name, full = false) => { await junk(name); if (!noshots) await p.screenshot({ path: OUT + 'w_' + name + '_' + tag + '.png', fullPage: full }); };
  const main = () => p.locator('.stepnav .btn.primary');
  const mainText = async () => (await main().innerText()).trim();
  // type a sentence into recorder k (the last one when k is not given); the typing row is folded away wherever the browser has a microphone
  const typeIn = async (text, k) => {
    const r = k == null ? p.locator('.rec').last() : p.locator('.rec').nth(k);
    if (!(await r.locator('.typerow').isVisible())) await r.locator('[aria-label="改用打字"]').click();
    await r.locator('.typerow input').fill(text); await r.locator('.typerow .btn').click();
  };
  // say a sentence: with the stand-in recogniser press the mic, otherwise type it
  const say = async text => {
    if (sr) { await p.evaluate(t => window.__say = t, text); await p.locator('.mic').last().click(); await p.waitForTimeout(420); }
    else { await typeIn(text); await p.waitForTimeout(120); }
  };
  const data = id => p.evaluate(id => stageData(id), id);
  const { kindOf, answer } = cards(p);     // answers the card on screen, whichever kind it is: four options, pairs, a still with a gap, tiles
  const spokenFrom = async n => { await p.waitForFunction(n => window.__spoken.length > n, n, { timeout: 3000 }).catch(() => { }); return p.evaluate(n => window.__spoken.slice(n), n); };

  /* ---------- first run ---------- */
  await go('home');
  check('first run shows welcome', await p.locator('.welcome').count() === 1);
  check('welcome hides chrome', await p.evaluate(() => document.body.classList.contains('focus')));
  await shot('welcome');
  await p.click('text=直接從第 1 課開始'); await p.waitForTimeout(400);
  check('home after welcome', await p.locator('.hero').count() === 1);
  check('home hero has subtitle', (await p.locator('.sub-en').innerText()).length > 3);
  await p.waitForSelector('.wcard');
  check('home: the lesson\'s words, this week, coming lessons, level pass, skills and themes are all there', await p.locator('.wcard').count() === 12 && await p.locator('.week-bars .wb').count() === 7 && await p.locator('.ncard').count() === 6 && await p.locator('.pass').count() === 1 && await p.locator('.eq-c').count() === 5 && await p.locator('.tcard').count() >= 10);
  check('home: today\'s plan is the whole of lesson 1, and lesson 2 falls on tomorrow', await p.locator('.plan-today > *').count() === 1 && (await p.locator('.plan-today > a[href="#stage-1"]').innerText()).includes('整課 9 步') && (await p.locator('.plan-cap').innerText()).includes('每天 60 分鐘')
    && (await p.locator('.ncard .when').first().innerText()).startsWith('明天') && (await p.locator('.rings .ring-in .small').first().innerText()).includes('60'), (await p.locator('.plan-today').innerText()).replace(/\s+/g, ' ') + ' | ' + await p.locator('.ncard .when').first().innerText());
  // a lesson whose words have photographs shows them as a row of stills; one without keeps the text cards
  const pics1 = await p.evaluate(async () => (await stageData(1)).w.filter(w => w[5]).length);
  await p.waitForTimeout(400);
  check('home: the lesson\'s words are stills when they have photographs', pics1 >= 6
    ? await p.locator('.wgrid.stills .wcard.pic').count() === 12 && await p.locator('.wgrid.stills .wcard.pic img').count() === pics1 && await p.evaluate(() => { const im = document.querySelector('.wcard.pic img'); return im.complete && im.naturalWidth > 0; })
    : await p.locator('.wcard.pic').count() === 0, pics1 + ' photographs in lesson 1');
  check('home: no word on a small card is broken or cut off', await p.evaluate(() => [...document.querySelectorAll('.wcard-w')].every(e => e.scrollWidth <= e.clientWidth && e.style.overflowWrap !== 'anywhere')));
  await shot('home_new', true);

  /* ---------- lesson 1, start to finish ---------- */
  await p.locator('.hero .btn.primary').click(); await p.waitForTimeout(600);
  const st = await data(1);
  const names = await p.$$eval('.cues button .li-t', bs => bs.map(x => x.textContent));
  console.log('STEPS', names.join(' | '));
  check('lesson opens on its cover with 9 steps', names.length === 9, String(names.length));
  check('cover: start button', (await mainText()).includes('開始上課'), await mainText());
  check('cover: every step says what it holds, and the words and the pattern are previewed', await p.locator('.cues button .li-s').count() === 9 && await p.locator('.wchip').count() === st.w.length && await p.locator('.lbody .formula span').count() >= 2);
  await shot('cover', true);
  await main().click(); await p.waitForTimeout(400);
  // words
  check('words: dock says next word', (await mainText()).startsWith('下一個單字'), await mainText());
  await shot('words0');
  await p.click('text=看意思'); await p.waitForTimeout(250);
  await say(st.w[0][3]); await shot('words1');
  check('words: score shown', await p.locator('.scorebox').count() === 1);
  check('words: score shows the sentence as written', (await p.locator('.scorebox .w-ok').allInnerTexts()).join(' ') === st.w[0][3], (await p.locator('.scorebox .w-ok').allInnerTexts()).join(' '));
  await main().click(); await p.waitForTimeout(120);
  check('words: back button appears on 2nd word', await p.locator('.stepnav .back-btn').count() === 1);
  await p.locator('.stepnav .back-btn').click(); await p.waitForTimeout(120);
  check('words: back returns to word 1', (await p.locator('.flash .wno').first().innerText()).includes('01'));
  for (let i = 0; i < st.w.length - 1; i++) { await main().click(); await p.waitForTimeout(60); }
  check('words: last word offers quiz', (await mainText()).startsWith('做小測驗'), await mainText());
  await main().click(); await p.waitForTimeout(250);
  check('quiz: next disabled before answering', await main().isDisabled());
  /* the quiz: the twelve words on two boards of six pairs, then six of them once more, each in another way */
  const board = () => p.evaluate(() => {
    const ts = [...document.querySelectorAll('.q .match > .mt')], txt = e => e.textContent.replace(/\s+/g, ' ').trim(), heads = [...document.querySelectorAll('.qhead > span')].map(txt), pairs = [];
    ts.filter(e => e.matches('.en')).forEach(e => { pairs[+e.dataset.i] = [txt(e), txt(ts.find(z => z.matches('.zh') && z.dataset.i === e.dataset.i))]; });
    return { no: heads[0], right: heads[heads.length - 1], pairs, cols: ts.every((e, k) => e.matches(k % 2 ? '.zh' : '.en')), beside: ts.filter((e, k) => k % 2 === 0 && ts[k + 1].dataset.i === e.dataset.i).length };
  });
  const isWord = ([en, zh]) => st.w.some(w => w[0] === en && w[2] === zh);
  const b1 = await board();
  check('quiz: the first board has six of the lesson\'s words with their meanings, and no meaning stands beside its own word', b1.no === 'Q 01–06 / 18' && b1.right === '答對 0' && b1.cols && b1.pairs.length === 6 && b1.pairs.every(isWord) && b1.beside === 0, JSON.stringify(b1));
  await shot('quiz0');
  // a wrong pair: both tiles are refused and put back, the word is read out, and the miss counts once against the word
  const sp1 = await p.evaluate(() => window.__spoken.length);
  await p.locator('.q .mt.en[data-i="0"]').click();
  const picked = await p.locator('.q .mt.en.on').count(), refused = await p.evaluate(() => { document.querySelector('.q .mt.zh[data-i="1"]').click(); return document.querySelectorAll('.q .mt.no').length; });
  const said1 = await spokenFrom(sp1); await p.waitForTimeout(560);
  check('quiz: a wrong pair is refused and put back, and the word is read out', picked === 1 && refused === 2 && await p.locator('.q .mt.no, .q .mt.on, .q .mt[disabled]').count() === 0 && said1.includes(b1.pairs[0][0]), `${picked} picked, ${refused} refused, said ${said1.join('/')}`);
  await answer(st);
  check('quiz: the board says which word was mismatched', (await p.locator('.q .fb.bad strong').innerText()) === '配錯過 1 個字' && (await p.locator('.q .fb.bad').innerText()).includes(b1.pairs[0][0] + '。等一下會再考一次') && await p.locator('.q .mt.ok[disabled]').count() === 12 && !(await main().isDisabled()), (await p.locator('.q .fb').innerText()).replace(/\s+/g, ' '));
  await shot('quiz_board');
  await main().click(); await p.waitForTimeout(150);
  const b2 = await board();
  check('quiz: the second board has the other six words', b2.no === 'Q 07–12 / 18' && b2.right === '答對 5' && b2.pairs.length === 6 && b2.pairs.every(isWord) && b2.beside === 0 && new Set([...b1.pairs, ...b2.pairs].map(x => x[0])).size === 12, JSON.stringify(b2));
  await answer(st);
  check('quiz: a board without a miss says so', (await p.locator('.q .fb.good strong').innerText()) === '6 組都一次配對' && !(await main().isDisabled()));
  await main().click(); await p.waitForTimeout(150);
  const kinds = [], asked = [];
  for (let i = 0; i < 6; i++) {
    const kind = await kindOf(), how = i === 1 || i === 2 ? 'wrong' : 'right'; let c0 = null; kinds.push(kind);
    if (kind === 'cloze') {
      await p.waitForFunction(() => { const im = document.querySelector('.q .cz img'); return im && im.complete && im.naturalWidth > 0; }, null, { timeout: 4000 }).catch(() => { });
      c0 = await p.evaluate(() => { const im = document.querySelector('.q .cz img'), g = [...document.querySelectorAll('.q .cz .gap')]; return { img: im.complete && im.naturalWidth > 0, gaps: g.length, empty: g.every(x => !x.textContent && !x.classList.contains('in')), zh: document.querySelector('.q .cz .sub-zh').textContent, opts: document.querySelectorAll('.q .opt').length }; });
    }
    const ans = await answer(st, how), w = st.w.find(w => w[0] === ans) || []; asked.push(ans);
    const fb = await p.evaluate(() => { const f = document.querySelector('.q .fb'), s = f.querySelector('strong'); return { cls: f.className, head: s.textContent, more: s.nextElementSibling ? s.nextElementSibling.textContent : '' }; });
    if (kind === 'cloze') {
      const c1 = await p.evaluate(() => ({ line: document.querySelector('.q .cz .sub-en').textContent, filled: [...document.querySelectorAll('.q .cz .gap')].every(x => x.textContent && x.classList.contains('in')) }));
      check(`quiz: a still with a gap, answered ${how} (#${13 + i})`, c0.img && c0.gaps >= 1 && c0.empty && c0.zh === w[4] && c0.opts === 4 && c1.filled && c1.line === await p.evaluate(t => plain(t), w[3])
        && (how === 'right' ? fb.cls === 'fb good' && fb.head === '答對了' && fb.more === `${w[0]}　${w[2]}` : fb.cls === 'fb bad' && fb.head === '正確答案：' + w[0] && fb.more === w[2]), JSON.stringify([c0, c1, fb]));
    } else check(`quiz: four options, answered ${how} (#${13 + i})`, how === 'right' ? fb.cls === 'fb good' && fb.head === '答對了' : fb.cls === 'fb bad' && fb.head === '正確答案：' + ans, JSON.stringify(fb));
    if (i < 3) await shot(['quiz_right', 'quiz_wrong', 'quiz_still_wrong'][i]);
    check('quiz: next enabled after answering #' + (13 + i), !(await main().isDisabled()));
    await main().click(); await p.waitForTimeout(90);
  }
  check('quiz: after the boards come a still, a word by ear, a still, a word from its meaning, a still and a word by ear, six different words, the mismatched one among the first two',
    kinds.join() === 'cloze,mc,cloze,mc,cloze,mc' && asked.every(Boolean) && new Set(asked).size === 6 && asked.slice(0, 2).includes(b1.pairs[0][0]), kinds.join() + ' | ' + asked.join() + ' | mismatched ' + b1.pairs[0][0]);
  await p.waitForTimeout(300); await shot('quiz_end');
  check('quiz: 15 of 18 points, kept as the score of this lesson\'s word quiz', (await p.locator('.result').innerText()).includes('答對 15 / 18') && await p.evaluate(() => S.qs[1].words) === 83, await p.evaluate(() => JSON.stringify(S.qs)));
  check('words: step done, dock says next step', (await mainText()).startsWith('下一步') && !(await main().isDisabled()), await mainText());
  check('words: added to word book', await p.evaluate(() => Object.keys(S.words).length) === st.w.length);
  await main().click(); await p.waitForTimeout(400);
  // video
  check('video: next step locked until tasks done', await main().isDisabled());
  check('video: skip offered', await p.locator('.stepnav [data-skip]').count() === 1);
  await shot('video', true);
  await p.click('text=我看完了'); await p.waitForTimeout(100); await p.locator('.task .btn:has-text("完成")').click(); await p.waitForTimeout(100);
  check('video: unlocked after two tasks', !(await main().isDisabled()));
  await p.locator('.task input').first().fill('delicious'); await p.locator('.task input').nth(1).fill('好吃的'); await p.click('text=加入單字本'); await p.waitForTimeout(100);
  check('video: own word added', await p.evaluate(() => !!S.words['mine:delicious']));
  await main().click(); await p.waitForTimeout(300);
  // phrases
  check('phrases: dock says next phrase', (await mainText()).startsWith('下一個片語') || (await mainText()).startsWith('做小測驗'), await mainText());
  await say(st.ph[0][2]); await shot('phrase');
  for (let i = 0; i < st.ph.length; i++) { await main().click(); await p.waitForTimeout(80); }
  let spB = 0;
  for (let i = 0; i < st.ph.length; i++) { await answer(st); spB = await p.evaluate(() => window.__spoken.length); await main().click(); await p.waitForTimeout(90); }
  /* then two sentences of the lesson to put back in order by ear */
  const lessonLines = await p.evaluate(s => [...s.ph.map(x => x[2]), ...s.ph.map(x => x[0]), ...s.sh.map(x => x[0])].map(plain), st);
  const tilesNow = () => p.evaluate(() => { const ts = [...document.querySelectorAll('.q .tiles .tile')]; return { order: ts.map(t => +t.dataset.k), words: ts.slice().sort((a, b) => a.dataset.k - b.dataset.k).map(t => t.textContent), off: ts.filter(t => t.disabled).length, slot: document.querySelectorAll('.q .slot .tile.in').length }; });
  for (let k = 0; k < 2; k++) {
    const heard = (await spokenFrom(spB)).pop(), t0 = await tilesNow();
    check(`phrases: sentence ${k + 1} to rebuild is one of the lesson's, is read out, and its words are tiles out of order`, await kindOf() === 'build' && lessonLines.includes(heard) && t0.words.join(' ') === await p.evaluate(t => tileWords(t).join(' '), heard || '')
      && t0.order.some((x, i) => x !== i) && t0.off === 0 && t0.slot === 0 && await main().isDisabled(), heard + ' | ' + JSON.stringify(t0));
    if (k === 0) {
      await shot('build0');
      await p.locator('.q .tiles .tile[data-k="0"]').click(); const one = await tilesNow(); await p.locator('.q .slot .tile.in').click(); const none = await tilesNow();
      check('phrases: a tile that was put down can be taken back', one.slot === 1 && one.off === 1 && none.slot === 0 && none.off === 0, JSON.stringify([one, none]));
      const sp = await p.evaluate(() => window.__spoken.length);
      for (let j = t0.words.length - 1; j >= 0; j--) await p.locator(`.q .tiles .tile[data-k="${j}"]`).click();
      const again = await spokenFrom(sp); await p.waitForTimeout(150); const t1 = await tilesNow();
      check('phrases: a wrong order clears the line and the sentence is read again', t1.off === 0 && t1.slot === 0 && again.includes(heard) && await main().isDisabled(), JSON.stringify(t1) + ' | ' + again.join('/'));
    }
    await answer(st);
    check(`phrases: sentence ${k + 1} put in order`, (await p.locator('.q .build.all.done').innerText()) === heard && (await p.locator('.q .fb.good strong').innerText()) === (k ? '一次就排對' : '第 2 次排對了') && await p.locator('.q .tiles').isHidden() && !(await main().isDisabled()), (await p.locator('.q .fb').innerText()).replace(/\s+/g, ' '));
    if (k === 0) await shot('build1');
    spB = await p.evaluate(() => window.__spoken.length); await main().click(); await p.waitForTimeout(90);
  }
  await p.waitForTimeout(250);
  check('phrases: done, with the quiz scored on its four phrases and two sentences', (await mainText()).startsWith('下一步') && !(await main().isDisabled()) && (await p.locator('.result').innerText()).includes('答對 6 / 6') && await p.evaluate(() => S.qs[1].phrases) === 100, await mainText());
  await main().click(); await p.waitForTimeout(300);
  // grammar
  check('grammar: dock offers practice', (await mainText()).startsWith('做練習題'), await mainText());
  await shot('grammar', true);
  await main().click(); await p.waitForTimeout(200);
  for (let i = 0; i < st.g.q.length; i++) { await answer(st); if (i === 0) await shot('grammar_q', true); await main().click(); await p.waitForTimeout(90); }
  check('grammar: done', (await mainText()).startsWith('下一步') && !(await main().isDisabled()), await mainText());
  await main().click(); await p.waitForTimeout(300);
  // drill
  const items = st.dr.flatMap(d => d.s.map(([fill, zh]) => ({ fill, full: d.f.replace('___', fill), zfull: d.z.replace('___', zh) })));
  check('drill: next locked before tiles', await main().isDisabled());
  await shot('drill0');
  for (let k = 0; k < items.length; k++) {
    const zh = await p.locator('.prompt').innerText(); const it = items.find(x => x.zfull === zh);
    if (!it) { check('drill: item found', false, zh); break; }
    if (k === 1) { // wrong order first: tiles reset
      const ws = it.fill.split(' '); if (ws.length > 1) { for (const w of ws.slice().reverse()) { await p.locator('.tiles .tile:not([disabled])', { hasText: new RegExp('^' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '$') }).first().click(); await p.waitForTimeout(30); } await p.waitForTimeout(650); check('drill: wrong order resets', await p.locator('.tiles .tile[disabled]').count() === 0); }
    }
    for (const w of it.fill.split(' ')) { await p.locator('.tiles .tile:not([disabled])', { hasText: new RegExp('^' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '$') }).first().click(); await p.waitForTimeout(30); }
    await p.waitForTimeout(120);
    if (k === 0) { check('drill: unlocked after tiles', !(await main().isDisabled())); }
    await say(it.full); if (k === 0) await shot('drill1');
    await main().click(); await p.waitForTimeout(90);
  }
  await p.waitForTimeout(200);
  check('drill: done', (await mainText()).startsWith('下一步') && !(await main().isDisabled()), await mainText());
  await shot('drill_end');
  await main().click(); await p.waitForTimeout(400);
  // shadow
  await shot('shadow0');
  for (let k = 0; k < st.sh.length; k++) {
    await say(st.sh[k][0]); if (k === 0) await shot('shadow1');
    if (k < st.sh.length - 1) { check('shadow: dock says next line #' + (k + 1), (await mainText()).startsWith('下一句'), await mainText()); await main().click(); await p.waitForTimeout(90); }
  }
  check('shadow: done on last line', (await mainText()).startsWith('下一步') && !(await main().isDisabled()), await mainText());
  await main().click(); await p.waitForTimeout(500);
  // talk
  await shot('talk0');
  for (let k = 0; k < st.rp.t.length; k++) {
    if (k === 0) { await say('I like bananas very much'); await p.waitForTimeout(200); check('talk: missing key words explained', await p.locator('.notice:has-text("還少了重點")').count() === 1); await shot('talk_miss'); }
    await say(st.rp.t[k][2]); await p.waitForTimeout(750);
  }
  await p.waitForTimeout(400); await shot('talk_end', true);
  check('talk: done', (await mainText()).startsWith('下一步') && !(await main().isDisabled()), await mainText());
  await main().click(); await p.waitForTimeout(300);
  // speak
  for (let k = 0; k < st.sp.length; k++) { if (sr) { await p.evaluate(t => window.__say = t, st.sp[k][1]); await p.locator('.mic').nth(k).click(); await p.waitForTimeout(420); } else { await typeIn(st.sp[k][1], k); await p.waitForTimeout(120); } }
  await shot('speak', true);
  check('speak: done', !(await main().isDisabled()));
  await main().click(); await p.waitForTimeout(300);
  // srs (nothing due on day one except words answered wrong, which belong to this lesson)
  await shot('srs');
  check('srs: last step says finish', (await mainText()).startsWith('完成這一課'), await mainText());
  check('srs: finish enabled', !(await main().isDisabled()));
  await main().click(); await p.waitForTimeout(700);
  await shot('finish', true);
  check('finish: lesson recorded', await p.evaluate(() => !!S.done[1] && S.stage === 2 && S.done[1].steps === 9), await p.evaluate(() => JSON.stringify(S.done[1]) + ' stage=' + S.stage));
  check('finish: three stars for every step done and 94 points on average in its quizzes', await p.evaluate(() => S.done[1].stars === 3 && quizAvg(1) === 94 && S.qs[1].grammar === 100) && await p.locator('.result .stars span.on').count() === 3
    && (await p.locator('.result .strip.fin .num').allInnerTexts()).slice(0, 2).join() === '9/9,94', await p.evaluate(() => JSON.stringify([S.done[1], S.qs[1]])) + ' ' + (await p.locator('.result .strip.fin').innerText()).replace(/\s+/g, ' '));
  const prizes1 = (await p.locator('.result .prize').allInnerTexts()).join(' | ');
  check('finish: the first awards are named on the card', prizes1.includes('完成的課 1 課') && prizes1.includes('三星課 1 課') && await p.evaluate(() => S.aw.lessons === 1 && S.aw.stars === 1), prizes1);
  check('finish: dock is gone', await p.locator('.stepnav .btn').count() === 0);
  check('finish: up next card', await p.locator('.upnext').count() === 1);
  await go('home'); await shot('home_after', true);
  check('home: next lesson is 2', (await p.locator('.slate').innerText()).includes('002'));
  await p.waitForSelector('.upnext.extra', { timeout: 4000 }).catch(() => { });
  check('home: with twelve words learned the day\'s challenge joins today\'s plan, and an extra film from lesson 1 is on show', await p.locator('.plan-today > a[href="#play-daily"]').count() === 1 && await p.locator('.upnext.extra').count() === 1 && (await p.locator('.upnext.extra .eyebrow').innerText()) === '第 1 課的延伸影片'
    && await p.locator('.list a[href="#play"]').count() === 1 && await p.locator('.list a[href="#awards"]').count() === 1, (await p.locator('.plan-today').innerText()).replace(/\s+/g, ' '));
  check('home: today\'s plan is ticked off and the day is marked', await p.evaluate(() => S.plan.hit[today()] === 1) && (await p.locator('.plan-today > .ok').first().innerText()).includes('第 1 課') && (await p.locator('.today-h h1').innerText()) === '今天的課完成了',
    (await p.locator('.plan-today').innerText()).replace(/\s+/g, ' ') + ' | ' + await p.locator('.today-h h1').innerText());
  /* a finished lesson reopens on its cover; a half-done one resumes where it stopped */
  await go('stage-1'); check('finished lesson reopens on cover', await p.locator('.cues button.ok').count() === 9 && (await mainText()).includes('從頭再練一次'), await mainText());
  /* a film added after the lesson was finished: the coach points at it, the lesson opens on the film, and the reminder goes once it is watched */
  await p.evaluate(() => { S.prog[1] = S.prog[1].filter(k => k !== 'video'); S.done[1] = { ...S.done[1], steps: 8, of: 8 }; save(); });
  await go('home');
  const lateFilm = p.locator('a.coach', { hasText: '補上了真人影片' });
  check('coach: a film added to a finished lesson is pointed out', await lateFilm.count() === 1 && (await lateFilm.getAttribute('href')) === '#stage-1' && (await lateFilm.innerText()).includes('第 1 課'), await p.locator('.coach').allInnerTexts().then(a => a.join(' | ').slice(0, 200)));
  await shot('coach_late', true);
  if (await lateFilm.count() === 1) { await lateFilm.click(); await p.waitForTimeout(500); check('coach: that lesson opens on the film', (await p.locator('.step-h h2').innerText()) === '看影片', await p.locator('.step-h h2').innerText().catch(() => 'no step')); }
  await p.evaluate(() => { S.prog[1] = [...S.prog[1], 'video']; S.done[1] = { ...S.done[1], steps: 9, of: 9 }; save(); });
  await go('home'); check('coach: the reminder goes once the film is watched', await p.locator('a.coach', { hasText: '補上了真人影片' }).count() === 0);
  await go('stage-2'); await main().click(); await p.waitForTimeout(300); await p.locator('.stepnav [data-skip]').click(); await p.waitForTimeout(300);
  await p.click('text=我看完了'); await p.waitForTimeout(80); await p.locator('.task .btn:has-text("完成")').click(); await p.waitForTimeout(80);
  await go('home'); await go('stage-2'); check('half-done lesson resumes at first open step', (await p.locator('.step-h h2').innerText()) === '單字預習', await p.locator('.step-h h2').innerText());
  await p.locator('.lcount').click(); await p.waitForTimeout(150); check('overview shows one done step', await p.locator('.cues button.ok').count() === 1 && (await mainText()).includes('繼續：單字預習'), await mainText());
  await shot('cover_mid', true);
  /* personal name */
  await p.evaluate(() => { setName('mei lin'); });
  check('name: capitalised and used in lessons', await p.evaluate(async () => S.settings.name === 'Mei Lin' && (await stageData(1)).sh[0][0] === "Hi, I'm Mei. Nice to meet you." && (await stageData(9)).sh[0][0].includes('Mei Lin')), await p.evaluate(async () => S.settings.name + ' / ' + (await stageData(1)).sh[0][0]));
  check('name: rejects non-letters', await p.evaluate(() => setName('<b>x') === false && S.settings.name === 'Mei Lin'));
  await p.evaluate(() => { setName(''); });
  check('name: empty falls back to Alex', await p.evaluate(async () => (await stageData(1)).sh[0][0] === "Hi, I'm Alex. Nice to meet you."));

  /* ---------- placement ---------- */
  await go('placement'); await shot('place0'); await p.click('text=開始測驗'); await p.waitForTimeout(200);
  const ANS = await p.evaluate(() => PLACE.map(b => b.map(q => q[3])));
  await shot('place_q');
  for (let band = 0; band < ANS.length; band++) {
    for (let q = 0; q < 5; q++) { await p.locator('.opt', { hasText: band < 3 ? ANS[band][q] : '不知道' }).first().click(); await p.waitForTimeout(540); }
    if (band < 3) { if (band === 0) await shot('place_up'); await p.click('text=繼續'); await p.waitForTimeout(150); } else break;
  }
  await p.waitForTimeout(300); await shot('place_end', true);
  check('placement: passed 3 bands', await p.evaluate(() => S.placed && S.placed.passed === 3 && S.placed.start === 61), await p.evaluate(() => JSON.stringify(S.placed)));
  // the result offers the suggested lesson when it is written, and the map when it is still being made
  const placeReady = await p.evaluate(() => !!INDEX.stages[S.placed.start - 1].file);
  await p.click(placeReady ? 'text=從第 61 課開始' : 'text=解鎖並看課程地圖'); await p.waitForTimeout(400);
  if (placeReady) { check('placement: opens the suggested lesson', (await p.evaluate(() => location.hash)) === '#stage-61' && await p.locator('.cues button').count() > 0, await p.evaluate(() => location.hash)); await go('map'); }
  check('placement: the map lists every level', await p.locator('details.level').count() > 5);
  check('map: the seating plan has a seat for every lesson', await p.locator('.seat-r').count() === 10 && await p.locator('.seat-c i').count() === await p.evaluate(() => INDEX.stages.length));
  await p.locator('.steps button', { hasText: '旅遊' }).click(); await p.waitForTimeout(150);
  check('map: a theme filter keeps only that theme', await p.$$eval('.lrow .ls b', bs => bs.length > 5 && bs.every(x => x.textContent === '旅遊')));
  await p.locator('.steps button', { hasText: '全部主題' }).click(); await p.waitForTimeout(150);
  check('map: the filter resets', await p.locator('details.level').count() === 10);
  await shot('map_after', true);

  /* ---------- seeded learner: reviews, tests, library, settings ---------- */
  await p.evaluate(seed); await p.reload(); await p.waitForTimeout(500);
  await go('review'); await shot('review0');
  let left = await p.evaluate(() => dueWords().length); const due0 = left;
  // the answer of a word that has a photograph shows the still from its lesson; any other word shows its example in a box
  let stillsOK = true, stillsSeen = 0;
  for (let k = 0; k < 40 && await p.locator('text=看答案').count(); k++) {
    const pic = await p.evaluate(async () => { const w = await wordRow(dueWords()[0]); return !!(w && w[5]); });
    await p.click('text=看答案'); await p.waitForTimeout(pic ? 250 : 40);
    const got = await p.evaluate(() => { const im = document.querySelector('.rstill img'); return { still: !!im, loaded: !!im && im.complete && im.naturalWidth > 0, sub: !!document.querySelector('.rstill .sub-en .hw'), box: !!document.querySelector('.reveal .exbox') }; });
    if (pic ? !(got.loaded && got.sub && !got.box) : got.still) stillsOK = false;
    stillsSeen += pic;
    if (k === 0) await shot('review1');
    await p.locator('.btn', { hasText: /^記得$/ }).click(); await p.waitForTimeout(60);
  }
  check('review: a word with a photograph shows its still on the answer side, with the word marked in the example', stillsOK, stillsSeen + ' of ' + due0 + ' due words had photographs');
  check('review: deck cleared', await p.evaluate(() => dueWords().length) === 0, 'was ' + due0);
  await shot('review_end');
  await go('weak'); await shot('weak', true);
  await go('vtest');
  for (let k = 0; k < 35; k++) { await p.locator('.opt').nth(k % 3 === 0 ? 4 : 0).click(); await p.waitForTimeout(25); if (k === 0) await shot('vtest_q'); }
  await p.waitForTimeout(200); await shot('vtest_end', true);
  check('vtest: result saved', await p.evaluate(() => S.vt.length) === 3);
  await go('lib');
  const nAll = parseInt(await p.locator('#app .view > .eyebrow').innerText());
  /* the chips of a row run past the right edge of the screen: a picked chip is brought into view, in whichever direction it lies */
  const chipSeen = () => p.evaluate(() => { const row = document.querySelector('.steps.filter'), on = row.querySelector('button.on'), a = on.getBoundingClientRect(), b = row.getBoundingClientRect(); return [on.textContent, a.left >= b.left - 0.5 && a.right <= b.right + 0.5]; });
  await p.locator('.steps.filter').first().locator('button').last().click(); await p.waitForTimeout(150);
  const chipR = await chipSeen(); check('lib: a chip picked at the far right stays in view', chipR[1], chipR[0]);
  await p.locator('.steps.filter button', { hasText: /^英式$/ }).click();   // the whole label: 英式和美式 is another chip await p.waitForTimeout(150);
  const chipL = await chipSeen(); check('lib: a chip picked back on the left stays in view', chipL[0] === '英式' && chipL[1], chipL[0]);
  const nUK = parseInt(await p.locator('#app .view > .eyebrow').innerText()); check('lib: accent filter narrows', nUK > 0 && nUK < nAll, nUK + ' of ' + nAll);
  await p.locator('.libcard').first().click(); await p.waitForTimeout(300); await shot('lib_play');
  check('lib: player opens', await p.locator('.video').count() === 1);
  await go('me');
  await p.locator('.seg-ctl button', { hasText: '深色' }).click(); await p.waitForTimeout(150);
  check('settings: dark theme applied', await p.evaluate(() => document.documentElement.dataset.theme) === 'dark');
  await p.locator('.seg-ctl button', { hasText: '跟隨手機' }).click(); await p.waitForTimeout(100);
  check('settings: auto theme clears attribute', await p.evaluate(() => !document.documentElement.dataset.theme));
  // word-card photographs: settings links to the page that credits each one (only when the course has photographs)
  const nPhotos = await p.evaluate(() => INDEX.tot.photos || 0);
  check('settings: photo credits are offered only when there are photographs', await p.locator('a[href="#credits"]').count() === (nPhotos ? 1 : 0));
  if (nPhotos) {
    await go('credits'); await p.waitForSelector('.credits');
    const first = await p.evaluate(() => CREDITS[0]);
    check('credits: every photograph is counted and listed', (await p.locator('#app .sec .eyebrow').innerText()) === nPhotos + ' PHOTOS' && await p.locator('.credits').nth(1).locator('> *').count() === Math.min(nPhotos, 60));
    check('credits: every licence in use is named', await p.locator('.credits').first().locator('> *').count() === await p.evaluate(() => new Set(CREDITS.map(c => c[3])).size));
    await p.fill('input[type=text]', first[1]); await p.waitForTimeout(100);
    check('credits: search finds a word', await p.locator('.credits').nth(1).locator('> *').count() >= 1 && (await p.locator('.credits').nth(1).locator('.li-t').first().innerText()) === first[1]);
    await shot('credits', true);
  }
  // the word book: the most recent words are a row of stills when at least half of them have photographs
  await go('words'); await p.waitForSelector('.wgrid .wcard');
  const rec = await p.evaluate(async () => { const ks = Object.entries(S.words).sort(([, a], [, b]) => (a.add || '') < (b.add || '') ? 1 : (a.add || '') > (b.add || '') ? -1 : 0).slice(0, 12).map(x => x[0]); let n = 0; for (const k of ks) { const w = await wordRow(k); n += !!(w && w[5]); } return { n, of: ks.length }; });
  check('word book: the most recent words are stills when at least half of them have photographs', rec.n * 2 >= rec.of
    ? await p.locator('.wgrid.stills .wcard.pic').count() === rec.of && await p.locator('.wgrid.stills .wcard.pic img').count() === rec.n
    : await p.locator('.wcard.pic').count() === 0 && await p.locator('.wgrid .wcard').count() === rec.of, rec.n + ' of ' + rec.of + ' have photographs');
  check('word book: no word on a small card is broken or cut off', await p.evaluate(() => [...document.querySelectorAll('.wcard-w')].every(e => e.scrollWidth <= e.clientWidth && e.style.overflowWrap !== 'anywhere')));
  await shot('wordbook', true);
  // ... and with the twelve words of lesson 1 as the newest ones (then the learner's record is put back as it was)
  const kept = await p.evaluate(() => localStorage.getItem('speakapp.v2'));
  await p.evaluate(async () => { const s = await stageData(1); s.w.forEach(w => { addWord('1:' + w[0], w[0], w[2], w[3], 'stage:1'); S.words['1:' + w[0]].add = '2099-01-01'; }); save(); });
  await go('home'); await go('words'); await p.waitForSelector('.wgrid .wcard'); await p.waitForTimeout(300);
  check('word book: the words of a lesson with photographs are stills', pics1 >= 6
    ? await p.locator('.wgrid.stills .wcard.pic').count() === 12 && await p.locator('.wgrid.stills .wcard.pic img').count() === pics1 && await p.evaluate(() => { const im = document.querySelector('.wgrid.stills .wcard.pic img'); return im.complete && im.naturalWidth > 0; }) && await p.evaluate(() => [...document.querySelectorAll('.wcard-w')].every(e => e.scrollWidth <= e.clientWidth && e.style.overflowWrap !== 'anywhere'))
    : await p.locator('.wcard.pic').count() === 0, pics1 + ' photographs in lesson 1');
  await shot('wordbook_stills', true);
  await p.evaluate(k => localStorage.setItem('speakapp.v2', k), kept); await p.reload(); await p.waitForTimeout(500);
  await go('wordlist'); await p.fill('input[type=text]', 'latte'); await p.waitForTimeout(100);
  check('wordlist: search works', await p.locator('.list > *').count() === 1);
  /* ---------- study plan ---------- */
  const keptPlan = await p.evaluate(() => localStorage.getItem('speakapp.v2'));
  await go('plan');
  check('plan: the week has seven days, every level has its date, and the pace is the default', await p.locator('.plan-list').first().locator('.pl-row').count() === 7 && await p.locator('.plan-list').nth(1).locator('.pl-row').count() === 10
    && await p.locator('.plan-list').nth(1).locator('.pl-when').count() === 10 && (await p.locator('.plan-pass').innerText()).includes('每天 60 分鐘') && await p.locator('.pl-row.now').count() === 2, (await p.locator('.plan-pass').innerText()).replace(/\s+/g, ' '));
  await shot('plan_default', true);
  // five days a week with today among them, 30 minutes, to the end of this level; the two days off are the next two, so the rest of this week shows them unless today is Sunday
  const dow = await p.evaluate(() => dowOf(today())), offA = (dow + 1) % 7, offB = (dow + 2) % 7, restAhead = [offA, offB].filter(i => i > dow).length;
  await p.locator('.pl-dow').nth(offA).click(); await p.locator('.pl-dow').nth(offB).click(); await p.locator('.pl-min button[data-min="30"]').click(); await p.locator('select.sel').selectOption({ index: 0 }); await p.waitForTimeout(150);
  check('plan: the finish date follows the choices before they are saved', (await p.locator('.pl-prev').innerText()).includes('每週 5 天・每天 30 分鐘') && (await p.locator('.pl-prev').innerText()).includes('一課分兩天上') && await p.evaluate(() => S.plan.auto === 1 && S.plan.min === 60), (await p.locator('.pl-prev').innerText()).replace(/\s+/g, ' '));
  await shot('plan_form', true);
  await p.locator('[data-save]').click(); await p.waitForTimeout(400);
  check('plan: saved with its days, minutes, goal and finish date', await p.evaluate(([a, b]) => !S.plan.auto && S.plan.min === 30 && S.plan.goal === 20 && S.plan.days.filter(Boolean).length === 5 && !S.plan.days[a] && !S.plan.days[b] && S.plan.eta === planSched().eta && planDrift(planSched()) === 0, [offA, offB]), await p.evaluate(() => JSON.stringify(S.plan).slice(0, 200)));
  check('plan: the page shows the new plan, and only the levels up to the goal', (await p.locator('.plan-pass').innerText()).includes('每週 5 天・每天 30 分鐘') && (await p.locator('.plan-pass').innerText()).includes('到第 20 課') && await p.locator('.plan-list').nth(1).locator('.pl-row').count() === 1
    && (await p.locator('.plan-list').first().locator('.pl-row.now').innerText()).includes('句型到複習舊單字') && await p.locator('.plan-list').first().locator('.pl-row', { hasText: '休息日' }).count() === restAhead, restAhead + ' rest days ahead this week: ' + (await p.locator('.plan-list').first().innerText()).replace(/\s+/g, ' '));
  await shot('plan_saved', true);
  for (let i = 0; i < 7; i++) if (i !== offA && i !== offB) await p.locator('.pl-dow').nth(i).click();
  check('plan: a week keeps at least one study day', await p.locator('.pl-dow.on').count() === 1);
  await go('home');
  check('home: today\'s plan is the rest of the lesson, at the new pace', (await p.locator('.plan-today > a[href="#stage-6"]').innerText()).includes('句型到複習舊單字') && (await p.locator('.plan-cap').innerText()).includes('每週 5 天・每天 30 分鐘') && (await p.locator('.rings .ring-in .small').first().innerText()).includes('30'),
    (await p.locator('.plan-today').innerText()).replace(/\s+/g, ' '));
  await shot('home_plan', true);
  // a day late: the plan page offers to move the date, and the coach says so from two days on
  await p.evaluate(() => { S.plan.eta = addDays(S.plan.eta, -4); save(); route(); }); await p.waitForTimeout(300);   // already on the home page, so it is painted again by hand
  check('home: a plan that is running late is pointed out', await p.locator('a.coach[href="#plan"]', { hasText: '進度比計劃晚' }).count() === 1 && await p.locator('.plan-cap .pill').count() === 1, (await p.locator('.plan-cap').innerText()).replace(/\s+/g, ' '));
  await go('plan'); await shot('plan_late', true);
  await p.locator('.btn', { hasText: '完成日改成' }).click(); await p.waitForTimeout(200);
  check('plan: the finish date can be moved to the one the plan gives now', await p.evaluate(() => planDrift(planSched()) === 0) && await p.locator('.btn', { hasText: '完成日改成' }).count() === 0);
  // a day the plan leaves free
  await p.evaluate(() => { const d = dowOf(today()); S.plan.days = S.plan.days.map((x, i) => i === d ? 0 : 1); S.plan.pat = [[addDays(today(), -30), S.plan.days]]; delete S.plan.day; save(); }); await go('home');
  check('home: a rest day says so, and a rest day does not break the run of days', (await p.locator('.today-h h1').innerText()) === '今天是休息日' && (await p.locator('.plan-today').innerText()).includes('今天是休息日') && await p.evaluate(() => restDay(today()) && streak() >= 1), await p.locator('.today-h h1').innerText());
  await shot('home_rest', true);
  await p.evaluate(k => localStorage.setItem('speakapp.v2', k), keptPlan); await p.reload(); await p.waitForTimeout(500);
  await go('report'); check('report: log shows a week', await p.locator('.logrow').count() === 7);
  check('report: the plan is one tap away, and the chart shows its minutes a day', await p.locator('.list a[href="#plan"]').count() === 1 && (await p.locator('.bars14 .goal').innerText()).includes('60'));
  await p.locator('text=再看更早的紀錄').click(); await p.waitForTimeout(100); check('report: more days on request', await p.locator('.logrow').count() > 7);

  /* ---------- a lesson whose video is not ready yet, and a checkpoint lesson, start to finish ---------- */
  const tile = w => p.locator('.tiles .tile:not([disabled])', { hasText: new RegExp('^' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '$') }).first();
  const runLesson = async id => {
    await p.evaluate(id => { S.stage = Math.max(S.stage, id); delete S.done[id]; delete S.prog[id]; if (S.vtask) delete S.vtask[id]; save(); }, id);
    await go('stage-' + id);
    const st = await data(id), names = await p.$$eval('.cues button .li-t', bs => bs.map(x => x.textContent));
    // the checkpoint test asks about earlier lessons, so the answer key needs their words, phrases and questions too
    const key = { w: [...st.w], ph: [...st.ph], g: { q: [...st.g.q] } };
    for (const t of st.test || []) { const x = await data(t); key.w.push(...x.w); key.ph.push(...x.ph); key.g.q.push(...x.g.q); }
    /* a quiz is answered until no card is left; an answer that cannot be told from the lesson is a fault of the test or of the card */
    const quiz = async () => {
      for (let n = 0; n < 60 && await p.locator('.q').count(); n++) {
        if (await answer(key) == null) check(`lesson ${id}: the answer of every card can be told`, false, (await p.locator('.q .stem').innerText()) + ' / ' + (await p.$$eval('.q .opt', bs => bs.map(x => x.dataset.v))).join(' | '));
        await main().click(); await p.waitForTimeout(80);
      }
      await p.waitForTimeout(250);
    };
    await main().click(); await p.waitForTimeout(350);
    for (const name of names) {
      const title = await p.locator('.step-h h2').innerText();
      if (title !== name) { check(`lesson ${id}: step order`, false, title + ' / ' + name); return names; }
      if (name === '單字預習') { for (let i = 0; i < st.w.length; i++) { await main().click(); await p.waitForTimeout(50); } await quiz(); }
      else if (name === '看影片') {
        /* what the two viewing tasks ask for goes by the length of the main film: twice through, once through and one part again, or the first ten minutes */
        const mc = st.clips[st.main || 0], len = (mc.end || 0) - (mc.start || 0), t1 = await p.locator('.task').nth(0).innerText(), t2 = await p.locator('.task').nth(1).innerText();
        check(`lesson ${id} video: the tasks fit a film of ${Math.floor(len / 60)}:${String(len % 60).padStart(2, '0')}`, t1.includes('前 10 分鐘') === (len > 900) && t2.includes('不用整支重看') === (len > 360), t1.replace(/\s+/g, ' ') + ' | ' + t2.replace(/\s+/g, ' '));
        /* the hint beside the film comes in parts, and the main film's last part is the task */
        const fl = await p.$eval('.focus-note', n => [...n.querySelectorAll('.fp strong')].map(x => x.textContent.trim()));   // the first one is the main film's
        check(`lesson ${id} video: the hint ends on its task`, fl[0] === '看點' && fl[fl.length - 1] === (id % 10 ? '練習' : '檢核'), fl.join('/'));
        await p.click('text=我看完了'); await p.waitForTimeout(80); await p.locator('.task .btn:has-text("完成")').click(); await p.waitForTimeout(80);
      }
      else if (name === '片語') { for (let i = 0; i < st.ph.length; i++) { await main().click(); await p.waitForTimeout(60); } await quiz(); }
      else if (name === '句型') { await main().click(); await p.waitForTimeout(150); await quiz(); }
      else if (name === '句型快練') {
        const items = st.dr.flatMap(d => d.s.map(([fill, zh]) => ({ fill, full: d.f.replace('___', fill), zfull: d.z.replace('___', zh) })));
        for (let k = 0; k < items.length; k++) {
          const zh = await p.locator('.prompt').innerText(), it = items.find(x => x.zfull === zh);
          if (!it) { check(`lesson ${id} drill: item found`, false, zh); return names; }
          for (const w of it.fill.split(' ')) { await tile(w).click(); await p.waitForTimeout(25); }
          await p.waitForTimeout(100); await say(it.full);
          if (!(await p.locator('.scorebox .score.good').count())) check(`lesson ${id} drill: full score for "${it.full}"`, false, await p.locator('.scorebox').last().innerText());
          await main().click(); await p.waitForTimeout(80);
        }
      }
      else if (name === '跟讀') { for (let k = 0; k < st.sh.length; k++) { await say(st.sh[k][0]); if (k < st.sh.length - 1) { await main().click(); await p.waitForTimeout(80); } } }
      else if (name === '情境對話') { for (let k = 0; k < st.rp.t.length; k++) { await say(st.rp.t[k][2]); await p.waitForTimeout(750); } await p.waitForTimeout(300); if (!(await p.locator('.result:has-text("對話完成")').count())) check(`lesson ${id} talk: every model answer accepted`, false); }
      else if (name === '口說任務') { for (let k = 0; k < st.sp.length; k++) { if (sr) { await p.evaluate(t => window.__say = t, st.sp[k][1]); await p.locator('.mic').nth(k).click(); await p.waitForTimeout(420); } else { await typeIn(st.sp[k][1], k); await p.waitForTimeout(100); } } }
      else if (name === '複習舊單字') { for (let k = 0; k < 40 && await p.locator('text=看答案').count(); k++) { await p.click('text=看答案'); await p.waitForTimeout(40); await p.locator('.btn', { hasText: /^記得$/ }).click(); await p.waitForTimeout(60); } }
      else if (name === '檢核測驗') { await p.waitForSelector('.q .stem'); await quiz(); check(`lesson ${id}: checkpoint passed`, await p.evaluate(id => (S.testScore || {})[id] >= 70, id), await p.evaluate(id => String((S.testScore || {})[id]), id)); }
      else { check(`lesson ${id}: unexpected step`, false, name); return names; }
      await junk(`lesson ${id} ${name}`);
      if (await main().isDisabled()) { check(`lesson ${id}: "${name}" completes`, false, await mainText()); return names; }
      await main().click(); await p.waitForTimeout(350);
    }
    await p.waitForTimeout(400);
    check(`lesson ${id}: finished with every step done, three stars and full marks in its quizzes`, await p.evaluate(([id, n]) => !!S.done[id] && S.done[id].steps === n && S.done[id].of === n && S.done[id].stars === 3 && quizAvg(id) === 100 && S.stage >= id + 1, [id, names.length]), await p.evaluate(id => JSON.stringify([S.done[id], S.qs && S.qs[id]]), id));
    return names;
  };
  /* the first lesson that has no film yet, whichever it is now; once every lesson has one there is nothing to show */
  const bare = await p.evaluate(() => (INDEX.stages.find(s => !s.v) || { id: 0 }).id);
  if (bare) {
    await p.evaluate(id => { S.stage = id; save(); }, bare);
    await go('home');
    /* without the 12-minute film step a lesson takes 48 minutes, and 58 when it is a checkpoint lesson with its 10-minute test */
    const bareMin = await p.evaluate(id => INDEX.stages[id - 1].theme === '檢核' ? 58 : 48, bare);
    check(`home: a lesson without a video says so (lesson ${bare})`, (await p.locator('.hero .frame .tag').first().innerText()) === '真人影片準備中' && (await p.locator('.today-h h1').innerText()) === '今天上這一課' && (await p.locator('.cue-cap').innerText()).includes(`約 ${bareMin} 分鐘`), await p.locator('.cue-cap').innerText());
    await shot('home_novideo', true);
    await go('stage-' + bare);
    check('cover without a video: tag, notice and no video step', (await p.locator('.frame.solo .tag').first().innerText()) === '真人影片準備中' && await p.locator('.lbody .notice').count() === 1 && !(await p.$$eval('.cues button .li-t', bs => bs.map(x => x.textContent))).includes('看影片'));
    await shot('cover_novideo', true);
  }
  // the newest batch of 20 lessons: its first lesson and its checkpoint lesson
  const built = fs.readdirSync(path.join(__dirname, '..', '..', 'data')).filter(f => /^stages-\d+-\d+\.json$/.test(f)).reduce((a, f) => a + JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', f), 'utf8')).length, 0);
  const first = built - 19, last = built, planned = id => p.evaluate(id => INDEX.stages[id - 1].n, id);
  const nA = await runLesson(first); check(`lesson ${first} runs all its steps`, nA.length === await planned(first), nA.join(' | '));
  await shot('finish_novideo', true);
  const nZ = await runLesson(last); check(`checkpoint lesson ${last} ends with its test`, nZ.length === await planned(last) && nZ[nZ.length - 1] === '檢核測驗', nZ.join(' | '));
  // once the newest batch is the end of the course: the last result card says so, and the home page offers review instead of a lesson.
  // A learner who jumped ahead has not taken every lesson, so the wording counts the lessons never taken; both cases are checked.
  if (last === await p.evaluate(() => INDEX.stages.length)) {
    const left = await p.evaluate(() => INDEX.stages.filter(s => !S.done[s.id]).length), endNote = p.locator('.result .notice', { hasText: '這是最後一課' });
    check('last lesson: the result card says so and counts the lessons never taken', left > 0 && await endNote.count() === 1 && (await endNote.innerText()).includes(`還有 ${left} 課沒上過`) && !(await p.locator('.upnext').count()), await p.locator('.result').innerText());
    await shot('finish_course', true);
    const heroIs = async (head, title, second) => (await p.locator('.today-h h1').innerText()) === head && (await p.locator('.hero-body h1').innerText()) === title && (await p.locator('.hero-body a[href="#map"]').innerText()) === second
      && await p.locator('.hero-body a[href="#review"]').count() === 1 && !(await p.locator('.hero-body a[href^="#stage-"]').count()) && (await p.locator('.pass .track-cap').innerText()).includes('走到終點');
    const heroText = async () => (await p.locator('.hero-body').innerText()).replace(/\n+/g, ' / ') + ' | ' + await p.locator('.pass .track-cap').innerText();
    await go('home');
    check('home after the last lesson, some lessons never taken', await heroIs('你上完最後一課了', '最後一課完成', '補上沒上過的課') && (await p.locator('.hero-body .notice').innerText()).includes(`還有 ${left} 課沒上過`), await heroText());
    await shot('home_course_end', true);
    const keep = await p.evaluate(() => JSON.stringify(S.done));
    await p.evaluate(() => { INDEX.stages.forEach(s => { S.done[s.id] = S.done[s.id] || { date: today(), steps: s.n, of: s.n }; }); save(); });
    await go('map'); await go('home');
    check('home after the last lesson, every lesson taken', await heroIs('你完成了全部課程', `全部 ${last} 課完成`, '挑一課重練') && (await p.locator('.hero-body .notice').innerText()).includes(`上完全部 ${last} 課`), await heroText());
    await shot('home_course_done', true);
    await go('map');
    check('map after the last lesson: last level open, nothing "being made"', await p.locator('details.level[open]').count() === 1 && await p.locator('details.level').last().evaluate(d => d.open) && !(await p.locator('.view').innerText()).includes('製作中'));
    await p.evaluate(k => { S.done = JSON.parse(k); save(); }, keep);
  }
  // full=61-80 also takes every lesson in that range from start to finish (slow; use it once for a new batch).
  // Several ranges or single lessons, for a change that touches lessons far apart: full=1-20,87-94,101
  for (const part of (args.find(a => a.startsWith('full=')) || '').slice(5).split(',').filter(Boolean)) {
    const [from, to = from] = part.split('-').map(Number);
    if (!(from >= 1 && to >= from && to <= last)) { check('full= names lessons that exist: ' + part, false); continue; }
    for (let id = from; id <= to; id++) if (id !== first && id !== last) await runLesson(id);
  }

  /* ---------- every lesson, every step opens ---------- */
  // "nosweep" leaves this part out (about nine minutes for 200 lessons). Only for a change that touches nothing but the
  // text of the lessons named in full=, which are then walked from start to finish anyway.
  const total = await p.evaluate(() => INDEX.stages.filter(s => s.file).length), sweep = !args.includes('nosweep');
  await p.evaluate(t => { S.stage = t + 1; save(); }, total);
  for (let id = 1; sweep && id <= total; id++) {
    await go('stage-' + id);
    if (!(await p.locator('.cues').count())) { await p.locator('.lcount').click(); await p.waitForTimeout(120); }
    const n = await p.locator('.cues button').count(), want = await p.evaluate(id => INDEX.stages[id - 1].n, id);
    for (let i = 0; i < n; i++) { await p.locator('.cues button').nth(i).click(); await p.waitForTimeout(110); if (!(await p.locator('.stepnav .btn.primary').count())) check(`lesson ${id} step ${i + 1} has a dock`, false); await junk(`lesson ${id} step ${i + 1}`); await p.locator('.lcount').click(); await p.waitForTimeout(70); }
    if (n !== want) check(`lesson ${id} step count`, false, n + ' on screen, ' + want + ' in the index');
  }
  if (sweep) check('all built lessons open: ' + total, total === built && total % 20 === 0, 'built ' + built);
  else { check('every built lesson is in the index: ' + total, total === built && total % 20 === 0, 'built ' + built); console.log('     (nosweep: the pass that opens every step of every lesson was left out)'); }
  await go('map'); await shot('map_all', true);

  /* ---------- content: model answers pass their own key words, drill sentences score themselves in full ---------- */
  const contentBad = await p.evaluate(async () => {
    const bad = [];
    for (const m of INDEX.stages.filter(s => s.file)) {
      const s = await stageData(m.id);
      for (const [, , model, kw] of (s.rp ? s.rp.t : [])) if (kwCheck(model, kw).some(x => !x.ok)) bad.push(`${m.id} model answer misses its key words: ${model}`);
      for (const d of s.dr || []) for (const [fill] of d.s) { const full = d.f.replace("___", fill); if (scoreSpeech(full, full).score !== 100) bad.push(`${m.id} drill: ${full}`); }
      if (/\{(full)?name\}/.test(JSON.stringify(s))) bad.push(`${m.id} has an unfilled name`);
      const zh = s.w.map(w => w[2]); if (new Set(zh).size !== zh.length) bad.push(`${m.id} two words share one meaning`);
      for (const q of s.g.q) if (new Set([q[1], q[2], q[3]]).size !== 3 || !q[0].includes("___")) bad.push(`${m.id} question: ${q[0]}`);
    }
    return bad;
  });
  check('content: every lesson is consistent', contentBad.length === 0, contentBad.slice(0, 6).join(' / '));
  const heard = await p.evaluate(() => [["Let's meet at seven thirty sharp.", "let's meet at 7:30 sharp"], ["It's four hundred dollars a month.", "it's $400 a month"], ["It's Tuesday, the fifteenth.", "it's Tuesday the 15th"], ["Twelve thousand Taiwan dollars, please.", "12,000 Taiwan dollars please"], ["We'll arrive on May twenty-first.", "we will arrive on May 21st"], ["I can't connect to the Wi-Fi.", "I cannot connect to the WiFi"]].filter(([t, h]) => scoreSpeech(t, h).score !== 100).map(x => x[0]));
  check('speech: numbers heard as digits still match the written line', heard.length === 0, heard.join(' / '));
  const real = errs.filter(e => !/youtube|ytimg|fonts|ERR_|net::|Failed to load resource/i.test(e));
  check('controls and play buttons were tried at every stop', tapStops > 40 && tapped > 300 && played > 20, `${tapStops} stops, ${tapped} controls, ${played} play buttons pressed`);
  check('no page errors', real.length === 0, JSON.stringify(real));
  console.log(fails.length ? '\nFAILED ' + fails.length + '\n' + fails.join('\n') : '\nALL PASSED');
  await b.close(); process.exit(fails.length ? 1 : 0);
})().catch(e => { console.error('FATAL', e); process.exit(2); });
