#!/usr/bin/env python3
"""非常AI 页面生成器。

每天出刊：
    python3 build.py issues/2026-11-25.json
从一期的 JSON 生成 news/日期.html 和首页 index.html（两页内容相同，只是相对路径不同）。
全站样式在 assets/site.css；改样式只改那个文件。

给存档、关于、核验记录页套上统一的页头页脚：
    python3 build.py wrap archive.html about.html verification-日期.html
只保留页面 <main> 里的内容，其余部分按当前模板重写。存档条目会顺手去掉重复的期号、标题和栏目清单。

改了模板或 site.css 后，重新生成全部往期日报：
    python3 build.py news
"""
import hashlib
import html
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent
E = html.escape
HOT = ' class="hot"'
CSS_V = hashlib.md5((ROOT / "assets" / "site.css").read_bytes()).hexdigest()[:8]

COPY_JS = """
function feiCopy(t,done){
  function old(){var a=document.createElement('textarea');a.value=t;a.setAttribute('readonly','');a.style.cssText='position:fixed;top:0;left:0;opacity:0';document.body.appendChild(a);a.select();a.setSelectionRange(0,t.length);var ok=false;try{ok=document.execCommand('copy')}catch(e){}a.remove();done(ok)}
  if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(t).then(function(){done(true)},old)}else old();
}
function feiCopied(b){return function(ok){if(!b.dataset.label)b.dataset.label=b.textContent;b.textContent=ok?'已复制':'没复制上，请长按文字复制';clearTimeout(b._t);b._t=setTimeout(function(){b.textContent=b.dataset.label},1800)}}
"""

JS = COPY_JS + """
document.querySelectorAll('.copy-btn').forEach(function(b){
  b.addEventListener('click',function(){feiCopy(document.querySelector(b.dataset.copy).innerText,feiCopied(b))});
});
"""


SITE = "https://feichangai.vip"
ARCHIVE_DESC = "非常AI每日简报存档：往期简报按日期倒序排列，每期附原文来源与核验记录。"
AUTHOR = {"@type": "Person", "name": "张益达", "url": f"{SITE}/about.html"}
PUBLISHER = {"@type": "Organization", "name": "非常AI", "url": f"{SITE}/",
             "logo": {"@type": "ImageObject", "url": f"{SITE}/assets/og-cover.png"}}


def json_ld(title, desc, url, published=""):
    """给搜索引擎和 AI Agent 的结构化数据：日报/周回顾是 Article，其余按页面性质。"""
    if not published:
        m = re.search(r"/(?:news|weekly)/(\d{4}-\d{2}-\d{2})\.html$|/verification-(\d{4}-\d{2}-\d{2})\.html$", url)
        published = (m.group(1) or m.group(2)) if m else ""
    page = {"@context": "https://schema.org", "name": title, "headline": title,
            "description": desc, "url": url, "inLanguage": "zh-CN",
            "author": AUTHOR, "publisher": PUBLISHER,
            "image": f"{SITE}/assets/og-cover.png",
            "isPartOf": {"@type": "WebSite", "name": "非常AI", "url": f"{SITE}/"}}
    if url == f"{SITE}/" or "/news/" in url or "/weekly/" in url:
        page["@type"] = "Article"
        page["mainEntityOfPage"] = url
    elif url.endswith("/about.html"):
        page["@type"] = "AboutPage"
        page["mainEntity"] = AUTHOR
    elif url.endswith(("/archive.html", "/library.html", "/weekly.html")):
        page["@type"] = "CollectionPage"
    else:
        page["@type"] = "WebPage"
    if published:
        page["datePublished"] = published
    if url == f"{SITE}/":
        page = {"@context": "https://schema.org", "@graph": [
            {"@type": "WebSite", "name": "非常AI", "url": f"{SITE}/", "inLanguage": "zh-CN",
             "description": "每天几条值得关注的 AI 变化，中文讲清，标好来源与限制。",
             "author": AUTHOR, "publisher": PUBLISHER},
            {k: v for k, v in page.items() if k != "@context"}]}
    return json.dumps(page, ensure_ascii=False).replace("</", "<\\/")


def head(title, desc, url, base, published=""):
    if not published:
        m = re.search(r"/(?:news|weekly)/(\d{4}-\d{2}-\d{2})\.html$|/verification-(\d{4}-\d{2}-\d{2})\.html$", url)
        published = (m.group(1) or m.group(2)) if m else ""
    pub = f'<meta property="article:published_time" content="{published}">' if published else ""
    return f"""<!DOCTYPE html>
<html lang="zh-CN"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{E(title)}</title>
<meta name="description" content="{E(desc)}">
<meta name="author" content="张益达">
<link rel="canonical" href="{url}">
<meta property="og:type" content="article"><meta property="og:site_name" content="非常AI"><meta property="og:locale" content="zh_CN">
<meta property="og:title" content="{E(title)}"><meta property="og:description" content="{E(desc)}">
<meta property="og:url" content="{url}">{pub}
<meta property="og:image" content="https://feichangai.vip/assets/og-cover.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="{E(title)}">
<meta name="twitter:description" content="{E(desc)}"><meta name="twitter:image" content="https://feichangai.vip/assets/og-cover.png">
<link rel="alternate" type="text/plain" href="/llms.txt" title="非常AI llms.txt（给 AI Agent 的站点说明）">
<script type="application/ld+json">{json_ld(title, desc, url, published)}</script>
<link rel="icon" href="/favicon.ico"><link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
<link rel="stylesheet" href="{base}assets/site.css?v={CSS_V}"></head>
<body>
"""


NAV = [("home", "index.html", "首页"), ("library", "library.html", "资料库"),
       ("archive", "archive.html", "存档"), ("about", "about.html", "关于")]


def nav_links(base, current=""):
    return "".join(f'<a href="{base}{u}"{" aria-current=" + chr(34) + "page" + chr(34) if k == current else ""}>{t}</a>' for k, u, t in NAV)


def topbar(base, current, wide=False):
    return f"""<a class="skip" href="#main">跳到正文</a>
<header><div class="wrap nav{' wide' if wide else ''}">
  <a class="logo" href="{base}index.html">非常<i>AI</i></a>
  <nav aria-label="主导航">{nav_links(base, current)}</nav>
</div></header>
"""


def bottom(base, wide=False):
    return f"""<footer><div class="wrap nav{' wide' if wide else ''}">
  <p>内容由 AI 整理，附原文来源。</p>
  <nav aria-label="页脚导航">{nav_links(base)}</nav>
</div></footer>
"""


def ext(url, text, label=""):
    aria = f' aria-label="{E(label)}（新窗口打开）"' if label else ""
    return f'<a href="{E(url)}" target="_blank" rel="noopener"{aria}>{E(text)}</a>'


def src_line(x):
    return f'<p class="src">{E(x["chip"])} · {E(x["date"])} · {ext(x["url"], "原文", "原文：" + x["title"])}</p>'


def section(sid, label, inner, tag=""):
    return f'<section class="sec" id="{sid}"><h2 class="label">{E(label)}{tag}</h2>\n{inner}</section>\n'


def render(d, base, current):
    """base: 到站点根目录的相对前缀（首页为''，news页为'../'）。current: 'home' 或 'news'。"""
    from pages import status
    date = d["date"]
    _, m, dd = date.split("-")
    lead, flash = d["lead"], d["flash"]
    page_url = "https://feichangai.vip/" + ("" if current == "home" else f"news/{date}.html")

    number = f'第{d["issue"]}期'
    if current == "home":  # 首页每天都变，期号链到这一期的固定地址
        number = f'<a href="news/{date}.html">{number}</a>'
    # 页面大标题就是头条标题，整页只出现这一次；目录从快讯开始
    toc = "".join(f'<li><a href="#{f["id"]}">{E(f["title"])}</a></li>' for f in flash)
    facts = "".join(f'<div><dt>{E(k)}</dt><dd{HOT if hot else ""}>{E(v)}</dd></div>' for k, v, hot in lead["facts"])
    paras = "".join(f"<p>{E(p)}</p>" for p in lead["paras"])
    why = f'<h3 class="label">为什么重要</h3><p>{E(lead["why"])}</p>' if lead.get("why") else ""
    links = "<br>".join(ext(u, t) for t, u in lead["links"])

    out = [f"""<main id="main" class="wrap">
<section class="hero" id="{lead["id"]}">
  <p class="mast"><b>{number}</b><span>{int(m)}月{int(dd)}日 {d["weekday"]}</span></p>
  <h1>{E(d["title"])}</h1>
  <p class="hello">{E(d["hello"])}</p>
</section>
<nav class="sec toc" aria-label="本期目录"><h2 class="label">今天看什么</h2><ol>{toc}</ol></nav>
"""]
    out.append(section("lead", "头条", f"""<p class="tldr">{E(lead["tldr"])}</p>
{paras}
{why}
<dl class="facts">{facts}</dl>
<p class="src">{E(lead["chip"])} · {E(lead["date"])}<br>{links}</p>""", " " + status(lead.get("status"))))
    out.append(section("flash", "快讯", "".join(
        f'<article id="{f["id"]}"><h3><span class="em" aria-hidden="true">{f["emoji"]}</span>{E(f["title"])} {status(f.get("status"))}</h3>'
        f'<p>{E(f["text"])}</p>{src_line(f)}</article>\n' for f in flash)))
    if d.get("fun"):
        f = d["fun"]
        out.append(section(f.get("id", "fun"), "今日趣闻", f'<h3>{E(f["title"])}</h3><p>{E(f["text"])}</p>{src_line(f)}'))
    t = d["try"]
    out.append(section("try", "今天可以试试", f"""<h3>{E(t["title"])}</h3>
<p>{E(t["intro"])}</p>
<div class="prompt" id="prompt-text">{E(t["prompt"])}</div>
<button class="copy-btn" data-copy="#prompt-text">复制提示词</button>
<p class="src">{E(t["tip"])}</p>"""))
    if d.get("tools"):
        out.append(section("tools", "好用工具", "".join(
            f'<article><h3>{E(x["name"])}</h3><p>{E(x["desc"])}</p><p class="src">{E(x["tag"])} · {ext(x["url"], "官网", x["name"] + " 官网")}</p></article>\n'
            for x in d["tools"])))
    if d.get("repo"):
        r = d["repo"]
        how = f'<div class="prompt code" id="repo-how">{E(r["how"])}</div><button class="copy-btn" data-copy="#repo-how">复制安装命令</button>' if r.get("how") else ""
        out.append(section("repo", "GitHub 精选", f"""<h3>{E(r["name"])} <span class="st">{E(r.get("kind", ""))}</span></h3>
<p>{E(r["desc"])}</p>
<p><b>适合谁</b>　{E(r.get("who", ""))}</p>
<p><b>安装前</b>　{E(r.get("safety", "先看一眼代码和需要的权限。"))}</p>
{how}
<p class="src">{E(r.get("license", "许可见仓库"))} · 更新于 {E(r.get("updated", ""))} · {E(r.get("maintainer", ""))} · {ext(r["url"], "仓库", r["name"] + " 仓库")}</p>"""))
    p, b = d["paper"], d["board"]
    out.append(section("paper", "今日论文", f"""<h3>{E(p["title"])}</h3>
<p>{E(p["text"])}</p>
<p class="src">{ext(p["url"], p["name"])} · {E(p["date"])}</p>"""))
    if d.get("word"):
        w = d["word"]
        out.append(section("word", "AI小词典", f"""<h3>{E(w["term"])}</h3>
<p><b>{E(w["short"])}</b></p>
<p>{E(w["plain"])}</p>
<p>{E(w["example"])}</p>"""))
    rows = "".join(f'<tr><td class="rk">{i}</td><td>{E(r[0])}</td><td class="num">{E(r[1])}</td><td class="num">{E(r[2])}</td></tr>'
                   for i, r in enumerate(b["rows"], 1))
    out.append(section("board", b["title"], f"""<table><thead><tr><th><span class="vh">名次</span></th><th>模型</th><th class="num">得分</th><th class="num">每题成本</th></tr></thead><tbody>{rows}</tbody></table>
<p class="src">{E(b["note"])} {ext(b["url"], "完整榜单")}</p>"""))
    out.append(f"""<div class="end"><p>今天就到这儿，明天见 👋</p>
<p class="src"><a href="{base}verification-{date}.html">本期核验记录</a></p></div>
</main>
""")
    return (head(f'{d["title"]} · 非常AI第{d["issue"]}期', d["description"], page_url, base, published=date) + topbar(base, current)
            + "".join(out) + bottom(base) + f"<script>{JS}</script>\n</body></html>\n")


CATS = {  # 提示词分类：emoji、主色（只给小程序用，网站不显示）
    "工作": ("💼", "#6b4eff"), "生活": ("🏠", "#ff5a36"), "办事": ("📋", "#12a37a"), "学习": ("📚", "#2f80ed"),
    "写作": ("✍️", "#d9480f"), "成长": ("🌱", "#12a37a"), "编程": ("💻", "#1d1b26"), "其他": ("✨", "#6b4eff"),
}


def latest_date():  # tools/export_miniapp.py 在用
    return sorted(p.stem for p in (ROOT / "issues").glob("*.json") if not p.stem.startswith("weekly"))[-1]


def update_llms():
    """出刊后刷新 llms.txt「最近几期」（最新三期），其余内容不动。文件或标题不在就跳过，不挡出刊。"""
    f = ROOT / "llms.txt"
    if not f.exists():
        return
    head_part, sep, _ = f.read_text(encoding="utf-8").partition("## 最近几期\n")
    if not sep:
        return
    files = [p for p in sorted((ROOT / "issues").glob("*.json")) if not p.stem.startswith("weekly")][-3:]
    lines = []
    for p in reversed(files):
        d = json.loads(p.read_text(encoding="utf-8"))
        lines.append(f'- [第{d["issue"]}期（{d["date"]}）{d["title"]}]({SITE}/news/{d["date"]}.html)')
    f.write_text(head_part + sep + "\n" + "\n".join(lines) + "\n", encoding="utf-8")


def tidy_archive(s):
    """存档条目只留日期、期号、标题和快讯。每天照旧格式插入新条目也没关系，这里会收拾干净；重复运行结果不变。"""
    s = re.sub(r"(已发布\d+期)（含第0期样刊），按日期倒序排列。", r"\1", s)

    def one(m):
        e = m.group(0)
        chip = re.search(r'<span class="chip">(.*?)</span>', e)
        if not chip:
            return e
        e = e.replace(chip.group(0), "")
        e = re.sub(r'(<div class="date">[\d-]+)[^<]*', lambda x: f"{x.group(1)} · {chip.group(1)}", e)
        e = re.sub(r'(<a href="[^"]*">)(?:第\s?\d+\s?期|每周回顾)：', r"\1", e)
        title = re.search(r'<a href="[^"]*">(.*?)</a>', e).group(1)
        e = e.replace(f"<p>{title}；", "<p>")
        return re.sub(r"。另有[^<]*(?=</p>)", "。", e)
    return re.sub(r'<div class="entry">.*?</p>\s*</div>', one, s, flags=re.S)


def wrap(name):
    """给存档／关于／核验页套统一外壳，只保留 <main> 内的内容。"""
    f = ROOT / name
    s = f.read_text(encoding="utf-8")
    title = re.search(r"<title>(.*?)</title>", s, re.S).group(1).strip()
    m = re.search(r'<meta name="description" content="(.*?)"', s)
    desc = html.unescape(m.group(1)) if m else "非常AI · 每天几条值得关注的 AI 变化，中文讲清，标好来源与限制。"
    inner = re.search(r"<main[^>]*>(.*)</main>", s, re.S).group(1)
    inner = re.sub(r'^\s*<a href="index.html">返回首页</a>', "", inner)
    inner = inner.replace("<pre>", '<pre class="log">')
    if "<h1" not in inner:  # 核验记录页正文是纯文本日志，补一个视觉隐藏的 h1 给读屏和 Agent
        inner = f'<h1 class="vh">{E(html.unescape(title))}</h1>\n' + inner
    if name == "archive.html":
        desc = ARCHIVE_DESC  # 存档描述以这里为准，旧页里写死的期号文案不再沿用
        inner = tidy_archive(inner)
    current = {"archive.html": "archive", "about.html": "about"}.get(name, "")
    out = (head(html.unescape(title), desc, f"https://feichangai.vip/{name}", "")
           + topbar("", current)
           + f'<main id="main" class="wrap page">{inner}</main>\n' + bottom("") + "</body></html>\n")
    f.write_text(out, encoding="utf-8")


def main():
    if sys.argv[1] in ("pages", "prompts"):
        import pages
        print("built pages", pages.build_all())
        return
    if sys.argv[1] == "news":
        files = [f for f in sorted((ROOT / "issues").glob("*.json")) if not f.stem.startswith("weekly")]
        for f in files:
            d = json.loads(f.read_text(encoding="utf-8"))
            (ROOT / "news" / f'{d["date"]}.html').write_text(render(d, "../", "news"), encoding="utf-8")
        (ROOT / "index.html").write_text(render(d, "", "home"), encoding="utf-8")
        update_llms()
        print("built news", len(files))
        return
    if sys.argv[1] == "wrap":
        for n in sys.argv[2:]:
            wrap(n)
            print("wrapped", n)
        return
    src = Path(sys.argv[1])
    out = Path(sys.argv[2]) if len(sys.argv) > 2 else ROOT
    d = json.loads(src.read_text(encoding="utf-8"))
    (out / "news").mkdir(parents=True, exist_ok=True)
    (out / "news" / f'{d["date"]}.html').write_text(render(d, "../", "news"), encoding="utf-8")
    (out / "index.html").write_text(render(d, "", "home"), encoding="utf-8")
    import pages
    counts = pages.build_all()
    update_llms()
    print("built", d["date"], "+ pages", counts, "->", out)


if __name__ == "__main__":
    main()
