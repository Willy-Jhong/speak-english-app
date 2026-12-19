// Shared preview/test harness (needs Playwright with Chromium). Serves the app straight from the repository,
// stands in for YouTube stills, and keeps every request local, so it runs without network access.
//   node tools/test/walk.js [dark] [sr] [noshots]   end-to-end walk through the app
//   node tools/test/sizes.js                        layout check at other screen sizes
//   node tools/test/fit.js                          every head word fits its card, large and small, without being broken
//   node tools/test/sound.js                        play buttons, the microphone (a stand-in one), the video player and their fallbacks
// Optional: put Barlow Condensed / Noto Sans TC woff2 packages under tools/test/fonts/ to preview with the real display faces.
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), os = require('os');
const R = path.join(__dirname, '..', '..'), FONTS = path.join(__dirname, 'fonts'), SP = path.join(os.tmpdir(), 'speak-app-test') + path.sep;
fs.mkdirSync(SP + 'shots', { recursive: true });
const T = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2' };
const FONT_CSS = (() => {
  let css = '';
  try {
    for (const w of [600, 700]) if (fs.existsSync(path.join(FONTS, `package/files/barlow-condensed-latin-${w}-normal.woff2`))) css += `@font-face{font-family:"Barlow Condensed";font-weight:${w};font-style:normal;src:url(http://localhost:8765/__fonts/package/files/barlow-condensed-latin-${w}-normal.woff2) format("woff2")}\n`;
    const v = fs.readFileSync(path.join(FONTS, 'vtc/package/index.css'), 'utf8').replace(/url\(\.\/files\//g, 'url(http://localhost:8765/__fonts/vtc/package/files/');
    // the real app loads Noto Sans TC at 900 only; phones bring their own Chinese text face. Alias it here so previews look like a phone.
    css += v.replace(/'Noto Sans TC Variable'/g, "'Noto Sans TC'").replace(/font-weight: 100 900;/g, 'font-weight: 900;');
    css += v.replace(/'Noto Sans TC Variable'/g, "'PingFang TC'");
  } catch (e) { }
  return css;
})();
// stand-in "film stills": graded gradients with soft light, so layouts can be judged without reaching YouTube
function still(id) {
  let hsh = 0; for (const ch of id) hsh = (hsh * 31 + ch.charCodeAt(0)) >>> 0;
  const hue = hsh % 360, h2 = (hue + 150) % 360, x = 20 + hsh % 55, y = 25 + (hsh >> 3) % 40;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360" viewBox="0 0 640 360"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="hsl(${hue} 38% 30%)"/><stop offset="1" stop-color="hsl(${h2} 45% 14%)"/></linearGradient><radialGradient id="l" cx="${x}%" cy="${y}%" r="55%"><stop offset="0" stop-color="hsl(${(hue + 30) % 360} 80% 78%)" stop-opacity=".85"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient><filter id="b"><feGaussianBlur stdDeviation="14"/></filter></defs><rect width="640" height="360" fill="url(#g)"/><rect width="640" height="360" fill="url(#l)"/><g filter="url(#b)"><ellipse cx="${200 + hsh % 240}" cy="250" rx="70" ry="110" fill="hsl(${h2} 30% 12%)" opacity=".9"/><ellipse cx="${330 + (hsh >> 4) % 180}" cy="270" rx="60" ry="100" fill="hsl(${hue} 25% 20%)" opacity=".85"/><circle cx="${90 + (hsh >> 2) % 460}" cy="70" r="26" fill="hsl(${(hue + 40) % 360} 90% 80%)" opacity=".5"/></g></svg>`;
}
const UA = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1';
// A stand-in for the phone's voice, to be passed to addInitScript with a kind. What the page asks it to say is written down in
// window.__spoken, and the line gets the events a voice sends: 'ok' starts and ends, 'silent' never answers, 'error' reports a failure.
function voice(kind) {
  window.__spoken = []; window.__voice = kind;
  if (!window.SpeechSynthesis) return;
  const SS = SpeechSynthesis.prototype; let cur = null;
  SS.speak = function (u) {
    window.__spoken.push(u.text); if (window.__voice === 'silent') return;
    cur = u;
    setTimeout(() => {
      if (cur !== u) return;
      if (window.__voice === 'error') { cur = null; const e = new Event('error'); e.error = 'synthesis-failed'; return u.dispatchEvent(e); }
      u.dispatchEvent(new Event('start'));
      setTimeout(() => { if (cur === u) { cur = null; u.dispatchEvent(new Event('end')); } }, window.__voiceMs || 20);
    }, window.__voiceStart || 5);   // __voiceStart: how long the voice takes to start, __voiceMs: how long a line lasts
  };
  window.__cancels = 0; SS.cancel = function () { window.__cancels++; cur = null; }; SS.resume = function () { };   // __cancels: how often the page cut the voice off
  Object.defineProperty(SS, 'speaking', { get: () => !!cur, configurable: true }); Object.defineProperty(SS, 'pending', { get: () => false, configurable: true });
}
// opts: vw, vh, scale, dark, wait, noSR (false keeps the browser's own speech recognition), ua (another browser's name),
// args (browser switches, such as a stand-in microphone), grant (permissions given without asking)
async function open(opts = {}) {
  const b = await chromium.launch(opts.args ? { args: opts.args } : {});
  const ctx = await b.newContext({ viewport: { width: opts.vw || 390, height: opts.vh || 844 }, deviceScaleFactor: opts.scale || 2, isMobile: true, hasTouch: true, colorScheme: opts.dark ? 'dark' : 'light', userAgent: opts.ua || UA });
  if (opts.grant) await ctx.grantPermissions(opts.grant, { origin: 'http://localhost:8765' });
  if (opts.noSR !== false) await ctx.addInitScript(() => { delete window.webkitSpeechRecognition; delete window.SpeechRecognition; });
  await ctx.route('http://localhost:8765/**', r => {
    let u = decodeURIComponent(new URL(r.request().url()).pathname); if (u === '/') u = '/index.html';
    const f = u.startsWith('/__fonts/') ? path.join(FONTS, u.slice(9)) : path.join(R, u);
    if (!fs.existsSync(f)) return r.fulfill({ status: 404, body: '' });
    r.fulfill({ status: 200, contentType: T[path.extname(f)] || 'application/octet-stream', body: fs.readFileSync(f), headers: { 'access-control-allow-origin': '*' } });
  });
  await ctx.route('https://fonts.googleapis.com/**', r => r.fulfill({ status: 200, contentType: 'text/css', body: FONT_CSS }));
  await ctx.route('https://i.ytimg.com/**', r => { const m = r.request().url().match(/\/vi\/([^/]+)\//); r.fulfill({ status: 200, contentType: 'image/svg+xml', body: still(m ? m[1] : 'x') }); });
  await ctx.route(/youtube\.com|youtube-nocookie\.com|gstatic\.com/, r => r.abort());
  const p = await ctx.newPage(); const errs = [];
  p.on('pageerror', e => errs.push('PAGEERR ' + e.message));
  p.on('console', m => { if (m.type() === 'error' && !/Failed to load resource|net::ERR/i.test(m.text())) errs.push('CONSOLE ' + m.text().slice(0, 200)); });
  const go = async hsh => { await p.goto('http://localhost:8765/#' + hsh); await p.waitForTimeout(opts.wait || 700); };
  return { b, ctx, p, errs, go };
}
// a learner a few weeks in, so every screen has real-looking content
function seed() {
  const pad = n => String(n).padStart(2, '0');
  const day = off => { const d = new Date(); d.setDate(d.getDate() + off); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
  const S = { v: 3, stage: 6, ob: 1, done: {}, words: {}, mins: {}, prog: { 6: ['words', 'video', 'phrases'] }, log: {}, vt: [{ d: day(-20), est: 850 }, { d: day(-2), est: 1100 }], vhist: {}, skill: { vocab: [86, 100], grammar: [41, 60], phrase: [33, 40], listen: [52, 80], speak: [3800, 50] }, settings: { rate: 1, theme: 'auto' }, placed: { d: day(-21), passed: 0, start: 1 }, updated: Date.now() };
  for (let i = 1; i <= 5; i++) S.done[i] = { date: day(-12 + i * 2), steps: 9, of: 9 };
  const ws = ['introduce|介紹', 'company|公司', 'engineer|工程師', 'latte|拿鐵', 'receipt|收據', 'menu|菜單', 'recommend|推薦', 'spicy|辣的', 'discount|折扣', 'cash|現金', 'fitting room|試衣間', 'size|尺寸', 'straight|直走', 'corner|轉角', 'block|街區', 'medium|中號', 'refund|退款', 'bill|帳單', 'starter|前菜', 'dessert|甜點', 'actually|其實', 'weekend|週末', 'visit|拜訪', 'trip|旅行'];
  ws.forEach((x, i) => { const [w, z] = x.split('|'); S.words[(1 + i % 5) + ':' + w] = { b: i % 7 < 4 ? 3 + i % 3 : i % 3, due: day(i % 5 === 0 ? 0 : 3), w, z, x: 'Could I see the ' + w + ', please?', e: i % 8 === 0 ? 3 : 0, n: 4, src: 'stage:1', add: day(-20 + i) }; });
  let k = 0;
  for (let off = -40; off <= 0; off++) { const m = [0, 62, 45, 70, 20, 64, 0, 38, 66, 61, 15, 72, 55, 60][(off + 60) % 14]; if (m) { S.mins[day(off)] = off === 0 ? 24 : m; S.log[day(off)] = { q: [18 + off % 5, 24], sp: 9 + (off + 60) % 6, nw: 12, st: m > 50 ? [((off + 60) % 5) + 1] : [] }; } S.vhist[day(off)] = Math.max(0, Math.round((off + 40) * .4)); }
  localStorage.setItem('speakapp.v2', JSON.stringify(S));
}
// The cards of a quiz or a game, as a test answers them. answer(key, how) answers the card on screen from the lesson content in
// key ({ w, ph, g: { q } }, any part may be left out), 'right' or 'wrong'. Pairs and tiles in a line allow another try, so a wrong
// answer there is a wrong first try that is then put right; letters to spell get two slips, which is one more than is forgiven.
// It returns the answer it gave (true for pairs and tiles), or null when the right option could not be told from the key and the
// first one was pressed. A word asked by ear is told from what the card's play button asks the stand-in voice to say.
function cards(p) {
  const kindOf = () => p.evaluate(() => { const q = document.querySelector('.q'); return !q ? '' : q.querySelector('.match') ? 'match' : q.querySelector('.cz') ? 'cloze' : q.querySelector('.spell') ? 'spell' : q.querySelector('.build.all') ? 'build' : 'mc'; });
  const tap = sel => p.locator(sel).click();
  const answer = async (key, how = 'right') => {
    const kind = await kindOf(), W = key.w || [], PH = key.ph || [], GQ = (key.g && key.g.q) || [];
    if (kind === 'match') {      // a word and its meaning carry the same number
      const n = await p.locator('.q .mt.en').count();
      if (how === 'wrong') { await tap('.q .mt.en[data-i="0"]'); await tap('.q .mt.zh[data-i="1"]'); await p.waitForTimeout(560); }
      for (let i = 0; i < n; i++) { await tap(`.q .mt.en[data-i="${i}"]`); await tap(`.q .mt.zh[data-i="${i}"]`); }
      await p.waitForTimeout(80); return true;
    }
    if (kind === 'build' || kind === 'spell') {      // the tiles are numbered in the order of the answer
      const n = await p.locator('.q .tiles .tile').count();
      if (how === 'wrong' && kind === 'build') { for (let k = n - 1; k >= 0; k--) await tap(`.q .tiles .tile[data-k="${k}"]`); await p.waitForTimeout(700); }
      if (how === 'wrong' && kind === 'spell') {
        const k = await p.evaluate(() => { const ts = [...document.querySelectorAll('.q .tiles .tile')], first = ts.find(t => t.dataset.k === '0').textContent, o = ts.find(t => t.textContent !== first); return o ? o.dataset.k : ''; });
        if (k) { await tap(`.q .tiles .tile[data-k="${k}"]`); await tap(`.q .tiles .tile[data-k="${k}"]`); }
      }
      for (let k = 0; k < n; k++) await tap(`.q .tiles .tile[data-k="${k}"]`);
      await p.waitForTimeout(80); return true;
    }
    const opts = await p.$$eval('.q .opt', bs => bs.map(b => b.dataset.v)), cands = [];
    if (kind === 'cloze') { const zh = await p.$eval('.q .cz .sub-zh', e => e.textContent); for (const w of W) if (w[4] === zh) cands.push(w[0]); }
    else {
      const stem = await p.locator('.q .stem').innerText();
      if (stem === '聽聽看，是哪個單字？') {
        const n = await p.evaluate(() => { const n = window.__spoken.length; document.querySelector('.q [aria-label="播放發音"]').click(); return n; });
        try { await p.waitForFunction(n => window.__spoken.length > n, n, { timeout: 3000 }); cands.push(await p.evaluate(n => window.__spoken[n], n)); } catch (e) { }
      }
      for (const w of W) { if (stem === `「${w[0]}」是什麼意思？`) cands.push(w[2]); if (stem === `「${w[2]}」的英文是？`) cands.push(w[0]); }
      for (const ph of PH) if (stem === `想說「${ph[1]}」，英文怎麼說？`) cands.push(ph[0]);
      for (const q of GQ) if (stem === q[0]) cands.push(q[1]);
    }
    const ans = cands.find(c => opts.includes(c)), at = ans == null ? 0 : how === 'right' ? opts.indexOf(ans) : opts.findIndex(v => v !== ans);
    await p.locator('.q .opt').nth(at).click(); await p.waitForTimeout(80);
    return ans == null ? null : ans;
  };
  return { kindOf, answer };
}
module.exports = { open, seed, voice, cards, SP, UA };
