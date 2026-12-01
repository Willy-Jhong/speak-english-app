"""Photographs for word cards: add one, list the words that still have none, or check the whole set. Needs Pillow.

  python3 tools/photo.py add 87:caffeine picture.jpg --by "Rachel Michetti" --lic CC0 --src "where it came from"
      --focus 50,40    the point that must stay in view, in percent from the left and from the top (default 50,50)
      --at "50% 42%"   CSS object-position, only for a picture that the card crops again
      --small-ok       accept a picture below 800x600 (it will look soft on a phone)
  python3 tools/photo.py list [lesson]    words without a photograph, and the count per lesson
  python3 tools/photo.py check            every entry has its file and credit, every file is in use, nothing is oversized

"add" crops the picture to 4:3 around the focus point, scales it down to 960x720 (never up), strips the metadata and
saves it as WebP in img/w/. It then writes the entry in content/photos.json; run tools/build.py afterwards.

Only pictures that may be used in a product that is sold: CC0, public domain, CC BY, CC BY-SA, and the Unsplash, Pexels
and Pixabay licences. NC (non-commercial) and ND (no derivatives: cropping is a derivative) are refused. --src must say
where the picture came from (the page address), so the credit can be checked later.
"""
import argparse, glob, json, os, re, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PHOTOS, IMG = os.path.join(ROOT, "content/photos.json"), os.path.join(ROOT, "img/w")
W, H = 960, 720
OK_LIC = re.compile(r"^(CC0|Public domain|CC BY( [1-4]\.\d)?|CC BY-SA( [1-4]\.\d)?|Unsplash License|Pexels License|Pixabay Content License)$")

def words():
    """{"87:caffeine": (lesson, word)} for every head word in the course."""
    out = {}
    for f in sorted(glob.glob(os.path.join(ROOT, "content/b*.js"))):
        for s in json.loads(subprocess.check_output(["node", "-e", f"process.stdout.write(JSON.stringify(require({json.dumps(f)})))"])):
            for row in s["w"].strip().split("\n"):
                w = row.split("|")[0].strip(); out[f"{s['id']}:{w}"] = (s["id"], w)
    return out

def load(): return json.load(open(PHOTOS, encoding="utf-8")) if os.path.exists(PHOTOS) else {}

def save(photos):
    keys = sorted(photos, key=lambda k: (int(k.split(":")[0]), k.split(":", 1)[1].lower()))
    with open(PHOTOS, "w", encoding="utf-8") as f:
        f.write("{\n" + ",\n".join(f"  {json.dumps(k, ensure_ascii=False)}: {json.dumps(photos[k], ensure_ascii=False)}" for k in keys) + "\n}\n")

def add(a):
    from PIL import Image, ImageOps
    all_words = words()
    if a.key not in all_words: sys.exit(f"{a.key} is not a head word. Write it as lesson:word, exactly as in the lesson file.")
    if not OK_LIC.match(a.lic): sys.exit(f'licence "{a.lic}" is not on the list of licences that allow commercial use and cropping (see the top of this file)')
    if not a.by.strip() or not a.src.strip(): sys.exit("--by (the photographer) and --src (where the picture came from) are both needed")
    try: fx, fy = (float(x) / 100 for x in a.focus.split(","))
    except ValueError: sys.exit("--focus is two numbers in percent, for example 50,40")
    im = ImageOps.exif_transpose(Image.open(a.file)).convert("RGB")
    w, h = im.size
    cw, ch = (w, round(w * 3 / 4)) if w * 3 <= h * 4 else (round(h * 4 / 3), h)     # the largest 4:3 box that fits
    if (cw < 800 or ch < 600) and not a.small_ok: sys.exit(f"the picture gives only {cw}x{ch} after cropping to 4:3; 800x600 is the least that looks sharp (--small-ok to accept it)")
    x = min(max(round(w * fx - cw / 2), 0), w - cw); y = min(max(round(h * fy - ch / 2), 0), h - ch)
    im = im.crop((x, y, x + cw, y + ch))
    if cw > W: im = im.resize((W, H), Image.LANCZOS)
    lesson, word = all_words[a.key]
    name = f"{lesson:03d}-{re.sub(r'[^a-z0-9]+', '-', word.lower()).strip('-')}.webp"
    os.makedirs(IMG, exist_ok=True)
    photos = load(); old = photos.get(a.key, {}).get("f")
    if old and old != name and os.path.exists(os.path.join(IMG, old)): os.remove(os.path.join(IMG, old))
    im.save(os.path.join(IMG, name), "WEBP", quality=80, method=6)
    e = {"f": name, "by": a.by.strip(), "lic": a.lic, "src": a.src.strip()}
    if a.at: e["at"] = a.at
    photos[a.key] = e; save(photos)
    print(f"{a.key}: img/w/{name} {im.size[0]}x{im.size[1]} {os.path.getsize(os.path.join(IMG, name)) // 1024} KB, {len(photos)} photographs in all")

def listing(a):
    photos, by = load(), {}
    for k, (lesson, word) in words().items(): by.setdefault(lesson, []).append((word, k in photos))
    total = have = 0
    for lesson in sorted(by):
        ws = by[lesson]; n = sum(1 for _, ok in ws if ok); total += len(ws); have += n
        if a.lesson and lesson != a.lesson: continue
        if a.lesson or n < len(ws): print(f"{lesson:3d}  {n:2d}/{len(ws)}  " + ("missing: " + ", ".join(w for w, ok in ws if not ok) if n < len(ws) else "complete"))
    print(f"{have} of {total} words have a photograph")

def check(a):
    photos, all_words, bad = load(), words(), []
    for k, v in photos.items():
        if k not in all_words: bad.append(f"{k}: not a head word")
        p = os.path.join(IMG, v.get("f", ""))
        if not v.get("f") or not os.path.exists(p): bad.append(f"{k}: file img/w/{v.get('f')} is missing"); continue
        if not v.get("by") or not v.get("src"): bad.append(f"{k}: needs the photographer (by) and the source (src)")
        if not OK_LIC.match(v.get("lic", "")): bad.append(f"{k}: licence \"{v.get('lic')}\" is not on the list")
        if os.path.getsize(p) > 200 * 1024: bad.append(f"{k}: {os.path.getsize(p) // 1024} KB is heavy for a phone; add it again with tools/photo.py")
    used = {v.get("f") for v in photos.values()}
    for f in sorted(os.listdir(IMG)) if os.path.isdir(IMG) else []:
        if f not in used: bad.append(f"img/w/{f}: no entry in content/photos.json")
    print("\n".join(bad) if bad else f"{len(photos)} photographs, all in order")
    sys.exit(1 if bad else 0)

p = argparse.ArgumentParser(description="photographs for word cards"); sub = p.add_subparsers(dest="cmd", required=True)
x = sub.add_parser("add"); x.add_argument("key"); x.add_argument("file"); x.add_argument("--by", required=True); x.add_argument("--lic", required=True); x.add_argument("--src", required=True)
x.add_argument("--focus", default="50,50"); x.add_argument("--at", default=""); x.add_argument("--small-ok", action="store_true"); x.set_defaults(fn=add)
x = sub.add_parser("list"); x.add_argument("lesson", nargs="?", type=int); x.set_defaults(fn=listing)
x = sub.add_parser("check"); x.set_defaults(fn=check)
a = p.parse_args(); a.fn(a)
