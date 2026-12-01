# One-page PDF: reel 06 script with the 3 Richie creams. python3 build.py && node export.js
import html, pathlib
e = html.escape
shots = [
 ("0–3", "متوسطة · زاوية 1", "الدكتورة بتكتب في ورقة الروتين، وبترفع عينها للكاميرا", "«Products دايمًا الكلاينتس بيشكروني عليها لما بكتبهالهم في الروتين.»", "Products دايمًا بيشكروني عليها"),
 ("3–6", "من فوق", "التلات كريمات على المكتب جنب ورقة الروتين", "«وكلها من Gulf EPCO.»", "Gulf EPCO"),
 ("6–9", "قريبة · زاوية 2", "بتمسك كريم Peptides Phenomenon من Richie وبتوريه للكاميرا", "«أولهم: كريم الـ Peptides من Richie… بكتبه للي عايزة بشرتها تفضل مشدودة.»", "Richie · Peptides Phenomenon Cream"),
 ("9–12", "قريبة جدًا", "إيدها بتكتب «Peptides» في الروتين، وبعدين العلبة والنور ماشي على الغطا الفضي", "«فيه 3 Peptides وفيتامينين، بيساعد البشرة تفضل مشدودة وناعمة.»", "لشد البشرة"),
 ("12–15", "قريبة · زاوية 2", "بتمسك كريم Probiotic من Richie", "«التاني: كريم Probiotic من Richie… للبشرة الحساسة اللي بتحمر بسرعة.»", "Richie · Probiotic Soothing Cream"),
 ("15–18", "قريبة جدًا", "إيدها بتكتب «Probiotic»، وبعدين العلبة وجنبها طبق زبادي صغير", "«فيه Hyaluronic Acid وزبادي، بيرطّب ويهدّي البشرة.»", "للبشرة الحساسة"),
 ("18–21", "قريبة · زاوية 2", "بتمسك كريم Hydralightening من Richie", "«والتالت: كريم Hydralightening من Richie… للي عندها بقع ولون بشرتها مش موحّد.»", "Richie · Hydralightening Cream"),
 ("21–24", "قريبة جدًا", "إيدها بتكتب «توحيد اللون»، وبعدين العلبة جنب ورقة الروتين والنور ماشي عليها", "«فيه Alpha Arbutin وKojic Acid، بيساعد يقلل البقع ويوحّد اللون.»", "لتوحيد لون البشرة"),
 ("24–27", "من فوق", "كل منتجات البراندات على المكتب، وإيدها بتحط ورقة الروتين في النص", "«وغير دول… كل منتجات Richie وNovo Care وOrga+…»", "—"),
 ("27–30", "متوسطة · زاوية 1", "بتبتسم للكاميرا، والوردة على المكتب جنبها", "«هتلاقيها معانا يوم الافتتاح في One Rose.»", "كل المنتجات معانا يوم الافتتاح · [التاريخ]"),
]
rows = "".join(f"<tr><td class='n'>{e(t)}</td><td class='st'>{e(s)}</td><td>{e(p)}</td><td>{e(a)}</td><td class='ost'>{e(o)}</td></tr>" for t,s,p,a,o in shots)
prods = [("peptides.jpg","Peptides Phenomenon Cream","3 Peptides + 2 Vitamins · 50g"),
         ("probiotic.jpg","Probiotic Repairing & Soothing Cream","Hyaluronic · Yogurt · Urea · 75g"),
         ("hydra.jpg","Hydralightening Cream","Alpha Arbutin · Kojic · Lactic · 50g")]
cards = "".join(f'<div class="pr"><img src="img/{i}"><b>{e(n)}</b><span>{e(s)}</span></div>' for i,n,s in prods)
out = f'''<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>One Rose — ريل 06 · Richie</title>
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;600;700&family=Montserrat:wght@600;700&display=swap" rel="stylesheet">
<style>
@page{{size:A4;margin:10mm 11mm}}
:root{{--ink:#151515;--pink:#FC82A7;--pinkd:#E05A86;--blush:#FFF5F8;--line:#EEDDE3;--grey:#857a7e}}
*{{box-sizing:border-box;margin:0;padding:0}}html{{-webkit-print-color-adjust:exact;print-color-adjust:exact}}
body{{font:400 8.2pt/1.5 'IBM Plex Sans Arabic',sans-serif;color:var(--ink)}}
.rh{{display:flex;align-items:center;gap:4mm;margin-bottom:2.4mm}}
.rn{{width:12mm;height:12mm;border-radius:50%;background:var(--ink);color:var(--pink);font:700 13pt/12mm Montserrat;text-align:center}}
.kind{{font-weight:600;color:var(--pinkd)}}h2{{font:700 15pt/1.3 'IBM Plex Sans Arabic'}}
.logo{{margin-right:auto;font:700 9pt Montserrat;letter-spacing:.3em;color:var(--grey);direction:ltr}}
.meta{{display:grid;grid-template-columns:1.5fr .5fr .8fr;gap:1mm 4mm;background:var(--blush);border-radius:2.4mm;padding:2mm 3.2mm}}
.meta span{{display:block;color:var(--grey);font-size:7.4pt}}
.prs{{display:grid;grid-template-columns:repeat(3,1fr);gap:3mm;margin:2.6mm 0}}
.pr{{border:.25mm solid var(--line);border-radius:2.4mm;padding:1.6mm;text-align:center;font-size:7.6pt}}
.pr img{{width:100%;height:30mm;object-fit:cover;border-radius:1.4mm;display:block;margin-bottom:1mm}}
.pr b{{display:block;font:600 7.8pt Montserrat;direction:ltr}}.pr span{{color:var(--grey);direction:ltr;display:block}}
h3{{font:700 9.6pt 'IBM Plex Sans Arabic';margin:2mm 0 1.2mm;display:flex;align-items:center;gap:2mm}}
h3::before{{content:"";width:1.2mm;height:4mm;border-radius:1mm;background:var(--pink)}}
table{{width:100%;border-collapse:collapse;font-size:7.9pt}}
th{{background:var(--ink);color:#fff;font-weight:600;padding:1.5mm 1.8mm;text-align:right}}
td{{padding:1.2mm 1.8mm;border-bottom:.25mm solid var(--line);vertical-align:top}}
tr:nth-child(even) td{{background:#fffafc}}
td.n{{font:600 8pt Montserrat;white-space:nowrap;direction:ltr;text-align:right}}td.st{{color:var(--grey);font-size:7.5pt}}td.ost{{color:var(--pinkd);font-weight:600}}
.two{{display:grid;grid-template-columns:1.3fr 1fr;gap:4mm;margin-top:2mm;font-size:7.7pt;color:#3d3538}}
ul{{padding-right:4.5mm}}li::marker{{color:var(--pinkd)}}
.cap{{margin-top:2mm;font-size:7.8pt;background:var(--ink);color:#fff;border-radius:2.4mm;padding:2.2mm 3.4mm}}.cap b{{color:var(--pink)}}
</style></head><body>
<div class="rh"><span class="rn">06</span><div><div class="kind">الشركاء · Gulf EPCO · Richie</div><h2>Products دايمًا بيشكروني عليها</h2></div><div class="logo">ONE ROSE</div></div>
<div class="meta"><div><span>في الكادر</span>الدكتورة على المكتب</div><div><span>المدة</span>30 ث</div><div><span>النشر</span>قبل الافتتاح</div>
<div><span>الهدف</span>ظهور للشريك + ناس تيجي الافتتاح</div><div><span>كلمة الواتساب</span>—</div><div><span>الصوت</span>مايك صغير + موسيقى هادية</div></div>
<div class="prs">{cards}</div>
<h3>الاسكريبت</h3>
<table><tr><th style="width:11mm">ثانية</th><th style="width:23mm">اللقطة</th><th>الصورة</th><th>الكلام</th><th style="width:33mm">النص على الشاشة</th></tr>{rows}</table>
<div class="two"><div><b>للمصور</b><ul>
<li>زاويتين: زاوية 1 قدامها ومتوسطة، وزاوية 2 من الجنب وأقرب</li><li>كل كريم جملته في تيك لوحده، وبنجمّعهم في المونتاج</li>
<li>الكريمات مقفولة، مفيش ولا علبة بتتفتح</li><li>لمبة مكتب صغيرة في الكادر، ونفس الإضاءة الدافية</li></ul></div>
<div><b>المطلوب للتصوير:</b> التلات كريمات + كل منتجات البراندات · ورقة روتين مطبوعة بلوجو One Rose وقلم · طبق زبادي صغير · لمبة مكتب · وردة · مايك صغير · موبايلين</div></div>
<div class="cap"><b>الكابشن:</b> Products دايمًا بيشكروني عليها. Peptides وProbiotic وHydralightening من Richie، وكلهم معانا يوم الافتتاح في One Rose. [التاريخ] · جنب مترو النزهة.</div>
</body></html>'''
pathlib.Path(__file__).with_name("reel06.html").write_text(out, encoding="utf-8")
print("ok")
