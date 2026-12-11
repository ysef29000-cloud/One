// node export.js -> One-Rose-Bloom-Card-print.pdf (85x110mm + 3mm bleed, front+back) + card-front.png / card-back.png
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:344,height:438},deviceScaleFactor:3});
await p.goto('file://'+__dirname+'/card.html',{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(400);
await p.pdf({path:__dirname+'/One-Rose-Bloom-Card-print.pdf',printBackground:true,preferCSSPageSize:true});
const s=await p.$$('.side');await s[0].screenshot({path:__dirname+'/card-front.png'});await s[1].screenshot({path:__dirname+'/card-back.png'});await b.close();})();
