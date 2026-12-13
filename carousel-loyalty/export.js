// node export.js [scale] -> out/One-Rose-Loyalty-Carousel-<n>.png + preview strip
const fs=require('fs');const {chromium}=require('playwright');
const FLW=fs.readFileSync(__dirname+'/flower.txt','utf8').trim();const S=+(process.argv[2]||2);
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:5400,height:1350},deviceScaleFactor:S});
await p.addInitScript(v=>{window.FLW=v},FLW);
await p.goto('file://'+__dirname+'/carousel.html?v=E',{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(500);
fs.mkdirSync(__dirname+'/out',{recursive:true});
for(let i=0;i<5;i++)await p.screenshot({path:`${__dirname}/out/One-Rose-Loyalty-Carousel-${i+1}.png`,clip:{x:(4-i)*1080,y:0,width:1080,height:1350}});
await p.screenshot({path:__dirname+'/out/preview-strip.png'});await b.close();})();
