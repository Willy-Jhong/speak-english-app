// The cover of every lesson: the goal, the short lines under it (the words to learn, one line about the main film, the
// checkpoint test), the day's steps, and nothing wider than the screen. The line about the film has to stay short: the whole
// hint belongs beside the film, and printed whole on the cover it buried the goal under a wall of text.
// usage: node cover.js [dark] [61-80]
const { open, seed } = require('./harness.js');
const args = process.argv.slice(2), dark = args.includes('dark');
const range = (args.find(a => /^\d+-\d+$/.test(a)) || '').split('-').map(Number);
const fails = [];
const check = (name, cond, extra = '') => { if (!cond) { fails.push(name + ' ' + extra); console.log('FAIL ' + name + (extra ? '  ' + extra : '')); } };
(async () => {
  const { b, p, errs, go } = await open({ dark, scale: 1, wait: 150 });
  await p.addInitScript(seed);
  await go('home');
  // every lesson is open to this learner, and none is half done (a half-done lesson reopens at its next step, not on its cover)
  const total = await p.evaluate(() => { const t = INDEX.stages.filter(s => s.file).length; S.stage = t + 1; S.prog = {}; save(); return t; });
  const from = range[0] || 1, to = Math.min(range[1] || total, total);
  let seen = 0, films = 0, tests = 0, most = [0, 0];
  for (let id = from; id <= to; id++) {
    await go('stage-' + id);
    try { await p.waitForSelector('.goal-t', { timeout: 5000 }); } catch (e) { check(`lesson ${id}: the cover opens`, false); continue; }
    const r = await p.evaluate(async id => {
      const s = await stageData(id), tips = [...document.querySelectorAll('.tip')], plain = t => t.replace(/[⁠\s]/g, '');
      return {
        want: (s.tips || []).map(plain), icons: s.tipi || [], film: !!(s.clips && s.clips.length), hint: s.clips && s.clips.length ? s.clips[s.main || 0].focus : '', test: !!s.test, goal: s.goal,
        text: tips.map(t => plain(t.innerText)), drawn: tips.map(t => { const v = t.querySelector('svg.ic'); return v ? Object.keys(ICONS).find(k => ic(k).innerHTML === v.innerHTML) || '?' : ''; }),
        lines: tips.map(t => { const d = t.lastElementChild; return Math.round(d.getBoundingClientRect().height / parseFloat(getComputedStyle(d).lineHeight)); }),
        goalOn: (document.querySelector('.goal-t') || {}).innerText || '', cues: document.querySelectorAll('.cues button').length, steps: INDEX.stages[id - 1].n,
        wide: document.documentElement.scrollWidth > innerWidth + 1, junk: (document.body.innerText.match(/\bnull\b|\bundefined\b|\bNaN\b|\[object /) || [''])[0]
      };
    }, id);
    seen++;
    const L = `lesson ${id}: `;
    check(L + 'the goal is on the cover', r.goalOn.trim() === r.goal.trim() && r.goal.length > 8, r.goalOn.slice(0, 30));
    check(L + 'the short lines are the ones in the lesson file', JSON.stringify(r.text) === JSON.stringify(r.want), JSON.stringify(r.text).slice(0, 120));
    check(L + 'every short line has its icon', r.icons.length === r.want.length && JSON.stringify(r.drawn) === JSON.stringify(r.icons), JSON.stringify(r.drawn) + ' for ' + JSON.stringify(r.icons));
    const k = r.icons.indexOf('clip');
    check(L + 'one line about the film, when there is a film', r.film ? r.icons.filter(x => x === 'clip').length === 1 : k < 0, JSON.stringify(r.icons));
    if (k >= 0) {
      films++;
      check(L + 'the line about the film is short', r.lines[k] <= 4 && r.want[k].length <= 110, r.lines[k] + ' lines, ' + r.want[k].length + ' characters');
      check(L + 'the line about the film comes from its hint', r.hint.replace(/[⁠\s]/g, '').includes(r.want[k].replace(/[。…]$/, '').slice(0, 12)) || /口音/.test(r.hint.slice(0, 8)), r.want[k].slice(0, 40));
      if (r.lines[k] > most[0]) most = [r.lines[k], id];
    }
    if (r.test) { tests++; check(L + 'a checkpoint lesson says so on its cover', r.want.some(t => t.includes('檢核測驗')), JSON.stringify(r.want)); }
    check(L + 'no short line runs past four lines', r.lines.every(n => n >= 1 && n <= 4), JSON.stringify(r.lines));
    check(L + 'the steps are listed', r.cues === r.steps && r.cues >= 8, r.cues + ' on screen, ' + r.steps + ' in the index');
    check(L + 'nothing is wider than the screen', !r.wide);
    check(L + 'no stray text', !r.junk, r.junk);
  }
  console.log(`covers opened: ${seen} (lessons ${from} to ${to}), with a line about the film: ${films}, checkpoint lessons: ${tests}, longest film line: ${most[0]} lines (lesson ${most[1]})`);
  check('every lesson in the range was opened', seen === to - from + 1, seen + ' of ' + (to - from + 1));
  const real = errs.filter(e => !/youtube|ytimg|fonts|ERR_|net::|Failed to load resource/i.test(e));
  check('no page errors', real.length === 0, JSON.stringify(real));
  console.log(fails.length ? '\nFAILED ' + fails.length + '\n' + fails.join('\n') : '\nALL PASSED');
  await b.close(); process.exit(fails.length ? 1 : 0);
})().catch(e => { console.error('FATAL', e); process.exit(2); });
