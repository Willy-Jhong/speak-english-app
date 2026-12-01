// usage: node tools/draft/contain.js <new b file> -> (1) new head words that sit inside an earlier phrase or head word,
// (2) new phrases that contain an earlier multi-word head word or sit inside an earlier phrase. Pronouns are folded to "X".
const fs = require('fs'), path = require('path'), C = path.join(__dirname, '..', '..', 'content') + path.sep;
const nb = path.resolve(process.argv[2]);
const fold = s => ' ' + s.toLowerCase().replace(/[’]/g, "'").replace(/\.\.\./g, ' ').replace(/[^a-z' -]/g, ' ').replace(/-/g, ' ').replace(/\b(my|your|his|her|their|our|one's|its|me|you|him|them|us|i|we|he|she|they|myself|yourself)\b/g, 'X').replace(/\b(am|is|are|was|were|i'm|it's|that's|you're|he's|she's|we're|they're)\b/g, 'B').replace(/\s+/g, ' ').trim() + ' ';
const load = f => { const W = [], P = []; for (const s of require(f)) { for (const l of s.w.trim().split('\n')) W.push([l.split('|')[0].trim(), s.id]); for (const l of s.ph.trim().split('\n')) P.push([l.split('|')[0].trim(), s.id]); } return { W, P }; };
const oldW = [], oldP = [];
for (const f of fs.readdirSync(C)) if (/^b\d+\.js$/.test(f) && C + f !== nb) { const x = load(C + f); oldW.push(...x.W); oldP.push(...x.P); }
const N = load(nb); let n = 0;
const multi = w => /[ -]/.test(w.trim());
N.W.forEach(([w, id], i) => {
  const fw = fold(w), hits = [];
  for (const [p, pid] of oldP.concat(N.P.filter(x => x[1] !== id))) if (fold(p).includes(fw) && (multi(w) || w.length >= 7)) hits.push(`in phrase "${p}"@${pid}`);
  if (multi(w)) for (const [o, oid] of oldW.concat(N.W.slice(0, i))) { if (!multi(o)) continue; const fo = fold(o); if (fo !== fw && (fo.includes(fw) || fw.includes(fo))) hits.push(`head "${o}"@${oid}`); }
  if (hits.length) { n++; console.log(`W ${id} ${w}  <-  ${hits.join(', ')}`); }
});
N.P.forEach(([p, id], i) => {
  const fp = fold(p), hits = [];
  for (const [o, oid] of oldW) if (multi(o) && fp.includes(fold(o))) hits.push(`contains head "${o}"@${oid}`);
  for (const [o, oid] of oldP.concat(N.P.slice(0, i))) { const fo = fold(o); if (fo === fp) hits.push(`same as phrase "${o}"@${oid}`); else if (fo.length > 8 && fp.length > 8 && (fo.includes(fp) || fp.includes(fo))) hits.push(`overlaps phrase "${o}"@${oid}`); }
  if (hits.length) { n++; console.log(`P ${id} ${p}  <-  ${hits.join(', ')}`); }
});
console.log(n, 'items to review');
