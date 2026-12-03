"""AI-generated pictures for word cards. Needs Pillow; it talks to the image service with the standard library only.

  python3 tools/genphoto.py plan  [which]                      the prompt of every picture "run" would make. Calls nothing.
  python3 tools/genphoto.py run   --model M [which] [options]  make the pictures that are missing
  python3 tools/genphoto.py cost  [log or trial directory ...] [--in-price P --out-price P]
  python3 tools/genphoto.py sheet DIR out.jpg                  trial pictures side by side, to compare models and qualities

which words (default: every word that has a scene in content/scenes.json):
  --sample                the sample batch (SAMPLE below)
  --lessons 1-20          every word of those lessons
  --only KEY [KEY ...]    for example  --only 87:caffeine "189:stand out"

run options:
  --model M       the image model (required: models and prices change, so none is assumed)
  --quality Q     low, medium, high ... as the model allows (default medium)
  --size WxH      what to ask for (default 1024x768, which is 4:3; any other shape is cropped to 4:3 around the centre)
  --limit N       stop after N pictures (default 20, so that a slip cannot spend much)
  --jobs N        pictures made at the same time (default 1, at most 6)
  --redo          make a picture again even where one exists
  --auto          ignore content/scenes.json and build every prompt from the word's example sentence
  --out DIR       a trial: save into DIR as word.model.quality.webp and leave content/photos.json alone

The key is read from the environment variable OPENAI_API_KEY. If the variable is not set the request goes out without
one, for an environment whose network settings add the key on the way out. The key is never printed or written anywhere.

Every picture is logged with its prompt, model, date and the tokens the service reports (content/photo-gen.jsonl, or
gen.jsonl in the trial directory). "cost" adds those up; given the prices from the service's price list (US dollars per
million tokens) it also says what one picture and the whole course cost.

A run can be stopped at any time: photos.json and the log are written after each picture, and the next run skips the
words that already have theirs. A prompt the service refuses is noted and the run goes on. A wrong key, an empty
account, a blocked network, a request the service calls malformed, or three failures in a row stop the run.
Run tools/build.py afterwards.
"""
import argparse, base64, concurrent.futures, datetime, http.client, io, json, os, re, sys, threading, time, urllib.error, urllib.request

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import photo
from photo import ROOT, AI

SCENES, LOG = os.path.join(ROOT, "content/scenes.json"), os.path.join(ROOT, "content/photo-gen.jsonl")
BASE = os.environ.get("OPENAI_BASE_URL", "https://api.openai.com/v1").rstrip("/")
# one word of every level and of every kind: things, actions, feelings, phrases, and two words a picture cannot show by itself (maybe, breakthrough)
SAMPLE = ["3:menu", "8:luggage", "14:maybe", "27:withdraw", "45:stuck", "87:exhausted", "87:caffeine", "104:on hold", "126:chopsticks", "147:breakthrough", "147:space", "168:hooked", "189:stand out"]
# the same opening for every picture keeps the whole set in one style
STYLE = ("A realistic photograph taken on location: natural light, true-to-life colours, 35mm lens, shallow depth of field, a clear main subject, "
         "landscape 4:3 framing. It must look like a real photo, not an illustration, painting, cartoon or 3D render. "
         "No text, letters, numbers, written signs, captions, logos, brand names, watermarks or borders anywhere in the picture. "
         "Any people are ordinary anonymous adults and do not resemble any real or famous person.")

class Fatal(Exception): pass       # nothing more can be made until someone fixes it
class Refused(Exception): pass     # this one prompt was turned down; the next word may be fine

def scenes(): return json.load(open(SCENES, encoding="utf-8")) if os.path.exists(SCENES) else {}

def prompt_for(row, scene):
    if scene: return f"{STYLE}\n\nScene: {scene}"
    return f'{STYLE}\n\nScene: the moment in which someone says "{row["ex"]}" Show it so that the meaning of "{row["word"]}" is clear at a glance.'

def chosen(a, rows, sc):
    if a.only: keys = a.only
    elif a.sample: keys = SAMPLE
    elif a.lessons:
        m = re.fullmatch(r"(\d+)(?:-(\d+))?", a.lessons)
        if not m: sys.exit("--lessons is one lesson or a range, for example 12 or 1-20")
        lo, hi = int(m[1]), int(m[2] or m[1]); keys = [k for k, v in rows.items() if lo <= v["lesson"] <= hi]
    else: keys = [k for k in rows if k in sc]
    bad = [k for k in keys if k not in rows]
    if bad: sys.exit("not head words (write them as lesson:word, exactly as in the lesson file): " + ", ".join(bad))
    return keys

def variant(a): return re.sub(r"[^A-Za-z0-9.-]+", "-", a.model) + "." + a.quality + (".auto" if a.auto else "")

def is_done(a, key, rows, photos):
    if a.out: return os.path.exists(os.path.join(a.out, f"{photo.slug(rows[key]['lesson'], rows[key]['word'])}.{variant(a)}.webp"))
    e = photos.get(key)
    return bool(e and e.get("lic") == AI and os.path.exists(os.path.join(photo.IMG, e["f"])))

def plan(a):
    rows, sc, photos = photo.rows(), scenes(), photo.load()
    keys = chosen(a, rows, sc); own = 0
    for k in keys:
        r = rows[k]; s = None if a.auto else sc.get(k); own += bool(s)
        print(f"{k}  {r['pos']} {r['zh']}  [{'scene' if s else 'from the example'}]{'  (has an AI picture)' if is_done(a, k, rows, photos) else ''}\n    {prompt_for(r, s).split(chr(10) + chr(10), 1)[1]}")
    print(f"\n{len(keys)} words: {own} with a written scene, {len(keys) - own} from the example sentence. Every prompt opens with:\n    {STYLE}")

def ask(a, prompt):
    """One picture: (bytes, usage, request id, seconds). Waits and tries again when the service is busy."""
    body = {"model": a.model, "prompt": prompt, "n": 1, "size": a.size, "quality": a.quality, "output_format": "jpeg", "output_compression": 95}
    head = {"Content-Type": "application/json"}
    if os.environ.get("OPENAI_API_KEY"): head["Authorization"] = "Bearer " + os.environ["OPENAI_API_KEY"]
    for attempt in range(5):
        t0, wait = time.time(), 15 * 3 ** attempt
        try:
            with urllib.request.urlopen(urllib.request.Request(BASE + "/images/generations", data=json.dumps(body).encode(), headers=head, method="POST"), timeout=600) as r:
                j, rid = json.load(r), r.headers.get("x-request-id")
            data = (j.get("data") or [{}])[0].get("b64_json")
            if not data: raise Fatal("the service answered without a picture: " + json.dumps(j)[:300])
            return base64.b64decode(data), j.get("usage") or {}, rid, round(time.time() - t0, 1)
        except urllib.error.HTTPError as e:
            raw = e.read().decode("utf-8", "replace")
            try: err = json.loads(raw).get("error") or {}
            except ValueError: err = {}
            if not isinstance(err, dict): err = {"message": str(err)}
            msg, code, param = err.get("message") or raw[:300], str(err.get("code") or ""), str(err.get("param") or "")
            if e.code == 401: raise Fatal("the service did not accept the key (401). " + msg)
            if e.code in (403, 404): raise Fatal(f"the service refused the request ({e.code}). {msg}")
            if e.code == 429 and re.search(r"quota|billing", code + " " + msg, re.I): raise Fatal("the account has no credit left or reached its spending limit (429). " + msg)
            if e.code == 400:
                if param in ("model", "size", "quality", "output_format", "output_compression", "n") or re.search(r"model_not_found|unknown_parameter|unsupported|invalid_(type|value)", code): raise Fatal(f"the service calls the request malformed (400, {param or code}). {msg}")
                raise Refused(f"{code or 'refused'}: {msg}")
            if e.code in (408, 409, 429) or e.code >= 500:
                if e.headers.get("retry-after", "").isdigit(): wait = min(int(e.headers["retry-after"]) + 1, 300)
                last = f"{e.code} {msg}"
            else: raise Fatal(f"unexpected answer {e.code}. {msg}")
        except (urllib.error.URLError, TimeoutError, ConnectionError, http.client.HTTPException, ValueError) as e:      # the line dropped, or the answer came back cut short
            last = str(getattr(e, "reason", e)) or type(e).__name__
            if re.search(r"Tunnel connection failed: 40[37]", last): raise Fatal(f"this environment's network settings do not allow {BASE.split('/')[2]} ({last})")
        if attempt < 4: print(f"    busy ({last[:120]}); trying again in {wait} s", flush=True); time.sleep(wait)
    raise Fatal("the service kept failing: " + last)

def run(a):
    from PIL import Image
    rows, sc, photos = photo.rows(), scenes(), photo.load()
    keys = chosen(a, rows, sc)
    todo = [k for k in keys if a.redo or not is_done(a, k, rows, photos)]
    left = max(len(todo) - a.limit, 0); todo = todo[:a.limit]
    log = os.path.join(a.out, "gen.jsonl") if a.out else LOG
    if a.out: os.makedirs(a.out, exist_ok=True)
    print(f"{len(keys)} words chosen, {len(keys) - len(todo) - left} already have a picture, making {len(todo)} now with {a.model} at {a.quality} quality, {a.size}" + (f"; {left} more wait for the next run (--limit)" if left else ""), flush=True)
    lock, stop, made, refused, streak, used = threading.Lock(), threading.Event(), [], [], [0], {"in": 0, "out": 0}

    def one(k):
        if stop.is_set(): return
        r = rows[k]; pr = prompt_for(r, None if a.auto else sc.get(k))
        try: raw, usage, rid, sec = ask(a, pr)
        except Refused as e:
            with lock:
                refused.append((k, str(e))); streak[0] += 1; print(f"  {k}: refused. {e}", flush=True)
                if streak[0] >= 3: stop.set(); print("three failures in a row: stopping", flush=True)
            return
        except Fatal as e:
            with lock:
                if not stop.is_set(): stop.set(); print(f"  {k}: {e}\nstopping", flush=True)
            return
        try: im = photo.frame(Image.open(io.BytesIO(raw)))
        except Exception as e:
            with lock:
                refused.append((k, f"the picture could not be read ({e})")); streak[0] += 1; print(f"  {k}: the picture could not be read ({e})", flush=True)
                if streak[0] >= 3: stop.set(); print("three failures in a row: stopping", flush=True)
            return
        with lock:
            if a.out:
                name = f"{photo.slug(r['lesson'], r['word'])}.{variant(a)}.webp"; data = photo.webp(im)
                with open(os.path.join(a.out, name), "wb") as f: f.write(data)
                size = len(data)
            else:
                ph = photo.load(); name, size = photo.enter(ph, k, r["lesson"], r["word"], im, {"by": a.model, "lic": AI, "src": "content/photo-gen.jsonl"}); photo.save(ph)
            with open(log, "a", encoding="utf-8") as f:
                f.write(json.dumps({"key": k, "f": name, "model": a.model, "quality": a.quality, "size": a.size, "auto": bool(a.auto or k not in sc), "at": datetime.datetime.now(datetime.timezone.utc).isoformat(timespec="seconds"),
                                    "prompt": pr, "usage": usage, "id": rid, "sec": sec, "kb": size // 1024}, ensure_ascii=False) + "\n")
            made.append(k); streak[0] = 0; used["in"] += usage.get("input_tokens", 0); used["out"] += usage.get("output_tokens", 0)
            print(f"  {k}: {name} {size // 1024} KB, {sec} s, tokens in {usage.get('input_tokens', '?')} out {usage.get('output_tokens', '?')}  ({len(made)}/{len(todo)})", flush=True)

    with concurrent.futures.ThreadPoolExecutor(max(1, min(a.jobs, 6))) as ex: list(ex.map(one, todo))
    print(f"\nmade {len(made)} of {len(todo)}; tokens in {used['in']}, out {used['out']}" + ("" if a.out else "; run tools/build.py next"))
    if refused: print("refused (rewrite the scene and run again):\n" + "\n".join(f"  {k}: {m}" for k, m in refused))
    sys.exit(1 if stop.is_set() else 0)

def entries(paths):
    out = []
    for p in paths or [LOG]:
        p = os.path.join(p, "gen.jsonl") if os.path.isdir(p) else p
        if os.path.exists(p): out += [json.loads(x) for x in open(p, encoding="utf-8") if x.strip()]
    return out

def cost(a):
    es, total, groups = entries(a.logs), len(photo.rows()), {}
    for e in es: groups.setdefault((e["model"], e["quality"], e["size"]), []).append(e)
    if not es: sys.exit("nothing has been generated yet")
    priced = a.in_price is not None and a.out_price is not None
    print(f"{'model':30} {'quality':8} {'size':10} {'pictures':>8} {'in/pic':>8} {'out/pic':>8} {'s/pic':>6} {'KB/pic':>6}" + (f" {'USD/pic':>9} {'USD for ' + str(total):>14}" if priced else ""))
    for (m, q, s), g in sorted(groups.items()):
        n = len(g); i = sum(e["usage"].get("input_tokens", 0) for e in g) / n; o = sum(e["usage"].get("output_tokens", 0) for e in g) / n
        line = f"{m:30} {q:8} {s:10} {n:8d} {i:8.0f} {o:8.0f} {sum(e['sec'] for e in g) / n:6.1f} {sum(e['kb'] for e in g) / n:6.0f}"
        if priced: usd = (i * a.in_price + o * a.out_price) / 1e6; line += f" {usd:9.4f} {usd * total:14.2f}"
        if any(not e["usage"] for e in g): line += "   (some answers carried no usage: the token counts are low)"
        print(line)
    if not priced: print("\nfor money, pass the service's prices in US dollars per million tokens: --in-price (text going in) --out-price (picture coming out)")

def sheet(a):
    from PIL import Image, ImageDraw, ImageFont
    by, usage = {}, {e["f"]: e for e in entries([a.dir])}
    for f in sorted(os.listdir(a.dir)):
        m = re.fullmatch(r"(\d{3}-[a-z0-9-]+)\.(.+)\.webp", f)
        if m: by.setdefault(m[1], {})[m[2]] = f
    if not by: sys.exit(f"no trial pictures in {a.dir}")
    cols = sorted({v for d in by.values() for v in d}); cw, ch, pad, lab = 480, 360, 12, 30
    font = ImageFont.load_default(size=17)
    im = Image.new("RGB", (pad + len(cols) * (cw + pad), pad + len(by) * (ch + lab + pad)), "#101418"); d = ImageDraw.Draw(im)
    for y, (word, d_) in enumerate(sorted(by.items())):
        for x, v in enumerate(cols):
            if v not in d_: continue
            px, py = pad + x * (cw + pad), pad + y * (ch + lab + pad)
            im.paste(Image.open(os.path.join(a.dir, d_[v])).convert("RGB").resize((cw, ch), Image.LANCZOS), (px, py))
            u = usage.get(d_[v], {}).get("usage", {})
            d.text((px, py + ch + 5), f"{word}   {v}" + (f"   {u['output_tokens']} tokens" if u.get("output_tokens") else ""), font=font, fill="#E8E2D6")
    im.save(a.out, quality=88); print(f"{a.out}: {len(by)} words x {len(cols)} versions, {im.size[0]}x{im.size[1]}")

if __name__ == "__main__":
    p = argparse.ArgumentParser(description="AI-generated pictures for word cards"); sub = p.add_subparsers(dest="cmd", required=True)
    def which(x):
        g = x.add_mutually_exclusive_group(); g.add_argument("--sample", action="store_true"); g.add_argument("--lessons"); g.add_argument("--only", nargs="+")
        x.add_argument("--auto", action="store_true"); x.add_argument("--out"); x.add_argument("--model", default="-"); x.add_argument("--quality", default="medium")
    x = sub.add_parser("plan"); which(x); x.set_defaults(fn=plan)
    x = sub.add_parser("run"); which(x); x.add_argument("--size", default="1024x768"); x.add_argument("--limit", type=int, default=20); x.add_argument("--jobs", type=int, default=1); x.add_argument("--redo", action="store_true"); x.set_defaults(fn=run)
    x = sub.add_parser("cost"); x.add_argument("logs", nargs="*"); x.add_argument("--in-price", type=float); x.add_argument("--out-price", type=float); x.set_defaults(fn=cost)
    x = sub.add_parser("sheet"); x.add_argument("dir"); x.add_argument("out"); x.set_defaults(fn=sheet)
    a = p.parse_args()
    if a.cmd == "run" and a.model == "-": sys.exit("--model is needed, for example --model gpt-image-2.5-flare (see the service's model list)")
    a.fn(a)
