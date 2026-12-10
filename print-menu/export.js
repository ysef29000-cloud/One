const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:816,height:1145},deviceScaleFactor:2});
await p.goto('file://'+__dirname+'/menu.html',{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(400);
await p.pdf({path:__dirname+'/One-Rose-Opening-Menu-A4-print.pdf',width:'216mm',height:'303mm',printBackground:true});
await p.screenshot({path:__dirname+'/menu-preview.png',fullPage:true});await b.close();})();
