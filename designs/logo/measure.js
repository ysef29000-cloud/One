const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const p=await b.newPage({deviceScaleFactor:10});
const svg=fs.readFileSync('or.svg','utf8');const [w,h]=svg.match(/width="(\d+)" height="(\d+)"/).slice(1).map(Number);
await p.setViewportSize({width:w,height:h});await p.setContent(`<body style="margin:0;background:#fff">${svg}</body>`);
await p.locator('svg').screenshot({path:'or.png'});await b.close();})();
