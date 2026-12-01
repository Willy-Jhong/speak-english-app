// usage: node tools/draft/phfree.js "phrase one; phrase two; ..." -> prints which phrases are already taught (exact, or same letters) and near matches
const fs = require('fs'), path = require('path'), C = path.join(__dirname, '..', '..', 'content') + path.sep;
const files = fs.readdirSync(C).filter(f => /^b\d+\.js$/.test(f)).map(f => C + f);
for (const x of (process.env.EXTRA || '').split(',').filter(Boolean)) files.push(path.resolve(x));
const key = s => s.toLowerCase().replace(/[^a-z' ]/g, '').replace(/\s+/g, ' ').trim();
const P = new Map(), W = new Map();
for (const f of files) for (const s of require(f)) {
  for (const l of s.ph.trim().split('\n')) P.set(key(l.split('|')[0]), s.id);
  for (const l of s.w.trim().split('\n')) W.set(key(l.split('|')[0]), s.id);
}
for (const c of process.argv[2].split(';').map(x => x.trim()).filter(Boolean)) {
  const k = key(c); const hits = [];
  if (P.has(k)) hits.push('PHRASE in ' + P.get(k));
  if (W.has(k)) hits.push('WORD in ' + W.get(k));
  const words = k.split(' ').filter(w => w.length > 3);
  for (const [p, id] of P) if (p !== k) { const pw = p.split(' '); const common = words.filter(w => pw.includes(w)); if (words.length && common.length >= Math.max(2, Math.ceil(words.length * 0.6))) hits.push(`~ "${p}" (${id})`); }
  console.log((hits.length ? 'XX ' : 'ok ') + c + (hits.length ? '  <- ' + hits.join('; ') : ''));
}
