// usage: TFILE=<t file> node tools/draft/kwcheck.js -> same checks as tools/test/keywords.js, straight from a draft file
// (the file goes in TFILE because tools/test/text.js reads argv[2] as an alternative app.js path)
const { norm, kwCheck, scoreSpeech } = require('../test/text.js'); const path = require('path');
const T = require(path.resolve(process.env.TFILE)); let bad = 0, n = 0;
const rows = s => s.trim().split('\n').map(l => l.split('|').map(x => x.trim()));
for (const s of T) {
  for (const [line, task, model, kw] of rows(s.rp.t)) {
    n++; const r = kwCheck(model, kw); if (r.some(x => !x.ok)) { bad++; console.log('MODEL FAILS', s.id, model, '|', kw, r.filter(x => !x.ok).map(x => x.g)); }
    for (const g of kw.split(',')) for (const a of g.split('/')) if (!norm(a).length) { bad++; console.log('EMPTY ALT', s.id, kw); }
    for (const off of ['I do not know', 'yes', 'no', 'okay', 'I am not sure', 'sorry']) { const o = kwCheck(off, kw); if (o.every(x => x.ok)) { bad++; console.log('TOO LOOSE', s.id, JSON.stringify(off), kw); } }
  }
  for (const d of s.dr) for (const [fill] of rows(d.s)) { const full = d.f.replace('___', fill); if (scoreSpeech(full, full).score !== 100) { bad++; console.log('DRILL', s.id, full); } }
}
console.log(n, 'role-play turns checked,', bad, 'problems');
