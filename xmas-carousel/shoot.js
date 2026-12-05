const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:4320,height:1350},deviceScaleFactor:2});
await p.goto('file://'+process.cwd()+'/carousel.html');await p.waitForSelector('body[data-ready]');await p.waitForTimeout(500);
for(let i=0;i<4;i++) await p.screenshot({path:`OneRose-Xmas-Slide${i+1}.png`,clip:{x:i*1080,y:0,width:1080,height:1350}});
await p.screenshot({path:'strip.png',clip:{x:0,y:0,width:4320,height:1350},scale:'css'});
await b.close();})();
