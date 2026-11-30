// Builds One-Rose-December-Reels.pptx (editable, 16:9, Arabic RTL) for importing into Canva.
// Data: reels.json (exported from ../reels.py). Run: node build-pptx.js
const pptxgen = require("pptxgenjs");
const fs = require("fs");
const path = require("path");
const noEmoji = (t) => t.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu, "").replace(/ {2,}/g, " ").trim();
const REELS = JSON.parse(fs.readFileSync(path.join(__dirname, "reels.json"), "utf8"), (k, v) => typeof v === "string" ? noEmoji(v) : v);

const C = { ink: "151515", body: "3D3538", pink: "FC82A7", deep: "E05A86", blush: "FFF5F8", line: "EEDDE3", grey: "857A7E", white: "FFFFFF", green: "3E9B6B", red: "D64545" };
const AR = "IBM Plex Sans Arabic", EN = "Playfair Display";
const W = 13.333, H = 7.5, M = 0.6;

// reference posters + Canva upload names (index = reel)
const REFS = [
  [{ img: "p01.jpg", up: "REF-01-promo" }],
  [{ img: "p02a.jpg", up: "REF-02a-fatima" }, { img: "p02b.jpg", up: "REF-02b-novello" }],
  [{ img: "p03.jpg", up: "REF-03-dermapen" }],
  [{ img: "p04.jpg", up: "REF-04-back" }],
  [],
  [{ img: "p06.jpg", up: "REF-06-doctor-desk" }],
];

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE";
pres.title = "One Rose — ريلز ديسمبر";
pres.rtlMode = true;

const ar = (o) => Object.assign({ fontFace: AR, color: C.body, align: "right", rtlMode: true, isTextBox: true, valign: "top", margin: 0 }, o);
const footer = (s, n) => {
  s.addText("ONE ROSE · REELS · DECEMBER", { x: M, y: H - 0.45, w: 5, h: 0.3, fontFace: EN, fontSize: 9, color: C.grey, charSpacing: 3, isTextBox: true, margin: 0 });
  s.addText(String(n), { x: W - M - 1, y: H - 0.45, w: 1, h: 0.3, fontFace: EN, fontSize: 9, color: C.grey, align: "right", isTextBox: true, margin: 0 });
};
const title = (s, t, sub) => {
  s.addText(t, ar({ x: M, y: 0.45, w: W - 2 * M, h: 0.75, fontSize: 30, bold: true, color: C.ink }));
  if (sub) s.addText(sub, ar({ x: M, y: 1.15, w: W - 2 * M, h: 0.35, fontSize: 13, color: C.deep, bold: true }));
};
const bullets = (items, size = 12) => items.map((t, i) => ({ text: t, options: { bullet: { indent: 14 }, breakLine: i < items.length - 1, paraSpaceAfter: 4 } }));
let n = 0;

// 1 · cover
{
  const s = pres.addSlide(); n++;
  s.background = { color: C.blush };
  s.addShape(pres.shapes.OVAL, { x: -2.2, y: 1.2, w: 7, h: 7, fill: { color: C.pink, transparency: 82 }, line: { color: C.pink, transparency: 100 } });
  s.addText("ONE ROSE · REELS · DECEMBER", { x: W - 7.6, y: 1.7, w: 7, h: 0.4, fontFace: EN, fontSize: 13, color: C.deep, bold: true, charSpacing: 6, align: "right", isTextBox: true, margin: 0 });
  s.addText("ريلز", ar({ x: W - 7.6, y: 2.2, w: 7, h: 1.3, fontSize: 66, bold: true, color: C.ink }));
  s.addText("ديسمبر", ar({ x: W - 7.6, y: 3.4, w: 7, h: 1.3, fontSize: 66, bold: true, color: C.deep }));
  s.addText("6 ريلز بالنسخ اللي اتفقنا عليها: الصورة والكلام ونوع كل لقطة، والريفرنس بتاع كل ريل.", ar({ x: W - 7.6, y: 4.9, w: 7, h: 0.9, fontSize: 16 }));
}

// 2 · overview
{
  const s = pres.addSlide(); n++;
  s.background = { color: C.white };
  title(s, "الريلز في صفحة");
  const hdr = ["النشر", "المدة", "مين", "الريل", "#"].map((t) => ({ text: t, options: { bold: true, color: C.white, fill: { color: C.pink } } }));
  const rows = REELS.map((r, i) => [r.post, r.dur, r.kind, r.title, String(i + 1).padStart(2, "0")].map((t, j) => ({ text: t, options: j === 4 ? { fontFace: EN, bold: true, color: C.deep } : j === 3 ? { bold: true, color: C.ink } : {} })));
  s.addTable([hdr, ...rows], { x: M, y: 1.5, w: W - 2 * M, colW: [2.0, 1.0, 4.3, 4.1, 0.73], fontFace: AR, fontSize: 13, color: C.body, align: "right", rtlMode: true, valign: "middle", rowH: 0.55, border: { type: "solid", pt: 0.75, color: C.line } });
  footer(s, n);
}

// 3 · rules
{
  const s = pres.addSlide(); n++;
  s.background = { color: C.white };
  title(s, "قواعد ثابتة");
  const rules = ["الختام بالوردة: كل ريل بيخلص بوردة حمرا، بدل كارت اللوجو.", "كلمة واتساب لكل ريل، ولكل كلمة رد جاهز على الواتساب بيزنس قبل ما الريل ينزل.", "أي كلام في الريل مكتوب ترجمة على الشاشة.", "الإنجليزي في الكلمات المشهورة بس، ومن غير إيموجي على الشاشة.", "جوانتي أسود في كل الجلسات، والأخصائية إيديها بس في الكادر.", "4K رأسي 9:16: 24 فريم للعادي و60 للبطيء.", "الموسيقى من مكتبة انستجرام بس.", "كل موديل تمضي موافقة مكتوبة، والكادر محتشم في كل الجلسات.", "«تحسين» و«بيقلل» بدل «علاج» و«مضمون»، والدكتورة تراجع أي معلومة.", "اللي بين أقواس [ ]: الأسعار وتاريخ الافتتاح، لسه مستنيينهم."];
  const partners = ["نفس الباكدج لكل شركة: ريل بالدكتورة بنفس القالب، و3 منتجات بالظبط، وترتيب النشر بالقرعة، وريل شريك واحد في الأسبوع.", "المنتجات ما بتتفتحش: العبوات مقفولة، ولقطات المكونات والإضاءة بدل لقطات الاستخدام.", "كل شركة ليها هوك مختلف، علشان الدكتورة ما تقولش نفس الجملة على 5 شركات."];
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: W - M - 7.2, y: 1.45, w: 7.2, h: 5.35, fill: { color: C.blush }, line: { color: C.blush }, rectRadius: 0.15 });
  s.addText("لكل الريلز", ar({ x: W - M - 6.95, y: 1.65, w: 6.7, h: 0.4, fontSize: 15, bold: true, color: C.deep }));
  s.addText(bullets(rules), ar({ x: W - M - 6.95, y: 2.1, w: 6.7, h: 4.6, fontSize: 12.5 }));
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: M, y: 1.45, w: 4.75, h: 5.35, fill: { color: C.white }, line: { color: C.pink, width: 1 }, rectRadius: 0.15 });
  s.addText("الشركاء (أكتر من 5 شركات)", ar({ x: M + 0.25, y: 1.65, w: 4.25, h: 0.4, fontSize: 15, bold: true, color: C.deep }));
  s.addText(bullets(partners), ar({ x: M + 0.25, y: 2.1, w: 4.25, h: 4.6, fontSize: 12.5 }));
  footer(s, n);
}

REELS.forEach((r, i) => {
  const num = String(i + 1).padStart(2, "0");
  const refs = REFS[i];

  // A · overview + reference
  {
    const s = pres.addSlide(); n++;
    s.background = { color: C.white };
    s.addText(num, { x: W - M - 2.2, y: 0.35, w: 2.2, h: 1.3, fontFace: EN, fontSize: 72, bold: true, italic: true, color: C.pink, align: "right", isTextBox: true, margin: 0 });
    s.addText(r.kind, ar({ x: W - M - 8, y: 1.6, w: 8, h: 0.35, fontSize: 13, bold: true, color: C.deep }));
    s.addText(r.title, ar({ x: W - M - 8, y: 1.95, w: 8, h: 0.8, fontSize: 28, bold: true, color: C.ink, fit: "shrink" }));
    // info chips
    const info = [["في الكادر", r.talent], ["المدة", r.dur], ["كلمة الواتساب", r.kw], ["الهدف", r.goal], ["النشر", r.post]];
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: W - M - 8, y: 2.85, w: 8, h: 1.25, fill: { color: C.blush }, line: { color: C.blush }, rectRadius: 0.12 });
    info.forEach(([k, v], j) => {
      const col = j < 3 ? j : j - 3, row = j < 3 ? 0 : 1, cw = 8 / 3;
      const x = W - M - (col + 1) * cw;
      s.addText([{ text: k, options: { fontSize: 9.5, color: C.grey, breakLine: true } }, { text: v, options: { fontSize: 11.5, color: C.ink, bold: true } }], ar({ x: x + 0.15, y: 2.95 + row * 0.58, w: cw - 0.3, h: 0.55, fit: "shrink" }));
    });
    // take / skip or no-ref note
    if (refs.length) {
      s.addText([{ text: "ناخد منه", options: { bold: true, color: C.green, fontSize: 13, breakLine: true } }, ...bullets(r.take)], ar({ x: W - M - 3.9, y: 4.35, w: 3.9, h: 2.5, fontSize: 11.5 }));
      s.addText([{ text: "نسيب منه", options: { bold: true, color: C.red, fontSize: 13, breakLine: true } }, ...bullets(r.skip)], ar({ x: W - M - 8, y: 4.35, w: 3.8, h: 2.5, fontSize: 11.5 }));
    } else {
      s.addText("مفيش ريفرنس للريل ده، اتكتب بفكرة الكاميرا الثابتة.", ar({ x: W - M - 8, y: 4.3, w: 8, h: 0.5, fontSize: 13, color: C.grey }));
    }
    // phone-shaped reference frames
    const pw = 2.05, ph = pw * 16 / 9;
    if (refs.length) {
      refs.forEach((ref, j) => {
        const x = M + j * (pw + 0.3);
        const link = r.refs[j] && r.refs[j][2];
        s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: x - 0.08, y: 0.6 - 0.08, w: pw + 0.16, h: ph + 0.16, fill: { color: C.ink }, line: { color: C.ink }, rectRadius: 0.22, objectName: `phone-${num}-${j}` });
        s.addImage({ path: path.join(__dirname, ref.img), x, y: 0.6, w: pw, h: ph, sizing: { type: "cover", w: pw, h: ph }, rounding: false, objectName: `ref-${ref.up}`, altText: `حط هنا فيديو ${ref.up} من Uploads`, hyperlink: link ? { url: link, tooltip: "شوفي الريفرنس" } : undefined });
        s.addText([{ text: r.refs[j][1], options: { breakLine: true, bold: true, color: C.ink } }, { text: `في كانفا: اسحب ${ref.up} على الصورة`, options: { color: C.grey } }], ar({ x: x - 0.1, y: 0.6 + ph + 0.15, w: pw + 0.2, h: 0.75, fontSize: 9, align: "center", fit: "shrink" }));
      });
    } else {
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: M, y: 0.6, w: pw, h: ph, fill: { color: C.blush }, line: { color: C.pink, width: 1, dashType: "dash" }, rectRadius: 0.22 });
      s.addText("مفيش ريفرنس", ar({ x: M, y: 0.6 + ph / 2 - 0.25, w: pw, h: 0.5, fontSize: 13, align: "center", color: C.deep, bold: true }));
    }
    footer(s, n);
  }

  // B · script table
  {
    const s = pres.addSlide(); n++;
    s.background = { color: C.white };
    title(s, "الاسكريبت", `${num} · ${r.title}`);
    const hdr = ["النص على الشاشة", "الكلام / الصوت", "الصورة", "اللقطة", "ثانية"].map((t) => ({ text: t, options: { bold: true, color: C.white, fill: { color: C.pink } } }));
    const rows = r.shots.map(([t, st, pic, au, ost]) => [
      { text: ost, options: { color: C.deep, bold: true } }, { text: au }, { text: pic }, { text: st, options: { color: C.grey } }, { text: t, options: { fontFace: EN, bold: true, color: C.ink } }]);
    const fs_ = r.shots.length > 11 ? 11 : 12;
    const rh = Math.min(0.6, 5.1 / (r.shots.length + 1));
    s.addTable([hdr, ...rows], { x: M, y: 1.65, w: W - 2 * M, colW: [2.35, 3.2, 3.65, 1.95, 0.98], fontFace: AR, fontSize: fs_, color: C.body, align: "right", rtlMode: true, valign: "middle", rowH: rh, border: { type: "solid", pt: 0.75, color: C.line }, margin: [2, 4, 2, 4] });
    footer(s, n);
  }

  // C · filming + caption
  {
    const s = pres.addSlide(); n++;
    s.background = { color: C.white };
    title(s, "التصوير والكابشن", `${num} · ${r.title}`);
    const colW = 5.85;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: W - M - colW, y: 1.7, w: colW, h: 3.65, fill: { color: C.blush }, line: { color: C.blush }, rectRadius: 0.12 });
    s.addText([{ text: "للمصور", options: { bold: true, color: C.deep, fontSize: 14, breakLine: true } }, ...bullets(r.film)], ar({ x: W - M - colW + 0.25, y: 1.85, w: colW - 0.5, h: 3.4, fontSize: 12}));
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: M, y: 1.7, w: colW, h: 3.65, fill: { color: C.white }, line: { color: C.pink, width: 1 }, rectRadius: 0.12 });
    s.addText([{ text: "المطلوب للتصوير", options: { bold: true, color: C.deep, fontSize: 14, breakLine: true } }, { text: r.needs, options: { breakLine: true } },
      { text: " ", options: { breakLine: true } }, { text: "النص: ", options: { bold: true, color: C.ink } }, { text: r.text, options: { breakLine: true } },
      { text: "الصوت: ", options: { bold: true, color: C.ink } }, { text: r.music }], ar({ x: M + 0.25, y: 1.85, w: colW - 0.5, h: 3.4, fontSize: 12 }));
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: M, y: 5.55, w: W - 2 * M, h: 1.25, fill: { color: C.pink, transparency: 75 }, line: { color: C.pink, transparency: 75 }, rectRadius: 0.12 });
    s.addText([{ text: "الكابشن: ", options: { bold: true, color: C.deep } }, { text: r.cap, options: { color: C.ink } }], ar({ x: M + 0.3, y: 5.7, w: W - 2 * M - 0.6, h: 0.95, fontSize: 13, valign: "middle" }));
    footer(s, n);
  }
});

pres.writeFile({ fileName: path.join(__dirname, "One-Rose-December-Reels.pptx") }).then((f) => console.log("wrote", f, n, "slides"));
