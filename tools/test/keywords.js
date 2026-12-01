// Every role-play model answer must pass its own keywords, and no keyword set may accept "I do not know". usage: node tools/test/keywords.js (after build.py)
const { norm, kwCheck, scoreSpeech } = require('./text.js'); const fs = require('fs'), path = require('path');
const D = path.join(__dirname, '../../data/'); let bad = 0, n = 0;
for (const f of fs.readdirSync(D).filter(x => x.startsWith('stages-'))) {
  for (const s of JSON.parse(fs.readFileSync(D + f, 'utf8').replace(/\{fullname\}/g, 'Alex Chen').replace(/\{name\}/g, 'Alex'))) {
    for (const [line, task, model, kw] of (s.rp ? s.rp.t : [])) {
      n++; const r = kwCheck(model, kw); if (r.some(x => !x.ok)) { bad++; console.log('MODEL FAILS', s.id, model, '|', kw, r.filter(x => !x.ok).map(x => x.g)); }
      for (const g of kw.split(',')) for (const a of g.split('/')) if (!norm(a).length) { bad++; console.log('EMPTY ALT', s.id, kw); }
      const off = kwCheck('I do not know', kw); if (off.every(x => x.ok)) { bad++; console.log('TOO LOOSE', s.id, kw); }
    }
    for (const d of (s.dr || [])) for (const [fill] of d.s) { const full = d.f.replace('___', fill); if (scoreSpeech(full, full).score !== 100) { bad++; console.log('DRILL', s.id, full); } }
  }
}
console.log(n, 'role-play turns checked,', bad, 'problems');
