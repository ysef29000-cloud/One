// node export.js -> One-Rose-Prescription-A5-print.pdf (A5 + 3mm bleed) + rx-preview.png
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:582,height:816},deviceScaleFactor:2});
await p.goto('file://'+__dirname+'/rx.html',{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(400);
await p.pdf({path:__dirname+'/One-Rose-Prescription-A5-print.pdf',printBackground:true,preferCSSPageSize:true});
await p.screenshot({path:__dirname+'/rx-preview.png',fullPage:true});await b.close();})();
