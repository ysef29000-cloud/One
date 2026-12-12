// node export.js -> One-Rose-Loyalty-Post.png (2160x2700). Run cards.js / composite.py first if the card or photo changes.
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1350},deviceScaleFactor:2});
await p.goto('file://'+__dirname+'/post.html',{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(400);
await p.screenshot({path:__dirname+'/One-Rose-Loyalty-Post.png'});await b.close();})();
