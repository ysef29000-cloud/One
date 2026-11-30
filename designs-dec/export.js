// python3 build.py && node export.js -> One-Rose-December-Designs.pdf
const {chromium}=require('playwright');
(async()=>{
  const b=await chromium.launch();
  const p=await b.newPage({viewport:{width:794,height:1123}});
  await p.goto('file://'+__dirname+'/designs.html',{waitUntil:'networkidle'});
  await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(800);
  await p.pdf({path:`${__dirname}/One-Rose-December-Designs.pdf`,printBackground:true,preferCSSPageSize:true,
    displayHeaderFooter:true,headerTemplate:'<span></span>',
    footerTemplate:`<div style="width:100%;font:8px Montserrat,sans-serif;color:#857a7e;padding:0 14mm;display:flex;justify-content:space-between">
      <span>ONE ROSE · DECEMBER DESIGNS</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>`});
  await b.close();
})();
