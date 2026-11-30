# Builds content.html: One Rose December reels — the versions approved in chat (data in reels.py).
# python3 build.py && node export.js
import html, pathlib
from reels import REELS

e = html.escape

def li(xs):
    return "".join(f"<li>{e(x)}</li>" for x in xs)

def ref_block(r):
    if not r["refs"]:
        return '<div class="ref none">مفيش ريفرنس للريل ده، اتكتب بفكرة الكاميرا الثابتة.</div>'
    imgs = []
    for img, name, link in r["refs"]:
        cap = f'<a href="{link}">{e(name)}</a> · اضغطي على الصورة تفتح الفيديو' if link else e(name)
        pic = f'<img src="assets/ref/{img}">'
        if link:
            pic = f'<a href="{link}">{pic}</a>'
        imgs.append(f'<div>{pic}<div class="refname">الريفرنس: {cap}</div></div>')
    return (f'<div class="ref"><div class="refs n{len(imgs)}">{"".join(imgs)}</div>'
            f'<div class="ts"><div><b class="ok">✓ ناخد منه</b><ul>{li(r["take"])}</ul></div>'
            f'<div><b class="no">✗ نسيب منه</b><ul>{li(r["skip"])}</ul></div></div></div>')

def page(i, r):
    rows = "".join(f"<tr><td class='n'>{e(t)}</td><td class='st'>{e(s)}</td><td>{e(p)}</td><td>{e(a)}</td><td class='ost'>{e(o)}</td></tr>"
                   for t, s, p, a, o in r["shots"])
    kw = f'<b class="kw">{e(r["kw"])}</b>' if r["kw"] != "—" else "—"
    return f'''<section class="reel">
<div class="rh"><span class="rn">{i:02d}</span><div><div class="kind">{e(r["kind"])}</div><h2>{e(r["title"])}</h2></div></div>
<div class="meta">
 <div><span>في الكادر</span>{e(r["talent"])}</div><div><span>المدة</span>{e(r["dur"])}</div><div><span>كلمة الواتساب</span>{kw}</div>
 <div><span>الهدف</span>{e(r["goal"])}</div><div><span>النشر</span>{e(r["post"])}</div><div></div>
</div>
{ref_block(r)}
<h3>الاسكريبت</h3>
<table class="sh"><tr><th style="width:11mm">ثانية</th><th style="width:24mm">اللقطة</th><th>الصورة</th><th>الكلام / الصوت</th><th style="width:34mm">النص على الشاشة</th></tr>{rows}</table>
<div class="mus"><b>النص:</b> {e(r["text"])}</div>
<div class="mus"><b>الصوت:</b> {e(r["music"])}</div>
<div class="two"><div><b>للمصور</b><ul>{li(r["film"])}</ul></div><div><b>المطلوب للتصوير:</b> {e(r["needs"])}</div></div>
<div class="cap"><b>الكابشن:</b> {e(r["cap"])}</div>
</section>'''

overview = "".join(
    f"<tr><td class='n'>{i:02d}</td><td><b>{e(r['title'])}</b></td><td>{e(r['kind'])}</td><td>{e(r['dur'])}</td><td>{e(r['post'])}</td></tr>"
    for i, r in enumerate(REELS, 1))

tpl = pathlib.Path(__file__).with_name("content.tpl.html").read_text(encoding="utf-8")
out = (tpl.replace("{{OVERVIEW}}", overview)
          .replace("{{N}}", str(len(REELS)))
          .replace("{{REELS}}", "\n".join(page(i, r) for i, r in enumerate(REELS, 1))))
pathlib.Path(__file__).with_name("content.html").write_text(out, encoding="utf-8")
print("ok", len(REELS))
