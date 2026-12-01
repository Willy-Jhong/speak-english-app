"""Build data/index.json and data/stages-XXX-YYY.json from content/bNN.js + tools/titles.py + content/clips.json."""
import json, os, subprocess, sys, glob
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, "tools"))
from titles import LEVELS

def rows(s, n, where):
    out = []
    for line in s.strip().split("\n"):
        p = [x.strip() for x in line.split("|")]
        if len(p) != n: raise SystemExit(f"{where}: expected {n} fields, got {len(p)}: {line}")
        out.append(p)
    return out

# theme of each lesson: explicit for 1-20, keyword rules for the rest
THEME_FIX = {1:"社交",2:"社交",3:"社交",4:"日常",5:"購物",6:"家庭",7:"學校",8:"美食",9:"日常",10:"檢核",11:"健康",12:"日常",13:"日常",14:"社交",15:"日常",16:"居家",17:"日常",18:"旅遊",19:"運動",20:"檢核"}
# main video index for 1-20 (the conversation / lesson video; the rest become optional extra videos)
MAIN_FIX = {1:2,2:2,3:2,4:1,5:2,6:2,7:2,8:2,9:3,10:0,11:3,12:4,13:3,14:2,15:0,16:3,17:0,18:0,19:0,20:0}
RULES = [("檢核","檢核"),("機場","旅遊"),("飯店","旅遊"),("觀光","旅遊"),("旅行","旅遊"),("問路","旅遊"),("交通","旅遊"),("點餐","美食"),("餐廳","美食"),("食物","美食"),("飲食","美食"),("購物","購物"),("價錢","購物"),("網路購物","購物"),("面試","職場"),("會議","職場"),("Email","職場"),("職場","職場"),("工作","職場"),("客服","職場"),("談判","職場"),("簡報","職場"),("領導","職場"),("創業","職場"),("回饋","職場"),
  ("看病","健康"),("健康","健康"),("運動","運動"),("賽事","運動"),("電影","娛樂"),("影集","娛樂"),("影評","娛樂"),("播客","娛樂"),("幽默","娛樂"),("藝術","娛樂"),("TED","娛樂"),("文學","娛樂"),("科技","科技"),("社群","科技"),("App","科技"),("科學","科技"),("新聞","時事"),("社會","時事"),("環境","時事"),("全球化","時事"),("媒體","時事"),("法律","時事"),("城市","時事"),("文化","文化"),("節日","文化"),("歷史","文化"),("口音","發音"),("音","發音"),("重音","發音"),("語調","發音"),("節奏","發音"),("縮讀","發音"),("連音","發音"),("弱讀","發音"),("flap","發音"),
  ("家","居家"),("房","居家"),("朋友","社交"),("邀約","社交"),("送禮","社交"),("閒聊","社交"),("感受","社交"),("請求","社交"),("抱怨","社交"),("訪談","社交"),("辯論","社交"),("對話","社交"),("說服","社交"),("學校","學校"),("教育","學校"),("金錢","日常"),("銀行","日常")]
def theme_of(i, t):
    if i in THEME_FIX: return THEME_FIX[i]
    for k, v in RULES:
        if k in t: return v
    return "日常"
levels, stages = [], []
for i, (lv, name, block) in enumerate(LEVELS):
    lines = block.strip().split("\n"); assert len(lines) == 20, lv
    levels.append({"lv": lv, "name": name, "from": i*20+1, "to": i*20+20})
    for j, l in enumerate(lines):
        t, te = l.split("|"); sid = i*20+j+1; stages.append({"id": sid, "lv": lv, "t": t, "te": te, "theme": theme_of(sid, t)})

clips = json.load(open(os.path.join(ROOT, "content/clips.json"), encoding="utf-8")) if os.path.exists(os.path.join(ROOT, "content/clips.json")) else {}
os.makedirs(os.path.join(ROOT, "data"), exist_ok=True)
for f in sorted(glob.glob(os.path.join(ROOT, "content/b*.js"))):
    raw = json.loads(subprocess.check_output(["node", "-e", f"process.stdout.write(JSON.stringify(require({json.dumps(f)})))"]))
    out = []
    for s in raw:
        sid = s["id"]; meta = stages[sid-1]; w = f"stage {sid}"
        p = s["pho"]
        st = {**meta, "goal": s["goal"],
              "pho": {"t": p["t"], "e": p["e"], "words": rows(p["words"], 2, w+" pho"), "read": p.get("read", "")},
              "clips": clips.get(str(sid), []),
              "w": rows(s["w"], 5, w+" w"), "ph": rows(s["ph"], 3, w+" ph"),
              "g": {"t": s["g"]["t"], "p": s["g"]["p"], "e": s["g"]["e"], "x": rows(s["g"]["x"], 2, w+" gx"), "q": rows(s["g"]["q"], 5, w+" gq")},
              "sh": rows(s["sh"], 2, w+" sh"), "sp": rows(s["sp"], 2, w+" sp")}
        if s.get("test"): st["test"] = s["test"]
        st["main"] = s.get("main", MAIN_FIX.get(sid, 0))
        st["tips"] = s.get("tips") or [x for x in ["發音：" + p["t"], "文法：" + s["g"]["t"] + "（" + s["g"]["p"] + "）", "看影片時注意：" + st["clips"][st["main"]]["focus"] if st["clips"] else None] if x]
        out.append(st)
    ids = [s["id"] for s in out]; fn = f"stages-{min(ids):03d}-{max(ids):03d}.json"
    json.dump(out, open(os.path.join(ROOT, "data", fn), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    for st in out:
        stages[st["id"]-1]["file"] = fn
        if st["clips"]: stages[st["id"]-1]["v"] = st["clips"][st["main"]]["yt"]
    print(fn, len(out), "stages,", sum(len(s["clips"]) for s in out), "clips")

# clip library: every stage clip + content/library_extra.json (verified extra clips)
CH_ACC = {"BBC Learning English":"UK","Woodward English":"UK","Easy Languages":"UK","Test-English":"UK","Learn Easy English":"UK","Pronunciation with Emma":"UK","StudiocanalUK":"UK",
  "Learn English with Bob the Canadian":"CA","Ellii":"CA"}
CH_CAT = {"Movieclips":"movie","Paramount Movies":"movie","HBO":"movie","Rotten Tomatoes Coming Soon":"movie","StudiocanalUK":"movie","Easy Languages":"street","Real English":"street"}
PRON = ("Rachel's English","Accent's Way English with Hadar","Tarle Speech","San Diego Voice and Accent","English Coach Nicole","ElementalEnglish","Pronunciation with Emma")
MIXED = ("Learn English by Pocket Passport","Going English","Real English","Easy English","7ESL","Shaw English Online","English Together","lingoni ENGLISH","Simple English Videos","HELP English","English Speaking 360","English with Patrick")
lib = []
for st in stages:
    if not st.get("file"): continue
for f in sorted(glob.glob(os.path.join(ROOT, "data/stages-*.json"))):
    for st in json.load(open(f, encoding="utf-8")):
        lvl = {"Pre-A1":"A1","A1":"A1","A1+":"A2","A2":"A2","A2+":"A2","B1":"B1","B1+":"B1","B2":"B2","B2+":"B2","C1":"C1"}[st["lv"]]
        for c in st["clips"]:
            ch = c["ch"]
            acc = c.get("acc") or CH_ACC.get(ch) or ("MIX" if ch in MIXED else "US")
            cat = c.get("cat") or CH_CAT.get(ch) or ("accent" if ch in PRON or "/" in c["title"] else "lesson")
            lib.append({**c, "acc": acc, "cat": cat, "lv": lvl, "stage": st["id"]})
extra = os.path.join(ROOT, "content/library_extra.json")
if os.path.exists(extra): lib += json.load(open(extra, encoding="utf-8"))
ids = [c["yt"] for c in lib]; assert len(ids) == len(set(ids)), "duplicate clip ids"
json.dump(lib, open(os.path.join(ROOT, "data/library.json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
print("library:", len(lib), "clips")

filler = [["Thank you.", "謝謝。", "Thank you so much!"], ["See you later.", "待會見。", "Bye! See you later."], ["Excuse me.", "不好意思。", "Excuse me, where is the bus stop?"], ["No problem.", "沒問題。", "No problem, I can help."]]
json.dump({"levels": levels, "stages": stages, "fillerPhrases": filler}, open(os.path.join(ROOT, "data/index.json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
print("index:", len(stages), "stages")
