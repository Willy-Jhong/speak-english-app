// End-to-end walk: first run, placement, one whole lesson through the dock, reviews, every lesson's every step.
// usage: node walk.js [dark] [sr] [noshots]
const { open, seed, SP } = require('./harness.js');
const fs = require('fs');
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
  // every stop also checks that no stray value was printed into the page
  const junk = async where => { const m = (await p.evaluate(() => document.body.innerText)).match(/\bnull\b|\bundefined\b|\bNaN\b|\[object /); if (m) check('no stray text at ' + where, false, m[0]); };
  const shot = async (name, full = false) => { await junk(name); if (!noshots) await p.screenshot({ path: OUT + 'w_' + name + '_' + tag + '.png', fullPage: full }); };
  const main = () => p.locator('.stepnav .btn.primary');
  const mainText = async () => (await main().innerText()).trim();
  // say a sentence: with the stand-in recogniser press the mic, otherwise type it
  const say = async text => {
    if (sr) { await p.evaluate(t => window.__say = t, text); await p.locator('.mic').last().click(); await p.waitForTimeout(420); }
    else { await p.locator('.typerow input').last().fill(text); await p.locator('.typerow .btn').last().click(); await p.waitForTimeout(120); }
  };
  const data = id => p.evaluate(id => stageData(id), id);
  const answer = async (st, how = 'right') => {     // answer the question on screen; returns true when the right option could be identified
    const stem = await p.locator('.q .stem').innerText();
    let ans = null;
    for (const w of st.w) { if (stem === `「${w[0]}」是什麼意思？`) ans = w[2]; if (stem === `「${w[2]}」的英文是？`) ans = w[0]; }
    for (const ph of st.ph) if (stem === `想說「${ph[1]}」，英文怎麼說？`) ans = ph[0];
    for (const q of st.g.q) if (stem === q[0]) ans = q[1];
    const opts = p.locator('.opt');
    if (ans && how === 'right') await p.locator(`.opt[data-v=${JSON.stringify(ans)}]`).first().click();
    else if (ans) { const n = await opts.count(); for (let k = 0; k < n; k++) { if ((await opts.nth(k).getAttribute('data-v')) !== ans) { await opts.nth(k).click(); break; } } }
    else await opts.first().click();
    await p.waitForTimeout(80);
    return !!ans;
  };

  /* ---------- first run ---------- */
  await go('home');
  check('first run shows welcome', await p.locator('.welcome').count() === 1);
  check('welcome hides chrome', await p.evaluate(() => document.body.classList.contains('focus')));
  await shot('welcome');
  await p.click('text=直接從第 1 課開始'); await p.waitForTimeout(400);
  check('home after welcome', await p.locator('.hero').count() === 1);
  check('home hero has subtitle', (await p.locator('.sub-en').innerText()).length > 3);
  await shot('home_new', true);

  /* ---------- lesson 1, start to finish ---------- */
  await p.locator('.hero .btn.primary').click(); await p.waitForTimeout(600);
  const st = await data(1);
  const names = await p.$$eval('.cues button .li-t', bs => bs.map(x => x.textContent));
  console.log('STEPS', names.join(' | '));
  check('lesson opens on its cover with 9 steps', names.length === 9, String(names.length));
  check('cover: start button', (await mainText()).includes('開始上課'), await mainText());
  await shot('cover', true);
  await main().click(); await p.waitForTimeout(400);
  // words
  check('words: dock says next word', (await mainText()).startsWith('下一個單字'), await mainText());
  await shot('words0');
  await p.click('text=看意思'); await p.waitForTimeout(250);
  await say(st.w[0][3]); await shot('words1');
  check('words: score shown', await p.locator('.scorebox').count() === 1);
  await main().click(); await p.waitForTimeout(120);
  check('words: back button appears on 2nd word', await p.locator('.stepnav .back-btn').count() === 1);
  await p.locator('.stepnav .back-btn').click(); await p.waitForTimeout(120);
  check('words: back returns to word 1', (await p.locator('.flash .eyebrow').first().innerText()).includes('01'));
  for (let i = 0; i < st.w.length - 1; i++) { await main().click(); await p.waitForTimeout(60); }
  check('words: last word offers quiz', (await mainText()).startsWith('做小測驗'), await mainText());
  await main().click(); await p.waitForTimeout(200);
  check('quiz: next disabled before answering', await main().isDisabled());
  await shot('quiz0');
  let known = 0;
  for (let i = 0; i < st.w.length; i++) {
    if (await answer(st, i === 1 ? 'wrong' : 'right')) known++;
    if (i === 0) await shot('quiz_right'); if (i === 1) await shot('quiz_wrong');
    check('quiz: next enabled after answering #' + (i + 1), !(await main().isDisabled()));
    await main().click(); await p.waitForTimeout(90);
  }
  await p.waitForTimeout(300); await shot('quiz_end');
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
  for (let i = 0; i < st.ph.length; i++) { await answer(st); await main().click(); await p.waitForTimeout(90); }
  check('phrases: done', (await mainText()).startsWith('下一步') && !(await main().isDisabled()), await mainText());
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
  for (let k = 0; k < st.sp.length; k++) { if (sr) { await p.evaluate(t => window.__say = t, st.sp[k][1]); await p.locator('.mic').nth(k).click(); await p.waitForTimeout(420); } else { await p.locator('.typerow input').nth(k).fill(st.sp[k][1]); await p.locator('.typerow .btn').nth(k).click(); await p.waitForTimeout(120); } }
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
  check('finish: dock is gone', await p.locator('.stepnav .btn').count() === 0);
  check('finish: up next card', await p.locator('.upnext').count() === 1);
  await go('home'); await shot('home_after', true);
  check('home: next lesson is 2', (await p.locator('.slate').innerText()).includes('002'));
  /* a finished lesson reopens on its cover; a half-done one resumes where it stopped */
  await go('stage-1'); check('finished lesson reopens on cover', await p.locator('.cues button.ok').count() === 9 && (await mainText()).includes('從頭再練一次'), await mainText());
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
  await p.click('text=解鎖並看課程地圖'); await p.waitForTimeout(400);
  check('placement: lands on map', await p.locator('details.level').count() > 5);
  await shot('map_after', true);

  /* ---------- seeded learner: reviews, tests, library, settings ---------- */
  await p.evaluate(seed); await p.reload(); await p.waitForTimeout(500);
  await go('review'); await shot('review0');
  let left = await p.evaluate(() => dueWords().length); const due0 = left;
  for (let k = 0; k < 40 && await p.locator('text=看答案').count(); k++) { await p.click('text=看答案'); await p.waitForTimeout(40); if (k === 0) await shot('review1'); await p.locator('.btn', { hasText: /^記得$/ }).click(); await p.waitForTimeout(60); }
  check('review: deck cleared', await p.evaluate(() => dueWords().length) === 0, 'was ' + due0);
  await shot('review_end');
  await go('weak'); await shot('weak', true);
  await go('vtest');
  for (let k = 0; k < 35; k++) { await p.locator('.opt').nth(k % 3 === 0 ? 4 : 0).click(); await p.waitForTimeout(25); if (k === 0) await shot('vtest_q'); }
  await p.waitForTimeout(200); await shot('vtest_end', true);
  check('vtest: result saved', await p.evaluate(() => S.vt.length) === 3);
  await go('lib');
  const nAll = parseInt(await p.locator('#app .view > .eyebrow').innerText());
  await p.locator('.steps.filter button', { hasText: '英式' }).click(); await p.waitForTimeout(150);
  const nUK = parseInt(await p.locator('#app .view > .eyebrow').innerText()); check('lib: accent filter narrows', nUK > 0 && nUK < nAll, nUK + ' of ' + nAll);
  await p.locator('.libcard').first().click(); await p.waitForTimeout(300); await shot('lib_play');
  check('lib: player opens', await p.locator('.video').count() === 1);
  await go('me');
  await p.locator('.seg-ctl button', { hasText: '深色' }).click(); await p.waitForTimeout(150);
  check('settings: dark theme applied', await p.evaluate(() => document.documentElement.dataset.theme) === 'dark');
  await p.locator('.seg-ctl button', { hasText: '跟隨手機' }).click(); await p.waitForTimeout(100);
  check('settings: auto theme clears attribute', await p.evaluate(() => !document.documentElement.dataset.theme));
  await go('wordlist'); await p.fill('input[type=text]', 'latte'); await p.waitForTimeout(100);
  check('wordlist: search works', await p.locator('.list > *').count() === 1);
  await go('report'); check('report: log shows a week', await p.locator('.logrow').count() === 7);
  await p.locator('text=再看更早的紀錄').click(); await p.waitForTimeout(100); check('report: more days on request', await p.locator('.logrow').count() > 7);

  /* ---------- every lesson, every step opens ---------- */
  await p.evaluate(() => { S.stage = 21; save(); });
  const total = await p.evaluate(() => INDEX.stages.filter(s => s.file).length);
  for (let id = 1; id <= total; id++) {
    await go('stage-' + id);
    if (!(await p.locator('.cues').count())) { await p.locator('.lcount').click(); await p.waitForTimeout(120); }
    const n = await p.locator('.cues button').count();
    for (let i = 0; i < n; i++) { await p.locator('.cues button').nth(i).click(); await p.waitForTimeout(110); if (!(await p.locator('.stepnav .btn.primary').count())) check(`lesson ${id} step ${i + 1} has a dock`, false); await junk(`lesson ${id} step ${i + 1}`); await p.locator('.lcount').click(); await p.waitForTimeout(70); }
    if (!(n === 9 || n === 10)) check(`lesson ${id} step count`, false, String(n));
  }
  check('all lessons open: ' + total, total === 20);
  const real = errs.filter(e => !/youtube|ytimg|fonts|ERR_|net::|Failed to load resource/i.test(e));
  check('no page errors', real.length === 0, JSON.stringify(real));
  console.log(fails.length ? '\nFAILED ' + fails.length + '\n' + fails.join('\n') : '\nALL PASSED');
  await b.close(); process.exit(fails.length ? 1 : 0);
})().catch(e => { console.error('FATAL', e); process.exit(2); });
