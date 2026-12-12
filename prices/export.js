// node export.js [cat:fmt ...] -> out/One-Rose-Prices-<cat>-<fmt>.png at 2x
const {chromium}=require('playwright'),fs=require('fs');
const FLW=fs.readFileSync(__dirname+'/flower.txt','utf8').trim();
const SZ={post:[1080,1350],story:[1080,1920],square:[1080,1080]};
const all=[];for(const c of ['skin','inject','laser','body'])for(const f of ['post','story'])all.push(c+':'+f);
for(const c of ['ad-hydra','ad-laser','ad-botox','ad-derma'])for(const f of ['square','post','story'])all.push(c+':'+f);
const jobs=process.argv.length>2?process.argv.slice(2):all;
(async()=>{const b=await chromium.launch();fs.mkdirSync(__dirname+'/out',{recursive:true});
for(const j of jobs){const [c,f]=j.split(':'),[w,h]=SZ[f];
 const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:2});
 await p.addInitScript(v=>{window.FLW=v},FLW);
 await p.goto(`file://${__dirname}/prices.html?cat=${c}&fmt=${f}`,{waitUntil:'networkidle'});
 await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);
 await p.screenshot({path:`${__dirname}/out/One-Rose-Prices-${c}-${f}.png`});await p.close();console.log(j);}
await b.close();})();
