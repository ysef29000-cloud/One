const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:4320,height:1350},deviceScaleFactor:2});
fs.writeFileSync('w.html',`<html><body style="margin:0">${fs.readFileSync('bg-A-rose.svg','utf8')}</body></html>`);
await p.goto('file://'+process.cwd()+'/w.html');
await p.screenshot({path:'OneRose-Xmas-Slide1-bg.png',clip:{x:0,y:0,width:1080,height:1350}});
await p.screenshot({path:'OneRose-Xmas-Slide4-bg.png',clip:{x:3240,y:0,width:1080,height:1350}});
await b.close();})();
