const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const p=await b.newPage({deviceScaleFactor:10});
const svg=fs.readFileSync(process.argv[2],'utf8');const [w,h]=svg.match(/width="(\d+)" height="(\d+)"/).slice(1).map(Number);
for(const [bg,out] of [['transparent',process.argv[3]],['#fff',process.argv[4]]]){
await p.setViewportSize({width:w,height:h});await p.setContent(`<html><body style="margin:0;background:${bg}">${svg}</body></html>`);
await p.locator('svg').screenshot({path:out,omitBackground:bg==='transparent'});}
await b.close();})();
