// The drill step shows each sentence's Chinese by putting the fill's Chinese into the Chinese frame (d.z). A join can read
// wrongly even when both halves are fine (我在 + 在銀行 = 我在在銀行), so every new batch has its joined sentences read once.
// usage: node tools/drillzh.js          joins that look wrong, in every lesson (a short list with known false alarms: 包包, App)
//        node tools/drillzh.js 181-200  every joined sentence of those lessons, to read through (after build.py)
const fs = require('fs'), path = require('path');
const repo = path.join(__dirname, '..');
const range = (process.argv[2] || '').match(/^(\d+)(?:-(\d+))?$/), from = range ? +range[1] : 0, to = range ? +(range[2] || range[1]) : 0;
const all = [];
for (const f of fs.readdirSync(path.join(repo, 'data')).filter(f => /^stages-/.test(f)).sort()) all.push(...JSON.parse(fs.readFileSync(path.join(repo, 'data', f), 'utf8')));
all.sort((a, b) => a.id - b.id);
let n = 0, flagged = 0;
const P = /[。？！，、；：]/;
for (const s of all) for (const [di, d] of (s.dr || []).entries()) {
  const [pre, post] = d.z.split('___');
  if (d.z.split('___').length !== 2) { console.log(`${s.id} D${di + 1} frame has ${d.z.split('___').length - 1} blanks: ${d.z}`); continue; }
  for (const [en, zh] of d.s) {
    n++;
    const why = [];
    for (let k = 1; k <= 4; k++) {
      if (pre.length >= k && zh.length >= k && pre.slice(-k) === zh.slice(0, k) && !P.test(pre.slice(-k))) why.push(`join repeats "${pre.slice(-k)}"`);
      if (post.length >= k && zh.length >= k && zh.slice(-k) === post.slice(0, k)) why.push(`join repeats "${zh.slice(-k)}"`);
    }
    const full = d.z.replace('___', zh);
    if (/[（）()]/.test(zh)) why.push('bracket inside the fill');
    if (/[。？！，、；：]{2,}/.test(full)) why.push('double punctuation');
    if (/(.{1,3})\1/.test(full.replace(/[。？！，、；：\s]/g, '')) ) { const m = full.replace(/[。？！，、；：\s]/g, '').match(/(.{1,3})\1/); if (!/^(謝謝|爸爸|媽媽|哥哥|姊姊|姐姐|弟弟|妹妹|常常|剛剛|慢慢|好好|天天|看看|試試|想想|等等|聊聊|走走|談談|星期|偶爾|漸漸|稍稍|多多|早早|種種|常|人人|奶奶|爺爺|寶寶|叔叔|狗狗|太太|往往|明明|僅僅|默默|輕輕|靜靜|偷偷|悄悄|久久|通通|統統|個個|處處|時時|事事|聽聽|說說|問問|查查|找找|坐坐|逛逛|嚐嚐|玩玩|算算|比比|讀讀|寫寫|練練|休息休息|考慮考慮|討論討論|研究研究)$/.test(m[0])) why.push(`repeat "${m[0]}"`); }
    if ((full.match(/嗎/g) || []).length > 1) why.push('two 嗎');
    if (why.length) flagged++;
    if (from ? s.id >= from && s.id <= to : why.length) console.log(`${s.id} D${di + 1} :: ${d.f.replace('___', en)} = ${full}${why.length ? `  <<${[...new Set(why)].join('; ')}>>` : ''}`);
  }
}
console.log(`${n} drill sentences, ${flagged} flagged`);
