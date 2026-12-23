"""Build data/index.json and data/stages-XXX-YYY.json from content/bNN.js + tools/titles.py + content/clips.json."""
import json, os, re, subprocess, sys, glob, unicodedata
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
APP_VER = int(__import__("re").search(r"const APP_VER = (\d+)", open(os.path.join(ROOT, "app.js"), encoding="utf-8").read()).group(1))
sys.path.insert(0, os.path.join(ROOT, "tools"))
from titles import LEVELS

def rows(s, n, where):
    out = []
    for line in s.strip().split("\n"):
        p = [x.strip() for x in line.split("|")]
        if len(p) != n: raise SystemExit(f"{where}: expected {n} fields, got {len(p)}: {line}")
        out.append(p)
    return out

def _w(s): return sum(1 if ord(c) > 0x2E7F else 0.55 for c in s)   # width in Chinese characters; Latin letters are about half as wide
def teaser(f, limit=50):
    """The lesson cover's one line about the main film: the first sentence of its hint, cut at a clause when it runs long.
    The whole hint is shown beside the film; printed whole on the cover it buried the lesson's goal under a wall of text."""
    f = re.sub(r"^(英國|美國|加拿大|澳洲|愛爾蘭|蘇格蘭|印度)口音：?", "", f.strip())   # the film's card carries the accent
    parts = f.split("。"); s = parts[0]
    nxt = parts[1].strip() if len(parts) > 1 else ""
    kind = lambda t: re.search(r"(報導|新聞|片段|訪談|專訪|演講|短片|節目|街訪|說故事)$", t)   # words that only name the kind of film
    # a first sentence that only names the kind of film ("CBC 新聞報導。") takes the next one with it
    if nxt and not re.match(r"(檢核|練習|注意)：", nxt) and (_w(s) < 9 or (_w(s) < 16 and kind(s))): s = s + "。" + nxt
    if _w(s) > limit: s = re.sub(r"（[^（）]{11,}）", "", s)   # a long aside in brackets goes first
    if _w(s) > limit:
        depth, marks, soft = 0, [], []
        for i, c in enumerate(s):
            if c in "（(": depth += 1
            elif c in "）)": depth = max(0, depth - 1)
            elif depth == 0 and c in "：；，": marks.append(i)
            elif depth == 0 and c == "、": soft.append(i)
        marks.append(len(s))
        fit = [i for i in marks if 10 <= _w(s[:i]) <= limit]
        cut = fit[-1] if fit else None
        if cut is None or (_w(s[:cut]) < 20 and kind(s[:cut])):   # nothing fits, or only the kind of film does: one clause more may run a little over
            more = [i for i in marks if (cut is None or i > cut) and 20 <= _w(s[:i]) <= limit + 12] or [i for i in soft if 20 <= _w(s[:i]) <= limit][-1:]
            cut = more[0] if more else cut if cut is not None else marks[0]
        s = s[:cut]
    if _w(s) > limit + 14:   # still long, with no clause to stop at: stop at the last pause that fits, or at the width itself
        k = max((i for i, c in enumerate(s) if c in "、，；： " and 10 <= _w(s[:i]) <= limit), default=0)
        if not k: return next(s[:j] for j in range(len(s), 0, -1) if _w(s[:j]) <= limit).rstrip() + "…"
        s = s[:k]
    s = re.sub(r"[，；：]?(例如|像是|包括|比如)$", "", s.rstrip("，；：、 ")).rstrip("，；：、 ")
    return (s if s[-1:] in ".?!" else s + "。") if s else ""

levels, stages = [], []
for i, (lv, name, block) in enumerate(LEVELS):
    lines = block.strip().split("\n"); assert len(lines) == 20, lv
    levels.append({"lv": lv, "name": name, "from": i*20+1, "to": i*20+20})
    for j, l in enumerate(lines):
        th, t, te = l.split("|"); sid = i*20+j+1; stages.append({"id": sid, "lv": lv, "t": t, "te": te, "theme": th})

clips = json.load(open(os.path.join(ROOT, "content/clips.json"), encoding="utf-8")) if os.path.exists(os.path.join(ROOT, "content/clips.json")) else {}
# pictures for word cards: content/photos.json maps "lesson:word" to {f: file in img/w, by: photographer or image model, lic: licence, at: optional object-position}.
# A picture made by an image model (lic "AI generated") reaches the app as {f, ai: 1}: the card credits it as AI-generated instead of naming an author.
photos = json.load(open(os.path.join(ROOT, "content/photos.json"), encoding="utf-8")) if os.path.exists(os.path.join(ROOT, "content/photos.json")) else {}
def credit_name(s):
    """A photographer's name as the app shows it: the display name from the photo site without pictographs, flags,
    invisible marks or stray spaces ("Polina \u2800" -> "Polina"). photos.json keeps the name as the site gives it."""
    t = "".join(" " if unicodedata.category(c) in ("So", "Sk", "Cf", "Co", "Cn", "Cs", "Cc", "Zs") or 0xFE00 <= ord(c) <= 0xFE0F else c for c in unicodedata.normalize("NFC", s))
    return re.sub(r"\s+", " ", t).strip(" -|·,") or s.strip()
for k, v in photos.items():
    if not os.path.exists(os.path.join(ROOT, "img/w", v["f"])): raise SystemExit(f"photo {k}: img/w/{v['f']} is missing")
    if not v.get("by") or not v.get("lic"): raise SystemExit(f"photo {k}: needs who made it (by) and the licence (lic)")
used_photos = set()
os.makedirs(os.path.join(ROOT, "data"), exist_ok=True)
MINUTES = {"words": 10, "video": 12, "phrases": 5, "grammar": 6, "drill": 6, "shadow": 6, "talk": 6, "speak": 5, "srs": 4, "test": 10}
def loadjs(f): return json.loads(subprocess.check_output(["node", "-e", f"process.stdout.write(JSON.stringify(require({json.dumps(f)})))"]))
# original speaking practice: drills (dr) + role-play (rp)
TALK = {}
for f in sorted(glob.glob(os.path.join(ROOT, "content/t[0-9]*.js"))):
    for x in loadjs(f):
        w = f"talk {x['id']}"
        dr = [{"f": d["f"], "z": d["z"], "s": rows(d["s"], 2, w+" dr")} for d in x["dr"]]
        for d in dr: assert "___" in d["f"] and "___" in d["z"], w
        t = rows(x["rp"]["t"], 4, w+" rp")
        for r in t: assert r[3], w
        TALK[x["id"]] = {"dr": dr, "rp": {"who": x["rp"]["who"], "sc": x["rp"]["sc"], "t": t}}
# The accent label on a film's card, in the lesson and in the library: the one the film's own line names, else its channel's default, else none.
# A channel has a default only when the channel itself settles the accent: a national broadcaster's or a public teaching body's own programmes
# (CBS and PBS are American, the BBC, Good Morning Britain, 5 News, Channel 4 News, The Repair Shop and the British Council are British, CBC is Canadian),
# a teacher's own channel where the teacher says where they are from (Bob the Canadian, Vanessa), street interviews filmed in one country
# (Easy English in England), and American television (Friends, TBS, National Geographic's Brain Games).
# Channels that carry film clips and trailers (Movieclips, Paramount Movies, HBO, STARZPLAY, Rotten Tomatoes Coming Soon) have no default:
# they carry British films as well as American ones, so every clip from them names its accent on its own line.
# Every other channel has no default: where a channel is based says nothing about who speaks in a film, so the label comes from the film's own line
# and only with a source (the speaker's own words, the film's page, a biography). No source, no label.
# MIX means British and American speakers in one film; it is only ever written on a film's own line.
# The Australian and Irish channels stay in the table on purpose: the course keeps British, American and Canadian accents only,
# and tools/test/text.js fails on any other label, so a film from one of these channels cannot slip in unnoticed.
# LINC Videos and ISSofBC ELL (teaching dramas made in Vancouver for newcomers' English classes) lost their Canadian default in v76:
# some characters play newcomers and nobody has checked the actors' backgrounds, so these films carry no label.
CH_ACC = {"SBS On Demand":"AU","ABC Education":"AU","British Council":"UK","BBC":"UK","Learn English with Bob the Canadian":"CA","BBC Learning English":"UK","Easy Languages":"UK","Easy English":"UK","Learn Easy English":"UK","Pronunciation with Emma":"UK","English with Emma · engVid":"CA","StudiocanalUK":"UK",
  "Learn English with Bob the Canadian":"CA","Ellii":"CA","CBC News: The National":"CA","CBC British Columbia":"CA","RTÉ News":"IE","Professora Aisling":"IE","PBS NewsHour":"US","60 Minutes":"US","WRAL":"US","CBS Sunday Morning":"US","What Would You Do?":"US","Global News":"CA","ABC News In-depth":"AU","ABC News (Australia)":"AU","BBC News":"UK",
  "American English With Brent":"US","The Beesleys":"UK","CBS Mornings":"US","Good Morning Britain":"UK","The Repair Shop":"UK","CBS News":"US","CBS Chicago":"US","CBS New York":"US","CBS Philadelphia":"US","Speak English With Vanessa":"US","Speak Confident English":"US",
  "Friends":"US","TBS":"US","National Geographic":"US","5 News":"UK","Channel 4 News":"UK"}
def accent(c): return c.get("acc") or CH_ACC.get(c["ch"]) or ""
for f in sorted(glob.glob(os.path.join(ROOT, "content/b*.js"))):
    raw = loadjs(f)
    out = []
    for s in raw:
        sid = s["id"]; meta = stages[sid-1]; w = f"stage {sid}"
        st = {**meta, "goal": s["goal"],
              "clips": [{**c, "acc": accent(c)} if accent(c) else c for c in clips.get(str(sid), [])],
              "w": rows(s["w"], 5, w+" w"), "ph": rows(s["ph"], 3, w+" ph"),
              "g": {"t": s["g"]["t"], "p": s["g"]["p"], "e": s["g"]["e"], "x": rows(s["g"]["x"], 2, w+" gx"), "q": rows(s["g"]["q"], 5, w+" gq")},
              "sh": rows(s["sh"], 2, w+" sh"), "sp": rows(s["sp"], 2, w+" sp")}
        for r in st["w"]:
            k = f"{sid}:{r[0]}"
            if k in photos: v = photos[k]; r.append({"f": v["f"], **({"ai": 1} if v["lic"] == "AI generated" else {"by": credit_name(v["by"]), "lic": v["lic"]}), **({"at": v["at"]} if v.get("at") else {})}); used_photos.add(k)
        if s.get("test"): st["test"] = s["test"]
        if sid in TALK: st.update(TALK[sid])
        st["main"] = 0  # clips are ordered with the lesson's main video first
        # the cover's short lines: the words to learn, one line about the main film (with the film icon), the checkpoint test
        tips = [("check", "今天要記住 " + str(len(st["w"])) + " 個單字，測驗答錯的會自動排回複習。"), ("clip", teaser(st["clips"][st["main"]]["focus"]) if st["clips"] else ""),
                ("check", f"最後有 20 題檢核測驗，涵蓋第 {s['test'][0]} 到 {s['test'][-1]} 課，70 分以上過關。" if s.get("test") else "")]
        st["tips"] = [t for _, t in tips if t]; st["tipi"] = [i for i, t in tips if t]
        out.append(st)
    ids = [s["id"] for s in out]; fn = f"stages-{min(ids):03d}-{max(ids):03d}.json"
    json.dump(out, open(os.path.join(ROOT, "data", fn), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    for st in out:
        m = stages[st["id"]-1]; m["file"] = fn
        # what the home screen needs without loading the lesson: step count, main video, a line to show as its subtitle
        # (a lesson has no video step until its clips are verified; keep the minutes in step with STEPS in app.js)
        plan = [k for k in MINUTES if (k != "video" or st["clips"]) and (k != "drill" or st.get("dr")) and (k != "talk" or st.get("rp")) and (k != "test" or st.get("test"))]
        m["n"] = len(plan); m["min"] = sum(MINUTES[k] for k in plan)
        # which steps the lesson has, for the study plan: bit i is step i in the order of MINUTES (the order of STEPS in app.js, then the test)
        m["p"] = sum(1 << i for i, k in enumerate(MINUTES) if k in plan)
        if st["sh"]: m["k"] = st["sh"][0]
        # what the lesson holds, for the home screen and the course map: the grammar point and [words, phrases, role-play turns]
        m["g"] = st["g"]["t"]; m["c"] = [len(st["w"]), len(st["ph"]), len(st["rp"]["t"]) if st.get("rp") else 0]
        if st["clips"]:
            c = st["clips"][st["main"]]; m["v"] = c["yt"]; m["vc"] = c["ch"]
            if c.get("end"): m["vd"] = c["end"] - c.get("start", 0)
    print(fn, len(out), "stages,", sum(len(s["clips"]) for s in out), "clips")

if set(photos) - used_photos: raise SystemExit("photos.json names words that are not in any lesson: " + ", ".join(sorted(set(photos) - used_photos)))
if photos: print(len(used_photos), "word photos")
# every picture's credit, for the page that lists them (設定 > 圖片來源): [lesson, word, who made it, licence, where it came from]
CREDITS = os.path.join(ROOT, "data/photo-credits.json")
if photos: json.dump(sorted(([int(k.split(":")[0]), k.split(":", 1)[1], credit_name(v["by"]), v["lic"], v.get("src", "")] for k, v in photos.items()), key=lambda r: (r[0], r[1].lower())), open(CREDITS, "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
elif os.path.exists(CREDITS): os.remove(CREDITS)
# clip library: every stage clip + content/library_extra.json (verified extra clips)
CH_CAT = {"Friends":"tv","TBS":"tv","Saturday Night Live":"tv","JoBlo Movie Clips":"movie","STARZPLAY":"movie","National Geographic":"street","Movieclips":"movie","Paramount Movies":"movie","HBO":"movie","Rotten Tomatoes Coming Soon":"movie","StudiocanalUK":"movie","Easy Languages":"street","Easy English":"street","Real English":"street","TED":"talk","TEDx Talks":"talk","The Moth":"talk","The Late Show with Stephen Colbert":"talk","CBC News: The National":"news","RTÉ News":"news",
  "NASA":"talk","NASA Johnson":"talk","Nobel Prize":"talk","Steve Kaufmann - lingosteve":"talk","PBS NewsHour":"news","60 Minutes":"news","DW News":"news","WRAL":"news","Quartz":"news","Forbes":"talk","Girl Gone London":"talk","CBS Sunday Morning":"news","What Would You Do?":"street",
  "Big Think":"talk","Big Think+":"talk","Big Think Clips":"talk","Stanford Graduate School of Business":"talk","Talks at Google":"talk","Google Zeitgeist":"talk","BBC Global":"talk","Erin Meyer":"talk",
  "Global News":"news","ABC News In-depth":"news","The British Museum":"talk","The Museum of Modern Art":"talk","Jetting Julia":"vlog","Ash Potter":"street","walking stories":"street","Suman Mpm":"street",
  "ABC News (Australia)":"news","BBC News":"news","PepsiCo":"talk","Katie Couric":"talk","Brut India":"talk","PINKVILLA":"talk","Eater":"vlog",
  "Planes, Trains, Everything.":"vlog","Courtney's Craziness":"talk","vagabrothers":"vlog","Good Morning Britain":"talk","Harvard Business Review":"talk","The Beesleys":"vlog","Aeilea Media":"talk",
  "CBS Mornings":"news","The Repair Shop":"tv","HiHo Kids":"talk","World Friends":"talk","CBS News":"news","CBS Chicago":"news","CBS Philadelphia":"news",
  "Rick Steves' Europe":"talk","REI":"talk","5 News":"news","Channel 4 News":"news"}
PRON = ("Rachel's English","Accent's Way English with Hadar","Tarle Speech","San Diego Voice and Accent","English Coach Nicole","ElementalEnglish","Pronunciation with Emma")
lib = []
for st in stages:
    if not st.get("file"): continue
for f in sorted(glob.glob(os.path.join(ROOT, "data/stages-*.json"))):
    for st in json.load(open(f, encoding="utf-8")):
        lvl = {"Pre-A1":"A1","A1":"A1","A1+":"A2","A2":"A2","A2+":"A2","B1":"B1","B1+":"B1","B2":"B2","B2+":"B2","C1":"C1"}[st["lv"]]
        for c in st["clips"]:
            ch = c["ch"]
            cat = c.get("cat") or CH_CAT.get(ch) or ("accent" if ch in PRON else "lesson")
            lib.append({**c, "acc": accent(c), "cat": cat, "lv": lvl, "stage": st["id"]})
extra = os.path.join(ROOT, "content/library_extra.json")
if os.path.exists(extra): lib += json.load(open(extra, encoding="utf-8"))
ids = [c["yt"] for c in lib]; assert len(ids) == len(set(ids)), "duplicate clip ids"
json.dump(lib, open(os.path.join(ROOT, "data/library.json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
print("library:", len(lib), "clips")

filler = [["Thank you.", "謝謝。", "Thank you so much!"], ["See you later.", "待會見。", "Bye! See you later."], ["Excuse me.", "不好意思。", "Excuse me, where is the bus stop?"], ["No problem.", "沒問題。", "No problem, I can help."]]
# totals shown on the course map: only what is really built and verified
built = [m for m in stages if m.get("file")]
tot = {"lessons": len(built), "w": sum(m["c"][0] for m in built), "ph": sum(m["c"][1] for m in built), "rp": sum(1 for m in built if m["c"][2]), "clips": len(lib), **({"photos": len(photos)} if photos else {})}
json.dump({"app": APP_VER, "levels": levels, "stages": stages, "tot": tot, "fillerPhrases": filler}, open(os.path.join(ROOT, "data/index.json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
print("index:", len(stages), "stages")
