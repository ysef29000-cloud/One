# Builds content.html: One Rose December content plan v3 (4 models + promo + clinic, 10 reels).
# python3 build.py && node export.js
import html, pathlib

D = "https://drive.google.com/file/d/{}/view"
REFS = {
    1: ("Beauty Avenue Clinics", "1I9gvrki7cl3sUxlaZCPxE973C7_YcuLb"),
    2: ("Lenna Studio", "1LvBmEyX81bmhP7FqjEkAO0VeuTinZRVn"),
    3: ("Novello Clinic", "1D5g0gLHwYAA6AfWNPJwrwK2vrbZnR0pY"),
    4: ("د. هاجر عبد الدايم · Q Clinics", "1MQt08juJNISTr6udy6mshzoNU5ttfTLq"),
    5: ("اسكتش «ممنوعات الليزر»", "1Q-FS-kphDAHC4evd43n84r-v_jYMWa_6"),
    6: ("Estilad Egypt", "1RZq-AwOOLCkHvhIixq1PywQkl0fVx6ga"),
    7: ("Nouvelage Clinics", "1YeSFMp2lAy13Agp6GATOVZ5Ilf_6iVLk"),
    8: ("Facial by Fatima", "16KeR2hrgPtaMrGvJNc8ICBIqkjuVIP2F"),
    9: ("Facial by Fatima", "1HAV4FKKR3FRPFliPQrgxHAzOP-Vz2Spl"),
}

# shots: (seconds, shot type, picture, speech/sound, on-screen text) — data lives in reels.py
from reels import REELS

for k, r in enumerate(REELS, 1):
    r["k"] = k

e = html.escape

def ref_block(r):
    imgs = []
    for i in r["ref"] if "ref" in r else r["refs"]:
        name, fid = REFS[i]
        imgs.append(f'<div><a class="refimg" href="{D.format(fid)}"><img src="assets/ref/ref{i}.jpg"></a>'
                    f'<div class="refname">ريفرنس {i}: <a href="{D.format(fid)}">{e(name)}</a> · اضغطي على الصورة تفتح الفيديو</div></div>')
    take = "".join(f"<li>{e(x)}</li>" for x in r["take"])
    skip = "".join(f"<li>{e(x)}</li>" for x in r["skip"])
    return (f'<div class="ref"><div class="refs n{len(imgs)}">{"".join(imgs)}</div>'
            f'<div class="ts"><div><b class="ok">✓ ناخد منه</b><ul>{take}</ul></div>'
            f'<div><b class="no">✗ نسيب منه</b><ul>{skip}</ul></div></div></div>')

def reel_page(r):
    hooks = "".join(f'<div class="hook"><div class="hl">هوك {"AB"[i]} · {e(l)}</div><p>{e(d)}</p><div class="ho">{e(o)}</div></div>'
                    for i, (l, d, o) in enumerate(r["hooks"]))
    rows = "".join(f"<tr><td class='n'>{e(t)}</td><td class='st'>{e(s)}</td><td>{e(p)}</td><td>{e(a)}</td><td class='ost'>{e(o)}</td></tr>"
                   for t, s, p, a, o in r["shots"])
    dlg = ""
    if r.get("dialogue"):
        dlg = ("<div class='dlg'>" + "".join(f"<p><b>{e(w)}:</b> {e(l)}</p>" for w, l in r["dialogue"]) +
               f"<p class='end'>آخر فريم: <b>{e(r['endtext'])}</b></p></div>")
    return f'''<section class="reel">
<div class="rh"><span class="rn">{r["k"]:02d}</span><div><div class="kind">{e(r["kind"])}</div><h2>{e(r["title"])}</h2></div></div>
<div class="meta">
 <div><span>الهدف</span>{e(r["goal"])}</div><div><span>المدة</span>{e(r["dur"])}</div><div><span>كلمة الواتساب</span><b class="kw">{e(r["kw"])}</b></div>
 <div><span>النشر</span>{e(r["post"])}</div><div><span>في الكادر</span>{e(r["talent"])}</div><div><span>المكان</span>{e(r["location"])}</div>
</div>
{ref_block(r)}
<h3>الهوك</h3><div class="hooks">{hooks}</div>
<h3>الاسكريبت</h3>
<table class="sh"><tr><th style="width:11mm">ثانية</th><th style="width:20mm">اللقطة</th><th>الصورة</th><th>الكلام / الصوت</th><th style="width:34mm">النص على الشاشة</th></tr>{rows}</table>
{dlg}
<div class="mus"><b>الصوت والموسيقى:</b> {e(r["music"])}</div>
<div class="cap"><b>الكابشن:</b> {e(r["cap"])}</div>
<div class="two"><div><b>المطلوب للتصوير:</b> {e(r["needs"])}</div><div><b>ملاحظات:</b> {e(r["notes"])}</div></div>
</section>'''

overview = "".join(
    f"<tr><td class='n'>{r['k']:02d}</td><td><b>{e(r['title'])}</b></td><td>{e(r['kind'])}</td><td>{e(r['post'])}</td>"
    f"<td><b class='kw'>{e(r['kw'])}</b></td><td>{' + '.join(map(str, r['refs']))}</td></tr>" for r in REELS)

tpl = pathlib.Path(__file__).with_name("content.tpl.html").read_text(encoding="utf-8")
out = tpl.replace("{{OVERVIEW}}", overview).replace("{{REELS}}", "\n".join(reel_page(r) for r in REELS))
pathlib.Path(__file__).with_name("content.html").write_text(out, encoding="utf-8")
print("ok", len(REELS))
