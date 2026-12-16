// node export.js -> out/One-Rose-Services-<n>.png (2160x2700)
const fs=require('fs');const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1350},deviceScaleFactor:2});
fs.mkdirSync(__dirname+'/out',{recursive:true});
for(let n=1;n<=6;n++){await p.goto('file://'+__dirname+'/slide.html?n='+n,{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);
await p.screenshot({path:`${__dirname}/out/One-Rose-Services-${n}.png`});}
await b.close();})();
