// Sound, microphone and video: what a press does when the phone answers, and what the learner is told when it does not.
// Nothing here makes a sound or needs a real microphone: the voice, the recogniser and the YouTube player are stand-ins,
// and the browser is given a stand-in microphone. Real phones still have to be tried by hand (設定 > 聲音與麥克風檢查).
// usage: node tools/test/sound.js [only=<part of a section name>]
const { open, seed, voice } = require('./harness.js');
const only = (process.argv.find(a => a.startsWith('only=')) || '').slice(5);
const fails = [];
const check = (name, cond, extra = '') => { if (!cond) fails.push(name + ' ' + extra); console.log((cond ? 'ok   ' : 'FAIL ') + name + (extra ? '  ' + extra : '')); };
const MIC = { args: ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream'], grant: ['microphone'] };
// what the page does with sound and the microphone is written down
const spy = () => {
  window.__played = []; window.__audio = []; const play = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () { window.__played.push(this.src); if (!this.__spied) { this.__spied = true; for (const k of ['playing', 'ended', 'error']) this.addEventListener(k, () => window.__audio.push(k)); } return play.call(this); };
  window.__blobs = []; const mk = URL.createObjectURL; URL.createObjectURL = function (b) { window.__blobs.push(b.size); return mk.call(URL, b); };
  window.__streams = [];
  if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) { const gum = navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices); navigator.mediaDevices.getUserMedia = async c => { const s = await gum(c); window.__streams.push(s); return s; }; }
};
// a stand-in recogniser. window.__sr says how it behaves: { error } ends with that error, { say, interim, twice, hang } hears a sentence
// (interim: never marked finished; twice: the finished piece is sent a second time; hang: it never says that it has ended, whatever
// it is told), nothing: hears window.__say
const recogniser = () => {
  window.__srLog = [];
  window.SpeechRecognition = window.webkitSpeechRecognition = class {
    start() {
      window.__srLog.push('start'); const how = this._how = window.__sr || {};
      this._t = setTimeout(() => {
        if (how.error) { this.onerror && this.onerror({ error: how.error }); return this.onend && this.onend(); }
        const t = how.say || window.__say || '', piece = Object.assign([{ transcript: t }], { isFinal: !how.interim && !how.hang });
        if (t) { this.onresult && this.onresult({ resultIndex: 0, results: [piece] }); if (how.twice) this.onresult && this.onresult({ resultIndex: 0, results: [piece] }); }
        if (!how.hang) this.onend && this.onend();
      }, how.ms || 150);
    }
    stop() { window.__srLog.push('stop'); if (this._how.hang) return; clearTimeout(this._t); this.onend && this.onend(); }
    abort() { window.__srLog.push('abort'); if (this._how.hang) return; clearTimeout(this._t); this.onerror && this.onerror({ error: 'aborted' }); this.onend && this.onend(); }
  };
};
// a stand-in for the YouTube player script: every player the page builds is kept in window.__yts with its handlers, so that a test can call them
const YT_STUB = `window.__yts = []; window.YT = { Player: function (id, o) { window.__yts.push({ id: id, o: o }); this.pauseVideo = function () {}; this.playVideo = function () {}; this.seekTo = function () {}; this.setPlaybackRate = function () {}; this.loadVideoById = function () {}; } }; setTimeout(function () { window.onYouTubeIframeAPIReady && window.onYouTubeIframeAPIReady(); }, 20);`;
async function start(o = {}) {
  const t = await open(Object.assign({ scale: 1, wait: 350 }, o.open));
  if (o.voice !== 'none') await t.p.addInitScript(voice, o.voice || 'ok');
  else await t.p.addInitScript(() => { window.__spoken = []; delete window.speechSynthesis; delete window.SpeechSynthesisUtterance; });
  await t.p.addInitScript(spy);
  if (o.sr) await t.p.addInitScript(recogniser);
  if (o.init) await t.p.addInitScript(o.init);
  if (o.yt) await t.ctx.route('https://www.youtube.com/iframe_api', r => r.fulfill({ status: 200, contentType: 'text/javascript', body: YT_STUB }));
  await t.go('home');
  if (o.seed !== false) { await t.p.evaluate(seed); await t.p.reload(); await t.p.waitForTimeout(450); }
  t.step = async (id, name) => {   // open a lesson on one of its steps
    await t.go('home'); await t.go('stage-' + id);
    if (!(await t.p.locator('.cues').count())) { await t.p.locator('.lcount').click(); await t.p.waitForTimeout(150); }
    await t.p.locator('.cues button', { hasText: name }).first().click(); await t.p.waitForTimeout(350);
  };
  t.done = async label => { const real = t.errs.filter(e => !/youtube|ytimg|fonts|ERR_|net::|Failed to load resource/i.test(e)); check(label + ': no page errors', real.length === 0, real.join(' | ')); await t.b.close(); };
  return t;
}
const sections = [];
const section = (name, fn) => sections.push([name, fn]);
const spoken = p => p.evaluate(() => window.__spoken.length);
const main = p => p.locator('.stepnav .btn.primary');

section('film frames that play', async () => {
  // first visit: the frame on the welcome page starts lesson 1's video
  let t = await start({ seed: false });
  check('welcome: the film frame is a button with a play mark', await t.p.locator('.welcome button.frame.tap .frame-play').count() === 1);
  await t.p.locator('.welcome button.frame.tap').click(); await t.p.waitForTimeout(700);
  check('welcome: a press opens lesson 1 on its video', await t.p.evaluate(() => location.hash) === '#stage-1' && (await t.p.locator('.step-h h2').innerText()) === '看影片' && await t.p.locator('.video').count() >= 1 && await t.p.evaluate(() => S.ob === 1));
  await t.done('welcome frame');
  t = await start();
  const cur = await t.p.evaluate(() => S.stage);
  check('home: the film frame is a button with a play mark', await t.p.locator('.hero button.frame.tap .frame-play').count() === 1 && (await t.p.locator('.hero button.frame.tap').getAttribute('aria-label')) === '播放這一課的影片');
  check('home: still one main button, one subtitle', await t.p.locator('.hero .btn.primary').count() === 1 && await t.p.locator('.hero .sub-en').count() === 1);
  await t.p.locator('.hero button.frame.tap').click(); await t.p.waitForTimeout(700);
  check('home: a press opens today\'s lesson on its video', await t.p.evaluate(() => location.hash) === '#stage-' + cur && (await t.p.locator('.step-h h2').innerText()) === '看影片');
  await t.p.locator('.lcount').click(); await t.p.waitForTimeout(250);
  check('cover: the film frame is a button with a play mark', await t.p.locator('.lbody button.frame.tap .frame-play').count() === 1);
  await t.p.locator('.lbody button.frame.tap').click(); await t.p.waitForTimeout(400);
  check('cover: a press opens the video step', (await t.p.locator('.step-h h2').innerText()) === '看影片');
  // the main button still opens the lesson where the learner stopped, not on the video
  await t.go('home'); await t.p.locator('.hero .btn.primary').click(); await t.p.waitForTimeout(600);
  check('home: the main button still goes to the first open step', (await t.p.locator('.step-h h2').innerText()) !== '看影片', await t.p.locator('.step-h h2').innerText());
  // a lesson without a video keeps a picture: nothing to press, no play mark. Once every lesson has a film there is none to show.
  const nv = await t.p.evaluate(() => { const m = INDEX.stages.find(s => s.file && !s.v); if (!m) return 0; S.stage = m.id; delete S.done[m.id]; delete S.prog[m.id]; save(); return m.id; });
  if (nv) {
    await t.go('home');
    check('home without a video: the frame is a picture', await t.p.locator('.hero .frame').count() === 1 && await t.p.locator('.hero button.frame').count() === 0 && await t.p.locator('.frame-play').count() === 0);
    await t.go('stage-' + nv);
    check('cover without a video: the frame is a picture', await t.p.locator('.lbody .frame').count() === 1 && await t.p.locator('.lbody button.frame').count() === 0 && await t.p.locator('.frame-play').count() === 0);
  } else console.log('     every lesson has a film: the frame without one is not shown anywhere');
  await t.done('frames');
});

section('the play mark has room on every frame', async () => {
  // every lesson's key line as the subtitle of a frame that plays, on narrow and ordinary phones: the mark covers neither the subtitle nor a tag
  for (const vw of [320, 360, 390]) {
    const t = await start({ open: { vw, vh: 740 } }), p = t.p;
    const r = await p.evaluate(() => {
      const host = document.querySelector('.hero'), bad = [], sizes = {};
      for (const m of INDEX.stages) {
        const f = lessonFrame(m, { yt: 'x', ch: m.vc || 'The Graham Norton Show', dur: 200, play: () => { } }); host.prepend(f); f._fit();
        const fr = f.getBoundingClientRect(), mk = f.querySelector('.frame-play').getBoundingClientRect(), sub = f.querySelector('.subs').getBoundingClientRect();
        const onTag = [...f.querySelectorAll('.tag')].some(x => { const q = x.getBoundingClientRect(); return q.right > mk.left && q.left < mk.right && q.bottom > mk.top; });
        sizes[Math.round(mk.width)] = (sizes[Math.round(mk.width)] || 0) + 1;
        if (mk.bottom > sub.top + 1.5 || onTag || mk.top < fr.top || mk.width < 32 || Math.abs(mk.width - mk.height) > .5 || sub.bottom > fr.bottom) bad.push(m.id);
        f.remove();
      }
      return { bad, sizes };
    });
    check(`${vw} px: the play mark is clear of the subtitle and the tags on all ${await p.evaluate(() => INDEX.stages.length)} lessons`, r.bad.length === 0, 'sizes ' + JSON.stringify(r.sizes) + (r.bad.length ? ' bad ' + r.bad.slice(0, 8) : ''));
    await t.done('play mark ' + vw);
  }
});

section('play buttons with a voice that answers', async () => {
  const t = await start(Object.assign({}, { open: MIC })), p = t.p;
  await t.step(1, '單字預習'); await p.waitForTimeout(300);   // the word is read once when the card opens
  await p.evaluate(() => window.__voiceMs = 700);
  let n = await spoken(p);
  await p.locator('[aria-label="播放發音"]').first().click(); await p.waitForTimeout(120);
  check('a pressed play button asks the voice and lights up', await spoken(p) === n + 1 && await p.locator('[aria-label="播放發音"].playing').count() === 1);
  await p.waitForTimeout(800);
  check('the light goes out when the line is over', await p.locator('.playing').count() === 0);
  check('no warning when the voice answers', await p.locator('.helpbar').count() === 0);
  // a second press cuts the first line off: the new line is asked for a moment later, and only its button is lit
  n = await spoken(p);
  await p.locator('[aria-label="播放發音"]').first().click(); await p.waitForTimeout(100);
  await p.locator('[aria-label="慢速播放"]').first().click(); await p.waitForTimeout(40);
  const early = await spoken(p); await p.waitForTimeout(220);
  check('a line that cuts another off is held back for a moment, then read', early === n + 1 && await spoken(p) === n + 2, `${early - n} then ${await spoken(p) - n}`);
  check('only the newest button is lit', await p.locator('.playing').count() === 1 && await p.locator('[aria-label="慢速播放"].playing').count() === 1);
  await p.waitForTimeout(800);
  // the voice is only cut off when it is saying something: a line asked for right after a cut is dropped by some phones
  let cuts = await p.evaluate(() => window.__cancels); n = await spoken(p);
  await p.locator('[aria-label="播放發音"]').first().click(); await p.waitForTimeout(60);
  check('a press while nothing is being said cuts nothing off and is read at once', await p.evaluate(() => window.__cancels) === cuts && await spoken(p) === n + 1);
  await p.waitForTimeout(800);
  // the voice is stopped (a page or a card is left) and the next line is asked for in the same breath
  n = await spoken(p); cuts = await p.evaluate(() => window.__cancels);
  await p.locator('[aria-label="播放發音"]').first().click(); await p.waitForTimeout(100);
  const sameBreath = await p.evaluate(() => { const k = window.__spoken.length; Speech.stop(); Speech.say('Right after a stop.'); return window.__spoken.length - k; });
  await p.waitForTimeout(200);
  check('a line asked for right after the voice was stopped waits a moment, then is read', sameBreath === 0 && await spoken(p) === n + 2 && await p.evaluate(() => window.__cancels) === cuts + 1 && await p.evaluate(() => window.__spoken[window.__spoken.length - 1]) === 'Right after a stop.', `${sameBreath} then ${await spoken(p) - n}`);
  await p.waitForTimeout(900);   // the line is over
  cuts = await p.evaluate(() => window.__cancels);
  await p.evaluate(() => Speech.stop());
  check('stopping a voice that is saying nothing cuts nothing off', await p.evaluate(() => window.__cancels) === cuts);
  // the subtitle line lights up word by word and its button is lit
  await p.locator('[aria-label="播放示範"]').first().click(); await p.waitForTimeout(150);
  check('a subtitle line lights up while it is read', await p.locator('.kline .kw.on, .sub-en .kw.on').count() >= 1 && await p.locator('[aria-label="播放示範"].playing').count() === 1);
  await p.waitForTimeout(1300);
  check('and is plain again afterwards', await p.locator('.kw.on').count() === 0 && await p.locator('.playing').count() === 0);
  // "no sound?" is there to ask, and the answer can be closed
  await p.locator('.linkish', { hasText: '聽不到聲音' }).click(); await p.waitForTimeout(100);
  check('"no sound?" shows what to check', await p.locator('.helpbar').count() === 1 && (await p.locator('.helpbar').innerText()).includes('靜音') && await p.locator('.helpbar a[href="#sound"]').count() === 1);
  check('the help bar stays inside the screen', await p.evaluate(() => { const r = document.querySelector('.helpbar').getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth && r.bottom <= innerHeight; }));
  await p.locator('.helpbar [aria-label="關閉提示"]').click();
  check('and can be closed', await p.locator('.helpbar').count() === 0);
  // home: a word card is a play button too
  await t.go('home'); await p.waitForSelector('.wcard'); n = await spoken(p);
  await p.locator('.wcard').first().click(); await p.waitForTimeout(120);
  check('home: a pressed word card asks the voice and lights up', await spoken(p) === n + 1 && await p.locator('.wcard.playing').count() === 1);
  await t.done('play buttons');
});

section('a browser without a voice', async () => {
  const t = await start({ voice: 'none' }), p = t.p;
  check('the stand-in browser has no voice', await p.evaluate(() => !Speech.has));
  check('home says that this browser cannot read aloud', await p.locator('.envnote').count() === 1 && (await p.locator('.envnote').innerText()).includes('不能播放英文發音'));
  await p.locator('.envnote button', { hasText: '複製網址' }).click(); await p.waitForTimeout(200);
  check('the address can be copied or is shown to copy', await p.locator('.toast').count() === 1 || (await p.locator('.envnote input').inputValue().catch(() => '')).startsWith('http'));
  await p.waitForSelector('.wcard'); await p.locator('.wcard').first().click(); await p.waitForTimeout(150);
  check('a pressed word card says why nothing is heard', await p.locator('.helpbar').count() === 1 && (await p.locator('.helpbar').innerText()).includes('這個瀏覽器不能播放發音'));
  await p.locator('.wcard').nth(1).click(); await p.waitForTimeout(100);
  check('only one warning at a time', await p.locator('.helpbar').count() === 1);
  await t.go('me');
  check('the warning leaves with the page', await p.locator('.helpbar').count() === 0);
  check('settings: the check page is offered and says what is missing', (await p.locator('.list a[href="#sound"]').innerText()).includes('不能播放發音'));
  await p.locator('.list a[href="#sound"]').click(); await p.waitForTimeout(300);
  check('check page: the voice is marked as missing and cannot be tried', (await p.locator('#app .list > div').first().innerText()).includes('不能用') && await p.locator('button:has-text("試聽")').isDisabled());
  await t.step(1, '單字預習'); await p.waitForTimeout(400);
  check('a lesson still opens and no warning comes without a press', await p.locator('.flash').count() === 1 && await p.locator('.helpbar').count() === 0);
  await p.locator('[aria-label="播放發音"]').first().click(); await p.waitForTimeout(120);
  check('a pressed play button says why nothing is heard', await p.locator('.helpbar').count() === 1 && await p.locator('.playing').count() === 0);
  await t.done('no voice');
});

section('a voice that does not answer', async () => {
  let t = await start({ voice: 'silent' }), p = t.p;
  await t.step(1, '單字預習'); await p.waitForTimeout(4400);
  check('a line read without a press never raises a warning', await p.locator('.helpbar').count() === 0);
  await p.locator('[aria-label="播放發音"]').first().click(); await p.waitForTimeout(300);
  check('the pressed button lights up at once', await p.locator('[aria-label="播放發音"].playing').count() === 1 && await p.locator('.helpbar').count() === 0);
  await p.waitForTimeout(3900);
  check('after four seconds of silence the learner is told what to check', await p.locator('.helpbar').count() === 1 && (await p.locator('.helpbar').innerText()).includes('沒有聽到聲音'));
  await p.waitForTimeout(700);
  check('and the light goes out', await p.locator('.playing').count() === 0);
  await p.locator('.helpbar a[href="#sound"]').click(); await p.waitForTimeout(300);
  check('the warning leads to the check page', await p.evaluate(() => location.hash) === '#sound' && await p.locator('.helpbar').count() === 0);
  await p.locator('button:has-text("試聽")').click(); await p.waitForTimeout(5000);
  check('check page: a voice that does not answer is reported', (await p.locator('.card:has(button:has-text("試聽")) .li-s').innerText()).includes('沒有回應'), await p.locator('.card:has(button:has-text("試聽")) .li-s').innerText());
  check('check page: and the voice stays marked as not yet known', (await p.locator('#app .list > div').first().innerText()).includes('待確認'));
  await t.done('silent voice');
  // a slow voice: the warning is taken back when the voice does start
  t = await start(); p = t.p;
  await t.step(1, '單字預習'); await p.waitForTimeout(300);
  await p.evaluate(() => { window.__voiceStart = 4300; window.__voiceMs = 300; });
  await p.locator('[aria-label="播放發音"]').first().click(); await p.waitForTimeout(4150);
  const shown = await p.locator('.helpbar').count(); await p.waitForTimeout(400);
  check('a voice that starts late takes the warning back', shown === 1 && await p.locator('.helpbar').count() === 0, 'shown ' + shown);
  await t.done('slow voice');
  // a voice that reports an error
  t = await start({ voice: 'error' }); p = t.p;
  await t.step(1, '單字預習'); await p.waitForTimeout(400);
  check('an error on a line read without a press raises no warning', await p.locator('.helpbar').count() === 0);
  await p.locator('[aria-label="播放發音"]').first().click(); await p.waitForTimeout(200);
  check('an error after a press is reported', await p.locator('.helpbar').count() === 1 && (await p.locator('.helpbar').innerText()).includes('唸不出'));
  await t.done('voice error');
});

section('recording when there is no speech recognition', async () => {
  const t = await start({ open: MIC }), p = t.p;
  const st = await p.evaluate(() => stageData(1));
  await t.step(1, '單字預習'); await p.waitForTimeout(300);
  check('without speech recognition the recorder records', (await p.locator('.rec').first().getAttribute('data-mode')) === 'tape' && await p.locator('.typerow:visible').count() === 0);
  await p.locator('.mic').first().click(); await p.waitForTimeout(700);
  check('a press starts a take: red button, running clock', await p.locator('.mic.on').count() === 1 && /^REC 00:0\d$/.test(await p.locator('.rec-cap').first().innerText()) && await p.evaluate(() => window.__streams.length === 1 && window.__streams[0].getTracks()[0].readyState === 'live'));
  await p.locator('.mic').first().click(); await p.waitForTimeout(500);
  check('a second press ends it: the microphone is let go and the take can be played', await p.locator('.mic.on').count() === 0 && await p.locator('.rec-play:visible').count() === 1 && await p.evaluate(() => window.__streams[0].getTracks().every(x => x.readyState === 'ended') && window.__blobs.length === 1 && window.__blobs[0] > 200), JSON.stringify(await p.evaluate(() => window.__blobs)));
  await p.locator('button:has-text("聽我的錄音")').click(); await p.waitForTimeout(150);
  check('the take is played back from the recording', await p.evaluate(() => window.__played.length === 1 && window.__played[0].startsWith('blob:')) && await p.locator('button:has-text("聽我的錄音").playing').count() === 1);
  await p.waitForFunction(() => window.__audio.includes('ended') || window.__audio.includes('error'), null, { timeout: 4000 }).catch(() => { });
  check('the browser really plays the take to its end, and the button goes dark again', await p.evaluate(() => window.__audio.join()) === 'playing,ended' && await p.locator('button:has-text("聽我的錄音").playing').count() === 0, await p.evaluate(() => window.__audio.join()));
  check('a take counts as speaking practice', await p.evaluate(() => (S.log[today()] || {}).sp) >= 1);
  await p.locator('[aria-label="改用打字"]').first().click(); await p.locator('.typerow input').first().fill(st.w[0][3]); await p.locator('.typerow .btn').first().click(); await p.waitForTimeout(150);
  check('typing the sentence still gets it scored', await p.locator('.scorebox').count() === 1);
  // a take in progress ends when its card leaves the screen
  await p.locator('.mic').first().click(); await p.waitForTimeout(500);
  check('the take before cannot be played into a new one', await p.locator('button:has-text("聽我的錄音")').isDisabled());
  const live = await p.evaluate(() => window.__streams[window.__streams.length - 1].getTracks()[0].readyState);
  await main(p).click(); await p.waitForTimeout(900);
  check('the microphone is let go when the card changes', live === 'live' && await p.evaluate(() => window.__streams.every(s => s.getTracks().every(x => x.readyState === 'ended'))) && await p.locator('.rec-play:visible').count() === 0 && await p.evaluate(() => window.__blobs.length) === 1);
  await p.locator('.mic').first().click(); await p.waitForTimeout(400);
  await t.go('home'); await p.waitForTimeout(200);
  check('and when the page changes', await p.evaluate(() => window.__streams.length === 3 && window.__streams.every(s => s.getTracks().every(x => x.readyState === 'ended'))));
  // shadowing: four recorded lines finish the step
  await t.step(1, '跟讀');
  check('shadowing explains the recording', (await p.locator('.lbody .notice').first().innerText()).includes('改成錄音') && await main(p).isDisabled() === false);
  const take = async () => { await p.locator('.mic').first().click(); await p.waitForTimeout(450); await p.locator('.mic').first().click(); await p.waitForTimeout(350); };
  check('shadowing: the step is not finished before any take', await p.evaluate(() => !(S.prog[1] || []).includes('shadow')));
  for (let i = 0; i < 4; i++) { await take(); if (i === 0) check('shadowing: a take counts the line as said', (await p.locator('.sline .eyebrow').nth(1).innerText()).includes('1 / ')); if (i < 3) { await main(p).click(); await p.waitForTimeout(300); } }
  check('shadowing: four recorded lines finish the step', await p.evaluate(() => (S.prog[1] || []).includes('shadow')));
  // a speaking task: a take shows the model answer and finishes the task
  await t.step(1, '口說任務');
  await p.locator('.mic').first().click(); await p.waitForTimeout(450); await p.locator('.mic').first().click(); await p.waitForTimeout(350);
  check('speaking task: a take shows the model answer and finishes the step', await p.locator('.exbox:visible').count() >= 1 && await p.evaluate(() => (S.prog[1] || []).includes('speak')));
  // role-play: a take shows the model line
  await t.step(1, '情境對話'); await p.waitForTimeout(300);
  await p.locator('.mic').first().click(); await p.waitForTimeout(450); await p.locator('.mic').first().click(); await p.waitForTimeout(350);
  check('role-play: a take shows the model line and what to do next', await p.locator('.exbox:visible').count() >= 1 && (await p.locator('.lbody .notice').last().innerText()).includes('用示範句繼續'));
  // the check page records and plays back too, without touching the learning record
  const before = await p.evaluate(() => JSON.stringify([S.log[today()], S.skill.speak]));
  await t.go('sound'); await p.waitForTimeout(300);
  check('check page: says that recording is used in place of recognition', (await p.locator('#app .list').first().innerText()).includes('改用錄音') && await p.locator('.rec[data-mode="tape"]').count() === 1);
  await p.locator('.mic').first().click(); await p.waitForTimeout(450); await p.locator('.mic').first().click(); await p.waitForTimeout(350);
  await p.locator('[aria-label="改用打字"]').first().click(); await p.locator('.typerow input').first().fill('Nice to meet you.'); await p.locator('.typerow .btn').first().click(); await p.waitForTimeout(150);
  check('check page: a take can be played, a typed line is scored, the learning record is untouched', await p.locator('.rec-play:visible').count() === 1 && (await p.locator('.scorebox').innerText()).includes('100') && await p.evaluate(() => JSON.stringify([S.log[today()], S.skill.speak])) === before);
  await t.done('tape');
});

section('a microphone that is not allowed', async () => {
  const t = await start(), p = t.p;   // no permission given: the browser refuses
  await t.step(1, '單字預習'); await p.waitForTimeout(300);
  await p.locator('.mic').first().click(); await p.waitForTimeout(700);
  check('a refused microphone is explained and typing is offered', (await p.locator('.live').first().innerText()).includes('麥克風') && await p.locator('.typerow:visible').count() === 1 && await p.locator('.mic.on').count() === 0, await p.locator('.live').first().innerText());
  await t.done('microphone refused');
});

section('speech recognition', async () => {
  const t = await start({ open: Object.assign({ noSR: false }, MIC), sr: true }), p = t.p;
  const st = await p.evaluate(() => stageData(1)), line = st.w[0][3];
  await t.step(1, '單字預習'); await p.waitForTimeout(300);
  check('with speech recognition the recorder listens', (await p.locator('.rec').first().getAttribute('data-mode')) === 'listen');
  await p.evaluate(t => { window.__sr = null; window.__say = t; }, line);
  await p.locator('.mic').first().click(); await p.waitForTimeout(400);
  check('what is heard is scored', (await p.locator('.scorebox .score').innerText()).startsWith('100'));
  // a phone that never marks the sentence finished, and one that sends the finished piece twice
  await main(p).click(); await p.waitForTimeout(300);
  await p.evaluate(t => window.__sr = { say: t, interim: true }, st.w[1][3]);
  await p.locator('.mic').first().click(); await p.waitForTimeout(400);
  check('a sentence that was never marked finished still counts', await p.locator('.scorebox').count() === 1 && (await p.locator('.scorebox .score').innerText()).startsWith('100'));
  await main(p).click(); await p.waitForTimeout(300);
  await p.evaluate(t => window.__sr = { say: t, twice: true }, st.w[2][3]);
  await p.locator('.mic').first().click(); await p.waitForTimeout(400);
  check('a finished piece sent twice is counted once', (await p.locator('.scorebox .score').innerText()).startsWith('100'), await p.locator('.live').first().innerText());
  // nothing heard, then a refused microphone: the recorder keeps listening and offers typing
  await main(p).click(); await p.waitForTimeout(300);
  await p.evaluate(() => window.__sr = { error: 'no-speech' });
  await p.locator('.mic').first().click(); await p.waitForTimeout(400);
  check('silence is named and typing stays folded away', (await p.locator('.live').first().innerText()).includes('沒聽到聲音') && await p.locator('.typerow:visible').count() === 0);
  await p.evaluate(() => window.__sr = { error: 'not-allowed' });
  await p.locator('.mic').first().click(); await p.waitForTimeout(400);
  check('a refused microphone is explained, typing opens, the recorder still listens', (await p.locator('.live').first().innerText()).includes('沒有被允許') && await p.locator('.typerow:visible').count() === 1 && (await p.locator('.rec').first().getAttribute('data-mode')) === 'listen');
  // leaving the card ends the listening and nothing is scored
  await main(p).click(); await p.waitForTimeout(300);
  await p.evaluate(t => { window.__sr = { say: t, ms: 1500 }; window.__srLog.length = 0; }, st.w[4][3]);
  await p.locator('.mic').first().click(); await p.waitForTimeout(200);
  const sp0 = await p.evaluate(() => S.skill.speak[1]);
  await main(p).click(); await p.waitForTimeout(900);
  check('listening ends when the card changes, and nothing is scored', await p.evaluate(() => window.__srLog.includes('abort')) && await p.evaluate(() => S.skill.speak[1]) === sp0 && await p.locator('.scorebox').count() === 0);
  // the service cannot be reached: once is a passing fault, twice in a row means recording is used
  await p.evaluate(() => window.__sr = { error: 'network' });
  await p.locator('.mic').first().click(); await p.waitForTimeout(400);
  check('an unreachable service is explained once', (await p.locator('.live').first().innerText()).includes('需要網路') && (await p.locator('.rec').first().getAttribute('data-mode')) === 'listen');
  await p.locator('.mic').first().click(); await p.waitForTimeout(400);
  check('twice in a row: the recorder records', (await p.locator('.rec').first().getAttribute('data-mode')) === 'tape' && (await p.locator('.live').first().innerText()).includes('改成錄音'));
  await p.locator('.mic').first().click(); await p.waitForTimeout(450); await p.locator('.mic').first().click(); await p.waitForTimeout(350);
  check('and a take can be made right away', await p.locator('.rec-play:visible').count() === 1);
  await t.go('me');
  check('settings then says that recording is used', (await p.locator('.list a[href="#sound"]').innerText()).includes('用錄音回放'));
  await t.done('speech recognition');
  // a phone that has the recogniser but refuses to run it (some phones do when the app was opened from the home screen)
  const u = await start({ open: Object.assign({ noSR: false }, MIC), sr: true }), q = u.p;
  await q.evaluate(() => window.__sr = { error: 'service-not-allowed' });
  await u.go('sound'); await q.waitForTimeout(300);
  check('check page: speech recognition is offered while nothing says otherwise', (await q.locator('#app .list > div').nth(1).innerText()).includes('可以用') && await q.locator('.rec[data-mode="listen"]').count() === 1 && await q.locator('.rec[data-mode="tape"]').count() === 1 && await q.locator('.rec[data-mode="tape"] [aria-label="改用打字"]').count() === 0);
  await q.locator('.rec[data-mode="listen"] .mic').click(); await q.waitForTimeout(500);
  check('check page: a refusal turns the try-out into a recording and the status says so', (await q.locator('#app .list > div').nth(1).innerText()).includes('改用錄音') && await q.locator('.rec[data-mode="listen"]').count() === 0 && await q.locator('.rec[data-mode="tape"]').count() === 1 && (await q.locator('.sline .eyebrow').first().innerText()).includes('錄音回放') && (await q.locator('.live').first().innerText()).includes('改成錄音'), await q.locator('#app .list > div').nth(1).innerText());
  await q.locator('.mic').first().click(); await q.waitForTimeout(1300); await q.locator('.mic').first().click(); await q.waitForTimeout(400);
  check('check page: the take that follows is not cut short', await q.locator('.rec-play:visible').count() === 1 && await q.evaluate(() => window.__blobs.length === 1 && window.__blobs[0] > 200));
  await u.step(1, '跟讀');
  check('after a refusal the lessons record', (await q.locator('.rec').first().getAttribute('data-mode')) === 'tape' && (await q.locator('.lbody .notice').first().innerText()).includes('改成錄音'));
  await u.done('recogniser refused');
  // a phone that answers "not allowed" although the page may use the microphone: after two in a row, recording is tried
  const w = await start({ open: Object.assign({ noSR: false }, MIC), sr: true }), x = w.p, mode = pg => pg.locator('.rec').first().getAttribute('data-mode');
  await w.step(1, '跟讀'); await x.evaluate(() => window.__sr = { error: 'not-allowed' });
  await x.locator('.mic').first().click(); await x.waitForTimeout(400);
  check('"not allowed" once: explained, the recorder still listens', await mode(x) === 'listen' && (await x.locator('.live').first().innerText()).includes('沒有被允許'));
  await x.locator('.mic').first().click(); await x.waitForTimeout(500);
  check('"not allowed" twice while the microphone is open to the page: the recorder records', await mode(x) === 'tape' && (await x.locator('.live').first().innerText()).includes('改成錄音'), await x.locator('.live').first().innerText());
  await x.locator('.mic').first().click(); await x.waitForTimeout(450); await x.locator('.mic').first().click(); await x.waitForTimeout(350);
  check('and the take counts the line as said', await x.locator('.rec-play:visible').count() === 1 && (await x.locator('.sline .eyebrow').nth(1).innerText()).includes('1 / '));
  await w.done('recogniser says not allowed');
  // the learner did block the microphone: nothing is changed, the reason stays on the screen
  const y = await start({ open: Object.assign({ noSR: false }, MIC), sr: true, init: () => { navigator.permissions.query = async () => ({ state: 'denied' }); } }), z = y.p;
  await y.step(1, '跟讀'); await z.evaluate(() => window.__sr = { error: 'not-allowed' });
  for (let i = 0; i < 3; i++) { await z.locator('.mic').first().click(); await z.waitForTimeout(400); }
  check('a microphone the learner blocked: the recorder keeps listening and says why', await mode(z) === 'listen' && (await z.locator('.live').first().innerText()).includes('沒有被允許') && await z.locator('.typerow:visible').count() === 1);
  // a recogniser that never says it has ended: the button does not stay lit for ever, and what was heard is used
  const st2 = await z.evaluate(() => stageData(1));
  await z.evaluate(t => window.__sr = { say: t, hang: true }, st2.sh[0][0]);
  await z.locator('.mic').first().click(); await z.waitForTimeout(500);
  await z.locator('.mic').first().click(); await z.waitForTimeout(1500);
  const lit = await z.locator('.mic.on').count();
  await z.waitForTimeout(4400);
  check('a recogniser that never ends is closed by hand after five seconds', lit === 1 && await z.locator('.mic.on').count() === 0 && await z.locator('.scorebox').count() === 1 && (await z.locator('.live').first().innerText()).startsWith('你說'), await z.locator('.live').first().innerText());
  await y.done('recogniser hangs');
});

section('the browser inside another app', async () => {
  const LINE_ANDROID = 'Mozilla/5.0 (Linux; Android 13; Pixel 7 Build/TQ3A.230805.001; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/120.0.0.0 Mobile Safari/537.36 Line/13.20.0/IAB';
  let t = await start({ open: { ua: LINE_ANDROID }, voice: 'none', seed: false }), p = t.p;
  check('welcome inside LINE on Android: says so and how to get out', await p.locator('.welcome .envnote').count() === 1 && (await p.locator('.envnote').innerText()).includes('LINE 的內建瀏覽器') && (await p.locator('.envnote').innerText()).includes('不能播放英文發音'));
  check('the notice fits the screen', await p.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth));
  await t.go('sound'); await p.waitForTimeout(300);
  check('check page: the way it was opened is marked', (await p.locator('#app .list > div').nth(3).innerText()).includes('LINE') && (await p.locator('#app .list > div').nth(3).innerText()).includes('不建議') && (await p.locator('.facts-line').innerText()).includes('Line/13.20.0'));
  await t.done('LINE on Android');
  const FB_IOS = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 [FBAN/FBIOS;FBAV/440.0.0.0.0;FBBV/1;FBDV/iPhone15,2;FBMD/iPhone;FBSN/iOS;FBSV/17.0]';
  t = await start({ open: { ua: FB_IOS } }); p = t.p;
  check('home inside Facebook on an iPhone: the voice works, recording is doubted', (await p.locator('.envnote').innerText()).includes('Facebook 的內建瀏覽器') && (await p.locator('.envnote').innerText()).includes('錄音和語音辨識常常不能用'));
  await t.done('Facebook on iPhone');
  t = await start(); p = t.p;
  check('an ordinary browser gets no notice', await p.locator('.envnote').count() === 0);
  await t.done('ordinary browser');
});

section('the video player', async () => {
  // the player script cannot be fetched (this is also what every other test sees): say so, offer another try and YouTube itself
  let t = await start(), p = t.p;
  await t.step(1, '看影片'); await p.waitForTimeout(500);
  const id = await p.evaluate(async () => { const s = await stageData(1); return s.clips[s.main || 0].yt; });
  check('a player that cannot load says so, with a second try and a way to YouTube', await p.locator('.video .vfail').count() >= 1 && await p.locator('.vfail button:has-text("再試一次")').first().isVisible() && (await p.locator('.vfail a').first().getAttribute('href')).includes('watch?v=' + id));
  check('the failed player fits its frame', await p.evaluate(() => { const f = document.querySelector('.video'), v = f.querySelector('.vfail'); return v.scrollHeight <= f.clientHeight + 1; }));
  await p.locator('.vfail button:has-text("再試一次")').first().click(); await p.waitForTimeout(500);
  check('trying again asks for the player once more', await p.locator('.video .vfail').count() >= 1);
  check('the way to YouTube is always under the player', (await p.locator('a.ytl').first().getAttribute('href')).includes('watch?v=' + id) && (await p.locator('a.ytl').first().getAttribute('target')) === '_blank');
  check('the tasks can still be ticked by hand', await p.locator('.task .btn').count() >= 2);
  await t.done('player script missing');
  // the script loads: errors and slowness are reported under the picture
  t = await start({ yt: true }); p = t.p;
  await t.step(1, '看影片'); await p.waitForTimeout(500);
  const ev = (name, arg) => p.evaluate(([v, name, arg]) => window.__yts.filter(x => x.o.videoId === v).pop().o.events[name](arg), [id, name, arg]);   // the newest player of the main clip
  check('the stand-in player was built for the main clip', await p.evaluate(v => window.__yts.filter(x => x.o.videoId === v && x.o.playerVars.playsinline === 1).length === 1, id) && await p.locator('.vfail').count() === 0);
  await ev('onReady');
  await ev('onError', { data: 150 }); await p.waitForTimeout(100);
  check('a clip that may not be embedded says so and points to YouTube', (await p.locator('.lbody .notice').first().innerText()).includes('代碼 150') && (await p.locator('.lbody .notice a').first().getAttribute('href')).includes('watch?v=' + id));
  await ev('onStateChange', { data: 0 }); await p.waitForTimeout(150);
  check('a clip watched to its end ticks the first task', await p.locator('.task .tick.ok').count() >= 1);
  await t.go('home'); await t.step(1, '看影片');
  await p.waitForTimeout(12400);
  check('a picture that has not come after twelve seconds is explained', (await p.locator('.lbody .notice').first().innerText()).includes('影片還沒載入'));
  await ev('onReady'); await p.waitForTimeout(100);
  check('and the explanation leaves when the picture comes', !(await p.locator('.lbody .notice').first().innerText().catch(() => '')).includes('影片還沒載入'));
  await t.done('player');
});

section('layout of the check page', async () => {
  for (const [vw, vh, dark] of [[320, 568, false], [390, 844, true]]) {
    const t = await start({ open: Object.assign({ vw, vh, dark }, MIC) }), p = t.p;
    await t.go('sound'); await p.waitForTimeout(300);
    const r = await p.evaluate(() => { const w = document.documentElement.clientWidth; return { sw: document.documentElement.scrollWidth, w, bad: [...document.querySelectorAll('#app *')].filter(e => { const b = e.getBoundingClientRect(); return b.width > 0 && (b.right > w + 1 || b.left < -1); }).slice(0, 3).map(e => e.tagName + '.' + e.className) }; });
    check(`check page fits a ${vw} px screen`, r.sw <= r.w && !r.bad.length, JSON.stringify(r));
    check(`check page at ${vw} px: four status rows, three try-outs`, await p.locator('#app .list > div').count() === 4 && await p.locator('button:has-text("試聽")').count() === 1 && await p.locator('.rec').count() >= 1 && await p.locator('button:has-text("的影片")').count() === 1);
    const row0 = async () => (await p.locator('#app .list > div').first().innerText()).replace(/\s+/g, ' ');
    const unsure = await row0();
    await p.locator('button:has-text("試聽")').click(); await p.waitForTimeout(250);
    check(`check page at ${vw} px: the voice is marked as working once it has answered`, unsure.includes('待確認') && (await row0()).includes('可以用') && (await p.locator('.card:has(button:has-text("試聽")) .li-s').innerText()).includes('已經唸完') && (await p.locator('.facts-line').innerText()).includes('TTS 0 ok'), unsure + ' / ' + await row0());
    await p.locator('button:has-text("的影片")').click(); await p.waitForTimeout(500);
    check(`check page at ${vw} px: the video try-out opens a lesson on its video`, (await p.locator('.step-h h2').innerText()) === '看影片');
    await t.done('check page ' + vw);
  }
});

(async () => {
  for (const [name, fn] of sections) { if (only && !name.includes(only)) continue; console.log('\n== ' + name); await fn(); }
  console.log(fails.length ? '\nFAILED:\n' + fails.join('\n') : '\nALL PASSED');
  process.exit(fails.length ? 1 : 0);
})().catch(e => { console.error('FATAL', e); process.exit(1); });
