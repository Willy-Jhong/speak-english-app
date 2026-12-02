"""Pictures for word cards: add one, list the words that still have none, or check the whole set. Needs Pillow.

  python3 tools/photo.py add 87:caffeine picture.jpg --by "Rachel Michetti" --lic CC0 --src "where it came from"
      --focus 50,40    the point that must stay in view, in percent from the left and from the top (default 50,50)
      --at "50% 42%"   CSS object-position, only for a picture that the card crops again
      --small-ok       accept a picture below 800x600 (it will look soft on a phone)
  python3 tools/photo.py import folder    add every picture that folder/credits.tsv lists (see below)
      --again          also the pictures that are already in, to crop them again
  python3 tools/photo.py list [lesson]    words without a picture, and the count per lesson
  python3 tools/photo.py check            every entry has its file and credit, every file is in use, nothing is oversized
  python3 tools/photo.py queries [lesson] what to search for, for the words that still have no picture (--all: every word)

"add" crops the picture to 4:3 around the focus point, scales it down to 960x720 (never up), strips the metadata and
saves it as WebP in img/w/. It then writes the entry in content/photos.json; run tools/build.py afterwards.

The file name ends in a few characters taken from the picture itself (087-caffeine-3fa2c1.webp), so a picture that is
replaced gets a new address and a phone never keeps showing the old one.

Only pictures that may be used in a product that is sold: CC0, public domain, CC BY, CC BY-SA, and the Unsplash, Pexels
and Pixabay licences. NC (non-commercial) and ND (no derivatives: cropping is a derivative) are refused. --lic is written
as "CC0", "Public domain", "CC BY 4.0", "CC BY-SA 3.0" (with the version: the credit links to that licence text),
"Unsplash License", "Pexels License" or "Pixabay Content License". --src must say where the picture came from (the page
address), so the credit can be checked later; the app lists every picture's credit under 設定 > 圖片來源.

"import" takes a folder of pictures and a credits.tsv beside them: one line per picture, tab-separated, in the order
key, file, by, lic, src, focus (focus may be left out; a seventh column is --at). A line that starts with # and a
heading line that starts with "key" are skipped. A line with a problem is reported and left out, the rest are added.
A word whose picture already comes from the same page is left alone, so the same folder can be imported again.

content/photo-queries.txt says what to look for when choosing each word's photograph: a short search phrase for a free
photo library, written for the sense that the word has in its example sentence ("147:space" is the Earth from orbit,
not an empty room). One line per word, "word = search phrase", under a "# lesson" line.

Pictures made by an image model are entered by tools/genphoto.py with the licence "AI generated": "by" is then the
model that made it and "src" points at the line in content/photo-gen.jsonl that holds the prompt. The card credits them
as an AI-generated picture.
"""
import argparse, glob, hashlib, io, json, os, re, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PHOTOS, IMG = os.path.join(ROOT, "content/photos.json"), os.path.join(ROOT, "img/w")
QUERIES = os.path.join(ROOT, "content/photo-queries.txt")
W, H = 960, 720
AI = "AI generated"
OK_LIC = re.compile(r"^(CC0|Public domain|CC BY [1-4]\.\d|CC BY-SA [1-4]\.\d|Unsplash License|Pexels License|Pixabay Content License|" + AI + r")$")
LIC_HELP = 'CC0, Public domain, CC BY 4.0, CC BY-SA 4.0 (with the version), Unsplash License, Pexels License, Pixabay Content License'

def rows():
    """{"87:caffeine": {lesson, word, pos, zh, ex}} for every head word in the course, in lesson order."""
    out = {}
    for f in sorted(glob.glob(os.path.join(ROOT, "content/b*.js"))):
        for s in json.loads(subprocess.check_output(["node", "-e", f"process.stdout.write(JSON.stringify(require({json.dumps(f)})))"])):
            for row in s["w"].strip().split("\n"):
                c = [x.strip() for x in row.split("|")]
                out[f"{s['id']}:{c[0]}"] = {"lesson": s["id"], "word": c[0], "pos": c[1], "zh": c[2], "ex": c[3]}
    return out

def words():
    """{"87:caffeine": (lesson, word)} for every head word in the course."""
    return {k: (v["lesson"], v["word"]) for k, v in rows().items()}

def queries():
    """({"87:caffeine": "search phrase"}, problems) from content/photo-queries.txt."""
    out, bad, lesson = {}, [], None
    if not os.path.exists(QUERIES): return out, bad
    for n, line in enumerate(open(QUERIES, encoding="utf-8"), 1):
        line = line.strip(); m = re.fullmatch(r"#\s*(\d+)", line)
        if m: lesson = int(m[1]); continue
        if not line or line.startswith("#"): continue
        word, sep, q = line.partition(" = "); key = f"{lesson}:{word.strip()}"
        if not sep or not q.strip() or lesson is None: bad.append(f'photo-queries.txt line {n}: expected "word = search phrase" under a "# lesson" line')
        elif key in out: bad.append(f"photo-queries.txt line {n}: {key} has two lines")
        else: out[key] = q.strip()
    return out, bad

def load(): return json.load(open(PHOTOS, encoding="utf-8")) if os.path.exists(PHOTOS) else {}

def save(photos):
    keys = sorted(photos, key=lambda k: (int(k.split(":")[0]), k.split(":", 1)[1].lower()))
    with open(PHOTOS, "w", encoding="utf-8") as f:
        f.write("{\n" + ",\n".join(f"  {json.dumps(k, ensure_ascii=False)}: {json.dumps(photos[k], ensure_ascii=False)}" for k in keys) + "\n}\n")

def slug(lesson, word): return f"{lesson:03d}-{re.sub(r'[^a-z0-9]+', '-', word.lower()).strip('-')}"

def frame(im, focus=(.5, .5), small_ok=True):
    """The picture cropped to 4:3 around the focus point and scaled down to 960x720 (never up)."""
    from PIL import Image, ImageOps
    im = ImageOps.exif_transpose(im).convert("RGB")
    w, h = im.size
    cw, ch = (w, round(w * 3 / 4)) if w * 3 <= h * 4 else (round(h * 4 / 3), h)     # the largest 4:3 box that fits
    if (cw < 800 or ch < 600) and not small_ok: raise ValueError(f"the picture gives only {cw}x{ch} after cropping to 4:3; 800x600 is the least that looks sharp (--small-ok to accept it)")
    x = min(max(round(w * focus[0] - cw / 2), 0), w - cw); y = min(max(round(h * focus[1] - ch / 2), 0), h - ch)
    im = im.crop((x, y, x + cw, y + ch))
    return im.resize((W, H), Image.LANCZOS) if cw > W else im

def webp(im):
    b = io.BytesIO(); im.save(b, "WEBP", quality=80, method=6); return b.getvalue()

def enter(photos, key, lesson, word, im, entry):
    """Save the framed picture in img/w/ under a name that changes with its content, drop the file it replaces, and set the entry."""
    data = webp(im); name = f"{slug(lesson, word)}-{hashlib.sha1(data).hexdigest()[:6]}.webp"
    os.makedirs(IMG, exist_ok=True)
    old = photos.get(key, {}).get("f")
    if old and old != name and os.path.exists(os.path.join(IMG, old)): os.remove(os.path.join(IMG, old))
    with open(os.path.join(IMG, name), "wb") as f: f.write(data)
    photos[key] = {"f": name, **entry}
    return name, len(data)

def focus_of(text):
    """"50,40" as (0.5, 0.4); the middle of the picture when nothing is given."""
    if not text.strip(): return (.5, .5)
    try: x, y = (float(v) / 100 for v in text.split(","))
    except ValueError: raise ValueError(f'focus "{text}" should be two numbers in percent, for example 50,40')
    if not (0 <= x <= 1 and 0 <= y <= 1): raise ValueError(f'focus "{text}" should be between 0 and 100')
    return (x, y)

def add(a):
    from PIL import Image
    all_words = words()
    if a.key not in all_words: sys.exit(f"{a.key} is not a head word. Write it as lesson:word, exactly as in the lesson file.")
    if a.lic == AI: sys.exit("pictures made by an image model are entered by tools/genphoto.py, which records the model and the prompt")
    if not OK_LIC.match(a.lic): sys.exit(f'licence "{a.lic}" is not on the list of licences that allow commercial use and cropping: {LIC_HELP}')
    if not a.by.strip() or not a.src.strip(): sys.exit("--by (the photographer) and --src (where the picture came from) are both needed")
    try: im = frame(Image.open(a.file), focus_of(a.focus), a.small_ok)
    except ValueError as e: sys.exit(str(e))
    lesson, word = all_words[a.key]
    e = {"by": a.by.strip(), "lic": a.lic, "src": a.src.strip()}
    if a.at: e["at"] = a.at
    photos = load(); name, size = enter(photos, a.key, lesson, word, im, e); save(photos)
    print(f"{a.key}: img/w/{name} {im.size[0]}x{im.size[1]} {size // 1024} KB, {len(photos)} pictures in all")

def import_dir(a):
    """Add every picture that <folder>/credits.tsv lists. A line with a problem is reported and left out."""
    from PIL import Image
    tsv = os.path.join(a.dir, "credits.tsv")
    if not os.path.exists(tsv): sys.exit(f"{tsv} is missing: one line per picture, tab-separated: key, file, by, lic, src, focus")
    all_words, photos, bad, todo, there = words(), load(), [], [], 0
    src_of = {v["src"]: k for k, v in photos.items() if v.get("src") and v.get("lic") != AI}
    seen = set()
    for n, line in enumerate(open(tsv, encoding="utf-8-sig"), 1):          # first the lines themselves, which costs nothing
        c = [x.strip() for x in line.rstrip("\r\n").split("\t")]
        if not any(c) or c[0].startswith("#") or c[0].lower() == "key": continue
        key, file, by, lic, src, focus, at = (c + [""] * 7)[:7]; where = f"line {n} ({key or 'no key'})"
        try:
            if key not in all_words: raise ValueError("not a head word; write it as lesson:word, exactly as in the lesson file")
            if key in seen: raise ValueError("this word has two lines")
            seen.add(key)
            if not file or os.path.basename(file) != file or file.startswith("."): raise ValueError(f'file "{file}" should be the name of a picture in this folder')
            if not os.path.isfile(os.path.join(a.dir, file)): raise ValueError(f"{file} is not in the folder")
            if lic == AI or not OK_LIC.match(lic): raise ValueError(f'licence "{lic}" is not accepted; write one of: {LIC_HELP}')
            if not by: raise ValueError("needs the photographer (by)")
            if not re.match(r"https?://\S+$", src): raise ValueError(f'src "{src}" should be the address of the picture\'s page')
            if src_of.get(src, key) != key: raise ValueError(f"the same picture as {src_of[src]}; every word needs its own")
            src_of[src] = key; fx = focus_of(focus)
            if photos.get(key, {}).get("src") == src and os.path.exists(os.path.join(IMG, photos[key].get("f", ""))) and not a.again: there += 1; continue
            todo.append((where, key, file, fx, {"by": by, "lic": lic, "src": src, **({"at": at} if at else {})}))
        except ValueError as e: bad.append(f"{where}: {e}")
    done = size = 0
    for where, key, file, fx, e in todo:                                  # then the pictures, one at a time
        try:
            with Image.open(os.path.join(a.dir, file)) as im: im = frame(im, fx, a.small_ok)
        except Exception as x: bad.append(f"{where}: {file}: {x}"); continue
        size += enter(photos, key, *all_words[key], im, e)[1]; done += 1
        if done % 50 == 0: save(photos)
    if done: save(photos)
    print(f"{done} pictures added ({size // 1024} KB)" + (f", {there} were already in" if there else "") + f", {len(photos)} in all" + (f"; {len(bad)} left out:" if bad else ""))
    if done: print("now run: python3 tools/build.py")
    if bad: sys.exit("\n".join(bad))

def listing(a):
    photos, by = load(), {}
    for k, (lesson, word) in words().items(): by.setdefault(lesson, []).append((word, k in photos))
    total = have = 0
    for lesson in sorted(by):
        ws = by[lesson]; n = sum(1 for _, ok in ws if ok); total += len(ws); have += n
        if a.lesson and lesson != a.lesson: continue
        if a.lesson or n < len(ws): print(f"{lesson:3d}  {n:2d}/{len(ws)}  " + ("missing: " + ", ".join(w for w, ok in ws if not ok) if n < len(ws) else "complete"))
    print(f"{have} of {total} words have a picture")

def check(a):
    photos, all_words, bad = load(), words(), []
    for k, v in photos.items():
        if k not in all_words: bad.append(f"{k}: not a head word")
        p = os.path.join(IMG, v.get("f", ""))
        if not v.get("f") or not os.path.exists(p): bad.append(f"{k}: file img/w/{v.get('f')} is missing"); continue
        if not v.get("by") or not v.get("src"): bad.append(f"{k}: needs who made it (by) and where it came from (src)")
        if not OK_LIC.match(v.get("lic", "")): bad.append(f"{k}: licence \"{v.get('lic')}\" is not on the list")
        if os.path.getsize(p) > 200 * 1024: bad.append(f"{k}: {os.path.getsize(p) // 1024} KB is heavy for a phone; add it again with tools/photo.py")
    by_src = {}
    for k, v in photos.items():
        if v.get("src") and v.get("lic") != AI: by_src.setdefault(v["src"], []).append(k)
    bad += [f"{' and '.join(ks)}: the same picture ({s}); every word needs its own" for s, ks in by_src.items() if len(ks) > 1]
    used = {v.get("f") for v in photos.values()}
    for f in sorted(os.listdir(IMG)) if os.path.isdir(IMG) else []:
        if f not in used: bad.append(f"img/w/{f}: no entry in content/photos.json")
    qs, qbad = queries(); bad += qbad + [f"photo-queries.txt: {k} is not a head word of that lesson" for k in qs if k not in all_words]
    ai = sum(1 for v in photos.values() if v.get("lic") == AI); nq = sum(1 for k in all_words if k in qs)
    print("\n".join(bad) if bad else f"{len(photos)} pictures ({ai} AI generated), all in order; {nq} of {len(all_words)} words have a search phrase")
    sys.exit(1 if bad else 0)

def show_queries(a):
    (qs, bad), photos, all_words = queries(), load(), words()
    if bad: sys.exit("\n".join(bad))
    for k, (lesson, word) in all_words.items():
        if k in qs and (not a.lesson or lesson == a.lesson) and (a.all or k not in photos): print(f"{k}\t{qs[k]}")
    none = [k for k in all_words if k not in qs]
    print(f"{len(all_words) - len(none)} of {len(all_words)} words have a search phrase" + (f"; the first without one is {none[0]}" if none else ""), file=sys.stderr)

if __name__ == "__main__":
    p = argparse.ArgumentParser(description="pictures for word cards"); sub = p.add_subparsers(dest="cmd", required=True)
    x = sub.add_parser("add"); x.add_argument("key"); x.add_argument("file"); x.add_argument("--by", required=True); x.add_argument("--lic", required=True); x.add_argument("--src", required=True)
    x.add_argument("--focus", default="50,50"); x.add_argument("--at", default=""); x.add_argument("--small-ok", action="store_true"); x.set_defaults(fn=add)
    x = sub.add_parser("import"); x.add_argument("dir"); x.add_argument("--again", action="store_true"); x.add_argument("--small-ok", action="store_true"); x.set_defaults(fn=import_dir)
    x = sub.add_parser("list"); x.add_argument("lesson", nargs="?", type=int); x.set_defaults(fn=listing)
    x = sub.add_parser("check"); x.set_defaults(fn=check)
    x = sub.add_parser("queries"); x.add_argument("lesson", nargs="?", type=int); x.add_argument("--all", action="store_true"); x.set_defaults(fn=show_queries)
    a = p.parse_args(); a.fn(a)
