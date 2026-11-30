const {webkit,devices}=require('playwright');
const fs=require('node:fs');
const expected={"/projects/llm/screens/mobile-gallery-v6/desktop-ranking.jpg":"d178667b2022f21a6bc58dbdd95b33a82c7b60027984d64a14b2550ebaac2b76","/projects/llm/screens/mobile-gallery-v6/phone-ladder.jpg":"5c7af2c0ea2ccd7d81e6204caf39679bcd37e74766c2f12ff3f4b641666357e7","/projects/llm/screens/mobile-gallery-v6/desktop-live.jpg":"2dbd8bc72f85919ea73a1e7cdfef3c4b0e78902c30e6c65bf4fd028a8d237382","/projects/llm/screens/mobile-gallery-v6/desktop-rules.jpg":"06a0df418a8b2abcc22c82aba50ea55d221454f0405bc90b50ea818cd837f167","/projects/llm/screens/mobile-gallery-v6/phone-rules.jpg":"54ebcd8a8499a7fad16058992e35fbe0b4607bb0ff4ed7f407c87fc566c3d57c","/projects/llm/screens/mobile-gallery-v6/phone-model.jpg":"aa8c3ff0ff8a7b0a6434a3c218bce4b2dffe179ca505eef946aa3edf23b417a9","/projects/llm/screens/mobile-gallery-v6/phone-analysis.jpg":"75dbcb7f24c3cda1d426130ce901d1465cc8d86bf4155b6ceb9e40bd21261a06","/projects/llm/screens/mobile-gallery-v6/desktop-model.jpg":"ae677f8217a3c658da28f2e78b37d40e1ca76fd5e6e15f6369ee9a71ac4914da","/projects/llm/screens/mobile-gallery-v6/desktop-tournament.jpg":"c3e787843bb7d4c9eba3a95aa107aa98e2c5c76c66fc61ec15ae3648a92e1293","/projects/llm/screens/mobile-gallery-v6/desktop-ladder.jpg":"109334fb1e42e8f2120cc3b328a536852bea17befbc3f9c56dee75b0b744995b","/projects/llm/screens/mobile-gallery-v6/phone-live.jpg":"22b620d8c11f907d797ee8c3fba0490f0b60c041a90de8ffd98205a016dc05c6","/projects/llm/screens/mobile-gallery-v6/desktop-analysis.jpg":"4b268e53156ed17bb44eb8a472b38b31eac6a94787fc2f230d37e0ce7366d310","/projects/llm/screens/mobile-gallery-v6/phone-ranking.jpg":"526a06447cc1251b451e5e3c4dc68abc19ef8141ae9cde2b66fad2fd4a6e94b8","/projects/llm/screens/mobile-gallery-v6/phone-tournament.jpg":"8b5d392866ad83fa607d16621ba89234a94f3c4e1c14882d86ac3d7c5f5effe2"};
const origin='https://zhangqinkang.github.io';
const path='/projects/llm/screens/mobile-gallery-v6/';
const blocked=new Set(['desktop-tournament.jpg','phone-tournament.jpg','phone-model.jpg'].map(name=>path+name));
const force=process.env.FORCE_503==='1';
const localRelease=process.env.LOCAL==='1';
const fixtures=process.env.FIXTURES==='1';
const stage=__dirname+(fixtures?'/fixture-release':'/release');
const published=process.env.PUBLIC==='1';
const entry=process.env.ENTRY||'direct';
const sourceProject={panda:'/projects/pandaai/',tqx:'/projects/tqx/'}[entry];
const rawOnly=entry==='raw';
const requireArchive=process.env.REQUIRE_ARCHIVE==='1';
const archiveUrl=u=>u.pathname.includes('/__entries/llm-mobile-startup');
const rawUrl=u=>u.pathname.endsWith('/assets/src-4DghefQ5.js');
const output=process.argv[2];
if(!published)throw new Error('Use only the verified public address');
(async()=>{
 const browser=await webkit.launch();
 try{
  for(const [round,kind] of (published||localRelease?['candidate']:process.env.ROUNDS==='4'?['current','candidate','candidate','current']:['current','candidate']).entries()){
   const context=await browser.newContext({...devices['iPhone 13'],serviceWorkers:'block'});
   const p=await context.newPage(),row={kind,round:round+1,force,entry,localRelease,published,errors:[],held:[],actions:[],moduleRequests:[]};
   p.on('pageerror',e=>row.errors.push(e.message));
   p.on('response',r=>{
     const target=new URL(r.url());
     if(r.status()>=400&&!(force&&r.status()===503&&blocked.has(target.pathname)&&!target.search))row.errors.push(r.status()+' '+r.url());
   });
   p.on('request',r=>{
     const uri=new URL(r.url());
     if (rawUrl(uri)||uri.pathname.includes('-startup')||r.isNavigationRequest())row.moduleRequests.push({path:uri.pathname,host:uri.hostname,kind:r.resourceType()});
   });
   if(localRelease){
     await p.route(u=>u.origin===origin&&u.pathname.startsWith('/__entries/home-mobile-startup'),r=>{
       const uri=new URL(r.request().url());
       return r.fulfill({path:stage+uri.pathname,contentType:'application/octet-stream'});
     });
     for(const [url,file] of [['/','index.html'],['/projects/llm/','projects/llm/index.html'],['/projects/pandaai/','projects/pandaai/index.html'],['/projects/tqx/','projects/tqx/index.html']]){
       await p.route(origin+url,r=>r.fulfill({path:stage+'/'+file,contentType:'text/html; charset=utf-8'}));
     }
     await p.route(u=>u.origin===origin&&/\/__(?:entries)\/(?:llm-mobile|panda-mobile|tqx)-startup\.gz$/.test(u.pathname),r=>{
       const uri=new URL(r.request().url());
       return r.fulfill({path:stage+uri.pathname,contentType:'application/octet-stream'});
     });
     await p.route(u=>u.origin===origin&&rawUrl(u),r=>r.fulfill({
       path:stage+'/assets/src-4DghefQ5.js',contentType:'text/javascript',
     }));
     if(fixtures)await p.route(u=>u.pathname.includes('@'+'0a'.repeat(20))||u.pathname.includes('@'+'0b'.repeat(20))||u.hostname==='raw.githubusercontent.com'&&u.pathname.includes('0a'.repeat(20)),r=>{
       const u=new URL(r.request().url());
       const path=u.pathname.slice(u.pathname.indexOf('/__entries/'));
       const directory=path.includes('home-mobile-startup')?'/private/tmp/portfolio-home-llm-gallery-decode':'/private/tmp/portfolio-case-llm-gallery-decode';
       return r.fulfill({path:directory+'/payload'+path,headers:{'access-control-allow-origin':'*'},contentType:'application/octet-stream'});
     });
   }else if(!published){
   await p.route(origin+'/projects/llm/',r=>r.fulfill({
     path:__dirname+'/'+kind+'/index.html',contentType:'text/html; charset=utf-8',
   }));
   await p.route(u=>u.pathname.endsWith('/__entries/llm-mobile-startup.gz'),r=>r.fulfill({
      path:__dirname+'/'+kind+'/archive.gz',headers:{'access-control-allow-origin':'*'},
      contentType:'application/octet-stream',
   }));
   }
   if(rawOnly)await p.route(archiveUrl,r=>r.abort('blockedbyclient'));
   if(requireArchive)await p.route(rawUrl,r=>r.abort('blockedbyclient'));
   if(force)await p.route(u=>blocked.has(u.pathname)&&!u.search,r=>{
     row.held.push(new URL(r.request().url()).pathname);
     return r.fulfill({status:503,body:'Simulated gallery asset interruption'});
   });
   try{
    if(entry==='home'||sourceProject){
      await p.addInitScript(()=>{if(window===top)window.__verificationDocumentId=String(Math.random());});
      await p.goto(origin+(sourceProject||'/'),{waitUntil:'commit',timeout:35000});
      if(sourceProject){
        const back=p.locator('.panda-case-back[href="/"]').first();
        await back.tap({timeout:32000});
        await p.waitForURL(url=>url.pathname==='/',{waitUntil:'commit',timeout:27000});
      }
      const before=await p.evaluate(()=>window.__verificationDocumentId);
      const card=p.locator('.jack-showcase-card a[href^="/projects/llm"]').first();
      await card.waitFor({state:'attached',timeout:32000});
      await card.scrollIntoViewIfNeeded({timeout:18000});
      await card.tap({timeout:16000});
      await p.waitForURL(url=>url.pathname.startsWith('/projects/llm'),{waitUntil:'commit',timeout:27000});
      row.sameDocument=before===await p.evaluate(()=>window.__verificationDocumentId);
    }else await p.goto(origin+'/projects/llm/',{waitUntil:'commit',timeout:35000});
    const exhibit=p.locator('#llm-exhibit:not([data-opening-exhibit])');
    await exhibit.waitFor({state:'attached',timeout:32000});
    row.source=await p.locator('[data-portfolio-asset-source]').evaluateAll(nodes=>nodes.map(n=>n.dataset.portfolioAssetSource));
    if(requireArchive&&!row.source.some(source=>source.startsWith('archive')))
      throw new Error('The requested startup archive did not mount');
    await exhibit.evaluate(node=>{
      const y=node.getBoundingClientRect().top+scrollY;
      if(window.__portfolioScrollTo)window.__portfolioScrollTo(y);
      else scrollTo(0,y);
    });
    await p.waitForFunction(()=>document.querySelectorAll('#llm-exhibit [data-gallery-renderer="images"]').length>=2,null,{timeout:12000});
    await p.evaluate(()=>{
      window.__galleryEvidence={visits:[],label:null};
      requestAnimationFrame(function tick(){
        const output=window.__galleryEvidence;
        if(output.label){
         const view=document.querySelector('#llm-exhibit');
         for(const image of view?.querySelectorAll('[data-gallery-renderer="images"] .match-frame-layer[data-stage-id] img')??[]){
          const section=image.parentElement;
          const bounds=image.getBoundingClientRect(),style=getComputedStyle(section);
          if(bounds.width>4&&bounds.height>4&&bounds.top<innerHeight&&bounds.bottom>0&&
             Number(style.opacity)>.06&&style.visibility==='visible'&&(!image.complete||!image.naturalWidth)){
           const src=image.currentSrc||image.src;
           if(!output.visits.some(a=>a.src===src&&a.action===output.label))
            output.visits.push({src,action:output.label,opacity:style.opacity,time:Math.round(performance.now())});
          }
         }
        }
        requestAnimationFrame(tick);
      });
    });
    const buttons=exhibit.locator('.match-chapters button');
    const chapters=['live','ranking','tournament','ladder','analysis','model','rules'];
    const samples=process.env.ALL_CHAPTERS==='1'
      ? [...chapters.keys(),5,4,3,2,1,0].map(index=>[index,chapters[index]])
      : [[2,'tournament'],[5,'model'],[0,'live'],[2,'tournament'],[5,'model']];
    for(const [index,action] of samples){
     await p.evaluate(action=>{window.__galleryEvidence.label=action;},action);
     const start=performance.now();
     await buttons.nth(index).tap({timeout:12000});
     const stable=await p.waitForFunction(id=>{
       const roots=[...document.querySelectorAll('#llm-exhibit [data-gallery-renderer="images"]')];
       return roots.length>=2&&roots.every(root=>{
         const layer=root.querySelector('[data-stage-id="'+id+'"]');
         if(!layer||!(layer.classList.contains('is-entering')||layer.classList.contains('is-active')))return false;
         if(id==='live')return true;
         const img=layer.querySelector('img');
         return img?.complete&&img?.naturalWidth>0;
       });
     },action,{timeout:5500}).then(()=>true,()=>false);
     const elapsed=Math.round(performance.now()-start);
     const displayed=stable&&action!=='live'?await exhibit.evaluate(async(e,id)=>{
       const data=[];
       for(const root of e.querySelectorAll('[data-gallery-renderer="images"]')){
        const img=root.querySelector('[data-stage-id="'+id+'"] img');
        if(!img)continue;
        const bytes=await (await fetch(img.currentSrc)).arrayBuffer();
        const buffer=new Uint8Array(await crypto.subtle.digest('SHA-256',bytes));
        data.push({href:new URL(img.currentSrc).pathname,size:[img.naturalWidth,img.naturalHeight],sha256:
          [...buffer].map(x=>x.toString(16).padStart(2,'0')).join('')});
       }
       return data;
     },action):[];
     for(const image of displayed){
      image.exact=expected[image.href]===image.sha256;
     }
     const diagnostic=!stable&&await exhibit.evaluate(e=>({tab:e.querySelector('button[aria-current="step"]')?.getAttribute('aria-label'),
       title:e.querySelector('.match-chapter-note strong')?.textContent,
       layers:[...e.querySelectorAll('[data-stage-id]')].slice(-6).map(n=>n.dataset.stageId)}));
     row.actions.push({action,stable,elapsed,displayed,diagnostic});
    }
    if(rawOnly){
      if(!row.moduleRequests.some(r=>r.path.endsWith('/assets/src-4DghefQ5.js')))
        throw new Error('Raw fallback did not request the original mobile module');
      if(row.source.some(source=>source.startsWith('archive')))
        throw new Error('Unexpected startup archive retained despite fixture');
    }
    row.gaps=await p.evaluate(()=>window.__galleryEvidence.visits);
   }catch(e){row.error=e.message.split('\n')[0];}
   fs.appendFileSync(output,JSON.stringify(row)+'\n');
   console.log(JSON.stringify({kind,round:row.round,force,entry,sameDocument:row.sameDocument,source:row.source,errors:row.errors,held:row.held.length,error:row.error,
    gaps:row.gaps,actions:row.actions.map(x=>[x.action,x.stable,x.elapsed,x.displayed.map(y=>y.exact)])}));
   if((published||localRelease)&&(row.error||row.errors.length||row.gaps?.length||
     !row.actions.length||row.actions.some(a=>!a.stable||a.action!=='live'&&(a.displayed.length!==2||a.displayed.some(i=>!i.exact)))))
     process.exitCode=1;
   await context.close();
  }
 }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
