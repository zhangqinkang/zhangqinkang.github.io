window.__portfolioCaseVisibleArtwork="(() => {\n  window.__portfolioStartCaseResources?.();\n  const route = location.pathname.replace(/\\/+$/, '').split('/').pop();\n  const manifest = {\"pandaai\":[\"/__entries/pandaai-visible-1ad43eb74f1e.gz\",\"/__entries/pandaai-visible-0f6c8d699ece.gz\",\"/__entries/pandaai-visible-638277f582f7.gz\",\"/__entries/pandaai-visible-f29e1b20bc14.gz\",\"/__entries/pandaai-visible-cf98f648205a.gz\"]};\n  const current = manifest[route];\n  const prepared = window.__portfolioPreparedSectionArt;\n  if (!current && !prepared) return;\n  const candidates = new Map();\n  const tracked = new WeakMap();\n  const restored = new WeakMap();\n  const backdrops = new WeakMap();\n  const nearby = new Set();\n  const pinned = route === 'llm' ? {\"/project-mockups/pandaai-phone-hardware-v3.png\":\"data:image/webp;base64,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\"} : {};\n  const decoded = new Map();\n  const available = new Set();\n  const queue = new Set();\n  let warming = false;\n\n  function decode(preview) {\n    if (decoded.has(preview)) return decoded.get(preview);\n    const image = new Image();\n    image.src = preview;\n    const result = image.decode().then(() => {\n      available.add(preview);\n      return image;\n    }).catch(() => null);\n    decoded.set(preview, result);\n    return result;\n  }\n\n  for (const preview of Object.values(pinned)) decode(preview);\n\n  function warmPreviews() {\n    if (warming || !queue.size) return;\n    warming = true;\n    const work = () => {\n      for (const preview of Array.from(queue).slice(0, 6)) {\n        queue.delete(preview);\n        decode(preview);\n      }\n      warming = false;\n      warmPreviews();\n    };\n    if (typeof requestIdleCallback === 'function') requestIdleCallback(work, {timeout:130});\n    else setTimeout(work, 24);\n  }\n\n  function pathFor(value) {\n    try {\n      const url = new URL(value, location.href);\n      if (url.origin === location.origin) return url.pathname;\n      if (url.hostname === 'design-ui-pandaai.pages.dev' && url.pathname.startsWith('/_nuxt/')) return '/panda-live' + url.pathname;\n    } catch {}\n  }\n\n  function keepPainted(image, pixels) {\n    const current = backdrops.get(image);\n    const style = image.style;\n    const fit = getComputedStyle(image);\n    if (!current && fit.backgroundImage !== 'none') return;\n    const previous = current?.previous ?? [\n      style.backgroundImage, style.backgroundSize, style.backgroundPosition, style.backgroundRepeat,\n      image.getAttribute('data-portfolio-pinned-preview'),\n    ];\n    const state = {previous};\n    backdrops.set(image, state);\n    style.backgroundImage = `url(\"${pixels}\")`;\n    style.backgroundSize = fit.objectFit === 'fill' ? '100% 100%' :\n      fit.objectFit === 'cover' ? 'cover' : 'contain';\n    style.backgroundPosition = fit.objectPosition;\n    style.backgroundRepeat = 'no-repeat';\n    image.dataset.portfolioPinnedPreview = 'true';\n    image.addEventListener('load', () => requestAnimationFrame(() => {\n      if (backdrops.get(image) !== state || !image.complete || !image.naturalWidth) return;\n      backdrops.delete(image);\n      [style.backgroundImage, style.backgroundSize, style.backgroundPosition, style.backgroundRepeat] = previous;\n      if (previous[4] === null) delete image.dataset.portfolioPinnedPreview;\n      else image.setAttribute('data-portfolio-pinned-preview', previous[4]);\n    }), {once:true});\n  }\n\n  function makeResident(image) {\n    if (!image.isConnected || image.closest('picture,.panda-proof-live-preview,.panda-reference-live-window')) return;\n    const currentSource = image.getAttribute('src');\n    if (restored.get(image) === currentSource) return;\n    let state = tracked.get(image);\n    if (state && currentSource !== state.source && currentSource !== state.preview) {\n      tracked.delete(image);\n      state = undefined;\n    }\n    if (!state && image.complete && image.naturalWidth) return;\n    const source = state?.source ?? currentSource;\n    const path = source && pathFor(source);\n    const candidate = candidates.get(path);\n    if (!candidate || (state?.candidate === candidate &&\n        (!state.preview || state.preview === currentSource))) return;\n    if (!state) {\n      state = {source, preview:null, srcset:image.getAttribute('srcset'), sizes:image.getAttribute('sizes')};\n      tracked.set(image, state);\n    }\n    state.candidate = candidate;\n    const draw = () => {\n      if (!image.isConnected || tracked.get(image) !== state || state.candidate !== candidate) return;\n      const current = image.getAttribute('src');\n      if ((current !== state.source && current !== state.preview) ||\n          (current === state.source && image.complete && image.naturalWidth)) return;\n      if (nearby.has(image)) retainOriginal(image, state);\n      if (nearby.has(image)) keepPainted(image, candidate.preview);\n      state.preview = candidate.preview;\n      image.removeAttribute('srcset');\n      image.src = candidate.preview;\n    };\n    if (available.has(candidate.preview)) draw();\n    else decode(candidate.preview).then(thumbnail => { if (thumbnail) draw(); }).catch(() => {});\n  }\n\n  function retainOriginal(image, state) {\n    if (state.restoring) return;\n    state.restoring = true;\n    const copy = new Image();\n    const {srcset, sizes} = state;\n    if (sizes) copy.sizes = sizes;\n    if (srcset) copy.srcset = srcset;\n    copy.src = state.source;\n    copy.decode().then(() => {\n      if (tracked.get(image) !== state || image.getAttribute('src') !== state.preview) return;\n      if (nearby.has(image)) keepPainted(image, state.preview);\n      tracked.delete(image);\n      restored.set(image, state.source);\n      if (sizes) image.sizes = sizes;\n      if (srcset) image.srcset = srcset;\n      image.src = state.source;\n    }).catch(() => {state.restoring = false;});\n  }\n\n  const observe = new IntersectionObserver(entries => {\n    for (const item of entries) {\n      const image = item.target;\n      if (!item.isIntersecting) {\n        nearby.delete(image);\n        continue;\n      }\n      nearby.add(image);\n      if (image.loading === 'lazy') image.loading = 'eager';\n      const state = tracked.get(image);\n      if (state?.preview) retainOriginal(image, state);\n      makeResident(image);\n    }\n  }, {rootMargin:'2100px 280px'});\n\n  function scan(root) {\n    if (!(root instanceof Element)) return;\n    const images = root.matches('img[src]') ? [root] : root.querySelectorAll('img[src]');\n    for (const image of images) if (!image.complete || !image.naturalWidth) {\n      observe.observe(image);\n      makeResident(image);\n    }\n  }\n\n  function receive(map, quality = 1) {\n    if (!map || typeof map !== 'object') return;\n    for (const [key,preview] of Object.entries(map)) {\n      const current = candidates.get(key);\n      if (current?.preview !== preview && (current?.quality ?? 0) \u003c= quality) {\n        candidates.set(key,{preview,quality});\n        if (route === 'pandaai' && !decoded.has(preview)) queue.add(preview);\n      }\n    }\n    for (const image of nearby) makeResident(image);\n    warmPreviews();\n  }\n\n  receive(window.__portfolioLeadingCaseArt);\n  receive(pinned, 2);\n  const revealResident = () => {\n    const artwork = window.__portfolioPinnedArtwork;\n    if (artwork) for (const preview of Object.values(artwork)) decode(preview);\n    receive(artwork, 2);\n    receive(window.__portfolioResidentArtwork, .25);\n  };\n  document.addEventListener('portfolio-resident-artwork', revealResident);\n  revealResident();\n  window.__portfolioTaskboardFirstPaint?.then(art => receive(art, .5)).catch(() => {});\n  window.__portfolioTaskboardDetailedPaint?.then(art => receive(art, .75)).catch(() => {});\n  if (current) {\n    const requests = window.__portfolioNearSectionArtwork?.[route] || current.map(path=>fetch(path,{priority:'low'})\n      .then(response => {\n        if (!response.ok || !response.body) return null;\n        return new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).json();\n      }));\n    for (const pending of requests) pending.then(receive).catch(()=>{});\n  }\n  if (prepared) prepared.then(receive).catch(()=>{});\n  new MutationObserver(records=>{\n    for (const record of records) {\n      if (record.type === 'attributes' && record.target instanceof HTMLImageElement) makeResident(record.target);\n      else for (const node of record.addedNodes) scan(node);\n    }\n  }).observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:['src','srcset']});\n  scan(document.documentElement);\n})();\n";;

(() => {
  const project=location.pathname.match(/^\/projects\/(pandaai|tqx|llm|taskboard)\/?$/)?.[1];
  if (!project || typeof DecompressionStream!=='function') return;
  const archiveArtwork={"panda-desktop":"/__entries/panda-desktop-section-art-8b7d11a46921.gz","panda-mobile":"/__entries/panda-mobile-section-art-d667e3bdc237.gz","tqx":"/__entries/tqx-section-art-e8451f957ea9.gz","llm-desktop":"/__entries/llm-desktop-section-art-8049a3f80c35.gz","llm-mobile":"/__entries/llm-mobile-section-art-8049a3f80c35.gz","taskboard-desktop":"/__entries/taskboard-desktop-section-art-cd6571d2b696.gz","taskboard-mobile":"/__entries/taskboard-mobile-section-art-65bdad99daa5.gz"};
  const nearArtwork={"pandaai":["/__entries/pandaai-visible-1ad43eb74f1e.gz","/__entries/pandaai-visible-0f6c8d699ece.gz","/__entries/pandaai-visible-638277f582f7.gz","/__entries/pandaai-visible-f29e1b20bc14.gz","/__entries/pandaai-visible-cf98f648205a.gz"]};
  const mobile=/iPhone|iPad|Android|Mobile/i.test(navigator.userAgent);
  const variant=project==='pandaai'?'panda':project;
  const request=path=>{
    const controller=new AbortController();
    const limit=setTimeout(()=>controller.abort(),9000);
    const read=async url=>{
      const response=await fetch(url,{priority:'low',credentials:'omit',signal:controller.signal});
      if(!response.ok||!response.body)throw new Error('Section artwork unavailable');
      return new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).json();
    };
    const origin=read(path);
    if(location.hostname!=='zhangqinkang.github.io')return origin.catch(()=>null).finally(()=>clearTimeout(limit));
    let timer;
    const copy='https://cdn.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@14280b6ff56f25f566e41b834520bef7b4b0bde2'+path;
    const hedge=new Promise(resolve=>{timer=setTimeout(resolve,170)}).then(()=>read(copy));
    return Promise.any([origin,hedge]).catch(()=>null).finally(()=>{clearTimeout(limit);clearTimeout(timer);controller.abort();});
  };
  window.__portfolioStartCaseResources=()=>{
    if(window.__portfolioCaseResourcesStarted)return;
    window.__portfolioCaseResourcesStarted=true;
    const path=archiveArtwork[variant==='tqx'?variant:variant+(mobile?'-mobile':'-desktop')];
    if(path)window.__portfolioPreparedSectionArt=request(path);
    const near=nearArtwork[project];
    if(near) {
      const lanes = [Promise.resolve(),Promise.resolve()];
      const requests = near.map((url,index) => {
        const lane = index % lanes.length;
        lanes[lane] = lanes[lane].then(() => request(url));
        return lanes[lane];
      });
      window.__portfolioNearSectionArtwork={[project]:requests};
    }
    if(project==='pandaai')window.__portfolioExhibitArtwork=request('/__entries/panda-exhibit-pixels-e3ea39eff756.gz');
  };
})();
;
async function verifyPortfolioBytes(bytes, expected) {
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes));
  const checksum = Array.from(digest, byte => byte.toString(16).padStart(2, '0')).join('');
  if (checksum !== expected) throw new Error('Portfolio resource changed');
  return bytes;
}

async function mountColdDocument(html, pending) {
  if (!pending) return false;
  const assets = await pending;
  if (!assets.some(asset => asset.text !== undefined)) return false;
  const tags = new Map();
  const annotated = html.replace(/<(script|link)\b[^>]*>/gi, tag => {
    const url = tag.match(/\b(?:src|href)="([^"]+)"/)?.[1];
    const asset = assets.find(entry => entry.url === url);
    if (!asset) return tag;
    if (asset.kind === 'dependency' && asset.text !== undefined &&
        /\brel="modulepreload"/.test(tag) && HTMLScriptElement.supports?.('importmap')) return '';
    if (asset.kind === 'dependency' || (asset.kind === 'module'
      ? !/\btype="module"/.test(tag) : !/\brel="stylesheet"/.test(tag))) return tag;
    tags.set(asset.url, asset);
    return asset.kind === 'module'
      ? `<script type="application/x-portfolio-module" data-portfolio-cold="${asset.url}">`
      : `<style data-portfolio-cold="${asset.url}"></style>`;
  });
  if (assets.some(asset => asset.kind !== 'dependency' && !tags.has(asset.url))) return false;

  window.__portfolioDisposeProjectOpening?.(); document.open();
  document.write((html => {
  if (window.__portfolioOpeningUsedPandaMotion) delete window.__portfolioCoverContinuity;
  const openingMedia = '<script defer src="/_pages-project-opening-motion.js" data-project-opening-motion><' + '/script>';
  const playback = '<script>' + window.__portfolioInlineVisualStarts + '<' + '/script>' + openingMedia;
  const returning = location.pathname === '/' && (() => {
    try { return sessionStorage.getItem('portfolio-restore-entry') === '1' ||
                 performance.getEntriesByType('navigation')[0]?.type === 'back_forward'; }
    catch { return false; }
  })();
  const latin = ['6ee678c33f388dd7ba59', '60c06664b5a95c7de6cc', 'c940764593d0fe5d596b'];
  const fontHints = returning ? latin.map(name =>
    '<link rel="preload" as="font" type="font/woff2" crossorigin href="/original-font-delivery-06c9cb7421c1/' + name + '.woff2">'
  ).join('') : '';
  const arena = /^\/projects\/llm(?:\/|$)/.test(location.pathname)
    ? '<script defer src="/_pages-llm-exhibit-first-art.js"><' + '/script>' : '';
  const section = location.pathname.startsWith('/projects/')
    ? '<script>' + window.__portfolioCaseVisibleArtwork + '<' + '/script>' : '';
  const first = window.__portfolioMountProjectFirst
    ? '<script>window.__portfolioMountProjectFirst()<' + '/script>' : '';
  const track = '<script>window.__portfolioInstallArenaScrollTracking?.();<' + '/script>';
  return html.replace(/(<head(?:\s[^>]*)?>)/i, '$1' + track + fontHints + arena + playback + section).replace(/(<body(?:\s[^>]*)?>)/i, '$1' + first);
})(annotated));
  document.close();
  window.__portfolioAttachCardPrefetch?.();

  if (HTMLScriptElement.supports?.('importmap')) {
    const imports = {};
    for (const asset of assets) {
      if (asset.kind !== 'dependency' || asset.text === undefined) continue;
      imports[new URL(asset.url, location.href).href] = URL.createObjectURL(new Blob(
        [coldModuleSource(asset)], {type:'text/javascript'}
      ));
    }
    if (Object.keys(imports).length) {
      const map = document.createElement('script');
      map.type = 'importmap';
      map.textContent = JSON.stringify({imports});
      document.head.appendChild(map);
    }
  }

  const styles = [];
  const modules = [];
  for (const marker of document.querySelectorAll('[data-portfolio-cold]')) {
    const asset = tags.get(marker.dataset.portfolioCold);
    if (asset.kind === 'module') {
      modules.push([marker,asset]);
    } else if (asset.text !== undefined) {
      marker.textContent = asset.text;
    } else {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.crossOrigin = 'anonymous';
      styles.push(new Promise(resolve => {
        link.onload = link.onerror = resolve;
      }));
      link.href = asset.url;
      marker.replaceWith(link);
    }
  }
  await Promise.all(styles);
  for (const [marker,asset] of modules) {
    const script = document.createElement('script');
    script.type = 'module';
    script.async = false;
    if (asset.text === undefined) {
      script.crossOrigin = 'anonymous';
      script.src = asset.url;
    } else {
      script.textContent = coldModuleSource(asset);
      script.dataset.portfolioAssetSource = asset.source;
    }
    marker.replaceWith(script);
  }
  return true;
}

function coldModuleSource(asset) {
  const moduleURL = new URL(asset.url, location.href).href;
  const arenaModule = new URL(moduleURL).pathname === '/assets/index-C_YUaifs.js';
  const text = arenaModule ? asset.text.replace(
    'timer=setTimeout(()=>allowFrame(true),580);',
    'timer=setTimeout(()=>{if(window.__portfolioArenaAfterScroll){window.__portfolioArenaAfterScroll(target,()=>allowFrame(true));}else allowFrame(true);},580);'
  ) : asset.text;
  const mobileCity = new URL(moduleURL).pathname === '/assets/pixel-city-renderer-CcLwTB12.js';
  const source = (mobileCity ? "var e=0;function fallbackCity(t){let n=t.getContext(`2d`),r=t.closest(`.city-cover`),i=[[`GPT-5.1`,`model_chatgpt5_2.Bf5yEw47.png`],[`Claude Sonnet 4.5`,`model_claude_2.BD5WZWcf.png`],[`Gemini 3 Pro`,`model_gemini_2.BCmkpLlD.png`],[`Grok 4`,`model_grok_2.CuMJXrdQ.png`],[`DeepSeek-V3`,`model_deepseek_2.B5uqTDT7.png`],[`Qwen3-235B-A22B`,`model_qwen_1.DLeaLVnZ.png`],[`PandaAI TQ-1`,`model_pandaTQ1_2.D7pBW2VY.png`],[`\u677e\u9f20 Quant`,`model_squirrel_1.Ctz4tzcw.png`],[`Doubao-Seed-1.6`,`model_Doubao_2.Dx2OoZ6E.png`]].map(([e,t])=>{let n=document.createElement(`canvas`);n.width=n.height=72;let r=document.createElement(`canvas`);r.width=r.height=72;let i=new Image;return i.onload=()=>{let t=document.createElement(`canvas`);t.width=t.height=24;let a=t.getContext(`2d`);a.imageSmoothingQuality=`high`,e===`Qwen3-235B-A22B`&&(a.fillStyle=`#f7f5ff`,a.beginPath(),a.arc(12,12,11.5,0,Math.PI*2),a.fill()),a.drawImage(i,0,0,24,24);let o=a.getImageData(0,0,24,24).data,s=n.getContext(`2d`),c=r.getContext(`2d`),l=[0,0,0],u=0;for(let e=0;e\u003c24;e++)for(let t=0;t\u003c24;t++){let n=(e*24+t)*4,r=o[n],i=o[n+1],a=o[n+2];if(o[n+3]\u003c140)continue;l[0]+=r,l[1]+=i,l[2]+=a,u++;let d=[r,i,a].map(e=>Math.min(255,Math.round(e/16)*16)),f=e=>`rgb(${d.map(t=>Math.round(e>0?t+(255-t)*e:t*(1+e))).join(`,`)})`;s.fillStyle=f(0),s.fillRect(t*3,e*3,3,3),s.fillStyle=f(.14),s.fillRect(t*3,e*3,3,1),s.fillStyle=f(-.14),s.fillRect(t*3+2,e*3+1,1,2),s.fillStyle=f(-.08),s.fillRect(t*3,e*3+2,2,1),c.fillStyle=`#fff`,c.fillRect(t*3,e*3,3,3)}c.globalCompositeOperation=`source-in`,c.fillStyle=`rgb(${l.map(e=>Math.min(150,Math.round(e/Math.max(1,u)*.48+20))).join(`,`)})`,c.fillRect(0,0,72,72),c.globalCompositeOperation=`source-over`},i.src=`/projects/llm/site/_nuxt/`+t,{name:e,sprite:n,side:r}}),a=matchMedia(`(prefers-reduced-motion: reduce)`),o=0,s=0,c=0,l=0,u=e,d=!0,f=()=>{o=Math.round(t.clientWidth),s=Math.round(t.clientHeight);let e=Math.min(window.devicePixelRatio||1,2);t.width=Math.round(o*e),t.height=Math.round(s*e),n.setTransform(e,0,0,e,0,0),n.imageSmoothingEnabled=!1,n.lineJoin=`miter`,n.lineCap=`butt`};f();let p=new ResizeObserver(f);p.observe(t);let m=e=>{let t=Math.sin(e*73.17+14.8)*43758.5453;return t-Math.floor(t)},h=Array.from({length:112},(e,t)=>{let n=t%14,r=Math.floor(t/14),i=n\u003c7?-1:1,a=n%7,o=105+m(t+9)*85;return{i:t,x:i*(26+a*220+(i\u003c0?o:0))+i*m(t+80)*12,z:r*390+m(t+20)*65,width:o,depth:155+m(t+5)*65,height:35+m(t)*130,logo:-1}});[{x:-580,z:280,width:125,depth:160,height:155},{x:-380,z:40,width:170,depth:155,height:105},{x:-220,z:380,width:95,depth:130,height:150},{x:-120,z:140,width:94,depth:165,height:125},{x:35,z:80,width:170,depth:190,height:130},{x:210,z:320,width:165,depth:165,height:145},{x:410,z:40,width:220,depth:170,height:70}].forEach((e,t)=>h.push({...e,i:1e3+t,logo:-1}));for(let e=0;e\u003c18;e++)for(let t of[-1,1]){let n=1100+e*2+ +(t>0),r=100+m(n+3)*45;h.push({i:n,x:t\u003c0?-38-r-m(n+7)*8:38+m(n+7)*8,z:-170+e*195+m(n+11)*25,width:r,depth:210+m(n+13)*35,height:55+m(n+17)*65,logo:-1})}let g=Array.from({length:40},(e,t)=>{let n=t%4,r=20+n*87.5+Math.floor(t/4)*350,i=n>=2,a=n%2==0?-1:1,o=i?132:112;return{x:a*(i?150:92)-o*.5,z:r,width:o,depth:170+t%2*8,height:150+t%3*7}}),_={36:3,37:2,38:1,39:0};g.forEach((e,t)=>h.push({...e,i:2e3+t,logo:_[t]??t%i.length})),t.dataset.logoCount=String(g.length),t.dataset.logoNames=i.map(e=>e.name).join(`, `);let v=h.map(e=>({...e,baseZ:e.z}));function y(f){let p=(r||t).getBoundingClientRect();if(d=p.bottom>0&&p.top\u003c(visualViewport?.height||innerHeight),!d||document.hidden){l=f,c=requestAnimationFrame(y);return}let m=l?Math.min(f-l,250):0;if(l=f,d&&!a.matches&&(u+=m*.16),o\u003c1||s\u003c1){c=requestAnimationFrame(y);return}n.clearRect(0,0,o,s);let h=o*.66,g=s*.56,_=e=>h/(e+220),b=(e,t,n)=>[o*.5+e*_(n),g+(210-t)*_(n),e,t,n],x=-208,S=e=>{let t=[];for(let n=0;n\u003ce.length;n++){let r=e[n],i=e[(n+e.length-1)%e.length],a=r[2]>=x;if(a!==i[2]>=x){let e=(x-i[2])/(r[2]-i[2]);t.push([i[0]+(r[0]-i[0])*e,i[1]+(r[1]-i[1])*e,x])}a&&t.push(r)}return t},C=!1,w=(e,t)=>{if(e[0]>t[0]||Math.abs(e[0]-t[0])\u003c.01&&e[1]>t[1])return w(t,e).reverse();let n=e[0],r=e[1],i=t[0],a=t[1],c=i-n,l=a-r,u=0,d=1;for(let[e,t]of[[-c,n+24],[c,o+24-n],[-l,r+24],[l,s+24-r]]){if(Math.abs(e)\u003c1e-4){if(t\u003c0)return[];continue}let n=t/e;if(e\u003c0?u=Math.max(u,n):d=Math.min(d,n),u>d)return[]}i=n+c*d,a=r+l*d,n+=c*u,r+=l*u;let f=i-n,p=a-r,m=[[n,r]];if(Math.abs(f)\u003c.01||Math.abs(p)\u003c.01)return m.push([i,a]),m;let h=C?1.5:1.1,g=Math.max(Math.abs(f),Math.abs(p)),_=n,v=r;for(let e=h;e\u003cg;e+=h){let t=e/g;if(Math.abs(p)>Math.abs(f)){let e=r+p*t,i=n+Math.round(f*t/h)*h;e!==v&&m.push([_,e]),i!==_&&m.push([i,e]),_=i,v=e}else{let e=n+f*t,i=r+Math.round(p*t/h)*h;e!==_&&m.push([e,v]),i!==v&&m.push([e,i]),_=e,v=i}}return Math.abs(p)>Math.abs(f)?m.push([_,a],[i,a]):m.push([i,v],[i,a]),m},T=(e,t)=>{let n=[];for(let t=1;t\u003ce.length;t++)n.push(w(e[t-1],e[t]));return t&&n.push(w(e[e.length-1],e[0])),n},E=e=>{n.beginPath();let t=(e,t,r=!1)=>{let i=t[0]-e[0],a=t[1]-e[1],o=Math.hypot(i,a);if(o\u003c.01)return;let s=r?Math.min(C?.25:.1,o*.1):0;n.moveTo(e[0]+i*s/o,e[1]+a*s/o),n.lineTo(t[0]-i*s/o,t[1]-a*s/o)};for(let n of e){if(n.length\u003c2)continue;let e=n[0],r=n[n.length-1];Math.abs(r[0]-e[0])>.01&&Math.abs(r[1]-e[1])>.01||t(e,r)}if(n.stroke(),!C){n.beginPath();for(let t of e){if(t.length\u003c2)continue;let e=t[0],r=t[t.length-1];if(!(Math.abs(r[0]-e[0])\u003c.01||Math.abs(r[1]-e[1])\u003c.01)){n.moveTo(e[0],e[1]);for(let e=1;e\u003ct.length;e++)n.lineTo(t[e][0],t[e][1])}}n.stroke();return}n.beginPath();for(let n of e){if(n.length\u003c2)continue;let e=n[0][0]>n[n.length-1][0]||Math.abs(n[0][0]-n[n.length-1][0])\u003c.01&&n[0][1]>n[n.length-1][1]?[...n].reverse():n,r=e[0],i=e[e.length-1],a=i[0]-r[0],o=i[1]-r[1];if(Math.abs(a)\u003c.01||Math.abs(o)\u003c.01)continue;let s=Math.abs(o)>Math.abs(a)?`v`:`h`,c=r,l=r,u=``;for(let n=1;n\u003ce.length;n++){let r=e[n],i=Math.abs(r[0]-l[0])\u003c.01?`v`:`h`;u&&i!==u&&(u===s&&t(c,l,!0),c=l),l=r,u=i}u===s&&t(c,l,!0)}n.stroke()},D=(e,t=!1)=>E(T(e,t)),O=(e,t,r=!1)=>{let i=T(e,!0);n.beginPath(),n.moveTo(e[0][0],e[0][1]);for(let t=1;t\u003ce.length;t++)n.lineTo(e[t][0],e[t][1]);n.closePath(),n.fillStyle=t,n.fill();let a=r?i.filter((t,n)=>!(Math.abs(e[n][3])\u003c.01&&Math.abs(e[(n+1)%e.length][3])\u003c.01)):i;E(a)},k=(e,t,n=!1)=>{let r=S(e);r.length>=3&&O(r.map(e=>b(e[0],e[1],e[2])),t,n)};n.strokeStyle=`#f5f5f5`,n.lineWidth=1.2,n.globalAlpha=.9,D([b(-30,0,0),b(-30,0,3150)]),D([b(30,0,0),b(30,0,3150)]);for(let e=90;e\u003c3150;e+=180)D([b(-30,0,e),b(30,0,e)]);for(let e of v){let t=x-e.depth-1,n=3150-t;e.z=((e.baseZ-u-t)%n+n)%n+t}let A=e=>{let t=e.z+e.depth*.36,n=e.x+e.width*.5,r=e.height+16+36*.5,i=b(n,r,t);return{x:i[0],y:i[1],size:36*_(t),z:t,worldX:n,worldY:r,worldSize:36}};v.sort((e,t)=>t.z-e.z);for(let e of v){let{x:t,z:r,width:a,depth:c,height:l}=e;if(r+c\u003c=x)continue;C=e.i%5==0;let u=Math.abs(t+a*.5)\u003c340&&r>1100,d=Math.max(r,x),f=b(t,l,d),p=b(t+a,l,d),m=b(t,l,r+c),h=b(t+a,l,r+c),g=Math.min(f[0],p[0],m[0],h[0]),v=Math.max(f[0],p[0],m[0],h[0]),y=Math.min(f[1],p[1],m[1],h[1]);if(!(v\u003c-90||g>o+90||y>s+110)){if(n.globalAlpha=Math.min(1,(3150-r)/300),n.lineWidth=u?1.2:1,n.strokeStyle=u?`#fff`:r\u003c1500?`#f7f7f7`:`#bcbcbc`,k(t\u003c0?[[t+a,0,r],[t+a,0,r+c],[t+a,l,r+c],[t+a,l,r]]:[[t,0,r],[t,0,r+c],[t,l,r+c],[t,l,r]],`#111111`,!0),k([[t,0,r],[t+a,0,r],[t+a,l,r],[t,l,r]],`#111111`),k([[t,l,r],[t+a,l,r],[t+a,l,r+c],[t,l,r+c]],`#111111`),r>x&&r\u003c1e3&&e.i%12==0){let n=e=>D(e);if(e.i%9==0)for(let e=0;e\u003c3;e++){let i=t+a*.17,o=a*.55,s=r+c*.15+e*c*.11,u=l+5+e*4;O([b(i,u,s),b(i+o,u,s),b(i+o,u,s+c*.11),b(i,u,s+c*.11)],`#111`),n([b(i,u,s),b(i,u-4,s),b(i+o,u-4,s),b(i+o,u,s)])}else if(e.i%9==3){let e=t+a*.18,n=a*.44,i=r+c*.25,o=l+24;O([b(e,l,i),b(e+n,l,i),b(e+n,o,i),b(e,o,i)],`#111`),O([b(e,o,i),b(e+n,o,i),b(e+n,o,i+c*.38),b(e,o,i+c*.38)],`#111`)}}if(e.logo>=0){let{x:t,y:r,size:a,z:c,worldX:l,worldY:u,worldSize:d}=A(e);if(c\u003c=x)continue;if(n.globalAlpha=Math.max(0,Math.min(1,(2200-c)/600))*Math.min(1,(c-x)/80),t+a*.5>0&&t-a*.5\u003co&&r+a*.5>0&&r-a*.5\u003cs){n.imageSmoothingEnabled=!1;let o=Math.round(a),s=Math.round(t-o*.5),f=Math.round(r-o*.5),p=c+2,m=b(l,u,p),h=d*_(p);for(let o=2;o>0;o--){let s=o/2,c=Math.round(a+(h-a)*s),l=Math.round(t+(m[0]-t)*s-c*.5),u=Math.round(r+(m[1]-r)*s-c*.5);n.drawImage(i[e.logo].side,l,u,c,c)}n.drawImage(i[e.logo].sprite,s,f,o,o),n.imageSmoothingEnabled=!1}}}}e=u,n.globalAlpha=1,t.dataset.motionFrame=String(Number(t.dataset.motionFrame||0)+1),c=requestAnimationFrame(y)}return y(performance.now()),()=>{cancelAnimationFrame(c),p.disconnect()}}\nfunction mountPortfolioCity(canvas, source, useFallback) {\n  if (!canvas?.transferControlToOffscreen || typeof Worker !== 'function') return null;\n\n  const url = URL.createObjectURL(new Blob([source], { type: 'text/javascript' }));\n  let worker;\n  try {\n    worker = new Worker(url);\n  } catch {\n    URL.revokeObjectURL(url);\n    return null;\n  }\n\n  const project = canvas.closest('.llm-case');\n  const reduced = matchMedia('(prefers-reduced-motion: reduce)');\n  let stopped = false;\n  let visible = true;\n  let lastVisibility;\n  let lastMotion;\n  let lastInput = -Infinity;\n  const prioritiseScroll = () => {\n    const now = performance.now();\n    if (now - lastInput \u003c 50) return;\n    lastInput = now;\n    worker.postMessage({ scrolling: true });\n  };\n  const updateVisibility = () => {\n    const movingBetweenScreens = project?.dataset.llmTransition === 'true';\n    const display = visible && !document.hidden && !movingBetweenScreens;\n    if (display === lastVisibility && reduced.matches === lastMotion) return;\n    lastVisibility = display;\n    lastMotion = reduced.matches;\n    worker.postMessage({ visible: display, reduced: lastMotion });\n  };\n  const resize = () => worker.postMessage({\n    width: Math.round(canvas.clientWidth),\n    height: Math.round(canvas.clientHeight),\n    ratio: Math.min(window.devicePixelRatio || 1, 2),\n  });\n  const sizeObserver = new ResizeObserver(resize);\n  const visibilityObserver = new IntersectionObserver(([entry]) => {\n    visible = entry.isIntersecting;\n    updateVisibility();\n  });\n  const transitionObserver = new MutationObserver(updateVisibility);\n  const dispose = () => {\n    if (stopped) return;\n    stopped = true;\n    clearTimeout(deadline);\n    worker.terminate();\n    URL.revokeObjectURL(url);\n    sizeObserver.disconnect();\n    visibilityObserver.disconnect();\n    transitionObserver.disconnect();\n    document.removeEventListener('visibilitychange', updateVisibility);\n    window.removeEventListener('wheel', prioritiseScroll, true);\n    window.removeEventListener('touchmove', prioritiseScroll, true);\n    window.removeEventListener('scroll', prioritiseScroll);\n    reduced.removeEventListener('change', updateVisibility);\n  };\n  const fail = () => {\n    if (stopped) return;\n    dispose();\n    useFallback();\n  };\n  const deadline = setTimeout(fail, 1200);\n  worker.addEventListener('error', fail);\n  worker.addEventListener('message', ({ data }) => {\n    if (data.type === 'unavailable') {\n      fail();\n    } else if (data.type === 'ready') {\n      clearTimeout(deadline);\n      URL.revokeObjectURL(url);\n      try {\n        const surface = canvas.transferControlToOffscreen();\n        worker.postMessage({ surface, assetOrigin: location.origin }, [surface]);\n      } catch {\n        fail();\n        return;\n      }\n      resize();\n      updateVisibility();\n      sizeObserver.observe(canvas);\n      visibilityObserver.observe(canvas);\n      if (project) transitionObserver.observe(project, { attributes: true, attributeFilter: ['data-llm-transition'] });\n      document.addEventListener('visibilitychange', updateVisibility);\n      window.addEventListener('wheel', prioritiseScroll, { passive: true, capture: true });\n      window.addEventListener('touchmove', prioritiseScroll, { passive: true, capture: true });\n      window.addEventListener('scroll', prioritiseScroll, { passive: true });\n      reduced.addEventListener('change', updateVisibility);\n    } else if (data.type === 'geometry') {\n      canvas.dataset.logoCount = data.count;\n      canvas.dataset.logoNames = data.names;\n    } else if (data.type === 'painted') {\n      canvas.dataset.cityRenderer = 'worker';\n      if (data.frame) canvas.dataset.motionFrame=String(data.frame);\n      if (canvas.closest('[data-project-opening]') && canvas.nextElementSibling?.matches('img.pixel-city')) {\n        canvas.nextElementSibling.remove();\n      }\n    }\n  });\n  return dispose;\n}\nconst mobileCitySource=\"\\nconst requestFrame = typeof requestAnimationFrame === 'function'\\n  ? requestAnimationFrame.bind(self)\\n  : callback => setTimeout(() => callback(performance.now()), 16);\\n\\nfunction mount(t, origin) {\\n  const n = t.getContext('2d');\\n  if (!n) { postMessage({type:'unavailable'}); return; }\\n  const a = {matches:false};\\n  let o=0,s=0,c=0,l=0,u=0,e=0,frames=0,scrollingUntil=0,d=false;\\n  const i = [[`GPT-5.1`,`model_chatgpt5_2.Bf5yEw47.png`],[`Claude Sonnet 4.5`,`model_claude_2.BD5WZWcf.png`],[`Gemini 3 Pro`,`model_gemini_2.BCmkpLlD.png`],[`Grok 4`,`model_grok_2.CuMJXrdQ.png`],[`DeepSeek-V3`,`model_deepseek_2.B5uqTDT7.png`],[`Qwen3-235B-A22B`,`model_qwen_1.DLeaLVnZ.png`],[`PandaAI TQ-1`,`model_pandaTQ1_2.D7pBW2VY.png`],[`\u677e\u9f20 Quant`,`model_squirrel_1.Ctz4tzcw.png`],[`Doubao-Seed-1.6`,`model_Doubao_2.Dx2OoZ6E.png`]].map(([e,t])=>{let n=new OffscreenCanvas(1,1);n.width=n.height=72;let r=new OffscreenCanvas(1,1);r.width=r.height=72;const prepare=i=>{let t=new OffscreenCanvas(1,1);t.width=t.height=24;let a=t.getContext(`2d`);a.imageSmoothingQuality=`high`,e===`Qwen3-235B-A22B`&&(a.fillStyle=`#f7f5ff`,a.beginPath(),a.arc(12,12,11.5,0,Math.PI*2),a.fill()),a.drawImage(i,0,0,24,24);let o=a.getImageData(0,0,24,24).data,s=n.getContext(`2d`),c=r.getContext(`2d`),l=[0,0,0],u=0;for(let e=0;e\u003c24;e++)for(let t=0;t\u003c24;t++){let n=(e*24+t)*4,r=o[n],i=o[n+1],a=o[n+2];if(o[n+3]\u003c140)continue;l[0]+=r,l[1]+=i,l[2]+=a,u++;let d=[r,i,a].map(e=>Math.min(255,Math.round(e/16)*16)),f=e=>`rgb(${d.map(t=>Math.round(e>0?t+(255-t)*e:t*(1+e))).join(`,`)})`;s.fillStyle=f(0),s.fillRect(t*3,e*3,3,3),s.fillStyle=f(.14),s.fillRect(t*3,e*3,3,1),s.fillStyle=f(-.14),s.fillRect(t*3+2,e*3+1,1,2),s.fillStyle=f(-.08),s.fillRect(t*3,e*3+2,2,1),c.fillStyle=`#fff`,c.fillRect(t*3,e*3,3,3)}c.globalCompositeOperation=`source-in`,c.fillStyle=`rgb(${l.map(e=>Math.min(150,Math.round(e/Math.max(1,u)*.48+20))).join(`,`)})`,c.fillRect(0,0,72,72),c.globalCompositeOperation=`source-over`};fetch(origin+'/projects/llm/site/_nuxt/'+t)\\n      .then(response=>{if(!response.ok)throw Error('City sprite unavailable');return response.blob()})\\n      .then(blob=>createImageBitmap(blob))\\n      .then(image=>{try{prepare(image)}finally{image.close()}})\\n      .catch(()=>{});\\n      return {name:e,sprite:n,side:r}});\\nlet m=e=>{let t=Math.sin(e*73.17+14.8)*43758.5453;return t-Math.floor(t)},h=Array.from({length:112},(e,t)=>{let n=t%14,r=Math.floor(t/14),i=n\u003c7?-1:1,a=n%7,o=105+m(t+9)*85;return{i:t,x:i*(26+a*220+(i\u003c0?o:0))+i*m(t+80)*12,z:r*390+m(t+20)*65,width:o,depth:155+m(t+5)*65,height:35+m(t)*130,logo:-1}});[{x:-580,z:280,width:125,depth:160,height:155},{x:-380,z:40,width:170,depth:155,height:105},{x:-220,z:380,width:95,depth:130,height:150},{x:-120,z:140,width:94,depth:165,height:125},{x:35,z:80,width:170,depth:190,height:130},{x:210,z:320,width:165,depth:165,height:145},{x:410,z:40,width:220,depth:170,height:70}].forEach((e,t)=>h.push({...e,i:1e3+t,logo:-1}));for(let e=0;e\u003c18;e++)for(let t of[-1,1]){let n=1100+e*2+ +(t>0),r=100+m(n+3)*45;h.push({i:n,x:t\u003c0?-38-r-m(n+7)*8:38+m(n+7)*8,z:-170+e*195+m(n+11)*25,width:r,depth:210+m(n+13)*35,height:55+m(n+17)*65,logo:-1})}let g=Array.from({length:40},(e,t)=>{let n=t%4,r=20+n*87.5+Math.floor(t/4)*350,i=n>=2,a=n%2==0?-1:1,o=i?132:112;return{x:a*(i?150:92)-o*.5,z:r,width:o,depth:170+t%2*8,height:150+t%3*7}}),_={36:3,37:2,38:1,39:0};g.forEach((e,t)=>h.push({...e,i:2e3+t,logo:_[t]??t%i.length})),postMessage({type:'geometry',count:String(g.length),names:i.map(e=>e.name).join(', ')});let v=h.map(e=>({...e,baseZ:e.z}));function y(f){c=0;if(!d){l=0;return}if(f\u003cscrollingUntil&&f-l\u003c30){c=requestFrame(y);return}let m=l?Math.min(f-l,250):0;if(l=f,d&&!a.matches&&(u+=m*.16),o\u003c1||s\u003c1){c=requestFrame(y);return}n.clearRect(0,0,o,s);let h=o*.66,g=s*.56,_=e=>h/(e+220),b=(e,t,n)=>[o*.5+e*_(n),g+(210-t)*_(n),e,t,n],x=-208,S=e=>{let t=[];for(let n=0;n\u003ce.length;n++){let r=e[n],i=e[(n+e.length-1)%e.length],a=r[2]>=x;if(a!==i[2]>=x){let e=(x-i[2])/(r[2]-i[2]);t.push([i[0]+(r[0]-i[0])*e,i[1]+(r[1]-i[1])*e,x])}a&&t.push(r)}return t},C=!1,w=(e,t)=>{if(e[0]>t[0]||Math.abs(e[0]-t[0])\u003c.01&&e[1]>t[1])return w(t,e).reverse();let n=e[0],r=e[1],i=t[0],a=t[1],c=i-n,l=a-r,u=0,d=1;for(let[e,t]of[[-c,n+24],[c,o+24-n],[-l,r+24],[l,s+24-r]]){if(Math.abs(e)\u003c1e-4){if(t\u003c0)return[];continue}let n=t/e;if(e\u003c0?u=Math.max(u,n):d=Math.min(d,n),u>d)return[]}i=n+c*d,a=r+l*d,n+=c*u,r+=l*u;let f=i-n,p=a-r,m=[[n,r]];if(Math.abs(f)\u003c.01||Math.abs(p)\u003c.01)return m.push([i,a]),m;let h=C?1.5:1.1,g=Math.max(Math.abs(f),Math.abs(p)),_=n,v=r;for(let e=h;e\u003cg;e+=h){let t=e/g;if(Math.abs(p)>Math.abs(f)){let e=r+p*t,i=n+Math.round(f*t/h)*h;e!==v&&m.push([_,e]),i!==_&&m.push([i,e]),_=i,v=e}else{let e=n+f*t,i=r+Math.round(p*t/h)*h;e!==_&&m.push([e,v]),i!==v&&m.push([e,i]),_=e,v=i}}return Math.abs(p)>Math.abs(f)?m.push([_,a],[i,a]):m.push([i,v],[i,a]),m},T=(e,t)=>{let n=[];for(let t=1;t\u003ce.length;t++)n.push(w(e[t-1],e[t]));return t&&n.push(w(e[e.length-1],e[0])),n},E=e=>{n.beginPath();let t=(e,t,r=!1)=>{let i=t[0]-e[0],a=t[1]-e[1],o=Math.hypot(i,a);if(o\u003c.01)return;let s=r?Math.min(C?.25:.1,o*.1):0;n.moveTo(e[0]+i*s/o,e[1]+a*s/o),n.lineTo(t[0]-i*s/o,t[1]-a*s/o)};for(let n of e){if(n.length\u003c2)continue;let e=n[0],r=n[n.length-1];Math.abs(r[0]-e[0])>.01&&Math.abs(r[1]-e[1])>.01||t(e,r)}if(n.stroke(),!C){n.beginPath();for(let t of e){if(t.length\u003c2)continue;let e=t[0],r=t[t.length-1];if(!(Math.abs(r[0]-e[0])\u003c.01||Math.abs(r[1]-e[1])\u003c.01)){n.moveTo(e[0],e[1]);for(let e=1;e\u003ct.length;e++)n.lineTo(t[e][0],t[e][1])}}n.stroke();return}n.beginPath();for(let n of e){if(n.length\u003c2)continue;let e=n[0][0]>n[n.length-1][0]||Math.abs(n[0][0]-n[n.length-1][0])\u003c.01&&n[0][1]>n[n.length-1][1]?[...n].reverse():n,r=e[0],i=e[e.length-1],a=i[0]-r[0],o=i[1]-r[1];if(Math.abs(a)\u003c.01||Math.abs(o)\u003c.01)continue;let s=Math.abs(o)>Math.abs(a)?`v`:`h`,c=r,l=r,u=``;for(let n=1;n\u003ce.length;n++){let r=e[n],i=Math.abs(r[0]-l[0])\u003c.01?`v`:`h`;u&&i!==u&&(u===s&&t(c,l,!0),c=l),l=r,u=i}u===s&&t(c,l,!0)}n.stroke()},D=(e,t=!1)=>E(T(e,t)),O=(e,t,r=!1)=>{let i=T(e,!0);n.beginPath(),n.moveTo(e[0][0],e[0][1]);for(let t=1;t\u003ce.length;t++)n.lineTo(e[t][0],e[t][1]);n.closePath(),n.fillStyle=t,n.fill();let a=r?i.filter((t,n)=>!(Math.abs(e[n][3])\u003c.01&&Math.abs(e[(n+1)%e.length][3])\u003c.01)):i;E(a)},k=(e,t,n=!1)=>{let r=S(e);r.length>=3&&O(r.map(e=>b(e[0],e[1],e[2])),t,n)};n.strokeStyle=`#f5f5f5`,n.lineWidth=1.2,n.globalAlpha=.9,D([b(-30,0,0),b(-30,0,3150)]),D([b(30,0,0),b(30,0,3150)]);for(let e=90;e\u003c3150;e+=180)D([b(-30,0,e),b(30,0,e)]);for(let e of v){let t=x-e.depth-1,n=3150-t;e.z=((e.baseZ-u-t)%n+n)%n+t}let A=e=>{let t=e.z+e.depth*.36,n=e.x+e.width*.5,r=e.height+16+36*.5,i=b(n,r,t);return{x:i[0],y:i[1],size:36*_(t),z:t,worldX:n,worldY:r,worldSize:36}};v.sort((e,t)=>t.z-e.z);for(let e of v){let{x:t,z:r,width:a,depth:c,height:l}=e;if(r+c\u003c=x)continue;C=e.i%5==0;let u=Math.abs(t+a*.5)\u003c340&&r>1100,d=Math.max(r,x),f=b(t,l,d),p=b(t+a,l,d),m=b(t,l,r+c),h=b(t+a,l,r+c),g=Math.min(f[0],p[0],m[0],h[0]),v=Math.max(f[0],p[0],m[0],h[0]),y=Math.min(f[1],p[1],m[1],h[1]);if(!(v\u003c-90||g>o+90||y>s+110)){if(n.globalAlpha=Math.min(1,(3150-r)/300),n.lineWidth=u?1.2:1,n.strokeStyle=u?`#fff`:r\u003c1500?`#f7f7f7`:`#bcbcbc`,k(t\u003c0?[[t+a,0,r],[t+a,0,r+c],[t+a,l,r+c],[t+a,l,r]]:[[t,0,r],[t,0,r+c],[t,l,r+c],[t,l,r]],`#111111`,!0),k([[t,0,r],[t+a,0,r],[t+a,l,r],[t,l,r]],`#111111`),k([[t,l,r],[t+a,l,r],[t+a,l,r+c],[t,l,r+c]],`#111111`),r>x&&r\u003c1e3&&e.i%12==0){let n=e=>D(e);if(e.i%9==0)for(let e=0;e\u003c3;e++){let i=t+a*.17,o=a*.55,s=r+c*.15+e*c*.11,u=l+5+e*4;O([b(i,u,s),b(i+o,u,s),b(i+o,u,s+c*.11),b(i,u,s+c*.11)],`#111`),n([b(i,u,s),b(i,u-4,s),b(i+o,u-4,s),b(i+o,u,s)])}else if(e.i%9==3){let e=t+a*.18,n=a*.44,i=r+c*.25,o=l+24;O([b(e,l,i),b(e+n,l,i),b(e+n,o,i),b(e,o,i)],`#111`),O([b(e,o,i),b(e+n,o,i),b(e+n,o,i+c*.38),b(e,o,i+c*.38)],`#111`)}}if(e.logo>=0){let{x:t,y:r,size:a,z:c,worldX:l,worldY:u,worldSize:d}=A(e);if(c\u003c=x)continue;if(n.globalAlpha=Math.max(0,Math.min(1,(2200-c)/600))*Math.min(1,(c-x)/80),t+a*.5>0&&t-a*.5\u003co&&r+a*.5>0&&r-a*.5\u003cs){n.imageSmoothingEnabled=!1;let o=Math.round(a),s=Math.round(t-o*.5),f=Math.round(r-o*.5),p=c+2,m=b(l,u,p),h=d*_(p);for(let o=2;o>0;o--){let s=o/2,c=Math.round(a+(h-a)*s),l=Math.round(t+(m[0]-t)*s-c*.5),u=Math.round(r+(m[1]-r)*s-c*.5);n.drawImage(i[e.logo].side,l,u,c,c)}n.drawImage(i[e.logo].sprite,s,f,o,o),n.imageSmoothingEnabled=!1}}}}e=u,n.globalAlpha=1,frames+=1,(frames===1||frames%8===0)&&postMessage({type:'painted',frame:frames}),c=requestFrame(y)}\\n  return data => {\\n    if (data.scrolling) scrollingUntil=performance.now()+160;\\n    if (data.width>0 && data.height>0) {\\n      o=data.width;\\n      s=data.height;\\n      t.width=Math.round(o*data.ratio);\\n      t.height=Math.round(s*data.ratio);\\n      n.setTransform(data.ratio,0,0,data.ratio,0,0);\\n      n.imageSmoothingEnabled=false;\\n      n.lineJoin='miter';\\n      n.lineCap='butt';\\n    }\\n    if (typeof data.visible==='boolean') {\\n      d=data.visible;\\n      a.matches=data.reduced;\\n    }\\n    if (d && !c && o>0 && s>0) c=requestFrame(y);\\n  };\\n}\\nlet receive;\\nonmessage=({data})=>{\\n  if (data.surface) receive=mount(data.surface,data.assetOrigin);\\n  else receive?.(data);\\n};\\ntry {\\n  postMessage({type:new OffscreenCanvas(1,1).getContext('2d')&&typeof createImageBitmap==='function'\\n    ?'ready':'unavailable'});\\n} catch { postMessage({type:'unavailable'}); }\\n\";\n\nfunction t(canvas) {\n  let fallback;\n  const enableFallback=()=>{\n    if (!fallback) {\n      try { fallback=fallbackCity(canvas); } catch {}\n    }\n  };\n  const stop=mountPortfolioCity(canvas,mobileCitySource,enableFallback);\n  if (!stop) enableFallback();\n  return () => { stop?.(); fallback?.(); };\n}\nexport {t};\n" : text).replace(/(\b(?:from|import)\s*)(["'])(\.[^"']+)\2/g,
    (match, prefix, quote, path) => `${prefix}${quote}${new URL(path, moduleURL).href}${quote}`);
  // Vite's dependency preloader resolves against the original module URL.
  return source.replace('import.meta.resolve?import.meta.resolve(e):new URL(e,import.meta.url).href',
    `new URL(e,${JSON.stringify(moduleURL)}).href`);
}
async function recoverStalledPortfolioEntry(archive, response) {
  const started = () => Boolean(window.__portfolioNormalBoot);
  let delay;
  let timeout;
  let claimed = false;
  const backup = new AbortController();
  const read = async pending => {
    const original = await pending;
    if (started() || !original?.ok) throw new Error('Early entry no longer available');
    const bytes = await verifyPortfolioBytes(await original.arrayBuffer(), archive.digest);
    if (started()) throw new Error('Early entry changed');
    const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
    return new Response(stream).json();
  };
  try {
    const original = response.then(result => started() ? null : result?.clone());
    const attempts = [read(original)];
    if (location.pathname.startsWith('/projects/')) {
      try {
        const prepared = sessionStorage.getItem('portfolio-prepared-project:' + archive.path);
        if (prepared?.startsWith(archive.digest + ':')) {
          const encoded = prepared.slice(archive.digest.length + 1);
          const bytes = Uint8Array.fromBase64?.(encoded) ?? Uint8Array.from(atob(encoded), char => char.charCodeAt(0));
          attempts.push(read(new Response(bytes)));
        }
      } catch {}
    }
    if (archive.reserve) {
      const alternate = new Promise(resolve => { delay = setTimeout(resolve, 1750); }).then(() => {
        if (started()) return null;
        timeout = setTimeout(() => backup.abort(), 5000);
        return fetch(archive.reserve, {
          priority:'high', credentials:'omit', referrerPolicy:'no-referrer', signal:backup.signal,
        });
      });
      attempts.push(read(alternate));
    }
    const {html, sources} = await Promise.any(attempts);
    if (typeof html !== 'string' || !sources || started()) return;
    const modules = new Set(Array.from(html.matchAll(/<script\b[^>]*\btype="module"[^>]*\bsrc="([^"]+)"/gi),
      match => match[1]));
    if (!modules.size || [...modules].some(url => typeof sources[url] !== 'string')) return;
    const assets = Object.entries(sources).map(([url, text]) => ({
      url, text, source:'archive-recovery',
      kind:modules.has(url) ? 'module' : url.split('?')[0].endsWith('.css') ? 'style' : 'dependency',
    }));
    // The complete entry wins if it arrives while the archive is being verified.
    if (started()) return;
    window.__portfolioNormalBoot = true;
    claimed = true;
    if (await mountColdDocument(html, Promise.resolve(assets))) claimed = false;
  } catch {
    // Let the normal entry handle a cancelled or incomplete recovery transfer.
  } finally {
    if (claimed) delete window.__portfolioNormalBoot;
    clearTimeout(delay);
    clearTimeout(timeout);
    backup.abort();
  }
}
async function collectPortfolioBytes(response, beforeRead) {
  const reader = response.body.getReader();
  const chunks = [];
  let length = 0;
  while (true) {
    beforeRead(length);
    const next = await reader.read();
    if (next.done) break;
    chunks.push(next.value);
    length += next.value.byteLength;
  }
  const bytes = new Uint8Array(length);
  let position = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, position);
    position += chunk.byteLength;
  }
  return bytes;
}

async function readPortfolioEntry(url) {
  // A response can send its headers and then stop delivering the HTML body.
  // Keep the first attempt while bytes are arriving, and retry a stuck transfer once.
  for (const cache of ['default', 'reload']) {
    const controller = new AbortController();
    let timeout;
    const arm = delay => {
      clearTimeout(timeout);
      timeout = setTimeout(() => controller.abort(), delay);
    };

    try {
      arm(cache === 'reload' ? 10000 : 4500);
      const response = await fetch(url, {
        cache,
        signal: controller.signal,
        priority: 'high',
      });
      if (!response.ok) throw new Error('Portfolio document unavailable');
      return await collectPortfolioBytes(response, () => arm(cache === 'reload' ? 6500 : 3500));
    } catch (error) {
      if (cache === 'reload') throw error;
    } finally {
      clearTimeout(timeout);
    }
  }
}

async function readPortfolioPack(pack, signal, expected) {
  const chunks = await Promise.all(Array.from({ length: pack.parts }, async (_, index) => {
    const url = new URL(pack.path + index + '.bin', location.origin);
    for (const cache of ['default', 'reload']) {
      const controller = new AbortController();
      const abort = () => controller.abort();
      signal.addEventListener('abort', abort, { once: true });
      let idle;
      const arm = delay => {
        clearTimeout(idle);
        idle = setTimeout(abort, delay);
      };
      try {
        if (signal.aborted) throw signal.reason;
        arm(cache === 'reload' ? 3900 : 2600);
        const response = await fetch(url, { cache, signal: controller.signal, priority: 'high' });
        if (!response.ok) throw new Error('Portfolio part unavailable');
        return await collectPortfolioBytes(response, () => arm(2300));
      } catch (error) {
        if (cache === 'reload' || signal.aborted) throw error;
      } finally {
        clearTimeout(idle);
        signal.removeEventListener('abort', abort);
      }
    }
  }));
  const stream = new Blob(chunks).stream().pipeThrough(new DecompressionStream('gzip'));
  return verifyPortfolioBytes(await new Response(stream).arrayBuffer(), expected);
}

async function racePortfolioBytes(input, mirror, expected, hedgeDelay = 650, pack, signal, archiveSize = 0, reserve,
                                  sameOriginHedge = 2300, noteProgress) {
  const primary = new AbortController();
  const backup = new AbortController();
  const split = new AbortController();
  const cancel = () => {
    primary.abort();
    backup.abort();
    split.abort();
  };
  signal?.addEventListener('abort', cancel, {once:true});
  let launchBackup;
  const headStart = new Promise(resolve => { launchBackup = resolve; });
  const started = performance.now();
  let firstOriginData;
  let lastOriginProgress;
  let originBytes = 0;
  let hedge;
  const startBackup = () => {
    const now = performance.now();
    const elapsed = now - started;
    if (archiveSize && originBytes && now - lastOriginProgress < 900 && elapsed < 6800) {
      // Measure from the first received bytes so DNS and headers do not distort the throughput estimate.
      const observed = now - firstOriginData.at;
      const received = originBytes - firstOriginData.bytes;
      const remaining = received ? (archiveSize - originBytes) * observed / received : Infinity;
      const finishingSoon = reserve
        ? observed < 450 || remaining <= 2700
        : elapsed < 3000 || originBytes / elapsed * 6800 >= archiveSize;
      if (finishingSoon) {
        hedge = setTimeout(startBackup, 650);
        return;
      }
    }
    launchBackup();
  };
  hedge = setTimeout(startBackup, hedgeDelay);
  const deadline = setTimeout(() => {
    primary.abort();
    backup.abort();
    split.abort();
  }, 12000);
  let splitTimer;
  let reserveTimer;
  let lastProgress = 0;

  async function verify(url, options, controller, source) {
    let idle;
    const arm = delay => {
      clearTimeout(idle);
      idle = setTimeout(() => controller.abort(), delay);
    };
    try {
      arm(5500);
      let response;
      const queued = source === 'origin' && globalThis.__portfolioEarlyArchiveParts?.get(url.url);
      const early = queued || globalThis.__portfolioEarlyArchive;
      if (early?.url === url.url) {
        if (queued) globalThis.__portfolioEarlyArchiveParts.delete(url.url);
        else delete globalThis.__portfolioEarlyArchive;
        clearTimeout(early.deadline);
        const cancelEarly = () => early.controller.abort();
        controller.signal.addEventListener('abort', cancelEarly, {once:true});
        if (controller.signal.aborted) cancelEarly();
        response = await early.response;
      }
      if (!response) {
        controller.signal.throwIfAborted();
        response = await fetch(url, { ...options, signal: controller.signal });
      }
      if (!response.ok) throw new Error('Portfolio resource unavailable');
      const bytes = await verifyPortfolioBytes(await collectPortfolioBytes(response, length => {
        lastProgress = performance.now();
        if (length) noteProgress?.();
        if (source === 'origin') {
          if (length && !firstOriginData) firstOriginData = {at:lastProgress, bytes:length};
          lastOriginProgress = lastProgress;
          originBytes = length;
        }
        arm(4000);
      }), expected);
      return { bytes, source };
    } finally {
      clearTimeout(idle);
    }
  }

  try {
    signal?.throwIfAborted();
    const original = verify(input, {}, primary, 'origin').catch(error => {
      launchBackup();
      throw error;
    });
    const backupOptions = {
      mode: 'cors', credentials: 'omit', referrerPolicy: 'no-referrer',
    };
    const alternate = headStart.then(() => {
      if (!reserve) return verify(mirror, backupOptions, backup, 'mirror');
      let startOrigin;
      const originReady = new Promise(resolve => {
        startOrigin = resolve;
        reserveTimer = setTimeout(resolve, sameOriginHedge);
      });
      const secondary = verify(reserve, backupOptions, backup, 'mirror').catch(error => {
        clearTimeout(reserveTimer);
        startOrigin();
        throw error;
      });
      return Promise.any([secondary, originReady.then(() => verify(mirror, backupOptions, backup, 'mirror'))]);
    });
    const choices = [original, alternate];
    if (pack && typeof DecompressionStream === 'function') {
      const wait = new Promise(resolve => {
        const started = performance.now();
        const check = () => {
          const now = performance.now();
          // A healthy transfer gets to finish without competing with its own parts.
          if (now - lastProgress < 450 && now - started < 2100) {
            splitTimer = setTimeout(check, 450);
          } else {
            resolve();
          }
        };
        splitTimer = setTimeout(check, archiveSize ? 3000 : 1250);
      });
      choices.push(wait.then(async () => ({
        bytes: await readPortfolioPack(pack, split.signal, expected), source: 'segments',
      })));
    }
    return await Promise.any(choices);
  } finally {
    clearTimeout(hedge);
    clearTimeout(deadline);
    clearTimeout(splitTimer);
    clearTimeout(reserveTimer);
    signal?.removeEventListener('abort', cancel);
    cancel();
  }
}
function prepareColdAssets(resources, transfer, signal) {
  return Promise.all(resources.map(async resource => {
    if (resource.text !== undefined) return {...resource, source:'inline'};
    try {
      const {bytes, source} = await transfer(resource.url, resource.mirror, resource.digest, 350, resource.pack, signal);
      return {...resource, text:new TextDecoder().decode(bytes), source};
    } catch {
      return resource;
    }
  }));
}

function fetchStartupResource(resource, transfer, signal, prefer = true) {
  const preferred = prefer && resource.preferred;
  const sameOriginFirst = preferred && (resource.originFirst || (resource.safariOriginFirst &&
    navigator.userAgent.includes('Safari') && !/Chrom(?:e|ium)|Android/i.test(navigator.userAgent)));
  const request = new Request(sameOriginFirst ? resource.path : preferred || resource.path, {
    priority: 'high', credentials: 'omit', referrerPolicy: 'no-referrer',
  });
  const project = location.pathname.startsWith('/projects/') &&
    /^\/__entries\/(panda-|llm-|taskboard-|tqx-startup)/.test(resource.path);
  const fetchWhole = (requestSignal, noteProgress) => {
    if (project && preferred) {
      return transfer(new Request(resource.path, {priority:'high'}), preferred,
        resource.digest, 0, resource.pack, requestSignal)
        .catch(error => {
          if (!resource.reserve || requestSignal?.aborted) throw error;
          return transfer(new Request(resource.reserve), undefined, resource.digest, 0, undefined, requestSignal);
        });
    }
    return transfer(request,
    sameOriginFirst ? preferred : preferred ? resource.path : resource.mirror,
    resource.digest, preferred ? resource.hedgeDelay ?? 1500 : 350, resource.pack, requestSignal,
    preferred ? resource.size : 0, preferred ? resource.reserve : undefined,
    preferred ? resource.sameOriginHedge : undefined, noteProgress)
      .then(result => preferred && !sameOriginFirst && result.source === 'origin' ? {...result, source:'preferred'} : result);
  };
  const primaryParts = resource.parts && (!resource.partsChromiumOnly || /Chrom(?:e|ium)/.test(navigator.userAgent));
  const partsDelay = project && resource.parts ? 700 : primaryParts ? resource.partsDelay ?? 0 : resource.alternatePartsDelay ?? 0;
  const usesParts = resource.parts && (primaryParts || partsDelay);
  return preferred && usesParts
    ? fetchStartupParts(resource, transfer, signal, fetchWhole, sameOriginFirst || partsDelay ? 0 : 2600, partsDelay)
    : fetchWhole(signal);
}

async function fetchStartupParts(resource, transfer, signal, fetchWhole, wholeDelay, partsDelay) {
  signal?.throwIfAborted();
  const parts = new AbortController();
  const whole = new AbortController();
  const cancel = () => {
    parts.abort();
    whole.abort();
  };
  signal?.addEventListener('abort', cancel, {once:true});
  let startWhole, fallbackTimer;
  let startParts, partTimer;
  const openedAt = performance.now();
  let lastWholeProgress = openedAt;
  const noteProgress = partsDelay ? () => { lastWholeProgress = performance.now(); } : undefined;
  const partStart = partsDelay ? new Promise(resolve => {
    startParts = resolve;
    function check() {
      const now = performance.now();
      if (now - lastWholeProgress < 700 && now - openedAt < 5500) {
        partTimer = setTimeout(check, 450);
      } else {
        resolve();
      }
    }
    partTimer = setTimeout(check, partsDelay);
  }) : Promise.resolve();
  const fallback = new Promise(resolve => {
    startWhole = resolve;
    fallbackTimer = setTimeout(resolve, wholeDelay);
  }).then(() => fetchWhole(whole.signal, noteProgress)).catch(error => {
    startParts?.();
    throw error;
  });

  const assembled = partStart.then(() => {
    parts.signal.throwIfAborted();
    let offset = 0;
    return Promise.all(resource.parts.map(part => {
      const start = offset;
      offset += part.size;
      return resource.rangeParts
        ? fetchRangedStartupPart(resource, part, start, transfer, parts.signal)
        : fetchStartupPart(part, transfer, parts.signal);
    }));
  }).then(async fragments => {
    const archive = new Uint8Array(resource.size);
    let offset = 0;
    for (const fragment of fragments) {
      const bytes = new Uint8Array(fragment.bytes);
      archive.set(bytes, offset);
      offset += bytes.length;
    }
    if (offset !== archive.length) throw new Error('Incomplete portfolio startup archive');
    return {
      bytes:await verifyPortfolioBytes(archive.buffer, resource.digest),
      source:fragments.some(fragment => fragment.source === 'range') ? 'range-parts' : 'parts',
    };
  }).catch(error => {
    startWhole();
    throw error;
  });

  try {
    return await Promise.any([assembled, fallback]);
  } finally {
    clearTimeout(fallbackTimer);
    clearTimeout(partTimer);
    signal?.removeEventListener('abort', cancel);
    cancel();
    startParts?.();
  }
}

async function fetchRangedStartupPart(resource, part, start, transfer, signal) {
  signal.throwIfAborted();
  const mirrors = part.preferred ? new AbortController() : null;
  const local = new AbortController();
  const cancel = () => {
    mirrors?.abort();
    local.abort();
  };
  signal.addEventListener('abort', cancel, {once:true});
  let launchMirror, timer;
  const mirror = mirrors && new Promise(resolve => {
    launchMirror = resolve;
    timer = setTimeout(resolve, 750);
  }).then(() => fetchStartupPart(part, transfer, mirrors.signal));
  const localDeadline = setTimeout(() => local.abort(), 4800);
  const end = start + part.size - 1;
  const range = fetch(resource.path, {
    priority:'high', credentials:'omit', referrerPolicy:'no-referrer', signal:local.signal,
    headers:{Range:'bytes=' + start + '-' + end},
  }).then(async response => {
    if (response.status !== 206 ||
        response.headers.get('Content-Range') !== 'bytes ' + start + '-' + end + '/' + resource.size) {
      throw new Error('Portfolio startup range unavailable');
    }
    return {bytes:await verifyPortfolioBytes(await response.arrayBuffer(), part.digest), source:'range'};
  }).catch(error => {
    launchMirror?.();
    throw error;
  });
  try {
    return await (mirror ? Promise.any([range, mirror]) : range);
  } finally {
    clearTimeout(timer);
    clearTimeout(localDeadline);
    cancel();
    launchMirror?.();
    signal.removeEventListener('abort', cancel);
  }
}

async function fetchStartupPart(part, transfer, signal) {
  const options = {priority:'high', credentials:'omit', referrerPolicy:'no-referrer'};
  const request = new Request(part.preferred, options);
  const alternate = part.localFirst ? part.local : part.failover;
  if (!part.local) {
    return transfer(request, alternate, part.digest, 1150, undefined, signal, part.size, part.reserve, 950);
  }

  signal.throwIfAborted();
  const mirrors = new AbortController();
  const fallback = new AbortController();
  const cancel = () => {
    mirrors.abort();
    fallback.abort();
  };
  signal.addEventListener('abort', cancel, {once:true});
  const fallbackURL = part.localFirst ? part.failover : part.local;
  let startFallback, fallbackTimer, fallbackDeadline;
  const delayed = new Promise(resolve => {
    startFallback = resolve;
    fallbackTimer = setTimeout(resolve, 2000);
  }).then(async () => {
    fallback.signal.throwIfAborted();
    fallbackDeadline = setTimeout(() => fallback.abort(), 5500);
    const response = await fetch(fallbackURL, {...options, signal:fallback.signal});
    if (!response.ok) throw new Error('Portfolio startup part unavailable');
    return {bytes:await verifyPortfolioBytes(await response.arrayBuffer(), part.digest)};
  });
  const direct = transfer(request, alternate, part.digest,
    1150, undefined, mirrors.signal, part.size, part.reserve, 950).catch(error => {
      startFallback();
      throw error;
    });
  try {
    return await Promise.any([direct, delayed]);
  } finally {
    clearTimeout(fallbackTimer);
    clearTimeout(fallbackDeadline);
    signal.removeEventListener('abort', cancel);
    cancel();
  }
}

function preparePortfolioPandaFrame(resource) {
  const pending = window.__portfolioPandaSource ??= fetchStartupResource(resource, racePortfolioBytes)
    .then(({bytes}) => new TextDecoder().decode(bytes));
  pending.catch(() => {});
}

function prepareMotionViewportClips(resource) {
  if (!resource || window.__portfolioMotionViewportRequest || typeof DecompressionStream !== 'function' ||
      !navigator.userAgent.includes('Safari') || /Chrome|Chromium|Edg/i.test(navigator.userAgent)) return;
  window.__portfolioMotionViewportRequest = fetchStartupResource(resource, racePortfolioBytes)
    .then(({bytes}) => {
      const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
      return new Response(stream).json();
    })
    .then(clips => { window.__portfolioMotionViewportClips = clips; })
    .catch(() => { delete window.__portfolioMotionViewportRequest; });
}

const homeArchiveSessionKey = 'portfolio-home-startup-bytes';

function canUseHomeArchiveSession(archive) {
  return archive.path.startsWith('/__entries/home-') && navigator.userAgent.includes('Safari') &&
    !/Chrome|Chromium|Edg|Android/i.test(navigator.userAgent);
}

async function readProjectArchive(archive, verify) {
  if (location.pathname.startsWith('/projects/')) {
    try {
      const saved = sessionStorage.getItem('portfolio-prepared-project:' + archive.path) ?? sessionStorage.getItem('portfolio-prepared-project');
      if (saved?.startsWith(archive.digest + ':')) {
        const encoded = saved.slice(archive.digest.length + 1);
        const bytes = Uint8Array.fromBase64?.(encoded) ?? Uint8Array.from(atob(encoded), char => char.charCodeAt(0));
        return {bytes:await verify(bytes.buffer, archive.digest), source:'prepared-session'};
      }
    } catch {}
  }
  if (canUseHomeArchiveSession(archive)) {
    try {
      const saved = sessionStorage.getItem(homeArchiveSessionKey);
      if (saved?.startsWith(archive.digest + ':')) {
        const encoded = saved.slice(archive.digest.length + 1);
        const bytes = Uint8Array.fromBase64?.(encoded) ?? Uint8Array.from(atob(encoded), char => char.charCodeAt(0));
        return {bytes:await verify(bytes.buffer, archive.digest), source:'session'};
      }
    } catch {}
  }
  if (!window.caches) return null;
  try {
    const key = new URL(archive.path, location.origin);
    const pending = caches.match(key, {cacheName: projectArchiveCache});
    let deadline;
    const response = await (location.pathname.startsWith('/projects/')
      ? Promise.race([pending, new Promise(resolve => { deadline = setTimeout(resolve, 100); })])
          .finally(() => clearTimeout(deadline))
      : pending);
    if (response?.headers.get('X-Portfolio-Archive') !== archive.digest) return null;
    return {bytes:await verify(await response.arrayBuffer(), archive.digest), source:'prepared'};
  } catch { return null; }
}

function rememberVerifiedHomeArchive(archive, bytes, source) {
  if (source === 'prepared' || source === 'session' || !archive.path.startsWith('/__entries/home-')) return;
  const markReady = () => {
    try { sessionStorage.setItem(archive.path,archive.digest); } catch {}
  };
  // In WebKit a new document can keep its tab session while losing CacheStorage.
  if (canUseHomeArchiveSession(archive)) {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const encoded = reader.result.slice(reader.result.indexOf(',') + 1);
        sessionStorage.setItem(homeArchiveSessionKey, archive.digest + ':' + encoded);
        markReady();
      } catch {}
    };
    reader.readAsDataURL(new Blob([bytes], {type:'application/gzip'}));
  }
  if (!window.caches) return;
  const key = new URL(archive.path, location.origin);
  const response = new Response(bytes, {headers:{'X-Portfolio-Archive':archive.digest}});
  void caches.open(projectArchiveCache)
    .then(cache => cache.put(key,response))
    .then(markReady)
    .catch(() => {});
}

function raceColdStartup(entry, assets, archive, resources, transfer, verify, standardTransfer, archiveDelay) {
  let ready = false;
  const archiveTransfer = new AbortController();
  const standard = Promise.all([entry, assets]).then(([html, assets]) => ({html, assets}));
  const verified = standard.then(delivery => {
    if (delivery.assets.some(asset => asset.text === undefined)) {
      throw new Error('Project startup needs the archive');
    }
    ready = true;
    archiveTransfer.abort();
    return delivery;
  });
  const unpack = async (bytes, source) => {
    const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
    const delivery = await new Response(stream).json();
    if (typeof delivery.html !== 'string') throw new Error('Missing original project document');
    const assets = resources.map(resource => {
      const text = delivery.sources[resource.url];
      if (typeof text !== 'string') throw new Error('Missing original project resource');
      return {...resource, text, source:`archive-${source}`};
    });
    return {html:delivery.html, assets};
  };
  const packaged = new Promise(resolve => setTimeout(resolve, archiveDelay)).then(async () => {
    if (ready) throw new Error('Project startup already available');
    const {bytes, source} = await readProjectArchive(archive, verify) ??
      await fetchStartupResource(archive, transfer, archiveTransfer.signal);
    const delivery = await unpack(bytes, source);
    rememberVerifiedHomeArchive(archive, bytes, source);
    standardTransfer.abort();
    return delivery;
  });
  return Promise.any([verified, packaged]).catch(() => standard);
}
function installPortfolioPandaScan(resource) {
  if (window.__portfolioPandaScan) return;
  let pending;
  window.__portfolioPandaScan = () => pending ??= prepareSharedPandaScan(resource, racePortfolioBytes);
}

async function prepareSharedPandaScan(resource, transfer) {
  if (typeof DecompressionStream !== 'function') return null;
  const urls = new Map();
  try {
    const {bytes} = await fetchStartupResource(resource, transfer);
    const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
    const modules = await new Response(stream).json();
    const build = path => {
      if (urls.has(path)) return urls.get(path);
      const source = modules[path];
      if (typeof source !== 'string') throw new Error('Missing scan module');
      const url = new URL(path, location.origin);
      const rewritten = source.replace(/(\b(?:from|import)\s*)(["'])(\.\/[^"']+)\2/g,
        (match, prefix, quote, relative) => `${prefix}${quote}${build(new URL(relative, url).pathname)}${quote}`);
      const objectUrl = URL.createObjectURL(new Blob([rewritten], {type:'text/javascript'}));
      urls.set(path, objectUrl);
      return objectUrl;
    };
    return build('/panda-original/scanning-hero.js');
  } catch {
    for (const url of urls.values()) URL.revokeObjectURL(url);
    return null;
  }
}
function preparePortfolioTqxHome(snapshot) {
  const pending = window.__portfolioTqxHome;
  if (pending?.digest === snapshot.digest) return pending.release;

  const release = (async () => {
    if (typeof DecompressionStream !== 'function') throw new Error('TQX snapshot requires gzip');
    const canonical = new URL(snapshot.path, location.href);
    canonical.searchParams.set('v', snapshot.digest.slice(0, 16));
    const url = snapshot.preferred || canonical;
    const original = new Request(url, {priority:'high', credentials:'omit', referrerPolicy:'no-referrer'});
    const {bytes} = await racePortfolioBytes(original, canonical, snapshot.digest,
      320, null, null, 0, snapshot.reserve);
    const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
    const release = await new Response(stream).json();
    let document = release.html;
    for (const [source, image] of Object.entries(release.artwork)) {
      document = document.replaceAll(` src="${source}"`, ` src="${image}"`)
        .replaceAll(` srcset="${source}"`, ` srcset="${image}"`);
    }
    return {html:document, artwork:release.artwork};
  })();
  window.__portfolioTqxHome = {digest:snapshot.digest, release};
  release.catch(() => {
    if (window.__portfolioTqxHome?.release === release) delete window.__portfolioTqxHome;
  });
  return release;
}
const projectArchiveCache = 'portfolio-project-startup-v1';

function warmPortfolioMobileReference(reference, navigationSignal) {
  if (!reference || navigationSignal?.aborted || window.__portfolioPreparedPandaReference) return;
  const controller = new AbortController();
  const abort = () => controller.abort();
  navigationSignal?.addEventListener('abort', abort, {once:true});
  const deadline = setTimeout(abort, 4300);
  const request = new Request(new URL(reference.path, location.origin), {
    priority:'low', credentials:'omit', referrerPolicy:'no-referrer',
  });
  const pending = racePortfolioBytes(request, reference.preferred, reference.digest, 900,
    null, controller.signal, 0, reference.reserve)
    .then(({bytes}) => bytes)
    .finally(() => {
      clearTimeout(deadline);
      navigationSignal?.removeEventListener('abort', abort);
    });
  window.__portfolioPreparedPandaReference = pending;
  pending.catch(() => {
    if (window.__portfolioPreparedPandaReference === pending) {
      delete window.__portfolioPreparedPandaReference;
    }
  });
}

async function primeProjectArchive(archive, signal) {
  if (!window.caches || !archive?.preferred) return;
  const key = new URL(archive.path, location.origin);
  const stored = await caches.match(key, {cacheName: projectArchiveCache});
  signal.throwIfAborted();
  if (stored?.headers.get('X-Portfolio-Archive') !== archive.digest) {
    const deadline = AbortSignal.any?.([signal, AbortSignal.timeout(5500)]) ?? signal;
    const response = await fetch(archive.preferred, {
      priority: 'low', credentials: 'omit', referrerPolicy: 'no-referrer', signal: deadline,
    });
    if (!response.ok) throw new Error('Project preview preparation failed');
    const bytes = await verifyPortfolioBytes(await response.arrayBuffer(), archive.digest);
    deadline.throwIfAborted();
    const cache = await caches.open(projectArchiveCache);
    await cache.put(key, new Response(bytes, {headers:{'X-Portfolio-Archive':archive.digest}}));
  }
  try { sessionStorage.setItem(key.pathname, archive.digest); } catch {}
}

function initializePortfolioCardWarmup(projectArchives, mobileReference) {
  if (!projectArchives) return;
  let lifecycle = new AbortController();
  window.__portfolioCardPrefetchSignal = timeout => {
    const deadline = AbortSignal.timeout?.(timeout);
    return deadline ? (AbortSignal.any?.([lifecycle.signal, deadline]) ?? deadline) : lifecycle.signal;
  };
  // Document replacement clears earlier listeners. Attach these to the mounted homepage.
  window.__portfolioAttachCardPrefetch = () => {
    const cancel = () => lifecycle.abort();
    window.addEventListener('pagehide', cancel);
    window.addEventListener('pageshow', event => {
      if (event.persisted) lifecycle = new AbortController();
    });
    window.addEventListener('click', event => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey ||
          event.altKey || event.shiftKey) return;
      const link = event.target?.closest?.('.jack-showcase-card a[href]');
      if (!link || link.origin !== location.origin || link.target && link.target !== '_self' ||
          !/^\/projects\/(pandaai|tqx|llm|taskboard)\/?$/.test(link.pathname)) return;
      cancel();
    });
  };
  const destinations={panda:'/projects/pandaai/',tqx:'/projects/tqx/',llm:'/projects/llm/',taskboard:'/projects/taskboard/'};
  const prefetched=new Set();
  window.__portfolioWarmProject=(variant,signal)=>{
    const archive=projectArchives[variant];
    const page=destinations[variant.split('-')[0]];
    if (variant === 'panda-mobile') warmPortfolioMobileReference(mobileReference, lifecycle.signal);
    if(archive&&page&&!navigator.serviceWorker?.controller&&!prefetched.has(page)&&HTMLScriptElement.supports?.('speculationrules')){
      prefetched.add(page);
      const rules=document.createElement('script');
      rules.type='speculationrules';
      rules.textContent=JSON.stringify({prefetch:[{urls:[page],eagerness:'immediate'}]});
      document.head.append(rules);
    }
    const pending = AbortSignal.any?.([lifecycle.signal, signal]) ?? signal;
    return primeProjectArchive(archive,pending);
  };
}
function warmPortfolioScrollArtwork(artwork, key = '__portfolioEarlyArtwork') {
  if (!artwork || window[key]?.url === artwork.path) return;
  const original = new Request(artwork.preferred, {
    priority:'low', credentials:'omit', referrerPolicy:'no-referrer',
  });
  const request = racePortfolioBytes(original, artwork.path, artwork.digest, artwork.hedgeDelay ?? 320,
    null, null, artwork.size ?? 0, artwork.reserve, artwork.sameOriginHedge)
    .then(({bytes}) => new Response(bytes));
  request.catch(() => {});
  window[key] = {url:artwork.path, request};
}


initializePortfolioCardWarmup(null, {"path":"/reference-sites/foreword-frames/player.js?v=pages-native-2","digest":"2cc3f479d31ac616a0c4e284d55077dc6ca90bd1342c0f9a1099a64e7d23243c","preferred":"https://gcore.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@63fff4d1ec0b12c693201ddd3d3de6119ba52c18/reference-sites/foreword-frames/player.js","reserve":"https://testingcf.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@63fff4d1ec0b12c693201ddd3d3de6119ba52c18/reference-sites/foreword-frames/player.js"});
warmPortfolioScrollArtwork(window.__portfolioEarlyScrollArtwork);
prepareMotionViewportClips(window.__portfolioEarlyMotionViewport);
warmPortfolioMobileReference(window.__portfolioEarlyPandaMobileReference);
if(window.__portfolioEarlyPanda){
  warmPortfolioScrollArtwork(window.__portfolioEarlyPanda.pandaField,'__portfolioEarlyPandaField');
  preparePortfolioPandaFrame(window.__portfolioEarlyPanda.pandaFrame);
  installPortfolioPandaScan(window.__portfolioEarlyPanda.pandaScan);
}

window.__portfolioTryEarlyRecovery?.();
;

(() => {
  const project = location.pathname.match(/^\/projects\/(pandaai|tqx|llm|taskboard)\/?$/)?.[1];
  const authored = {"llm":{"mobile":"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","desktop":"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"}};
  if (!project || !authored[project] || typeof DecompressionStream !== 'function') return;
  const mode = /iPhone|iPad|Android|Mobile/i.test(navigator.userAgent) ? 'mobile' : 'desktop';
  const packed = authored[project][mode];
  const bytes = Uint8Array.fromBase64?.(packed) ?? Uint8Array.from(atob(packed), character => character.charCodeAt(0));
  const markup = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
  new Response(markup).text().then(content => {
    window.__portfolioFirstProjectMarkup = content;
window.__portfolioMountProjectFirst = () => {
  const main = () => document.querySelector('#root')?.firstElementChild;
  if (main() || document.querySelector('[data-project-opening]')) return;
  const opening = document.createElement('template');
  opening.innerHTML = window.__portfolioFirstProjectMarkup;
  const scene = opening.content.querySelector('[data-project-opening]');
  (document.body || document.documentElement).append(opening.content);
  let stopScene = () => {};
  if (location.pathname.startsWith('/projects/llm')) {
    const first = scene.querySelector('img.pixel-city');
    if (first) import('/assets/pixel-city-renderer-CcLwTB12.js').then(({t:startPixelCity}) => {
      if (!scene.isConnected) return;
      const canvas = document.createElement('canvas');
      canvas.className = 'pixel-city';
      canvas.setAttribute('aria-hidden', 'true');
      first.before(canvas);
      stopScene = startPixelCity(canvas);
      requestAnimationFrame(() => { if (canvas.dataset.motionFrame) first.remove(); });
    }).catch(() => {});
  }
  for (const video of scene.querySelectorAll('video[autoplay]')) {
    video.muted = true;
    video.play().catch(() => {});
  }
  if (location.pathname.startsWith('/projects/pandaai') && !window.__portfolioCoverContinuity &&
      !document.querySelector('script[data-project-opening-motion]')) {
    const motion = document.createElement('script');
    motion.src = '/_pages-project-opening-motion.js';
    motion.dataset.projectOpeningMotion = '';
    window.__portfolioOpeningUsedPandaMotion = true;
    document.head.append(motion);
  }
  function dispose() {
    ready.disconnect();
    stopScene();
    scene.remove();
    if (window.__portfolioDisposeProjectOpening === dispose) delete window.__portfolioDisposeProjectOpening;
  }
  const ready = new MutationObserver(() => {
    if (!main()) return;
    ready.disconnect();
    requestAnimationFrame(() => requestAnimationFrame(dispose));
  });
  window.__portfolioDisposeProjectOpening = dispose;
  ready.observe(document.getElementById('root') || document.documentElement, {childList:true,subtree:true});
};
window.__portfolioMountProjectFirst();

  }).catch(() => {});
})();
;

(() => {
  if(window.__portfolioNormalBoot)return;
  window.__portfolioNormalBoot=true;
  window.__portfolioInlineVisualStarts="";
const variants=[{"resources":["/assets/index-C_YUaifs.js?v=pages-edge-4","/assets/index-aRib4OP-.css"],"path":"/__entries/llm-desktop.html","mirror":"https://fastly.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@99e48b5c2fcde5a93f4bbfa9ce79a9e750ef7ce3/__entries/llm-desktop.html","digest":"e70570686b5fc51be084aed505ab2a050ec8466958877e86c2ca048fdab2c1ff","coldAssets":[{"kind":"module","url":"/assets/index-C_YUaifs.js?v=pages-edge-4","digest":"12c8621feec51745747c76b9ee625df601dcdacef1f229db9ac458fe7e4c01aa","mirror":"https://testingcf.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@158336ca39bf8bd54d760471500f7ce9d0e7dad7/assets/index-C_YUaifs.js"},{"kind":"style","url":"/assets/index-aRib4OP-.css","digest":"e8f37fffdfbc3c40574cee3009edb7107e53c051951e78502ebeb5c81c61a9ca","mirror":"https://testingcf.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@d6e4c24554cb86a36a5cefae72e6fabc5c011cc5/assets/index-aRib4OP-.css"}],"coldArchive":{"path":"/__entries/llm-desktop-startup.gz","digest":"9ab28dc6df9ea7c099cf3a5b9dc488a642606deb806f59762ef1bf68686117af","mirror":"https://fastly.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@21587ad9b8b2d85f768e088264091943bb12e530/__entries/llm-desktop-startup.gz","preferred":"https://cdn.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@14280b6ff56f25f566e41b834520bef7b4b0bde2/__entries/llm-desktop-startup.gz","reserve":"https://fastly.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@bd9dd6ad842af3644dacdd7787c1d0cf747bec06/__entries/llm-desktop-startup.gz","size":301729,"sameOriginHedge":280,"parts":[{"preferred":"https://gcore.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@bd9dd6ad842af3644dacdd7787c1d0cf747bec06/__entries/llm-desktop-startup-chunks/9ab28dc6df-00.bin","failover":"https://fastly.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@bd9dd6ad842af3644dacdd7787c1d0cf747bec06/__entries/llm-desktop-startup-chunks/9ab28dc6df-00.bin","reserve":"https://testingcf.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@bd9dd6ad842af3644dacdd7787c1d0cf747bec06/__entries/llm-desktop-startup-chunks/9ab28dc6df-00.bin","digest":"bd29f0cdf5c8230599550759fa3181022f7f9a7d8b92d8002fd4d654744a9d96","size":96000},{"preferred":"https://gcore.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@bd9dd6ad842af3644dacdd7787c1d0cf747bec06/__entries/llm-desktop-startup-chunks/9ab28dc6df-01.bin","failover":"https://fastly.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@bd9dd6ad842af3644dacdd7787c1d0cf747bec06/__entries/llm-desktop-startup-chunks/9ab28dc6df-01.bin","reserve":"https://testingcf.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@bd9dd6ad842af3644dacdd7787c1d0cf747bec06/__entries/llm-desktop-startup-chunks/9ab28dc6df-01.bin","digest":"991642e1a0cc82ccddf82c043b83e7d38fa4752ffd14fd1272bc9396cb162086","size":96000},{"preferred":"https://gcore.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@bd9dd6ad842af3644dacdd7787c1d0cf747bec06/__entries/llm-desktop-startup-chunks/9ab28dc6df-02.bin","failover":"https://fastly.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@bd9dd6ad842af3644dacdd7787c1d0cf747bec06/__entries/llm-desktop-startup-chunks/9ab28dc6df-02.bin","reserve":"https://testingcf.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@bd9dd6ad842af3644dacdd7787c1d0cf747bec06/__entries/llm-desktop-startup-chunks/9ab28dc6df-02.bin","digest":"36c550c2185c8c5f9fb8f556ce59d75bd60828c74167e167918090482d0ff6ab","size":96000},{"preferred":"https://gcore.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@bd9dd6ad842af3644dacdd7787c1d0cf747bec06/__entries/llm-desktop-startup-chunks/9ab28dc6df-03.bin","failover":"https://fastly.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@bd9dd6ad842af3644dacdd7787c1d0cf747bec06/__entries/llm-desktop-startup-chunks/9ab28dc6df-03.bin","reserve":"https://testingcf.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@bd9dd6ad842af3644dacdd7787c1d0cf747bec06/__entries/llm-desktop-startup-chunks/9ab28dc6df-03.bin","digest":"8333d0600607eed3561d8e92a6ee6b5cdff76a274ea3640aeb0e4a8c4e7f66f9","size":13729}]},"archiveFirst":true},{"resources":["/assets/city-boot-B_pVCvK7.js","/assets/llm-DXWFBEq6.js","/assets/pixel-city-renderer-CcLwTB12.js","/assets/src-4DghefQ5.js","/assets/src-_UQREVRZ.css"],"path":"/__entries/llm-mobile.html","mirror":"https://gcore.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@57e0b1a1ef7368454c65dddeec23282228ee7b6b/__entries/llm-mobile.html","digest":"cd77a5b2001627364bb65e2b83bcce67b8d2a014a5fa625b2f3beed481eabd5a","coldAssets":[{"kind":"module","url":"/assets/city-boot-B_pVCvK7.js","digest":"707d8638f5dad68a0c93e157c33d4f222b6e9c2d10f272a22d76c70bd86573c1","mirror":"https://fastly.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@99e48b5c2fcde5a93f4bbfa9ce79a9e750ef7ce3/assets/city-boot-B_pVCvK7.js"},{"kind":"dependency","url":"/assets/pixel-city-renderer-CcLwTB12.js","digest":"443bf7742495c620e90d83d61d2edeecbe7d7cd7be40d606fbd794d733f781aa","mirror":"https://fastly.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@99e48b5c2fcde5a93f4bbfa9ce79a9e750ef7ce3/assets/pixel-city-renderer-CcLwTB12.js"},{"kind":"module","url":"/assets/llm-DXWFBEq6.js","digest":"85f0ac062e0b8fe71c528a9ca174c3cbcae8882e7ea4c356aa35f774fe37acb8","mirror":"https://fastly.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@99e48b5c2fcde5a93f4bbfa9ce79a9e750ef7ce3/assets/llm-DXWFBEq6.js"},{"kind":"dependency","url":"/assets/src-4DghefQ5.js","digest":"c97c0b2af9071a14dcacd6794449bfec6250dd8aecb160459487462b30fe9347","mirror":"https://gcore.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@158336ca39bf8bd54d760471500f7ce9d0e7dad7/assets/src-4DghefQ5.js"},{"kind":"style","url":"/assets/src-_UQREVRZ.css","digest":"789255caa5c2c3bf0cd9a6af878fd9582d24ffcd9eea36266c91653250ca9f80","mirror":"https://fastly.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@99e48b5c2fcde5a93f4bbfa9ce79a9e750ef7ce3/assets/src-_UQREVRZ.css"}],"coldArchive":{"path":"/__entries/llm-mobile-startup.gz","digest":"3d1dcad3e1a49d6339af1107f899d6c53b37687d81dc21b22e3c75afc7e24ac1","mirror":"https://fastly.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@158336ca39bf8bd54d760471500f7ce9d0e7dad7/__entries/llm-mobile-startup.gz","preferred":"https://cdn.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@14280b6ff56f25f566e41b834520bef7b4b0bde2/__entries/llm-mobile-startup.gz","reserve":"https://fastly.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@bd9dd6ad842af3644dacdd7787c1d0cf747bec06/__entries/llm-mobile-startup.gz","size":340617,"sameOriginHedge":280,"safariOriginFirst":true,"parts":[{"preferred":"https://gcore.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@bd9dd6ad842af3644dacdd7787c1d0cf747bec06/__entries/llm-mobile-startup-chunks/3d1dcad3e1-00.bin","failover":"https://fastly.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@bd9dd6ad842af3644dacdd7787c1d0cf747bec06/__entries/llm-mobile-startup-chunks/3d1dcad3e1-00.bin","reserve":"https://testingcf.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@bd9dd6ad842af3644dacdd7787c1d0cf747bec06/__entries/llm-mobile-startup-chunks/3d1dcad3e1-00.bin","digest":"38abf417a6253654a5cb688893b8b4e8ea09f141f3dafc3a110779fcb945f72e","size":96000},{"preferred":"https://gcore.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@bd9dd6ad842af3644dacdd7787c1d0cf747bec06/__entries/llm-mobile-startup-chunks/3d1dcad3e1-01.bin","failover":"https://fastly.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@bd9dd6ad842af3644dacdd7787c1d0cf747bec06/__entries/llm-mobile-startup-chunks/3d1dcad3e1-01.bin","reserve":"https://testingcf.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@bd9dd6ad842af3644dacdd7787c1d0cf747bec06/__entries/llm-mobile-startup-chunks/3d1dcad3e1-01.bin","digest":"ec2710c521a9dd116f9d4bcdab60e8628d70b41eedad5d47264cd3ab656aeb3b","size":96000},{"preferred":"https://gcore.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@bd9dd6ad842af3644dacdd7787c1d0cf747bec06/__entries/llm-mobile-startup-chunks/3d1dcad3e1-02.bin","failover":"https://fastly.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@bd9dd6ad842af3644dacdd7787c1d0cf747bec06/__entries/llm-mobile-startup-chunks/3d1dcad3e1-02.bin","reserve":"https://testingcf.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@bd9dd6ad842af3644dacdd7787c1d0cf747bec06/__entries/llm-mobile-startup-chunks/3d1dcad3e1-02.bin","digest":"75406e59205682db60c32aaaa7344abc5fdf10ab63b4efdf7d19fd8d5680903b","size":96000},{"preferred":"https://gcore.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@bd9dd6ad842af3644dacdd7787c1d0cf747bec06/__entries/llm-mobile-startup-chunks/3d1dcad3e1-03.bin","failover":"https://fastly.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@bd9dd6ad842af3644dacdd7787c1d0cf747bec06/__entries/llm-mobile-startup-chunks/3d1dcad3e1-03.bin","reserve":"https://testingcf.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@bd9dd6ad842af3644dacdd7787c1d0cf747bec06/__entries/llm-mobile-startup-chunks/3d1dcad3e1-03.bin","digest":"4806e785fc32fc70a9bd1130e72d3ae3892c58b92513298cfd0f7f197dcb9102","size":52617}]},"archiveFirst":true,"individualFallbackDelay":2250}];
  const mobile=/iPhone|iPad|Android|Mobile/i.test(navigator.userAgent);
  const selected=variants[mobile&&variants.length===2?1:0];
  if(selected.mobileProjectViewsMirror)window.__portfolioMobileProjectViewsMirror=selected.mobileProjectViewsMirror;
  warmPortfolioScrollArtwork(selected.scrollArtwork);
  warmPortfolioScrollArtwork(selected.pandaField,'__portfolioEarlyPandaField');
  warmPortfolioMobileReference(selected.mobileReference);
  const serviceWorker=navigator.serviceWorker;
  if(selected.tqxHome&&innerWidth>820){
    void preparePortfolioTqxHome(selected.tqxHome);
    if(!serviceWorker?.controller)serviceWorker?.register('/_pages-worker.js',{scope:'/'}).catch(()=>{});
  }
  const hasArchive=selected.coldArchive&&typeof DecompressionStream==='function';
  let prepared=false;
  if(hasArchive){
    try{prepared=sessionStorage.getItem(selected.coldArchive.path)===selected.coldArchive.digest;}catch{}
  }
  const prioritizeArchive=hasArchive&&(prepared||selected.archiveFirst&&!serviceWorker?.controller);
  const transfer=hasArchive?new AbortController():null;
  const startIndividual=prioritizeArchive
    ? new Promise(resolve=>setTimeout(resolve,250))
    : Promise.resolve();
  const startingHead=document.head;
  const workerReady=new Promise(resolve=>{
    if(!serviceWorker||serviceWorker.controller||prioritizeArchive){resolve();return;}
    const finish=()=>{
      serviceWorker.removeEventListener('controllerchange',finish);
      resolve();
    };
    serviceWorker.addEventListener('controllerchange',finish,{once:true});
    serviceWorker.register('/_pages-worker.js',{scope:'/'}).catch(finish);
  });
  const transportReady=new Promise(resolve=>{
    const timer=setTimeout(resolve,200);
    workerReady.then(()=>{clearTimeout(timer);resolve();});
  });
  window.__portfolioTransportReady=transportReady;
  const entryKey=new URL(selected.path,location.origin);
  entryKey.searchParams.set('entry-v',selected.digest.slice(0,16));
  const cachedEntry=startIndividual.then(()=>{
    transfer?.signal.throwIfAborted();
    return window.caches?caches.match(entryKey,{cacheName:"portfolio-original-entries-ccb0575970661f09"}).catch(()=>null):null;
  });
  window.__portfolioEntryDocument=cachedEntry.then(cached=>cached
      ? cached.arrayBuffer().then(bytes=>({bytes,cached:true}))
      : racePortfolioBytes(selected.path,selected.mirror,selected.digest,250,selected.pack,transfer?.signal))
    .then(({bytes,cached})=>{
      if(window.caches&&!cached){
        const original=new Response(bytes,{headers:{'Content-Type':'text/html; charset=utf-8'}});
        caches.open("portfolio-original-entries-ccb0575970661f09").then(cache=>cache.put(entryKey,original)).catch(()=>{});
      }
      return bytes;
    })
    .catch(()=>{
      transfer?.signal.throwIfAborted();
      return readPortfolioEntry(selected.path);
    })
    .then(bytes=>new TextDecoder().decode(bytes));
  window.__portfolioEntryDocument.catch(()=>{});
  if(selected.pandaFrame)preparePortfolioPandaFrame(selected.pandaFrame);
  if(selected.pandaScan)installPortfolioPandaScan(selected.pandaScan);
  if(selected.motionViewport)prepareMotionViewportClips(selected.motionViewport);
  if(selected.coldAssets?.length&&(!serviceWorker?.controller||hasArchive)){
    window.__portfolioColdAssets=startIndividual.then(()=>
      prepareColdAssets(selected.coldAssets,racePortfolioBytes,transfer?.signal));
    if(hasArchive){
      const startup=raceColdStartup(window.__portfolioEntryDocument,window.__portfolioColdAssets,
        selected.coldArchive,selected.coldAssets,racePortfolioBytes,verifyPortfolioBytes,transfer,
        0);
      window.__portfolioEntryDocument=startup.then(delivery=>delivery.html);
      window.__portfolioColdAssets=startup.then(delivery=>delivery.assets);
      window.__portfolioEntryDocument.catch(()=>{});
      window.__portfolioColdAssets.catch(()=>{});
    }
  }
  if(selected.pandaScan)Promise.all([window.__portfolioEntryDocument,window.__portfolioPandaSource])
    .then(()=>window.__portfolioPandaScan(),()=>{});
  for(const url of selected.resources){
    if(prioritizeArchive)break;
    if(window.__portfolioColdAssets&&selected.coldAssets.some(asset=>asset.url===url))continue;
    const module=new URL(url,location.href).pathname.endsWith('.js');
    const element=document.createElement('link');
    element.href=url;
    element.crossOrigin='anonymous';
    element.fetchPriority='high';
    if(module){
      element.rel='modulepreload';
    }else{
      element.rel='preload';
      element.as='style';
    }
    startingHead.appendChild(element);
  }
})();
(async () => {
  function mount(html) {
    window.__portfolioDisposeProjectOpening?.(); document.open();
    document.write((html => {
  if (window.__portfolioOpeningUsedPandaMotion) delete window.__portfolioCoverContinuity;
  const openingMedia = '<script defer src="/_pages-project-opening-motion.js" data-project-opening-motion><' + '/script>';
  const playback = '<script>' + window.__portfolioInlineVisualStarts + '<' + '/script>' + openingMedia;
  const returning = location.pathname === '/' && (() => {
    try { return sessionStorage.getItem('portfolio-restore-entry') === '1' ||
                 performance.getEntriesByType('navigation')[0]?.type === 'back_forward'; }
    catch { return false; }
  })();
  const latin = ['6ee678c33f388dd7ba59', '60c06664b5a95c7de6cc', 'c940764593d0fe5d596b'];
  const fontHints = returning ? latin.map(name =>
    '<link rel="preload" as="font" type="font/woff2" crossorigin href="/original-font-delivery-06c9cb7421c1/' + name + '.woff2">'
  ).join('') : '';
  const arena = /^\/projects\/llm(?:\/|$)/.test(location.pathname)
    ? '<script defer src="/_pages-llm-exhibit-first-art.js"><' + '/script>' : '';
  const section = location.pathname.startsWith('/projects/')
    ? '<script>' + window.__portfolioCaseVisibleArtwork + '<' + '/script>' : '';
  const first = window.__portfolioMountProjectFirst
    ? '<script>window.__portfolioMountProjectFirst()<' + '/script>' : '';
  const track = '<script>window.__portfolioInstallArenaScrollTracking?.();<' + '/script>';
  return html.replace(/(<head(?:\s[^>]*)?>)/i, '$1' + track + fontHints + arena + playback + section).replace(/(<body(?:\s[^>]*)?>)/i, '$1' + first);
})(html));
    document.close();
    window.__portfolioAttachCardPrefetch?.();
  }

  try {
    if (window.__portfolioEntryDocument) {
      // Mount the selected original document at the existing address.
      const entry = window.__portfolioEntryDocument;
      delete window.__portfolioEntryDocument;
      const html = await entry;
      if (window.__portfolioColdAssets && await mountColdDocument(html, window.__portfolioColdAssets)) {
        delete window.__portfolioColdAssets;
        return;
      }
      await window.__portfolioTransportReady;
      mount(html);
      return;
    }
    if (!navigator.serviceWorker) throw new Error('Service workers unavailable');
    if (document.currentScript?.hasAttribute('data-fallback') &&
        !/^\/(hk(?:\/|$)|en(?:\/|$)|docs(?:\/|$)|agent_quant(?:\/|$)|tqx(?:-|\.|Api))/.test(location.pathname)) {
      throw new Error('Unknown entry');
    }
    await navigator.serviceWorker.register('/_pages-worker.js', { scope: '/' });
    await navigator.serviceWorker.ready;
    if (!navigator.serviceWorker.controller) {
      await new Promise(resolve => {
        navigator.serviceWorker.addEventListener('controllerchange', resolve, { once: true });
        if (navigator.serviceWorker.controller) resolve();
      });
    }
    const html = await fetch(location.href).then(response => {
      if (!response.ok) throw new Error('Entry request failed');
      return response.text();
    });
    mount(html);
  } catch {
    const link = document.createElement('a');
    link.href = 'https://e1fc82ea.zhangqinkang.pages.dev' + location.pathname + location.search + location.hash;
    link.textContent = '打开首发作品集';
    (document.body || document.documentElement).append(link);
  }
})();

