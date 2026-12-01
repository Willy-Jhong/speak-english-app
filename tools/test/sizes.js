// layout sanity at other screen sizes: no sideways scroll, nothing wider than the screen
const { open, seed, SP } = require('./harness.js');
(async () => {
  for (const [vw, vh, name] of [[320, 568, 'se1'], [360, 640, 'small'], [768, 1024, 'tablet'], [844, 390, 'landscape']]) {
    const { b, p, errs, go } = await open({ scale: 1, vw, vh });
    await p.goto('http://localhost:8765/#welcome'); await p.waitForTimeout(500);
    const wide = async tagName => { const r = await p.evaluate(() => { const w = document.documentElement.clientWidth; const bad = [...document.querySelectorAll('body *')].filter(e => { const r = e.getBoundingClientRect(); return r.width > 0 && (r.right > w + 1 || r.left < -1) && !e.closest('.steps,.confetti'); }).slice(0, 4).map(e => e.tagName + '.' + e.className + ' ' + Math.round(e.getBoundingClientRect().right)); return { sw: document.documentElement.scrollWidth, w, bad }; }); if (r.sw > r.w || r.bad.length) console.log('OVERFLOW', name, tagName, JSON.stringify(r)); };
    await p.screenshot({ path: SP + 'shots/z_' + name + '_welcome.png', fullPage: true }); await wide('welcome');
    await p.evaluate(seed); await p.reload(); await p.waitForTimeout(500);
    for (const v of ['home', 'map', 'words', 'lib', 'report', 'me', 'wordlist', 'review', 'placement']) { await go(v); await wide(v); if (['home', 'report', 'map'].includes(v)) await p.screenshot({ path: SP + 'shots/z_' + name + '_' + v + '.png', fullPage: v !== 'map' }); }
    await go('stage-6'); await p.locator('.lcount').click(); await p.waitForTimeout(200); await wide('cover'); await p.screenshot({ path: SP + 'shots/z_' + name + '_cover.png' });
    const n = await p.locator('.cues button').count();
    for (let i = 0; i < n; i++) { await p.locator('.cues button').nth(i).click(); await p.waitForTimeout(250); await wide('step' + i); if (i === 0 || i === 4 || i === 6) await p.screenshot({ path: SP + 'shots/z_' + name + '_step' + i + '.png' }); await p.locator('.lcount').click(); await p.waitForTimeout(120); }
    // a lesson whose video is not ready yet has its own cover and home hero
    await p.evaluate(() => { S.stage = 21; save(); }); await go('home'); await wide('home21'); await go('stage-21'); await wide('cover21'); await p.screenshot({ path: SP + 'shots/z_' + name + '_cover21.png' });
    // every step of two lessons from the newest batch (long grammar titles, long role-play lines)
    await p.evaluate(() => { S.stage = 60; save(); });
    for (const id of [53, 59]) {
      await go('home'); await go('stage-' + id);
      if (!(await p.locator('.cues').count())) { await p.locator('.lcount').click(); await p.waitForTimeout(150); }
      const m = await p.locator('.cues button').count();
      for (let i = 0; i < m; i++) { await p.locator('.cues button').nth(i).click(); await p.waitForTimeout(250); await wide('lesson' + id + '-step' + i); if (id === 59 && i === 2) await p.screenshot({ path: SP + 'shots/z_' + name + '_grammar59.png' }); await p.locator('.lcount').click(); await p.waitForTimeout(120); }
    }
    console.log(name, 'done', JSON.stringify(errs));
    await b.close();
  }
})().catch(e => { console.error('FATAL', e); process.exit(1); });
