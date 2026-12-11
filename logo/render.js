const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const svg=fs.readFileSync(__dirname+'/one-rose-logo-white.svg','utf8');
const W=1231,H=785,s=5000/W;
for(const [bg,out] of [['transparent','one-rose-logo-white-5000.png'],['#3a1520','check-dark.png']]){
const p=await b.newPage({viewport:{width:W,height:H},deviceScaleFactor:s});
await p.setContent(`<html><body style="margin:0;background:${bg}">${svg}</body></html>`);
await p.screenshot({path:__dirname+'/'+out,omitBackground:bg==='transparent'});await p.close();}
await b.close();})();
