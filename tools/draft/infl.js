// usage: node tools/draft/infl.js -> head words anywhere in the course that are the same word in another form
// (plural, -ed, -ing) or the same letters with other spacing or hyphens. Read the list: pairs with a different meaning
// (dish "a course" and dishes "plates and bowls", customs and custom) are fine; the same meaning twice is a wasted word.
const fs = require('fs'), path = require('path'), C = path.join(__dirname, '..', '..', 'content') + path.sep;
const all = [];
for (const f of fs.readdirSync(C).filter(f => /^b\d+\.js$/.test(f)).sort()) for (const L of require(C + f)) for (const row of L.w.trim().split('\n')) { const [en, pos, zh] = row.split('|'); all.push({ id: L.id, en, pos, zh }); }
const forms = w => { const o = new Set([w + 's', w + 'es', w + 'd', w + 'ed', w + 'ing', w + w.slice(-1) + 'ed', w + w.slice(-1) + 'ing']); if (w.endsWith('y')) { o.add(w.slice(0, -1) + 'ies'); o.add(w.slice(0, -1) + 'ied'); } if (w.endsWith('e')) o.add(w.slice(0, -1) + 'ing'); return o; };
const squash = w => w.toLowerCase().replace(/[\s-]+/g, '');
let n = 0;
all.forEach((a, i) => all.slice(i + 1).forEach(b => {
  const A = a.en.toLowerCase(), B = b.en.toLowerCase();
  const why = squash(A) === squash(B) ? 'spacing' : !/\s/.test(A) && !/\s/.test(B) && (forms(A).has(B) || forms(B).has(A)) ? 'form' : '';
  if (why) { n++; console.log(`${why}: ${a.en} (${a.pos} ${a.zh}) @${a.id}  ~  ${b.en} (${b.pos} ${b.zh}) @${b.id}`); }
}));
console.log(n + ' pairs to read, ' + all.length + ' head words in total');
