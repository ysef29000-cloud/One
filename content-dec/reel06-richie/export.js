const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();
await p.goto('file://'+__dirname+'/reel06.html',{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(600);
await p.pdf({path:__dirname+'/One-Rose-Reel06-Richie.pdf',printBackground:true,preferCSSPageSize:true});await b.close();})();
