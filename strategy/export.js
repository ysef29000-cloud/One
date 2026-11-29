// node export.js -> One-Rose-90-Day-Strategy.pdf (A4, page numbers in footer) + preview PNGs of each page
const {chromium}=require('playwright');
(async()=>{
  const b=await chromium.launch();
  const p=await b.newPage({viewport:{width:794,height:1123}});
  await p.goto('file://'+__dirname+'/strategy.html',{waitUntil:'networkidle'});
  await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(800);
  await p.pdf({path:`${__dirname}/One-Rose-90-Day-Strategy.pdf`,printBackground:true,preferCSSPageSize:true,
    displayHeaderFooter:true,headerTemplate:'<span></span>',
    footerTemplate:`<div style="width:100%;font:8px Montserrat,sans-serif;color:#857a7e;padding:0 15mm;display:flex;justify-content:space-between">
      <span>ONE ROSE · 90-DAY STRATEGY</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>`});
  await b.close();
})();
