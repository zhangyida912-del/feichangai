"""非常AI 资料库页面：资料库总入口、提示词库、工具箱、AI小词典、新闻搜索、模型价格、新手入门、每周回顾。

全部从 issues/*.json 和 data/*.json 自动生成，由 build.py 调用。
"""
import json
import re

import build as B

E = B.E

# ---------- 共用 ----------

STATUS = {  # 状态标签：含义
    "已上线": "现在就能用（可能限地区或付费）",
    "测试中": "公开测试或 beta，功能可能会变",
    "部分开放": "只对部分用户、套餐或渠道开放",
    "需排队": "要申请或排队等名额",
    "仅预告": "公司宣布了，但还没开放",
    "可下载": "开源或开放权重，模型可以下载",
    "研究": "论文或实验结果，不是产品",
    "观点": "公司或人物的说法、提议",
}


def status(s):
    return f'<span class="st">{E(s)}</span>' if s in STATUS else ""


TAG_RULES = [  # 话题：关键词（不分大小写）
    ("OpenAI", ["openai", "chatgpt", "gpt-", "codex", "sora"]),
    ("Google", ["google", "gemini", "deepmind", "workspace"]),
    ("Anthropic", ["anthropic", "claude"]),
    ("Meta", ["meta ", "meta的", "llama", "muse "]),
    ("微软", ["微软", "microsoft", "copilot"]),
    ("英伟达", ["英伟达", "nvidia"]),
    ("阿里", ["阿里", "qwen", "通义"]),
    ("智谱", ["智谱", "glm"]),
    ("DeepSeek", ["deepseek"]),
    ("字节", ["字节", "豆包", "seedream", "doubao"]),
    ("百度", ["百度", "ernie", "文心"]),
    ("腾讯", ["腾讯", "混元", "hy4"]),
    ("月之暗面", ["月之暗面", "kimi"]),
    ("MiniMax", ["minimax"]),
    ("商汤", ["商汤", "sensenova"]),
    ("开源", ["开源", "开放权重", "权重", "apache", "mit 许可"]),
    ("编程", ["编程", "写代码", "代码", "coding", "devin"]),
    ("智能体", ["智能体", "agent", "mcp"]),
    ("图片视频", ["生图", "画图", "图片", "视频", "image"]),
    ("价格", ["降价", "涨价", "每百万 token", "价格"]),
    ("安全隐私", ["网络安全", "漏洞", "隐私", "数据留存", "滥用", "个人信息"]),
    ("研究", ["论文", "研究", "实验", "定理", "证明"]),
]
DOMESTIC = {"阿里", "智谱", "DeepSeek", "字节", "百度", "腾讯", "月之暗面", "MiniMax", "商汤"}


def tags_for(item):
    text = " ".join([item.get("title", ""), item.get("text", ""), item.get("tldr", ""),
                     " ".join(item.get("paras", []))]).lower()
    tags = [t for t, kws in TAG_RULES if any(k in text for k in kws)]
    for t in item.get("tags", []):
        if t not in tags:
            tags.append(t)
    if any(t in DOMESTIC for t in tags) and "国内厂商" not in tags:
        tags.append("国内厂商")
    return tags


def issues():
    out = []
    for f in sorted((B.ROOT / "issues").glob("*.json"), reverse=True):
        if f.stem.startswith("weekly"):
            continue
        out.append(json.loads(f.read_text(encoding="utf-8")))
    return out


def weeklies():
    out = []
    for f in sorted((B.ROOT / "issues").glob("weekly-*.json"), reverse=True):
        out.append(json.loads(f.read_text(encoding="utf-8")))
    return out


LIB_JS = """
(function(){
  var cards=[].slice.call(document.querySelectorAll('[data-cat]')).filter(function(c){return !c.classList.contains('chip-btn')});
  var chips=[].slice.call(document.querySelectorAll('.chip-btn'));
  var q=document.getElementById('q'),cat='全部',empty=document.querySelector('.empty');
  function txt(c){return c._s||(c._s=c.textContent.toLowerCase())}
  function apply(){var k=(q?q.value:'').trim().toLowerCase(),n=0;
    cards.forEach(function(c){var cs=(c.dataset.cat||'').split('|');var ok=(cat==='全部'||cs.indexOf(cat)>-1)&&(!k||txt(c).indexOf(k)>-1);c.hidden=!ok;if(ok)n++;});
    if(empty)empty.hidden=n>0;}
  function choose(b){chips.forEach(function(x){x.setAttribute('aria-pressed',x===b)});b.hidden=false;cat=b.dataset.cat;apply()}
  chips.forEach(function(b){b.addEventListener('click',function(){choose(b)})});
  if(q)q.addEventListener('input',apply);
  function fromHash(){var h='';try{h=decodeURIComponent((location.hash||'').slice(1))}catch(e){}var b=chips.filter(function(x){return x.dataset.cat===h})[0];if(b){choose(b);window.scrollTo(0,0)}}
  fromHash();window.addEventListener('hashchange',fromHash);
  document.querySelectorAll('.mini-copy[data-src]').forEach(function(b){b.addEventListener('click',function(){
    var src=document.getElementById(b.dataset.src),done=feiCopied(b);
    feiCopy(src.textContent,function(ok){if(!ok){src.hidden=false;var d=src.closest('details');if(d)d.open=true}done(ok)})});});
})();
"""


def chips_html(cats, labels=None, rare=()):
    """rare：不常用的分类，按钮先藏起来，从新闻里的话题链接点过来时才出现。"""
    labels = labels or {}
    return ('<button class="chip-btn" aria-pressed="true" data-cat="全部">全部</button>' + "".join(
        f'<button class="chip-btn" aria-pressed="false" data-cat="{E(c)}"{" hidden" if c in rare else ""}>{E(labels.get(c, c))}</button>' for c in cats))


def lib_page(slug, title, lede, body, desc, search_ph=None, chips="", note="", wide=False, scripts=""):
    search = (f'<input class="search" id="q" type="search" placeholder="{E(search_ph)}" aria-label="搜索">') if search_ph else ""
    chips = f'<div class="chips" role="group" aria-label="按分类筛选">{chips}</div>' if chips else ""
    main = f"""<main id="main" class="wrap{' wide' if wide else ''}">
<div class="lib-head"><h1>{E(title)}</h1><p>{lede}</p></div>
{search}{chips}
{body}
<p class="empty" hidden>没有找到，换个词试试。</p>
{f'<p class="src lib-note">{note}</p>' if note else ''}
</main>
"""
    html_out = (B.head(f"{title} · 非常AI", desc, f"https://feichangai.vip/{slug}.html", "")
                + B.topbar("", "library", wide) + main + B.bottom("", wide)
                + f"<script>{B.COPY_JS}{LIB_JS}</script>{scripts}\n</body></html>\n")
    (B.ROOT / f"{slug}.html").write_text(html_out, encoding="utf-8")


def pcard(cat, title, body, foot, action=""):
    """资料库里的一条：标题、正文、一行出处和一个动作。"""
    return (f'<article class="pcard" data-cat="{E(cat)}"><h2>{title}</h2>\n{body}\n'
            f'<p class="foot"><span>{foot}</span>{action}</p></article>\n')


def issue_link(d, anchor):
    return f'<a href="news/{d["date"]}.html#{anchor}">第{d["issue"]}期</a>' if d else ""


def dot(*xs):
    return " · ".join(x for x in xs if x)


# ---------- 提示词库 ----------

def build_prompts(all_issues):
    rows = [(d, d["try"]) for d in all_issues if d.get("try", {}).get("prompt")]
    rows += [(None, t) for t in json.loads((B.ROOT / "data" / "prompts_extra.json").read_text(encoding="utf-8"))]
    used, cards = [], ""
    for i, (d, t) in enumerate(rows):
        cat = t.get("cat") if t.get("cat") in B.CATS else "其他"
        if cat not in used:
            used.append(cat)
        tip = f'<p class="src">{E(t["tip"])}</p>' if not d and t.get("tip") else ""
        cards += pcard(cat, E(t["title"]),
                       f'<p>{E(t.get("intro", ""))}</p>{tip}<details><summary>看提示词</summary><pre id="p{i}">{E(t["prompt"])}</pre></details>',
                       dot(cat, issue_link(d, "try")), f'<button class="mini-copy" data-src="p{i}">复制</button>')
    lib_page("prompts", "提示词库", f"{len(rows)} 条，复制后贴给你常用的 AI 就能用。",
             f'<div class="grid">{cards}</div>',
             "非常AI提示词库：每天一个拿来就能用的AI提示词，适用于豆包、DeepSeek、Kimi、ChatGPT等，一键复制。",
             "搜一搜：合同、做饭、复盘……", chips_html(used),
             "方括号里的内容换成你自己的情况。涉及健康、法律、钱的问题，AI 的回答只能参考，不能代替专业人士。")
    return len(rows)


# ---------- 工具箱 ----------

TOOL_CATS = ("编程", "智能体", "图片", "视频", "写作", "办公", "学习", "隐私安全", "其他")


def build_tools(all_issues):
    rows = [(d, t) for d in all_issues for t in d.get("tools", [])]
    used, cards = [], ""
    for d, t in rows:
        cat = t.get("cat") if t.get("cat") in TOOL_CATS else "其他"
        if cat not in used:
            used.append(cat)
        cards += pcard(cat, E(t["name"]), f'<p>{E(t["desc"])}</p><p class="src">{E(t["tag"])}</p>',
                       dot(cat, issue_link(d, "tools")), B.ext(t["url"], "官网", t["name"] + " 官网"))
    lib_page("tools", "AI 工具箱", f"{len(rows)} 个工具，写清能干什么、收不收费、支持什么系统。",
             f'<div class="grid">{cards}</div>',
             "非常AI工具箱：每天推荐的新AI工具汇总，标清免费还是付费、支持的系统、国内能否使用。",
             "搜一搜：写代码、视频、Mac……", chips_html(used),
             "信息以推荐当天的官网为准，之后可能变化。本站推荐不收费。")
    return len(rows)


# ---------- 开源精选 ----------

def build_repos(all_issues):
    rows = [(d, d["repo"]) for d in all_issues if d.get("repo")]
    seen = {r["url"] for _, r in rows}
    rows += [(None, r) for r in json.loads((B.ROOT / "data" / "repos_extra.json").read_text(encoding="utf-8")) if r["url"] not in seen]
    kinds, cards = [], ""
    for d, r in rows:
        k = r.get("kind") or "项目"
        if k not in kinds:
            kinds.append(k)
        how = f'<pre class="code">{E(r["how"])}</pre>' if r.get("how") else ""
        cards += pcard(k, E(r["name"]),
                       f'<p>{E(r["desc"])}</p><p><b>适合谁</b>　{E(r.get("who", ""))}</p><p><b>安装前</b>　{E(r.get("safety", ""))}</p>{how}'
                       f'<p class="src">{E(dot(r.get("license", ""), "更新于 " + r.get("updated", ""), r.get("maintainer", "")))}</p>',
                       dot(E(k), issue_link(d, "repo") or f'核对于 {E(r.get("added", ""))}'), B.ext(r["url"], "GitHub", r["name"] + " 仓库"))
    lib_page("repos", "GitHub 开源精选", f"{len(rows)} 个 Skill、MCP 服务器和 AI 开源项目，写清许可、维护情况和安全提醒。",
             f'<div class="grid">{cards}</div>',
             "非常AI GitHub开源精选：每天推荐一个靠谱的AI Skill、MCP服务器或开源项目，标清许可证、更新时间和安全提醒。",
             "搜一搜：Skill、MCP、Claude……", chips_html(kinds),
             "Skill 和 MCP 服务器可能会在你的电脑上运行代码、读写文件。安装前先看代码、限制权限；本站推荐不收费。")
    return len(rows)


# ---------- AI 小词典 ----------

def build_glossary(all_issues):
    rows = [(d, d["word"]) for d in all_issues if d.get("word")]
    have = {w["term"] for _, w in rows}
    rows += [(None, w) for w in json.loads((B.ROOT / "data" / "glossary_extra.json").read_text(encoding="utf-8")) if w["term"] not in have]
    cards = "".join(pcard("词", E(w["term"]), f'<p><b>{E(w["short"])}</b></p><p>{E(w["plain"])}</p><p class="src">{E(w["example"])}</p>',
                          issue_link(d, "word")) for d, w in rows)
    cards = cards.replace('<p class="foot"><span></span></p>', "")
    lib_page("glossary", "AI 小词典", f"{len(rows)} 个新闻里常见的 AI 词，用大白话讲清楚。",
             f'<div class="grid">{cards}</div>',
             "非常AI小词典：用大白话解释 token、智能体、开放权重等常见AI术语，每天新增一个。",
             "搜一搜：token、智能体……")
    return len(rows)


# ---------- 新闻话题与搜索 ----------

def build_topics(all_issues):
    rows, tag_count = [], {}
    for d in all_issues:
        items = [d["lead"]] + d["flash"]
        for x in items:
            tags = tags_for(x)
            for t in tags:
                tag_count[t] = tag_count.get(t, 0) + 1
            summary = x.get("tldr") or x.get("text", "")
            rows.append((d, x, tags, summary))
    for x in json.loads((B.ROOT / "data" / "legacy_news.json").read_text(encoding="utf-8")):
        tags = tags_for(x)
        for t in tags:
            tag_count[t] = tag_count.get(t, 0) + 1
        d = {"date": x["date"], "issue": x["issue"]}
        rows.append((d, x, tags, x["text"]))
    order = sorted(tag_count, key=lambda t: (-tag_count[t], t))
    cards = ""
    for d, x, tags, summary in rows:
        tag_html = " ".join(f'<a href="#{E(t)}">{E(t)}</a>' for t in tags)
        url = x.get("url") or (x.get("links") or [["", ""]])[0][1]
        meta = dot(f'{d["date"]}', "头条" if x["id"] == "item-01" else "", E(x.get("status") or ""))
        cards += f"""<article class="row" data-cat="{E('|'.join(tags))}"><p class="src">{meta}</p>
<h2><a href="news/{d["date"]}.html#{x["id"]}">{E(x["title"])}</a></h2>
<p>{E(summary[:90])}{'…' if len(summary) > 90 else ''}</p>
<p class="src tags">{tag_html}{' ' + B.ext(url, "原文", "原文：" + x["title"]) if url else ''}</p></article>
"""
    lib_page("topics", "新闻搜索", f"往期 {len(rows)} 条新闻，按公司或话题筛选，或者直接搜关键词。",
             f'<div class="rows">{cards}</div>',
             "非常AI往期新闻搜索：按 OpenAI、Google、Anthropic、国内厂商、开源等话题筛选。",
             "搜一搜：Claude、开源、降价……", chips_html(order, rare=[t for t in order if tag_count[t] < 10]),
             '标签的含义见 <a href="start.html#status">新手入门</a>。')
    return len(rows)


# ---------- 模型价格 ----------

def build_prices():
    data = json.loads((B.ROOT / "data" / "prices.json").read_text(encoding="utf-8"))
    vendors = []
    trs = ""

    def fmt(v, cur):
        if v is None:
            return "—"
        sym = "$" if cur == "USD" else "¥"
        s = f"{v:.3f}".rstrip("0").rstrip(".") if v < 1 else f"{v:.2f}".rstrip("0").rstrip(".")
        return sym + s

    for r in data["rows"]:
        if r["vendor"] not in vendors:
            vendors.append(r["vendor"])
        trs += f"""<tr data-cat="{E(r["vendor"])}"><td><b>{E(r["model"])}</b><span class="sub">{E(r["vendor"])}{(' · ' + E(r["id"])) if r["id"] else ''}</span></td>
<td class="num" data-l="输入">{fmt(r["input"], r["cur"])}</td><td class="num" data-l="输出">{fmt(r["output"], r["cur"])}</td><td class="num" data-l="缓存">{fmt(r["cached"], r["cur"])}</td>
<td class="pnote">{E(r["note"])} {B.ext(r["src"], "来源", r["model"] + " 价格来源")}</td></tr>
"""
    body = f"""<table class="ptable"><thead><tr><th>模型</th><th class="num">输入</th><th class="num">输出</th><th class="num">缓存输入</th><th>说明</th></tr></thead>
<tbody>{trs}</tbody></table>"""
    lib_page("prices", "大模型 API 价格表",
             f"单位是每百万 token：「输入」是喂给模型的，「输出」是模型写的，「缓存输入」是重复内容。核对于 {data['checked']}。", body,
             "主流大模型API价格对比表：GPT-6.2、Claude、Gemini 4、DeepSeek、Qwen 每百万token输入输出价格，附官方来源。",
             None, chips_html(vendors),
             E(data["note"]) + " $ 为美元，¥ 为人民币。不知道 token 是什么？看 <a href=\"glossary.html\">AI 小词典</a>。")


# ---------- 新手入门 ----------

def build_start():
    body = """<div class="prose">
<h2>1. AI 现在能帮你做什么</h2>
<p>最常用的是「聊天 AI」：你打字问，它打字答。能帮你写东西（文案、邮件、总结）、解释看不懂的内容（合同、通知、说明书）、出主意（做饭、旅行、学习计划）、写代码，很多还能看图、听语音、画画。</p>
<h2>2. 先从哪个开始</h2>
<p>手机应用商店里搜「AI 助手」就能找到很多，国内常见的有豆包、DeepSeek、Kimi 等，下载一个注册就能聊。先挑一个用熟，比到处换更有用。我们每天的新闻里，会写清新功能在国内能不能直接用。</p>
<h2>3. 怎么跟 AI 说话，回答才好</h2>
<p>把它当成一个聪明但不了解你的新同事，说清楚四件事：</p>
<ul><li><b>你是谁、什么情况</b>：比如「我家三口人，孩子 8 岁」。</li>
<li><b>要它做什么</b>：比如「帮我排 5 天晚饭」。</li>
<li><b>要什么样的结果</b>：比如「列成表格，附买菜清单」。</li>
<li><b>有什么限制</b>：比如「每顿不超过 30 分钟，不吃辣」。</li></ul>
<p>不满意就接着说「再短一点」「换个说法」，它会改。懒得自己想？去 <a href="prompts.html">提示词库</a> 挑一个现成的，复制就能用。</p>
<h2>4. 用 AI 要注意的三件事</h2>
<ul><li><b>它会一本正经地说错</b>（这叫「幻觉」）。重要的数字、日期、政策，要自己再查一下。</li>
<li><b>别把隐私贴进去</b>：身份证号、银行卡号、密码、病历原件，能不贴就不贴。</li>
<li><b>健康、法律、钱的事</b>，AI 的回答只能参考，不能代替医生、律师和专业人士。</li></ul>
<h2>5. 怎么看「非常AI」</h2>
<p>我们每天早上出一期 <a href="index.html">AI 日报</a>：一条头条讲透，再加几条快讯，还有提示词、好用工具、论文、小词典和模型榜单，大约 7 分钟看完。每条新闻都核对过官方原文，旁边的小标签告诉你它现在到哪一步了：</p>
<dl id="status">STATUS_LEGEND</dl>
<p>看到不懂的词，查 <a href="glossary.html">AI 小词典</a>；想找以前的新闻，用 <a href="topics.html">新闻搜索</a>。</p>
</div>"""
    legend = "".join(f"<div><dt>{E(k)}</dt><dd>{E(v)}</dd></div>" for k, v in STATUS.items())
    body = body.replace("STATUS_LEGEND", legend)
    lib_page("start", "AI 新手入门", "3 分钟看完，知道从哪开始、怎么问、要注意什么。", body, "AI新手入门：AI能做什么、先用哪个、怎么写提示词、要注意什么，以及怎么看非常AI日报。")


# ---------- 每周回顾 ----------

def build_weekly_pages():
    ws = weeklies()
    (B.ROOT / "weekly").mkdir(exist_ok=True)
    for w in ws:
        tops = "".join(f"""<article><h3><a href="../news/{E(t["date"])}.html#{E(t.get("anchor", "item-01"))}">{E(t["title"])}</a> {status(t.get("status"))}</h3>
<p>{E(t["text"])}</p><p class="src">{E(t["date"])}</p></article>""" for t in w["top"])
        extra = "".join(B.section(key, label, f"<p>{E(w[key])}</p>") for key, label in
                        (("prompt_pick", "本周提示词"), ("tool_pick", "本周工具"), ("trend", "本周趋势")) if w.get(key))
        body = f"""<main id="main" class="wrap">
<section class="hero"><p class="mast"><b><a href="../weekly.html">每周回顾</a></b><span>{E(w["week_label"])}</span></p><h1>{E(w["title"])}</h1><p class="hello">{E(w["intro"])}</p></section>
{B.section("top", f'最重要的 {len(w["top"])} 件事', tops)}{extra}</main>
"""
        html_out = (B.head(f'{w["title"]} · 非常AI每周回顾', w["intro"][:80], f'https://feichangai.vip/weekly/{w["date"]}.html', "../")
                    + B.topbar("../", "library") + body + B.bottom("../") + "</body></html>\n")
        (B.ROOT / "weekly" / f'{w["date"]}.html').write_text(html_out, encoding="utf-8")
    cards = "".join(f"""<article class="row"><p class="src">{E(w["week_label"])}</p>
<h2><a href="weekly/{E(w["date"])}.html">{E(w["title"])}</a></h2><p>{E(w["intro"])}</p></article>""" for w in ws)
    lib_page("weekly", "每周回顾", "每周日，把这一周最重要的几件事串起来讲清楚。",
             f'<div class="rows">{cards}</div>', "非常AI每周回顾：每周日梳理一周最重要的AI新闻。")
    return len(ws)


# ---------- 资料库总入口 ----------

def build_library(counts):
    entries = [
        ("looks", "风格库", "视频和设计风格的样张，可以混搭"), ("styles", "动效名词库", "运镜、光线、转场的专业名字"),
        ("prompts", "提示词库", "拿来就能用，一键复制"), ("tools", "AI 工具箱", "收费和系统写清楚"),
        ("repos", "GitHub 开源精选", "靠谱的 Skill、MCP 和开源项目"), ("topics", "新闻搜索", "按公司、话题找往期新闻"),
        ("glossary", "AI 小词典", "看不懂的词，大白话讲清"), ("prices", "大模型价格表", "主流模型 API 价格，附官方来源"),
        ("weekly", "每周回顾", "每周日梳理一周大事"), ("start", "AI 新手入门", "第一次用 AI，从这里看起"),
    ]
    rows = "".join(f'<li><a href="{k}.html"><b>{E(t)}</b><span>{E(d)}</span><i>{counts.get(k, "")}</i></a></li>' for k, t, d in entries)
    main = f"""<main id="main" class="wrap">
<div class="lib-head"><h1>资料库</h1><p>日报看完就过去了，值得留下的都在这里。</p></div>
<ul class="hubs">{rows}</ul>
</main>
"""
    html_out = (B.head("资料库 · 非常AI", "非常AI资料库：提示词库、AI工具箱、风格库、动效名词库、新闻搜索、AI小词典、模型价格表、每周回顾、新手入门。",
                       "https://feichangai.vip/library.html", "")
                + B.topbar("", "library") + main + B.bottom("") + "</body></html>\n")
    (B.ROOT / "library.html").write_text(html_out, encoding="utf-8")


def build_all():
    all_issues = issues()
    counts = {
        "prompts": build_prompts(all_issues),
        "tools": build_tools(all_issues),
        "repos": build_repos(all_issues),
        "glossary": build_glossary(all_issues),
        "topics": build_topics(all_issues),
        "weekly": build_weekly_pages(),
        "prices": len(json.loads((B.ROOT / "data" / "prices.json").read_text(encoding="utf-8"))["rows"]),
        "styles": build_styles(),
        "looks": build_looks(),
    }
    build_prices()
    build_start()
    build_library(counts)
    return counts


# ---------- 动效名词库 ----------

MP_GROUPS = [  # 分类按钮：显示名, 包含的 motion-prompt 包
    ("图片画风", ["artstyle"]), ("摄影与光线", ["photo"]), ("动态图形", ["motion", "motion2"]),
    ("镜头与转场", ["camera", "camera2"]), ("图解图表", ["diagram"]), ("界面组件", ["ui"]),
    ("网页特效", ["lp", "lp2", "lp3"]),
]

PLAY_JS = """
// 样张默认静止。鼠标停在卡片上或键盘走到卡片里时播放，移开就停；点一下样张播放一遍。
function feiPlay(tiles){
  var on=[],raf=0,last=0;
  function step(now){var dt=last?Math.min((now-last)/1000,.1):0;last=now;
    on.slice().forEach(function(t){t.p+=dt;if(t.once&&t.p>=t.cyc)stop(t);else t.draw((t.rest+t.p)%t.cyc)});
    raf=on.length?requestAnimationFrame(step):0}
  function play(t,once){t.once=once;if(on.indexOf(t)<0){t.p=0;on.push(t)}if(!raf){last=0;raf=requestAnimationFrame(step)}}
  function stop(t){var i=on.indexOf(t);if(i>=0)on.splice(i,1);t.draw(t.rest)}
  var calm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  tiles.forEach(function(t){var box=t.c.closest('article')||t.c;
    if(!calm){
      box.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse')play(t,false)});
      box.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse')stop(t)});
      box.addEventListener('focusin',function(e){if(e.target.matches(':focus-visible'))play(t,false)});
      box.addEventListener('focusout',function(){stop(t)});}
    t.c.addEventListener('click',function(){if(on.indexOf(t)<0)play(t,true)});});
}
"""

STYLES_JS = """
(function(){
  var tiles=[].slice.call(document.querySelectorAll('canvas[data-pack]')).map(function(c){
    var t={c:c,k:c.getContext('2d'),pack:c.dataset.pack,i:+c.dataset.no-1,cyc:+c.dataset.cyc,rest:c.dataset.cyc*.4};
    t.draw=function(u){var r=window.MotionPrompt&&MotionPrompt.packs[t.pack],cell=r&&r.cells[t.i];if(!cell)return;var k=t.k,w=c.width,h=c.height;
      k.setTransform(1,0,0,1,0,0);k.globalAlpha=1;k.filter='none';k.globalCompositeOperation='source-over';k.clearRect(0,0,w,h);
      k.save();try{cell(k,w,h,u)}catch(e){}k.restore()};
    c._t=t;return t});
  var loaded={};
  function rest(p){tiles.forEach(function(t){if(t.pack===p)t.draw(t.rest)})}
  function load(p){if(loaded[p])return;loaded[p]=1;var s=document.createElement('script');s.src='assets/mp/packs/'+p+'/pack.js';
    s.onload=function(){rest(p);var r=MotionPrompt.packs[p];if(r&&r.ready&&r.ready.then)r.ready.then(function(){rest(p)})};
    document.head.appendChild(s)}
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){load(e.target._t.pack);io.unobserve(e.target)}})},{rootMargin:'200px 0px'});
  tiles.forEach(function(t){io.observe(t.c)});
  feiPlay(tiles);
})();
"""


def build_styles():
    mp = json.loads((B.ROOT / "data" / "motion_prompt.json").read_text(encoding="utf-8"))
    group_of = {p: g for g, ps in MP_GROUPS for p in ps}
    for pk in mp["packs"]:  # 原项目以后新增的包：用它自己的中文包名当分类
        group_of.setdefault(pk["pack"], pk["title"])
    order = [g for g, _ in MP_GROUPS]
    order += [g for g in dict.fromkeys(group_of[pk["pack"]] for pk in mp["packs"]) if g not in order]
    els = sorted(mp["elements"], key=lambda e: (order.index(group_of[e["pack"]]), e["id"]))
    cards = ""
    for e in els:
        ask = f"用 motion-prompt #{e['id']}（{e['name']} / {e['en']}）：{e['ask']}"
        cards += f"""<article class="lk-card" data-cat="{group_of[e['pack']]}">
<canvas width="{e['w']}" height="{e['h']}" data-pack="{e['pack']}" data-no="{int(e['no'])}" data-cyc="{e['cyc']}" role="img" aria-label="{E(e['name'])} 样例"></canvas>
<h2>{E(e['name'])} <small>{E(e['en'])}</small></h2>
<p>{E(e['mean'])}</p>
<pre id="mp{e['id']}" hidden>{E(ask)}</pre>
<button class="mini-copy" data-src="mp{e['id']}">复制提示词</button></article>
"""
    more = [("motion-prompt 原版画廊", "https://showheyohtaki.github.io/motion-prompt/", "日本设计师大滝昇平做的动效名词库，本页的样例都来自它（MIT 开源）。"),
            ("VFX Atlas 视觉效果图鉴", "https://atlas.letz.ai/", "504 种视觉效果，按年代（1820s–2020s）和电脑/AI 效果分类。英文。"),
            ("dashi-animationstyle", "https://github.com/chuspeeism/dashi-animationstyle", "《大师的AI小灶》开源的动画风格 skill，8 种风格，自带转场和背景动效检查（MIT）。")]
    more_html = '<section class="sec"><h2 class="label">还想找更多</h2>' + "".join(
        f"<p>{B.ext(u, t)}　{E(d)}</p>" for t, u, d in more) + "</section>"
    n = len(els)
    lib_page("styles", "动效名词库", f"{n} 种画风、光线、运镜和动效，碰一下样例它会动。",
             f'<div class="lk-list dense">{cards}</div>{more_html}',
             "非常AI动效名词库：图片画风、摄影光线、动态图形、镜头转场、图解图表、界面组件、网页特效，每种都有动态样例和中文提示词。",
             "搜一搜：水彩、打字机、推镜头、玻璃……", chips_html(order),
             '样例和名词来自 <a href="https://github.com/showheyohtaki/motion-prompt" target="_blank" rel="noopener">motion-prompt</a>（MIT License © 2026 Shohei Ohtaki），中文名和示例提示词用的是项目自带的简体中文版。',
             wide=True, scripts=f'<script src="assets/mp/runtime.js"></script><script>{PLAY_JS}{STYLES_JS}</script>')
    return n


# ---------- 风格库 ----------

LOOKS_JS = """
function feiLook(c,slug){var t={c:c,k:c.getContext('2d'),cyc:LOOKS_SIZE[2],rest:3.2,s:c.width/LOOKS_SIZE[0]};
  t.draw=function(u){var k=t.k,f=LOOKS[slug];if(!f)return;k.setTransform(t.s,0,0,t.s,0,0);k.globalAlpha=1;k.globalCompositeOperation='source-over';k.shadowBlur=0;try{f(k,u)}catch(e){}};
  return t}
(function(){
  var tiles=[].slice.call(document.querySelectorAll('canvas[data-look]')).map(function(c){return c._t=feiLook(c,c.dataset.look)});
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var t=e.target._t;t.draw(t.rest);io.unobserve(e.target)}})},{rootMargin:'200px 0px'});
  tiles.forEach(function(t){io.observe(t.c)});
  feiPlay(tiles);
})();
"""


def build_looks():
    looks = json.loads((B.ROOT / "data" / "looks.json").read_text(encoding="utf-8"))
    cats = list(dict.fromkeys(l["cat"] for l in looks))
    cards = ""
    for i, l in enumerate(looks):
        pal = "".join(f'<span style="background:{E(c)}" title="{E(n)} {E(c)}"></span>' for n, c in l["pal"])
        pal_txt = " · ".join(f"{n} {c}" for n, c in l["pal"])
        cfg = f"风格：{l['name']}（{l['slug']}）\n配色：{pal_txt}\n{l['cfg']}\n画幅：16:9 横屏或 9:16 竖屏都行，竖屏时把主体往中间收，底部和右侧留出平台按钮的位置"
        cards += f"""<article class="lk-card" id="{l['slug']}" data-cat="{E(l['cat'])}">
<canvas width="960" height="540" data-look="{l['slug']}" role="img" aria-label="{E(l['name'])} 样张"></canvas>
<div class="lk-pal" aria-hidden="true">{pal}</div>
<h2>{E(l['name'])}</h2>
<p>{E(l['desc'])}</p>
<p class="src">适合{E(l['fit'])}<br>{E(l['src'])}</p>
<pre id="lk{i}" hidden>{E(cfg)}</pre>
<button class="mini-copy" data-src="lk{i}">复制风格配置</button></article>
"""
    mix_html, mix_js = mix_section(looks)
    lib_page("looks", "风格库", f'{len(looks)} 种风格，碰一下样张它会动。复制配置贴给 AI 就能用，也可以<a href="#mix">自己混搭</a>。',
             f'<div class="lk-list">{cards}</div>{mix_html}',
             "非常AI风格库：浮世绘、像素RPG、水墨、霓虹、录像带、瑞士网格、孟菲斯、玻璃拟态等视频和设计风格，每种都有动态样张和可复制的风格配置。",
             "搜一搜：水墨、像素、霓虹、复古……", chips_html(cats),
             "所有样张都是非常AI 用代码画的。", wide=True,
             scripts=f'<script src="assets/looks/looks.js?v={B.CSS_V}"></script><script>{PLAY_JS}{LOOKS_JS}{mix_js}</script>')
    return len(looks)


# ---------- 风格混搭器（放在风格库页面里） ----------

MIX_JS = r"""
(function(){
  var D=MIX_DATA, by={}; D.forEach(function(s){by[s.slug]=s});
  var PARTS=[['base','底子'],['pal','配色'],['el','元素'],['mo','动效'],['fo','字体']];
  var DEF=[['base','el','fo'],['pal','mo'],['el']];
  var sel=[], take={};
  var $=function(id){return document.getElementById(id)};
  var pick=$('mx-pick'), roles=$('mx-roles'), out=$('mx-out'), prev=$('mx-prev');
  D.forEach(function(s){
    var b=document.createElement('button');b.type='button';b.className='mx-s';b.dataset.slug=s.slug;
    b.innerHTML='<i>'+s.pal.slice(0,5).map(function(p){return '<b style="background:'+p[1]+'"></b>'}).join('')+'</i><span>'+s.name+'</span><em></em>';
    b.onclick=function(){toggle(s.slug)};pick.appendChild(b);
  });
  function toggle(sl){
    var i=sel.indexOf(sl);
    if(i>=0){sel.splice(i,1);delete take[sl];}
    else{if(sel.length>=3){sel.shift();}sel.push(sl);}
    sel.forEach(function(x,n){if(!take[x])take[x]=DEF[n].slice()});
    render();
  }
  function render(){
    [].forEach.call(pick.children,function(b){var n=sel.indexOf(b.dataset.slug);b.classList.toggle('on',n>=0);b.querySelector('em').textContent=n>=0?(n===0?'主':String(n+1)):''});
    roles.innerHTML='';
    sel.forEach(function(sl,n){
      var s=by[sl],row=document.createElement('div');row.className='mx-row';
      row.innerHTML='<div class="mx-rn"><em>'+(n===0?'主':n+1)+'</em>'+s.name+'</div>';
      var tg=document.createElement('div');tg.className='mx-tg';
      PARTS.forEach(function(p){var c=document.createElement('button');c.type='button';c.textContent=p[1];
        if(take[sl].indexOf(p[0])>=0)c.className='on';
        c.onclick=function(){var a=take[sl],k=a.indexOf(p[0]);if(k>=0)a.splice(k,1);else{sel.forEach(function(o){if(o!==sl){var q=take[o].indexOf(p[0]);if(q>=0&&(p[0]==='base'||p[0]==='pal'||p[0]==='fo'))take[o].splice(q,1)}});a.push(p[0])}render()};
        tg.appendChild(c)});
      row.appendChild(tg);roles.appendChild(row);
    });
    prev.innerHTML='';
    var ts=sel.map(function(sl){var c=document.createElement('canvas');c.width=480;c.height=270;prev.appendChild(c);var t=feiLook(c,sl);t.draw(t.rest);return t});
    feiPlay(ts);
    gen();
  }
  function who(part){return sel.filter(function(sl){return take[sl].indexOf(part)>=0})}
  function gen(){
    if(sel.length<2){out.textContent='先在上面挑 2～3 种风格（第一个点的是主风格）。';$('mx-copy').disabled=true;$('mx-name').textContent='';return;}
    $('mx-copy').disabled=false;
    var topic=$('mx-topic').value.trim()||'【写你要做的内容】', use=$('mx-use').value, ip=$('mx-ip').value.trim();
    var mine=[].filter.call(document.querySelectorAll('.mx-c'),function(x){return x.previousElementSibling.checked}).map(function(x){return x.value.toUpperCase()});
    var names=sel.map(function(sl){return by[sl].name}), main=by[sel[0]];
    var L=[];
    L.push('做一个「'+topic+'」的'+use+'，风格是「'+names.join(' × ')+'」混搭：');
    L.push('');
    function line(part,label,f){var w=who(part);if(!w.length)return;w.forEach(function(sl){L.push('- '+label+'（借自「'+by[sl].name+'」）：'+f(by[sl]))})}
    line('base','底子',function(s){return s.base});
    if(mine.length){L.push('- 配色：用我的配色 '+mine.join(' / ')+(who('pal').length?'，明暗关系参考「'+by[who('pal')[0]].name+'」（深色做底还是浅色做底照它来）':'')+'');}
    else line('pal','配色',function(s){return s.pal.map(function(p){return p[0]+' '+p[1]}).join(' · ')+'，其他风格原来的颜色全部换成这一套'});
    line('el','元素',function(s){return s.el});
    line('mo','动效',function(s){return s.mo});
    line('fo','字体',function(s){return s.fo});
    if(ip)L.push('- 个人指纹：我的 IP 形象「'+ip+'」要出现在画面里，用当前风格的画法画它，让它参与动作（比如由它引出标题），不要只贴在角落');
    L.push('');
    L.push('混搭规则：');
    L.push('- 以「'+main.name+'」为主，大约占七成；其他风格只借上面列出来的部分');
    L.push('- 两种风格打架时，听「'+main.name+'」的');
    L.push('- 不要：'+main.no+'（这是「'+main.name+'」原本的禁忌；和上面借来的部分冲突时，以借来的为准）');
    L.push('- 先出一张静态关键帧给我看，确认后再做完整动画');
    out.textContent=L.join('\n');
    $('mx-name').textContent=names.join(' × ');
  }
  ['mx-topic','mx-use','mx-ip'].forEach(function(id){$(id).addEventListener('input',gen)});
  [].forEach.call(document.querySelectorAll('.mx-c, .mx-cb'),function(x){x.addEventListener('input',gen)});
  $('mx-rand').onclick=function(){
    var pool=D.map(function(s){return s.slug}),a=[];sel=[];take={};
    var n=Math.random()<.6?2:3;while(a.length<n){var x=pool[Math.floor(Math.random()*pool.length)];if(a.indexOf(x)<0)a.push(x)}
    a.forEach(toggle);
  };
  $('mx-copy').onclick=function(){feiCopy(out.textContent,feiCopied(this))};
  toggle('ukiyoe-wave');toggle('neon-synth');
})();
"""


def mix_section(looks):
    import re as _re
    data = []
    for l in looks:
        d = {}
        for ln in l["cfg"].split("\n"):
            k, _, v = ln.partition("：")
            d[k] = v
        base_key = next(k for k in ("质感", "画法", "构图", "版式") if k in d)
        data.append({"slug": l["slug"], "name": l["name"], "pal": l["pal"], "base": f"{base_key}——{d[base_key]}",
                     "el": d.get("元素", ""), "mo": d.get("动效", ""), "fo": d.get("字体", ""), "no": d.get("不要", "")})
    colors = "".join(f'<label><input type="checkbox" class="mx-cb" aria-label="使用我的颜色 {i + 1}"><input type="color" class="mx-c" value="{c}" aria-label="我的颜色 {i + 1}"></label>'
                     for i, c in enumerate(["#ff6a3d", "#1f2a44", "#f4e9d8"]))
    html = f"""<section class="mx" id="mix">
<div class="mx-h"><h2>风格混搭器</h2><button type="button" id="mx-rand" class="mini-copy">随机抽一组</button></div>
<div class="mx-step">挑 2～3 种风格，第一个是主风格</div>
<div class="mx-pick" id="mx-pick"></div>
<div class="mx-prev" id="mx-prev"></div>
<div class="mx-step">每种借什么</div>
<div id="mx-roles"></div>
<div class="mx-step">加上你自己的东西</div>
<div class="mx-me">
<label class="mx-f"><span>做什么</span><input id="mx-topic" placeholder="比如：AI 剪辑三步教程"></label>
<label class="mx-f"><span>用在</span><select id="mx-use"><option>竖屏短视频（9:16）</option><option>横屏视频（16:9）</option><option>视频封面</option><option>海报</option><option>网页首屏</option></select></label>
<label class="mx-f"><span>我的 IP 形象</span><input id="mx-ip" placeholder="比如：一只戴耳机的橘猫（可不填）"></label>
<div class="mx-f"><span>我的配色（勾上才用）</span><div class="mx-cs">{colors}</div></div>
</div>
<div class="mx-step">混搭配置　<span id="mx-name"></span></div>
<pre id="mx-out" class="mx-out" tabindex="0" aria-label="混搭配置"></pre>
<button type="button" id="mx-copy" class="copy-btn">复制混搭配置</button>
</section>
"""
    js = "var MIX_DATA=" + json.dumps(data, ensure_ascii=False) + ";" + MIX_JS
    return html, js
