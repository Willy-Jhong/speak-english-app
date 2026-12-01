// usage: node tools/draft/dups.js <new b file> [new t file] -> sentences in the new files that already appear in another lesson (or twice in the new files)
const fs = require('fs'), path = require('path'), C = path.join(__dirname, '..', '..', 'content') + path.sep;
const key = s => s.toLowerCase().replace(/\[|\]/g, '').replace(/[^a-z0-9' ]/g, ' ').replace(/\s+/g, ' ').trim();
const seen = new Map();
const add = (k, where, isNew) => { if (k.split(' ').length < 4) return; if (!seen.has(k)) seen.set(k, []); seen.get(k).push([where, isNew]); };
const rows = s => s.trim().split('\n').map(l => l.split('|').map(x => x.trim()));
const sents = t => t.split(/(?<=[.?!])\s+/).map(x => x.trim()).filter(Boolean);
const loadB = (f, isNew) => { for (const s of require(f)) {
  for (const r of rows(s.w)) for (const x of sents(r[3])) add(key(x), `${s.id} w:${r[0]}`, isNew);
  for (const r of rows(s.ph)) { add(key(r[0]), `${s.id} ph`, isNew); for (const x of sents(r[2])) add(key(x), `${s.id} ph-ex`, isNew); }
  for (const r of rows(s.g.x)) for (const x of sents(r[0])) add(key(x), `${s.id} g.x`, isNew);
  for (const r of rows(s.g.q)) add(key(r[0].replace('___', r[1])), `${s.id} g.q`, isNew);
  for (const r of rows(s.sh)) for (const x of sents(r[0])) add(key(x), `${s.id} sh`, isNew);
  for (const r of rows(s.sp)) for (const x of sents(r[1])) add(key(x), `${s.id} sp`, isNew);
} };
const loadT = (f, isNew) => { for (const s of require(f)) {
  for (const d of s.dr) for (const r of rows(d.s)) add(key(d.f.replace('___', r[0])), `${s.id} dr`, isNew);
  for (const r of rows(s.rp.t)) { for (const x of sents(r[0])) add(key(x), `${s.id} rp-partner`, isNew); for (const x of sents(r[2])) add(key(x), `${s.id} rp-model`, isNew); }
} };
const nb = path.resolve(process.argv[2]), nt = process.argv[3] && path.resolve(process.argv[3]);
for (const f of fs.readdirSync(C)) { const p = C + f; if (/^b\d+\.js$/.test(f) && p !== nb) loadB(p, false); if (/^t\d+\.js$/.test(f) && p !== nt) loadT(p, false); }
loadB(nb, true); if (nt) loadT(nt, true);
let n = 0;
for (const [k, v] of seen) { if (v.length < 2 || !v.some(x => x[1])) continue; const lessons = new Set(v.map(x => x[0].split(' ')[0])); if (lessons.size < 2) continue; n++; console.log(k, ' <= ', v.map(x => x[0]).join(' | ')); }
console.log(n, 'repeated sentences across lessons');
