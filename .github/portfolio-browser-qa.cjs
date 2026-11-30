const {webkit,devices}=require('playwright');
const origin='https://zhangqinkang.github.io';
const routes=['/','/projects/pandaai/','/projects/tqx/','/projects/llm/','/projects/taskboard/'];
(async()=>{
 const browser=await webkit.launch();
 try{
  for(let run=1;run<=3;run++){
   for(const route of routes){
    const context=await browser.newContext(devices['iPhone 13']);
    const page=await context.newPage();
    const row={route,run,issues:[],sources:[]};
    const start=performance.now();
    page.on('pageerror',e=>row.issues.push(e.message));
    page.on('response',r=>{if(r.status()>=400)row.issues.push(r.status()+' '+r.url());});
    try{
     await page.addInitScript(()=>{
      if(window!==top)return;
      window.__observedPortfolioOpening=false;
      new MutationObserver(()=>{
       if(document.querySelector('#portfolio-opening,.portfolio-entering,[data-portfolio-entry-overlay]'))
          window.__observedPortfolioOpening=true;
      }).observe(document,{subtree:true,childList:true});
     });
     const reply=await page.goto(origin+route,{waitUntil:'commit',timeout:24000});
     row.status=reply.status();
     await page.locator('#root > *').first().waitFor({state:'visible',timeout:23000});
     row.visibleMS=Math.round(performance.now()-start);
     const timing=await page.evaluate(()=>({
       fcp:Math.round(performance.getEntriesByName('first-contentful-paint')[0]?.startTime||0),
       firstByte:Math.round(performance.getEntriesByType('navigation')[0]?.responseStart||0),
       opening:window.__observedPortfolioOpening||false,
       sources:[...document.querySelectorAll('[data-portfolio-asset-source]')].map(e=>e.dataset.portfolioAssetSource),
       title:document.title,
       width:innerWidth,
     }));
     Object.assign(row,timing);
    }catch(error){row.error=error.message.split('\n')[0]; process.exitCode=1;}
    if(row.issues.length||row.opening)process.exitCode=1;
    finallyRow(row);
    await context.close();
   }
  }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
function finallyRow(row){console.log(JSON.stringify(row));}
