// node export.js -> slide-1..6.png at 2160x2700
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1350},deviceScaleFactor:2});
await p.goto('file://'+__dirname+'/carousel.html',{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(600);
const s=await p.$$('.s');for(let i=0;i<s.length;i++)await s[i].screenshot({path:__dirname+`/One-Rose-Skin-Carousel-${i+1}.png`});await b.close();})();
