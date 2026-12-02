// Word-quiz options, built with the app's own functions over every pool a learner can meet: the 12 words of each lesson
// and the words of the lessons each checkpoint covers. A question must have four different options with the answer among
// them, and no wrong option may be a second right answer: a word whose Chinese meaning overlaps the answer's, or one
// that sounds the same. usage: node tools/test/quiz.js (after build.py). No browser needed.
const fs = require('fs'), path = require('path');
const R = path.join(__dirname, '..', '..');
const src = fs.readFileSync(path.join(R, 'app.js'), 'utf8');
const a = src.indexOf('/* two glosses clash'), b = src.indexOf('const gq = ');
if (a < 0 || b < a) { console.log('FAIL the quiz builders were not found in app.js'); process.exit(1); }
const shuffle = x => { x = x.slice(); for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; } return x; };
const pick = (x, n) => shuffle(x).slice(0, n);
const { wq, wqr, wql, zclash, alike } = new Function('shuffle', 'pick', src.slice(a, b) + '; return { wq, wqr, wql, zclash, alike };')(shuffle, pick);
const all = [];
for (const f of fs.readdirSync(path.join(R, 'data')).filter(f => /^stages-/.test(f)).sort()) all.push(...JSON.parse(fs.readFileSync(path.join(R, 'data', f), 'utf8')));
all.sort((x, y) => x.id - y.id);
const by = Object.fromEntries(all.map(s => [s.id, s]));
let pools = 0, built = 0, bad = 0, fewest = Infinity;
const fail = (...m) => { bad++; console.log('FAIL', ...m); };
const check = (tag, pool) => {
  pools++;
  for (const w of pool) {
    const free = pool.filter(x => x[0] !== w[0] && x[2] !== w[2] && !zclash(x[2], w[2]) && !alike(x[0], w[0])).length;
    fewest = Math.min(fewest, free);
    if (free < 3) fail(tag, w[0], 'has only', free, 'usable wrong options');
    for (let k = 0; k < 30; k++) for (const make of [wq, wqr, wql]) {
      const q = make({}, w, pool, 'k'); built++;
      if (q.opts.length !== 4 || new Set(q.opts).size !== 4 || !q.opts.includes(q.ans)) { fail(tag, w[0], 'options', JSON.stringify(q.opts)); continue; }
      for (const o of q.opts) {
        if (o === q.ans) continue;
        const other = pool.find(x => (make === wq ? x[2] : x[0]) === o);
        if (make !== wql && zclash(other[2], w[2])) fail(tag, w[0], 'is asked against', other[0], '(meanings overlap)');
        if (alike(other[0], w[0])) fail(tag, w[0], 'is asked against', other[0], '(they sound the same)');
      }
    }
  }
};
for (const s of all) { check('lesson ' + s.id, s.w); if (s.test) check('checkpoint ' + s.id, s.test.flatMap(i => by[i].w)); }
console.log(`${pools} pools, ${built} questions built, ${bad} problems; the tightest word still has ${fewest} wrong options to draw from`);
process.exit(bad ? 1 : 0);
