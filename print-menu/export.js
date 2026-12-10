const {chromium}=require('playwright');
const jobs=[['menu-laser','One-Rose-Laser-Menu-A4-print','menu-laser-preview'],['menu-dark','One-Rose-Price-List-Dark-A4-print','menu-dark-preview'],['menu','One-Rose-Opening-Menu-A4-print','menu-preview'],['menu-regular','One-Rose-Price-List-A4-print','menu-regular-preview']];
(async()=>{const b=await chromium.launch();
for(const [h,pdf,png] of jobs){const p=await b.newPage({viewport:{width:816,height:1145},deviceScaleFactor:2});
await p.goto('file://'+__dirname+'/'+h+'.html',{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(400);
await p.pdf({path:__dirname+'/'+pdf+'.pdf',width:'216mm',height:'303mm',printBackground:true});
await p.screenshot({path:__dirname+'/'+png+'.png',fullPage:true});await p.close();}
await b.close();})();
