// node covers.js -> out/cover-<V>.png (slide 1 options)
const fs=require('fs');const {chromium}=require('playwright');
const FLW=fs.readFileSync(__dirname+'/flower.txt','utf8').trim();
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:5400,height:1350},deviceScaleFactor:2});
await p.addInitScript(v=>{window.FLW=v},FLW);
for(const v of (process.argv[2]||'ABCDE').split('')){await p.goto('file://'+__dirname+'/carousel.html?v='+v,{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(400);
await p.screenshot({path:`${__dirname}/out/cover-${v}.png`,clip:{x:0,y:0,width:2160,height:1350}});}
await b.close();})();
