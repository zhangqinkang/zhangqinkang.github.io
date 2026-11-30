const {chromium,webkit,firefox,devices}=require('playwright');
const kind=process.env.PORTFOLIO_ENGINE;
const browserType={chromium,webkit,firefox}[kind];
const base='https://zhangqinkang.github.io';
const routes=['/','/projects/pandaai/','/projects/tqx/','/projects/llm/','/projects/taskboard/'];
const androidVersion=devices['Desktop Firefox'].userAgent.match(/Firefox\/(\d+\.\d+)/)[1];
const androidGecko={viewport:{width:393,height:852},deviceScaleFactor:2,hasTouch:true,
  userAgent:`Mozilla/5.0 (Android 14; Mobile; rv:${androidVersion}) Gecko/${androidVersion} Firefox/${androidVersion}`};
function options(phone) {
  if(!phone)return {viewport:{width:1440,height:900}};
  if(kind==='firefox')return androidGecko;
  if(kind==='webkit')return {...devices['iPhone 13'],isMobile:false};
  return devices['Pixel 7'];
}
(async()=>{
  const browser=await browserType.launch({headless:false});
  try{
    for(const phone of [true,false]){
      for(const route of routes){
        const pageContext=await browser.newContext(options(phone));
        const page=await pageContext.newPage();
        const failures=new Set();
        const row={kind,mode:phone?'mobile':'desktop',route};
        page.on('pageerror',error=>failures.add(error.message));
        page.on('response',response=>{if(response.status()>=400)failures.add(response.status()+' '+response.url());});
        try{
          await page.addInitScript(()=>{
            if(window!==top)return;
            const state=window.__portfolioFrames={gesture:null,intervals:[],inputDelays:[]};
            let last=0,y;
            requestAnimationFrame(function collect(time){
              const location=Math.round(scrollY);
              const gesture=state.gesture;
              if(gesture&&time>=gesture.started&&location!==y){
                if(!gesture.seen){
                  gesture.seen=true;
                  state.inputDelays.push(Math.round(time-gesture.started));
                }else if(last>=gesture.started){
                  state.intervals.push(Math.round(time-last));
                }
              }
              last=time;
              y=location;
              requestAnimationFrame(collect);
            });
          });
          const start=performance.now();
          const response=await page.goto(base+route,{waitUntil:'commit',timeout:28000});
          row.status=response.status();
          await page.locator('#root > *').first().waitFor({state:'visible',timeout:26000});
          row.visibleMs=Math.round(performance.now()-start);
          const preview=await page.evaluate(()=>({
            responseMs:Math.round(performance.getEntriesByType('navigation')[0]?.responseStart??0),
            paintMs:Math.round(performance.getEntriesByName('first-contentful-paint')[0]?.startTime??0),
            title:document.title,opening:document.querySelectorAll('#portfolio-opening').length,
            artwork:[...document.querySelectorAll('script[data-portfolio-asset-source]')].map(tag=>tag.dataset.portfolioAssetSource),
          }));
          Object.assign(row,preview);
          const cdp=phone&&kind==='chromium'?await pageContext.newCDPSession(page):null;
          const scroll=async delta=>{
            if(cdp)return cdp.send('Input.synthesizeScrollGesture',{
              x:370,y:470,yDistance:-delta,speed:2800,gestureSourceType:'touch',
            });
            await page.mouse.wheel(0,delta);
          };
          await page.bringToFront();
          await page.mouse.move(phone?370:1410,465);
          const observations=[];
          for(const delta of [740,740,740,740,740,740,-630,-630,-630,-630,-630,-630]){
            await page.evaluate(()=>{window.__portfolioFrames.gesture={started:performance.now(),seen:false};});
            await scroll(delta);
            await page.waitForTimeout(155);
            await page.evaluate(()=>{window.__portfolioFrames.gesture=null;});
            observations.push(await page.evaluate(()=>Math.round(scrollY)));
          }
          const {intervals,delays}=await page.evaluate(()=>{
            const state=window.__portfolioFrames;
            return {intervals:state.intervals.slice().sort((a,b)=>a-b),delays:state.inputDelays.slice().sort((a,b)=>a-b)};
          });
          row.samples=intervals.length;
          row.p95Ms=intervals[Math.min(intervals.length-1,Math.floor(intervals.length*.95))];
          row.maxMs=intervals.at(-1);
          row.scroll=observations;
          row.input=cdp?'touch':phone?'wheel in phone layout':'wheel';
          row.inputSamples=delays.length;
          row.maxInputMs=delays.at(-1);
          if(cdp)await cdp.detach();
        }catch(error){
          row.error=error.message.split('\n')[0];
        }finally{
          row.failures=[...failures];
          console.log(JSON.stringify(row));
          await pageContext.close();
        }
      }
    }
  }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
