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
/* replace an element's children; like h(), it skips null/false and flattens arrays (the native call would print "null") */
const fill = (el, ...kids) => { el.replaceChildren(...kids.flat(Infinity).filter(c => c != null && c !== false)); return el; };
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a, n) => shuffle(a).slice(0, n);
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const pad = n => String(n).padStart(2, "0");
const mmss = s => { s = Math.max(0, Math.round(s)); return pad(Math.floor(s / 60)) + ":" + pad(s % 60); };
function today(off = 0) { const d = new Date(); d.setDate(d.getDate() + off); return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
function addDays(ds, n) { const [y, m, d] = ds.split("-").map(Number); const t = new Date(y, m - 1, d + n); return t.getFullYear() + "-" + pad(t.getMonth() + 1) + "-" + pad(t.getDate()); }
function rich(str) { const out = []; str.split(/(\[[^\]]+\])/).forEach(p => { if (!p) return; out.push(p[0] === "[" ? h("span", { class: "hl" }, p.slice(1, -1)) : p); }); return out; }
const plain = s => s.replace(/[\[\]]/g, "");
/* word joiners keep grammar terms such as "動詞-ing" and "-ed" from being split across two lines */
const nb = s => s.replace(/(?:動詞|形容詞|名詞|副詞)?-[A-Za-z]+/g, m => [...m].join("\u2060"));
/* a pattern chip ("主詞 + 動詞過去式") wraps at its spaces, never inside a Chinese term */
const nbChip = s => nb(s).replace(/([\u4e00-\u9fff])(?=[\u4e00-\u9fff])/g, "$1\u2060");
function toast(msg) { const t = h("div", { class: "toast", role: "status" }, msg); document.body.append(t); setTimeout(() => t.remove(), 2600); }
const LV = { "Pre-A1": "入門", A1: "初級", "A1+": "初級進階", A2: "基礎", "A2+": "基礎進階", B1: "中級", "B1+": "中級進階", B2: "中高級", "B2+": "中高級進階", C1: "高級" };
const BRAND = { en: "Speak", zh: "英文口說", line: "每天一部真人影片，開口說英文" };

/* ========== icons (24px grid, drawn for this app) ========== */
const NS = "http://www.w3.org/2000/svg";
const ICONS = {
  home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5"/><path d="M9.5 21v-6h5v6"/>',
  map: '<circle cx="6" cy="18" r="2.2"/><circle cx="18" cy="6" r="2.2"/><path d="M8.2 18H14a3.5 3.5 0 0 0 0-7h-4a3.5 3.5 0 0 1 0-7h5.8"/>',
  book: '<path d="M12 6.6C10.4 5.4 8.2 4.8 5 4.8a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1c3.2 0 5.4.6 7 1.8 1.6-1.2 3.8-1.8 7-1.8a1 1 0 0 0 1-1v-11a1 1 0 0 0-1-1c-3.2 0-5.4.6-7 1.800z"/><path d="M12 6.6v13"/>',
  film: '<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M7.5 4v16M16.500 4v16M3 9h4.500M3 15h4.500M16.500 9H21M16.500 15H21"/>',
  chart: '<path d="M3 20.500h18"/><path d="M6.500 16.500v-5M12 16.500v-11M17.500 16.500v-8"/>',
  sliders: '<path d="M4 7.500h8M17.500 7.500H20M4 16.500h2.500M12 16.500h8"/><circle cx="14.700" cy="7.500" r="2.500"/><circle cx="9.300" cy="16.500" r="2.500"/>',
  play: '<path class="f" d="M8 5.200v13.600a.6.6 0 0 0 .900.500l11-6.800a.6.6 0 0 0 0-1L8.900 4.700a.6.6 0 0 0-.900.500z"/>',
  clip: '<rect x="3" y="5" width="18" height="14" rx="3"/><path class="f" d="M10.200 9.100v5.800l5-2.900z"/>',
  speaker: '<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z"/><path d="M15.500 9.200a4 4 0 0 1 0 5.600"/><path d="M18 6.700a7.500 7.500 0 0 1 0 10.600"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.500 11.500a6.500 6.500 0 0 0 13 0"/><path d="M12 18v3"/>',
  stop: '<rect class="f" x="6.500" y="6.500" width="11" height="11" rx="2.500"/>',
  keyboard: '<rect x="2.500" y="6" width="19" height="12" rx="2.500"/><path d="M6.500 10h.01M10 10h.01M13.500 10h.01M17 10h.01M7.500 14h9"/>',
  check: '<path d="M5 12.500 9.500 17 19 7.500"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  right: '<path d="M9 5l7 7-7 7"/>',
  left: '<path d="M15 5l-7 7 7 7"/>',
  arrow: '<path d="M4 12h16"/><path d="M13.500 5.500 20 12l-6.500 6.500"/>',
  lock: '<rect x="5" y="10.500" width="14" height="10" rx="2.500"/><path d="M8 10.500V7.500a4 4 0 0 1 8 0v3"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.500 2"/>',
  flame: '<path d="M12 21a6 6 0 0 0 6-6c0-3.600-2.700-5.400-3.600-8.600-.200-.700-.300-1.500-.300-2.400C11.500 5.200 10 7.400 10 10c0 .700.100 1.300.300 1.900-1.400-.400-2.300-1.500-2.600-2.900C6.600 10.600 6 12.400 6 15a6 6 0 0 0 6 6z"/>',
  alert: '<path d="M12 4 2.800 19.500h18.400z"/><path d="M12 10v4.500M12 17.200h.01"/>',
  bookmark: '<path d="M7 4h10a1 1 0 0 1 1 1v15l-6-4-6 4V5a1 1 0 0 1 1-1z"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="M15.500 8.500l-2 5-5 2 2-5z"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle class="f" cx="12" cy="12" r="1.400"/>',
  star: '<path d="M12 3.500l2.600 5.400 5.900.800-4.300 4.100 1 5.900L12 16.900l-5.200 2.800 1-5.900L3.500 9.700l5.900-.800z"/>',
  refresh: '<path d="M20 12a8 8 0 1 1-2.600-5.900"/><path d="M20 4v4.500h-4.500"/>',
  ear: '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="4.500" height="6.500" rx="1.800"/><rect x="16.500" y="14" width="4.500" height="6.500" rx="1.800"/>',
  bulb: '<path d="M9.500 18.500h5M10.500 21.500h3"/><path d="M12 3a6 6 0 0 0-3.600 10.800c.600.500 1 1.200 1 2V16h5.200v-.200c0-.800.400-1.500 1-2A6 6 0 0 0 12 3z"/>',
  search: '<circle cx="11" cy="11" r="6.500"/><path d="M16 16l4.500 4.500"/>',
  phone: '<rect x="7" y="2.500" width="10" height="19" rx="2.500"/><path d="M11 18.500h2"/>',
  trash: '<path d="M4 7h16M9.500 7V4.500h5V7M6.500 7l1 13h9l1-13"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5.500M12 8h.01"/>',
  calendar: '<rect x="3.500" y="5" width="17" height="15.500" rx="2.500"/><path d="M3.500 10h17M8 3v4M16 3v4"/>',
  bolt: '<path d="M13 2.500 5 13.500h6l-1 8 8-11h-6z"/>',
  chat: '<path d="M4 5h16a1 1 0 0 1 1 1v9.500a1 1 0 0 1-1 1h-8l-4.500 4v-4H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z"/>',
  layers: '<path d="M12 3.500 3 8.500l9 5 9-5z"/><path d="M3 13l9 5 9-5"/>',
  pattern: '<path d="M4 6.500h16M4 12h3M17.500 12H20M4 17.500h11"/><rect x="9.500" y="9.800" width="5.500" height="4.400" rx="1.200"/>',
  quote: '<path d="M10 7.500C6.800 8.600 5 10.800 5 14v3h4.800v-4.600H7.400c.200-1.400 1.100-2.400 2.600-3.100z"/><path d="M19 7.500c-3.200 1.100-5 3.300-5 6.500v3h4.800v-4.600h-2.400c.200-1.400 1.100-2.400 2.600-3.100z"/>',
  aa: '<path d="M3 18 7.500 6 12 18"/><path d="M4.700 14h5.600"/><circle cx="17.500" cy="14.700" r="3.200"/><path d="M20.700 11.500V18"/>',
  repeat: '<path d="M4 11V9.500A3.500 3.500 0 0 1 7.500 6H19"/><path d="M16 3l3 3-3 3"/><path d="M20 13v1.500a3.500 3.500 0 0 1-3.500 3.500H5"/><path d="M8 21l-3-3 3-3"/>',
  wave: '<path d="M4 10.500v3M8 7v10M12 4v16M16 8v8M20 10.500v3"/>',
  clipboard: '<rect x="5" y="4.500" width="14" height="16.500" rx="2.500"/><path d="M9 4.500V3h6v1.500"/><path d="M8.500 13l2.500 2.500 4.500-5"/>',
  users: '<circle cx="9" cy="8" r="3.300"/><path d="M3 20a6 6 0 0 1 12 0"/><path d="M16 5a3.300 3.300 0 0 1 0 6"/><path d="M18 14.500a6 6 0 0 1 3 5.500"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.500v2.500M12 19v2.500M2.500 12H5M19 12h2.500M5.300 5.300 7 7M17 17l1.700 1.700M18.700 5.300 17 7M7 17l-1.700 1.700"/>',
  moon: '<path d="M20 14.500A8.500 8.500 0 1 1 9.500 4a7 7 0 0 0 10.500 10.500z"/>',
  school: '<path d="M2.500 9.500 12 5l9.500 4.500L12 14z"/><path d="M6.500 11.500V16c1.500 1.500 3.500 2.200 5.500 2.200s4-.700 5.500-2.200v-4.500"/><path d="M21.500 9.500V15"/>',
  food: '<path d="M6 3v6a2.500 2.500 0 0 0 5 0V3"/><path d="M8.500 3v18"/><path d="M17.500 3C15.800 4.500 15 7 15 10.500V13h2.500z"/><path d="M17.500 13v8"/>',
  health: '<path d="M12 20.500S3.500 15 3.500 9a4.500 4.500 0 0 1 8.500-2 4.500 4.500 0 0 1 8.500 2c0 6-8.500 11.500-8.500 11.500z"/><path d="M7 12h2.500l1.500-3 2 5 1.500-2H17"/>',
  sofa: '<path d="M5 11V8.500A2.500 2.500 0 0 1 7.500 6h9A2.500 2.500 0 0 1 19 8.500V11"/><path d="M3 13a2 2 0 0 1 4 0v2h10v-2a2 2 0 0 1 4 0v5H3z"/><path d="M6 18v2M18 18v2"/>',
  travel: '<rect x="4" y="8" width="16" height="12.500" rx="2.500"/><path d="M9 8V5.500A1.500 1.500 0 0 1 10.500 4h3A1.500 1.500 0 0 1 15 5.500V8"/><path d="M9 12v4.500M15 12v4.500"/>',
  sport: '<circle cx="12" cy="12" r="9"/><path d="M3.500 9.500c5 1 12 1 17 0M3.500 14.500c5-1 12-1 17 0"/><path d="M12 3c-2.500 3-2.500 15 0 18"/>',
  bag: '<path d="M5 8h14l-1 12.500H6z"/><path d="M9 8V6.500a3 3 0 0 1 6 0V8"/>',
  work: '<rect x="3" y="7.500" width="18" height="12.500" rx="2.500"/><path d="M9 7.500V5.500A1.500 1.500 0 0 1 10.500 4h3A1.500 1.500 0 0 1 15 5.500v2"/><path d="M3 13h18"/>',
  ticket: '<path d="M3 8.500A1.500 1.500 0 0 1 4.500 7h15A1.500 1.500 0 0 1 21 8.500V10a2 2 0 0 0 0 4v1.500a1.500 1.500 0 0 1-1.500 1.500h-15A1.500 1.500 0 0 1 3 15.500V14a2 2 0 0 0 0-4z"/><path d="M14.500 7.500v1.500M14.500 11.200v1.600M14.500 15v1.500"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c3 3.500 3 14.500 0 18M12 3c-3 3.500-3 14.500 0 18"/>',
  news: '<rect x="3" y="5" width="15" height="15" rx="2"/><path d="M18 9h3v9a2 2 0 0 1-2 2H6"/><path d="M6.500 9h8M6.500 12.500h8M6.500 16h5"/>',
  share: '<path d="M12 15V3.500"/><path d="M8 7l4-3.500L16 7"/><path d="M7 11H5.500a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h13a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1H17"/>',
  dots: '<circle class="f" cx="12" cy="5" r="1.600"/><circle class="f" cx="12" cy="12" r="1.600"/><circle class="f" cx="12" cy="19" r="1.600"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  list: '<path d="M9 6.5h11M9 12h11M9 17.5h11"/><path d="M4.500 6.500h.01M4.500 12h.01M4.500 17.500h.01"/>',
  photo: '<rect x="3" y="5" width="18" height="14" rx="2.500"/><circle cx="8.500" cy="10" r="1.700"/><path d="M3.500 17l5-4.500 3.500 3 3-2.500 5.500 4.500"/>',
  flag: '<path d="M5.500 21V4"/><path d="M5.500 4.500h12l-2.500 4 2.500 4h-12"/>',
  cards: '<rect x="3.500" y="7" width="10.500" height="13" rx="2"/><path d="M10 7V5a1 1 0 0 1 1-1h8.500a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H14"/>',
  tiles: '<rect x="2.500" y="10" width="5.500" height="6.500" rx="1.500"/><rect x="9.250" y="6.500" width="5.500" height="6.500" rx="1.500"/><rect x="16" y="10" width="5.500" height="6.500" rx="1.500"/><path d="M4 20h16"/>',
  timer: '<circle cx="12" cy="13.500" r="7.500"/><path d="M12 13.500V9.500"/><path d="M9.500 3h5M12 3v3M18 7.500l1.500-1.500"/>',
  abc: '<rect x="3" y="6.500" width="8" height="11" rx="2"/><rect x="13" y="6.500" width="8" height="11" rx="2"/><path d="M5.400 14.500 7 9.700l1.600 4.800M5.900 13h2.200"/><path d="M15.500 14.500h3"/>',
  award: '<circle cx="12" cy="9" r="5.500"/><circle cx="12" cy="9" r="2"/><path d="M8.300 13.200 7 21l5-2.700 5 2.700-1.300-7.800"/>',
  out: '<path d="M13.500 4.500h6v6"/><path d="M19.500 4.500 11 13"/><path d="M17.500 14v4.500a1 1 0 0 1-1 1h-11a1 1 0 0 1-1-1v-11a1 1 0 0 1 1-1H10"/>'
};
function ic(name, size = 20) {
  const s = document.createElementNS(NS, "svg"); s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("width", size); s.setAttribute("height", size); s.setAttribute("class", "ic"); s.setAttribute("aria-hidden", "true");
  s.innerHTML = ICONS[name] || ICONS.info; return s;
}
function svgEl(tag, at) { const e = document.createElementNS(NS, tag); for (const k in at) e.setAttribute(k, at[k]); return e; }
const bubIc = (name, kind) => h("span", { class: "bub-ic" + (kind ? " " + kind : "") }, ic(name, 20));
/* A film's hint in up to three parts: what to watch for, a correction ("注意："), and the task ("練習：" or "檢核：").
   A label only counts at the start of a sentence, so "教五個練習：" in the middle of one stays where it is. */
function hintParts(f) {
  const cut = (s, re) => { const m = re.exec(s); if (!m) return [s, null]; const i = m.index + m[0].length - m[1].length; return [s.slice(0, i).trim(), [m[2], s.slice(i + m[1].length).trim()]]; };
  const START = "(?:^|[。.?!）」…]\\s?)";
  let [body, task] = cut(f, new RegExp(START + "((練習|檢核)：)")), note;
  [body, note] = cut(body, new RegExp(START + "((注意(?:[兩三四五]處)?)[：，])"));
  return [body && ["看點", body], note, task].filter(Boolean);
}
const note = (text, icon = "info") => h("div", { class: "notice" }, ic(icon, 18), h("div", null, text));

/* The head word of a card is set large and never breaks inside a word. When its longest word does not fit beside the
   buttons, or a phrase would run to a third line, it is set smaller in steps. If the smallest size still does not fit
   (a long word on a narrow phone, or the display face failed to load), the word takes the whole line and the buttons
   move under it. Sizes are measured, not guessed from the letter count, and measured again when a face finishes loading
   or the screen changes width. tools/test/fit.js sets every head word of the course this way. */
function fitWord(el) {
  el._fit = () => {
    const row = el.parentElement; if (!el.isConnected || !row) return;
    let px = 46;
    const wide = () => el.scrollWidth > el.clientWidth, big = () => wide() || el.offsetHeight > px * 2.2;
    const shrink = min => { el.style.fontSize = ""; px = parseFloat(getComputedStyle(el).fontSize); while (big() && px > min) el.style.fontSize = (px -= 2) + "px"; };
    el.style.overflowWrap = ""; row.classList.remove("stack"); shrink(30);
    if (big()) { row.classList.add("stack"); shrink(22); if (wide()) el.style.overflowWrap = "anywhere"; }
  };
  requestAnimationFrame(el._fit);
  if (document.fonts) document.fonts.ready.then(el._fit);
  return el;
}
/* The word on a small card (the lesson's words on the home page, the word book): a word that is wider than the card is
   set smaller, a point at a time, and only a word that still does not fit at the smallest size may break inside.
   lines: on a still the word may take no more than this many lines, so a long phrase is set smaller too. */
function fitSmall(el, lines = 0, min = 12) {
  el._fit = () => {
    if (!el.isConnected) return;
    el.style.fontSize = ""; el.style.overflowWrap = "";
    let px = parseFloat(getComputedStyle(el).fontSize);
    const big = () => el.scrollWidth > el.clientWidth || (lines && el.offsetHeight > px * 1.08 * lines + 2);
    while (big() && px > min) el.style.fontSize = (px -= 1) + "px";
    if (el.scrollWidth > el.clientWidth) el.style.overflowWrap = "anywhere";
  };
  requestAnimationFrame(el._fit);
  return el;
}
/* The play mark of a film frame stands in the middle of the room between the tags and the subtitle. A long subtitle on a narrow
   phone leaves little room: the mark is then set smaller, and before it would cover the subtitle it moves up between the tags,
   which keep to their own sides. */
function fitPlay(f) {
  f._fit = () => {
    const mk = f.querySelector(".frame-play"), tags = f.querySelector(".frame-top"), sub = f.querySelector(".subs"), fr = f.getBoundingClientRect();
    if (!mk || !f.isConnected || !fr.height) return;
    const a = tags ? tags.getBoundingClientRect().bottom - fr.top : 0, b = (sub ? sub.getBoundingClientRect().top : fr.bottom) - fr.top;
    const size = clamp(Math.floor(b - a - 12), 32, 58), lo = size / 2 + 4, y = clamp((a + b) / 2, lo, Math.max(lo, b - size / 2 - 4)), svg = mk.firstChild;
    mk.style.cssText = `width:${size}px;height:${size}px;margin:${-size / 2}px 0 0 ${-size / 2}px;top:${y}px`;
    if (svg) { svg.setAttribute("width", Math.round(size * .52)); svg.setAttribute("height", Math.round(size * .52)); }
    if (tags) [...tags.children].forEach(t => t.style.maxWidth = y - size / 2 < a ? `calc(50% - ${size / 2 + 12}px)` : "");
  };
  requestAnimationFrame(f._fit);
  return f;
}
const refitWords = () => document.querySelectorAll(".word,.wcard-w,.fitw,.frame.tap").forEach(el => el._fit && el._fit());
window.addEventListener("resize", refitWords);
if (document.fonts && document.fonts.addEventListener) document.fonts.addEventListener("loadingdone", refitWords);

/* ========== state ========== */
const KEY = "speakapp.v2";
const DEF = () => ({ v: 3, stage: 1, done: {}, words: {}, mins: {}, prog: {}, log: {}, vt: [], vhist: {}, skill: { vocab: [0, 0], grammar: [0, 0], phrase: [0, 0], listen: [0, 0], speak: [0, 0] }, settings: { rate: 1, theme: "auto" }, updated: 0 });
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
/* the stage goal: every word in the lessons already finished plus the rest of this level's, so it can always be reached inside the app */
const vocabTarget = meta => INDEX.stages.reduce((a, s) => a + (S.done[s.id] || s.lv === meta.lv ? (s.c || [12])[0] : 0), 0) || 1;
function rec(k, ok) { S.skill[k][0] += ok ? 1 : 0; S.skill[k][1]++; }
function recSpeak(v) { S.skill.speak[0] += v; S.skill.speak[1]++; }
function pct(k) { const s = S.skill[k]; return s[1] ? Math.round(k === "speak" ? s[0] / s[1] : 100 * s[0] / s[1]) : null; }
let studying = false;
/* lessons say "{name}" where the learner introduces themselves; it is filled with the name they gave (Alex Chen until they do) */
const NAME_RE = /^[A-Za-z][A-Za-z' -]{0,23}$/;
const fullName = () => S.settings.name || "Alex Chen", firstName = () => fullName().split(" ")[0];
const personal = str => str.replace(/\{fullname\}/g, fullName()).replace(/\{name\}/g, firstName());
function setName(v) {
  v = (v || "").trim().replace(/\s+/g, " ");
  if (!v) { delete S.settings.name; save(); return true; }
  if (!NAME_RE.test(v)) return false;
  S.settings.name = v.replace(/(^|[ '-])([a-z])/g, (m, a, b) => a + b.toUpperCase()); save(); return true;
}
setInterval(() => { if (studying && document.visibilityState === "visible") { const k = today(); S.mins[k] = (S.mins[k] || 0) + .25; save(); } }, 15000);
/* days in a row with at least five minutes. A rest day of the learner's own study plan does not break the run, and does not count either. */
function streak() {
  let n = 0, d = today(); if (!(S.mins[d] >= 5)) d = addDays(d, -1);
  for (let i = 0; i < 4000; i++) { if (S.mins[d] >= 5) n++; else if (!restDay(d)) break; d = addDays(d, -1); }
  return n;
}
/* theme: auto follows the phone, or the learner picks light / dark */
function applyTheme() {
  const t = S.settings.theme, root = document.documentElement;
  if (t === "light" || t === "dark") root.dataset.theme = t; else delete root.dataset.theme;
  const dark = t === "dark" || (t !== "light" && matchMedia("(prefers-color-scheme: dark)").matches);
  document.querySelectorAll('meta[name="theme-color"]').forEach(m => m.setAttribute("content", dark ? "#0A0F18" : "#F2F4F7"));
}

/* ========== speech out ========== */
/* The phone's own voice reads the model lines. Not every browser has one (the browsers built into chat and social apps on
   Android do not), some refuse to start it, and a muted phone answers and stays silent. So a pressed play button always shows
   that it was pressed, and when the phone gives no answer the learner is told what to check (soundHelp). */
const Speech = {
  voices: [], cur: null, began: false, cut: 0, onvoices: null,
  has: "speechSynthesis" in window && "SpeechSynthesisUtterance" in window,
  load() { try { this.voices = speechSynthesis.getVoices() || []; } catch (e) { this.voices = []; } return this.voices; },
  init() { if (this.has) { this.load(); try { speechSynthesis.onvoiceschanged = () => { this.load(); this.onvoices && this.onvoices(); }; } catch (e) { } } },   // many phones hand the list over a moment after the page opens
  /* an American voice when the phone has one, else any English voice, else whatever the phone picks for en-US */
  voice() {
    const vs = this.voices.length ? this.voices : this.load(), lang = v => (v.lang || "").replace("_", "-").toLowerCase(), us = vs.filter(v => lang(v) === "en-us");
    return us.find(v => /Samantha|Google US|Aria|Jenny|Natural/i.test(v.name)) || us[0] || vs.find(v => lang(v).startsWith("en")) || null;
  },
  /* o.onword(i) is called as each word starts, so a line can light up like a subtitle. o.tap: the learner pressed a play
     button, so a phone that does not answer is reported. The promise gives true when the phone started to speak. */
  say(text, o = {}) {
    return new Promise(res => {
      const had = !!this.cur; if (had) this.cur();   // the line before this one is over
      let done = false, started = false, told = false, timer = null, guard = null, late = null, wait = null;
      const fin = () => { if (done) return; done = true; clearInterval(timer); clearTimeout(guard); clearTimeout(late); clearTimeout(wait); if (this.cur === fin) this.cur = null; o.onend && o.onend(); res(started); };
      if (!this.has) { if (o.tap) soundHelp("none"); return fin(); }
      this.cur = fin;
      const clean = plain(text), u = new SpeechSynthesisUtterance(clean), v = this.voice();
      u.lang = "en-US"; u.rate = clamp((o.rate || 1) * S.settings.rate * .95, .5, 1.5); if (v) u.voice = v;
      const begin = () => { started = true; this.began = true; clearTimeout(late); if (told) { told = false; soundHelp(""); } };   // a slow voice that does answer takes the warning back
      if (o.onword) {
        const starts = []; clean.replace(/\S+/g, (m, off) => { starts.push(off); return m; });
        let exact = false, k = 0;
        u.onboundary = e => { begin(); if (done || (e.name && e.name !== "word")) return; exact = true; clearInterval(timer); let i = 0; while (i < starts.length - 1 && starts[i + 1] <= e.charIndex) i++; o.onword(i); };
        /* some voices send no word events: estimate the pace instead */
        u.onstart = () => { begin(); if (done) return; o.onword(0); k = 1; timer = setInterval(() => { if (exact || k >= starts.length) return clearInterval(timer); o.onword(k++); }, 60000 / (170 * u.rate)); };
      } else u.onstart = begin;
      u.onend = () => { if (!done) begin(); fin(); };   // a voice that says it finished did answer, even if it never said it started
      u.onerror = e => { if (o.tap && !done && e && e.error !== "canceled" && e.error !== "interrupted") soundHelp("fail"); fin(); };
      const go = () => {
        if (done) return;
        try { speechSynthesis.resume(); speechSynthesis.speak(u); } catch (e) { if (o.tap) soundHelp("fail"); return fin(); }
        /* some voices never say that they finished: the line is taken to be over after a generous time. One that never even
           started is taken out of the phone's queue, so that lines do not pile up behind it */
        guard = setTimeout(() => { const mute = !started; fin(); if (mute) this.hush(true); }, Math.max(o.tap ? 4600 : 0, 2000 + clean.length * 150));
        if (o.tap) late = setTimeout(() => { if (!started && !done) { told = true; soundHelp("quiet"); } }, 4000);
      };
      /* A line that comes right after another was cut off waits a moment, or some phones drop it. The first line of a visit
         is never made to wait: a phone only lets a voice start from inside the press itself. */
      const gap = this.hush(had);
      if (gap && this.began) wait = setTimeout(go, gap); else go();
    });
  },
  /* Stops what the phone is saying, and gives the time (ms) a new line should still wait. Nothing is cancelled when nothing is
     being said: on some phones a line asked for right after a cancel is never read. had: one of our lines was still open. */
  hush(had) {
    try { if (had || speechSynthesis.speaking || speechSynthesis.pending) { speechSynthesis.cancel(); this.cut = Date.now(); } } catch (e) { }
    return Math.max(0, 120 - (Date.now() - this.cut));
  },
  stop() { const had = !!this.cur; if (had) this.cur(); if (this.has) this.hush(had); }
};
/* a control that started a line stays lit until the line is over, so every press shows */
function playOn(el, p) { const n = el._p = (el._p || 0) + 1, off = () => { if (el._p === n) el.classList.remove("playing"); }; el.classList.add("playing"); p.then(off, off); return p; }
const sayBtn = (text, o) => { const b = h("button", { class: "icon-btn", type: "button", "aria-label": "播放發音", onclick: () => playOn(b, Speech.say(text, Object.assign({}, o, { tap: true }))) }, ic("speaker", 20)); return b; };
const slowBtn = text => { const b = h("button", { class: "icon-btn slow", type: "button", "aria-label": "慢速播放", onclick: () => playOn(b, Speech.say(text, { rate: .7, tap: true })) }, "0.7×"); return b; };
/* which words of an example line are the head word: "make fun of" → "make fun of", "ghost" → "ghosted", "break down" → "broke down" */
const HW_IRR = { broke: "break", got: "get", went: "go", ran: "run", fell: "fall", came: "come", found: "find", took: "take", made: "make", gave: "give", told: "tell", lost: "lose", left: "leave", met: "meet", kept: "keep", paid: "pay", said: "say", saw: "see", sold: "sell", spent: "spend", stood: "stand", thought: "think", threw: "throw", wore: "wear", wrote: "write", ate: "eat", drove: "drive", flew: "fly", forgot: "forget", grew: "grow", held: "hold", knew: "know", spoke: "speak", taught: "teach", woke: "wake", won: "win", bought: "buy", brought: "bring", built: "build", caught: "catch", chose: "choose", felt: "feel", heard: "hear", hid: "hide", blew: "blow", stuck: "stick", hung: "hang", laid: "lay", led: "lead", sent: "send", shook: "shake", stole: "steal", swore: "swear", tore: "tear", feet: "foot", men: "man", women: "woman", children: "child", people: "person" };
function headIdx(en, head) {
  const tok = plain(en).split(/\s+/).map(t => t.toLowerCase().replace(/[^a-z'-]/g, "").replace(/'s$/, "")), parts = head.toLowerCase().replace(/\.\.\.|[^a-z' -]/g, "").split(" ").filter(Boolean);
  const is = (t, p) => { if (!t) return false; if (t === p || HW_IRR[t] === p) return true; const e = p.slice(0, -1), l = p.slice(-1);
    return [p + "s", p + "es", p + "d", p + "ed", p + "ing", e + "ing", e + "ed", p + l + "ing", p + l + "ed", e + "ies", e + "ied", p + "ly", p + "r", p + "er"].includes(t) || (p.length > 4 && t.startsWith(p.slice(0, -2)) && t.length - p.length <= 4); };
  for (let i = 0; i + parts.length <= tok.length; i++) if (parts.every((p, k) => is(tok[i + k], p))) return new Set(parts.map((_, k) => i + k));
  /* the parts are apart ("turn it down"): mark each one that is not a small word */
  const small = new Set("a an the of for to on in up at with from out off down away over back be it".split(" ")), out = new Set();
  parts.forEach(p => { if (!small.has(p)) { const k = tok.findIndex((t, x) => !out.has(x) && is(t, p)); if (k >= 0) out.add(k); } });
  return out;
}
/* a sentence whose words light up while the model voice reads it, like a subtitle */
function kLine(en, head) {
  const mark = head ? headIdx(en, head) : null;
  const spans = plain(en).split(/\s+/).map((w, k) => h("span", { class: "kw" + (mark && mark.has(k) ? " hw" : "") }, w));
  const el = h("div", { class: "kline" }, spans.flatMap(s => [s, " "]));
  const clear = () => spans.forEach(s => s.classList.remove("on"));
  let run = 0;   // a reading that was cut off by the next one must not put the new one's lights out
  el.play = (rate, tap) => { const me = ++run; clear(); return Speech.say(en, { rate, tap, onword: i => { if (me === run) spans.forEach((s, k) => s.classList.toggle("on", k <= i)); }, onend: () => setTimeout(() => { if (me === run) clear(); }, 450) }); };
  return el;
}
/* ---------- when the phone gives no sound ---------- */
/* the browser built into another app (a link opened inside LINE, Facebook, Instagram ...). On Android these have no voice and no
   speech recognition, and many keep the microphone to themselves. */
const inApp = (() => {
  const ua = navigator.userAgent || "", m = ua.match(/\bLine\/|FBAN|FBAV|FB_IAB|Instagram|MicroMessenger|musical_ly|BytedanceWebview|TikTok/);
  return m ? { "Line/": "LINE", FBAN: "Facebook", FBAV: "Facebook", FB_IAB: "Facebook", Instagram: "Instagram", MicroMessenger: "微信" }[m[0]] || "TikTok" : /; wv\)/.test(ua) ? "其他 APP" : "";
})();
/* Shown once on a page, and only after a press. none: this browser has no voice. fail: the voice reported an error.
   quiet: it never answered. ask: the learner said there is no sound (a muted phone answers as if all were well). "": take it away. */
let soundTold = false;
function soundHelp(kind) {
  if (!kind) { soundTold = false; document.querySelectorAll(".helpbar").forEach(e => e.remove()); return; }
  if ((soundTold && kind !== "ask") || location.hash === "#sound") return; soundTold = true;
  document.querySelectorAll(".helpbar").forEach(e => e.remove());
  const say = { none: ["這個瀏覽器不能播放發音", inApp ? `這是 ${inApp} 的內建瀏覽器，請改用 Chrome 或 Safari 開啟。` : "請改用 Chrome 或 Safari 開啟。"], fail: ["手機唸不出這一句", "手機的朗讀功能回報錯誤，按「檢查」看怎麼處理。"],
    quiet: ["沒有聽到聲音？", "手機沒有回應朗讀指令，按「檢查」看怎麼處理。"], ask: ["聽不到聲音時", "iPhone 要關掉靜音模式；Android 把媒體音量調大。"] }[kind];
  const bar = h("div", { class: "helpbar", role: "status" }, bubIc("speaker", "mark"), h("div", { class: "grow" }, h("div", { class: "li-t" }, say[0]), h("div", { class: "li-s" }, say[1])),
    h("a", { class: "btn sm", href: "#sound" }, "檢查"), h("button", { class: "icon-btn plain", type: "button", "aria-label": "關閉提示", onclick: () => bar.remove() }, ic("x", 18)));
  document.body.append(bar);
}
/* said at the top of the home and welcome pages when this browser will get in the way of a lesson */
function envNote() {
  if (!inApp && Speech.has) return null;
  const url = location.origin + location.pathname, slot = h("div", { class: "row" });
  const copy = h("button", { class: "btn sm", type: "button", onclick: async () => {
    try { await navigator.clipboard.writeText(url); toast("已複製，貼到 Chrome 或 Safari 的網址列"); }
    catch (e) { const box = h("input", { type: "text", readonly: true, value: url, "aria-label": "這個 APP 的網址" }); fill(slot, box); box.focus(); box.select(); }
  } }, "複製網址");
  fill(slot, copy, h("a", { class: "btn sm", href: "#sound" }, "檢查聲音與麥克風"));
  return h("div", { class: "notice envnote" }, ic("alert", 18), h("div", { class: "col grow", style: "gap:8px" },
    h("div", null, inApp ? `你現在是在 ${inApp} 的內建瀏覽器裡，這裡${Speech.has ? "錄音和語音辨識常常不能用" : "不能播放英文發音，錄音也常常不能用"}。請點畫面角落的選單，選「用瀏覽器開啟」，改用 Chrome 或 Safari。` : "這個瀏覽器不能播放英文發音。請改用 Chrome（Android）或 Safari（iPhone）開啟。"), slot));
}
const kBtns = line => { const a = h("button", { class: "icon-btn", type: "button", "aria-label": "播放示範", onclick: () => playOn(a, line.play(1, true)) }, ic("speaker", 20)), b = h("button", { class: "icon-btn slow", type: "button", "aria-label": "慢速播放", onclick: () => playOn(b, line.play(.7, true)) }, "0.7×"); return [a, b]; };

/* ========== speech in ========== */
/* Three ways to answer a speaking task, best first:
   listen  the browser's speech recognition writes down what was said, and the line is scored;
   tape    no recognition here, or the phone refused it: the microphone records the learner, who plays the take back and
           compares it with the model. Typing the sentence still gets it scored;
   type    no microphone either. */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
const canTape = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
let srOff = "", srNet = 0, srNo = 0;   // srOff: why recognition was given up for this visit. srNet, srNo: times in a row its service could not be reached, or said "not allowed"
const micMode = () => SR && !srOff ? "listen" : canTape ? "tape" : "type";
/* one microphone at a time: a new take, leaving the page or putting the app away ends the one in progress */
const Mic = { end: null, stop() { const f = this.end; this.end = null; if (f) try { f(); } catch (e) { } } };
document.addEventListener("visibilitychange", () => { if (document.hidden) Mic.stop(); });
const MIC_NO = "麥克風沒有被允許。請到瀏覽器的網站設定把麥克風改成「允許」再試，或先用打字。", MIC_BUSY = "麥克風打不開，可能正被別的 APP 使用。關掉通話或錄音再試，或先用打字。";
const SR_WHY = { "not-allowed": MIC_NO, "audio-capture": MIC_BUSY, network: "語音辨識需要網路，現在連不上。確認網路後再試，或先用打字。", "no-speech": "沒聽到聲音。靠近手機再說一次。" };
/* is it the learner who blocked the microphone for this site? (where the browser can say) */
const micBlocked = async () => { try { return (await navigator.permissions.query({ name: "microphone" })).state === "denied"; } catch (e) { return false; } };
const micWhy = e => { const n = e && e.name; return n === "NotAllowedError" || n === "SecurityError" ? MIC_NO : n === "NotFoundError" || n === "OverconstrainedError" ? "找不到麥克風，請先用打字。" : MIC_BUSY; };
/* what a speaking step tells a learner whose browser cannot write down speech */
const micNote = () => { const m = micMode(); return m === "listen" ? null : note(m === "tape" ? "這個瀏覽器沒有語音辨識，改成錄音：按麥克風錄下自己的聲音，再按「聽我的錄音」和示範比一比。" : "這個瀏覽器不能使用麥克風。你仍然可以聽示範、大聲跟讀，再把句子打出來看分數。iPhone 請用 Safari，Android 請用 Chrome。", "mic"); };
/* onResult(text): what was heard or typed. opts: label; onTake() after a take was recorded (tape); onMode() when recognition was given up and
   the recorder changed its way; mode forces a way; noType leaves typing out; test keeps it out of the learning record */
function recorder(onResult, opts = {}) {
  const label = opts.label || "開始說";
  const live = h("div", { class: "live", "aria-live": "polite" });
  const input = h("input", { type: "text", placeholder: "打字輸入你說的英文", enterkeyhint: "send", autocapitalize: "off", autocomplete: "off", "aria-label": "打字輸入你說的英文" });
  const send = h("button", { class: "btn", type: "button", onclick: () => { const t = input.value.trim(); if (t) { onResult(t); input.value = ""; } } }, "送出");
  input.addEventListener("keydown", e => { if (e.key === "Enter") send.click(); });
  const typeRow = h("div", { class: "typerow" }, input, send), box = h("div", { class: "rec" });
  const cap = h("div", { class: "rec-cap" }, label), mic = h("button", { class: "mic", type: "button" });
  const keys = h("button", { class: "icon-btn", type: "button", "aria-label": "改用打字", onclick: () => { typeRow.hidden = !typeRow.hidden; if (!typeRow.hidden) input.focus(); } }, ic("keyboard", 20));
  let tick = null;
  /* the round button and its caption: waiting, or recording with a running clock. A take whose card has left the screen is ended. */
  const lit = on => {
    clearInterval(tick); mic.classList.toggle("on", on); fill(mic, ic(on ? "stop" : "mic", on ? 22 : 24)); mic.setAttribute("aria-label", on ? "停止" : label);
    cap.className = "rec-cap" + (on ? " on" : ""); cap.textContent = label;
    if (on) { const t0 = Date.now(), paintT = () => { if (!box.isConnected) return Mic.stop(); cap.textContent = "REC " + mmss((Date.now() - t0) / 1000); }; paintT(); tick = setInterval(paintT, 500); }
  };
  const row = () => h("div", { class: "rec-row" }, mic, h("div", { class: "rec-meta" }, cap, live), opts.noType ? null : keys), typing = opts.noType ? null : typeRow;
  const listen = () => {
    let r = null, hang = null;
    /* recognition is given up for this visit: this recorder changes to the next way now, the others when they are next built */
    const giveUp = err => {
      srOff = err; build();
      live.textContent = (err === "network" ? "連不上語音辨識的服務" : "這支手機現在不提供語音辨識") + (canTape ? "，改成錄音：按麥克風錄下來，再聽自己的聲音。" : "，請先用打字。");
      opts.onMode && opts.onMode();
    };
    const failed = err => {
      if (err === "aborted") { live.textContent = ""; return; }
      if (!err) { live.textContent = "沒有聽到內容。再按一次麥克風，說完再按停止。"; return; }
      if (err === "service-not-allowed" || err === "language-not-supported" || (err === "network" && ++srNet >= 2)) return giveUp(err);
      live.textContent = SR_WHY[err] || "語音辨識失敗，再試一次或改用打字。";
      if (err !== "no-speech") typeRow.hidden = false;
      /* some phones say "not allowed" when it is the recognition service they refuse and not the microphone: after two in a row,
         unless the learner has blocked the microphone, recording is tried instead */
      if (err === "not-allowed" && canTape && ++srNo >= 2) micBlocked().then(no => { if (!no && !r && box.isConnected && box.dataset.mode === "listen") giveUp(err); });
    };
    mic.onclick = () => {
      if (r) {
        const cur = r; try { cur.stop(); } catch (e) { }
        /* a recogniser that never says it has ended must not leave the button lit: after a while the take is closed by hand */
        clearTimeout(hang); hang = setTimeout(() => { if (r === cur) cur.force(); }, 5000);
        return;
      }
      Speech.stop(); Mic.stop();
      const me = r = new SR(); me.lang = "en-US"; me.interimResults = true; me.continuous = false; me.maxAlternatives = 1;
      let final = "", heard = "", err = "", forced = false, ended = false;
      const end = () => { try { me.abort(); } catch (e) { } };
      me.force = () => { forced = true; end(); setTimeout(() => me.onend(), 400); };
      /* the list is read from its start every time: some phones send a finished piece twice, and some never mark the last one finished */
      me.onresult = e => { let f = "", m = ""; for (let i = 0; i < e.results.length; i++) { const x = e.results[i]; if (!x || !x[0]) continue; if (x.isFinal) f += x[0].transcript + " "; else m += x[0].transcript; } final = f; heard = (f + m).trim(); live.textContent = heard; };
      me.onerror = e => { err = (e && e.error) || "error"; };
      me.onend = () => {
        if (ended) return; ended = true; clearTimeout(hang);
        if (r === me) r = null; if (Mic.end === end) Mic.end = null; lit(false);
        const t = final.trim() || (err === "aborted" && !forced ? "" : heard);
        if (!t) return failed(forced ? "" : err);
        srNet = srNo = 0; live.textContent = "你說：" + t; if (box.isConnected) onResult(t);
      };
      try { me.start(); } catch (e) { r = null; lit(false); live.textContent = "語音辨識啟動不了。再按一次，或改用打字。"; typeRow.hidden = false; return; }
      Mic.end = end; lit(true); live.textContent = "聆聽中，請說英文。說完再按一次。";
    };
    lit(false); fill(box, row(), typing); typeRow.hidden = true;
  };
  const tape = () => {
    let take = null, asking = false, url = "";
    const audio = new Audio();
    const hear = h("button", { class: "btn sm", type: "button", onclick: () => { Speech.stop(); try { audio.currentTime = 0; } catch (e) { } playOn(hear, new Promise(res => { audio.onended = audio.onpause = audio.onerror = res; audio.play().catch(res); })); } }, ic("play", 16), "聽我的錄音");
    const player = h("div", { class: "row rec-play", hidden: true }, hear, h("span", { class: "small muted" }, "和示範比一比"));
    mic.onclick = async () => {
      if (take) return take.stop();
      if (asking) return; asking = true;
      Speech.stop(); Mic.stop(); audio.pause(); live.textContent = "正在開啟麥克風…";
      let stream = null;
      try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e) { asking = false; live.textContent = micWhy(e); typeRow.hidden = false; return; }
      asking = false;
      const off = () => stream.getTracks().forEach(t => t.stop());
      if (!box.isConnected) return off();
      Mic.stop();   // a take that began somewhere else while the phone was asking for permission
      let mr = null; try { mr = new MediaRecorder(stream); } catch (e) { off(); live.textContent = "這個瀏覽器不能錄音，請先用打字。"; typeRow.hidden = false; return; }
      const chunks = []; let keep = true, over = false;
      const me = take = { stop() { try { if (mr.state !== "inactive") return mr.stop(); } catch (e) { } done(); } };
      const cut = setTimeout(() => me.stop(), 30000);   // a forgotten take ends by itself
      const end = () => { keep = false; done(); try { if (mr.state !== "inactive") mr.stop(); } catch (e) { } };
      function done() {   // the take is over, whoever ended it: the microphone is let go at once
        if (over) return; over = true; clearTimeout(cut); off(); if (take === me) take = null; if (Mic.end === end) Mic.end = null; lit(false); hear.disabled = false;
        if (!keep) { live.textContent = ""; return; }
        if (!chunks.length) { live.textContent = "沒有錄到聲音，再試一次。"; return; }
        if (url) URL.revokeObjectURL(url);
        const type = mr.mimeType || chunks[0].type; url = URL.createObjectURL(new Blob(chunks, type ? { type } : {})); audio.src = url; player.hidden = false;
        live.textContent = "錄好了。按「聽我的錄音」，和示範比一比。";
        if (!opts.test) { dayLog().sp++; save(); }
        if (box.isConnected && opts.onTake) opts.onTake();
      }
      mr.ondataavailable = e => { if (e.data && e.data.size) chunks.push(e.data); };
      mr.onstop = done; mr.onerror = () => { keep = false; done(); live.textContent = "錄音中斷了，再試一次。"; };
      try { mr.start(); } catch (e) { keep = false; done(); live.textContent = "這個瀏覽器不能錄音，請先用打字。"; typeRow.hidden = false; return; }
      Mic.end = end; lit(true); hear.disabled = true; live.textContent = "錄音中，請說英文。說完再按一次。";   // the take before this one cannot be played into the new one
    };
    lit(false); fill(box, row(), player, typing); typeRow.hidden = true;
  };
  const type = () => { fill(box, h("div", { class: "rec-cap" }, label), typeRow, live); typeRow.hidden = false; live.textContent = "這個瀏覽器不能使用麥克風，先用打字。"; };
  function build() { const m = opts.mode || micMode(); box.dataset.mode = m; (m === "listen" ? listen : m === "tape" ? tape : type)(); }
  build();
  return box;
}
const CONTR = Object.assign(Object.create(null), { "i'm": "i am", "you're": "you are", "he's": "he is", "she's": "she is", "it's": "it is", "we're": "we are", "they're": "they are", "that's": "that is", "what's": "what is", "there's": "there is", "here's": "here is", "isn't": "is not", "aren't": "are not", "wasn't": "was not", "weren't": "were not", "don't": "do not", "doesn't": "does not", "didn't": "did not", "can't": "can not", "cannot": "can not", "won't": "will not", "couldn't": "could not", "wouldn't": "would not", "shouldn't": "should not", "haven't": "have not", "hasn't": "has not", "i'll": "i will", "you'll": "you will", "we'll": "we will", "he'll": "he will", "she'll": "she will", "they'll": "they will", "it'll": "it will", "i'd": "i would", "you'd": "you would", "we'd": "we would", "he'd": "he would", "she'd": "she would", "they'd": "they would", "mustn't": "must not", "that'll": "that will", "i've": "i have", "you've": "you have", "we've": "we have", "they've": "they have", "let's": "let us", "where's": "where is", "who's": "who is", "how's": "how is", "gonna": "going to", "wanna": "want to", "gotta": "got to", "kinda": "kind of", "sorta": "sort of", "lemme": "let me", "gimme": "give me", "dunno": "do not know", "hadn't": "had not", "should've": "should have", "could've": "could have", "would've": "would have", "must've": "must have", "might've": "might have", "it'd": "it would", "that'd": "that would", "who'll": "who will", "there'll": "there will", "y'all": "you all", "c'mon": "come on", "ok": "okay" });
/* Speech recognition writes "7:30", "25", "$400", "3rd", "2,000,000" or "20s" where a lesson line says "seven thirty", "twenty-five",
   "four hundred dollars", "third", "two million" or "twenties". Both sides are folded into the same digits before they are compared. */
const NUMW = Object.assign(Object.create(null), { zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19, twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90 });
const ORDW = Object.assign(Object.create(null), { first: 1, second: 2, third: 3, fourth: 4, fifth: 5, sixth: 6, seventh: 7, eighth: 8, ninth: 9, tenth: 10, eleventh: 11, twelfth: 12, thirteenth: 13, fourteenth: 14, fifteenth: 15, sixteenth: 16, seventeenth: 17, eighteenth: 18, nineteenth: 19, twentieth: 20, thirtieth: 30 });
const DECW = Object.assign(Object.create(null), { twenties: "20s", thirties: "30s", forties: "40s", fifties: "50s", sixties: "60s", seventies: "70s", eighties: "80s", nineties: "90s" });
const ordSfx = n => n % 100 >= 11 && n % 100 <= 13 ? "th" : ["th", "st", "nd", "rd"][n % 10] || "th";
/* one written word → the lower-case tokens it is compared as ("I'd" → i would, "$4.50" → 4 50 dollars, "Wi-Fi." → wifi) */
const canon = w => w.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[’‘]/g, "'").replace(/(\d),(?=\d{3})/g, "$1").replace(/\$(\d[\d.]*)/, " $1 dollars ").replace(/(\d)%/, "$1 percent").replace(/(\d)°[cf]?/, "$1 degrees ").replace(/(\d{1,2}):00(?!\d)/, "$1 o'clock ").replace(/\b([ap])\.m\b\.?/, "$1m").replace(/(\d)([ap]m)\b/, "$1 $2").replace(/(\d0)'s\b/, "$1s").replace(/wi-?fi/, "wifi")
  .replace(/[^a-z0-9' ]+/g, " ").split(/\s+/).flatMap(x => (CONTR[x] || DECW[x] || x.replace(/'s$/, "")).split(" ")).map(x => x.replace(/^'+|'+$/g, "")).filter(Boolean);
/* W: the words as written, C: the tokens they are compared as, from: which written words each token came from */
function parse(str) {
  const W = plain(str).split(/\s+/).filter(Boolean), flat = [], at = [], C = [], from = [];
  W.forEach((w, k) => canon(w).forEach(t => { flat.push(t); at.push(k); }));
  flat.forEach((t, i) => { if (t === "used" && flat[i + 1] === "to") flat[i] = "use"; });   // "didn't use to" and "didn't used to" sound the same, so the phone may write either
  flat.forEach((t, i) => { if (t === "dollars" && (flat[i + 1] === "million" || flat[i + 1] === "billion") && /^\d+$/.test(flat[i - 1] || "")) { flat[i] = flat[i + 1]; flat[i + 1] = "dollars"; } });   // "$300 million" is read "300 million dollars"
  const big = w => w === "hundred" || w === "thousand" || w === "million" || w === "billion";
  const small = i => {   // a number below 100 that starts at flat[i]: [value, next index, is it an ordinal]
    const w = flat[i]; if (w === undefined) return null; if (w in ORDW) return [ORDW[w], i + 1, true]; if (!(w in NUMW)) return null;
    let v = NUMW[w], j = i + 1; const nx = flat[j];
    if (v >= 20 && nx !== undefined) { if (NUMW[nx] > 0 && NUMW[nx] < 10) { v += NUMW[nx]; j++; } else if (ORDW[nx] < 10) return [v + ORDW[nx], j + 1, true]; }
    return [v, j, false];
  };
  for (let i = 0; i < flat.length;) {
    const start = i; let v = null, ord = false; const r = small(i);
    if (r) [v, i, ord] = r;
    else if (/^\d+$/.test(flat[i]) && big(flat[i + 1])) v = +flat[i++];
    else if ((flat[i] === "a" || flat[i] === "an") && big(flat[i + 1])) { v = 1; i++; }
    else if (big(flat[i])) v = 1;
    if (v === null) { C.push(flat[i]); from.push([at[i]]); i++; continue; }
    const under = (lim, k) => { const t = small(flat[k] === "and" ? k + 1 : k); return t && t[0] < lim ? t : null; };   // "(and) twenty-five" after a hundred
    if (!ord && flat[i] === "hundred") { v *= 100; i++; const t = under(100, i); if (t) { v += t[0]; i = t[1]; ord = t[2]; } }
    if (!ord && flat[i] === "thousand") {
      v *= 1000; i++; const t = under(1000, i);
      if (t && !t[2] && flat[t[1]] === "hundred") { v += t[0] * 100; i = t[1] + 1; const u = under(100, i); if (u) { v += u[0]; i = u[1]; ord = u[2]; } }
      else if (t) { v += t[0]; i = t[1]; ord = t[2]; }
    }
    if (!ord && (flat[i] === "million" || flat[i] === "billion")) { v *= flat[i] === "million" ? 1e6 : 1e9; i++; }   // "two million" and "2,000,000"
    C.push(v + (ord ? ordSfx(v) : "")); from.push([...new Set(at.slice(start, i))]);
  }
  return { W, C, from };
}
const norm = s => parse(s).C;
/* compound words get written both ways ("checkup" / "check-up", "nonstop" / "non-stop", "log in" / "login"):
   what was heard is brought into the spelling of the target before the two are compared */
function joinLike(T, H) {
  const one = new Set(T), two = new Map(), out = [];
  for (let i = 0; i + 1 < T.length; i++) two.set(T[i] + T[i + 1], [T[i], T[i + 1]]);
  for (let j = 0; j < H.length; j++) {
    if (!one.has(H[j]) && two.has(H[j])) out.push(...two.get(H[j]));
    else if (j + 1 < H.length && one.has(H[j] + H[j + 1]) && !(one.has(H[j]) && one.has(H[j + 1]))) out.push(H[j] + H[++j]);
    else out.push(H[j]);
  }
  return out;
}
function scoreSpeech(target, heard) {
  const P = parse(target), T = P.C, H = joinLike(T, norm(heard)), n = T.length, m = H.length;
  const dp = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) dp[i][j] = T[i] === H[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const hit = new Array(n).fill(false); let i = 0, j = 0;
  while (i < n && j < m) { if (T[i] === H[j]) { hit[i] = true; i++; j++; } else if (dp[i + 1][j] >= dp[i][j + 1]) i++; else j++; }
  /* a written word counts as said when every token it turned into was heard; a word that is only punctuation has no verdict */
  const said = P.W.map((_, k) => { const js = P.from.map((f, x) => f.includes(k) ? x : -1).filter(x => x >= 0); return js.length ? js.every(x => hit[x]) : null; });
  return { score: n ? clamp(Math.round(100 * dp[0][0] / Math.max(n, m * .85)), 0, 100) : 0, W: P.W, said };
}
function scoreView(target, heard) {
  const r = scoreSpeech(target, heard), lab = r.score >= 85 ? ["good", "很棒！"] : r.score >= 60 ? ["", "不錯，再一次會更好"] : ["bad", "先聽示範再說一次"];
  recSpeak(r.score); dayLog().sp++; save();
  return h("div", { class: "scorebox" }, h("div", { class: "row" }, h("span", { class: "score " + lab[0] }, r.score, h("small", null, "分")), h("span", { class: "small muted" }, lab[1])),
    h("div", null, r.W.map((w, k) => [h("span", { class: r.said[k] === null ? "" : r.said[k] ? "w-ok" : "w-miss" }, w), " "])));
}

/* ========== data ========== */
const APP_VER = 124;
let INDEX = null; const BATCH = {};
async function loadIndex() { INDEX = await (await fetch("data/index.json?t=" + Date.now(), { cache: "no-store" })).json(); }
async function stageData(id) {
  const meta = INDEX.stages.find(s => s.id === id); if (!meta || !meta.file) return null;
  if (!BATCH[meta.file]) BATCH[meta.file] = await (await fetch("data/" + meta.file + "?a=" + (INDEX.app || 0), { cache: "no-cache" })).json();
  const raw = BATCH[meta.file].find(s => s.id === id);
  return raw ? JSON.parse(personal(JSON.stringify(raw))) : null;
}
const released = () => INDEX.stages.filter(s => s.file).length;
const lessonNo = id => "LESSON " + String(id).padStart(3, "0");
/* the course keeps British, American and Canadian accents; MIX is a film with both British and American speakers */
const ACC = { US: "美式", UK: "英式", CA: "加拿大", MIX: "英式和美式" };
const CAT = { movie: "電影", tv: "影集", talk: "演講與訪談", news: "新聞報導", street: "街訪", accent: "口音課", lesson: "真人教學", vlog: "生活紀錄" };
const LVL = { A1: "入門・初級", A2: "基礎", B1: "中級", B2: "中高級", C1: "高級" };
const accPill = a => a ? h("span", { class: "pill" }, h("span", { class: "mono" }, a), ACC[a] || "") : null;

/* ========== video stills & player ========== */
/* a still from the video: try the wide HD frame first, fall back to the small one, vanish if neither loads */
function thumb(yt, big) {
  const img = h("img", { alt: "", loading: "lazy", decoding: "async" }), small = `https://i.ytimg.com/vi/${yt}/mqdefault.jpg`;
  img.onerror = () => { if (img.dataset.fb) { img.remove(); return; } img.dataset.fb = 1; img.src = small; };
  if (big) img.onload = () => { if (!img.dataset.fb && img.naturalWidth < 200) { img.dataset.fb = 1; img.src = small; } };
  img.src = big ? `https://i.ytimg.com/vi/${yt}/hq720.jpg` : small;
  return img;
}
/* a small picture for a lesson or clip: the video still, or (no verified video yet) the lesson number on its theme's colour grade */
const still = (yt, tag, theme) => h("div", { class: "lthumb" + (yt ? "" : " none"), style: yt ? null : toneStyle(theme) }, yt ? thumb(yt) : null, tag ? h("span", { class: "n" }, tag) : null, !yt && theme ? h("span", { class: "th" }, ic(THEME_IC[theme] || "bookmark", 14)) : null);
/* the YouTube player script. A load that fails (no network, a browser that blocks youtube.com) is reported, and the next player tries again */
let ytReady = null;
function loadYT() {
  if (ytReady) return ytReady;
  const p = ytReady = new Promise((res, rej) => {
    if (window.YT && window.YT.Player) return res(window.YT);
    const s = document.createElement("script"), fail = () => { clearTimeout(t); if (ytReady === p) ytReady = null; s.remove(); rej(new Error("youtube")); }, t = setTimeout(fail, 15000);
    window.onYouTubeIframeAPIReady = () => { clearTimeout(t); res(window.YT); };
    s.src = "https://www.youtube.com/iframe_api"; s.onerror = fail; document.head.append(s);
  });
  return p;
}
const YT_WHY = { 2: "這支影片的設定有誤", 5: "這支影片在這個瀏覽器播放不了", 100: "這支影片已經被移除或改成不公開", 101: "影片的擁有者不讓它在其他網站播放", 150: "影片的擁有者不讓它在其他網站播放", 153: "YouTube 播放器拒絕在這裡播放" };
const ytLink = (c, cls) => h("a", { class: cls || "ytl", href: `https://www.youtube.com/watch?v=${c.yt}` + (c.start ? `&t=${Math.floor(c.start)}s` : ""), target: "_blank", rel: "noopener" }, "到 YouTube 觀看", ic("out", 15));
function clipPlayer(clips, onWatched, need = 3) {
  const holder = h("div", { id: "yt-" + Math.random().toString(36).slice(2) });
  const frame = h("div", { class: "video" }, holder);
  const info = h("div", { class: "col", style: "gap:8px" });
  const trouble = h("div");   // what to do when the picture does not come
  const list = h("div", { class: "cliplist", hidden: clips.length < 2 || null });
  let player = null, cur = 0, alive = false, slow = null; const watched = new Set();
  const rateBtns = [[.75, "慢速 0.75×"], [1, "正常 1×"]].map(([r, t]) => h("button", { type: "button", class: r === 1 ? "on" : "", onclick: e => { if (player && player.setPlaybackRate) player.setPlaybackRate(r); rateBtns.forEach(b => b.classList.toggle("on", b === e.currentTarget)); } }, t));
  const ctl = h("div", { class: "row", style: "justify-content:space-between" }, h("div", { class: "seg-ctl", role: "group", "aria-label": "播放速度" }, rateBtns),
    h("button", { class: "btn sm", type: "button", onclick: () => { if (player && player.seekTo) { player.seekTo(clips[cur].start || 0, true); player.playVideo(); } } }, ic("refresh", 16), "重看片段"));
  const paintList = () => fill(list, ...clips.map((c, i) => h("button", { class: "clipitem" + (i === cur ? " on" : ""), type: "button", onclick: () => select(i) },
    still(c.yt, c.end ? mmss(c.end - (c.start || 0)) : null), h("div", { style: "min-width:0" }, h("div", { class: "t" }, c.title), h("div", { class: "c" }, c.ch)), h("span", { class: "state" + (watched.has(i) ? " done" : "") }, ic(watched.has(i) ? "check" : "play", 16)))));
  const paintInfo = () => {
    const c = clips[cur];
    fill(info, h("div", { class: "row", style: "gap:8px" }, h("span", { class: "eyebrow" }, (clips.length > 1 ? `CLIP ${cur + 1}/${clips.length} · ` : "") + c.ch), accPill(c.acc)), h("div", { class: "ptitle" }, c.title),
      c.focus ? h("div", { class: "focus-note" }, ic("ear", 18), h("div", null, hintParts(c.focus).map(([l, t]) => h("div", { class: "fp" + (l === "看點" ? "" : l[0] === "注" ? " fp-note" : " fp-task") }, h("strong", null, l + "　"), t)))) : null,
      h("div", { class: "small muted" }, "影片點了沒反應？", ytLink(c)));
  };
  function select(i) {
    cur = i; paintList(); paintInfo(); trouble.replaceChildren(); const c = clips[i];
    if (player && player.loadVideoById) player.loadVideoById({ videoId: c.yt, startSeconds: c.start || 0, endSeconds: c.end || undefined });
  }
  const warn = msg => fill(trouble, note([msg, "可以先", ytLink(clips[cur]), "，看完再回來繼續。"], "alert"));
  function boot() {
    alive = false; player = null; fill(frame, holder); trouble.replaceChildren(); clearTimeout(slow);
    /* the script came but the picture did not: a slow line, or a browser that keeps YouTube's player out */
    slow = setTimeout(() => { if (!alive && frame.isConnected) warn("影片還沒載入，可能是網路比較慢，或這個瀏覽器擋住了 YouTube 播放器。"); }, 12000);
    loadYT().then(YT => {
      const c = clips[cur], up = () => { if (!alive) { alive = true; clearTimeout(slow); trouble.replaceChildren(); } };
      player = new YT.Player(holder.id, {
        videoId: c.yt, host: "https://www.youtube-nocookie.com",
        playerVars: { start: c.start || 0, end: c.end || undefined, cc_load_policy: 1, cc_lang_pref: "en", hl: "zh-TW", playsinline: 1, rel: 0, modestbranding: 1 },
        events: {
          onReady: up,
          onStateChange: e => { up(); if (e.data === 0 || e.data === 1) { if (e.data === 0) { watched.add(cur); paintList(); if (watched.size >= Math.min(need, clips.length)) onWatched(); } studying = true; } },
          onError: e => { alive = true; clearTimeout(slow); warn(`${YT_WHY[e.data] || "這支影片現在播放不了"}（代碼 ${e.data}）。`); }
        }
      });
    }).catch(() => {
      clearTimeout(slow);
      fill(frame, h("div", { class: "vfail" }, h("div", null, "影片播放器載入不了，請確認網路。"), h("div", { class: "row", style: "justify-content:center" }, h("button", { class: "btn sm", type: "button", onclick: boot }, ic("refresh", 16), "再試一次"), ytLink(clips[cur], "btn sm"))));
    });
  }
  paintList(); paintInfo(); boot();
  const root = h("div", { class: "col", style: "gap:12px" }, frame, ctl, trouble, info, list);
  root.stop = () => { clearTimeout(slow); try { player && player.pauseVideo(); } catch (e) { } };
  return root;
}

/* ========== router ========== */
const TABS = [["home", "home", "今日"], ["map", "map", "課程"], ["words", "book", "單字"], ["lib", "film", "影片庫"], ["report", "chart", "紀錄"]];
let leave = [], wantStep = "";   // wantStep: the step the next lesson opens on (a press on a film frame asks for the video)
const firstRun = () => !S.ob && !S.placed && S.stage === 1 && !Object.keys(S.done).length && !Object.keys(S.prog).length && !Object.keys(S.words).length;
function paintChrome() {
  const n = streak(), el = $("#streak"); if (!el) return;
  el.className = "chip" + (n ? " hot" : ""); fill(el, ic("flame", 16), String(n)); el.setAttribute("aria-label", `連續學習 ${n} 天`);
}
function route() {
  leave.forEach(f => { try { f(); } catch (e) { } }); leave = []; Speech.stop(); Mic.stop(); studying = false;
  document.querySelectorAll(".helpbar").forEach(e => e.remove()); soundTold = false;
  const want = wantStep; wantStep = "";
  let v = (location.hash || "#home").slice(1); const app = $("#app"); app.replaceChildren();
  if (v === "home" && firstRun()) v = "welcome";
  const m = v.match(/^stage-(\d+)$/), game = v.match(/^play-([a-z]+)$/);
  const tabOf = m ? "map" : game ? "words" : ({ review: "words", weak: "words", vtest: "words", wordlist: "words", play: "words", placement: "home", welcome: "home", plan: "home", awards: "report", me: "", credits: "", sound: "" }[v] ?? v);
  document.body.classList.toggle("focus", !!m || !!game || v === "placement" || v === "welcome");
  fill($("#nav"), ...TABS.map(([k, icn, t]) => h("a", { href: "#" + k, "aria-current": tabOf === k ? "page" : null }, ic(icn, 22), h("span", null, t))));
  paintChrome();
  if (m) return lessonView(app, +m[1], want);
  if (game) return gameView(app, game[1]);
  ({ play: playView, awards: awardsView, sound: soundView, home: homeView, map: mapView, words: wordsView, review: reviewView, weak: weakView, vtest: vtestView, wordlist: wordListView, lib: libView, report: reportView, plan: planView, me: meView, credits: creditsView, placement: placementView, welcome: welcomeView }[v] || homeView)(app);
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", route);
const secH = (title, href, label) => h("div", { class: "sec-h" }, h("h2", null, title), href ? h("a", { class: "small muted", href, style: "font-weight:700;text-decoration:none" }, label) : null);
const backLink = (href, label) => h("a", { class: "back", href }, ic("left", 16), label);

/* ========== welcome (first run) ========== */
/* the mark: your speech bubble (signal orange, squared corner like the chat bubbles) holding a play triangle, over two subtitle lines */
function brandMark() {
  const s = document.createElementNS(NS, "svg"); s.setAttribute("viewBox", "0 0 64 64"); s.setAttribute("aria-hidden", "true");
  s.innerHTML = '<rect width="64" height="64" rx="15" fill="#0D1420"/><path d="M17.5 13h29a6.5 6.5 0 0 1 6.5 6.5v18a1.5 1.5 0 0 1-1.5 1.5h-34a6.5 6.5 0 0 1-6.5-6.5v-13a6.5 6.5 0 0 1 6.5-6.5z" fill="#FF6A1F"/><path d="M27.5 19.8v12.400l11-6.200z" fill="#0D1420"/><rect x="11" y="45" width="27" height="5.500" rx="2.750" fill="#F4F6F9"/><rect x="42" y="45" width="11" height="5.500" rx="2.750" fill="#FFD84A"/>';
  return s;
}
/* a field for the learner's English name; onChange fires with every valid edit */
function nameField(onChange) {
  const input = h("input", { type: "text", placeholder: "例如 Alex", maxlength: 24, autocapitalize: "words", autocomplete: "given-name", spellcheck: "false", "aria-label": "你的英文名字", value: S.settings.name || "" });
  const msg = h("div", { class: "small muted" }, "自我介紹和訂位的句子會用你的名字，之後可以改。");
  input.oninput = () => { const good = setName(input.value); input.classList.toggle("bad", !good); msg.textContent = good ? "自我介紹和訂位的句子會用你的名字，之後可以改。" : "請用英文字母，例如 Alex 或 Mei Lin。"; if (good && onChange) onChange(); };
  return { input, msg };
}
function welcomeView(app) {
  const go = hash => { S.ob = 1; S.settings.nameAsked = 1; save(); if (location.hash === "#" + hash) route(); else location.hash = hash; };
  const feat = (icn, t, s) => h("div", { class: "feat" }, bubIc(icn), h("div", null, h("div", { class: "li-t" }, t), h("div", { class: "li-s" }, s)));
  const m = INDEX.stages[0] || {}, en = h("div", { class: "sub-en" }), zh = h("div", { class: "sub-zh" });
  const paintSub = () => { if (m.k) { en.textContent = personal(m.k[0]); zh.textContent = personal(m.k[1]); refitWords(); } };
  const nf = nameField(paintSub); paintSub();
  app.append(h("div", { class: "welcome view" },
    h("div", { class: "col", style: "gap:16px" },
      h("div", { class: "brand" }, brandMark(), h("b", null, BRAND.en), BRAND.zh),
      envNote(),
      (f => m.v ? fitPlay(f) : f)(h(m.v ? "button" : "div", { class: "frame solo" + (m.v ? " tap" : ""), type: m.v ? "button" : null, "aria-label": m.v ? "播放第 1 課的影片" : null, onclick: m.v ? () => { S.ob = 1; S.settings.nameAsked = 1; save(); watch(1); } : null }, m.v ? thumb(m.v, true) : null,
        h("div", { class: "frame-top" }, h("span", { class: "tag mono" }, "LESSON 001"), m.vd ? h("span", { class: "tag mono" }, ic("play", 11), mmss(m.vd)) : null),
        m.v ? playMark() : null,
        m.k ? h("div", { class: "subs" }, en, zh) : null)),
      h("div", { class: "col", style: "gap:6px" }, h("div", { class: "eyebrow" }, `${INDEX.stages.length} LESSONS · A1 TO C1`), h("h1", null, "每天一部真人影片，", h("br"), "把英文說出口")),
      h("label", { class: "col", style: "gap:6px" }, h("span", { class: "li-t" }, "你的英文名字"), nf.input, nf.msg),
      h("div", { class: "col", style: "gap:12px" },
        feat("clip", "只有真人，沒有動畫", "電影、影集和街頭訪問的真實對話。" + (INDEX.stages.some(s => !s.v) ? `目前 ${INDEX.stages.filter(s => s.v).length} 課有影片，其餘陸續補上。` : "")),
        feat("mic", "每課都要開口", "說完馬上看到哪個字沒說清楚。"),
        feat("layers", "學過的字自動安排複習", "隔幾天再出現，答錯的馬上排回來。"))),
    h("div", { class: "col" },
      h("button", { class: "btn primary big", type: "button", onclick: () => go("placement") }, "先測我的程度", h("span", { class: "mono", style: "opacity:.7" }, "5 MIN")),
      h("button", { class: "btn ghost", type: "button", onclick: () => go("home") }, "直接從第 1 課開始"))));
}

/* ========== coach: what needs attention ========== */
function coach(sc) {
  const out = [], t = today(), weak = weakWords(), mins = Math.floor(S.mins[t] || 0), goal = sc.p.min, drift = planDrift(sc);
  const mine = id => sc.day.it.some(([x, ks]) => x === id && ks.some(k => stepOpen(id, k)));   // on today's plan, just above this card
  const open = Object.keys(S.prog).map(Number).filter(id => S.prog[id].length && (!S.done[id] || S.prog[id].length < (S.done[id].of || 0)) && !mine(id)).sort((a, b) => a - b);
  /* the words that are due are on today's plan, just above this card */
  if (drift >= 2) out.push(["warn", "calendar", `進度比計劃晚 ${drift} 天`, `照現在的節奏，${dateZh(sc.eta)}${goalDone(sc.p)}。`, "#plan", "看計劃"]);
  if (weak.length) out.push(["warn", "alert", `${weak.length} 個單字常常答錯`, `${weak.slice(0, 4).map(k => S.words[k].w).join("、")}${weak.length > 4 ? "…" : ""}。這些需要再多花一點時間。`, "#weak", "加強"]);
  open.slice(0, 2).forEach(id => { const st = INDEX.stages[id - 1]; out.push(["warn", "bookmark", `第 ${id} 課「${st.t}」`, S.done[id] ? `有跳過的步驟還沒補（完成 ${S.prog[id].length}/${S.done[id].of} 步）。` : `還沒上完，已完成 ${S.prog[id].length} 步。`, "#stage-" + id, "去補完"]); });
  /* a film that was added to a lesson after the learner had finished it: the video step is new to them and nothing else would say so.
     The lesson then opens straight on that step, because it is the only one left open. */
  const late = INDEX.stages.filter(st => st.v && S.done[st.id] && (S.prog[st.id] || []).length && !S.prog[st.id].includes("video") && !open.includes(st.id)).map(st => st.id);
  if (late.length) out.push(["", "clip", late.length > 1 ? `${late.length} 課補上了真人影片` : `第 ${late[0]} 課補上了真人影片`, late.length > 1 ? `都是你上完之後才加進來的，先從第 ${late[0]} 課看起。` : "是你上完這一課之後才加進來的，回去看一下。", "#stage-" + late[0], "去看"]);
  const hasHistory = Object.keys(S.mins).some(d => d < t && S.mins[d] >= 5);
  if (hasHistory && !(S.mins[addDays(t, -1)] >= 5) && !restDay(addDays(t, -1))) out.push(["warn", "calendar", "昨天沒有學習", mins >= 5 ? "連續天數中斷了，從今天重新開始累積。" : "連續天數中斷了。今天上一課，重新開始累積。", null]);
  const skills = [["vocab", "單字"], ["listen", "聽力"], ["grammar", "文法"], ["phrase", "片語"]].map(([k, n]) => [n, pct(k), S.skill[k][1]]).filter(x => x[2] >= 10 && x[1] < 70).sort((a, b) => a[1] - b[1]);
  if (skills.length) out.push(["", "target", `${skills[0][0]}正確率 ${skills[0][1]}%，目前最弱`, "做題目時放慢，答錯的題目看完說明再往下。", null]);
  const sp = S.skill.speak; if (sp[1] >= 8 && sp[0] / sp[1] < 65) out.push(["", "mic", `跟讀平均 ${Math.round(sp[0] / sp[1])} 分`, "先按 0.7× 慢速聽，再一句一句跟著說。", null]);
  const lastVt = S.vt[S.vt.length - 1];
  if (Object.keys(S.done).length >= 3 && (!lastVt || lastVt.d <= addDays(t, -30))) out.push(["", "aa", lastVt ? "該再測一次單字量了" : "測一次單字量", lastVt ? "距離上次測驗已經一個月，看看進步多少。" : "約 8 分鐘，了解你大約認識多少英文單字。", "#vtest", "去測驗"]);
  if (mins > 0 && mins < goal && shareLeft(sc.day.it)) out.push(["", "clock", `今天已學 ${mins} 分鐘`, `離今天的 ${goal} 分鐘還差 ${goal - mins} 分鐘。`, null]);
  return out;
}
function coachCard(items) {
  if (!items.length) return h("section", { class: "sec" }, secH("教練提醒"), h("div", { class: "list" }, h("div", null, bubIc("check", "good"), h("div", { class: "grow" }, h("div", { class: "li-t" }, "目前沒有落後的地方"), h("div", { class: "li-s" }, "照今天的課程走就好。")))));
  return h("section", { class: "sec" }, secH("教練提醒"), h("div", { class: "list" }, ...items.map(([k, icn, t, s, href, label]) => h(href ? "a" : "div", { href, class: "coach " + k }, bubIc(icn, k), h("div", { class: "grow" }, h("div", { class: "li-t" }, t), h("div", { class: "li-s" }, s)), href ? h("span", { class: "pill sig" }, label) : null))));
}

/* ========== home ========== */
const THEME_IC = { 社交: "users", 日常: "sun", 家庭: "home", 學校: "school", 美食: "food", 健康: "health", 居家: "sofa", 旅遊: "travel", 運動: "sport", 購物: "bag", 職場: "work", 娛樂: "ticket", 科技: "phone", 文化: "globe", 時事: "news", 檢核: "clipboard" };
const themePill = t => t ? h("span", { class: "pill" }, ic(THEME_IC[t] || "bookmark", 14), t) : null;
/* every theme has its own colour grade [hue, saturation], used wherever a lesson has no video still to show: frames, thumbnails, theme tiles */
const THEME_TONE = { 社交: [322, 38], 職場: [218, 42], 旅遊: [202, 55], 娛樂: [2, 48], 時事: [215, 14], 美食: [28, 55], 日常: [178, 42], 文化: [44, 48], 健康: [150, 40], 購物: [272, 38], 科技: [240, 42], 居家: [75, 32], 運動: [115, 36], 家庭: [300, 32], 學校: [250, 38], 檢核: [220, 9] };
const toneStyle = t => { const [hue, sat] = THEME_TONE[t] || [218, 30]; return `--p1:hsl(${hue},${sat}%,36%);--p2:hsl(${hue},${sat + 6}%,17%)`; };
const no3 = id => String(id).padStart(3, "0");
/* the film frame of a lesson. With a verified video it shows the still; without one it becomes a poster: the theme's colour grade,
   the lesson number as the picture, and the lesson's key line as the subtitle. o: { yt, ch, dur, line, solo, tag } override what the index knows.
   o.play: what a press on the frame does. A frame that plays is a button with a play mark in the middle; without o.play, or without a video, it is a picture. */
function lessonFrame(meta, o = {}) {
  const yt = "yt" in o ? o.yt : meta.v, ch = o.ch || meta.vc, dur = "dur" in o ? o.dur : meta.vd, line = o.line || meta.k, tap = yt && o.play;
  const f = h(tap ? "button" : "div", { class: "frame" + (o.solo ? " solo" : "") + (yt ? "" : " poster") + (tap ? " tap" : ""), style: yt ? null : toneStyle(meta.theme), type: tap ? "button" : null, "aria-label": tap ? "播放這一課的影片" : null, onclick: tap || null },
    yt ? thumb(yt, true) : h("span", { class: "poster-no", "aria-hidden": "true" }, no3(meta.id)),
    h("div", { class: "frame-top" }, h("span", { class: "tag" }, yt ? ch : o.tag || "真人影片準備中"),
      yt ? (dur ? h("span", { class: "tag mono" }, ic("play", 11), mmss(dur)) : null) : meta.theme ? h("span", { class: "tag" }, ic(THEME_IC[meta.theme] || "bookmark", 13), meta.theme) : null),
    tap ? playMark() : null,
    line ? h("div", { class: "subs" }, h("div", { class: "sub-en" }, personal(line[0])), h("div", { class: "sub-zh" }, personal(line[1]))) : null);
  return tap ? fitPlay(f) : f;
}
const playMark = () => h("span", { class: "frame-play", "aria-hidden": "true" }, ic("play", 30));
/* open a lesson straight on its video */
const watch = id => { wantStep = "video"; if (location.hash === "#stage-" + id) route(); else location.hash = "stage-" + id; };
const stat = (v, t, icn, kind) => h("div", { class: "stat" }, bubIc(icn, kind), h("div", null, h("span", { class: "num" }, v), h("span", { class: "small" }, t)));
const isDone = id => !!S.done[id];
const vhist30 = () => { const days = Array.from({ length: 30 }, (_, i) => addDays(today(), i - 29)); let prev = 0; return { days, vals: days.map(d => (prev = S.vhist[d] != null ? S.vhist[d] : prev)) }; };
/* sparkline of learned words: area + line + emphasised endpoint, one shared scale */
function spark(vals, label) {
  const W = 240, H = 56, max = Math.max(4, ...vals), x = i => 3 + i * (W - 6) / (vals.length - 1), y = v => H - 5 - v / max * (H - 12);
  const svg = svgEl("svg", { viewBox: `0 0 ${W} ${H}`, class: "spark", role: "img", "aria-label": label, preserveAspectRatio: "none" });
  const line = vals.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(" ");
  svg.append(svgEl("path", { d: `${line} L${x(vals.length - 1)} ${H} L${x(0)} ${H} Z`, fill: "var(--good-soft)", stroke: "none" }), svgEl("path", { d: line, fill: "none", stroke: "var(--good)", "stroke-width": 2, "stroke-linejoin": "round", "vector-effect": "non-scaling-stroke" }));
  return svg;
}
/* what a lesson holds, in two lines: the counts, then its grammar point */
const inside = m => m.c ? h("div", { class: "inside" },
  h("div", { class: "inside-n" }, h("span", null, ic("aa", 15), `${m.c[0]} 個單字`), h("span", null, ic("quote", 15), `${m.c[1]} 個片語`), m.c[2] ? h("span", null, ic("chat", 15), `${m.c[2]} 回合對話`) : null),
  m.g ? h("div", { class: "inside-g" }, ic("pattern", 15), h("span", null, nb(m.g))) : null) : null;
const knownWord = (id, w) => { const v = S.words[id + ":" + w]; return !!v && v.b >= 3; };
/* who took a word's photograph and under which licence, set small under the picture */
const photoCredit = ph => h("div", { class: "credit" }, ph.ai ? h("span", null, "AI 生成圖片") : [h("span", null, "PHOTO"), h("span", null, ph.by), h("span", null, ph.lic)]);
/* the lesson's row for a word in the word book ("3:menu"): its example with the Chinese, and its photograph if it has one.
   A word the learner wrote down from a video ("mine:...") has none. */
async function wordRow(key) {
  try { const i = key.indexOf(":"), s = await stageData(+key.slice(0, i)); return s ? s.w.find(w => w[0] === key.slice(i + 1)) || null : null; } catch (e) { return null; }
}
/* a word of the lesson as a small card: tap to hear it. A word already in long-term memory carries a tick.
   still: the lesson has photographs, so its cards are stills, the word and its meaning set as the subtitle
   (a word whose photograph is still to come gets the lesson's colour instead) */
function wordCard(id, w, still, theme) {
  const known = knownWord(id, w[0]), ph = still && w[5];
  const el = h("button", { class: "wcard" + (known ? " known" : "") + (still ? " pic" : ""), type: "button", style: still && !ph ? toneStyle(theme) : null, "aria-label": `${w[0]}，${w[2]}。播放發音`, onclick: () => { playOn(el, Speech.say(w[0], { tap: true })); anim(el, "pop"); } },
    ph ? h("img", { src: "img/w/" + ph.f, alt: "", loading: "lazy", decoding: "async", style: ph.at ? "object-position:" + ph.at : null }) : null,
    h("span", { class: "wcard-top" }, h("span", { class: "pos" }, w[1]), ic(known ? "check" : "speaker", 14)),
    fitSmall(h("span", { class: "wcard-w" }, w[0]), still ? 2 : 0), h("span", { class: "wcard-z" }, w[2]));
  return el;
}
/* this week, Monday first: one bar per day, full height at the plan's minutes a day */
function weekBars() {
  const goal = goalMin(), dow = (new Date().getDay() + 6) % 7, vals = Array.from({ length: 7 }, (_, i) => Math.round(S.mins[addDays(today(), i - dow)] || 0));
  const n = vals.filter(v => v >= 5).length, sum = vals.reduce((a, b) => a + b, 0);
  return h("div", { class: "week" },
    h("div", { class: "week-h" }, h("span", { class: "li-t" }, "本週"), h("span", { class: "mono muted" }, `${n} 天 · ${sum} 分鐘`)),
    h("div", { class: "week-bars", role: "img", "aria-label": "本週一到週日每天學習的分鐘數：" + vals.join("、") },
      vals.map((v, i) => h("div", { class: "wb" + (v ? " has" : "") + (i === dow ? " today" : "") }, h("i", { style: `height:${Math.max(4, Math.min(v, goal) / goal * 44)}px` }), h("span", null, "一二三四五六日"[i])))));
}
/* coming attractions: the next lessons, each with the day the study plan starts it on (a lesson beyond the plan's goal has no day) */
function nextStrip(fromId, sc) {
  const items = INDEX.stages.filter(s => s.id > fromId).slice(0, 6); if (!items.length) return null;
  return h("section", { class: "sec" }, secH("接下來的課", "#map", "全部課程"),
    h("div", { class: "hscroll" }, items.map(s => h("div", { class: "ncard" },
      still(s.v, no3(s.id), s.theme),
      h("div", { class: "when" }, (sc.by[s.id] ? dayName(sc.by[s.id][0]) + " · " : "") + s.lv),
      h("div", { class: "lt" }, s.t),
      h("div", { class: "ls" }, ic(THEME_IC[s.theme] || "bookmark", 13), h("b", null, s.theme), h("span", null, s.file ? `約 ${s.min} 分鐘` : "製作中"))))));
}
/* the level pass: where the learner stands on the ten levels, drawn as a ticket with the lesson number on its stub */
function passCard() {
  const total = INDEX.stages.length, id = Math.min(S.stage, total), cur = INDEX.levels.findIndex(L => id >= L.from && id <= L.to), L = INDEX.levels[cur], next = INDEX.levels[cur + 1];
  const doneAll = Object.keys(S.done).length;
  return h("a", { class: "pass", href: "#map", "aria-label": `學習旅程：目前在 ${L.lv}，第 ${id} 課，全部 ${total} 課，已完成 ${doneAll} 課` },
    h("div", { class: "pass-main" },
      h("div", { class: "eyebrow" }, "LEVEL PASS · 目前等級"),
      h("div", { class: "pass-lv" + (L.lv.length > 3 ? " long" : "") }, h("span", { class: "num" }, L.lv), h("div", { style: "min-width:0" }, h("b", null, L.name), h("span", null, `第 ${L.from} 到 ${L.to} 課`))),
      h("div", { class: "track" }, INDEX.levels.map((x, i) => { const n = INDEX.stages.filter(s => s.id >= x.from && s.id <= x.to && S.done[s.id]).length; return h("i", { class: i === cur ? "cur" : i < cur ? "past" : "" }, h("b", { style: `width:${n / (x.to - x.from + 1) * 100}%` })); })),
      h("div", { class: "track-cap" }, `已完成 ${doneAll} 課` + (S.stage > total ? "，你已經走到終點" : next ? `，再 ${L.to - id + 1} 課升上 ${next.lv}` : `，還有 ${L.to - id + 1} 課到終點`))),
    h("div", { class: "pass-stub" }, h("span", { class: "eyebrow" }, "LESSON"), h("span", { class: "num" }, no3(id)), h("span", { class: "mono" }, "/ " + total)));
}
/* how firmly the word book is remembered, from just learned to long-term (boxes 0, 1-2, 3-4, 5-6) */
const MEM = ["剛學", "複習中", "熟記", "牢記"], memOf = v => v.b <= 0 ? 0 : v.b <= 2 ? 1 : v.b <= 4 ? 2 : 3;
function memBar() {
  const n = [0, 0, 0, 0]; Object.values(S.words).forEach(v => n[memOf(v)]++);
  if (!n.some(Boolean)) return null;
  const names = MEM;
  return h("div", { class: "col", style: "gap:7px" }, h("div", { class: "mem", role: "img", "aria-label": "記憶強度：" + names.map((t, i) => `${t} ${n[i]} 個`).join("、") }, n.map((v, i) => v ? h("i", { class: "m" + i, style: `flex:${v}` }) : null)),
    h("div", { class: "mem-l" }, names.map((t, i) => h("span", null, h("i", { class: "m" + i }), `${t} ${n[i]}`))));
}
/* five skills as five meters on one 0-100 scale; the dashed line is the 70 mark */
function eqCard() {
  const items = [["vocab", "單字"], ["listen", "聽力"], ["grammar", "文法"], ["phrase", "片語"], ["speak", "口說"]].map(([k, t]) => [t, pct(k)]);
  return h("a", { class: "card col", href: "#report", style: "gap:12px" },
    h("div", { class: "eq", role: "img", "aria-label": items.map(([t, v]) => `${t} ${v == null ? "還沒有資料" : v + " 分"}`).join("、") },
      items.map(([t, v]) => h("div", { class: "eq-c" + (v != null && v < 70 ? " low" : "") }, h("span", { class: "num" }, v == null ? "–" : v), h("div", { class: "eq-b" }, h("i", { style: `height:${v || 0}%` })), h("span", { class: "eq-l" }, t)))),
    h("div", { class: "small muted" }, items.some(x => x[1] != null) ? "答題正確率和跟讀的平均分數。虛線是 70 分，低於 70 分的項目會標成紅色。" : "開始上課後，這裡會顯示單字、聽力、文法、片語、口說五項的分數。"));
}
/* lessons by theme: each tile opens the course map filtered to that theme */
let mapTheme = "";
function themeGrid() {
  const by = {}; INDEX.stages.forEach(s => { if (s.theme === "檢核") return; const x = by[s.theme] || (by[s.theme] = [0, 0]); x[0]++; if (S.done[s.id]) x[1]++; });
  return h("section", { class: "sec" }, secH("依主題找課"),
    h("div", { class: "themes" }, Object.entries(by).sort((a, b) => b[1][0] - a[1][0]).map(([t, [n, d]]) => h("a", { class: "tcard", href: "#map", onclick: () => { mapTheme = t; } },
      h("span", { class: "sw", style: toneStyle(t) }, ic(THEME_IC[t] || "bookmark", 20)), h("span", { class: "li-t" }, t), h("span", { class: "mono" }, d ? `${d} / ${n} 課` : `${n} 課`)))));
}
const stripCell = (href, v, t, icn, kind) => h("a", { href }, h("span", { class: "strip-ic" + (kind ? " " + kind : "") }, ic(icn, 16)), h("span", { class: "num" }, v), h("span", { class: "small" }, t));
function homeView(app) {
  const meta = INDEX.stages.find(s => s.id === S.stage) || INDEX.stages[INDEX.stages.length - 1], total = INDEX.stages.length, allDone = S.stage > total && released() === total, left = INDEX.stages.filter(s => !S.done[s.id]).length;
  const ready = !!meta.file, mins = Math.floor(S.mins[today()] || 0), vs = vocabStats(), target = vocabTarget(meta);
  const est = S.vt.length ? S.vt[S.vt.length - 1].est : null, planN = meta.n || STEPS.length, steps = Math.min((S.prog[meta.id] || []).length, planN), done = isDone(meta.id);
  const d = new Date(), hist = vhist30(), doneToday = ((S.log[today()] || {}).st || []).length > 0, ahead = doneToday && !steps && !done;
  /* a step of an award reached somewhere no card says so (a run of days, a word that settled in a review) is told here, once */
  const won = awardsNew(); if (won.length) setTimeout(() => toast(won.length > 1 ? `拿到 ${won.length} 個新獎項` : "新獎項：" + prizeText(won[0])), 500);
  /* the study plan: today's share of the course, and whether any of it is still open */
  const sc = planSched(), shared = sc.day.it.length > 0, shareOpen = shareLeft(sc.day.it), goal = sc.p.min;
  const hero = h("section", { class: "hero" },
    lessonFrame(meta, allDone ? { tag: "課程完成" } : ready ? { play: () => watch(meta.id) } : { tag: "製作中" }),
    h("div", { class: "hero-body" },
      h("div", { class: "slate" }, h("span", null, lessonNo(meta.id)), h("span", null, meta.lv + " " + (LV[meta.lv] || "")), meta.theme ? h("span", null, meta.theme) : null),
      h("h1", null, allDone ? (left ? "最後一課完成" : `全部 ${total} 課完成`) : meta.t), h("div", { class: "hero-en" }, allDone ? (left ? "Last lesson complete" : "Course complete") : meta.te),
      allDone ? [note(left ? `你已經上完最後一課，前面還有 ${left} 課沒上過。每天複習到期的單字，再到課程地圖補上沒上過的課，保持開口的習慣。` : `你已經上完全部 ${total} 課。接下來每天複習到期的單字，再挑一課重練口說任務，保持開口的習慣。`, "check"),
        h("a", { class: "btn primary big", href: "#review" }, ic("clock", 18), "複習單字"), h("a", { class: "btn big", href: "#map" }, left ? "補上沒上過的課" : "挑一課重練")]
      : ready ? [h("a", { class: "btn primary big", href: "#stage-" + meta.id }, ic("play", 18), done ? "再練一次" : steps ? "繼續上課" : ahead ? (shareOpen ? "接著上下一課" : "先看下一課") : "開始今天的課"),
        h("div", { class: "col", style: "gap:6px" }, h("div", { class: "cue" }, Array.from({ length: planN }, (_, i) => h("i", { class: i < steps ? "ok" : "" }))), h("div", { class: "cue-cap" }, h("span", null, `${steps} / ${planN} 步`), h("span", null, `約 ${meta.min || 60} 分鐘`))),
        inside(meta)]
        : [note(`第 ${meta.id} 課還在製作中。目前已開放第 1 到 ${released()} 課，都已為你解鎖，先挑需要的情境練習。`), h("a", { class: "btn primary big", href: "#map" }, "看已開放的課")]));
  /* the lesson's words arrive with the lesson file; the section stays out of the way until they do */
  const wordsSec = h("section", { class: "sec", hidden: true });
  if (ready) stageData(meta.id).then(s => {
    if (!s || !wordsSec.isConnected) return;
    const stills = s.w.filter(w => w[5]).length * 2 >= s.w.length;   /* stills once at least half of the lesson's words have a photograph */
    fill(wordsSec, h("div", { class: "sec-h" }, h("h2", null, allDone ? "最後一課的單字" : "這一課的單字"), h("span", { class: "small muted" }, "點一下聽發音")), h("div", { class: "hscroll wgrid" + (stills ? " stills" : "") }, s.w.map(w => wordCard(meta.id, w, stills, meta.theme))));
    wordsSec.hidden = false;
  }).catch(() => { });
  app.append(h("div", { class: "view" },
    envNote(),
    h("div", { class: "today-h" }, h("div", null, h("div", { class: "eyebrow" }, `${d.getMonth() + 1} 月 ${d.getDate()} 日 週${"日一二三四五六"[d.getDay()]}`), h("h1", null, allDone ? (left ? "你上完最後一課了" : "你完成了全部課程") : !ready ? "新的課程製作中" : done || ahead ? (shareOpen ? "今天還有一段要上" : "今天的課完成了") : shared && !shareOpen ? "今天的計劃完成了" : sc.day.rest ? "今天是休息日" : steps ? "接著上今天的課" : meta.v ? "今天看這一部" : "今天上這一課"))),
    hero, wordsSec, todayPlan(sc),
    h("div", { class: "card today" },
      h("div", { class: "rings" },
        h("div", { class: "col", style: "align-items:center;gap:4px" }, ring(mins / goal, mins, "/ " + goal + " 分"), h("span", { class: "ring-cap" }, "今日時間")),
        h("div", { class: "col", style: "align-items:center;gap:4px" }, ring(steps / planN, steps, "/ " + planN + " 步", "var(--fg)"), h("span", { class: "ring-cap" }, "今天這課")),
        h("div", { class: "col", style: "align-items:center;gap:4px" }, ring(vs.known / target, vs.known, "/ " + target + " 字", "var(--good)"), h("span", { class: "ring-cap" }, "熟記單字"))),
      weekBars()),
    !S.placed && !Object.keys(S.done).length ? h("a", { class: "callout", href: "#placement" }, bubIc("compass"), h("div", { class: "grow" }, h("div", { class: "li-t" }, "先做程度測驗"), h("div", { class: "li-s", style: "color:inherit;opacity:.75" }, "5 到 8 分鐘，依你的程度直接跳到合適的課。")), ic("right", 18)) : null,
    !S.settings.name && !S.settings.nameAsked ? (() => {
      const nf = nameField(), done = () => { S.settings.nameAsked = 1; save(); route(); };
      return h("div", { class: "card col" }, h("div", { class: "row nw" }, bubIc("users", "mark"), h("div", { class: "grow" }, h("div", { class: "li-t" }, "課程裡怎麼稱呼你？"), h("div", { class: "li-s" }, "填你的英文名字，自我介紹和訂位的句子就會用它。"))),
        h("div", { class: "typerow" }, nf.input, h("button", { class: "btn ink", type: "button", onclick: () => { if (nf.input.classList.contains("bad")) return; if (S.settings.name) toast(`之後課程會叫你 ${firstName()}`); done(); } }, "儲存")),
        h("button", { class: "btn ghost sm", type: "button", style: "align-self:flex-start", onclick: done }, "先不用，用 Alex 就好"));
    })() : null,
    coachCard(coach(sc)),
    extraSec(),
    nextStrip(meta.id, sc),
    h("section", { class: "sec" }, secH("學習旅程", "#report", "學習紀錄"), passCard(),
      h("div", { class: "strip" }, stripCell("#report", streak(), "連續天數", "flame", "warn"), stripCell("#map", Object.keys(S.done).length, "完成課數", "check", "good"), stripCell("#review", dueWords().length, "待複習", "clock"), stripCell("#weak", vs.weak, "常錯字", "alert")),
      h("div", { class: "list" }, navRow("#play", "cards", "", "單字遊戲", "配對、劇照填空、聽寫排字、快答、拼字"), navRow("#awards", "award", "", "獎項", awardLine()))),
    h("section", { class: "sec" }, secH("我的單字量", "#words", "單字本"),
      h("a", { class: "card col", href: "#words", style: "gap:12px" },
        h("div", { class: "vocab" }, h("div", { class: "big-num" }, vs.known), spark(hist.vals, "最近 30 天熟記單字數")),
        h("div", { class: "small muted" }, `個已熟記・${vs.learning} 個學習中・` + (est ? `測驗估計約 ${est.toLocaleString()} 字` : "還沒做單字量測驗")),
        memBar(),
        h("div", { class: "col", style: "gap:5px" }, h("div", { class: "row small muted", style: "justify-content:space-between" }, h("span", null, `${meta.lv} 階段目標`), h("span", { class: "mono" }, `${vs.known} / ${target}`)), h("div", { class: "bar good" }, h("i", { style: `width:${clamp(vs.known / target * 100, 0, 100)}%` }))))),
    h("section", { class: "sec" }, secH("五項能力", "#report", "看分析"), eqCard()),
    themeGrid()));
}

/* ========== map ========== */
function mapView(app) {
  const total = INDEX.stages.length, doneAll = Object.keys(S.done).length, tot = INDEX.tot || {}, noVideo = INDEX.stages.filter(s => s.file && !s.v).length;
  const themes = [...new Set(INDEX.stages.map(s => s.theme))].filter(t => t !== "檢核");
  const levels = h("div", { class: "col", style: "gap:12px" }), chips = h("div", { class: "steps" });
  const jump = i => { const el = $("#lv-" + i); if (!el) return; el.open = true; el.scrollIntoView({ block: "start" }); };
  const cell = s => !s.file ? "soon" : isDone(s.id) ? "done" : s.id === S.stage ? "cur" : s.id < S.stage ? "open" : "";
  /* the whole course as a seating plan: one row per level, one seat per lesson */
  const seat = h("div", { class: "seat" }, INDEX.levels.map((L, i) => {
    const ss = INDEX.stages.filter(s => s.id >= L.from && s.id <= L.to);
    return h("button", { class: "seat-r", type: "button", "aria-label": `${L.lv}：完成 ${ss.filter(s => isDone(s.id)).length} / ${ss.length} 課，前往這個等級`, onclick: () => { if (mapTheme) { mapTheme = ""; paint(); } jump(i); } }, h("span", { class: "lv" }, L.lv), h("span", { class: "seat-c" }, ss.map(s => h("i", { class: cell(s) }))));
  }));
  const fact = (v, t) => h("div", null, h("span", { class: "num" }, (v || 0).toLocaleString()), h("span", { class: "small" }, t));
  const row = s => {
    const soon = !s.file, lock = s.id > S.stage || soon, part = !isDone(s.id) && (S.prog[s.id] || []).length;
    const state = isDone(s.id) ? h("span", { class: "lstate" }, h("span", { class: "state done" }, ic("check", 16)), starRow(starsOf(s.id), 11)) : soon ? h("span", { class: "pill" }, "製作中") : lock ? h("span", { class: "state" }, ic("lock", 16)) : h("span", { class: "state go" }, ic("play", 14));
    const text = h("div", { style: "min-width:0" }, h("div", { class: "lt" }, s.t),
      h("div", { class: "ls" }, s.theme ? [ic(THEME_IC[s.theme] || "bookmark", 13), h("b", null, s.theme)] : null, h("span", null, part ? `已完成 ${part} 步` : s.te)),
      s.g ? h("div", { class: "lg" }, h("b", null, "句型"), h("span", null, nb(s.g))) : null);
    if (soon) return h("div", { class: "lrow soon" }, h("span", { class: "lnum" }, no3(s.id)), text, state);
    return h(lock ? "div" : "a", { class: "lrow" + (lock ? " lock" : "") + (s.id === S.stage ? " cur" : ""), href: lock ? null : "#stage-" + s.id }, still(s.v, no3(s.id), s.theme), text, state);
  };
  function paint() {
    fill(chips, h("button", { class: mapTheme ? "" : "on", type: "button", onclick: () => { mapTheme = ""; paint(); } }, "全部主題"),
      themes.map(t => h("button", { class: mapTheme === t ? "on" : "", type: "button", onclick: () => { mapTheme = t; paint(); } }, ic(THEME_IC[t] || "bookmark", 15), t)));
    fill(levels, INDEX.levels.map((L, i) => {
      const all = INDEX.stages.filter(s => s.id >= L.from && s.id <= L.to), ss = mapTheme ? all.filter(s => s.theme === mapTheme) : all, doneN = all.filter(s => isDone(s.id)).length, builtN = all.filter(s => s.file).length;
      if (!ss.length) return null;
      return h("details", { class: "level", id: "lv-" + i, open: !!mapTheme || (S.stage >= L.from && Math.min(S.stage, total) <= L.to) || null },
        h("summary", null, h("span", { class: "lvcode" }, L.lv),
          h("div", { style: "min-width:0" }, h("div", { class: "lt" }, L.name), h("div", { class: "ls" }, h("span", null, mapTheme ? `${mapTheme}主題 ${ss.length} 課` : `第 ${L.from} 到 ${L.to} 課` + (builtN < all.length ? `・${builtN ? "已開放 " + builtN + " 課" : "製作中"}` : "")))),
          h("span", { class: "mono muted" }, `${doneN}/${all.length}`), h("span", { class: "chev" }, ic("right", 18)),
          h("div", { class: "bar good lvbar" }, h("i", { style: `width:${doneN / all.length * 100}%` }))),
        h("div", { class: "lrows" }, ss.map(row)));
    }));
  }
  paint();
  app.append(h("div", { class: "view" },
    h("div", { class: "col", style: "gap:4px" }, h("div", { class: "eyebrow" }, `${total} LESSONS · A1 TO C1`), h("h1", null, "課程地圖")),
    h("div", { class: "card col", style: "gap:12px" },
      h("div", { class: "row", style: "justify-content:space-between;align-items:baseline" }, h("span", { class: "li-t" }, `已完成 ${doneAll} 課`), h("span", { class: "mono muted" }, `${doneAll} / ${total}`)),
      seat,
      h("div", { class: "seat-l" }, [["done", "完成"], ["cur", "現在這課"], ["open", "已解鎖"], ["", "還沒解鎖"], ["soon", "製作中"]].filter(x => x[0] !== "soon" || released() < total).map(([c, t]) => h("span", null, h("i", { class: c }), t))),
      h("div", { class: "small muted" }, "一格是一課，一排是一個等級，點一排就跳到那個等級。每天一課，完成一課就會解鎖下一課。")),
    h("div", { class: "strip facts" }, fact(tot.lessons, "已開放課數"), fact(tot.w, "個單字"), fact(tot.ph, "個片語"), fact(tot.clips, "支真人影片")),
    h("div", { class: "small muted" }, (released() < total ? `目前開放第 1 到 ${released()} 課，其餘製作中。` : `全部 ${total} 課都已開放。`) + (noVideo ? `其中 ${noVideo} 課的真人影片還在逐支確認畫面，會陸續補上。` : "")),
    h("section", { class: "sec" }, secH("依主題篩選"), chips),
    levels));
}

/* ========== quiz ========== */
function quizCard(q, onAnswer) {
  let done = false; const exp = h("div", { hidden: true }), opts = h("div", { class: "opts" });
  q.opts.forEach((v, k) => opts.append(h("button", { class: "opt", type: "button", "data-v": v, onclick: e => {
    if (done) return; done = true; const ok = v === q.ans;
    [...opts.children].forEach(b => { b.disabled = true; if (b.dataset.v === q.ans) b.classList.add("right"); }); if (!ok) e.currentTarget.classList.add("wrong");
    exp.hidden = false; exp.className = "fb " + (ok ? "good" : "bad"); fill(exp, ic(ok ? "check" : "x", 20), h("div", null, h("strong", null, ok ? "答對了" : "正確答案：" + q.ans), q.explain ? h("div", null, nb(q.explain)) : null));
    if (ok) { FX.good(); anim(e.currentTarget, "pop"); } else { FX.bad(); anim(e.currentTarget, "shake"); }
    noteAnswer(q, ok); save(); onAnswer(ok);
  } }, h("span", { class: "k" }, "ABCDEF"[k]), h("span", null, v))));
  const card = h("div", { class: "q" }, h("div", { class: "row nw" }, q.audio ? sayBtn(q.audio) : null, q.audio ? slowBtn(q.audio) : null, h("div", { class: "stem" }, q.stem)), opts, exp);
  if (q.audio) setTimeout(() => { if (card.isConnected) Speech.say(q.audio); }, 200);   // a card that was answered and left at once says nothing over the next one
  return card;
}
/* a run of cards. A card is worth q.n points (a board of pairs has one per pair, a question one); an entry of qs that is a function
   is only made into its card when its turn comes, so it can depend on the answers before it. onDone(points won, points in all). */
function quizRun(qs, onDone, dock) {
  let i = 0, at = 0, c = 0, combo = 0; const root = h("div", { class: "col", style: "gap:12px" }), tot = qs.reduce((a, q) => a + (q.n || 1), 0);
  const comboEl = () => combo >= 2 ? [ic("flame", 14), `連對 ${combo}`] : [];
  const show = () => {
    const q = qs[i] = typeof qs[i] === "function" ? qs[i]() : qs[i], n = q.n || 1;
    const label = i === qs.length - 1 ? "看結果" : "下一題", step = () => { i++; at += n; i < qs.length ? show() : end(); };
    const next = dock ? null : h("button", { class: "btn primary", disabled: true, onclick: step }, label, ic("arrow", 18));
    const ready = off => dock ? dock.set({ label, off, next: step }) : (next.disabled = off);
    const cb = h("span", { class: "combo" }, comboEl());
    fill(root, h("div", { class: "qhead" }, h("span", null, `Q ${pad(at + 1)}${n > 1 ? "–" + pad(at + n) : ""} / ${pad(tot)}`), cb, h("span", null, `答對 ${c}`)), h("div", { class: "bar" }, h("i", { style: `width:${at / tot * 100}%` })),
      h("div", { class: "card" }, QCARD[q.kind || "mc"](q, won => { won = +won; c += won; combo = won === n ? combo + n : 0; fill(cb, ...comboEl()); if (combo >= 2) anim(cb, "pop"); ready(false); })), next ? h("div", { class: "navbar" }, h("span"), next) : null);
    ready(true); if (dock && i) dock.top(root);
  };
  const end = () => {
    const p = Math.round(100 * c / tot), soft = qs.some(q => q.soft);   // a game has no explanation to go back to
    fill(root, h("div", { class: "card result pop" }, ring(c / tot, p, "分", p >= 80 ? "var(--good)" : p >= 60 ? "var(--signal)" : "var(--bad)", 128), h("div", { class: "muted" }, `答對 ${c} / ${tot}`), h("div", { class: "li-t" }, p >= 90 ? "太強了！" : p >= 80 ? "很棒！" : p >= 60 ? (soft ? "不錯，再玩一次會更熟" : "不錯，答錯的再看一次說明") : soft ? "多玩幾次就會進步" : "多練幾次就會進步")));
    if (dock) { dock.set(null); dock.top(root); }
    if (p >= 80) { FX.win(); confetti(); } onDone(c, tot);
  };
  show(); return root;
}
/* two glosses clash when a meaning of one equals or contains a meaning of the other (曾經 / 一次；曾經, 猶豫 / 猶豫不決): such a word is never offered as a wrong option */
const zparts = z => z.replace(/（[^）]*）/g, "").split(/[；;]/).map(x => x.trim().replace(/[的地得]$/, "")).filter(Boolean);
const zclash = (a, b) => { const B = zparts(b); return zparts(a).some(x => B.some(y => x === y || (x.length > 1 && y.length > 1 && (x.includes(y) || y.includes(x))))); };
/* words that sound the same are never offered against each other either: a listening question could not be answered */
const ALIKE = [["affect", "effect"], ["fair", "fare"], ["board", "bored"], ["weather", "whether"]];
const alike = (a, b) => ALIKE.some(g => g.includes(a) && g.includes(b));
const wrongOpts = (w, pool) => pick(pool.filter(x => x[0] !== w[0] && x[2] !== w[2] && !zclash(x[2], w[2]) && !alike(x[0], w[0])), 3);
const wq = (s, w, pool, wkey) => ({ wkey, skill: "vocab", stem: `「${w[0]}」是什麼意思？`, audio: w[0], ans: w[2], opts: shuffle([w[2], ...wrongOpts(w, pool).map(x => x[2])]) });
const wqr = (s, w, pool, wkey) => ({ wkey, skill: "vocab", stem: `「${w[2]}」的英文是？`, ans: w[0], opts: shuffle([w[0], ...wrongOpts(w, pool).map(x => x[0])]) });
const wql = (s, w, pool, wkey) => ({ wkey, skill: "listen", stem: "聽聽看，是哪個單字？", audio: w[0], ans: w[0], opts: shuffle([w[0], ...pick(pool.filter(x => x[0] !== w[0] && !alike(x[0], w[0])), 3).map(x => x[0])]) });
const gq = q => ({ skill: "grammar", stem: q[0], ans: q[1], opts: shuffle([q[1], q[2], q[3]]), explain: q[4] });
const pq = (p, pool) => ({ skill: "phrase", stem: `想說「${p[1]}」，英文怎麼說？`, ans: p[0], opts: shuffle([p[0], ...pick(pool.filter(x => x[0] !== p[0]), 3).map(x => x[0])]) });

/* ========== more ways to answer than four choices: pairs to match, a still with a gap, tiles to put in order, letters to spell ========== */
/* ---------- what the new cards are made from (tools/test/quiz.js builds these too) ---------- */
/* the words of a sentence as tiles: marks at either end are dropped, and a piece with no letter or digit in it (a dash between two speakers) is left out */
const tileWords = s => plain(s).split(/\s+/).map(t => t.replace(/^["“”‘'(\[]+|[.,!?;:"“”’')\]…]+$/g, "")).filter(t => /[A-Za-z0-9]/.test(t));
/* a sentence that can be rebuilt from tiles after hearing it: three to ten words, with no gap in it for the learner's own words */
const buildable = s => { const n = tileWords(s).length; return n >= 3 && n <= 10 && !/\.\.\.|…|___/.test(s); };
/* a still with a gap is only made for a word that stands in its example exactly as it is listed, so the option that fills the gap is the head word itself */
const clozeRe = head => new RegExp("(^|[^A-Za-z-])(" + head.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")(?![A-Za-z]|-[A-Za-z])", "gi");   // not as one half of a hyphenated word
const clozable = w => !!w[5] && clozeRe(w[0]).test(plain(w[3]));
const clozeQ = (w, pool, wkey, o) => Object.assign({ kind: "cloze", skill: "vocab", w, wkey, ans: w[0], opts: shuffle([w[0], ...wrongOpts(w, pool).map(x => x[0])]) }, o);
/* words on boards of `size` pairs. Two words whose meanings overlap, or that sound alike, never share a board: either could be taken
   for the other. Returns [the boards, the words that found no place on one]. */
const pairClash = (a, b) => a[0] === b[0] || a[2] === b[2] || zclash(a[2], b[2]) || alike(a[0], b[0]);
function matchBoards(ws, size = 6) {
  const boards = Array.from({ length: Math.max(1, Math.ceil(ws.length / size)) }, () => []), rest = [];
  const deg = w => ws.filter(x => x !== w && pairClash(x, w)).length;
  shuffle(ws).sort((a, b) => deg(b) - deg(a)).forEach(w => {
    const free = boards.filter(b => b.length < size && !b.some(x => pairClash(x, w))).sort((a, b) => a.length - b.length)[0];
    if (free) free.push(w); else rest.push(w);
  });
  return [boards.filter(b => b.length >= 3).map(b => shuffle(b)), rest.concat(...boards.filter(b => b.length < 3))];
}
/* the sentences of a lesson that can be rebuilt from tiles, the ones nearest to its phrases first: the examples of the phrases,
   the phrases themselves, the lines of the dialogue. zh: what is shown with the answer. */
function buildLines(s) {
  const out = [], seen = new Set(), add = (text, zh) => { const k = tileWords(text).join(" ").toLowerCase(); if (buildable(text) && !seen.has(k)) { seen.add(k); out.push({ text, zh }); } };
  shuffle(s.ph).forEach(p => add(p[2], p[2] === p[0] ? p[1] : `${p[0]}　${p[1]}`)); shuffle(s.ph).forEach(p => add(p[0], p[1])); shuffle(s.sh).forEach(l => add(l[0], l[1]));
  return out;
}
/* an order that is never the one it started from */
const shuffleNot = a => { for (let n = 0; n < 8; n++) { const s = shuffle(a); if (s.some((x, i) => x !== a[i])) return s; } return a.slice().reverse(); };
/* an order in which nothing keeps its place */
const derange = a => { for (let n = 0; n < 60; n++) { const s = shuffle(a); if (s.every((x, i) => x !== a[i])) return s; } return a.slice(1).concat(a.slice(0, 1)); };

/* ---------- the cards ---------- */
/* Each kind of card is built by QCARD[kind](q, done). done(n) is called once, with how many of the card's q.n points were won
   (a single question has one). q.soft marks a game: there a miss only brings the word back in today's review, and a hit changes nothing. */
const softMiss = key => { const v = S.words[key]; if (v && v.due > today()) v.due = today(); };
function noteAnswer(q, ok, key = q.wkey) {
  if (!q.free) rec(q.skill, ok);
  if (key) { if (!q.soft) wordHit(key, ok); else if (!ok) softMiss(key); }
  const L = dayLog(); L.q[1]++; if (ok) L.q[0]++;
}
const fbBox = () => h("div", { hidden: true });
const fbShow = (el, ok, title, ...more) => { el.hidden = false; el.className = "fb " + (ok ? "good" : "bad"); fill(el, ic(ok ? "check" : "x", 20), h("div", null, h("strong", null, title), more)); };
/* pairs to match: the words on the left, their meanings on the right, each side in an order of its own. A word says itself when it is picked.
   A wrong pair counts once against the word, however often it is mismatched. */
function matchCard(q, done) {
  const P = q.pairs, miss = new Set(), L = [], Z = [], fb = fbBox(), grid = h("div", { class: "match" }); let a = -1, b = -1, open = P.length, busy = false;
  const end = () => {
    P.forEach((p, i) => noteAnswer(q, !miss.has(i), p.wkey)); save();
    const bad = [...miss].map(i => P[i].en);
    fbShow(fb, !bad.length, bad.length ? `配錯過 ${bad.length} 個字` : `${P.length} 組都一次配對`, bad.length ? h("div", null, bad.join("、") + (q.soft ? "。已排進今天的複習。" : "。等一下會再考一次。")) : null);
    done(P.length - miss.size);
  };
  const settle = () => {
    if (a < 0 || b < 0) return;
    const x = a, y = b, els = [L[x], Z[y]]; a = b = -1;
    if (x === y) { els.forEach(el => { el.classList.remove("on"); el.classList.add("ok"); el.disabled = true; anim(el, "pop"); }); FX.good(); if (!--open) end(); return; }
    if (!miss.has(x)) { miss.add(x); if (q.onMiss) q.onMiss(P[x]); }
    FX.bad(); busy = true; els.forEach(el => { el.classList.add("no"); anim(el, "shake"); });
    setTimeout(() => { els.forEach(el => el.classList.remove("on", "no", "shake")); busy = false; }, 460);
  };
  const tile = (i, en) => h("button", { class: "mt " + (en ? "en" : "zh"), type: "button", "data-i": i, onclick: e => {
    if (busy) return;
    const side = en ? L : Z, cur = en ? a : b;
    if (cur >= 0) side[cur].classList.remove("on");
    if (cur === i) { if (en) a = -1; else b = -1; return; }
    if (en) { a = i; Speech.say(P[i].en, { tap: true }); } else b = i;
    e.currentTarget.classList.add("on"); settle();
  } }, en ? fitSmall(h("span", { class: "fitw" }, P[i].en), 2) : h("span", null, P[i].zh));
  P.forEach((_, i) => { L[i] = tile(i, true); Z[i] = tile(i, false); });
  const lo = shuffle(P.map((_, i) => i)), ro = derange(lo);   // no meaning stands beside its own word
  lo.forEach((i, k) => grid.append(L[i], Z[ro[k]]));
  return h("div", { class: "q" }, h("div", { class: "stem" }, "把英文和中文配成一對"), grid, fb);
}
/* a still with a gap: the photograph of a word, its example line as the subtitle with the word taken out, the Chinese line as the clue */
function clozeLine(en, head) {
  const s = plain(en), re = clozeRe(head), out = [], gaps = []; let last = 0, m;
  while ((m = re.exec(s))) { const at = m.index + m[1].length, g = h("span", { class: "gap" }); g._w = m[2]; out.push(s.slice(last, at), g); gaps.push(g); last = at + m[2].length; }
  out.push(s.slice(last));
  return [h("div", { class: "sub-en" }, out), gaps];
}
function clozeCard(q, done) {
  const w = q.w, ph = w[5], [line, gaps] = clozeLine(w[3], w[0]), fb = fbBox(), opts = h("div", { class: "opts" }); let over = false;
  q.opts.forEach((v, k) => opts.append(h("button", { class: "opt", type: "button", "data-v": v, onclick: e => {
    if (over) return; over = true; const ok = v === q.ans, el = e.currentTarget;
    [...opts.children].forEach(b => { b.disabled = true; if (b.dataset.v === q.ans) b.classList.add("right"); }); if (!ok) el.classList.add("wrong");
    gaps.forEach(g => { g.textContent = g._w; g.classList.add("in"); });
    fbShow(fb, ok, ok ? "答對了" : "正確答案：" + q.ans, h("div", null, ok ? `${w[0]}　${w[2]}` : w[2]));
    if (ok) { FX.good(); anim(el, "pop"); } else { FX.bad(); anim(el, "shake"); }
    Speech.say(plain(w[3])); noteAnswer(q, ok); save(); done(ok);
  } }, h("span", { class: "k" }, "ABCD"[k]), h("span", null, v))));
  return h("div", { class: "q" }, h("div", { class: "stem" }, "空格裡是哪個字？"),
    h("div", { class: "col", style: "gap:5px" },
      h("div", { class: "frame wshot cz" }, h("img", { src: "img/w/" + ph.f, alt: "", decoding: "async", style: ph.at ? "object-position:" + ph.at : null }),
        h("div", { class: "frame-top" }, h("span", { class: "tag mono" }, "劇照填空"), h("span", { class: "tag mono" }, w[1])), h("div", { class: "subs" }, line, h("div", { class: "sub-zh" }, w[4]))),
      photoCredit(ph)),
    opts, fb);
}
/* tiles to put in order: a sentence is read out, and its words are put back in the order they were heard.
   A wrong order clears the line and reads the sentence again; after the third the sentence is shown. */
function buildCard(q, done) {
  const words = tileWords(q.text), want = words.join(" "), picked = [], tileEl = [], fb = fbBox(); let tries = 0, over = false;
  const slot = h("div", { class: "slot" }), tiles = h("div", { class: "tiles" }), line = h("div", { class: "build all" }, slot);
  const paintSlot = () => fill(slot, picked.length ? picked.map(k => h("button", { class: "tile in", type: "button", onclick: () => { if (over) return; picked.splice(picked.indexOf(k), 1); tileEl[k].disabled = false; paintSlot(); } }, words[k])) : h("span", { class: "muted small" }, "照聽到的順序點下面的字"));
  const end = ok => {
    over = true; tiles.hidden = true; if (ok) { line.classList.add("done"); fill(line, plain(q.text)); } else line.hidden = true;
    fbShow(fb, ok, ok ? (tries ? `第 ${tries + 1} 次排對了` : "一次就排對") : "正確的句子", ok ? null : h("div", null, plain(q.text)), q.zh ? q.zh.split("　").map(t => h("div", { class: "muted" }, t)) : null);
    noteAnswer(q, ok); save(); done(ok);
  };
  shuffleNot(words.map((_, k) => k)).forEach(k => tiles.append(tileEl[k] = h("button", { class: "tile", type: "button", "data-k": k, onclick: e => {
    if (over) return; picked.push(k); e.currentTarget.disabled = true; paintSlot();
    if (picked.length < words.length) return;
    if (picked.map(x => words[x]).join(" ") === want) { FX.good(); anim(line, "pop"); return end(true); }
    tries++; FX.bad(); anim(line, "shake"); over = true;
    setTimeout(() => { over = false; if (tries >= 3) return end(false); picked.length = 0; tileEl.forEach(t => t.disabled = false); paintSlot(); if (line.isConnected) Speech.say(q.text); }, 520);
  } }, words[k])));
  paintSlot(); setTimeout(() => { if (line.isConnected) Speech.say(q.text); }, 250);
  return h("div", { class: "q" }, h("div", { class: "row nw" }, sayBtn(q.text), slowBtn(q.text), h("div", { class: "stem" }, "聽一句，把字排回去")), line, tiles, fb);
}
/* letters to spell: the meaning is shown and the word is read out; its letters are tapped in order. A wrong letter stays where it is
   and counts as a slip: one is forgiven, the third shows the word. */
function spellCard(q, done) {
  const word = q.w[0], letters = [...word], cells = letters.map(() => h("span", { class: "sp-c" })), tiles = h("div", { class: "tiles sp" }), fb = fbBox(); let at = 0, slips = 0, over = false;
  const end = ok => {
    over = true; tiles.hidden = true; cells.forEach((c, i) => { c.textContent = letters[i]; c.classList.add(ok ? "ok" : "told"); });
    const good = ok && slips <= 1;
    fbShow(fb, good, ok ? (slips ? `拼出來了，中間點錯 ${slips} 次` : "一次就拼對") : "正確的拼法：" + word, h("div", null, `${word}　${q.w[2]}`));
    Speech.say(word); noteAnswer(q, good); save(); done(good);
  };
  shuffleNot(letters.map((_, k) => k)).forEach(k => tiles.append(h("button", { class: "tile", type: "button", "data-k": k, onclick: e => {
    if (over) return; const el = e.currentTarget;
    if (letters[k] !== letters[at]) { slips++; FX.bad(); anim(el, "shake"); if (slips >= 3) end(false); return; }
    el.disabled = true; cells[at].textContent = letters[at]; cells[at].classList.add("in"); at++;
    if (at === letters.length) { FX.good(); end(true); }
  } }, letters[k])));
  setTimeout(() => { if (tiles.isConnected) Speech.say(word); }, 250);
  return h("div", { class: "q" }, h("div", { class: "row nw" }, sayBtn(word), slowBtn(word), h("div", { class: "stem" }, q.w[2])), h("div", { class: "spell" }, cells), tiles, fb);
}
const QCARD = { mc: quizCard, match: matchCard, cloze: clozeCard, build: buildCard, spell: spellCard };

/* ========== lesson (focus mode: one step on screen at a time) ========== */
/* [key, name, icon, minutes] : the minutes add up to the 60-minute daily plan */
const STEPS = [["words", "單字預習", "aa", 10], ["video", "看影片", "clip", 12], ["phrases", "片語", "quote", 5], ["grammar", "句型", "pattern", 6], ["drill", "句型快練", "bolt", 6], ["shadow", "跟讀", "repeat", 6], ["talk", "情境對話", "chat", 6], ["speak", "口說任務", "wave", 5], ["srs", "複習舊單字", "layers", 4]];
const TEST_STEP = ["test", "檢核測驗", "clipboard", 10], ALL_STEPS = [...STEPS, TEST_STEP];
const starRow = (n, size = 38) => h("div", { class: "stars" + (size < 30 ? " sm" : ""), role: "img", "aria-label": `${n} 顆星` }, [0, 1, 2].map(k => h("span", { class: k < n ? "on" : "" }, ic("star", size))));
/* the best score of each quiz of a lesson, out of 100: { lesson: { words, phrases, grammar } } */
function quizScore(id, k, r, t) { const q = (S.qs || (S.qs = {}))[id] || (S.qs[id] = {}); q[k] = Math.max(q[k] || 0, Math.round(100 * r / t)); save(); }
const quizAvg = id => { const v = Object.values(S.qs && S.qs[id] || {}); return v.length ? Math.round(v.reduce((a, b) => a + b, 0) / v.length) : null; };
/* the stars of a finished lesson: three for every step done and 85 points or more on average in its quizzes,
   two for no more than two steps skipped and 65 points, one otherwise. A lesson finished before the quizzes were scored is judged by its steps. */
function lessonStars(id, steps, of) {
  const avg = quizAvg(id), byStep = steps >= of ? 3 : steps >= of - 2 ? 2 : 1, byQuiz = avg == null || avg >= 85 ? 3 : avg >= 65 ? 2 : 1;
  return Math.min(byStep, byQuiz);
}
const starsOf = id => { const d = S.done[id]; return !d ? 0 : d.stars || (d.steps >= d.of ? 3 : d.steps >= d.of - 2 ? 2 : 1); };
async function lessonView(app, id, want) {
  const meta = INDEX.stages.find(s => s.id === id);
  if (!meta || !meta.file || id > S.stage) {
    document.body.classList.remove("focus");
    app.append(h("div", { class: "view" }, h("div", { class: "card col" }, h("h2", null, "這一課還不能上"), h("div", { class: "muted" }, !meta || !meta.file ? "還在製作中。" : "請先完成前面的課。"), h("a", { class: "btn primary", href: "#home" }, "回到今日")))); return;
  }
  app.append(h("div", { class: "card", style: "margin-top:16px" }, "載入中…"));
  const s = await stageData(id); app.replaceChildren(); studying = true;
  const hasClip = !!(s.clips && s.clips.length);
  const plan = STEPS.filter(([k]) => (k !== "video" || hasClip) && (k !== "drill" || s.dr) && (k !== "talk" || s.rp)); if (s.test) plan.push(TEST_STEP);
  const saved = new Set(S.prog[id] || []), mins = plan.reduce((a, p) => a + p[3], 0);
  const ok = new Set(plan.map(([k], i) => saved.has(k) ? i : -1).filter(i => i >= 0));
  const segs = h("div", { class: "segs" }), count = h("button", { class: "lcount", type: "button", "aria-label": "看這一課的流程", onclick: () => cover() }, ic("list", 16), h("span")), body = h("div", { class: "lbody" }), nav = h("div", { class: "stepnav" });
  let cur = -1, stopper = null, inner = null, over = false;   // cur -1 = the cover page
  leave.push(() => stopper && stopper());
  app.append(h("div", { class: "lesson" },
    h("div", { class: "lbar" }, h("div", { class: "lbar-row" }, h("a", { class: "icon-btn plain", href: "#home", "aria-label": "離開這一課" }, ic("x", 22)), h("div", { class: "lbar-t" }, h("div", { class: "eyebrow" }, `${lessonNo(s.id)} · ${s.lv}`), h("div", { class: "lbar-title" }, s.t)), count), segs),
    body, nav));
  const paint = () => {
    fill(segs, ...plan.map((_, i) => h("i", { class: ok.has(i) ? "ok" : i === cur ? "on" : "" })));
    count.lastChild.textContent = `${ok.size}/${plan.length}`;
  };
  const firstOpen = () => { const f = plan.findIndex((p, i) => !ok.has(i)); return f < 0 ? 0 : f; };
  /* The dock is the only place a "next" button lives. A step with several items (words, questions, lines)
     borrows the main button for its own next item through dock.set(); dock.set(null) hands it back. */
  const paintNav = () => {
    if (over) return nav.replaceChildren();
    if (cur < 0) return fill(nav, h("button", { class: "btn primary", type: "button", "data-start": "", onclick: () => go(firstOpen()) }, ic("play", 16), !ok.size ? "開始上課" : ok.size >= plan.length ? "從頭再練一次" : "繼續：" + plan[firstOpen()][1]));
    const i = cur, last = i === plan.length - 1, isOk = ok.has(i), stepNext = () => last ? finish() : go(i + 1);
    const prev = inner && inner.prev || (i > 0 ? () => go(i - 1) : cover);
    const back = h("button", { class: "btn back-btn", type: "button", "aria-label": inner && inner.prev ? "上一個" : i > 0 ? "上一步" : "回到流程", onclick: prev }, ic("left", 18));
    let main, side = null;
    if (inner && inner.next) {
      main = h("button", { class: "btn primary", type: "button", "data-inner": "", disabled: inner.off || null, onclick: inner.next }, inner.label, ic("arrow", 18));
      side = last ? (isOk ? h("button", { class: "btn ghost", type: "button", onclick: stepNext }, "完成這一課") : null) : h("button", { class: "btn ghost", type: "button", "data-skip": "", onclick: stepNext }, isOk ? "下一步" : "先跳過");
    } else {
      main = h("button", { class: "btn primary", type: "button", "data-next": "", disabled: !isOk || null, onclick: stepNext }, last ? "完成這一課" : "下一步", ic(last ? "check" : "arrow", 18));
      side = !last && !isOk ? h("button", { class: "btn ghost", type: "button", "data-skip": "", onclick: stepNext }, "先跳過") : null;
    }
    fill(nav, ...[back, side, main].filter(Boolean));
  };
  const dock = { set(o) { inner = o || null; paintNav(); }, top(el) { const bar = $(".lbar"), y = el.getBoundingClientRect().top - (bar ? bar.offsetHeight : 0) - 10; if (y < 0) window.scrollBy(0, y); } };
  const mark = i => {
    if (!ok.has(i)) { ok.add(i); S.prog[id] = [...new Set([...(S.prog[id] || []), plan[i][0]])]; save(); if (planTick()) toast("今天的計劃完成了"); }
    paint(); paintNav();
  };
  const leaveStep = () => { stopper && stopper(); stopper = null; Speech.stop(); Mic.stop(); inner = null; };
  /* cover: the film frame, what this lesson is for, the cue sheet with what each step holds, then the words and the pattern to preview */
  const cover = () => {
    leaveStep(); cur = -1; over = false; paint();
    const c = s.clips && s.clips[s.main || 0], line = s.sh && s.sh[0], due = dueWords().length;
    const detail = {
      words: `${s.w.slice(0, 3).map(w => w[0]).join("、")} 等 ${s.w.length} 個`, video: c ? `${c.ch}・${c.title}` : "", phrases: `「${s.ph[0][0]}」等 ${s.ph.length} 句`, grammar: s.g.t,
      drill: s.dr ? `「${s.dr[0].f.replace("___", "…")}」等 ${s.dr.reduce((a, d) => a + d.s.length, 0)} 句` : "", shadow: `${s.sh.length} 句對話，一句一句跟著說`, talk: s.rp ? `對方是${s.rp.who}，${s.rp.t.length} 回合` : "",
      speak: `${s.sp.length} 個任務，用自己的話說`, srs: due ? `${due} 個單字到了複習時間` : "今天沒有到期的單字", test: s.test ? `20 題，涵蓋第 ${s.test[0]} 到 ${s.test[s.test.length - 1]} 課，70 分過關` : ""
    };
    const chip = w => { const known = knownWord(id, w[0]), el = h("button", { class: "wchip" + (known ? " known" : ""), type: "button", "aria-label": `${w[0]}，${w[2]}。播放發音`, onclick: () => { playOn(el, Speech.say(w[0], { tap: true })); anim(el, "pop"); } }, known ? ic("check", 14) : null, w[0]); return el; };
    fill(body,
      lessonFrame(meta, { solo: true, yt: c ? c.yt : null, ch: c && c.ch, dur: c && c.end ? c.end - (c.start || 0) : null, line, play: hasClip ? () => go(plan.findIndex(p => p[0] === "video")) : null }),
      h("div", { class: "col", style: "gap:8px" },
        h("div", { class: "cover-en" }, s.te),
        h("div", { class: "cover-meta" }, h("span", { class: "pill lv" }, s.lv), themePill(s.theme), h("span", { class: "pill" }, ic("clock", 14), `約 ${mins} 分鐘`), h("span", { class: "pill" }, ic("aa", 14), `${s.w.length} 個單字`), S.done[id] ? h("span", { class: "pill" }, starRow(starsOf(id), 13)) : null)),
      h("div", { class: "col", style: "gap:8px" }, h("div", { class: "eyebrow" }, "這一課的目標"), h("div", { class: "goal-t" }, s.goal), (s.tips || []).map((t, i) => h("div", { class: "tip" }, ic((s.tipi || [])[i] || "check", 15), h("div", null, nb(t))))),
      hasClip ? null : note("這一課的真人影片還在逐支確認畫面，確認好會自動加進來，不用另外更新。今天先練單字、句型和對話。", "clip"),
      h("section", { class: "sec" }, h("div", { class: "sec-h" }, h("h2", null, "今天的流程"), h("span", { class: "mono muted" }, `${plan.length} 步 · 約 ${mins} 分鐘`)),
        h("div", { class: "list cues" }, plan.map(([k, t, icn, min], i) => h("button", { type: "button", class: ok.has(i) ? "ok" : "", onclick: () => go(i) }, h("span", { class: "cue-n" }, ok.has(i) ? ic("check", 14) : pad(i + 1)), ic(icn, 20),
          h("span", { class: "grow" }, h("span", { class: "li-t" }, t), detail[k] ? h("span", { class: "li-s" }, nb(detail[k])) : null), h("span", { class: "mono muted" }, min + " 分"), h("span", { class: "chev" }, ic("right", 16)))))),
      h("section", { class: "sec" }, h("div", { class: "sec-h" }, h("h2", null, "這一課的單字"), h("span", { class: "small muted" }, "點一下聽發音")), h("div", { class: "wchips" }, s.w.map(chip))),
      h("section", { class: "sec" }, h("div", { class: "sec-h" }, h("h2", null, "句型重點")),
        h("div", { class: "card col", style: "gap:10px" }, h("div", { class: "pattern" }, nb(s.g.t)), h("div", { class: "formula" }, s.g.p.split("｜").map(x => h("span", null, nbChip(x)))),
          h("div", { class: "exbox" }, h("div", null, h("div", { class: "ex" }, rich(s.g.x[0][0])), h("div", { class: "zh" }, s.g.x[0][1]))))));
    paintNav(); window.scrollTo(0, 0);
  };
  const go = i => {
    leaveStep(); cur = i; over = false; paint();
    const box = h("div", { class: "col", style: "gap:14px" }), [k, title, , min] = plan[i];
    fill(body, h("div", { class: "step-h" }, h("div", { class: "eyebrow" }, `STEP ${pad(i + 1)} / ${pad(plan.length)} · 約 ${min} 分鐘`), h("h2", null, title)), box);
    paintNav();
    STEP[k](box, s, () => mark(i), fn => stopper = fn, dock);
    window.scrollTo(0, 0);
  };
  const finish = () => {
    if (s.test && !S.done[id] && !(S.testScore && S.testScore[id] >= 70)) { toast("檢核測驗需要 70 分以上才能過關"); return; }
    const missing = plan.filter((p, i) => !ok.has(i)).map(p => p[1]);
    const avg = quizAvg(id), stars = Math.max(lessonStars(id, ok.size, plan.length), starsOf(id));   // a lesson done again keeps its best, also one finished before lessons had stars
    S.done[id] = { date: today(), steps: ok.size, of: plan.length, stars };
    const L = dayLog(); if (!L.st.includes(id)) L.st.push(id);
    if (S.stage === id) S.stage = id + 1; save(); planTick();
    const fact = (v, t) => h("div", null, h("span", { class: "num" }, v), h("span", { class: "small" }, t)), prizes = awardsNew();
    confetti(); FX.win();
    leaveStep(); over = true; cur = -1; paint(); paintNav();
    const nextMeta = INDEX.stages.find(x => x.id === id + 1);
    fill(body, h("div", { class: "card result pop" }, starRow(stars), h("div", { class: "eyebrow" }, lessonNo(id) + " · COMPLETE"), h("h2", null, `第 ${id} 課完成！`),
      h("div", { class: "muted" }, `今天學了 ${Math.floor(S.mins[today()] || 0)} 分鐘，新增 ${L.nw} 個單字。`),
      h("div", { class: "strip three fin" }, fact(`${ok.size}/${plan.length}`, "完成步驟"), fact(avg == null ? "–" : avg, "小測驗平均"), fact(L.sp, "今天開口次數")),
      stars < 3 ? h("div", { class: "small muted" }, "三顆星：每個步驟都做完，小測驗平均 85 分以上。這一課再練一次可以補星。") : null,
      prizeBox(prizes),
      missing.length ? note(`你跳過了：${missing.join("、")}。有空回來補，教練提醒會一直記著。`, "bookmark") : null,
      id === INDEX.stages.length ? note(INDEX.stages.some(x => !S.done[x.id]) ? `這是最後一課。前面還有 ${INDEX.stages.filter(x => !S.done[x.id]).length} 課沒上過，可以到課程地圖補上。之後每天複習單字，保持開口的習慣。` : `這是最後一課，你完成了全部 ${id} 課。之後每天複習單字、挑一課重練，保持開口的習慣。`, "check") : null,
      h("div", { class: "col", style: "width:100%" }, h("a", { class: "btn primary big", href: "#home" }, "回首頁"), h("a", { class: "btn big", href: "#review" }, "去複習單字"))),
      nextMeta && nextMeta.file ? h("a", { class: "upnext", href: "#stage-" + nextMeta.id }, still(nextMeta.v, no3(nextMeta.id), nextMeta.theme), h("div", { style: "min-width:0" }, h("div", { class: "eyebrow" }, "UP NEXT · 下一課"), h("div", { class: "lt" }, nextMeta.t), h("div", { class: "ls" }, h("span", null, nextMeta.te))), h("span", { class: "chev" }, ic("right", 18))) : null);
    if (missing.length) S.prog[id] = S.prog[id] || [];
    window.scrollTo(0, 0);
  };
  /* a learner who is part-way through goes straight back to where they stopped; a new or finished lesson opens on its cover;
     a press on the film frame of the home page opens the video itself */
  const at = want ? plan.findIndex(p => p[0] === want) : -1;
  paint(); if (at >= 0) go(at); else if (ok.size && ok.size < plan.length) go(firstOpen()); else cover();
}
const STEP = {
  video(b, s, ok, reg) {
    if (!s.clips || !s.clips.length) { b.append(h("div", { class: "card col" }, h("div", { class: "li-t" }, "這一課的真人影片還在準備"), h("div", { class: "muted" }, "影片要逐支確認畫面後才會放進來，確認好會自動出現在這裡，不需要你另外更新。先繼續後面的步驟就可以。"))); ok(); return; }
    const main = s.clips[s.main || 0], more = s.clips.filter((c, i) => i !== (s.main || 0));
    const done = new Set(S.vtask && S.vtask[s.id] || []), need = ["w1", "w2"];
    const len = (main.end || 0) - (main.start || 0), long = len > 360, vlong = len > 900;   // a film over six minutes is watched through once and the slow second pass takes one part of it; of one over fifteen the first ten minutes are enough, so the step stays near its place in the hour
    const check = () => { S.vtask = S.vtask || {}; S.vtask[s.id] = [...done]; save(); paintTasks(); if (need.every(k => done.has(k))) ok(); };
    const cp = clipPlayer([main], () => { done.add("w1"); check(); }, 1); reg(cp.stop);
    const tasks = h("div", { class: "tasks" });
    const en = h("input", { type: "text", placeholder: "英文單字，例如 delicious", autocapitalize: "off", autocomplete: "off", "aria-label": "英文單字" }), zh = h("input", { type: "text", placeholder: "中文意思（不確定可以先空著）", "aria-label": "中文意思" });
    const added = h("div", { class: "small muted" });
    const paintAdded = () => { const m = Object.values(S.words).filter(v => v.src === "video:" + s.id); added.textContent = m.length ? "已加入：" + m.map(v => v.w).join("、") : ""; if (m.length >= 3) { done.add("w3"); } };
    const addBtn = h("button", { class: "btn sm", type: "button", onclick: () => {
      const w = en.value.trim().toLowerCase(); if (!/^[a-z][a-z' -]{0,40}$/.test(w)) { toast("請輸入英文單字"); return; }
      if (addWord("mine:" + w, w, zh.value.trim() || "（自己記下的字，複習時想想意思）", "", "video:" + s.id)) { toast("已加入單字本"); en.value = ""; zh.value = ""; } else toast("這個字已經在單字本裡");
      paintAdded(); check();
    } }, ic("plus", 16), "加入單字本");
    const task = (k, t, extra) => h("div", { class: "task" }, h("span", { class: "tick" + (done.has(k) ? " ok" : "") }, ic("check", 15)), h("div", { class: "col grow", style: "gap:8px" }, h("div", null, t), extra || null));
    function paintTasks() {
      paintAdded();
      fill(tasks, 
        task("w1", vlong ? "第一次：這支超過 15 分鐘，不用一次看完。開著英文字幕先看前 10 分鐘，抓大意就好。" : "第一次：開著英文字幕看完，先抓大意。", done.has("w1") ? null : h("button", { class: "btn sm", style: "align-self:flex-start", onclick: () => { done.add("w1"); check(); } }, "我看完了")),
        task("w2", long ? "第二次：這支比較長，不用整支重看。挑兩三分鐘的一段，按「慢速 0.75×」再看，聽到認得的句子就暫停，跟著說一遍。" : "第二次：按「慢速 0.75×」再看，聽到認得的句子就暫停，跟著說一遍。", done.has("w2") ? null : h("button", { class: "btn sm", style: "align-self:flex-start", onclick: () => { done.add("w2"); check(); } }, "完成")),
        task("w3", "記下 3 個影片裡聽到、但還不熟的單字，會排進你的複習。", h("div", { class: "col", style: "gap:8px" }, en, zh, h("div", { class: "row" }, addBtn), added)));
    }
    paintTasks();
    b.append(cp, h("div", { class: "small muted" }, "字幕會自動開啟英文。" + (vlong ? "這支比較長，先看前 10 分鐘抓大意，再挑一小段用慢速跟著說，後面的有空再看。" : long ? "先完整看一次抓大意，再挑一小段用慢速跟著說。" : "第一次先看完抓大意，第二次用慢速專心聽關鍵句、跟著說。")), h("div", { class: "card col", style: "gap:14px" }, h("div", { class: "eyebrow" }, "看影片的三個任務"), tasks));
    if (more.length) {
      const holder = h("div", { class: "brief-in" });
      b.append(h("details", { class: "brief" }, h("summary", null, bubIc("film"), h("span", null, `延伸影片（選看，${more.length} 部）`), h("span", { class: "chev" }, ic("right", 18))), holder));
      holder.append((() => { const p = clipPlayer(more, () => { }, 99); reg(() => { cp.stop(); p.stop(); }); return p; })());
    }
  },
  words(b, s, ok, reg, dock) {
    let i = 0; const ws = s.w, area = h("div", { class: "col", style: "gap:14px" });
    b.append(h("div", { class: "small muted" }, `今天的 ${ws.length} 個單字都是這個情境會用到的。先看、聽、跟讀，最後做小測驗。答錯的字會自動排回來重學。 `, h("button", { class: "linkish", type: "button", onclick: () => soundHelp("ask") }, "聽不到聲音？")), area);
    const card = () => {
      const w = ws[i], ph = w[5], res = h("div"), ex = kLine(w[3], ph ? w[0] : null), no = `WORD ${pad(i + 1)} / ${pad(ws.length)}`;
      const mean = h("div", { class: "mean reveal", hidden: true }, w[2]), exZh = h("div", { class: (ph ? "sub-zh" : "zh") + " reveal", hidden: true }, w[4]);
      const head = h("div", { class: "row nw", style: "justify-content:space-between;gap:12px" }, fitWord(h("div", { class: "word" }, w[0])), h("div", { class: "row nw", style: "gap:6px" }, sayBtn(w[0]), slowBtn(w[0])));
      const show = h("button", { class: "btn ink", type: "button", onclick: e => { mean.hidden = false; exZh.hidden = false; e.currentTarget.remove(); } }, "看意思");
      const rec = recorder(t => fill(res, scoreView(w[3], t)), { label: "跟讀這一句" });
      /* a word with a photograph is shown as a still: the picture, and its example line as the subtitle with the word marked */
      if (ph) { ex.classList.add("sub-en"); fill(area,
        h("div", { class: "card flash shot" },
          h("div", { class: "frame wshot" }, h("img", { src: "img/w/" + ph.f, alt: "", decoding: "async", style: ph.at ? "object-position:" + ph.at : null }),
            h("div", { class: "frame-top" }, h("span", { class: "tag mono wno" }, no), h("span", { class: "tag mono" }, w[1])), h("div", { class: "subs" }, ex, exZh)),
          h("div", { class: "wbody" }, head, show, mean, photoCredit(ph))),
        h("div", { class: "card col sline" }, h("div", { class: "row nw", style: "justify-content:space-between;gap:12px" }, h("div", { class: "eyebrow" }, "先聽例句，再跟讀"), h("div", { class: "row nw", style: "gap:6px" }, kBtns(ex))), rec, res)); }
      else fill(area, 
        h("div", { class: "card flash" },
          h("div", { class: "row nw", style: "justify-content:space-between" }, h("span", { class: "eyebrow wno" }, no), h("span", { class: "pos" }, w[1])), head, show, mean),
        h("div", { class: "card col sline" }, h("div", { class: "row nw", style: "justify-content:space-between;align-items:flex-start;gap:12px" }, h("div", { class: "grow" }, h("div", { class: "eyebrow" }, "例句"), ex), h("div", { class: "row nw", style: "gap:6px" }, kBtns(ex))), exZh, rec, res));
      dock.set({ label: i < ws.length - 1 ? "下一個單字" : "做小測驗", next: () => { i++; i < ws.length ? card() : quiz(); dock.top(area); }, prev: i ? () => { i--; card(); dock.top(area); } : null });
      /* fetch the next word's picture now, so the next card does not open on an empty frame */
      if (ws[i + 1] && ws[i + 1][5]) new Image().src = "img/w/" + ws[i + 1][5].f;
      setTimeout(() => Speech.say(w[0]), 150);
    };
    /* the quiz: every word once on a board of pairs, then six of them once more, each in another way (a still with a gap, by ear,
       from the Chinese); the words that were mismatched on the boards come first */
    const quiz = () => {
      ws.forEach(w => addWord(s.id + ":" + w[0], w[0], w[2], w[3], "stage:" + s.id)); save();
      const key = w => s.id + ":" + w[0], kq = (f, w) => f(s, w, ws, key(w)), [boards, rest] = matchBoards(ws), missed = [];
      const cards = boards.map(b => ({ kind: "match", skill: "vocab", n: b.length, pairs: b.map(w => ({ en: w[0], zh: w[2], wkey: key(w), w })), onMiss: p => missed.push(p.w) }));
      const WAYS = ["cloze", "ear", "cloze", "back", "cloze", "ear"].slice(0, Math.min(6, ws.length)); let line = null;
      const again = way => () => {
        if (!line) line = [...new Set([...missed, ...shuffle(ws)])];
        const at = way === "cloze" ? line.findIndex(clozable) : 0, w = line.splice(Math.max(0, at), 1)[0];
        return way === "cloze" && at >= 0 ? clozeQ(w, ws, key(w)) : kq(way === "ear" ? wql : wqr, w);
      };
      toast(`${ws.length} 個單字已加入單字本`);
      fill(area, quizRun([...cards, ...rest.map(w => kq(wq, w)), ...WAYS.map(again)], (r, t) => { quizScore(s.id, "words", r, t); ok(); if (r < t) area.append(note("答錯的字已標記，今天的「複習」會再出現。", "bookmark")); }, dock));
    };
    card();
  },
  phrases(b, s, ok, reg, dock) {
    let i = 0; const ps = s.ph, area = h("div", { class: "col", style: "gap:14px" }); b.append(area);
    const card = () => {
      const p = ps[i], res = h("div"), ex = kLine(p[2]);
      fill(area, h("div", { class: "card col", style: "gap:12px" }, h("div", { class: "eyebrow" }, `PHRASE ${pad(i + 1)} / ${pad(ps.length)}`),
        h("div", { class: "row nw", style: "justify-content:space-between;align-items:flex-start;gap:12px" }, h("div", null, h("div", { class: "phrase" }, p[0]), h("div", { class: "muted" }, p[1])), sayBtn(p[0])),
        h("div", { class: "exbox" }, h("div", { class: "grow" }, h("div", { class: "eyebrow" }, "例句"), ex), h("div", { class: "row nw", style: "gap:6px" }, kBtns(ex))),
        recorder(t => fill(res, scoreView(p[2], t)), { label: "跟讀例句" }), res));
      dock.set({ label: i < ps.length - 1 ? "下一個片語" : "做小測驗", next: () => { i++; i < ps.length ? card() : quiz(); dock.top(area); }, prev: i ? () => { i--; card(); dock.top(area); } : null });
      setTimeout(() => Speech.say(p[0]), 150);
    };
    /* the quiz: each phrase from its meaning, then two sentences to put back together by ear */
    const quiz = () => fill(area, quizRun([...ps.map(p => pq(p, ps.length >= 4 ? ps : ps.concat(INDEX.fillerPhrases || []))), ...buildLines(s).slice(0, 2).map(l => Object.assign({ kind: "build", skill: "listen" }, l))], (r, t) => { quizScore(s.id, "phrases", r, t); ok(); }, dock));
    card();
  },
  grammar(b, s, ok, reg, dock) {
    const g = s.g, formula = () => h("div", { class: "formula" }, g.p.split("｜").map(x => h("span", null, nbChip(x))));
    const explain = () => {
      fill(b, h("div", { class: "card col", style: "gap:12px" }, h("div", { class: "eyebrow" }, "今天的句型"), h("div", { class: "pattern" }, nb(g.t)), formula(), h("div", null, nb(g.e)),
        g.x.map(x => h("div", { class: "exbox" }, sayBtn(plain(x[0])), h("div", null, h("div", { class: "ex" }, rich(x[0])), h("div", { class: "zh" }, x[1]))))));
      dock.set({ label: "做練習題", next: quiz });
    };
    const quiz = () => {
      fill(b, h("details", { class: "brief" }, h("summary", null, bubIc("pattern", "mark"), h("span", null, nb(g.t)), h("span", { class: "chev" }, ic("right", 18))), h("div", { class: "brief-in" }, formula(), h("div", null, nb(g.e)))),
        quizRun(shuffle(g.q.map(gq)), (r, t) => { quizScore(s.id, "grammar", r, t); ok(); }, dock));
      dock.top(b);
    };
    explain();
  },
  shadow(b, s, ok, reg, dock) {
    let i = 0; const ls = s.sh, said = new Set(), need = Math.min(4, ls.length), area = h("div", { class: "col", style: "gap:14px" });
    b.append(h("div", { class: "small muted" }, "先聽示範，字會跟著聲音亮起來。再按麥克風說出來：綠色是說對的字，紅色波浪線是漏掉或說錯的字。"), area);
    const mn = micNote(); if (mn) b.prepend(mn);
    if (micMode() === "type") ok();
    const card = () => {
      const l = ls[i], res = h("div"), line = kLine(l[0]), cnt = h("span", { class: "eyebrow" }, `已跟讀 ${said.size} / ${need}`);
      const heard = () => { said.add(i); cnt.textContent = `已跟讀 ${said.size} / ${need}`; if (said.size >= need) ok(); };
      fill(area, h("div", { class: "dots" }, ls.map((_, k) => h("i", { class: said.has(k) ? "ok" : k === i ? "on" : "" }))),
        h("div", { class: "card col sline" }, h("div", { class: "row nw", style: "justify-content:space-between" }, h("span", { class: "eyebrow" }, `LINE ${pad(i + 1)} / ${pad(ls.length)}`), cnt),
          line, h("div", { class: "zh" }, l[1]), h("div", { class: "row", style: "gap:8px" }, kBtns(line)),
          recorder(t => { fill(res, scoreView(l[0], t)); heard(); }, { label: "跟讀", onTake: heard }), res));
      dock.set({ label: "下一句", next: i < ls.length - 1 ? () => { i++; card(); dock.top(area); } : null, prev: i ? () => { i--; card(); dock.top(area); } : null });
      setTimeout(() => line.play(1), 250);
    };
    card();
  },
  speak(b, s, ok) {
    s.sp.forEach((sp, k) => {
      const out = h("div", { class: "col" }), model = h("div", { class: "exbox", hidden: true }, sayBtn(sp[1]), h("div", null, h("div", { class: "eyebrow" }, "參考答案"), h("div", { class: "ex" }, sp[1])));
      b.append(h("div", { class: "card col" }, h("div", { class: "eyebrow" }, `TASK ${pad(k + 1)} / ${pad(s.sp.length)}`), h("div", { class: "pattern" }, sp[0]),
        recorder(t => { fill(out, h("div", { class: "exbox" }, h("div", null, h("div", { class: "eyebrow" }, "你說的"), h("div", { class: "ex" }, t))), scoreView(sp[1], t), h("div", { class: "small muted" }, "和參考答案比一比：有沒有用到今天的單字、片語和句型？再用更完整的句子說一次。")); model.hidden = false; ok(); }, { label: "開始回答", onTake: () => { fill(out, h("div", { class: "small muted" }, "聽聽自己的錄音，再和參考答案比一比：有沒有用到今天的單字、片語和句型？")); model.hidden = false; ok(); } }),
        h("button", { class: "btn sm", style: "align-self:flex-start", onclick: () => { model.hidden = !model.hidden; ok(); } }, "看參考答案"), out, model));
    });
  },
  srs(b, s, ok) {
    let due = dueWords().filter(k => !k.startsWith(s.id + ":")).slice(0, 10);
    if (!due.length) { b.append(h("div", { class: "card row nw" }, bubIc("check", "good"), h("div", null, h("div", { class: "li-t" }, "沒有到期的舊單字"), h("div", { class: "li-s" }, "之前學的字都還在記憶期內，做得好。")))); ok(); return; }
    b.append(srsDeck(due, ok));
  },
  async test(b, s, ok, reg, dock) {
    const ids = s.test; const pool = { w: [], g: [], ph: [] };
    for (const id of ids) { const x = await stageData(id); if (!x) continue; pool.w.push(...x.w); pool.g.push(...x.g.q); pool.ph.push(...x.ph); }
    const qs = [...pick(pool.w, 6).map(w => wq(s, w, pool.w)), ...pick(pool.w, 4).map(w => wql(s, w, pool.w)), ...pick(pool.g, 6).map(gq), ...pick(pool.ph, 4).map(p => pq(p, pool.ph))];
    b.append(note(`涵蓋第 ${ids[0]} 到 ${ids[ids.length - 1]} 課，共 20 題，70 分以上過關。`, "clipboard"), quizRun(qs, (c, n) => { const sc = Math.round(100 * c / n); S.testScore = S.testScore || {}; S.testScore[s.id] = Math.max(sc, S.testScore[s.id] || 0); save(); if (sc >= 70) ok(); else b.append(note("還差一點，回去複習前面幾課再試一次。", "refresh"), h("button", { class: "btn", type: "button", style: "align-self:flex-start", onclick: () => { b.replaceChildren(); STEP.test(b, s, ok, reg, dock); } }, ic("refresh", 16), "再測一次")); }, dock));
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
  const layer = h("div", { class: "confetti", "aria-hidden": "true" }), cols = ["var(--signal)", "var(--mark)", "var(--good)", "var(--fg)"];
  for (let i = 0; i < 46; i++) layer.append(h("i", { style: `left:${Math.random() * 100}%;background:${cols[i % 4]};animation-delay:${Math.random() * .35}s;animation-duration:${1.1 + Math.random() * .9}s;transform:rotate(${Math.random() * 360}deg)` }));
  document.body.append(layer); setTimeout(() => layer.remove(), 2400);
}
/* progress ring (SVG) */
function ring(p, big, small, color = "var(--signal)", size = 96) {
  const r = 42, C = 2 * Math.PI * r, v = clamp(p || 0, 0, 1);
  const svg = svgEl("svg", { viewBox: "0 0 100 100", width: size, height: size, "aria-hidden": "true" });
  const c1 = svgEl("circle", { cx: 50, cy: 50, r, fill: "none", "stroke-width": 8, stroke: "var(--surface-2)" });
  const c2 = svgEl("circle", { cx: 50, cy: 50, r, fill: "none", "stroke-width": 8, stroke: color, "stroke-linecap": "round", transform: "rotate(-90 50 50)", "stroke-dasharray": C, "stroke-dashoffset": C });
  c2.style.transition = "stroke-dashoffset .9s ease";
  requestAnimationFrame(() => requestAnimationFrame(() => c2.setAttribute("stroke-dashoffset", C * (1 - v))));
  svg.append(c1, c2);
  return h("div", { class: "ring", style: `width:${size}px;height:${size}px` }, svg, h("div", { class: "ring-in" }, h("span", { class: "num" }, big), small ? h("span", { class: "small" }, small) : null));
}
/* skills radar (SVG): every axis shares the 0-100 scale */
function radar(items) {
  const n = items.length, R = 78, cx = 130, cy = 112;
  const pt = (i, f) => [cx + R * f * Math.sin(2 * Math.PI * i / n), cy - R * f * Math.cos(2 * Math.PI * i / n)];
  const svg = svgEl("svg", { viewBox: "0 0 260 208", class: "radar", role: "img", "aria-label": items.map(([t, v]) => `${t} ${v == null ? "未測" : v + "%"}`).join("、") });
  const el = (tag, at) => { const e = svgEl(tag, at); svg.append(e); return e; };
  [.25, .5, .75, 1].forEach(f => el("polygon", { points: items.map((_, i) => pt(i, f).join(",")).join(" "), fill: "none", stroke: "var(--line)", "stroke-width": 1 }));
  items.forEach((_, i) => { const [x, y] = pt(i, 1); el("line", { x1: cx, y1: cy, x2: x, y2: y, stroke: "var(--line)", "stroke-width": 1 }); });
  el("polygon", { points: items.map(([, v], i) => pt(i, Math.max(.04, (v || 0) / 100)).join(",")).join(" "), fill: "var(--signal-soft)", stroke: "var(--signal)", "stroke-width": 2, "stroke-linejoin": "round", "fill-opacity": .8 });
  items.forEach(([, v], i) => { if (v == null) return; const [x, y] = pt(i, Math.max(.04, v / 100)); el("circle", { cx: x, cy: y, r: 3.5, fill: "var(--signal)" }); });
  items.forEach(([t, v], i) => { const [x, y] = pt(i, 1.24); const tx = el("text", { x, y: y + 4, "text-anchor": "middle", "font-size": 12.5, fill: v != null && v < 70 ? "var(--bad)" : "var(--fg)", "font-weight": 700 }); tx.textContent = `${t} ${v == null ? "—" : v}`; });
  return svg;
}

/* ========== speaking: keyword check for role-play ========== */
function kwCheck(heard, kw) {
  const H = norm(heard), J = H.slice(1).map((x, i) => H[i] + x), has = x => H.includes(x) || J.includes(x),   // J: "check up" also counts as "checkup"
    near = x => has(x) || has(x + "s") || has(x + "es") || (x.length > 3 && x.endsWith("s") && has(x.slice(0, -1)));   // "ticket" also counts for "tickets"
  return kw.split(",").map(g => { const alts = g.split("/"); return { g: alts[0], ok: alts.some(a => { const A = norm(a); return A.length && (A.every(near) || (A.length > 1 && near(A.join("")))); }) }; });
}

/* ========== STEP: sentence drill (tap tiles, then say it) ========== */
STEP.drill = function (b, s, ok, reg, dock) {
  const items = s.dr.flatMap((d, di) => d.s.map(([fill, zh]) => ({ d, di, fill, zh, full: d.f.replace("___", fill), zfull: d.z.replace("___", zh) })));
  let i = 0, passed = 0; const need = Math.min(6, items.length), area = h("div", { class: "col", style: "gap:12px" });
  b.append(h("div", { class: "small muted" }, `一個句型換不同的字，練到脫口而出。先點字塊排好句子，再大聲說出來。說對 ${need} 句就過關，全部做完更好。`),
    h("details", { class: "brief" }, h("summary", null, bubIc("pattern", "mark"), h("span", null, "今天的句型"), h("span", { class: "chev" }, ic("right", 18))),
      h("div", { class: "brief-in" }, s.dr.map(d => h("div", { class: "row nw" }, sayBtn(d.f.replace("___", "...")), h("div", null, h("div", { class: "li-t", style: "font-size:17px" }, rich(d.f.replace("___", "[___]"))), h("div", { class: "li-s" }, d.z)))))), area);
  const dots = () => h("div", { class: "dots" }, items.map((_, k) => h("i", { class: k < i ? "ok" : k === i ? "on" : "" })));
  const show = () => {
    if (i >= items.length) { fill(area, h("div", { class: "card result pop" }, bubIc("bolt", "good"), h("div", { class: "li-t" }, "句型快練完成！"), h("div", { class: "muted" }, `你開口說了 ${passed} 句。`))); FX.win(); ok(); dock.set(null); return; }
    const it = items[i], words = it.fill.split(" "), picked = [], tiles = h("div", { class: "tiles" }), slot = h("div", { class: "slot" }), tileEl = {};
    const [pre, post] = it.d.f.split("___"), punct = (post.match(/^[.,!?;:]+/) || [""])[0], rest = post.slice(punct.length).trim();
    const sentence = h("div", { class: "build" }, pre.trim() ? h("span", null, pre.trim()) : null, h("span", { class: "nob" }, slot, punct), rest ? h("span", null, rest) : null);
    const speakBox = h("div", { class: "col", hidden: true, style: "gap:12px" }), res = h("div"); let taped = false;
    const setDock = off => dock.set({ label: i < items.length - 1 ? "下一句" : "完成快練", off, next: () => { i++; show(); dock.top(area); }, prev: i ? () => { i--; show(); dock.top(area); } : null });
    const paintSlot = () => fill(slot, ...(picked.length ? picked.map(k => h("button", { class: "tile in", type: "button", onclick: () => { if (sentence.classList.contains("done")) return; picked.splice(picked.indexOf(k), 1); tileEl[k].disabled = false; paintSlot(); } }, words[k])) : [h("span", { class: "muted small" }, "點下面的字")]));
    shuffle(words.map((w, k) => k)).forEach(k => tiles.append(tileEl[k] = h("button", { class: "tile", type: "button", "data-k": k, onclick: e => {
      picked.push(k); e.currentTarget.disabled = true; paintSlot();
      if (picked.length === words.length) {
        if (picked.map(x => words[x]).join(" ") === it.fill) { FX.good(); anim(sentence, "pop"); sentence.classList.add("done"); tiles.hidden = true; speakBox.hidden = false; Speech.say(it.full); setDock(false); }
        else { FX.bad(); anim(sentence, "shake"); setTimeout(() => { picked.length = 0; Object.values(tileEl).forEach(t => t.disabled = false); paintSlot(); }, 500); }
      }
    } }, words[k])));
    paintSlot();
    speakBox.append(h("div", { class: "row", style: "gap:8px" }, sayBtn(it.full), slowBtn(it.full), h("span", { class: "small muted" }, "聽一次，再自己說")),
      recorder(t => { const sv = scoreView(it.full, t); fill(res, sv); const sc = scoreSpeech(it.full, t).score; if (sc >= 60) { passed++; FX.good(); anim(sv, "pop"); if (passed >= need) ok(); } else FX.bad(); },
        { label: "大聲說出來", onTake: () => { if (taped) return; taped = true; passed++; FX.good(); if (passed >= need) ok(); } }), res);   // a recorded take counts once: nothing here can judge it
    if (micMode() === "type") speakBox.append(h("div", { class: "small muted" }, "請跟著示範大聲說，再按下一句。"));
    fill(area, dots(), h("div", { class: "card col", style: "gap:12px" }, h("div", { class: "row nw", style: "justify-content:space-between" }, h("span", { class: "eyebrow" }, `SENTENCE ${pad(i + 1)} / ${pad(items.length)}`), h("span", { class: "eyebrow" }, `說對 ${passed} / ${need}`)), h("div", { class: "prompt pattern" }, it.zfull), sentence, tiles, speakBox));
    setDock(true);
  };
  show();
};

/* ========== STEP: role-play conversation ========== */
STEP.talk = function (b, s, ok) {
  const rp = s.rp; let i = 0, first = 0; const chat = h("div", { class: "chat" }), panel = h("div", { class: "col" });
  b.append(h("div", { class: "scene" }, bubIc("chat"), h("div", null, h("div", { class: "eyebrow" }, "SCENE"), h("div", { class: "li-t" }, "對方是" + rp.who), h("div", { style: "opacity:.85" }, rp.sc))),
    h("div", { class: "small muted" }, "對方說完後，照著中文提示用英文回答。說到重點字就算過關，不用跟示範一模一樣。"), chat, panel);
  const bubble = (who, content, extra) => { const el = h("div", { class: "bub " + who }, content, extra || null); chat.append(el); requestAnimationFrame(() => el.scrollIntoView({ block: "nearest", behavior: "smooth" })); return el; };
  const turn = () => {
    if (i >= rp.t.length) {
      const stars = first >= rp.t.length - 1 ? 3 : first >= Math.ceil(rp.t.length / 2) ? 2 : 1;
      fill(panel, h("div", { class: "card result pop" }, starRow(stars), h("div", { class: "li-t" }, "對話完成！"), h("div", { class: "muted small" }, `${rp.t.length} 句裡有 ${first} 句一次就說對。`), h("button", { class: "btn", onclick: () => { i = 0; first = 0; chat.replaceChildren(); turn(); } }, ic("refresh", 16), "再演一次")));
      FX.win(); if (stars >= 2) confetti(); ok(); return;
    }
    const [line, task, model, kw] = rp.t[i]; let tries = 0;
    const kl = kLine(line); bubble("them", kl, h("div", { class: "row", style: "gap:6px;margin-top:6px" }, kBtns(kl)));
    setTimeout(() => kl.play(1), 250);
    const hint = h("div", { class: "small muted", hidden: true }, "提示：" + model.split(" ").slice(0, 3).join(" ") + " …");
    const modelBox = h("div", { class: "exbox", hidden: true }, sayBtn(model), h("div", { class: "ex" }, model));
    const fb = h("div");
    const accept = said => { bubble("me", said); i++; setTimeout(turn, 500); };
    fill(panel, h("div", { class: "card col" }, h("div", { class: "eyebrow" }, `YOUR LINE ${pad(i + 1)} / ${pad(rp.t.length)}`), h("div", { class: "pattern" }, task),
      recorder(t => {
        tries++; const r = kwCheck(t, kw), miss = r.filter(x => !x.ok);
        if (!miss.length) { if (tries === 1) first++; FX.good(); recSpeak(100); dayLog().sp++; save(); fill(fb, h("span", { class: "pill good pop" }, ic("check", 14), "對方聽懂了")); accept(t); }
        else { FX.bad(); recSpeak(Math.round(100 * (r.length - miss.length) / r.length)); dayLog().sp++; save(); anim(fb, "shake"); fill(fb, note(`還少了重點：${miss.map(x => x.g).join("、")}。再說一次，或按「看示範」。`, "alert")); if (tries >= 2) modelBox.hidden = false; }
      }, { label: "用英文回答", onTake: () => { modelBox.hidden = false; fill(fb, note("聽聽自己的錄音，和示範比一比。說到重點了，就按「用示範句繼續」。", "ear")); } }),
      h("div", { class: "row" }, h("button", { class: "btn sm", onclick: () => hint.hidden = false }, ic("bulb", 16), "提示"), h("button", { class: "btn sm", onclick: () => { modelBox.hidden = false; } }, "看示範"), h("button", { class: "btn sm", onclick: () => accept(model) }, "用示範句繼續")),
      hint, modelBox, fb));
    if (micMode() !== "listen") ok();   // nothing here can check the answer, so the step is not held back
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
   ["choose", "", "朋友說「My flight was delayed for three hours.」，你回：", "Oh no, that sounds exhausting.", "Great, have a nice flight!", "Yes, it was three hours ago."],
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
   ["choose", "", "She asked me where I ___.", "lived", "do live", "living"]],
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
const focusPage = (eyebrow, title, body, back = "#home") => h("div", { class: "lesson" }, h("div", { class: "lbar" }, h("div", { class: "lbar-row" }, h("a", { class: "icon-btn plain", href: back, "aria-label": "離開" }, ic("x", 22)), h("div", { class: "lbar-t" }, h("div", { class: "eyebrow" }, eyebrow), h("div", { class: "lbar-title" }, title)))), h("div", { class: "lbody" }, body));
function placementView(app) {
  let band = 0, qi = 0, right = 0, passed = 0; const root = h("div", { class: "col", style: "gap:14px" }), bar = h("div", { class: "bar" }, h("i", { style: "width:0%" }));
  const total = PLACE.length * 5, answered = () => band * 5 + qi;
  const intro = () => fill(root, h("div", { class: "card col", style: "gap:14px" }, bubIc("compass", "warn"), h("h2", null, "先測一下你的程度"),
    h("div", null, "從簡單到難，每一關 5 題，答對 4 題就往下一關。大約 5 到 8 分鐘。"), h("div", { class: "small muted" }, "不會就選「不知道」，不要用猜的，結果才準。"),
    h("button", { class: "btn primary big", onclick: q }, "開始測驗")));
  const q = () => {
    const it = PLACE[band][qi], [type, audio, stem, ans, w1, w2] = it, opts = h("div", { class: "opts" });
    bar.firstChild.style.width = (answered() / total * 100) + "%";
    [...shuffle([ans, w1, w2]), "不知道"].forEach((v, k) => opts.append(h("button", { class: "opt" + (v === "不知道" ? " idk" : ""), type: "button", onclick: e => {
      const good = v === ans; [...opts.children].forEach(x => x.disabled = true); e.currentTarget.classList.add(good ? "right" : "wrong"); good ? FX.good() : FX.bad();
      if (good) right++;
      setTimeout(() => { qi++; if (qi < 5) return q(); if (right >= 4) { passed++; band++; qi = 0; right = 0; if (band < PLACE.length) return levelUp(); } result(); }, 450);
    } }, v === "不知道" ? null : h("span", { class: "k" }, "ABC"[k]), h("span", null, v))));
    fill(root, h("div", { class: "qhead" }, h("span", null, `LEVEL ${pad(band + 1)} · Q ${qi + 1} / 5`), h("span", null, `答對 ${right}`)), bar,
      h("div", { class: "card q" }, type === "listen" ? h("div", { class: "row" }, h("button", { class: "btn sm", type: "button", onclick: e => playOn(e.currentTarget, Speech.say(audio, { tap: true })) }, ic("speaker", 16), "再聽一次"), h("button", { class: "btn sm", type: "button", onclick: e => playOn(e.currentTarget, Speech.say(audio, { rate: .7, tap: true })) }, "慢速 0.7×")) : null, h("div", { class: "stem" }, stem), opts));
    if (type === "listen") setTimeout(() => Speech.say(audio), 250);
  };
  const levelUp = () => { fill(root, h("div", { class: "card result pop" }, bubIc("check", "good"), h("div", { class: "eyebrow" }, `LEVEL ${pad(band)} CLEARED`), h("h2", null, `第 ${band} 關通過！`), h("div", { class: "muted" }, "下一關會更難一點。"), h("button", { class: "btn primary big", onclick: q }, "繼續"))); FX.win(); };
  const result = () => {
    const start = PLACE_START[passed], meta = INDEX.stages[start - 1], ready = !!meta.file;
    S.placed = { d: today(), passed, start }; S.ob = 1; save(); confetti(); FX.win();
    fill(root, h("div", { class: "card col", style: "gap:14px" }, h("div", { class: "eyebrow" }, "測驗結果"),
      h("div", { class: "row", style: "align-items:flex-end;gap:14px" }, h("div", { class: "result-big" }, meta.lv), h("div", null, h("div", { class: "li-t" }, LV[meta.lv] || ""), h("div", { class: "li-s" }, `通過 ${passed} / ${PLACE.length} 關`))),
      h("div", null, `建議從 第 ${start} 課「${meta.t}」開始。`),
      !ready ? note(`第 ${start} 課的內容還在製作中，目前已開放第 1 到 ${released()} 課。先把前面的課全部解鎖，你可以挑需要的情境練習，新課完成後會從第 ${start} 課接著上。`) : null,
      h("button", { class: "btn primary big", onclick: () => { S.stage = start; save(); planJump(); location.hash = ready ? "stage-" + start : "map"; } }, ready ? `從第 ${start} 課開始` : "解鎖並看課程地圖"),
      start > 1 ? h("button", { class: "btn", onclick: () => { S.stage = Math.max(1, S.stage); save(); location.hash = "home"; } }, "不用，我想照原本進度") : null,
      h("div", { class: "small muted" }, "之後可以在設定裡重新測驗，或手動選擇從哪一課開始。")));
  };
  app.append(focusPage("PLACEMENT TEST", "程度測驗", root)); intro();
}

/* ========== SRS ========== */
const INT = [1, 2, 4, 7, 15, 30, 60];
function dueWords() { const t = today(); return Object.entries(S.words).filter(([, v]) => v.due <= t).map(([k]) => k); }
function srsDeck(keys, onDone) {
  const q = keys.slice(); let n = 0; const root = h("div", { class: "col", style: "gap:12px" });
  const show = () => {
    if (!q.length) { fill(root, h("div", { class: "card result" }, bubIc("check", "good"), h("div", { class: "li-t" }, "複習完成"), h("div", { class: "muted" }, `共複習 ${n} 次`))); onDone && onDone(); return; }
    const k = q[0], v = S.words[k];
    const exbox = v.x ? h("div", { class: "exbox" }, sayBtn(v.x), h("div", { class: "ex" }, v.x)) : null;
    const back = h("div", { class: "col reveal", hidden: true, style: "gap:10px" }, h("div", { class: "mean" }, v.z), exbox);
    /* a word with a photograph: the answer shows the still from its lesson, with the example line as its subtitle */
    wordRow(k).then(w => {
      const ph = w && w[5]; if (!ph) return;
      const ex = kLine(w[3], w[0]); ex.classList.add("sub-en");
      const pic = h("div", { class: "col rstill" },
        h("div", { class: "frame wshot" }, h("img", { src: "img/w/" + ph.f, alt: "", decoding: "async", style: ph.at ? "object-position:" + ph.at : null }),
          h("div", { class: "frame-top" }, h("span", { class: "tag mono" }, "例句"), h("div", { class: "row nw", style: "gap:6px" }, kBtns(ex))),
          h("div", { class: "subs" }, ex, h("div", { class: "sub-zh" }, w[4]))),
        photoCredit(ph));
      if (exbox) exbox.replaceWith(pic); else back.append(pic);
    });
    const grade = h("div", { class: "row nw", hidden: true }, ...[["忘了", 0, ""], ["模糊", 1, ""], ["記得", 2, " primary"]].map(([t, g, c]) => h("button", { class: "btn" + c, style: "flex:1", onclick: () => {
      n++;
      if (g === 2) { v.b = Math.min(v.b + 1, INT.length - 1); v.due = addDays(today(), INT[v.b]); v.n = (v.n || 0) + 1; q.shift(); rec("vocab", true); }
      else if (g === 1) { v.due = addDays(today(), 1); q.shift(); rec("vocab", true); }
      else { v.b = 0; v.e = (v.e || 0) + 1; v.bad = today(); q.push(q.shift()); rec("vocab", false); }
      save(); show();
    } }, t)));
    const reveal = h("button", { class: "btn ink big", onclick: () => { back.hidden = false; grade.hidden = false; reveal.hidden = true; } }, "看答案");
    fill(root, h("div", { class: "card flash" }, h("div", { class: "row", style: "justify-content:space-between" }, h("span", { class: "eyebrow" }, `REVIEW · 剩 ${q.length} 個`), v.e ? h("span", { class: "pill bad" }, `錯過 ${v.e} 次`) : null),
      h("div", { class: "row nw", style: "justify-content:space-between;gap:12px" }, fitWord(h("div", { class: "word" }, v.w)), sayBtn(v.w)), back), reveal, grade);
    setTimeout(() => Speech.say(v.w), 150);
  };
  show(); return root;
}
const emptyCard = (icn, t, s) => h("div", { class: "card row nw" }, bubIc(icn, "good"), h("div", null, h("div", { class: "li-t" }, t), s ? h("div", { class: "li-s" }, s) : null));
function reviewView(app) {
  const due = dueWords(), all = Object.keys(S.words);
  const v = h("div", { class: "view" }, backLink("#words", "單字"), h("div", { class: "col", style: "gap:6px" }, h("h1", null, "到期複習"), h("div", { class: "small muted" }, "依記憶曲線（1、2、4、7、15、30、60 天）安排。按「忘了」的字會一直排回來，直到記住。")));
  if (!all.length) v.append(emptyCard("book", "還沒有單字", "完成第一課的單字後，單字就會出現在這裡。"));
  else if (due.length) v.append(srsDeck(due.slice(0, 40)));
  else v.append(emptyCard("check", "今天的複習都完成了", "明天再回來看看。"));
  app.append(v);
}
function weakView(app) {
  const weak = weakWords();
  const v = h("div", { class: "view" }, backLink("#words", "單字"), h("div", { class: "col", style: "gap:6px" }, h("h1", null, "加強常錯字"), h("div", { class: "small muted" }, "答錯或忘記 2 次以上、還沒熟記的字。從上一次答錯算起，按滿三次「記得」，這個字才會離開這份清單。")));
  if (!weak.length) v.append(emptyCard("check", "目前沒有常錯的字", "保持下去。"));
  else v.append(h("div", { class: "card col" }, h("div", { class: "eyebrow" }, `${weak.length} 個常錯字`), h("div", { class: "row" }, weak.map(k => h("span", { class: "pill bad" }, `${S.words[k].w}・錯 ${S.words[k].e} 次`)))), srsDeck(weak.slice(0, 30)));
  app.append(v);
}
const navRow = (href, icn, kind, t, s, tail) => h("a", { href }, bubIc(icn, kind), h("div", { class: "grow" }, h("div", { class: "li-t" }, t), s ? h("div", { class: "li-s" }, s) : null), tail || null, h("span", { class: "chev" }, ic("right", 18)));
function wordsView(app) {
  const vs = vocabStats(), due = dueWords().length, meta = INDEX.stages[Math.min(S.stage, INDEX.stages.length) - 1], target = vocabTarget(meta);
  const vt = S.vt, last = vt[vt.length - 1], hist = vhist30();
  const recent = Object.entries(S.words).sort(([, a], [, b]) => (a.add || "") < (b.add || "") ? 1 : (a.add || "") > (b.add || "") ? -1 : 0).slice(0, 12);
  /* a word from the word book as a card: how firmly it is remembered, the word, its meaning; tap to hear it.
     still: the strip is set as stills, like the lesson's words on the home page; ph: the word's photograph from its lesson
     (a word without one gets its lesson's colour) */
  const bookCard = (k, v, still, ph) => {
    const st = INDEX.stages[parseInt(k) - 1];
    const el = h("button", { class: "wcard" + (v.b >= 3 ? " known" : "") + (still ? " pic" : ""), type: "button", style: still && !ph ? toneStyle(st && st.theme) : null, "aria-label": `${v.w}，${v.z}。播放發音`, onclick: () => { playOn(el, Speech.say(v.w, { tap: true })); anim(el, "pop"); } },
      ph ? h("img", { src: "img/w/" + ph.f, alt: "", loading: "lazy", decoding: "async", style: ph.at ? "object-position:" + ph.at : null }) : null,
      h("span", { class: "wcard-top" }, h("span", { class: "pos" }, MEM[memOf(v)]), ic(v.b >= 3 ? "check" : "speaker", 14)), fitSmall(h("span", { class: "wcard-w" }, v.w), still ? 2 : 0), h("span", { class: "wcard-z" }, v.z));
    return el;
  };
  /* the strip waits for the words' lessons: stills once at least half of these words have a photograph.
     The lessons are asked for one after another, so that the first call loads a lesson file and the rest find it loaded. */
  const recentSec = h("section", { class: "sec", hidden: true });
  if (recent.length) (async () => {
    const pics = []; for (const [k] of recent) { const w = await wordRow(k); pics.push(w && w[5] || null); }
    if (!recentSec.isConnected) return;
    const stills = pics.filter(Boolean).length * 2 >= recent.length;
    fill(recentSec, secH("最近學的單字", "#wordlist", "全部單字"), h("div", { class: "hscroll wgrid" + (stills ? " stills" : "") }, recent.map(([k, v], i) => bookCard(k, v, stills, stills && pics[i]))));
    recentSec.hidden = false;
  })();
  app.append(h("div", { class: "view" }, h("div", null, h("div", { class: "eyebrow" }, "VOCABULARY"), h("h1", null, "單字")),
    h("div", { class: "card col", style: "gap:12px" },
      h("div", { class: "vocab" }, h("div", null, h("div", { class: "big-num" }, vs.known), h("div", { class: "small muted" }, "個已熟記")), h("div", null, spark(hist.vals, "最近 30 天熟記單字數"), h("div", { class: "row small muted", style: "justify-content:space-between" }, h("span", { class: "mono" }, hist.days[0].slice(5).replace("-", "/")), h("span", null, "最近 30 天")))),
      h("div", { class: "col", style: "gap:5px" }, h("div", { class: "row small muted", style: "justify-content:space-between" }, h("span", null, `${meta.lv} 階段目標：熟記 ${target} 字`), h("span", { class: "mono" }, `${Math.round(clamp(vs.known / target * 100, 0, 100))}%`)), h("div", { class: "bar good" }, h("i", { style: `width:${clamp(vs.known / target * 100, 0, 100)}%` }))),
      memBar(),
      h("div", { class: "small muted" }, "「已熟記」是指隔了 4 天以上再複習還記得，也就是上面的熟記加上牢記。在「加強常錯字」練到離開清單的字也算。新字要經過幾次複習才會算進去。階段目標是你上過的課，加上這一級其餘課程的單字總數。")),
    h("div", { class: "list" },
      navRow("#review", "clock", due ? "warn" : "good", due ? "複習到期單字" : "今天的複習已完成", due ? "不複習就會開始忘記" : "明天再回來", due ? h("span", { class: "pill sig" }, due) : null),
      navRow("#weak", "alert", vs.weak ? "warn" : "", "加強常錯字", vs.weak ? "答錯 2 次以上的字" : "目前沒有常錯的字", vs.weak ? h("span", { class: "pill sig" }, vs.weak) : null),
      navRow("#play", "cards", "", "單字遊戲", gameReady() ? "配對、劇照填空、聽寫排字、快答、拼字" : "上完第 1 課的單字預習就能玩"),
      navRow("#vtest", "aa", "", "單字量測驗", last ? `上次 ${last.d}：約 ${last.est.toLocaleString()} 字` : "估計你認識多少英文單字，約 8 分鐘"),
      navRow("#wordlist", "book", "", "我的單字本", `${vs.all} 個字・${vs.learning} 個學習中`)),
    recentSec,
    vt.length ? h("section", { class: "sec" }, secH("單字量測驗紀錄"), h("div", { class: "list" }, ...vt.slice(-6).reverse().map(t => h("div", null, h("span", { class: "mono muted grow" }, t.d), h("span", { class: "num", style: "font-size:20px" }, "約 " + t.est.toLocaleString() + " 字"))))) : null));
}
function wordListView(app) {
  const q = h("input", { type: "text", placeholder: "搜尋英文或中文", "aria-label": "搜尋單字" }), list = h("div", { class: "list" });
  const status = v => v.b >= 3 ? ["good", "熟記"] : (v.e || 0) >= 2 ? ["bad", "常錯"] : ["", "學習中"];
  const paint = () => {
    const t = q.value.trim().toLowerCase(); const items = Object.values(S.words).filter(v => !t || v.w.toLowerCase().includes(t) || (v.z || "").includes(t)).sort((a, b) => (b.add || "").localeCompare(a.add || "")).slice(0, 200);
    list.hidden = !items.length;
    fill(list, ...items.map(v => { const st = status(v); return h("div", null, sayBtn(v.w), h("div", { class: "grow" }, h("div", { class: "li-t" }, v.w), h("div", { class: "li-s" }, v.z), h("div", { class: "li-s mono" }, `下次複習 ${v.due.slice(5).replace("-", "/")}${v.e ? `・錯 ${v.e} 次` : ""}`)), h("span", { class: "pill " + st[0] }, st[1])); }));
  };
  q.oninput = paint;
  app.append(h("div", { class: "view" }, backLink("#words", "單字"), h("h1", null, "我的單字本"), q, list, Object.keys(S.words).length ? null : emptyCard("book", "單字本還是空的", "上完第一課的單字預習，單字就會出現在這裡。"))); paint();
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
  const root = h("div", { class: "col", style: "gap:12px" }); let i = 0; const right = VBANDS.map(() => [0, 0]);
  const show = () => {
    if (i >= qs.length) return end();
    const q = qs[i];
    fill(root, h("div", { class: "qhead" }, h("span", null, `Q ${pad(i + 1)} / ${pad(qs.length)}`), h("span", null, "不會就按「不知道」")), h("div", { class: "bar" }, h("i", { style: `width:${i / qs.length * 100}%` })),
      h("div", { class: "card col", style: "gap:14px" }, h("div", { class: "row nw", style: "justify-content:space-between;gap:12px" }, fitWord(h("div", { class: "word" }, q.w[0])), sayBtn(q.w[0])),
        h("div", { class: "opts" }, ...q.opts.map((o, k) => h("button", { class: "opt", type: "button", onclick: () => { right[q.bi][1]++; if (o === q.w[1]) right[q.bi][0]++; i++; show(); } }, h("span", { class: "k" }, "ABCD"[k]), h("span", null, o))),
          h("button", { class: "opt idk", type: "button", onclick: () => { right[q.bi][1]++; i++; show(); } }, "不知道"))));
  };
  const end = () => {
    let est = 0; VBANDS.forEach(([width], bi) => { const [r, n] = right[bi]; const p = n ? r / n : 0; est += width * clamp((p - .2) / .8, 0, 1); });
    est = Math.round(est / 50) * 50; S.vt.push({ d: today(), est }); save();
    const lvl = est < 600 ? "Pre-A1／A1" : est < 1300 ? "A1+／A2" : est < 2500 ? "A2+／B1" : est < 4000 ? "B1+／B2" : est < 6000 ? "B2+" : "C1";
    fill(root, h("div", { class: "card col", style: "gap:12px" }, h("div", { class: "eyebrow" }, "估計單字量"), h("div", { class: "result-big" }, "約 " + est.toLocaleString()), h("div", null, `大約相當於 ${lvl} 程度的單字量。`),
      h("div", { class: "col", style: "gap:6px" }, ...VBANDS.map((_, bi) => h("div", { class: "skill", style: "grid-template-columns:86px 1fr 40px" }, h("span", { class: "small" }, `常用度 ${bi + 1} 級`), h("div", { class: "bar good" }, h("i", { style: `width:${right[bi][1] ? right[bi][0] / right[bi][1] * 100 : 0}%` })), h("span", { class: "mono", style: "text-align:right" }, `${right[bi][0]}/${right[bi][1]}`)))),
      h("div", { class: "small muted" }, "這是用 35 個字抽樣估計的，誤差可能有幾百字到一千字。建議每個月測一次看趨勢。"), h("a", { class: "btn primary", href: "#words" }, "回單字頁")));
  };
  app.append(h("div", { class: "view" }, backLink("#words", "單字"), h("div", { class: "col", style: "gap:6px" }, h("h1", null, "單字量測驗"), h("div", { class: "small muted" }, "從很常用到很少見的字各抽幾個，選出中文意思。約 8 分鐘。")), root)); show();
}

/* ========== play: games on the words and sentences the learner has met ========== */
/* numbers from a seed, so that the challenge of a day is the same however often it is opened */
const seeded = seed => () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const shuffleBy = (a, rnd) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const dayNo = ds => +ds.replace(/-/g, "");
let SPEED_SECS = 60;   // the length of the quick round
const GAME_MIN = 12;   // lesson words in the word book before the games open: one lesson's worth
const learnedIds = () => [...new Set(Object.keys(S.words).map(k => parseInt(k)).filter(n => n > 0))].sort((a, b) => a - b);
const gameReady = () => Object.keys(S.words).filter(k => parseInt(k) > 0).length >= GAME_MIN;
/* [key, name, icon, what the learner does, what is kept as the best] */
const GAMES = [
  ["match", "配對", "cards", "十二個單字分兩盤，把英文和中文配起來，看多快配完"],
  ["cloze", "劇照填空", "photo", "看照片和中文字幕，選出例句裡少掉的字"],
  ["build", "聽寫排字", "tiles", "聽一句話，把字照順序排回去"],
  ["speed", "60 秒快答", "timer", "一分鐘內答越多越好，答錯不扣分"],
  ["spell", "拼字", "abc", "聽發音、看中文，把字母照順序點出來"]
];
const gameBest = k => { const g = S.game && S.game[k]; return !g || g.best == null ? "" : k === "match" ? "最佳 " + mmss(g.best) : k === "speed" ? `最佳 ${g.best} 題` : `最佳 ${g.best} / ${g.of}`; };
/* days in a row with the daily challenge done, up to today (or yesterday, while today's is still open) */
function dailyRun() { const D = S.daily || {}; let n = 0, d = today(); if (!D[d]) d = addDays(d, -1); while (D[d]) { n++; d = addDays(d, -1); } return n; }
/* what the games draw on: the learner's own lesson words with their rows (example, photograph, the other words of the lesson as wrong
   options), and the sentences they have met. The twenty lessons learned last and six older ones chosen by rnd, so that few lesson files are fetched. */
async function gamePool(rnd = Math.random) {
  const ids = learnedIds().reverse(), use = [...ids.slice(0, 20), ...shuffleBy(ids.slice(20), rnd).slice(0, 6)].sort((a, b) => a - b), words = [], lines = [], seen = new Set();
  const line = (text, zh) => { const k = tileWords(text).join(" ").toLowerCase(); if (buildable(text) && !seen.has(k)) { seen.add(k); lines.push({ text, zh }); } };
  for (const id of use) {
    const s = await stageData(id); if (!s) continue;
    s.w.forEach(w => { const key = id + ":" + w[0]; if (S.words[key]) words.push({ id, w, key, pool: s.w }); });
    const did = k => !!S.done[id] || (S.prog[id] || []).includes(k);
    if (did("phrases")) s.ph.forEach(p => line(p[2], p[2] === p[0] ? p[1] : `${p[0]}　${p[1]}`));
    if (did("shadow")) s.sh.forEach(l => line(l[0], l[1]));
  }
  return { words, lines };
}
/* the cards of each game. A game is soft: a miss only brings the word back in today's review. */
const boardQ = xs => ({ kind: "match", skill: "vocab", soft: 1, n: xs.length, pairs: xs.map(x => ({ en: x.w[0], zh: x.w[2], wkey: x.key })) });
function boardsOf(xs, size = 6) { const by = new Map(xs.map(x => [x.w, x])); return matchBoards(xs.map(x => x.w), size)[0].map(b => boardQ(b.map(w => by.get(w)))); }
const spellable = x => /^[a-z]{3,10}$/.test(x.w[0]);
const GAME_CARDS = {
  match: P => boardsOf(shuffle(P.words).slice(0, 12)),
  cloze: P => shuffle(P.words.filter(x => clozable(x.w))).slice(0, 8).map(x => clozeQ(x.w, x.pool, x.key, { soft: 1 })),
  build: P => shuffle(P.lines).slice(0, 5).map(l => Object.assign({ kind: "build", skill: "listen", soft: 1 }, l)),
  spell: P => shuffle(P.words.filter(spellable)).slice(0, 8).map(x => ({ kind: "spell", skill: "vocab", soft: 1, w: x.w, wkey: x.key })),
  /* the daily challenge: a board of six, four stills, two sentences (letters to spell where the learner has met no sentence yet); the same all day */
  daily: P => {
    const rnd = seeded(dayNo(today())), ws = shuffleBy(P.words, rnd), board = boardsOf(ws.slice(0, 6)), onBoard = new Set(board.flatMap(b => b.pairs.map(p => p.wkey)));
    const rest = ws.filter(x => !onBoard.has(x.key)), stills = rest.filter(x => clozable(x.w)).slice(0, 4), lines = shuffleBy(P.lines, rnd).slice(0, 2);
    const spell = lines.length ? [] : rest.filter(x => spellable(x) && !stills.includes(x)).slice(0, 2);
    return [...board, ...stills.map(x => clozeQ(x.w, x.pool, x.key, { soft: 1 })), ...lines.map(l => Object.assign({ kind: "build", skill: "listen", soft: 1 }, l)), ...spell.map(x => ({ kind: "spell", skill: "vocab", soft: 1, w: x.w, wkey: x.key }))];
  }
};
/* the quick round: one question after another until the clock runs out. Words both ways, no voice, a wrong answer costs only the time it takes to see the right one. */
function speedRound(root, P, onEnd) {
  let left = SPEED_SECS, right = 0, asked = 0, last = null, over = false, t0 = Date.now(); const missed = new Map();
  const clock = h("span", { class: "num" }, String(SPEED_SECS)), score = h("span", { class: "num" }, "0"), bar = h("div", { class: "bar ink" }, h("i", { style: "width:100%" })), card = h("div", { class: "card" });
  const tick = setInterval(() => {
    left = Math.max(0, SPEED_SECS - (Date.now() - t0) / 1000); clock.textContent = String(Math.ceil(left)); bar.firstChild.style.width = left / SPEED_SECS * 100 + "%";
    if (left <= 0) end();
  }, 100);
  const end = () => { if (over) return; over = true; clearInterval(tick); onEnd(right, asked, [...missed.values()]); };
  const ask = () => {
    if (over) return;
    let x; do x = P.words[Math.floor(Math.random() * P.words.length)]; while (x === last && P.words.length > 1); last = x;
    const q = (asked % 2 ? wqr : wq)(null, x.w, x.pool, x.key), opts = h("div", { class: "opts" }); let done = false;
    q.opts.forEach((v, k) => opts.append(h("button", { class: "opt", type: "button", "data-v": v, onclick: e => {
      if (done || over) return; done = true; asked++; const ok = v === q.ans;
      [...opts.children].forEach(b => { b.disabled = true; if (b.dataset.v === q.ans) b.classList.add("right"); }); if (!ok) e.currentTarget.classList.add("wrong");
      if (ok) { right++; score.textContent = String(right); FX.good(); } else { FX.bad(); missed.set(x.key, x); softMiss(x.key); }
      const L = dayLog(); L.q[1]++; if (ok) L.q[0]++; save();
      setTimeout(ask, ok ? 260 : 900);
    } }, h("span", { class: "k" }, "ABCD"[k]), h("span", null, v))));
    fill(card, h("div", { class: "q" }, h("div", { class: "stem" }, q.stem), opts));
  };
  fill(root, h("div", { class: "speed-h" }, h("div", null, clock, h("span", { class: "small" }, "秒")), h("div", null, score, h("span", { class: "small" }, "題答對"))), bar, card);
  ask(); return () => { over = true; clearInterval(tick); };
}
async function gameView(app, key) {
  const def = key === "daily" ? ["daily", "每日挑戰", "bolt", "配對、劇照填空、聽寫排字，三關約 3 分鐘"] : GAMES.find(g => g[0] === key);
  if (!def || !gameReady()) { location.hash = "play"; return; }
  const root = h("div", { class: "col", style: "gap:14px" }), nav = h("div", { class: "stepnav" }), page = focusPage(key === "daily" ? "DAILY CHALLENGE" : "PLAY", def[1], root, "#play");
  page.append(nav); app.append(page); fill(root, h("div", { class: "card" }, "載入中…"));
  /* the dock of a lesson: the one button that moves on stays at the foot of the screen */
  const dock = { set(o) { fill(nav, o && o.next ? h("button", { class: "btn primary", type: "button", "data-inner": "", disabled: o.off || null, onclick: o.next }, o.label, ic("arrow", 18)) : null); }, top() { window.scrollTo(0, 0); } };
  let P; try { P = await gamePool(key === "daily" ? seeded(dayNo(today())) : Math.random); } catch (e) { P = null; }
  if (!root.isConnected) return;
  if (!P || !P.words.length) return fill(root, note("單字資料載入失敗，請檢查網路後再試一次。", "alert"), h("a", { class: "btn", href: "#play" }, "回遊戲"));
  studying = true;
  const G = S.game || (S.game = {}), g = G[key] || (G[key] = { n: 0 });
  const again = main => h("button", { class: "btn big" + (main ? " primary" : ""), type: "button", "data-again": "", onclick: start }, ic("refresh", 18), "再玩一次");
  const after = (...top) => [...top, prizeBox(awardsNew()),
    h("div", { class: "col", style: "width:100%;gap:8px" }, key === "daily" ? [h("a", { class: "btn primary big", href: "#home" }, "回首頁"), again(false)] : [again(true), h("a", { class: "btn big", href: "#play" }, "換一個遊戲")])];
  function start() {
    window.scrollTo(0, 0);
    if (key === "speed") {
      const stop = speedRound(root, P, (right, asked, missed) => {
        g.n++; const best = right > (g.best || 0); if (best) g.best = right; save(); if (right >= 10) { FX.win(); confetti(); }
        fill(root, h("div", { class: "card result pop" }, h("div", { class: "eyebrow" }, "TIME'S UP"), h("div", { class: "result-big" }, right), h("div", { class: "li-t" }, `${SPEED_SECS} 秒答對 ${right} 題`),
          h("div", { class: "muted" }, best && g.n > 1 ? "新的最佳紀錄！" : `最佳紀錄 ${g.best || 0} 題・共答 ${asked} 題`),
          missed.length ? h("div", { class: "missed" }, h("div", { class: "eyebrow" }, "答錯的字，已排進今天的複習"), missed.map(x => h("div", null, h("b", null, x.w[0]), h("span", null, x.w[2])))) : null,
          after()));
      });
      leave.push(stop); return;
    }
    const cards = GAME_CARDS[key](P);
    if (!cards.length) return fill(root, note(key === "build" ? "上完一課的片語或跟讀之後，這裡就有句子可以排。" : "學過的單字裡還沒有適合這個遊戲的字，多上一課再來。", "lock"), h("a", { class: "btn", href: "#play" }, "換一個遊戲"));
    const t0 = Date.now(), run = quizRun(cards, (c, n) => {
      const secs = Math.round((Date.now() - t0) / 1000); g.n++; let line;
      if (key === "match") { const clean = c === n && n >= 12, best = clean && (g.best == null || secs < g.best); if (best) g.best = secs; line = `用時 ${mmss(secs)}` + (best && g.n > 1 ? "・新的最佳紀錄！" : g.best != null ? `・最佳 ${mmss(g.best)}` : "") + (clean ? "" : "・全部一次配對才算紀錄"); }
      else if (key === "daily") { const D = S.daily || (S.daily = {}), was = D[today()]; if (!was || c > was[0]) D[today()] = [c, n]; line = `連續 ${dailyRun()} 天完成每日挑戰`; }
      else { const best = g.best == null || g.of !== n || c > g.best; if (best) { g.best = c; g.of = n; } line = best && g.n > 1 ? "新的最佳紀錄！" : `最佳 ${g.best} / ${g.of}`; }
      save();
      run.querySelector(".result").append(...after(h("div", { class: "li-s" }, line)).flat(9).filter(Boolean));
    }, dock);
    fill(root, run);
  }
  if (key === "daily" && (S.daily || {})[today()]) {
    const d = S.daily[today()];
    return fill(root, h("div", { class: "card result" }, bubIc("check", "good"), h("div", { class: "li-t" }, "今天的挑戰完成了"), h("div", { class: "muted" }, `答對 ${d[0]} / ${d[1]}・連續 ${dailyRun()} 天`),
      h("div", { class: "col", style: "width:100%;gap:8px" }, h("a", { class: "btn primary big", href: "#play" }, "玩別的遊戲"), h("button", { class: "btn big", type: "button", "data-again": "", onclick: start }, ic("refresh", 18), "同一組再玩一次"))));
  }
  /* a game against the clock waits for the learner to say go */
  if (key === "speed" || key === "match") return fill(root, h("div", { class: "card result" }, bubIc(def[2], "ink"), h("div", { class: "li-t" }, def[3] + "。"), gameBest(key) ? h("span", { class: "pill" }, gameBest(key)) : null,
    h("button", { class: "btn primary big", type: "button", "data-go": "", onclick: start }, ic("play", 16), "開始")));
  start();
}
function playView(app) {
  const ready = gameReady(), d = (S.daily || {})[today()], run = dailyRun();
  const row = ([k, t, icn, sub]) => { const best = gameBest(k), inner = [bubIc(icn), h("div", { class: "grow" }, h("div", { class: "li-t" }, t), h("div", { class: "li-s" }, sub), best ? h("span", { class: "pill best" }, best) : null)];
    return ready ? h("a", { href: "#play-" + k }, inner, h("span", { class: "chev" }, ic("right", 18))) : h("div", { class: "locked" }, inner, h("span", { class: "state" }, ic("lock", 16))); };
  app.append(h("div", { class: "view" }, h("div", null, h("div", { class: "eyebrow" }, "PLAY"), h("h1", null, "單字遊戲")),
    !ready ? note("上完第 1 課的單字預習，單字本裡有 12 個字，遊戲就會開放。", "lock")
      : d ? h("a", { class: "card row nw", href: "#play-daily" }, bubIc("check", "good"), h("div", { class: "grow" }, h("div", { class: "li-t" }, "今天的每日挑戰完成了"), h("div", { class: "li-s" }, `答對 ${d[0]} / ${d[1]}・連續 ${run} 天`)), h("span", { class: "chev" }, ic("right", 18)))
      : h("a", { class: "callout", href: "#play-daily" }, bubIc("bolt"), h("div", { class: "grow" }, h("div", { class: "li-t" }, "每日挑戰"), h("div", { class: "li-s", style: "color:inherit;opacity:.75" }, "配對、劇照填空、聽寫排字・約 3 分鐘" + (run ? `・已經連續 ${run} 天` : ""))), ic("right", 18)),
    h("section", { class: "sec" }, secH("五種玩法"), h("div", { class: "list games" }, GAMES.map(row)),
      h("div", { class: "small muted" }, "題目都出自你學過的單字和句子。答錯的字會排進今天的複習，答對不會改變原本的複習時間。")),
    h("div", { class: "list" }, navRow("#awards", "award", "", "獎項", awardLine()), navRow("#review", "clock", "", "複習到期單字", dueWords().length ? `${dueWords().length} 個單字到期` : "今天沒有到期的單字"))));
}

/* ========== awards: what the learner has kept up, in steps ========== */
const logSum = k => Object.values(S.log).reduce((a, l) => a + (l[k] || 0), 0);
/* the longest run of days with five minutes or more; a rest day of the plan neither counts nor breaks it */
function bestStreak() {
  const days = Object.keys(S.mins).filter(d => S.mins[d] >= 5).sort(); let best = 0, run = 0, prev = null;
  for (const d of days) {
    let gap = false; if (prev) for (let x = addDays(prev, 1), n = 0; x < d && n < 400; x = addDays(x, 1), n++) if (!restDay(x)) { gap = true; break; }
    run = prev && !gap ? run + 1 : 1; best = Math.max(best, run); prev = d;
  }
  return best;
}
/* films watched: the main film of each lesson whose first viewing is ticked, and every film opened in the library */
const filmsSeen = () => new Set([...INDEX.stages.filter(m => m.v && (S.vtask && S.vtask[m.id] || []).includes("w1")).map(m => m.v), ...Object.keys(S.lib || {})]).size;
/* [key, icon, name, unit, the steps, the count so far, what counts] */
const AWARDS = [
  ["streak", "flame", "連續學習", "天", [3, 7, 14, 30, 60, 100, 200], bestStreak, "連續幾天，每天學 5 分鐘以上。計劃裡的休息日不算中斷。"],
  ["lessons", "clipboard", "完成的課", "課", [1, 10, 20, 50, 100, 150, 200], () => Object.keys(S.done).length, "上完的課數。"],
  ["words", "aa", "熟記的單字", "個", [10, 50, 100, 300, 600, 1200, 2400], () => vocabStats().known, "隔 4 天以上複習還記得的單字。"],
  ["stars", "star", "三星課", "課", [1, 5, 20, 50, 100, 200], () => Object.keys(S.done).filter(id => starsOf(id) >= 3).length, "每個步驟都做完，小測驗平均 85 分以上的課。"],
  ["films", "film", "看過的影片", "支", [1, 10, 30, 60, 120, 300], filmsSeen, "課裡的主影片，加上影片庫裡看過的影片。"],
  ["speak", "mic", "開口次數", "次", [10, 50, 200, 500, 1000, 3000], () => logSum("sp"), "跟讀、對話、口說任務，每說一次算一次。"],
  ["plan", "calendar", "照計劃完成", "天", [3, 7, 30, 60, 100, 200], () => Object.keys(planOf().hit).length, "把當天計劃的份上完的天數。"],
  ["daily", "bolt", "每日挑戰", "天", [1, 7, 30, 100], () => Object.keys(S.daily || {}).length, "完成每日挑戰的天數。"],
  ["speed", "timer", "60 秒快答", "題", [10, 15, 20, 25, 30], () => (S.game && S.game.speed || {}).best || 0, "一分鐘內答對的題數，算最好的一次。"]
];
const awardState = () => AWARDS.map(([k, icn, t, unit, steps, count, what]) => { const v = count(), tier = steps.filter(x => v >= x).length; return { k, icn, t, unit, steps, v, tier, next: steps[tier] || null, what }; });
/* the steps reached since the learner was last told. They are told once: on the card of a finished lesson or game, or by a note on the home page.
   A learner who comes to this version with a history is not told about every step at once: what they have counts as told. */
function awardsNew() {
  const st = awardState();
  if (!S.aw) { S.aw = Object.fromEntries(st.map(a => [a.k, a.tier])); save(); return []; }
  const out = st.filter(a => a.tier > (S.aw[a.k] || 0)); out.forEach(a => { S.aw[a.k] = a.tier; }); if (out.length) save();
  return out;
}
const prizeText = a => `${a.t} ${a.steps[a.tier - 1]} ${a.unit}`;
/* what a card says about the steps just reached: one is a line, several share one slip, so that the card's own button stays the heaviest thing on it */
const prizeBox = list => !list.length ? null : list.length === 1 ? h("div", { class: "prize" }, ic("award", 18), h("span", null, "新獎項　", h("b", null, prizeText(list[0]))))
  : h("div", { class: "prize many" }, h("div", { class: "prize-h" }, ic("award", 18), h("span", null, `新獎項 ${list.length} 個`)), h("div", { class: "prize-l" }, list.map(a => h("b", null, prizeText(a)))));
function awardLine() {
  const st = awardState(), got = st.reduce((a, x) => a + x.tier, 0), near = st.filter(a => a.next).sort((a, b) => (a.next - a.v) / a.next - (b.next - b.v) / b.next)[0];
  return `已得 ${got} 個` + (near ? `・下一個：${near.t} ${near.next} ${near.unit}` : "");
}
function awardsView(app) {
  const st = awardState(), got = st.reduce((a, x) => a + x.tier, 0), all = st.reduce((a, x) => a + x.steps.length, 0);
  awardsNew();   // looking at this page counts as being told
  app.append(h("div", { class: "view" }, backLink("#report", "紀錄"), h("div", null, h("div", { class: "eyebrow" }, "AWARDS"), h("h1", null, "獎項")),
    h("div", { class: "card row nw aw-sum" }, h("div", { class: "big-num" }, got), h("div", null, h("div", { class: "li-t" }, `個獎項`), h("div", { class: "li-s" }, `全部 ${all} 個。每一項做到下一個數字，就多一個。`))),
    h("div", { class: "awards" }, st.map(a => {
      const prev = a.tier ? a.steps[a.tier - 1] : 0, p = a.next ? clamp((a.v - prev) / (a.next - prev), 0, 1) : 1;
      return h("div", { class: "card aw" + (a.tier ? " got" : "") },
        h("div", { class: "row nw", style: "align-items:flex-start" }, bubIc(a.icn, a.tier ? "ink" : ""), h("div", { class: "grow" }, h("div", { class: "li-t" }, a.t), h("div", { class: "li-s" }, a.what)),
          h("div", { class: "aw-v" }, h("span", { class: "num" }, a.v.toLocaleString()), h("span", { class: "small" }, a.unit))),
        h("div", { class: "aw-steps", role: "img", "aria-label": `${a.steps.length} 個裡拿到 ${a.tier} 個` }, a.steps.map((x, i) => h("span", { class: i < a.tier ? "on" : "" }, i < a.tier ? ic("check", 11) : null, x.toLocaleString()))),
        a.next ? [h("div", { class: "bar ink" }, h("i", { style: `width:${p * 100}%` })), h("div", { class: "small muted" }, `再 ${(a.next - a.v).toLocaleString()} ${a.unit}拿到下一個`)] : h("div", { class: "small muted" }, "這一項的獎都拿到了"));
    }))));
}

/* ========== today's extra film: one a day from the lessons already finished, beyond their main films ========== */
let libPlay = "";   // the film the library opens on (set by a press on today's extra)
async function extraPick() {
  const t = today(); S.lib = S.lib || {};
  if (S.extra && S.extra.d === t) return S.extra.c ? S.extra : null;
  const ids = Object.keys(S.done).map(Number).filter(id => (INDEX.stages[id - 1] || {}).file).sort((a, b) => b - a), rnd = seeded(dayNo(t)); let found = null;
  for (const id of [...shuffleBy(ids.slice(0, 20), rnd), ...shuffleBy(ids.slice(20), rnd)].slice(0, 6)) {
    const s = await stageData(id); if (!s || !s.clips) continue;
    const c = s.clips.find((c, i) => i !== (s.main || 0) && !S.lib[c.yt]);
    if (c) { found = { d: t, id, c: { yt: c.yt, title: c.title, ch: c.ch, len: c.end ? c.end - (c.start || 0) : 0, acc: c.acc || "" } }; break; }
  }
  S.extra = found || { d: t }; save(); return found;
}
function extraSec() {
  const sec = h("section", { class: "sec", hidden: true });
  if (Object.keys(S.done).length) extraPick().then(x => {
    if (!x || !sec.isConnected) return;
    const c = x.c, seen = !!(S.lib || {})[c.yt];
    fill(sec, secH("今日加映", "#lib", "影片庫"), h("a", { class: "upnext extra", href: "#lib", onclick: () => { libPlay = c.yt; } }, still(c.yt, c.len ? mmss(c.len) : null),
      h("div", { style: "min-width:0" }, h("div", { class: "eyebrow" }, `第 ${x.id} 課的延伸影片`), h("div", { class: "lt" }, c.title), h("div", { class: "ls" }, h("span", null, [ACC[c.acc], c.ch].filter(Boolean).join("・")))),
      seen ? h("span", { class: "state done" }, ic("check", 16)) : h("span", { class: "chev" }, ic("right", 18))));
    sec.hidden = false;
  }).catch(() => { });
  return sec;
}

/* ========== study plan ========== */
/* The plan says on which days of the week the learner studies, for how many minutes, and up to which lesson.
   Every lesson is 60 units of course time, whatever its minutes, and a step keeps its place in it. Course time is cut into
   study days of `min` units, counted from the anchor g0, and a step belongs to the day its middle falls in. So at 60 minutes
   a day is one lesson and at 30 a lesson takes two days; a learner who stops half-way finishes that lesson on the next
   study day and is back on whole lessons after it. Nothing is piled up after a missed day: the finish date moves instead. */
const PLAN_MIN = [20, 30, 45, 60, 90], WD = "一二三四五六日";   // the week starts on Monday
/* the steps of a lesson, from the index alone: bit i of p is step i of ALL_STEPS */
const stepsOf = m => m.p != null ? ALL_STEPS.filter((s, i) => m.p >> i & 1) : m.n > STEPS.length ? ALL_STEPS : STEPS;
const stepOf = k => ALL_STEPS.find(s => s[0] === k) || ["", "", "", 0];
const dowOf = ds => { const [y, m, d] = ds.split("-").map(Number); return (new Date(y, m - 1, d).getDay() + 6) % 7; };
const daysBetween = (a, b) => { const u = s => { const [y, m, d] = s.split("-").map(Number); return Date.UTC(y, m - 1, d); }; return Math.round((u(b) - u(a)) / 864e5); };
/* the learner's plan. Until they set one it is the pace the course was built for: every day, 60 minutes, all lessons (auto: 1).
   days: seven flags from Monday, min: minutes a day, goal: last lesson (0 = the whole course), set: the day it was chosen,
   eta: the finish date it gave that day, g0: the anchor, pat: [[from, days]] every pattern of days so far, hit: { date: 1 } days whose share was done */
function planOf() {
  let p = S.plan;
  if (!p || !Array.isArray(p.days) || p.days.length !== 7 || !p.days.some(Boolean) || !PLAN_MIN.includes(p.min))
    p = S.plan = { auto: 1, days: [1, 1, 1, 1, 1, 1, 1], min: 60, goal: 0, set: today(), g0: 0, hit: p && p.hit || {} };
  if (!p.hit) p.hit = {};
  return p;
}
const goalMin = () => planOf().min;
/* a day the learner's own plan left free, by the pattern of days in force on that day */
function restDay(d) {
  const p = S.plan; if (!p || p.auto || !Array.isArray(p.pat)) return false;
  let days = null; for (const [from, ds] of p.pat) if (from <= d) days = ds;
  return !!days && !days[dowOf(d)];
}
const planGoal = p => { const n = INDEX.stages.length; return p.goal > 0 && p.goal < n ? p.goal : n; };
/* the steps still to do, from the lesson the learner is on up to the goal: { id, k, min, mid }, mid being the step's middle in course time */
function planOpen(p) {
  const out = [], goal = planGoal(p);
  for (const m of INDEX.stages) {
    if (m.id < S.stage || m.id > goal || !m.file || S.done[m.id]) continue;
    const st = stepsOf(m), tot = st.reduce((a, s) => a + s[3], 0), did = S.prog[m.id] || []; let at = (m.id - 1) * 60;
    for (const s of st) { const len = s[3] * 60 / tot; if (!did.includes(s[0])) out.push({ id: m.id, k: s[0], min: s[3], mid: at + len / 2 }); at += len; }
  }
  return out;
}
/* one study day's share of the open steps from index i on: [the index after it, where it ends in course time].
   A share under three tenths of the daily minutes (the tail of a lesson) takes the next day's with it. */
function planCut(open, i, p) {
  const E = 1e-6, endOf = x => p.g0 + (Math.floor((x - p.g0) / p.min + E) + 1) * p.min;
  let end = endOf(open[i].mid), j = i, mins = 0;
  const take = () => { while (j < open.length && open[j].mid < end - E) mins += open[j++].min; };
  take(); if (mins < p.min * .3 && j < open.length) { end = endOf(open[j].mid); take(); }
  return [j, end];
}
const planItems = steps => { const out = []; steps.forEach(s => { const l = out[out.length - 1]; if (l && l[0] === s.id) l[1].push(s.k); else out.push([s.id, [s.k]]); }); return out; };
const stepOpen = (id, k) => !S.done[id] && !(S.prog[id] || []).includes(k);
/* today's share. It is fixed the first time the app is opened on a day, so it stays the same list while its steps are ticked off:
   { d, it: [[lesson, [step keys]], ...], upto }, with rest: 1 on a day the plan leaves free. A share whose next open step is no
   longer the next step of the course (the learner moved to another lesson in the settings or by the placement test) is worked out again. */
function planDay(p = planOf()) {
  const t = today(), open = planOpen(p);
  if (p.day && p.day.d === t && Array.isArray(p.day.it)) {
    let next = null; for (const [id, ks] of p.day.it) { const k = ks.find(k => stepOpen(id, k)); if (k) { next = [id, k]; break; } }
    if (!next || (open.length && open[0].id === next[0] && open[0].k === next[1])) return p.day;
  }
  if (!p.days[dowOf(t)]) return p.day = { d: t, it: [], rest: 1 };
  if (!open.length) return p.day = { d: t, it: [] };
  const [j, upto] = planCut(open, 0, p);
  return p.day = { d: t, it: planItems(open.slice(0, j)), upto };
}
const shareLeft = it => it.reduce((a, [id, ks]) => a + ks.filter(k => stepOpen(id, k)).length, 0);
const shareSteps = it => it.reduce((a, [, ks]) => a + ks.length, 0);
const shareMin = it => it.reduce((a, [, ks]) => a + ks.reduce((b, k) => b + stepOf(k)[3], 0), 0);
/* a step was done: the day is marked the first time its share is complete. True when that happened just now. */
function planTick() {
  const p = planOf(), day = planDay(p);
  if (!day.it.length || p.hit[day.d] || shareLeft(day.it)) return false;
  p.hit[day.d] = 1; save(); return true;
}
/* the plan laid out from today on: today's share, every study day after it, the days each lesson starts and ends on, the finish date
   (null when nothing is left to do) */
function planSched(p = planOf()) {
  const day = planDay(p), E = 1e-6, open = planOpen(p), rest = day.upto != null ? open.filter(s => s.mid >= day.upto - E) : open;
  const days = [], by = {}, put = (it, d) => it.forEach(([id]) => { (by[id] || (by[id] = [d, d]))[1] = d; });
  put(day.it, day.d);
  for (let i = 0, d = day.d; i < rest.length;) {
    do d = addDays(d, 1); while (!p.days[dowOf(d)]);
    const [j] = planCut(rest, i, p), it = planItems(rest.slice(i, j)); put(it, d); days.push({ d, it }); i = j;
  }
  return { p, day, days, by, open, eta: days.length ? days[days.length - 1].d : shareLeft(day.it) ? day.d : null };
}
/* how far the finish date has moved since the learner set the plan, in days: later (+) or earlier (-); null when no date was promised */
const planDrift = sc => sc.p.auto || !sc.p.eta || !sc.eta ? null : daysBetween(sc.p.eta, sc.eta);
/* a plan with these choices, starting where the learner is now. A learner who has already done today's share, or studied
   about that long today, starts it on the next study day. */
function planDraft(days, min, goal) {
  const old = planOf(), t = today(), first = INDEX.stages.find(m => m.id >= S.stage && m.file && !S.done[m.id]);
  const met = !!old.hit[t] || (S.mins[t] || 0) >= min - 5, ds = days.map(x => x ? 1 : 0);
  return { days: ds, min, goal: goal >= INDEX.stages.length ? 0 : goal, set: t, g0: ((first ? first.id : 1) - 1) * 60, hit: old.hit,
    pat: [...(old.pat || []).filter(x => x[0] < t), [t, ds]].slice(-12), day: met ? { d: t, it: [] } : null };
}
function planSave(days, min, goal) { const p = S.plan = planDraft(days, min, goal); p.eta = planSched(p).eta; save(); }
/* the finish date the learner was promised becomes the one the plan gives today */
function planRebase() { const p = planOf(); p.eta = planSched(p).eta; save(); }
/* the learner moved to another lesson by hand (placement test, settings). That is neither ahead of the plan nor behind it:
   the study days are counted from the new lesson, a goal that now lies behind moves to the end of the level they are in,
   and the promised date is the one the plan gives from there. A share that was already done today stays done. */
function planJump() {
  const p = S.plan; if (!p || p.auto) return;
  const n = INDEX.stages.length, at = Math.min(S.stage, n), first = INDEX.stages.find(m => m.id >= S.stage && m.file && !S.done[m.id]);
  if (p.goal && at > p.goal) { const L = INDEX.levels.find(x => at >= x.from && at <= x.to); p.goal = L && L.to < n ? L.to : 0; }
  if (first) p.g0 = (first.id - 1) * 60;
  if (p.day && Array.isArray(p.day.it) && !shareLeft(p.day.it)) delete p.day.upto;
  p.eta = planSched(p).eta; save();
}

/* ---------- the plan in words ---------- */
const md = ds => +ds.slice(5, 7) + "/" + +ds.slice(8);
const dateZh = ds => { const [y, m, d] = ds.split("-").map(Number); return (y !== +today().slice(0, 4) ? y + " 年 " : "") + m + " 月 " + d + " 日"; };
const dayName = ds => { const n = daysBetween(today(), ds); return n === 0 ? "今天" : n === 1 ? "明天" : n === 2 ? "後天" : n > 2 && n < 7 ? "週" + WD[dowOf(ds)] : md(ds); };
const paceText = p => { const n = p.days.filter(Boolean).length; return (n === 7 ? "每天" : `每週 ${n} 天・每天`) + ` ${p.min} 分鐘`; };
const goalText = p => { const g = planGoal(p), n = INDEX.stages.length, L = INDEX.levels.find(x => g >= x.from && g <= x.to); return g >= n ? `全部 ${n} 課` : `${L.lv} ${LV[L.lv] || ""}（到第 ${g} 課）`; };
const goalDone = p => "上完" + (planGoal(p) >= INDEX.stages.length ? "" : " ") + goalText(p);
/* which steps of a lesson a share holds: nothing for the whole lesson, the names of up to three steps, "the first 到 the last" for more */
const stepNames = (id, ks) => { if (ks.length >= stepsOf(INDEX.stages[id - 1]).length) return ""; const n = ks.map(k => stepOf(k)[1]); return n.length <= 3 ? n.join("、") : n[0] + "到" + n[n.length - 1]; };
const shareTitle = it => it.length === 1 ? `第 ${it[0][0]} 課　${INDEX.stages[it[0][0] - 1].t}` : `第 ${it.map(x => x[0]).join("、")} 課`;
const shareSub = it => it.map(([id, ks]) => { const n = stepNames(id, ks); return it.length > 1 ? `第 ${id} 課${n ? "的" + n : "整課"}` : n || `整課 ${ks.length} 步`; }).join("，");

/* ---------- the plan on screen ---------- */
/* the mark of a row of today's plan: its number, as on the cue sheet of a lesson, a tick once it is done, a moon on a rest day */
const planMark = (rows, kind) => h("span", { class: "cue-n" }, kind === "ok" ? ic("check", 14) : kind === "rest" ? ic("moon", 14) : pad(rows.length + 1));
/* today's plan on the home page: the day's share of the course, then the words that are due */
function todayPlan(sc) {
  const { p, day } = sc, due = dueWords().length, drift = planDrift(sc), rows = [];
  day.it.forEach(([id, ks]) => {
    const m = INDEX.stages[id - 1], left = ks.filter(k => stepOpen(id, k)).length, lock = id > S.stage, names = stepNames(id, ks);
    const sub = [names || `整課 ${ks.length} 步`, !left ? "完成" : left < ks.length ? `還剩 ${left} 步` : `約 ${shareMin([[id, ks]])} 分鐘`, lock && left ? `先上完第 ${S.stage} 課` : null].filter(Boolean).join("・");
    rows.push(h(lock ? "div" : "a", { href: lock ? null : "#stage-" + id, class: left ? "" : "ok" }, planMark(rows, left ? "" : "ok"), h("div", { class: "grow" }, h("div", { class: "li-t" }, `第 ${id} 課　${m.t}`), h("div", { class: "li-s" }, sub)), lock ? null : h("span", { class: "chev" }, ic("right", 16))));
  });
  if (day.rest) rows.push(h("div", null, planMark(rows, "rest"), h("div", { class: "grow" }, h("div", { class: "li-t" }, "今天是休息日"), h("div", { class: "li-s" }, "計劃裡今天不排課。想多學一點，照上面的課往下上就可以。"))));
  else if (!day.it.length) rows.push(sc.open.length
    ? h("div", { class: "ok" }, planMark(rows, "ok"), h("div", { class: "grow" }, h("div", { class: "li-t" }, "今天的份已經上完"), h("div", { class: "li-s" }, "新的計劃從下一個上課日開始。")))
    : planGoal(p) >= INDEX.stages.length ? h("div", { class: "ok" }, planMark(rows, "ok"), h("div", { class: "grow" }, h("div", { class: "li-t" }, "全部的課都上完了"), h("div", { class: "li-s" }, "每天複習到期的單字，保持開口的習慣。")))
    : h("a", { class: "ok", href: "#plan" }, planMark(rows, "ok"), h("div", { class: "grow" }, h("div", { class: "li-t" }, "計劃裡的課都上完了"), h("div", { class: "li-s" }, "訂下一個目標，繼續往下上。")), h("span", { class: "chev" }, ic("right", 16))));
  if (Object.keys(S.words).length) rows.push(due
    ? h("a", { href: "#review" }, planMark(rows, ""), h("div", { class: "grow" }, h("div", { class: "li-t" }, "複習到期單字"), h("div", { class: "li-s" }, `${due} 個單字・約 ${Math.max(3, Math.ceil(due / 4))} 分鐘`)), h("span", { class: "chev" }, ic("right", 16)))
    : h("div", { class: "ok" }, planMark(rows, "ok"), h("div", { class: "grow" }, h("div", { class: "li-t" }, "複習到期單字"), h("div", { class: "li-s" }, "今天沒有到期的單字"))));
  if (gameReady()) { const d = (S.daily || {})[today()]; rows.push(d
    ? h("a", { class: "ok", href: "#play" }, planMark(rows, "ok"), h("div", { class: "grow" }, h("div", { class: "li-t" }, "每日挑戰"), h("div", { class: "li-s" }, `完成・答對 ${d[0]} / ${d[1]}`)), h("span", { class: "chev" }, ic("right", 16)))
    : h("a", { href: "#play-daily" }, planMark(rows, ""), h("div", { class: "grow" }, h("div", { class: "li-t" }, "每日挑戰"), h("div", { class: "li-s" }, "配對、劇照填空、聽寫排字・約 3 分鐘")), h("span", { class: "chev" }, ic("right", 16)))); }
  const cap = paceText(p) + (sc.eta ? `・預計 ${dateZh(sc.eta)}${goalDone(p)}` : sc.open.length ? "" : "・已經" + goalDone(p));
  return h("section", { class: "sec" }, secH("今日計劃", "#plan", p.auto ? "訂我的計劃" : "調整計劃"), h("div", { class: "list plan-today" }, rows),
    h("div", { class: "plan-cap" }, h("span", null, cap), drift > 0 ? h("span", { class: "pill sig" }, `晚 ${drift} 天`) : drift < 0 ? h("span", { class: "pill good" }, `超前 ${-drift} 天`) : null));
}
const PACE = { 20: "一課分三天上", 30: "一課分兩天上", 45: "四個上課日上完三課", 60: "一個上課日上一課", 90: "兩個上課日上完三課" };
function planView(app) {
  const root = h("div", { class: "view" }); app.append(root);
  const p0 = planOf(); let fd = p0.days.slice(), fm = p0.min, fg = planGoal(p0);   // the choices being edited
  const paint = () => {
    const sc = planSched(), { p, day } = sc, t = day.d, total = INDEX.stages.length, goal = planGoal(p), drift = planDrift(sc);
    const openIds = [...new Set(sc.open.map(s => s.id))], leftToday = shareLeft(day.it), daysLeft = sc.days.length + (leftToday ? 1 : 0);
    const status = !sc.eta ? (goal >= total ? "全部的課都上完了。" : "下面可以訂下一個目標。") : p.auto ? "這是預設的節奏，下面可以改成適合你的。" : drift > 0 ? `比原訂的 ${dateZh(p.eta)}晚 ${drift} 天。` : drift < 0 ? `比原訂的 ${dateZh(p.eta)}早 ${-drift} 天。` : "照計劃進行。";
    const pass = h("div", { class: "pass plan-pass" },
      h("div", { class: "pass-main" },
        h("div", { class: "eyebrow" }, "FINISH · " + (sc.eta ? "預計完成日" : "目標達成")),
        sc.eta ? h("div", { class: "pass-lv" }, h("span", { class: "num" }, md(sc.eta)), h("div", { style: "min-width:0" }, h("b", null, `${sc.eta.slice(0, 4)} 年・週${WD[dowOf(sc.eta)]}`), h("span", null, `還有 ${openIds.length} 課`)))
          : h("div", { class: "pass-lv" }, h("span", { class: "num" }, "100%"), h("div", { style: "min-width:0" }, h("b", null, "計劃完成"), h("span", null, `共 ${goal} 課`))),
        h("div", { class: "plan-facts" }, h("div", null, ic("flag", 15), h("span", null, goalDone(p))), h("div", null, ic("clock", 15), h("span", null, paceText(p)))),
        h("div", { class: "track-cap" }, status)),
      h("div", { class: "pass-stub" }, h("span", { class: "eyebrow" }, "還有"), h("span", { class: "num" }, daysLeft), h("span", { class: "mono" }, "個上課日")));
    const behind = drift > 0 ? h("div", { class: "card col" },
      h("div", { class: "row nw", style: "align-items:flex-start" }, bubIc("calendar", "warn"), h("div", { class: "grow" }, h("div", { class: "li-t" }, `進度比計劃晚了 ${drift} 天`), h("div", { class: "li-s" }, "沒上到的課不會擠到後面的日子，只有完成日往後移。在上課日多上一兩步就能趕回來，也可以把完成日改成現在算出來的日期。"))),
      h("button", { class: "btn", type: "button", style: "align-self:flex-start", onclick: () => { planRebase(); toast("完成日已更新"); paint(); } }, ic("refresh", 16), `完成日改成 ${dateZh(sc.eta)}`)) : null;
    /* this week, Monday first: what was done, what today holds, what the days ahead hold */
    const dow = dowOf(t), first = Object.keys(S.mins).sort()[0] || t, week = Array.from({ length: 7 }, (_, i) => {
      const d = addDays(t, i - dow), m = Math.round(S.mins[d] || 0); let tt, sub = "", ok = false, cls = "";
      if (d === t) {
        cls = " now";
        if (day.it.length) { tt = shareTitle(day.it); sub = shareSub(day.it) + "・" + (!leftToday ? "完成" : leftToday < shareSteps(day.it) ? `還剩 ${leftToday} 步` : `約 ${shareMin(day.it)} 分鐘`); ok = !leftToday; }
        else if (day.rest) { tt = "休息日"; sub = m >= 5 ? `還是學了 ${m} 分鐘` : "今天不排課"; }
        else { tt = sc.open.length ? "今天的份已經上完" : "計劃裡的課都上完了"; sub = m ? `學了 ${m} 分鐘` : ""; ok = true; }
      } else if (d < t) {
        if (p.hit[d]) { tt = "完成當天的計劃"; sub = `學了 ${m} 分鐘`; ok = true; }
        else if (m >= 5) tt = `學了 ${m} 分鐘`;
        else { tt = restDay(d) ? "休息日" : d < first ? "還沒開始" : "沒有上課"; cls = " off"; }
      } else {
        const f = sc.days.find(x => x.d === d);
        if (f) { tt = shareTitle(f.it); sub = shareSub(f.it) + `・約 ${shareMin(f.it)} 分鐘`; }
        else { tt = p.days[i] ? "沒有排課" : "休息日"; cls = " off"; }
      }
      return h("div", { class: "pl-row" + cls }, h("span", { class: "pl-d" }, WD[i]), h("div", { class: "grow" }, h("div", { class: "li-t" }, tt), sub ? h("div", { class: "li-s" }, sub) : null), ok ? h("span", { class: "state done" }, ic("check", 16)) : null);
    });
    /* each level up to the goal with the day its last lesson falls on */
    const miles = INDEX.levels.filter(L => L.from <= goal).map(L => {
      const to = Math.min(L.to, goal), mine = openIds.filter(id => id >= L.from && id <= to), doneN = INDEX.stages.filter(s => s.id >= L.from && s.id <= to && S.done[s.id]).length;
      const end = mine.length && sc.by[mine[mine.length - 1]] ? sc.by[mine[mine.length - 1]][1] : null, cur = S.stage >= L.from && S.stage <= to;
      return h("div", { class: "pl-row" + (cur ? " now" : "") + (mine.length ? "" : " off") }, h("span", { class: "pl-lv" }, L.lv),
        h("div", { class: "grow" }, h("div", { class: "li-t" }, LV[L.lv] || L.lv), h("div", { class: "li-s" }, h("span", { class: "nb" }, `第 ${L.from} 到 ${to} 課`), "・", h("span", { class: "nb" }, mine.length ? `還有 ${mine.length} 課` : doneN ? "已經上完" : "已經跳過"))),
        end ? h("span", { class: "pl-when" }, h("b", null, md(end)), h("span", null, (end.slice(0, 4) !== t.slice(0, 4) ? end.slice(0, 4) + "・" : "") + "週" + WD[dowOf(end)])) : mine.length ? null : h("span", { class: "state done" }, ic("check", 16)));
    });
    /* the form: days of the week, minutes a day, how far to go; the finish date follows every change */
    const prevEl = h("div", { class: "pl-prev" });
    const prev = () => { const q = planDraft(fd, fm, fg), e = planSched(q), n = e.days.length + (shareLeft(e.day.it) ? 1 : 0);
      fill(prevEl, ic("calendar", 18), h("div", { class: "grow" }, e.eta ? [h("div", { class: "li-t" }, `預計 ${dateZh(e.eta)}上完`), h("div", { class: "li-s" }, `${paceText(q)}，${PACE[fm]}，還有 ${n} 個上課日。`)] : h("div", { class: "li-t" }, fg >= total ? "全部的課都上完了。" : "這個目標已經上完了，選遠一點的目標。"))); };
    const dayBtns = [...WD].map((c, i) => h("button", { type: "button", class: "pl-dow" + (fd[i] ? " on" : ""), "aria-pressed": fd[i] ? "true" : "false", "aria-label": "週" + c, onclick: e => {
      if (fd[i] && fd.filter(Boolean).length === 1) { toast("一週至少要有一天"); return; }
      fd[i] = fd[i] ? 0 : 1; e.currentTarget.classList.toggle("on", !!fd[i]); e.currentTarget.setAttribute("aria-pressed", fd[i] ? "true" : "false"); prev(); } }, c));
    const minBtns = PLAN_MIN.map(v => h("button", { type: "button", class: fm === v ? "on" : "", "data-min": v, onclick: e => { fm = v; minBtns.forEach(b => b.classList.toggle("on", b === e.currentTarget)); prev(); } }, String(v)));
    const at = Math.min(S.stage, total), curLv = Math.max(0, INDEX.levels.findIndex(L => at >= L.from && at <= L.to));
    const goalSel = h("select", { class: "sel wide", "aria-label": "目標" }, INDEX.levels.slice(curLv).map(L => h("option", { value: L.to, selected: fg === L.to || null }, L.to >= total ? `上完全部 ${total} 課` : `上完 ${L.lv} ${LV[L.lv] || ""}（到第 ${L.to} 課）`)));
    goalSel.onchange = () => { fg = +goalSel.value; prev(); }; fg = +goalSel.value; prev();
    fill(root, backLink("#home", "今日"), h("div", null, h("div", { class: "eyebrow" }, "STUDY PLAN"), h("h1", null, "學習計劃")),
      pass, behind,
      h("section", { class: "sec" }, secH("本週"), h("div", { class: "list plan-list" }, week)),
      h("section", { class: "sec" }, secH("各級預計完成日"), h("div", { class: "list plan-list" }, miles)),
      h("section", { class: "sec" }, secH(p.auto ? "訂我的計劃" : "調整計劃"), h("div", { class: "card col", style: "gap:16px" },
        h("div", { class: "col", style: "gap:8px" }, h("div", { class: "li-t" }, "每週哪幾天上課"), h("div", { class: "pl-dows", role: "group", "aria-label": "每週哪幾天上課" }, dayBtns)),
        h("div", { class: "col", style: "gap:8px" }, h("div", { class: "li-t" }, "每天幾分鐘"), h("div", { class: "seg-ctl pl-min", role: "group", "aria-label": "每天幾分鐘" }, minBtns)),
        h("div", { class: "col", style: "gap:8px" }, h("div", { class: "li-t" }, "目標"), goalSel),
        prevEl,
        h("button", { class: "btn primary big", type: "button", "data-save": "", onclick: () => { planSave(fd, fm, fg); toast("計劃已儲存"); paint(); window.scrollTo(0, 0); } }, p.auto ? "用這個計劃" : "儲存計劃"),
        h("div", { class: "small muted" }, "這個 APP 不會發通知提醒你。固定一個時間打開它，首頁的今日計劃會告訴你今天上到哪裡。"))));
  };
  paint();
}

/* ========== report ========== */
/* one sentence on the weakest of the five skills, so the chart ends in something to do */
function skillNote() {
  const tips = { vocab: "每天把到期的單字複習完，答錯的字多看例句。", grammar: "句型那一步看完說明再作答，答錯的題目讀一次解釋。", phrase: "片語先大聲跟讀例句，再做小測驗。", listen: "聽力題先按 0.7× 慢速聽一次，再選答案。", speak: "跟讀時先聽慢速示範，一句一句說。" };
  const all = [["vocab", "單字"], ["grammar", "文法"], ["phrase", "片語"], ["listen", "聽力"], ["speak", "口說"]].map(([k, t]) => [k, t, pct(k)]).filter(x => x[2] != null);
  if (!all.length) return h("div", { class: "small muted" }, "開始上課後，這裡會顯示單字、文法、片語、聽力、口說五項的正確率。");
  const w = all.slice().sort((a, b) => a[2] - b[2])[0];
  return h("div", { class: "row nw", style: "align-items:flex-start" }, bubIc("target", w[2] < 70 ? "warn" : "good"), h("div", null, h("div", { class: "li-t" }, w[2] < 70 ? `先加強${w[1]}：目前 ${w[2]}%` : `五項都在 70% 以上，最低是${w[1]} ${w[2]}%`), h("div", { class: "li-s" }, (w[2] < 70 ? tips[w[0]] : "保持每天一課的節奏。") + "數字是答題正確率與跟讀平均分數。")));
}
function reportView(app) {
  const days = Array.from({ length: 14 }, (_, i) => addDays(today(), i - 13)), vals = days.map(d => Math.round(S.mins[d] || 0)), sc = planSched(), goal = sc.p.min, max = Math.max(goal, ...vals), BH = 112;
  const chart = h("div", { class: "bars14", role: "img", "aria-label": "最近 14 天每天學習分鐘數：" + vals.join("、") },
    h("div", { class: "goal", style: `bottom:${14 + goal / max * BH}px` }, h("span", null, goal + " 分")),
    vals.map((v, i) => h("div", { class: "b" + (v ? " has" : "") + (i === 13 ? " today" : ""), title: `${days[i]}：${v} 分鐘` }, h("i", { style: `height:${Math.max(3, v / max * BH)}px` }), h("span", null, days[i].slice(8)))));
  /* 12 weeks, Monday on top: each square is one day, darker = more minutes (4 steps up to the plan's minutes a day) */
  const dow = (new Date().getDay() + 6) % 7, startOff = -dow - 7 * 11;
  const heat = h("div", { class: "heat", role: "img", "aria-label": "最近 12 週的學習日" }, Array.from({ length: 84 }, (_, i) => { const off = startOff + i, d = addDays(today(), off), m = S.mins[d] || 0; return h("i", { class: off > 0 ? "fut" : m >= goal ? "l4" : m >= goal * 2 / 3 ? "l3" : m >= goal / 3 ? "l2" : m >= 1 ? "l1" : "", title: off > 0 ? "" : `${d}：${Math.round(m)} 分鐘` }); }));
  const logDays = [...new Set([...Object.keys(S.log), ...Object.keys(S.mins)])].sort().reverse().slice(0, 90);
  const logList = h("div", { class: "list" }), logMore = h("div"); let logN = 7;
  const logRow = d => {
    const L = S.log[d] || { q: [0, 0], sp: 0, nw: 0, st: [] }, m = Math.round(S.mins[d] || 0);
    return h("div", { class: "logrow" }, h("div", { class: "row", style: "justify-content:space-between" }, h("span", { class: "mono", style: "font-weight:700" }, d.replace(/-/g, "/")), h("span", { class: "pill " + (m >= goal ? "good" : m >= goal / 3 ? "" : "bad") }, m + " 分鐘")),
      h("div", { class: "li-s" }, [L.st.length ? "完成第 " + L.st.join("、") + " 課" : "沒有完成整課", `新單字 ${L.nw}`, L.q[1] ? `答題正確率 ${Math.round(100 * L.q[0] / L.q[1])}%（${L.q[0]}/${L.q[1]}）` : null, L.sp ? `開口練習 ${L.sp} 次` : null].filter(Boolean).join("・")));
  };
  const paintLog = () => { fill(logList, ...logDays.slice(0, logN).map(logRow)); fill(logMore, ...(logDays.length > logN ? [h("button", { class: "btn", type: "button", style: "width:100%", onclick: () => { logN += 14; paintLog(); } }, `再看更早的紀錄（還有 ${logDays.length - logN} 天）`)] : [])); };
  paintLog();
  const totalMin = Math.round(Object.values(S.mins).reduce((a, b) => a + b, 0)), studied = Object.values(S.mins).filter(m => m >= 5).length;
  app.append(h("div", { class: "view" }, h("div", null, h("div", { class: "eyebrow" }, "PROGRESS"), h("h1", null, "學習紀錄")),
    passCard(),
    h("div", { class: "list" }, navRow("#plan", "calendar", "", "學習計劃", paceText(sc.p) + (sc.eta ? `・預計 ${dateZh(sc.eta)}上完` : "・計劃裡的課都上完了")), navRow("#awards", "award", "", "獎項", awardLine())),
    h("div", { class: "stats" }, stat(streak(), "連續天數", "flame", "warn"), stat(studied, "學習天數", "calendar"), stat(totalMin, "累計分鐘", "clock"), stat(Object.keys(S.done).length, "完成課數", "check", "good")),
    h("section", { class: "sec" }, secH("五項能力"), h("div", { class: "card col", style: "gap:12px" },
      radar([["單字", pct("vocab")], ["文法", pct("grammar")], ["片語", pct("phrase")], ["聽力", pct("listen")], ["口說", pct("speak")]]),
      skillNote())),
    h("section", { class: "sec" }, secH("最近 14 天"), h("div", { class: "card col", style: "gap:14px" }, chart, h("div", { class: "small muted" }, `每天學習的分鐘數，虛線是計劃裡每天 ${goal} 分鐘的目標。`))),
    h("section", { class: "sec" }, secH("最近 12 週"), h("div", { class: "card col" }, heat, h("div", { class: "row", style: "justify-content:space-between" }, h("span", { class: "small muted" }, "一格一天，由上到下是週一到週日"), h("span", { class: "legend" }, "少", h("i"), h("i", { style: "background:color-mix(in srgb,var(--signal) 28%,var(--surface-2))" }), h("i", { style: "background:color-mix(in srgb,var(--signal) 55%,var(--surface-2))" }), h("i", { style: "background:color-mix(in srgb,var(--signal) 80%,var(--surface-2))" }), h("i", { style: "background:var(--signal)" }), "多")))),
    h("section", { class: "sec" }, secH("每日學習日誌"), logDays.length ? [logList, logMore] : emptyCard("calendar", "還沒有紀錄", "開始上課後，每天的紀錄會出現在這裡。"))));
}
function meView(app) {
  const rate = h("select", { class: "sel", "aria-label": "示範朗讀語速" }, [[.8, "慢速"], [1, "正常"], [1.15, "快速"]].map(([v, t]) => h("option", { value: v, selected: S.settings.rate == v || null }, t)));
  rate.onchange = () => { S.settings.rate = +rate.value; save(); toast("已更新"); };
  const resetBox = h("div");
  const jump = h("select", { class: "sel", "aria-label": "選擇課程" }, INDEX.stages.filter(s => s.file).map(s => h("option", { value: s.id, selected: s.id === Math.min(S.stage, INDEX.stages.length) || null }, `第 ${s.id} 課：${s.t}`)));
  const themeBtns = [["auto", "跟隨手機"], ["light", "淺色"], ["dark", "深色"]].map(([v, t]) => h("button", { type: "button", class: (S.settings.theme || "auto") === v ? "on" : "", onclick: e => { S.settings.theme = v; save(); applyTheme(); themeBtns.forEach(b => b.classList.toggle("on", b === e.currentTarget)); } }, t));
  const verSt = h("div", { class: "li-s" }, "檢查中…"), verBtn = h("button", { class: "btn", style: "align-self:flex-start", onclick: () => { verBtn.disabled = true; verBtn.textContent = "更新中…"; hardReload(); } }, ic("refresh", 16), "強制更新到最新版");
  latestVer().then(v => verSt.textContent = v == null ? "目前離線，無法檢查。" : v > APP_VER ? `有新版 v${v}，按下面的按鈕更新。` : "已經是最新版");
  app.append(h("div", { class: "view" }, h("div", null, h("div", { class: "eyebrow" }, "SETTINGS"), h("h1", null, "設定")),
    h("section", { class: "sec" }, secH("外觀"), h("div", { class: "card col" }, h("div", { class: "seg-ctl", style: "align-self:flex-start", role: "group", "aria-label": "外觀" }, themeBtns), h("div", { class: "small muted" }, "深色適合晚上看影片，淺色適合白天閱讀。"))),
    h("section", { class: "sec" }, secH("學習"), h("div", { class: "list" },
      h("a", { href: "#plan" }, bubIc("calendar"), h("div", { class: "grow" }, h("div", { class: "li-t" }, "學習計劃"), h("div", { class: "li-s" }, paceText(planOf()) + "・" + goalDone(planOf()))), h("span", { class: "chev" }, ic("right", 16))),
      (() => { const nf = nameField(); return h("label", { style: "flex-wrap:wrap" }, bubIc("users"), h("div", { class: "grow" }, h("div", { class: "li-t" }, "你的英文名字"), h("div", { class: "li-s" }, "課程裡的自我介紹會用這個名字")), h("div", { style: "flex-basis:100%" }, nf.input)); })(),
      h("label", null, bubIc("speaker"), h("div", { class: "grow" }, h("div", { class: "li-t" }, "示範朗讀語速")), rate),
      h("label", null, bubIc("bolt"), h("div", { class: "grow" }, h("div", { class: "li-t" }, "答題音效")), h("input", { type: "checkbox", class: "switch", role: "switch", "aria-label": "答題音效", checked: S.settings.sfx !== false || null, onchange: e => { S.settings.sfx = e.target.checked; save(); if (e.target.checked) FX.good(); } })),
      h("a", { href: "#sound" }, bubIc("mic", Speech.has && micMode() !== "type" ? "good" : ""), h("div", { class: "grow" }, h("div", { class: "li-t" }, "聲音與麥克風檢查"), h("div", { class: "li-s" }, [Speech.has ? "可以播放發音" : "不能播放發音", { listen: "有語音辨識", tape: "用錄音回放", type: "不能使用麥克風" }[micMode()]].join("・"))), h("span", { class: "chev" }, ic("right", 16))))),
    h("section", { class: "sec" }, secH("程度與進度"), h("div", { class: "card col", style: "gap:12px" },
      h("div", null, S.placed ? `上次程度測驗（${S.placed.d}）：通過 ${S.placed.passed} 關，建議從第 ${S.placed.start} 課開始。` : "還沒做過程度測驗。"), h("a", { class: "btn primary", href: "#placement", style: "align-self:flex-start" }, ic("compass", 18), S.placed ? "重新測驗" : "開始測驗"),
      h("div", { class: "small muted" }, "或直接選程度："), h("div", { class: "row" }, INDEX.levels.map(L => h("button", { class: "btn sm" + (S.stage >= L.from && Math.min(S.stage, INDEX.stages.length) <= L.to ? " ink" : ""), onclick: () => { S.stage = L.from; save(); planJump(); toast(`已設定從第 ${L.from} 課開始`); route(); } }, `${L.lv} ${LV[L.lv] || ""}`))),
      h("div", { class: "small muted" }, "跳到已開放的某一課（會解鎖到你選的那一課）："), h("div", { class: "row" }, jump, h("button", { class: "btn", onclick: () => { S.stage = Math.max(S.stage, +jump.value); save(); planJump(); location.hash = "stage-" + jump.value; } }, "前往")))),
    h("section", { class: "sec" }, secH("加到手機主畫面"), h("div", { class: "list" },
      h("div", null, bubIc("share"), h("div", { class: "grow" }, h("div", { class: "li-t" }, "iPhone"), h("div", { class: "li-s" }, "用 Safari 開啟，點下方的分享按鈕，選「加入主畫面」。"))),
      h("div", null, bubIc("dots"), h("div", { class: "grow" }, h("div", { class: "li-t" }, "Android"), h("div", { class: "li-s" }, "用 Chrome 開啟，點右上角的選單，選「加到主畫面」或「安裝應用程式」。"))),
      h("div", null, bubIc("phone"), h("div", { class: "grow" }, h("div", { class: "li-s" }, "之後從主畫面的圖示打開，就會全螢幕使用。進度存在這支手機的瀏覽器裡。"))))),
    h("section", { class: "sec" }, secH("版本"), h("div", { class: "card col" }, h("div", { class: "row", style: "align-items:baseline" }, h("span", { class: "num", style: "font-size:30px;line-height:1" }, "v" + APP_VER), verSt), verBtn, h("div", { class: "small muted" }, "APP 打開時會自動檢查新版。按這個按鈕會清掉舊的暫存並重新載入，學習進度不會被刪除。"))),
    h("section", { class: "sec" }, secH("影片來源"), h("div", { class: "card col small" }, h("div", null, "所有影片都是 YouTube 上公開的影片，由官方頻道或創作者本人上傳，在 APP 裡用 YouTube 播放器播放。影片的著作權屬於原作者。"),
      h("div", { class: "row" }, h("a", { href: "https://www.youtube.com/t/terms", target: "_blank", rel: "noopener" }, "YouTube 服務條款"), h("a", { href: "https://policies.google.com/privacy", target: "_blank", rel: "noopener" }, "Google 隱私權政策")))),
    INDEX.tot.photos ? h("section", { class: "sec" }, secH("圖片來源"), h("div", { class: "card col small" }, h("div", null, `單字卡上的 ${INDEX.tot.photos} 張照片來自可以商業使用的免費圖庫，著作權屬於原攝影者。每張照片的攝影者、授權方式和原始頁面都列在清單裡。`),
      h("a", { class: "btn sm", href: "#credits", style: "align-self:flex-start" }, ic("photo", 16), "看每張照片的來源"))) : null,
    h("section", { class: "sec" }, secH("重設"), h("div", { class: "card col" }, h("button", { class: "btn", style: "align-self:flex-start", onclick: () => fill(resetBox, h("div", { class: "col" }, note("確定清除所有進度？這個動作無法復原。", "alert"), h("div", { class: "row" }, h("button", { class: "btn rec", onclick: () => { S = DEF(); S.ob = 1; save(); applyTheme(); location.hash = "home"; } }, "確定清除"), h("button", { class: "btn", onclick: () => resetBox.replaceChildren() }, "取消")))) }, ic("trash", 16), "清除所有進度"), resetBox))));
}

/* ========== sound & microphone check ========== */
/* one page that shows what this phone and this browser can do, with a try-out for each: the voice, the microphone, the video player */
function soundView(app) {
  const LINE = "Nice to meet you.", ua = navigator.userAgent || "";
  const standalone = !!(window.matchMedia && matchMedia("(display-mode: standalone)").matches) || navigator.standalone === true;
  const where = inApp ? `${inApp} 的內建瀏覽器` : standalone ? "從主畫面開啟" : "一般瀏覽器";
  const status = h("div", { class: "list" }), micBox = h("div", { class: "col", style: "gap:12px" }), facts = h("div", { class: "facts-line" });
  /* good: true = works, false = does not, a text = works another way or is not known yet (said in a plain pill), null = nothing to judge. no: the word for false */
  const item = (icn, good, t, s, no) => h("div", null, bubIc(icn, good === true ? "good" : ""), h("div", { class: "grow" }, h("div", { class: "li-t" }, t), h("div", { class: "li-s" }, s)), good == null ? null : h("span", { class: "pill" + (good === true ? " good" : good === false ? " bad" : "") }, good === true ? "可以用" : good === false ? no || "不能用" : good));
  /* painted again after a try-out and when the phone hands over its voices: a phone may refuse speech recognition only once it is asked,
     and a voice is only known to work once it has answered */
  const paint = () => {
    const mode = micMode(), nVoice = Speech.has ? Speech.load().filter(v => /^en/i.test((v.lang || "").replace("_", "-"))).length : 0;
    fill(status,
      item("speaker", Speech.has ? (nVoice || Speech.began ? true : "待確認") : false, "播放發音", Speech.has ? (nVoice ? `手機有 ${nVoice} 個英文語音` : Speech.began ? "手機回報唸得出來" : "手機還沒有回報英文語音，按下面的「試聽」確認") : "這個瀏覽器沒有朗讀功能"),
      item("wave", SR && !srOff ? true : canTape ? "改用錄音" : "改用打字", "語音辨識", SR ? (srOff ? "手機這次拒絕了，課程裡會改用" + (canTape ? "錄音" : "打字") : "說完會寫出聽到的句子，自動打分數") : "這個瀏覽器沒有，課程裡會改用" + (canTape ? "錄音" : "打字")),
      item("mic", canTape, "錄音", canTape ? "可以錄下自己的聲音再回放" : "這個瀏覽器不能使用麥克風"),
      item("phone", inApp ? false : null, "開啟方式", inApp ? `${where}。請改用 Chrome 或 Safari 開啟` : where, "不建議"));
    fill(facts, `v${APP_VER} · ${where} · TTS ${Speech.has ? nVoice + (Speech.began ? " ok" : "") : "no"} · SR ${SR ? (srOff || "yes") : "no"} · REC ${canTape ? "yes" : "no"} · ${window.isSecureContext ? "secure" : "not secure"}`, h("br"), ua);
    return mode;
  };
  const ttsOut = h("div", { class: "li-s", "aria-live": "polite" });
  const ttsBtn = h("button", { class: "btn", type: "button", style: "align-self:flex-start", disabled: !Speech.has || null, onclick: () => {
    ttsOut.textContent = `正在請手機唸「${LINE}」`;
    playOn(ttsBtn, Speech.say(LINE, { tap: true })).then(started => { ttsOut.textContent = started ? "手機回報已經唸完。有聽到就沒問題；沒聽到的話，看下面三點。" : "手機沒有回應朗讀指令，看下面三點。"; paint(); });
  } }, ic("speaker", 18), "試聽");
  /* the microphone try-out is the lesson's own recorder, kept out of the learning record */
  const micCards = () => {
    const line = kLine(LINE), out = h("div"), eye = h("div", { class: "eyebrow" }), how = h("div", { class: "small muted" });
    const heard = t => { const r = scoreSpeech(LINE, t); fill(out, h("div", { class: "scorebox" }, h("div", { class: "row" }, h("span", { class: "score " + (r.score >= 85 ? "good" : r.score >= 60 ? "" : "bad") }, r.score, h("small", null, "分")), h("span", { class: "small muted" }, "聽到：" + t)))); };
    /* while speech recognition is on offer, a second card tries the microphone alone */
    let spare = canTape && micMode() === "listen" ? h("div", { class: "card col sline" }, h("div", { class: "eyebrow" }, "試錄：錄音回放"), h("div", { class: "small muted" }, "只測麥克風：錄一小段，再聽自己的聲音。語音辨識不能用的時候，課程會改用這個方式。"),
      recorder(() => { }, { label: "錄一小段", mode: "tape", noType: true, test: true })) : null;
    /* said again when a try-out made the phone refuse speech recognition: the recorder has then changed to recording by itself */
    const tell = () => {
      const mode = paint();
      eye.textContent = mode === "listen" ? "試說：語音辨識" : mode === "tape" ? "試錄：錄音回放" : "這個瀏覽器只能打字";
      how.textContent = mode === "listen" ? "按麥克風說這一句，說完再按一次。第一次會問你要不要允許麥克風，請按允許。" : mode === "tape" ? "按麥克風說這一句，再按一次停止，然後按「聽我的錄音」。第一次會問你要不要允許麥克風，請按允許。" : "這個瀏覽器不能使用麥克風。iPhone 請用 Safari，Android 請用 Chrome。";
      if (spare && mode !== "listen") { spare.remove(); spare = null; }
    };
    fill(micBox, h("div", { class: "card col sline" }, eye, h("div", { class: "row nw", style: "justify-content:space-between;gap:12px" }, line, h("div", { class: "row nw", style: "gap:6px" }, kBtns(line))), how,
      recorder(heard, { label: "說這一句", test: true, onMode: tell }), out), spare);
    tell();
  };
  const first = INDEX.stages.find(x => x.v && x.file && x.id <= Math.max(1, S.stage));
  const tips = ["iPhone：關掉靜音模式（機身側邊的靜音鍵，新機型在控制中心），再按音量鍵調大。", "Android：播放時按音量鍵，確認調大的是「媒體音量」。還是沒有聲音，就到手機的設定搜尋「文字轉語音」，確認有英文語音。", "從 LINE、Facebook 等 APP 點開連結時，請改用 Chrome 或 Safari 開啟。"];
  app.append(h("div", { class: "view" }, backLink("#me", "設定"),
    h("div", { class: "col", style: "gap:6px" }, h("div", { class: "eyebrow" }, "SOUND CHECK"), h("h1", null, "聲音與麥克風檢查"), h("div", { class: "small muted" }, "發音、錄音和影片都是用這支手機的瀏覽器功能。這一頁列出現在哪些能用，每一項都可以當場試。")),
    h("section", { class: "sec" }, secH("這支手機現在的狀況"), status),
    h("section", { class: "sec" }, secH("試聽發音"), h("div", { class: "card col" }, ttsBtn, ttsOut, h("div", { class: "col", style: "gap:6px" }, tips.map(t => h("div", { class: "tip" }, ic("right", 15), h("div", { class: "small" }, t)))))),
    h("section", { class: "sec" }, secH("試麥克風"), micBox),
    first ? h("section", { class: "sec" }, secH("試影片"), h("div", { class: "card col" }, h("div", { class: "small muted" }, "影片用 YouTube 播放器播放，需要網路。播放器載入不了的時候，畫面上會有「到 YouTube 觀看」可以按。"),
      h("button", { class: "btn", type: "button", style: "align-self:flex-start", onclick: () => watch(first.id) }, ic("clip", 18), `開第 ${first.id} 課的影片`))) : null,
    h("section", { class: "sec" }, secH("這支手機的資訊"), h("div", { class: "card col" }, h("div", { class: "small muted" }, "有問題時把這一頁截圖下來，就能看出是哪一項不能用。"), facts))));
  micCards();
  Speech.onvoices = paint; leave.push(() => Speech.onvoices = null);
}

/* ========== photo credits: who took each word card's photograph, under which licence, and the page it came from ========== */
/* licence as written in content/photos.json -> [short name for the row, address of the licence text] */
const LIC = { "CC0": ["CC0", "https://creativecommons.org/publicdomain/zero/1.0/"], "Public domain": ["公有領域", null], "Unsplash License": ["Unsplash", "https://unsplash.com/license"], "Pexels License": ["Pexels", "https://www.pexels.com/license/"], "Pixabay Content License": ["Pixabay", "https://pixabay.com/service/license-summary/"], "AI generated": ["AI 生成", null] };
const licOf = l => { const m = l.match(/^CC (BY(?:-SA)?) (\d\.\d)$/); return m ? [l, `https://creativecommons.org/licenses/${m[1].toLowerCase()}/${m[2]}/`] : LIC[l] || [l, null]; };
let CREDITS = null;
async function creditsView(app) {
  const view = h("div", { class: "view" }, backLink("#me", "設定"), h("div", null, h("div", { class: "eyebrow" }, "PHOTO CREDITS"), h("h1", null, "圖片來源")));
  app.append(view);
  if (!CREDITS) { try { const r = await fetch("data/photo-credits.json?a=" + (INDEX.app || 0), { cache: "no-cache" }); CREDITS = r.ok ? await r.json() : []; } catch (e) { view.append(note("圖片來源載入失敗，請檢查網路。", "alert")); return; } }
  if (!CREDITS.length) { view.append(emptyCard("photo", "還沒有照片", "單字卡加上照片之後，每張照片的來源會列在這裡。")); return; }
  const tally = {}; for (const c of CREDITS) tally[c[3]] = (tally[c[3]] || 0) + 1;
  const licRow = ([l, n]) => { const url = licOf(l)[1], kids = [h("div", { class: "grow li-t" }, l === "Public domain" ? "公有領域（Public domain）" : l === "AI generated" ? "AI 生成的圖片" : l), h("span", { class: "mono muted" }, `${n} 張`)]; return url ? h("a", { href: url, target: "_blank", rel: "noopener" }, kids, ic("out", 16)) : h("div", null, kids, h("span", { class: "nolink" })); };
  const q = h("input", { type: "text", placeholder: "搜尋單字或攝影者", "aria-label": "搜尋照片來源" }), list = h("div", { class: "list credits" }), more = h("div"), count = h("div", { class: "eyebrow" });
  let shown = 60;
  const row = ([id, w, by, lic, src]) => {
    const web = /^https?:\/\//.test(src), kids = [h("div", { class: "grow" }, h("div", { class: "li-t" }, w), h("div", { class: "li-s" }, h("span", { class: "mono" }, "LESSON " + String(id).padStart(3, "0")), h("span", null, lic === "AI generated" ? by + "（AI 模型）" : by), web || !src || lic === "AI generated" ? null : h("span", null, src))), h("span", { class: "pill" }, licOf(lic)[0])];
    return web ? h("a", { href: src, target: "_blank", rel: "noopener" }, kids, ic("out", 16)) : h("div", null, kids, h("span", { class: "nolink" }));
  };
  const paint = () => {
    const t = q.value.trim().toLowerCase(), items = t ? CREDITS.filter(c => c[1].toLowerCase().includes(t) || c[2].toLowerCase().includes(t)) : CREDITS;
    count.textContent = `${items.length} PHOTOS`; list.hidden = !items.length; fill(list, ...items.slice(0, shown).map(row));
    fill(more, items.length > shown ? h("button", { class: "btn", type: "button", style: "width:100%", onclick: () => { shown += 60; paint(); } }, `再顯示 60 張（還有 ${items.length - shown} 張）`) : null);
  };
  q.oninput = () => { shown = 60; paint(); };
  view.append(h("div", { class: "small" }, `單字卡上有 ${CREDITS.length} 張圖片。照片來自可以商業使用的免費圖庫，放進 APP 前經過裁切和縮小；著作權屬於原攝影者。`),
    h("section", { class: "sec" }, secH("授權方式"), h("div", { class: "list credits" }, Object.entries(tally).sort((a, b) => b[1] - a[1]).map(licRow)),
      h("div", { class: "small muted" }, "點授權名稱可以看條款原文。" + (Object.keys(tally).some(l => l.startsWith("CC BY-SA")) ? "標示 CC BY-SA 的照片，裁切後的版本同樣以 CC BY-SA 授權提供。" : ""))),
    h("section", { class: "sec" }, secH("每一張照片"), q, count, list, more));
  paint();
}

/* ========== clip library ========== */
let LIB = null;
async function libView(app) {
  if (!LIB) { try { LIB = await (await fetch("data/library.json?a=" + (INDEX.app || 0), { cache: "no-cache" })).json(); } catch (e) { app.append(h("div", { class: "view" }, note("影片庫載入失敗，請檢查網路。", "alert"))); return; } }
  S.lib = S.lib || {}; const f = S.libF || (S.libF = { acc: "", cat: "", lv: "" });
  const view = h("div", { class: "view" }, h("div", { class: "col", style: "gap:6px" }, h("div", { class: "eyebrow" }, "CLIP LIBRARY"), h("h1", null, "影片庫"))), top = h("div"), grid = h("div", { class: "libgrid" }), more = h("div"), countEl = h("div", { class: "small muted" }), resEl = h("div", { class: "eyebrow" });
  const seen = () => LIB.filter(c => S.lib[c.yt]).length;   // only films still in the library: a film that was taken out no longer counts
  const chipRow = (key, map, label) => h("div", { class: "col", style: "gap:4px" }, h("div", { class: "eyebrow" }, label), h("div", { class: "steps filter" }, h("button", { class: f[key] ? "" : "on", type: "button", onclick: () => { f[key] = ""; save(); paint(); } }, "全部"), ...Object.entries(map).filter(([k]) => LIB.some(c => c[key] === k)).map(([k, v]) => h("button", { class: f[key] === k ? "on" : "", type: "button", onclick: () => { f[key] = k; save(); paint(); } }, v))));
  const filters = h("div", { class: "col", style: "gap:8px" });
  let shown = 20;
  function play(c) {
    S.lib[c.yt] = 1; save();
    const cp = clipPlayer([c], () => { }); leave.push(cp.stop);
    fill(top, h("div", { class: "col" }, cp, c.stage ? h("a", { class: "btn sm", style: "align-self:flex-start", href: "#stage-" + c.stage }, `這支影片出自第 ${c.stage} 課`, ic("right", 16)) : null)); paint(); window.scrollTo(0, 0);
  }
  function paint() {
    countEl.textContent = `共 ${LIB.length} 支真人影片，你看過 ${seen()} 支。全部是 YouTube 上官方或創作者本人公開的影片。選口音可以專門聽美式或英式。`;
    /* each row of chips scrolls sideways and is rebuilt on every paint: keep it where the learner left it, then bring the picked chip fully into view */
    const kept = [...filters.children].map(r => r.lastChild.scrollLeft);
    for (const k of ["acc", "cat", "lv"]) if (f[k] && !LIB.some(c => c[k] === f[k])) f[k] = "";   // a remembered choice that no film has any more
    fill(filters, chipRow("acc", ACC, "口音"), chipRow("cat", CAT, "類型"), chipRow("lv", LVL, "難度"));
    [...filters.children].forEach((r, i) => {
      const row = r.lastChild, on = row.querySelector("button.on"); row.scrollLeft = kept[i] || 0; if (!on) return;
      const a = on.getBoundingClientRect(), b = row.getBoundingClientRect();
      if (a.left < b.left) row.scrollLeft -= b.left - a.left + 16; else if (a.right > b.right) row.scrollLeft += a.right - b.right + 16;
    });
    const items = LIB.filter(c => (!f.acc || c.acc === f.acc) && (!f.cat || c.cat === f.cat) && (!f.lv || c.lv === f.lv));
    resEl.textContent = `${items.length} CLIPS`;
    fill(grid, ...items.slice(0, shown).map(c => h("button", { class: "libcard", type: "button", onclick: () => play(c) },
      h("div", { class: "lthumb" }, thumb(c.yt), c.end ? h("span", { class: "n" }, mmss(c.end - (c.start || 0))) : null, S.lib[c.yt] ? h("span", { class: "seen" }, ic("check", 13)) : null),
      h("div", { class: "t" }, c.title), h("div", { class: "c" }, [ACC[c.acc], CAT[c.cat], c.ch].filter(Boolean).join("・")))));
    fill(more, items.length > shown ? h("button", { class: "btn", style: "width:100%", type: "button", onclick: () => { shown += 20; paint(); } }, `再顯示 20 支（還有 ${items.length - shown} 支）`) : null);
  }
  view.firstChild.append(countEl); view.append(top, filters, resEl, grid, more); app.append(view); paint();
  if (libPlay) { const c = LIB.find(x => x.yt === libPlay); libPlay = ""; if (c) play(c); }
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
  Speech.init(); applyTheme(); const vb = $("#ver"); if (vb) vb.textContent = "v" + APP_VER;
  try { matchMedia("(prefers-color-scheme: dark)").addEventListener("change", applyTheme); } catch (e) { }
  const bm = $("#brandmark"); if (bm) bm.replaceWith(brandMark()); const gear = $("#gear"); if (gear) fill(gear, ic("sliders", 22));
  try { await loadIndex(); if (await selfUpdate()) return; } catch (e) { fill($("#app"), h("div", { class: "card", style: "margin-top:16px" }, "課程資料載入失敗，請檢查網路後重新整理。")); return; }
  if (!S.aw) awardsNew();   // what the learner has when the awards first open counts as told; from here on each new step is named once
  route();
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js", { updateViaCache: "none" }).then(r => r.update()).catch(() => { });
})();
