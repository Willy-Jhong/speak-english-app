// usage: [EXTRA=draft.js] node tools/draft/cand.js "w: a; b; c" "p: phrase one; phrase two"
// Checks candidate head words (w:) and phrases (p:) against every head word and phrase in content/ (+EXTRA):
// exact match, containment either way (pronouns folded), and for single words a same-stem head word.
const fs = require('fs'), path = require('path'), C = path.join(__dirname, '..', '..', 'content') + path.sep;
const fold = s => ' ' + s.toLowerCase().replace(/[’]/g, "'").replace(/\.\.\./g, ' ').replace(/[^a-z' -]/g, ' ').replace(/-/g, ' ').replace(/\b(my|your|his|her|their|our|one's|its|me|you|him|them|us|i|we|he|she|they|myself|yourself)\b/g, 'X').replace(/\b(am|is|are|was|were|i'm|it's|that's|you're|he's|she's|we're|they're)\b/g, 'B').replace(/\s+/g, ' ').trim() + ' ';
const W = [], P = [];
const files = fs.readdirSync(C).filter(f => /^b\d+\.js$/.test(f)).map(f => C + f);
for (const x of (process.env.EXTRA || '').split(',').filter(Boolean)) files.push(path.resolve(x));
for (const f of files) for (const s of require(f)) { for (const l of s.w.trim().split('\n')) W.push([l.split('|')[0].trim(), s.id]); for (const l of s.ph.trim().split('\n')) P.push([l.split('|')[0].trim(), s.id]); }
const multi = w => /[ -]/.test(w.trim());
for (const arg of process.argv.slice(2)) {
  const kind = arg[0], list = arg.slice(2).split(';').map(x => x.trim()).filter(Boolean);
  for (const c of list) {
    const fc = fold(c), hits = [];
    for (const [o, id] of W) { const fo = fold(o); if (fo === fc) hits.push(`= head "${o}"@${id}`); else if (multi(o) && multi(c) && (fo.includes(fc) || fc.includes(fo))) hits.push(`head "${o}"@${id}`); else if (kind === 'p' && multi(o) && fc.includes(fo)) hits.push(`contains head "${o}"@${id}`); else if (!multi(o) && !multi(c) && o.length >= 5 && c.length >= 5 && (o.toLowerCase().startsWith(c.toLowerCase().slice(0, Math.max(5, c.length - 3))) || c.toLowerCase().startsWith(o.toLowerCase().slice(0, Math.max(5, o.length - 3))))) hits.push(`~ head "${o}"@${id}`); }
    for (const [o, id] of P) { const fo = fold(o); if (fo === fc) hits.push(`= phrase "${o}"@${id}`); else if ((multi(c) || c.length >= 7) && fo.includes(fc)) hits.push(`in phrase "${o}"@${id}`); else if (kind === 'p' && fo.length > 8 && fc.includes(fo)) hits.push(`contains phrase "${o}"@${id}`); }
    console.log((hits.length ? 'XX ' : 'ok ') + c + (hits.length ? '  <-  ' + hits.join(', ') : ''));
  }
}
