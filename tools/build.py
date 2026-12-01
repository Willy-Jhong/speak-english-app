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

levels, stages = [], []
for i, (lv, name, block) in enumerate(LEVELS):
    lines = block.strip().split("\n"); assert len(lines) == 20, lv
    levels.append({"lv": lv, "name": name, "from": i*20+1, "to": i*20+20})
    for j, l in enumerate(lines):
        t, te = l.split("|"); stages.append({"id": i*20+j+1, "lv": lv, "t": t, "te": te})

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
        out.append(st)
    ids = [s["id"] for s in out]; fn = f"stages-{min(ids):03d}-{max(ids):03d}.json"
    json.dump(out, open(os.path.join(ROOT, "data", fn), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    for i in ids: stages[i-1]["file"] = fn
    print(fn, len(out), "stages,", sum(len(s["clips"]) for s in out), "clips")

filler = [["Thank you.", "謝謝。", "Thank you so much!"], ["See you later.", "待會見。", "Bye! See you later."], ["Excuse me.", "不好意思。", "Excuse me, where is the bus stop?"], ["No problem.", "沒問題。", "No problem, I can help."]]
json.dump({"levels": levels, "stages": stages, "fillerPhrases": filler}, open(os.path.join(ROOT, "data/index.json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
print("index:", len(stages), "stages")
