// the large head word of a card: every head word of the course, set by the app's own fitWord() the way the cards set it
// (beside two buttons and beside one), at three phone widths, with the display face and with the phone's own face.
// None may be broken inside a word, run wider than its box, or run to a third line.
// The same words on the small cards of the home page, set by fitSmall(): as a still (the word over its photograph)
// and as a text card. None may be broken inside a word; on a still none may run to a third line or into the tag above it.
//   node tools/test/fit.js [list]     list: also print every word that had to be set smaller
const { open, seed } = require('./harness.js');
const list = process.argv.includes('list');
(async () => {
  let bad = 0;
  for (const vw of [320, 360, 390]) {
    const { b, p, errs, go } = await open({ scale: 1, vw, vh: 844 });
    await p.goto('http://localhost:8765/#welcome'); await p.waitForTimeout(400);
    await p.evaluate(seed); await p.reload(); await p.waitForTimeout(600);
    await go('stage-1'); await p.waitForTimeout(300);
    for (const own of [false, true]) {
      if (own) await p.evaluate(() => document.documentElement.style.setProperty('--f-display', 'system-ui, sans-serif'));
      await p.evaluate(() => document.fonts.ready);
      const res = await p.evaluate(async () => {
        const host = document.querySelector('#app .view') || document.querySelector('#app');
        // a piece that has to stay on one line: letters up to a space, or up to and including a hyphen
        const split = el => { const t = el.firstChild, r = document.createRange(); for (const m of t.data.matchAll(/[^\s-]+-?|-+/g)) { r.setStart(t, m.index); r.setEnd(t, m.index + m[0].length); if (new Set([...r.getClientRects()].map(x => Math.round(x.top))).size > 1) return m[0]; } return ''; };
        const out = [], small = [];
        const gs = h('div', { class: 'hscroll wgrid stills' }), gt = h('div', { class: 'hscroll wgrid' }); host.append(gs, gt);
        for (const m of INDEX.stages.filter(s => s.file)) {
          const s = await stageData(m.id);
          for (const w of s.w) for (const still of [true, false]) {
            const card = wordCard(m.id, w.slice(0, 5), still, m.theme), el = card.querySelector('.wcard-w'); (still ? gs : gt).append(card); el._fit();
            const px = parseFloat(getComputedStyle(el).fontSize);
            small.push({ id: m.id, w: w[0], still, px, lines: Math.round(el.getBoundingClientRect().height / (px * 1.08)), split: split(el), over: el.scrollWidth > el.clientWidth, clash: still && el.getBoundingClientRect().top < card.querySelector('.wcard-top').getBoundingClientRect().bottom });
            card.remove();
          }
          for (const w of s.w) for (const two of [true, false]) {
            const el = fitWord(h('div', { class: 'word' }, w[0]));
            const box = h('div', { class: 'card flash' }, h('div', { class: 'row nw', style: 'justify-content:space-between;gap:12px' }, el, two ? h('div', { class: 'row nw', style: 'gap:6px' }, sayBtn(w[0]), slowBtn(w[0])) : sayBtn(w[0])));
            host.append(box); el._fit();
            const px = parseFloat(getComputedStyle(el).fontSize), row = el.parentElement, card = box.getBoundingClientRect();
            out.push({ id: m.id, w: w[0], two, px, lines: Math.round(el.getBoundingClientRect().height / px), split: split(el), over: el.scrollWidth > el.clientWidth || [...row.children].some(c => c.getBoundingClientRect().right > card.right + 1), stack: row.classList.contains('stack') });
            box.remove();
          }
        }
        gs.remove(); gt.remove();
        return { face: document.fonts.check('700 46px "Barlow Condensed"'), out, small };
      });
      const o = res.out, t = o.filter(x => x.two), fail = o.filter(x => x.split || x.over || x.lines > 2);
      const sizes = {}; for (const x of t) sizes[x.px] = (sizes[x.px] || 0) + 1;
      console.log(`${vw}px, ${own ? "the phone's own face" : res.face ? 'Barlow Condensed' : 'Barlow Condensed (not installed for tests, a stand-in face was used)'}: ${t.length} head words, ${t.filter(x => x.px < 46).length} set smaller, ${t.filter(x => x.stack).length} on a line of their own; sizes ${JSON.stringify(sizes)}`);
      if (list) console.log('   ' + t.filter(x => x.px < 46 || x.stack).map(x => `${x.w} ${x.px}${x.stack ? ' own line' : ''}`).join(' | '));
      for (const x of fail.slice(0, 20)) console.log(`FAIL lesson ${x.id} "${x.w}" beside ${x.two ? 'two buttons' : 'one button'} at ${x.px}px: ${x.split ? `broken inside "${x.split}"` : x.over ? 'wider than its box' : x.lines + ' lines'}`);
      if (fail.length > 20) console.log(`FAIL and ${fail.length - 20} more`);
      bad += fail.length;
      const sm = res.small, st = sm.filter(x => x.still), sfail = sm.filter(x => x.split || x.over || x.clash || (x.still && x.lines > 2));
      const ss = {}; for (const x of st) ss[x.px] = (ss[x.px] || 0) + 1;
      console.log(`   small cards: ${st.filter(x => x.px < 22).length} stills and ${sm.filter(x => !x.still && x.px < 21).length} text cards set smaller; still sizes ${JSON.stringify(ss)}`);
      if (list) console.log('   ' + st.filter(x => x.px < 22).map(x => `${x.w} ${x.px}`).join(' | '));
      for (const x of sfail.slice(0, 20)) console.log(`FAIL lesson ${x.id} "${x.w}" on a ${x.still ? 'still' : 'text card'} at ${x.px}px: ${x.split ? `broken inside "${x.split}"` : x.over ? 'wider than its card' : x.clash ? 'runs into the tag above it' : x.lines + ' lines'}`);
      if (sfail.length > 20) console.log(`FAIL and ${sfail.length - 20} more`);
      bad += sfail.length;
    }
    if (errs.length) { console.log('ERRORS', JSON.stringify(errs)); bad += errs.length; }
    await b.close();
  }
  console.log(bad ? `${bad} problems` : 'every head word fits without being broken');
  process.exit(bad ? 1 : 0);
})().catch(e => { console.error('FATAL', e); process.exit(1); });
