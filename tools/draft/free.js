// usage: node tools/draft/free.js "label: a, b, c" ...  (EXTRA=draft.js adds head words from a draft file)
// -> for each label prints FREE words and TAKEN words (exact match as head word or phrase)
const fs = require('fs'), path = require('path'), C = path.join(__dirname, '..', '..', 'content') + path.sep;
const W = new Map(), P = new Map();
const files = fs.readdirSync(C).filter(f => /^b\d+\.js$/.test(f)).map(f => C + f);
for (const x of (process.env.EXTRA || '').split(',').filter(Boolean)) files.push(path.resolve(x));
for (const f of files) for (const s of require(f)) {
  for (const l of s.w.trim().split('\n')) W.set(l.split('|')[0].trim().toLowerCase(), s.id);
  for (const l of s.ph.trim().split('\n')) P.set(l.split('|')[0].trim().toLowerCase().replace(/[^a-z' ]/g, '').trim(), s.id);
}
for (const arg of process.argv.slice(2)) {
  const i = arg.indexOf(':'), label = arg.slice(0, i), list = arg.slice(i + 1).split(',').map(x => x.trim().toLowerCase()).filter(Boolean);
  const free = [], taken = [], near = [];
  for (const c of list) {
    if (W.has(c)) { taken.push(`${c}(${W.get(c)})`); continue; }
    const n = [];
    for (const [w, id] of W) if (w !== c && (w.startsWith(c) || c.startsWith(w)) && Math.abs(w.length - c.length) <= 4 && Math.min(w.length, c.length) >= 4) n.push(`${w}@${id}`);
    free.push(c + (n.length ? `~[${n.join(',')}]` : ''));
  }
  console.log(`${label}\n  FREE: ${free.join(', ')}\n  TAKEN: ${taken.join(', ')}`);
}
