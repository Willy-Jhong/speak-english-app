"""Raise the app version by one in the four places that carry it, then rebuild data/.

  python3 tools/bump.py        # for example 18 -> 19

The app compares the "app" number in data/index.json (written by tools/build.py from APP_VER) with its own APP_VER to
notice a new release, and the service worker cache and the ?v= addresses must change with it, so all of them move together.
"""
import io, os, re, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def sub(path, pattern, repl, count):
    p = os.path.join(ROOT, path)
    s = io.open(p, encoding="utf-8").read()
    s2, n = re.subn(pattern, repl, s)
    if n != count: sys.exit(f"{path}: expected {count} place(s) matching {pattern}, found {n}; nothing was changed in this file")
    io.open(p, "w", encoding="utf-8", newline="").write(s2)

m = re.search(r"const APP_VER = (\d+);", io.open(os.path.join(ROOT, "app.js"), encoding="utf-8").read())
if not m: sys.exit("app.js: APP_VER not found")
old = int(m.group(1)); new = old + 1
# check every place before changing any, so a mismatch cannot leave the version half raised
for path, pattern, count in [("index.html", rf"\?v={old}\b", 2), ("index.html", rf">v{old}<", 1), ("sw.js", rf'"speak-v{old}"', 1)]:
    n = len(re.findall(pattern, io.open(os.path.join(ROOT, path), encoding="utf-8").read()))
    if n != count: sys.exit(f"{path}: expected {count} place(s) matching {pattern}, found {n}; nothing was changed")
sub("app.js", rf"const APP_VER = {old};", f"const APP_VER = {new};", 1)
sub("index.html", rf"\?v={old}\b", f"?v={new}", 2)
sub("index.html", rf">v{old}<", f">v{new}<", 1)
sub("sw.js", rf'"speak-v{old}"', f'"speak-v{new}"', 1)
subprocess.check_call([sys.executable, os.path.join(ROOT, "tools", "build.py")])
print(f"v{old} -> v{new}")
