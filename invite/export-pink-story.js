// node export-pink-story.js -> One-Rose-Opening-Invitation-Pink-Story.png at 3x (3240x5760)
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:3});
await p.goto('file://'+__dirname+'/invite-pink-story.html',{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(600);
await p.screenshot({path:__dirname+'/One-Rose-Opening-Invitation-Pink-Story.png'});await b.close();})();
