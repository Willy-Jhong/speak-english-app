// Lint a lesson file before it goes into content/. usage: node tools/lint.js <bNN.js> [tNN.js]
// Reports: field counts, repeated head words (against every content/b*.js), repeated meanings,
// examples that do not show their word, questions with repeated options, digits in spoken lines, heteronyms.
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..') + '/';
const file = path.resolve(process.argv[2]);
const rows = (s, n, where) => s.trim().split('\n').map(l => { const p = l.split('|').map(x => x.trim()); if (p.length !== n) out.push(`${where}: expected ${n} fields, got ${p.length}: ${l}`); return p; });
const out = [];
const used = new Map(), usedPh = new Map(), usedZh = new Map();
const batchFiles = fs.readdirSync(ROOT + 'content').filter(f => /^b\d+\.js$/.test(f)).map(f => ROOT + 'content/' + f).filter(f => path.resolve(f) !== file);
for (const f of batchFiles) for (const s of require(f)) {
  for (const [en, , zh] of rows(s.w, 5, 'old ' + s.id)) { used.set(en.toLowerCase(), s.id); usedZh.set(zh, [en, s.id]); }
  for (const [en] of rows(s.ph, 3, 'old ' + s.id)) usedPh.set(en.toLowerCase(), s.id);
}
const HETERO = 'live read close lead tear wind wound bow row minute present record object content desert refuse use excuse bass dove produce permit conduct conflict contest contrast convert decrease increase import export insult perfect protest rebel reject subject suspect transport separate estimate graduate duplicate moderate alternate associate deliberate elaborate appropriate house abuse advocate attribute coordinate delegate invalid resume'.split(' ');
const stem = w => w.toLowerCase().replace(/[^a-z' -]/g, '');
const L = require(file);
const ids = L.map(s => s.id); out.push(`lessons ${ids[0]}-${ids[ids.length - 1]} (${ids.length})`);
let nWords = 0;
for (const s of L) {
  const w = 'L' + s.id;
  if (!s.goal) out.push(w + ' no goal');
  const W = rows(s.w, 5, w + ' w'), PH = rows(s.ph, 3, w + ' ph'), X = rows(s.g.x, 2, w + ' gx'), Q = rows(s.g.q, 5, w + ' gq'), SH = rows(s.sh, 2, w + ' sh'), SP = rows(s.sp, 2, w + ' sp');
  if (W.length !== 12) out.push(`${w} has ${W.length} words`);
  if (PH.length !== 4) out.push(`${w} has ${PH.length} phrases`);
  if (X.length !== 3) out.push(`${w} has ${X.length} grammar examples`);
  if (Q.length !== 5) out.push(`${w} has ${Q.length} questions`);
  if (SH.length !== 6) out.push(`${w} has ${SH.length} shadow lines`);
  if (SP.length !== 2) out.push(`${w} has ${SP.length} speaking tasks`);
  if (s.id % 10 === 0 && !(s.test && s.test.length === 9)) out.push(`${w} checkpoint without test list`);
  if (s.id % 10 !== 0 && s.test) out.push(`${w} has a test list but is not a checkpoint`);
  for (const k of ['t', 'p', 'e']) if (!s.g[k]) out.push(`${w} grammar ${k} missing`);
  const zhs = new Set();
  for (const [en, pos, zh, ex, exz] of W) {
    nWords++;
    const k = en.toLowerCase();
    if (used.has(k)) out.push(`${w} word "${en}" already taught in lesson ${used.get(k)}`);
    for (const [pk, pid] of usedPh) if (pk.replace(/[^a-z' ]/g, '').trim() === k.replace(/[^a-z' ]/g, '').trim()) out.push(`${w} word "${en}" is already a phrase in lesson ${pid}`);
    used.set(k, s.id);
    if (zhs.has(zh)) out.push(`${w} two words share the meaning ${zh}`); zhs.add(zh);
    if (usedZh.has(zh)) out.push(`${w} note: "${en}" has the same meaning text as "${usedZh.get(zh)[0]}" (lesson ${usedZh.get(zh)[1]}): ${zh}`);
    usedZh.set(zh, [en, s.id]);
    if (!/^(n|v|adj|adv|phr|prep|pron|conj|interj|det|num)\.(\/(n|v|adj|adv|phr|prep|interj)\.)*$/.test(pos)) out.push(`${w} odd part of speech "${pos}" for ${en}`);
    // the example should show the word (allowing endings and a changed last letter)
    const parts = k.replace(/^(be|to) /, '').split(/[ -]/).filter(x => !['a', 'an', 'the', 'of', 'for', 'to', 'on', 'in', 'up', 'at', 'with', 'from', 'out', 'off', 'down', 'away', 'over', 'back', 'an'].includes(x));
    const exl = ex.toLowerCase();
    for (const p of parts) { const root = p.length > 4 ? p.slice(0, -2) : p.slice(0, Math.max(2, p.length - 1)); if (!exl.includes(root)) out.push(`${w} example may not show "${en}": ${ex}`); }
    if (HETERO.includes(k)) out.push(`${w} "${en}" alone can be read two ways by the phone voice`);
    if (!ex || !exz) out.push(`${w} empty example for ${en}`);
    if (/[A-Za-z]{4,}/.test(zh.replace(/App|ID|TV/g, ''))) out.push(`${w} English left in the meaning of ${en}: ${zh}`);
  }
  for (const [en, zh, ex] of PH) {
    const k = en.toLowerCase(); if (usedPh.has(k)) out.push(`${w} phrase "${en}" already in lesson ${usedPh.get(k)}`); usedPh.set(k, s.id);
    for (const [wk, wid] of used) if (wid !== s.id && wk.replace(/[^a-z' ]/g, '').trim() === k.replace(/[^a-z' ]/g, '').trim()) out.push(`${w} phrase "${en}" is already a word in lesson ${wid}`);
    const core = en.replace(/\.\.\.\??$/, '').replace(/[.?!,]+$/, '').toLowerCase();
    if (!ex.toLowerCase().includes(core.replace(/\.\.\./g, '').trim().split(' ').slice(0, 3).join(' '))) out.push(`${w} phrase example may not show "${en}": ${ex}`);
  }
  for (const [en, zh] of X) if (!/\[[^\]]+\]/.test(en)) out.push(`${w} grammar example without brackets: ${en}`);
  for (const [stemQ, a, b, c, why] of Q) {
    if (!stemQ.includes('___')) out.push(`${w} question without a blank: ${stemQ}`);
    if (new Set([a, b, c]).size !== 3) out.push(`${w} question with repeated options: ${stemQ}`);
    if (!why) out.push(`${w} question without an explanation: ${stemQ}`);
  }
  // spoken lines: numbers must be words
  const spoken = [...SH.map(r => r[0]), ...SP.map(r => r[1]), ...W.map(r => r[3]), ...PH.map(r => r[2]), ...PH.map(r => r[0]), ...X.map(r => r[0]), ...Q.map(r => r[0])];
  for (const t of spoken) { if (/\d/.test(t)) out.push(`${w} digits in a spoken line: ${t}`); if (/[一-鿿]/.test(t)) out.push(`${w} Chinese in an English field: ${t}`); if (/[“”‘’—–]/.test(t)) out.push(`${w} curly quote or dash: ${t}`); }
  for (const [p, m] of SP) if (/[A-Za-z]{5,}/.test(p.replace(/\b(while|as soon as|who|good at|interested in|used to|App)\b/g, ''))) out.push(`${w} note: English in a speaking prompt: ${p}`);
  if (JSON.stringify(s).includes('`')) out.push(`${w} backtick in text`);
}
out.push(`${nWords} words in this file, ${used.size} unique head words in total`);

if (process.argv[3]) {
  const T = require(path.resolve(process.argv[3]));
  const byId = new Map(L.map(s => [s.id, s]));
  const tids = T.map(x => x.id); if (tids.join() !== ids.join()) out.push('talk file ids differ from the lesson file: ' + tids.join());
  for (const x of T) {
    const w = 'T' + x.id;
    if (!x.dr || x.dr.length !== 2) out.push(`${w} needs 2 drills`);
    for (const d of x.dr || []) {
      if (!d.f.includes('___') || !d.z.includes('___')) out.push(`${w} drill frame without a blank: ${d.f}`);
      const S = rows(d.s, 2, w + ' dr'); if (S.length !== 5) out.push(`${w} drill has ${S.length} fills: ${d.f}`);
      const seen = new Set();
      for (const [fill, zh] of S) {
        if (seen.has(fill)) out.push(`${w} repeated fill ${fill}`); seen.add(fill);
        if (fill.split(' ').length < 2) out.push(`${w} one-word fill "${fill}" in: ${d.f}`);
        const fw = d.f.toLowerCase().replace(/[^a-z_' ]/g, '').split(' ').filter(Boolean), i = fw.indexOf('___'), a = fill.toLowerCase().split(' ');
        if (i > 0 && fw[i - 1] === a[0]) out.push(`${w} doubled word at the blank: ${d.f.replace('___', fill)}`);
        if (i >= 0 && i < fw.length - 1 && fw[i + 1] === a[a.length - 1]) out.push(`${w} doubled word after the blank: ${d.f.replace('___', fill)}`);
        if (/\d/.test(fill)) out.push(`${w} digits in a fill: ${fill}`);
      }
    }
    const R = rows(x.rp.t, 4, w + ' rp'); if (R.length !== 5) out.push(`${w} role-play has ${R.length} turns`);
    if (!x.rp.who || !x.rp.sc) out.push(`${w} role-play without who or scene`);
    for (const [line, task, model, kw] of R) {
      if (/\d/.test(line + model)) out.push(`${w} digits in a role-play line: ${line} / ${model}`);
      if (!kw) out.push(`${w} turn without key words: ${model}`);
      if (/[A-Z]/.test(kw)) out.push(`${w} capital letter in key words: ${kw}`);
      // the hint shown for each group is its first alternative: it should be in the model answer
      for (const g of kw.split(',')) { const first = g.split('/')[0].trim(); if (!new RegExp('\\b' + first.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i').test(model)) out.push(`${w} hint "${first}" is not in the model answer: ${model}`); }
    }
  }
}
console.log(out.join('\n'));
