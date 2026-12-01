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
const DEF = () => ({ v: 3, stage: 1, done: {}, words: {}, mins: {}, prog: {}, log: {}, vt: [], vhist: {}, skill: { vocab: [0, 0], grammar: [0, 0], phrase: [0, 0], listen: [0, 0], speak: [0, 0] }, settings: { rate: 1 }, updated: 0 });
let S = DEF();
try { const raw = localStorage.getItem(KEY); if (raw) { S = Object.assign(DEF(), JSON.parse(raw)); S.skill = Object.assign(DEF().skill, S.skill); S.settings = Object.assign(DEF().settings, S.settings); for (const k in S.prog) S.prog[k] = S.prog[k].filter(x => x !== "pho"); } } catch (e) { }
function save() { S.updated = Date.now(); S.vhist[today()] = vocabStats().known; try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } }
/* daily log: q=[right,total] quiz answers, sp=speaking attempts, nw=new words, st=finished lessons */
function dayLog(d = today()) { return S.log[d] || (S.log[d] = { q: [0, 0], sp: 0, nw: 0, st: [] }); }
/* vocabulary: b = memory box (0-6), e = times wrong, n = times tested */
function vocabStats() { const all = Object.values(S.words); const known = all.filter(v => v.b >= 3).length; return { all: all.length, known, learning: all.length - known, weak: all.filter(v => (v.e || 0) >= 2 && v.b < 3).length }; }
function addWord(key, w, z, x, src) { if (S.words[key]) return false; S.words[key] = { b: 0, due: addDays(today(), 1), w, z, x: x || "", e: 0, n: 0, src: src || "", add: today() }; dayLog().nw++; return true; }
function wordHit(key, ok) { const v = S.words[key]; if (!v) return; v.n = (v.n || 0) + 1; if (!ok) { v.e = (v.e || 0) + 1; v.b = 0; v.due = today(); v.bad = today(); } }
const weakWords = () => Object.entries(S.words).filter(([, v]) => (v.e || 0) >= 2 && v.b < 3).sort((a, b) => b[1].e - a[1].e).map(([k]) => k);
const VTARGET = { "Pre-A1": 300, A1: 600, "A1+": 900, A2: 1300, "A2+": 1800, B1: 2500, "B1+": 3200, B2: 4000, "B2+": 5000, C1: 7000 };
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
  recSpeak(r.score); dayLog().sp++; save();
  return h("div", { class: "scorebox col", style: "gap:4px" }, h("div", { class: "row" }, h("span", { class: "pill " + lab[0] }, r.score + " 分"), h("span", { class: "small muted" }, lab[1])),
    h("div", null, r.T.map((w, k) => [h("span", { class: r.hit[k] ? "w-ok" : "w-miss" }, w), " "])));
}

/* ========== data ========== */
const APP_VER = 8;
let INDEX = null; const BATCH = {};
async function loadIndex() { INDEX = await (await fetch("data/index.json?t=" + Date.now(), { cache: "no-store" })).json(); }
async function stageData(id) {
  const meta = INDEX.stages.find(s => s.id === id); if (!meta || !meta.file) return null;
  if (!BATCH[meta.file]) BATCH[meta.file] = await (await fetch("data/" + meta.file + "?a=" + (INDEX.app || 0), { cache: "no-cache" })).json();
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
function clipPlayer(clips, onWatched, need = 3) {
  const holder = h("div", { id: "yt-" + Math.random().toString(36).slice(2) });
  const frame = h("div", { class: "video" }, holder);
  const info = h("div", { class: "col", style: "gap:6px" });
  const list = h("div", { class: "cliplist", hidden: clips.length < 2 || null });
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
      events: { onStateChange: e => { if (e.data === 0 || e.data === 1) { if (e.data === 0) { watched.add(cur); paintList(); if (watched.size >= Math.min(need, clips.length)) onWatched(); } studying = true; } } }
    });
  }).catch(() => frame.replaceChildren(h("div", { class: "notice" }, "影片載入失敗，請確認網路連線。")));
  paintList(); paintInfo();
  const root = h("div", { class: "col" }, frame, rates, info, list);
  root.stop = () => { try { player && player.pauseVideo(); } catch (e) { } };
  return root;
}

/* ========== router ========== */
const TABS = [["home", "🏠", "今日"], ["map", "🗺", "課程"], ["words", "📚", "單字"], ["lib", "🎬", "影片庫"], ["report", "📈", "紀錄"], ["me", "⚙️", "我的"]];
let leave = [];
function route() {
  leave.forEach(f => { try { f(); } catch (e) { } }); leave = []; Speech.stop(); studying = false;
  const v = (location.hash || "#home").slice(1), app = $("#app"); app.replaceChildren();
  const m = v.match(/^stage-(\d+)$/);
  const tabOf = m ? "map" : ({ review: "words", weak: "words", vtest: "words", wordlist: "words", placement: "home" }[v] || v);
  $("#nav").replaceChildren(...TABS.map(([k, ic, t]) => h("a", { href: "#" + k, "aria-current": tabOf === k ? "page" : null }, h("span", { class: "ic" }, ic), t)));
  if (m) return lessonView(app, +m[1]);
  ({ home: homeView, map: mapView, words: wordsView, review: reviewView, weak: weakView, vtest: vtestView, wordlist: wordListView, lib: libView, report: reportView, me: meView, placement: placementView }[v] || homeView)(app);
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", route);

/* ========== coach: what needs attention ========== */
function coach() {
  const out = [], t = today(), due = dueWords().length, weak = weakWords(), mins = Math.floor(S.mins[t] || 0);
  const open = Object.keys(S.prog).map(Number).filter(id => S.prog[id].length && (!S.done[id] || S.prog[id].length < (S.done[id].of || 0))).sort((a, b) => a - b);
  if (due) out.push(["warn", `有 ${due} 個單字到了複習時間，不複習就會開始忘記。先花 ${Math.max(3, Math.ceil(due / 4))} 分鐘複習。`, "#review", "去複習"]);
  if (weak.length) out.push(["warn", `你有 ${weak.length} 個常錯的單字：${weak.slice(0, 4).map(k => S.words[k].w).join("、")}${weak.length > 4 ? "…" : ""}。這些需要再多花一點時間。`, "#weak", "加強練習"]);
  open.slice(0, 2).forEach(id => { const st = INDEX.stages[id - 1]; out.push(["warn", S.done[id] ? `第 ${id} 課「${st.t}」有跳過的步驟還沒補（完成 ${S.prog[id].length}/${S.done[id].of} 步）。` : `第 ${id} 課「${st.t}」還沒上完（已完成 ${S.prog[id].length} 步）。`, "#stage-" + id, "去補完"]); });
  const hasHistory = Object.keys(S.mins).some(d => d < t && S.mins[d] >= 5);
  if (hasHistory && !(S.mins[addDays(t, -1)] >= 5)) out.push(["warn", "昨天沒有學習。今天把進度補回來，連續天數才不會中斷。", null]);
  const skills = [["vocab", "單字"], ["listen", "聽力"], ["grammar", "文法"], ["phrase", "片語"]].map(([k, n]) => [n, pct(k), S.skill[k][1]]).filter(x => x[2] >= 10 && x[1] < 70).sort((a, b) => a[1] - b[1]);
  if (skills.length) out.push(["info", `${skills[0][0]}正確率只有 ${skills[0][1]}%，是目前最弱的一項。做題目時放慢，答錯的題目看完說明再往下。`, null]);
  const sp = S.skill.speak; if (sp[1] >= 8 && sp[0] / sp[1] < 65) out.push(["info", `跟讀平均 ${Math.round(sp[0] / sp[1])} 分。先按 🐢 慢速聽，再一句一句跟著說。`, null]);
  const lastVt = S.vt[S.vt.length - 1];
  if (Object.keys(S.done).length >= 3 && (!lastVt || lastVt.d <= addDays(t, -30))) out.push(["info", lastVt ? "距離上次單字量測驗已經一個月，再測一次看看進步多少。" : "做一次單字量測驗（約 8 分鐘），了解你大約認識多少英文單字。", "#vtest", "去測驗"]);
  if (mins > 0 && mins < 60) out.push(["info", `今天已學 ${mins} 分鐘，離 1 小時還差 ${60 - mins} 分鐘。`, null]);
  return out;
}
function coachCard(items) {
  if (!items.length) return h("div", { class: "card col" }, h("div", { class: "eyebrow" }, "教練提醒"), h("div", null, "目前沒有落後的地方，照今天的課程走就好 👍"));
  return h("div", { class: "card col" }, h("div", { class: "eyebrow" }, "教練提醒・先處理這些"), ...items.map(([k, t, href, label]) => h("div", { class: "coach " + k }, h("div", null, t), href ? h("a", { class: "btn", href }, label) : null)));
}

/* ========== home ========== */
const THEME_IC = { 社交: "👋", 日常: "☀️", 家庭: "🏠", 學校: "🏫", 美食: "🍜", 健康: "🩺", 居家: "🛋", 旅遊: "✈️", 運動: "⚽", 購物: "🛍", 職場: "💼", 娛樂: "🎬", 科技: "📱", 文化: "🌏", 時事: "📰", 檢核: "📝" };
const themePill = t => t ? h("span", { class: "pill" }, (THEME_IC[t] || "") + " " + t) : null;
function homeView(app) {
  const meta = INDEX.stages.find(s => s.id === S.stage) || INDEX.stages[INDEX.stages.length - 1];
  const ready = !!meta.file, mins = Math.floor(S.mins[today()] || 0), vs = vocabStats(), target = VTARGET[meta.lv] || 1000;
  const est = S.vt.length ? S.vt[S.vt.length - 1].est : null, steps = (S.prog[meta.id] || []).length;
  app.append(h("div", { class: "view" },
    h("div", { class: "card col" },
      h("div", { class: "row" }, h("span", { class: "pill lv" }, meta.lv + " " + (LV[meta.lv] || "")), themePill(meta.theme), h("span", { class: "pill" }, `第 ${meta.id} 課 / ${INDEX.stages.length}`)),
      h("h1", { style: "font-size:26px" }, meta.t), h("div", { class: "muted" }, meta.te),
      meta.v ? h("img", { src: `https://i.ytimg.com/vi/${meta.v}/mqdefault.jpg`, alt: "", style: "width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:12px;background:var(--surface-2)" }) : null,
      ready ? h("a", { class: "btn primary big", href: "#stage-" + meta.id }, isDone(meta.id) ? "再練一次" : steps ? `繼續今天的課（已完成 ${steps} 步）` : "開始今天的課（約 60 分鐘）")
        : h("div", { class: "col" }, h("div", { class: "notice" }, `第 ${meta.id} 課還在製作中。目前已開放 1–${released()} 課，都已為你解鎖，先挑需要的情境練習。`), h("a", { class: "btn primary big", href: "#map" }, "看已開放的課")),
      h("div", { class: "rings" },
        h("div", { class: "col", style: "align-items:center;gap:4px" }, ring(mins / 60, mins, "/ 60 分"), h("span", { class: "small muted" }, "今日時間")),
        h("div", { class: "col", style: "align-items:center;gap:4px" }, ring(steps / STEPS.length, steps, "/ " + STEPS.length + " 步", "var(--sun)"), h("span", { class: "small muted" }, "今天這課")),
        h("div", { class: "col", style: "align-items:center;gap:4px" }, ring(vs.known / target, vs.known, "熟記字", "var(--good)"), h("span", { class: "small muted" }, "單字目標 " + target)))),
    !S.placed && !Object.keys(S.done).length ? h("a", { class: "card col placecard", href: "#placement", style: "text-decoration:none;color:inherit" }, h("div", { class: "row", style: "flex-wrap:nowrap" }, h("div", { style: "font-size:34px" }, "🧭"), h("div", null, h("div", { style: "font-weight:700;font-size:18px" }, "先做程度測驗"), h("div", { class: "small muted" }, "5–8 分鐘，依你的程度直接跳到合適的課，不用從最簡單的開始。"))), h("span", { class: "btn primary" }, "開始測驗")) : null,
    coachCard(coach()),
    h("a", { class: "card col", href: "#words", style: "text-decoration:none;color:inherit" },
      h("div", { class: "eyebrow" }, "我的單字量"),
      h("div", { class: "row", style: "align-items:flex-end;gap:14px" }, h("div", { class: "result-big" }, vs.known), h("div", { class: "muted small" }, `個已熟記・${vs.learning} 個學習中`, h("br"), est ? `單字量測驗估計：約 ${est.toLocaleString()} 字` : "還沒做單字量測驗")),
      h("div", null, h("div", { class: "row small muted", style: "justify-content:space-between" }, h("span", null, `${meta.lv} 階段目標`), h("span", null, `${vs.known} / ${target}`)), h("div", { class: "bar" }, h("i", { style: `width:${clamp(vs.known / target * 100, 0, 100)}%;background:var(--good)` })))),
    h("div", { class: "stats" }, stat(streak(), "連續天數"), stat(Object.keys(S.done).length, "完成課數"), stat(dueWords().length, "待複習"), stat(vs.weak, "常錯字"))));
}
const stat = (v, t) => h("div", { class: "stat" }, h("span", { class: "num" }, v), h("span", { class: "small muted" }, t));
const isDone = id => !!S.done[id];

/* ========== map ========== */
function mapView(app) {
  const view = h("div", { class: "view" }, h("h2", null, `${INDEX.stages.length} 課學習地圖`), h("div", { class: "small muted" }, `每天一課，每課一部主影片。已開放 1–${released()} 課，其餘製作中。完成一課就會解鎖下一課。`));
  INDEX.levels.forEach(L => {
    const ss = INDEX.stages.filter(s => s.id >= L.from && s.id <= L.to), doneN = ss.filter(s => isDone(s.id)).length;
    const d = h("details", { class: "level", open: (S.stage >= L.from && S.stage <= L.to) || null },
      h("summary", null, h("span", null, `${L.lv}・${L.name}（${L.from}–${L.to}）`), h("span", { class: "muted small" }, `${doneN}/${ss.length}`)),
      h("div", { class: "stagelist" }, ss.map(s => {
        const lock = s.id > S.stage || !s.file, part = !isDone(s.id) && (S.prog[s.id] || []).length;
        return h(lock ? "div" : "a", { class: "stg" + (lock ? " lock" : "") + (s.id === S.stage ? " cur" : "") + (isDone(s.id) ? " done" : ""), href: lock ? null : "#stage-" + s.id },
          h("span", { class: "n" }, s.id), h("div", { style: "min-width:0" }, h("div", { style: "font-weight:600" }, s.t), h("div", { class: "small muted" }, (s.theme ? (THEME_IC[s.theme] || "") + " " + s.theme + "・" : "") + s.te)),
          h("span", { class: "small" }, isDone(s.id) ? "✅" : !s.file ? "製作中" : lock ? "🔒" : part ? "◐" : "▶"));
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
    if (ok) { FX.good(); anim(e.currentTarget, "pop"); } else { FX.bad(); anim(e.currentTarget, "shake"); }
    rec(q.skill, ok); if (q.wkey) wordHit(q.wkey, ok); const L = dayLog(); L.q[1]++; if (ok) L.q[0]++; save(); onAnswer(ok);
  } }, v)));
  if (q.audio) setTimeout(() => Speech.say(q.audio), 200);
  return h("div", { class: "q" }, h("div", { class: "row", style: "flex-wrap:nowrap" }, q.audio ? sayBtn(q.audio) : null, h("div", { class: "stem" }, q.stem)), opts, exp);
}
function quizRun(qs, onDone) {
  let i = 0, c = 0, combo = 0; const root = h("div", { class: "col" });
  const show = () => {
    const next = h("button", { class: "btn primary", disabled: true, onclick: () => { i++; i < qs.length ? show() : end(); } }, i === qs.length - 1 ? "看結果" : "下一題");
    const cb = h("span", { class: "combo" }, combo >= 2 ? `🔥 連對 ${combo}` : "");
    root.replaceChildren(h("div", { class: "row small muted", style: "justify-content:space-between" }, h("span", null, `第 ${i + 1} / ${qs.length} 題`), cb, h("span", null, `答對 ${c}`)), h("div", { class: "bar" }, h("i", { style: `width:${i / qs.length * 100}%` })),
      quizCard(qs[i], ok => { if (ok) { c++; combo++; } else combo = 0; cb.textContent = combo >= 2 ? `🔥 連對 ${combo}` : ""; if (combo >= 2) anim(cb, "pop"); next.disabled = false; }), h("div", { class: "navbar" }, h("span"), next));
  };
  const end = () => { const p = Math.round(100 * c / qs.length); root.replaceChildren(h("div", { class: "card col pop", style: "align-items:center;text-align:center" }, ring(c / qs.length, p, "分", p >= 80 ? "var(--good)" : p >= 60 ? "var(--sun)" : "var(--bad)", 120), h("div", { class: "muted" }, `答對 ${c} / ${qs.length}`), h("div", { style: "font-weight:700" }, p >= 90 ? "太強了！" : p >= 80 ? "很棒！" : p >= 60 ? "不錯，答錯的再看一次說明" : "多練幾次就會進步"))); if (p >= 80) { FX.win(); confetti(); } onDone(c, qs.length); };
  show(); return root;
}
const wq = (s, w, pool, wkey) => ({ wkey, skill: "vocab", stem: `「${w[0]}」是什麼意思？`, audio: w[0], ans: w[2], opts: shuffle([w[2], ...pick(pool.filter(x => x[2] !== w[2]), 3).map(x => x[2])]) });
const wqr = (s, w, pool, wkey) => ({ wkey, skill: "vocab", stem: `「${w[2]}」的英文是？`, ans: w[0], opts: shuffle([w[0], ...pick(pool.filter(x => x[0] !== w[0]), 3).map(x => x[0])]) });
const wql = (s, w, pool, wkey) => ({ wkey, skill: "listen", stem: "聽聽看，是哪個單字？", audio: w[0], ans: w[0], opts: shuffle([w[0], ...pick(pool.filter(x => x[0] !== w[0]), 3).map(x => x[0])]) });
const gq = q => ({ skill: "grammar", stem: q[0], ans: q[1], opts: shuffle([q[1], q[2], q[3]]), explain: q[4] });
const pq = (p, pool) => ({ skill: "phrase", stem: `想說「${p[1]}」，英文怎麼說？`, ans: p[0], opts: shuffle([p[0], ...pick(pool.filter(x => x[0] !== p[0]), 3).map(x => x[0])]) });

/* ========== lesson ========== */
const STEPS = [["words", "單字預習"], ["video", "看影片"], ["phrases", "片語"], ["grammar", "句型"], ["drill", "句型快練"], ["shadow", "跟讀"], ["talk", "情境對話"], ["speak", "口說任務"], ["srs", "複習舊單字"]];
async function lessonView(app, id) {
  const meta = INDEX.stages.find(s => s.id === id);
  if (!meta || !meta.file || id > S.stage) { app.append(h("div", { class: "card col" }, h("h2", null, "這一課還不能上"), h("div", { class: "muted" }, !meta || !meta.file ? "還在製作中。" : "請先完成前面的課。"), h("a", { class: "btn primary", href: "#home" }, "回到今日"))); return; }
  app.append(h("div", { class: "card" }, "載入中…"));
  const s = await stageData(id); app.replaceChildren(); studying = true;
  const plan = STEPS.filter(([k]) => (k !== "drill" || s.dr) && (k !== "talk" || s.rp)); if (s.test) plan.push(["test", "檢核測驗"]);
  const saved = new Set(S.prog[id] || []);
  const ok = new Set(plan.map(([k], i) => saved.has(k) ? i : -1).filter(i => i >= 0)), stepsBar = h("div", { class: "steps", role: "tablist" }), body = h("div", { class: "col" });
  let cur = 0, stopper = null;
  leave.push(() => stopper && stopper());
  const tips = s.tips || [];
  app.append(h("div", { class: "view" },
    h("div", { class: "card col", style: "gap:6px" }, h("div", { class: "row" }, h("span", { class: "pill lv" }, s.lv), themePill(s.theme), h("span", { class: "pill" }, "第 " + s.id + " 課")), h("h2", null, s.t), h("div", { class: "muted small" }, s.te + "・" + s.goal),
      tips.length ? h("div", { class: "notice col", style: "gap:2px" }, h("strong", null, "今天要注意"), ...tips.map(t => h("div", null, "・" + t))) : null),
    stepsBar, body));
  const paint = () => stepsBar.replaceChildren(...plan.map(([k, t], i) => h("button", { type: "button", class: (i === cur ? "on " : "") + (ok.has(i) ? "ok" : ""), onclick: () => go(i) }, (ok.has(i) ? "✓ " : `${i + 1}. `) + t)));
  const mark = i => {
    if (!ok.has(i)) { ok.add(i); S.prog[id] = [...new Set([...(S.prog[id] || []), plan[i][0]])]; save(); }
    paint(); if (i === cur) { const n = body.querySelector("[data-next]"); if (n) n.disabled = false; }
  };
  const go = i => {
    stopper && stopper(); stopper = null; Speech.stop(); cur = i; paint();
    const last = i === plan.length - 1, inner = h("div", { class: "col" });
    const next = h("button", { class: "btn primary", "data-next": "", disabled: !ok.has(i) || null, onclick: () => last ? finish() : go(i + 1) }, last ? "完成這一課 ✓" : "下一步 →");
    body.replaceChildren(h("h3", null, plan[i][1]), inner, h("div", { class: "navbar" }, i > 0 ? h("button", { class: "btn", onclick: () => go(i - 1) }, "← 上一步") : h("span"), h("div", { class: "row" }, !last ? h("button", { class: "btn", onclick: () => go(i + 1) }, "先跳過") : null, next)));
    STEP[plan[i][0]](inner, s, () => mark(i), fn => stopper = fn);
    stepsBar.children[i] && stepsBar.children[i].scrollIntoView({ inline: "center", block: "nearest" });
    window.scrollTo(0, 0);
  };
  const finish = () => {
    if (s.test && !S.done[id] && !(S.testScore && S.testScore[id] >= 70)) { toast("檢核測驗需要 70 分以上才能過關"); return; }
    const missing = plan.filter((p, i) => !ok.has(i)).map(p => p[1]);
    S.done[id] = { date: today(), steps: ok.size, of: plan.length };
    const L = dayLog(); if (!L.st.includes(id)) L.st.push(id);
    if (S.stage === id) S.stage = id + 1; save();
    const stars = ok.size >= plan.length ? 3 : ok.size >= plan.length - 2 ? 2 : 1; confetti(); FX.win();
    body.replaceChildren(h("div", { class: "card col pop", style: "align-items:flex-start" }, h("div", { class: "stars" }, "★".repeat(stars) + "☆".repeat(3 - stars)), h("h2", null, `第 ${id} 課完成！`),
      h("div", { class: "muted" }, `今天學了 ${Math.floor(S.mins[today()] || 0)} 分鐘，新增 ${L.nw} 個單字。`),
      missing.length ? h("div", { class: "notice" }, `你跳過了：${missing.join("、")}。有空回來補，教練提醒會一直記著。`) : null,
      h("div", { class: "row" }, h("a", { class: "btn primary", href: "#home" }, "回首頁"), h("a", { class: "btn", href: "#review" }, "去複習單字"))));
    if (missing.length) S.prog[id] = S.prog[id] || [];
    paint();
  };
  const first = plan.findIndex((p, i) => !ok.has(i));
  paint(); go(first < 0 ? 0 : first);
}
const STEP = {
  video(b, s, ok, reg) {
    if (!s.clips || !s.clips.length) { b.append(h("div", { class: "card col" }, h("div", { style: "font-weight:700" }, "這一課的真人影片正在更換中"), h("div", { class: "muted" }, "動畫影片已經全部拿掉。新的電影、影集片段確認過畫面後會自動出現在這裡，不需要你另外更新。先繼續後面的步驟就可以。"))); ok(); return; }
    const main = s.clips[s.main || 0], more = s.clips.filter((c, i) => i !== (s.main || 0));
    const done = new Set(S.vtask && S.vtask[s.id] || []), need = ["w1", "w2"];
    const check = () => { S.vtask = S.vtask || {}; S.vtask[s.id] = [...done]; save(); paintTasks(); if (need.every(k => done.has(k))) ok(); };
    const cp = clipPlayer([main], () => { done.add("w1"); check(); }, 1); reg(cp.stop);
    const tasks = h("div", { class: "col", style: "gap:8px" });
    const mine = Object.values(S.words).filter(v => v.src === "video:" + s.id);
    const en = h("input", { type: "text", placeholder: "英文單字，例如 delicious" }), zh = h("input", { type: "text", placeholder: "中文意思（不確定可以先空著）" });
    const added = h("div", { class: "small muted" });
    const paintAdded = () => { const m = Object.values(S.words).filter(v => v.src === "video:" + s.id); added.textContent = m.length ? "已加入：" + m.map(v => v.w).join("、") : ""; if (m.length >= 3) { done.add("w3"); } };
    const addBtn = h("button", { class: "btn", type: "button", onclick: () => {
      const w = en.value.trim().toLowerCase(); if (!/^[a-z][a-z' -]{0,40}$/.test(w)) { toast("請輸入英文單字"); return; }
      if (addWord("mine:" + w, w, zh.value.trim() || "（自己記下的字，複習時想想意思）", "", "video:" + s.id)) { toast("已加入單字本"); en.value = ""; zh.value = ""; } else toast("這個字已經在單字本裡");
      paintAdded(); check();
    } }, "加入單字本");
    const task = (k, t, btn) => h("div", { class: "row", style: "flex-wrap:nowrap;align-items:flex-start" }, h("span", { style: "font-size:20px" }, done.has(k) ? "✅" : "⬜"), h("div", { class: "col", style: "gap:6px;flex:1" }, h("div", null, t), btn || null));
    function paintTasks() {
      tasks.replaceChildren(
        task("w1", "第一次：開著英文字幕看完，先抓大意。", done.has("w1") ? null : h("button", { class: "btn", style: "align-self:flex-start", onclick: () => { done.add("w1"); check(); } }, "我看完了")),
        task("w2", "第二次：按「慢速 0.75x」再看，聽到認得的句子就暫停，跟著說一遍。", done.has("w2") ? null : h("button", { class: "btn", style: "align-self:flex-start", onclick: () => { done.add("w2"); check(); } }, "完成")),
        task("w3", "記下 3 個影片裡聽到、但還不熟的單字（會排進你的複習）。", h("div", { class: "col", style: "gap:6px" }, en, zh, h("div", { class: "row" }, addBtn), added)));
      paintAdded();
    }
    paintTasks();
    b.append(h("div", { class: "card col" }, cp), h("div", { class: "card col" }, h("div", { class: "eyebrow" }, "看影片的三個任務"), tasks));
    if (more.length) {
      const holder = h("div");
      b.append(h("details", { class: "level" }, h("summary", null, h("span", null, `🎬 延伸影片（選看，${more.length} 部）`), h("span", { class: "small muted" }, "有時間再看")), h("div", { style: "padding:0 12px 12px" }, holder)));
      holder.append((() => { const p = clipPlayer(more, () => { }, 99); reg(() => { cp.stop(); p.stop(); }); return p; })());
    }
  },
  words(b, s, ok) {
    let i = 0; const ws = s.w, area = h("div", { class: "col" }); b.append(h("div", { class: "small muted" }, `今天的 ${ws.length} 個單字和影片主題有關。先看、聽、跟讀，最後做小測驗。答錯的字會自動排回來重學。`), area);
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
      ws.forEach(w => addWord(s.id + ":" + w[0], w[0], w[2], w[3], "stage:" + s.id)); save();
      const kq = (f, w) => f(s, w, ws, s.id + ":" + w[0]);
      const n = ws.length, a = Math.ceil(n / 3), c = Math.ceil(2 * n / 3);
      const qs = shuffle([...ws.slice(0, a).map(w => kq(wq, w)), ...ws.slice(a, c).map(w => kq(wqr, w)), ...ws.slice(c).map(w => kq(wql, w))]);
      area.replaceChildren(h("div", { class: "notice" }, "單字已加入你的單字本，會依記憶曲線提醒你複習。"), quizRun(qs, (r, t) => { ok(); if (r < t) area.append(h("div", { class: "notice" }, `答錯的 ${t - r} 個字已標記，今天的「複習」會再出現。`)); }));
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


/* ========== feedback: sound, haptics, motion ========== */
const FX = {
  ctx: null,
  tone(freqs, dur = .12, type = "sine", vol = .08) {
    try {
      this.ctx = this.ctx || new (window.AudioContext || window.webkitAudioContext)(); const c = this.ctx, t0 = c.currentTime;
      freqs.forEach((f, i) => { const o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.value = f; g.gain.setValueAtTime(vol, t0 + i * dur); g.gain.exponentialRampToValueAtTime(.0001, t0 + (i + 1) * dur + .08); o.connect(g).connect(c.destination); o.start(t0 + i * dur); o.stop(t0 + (i + 1) * dur + .1); });
    } catch (e) { }
  },
  good() { if (S.settings.sfx !== false) this.tone([660, 990]); try { navigator.vibrate && navigator.vibrate(12); } catch (e) { } },
  bad() { if (S.settings.sfx !== false) this.tone([220, 180], .1, "triangle", .06); try { navigator.vibrate && navigator.vibrate([25, 40, 25]); } catch (e) { } },
  win() { if (S.settings.sfx !== false) this.tone([523, 659, 784, 1046], .1); }
};
function anim(el, cls) { if (!el) return; el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); }
function confetti() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const layer = h("div", { class: "confetti", "aria-hidden": "true" }), cols = ["var(--accent)", "var(--sun)", "var(--good)", "var(--bad)"];
  for (let i = 0; i < 46; i++) layer.append(h("i", { style: `left:${Math.random() * 100}%;background:${cols[i % 4]};animation-delay:${Math.random() * .35}s;animation-duration:${1.1 + Math.random() * .9}s;transform:rotate(${Math.random() * 360}deg)` }));
  document.body.append(layer); setTimeout(() => layer.remove(), 2400);
}
/* progress ring (SVG) */
function ring(p, big, small, color = "var(--accent)", size = 96) {
  const r = 40, C = 2 * Math.PI * r, v = clamp(p, 0, 1);
  const NS = "http://www.w3.org/2000/svg", svg = document.createElementNS(NS, "svg"); svg.setAttribute("viewBox", "0 0 100 100"); svg.setAttribute("width", size); svg.setAttribute("height", size); svg.setAttribute("aria-hidden", "true");
  const c1 = document.createElementNS(NS, "circle"), c2 = document.createElementNS(NS, "circle");
  [c1, c2].forEach(c => { c.setAttribute("cx", 50); c.setAttribute("cy", 50); c.setAttribute("r", r); c.setAttribute("fill", "none"); c.setAttribute("stroke-width", 10); });
  c1.setAttribute("stroke", "var(--surface-2)"); c2.setAttribute("stroke", color); c2.setAttribute("stroke-linecap", "round"); c2.setAttribute("transform", "rotate(-90 50 50)");
  c2.setAttribute("stroke-dasharray", C); c2.setAttribute("stroke-dashoffset", C); c2.style.transition = "stroke-dashoffset .9s ease";
  requestAnimationFrame(() => requestAnimationFrame(() => c2.setAttribute("stroke-dashoffset", C * (1 - v))));
  svg.append(c1, c2);
  return h("div", { class: "ring", style: `width:${size}px;height:${size}px` }, svg, h("div", { class: "ring-in" }, h("span", { class: "num" }, big), small ? h("span", { class: "small muted" }, small) : null));
}
/* skills radar (SVG) */
function radar(items) {
  const NS = "http://www.w3.org/2000/svg", n = items.length, R = 80, cx = 120, cy = 108;
  const pt = (i, f) => [cx + R * f * Math.sin(2 * Math.PI * i / n), cy - R * f * Math.cos(2 * Math.PI * i / n)];
  const svg = document.createElementNS(NS, "svg"); svg.setAttribute("viewBox", "0 0 240 216"); svg.setAttribute("class", "radar"); svg.setAttribute("role", "img"); svg.setAttribute("aria-label", items.map(([t, v]) => `${t} ${v == null ? "未測" : v + "%"}`).join("、"));
  const el = (tag, at) => { const e = document.createElementNS(NS, tag); for (const k in at) e.setAttribute(k, at[k]); svg.append(e); return e; };
  [.25, .5, .75, 1].forEach(f => el("polygon", { points: items.map((_, i) => pt(i, f).join(",")).join(" "), fill: "none", stroke: "var(--line)", "stroke-width": 1 }));
  items.forEach((_, i) => { const [x, y] = pt(i, 1); el("line", { x1: cx, y1: cy, x2: x, y2: y, stroke: "var(--line)", "stroke-width": 1 }); });
  el("polygon", { points: items.map(([, v], i) => pt(i, Math.max(.04, (v || 0) / 100)).join(",")).join(" "), fill: "var(--accent-soft)", stroke: "var(--accent)", "stroke-width": 2, "fill-opacity": .85 });
  items.forEach(([t, v], i) => { const [x, y] = pt(i, 1.2); const tx = el("text", { x, y: y + 4, "text-anchor": "middle", "font-size": 12, fill: v != null && v < 70 ? "var(--bad)" : "var(--fg)", "font-weight": 700 }); tx.textContent = `${t} ${v == null ? "—" : v}`; });
  return svg;
}

/* ========== speaking: keyword check for role-play ========== */
function kwCheck(heard, kw) {
  const H = norm(heard);
  return kw.split(",").map(g => { const alts = g.split("/"); return { g: alts[0], ok: alts.some(a => { const A = norm(a); return A.length && A.every(x => H.includes(x)); }) }; });
}

/* ========== STEP: sentence drill (tap tiles, then say it) ========== */
STEP.drill = function (b, s, ok) {
  const items = s.dr.flatMap((d, di) => d.s.map(([fill, zh]) => ({ d, di, fill, zh, full: d.f.replace("___", fill), zfull: d.z.replace("___", zh) })));
  let i = 0, passed = 0; const need = Math.min(6, items.length), area = h("div", { class: "col" });
  b.append(h("div", { class: "small muted" }, `一個句型換不同的字，練到脫口而出。先點字塊排好句子，再大聲說出來。完成 ${need} 句即可過關，全部做完更好。`),
    h("div", { class: "card col", style: "gap:6px" }, h("div", { class: "eyebrow" }, "今天的句型"), ...s.dr.map(d => h("div", { class: "row", style: "flex-wrap:nowrap" }, sayBtn(d.f.replace("___", "...")), h("div", null, h("div", { style: "font-weight:700;font-size:18px" }, rich(d.f.replace("___", "[___]"))), h("div", { class: "small muted" }, d.z))))), area);
  const dots = () => h("div", { class: "dots" }, items.map((_, k) => h("i", { class: k < i ? "ok" : k === i ? "on" : "" })));
  const show = () => {
    if (i >= items.length) { area.replaceChildren(h("div", { class: "card col pop", style: "align-items:center;text-align:center" }, h("div", { class: "result-big" }, "💪"), h("div", null, `句型快練完成！說了 ${passed} 句。`))); FX.win(); ok(); return; }
    const it = items[i], words = it.fill.split(" "), picked = [], tiles = h("div", { class: "tiles" }), slot = h("div", { class: "slot" }), tileEl = {};
    const [pre, post] = it.d.f.split("___");
    const sentence = h("div", { class: "build" }, pre ? h("span", null, pre) : null, slot, post ? h("span", null, post) : null);
    const speakBox = h("div", { class: "col", hidden: true }), res = h("div");
    const paintSlot = () => slot.replaceChildren(...(picked.length ? picked.map(k => h("button", { class: "tile in", type: "button", onclick: () => { picked.splice(picked.indexOf(k), 1); tileEl[k].disabled = false; paintSlot(); } }, words[k])) : [h("span", { class: "muted small" }, "點下面的字")]));
    shuffle(words.map((w, k) => k)).forEach(k => tiles.append(tileEl[k] = h("button", { class: "tile", type: "button", "data-k": k, onclick: e => {
      picked.push(k); e.currentTarget.disabled = true; paintSlot();
      if (picked.length === words.length) {
        if (picked.map(x => words[x]).join(" ") === it.fill) { FX.good(); anim(sentence, "pop"); sentence.classList.add("done"); tiles.hidden = true; speakBox.hidden = false; Speech.say(it.full); }
        else { FX.bad(); anim(sentence, "shake"); setTimeout(() => { picked.length = 0; Object.values(tileEl).forEach(t => t.disabled = false); paintSlot(); }, 500); }
      }
    } }, words[k])));
    paintSlot();
    const nextBtn = h("button", { class: "btn primary", onclick: () => { i++; show(); } }, i < items.length - 1 ? "下一句 →" : "完成");
    speakBox.append(h("div", { class: "row", style: "flex-wrap:nowrap" }, sayBtn(it.full), sayBtn(it.full, { rate: .7 }, "🐢"), h("div", { class: "ex", style: "font-weight:600" }, it.full)),
      recorder(t => { const sv = scoreView(it.full, t); res.replaceChildren(sv); const sc = scoreSpeech(it.full, t).score; if (sc >= 60) { passed++; FX.good(); anim(sv, "pop"); if (passed >= need) ok(); } else FX.bad(); }, { label: "大聲說出來" }), res);
    area.replaceChildren(dots(), h("div", { class: "card col" }, h("div", { class: "small muted" }, `${i + 1} / ${items.length}`), h("div", { style: "font-size:19px;font-weight:600" }, it.zfull), sentence, tiles, speakBox), h("div", { class: "navbar" }, h("button", { class: "btn", disabled: i === 0 || null, onclick: () => { i--; show(); } }, "← 上一句"), nextBtn));
    if (!SR) { speakBox.prepend(h("div", { class: "small muted" }, "這個瀏覽器不支援語音辨識，請跟著示範大聲說，然後按下一句。")); }
  };
  show();
};

/* ========== STEP: role-play conversation ========== */
STEP.talk = function (b, s, ok) {
  const rp = s.rp; let i = 0, first = 0; const chat = h("div", { class: "chat" }), panel = h("div", { class: "col" });
  b.append(h("div", { class: "card col", style: "gap:4px" }, h("div", { class: "eyebrow" }, "情境對話"), h("div", { style: "font-weight:700" }, "🎭 對方：" + rp.who), h("div", { class: "muted" }, rp.sc), h("div", { class: "small muted" }, "對方說完後，照著中文提示用英文回答。說到重點字就算過關，不用跟示範一模一樣。")), chat, panel);
  const bubble = (who, text, extra) => { const el = h("div", { class: "bub " + who }, h("div", null, text), extra || null); chat.append(el); requestAnimationFrame(() => el.scrollIntoView({ block: "nearest", behavior: "smooth" })); return el; };
  const turn = () => {
    if (i >= rp.t.length) {
      const stars = first >= rp.t.length - 1 ? 3 : first >= Math.ceil(rp.t.length / 2) ? 2 : 1;
      panel.replaceChildren(h("div", { class: "card col pop", style: "align-items:center;text-align:center" }, h("div", { class: "stars" }, "★".repeat(stars) + "☆".repeat(3 - stars)), h("div", { style: "font-weight:700" }, "對話完成！"), h("div", { class: "muted small" }, `${rp.t.length} 句裡有 ${first} 句一次就說對。`), h("button", { class: "btn", onclick: () => { i = 0; first = 0; chat.replaceChildren(); turn(); } }, "再演一次")));
      FX.win(); if (stars >= 2) confetti(); ok(); return;
    }
    const [line, task, model, kw] = rp.t[i]; let tries = 0;
    bubble("them", line, h("div", { class: "row", style: "gap:6px;margin-top:4px" }, sayBtn(line), sayBtn(line, { rate: .7 }, "🐢")));
    setTimeout(() => Speech.say(line), 250);
    const hint = h("div", { class: "small muted", hidden: true }, "提示：" + model.split(" ").slice(0, 3).join(" ") + " …");
    const modelBox = h("div", { class: "row", hidden: true, style: "flex-wrap:nowrap" }, sayBtn(model), h("div", { class: "ex" }, model));
    const fb = h("div");
    const accept = said => { bubble("me", said); i++; setTimeout(turn, 500); };
    panel.replaceChildren(h("div", { class: "card col" }, h("div", { class: "eyebrow" }, `你的回答 ${i + 1} / ${rp.t.length}`), h("div", { style: "font-size:18px;font-weight:600" }, "👉 " + task),
      recorder(t => {
        tries++; const r = kwCheck(t, kw), miss = r.filter(x => !x.ok);
        if (!miss.length) { if (tries === 1) first++; FX.good(); recSpeak(100); dayLog().sp++; save(); fb.replaceChildren(h("div", { class: "pill good pop" }, "✅ 對方聽懂了！")); accept(t); }
        else { FX.bad(); recSpeak(Math.round(100 * (r.length - miss.length) / r.length)); dayLog().sp++; save(); anim(fb, "shake"); fb.replaceChildren(h("div", { class: "notice" }, `還少了重點：${miss.map(x => x.g).join("、")}。再說一次，或按「看示範」。`)); if (tries >= 2) modelBox.hidden = false; }
      }, { label: "用英文回答" }),
      h("div", { class: "row" }, h("button", { class: "btn", onclick: () => hint.hidden = false }, "💡 提示"), h("button", { class: "btn", onclick: () => { modelBox.hidden = false; } }, "看示範"), h("button", { class: "btn", onclick: () => accept(model) }, "用示範句繼續")),
      hint, modelBox, fb));
    if (!SR) ok();
  };
  turn();
};

/* ========== placement test ========== */
// Each band: 5 questions. Pass (4+/5) => move up. Result = how many bands passed => start lesson.
const PLACE_START = [1, 21, 41, 61, 81, 101, 121, 141];
const PLACE = [
  [["listen", "Nice to meet you.", "最自然的回答是？", "Nice to meet you, too.", "Yes, I am.", "I'm twenty."],
   ["listen", "Can I get a large iced latte?", "這句話的意思是？", "我可以點一杯大杯冰拿鐵嗎？", "拿鐵在哪裡？", "我喜歡冰的拿鐵。"],
   ["choose", "", "想問廁所在哪裡，要說：", "Excuse me, where's the restroom?", "Excuse me, what's the restroom?", "Excuse me, who is the restroom?"],
   ["choose", "", "I ___ from Taiwan.", "am", "is", "are"],
   ["choose", "", "「How much is this?」的意思是？", "這個多少錢？", "這個有多少個？", "這個是什麼？"]],
  [["listen", "I'm afraid there's no hot water in my room.", "這句話的意思是？", "不好意思，我房間沒有熱水。", "我怕房間的熱水太燙。", "我房間的熱水很多。"],
   ["choose", "", "朋友問「Are you free on Friday?」，你可以回答：", "I think so. What's up?", "Yes, it's free.", "No, it isn't cheap."],
   ["choose", "", "I ___ to the night market last weekend.", "went", "go", "going"],
   ["choose", "", "約好七點，但你想晚一點，要說：", "Can we make it eight instead?", "Can we do it eight before?", "Can we eight o'clock later?"],
   ["choose", "", "「receipt」是？", "收據", "食譜", "接待處"]],
  [["listen", "Do you have anything to declare?", "在海關聽到這句，意思是？", "你有東西要申報嗎？", "你有要說明的事嗎？", "你有帶行李嗎？"],
   ["choose", "", "This bag is ___ than that one.", "cheaper", "more cheap", "cheapest"],
   ["choose", "", "朋友說「My flight was delayed for three hours.」，你回：", "Oh no, that must be exhausting.", "Great, have a nice flight!", "Yes, it was three hours ago."],
   ["choose", "", "「refund」是？", "退款", "重新整理", "拒絕"],
   ["listen", "Could you recommend a good place to eat around here?", "這句話的意思是？", "可以推薦附近好吃的地方嗎？", "這附近可以吃東西嗎？", "你記得這附近哪裡有餐廳嗎？"]],
  [["choose", "", "I've ___ been to Japan. I really want to go.", "never", "ever", "already"],
   ["choose", "", "「symptoms」是？", "症狀", "交響樂", "標誌"],
   ["choose", "", "客人說「I'd like to return this. It doesn't fit.」店員應該回：", "Sure. Do you have the receipt?", "Sure. It fits you well.", "Sure. Here's your change."],
   ["listen", "I used to live in the countryside when I was a kid.", "這句話的意思是？", "我小時候住過鄉下。", "我習慣住在鄉下。", "我小時候想住在鄉下。"],
   ["choose", "", "想委婉拒絕別人的好意，要說：", "That's very kind of you, but I'm afraid I can't.", "No, I don't want it.", "It's kind, but no way."]],
  [["choose", "", "If it rains tomorrow, we ___ stay home.", "will", "would", "were"],
   ["choose", "", "「deadline」是？", "截止期限", "死胡同", "底線價格"],
   ["choose", "", "朋友問「How did the interview go?」最自然的回答：", "Better than I expected, actually.", "It went to the office.", "I go there by MRT."],
   ["listen", "I'm not a big fan of spicy food, to be honest.", "這句話的意思是？", "老實說，我不太愛吃辣。", "我是辣食物的大粉絲。", "老實說，這道菜不夠辣。"],
   ["choose", "", "She asked me where I ___.", "lived", "do live", "am living"]],
  [["choose", "", "I wish I ___ more time to travel.", "had", "have", "will have"],
   ["choose", "", "「reluctant」是？", "不情願的", "可靠的", "放鬆的"],
   ["choose", "", "開會時想客氣地表達不同意：", "I see your point, but I'm not sure it'll work.", "You are wrong about this.", "I disagree you."],
   ["listen", "We need to come up with a plan before the deadline.", "這句話的意思是？", "我們要在期限前想出一個計畫。", "我們要在期限前完成計畫。", "我們需要把計畫拿上來。"],
   ["choose", "", "By the time we arrived, the movie ___.", "had already started", "has already started", "already starts"]],
  [["choose", "", "「compromise」是？", "妥協", "承諾", "比較"],
   ["choose", "", "Had I known about the traffic, I ___ have left earlier.", "would", "will", "had"],
   ["listen", "Could you walk me through the numbers?", "這句話的意思是？", "可以帶我把這些數字看一遍嗎？", "可以陪我走過去看號碼嗎？", "可以幫我數一下嗎？"],
   ["choose", "", "「It's not my cup of tea.」意思是？", "這不是我喜歡的類型。", "這不是我的茶。", "我不想喝茶。"],
   ["choose", "", "「nevertheless」最接近？", "儘管如此", "從來沒有", "無論如何都不"]]
];
function placementView(app) {
  let band = 0, qi = 0, right = 0, passed = 0; const root = h("div", { class: "col" }), bar = h("div", { class: "bar" }, h("i", { style: "width:0%" }));
  const total = PLACE.length * 5, answered = () => band * 5 + qi;
  const intro = () => root.replaceChildren(h("div", { class: "card col" }, h("div", { class: "result-big" }, "🧭"), h("h3", null, "先測一下你的程度"),
    h("div", null, "從簡單到難，每一關 5 題，答對 4 題就往下一關。約 5–8 分鐘。"), h("div", { class: "small muted" }, "不會就選「不知道」，不要用猜的，結果才準。"),
    h("button", { class: "btn primary big", onclick: q }, "開始測驗")));
  const q = () => {
    const it = PLACE[band][qi], [type, audio, stem, ans, w1, w2] = it, opts = h("div", { class: "opts" });
    bar.firstChild.style.width = (answered() / total * 100) + "%";
    [...shuffle([ans, w1, w2]), "不知道"].forEach(v => opts.append(h("button", { class: "opt" + (v === "不知道" ? " idk" : ""), type: "button", onclick: e => {
      const good = v === ans; [...opts.children].forEach(x => x.disabled = true); e.currentTarget.classList.add(good ? "right" : "wrong"); good ? FX.good() : FX.bad();
      if (good) right++;
      setTimeout(() => { qi++; if (qi < 5) return q(); if (right >= 4) { passed++; band++; qi = 0; right = 0; if (band < PLACE.length) return levelUp(); } result(); }, 450);
    } }, v)));
    root.replaceChildren(h("div", { class: "row small muted", style: "justify-content:space-between" }, h("span", null, `第 ${band + 1} 關・第 ${qi + 1} / 5 題`), h("span", null, `答對 ${right}`)), bar,
      h("div", { class: "card q" }, type === "listen" ? h("div", { class: "row" }, h("button", { class: "btn", onclick: () => Speech.say(audio) }, "🔊 再聽一次"), h("button", { class: "btn", onclick: () => Speech.say(audio, { rate: .7 }) }, "🐢 慢速")) : null, h("div", { class: "stem" }, stem), opts));
    if (type === "listen") setTimeout(() => Speech.say(audio), 250);
  };
  const levelUp = () => { root.replaceChildren(h("div", { class: "card col pop", style: "align-items:center;text-align:center" }, h("div", { class: "result-big" }, "⬆"), h("div", { style: "font-weight:700" }, `第 ${band} 關通過！`), h("div", { class: "muted" }, "下一關會更難一點。"), h("button", { class: "btn primary", onclick: q }, "繼續"))); FX.win(); };
  const result = () => {
    const start = PLACE_START[passed], meta = INDEX.stages[start - 1], ready = !!meta.file;
    S.placed = { d: today(), passed, start }; save(); confetti(); FX.win();
    root.replaceChildren(h("div", { class: "card col" }, h("div", { class: "eyebrow" }, "測驗結果"),
      h("div", { class: "row", style: "align-items:flex-end" }, h("div", { class: "result-big" }, meta.lv), h("div", null, h("div", { style: "font-weight:700" }, LV[meta.lv] || ""), h("div", { class: "muted small" }, `通過 ${passed} / ${PLACE.length} 關`))),
      h("div", null, `建議從 第 ${start} 課「${meta.t}」開始。`),
      !ready ? h("div", { class: "notice" }, `第 ${start} 課的內容還在製作中，目前已開放第 1–${released()} 課。先把前面的課全部解鎖，你可以挑需要的情境練習，新課完成後會從第 ${start} 課接著上。`) : null,
      h("button", { class: "btn primary big", onclick: () => { S.stage = start; save(); location.hash = ready ? "stage-" + start : "map"; } }, ready ? `從第 ${start} 課開始` : "解鎖並看課程地圖"),
      start > 1 ? h("button", { class: "btn", onclick: () => { S.stage = Math.max(1, S.stage); save(); location.hash = "home"; } }, "不用，我想照原本進度") : null,
      h("div", { class: "small muted" }, "之後可以在「我的」重新測驗，或手動選擇從哪一課開始。")));
  };
  app.append(h("div", { class: "view" }, h("h2", null, "程度測驗"), root)); intro();
}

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
      if (g === 2) { v.b = Math.min(v.b + 1, INT.length - 1); v.due = addDays(today(), INT[v.b]); v.n = (v.n || 0) + 1; q.shift(); rec("vocab", true); }
      else if (g === 1) { v.due = addDays(today(), 1); q.shift(); rec("vocab", true); }
      else { v.b = 0; v.e = (v.e || 0) + 1; v.bad = today(); q.push(q.shift()); rec("vocab", false); }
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
  const v = h("div", { class: "view" }, h("a", { href: "#words", class: "small" }, "← 單字"), h("h2", null, "到期複習"), h("div", { class: "small muted" }, "依記憶曲線（1、2、4、7、15、30、60 天）安排。按「忘了」的字會一直排回來，直到記住。"));
  if (!all.length) v.append(h("div", { class: "card" }, "完成第一課的單字後，單字就會出現在這裡。"));
  else if (due.length) v.append(srsDeck(due.slice(0, 40)));
  else v.append(h("div", { class: "card" }, "今天的複習都完成了！"));
  app.append(v);
}
function weakView(app) {
  const weak = weakWords();
  const v = h("div", { class: "view" }, h("a", { href: "#words", class: "small" }, "← 單字"), h("h2", null, "加強常錯字"), h("div", { class: "small muted" }, "答錯或忘記 2 次以上、還沒熟記的字。每個字都要按到「記得」才算過。"));
  if (!weak.length) v.append(h("div", { class: "card" }, "目前沒有常錯的字，很好！"));
  else v.append(h("div", { class: "card col" }, h("div", { class: "eyebrow" }, `${weak.length} 個常錯字`), h("div", { class: "row" }, weak.map(k => h("span", { class: "pill bad" }, `${S.words[k].w}（錯 ${S.words[k].e} 次）`)))), srsDeck(weak.slice(0, 30)));
  app.append(v);
}
function wordsView(app) {
  const vs = vocabStats(), due = dueWords().length, meta = INDEX.stages[Math.min(S.stage, INDEX.stages.length) - 1], target = VTARGET[meta.lv] || 1000;
  const vt = S.vt, last = vt[vt.length - 1];
  const days = Array.from({ length: 30 }, (_, i) => addDays(today(), i - 29)); let prev = 0; const vals = days.map(d => (prev = S.vhist[d] != null ? S.vhist[d] : prev)), max = Math.max(10, ...vals);
  app.append(h("div", { class: "view" }, h("h2", null, "單字"),
    h("div", { class: "card col" }, h("div", { class: "eyebrow" }, "我的單字量"),
      h("div", { class: "stats" }, stat(vs.known, "已熟記"), stat(vs.learning, "學習中"), stat(due, "今天到期"), stat(vs.weak, "常錯字")),
      h("div", null, h("div", { class: "row small muted", style: "justify-content:space-between" }, h("span", null, `${meta.lv} 階段目標：熟記 ${target} 字`), h("span", null, `${Math.round(clamp(vs.known / target * 100, 0, 100))}%`)), h("div", { class: "bar" }, h("i", { style: `width:${clamp(vs.known / target * 100, 0, 100)}%;background:var(--good)` }))),
      h("div", { class: "small muted" }, "「已熟記」＝通過 4 天以上的間隔複習還記得。新字要經過幾次複習才會算進去。")),
    h("div", { class: "card col" }, h("div", { class: "eyebrow" }, "最近 30 天熟記單字數"),
      h("div", { style: "display:grid;grid-template-columns:repeat(30,1fr);gap:2px;align-items:end;height:90px" }, vals.map((x, i) => h("div", { title: days[i] + "：" + x, style: `height:${Math.max(2, x / max * 86)}px;border-radius:3px;background:${i === 29 ? "var(--good)" : "var(--good-soft)"}` }))),
      h("div", { class: "row small muted", style: "justify-content:space-between" }, h("span", null, days[0].slice(5)), h("span", null, "今天"))),
    h("div", { class: "col" },
      h("a", { class: "btn primary big", href: "#review" }, due ? `複習到期單字（${due}）` : "今天的複習已完成 ✓"),
      h("a", { class: "btn big", href: "#weak" }, vs.weak ? `加強常錯字（${vs.weak}）` : "常錯字：目前沒有"),
      h("a", { class: "btn big", href: "#vtest" }, last ? `單字量測驗（上次 ${last.d}：約 ${last.est.toLocaleString()} 字）` : "單字量測驗：估計你認識多少字"),
      h("a", { class: "btn big", href: "#wordlist" }, `我的單字本（${vs.all}）`)),
    vt.length ? h("div", { class: "card col" }, h("div", { class: "eyebrow" }, "單字量測驗紀錄"), ...vt.slice(-6).reverse().map(t => h("div", { class: "row", style: "justify-content:space-between" }, h("span", null, t.d), h("span", { class: "num" }, "約 " + t.est.toLocaleString() + " 字")))) : null));
}
function wordListView(app) {
  const q = h("input", { type: "text", placeholder: "搜尋英文或中文" }), list = h("div", { class: "col", style: "gap:6px" });
  const status = v => v.b >= 3 ? ["good", "熟記"] : (v.e || 0) >= 2 ? ["bad", "常錯"] : ["", "學習中"];
  const paint = () => { const t = q.value.trim().toLowerCase(); const items = Object.values(S.words).filter(v => !t || v.w.toLowerCase().includes(t) || (v.z || "").includes(t)).sort((a, b) => (b.add || "").localeCompare(a.add || "")).slice(0, 200);
    list.replaceChildren(...items.map(v => { const st = status(v); return h("div", { class: "line" }, h("div", { class: "col", style: "gap:2px" }, h("div", { class: "en" }, v.w), h("div", { class: "zh" }, v.z), h("div", { class: "small muted" }, `加入 ${v.add || "—"}・下次複習 ${v.due}${v.e ? `・錯 ${v.e} 次` : ""}`)), h("div", { class: "col", style: "gap:6px;align-items:flex-end" }, h("span", { class: "pill " + st[0] }, st[1]), sayBtn(v.w))); })); };
  q.oninput = paint;
  app.append(h("div", { class: "view" }, h("a", { href: "#words", class: "small" }, "← 單字"), h("h2", null, "我的單字本"), q, list)); paint();
}

/* ========== vocabulary size test ========== */
// Words grouped by approximate frequency band (how common the word is in everyday English). [word, meaning]
const VBANDS = [
  [1000, [["water", "水"], ["money", "錢"], ["friend", "朋友"], ["house", "房子"], ["happy", "快樂的"], ["buy", "買"], ["early", "早的"], ["answer", "回答"], ["city", "城市"], ["sleep", "睡覺"]]],
  [1000, [["weather", "天氣"], ["borrow", "借入"], ["kitchen", "廚房"], ["quiet", "安靜的"], ["invite", "邀請"], ["prepare", "準備"], ["honest", "誠實的"], ["journey", "旅程"], ["cheap", "便宜的"], ["hurry", "趕快"]]],
  [1000, [["shelf", "架子"], ["recipe", "食譜"], ["delay", "延誤"], ["rent", "租金"], ["tidy", "整齊的"], ["aware", "意識到的"], ["complaint", "抱怨"], ["ingredient", "材料"], ["apologize", "道歉"], ["sensible", "明智的"]]],
  [1000, [["reluctant", "不情願的"], ["wardrobe", "衣櫃"], ["gorgeous", "非常漂亮的"], ["scatter", "撒；散開"], ["vague", "模糊的"], ["thrive", "茁壯成長"], ["refund", "退款"], ["glimpse", "瞥見"], ["swap", "交換"], ["cozy", "舒適溫暖的"]]],
  [1000, [["stubborn", "固執的"], ["fragile", "易碎的"], ["linger", "逗留"], ["cramped", "狹窄擁擠的"], ["inevitable", "不可避免的"], ["lure", "引誘"], ["blunt", "說話直率的"], ["hinder", "妨礙"], ["crave", "渴望"], ["bribe", "賄賂"]]],
  [2000, [["frugal", "節儉的"], ["nostalgic", "懷舊的"], ["haggle", "討價還價"], ["eloquent", "口才好的"], ["tedious", "乏味的"], ["mediocre", "平庸的"], ["scrutiny", "仔細審查"], ["elusive", "難以捉摸的"], ["resilient", "有韌性的"], ["pragmatic", "務實的"]]],
  [3000, [["meticulous", "一絲不苟的"], ["ubiquitous", "無所不在的"], ["cajole", "哄騙"], ["quaint", "古色古香的"], ["brusque", "唐突無禮的"], ["serendipity", "意外的好運"], ["lethargic", "無精打采的"], ["placate", "安撫"], ["convoluted", "錯綜複雜的"], ["ostentatious", "愛炫耀的"]]]
];
function vtestView(app) {
  const qs = []; VBANDS.forEach(([, ws], bi) => pick(ws, 5).forEach(w => qs.push({ bi, w, opts: shuffle([w[1], ...pick(VBANDS.flatMap(b => b[1]).filter(x => x[1] !== w[1]), 3).map(x => x[1])]) })));
  const root = h("div", { class: "col" }); let i = 0; const right = VBANDS.map(() => [0, 0]);
  const show = () => {
    if (i >= qs.length) return end();
    const q = qs[i];
    root.replaceChildren(h("div", { class: "row small muted", style: "justify-content:space-between" }, h("span", null, `第 ${i + 1} / ${qs.length} 題`), h("span", null, "不會就按「不知道」，不要猜")),
      h("div", { class: "card col" }, h("div", { class: "row", style: "flex-wrap:nowrap" }, sayBtn(q.w[0]), h("div", { class: "word" }, q.w[0])),
        h("div", { class: "opts" }, ...q.opts.map(o => h("button", { class: "opt", type: "button", onclick: () => { right[q.bi][1]++; if (o === q.w[1]) right[q.bi][0]++; i++; show(); } }, o)),
          h("button", { class: "opt", type: "button", style: "color:var(--muted)", onclick: () => { right[q.bi][1]++; i++; show(); } }, "不知道"))));
  };
  const end = () => {
    let est = 0; VBANDS.forEach(([width], bi) => { const [r, n] = right[bi]; const p = n ? r / n : 0; est += width * clamp((p - .2) / .8, 0, 1); });
    est = Math.round(est / 50) * 50; S.vt.push({ d: today(), est }); save();
    const lvl = est < 600 ? "Pre-A1／A1" : est < 1300 ? "A1+／A2" : est < 2500 ? "A2+／B1" : est < 4000 ? "B1+／B2" : est < 6000 ? "B2+" : "C1";
    root.replaceChildren(h("div", { class: "card col", style: "align-items:flex-start" }, h("div", { class: "eyebrow" }, "估計單字量"), h("div", { class: "result-big" }, "約 " + est.toLocaleString()), h("div", null, `大約相當於 ${lvl} 程度的單字量。`),
      h("div", { class: "col", style: "gap:2px;width:100%" }, ...VBANDS.map(([w], bi) => h("div", { class: "row small", style: "justify-content:space-between" }, h("span", null, `常用度第 ${bi + 1} 級`), h("span", null, `${right[bi][0]} / ${right[bi][1]}`)))),
      h("div", { class: "small muted" }, "這是用 35 個字抽樣估計的，誤差可能有幾百字。建議每個月測一次看趨勢。"), h("a", { class: "btn primary", href: "#words" }, "回單字頁")));
  };
  app.append(h("div", { class: "view" }, h("a", { href: "#words", class: "small" }, "← 單字"), h("h2", null, "單字量測驗"), h("div", { class: "small muted" }, "從很常用到很少見的字各抽幾個，選出中文意思。約 8 分鐘。"), root)); show();
}

/* ========== report ========== */
function reportView(app) {
  const meta = INDEX.stages.find(s => s.id === Math.min(S.stage, INDEX.stages.length));
  const days = Array.from({ length: 14 }, (_, i) => addDays(today(), i - 13)), vals = days.map(d => Math.round(S.mins[d] || 0)), max = Math.max(60, ...vals);
  const chart = h("div", { style: "display:grid;grid-template-columns:repeat(14,1fr);gap:4px;align-items:end;height:140px" }, vals.map((v, i) => h("div", { class: "col", style: "gap:2px;align-items:center;justify-content:flex-end;height:100%" }, h("span", { class: "small", style: "font-size:10px" }, v || ""), h("div", { style: `width:100%;height:${Math.max(2, v / max * 110)}px;border-radius:4px;background:${i === 13 ? "var(--accent)" : "var(--accent-soft)"}` }), h("span", { class: "small muted", style: "font-size:10px" }, days[i].slice(8)))));
  const logDays = [...new Set([...Object.keys(S.log), ...Object.keys(S.mins)])].sort().reverse().slice(0, 30);
  const vs = vocabStats();
  app.append(h("div", { class: "view" }, h("h2", null, "學習紀錄"),
    h("div", { class: "card col" }, h("div", { class: "eyebrow" }, "目前程度"), h("div", { class: "row", style: "align-items:flex-end" }, h("div", { class: "result-big" }, meta.lv), h("div", null, h("div", { style: "font-weight:700" }, LV[meta.lv] || ""), h("div", { class: "muted small" }, `第 ${meta.id} 課 / ${INDEX.stages.length}・熟記單字 ${vs.known}`))), h("div", { class: "bar" }, h("i", { style: `width:${(S.stage - 1) / INDEX.stages.length * 100}%` }))),
    h("div", { class: "card col" }, h("h3", null, "能力雷達"), radar([["單字", pct("vocab")], ["文法", pct("grammar")], ["片語", pct("phrase")], ["聽力", pct("listen")], ["口說", pct("speak")]]), h("div", { class: "small muted" }, "越外圈越好。紅字代表低於 70%，需要多練。")),
    h("div", { class: "card col" }, h("h3", null, "各項能力"), ...[["vocab", "單字"], ["grammar", "文法"], ["phrase", "片語"], ["listen", "聽力"], ["speak", "口說"]].map(([k, t]) => { const p = pct(k); return h("div", { style: "display:grid;grid-template-columns:48px 1fr 44px;gap:8px;align-items:center" }, h("span", null, t), h("div", { class: "bar" }, h("i", { style: `width:${p || 0}%;background:${p != null && p < 70 ? "var(--bad)" : "var(--accent)"}` })), h("span", { class: "num", style: "text-align:right" }, p == null ? "—" : p + "%")); }), h("div", { class: "small muted" }, "紅色代表低於 70%，需要多練。")),
    h("div", { class: "card col" }, h("h3", null, "最近 14 天（分鐘）"), chart, h("div", { class: "small muted" }, `連續 ${streak()} 天・累計 ${Math.round(Object.values(S.mins).reduce((a, b) => a + b, 0))} 分鐘`)),
    h("div", { class: "card col" }, h("h3", null, "每日學習日誌"), logDays.length ? logDays.map(d => { const L = S.log[d] || { q: [0, 0], sp: 0, nw: 0, st: [] }, m = Math.round(S.mins[d] || 0);
      return h("div", { class: "line", style: "grid-template-columns:1fr" }, h("div", { class: "row", style: "justify-content:space-between" }, h("strong", null, d), h("span", { class: "pill " + (m >= 60 ? "good" : m >= 20 ? "" : "bad") }, m + " 分鐘")),
        h("div", { class: "small muted" }, [L.st.length ? "完成第 " + L.st.join("、") + " 課" : "沒有完成整課", `新單字 ${L.nw}`, L.q[1] ? `答題正確率 ${Math.round(100 * L.q[0] / L.q[1])}%（${L.q[0]}/${L.q[1]}）` : null, L.sp ? `開口練習 ${L.sp} 次` : null].filter(Boolean).join("・"))); }) : h("div", { class: "muted" }, "開始上課後，每天的紀錄會出現在這裡。"))));
}
function meView(app) {
  const rate = h("select", { style: "padding:10px;border-radius:12px;border:1px solid var(--line);background:var(--surface)" }, [[.8, "慢速"], [1, "正常"], [1.15, "快速"]].map(([v, t]) => h("option", { value: v, selected: S.settings.rate == v || null }, t)));
  rate.onchange = () => { S.settings.rate = +rate.value; save(); toast("已更新"); };
  const resetBox = h("div");
  const jump = h("select", { style: "padding:10px;border-radius:12px;border:1px solid var(--line);background:var(--surface);max-width:100%" }, INDEX.stages.filter(s => s.file).map(s => h("option", { value: s.id, selected: s.id === S.stage || null }, `第 ${s.id} 課：${s.t}`)));
  app.append(h("div", { class: "view" }, h("h2", null, "我的"),
    h("div", { class: "card col" }, h("h3", null, "📱 加到手機主畫面"), h("div", null, h("strong", null, "iPhone："), "用 Safari 開啟這個網址 → 點下方「分享」按鈕 → 選「加入主畫面」。"), h("div", null, h("strong", null, "Android："), "用 Chrome 開啟 → 點右上角「⋮」→「加到主畫面」或「安裝應用程式」。"), h("div", { class: "small muted" }, "之後從主畫面的圖示打開，就會像一般 APP 全螢幕使用。進度存在這支手機的瀏覽器裡。")),
    (() => { const st = h("div", { class: "small muted" }, "檢查中…"), btn = h("button", { class: "btn primary", style: "align-self:flex-start", onclick: () => { btn.disabled = true; btn.textContent = "更新中…"; hardReload(); } }, "強制更新到最新版");
      latestVer().then(v => st.textContent = v == null ? "目前離線，無法檢查。" : v > APP_VER ? `有新版 v${v}，按下面的按鈕更新。` : "已經是最新版 ✓");
      return h("div", { class: "card col" }, h("h3", null, "版本"), h("div", null, h("span", { class: "num", style: "font-size:22px" }, "v" + APP_VER), "　右上角也會顯示版本號"), st, btn, h("div", { class: "small muted" }, "APP 打開時會自動檢查新版。按這個按鈕會清掉舊的暫存並重新載入，學習進度不會被刪除。")); })(),
    h("div", { class: "card col" }, h("h3", null, "設定"), h("label", { class: "row" }, h("span", null, "示範朗讀語速"), rate), h("label", { class: "row" }, h("input", { type: "checkbox", checked: S.settings.sfx !== false || null, onchange: e => { S.settings.sfx = e.target.checked; save(); if (e.target.checked) FX.good(); } }), h("span", null, "答題音效")), h("div", { class: "small muted" }, "語音辨識：" + (SR ? "可使用 ✓" : "這個瀏覽器不支援"))),
    h("div", { class: "card col" }, h("h3", null, "🧭 程度測驗"), h("div", null, S.placed ? `上次測驗（${S.placed.d}）：通過 ${S.placed.passed} 關，建議從第 ${S.placed.start} 課開始。` : "還沒做過程度測驗。"), h("a", { class: "btn primary", href: "#placement", style: "align-self:flex-start" }, S.placed ? "重新測驗" : "開始測驗"),
      h("div", { class: "small muted" }, "或直接選程度："), h("div", { class: "row" }, INDEX.levels.map(L => h("button", { class: "btn" + (S.stage >= L.from && S.stage <= L.to ? " primary" : ""), onclick: () => { S.stage = L.from; save(); toast(`已設定從第 ${L.from} 課開始`); route(); } }, `${L.lv} ${LV[L.lv] || ""}`)))),
    h("div", { class: "card col" }, h("h3", null, "跳到其他課"), h("div", { class: "small muted" }, "覺得太簡單可以直接跳到後面的課（會解鎖到你選的那一課）。建議先做單字量測驗再決定。"), h("div", { class: "row" }, jump, h("button", { class: "btn primary", onclick: () => { S.stage = Math.max(S.stage, +jump.value); save(); location.hash = "stage-" + jump.value; } }, "前往"))),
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
    top.replaceChildren(h("div", { class: "card col" }, cp, c.stage ? h("a", { class: "small", href: "#stage-" + c.stage }, `這支影片出自第 ${c.stage} 課`) : null)); window.scrollTo(0, 0);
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

/* ========== auto update: if the server has a newer app, drop old caches & reload once ========== */
async function hardReload(tag) {
  try { if ("serviceWorker" in navigator) for (const r of await navigator.serviceWorker.getRegistrations()) await r.unregister(); } catch (e) { }
  try { if (window.caches) for (const k of await caches.keys()) await caches.delete(k); } catch (e) { }
  location.replace(location.pathname + "?u=" + (tag || Date.now()) + location.hash);
}
async function latestVer() { try { return (await (await fetch("data/index.json?t=" + Date.now(), { cache: "no-store" })).json()).app || 0; } catch (e) { return null; } }
async function selfUpdate() {
  if (!INDEX || !INDEX.app || INDEX.app <= APP_VER) return false;
  let tried = null; try { tried = sessionStorage.getItem("upd"); } catch (e) { }
  if (tried == String(INDEX.app)) return false;
  try { sessionStorage.setItem("upd", String(INDEX.app)); } catch (e) { }
  await hardReload(INDEX.app); return true;
}
// when the app comes back to the foreground, check for a newer version and switch to it
document.addEventListener("visibilitychange", async () => {
  if (document.visibilityState !== "visible" || studying) return;
  const v = await latestVer(); if (v && v > APP_VER) { toast("有新版，正在更新…"); setTimeout(() => hardReload(v), 800); }
});

/* ========== boot ========== */
(async () => {
  Speech.init(); const vb = $("#ver"); if (vb) vb.textContent = "v" + APP_VER;
  try { await loadIndex(); if (await selfUpdate()) return; } catch (e) { $("#app").replaceChildren(h("div", { class: "card" }, "課程資料載入失敗，請檢查網路後重新整理。")); return; }
  route();
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js", { updateViaCache: "none" }).then(r => r.update()).catch(() => { });
})();
