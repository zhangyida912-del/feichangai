#!/usr/bin/env python3
"""日报发布前检查：把「每天写日报」的硬规则变成代码。有 ERROR 就不要发布。

用法：
  python3 tools/check_issue.py                 # 检查最新一期 + 全站生成结果
  python3 tools/check_issue.py issues/日期.json  # 检查指定一期
  python3 tools/check_issue.py --all            # 历史各期都查（旧期的内容规则只报 WARN）
  python3 tools/check_issue.py --render         # 另外用 Playwright 查横向滚动条和手机首屏
退出码：有 ERROR 返回 1。

规则的取值（状态、分类）直接读 build.py / pages.py 里的定义，不在这里另写一份。
"""
import json, re, sys, datetime as dt
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))
import build as B   # noqa: E402
import pages as PG  # noqa: E402

STATUS = set(PG.STATUS)
PROMPT_CATS = set(B.CATS)
TOOL_CATS = set(PG.TOOL_CATS)
REPO_KINDS = {"Skill", "MCP", "工具", "模型", "框架"}
WEEKDAY = "一二三四五六日"
# 规则开始生效的日期：更早的期数只提示，不算错
SINCE = {"status": "2026-11-26", "cats": "2026-11-26", "repo": "2026-11-26", "hello50": "2026-12-03"}

errors, warns = [], []


def err(where, msg, date=None, rule=None, strict=True):
    old = rule and date and date < SINCE.get(rule, "0")
    (warns if (old or not strict) else errors).append(f"{where}: {msg}")


def L(s):
    return len(s or "")


def is_url(u):
    return isinstance(u, str) and re.match(r"^https?://\S+$", u) is not None


def load_issues():
    out = {}
    for f in sorted((ROOT / "issues").glob("*.json")):
        if not f.stem.startswith("weekly"):
            out[f.stem] = json.loads(f.read_text(encoding="utf-8"))
    return out


def need(obj, keys, where, date, rule=None):
    for k in keys:
        if not obj.get(k) and obj.get(k) != 0:
            err(where, f"缺少字段 {k}", date, rule)


def check_content(d, others, strict=True):
    date = d.get("date", "?")
    w = f"issues/{date}.json"
    def E_(where, msg, rule=None, strict=strict):
        err(where, msg, date, rule, strict)
    need(d, ["date", "weekday", "issue", "minutes", "title", "description", "hello", "lead", "flash"], w, date)
    try:
        day = dt.date.fromisoformat(date)
        if d.get("weekday") != "星期" + WEEKDAY[day.weekday()]:
            E_(w, f"weekday 应为 星期{WEEKDAY[day.weekday()]}，写的是 {d.get('weekday')}")
    except ValueError:
        E_(w, "date 不是 YYYY-MM-DD")
    prev = [o for o in others if o["date"] < date]
    if prev and d.get("issue") != max(o["issue"] for o in prev) + 1:
        E_(w, f"期号应为 {max(o['issue'] for o in prev) + 1}，写的是 {d.get('issue')}")
    if L(d.get("title")) > 26:
        E_(w, f"title {L(d['title'])} 字，太长（约 20 字）", strict=False)
    h = d.get("hello", "")
    if L(h) > 50:
        E_(w, f"hello {L(h)} 字，超过 50 字", "hello50")
    if not h.startswith("早上好"):
        E_(w, "hello 要以「早上好」开头", "hello50")
    if d.get("title") and d["title"] in h:
        E_(w, "hello 不要复述头条标题", "hello50")

    lead = d.get("lead") or {}
    lw = w + " lead"
    need(lead, ["title", "tldr", "paras", "why", "facts", "chip", "date", "links", "status"], lw, date, "status")
    if lead.get("id", "item-01") != "item-01":
        E_(lw, "id 必须是 item-01")
    if lead.get("paras") and len(lead["paras"]) != 3:
        E_(lw, f"paras 应为 3 段，现在 {len(lead['paras'])} 段", strict=False)
    facts = lead.get("facts") or []
    if facts and not 2 <= len(facts) <= 4:
        E_(lw, f"facts 应 2–4 行，现在 {len(facts)} 行")
    if facts and sum(1 for f in facts if len(f) > 2 and f[2]) != 1:
        E_(lw, "facts 里只能有一个标红", strict=False)
    if lead.get("links") and not is_url(lead["links"][0][1]):
        E_(lw, "links 第一个应是官方原文网址")
    if lead.get("status") and lead["status"] not in STATUS:
        E_(lw, f"status「{lead['status']}」不在 {sorted(STATUS)}", "status")

    fl = d.get("flash") or []
    if not 5 <= len(fl) <= 8:
        E_(w, f"快讯应 5–8 条，现在 {len(fl)} 条", strict=False)
    for i, f in enumerate(fl):
        fw = f"{w} flash[{i}]"
        need(f, ["emoji", "title", "text", "chip", "date", "url", "status"], fw, date, "status")
        if f.get("id") and f["id"] != f"item-{i + 2:02d}":
            E_(fw, f"id 应为 item-{i + 2:02d}")
        if f.get("status") and f["status"] not in STATUS:
            E_(fw, f"status「{f['status']}」不在 {sorted(STATUS)}", "status")
        if f.get("url") and not is_url(f["url"]):
            E_(fw, "url 不是网址")
        if L(f.get("title")) > 26:
            E_(fw, f"标题 {L(f['title'])} 字，太长", strict=False)

    if d.get("fun"):
        need(d["fun"], ["title", "text", "chip", "date", "url"], w + " fun", date)

    t = d.get("try")
    if t:
        need(t, ["title", "intro", "prompt", "tip", "cat"], w + " try", date)
        if t.get("cat") not in PROMPT_CATS:
            E_(w + " try", f"cat「{t.get('cat')}」不在 {sorted(PROMPT_CATS)}", "cats")
        extra = json.loads((ROOT / "data/prompts_extra.json").read_text(encoding="utf-8"))
        seen = {o["try"]["title"] for o in others if o.get("try") and o["date"] != date} | {x["title"] for x in extra}
        if t.get("title") in seen:
            E_(w + " try", f"提示词「{t['title']}」和提示词库已有的重复")

    tools = d.get("tools") or []
    if tools and not 2 <= len(tools) <= 4:
        E_(w, f"tools 应 2–4 个，现在 {len(tools)} 个", strict=False)
    seen_tools = {x["name"].lower() for o in others if o["date"] != date for x in o.get("tools", [])}
    for i, x in enumerate(tools):
        tw = f"{w} tools[{i}]"
        need(x, ["name", "desc", "tag", "url", "cat"], tw, date, "cats")
        if x.get("cat") not in TOOL_CATS:
            E_(tw, f"cat「{x.get('cat')}」不在 {sorted(TOOL_CATS)}", "cats")
        if x.get("name", "").lower() in seen_tools:
            E_(tw, f"工具「{x['name']}」以前推荐过")
        if x.get("url") and not is_url(x["url"]):
            E_(tw, "url 不是网址")

    r = d.get("repo")
    if r:
        rw = w + " repo"
        need(r, ["name", "kind", "url", "desc", "who", "license", "updated", "maintainer", "safety"], rw, date, "repo")
        if r.get("kind") not in REPO_KINDS:
            E_(rw, f"kind「{r.get('kind')}」不在 {sorted(REPO_KINDS)}", "repo")
        extra = json.loads((ROOT / "data/repos_extra.json").read_text(encoding="utf-8"))
        seen = {o["repo"]["url"].rstrip("/").lower() for o in others if o.get("repo") and o["date"] != date} | {x["url"].rstrip("/").lower() for x in extra}
        if r.get("url", "").rstrip("/").lower() in seen:
            E_(rw, "这个仓库以前推荐过")
        try:
            age = (dt.date.fromisoformat(date) - dt.date.fromisoformat(r.get("updated", ""))).days
            if age > 92:
                E_(rw, f"最近提交是 {age} 天前，超过 3 个月", "repo")
        except ValueError:
            E_(rw, "updated 不是 YYYY-MM-DD", "repo")

    if d.get("paper"):
        need(d["paper"], ["title", "text", "name", "url", "date"], w + " paper", date)
    wd = d.get("word")
    if wd:
        need(wd, ["term", "short", "plain", "example"], w + " word", date)
        extra = json.loads((ROOT / "data/glossary_extra.json").read_text(encoding="utf-8"))
        seen = {o["word"]["term"] for o in others if o.get("word") and o["date"] != date} | {x["term"] for x in extra}
        if wd.get("term") in seen:
            E_(w + " word", f"词条「{wd['term']}」小词典里已有")
    bd = d.get("board")
    if bd:
        need(bd, ["title", "note", "rows"], w + " board", date)
        rows = bd.get("rows") or []
        if len(rows) != 6 or any(len(x) != 3 for x in rows):
            E_(w + " board", "rows 应为 6 行，每行 [模型, 得分, 每题成本]")


class Closer(HTMLParser):
    VOID = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"}

    def __init__(self):
        super().__init__(); self.st, self.bad = [], []

    def handle_starttag(self, t, a):
        if t not in self.VOID: self.st.append(t)

    def handle_endtag(self, t):
        if t in self.VOID: return
        if t in self.st:
            while self.st and self.st[-1] != t: self.bad.append(self.st.pop())
            self.st.pop()
        else:
            self.bad.append("/" + t)


def check_html(path):
    p = Closer(); p.feed(path.read_text(encoding="utf-8")); p.close()
    left = [t for t in p.st if t not in ("html", "body", "p", "li")]
    if p.bad or left:
        err(str(path.relative_to(ROOT)), f"标签没闭合：{(p.bad + left)[:6]}")


def check_site(d):
    date, n = d["date"], d["issue"]
    for f in [f"news/{date}.html", f"verification-{date}.html"]:
        if not (ROOT / f).exists():
            err(f, "文件不存在")
    idx = (ROOT / "index.html").read_text(encoding="utf-8")
    if f"news/{date}.html" not in idx:
        err("index.html", f"首页没有指向本期 news/{date}.html")
    arc = (ROOT / "archive.html").read_text(encoding="utf-8")
    if f'href="news/{date}.html"' not in arc:
        err("archive.html", "存档里没有本期条目")
    m = re.search(r"已发布(\d+)期", arc)
    count = len(list((ROOT / "news").glob("*.html")))
    if not m or int(m.group(1)) != count:
        err("archive.html", f"「已发布N期」应为 {count}，写的是 {m.group(1) if m else '没找到'}")
    sm = (ROOT / "sitemap.xml").read_text(encoding="utf-8")
    for u in [f"news/{date}.html", f"verification-{date}.html"]:
        if f"https://feichangai.vip/{u}</loc>" not in sm:
            err("sitemap.xml", f"缺少 {u}")
    for page in ["", "archive.html", "library.html"]:
        mm = re.search(rf"<loc>https://feichangai.vip/{re.escape(page)}</loc><lastmod>([\d-]+)", sm)
        if not mm or mm.group(1) < date:
            err("sitemap.xml", f"{page or '首页'} 的 lastmod 应改成 {date}")
    for f in sorted((ROOT / "news").glob("*.html")):
        h = f.read_text(encoding="utf-8")
        for a in re.findall(r"<a [^>]*>今日简报</a>", h):
            if f"news/{date}.html" not in a:
                err(f"news/{f.name}", f"「今日简报」链接没指向本期：{a}")
            if f.stem != date and "aria-current" in a:
                err(f"news/{f.name}", "旧期页面的「今日简报」不能带 aria-current")
    for f in sorted(ROOT.glob("*.html")) + [ROOT / f"news/{date}.html"]:
        if f.exists():
            check_html(f)


def check_prices():
    p = json.loads((ROOT / "data/prices.json").read_text(encoding="utf-8"))
    for i, r in enumerate(p.get("rows", [])):
        w = f"data/prices.json rows[{i}]"
        need(r, ["vendor", "model", "cur", "src"], w, None)
        if r.get("cur") not in ("USD", "CNY"):
            err(w, "cur 只能是 USD 或 CNY")
        for k in ("input", "output"):
            if not isinstance(r.get(k), (int, float)):
                err(w, f"{k} 必须是数字")
        if not is_url(r.get("src")):
            err(w, "src 必须是官方网址")
        elif "feichangai.vip" in r["src"]:
            err(w, f"{r.get('model')} 的 src 指向本站，应换成官方定价页或公告", strict=False)


def check_render(date):
    try:
        from playwright.sync_api import sync_playwright
    except ImportError:
        warns.append("--render 需要 playwright（pip install playwright && playwright install chromium）"); return
    pages_ = ["index.html", f"news/{date}.html", "archive.html", "prompts.html", "repos.html", "topics.html", "looks.html"]
    with sync_playwright() as pw:
        b = pw.chromium.launch()
        for wid in (1280, 390):
            pg = b.new_page(viewport={"width": wid, "height": 844})
            for f in pages_:
                pg.goto((ROOT / f).as_uri()); pg.wait_for_timeout(300)
                sw = pg.evaluate("document.documentElement.scrollWidth")
                if sw > wid + 1:
                    err(f"{f} @{wid}", f"有横向滚动条（页面宽 {sw}px）")
            pg.goto((ROOT / f"news/{date}.html").as_uri()); pg.wait_for_timeout(300)
            if wid == 390:
                top = pg.evaluate("(()=>{const e=document.querySelector('nav.toc');return e?e.getBoundingClientRect().top:-1})()")
                if top < 0 or top > 844:
                    err(f"news/{date}.html @390", f"手机首屏看不到「今天看什么」（在 {top:.0f}px），把 hello 写短")
                n_lines = pg.evaluate("""(()=>{const h=document.querySelector('h1');if(!h)return 0;const lh=parseFloat(getComputedStyle(h).lineHeight)||1;return Math.round(h.getBoundingClientRect().height/lh)})()""")
                if n_lines > 3:
                    err(f"news/{date}.html @390", f"标题在手机上占 {n_lines} 行，超过 3 行")
            pg.close()
        b.close()


def main(argv):
    allmode, render = "--all" in argv, "--render" in argv
    files = [a for a in argv if a.endswith(".json")]
    iss = load_issues()
    others = list(iss.values())
    latest = iss[max(iss)]
    targets = list(iss.values()) if allmode else [json.loads((ROOT / files[0]).read_text(encoding="utf-8"))] if files else [latest]
    for d in targets:
        check_content(d, others, strict=(d["date"] == latest["date"]) or not allmode)
    check_site(latest if allmode else targets[0])
    check_prices()
    if render:
        check_render(targets[-1]["date"])
    for x in warns:
        print("WARN ", x)
    for x in errors:
        print("ERROR", x)
    print(f"{len(errors)} 个错误，{len(warns)} 个提醒")
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
