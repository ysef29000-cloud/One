const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:4320,height:1350}});
for(const k of ['A-rose','B-pink','C-black']){
 await p.setContent(`<html><body style="margin:0">${fs.readFileSync('bg-'+k+'.svg','utf8')}</body></html>`);
 await p.screenshot({path:`bg-${k}-wide.png`,clip:{x:0,y:0,width:4320,height:1350}});
 for(let i=0;i<4;i++) await p.screenshot({path:`bg-${k}-${i+1}.png`,clip:{x:i*1080,y:0,width:1080,height:1350}});
}
await b.close();})();
