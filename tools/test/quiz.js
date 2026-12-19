// The questions of a lesson's quizzes and of the games, built with the app's own functions over every pool a learner can meet.
// Four choices (the 12 words of each lesson, and the words of the lessons each checkpoint covers): four different options with
// the answer among them, and no wrong option that is a second right answer: a word whose Chinese meaning overlaps the answer's,
// or one that sounds the same. Boards of pairs: every word of a lesson finds a place, and no two words on a board can be taken
// for each other. A still with a gap: the gap is the listed word, and the line without it no longer shows the word. Sentences
// to rebuild: every lesson has at least two, of three to ten tiles. usage: node tools/test/quiz.js (after build.py). No browser needed.
const fs = require('fs'), path = require('path');
const R = path.join(__dirname, '..', '..');
const src = fs.readFileSync(path.join(R, 'app.js'), 'utf8');
const a = src.indexOf('/* two glosses clash'), b = src.indexOf('const gq = '), c = src.indexOf('/* ---------- what the new cards are made from'), d = src.indexOf('/* ---------- the cards ----------');
if (a < 0 || b < a || c < b || d < c) { console.log('FAIL the quiz builders were not found in app.js'); process.exit(1); }
const shuffle = x => { x = x.slice(); for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; } return x; };
const pick = (x, n) => shuffle(x).slice(0, n), plain = s => s.replace(/[\[\]]/g, '');
const { wq, wqr, wql, zclash, alike, tileWords, buildable, clozeRe, clozable, clozeQ, pairClash, matchBoards, buildLines, shuffleNot, derange } = new Function('shuffle', 'pick', 'plain',
  src.slice(a, b) + src.slice(c, d) + '; return { wq, wqr, wql, zclash, alike, tileWords, buildable, clozeRe, clozable, clozeQ, pairClash, matchBoards, buildLines, shuffleNot, derange };')(shuffle, pick, plain);
const all = [];
// lessons say {name} where the learner gives their own name; the app fills it in before anything is built from a lesson
const personal = s => s.replace(/\{fullname\}/g, 'Alex Chen').replace(/\{name\}/g, 'Alex');
for (const f of fs.readdirSync(path.join(R, 'data')).filter(f => /^stages-/.test(f)).sort()) all.push(...JSON.parse(personal(fs.readFileSync(path.join(R, 'data', f), 'utf8'))));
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

/* ---------- boards of pairs ---------- */
let boards = 0, stills = 0, fewestStills = Infinity, lines = 0, fewestLines = Infinity, longest = 0;
for (const s of all) {
  for (let k = 0; k < 40; k++) {
    const [bs, rest] = matchBoards(s.w); boards += bs.length;
    if (rest.length || bs.length !== 2 || bs.some(x => x.length !== 6)) { fail('lesson', s.id, 'boards', bs.map(x => x.length).join('+'), 'left over', rest.map(w => w[0]).join(', ')); break; }
    if (new Set(bs.flat().map(w => w[0])).size !== s.w.length) { fail('lesson', s.id, 'a word is on two boards or on none'); break; }
    const clash = bs.flatMap(x => x.flatMap((w, i) => x.slice(i + 1).filter(y => pairClash(w, y)).map(y => w[0] + ' ~ ' + y[0])));
    if (clash.length) { fail('lesson', s.id, 'a board holds two words that can be taken for each other:', clash.join(', ')); break; }
  }
  /* ---------- stills with a gap ---------- */
  const cz = s.w.filter(clozable); fewestStills = Math.min(fewestStills, cz.length);
  if (cz.length < 3) fail('lesson', s.id, 'has only', cz.length, 'words that can be asked as a still with a gap');
  for (const w of cz) {
    stills++;
    const ex = plain(w[3]), gaps = [...ex.matchAll(clozeRe(w[0]))], left = ex.replace(clozeRe(w[0]), '$1');
    if (!w[5] || !w[5].f) fail('lesson', s.id, w[0], 'is asked as a still but has no photograph');
    if (!gaps.length || gaps.some(m => m[2].toLowerCase() !== w[0].toLowerCase())) fail('lesson', s.id, w[0], 'the gap is not the word:', ex);
    if (clozeRe(w[0]).test(left)) fail('lesson', s.id, w[0], 'still shows in its line after the gap is cut:', left);
    if (!w[4] || !w[4].trim()) fail('lesson', s.id, w[0], 'has no Chinese line to go by');
    for (let k = 0; k < 20; k++) {
      const q = clozeQ(w, s.w, 'k'); built++;
      if (q.kind !== 'cloze' || q.ans !== w[0] || q.opts.length !== 4 || new Set(q.opts).size !== 4 || !q.opts.includes(q.ans)) { fail('lesson', s.id, w[0], 'still: options', JSON.stringify(q.opts)); break; }
      for (const o of q.opts) { if (o === q.ans) continue; const other = s.w.find(x => x[0] === o); if (zclash(other[2], w[2]) || alike(other[0], w[0])) fail('lesson', s.id, w[0], 'still: asked against', other[0]); }
    }
  }
  /* ---------- sentences to rebuild ---------- */
  const ls = buildLines(s); lines += ls.length; fewestLines = Math.min(fewestLines, ls.length);
  if (ls.length < 2) fail('lesson', s.id, 'has only', ls.length, 'sentences that can be rebuilt from tiles');
  if (new Set(ls.map(l => tileWords(l.text).join(' ').toLowerCase())).size !== ls.length) fail('lesson', s.id, 'offers the same sentence twice');
  for (const l of ls) {
    const ts = tileWords(l.text); longest = Math.max(longest, ts.length);
    if (ts.length < 3 || ts.length > 10) fail('lesson', s.id, 'a sentence of', ts.length, 'tiles:', l.text);
    if (ts.some(x => !/[A-Za-z0-9]/.test(x) || /^[.,!?;:"“”‘'(\[]|[.,!?;:"“”)\]…]$/.test(x) || /[{}\[\]_]/.test(x))) fail('lesson', s.id, 'a tile that is not a word:', JSON.stringify(ts));
    if (!l.zh || !l.zh.trim()) fail('lesson', s.id, 'a sentence without its meaning:', l.text);
    const mixed = shuffleNot(ts.map((_, i) => i)); if (ts.length > 1 && mixed.every((x, i) => x === i)) fail('lesson', s.id, 'tiles were laid out in the order of the sentence:', l.text);
  }
}
/* ---------- the two shuffles the cards rely on ---------- */
for (let n = 2; n <= 8; n++) for (let k = 0; k < 200; k++) {
  const base = Array.from({ length: n }, (_, i) => i), x = derange(base), y = shuffleNot(base);
  if (x.length !== n || new Set(x).size !== n || x.some((v, i) => v === i)) { fail('derange leaves something in its place:', JSON.stringify(x)); break; }
  if (y.length !== n || new Set(y).size !== n || y.every((v, i) => v === i)) { fail('shuffleNot gives back the same order:', JSON.stringify(y)); break; }
}
console.log(`${pools} pools, ${built} questions built, ${boards} boards, ${stills} stills (at least ${fewestStills} a lesson), ${lines} sentences to rebuild (at least ${fewestLines} a lesson, ${longest} tiles at most), ${bad} problems; the tightest word still has ${fewest} wrong options to draw from`);
process.exit(bad ? 1 : 0);
