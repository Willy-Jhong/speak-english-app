// layout sanity at other screen sizes: no sideways scroll, nothing wider than the screen
const { open, seed, voice, cards, SP } = require('./harness.js');
(async () => {
  for (const [vw, vh, name] of [[320, 568, 'se1'], [360, 640, 'small'], [768, 1024, 'tablet'], [844, 390, 'landscape']]) {
    const { b, p, errs, go } = await open({ scale: 1, vw, vh });
    await p.addInitScript(voice, 'ok');
    await p.goto('http://localhost:8765/#welcome'); await p.waitForTimeout(500);
    const wide = async tagName => { const r = await p.evaluate(() => { const w = document.documentElement.clientWidth; const bad = [...document.querySelectorAll('body *')].filter(e => { const r = e.getBoundingClientRect(); return r.width > 0 && (r.right > w + 1 || r.left < -1) && !e.closest('.steps,.confetti,.hscroll'); }).slice(0, 4).map(e => e.tagName + '.' + e.className + ' ' + Math.round(e.getBoundingClientRect().right)); return { sw: document.documentElement.scrollWidth, w, bad }; }); if (r.sw > r.w || r.bad.length) console.log('OVERFLOW', name, tagName, JSON.stringify(r)); };
    await p.screenshot({ path: SP + 'shots/z_' + name + '_welcome.png', fullPage: true }); await wide('welcome');
    await p.evaluate(seed); await p.reload(); await p.waitForTimeout(500);
    for (const v of ['home', 'map', 'words', 'lib', 'report', 'plan', 'me', 'sound', 'credits', 'wordlist', 'review', 'placement']) { await go(v); await wide(v); if (['home', 'report', 'map', 'plan'].includes(v)) await p.screenshot({ path: SP + 'shots/z_' + name + '_' + v + '.png', fullPage: v !== 'map' }); }
    await go('stage-6'); await p.locator('.lcount').click(); await p.waitForTimeout(200); await wide('cover'); await p.screenshot({ path: SP + 'shots/z_' + name + '_cover.png' });
    const n = await p.locator('.cues button').count();
    for (let i = 0; i < n; i++) { await p.locator('.cues button').nth(i).click(); await p.waitForTimeout(250); await wide('step' + i); if (i === 0 || i === 4 || i === 6) await p.screenshot({ path: SP + 'shots/z_' + name + '_step' + i + '.png' }); await p.locator('.lcount').click(); await p.waitForTimeout(120); }
    // a lesson whose video is not ready yet has its own cover and home hero
    await p.evaluate(() => { S.stage = 21; save(); }); await go('home'); await wide('home21'); await go('stage-21'); await wide('cover21'); await p.screenshot({ path: SP + 'shots/z_' + name + '_cover21.png' });
    // every step of the three lessons with the longest grammar text (titles and pattern chips are the tightest fit)
    const longest = await p.evaluate(async () => { const a = []; for (const m of INDEX.stages.filter(s => s.file)) { const s = await stageData(m.id); a.push([s.g.t.length + s.g.p.length, m.id]); } S.stage = a.length + 1; save(); return a.sort((x, y) => y[0] - x[0]).slice(0, 3).map(x => x[1]); });
    for (const id of longest) {
      await go('home'); await go('stage-' + id);
      if (!(await p.locator('.cues').count())) { await p.locator('.lcount').click(); await p.waitForTimeout(150); }
      const names = await p.$$eval('.cues button .li-t', bs => bs.map(x => x.textContent));
      for (let i = 0; i < names.length; i++) { await p.locator('.cues button').nth(i).click(); await p.waitForTimeout(250); await wide('lesson' + id + '-step' + i); if (id === longest[0] && names[i] === '句型') await p.screenshot({ path: SP + 'shots/z_' + name + '_grammar.png' }); await p.locator('.lcount').click(); await p.waitForTimeout(120); }
    }
    // the games and the awards, with the real words of three lessons in the word book: the list, every kind of card, the quick round, and a result card
    const { answer } = cards(p);
    await p.evaluate(async () => { for (const id of [1, 2, 3]) { const s = await stageData(id); s.w.forEach(w => addWord(id + ':' + w[0], w[0], w[2], w[3], 'stage:' + id)); S.prog[id] = STEPS.map(x => x[0]); } save(); });
    for (const v of ['play', 'awards', 'play-cloze', 'play-build', 'play-spell']) { await go(v); await p.waitForTimeout(300); await wide(v); if (!v.includes('-')) await p.screenshot({ path: SP + 'shots/z_' + name + '_' + v + '.png', fullPage: true }); }
    for (const v of ['play-match', 'play-speed']) { await go(v); await wide(v + '-start'); await p.locator('[data-go]').click(); await p.waitForTimeout(300); await wide(v); if (v === 'play-match') { await answer({}); await wide(v + '-done'); } }
    await go('play-daily'); await p.waitForTimeout(300);
    for (let n = 0; n < 20 && await p.locator('.q').count(); n++) { await wide('daily-card-' + (n + 1)); await answer({}); await wide('daily-card-' + (n + 1) + '-answered'); await p.locator('.stepnav .btn.primary').click(); await p.waitForTimeout(150); }
    await p.waitForTimeout(300); await wide('daily-result'); await p.screenshot({ path: SP + 'shots/z_' + name + '_daily_result.png', fullPage: true });
    console.log(name, 'done', JSON.stringify(errs));
    await b.close();
  }
})().catch(e => { console.error('FATAL', e); process.exit(1); });
