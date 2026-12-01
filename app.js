"use strict";
/* ========== utilities ========== */
const $ = (s, r = document) => r.querySelector(s);
function h(tag, props, ...kids) {
  const el = document.createElement(tag);
  if (props) for (const [k, v] of Object.entries(props)) {
    if (v == null || v === false) continue;
    if (k === "class") el.className = v; else if (k === "style") el.style.cssText = v;
    else if (k.startsWith("on") && typeof v === "function") el.addEventListener(k.slice(2), v);
    else el.setAttribute(k, v === true ? "" : v);
  }
  for (const c of kids.flat(9)) { if (c == null || c === false) continue; el.append(c.nodeType ? c : document.createTextNode(String(c))); }
  return el;
}
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a, n) => shuffle(a).slice(0, n);
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const pad = n => String(n).padStart(2, "0");
function today(off = 0) { const d = new Date(); d.setDate(d.getDate() + off); return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
function addDays(ds, n) { const [y, m, d] = ds.split("-").map(Number); const t = new Date(y, m - 1, d + n); return t.getFullYear() + "-" + pad(t.getMonth() + 1) + "-" + pad(t.getDate()); }
function rich(str) { const out = []; str.split(/(\[[^\]]+\])/).forEach(p => { if (!p) return; out.push(p[0] === "[" ? h("span", { class: "hl" }, p.slice(1, -1)) : p); }); return out; }
const plain = s => s.replace(/[\[\]]/g, "");
function toast(msg) { const t = h("div", { class: "toast", role: "status" }, msg); document.body.append(t); setTimeout(() => t.remove(), 2600); }
const LV = { "Pre-A1": "入門", A1: "初級", "A1+": "初級進階", A2: "基礎", "A2+": "基礎進階", B1: "中級", "B1+": "中級進階", B2: "中高級", "B2+": "中高級進階", C1: "高級" };

/* ========== state ========== */
const KEY = "speakapp.v2";
const DEF = () => ({ v: 2, stage: 1, done: {}, words: {}, mins: {}, skill: { vocab: [0, 0], grammar: [0, 0], phrase: [0, 0], listen: [0, 0], speak: [0, 0] }, settings: { rate: 1 }, updated: 0 });
let S = DEF();
try { const raw = localStorage.getItem(KEY); if (raw) { S = Object.assign(DEF(), JSON.parse(raw)); S.skill = Object.assign(DEF().skill, S.skill); S.settings = Object.assign(DEF().settings, S.settings); } } catch (e) { }
function save() { S.updated = Date.now(); try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } }
function rec(k, ok) { S.skill[k][0] += ok ? 1 : 0; S.skill[k][1]++; }
function recSpeak(v) { S.skill.speak[0] += v; S.skill.speak[1]++; }
function pct(k) { const s = S.skill[k]; return s[1] ? Math.round(k === "speak" ? s[0] / s[1] : 100 * s[0] / s[1]) : null; }
let studying = false;
setInterval(() => { if (studying && document.visibilityState === "visible") { const k = today(); S.mins[k] = (S.mins[k] || 0) + .25; save(); } }, 15000);
function streak() { let n = 0, d = today(); if (!(S.mins[d] >= 5)) d = addDays(d, -1); while (S.mins[d] >= 5) { n++; d = addDays(d, -1); } return n; }

/* ========== speech out ========== */
const Speech = {
  voices: [],
  init() { if ("speechSynthesis" in window) { const l = () => this.voices = speechSynthesis.getVoices(); l(); speechSynthesis.onvoiceschanged = l; } },
  say(text, o = {}) {
    return new Promise(res => {
      if (!("speechSynthesis" in window)) return res();
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(plain(text)); u.lang = "en-US"; u.rate = clamp((o.rate || 1) * S.settings.rate * .95, .5, 1.5);
      const prefer = this.voices.filter(v => v.lang === "en-US"); u.voice = prefer.find(v => /Samantha|Google US|Aria|Jenny|Natural/i.test(v.name)) || prefer[0] || null;
      let done = false; const fin = () => { if (!done) { done = true; res(); } }; u.onend = fin; u.onerror = fin;
      speechSynthesis.speak(u); setTimeout(fin, 2000 + text.length * 150);
    });
  },
  stop() { try { speechSynthesis.cancel(); } catch (e) { } }
};
const sayBtn = (text, o, label = "🔊") => h("button", { class: "icon-btn", type: "button", "aria-label": "播放發音", onclick: () => Speech.say(text, o) }, label);

/* ========== speech in ========== */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
function recorder(onResult, opts = {}) {
  const live = h("div", { class: "live", "aria-live": "polite" });
  const input = h("input", { type: "text", placeholder: "或打字輸入你說的英文" });
  const send = h("button", { class: "btn", type: "button", onclick: () => { const t = input.value.trim(); if (t) { onResult(t); input.value = ""; } } }, "送出");
  input.addEventListener("keydown", e => { if (e.key === "Enter") send.click(); });
  const typeRow = h("div", { class: "row", style: "flex-wrap:nowrap" }, input, send);
  const box = h("div", { class: "col", style: "gap:6px" });
  if (SR) {
    let r = null;
    const btn = h("button", { class: "btn", type: "button" }, "🎤 " + (opts.label || "開始說"));
    const idle = () => { btn.className = "btn"; btn.textContent = "🎤 " + (opts.label || "開始說"); r = null; };
    btn.onclick = () => {
      if (r) { r.stop(); return; }
      Speech.stop();
      r = new SR(); r.lang = "en-US"; r.interimResults = true; r.continuous = false; r.maxAlternatives = 1;
      let final = "";
      r.onresult = e => { let interim = ""; for (let i = e.resultIndex; i < e.results.length; i++) { if (e.results[i].isFinal) final += e.results[i][0].transcript + " "; else interim += e.results[i][0].transcript; } live.textContent = (final + interim).trim(); };
      r.onerror = e => { live.textContent = e.error === "not-allowed" ? "麥克風沒有被允許。請到瀏覽器設定允許麥克風，或改用打字。" : e.error === "no-speech" ? "沒聽到聲音，再試一次。" : "語音辨識失敗，再試一次或改用打字。"; };
      r.onend = () => { idle(); const t = final.trim(); if (t) { live.textContent = "你說：" + t; onResult(t); } };
      try { r.start(); btn.className = "btn rec"; btn.textContent = "■ 說完了"; live.textContent = "聆聽中…請說英文"; } catch (e) { idle(); }
    };
    box.append(h("div", { class: "row" }, btn, h("button", { class: "btn", type: "button", onclick: () => typeRow.hidden = !typeRow.hidden }, "⌨")));
    typeRow.hidden = true;
  }
  box.append(typeRow, live);
  return box;
}
const CONTR = { "i'm": "i am", "you're": "you are", "he's": "he is", "she's": "she is", "it's": "it is", "we're": "we are", "they're": "they are", "that's": "that is", "what's": "what is", "there's": "there is", "isn't": "is not", "aren't": "are not", "don't": "do not", "doesn't": "does not", "didn't": "did not", "can't": "can not", "cannot": "can not", "won't": "will not", "i'll": "i will", "i'd": "i would", "i've": "i have", "let's": "let us", "where's": "where is", "who's": "who is", "how's": "how is" };
function norm(s) { return plain(s).toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z0-9' ]+/g, " ").split(/\s+/).filter(Boolean).flatMap(w => (CONTR[w] || w.replace(/'s$/, "")).split(" ")); }
function scoreSpeech(target, heard) {
  const T = norm(target), H = norm(heard), n = T.length, m = H.length;
  const dp = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) dp[i][j] = T[i] === H[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const hit = new Array(n).fill(false); let i = 0, j = 0;
  while (i < n && j < m) { if (T[i] === H[j]) { hit[i] = true; i++; j++; } else if (dp[i + 1][j] >= dp[i][j + 1]) i++; else j++; }
  return { score: n ? clamp(Math.round(100 * dp[0][0] / Math.max(n, m * .85)), 0, 100) : 0, T, hit };
}
function scoreView(target, heard) {
  const r = scoreSpeech(target, heard), lab = r.score >= 85 ? ["good", "很棒！"] : r.score >= 60 ? ["", "不錯，再一次會更好"] : ["bad", "先聽示範再說一次"];
  recSpeak(r.score); save();
  return h("div", { class: "scorebox col", style: "gap:4px" }, h("div", { class: "row" }, h("span", { class: "pill " + lab[0] }, r.score + " 分"), h("span", { class: "small muted" }, lab[1])),
    h("div", null, r.T.map((w, k) => [h("span", { class: r.hit[k] ? "w-ok" : "w-miss" }, w), " "])));
}

/* ========== data ========== */
let INDEX = null; const BATCH = {};
async function loadIndex() { INDEX = await (await fetch("data/index.json", { cache: "no-cache" })).json(); }
async function stageData(id) {
  const meta = INDEX.stages.find(s => s.id === id); if (!meta || !meta.file) return null;
  if (!BATCH[meta.file]) BATCH[meta.file] = await (await fetch("data/" + meta.file)).json();
  return BATCH[meta.file].find(s => s.id === id);
}
const released = () => INDEX.stages.filter(s => s.file).length;

/* ========== YouTube ========== */
let ytReady = null;
function loadYT() {
  if (ytReady) return ytReady;
  ytReady = new Promise(res => { window.onYouTubeIframeAPIReady = () => res(window.YT); const s = document.createElement("script"); s.src = "https://www.youtube.com/iframe_api"; document.head.append(s); });
  return ytReady;
}
function clipPlayer(clips, onWatched) {
  const holder = h("div", { id: "yt-" + Math.random().toString(36).slice(2) });
  const frame = h("div", { class: "video" }, holder);
  const info = h("div", { class: "col", style: "gap:6px" });
  const list = h("div", { class: "cliplist" });
  let player = null, cur = 0; const watched = new Set();
  const rates = h("div", { class: "row" }, ...[.75, 1].map(r => h("button", { class: "btn", type: "button", onclick: () => player && player.setPlaybackRate(r) }, r === 1 ? "正常速度" : "慢速 0.75x")),
    h("button", { class: "btn", type: "button", onclick: () => { if (player) { player.seekTo(clips[cur].start || 0, true); player.playVideo(); } } }, "↺ 重看片段"));
  const paintList = () => list.replaceChildren(...clips.map((c, i) => h("button", { class: "clipitem" + (i === cur ? " on" : ""), type: "button", onclick: () => select(i) },
    h("img", { src: `https://i.ytimg.com/vi/${c.yt}/mqdefault.jpg`, alt: "", loading: "lazy" }), h("div", { style: "min-width:0" }, h("div", { class: "t" }, `${i + 1}. ${c.title}`), h("div", { class: "c" }, c.ch)), h("span", null, watched.has(i) ? "✅" : "▶"))));
  const paintInfo = () => { const c = clips[cur]; info.replaceChildren(h("div", { class: "row", style: "gap:6px" }, h("span", { class: "eyebrow" }, `片段 ${cur + 1} / ${clips.length}・${c.ch}`), c.acc ? h("span", { class: "pill lv" }, ACC[c.acc] || c.acc) : null), h("div", { style: "font-weight:700" }, c.title), c.focus ? h("div", { class: "notice" }, "👂 看點：" + c.focus) : null, h("div", { class: "small muted" }, "字幕會自動開啟英文。看第一次先享受劇情，第二次專心聽關鍵句，第三次用慢速跟著說。")); };
  function select(i) {
    cur = i; paintList(); paintInfo(); const c = clips[i];
    if (player && player.loadVideoById) player.loadVideoById({ videoId: c.yt, startSeconds: c.start || 0, endSeconds: c.end || undefined });
  }
  loadYT().then(YT => {
    const c = clips[0];
    player = new YT.Player(holder.id, {
      videoId: c.yt, host: "https://www.youtube-nocookie.com",
      playerVars: { start: c.start || 0, end: c.end || undefined, cc_load_policy: 1, cc_lang_pref: "en", hl: "zh-TW", playsinline: 1, rel: 0, modestbranding: 1 },
      events: { onStateChange: e => { if (e.data === 0 || e.data === 1) { if (e.data === 0) { watched.add(cur); paintList(); if (watched.size >= Math.min(3, clips.length)) onWatched(); } studying = true; } } }
    });
  }).catch(() => frame.replaceChildren(h("div", { class: "notice" }, "影片載入失敗，請確認網路連線。")));
  paintList(); paintInfo();
  const root = h("div", { class: "col" }, frame, rates, info, list);
  root.stop = () => { try { player && player.pauseVideo(); } catch (e) { } };
  return root;
}

/* ========== router ========== */
const TABS = [["home", "🏠", "今日"], ["map", "🗺", "階段"], ["lib", "🎬", "影片庫"], ["review", "🔁", "複習"], ["report", "📊", "報告"], ["me", "⚙️", "我的"]];
let leave = [];
function route() {
  leave.forEach(f => { try { f(); } catch (e) { } }); leave = []; Speech.stop(); studying = false;
  const v = (location.hash || "#home").slice(1), app = $("#app"); app.replaceChildren();
  const m = v.match(/^stage-(\d+)$/);
  $("#nav").replaceChildren(...TABS.map(([k, ic, t]) => h("a", { href: "#" + k, "aria-current": (v === k || (m && k === "map")) ? "page" : null }, h("span", { class: "ic" }, ic), t)));
  if (m) return lessonView(app, +m[1]);
  ({ home: homeView, map: mapView, lib: libView, review: reviewView, report: reportView, me: meView }[v] || homeView)(app);
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", route);

/* ========== home ========== */
function homeView(app) {
  const meta = INDEX.stages.find(s => s.id === S.stage) || INDEX.stages[0];
  const ready = !!meta.file, mins = Math.floor(S.mins[today()] || 0);
  app.append(h("div", { class: "view" },
    h("div", { class: "card col" },
      h("div", { class: "row" }, h("span", { class: "pill lv" }, meta.lv + " " + (LV[meta.lv] || "")), h("span", { class: "pill" }, `階段 ${meta.id} / ${INDEX.stages.length}`)),
      h("h1", { style: "font-size:26px" }, meta.t), h("div", { class: "muted" }, meta.te),
      ready ? h("a", { class: "btn primary big", href: "#stage-" + meta.id }, isDone(meta.id) ? "再練一次" : "開始今天的課程（約 60 分鐘）")
        : h("div", { class: "notice" }, `階段 ${meta.id} 還在製作中。目前已開放 1–${released()} 階段，新的階段會陸續加入。`),
      h("div", null, h("div", { class: "row small muted", style: "justify-content:space-between" }, h("span", null, "今日學習時間"), h("span", null, `${mins} / 60 分鐘`)), h("div", { class: "bar" }, h("i", { style: `width:${clamp(mins / 60 * 100, 0, 100)}%` })))),
    h("div", { class: "stats" }, stat(Object.keys(S.done).length, "完成階段"), stat(Object.keys(S.words).length, "已學單字"), stat(streak(), "連續天數"), stat(dueWords().length, "待複習單字")),
    h("div", { class: "card col" }, h("h3", null, "每天的 1 小時"), h("div", { class: "small muted" }, "拼讀發音 8 分・影片片段 20 分・單字 10 分・片語 5 分・文法 7 分・跟讀 5 分・口說 5 分。每 10 個階段有一次檢核測驗。"))));
}
const stat = (v, t) => h("div", { class: "stat" }, h("span", { class: "num" }, v), h("span", { class: "small muted" }, t));
const isDone = id => !!S.done[id];

/* ========== map ========== */
function mapView(app) {
  const view = h("div", { class: "view" }, h("h2", null, `${INDEX.stages.length} 階段學習地圖`), h("div", { class: "small muted" }, `已開放 1–${released()} 階段，其餘製作中。完成一個階段就會解鎖下一個。`));
  INDEX.levels.forEach(L => {
    const ss = INDEX.stages.filter(s => s.id >= L.from && s.id <= L.to), doneN = ss.filter(s => isDone(s.id)).length;
    const d = h("details", { class: "level", open: (S.stage >= L.from && S.stage <= L.to) || null },
      h("summary", null, h("span", null, `${L.lv}・${L.name}（${L.from}–${L.to}）`), h("span", { class: "muted small" }, `${doneN}/${ss.length}`)),
      h("div", { class: "stagelist" }, ss.map(s => {
        const lock = s.id > S.stage || !s.file;
        return h(lock ? "div" : "a", { class: "stg" + (lock ? " lock" : "") + (s.id === S.stage ? " cur" : "") + (isDone(s.id) ? " done" : ""), href: lock ? null : "#stage-" + s.id },
          h("span", { class: "n" }, s.id), h("div", { style: "min-width:0" }, h("div", { style: "font-weight:600" }, s.t), h("div", { class: "small muted" }, s.te)),
          h("span", { class: "small" }, isDone(s.id) ? "✅" : !s.file ? "製作中" : lock ? "🔒" : "▶"));
      })));
    view.append(d);
  });
  app.append(view);
}

/* ========== quiz ========== */
function quizCard(q, onAnswer) {
  let done = false; const exp = h("div", { class: "explain", hidden: true }), opts = h("div", { class: "opts" });
  q.opts.forEach(v => opts.append(h("button", { class: "opt", type: "button", "data-v": v, onclick: e => {
    if (done) return; done = true; const ok = v === q.ans;
    [...opts.children].forEach(b => { b.disabled = true; if (b.dataset.v === q.ans) b.classList.add("right"); }); if (!ok) e.currentTarget.classList.add("wrong");
    exp.hidden = false; exp.replaceChildren(h("strong", null, ok ? "✅ 答對了" : "❌ 正確答案：" + q.ans), q.explain ? h("div", null, q.explain) : null);
    rec(q.skill, ok); save(); onAnswer(ok);
  } }, v)));
  if (q.audio) setTimeout(() => Speech.say(q.audio), 200);
  return h("div", { class: "q" }, h("div", { class: "row", style: "flex-wrap:nowrap" }, q.audio ? sayBtn(q.audio) : null, h("div", { class: "stem" }, q.stem)), opts, exp);
}
function quizRun(qs, onDone) {
  let i = 0, c = 0; const root = h("div", { class: "col" });
  const show = () => {
    const next = h("button", { class: "btn primary", disabled: true, onclick: () => { i++; i < qs.length ? show() : end(); } }, i === qs.length - 1 ? "看結果" : "下一題");
    root.replaceChildren(h("div", { class: "row small muted", style: "justify-content:space-between" }, h("span", null, `第 ${i + 1} / ${qs.length} 題`), h("span", null, `答對 ${c}`)), quizCard(qs[i], ok => { if (ok) c++; next.disabled = false; }), h("div", { class: "navbar" }, h("span"), next));
  };
  const end = () => { root.replaceChildren(h("div", { class: "card col", style: "align-items:center;text-align:center" }, h("div", { class: "result-big" }, Math.round(100 * c / qs.length)), h("div", { class: "muted" }, `答對 ${c} / ${qs.length}`))); onDone(c, qs.length); };
  show(); return root;
}
const wq = (s, w, pool) => ({ skill: "vocab", stem: `「${w[0]}」是什麼意思？`, audio: w[0], ans: w[2], opts: shuffle([w[2], ...pick(pool.filter(x => x[2] !== w[2]), 3).map(x => x[2])]) });
const wqr = (s, w, pool) => ({ skill: "vocab", stem: `「${w[2]}」的英文是？`, ans: w[0], opts: shuffle([w[0], ...pick(pool.filter(x => x[0] !== w[0]), 3).map(x => x[0])]) });
const wql = (s, w, pool) => ({ skill: "listen", stem: "聽聽看，是哪個單字？", audio: w[0], ans: w[0], opts: shuffle([w[0], ...pick(pool.filter(x => x[0] !== w[0]), 3).map(x => x[0])]) });
const gq = q => ({ skill: "grammar", stem: q[0], ans: q[1], opts: shuffle([q[1], q[2], q[3]]), explain: q[4] });
const pq = (p, pool) => ({ skill: "phrase", stem: `想說「${p[1]}」，英文怎麼說？`, ans: p[0], opts: shuffle([p[0], ...pick(pool.filter(x => x[0] !== p[0]), 3).map(x => x[0])]) });

/* ========== lesson ========== */
const STEPS = [["pho", "拼讀發音"], ["clips", "影片片段"], ["words", "單字"], ["phrases", "片語"], ["grammar", "文法"], ["shadow", "跟讀"], ["speak", "口說任務"], ["srs", "複習"]];
async function lessonView(app, id) {
  const meta = INDEX.stages.find(s => s.id === id);
  if (!meta || !meta.file || id > S.stage) { app.append(h("div", { class: "card col" }, h("h2", null, "這個階段還不能上"), h("div", { class: "muted" }, !meta || !meta.file ? "還在製作中。" : "請先完成前面的階段。"), h("a", { class: "btn primary", href: "#home" }, "回到今日"))); return; }
  app.append(h("div", { class: "card" }, "載入中…"));
  const s = await stageData(id); app.replaceChildren(); studying = true;
  const plan = STEPS.slice(); if (s.test) plan.push(["test", "檢核測驗"]);
  const ok = new Set(), stepsBar = h("div", { class: "steps", role: "tablist" }), body = h("div", { class: "col" });
  let cur = 0, stopper = null;
  leave.push(() => stopper && stopper());
  app.append(h("div", { class: "view" },
    h("div", { class: "card col", style: "gap:4px" }, h("div", { class: "row" }, h("span", { class: "pill lv" }, s.lv), h("span", { class: "pill" }, "階段 " + s.id)), h("h2", null, s.t), h("div", { class: "muted small" }, s.te + "・" + s.goal)),
    stepsBar, body));
  const paint = () => stepsBar.replaceChildren(...plan.map(([k, t], i) => h("button", { type: "button", class: (i === cur ? "on " : "") + (ok.has(i) ? "ok" : ""), onclick: () => go(i) }, (ok.has(i) ? "✓ " : `${i + 1}. `) + t)));
  const mark = i => { ok.add(i); paint(); if (i === cur) { const n = body.querySelector("[data-next]"); if (n) n.disabled = false; } };
  const go = i => {
    stopper && stopper(); stopper = null; Speech.stop(); cur = i; paint();
    const last = i === plan.length - 1, inner = h("div", { class: "col" });
    const next = h("button", { class: "btn primary", "data-next": "", disabled: !ok.has(i) || null, onclick: () => last ? finish() : go(i + 1) }, last ? "完成這個階段 ✓" : "下一步 →");
    body.replaceChildren(h("h3", null, plan[i][1]), inner, h("div", { class: "navbar" }, i > 0 ? h("button", { class: "btn", onclick: () => go(i - 1) }, "← 上一步") : h("span"), h("div", { class: "row" }, !last ? h("button", { class: "btn", onclick: () => go(i + 1) }, "跳過") : null, next)));
    STEP[plan[i][0]](inner, s, () => mark(i), fn => stopper = fn);
    stepsBar.children[i] && stepsBar.children[i].scrollIntoView({ inline: "center", block: "nearest" });
    window.scrollTo(0, 0);
  };
  const finish = () => {
    if (s.test && !S.done[id] && !(S.testScore && S.testScore[id] >= 70)) { toast("檢核測驗需要 70 分以上才能過關"); return; }
    S.done[id] = { date: today(), steps: ok.size };
    if (S.stage === id) S.stage = id + 1; save();
    body.replaceChildren(h("div", { class: "card col", style: "align-items:flex-start" }, h("div", { class: "result-big" }, "🎉"), h("h2", null, `階段 ${id} 完成！`), h("div", { class: "muted" }, `今天學了 ${Math.floor(S.mins[today()] || 0)} 分鐘。`), h("div", { class: "row" }, h("a", { class: "btn primary", href: "#home" }, "回首頁"), h("a", { class: "btn", href: "#review" }, "去複習單字"))));
    paint();
  };
  paint(); go(0);
}
const STEP = {
  pho(b, s, ok) {
    const p = s.pho; let tries = 0;
    b.append(h("div", { class: "card col" }, h("div", { class: "eyebrow" }, "今天的發音規則"), h("div", { style: "font-weight:700;font-size:19px" }, p.t), h("div", null, p.e)));
    p.words.forEach(w => { const res = h("div"); b.append(h("div", { class: "line" }, h("div", { class: "col", style: "gap:4px" }, h("div", { class: "en", style: "font-size:22px;font-weight:700" }, rich(w[0])), h("div", { class: "zh" }, w[1]), recorder(t => { res.replaceChildren(scoreView(plain(w[0]), t)); if (++tries >= 3) ok(); }, { label: "唸唸看" }), res), sayBtn(plain(w[0]), { rate: .8 }))); });
    if (p.read) { const res = h("div"); b.append(h("div", { class: "card col" }, h("div", { class: "eyebrow" }, "拼讀挑戰：唸出整句"), h("div", { class: "row", style: "flex-wrap:nowrap" }, sayBtn(p.read), h("div", { class: "ex" }, p.read)), recorder(t => { res.replaceChildren(scoreView(p.read, t)); ok(); }, { label: "唸整句" }), res)); }
    if (!SR) ok();
  },
  clips(b, s, ok, reg) {
    const cp = clipPlayer(s.clips, ok); reg(cp.stop); b.append(cp);
    setTimeout(ok, 240000);
  },
  words(b, s, ok) {
    let i = 0; const ws = s.w, area = h("div", { class: "col" }); b.append(area);
    const card = () => {
      const w = ws[i], back = h("div", { class: "col", hidden: true, style: "gap:4px" }, h("div", { style: "font-size:22px;font-weight:700" }, w[2]), h("div", { class: "row", style: "flex-wrap:nowrap" }, sayBtn(w[3]), h("div", { class: "ex" }, w[3])), h("div", { class: "muted" }, w[4]));
      const res = h("div");
      area.replaceChildren(h("div", { class: "card col" }, h("div", { class: "small muted" }, `${i + 1} / ${ws.length}`), h("div", { class: "row", style: "flex-wrap:nowrap" }, sayBtn(w[0]), h("div", null, h("div", { class: "word" }, w[0]), h("div", { class: "muted" }, w[1]))),
        h("button", { class: "btn", onclick: e => { back.hidden = false; e.currentTarget.remove(); } }, "看意思"), back),
        h("div", { class: "card col" }, h("div", { class: "small", style: "font-weight:600" }, "🎤 跟讀例句"), recorder(t => res.replaceChildren(scoreView(w[3], t)), { label: "跟讀" }), res),
        h("div", { class: "navbar" }, h("button", { class: "btn", disabled: i === 0 || null, onclick: () => { i--; card(); } }, "← 上一個"), h("button", { class: "btn primary", onclick: () => { i++; i < ws.length ? card() : quiz(); } }, i < ws.length - 1 ? "下一個 →" : "小測驗 →")));
      setTimeout(() => Speech.say(w[0]), 150);
    };
    const quiz = () => {
      ws.forEach((w, k) => { const key = s.id + ":" + k; if (!S.words[key]) S.words[key] = { b: 0, due: addDays(today(), 1), w: w[0], z: w[2], x: w[3] }; }); save();
      const qs = shuffle([...ws.slice(0, 3).map(w => wq(s, w, ws)), ...ws.slice(3, 6).map(w => wqr(s, w, ws)), ...ws.slice(6).map(w => wql(s, w, ws))]);
      area.replaceChildren(h("div", { class: "notice" }, "單字已加入複習清單，會依記憶曲線提醒你。"), quizRun(qs, () => ok()));
    };
    card();
  },
  phrases(b, s, ok) {
    s.ph.forEach(p => { const res = h("div"); b.append(h("div", { class: "card col" }, h("div", { class: "row", style: "flex-wrap:nowrap" }, sayBtn(p[0]), h("div", null, h("div", { style: "font-size:21px;font-weight:700" }, p[0]), h("div", { class: "muted" }, p[1]))), h("div", { class: "row", style: "flex-wrap:nowrap" }, sayBtn(p[2]), h("div", { class: "ex" }, "例：" + p[2])), recorder(t => res.replaceChildren(scoreView(p[2], t)), { label: "跟讀例句" }), res)); });
    b.append(h("h3", null, "小測驗"), quizRun(s.ph.map(p => pq(p, s.ph.length >= 4 ? s.ph : s.ph.concat(INDEX.fillerPhrases || []))), () => ok()));
  },
  grammar(b, s, ok) {
    const g = s.g;
    b.append(h("div", { class: "card col" }, h("div", { style: "font-weight:700;font-size:19px" }, g.t), h("div", { class: "row" }, g.p.split("｜").map(x => h("span", { class: "pill", style: "font-size:13px" }, x))), h("div", null, g.e),
      g.x.map(x => h("div", { class: "row", style: "flex-wrap:nowrap" }, sayBtn(plain(x[0])), h("div", null, h("div", null, rich(x[0])), h("div", { class: "small muted" }, x[1]))))));
    b.append(h("h3", null, "練習題"), quizRun(shuffle(g.q.map(gq)), () => ok()));
  },
  shadow(b, s, ok) {
    let n = 0;
    b.append(h("div", { class: "small muted" }, "先聽，再按「跟讀」說出來。綠色是說對的字，紅色波浪線是漏掉或說錯的字。練習 4 句以上即可完成。"));
    s.sh.forEach(l => { const res = h("div"); b.append(h("div", { class: "line" }, h("div", { class: "col", style: "gap:4px" }, h("div", { class: "en" }, l[0]), h("div", { class: "zh" }, l[1]), recorder(t => { res.replaceChildren(scoreView(l[0], t)); if (++n >= 4) ok(); }, { label: "跟讀" }), res), h("div", { class: "col", style: "gap:6px" }, sayBtn(l[0]), sayBtn(l[0], { rate: .7 }, "🐢")))); });
    if (!SR) { b.prepend(h("div", { class: "notice" }, "這個瀏覽器不支援語音辨識。iPhone 請用 Safari 14.5 以上，Android 請用 Chrome。你仍然可以聽示範並大聲跟讀。")); ok(); }
  },
  speak(b, s, ok) {
    s.sp.forEach(sp => {
      const out = h("div", { class: "col" }), model = h("div", { class: "card col", hidden: true, style: "background:var(--surface-2);border:0" }, h("div", { class: "eyebrow" }, "參考答案"), h("div", { class: "row", style: "flex-wrap:nowrap" }, sayBtn(sp[1]), h("div", { class: "ex" }, sp[1])));
      b.append(h("div", { class: "card col" }, h("div", { class: "eyebrow" }, "口說任務"), h("div", { style: "font-size:18px;font-weight:600" }, sp[0]),
        recorder(t => { out.replaceChildren(h("div", { class: "card", style: "background:var(--surface-2);border:0" }, "你說：" + t), h("div", { class: "small muted" }, "和參考答案比一比：有沒有用到今天的單字、片語和文法？再用更完整的句子說一次。"), scoreView(sp[1], t)); model.hidden = false; ok(); }, { label: "開始回答" }),
        h("button", { class: "btn", style: "align-self:flex-start", onclick: () => { model.hidden = !model.hidden; ok(); } }, "看參考答案"), out), model);
    });
  },
  srs(b, s, ok) {
    let due = dueWords().filter(k => !k.startsWith(s.id + ":")).slice(0, 10);
    if (!due.length) { b.append(h("div", { class: "card" }, "目前沒有到期要複習的舊單字，做得好！")); ok(); return; }
    b.append(srsDeck(due, ok));
  },
  async test(b, s, ok) {
    const ids = s.test; const pool = { w: [], g: [], ph: [] };
    for (const id of ids) { const x = await stageData(id); if (!x) continue; pool.w.push(...x.w); pool.g.push(...x.g.q); pool.ph.push(...x.ph); }
    const qs = [...pick(pool.w, 6).map(w => wq(s, w, pool.w)), ...pick(pool.w, 4).map(w => wql(s, w, pool.w)), ...pick(pool.g, 6).map(gq), ...pick(pool.ph, 4).map(p => pq(p, pool.ph))];
    b.append(h("div", { class: "notice" }, `涵蓋階段 ${ids[0]}–${ids[ids.length - 1]}，共 20 題，70 分以上過關。`), quizRun(qs, (c, n) => { const sc = Math.round(100 * c / n); S.testScore = S.testScore || {}; S.testScore[s.id] = Math.max(sc, S.testScore[s.id] || 0); save(); if (sc >= 70) ok(); else b.append(h("div", { class: "notice" }, "還差一點，回去複習前面幾個階段再試一次。")); }));
  }
};

/* ========== SRS ========== */
const INT = [1, 2, 4, 7, 15, 30, 60];
function dueWords() { const t = today(); return Object.entries(S.words).filter(([, v]) => v.due <= t).map(([k]) => k); }
function srsDeck(keys, onDone) {
  const q = keys.slice(); let n = 0; const root = h("div", { class: "col" });
  const show = () => {
    if (!q.length) { root.replaceChildren(h("div", { class: "card", style: "text-align:center" }, h("div", { class: "result-big" }, "✓"), `複習完成，共 ${n} 次`)); onDone && onDone(); return; }
    const k = q[0], v = S.words[k];
    const back = h("div", { class: "col", hidden: true, style: "gap:4px" }, h("div", { style: "font-size:22px;font-weight:700" }, v.z), v.x ? h("div", { class: "ex" }, v.x) : null);
    const grade = h("div", { class: "row", hidden: true }, ...[["忘了", 0], ["模糊", 1], ["記得", 2]].map(([t, g]) => h("button", { class: "btn" + (g === 2 ? " primary" : ""), onclick: () => {
      n++;
      if (g === 2) { v.b = Math.min(v.b + 1, INT.length - 1); v.due = addDays(today(), INT[v.b]); q.shift(); rec("vocab", true); }
      else if (g === 1) { v.due = addDays(today(), 1); q.shift(); rec("vocab", true); }
      else { v.b = 0; q.push(q.shift()); rec("vocab", false); }
      save(); show();
    } }, t)));
    const reveal = h("button", { class: "btn primary", onclick: () => { back.hidden = false; grade.hidden = false; reveal.hidden = true; } }, "看答案");
    root.replaceChildren(h("div", { class: "card col" }, h("div", { class: "small muted" }, `剩 ${q.length} 個`), h("div", { class: "row", style: "flex-wrap:nowrap" }, sayBtn(v.w), h("div", { class: "word" }, v.w)), back), h("div", { class: "row" }, reveal, grade));
    setTimeout(() => Speech.say(v.w), 150);
  };
  show(); return root;
}
function reviewView(app) {
  const due = dueWords(), all = Object.keys(S.words);
  const v = h("div", { class: "view" }, h("h2", null, "單字複習"), h("div", { class: "small muted" }, "依記憶曲線（1、2、4、7、15、30、60 天）安排。"),
    h("div", { class: "stats" }, stat(due.length, "今天到期"), stat(all.length, "已學單字"), stat(all.filter(k => S.words[k].b >= 3).length, "已熟記"), stat(streak(), "連續天數")));
  if (!all.length) v.append(h("div", { class: "card" }, "完成第一個階段的單字後，單字就會出現在這裡。"));
  else if (due.length) v.append(srsDeck(due.slice(0, 40)));
  else v.append(h("div", { class: "card" }, "今天的複習都完成了！"));
  app.append(v);
}

/* ========== report & me ========== */
function reportView(app) {
  const meta = INDEX.stages.find(s => s.id === Math.min(S.stage, INDEX.stages.length));
  const days = Array.from({ length: 14 }, (_, i) => addDays(today(), i - 13)), vals = days.map(d => Math.round(S.mins[d] || 0)), max = Math.max(60, ...vals);
  const chart = h("div", { style: "display:grid;grid-template-columns:repeat(14,1fr);gap:4px;align-items:end;height:140px" }, vals.map((v, i) => h("div", { class: "col", style: "gap:2px;align-items:center;justify-content:flex-end;height:100%" }, h("span", { class: "small", style: "font-size:10px" }, v || ""), h("div", { style: `width:100%;height:${Math.max(2, v / max * 110)}px;border-radius:4px;background:${i === 13 ? "var(--accent)" : "var(--accent-soft)"}` }), h("span", { class: "small muted", style: "font-size:10px" }, days[i].slice(8)))));
  app.append(h("div", { class: "view" },
    h("div", { class: "card col" }, h("div", { class: "eyebrow" }, "目前程度"), h("div", { class: "row", style: "align-items:flex-end" }, h("div", { class: "result-big" }, meta.lv), h("div", null, h("div", { style: "font-weight:700" }, LV[meta.lv] || ""), h("div", { class: "muted small" }, `階段 ${meta.id} / ${INDEX.stages.length}`))), h("div", { class: "bar" }, h("i", { style: `width:${(S.stage - 1) / INDEX.stages.length * 100}%` }))),
    h("div", { class: "card col" }, h("h3", null, "各項能力"), ...[["vocab", "單字"], ["grammar", "文法"], ["phrase", "片語"], ["listen", "聽力"], ["speak", "口說"]].map(([k, t]) => { const p = pct(k); return h("div", { style: "display:grid;grid-template-columns:48px 1fr 44px;gap:8px;align-items:center" }, h("span", null, t), h("div", { class: "bar" }, h("i", { style: `width:${p || 0}%` })), h("span", { class: "num", style: "text-align:right" }, p == null ? "—" : p + "%")); })),
    h("div", { class: "card col" }, h("h3", null, "最近 14 天（分鐘）"), chart, h("div", { class: "small muted" }, `連續 ${streak()} 天・累計 ${Math.round(Object.values(S.mins).reduce((a, b) => a + b, 0))} 分鐘`))));
}
function meView(app) {
  const rate = h("select", { style: "padding:10px;border-radius:12px;border:1px solid var(--line);background:var(--surface)" }, [[.8, "慢速"], [1, "正常"], [1.15, "快速"]].map(([v, t]) => h("option", { value: v, selected: S.settings.rate == v || null }, t)));
  rate.onchange = () => { S.settings.rate = +rate.value; save(); toast("已更新"); };
  const resetBox = h("div");
  const jump = h("select", { style: "padding:10px;border-radius:12px;border:1px solid var(--line);background:var(--surface);max-width:100%" }, INDEX.stages.filter(s => s.file).map(s => h("option", { value: s.id, selected: s.id === S.stage || null }, `階段 ${s.id}：${s.t}`)));
  app.append(h("div", { class: "view" }, h("h2", null, "我的"),
    h("div", { class: "card col" }, h("h3", null, "📱 加到手機主畫面"), h("div", null, h("strong", null, "iPhone："), "用 Safari 開啟這個網址 → 點下方「分享」按鈕 → 選「加入主畫面」。"), h("div", null, h("strong", null, "Android："), "用 Chrome 開啟 → 點右上角「⋮」→「加到主畫面」或「安裝應用程式」。"), h("div", { class: "small muted" }, "之後從主畫面的圖示打開，就會像一般 APP 全螢幕使用。進度存在這支手機的瀏覽器裡。")),
    h("div", { class: "card col" }, h("h3", null, "設定"), h("label", { class: "row" }, h("span", null, "示範朗讀語速"), rate), h("div", { class: "small muted" }, "語音辨識：" + (SR ? "可使用 ✓" : "這個瀏覽器不支援"))),
    h("div", { class: "card col" }, h("h3", null, "跳到其他階段"), h("div", { class: "small muted" }, "覺得太簡單可以直接跳到後面的階段（會解鎖到你選的階段）。"), h("div", { class: "row" }, jump, h("button", { class: "btn primary", onclick: () => { S.stage = Math.max(S.stage, +jump.value); save(); location.hash = "stage-" + jump.value; } }, "前往"))),
    h("div", { class: "card col" }, h("h3", null, "重設"), h("button", { class: "btn", style: "align-self:flex-start", onclick: () => resetBox.replaceChildren(h("div", { class: "row notice" }, "確定清除所有進度？無法復原。", h("button", { class: "btn rec", onclick: () => { S = DEF(); save(); location.hash = "home"; } }, "確定清除"), h("button", { class: "btn", onclick: () => resetBox.replaceChildren() }, "取消"))) }, "清除所有進度"), resetBox)));
}

/* ========== clip library ========== */
const ACC = { US: "🇺🇸 美式", UK: "🇬🇧 英式", AU: "🇦🇺 澳洲", NZ: "🇳🇿 紐西蘭", CA: "🇨🇦 加拿大", IE: "🇮🇪 愛爾蘭", SC: "🏴 蘇格蘭", IN: "🇮🇳 印度", MIX: "🌏 多種口音" };
const CAT = { movie: "🎬 電影片段", tv: "📺 影集", talk: "🎤 訪談/演講", street: "🗣 真人街訪", accent: "👄 口音/發音課", lesson: "📘 英文小課", vlog: "📷 生活 Vlog" };
const LVL = { A1: "入門・初級", A2: "基礎", B1: "中級", B2: "中高級", C1: "高級" };
let LIB = null;
async function libView(app) {
  if (!LIB) { try { LIB = await (await fetch("data/library.json", { cache: "no-cache" })).json(); } catch (e) { app.append(h("div", { class: "card" }, "影片庫載入失敗，請檢查網路。")); return; } }
  S.lib = S.lib || {}; const f = S.libF || (S.libF = { acc: "", cat: "", lv: "" });
  const view = h("div", { class: "view" }), top = h("div"), listBox = h("div", { class: "cliplist" }), more = h("div");
  const seen = () => Object.keys(S.lib).length;
  const head = h("div", { class: "card col" }, h("h2", null, "影片庫"), h("div", { class: "small muted" }), h("div", { class: "small muted" }, "全部是 YouTube 上官方或創作者本人公開的影片，直接在 APP 裡播放。選口音可以專門模仿美式、英式、澳洲等不同說法。"));
  const chipRow = (key, map, label) => h("div", { class: "col", style: "gap:4px" }, h("div", { class: "eyebrow" }, label), h("div", { class: "steps" }, h("button", { class: f[key] ? "" : "on", type: "button", onclick: () => { f[key] = ""; save(); paint(); } }, "全部"), ...Object.entries(map).filter(([k]) => LIB.some(c => c[key] === k)).map(([k, v]) => h("button", { class: f[key] === k ? "on" : "", type: "button", onclick: () => { f[key] = k; save(); paint(); } }, v))));
  const filters = h("div", { class: "col" });
  let shown = 20;
  function play(c) {
    S.lib[c.yt] = 1; save(); head.children[1].textContent = `共 ${LIB.length} 支影片・已看 ${seen()} 支`;
    const cp = clipPlayer([c], () => { }); leave.push(cp.stop);
    top.replaceChildren(h("div", { class: "card col" }, cp, c.stage ? h("a", { class: "small", href: "#stage-" + c.stage }, `這支影片出自階段 ${c.stage}`) : null)); window.scrollTo(0, 0);
  }
  function paint() {
    head.children[1].textContent = `共 ${LIB.length} 支影片・已看 ${seen()} 支`;
    filters.replaceChildren(chipRow("acc", ACC, "口音"), chipRow("cat", CAT, "類型"), chipRow("lv", LVL, "難度"));
    const items = LIB.filter(c => (!f.acc || c.acc === f.acc) && (!f.cat || c.cat === f.cat) && (!f.lv || c.lv === f.lv));
    listBox.replaceChildren(h("div", { class: "small muted" }, `符合條件：${items.length} 支`), ...items.slice(0, shown).map(c => h("button", { class: "clipitem", type: "button", onclick: () => play(c) },
      h("img", { src: `https://i.ytimg.com/vi/${c.yt}/mqdefault.jpg`, alt: "", loading: "lazy" }),
      h("div", { style: "min-width:0" }, h("div", { class: "t" }, c.title), h("div", { class: "c" }, [ACC[c.acc], CAT[c.cat], LVL[c.lv]].filter(Boolean).join("・")), h("div", { class: "c" }, c.ch)),
      h("span", null, S.lib[c.yt] ? "✅" : "▶"))));
    more.replaceChildren(items.length > shown ? h("button", { class: "btn", style: "width:100%", type: "button", onclick: () => { shown += 20; paint(); } }, `再顯示 20 支（還有 ${items.length - shown} 支）`) : null);
  }
  view.append(head, top, h("div", { class: "card col" }, filters), listBox, more); app.append(view); paint();
}

/* ========== boot ========== */
(async () => {
  Speech.init();
  try { await loadIndex(); } catch (e) { $("#app").replaceChildren(h("div", { class: "card" }, "課程資料載入失敗，請檢查網路後重新整理。")); return; }
  route();
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => { });
})();
