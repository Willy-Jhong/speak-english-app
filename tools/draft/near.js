// usage: node tools/draft/near.js <new b file> -> new head words that look like a form of an earlier head word
// (same word with different spacing or hyphen, same crude stem, or a phrase that contains an earlier phrase).
// The list is for a person to review: it prints candidates, not verdicts.
const fs = require('fs'), path = require('path'), C = path.join(__dirname, '..', '..', 'content') + path.sep;
const SUF = ['ization', 'isation', 'ational', 'fulness', 'ousness', 'iveness', 'ability', 'ibility', 'ically', 'ation', 'ition', 'ement', 'ments',
  'ness', 'ment', 'tion', 'sion', 'ions', 'able', 'ible', 'ance', 'ence', 'ancy', 'ency', 'ship', 'hood', 'less', 'ally', 'ical', 'ings', 'ious', 'eous',
  'ful', 'ous', 'ive', 'ize', 'ise', 'ing', 'ity', 'ies', 'ied', 'ism', 'ist', 'dom', 'ant', 'ent', 'ion', 'ure', 'age', 'ial', 'ual', 'cy',
  'ed', 'er', 'or', 'es', 'ly', 'al', 'ic', 'th', 'y', 's', 'e'];
const stem = w => { let s = w, again = true; while (again) { again = false; for (const x of SUF) if (s.endsWith(x) && s.length - x.length >= 3) { s = s.slice(0, -x.length); again = true; break; } } return s.replace(/(.)\1$/, '$1'); };
const flat = w => w.replace(/[^a-z]/g, '');
const head = f => { const out = []; for (const s of require(f)) for (const l of s.w.trim().split('\n')) out.push([l.split('|')[0].trim().toLowerCase(), s.id]); return out; };
const nb = path.resolve(process.argv[2]);
const old = []; for (const f of fs.readdirSync(C)) if (/^b\d+\.js$/.test(f) && C + f !== nb) old.push(...head(C + f));
const fresh = head(nb); let n = 0;
const STOP = new Set(['a', 'an', 'the', 'of', 'to', 'in', 'on', 'at', 'for', 'up', 'out', 'off', 'it', 'be', 'your', 'my', 'and', 'with', 'from', 'by', 'one', 'no']);
const words = w => w.split(/[ -]/).filter(x => x && !STOP.has(x));
fresh.forEach(([w, id], i) => {
  const hits = [], ws = words(w), single = !/[ -]/.test(w);
  for (const [o, oid] of old.concat(fresh.slice(0, i))) {
    if (o === w) { hits.push(`= ${o}@${oid}`); continue; }
    if (flat(o) === flat(w)) { hits.push(`spacing ${o}@${oid}`); continue; }
    const os = words(o), osingle = !/[ -]/.test(o);
    if (single && osingle) {
      const a = stem(w), b = stem(o);
      if (a === b || (Math.min(a.length, b.length) >= 5 && (a.startsWith(b) || b.startsWith(a)) && Math.abs(a.length - b.length) <= 1)) hits.push(`stem ${o}@${oid}`);
    } else if (!single && !osingle) {
      const common = ws.filter(x => os.some(y => stem(x) === stem(y)));
      if (ws.length && os.length && common.length === Math.min(ws.length, os.length) && common.length >= 2) hits.push(`phrase ${o}@${oid}`);
    } else {
      const one = single ? w : o, many = single ? os : ws;
      if (many.length <= 2 && many.some(x => x.length >= 5 && stem(x) === stem(one))) hits.push(`part ${o}@${oid}`);
    }
  }
  if (hits.length) { n++; console.log(`${id} ${w}  <-  ${hits.join(', ')}`); }
});
console.log(n, 'head words to review out of', fresh.length);
