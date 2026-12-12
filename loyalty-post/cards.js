// renders the loyalty card sides at high res, trimmed to 90x50mm (bleed removed) -> assets/front.png, back.png
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:363,height:212},deviceScaleFactor:6});
await p.goto('file://'+__dirname+'/../loyalty/card.html',{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(400);
const s=await p.$$('.side');for(const [i,n] of [[0,'front'],[1,'back']]){const bb=await s[i].boundingBox();const m=bb.width*3/96;
await p.screenshot({fullPage:true,path:`${__dirname}/assets/${n}.png`,clip:{x:bb.x+m,y:bb.y+m,width:bb.width-2*m,height:bb.height-2*m}});}
await b.close();})();
