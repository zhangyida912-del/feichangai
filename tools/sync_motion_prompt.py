"""把 motion-prompt（MIT，github.com/showheyohtaki/motion-prompt）的最新内容同步到本站「动效名词库」。
用法：python3 tools/sync_motion_prompt.py /path/to/motion-prompt（先 git clone --depth 1 到一个临时目录）
会更新：assets/mp/（runtime.js、各包 pack.js 和图片、LICENSE.txt）和 data/motion_prompt.json。打印新增的条目。"""
import json, glob, shutil, sys
from pathlib import Path

SRC = Path(sys.argv[1]).resolve()
ROOT = Path(__file__).resolve().parent.parent
DST = ROOT / "assets" / "mp"

old = {}
f_old = ROOT / "data" / "motion_prompt.json"
if f_old.exists():
    old = {e["id"]: e for e in json.loads(f_old.read_text(encoding="utf-8"))["elements"]}

(DST / "packs").mkdir(parents=True, exist_ok=True)
shutil.copy(SRC / "assets" / "runtime.js", DST / "runtime.js")
shutil.copy(SRC / "LICENSE", DST / "LICENSE.txt")
for d in sorted((SRC / "packs").iterdir()):
    if not (d / "pack.js").exists():
        continue
    o = DST / "packs" / d.name
    o.mkdir(parents=True, exist_ok=True)
    shutil.copy(d / "pack.js", o / "pack.js")
    if (d / "img").is_dir():
        shutil.copytree(d / "img", o / "img", dirs_exist_ok=True)

cat = {e["id"]: e for e in json.loads((SRC / "api" / "v1" / "catalog.json").read_text(encoding="utf-8"))["elements"]}
packs, els = [], []
for f in sorted(glob.glob(str(SRC / "packs" / "*" / "meta.json"))):
    m = json.loads(Path(f).read_text(encoding="utf-8"))
    zh = lambda x: x.get("zh-Hans") or x.get("en")
    cats = {c["slug"]: zh(c) for c in m["categories"]}
    packs.append({"pack": m["pack"], "order": m["order"], "title": zh(m["title"])})
    for e in m["elements"]:
        c = [x for x in cat.values() if x["pack"] == m["pack"] and x["no"] == e["no"]][0]
        els.append({"id": c["id"], "pack": m["pack"], "no": e["no"], "cat": cats[e["category"]],
                    "name": zh(e["name"]), "en": e["name"]["en"], "mean": zh(e["meaning"]), "ask": zh(e["ask"]),
                    "w": c["width"], "h": c["height"], "cyc": c["cycle"]})
packs.sort(key=lambda p: p["order"]); els.sort(key=lambda e: e["id"])
f_old.write_text(json.dumps({"packs": packs, "elements": els}, ensure_ascii=False, indent=0), encoding="utf-8")
new = [e for e in els if e["id"] not in old]
print(f"共 {len(els)} 条，新增 {len(new)} 条")
for e in new:
    print(f"  #{e['id']} {e['name']}（{e['en']}）· 包 {e['pack']}")
