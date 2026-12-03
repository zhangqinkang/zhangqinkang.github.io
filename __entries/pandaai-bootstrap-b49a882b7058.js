

const projectReturn = "(() => {\n  if (!/^\\/projects\\/(pandaai|tqx|llm|taskboard)\\/?$/.test(location.pathname) ||\n      matchMedia('(max-width: 820px) and (pointer: coarse)').matches ||\n      history.length < 2 || !document.referrer) return;\n  const referrer = new URL(document.referrer);\n  if (referrer.origin !== location.origin || !['/', '/index.html'].includes(referrer.pathname)) return;\n  try {\n    if (sessionStorage.getItem('portfolio-project-entry') === null) return;\n  } catch { return; }\n\n  let returning = false;\n  addEventListener('pageshow', () => { returning = false; });\n  addEventListener('click', event => {\n    if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey ||\n        event.altKey || event.shiftKey) return;\n    const link = event.target.closest?.('a[href]');\n    if (!link || link.origin !== location.origin || link.pathname !== '/' || link.search || link.hash ||\n        link.hasAttribute('download') || (link.target && link.target !== '_self')) return;\n    event.preventDefault();\n    event.stopImmediatePropagation();\n    if (returning) return;\n    returning = true;\n    history.back();\n  }, {capture:true});\n})();\n";
window.__portfolioCaseVisibleArtwork="(() => {\n  window.__portfolioStartCaseResources?.();\n  const route = location.pathname.replace(/\\/+$/, '').split('/').pop();\n  const manifest = {\"pandaai\":[\"/__entries/pandaai-visible-1ad43eb74f1e.gz\",\"/__entries/pandaai-visible-0f6c8d699ece.gz\",\"/__entries/pandaai-visible-638277f582f7.gz\",\"/__entries/pandaai-visible-f29e1b20bc14.gz\",\"/__entries/pandaai-visible-cf98f648205a.gz\"]};\n  const current = manifest[route];\n  const prepared = window.__portfolioPreparedSectionArt;\n  if (!current && !prepared) return;\n  const candidates = new Map();\n  const tracked = new WeakMap();\n  const restored = new WeakMap();\n  const backdrops = new WeakMap();\n  const nearby = new Set();\n  const pinned = {\"/projects/pandaai/quantskills-first-screen.png\":\"data:image/webp;base64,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\",\"/projects/pandaai/membership/membership-01-plans.png\":\"/__entries/live-panda-art/e94061e1b854c7e377f7.webp\",\"/projects/pandaai/membership/membership-02-payment.png\":\"/__entries/live-panda-art/7d02ccfa6246067c04e2.webp\",\"/projects/pandaai/membership/membership-03-topup-success.png\":\"/__entries/live-panda-art/5e5a7e88010e299cb893.webp\",\"/projects/pandaai/membership/membership-04-standard.png\":\"/__entries/live-panda-art/f7651d23fd79b7d3b4c9.webp\",\"/projects/pandaai/membership/membership-05-advanced.png\":\"/__entries/live-panda-art/1f622017547170c44d1b.webp\",\"/projects/pandaai/membership/membership-06-limit-standard.png\":\"/__entries/live-panda-art/d42829d5f497f29589b5.webp\",\"/projects/pandaai/membership/membership-07-limit-advanced.png\":\"/__entries/live-panda-art/0a5dd475b89403c0c4ff.webp\",\"/projects/pandaai/membership/membership-08-limit-workflow.png\":\"/__entries/live-panda-art/29a8d2496ebf62cd4081.webp\",\"/projects/pandaai/membership/membership-09-custom-topup.png\":\"/__entries/live-panda-art/b4fe0e7dd379d4608000.webp\"};\n  const decoded = new Map();\n  const available = new Set();\n  const queue = new Set();\n  let warming = false;\n\n  function decode(preview) {\n    if (decoded.has(preview)) return decoded.get(preview);\n    const image = new Image();\n    if (preview.startsWith('/__entries/live-panda-art/')) image.fetchPriority = 'low';\n    image.src = preview;\n    const result = image.decode().then(() => {\n      available.add(preview);\n      return image;\n    }).catch(() => null);\n    decoded.set(preview, result);\n    return result;\n  }\n\n  for (const preview of Object.values(pinned)) decode(preview);\n\n  function warmPreviews() {\n    if (warming || !queue.size) return;\n    warming = true;\n    const work = () => {\n      for (const preview of Array.from(queue).slice(0, 6)) {\n        queue.delete(preview);\n        decode(preview);\n      }\n      warming = false;\n      warmPreviews();\n    };\n    if (typeof requestIdleCallback === 'function') requestIdleCallback(work, {timeout:130});\n    else setTimeout(work, 24);\n  }\n\n  function pathFor(value) {\n    try {\n      const url = new URL(value, location.href);\n      if (url.origin === location.origin) return url.pathname;\n      if (url.hostname === 'design-ui-pandaai.pages.dev' && url.pathname.startsWith('/_nuxt/')) return '/panda-live' + url.pathname;\n    } catch {}\n  }\n\n  function keepPainted(image, pixels) {\n    const current = backdrops.get(image);\n    const style = image.style;\n    const fit = getComputedStyle(image);\n    if (!current && fit.backgroundImage !== 'none') return;\n    const previous = current?.previous ?? [\n      style.backgroundImage, style.backgroundSize, style.backgroundPosition, style.backgroundRepeat,\n      image.getAttribute('data-portfolio-pinned-preview'),\n    ];\n    const state = {previous};\n    backdrops.set(image, state);\n    style.backgroundImage = `url(\"${pixels}\")`;\n    style.backgroundSize = fit.objectFit === 'fill' ? '100% 100%' :\n      fit.objectFit === 'cover' ? 'cover' : 'contain';\n    style.backgroundPosition = fit.objectPosition;\n    style.backgroundRepeat = 'no-repeat';\n    image.dataset.portfolioPinnedPreview = 'true';\n    image.addEventListener('load', () => requestAnimationFrame(() => {\n      if (backdrops.get(image) !== state || !image.complete || !image.naturalWidth) return;\n      backdrops.delete(image);\n      [style.backgroundImage, style.backgroundSize, style.backgroundPosition, style.backgroundRepeat] = previous;\n      if (previous[4] === null) delete image.dataset.portfolioPinnedPreview;\n      else image.setAttribute('data-portfolio-pinned-preview', previous[4]);\n    }), {once:true});\n  }\n\n  const fieldBackdrops = new WeakMap();\n  const fieldPrefix = '/projects/pandaai/field-notes/';\n  const fieldStyle = document.createElement('style');\n  fieldStyle.textContent = `#field-notes img[data-portfolio-field-path] {\n    background-image: var(--portfolio-field-photo);\n    background-repeat: no-repeat;\n    background-size: cover;\n    background-position: var(--portfolio-field-position, center);\n  }\n  #field-notes .panda-field-photo-intro img[data-portfolio-field-path] { background-position: var(--portfolio-field-position, center 53%); }\n  #field-notes .panda-field-place-spread .panda-field-photo:first-child img[data-portfolio-field-path] { background-position: var(--portfolio-field-position, 52% center); }\n  #field-notes .panda-field-event-opening .panda-field-photo:first-child img[data-portfolio-field-path] { background-position: var(--portfolio-field-position, 50% 45%); }\n  @media (max-width: 820px) {\n    #field-notes .panda-field-photo-intro img[data-portfolio-field-path] { background-position: var(--portfolio-field-position, center); }\n  }\n  @supports (animation-timeline: view()) {\n    @media (prefers-reduced-motion: no-preference) {\n      #field-notes .panda-field-body .panda-field-photo img[data-portfolio-field-path] { animation-name: portfolio-field-drift; }\n      @keyframes portfolio-field-drift {\n        from { object-position: 50% 45%; background-position: 50% 45%; }\n        to { object-position: 50% 55%; background-position: 50% 55%; }\n      }\n    }\n  }`;\n  document.head.append(fieldStyle);\n\n  function preserveFieldPhoto(image, source) {\n    const path = image.dataset.portfolioFieldPath || image.dataset.portfolioInlineSrc ||\n      (source?.includes(fieldPrefix) && pathFor(source));\n    if (typeof path !== 'string' || !path.startsWith(fieldPrefix)) return;\n    const candidate = candidates.get(path);\n    if (!candidate || candidate === fieldBackdrops.get(image)) return;\n    fieldBackdrops.set(image, candidate);\n    image.dataset.portfolioFieldPath = path;\n    if (image.style.objectPosition) {\n      image.style.setProperty('--portfolio-field-position', image.style.objectPosition);\n    }\n    // WebKit can release a decoded image while the section is offscreen.\n    // Retain the same photo and crop underneath the full-resolution image.\n    image.style.setProperty('--portfolio-field-photo', `url(\"${candidate.preview}\")`);\n  }\n\n  function makeResident(image) {\n    if (!image.isConnected || image.closest('picture,.panda-proof-live-preview,.panda-reference-live-window')) return;\n    const currentSource = image.getAttribute('src');\n    preserveFieldPhoto(image, currentSource);\n    if (restored.get(image) === currentSource) return;\n    let state = tracked.get(image);\n    if (state && currentSource !== state.source && currentSource !== state.preview) {\n      tracked.delete(image);\n      state = undefined;\n    }\n    if (!state && image.complete && image.naturalWidth) return;\n    const source = state?.source ?? currentSource;\n    const path = source && pathFor(source);\n    const candidate = candidates.get(path);\n    if (!candidate || (state?.candidate === candidate &&\n        (!state.preview || state.preview === currentSource))) return;\n    if (!state) {\n      state = {source, preview:null, srcset:image.getAttribute('srcset'), sizes:image.getAttribute('sizes')};\n      tracked.set(image, state);\n    }\n    state.candidate = candidate;\n    const draw = () => {\n      if (!image.isConnected || tracked.get(image) !== state || state.candidate !== candidate) return;\n      const current = image.getAttribute('src');\n      if ((current !== state.source && current !== state.preview) ||\n          (current === state.source && image.complete && image.naturalWidth)) return;\n      if (nearby.has(image)) retainOriginal(image, state);\n      if (nearby.has(image)) keepPainted(image, candidate.preview);\n      state.preview = candidate.preview;\n      image.removeAttribute('srcset');\n      image.src = candidate.preview;\n    };\n    if (available.has(candidate.preview)) draw();\n    else decode(candidate.preview).then(thumbnail => { if (thumbnail) draw(); }).catch(() => {});\n  }\n\n  function retainOriginal(image, state) {\n    if (state.restoring) return;\n    state.restoring = true;\n    const copy = new Image();\n    const {srcset, sizes} = state;\n    if (sizes) copy.sizes = sizes;\n    if (srcset) copy.srcset = srcset;\n    copy.src = state.source;\n    copy.decode().then(() => {\n      if (tracked.get(image) !== state || image.getAttribute('src') !== state.preview) return;\n      if (nearby.has(image)) keepPainted(image, state.preview);\n      tracked.delete(image);\n      restored.set(image, state.source);\n      if (sizes) image.sizes = sizes;\n      if (srcset) image.srcset = srcset;\n      image.src = state.source;\n    }).catch(() => {state.restoring = false;});\n  }\n\n  const observe = new IntersectionObserver(entries => {\n    for (const item of entries) {\n      const image = item.target;\n      if (!item.isIntersecting) {\n        nearby.delete(image);\n        continue;\n      }\n      nearby.add(image);\n      if (image.loading === 'lazy') image.loading = 'eager';\n      const state = tracked.get(image);\n      if (state?.preview) retainOriginal(image, state);\n      makeResident(image);\n    }\n  }, {rootMargin:'2100px 280px'});\n\n  function scan(root) {\n    if (!(root instanceof Element)) return;\n    const images = root.matches('img[src]') ? [root] : root.querySelectorAll('img[src]');\n    for (const image of images) if (!image.complete || !image.naturalWidth) {\n      observe.observe(image);\n      makeResident(image);\n    } else if (image.closest('#field-notes')) {\n      preserveFieldPhoto(image, image.getAttribute('src'));\n    }\n  }\n\n  function receive(map, quality = 1) {\n    if (!map || typeof map !== 'object') return;\n    for (const [key,preview] of Object.entries(map)) {\n      const current = candidates.get(key);\n      if (current?.preview !== preview && (current?.quality ?? 0) \u003c= quality) {\n        candidates.set(key,{preview,quality});\n        if (route === 'pandaai' && !decoded.has(preview)) queue.add(preview);\n      }\n    }\n    for (const image of nearby) makeResident(image);\n    if (Object.keys(map).some(path => path.startsWith(fieldPrefix))) {\n      for (const image of document.querySelectorAll('#field-notes img[src]')) {\n        preserveFieldPhoto(image, image.getAttribute('src'));\n      }\n    }\n    warmPreviews();\n  }\n\n  receive(window.__portfolioLeadingCaseArt);\n  receive(pinned, 2);\n  const prepareMembership = () => {\n    if (scrollY \u003c 550 && !location.hash) return;\n    removeEventListener('scroll', prepareMembership);\n    const revision = '0766aca0c6ef1baa1cc4cb5f63dd618ea09f6b6b';\n    const previews = [[\"/projects/pandaai/membership/membership-01-plans.png\",\"/__entries/live-panda-art/e94061e1b854c7e377f7.webp\",\"e94061e1b854c7e377f7c78d3a31a6686f1221f6ee0e8d745240f285d4ab940a\"],[\"/projects/pandaai/membership/membership-02-payment.png\",\"/__entries/live-panda-art/7d02ccfa6246067c04e2.webp\",\"7d02ccfa6246067c04e2d108f8f14e03f58fd0930a72f063ad58785db7df4dad\"],[\"/projects/pandaai/membership/membership-03-topup-success.png\",\"/__entries/live-panda-art/5e5a7e88010e299cb893.webp\",\"5e5a7e88010e299cb89382a3bada9147d6634a4cbc69df595b33d2a91511b2de\"],[\"/projects/pandaai/membership/membership-04-standard.png\",\"/__entries/live-panda-art/f7651d23fd79b7d3b4c9.webp\",\"f7651d23fd79b7d3b4c93b5e58beb2dba85049c55a389e4b8a5d96d45064e771\"],[\"/projects/pandaai/membership/membership-05-advanced.png\",\"/__entries/live-panda-art/1f622017547170c44d1b.webp\",\"1f622017547170c44d1ba5e4142baf9d5ed27c913cd387713dc6ab91b35fa8ec\"],[\"/projects/pandaai/membership/membership-06-limit-standard.png\",\"/__entries/live-panda-art/d42829d5f497f29589b5.webp\",\"d42829d5f497f29589b5d0ba2456243cb82dd4921fb49891afd9b1a39d0f7d47\"],[\"/projects/pandaai/membership/membership-07-limit-advanced.png\",\"/__entries/live-panda-art/0a5dd475b89403c0c4ff.webp\",\"0a5dd475b89403c0c4ffe69aabdb3983f51aacd718c0a60af58bbc65da2feb7f\"],[\"/projects/pandaai/membership/membership-08-limit-workflow.png\",\"/__entries/live-panda-art/29a8d2496ebf62cd4081.webp\",\"29a8d2496ebf62cd408130d6934fdd687ee31d878a788edb1060fdc63c07d73d\"],[\"/projects/pandaai/membership/membership-09-custom-topup.png\",\"/__entries/live-panda-art/b4fe0e7dd379d4608000.webp\",\"b4fe0e7dd379d460800071e956976c1f815dd793c5e9bdd2e12491d50343e7ea\"]];\n    previews.forEach(async ([path, source, digest], index) => {\n      if (!window.__portfolioReadLivePart || !globalThis.crypto?.subtle) return;\n      try {\n        const bytes = await window.__portfolioReadLivePart(\n          source, index, AbortSignal.timeout(5800), revision, 'high');\n        const hash = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes));\n        const actual = Array.from(hash, byte => byte.toString(16).padStart(2, '0')).join('');\n        if (actual !== digest) return;\n        const preview = URL.createObjectURL(new Blob([bytes], {type:'image/webp'}));\n        if (await decode(preview)) receive({[path]:preview}, 2);\n        else URL.revokeObjectURL(preview);\n      } catch {}\n    });\n  };\n  addEventListener('scroll', prepareMembership, {passive:true});\n  prepareMembership();\n\n  if (matchMedia('(max-width:820px)').matches) {\n    const prepareEvents = () => {\n      if (scrollY \u003c 550 && !location.hash) return;\n      removeEventListener('scroll', prepareEvents);\n      const style = document.createElement('style');\n      document.head.append(style);\n      const revision = '5fd47671b331418868893597065407d01c13081c';\n      const pictures = [[\"MINI 因子大赛\",\"/__entries/live-panda-art/event-mini-desktop-6b1ec665a874.webp\",\"6b1ec665a874856576a07b4442793489ecd7b678acd0b8a17a4a23a0f65b5057\"],[\"MINI 因子大赛 · H5\",\"/__entries/live-panda-art/event-mini-mobile-92b061de8f29.webp\",\"92b061de8f2944579e63b3f8260eaecfd1b5fe014b8f9143b1f423c1684817d5\"],[\"第二届因子大赛\",\"/__entries/live-panda-art/event-second-desktop-17e298c2373d.webp\",\"17e298c2373d093f1999aa9df74a68bdcb695aad6a5aa14eb2873ee1d756f130\"]];\n      pictures.forEach(async ([label,source,digest],index) => {\n        let ready = source;\n        if (window.__portfolioReadLivePart && globalThis.crypto?.subtle) {\n          try {\n            const bytes = await window.__portfolioReadLivePart(\n              source,index,AbortSignal.timeout(5800),revision,'high');\n            const hash = new Uint8Array(await crypto.subtle.digest('SHA-256',bytes));\n            const result = Array.from(hash,byte=>byte.toString(16).padStart(2,'0')).join('');\n            if (result === digest) ready = URL.createObjectURL(new Blob([bytes],{type:'image/webp'}));\n          } catch {}\n        }\n        const image = new Image();\n        image.fetchPriority = 'high';\n        image.src = ready;\n        image.decode().then(() => {\n          const target = '.panda-events-sequence .panda-long-page-viewport';\n          const child = 'img[alt=\"' + label + '\"]';\n          style.append(document.createTextNode(\n            target + ':has(' + child + '){background-image:url(\"' + ready + '\");' +\n            'background-size:cover;background-position:top center;background-repeat:no-repeat}' +\n            target + ' ' + child + '[src^=\"data:image/\"]{opacity:0}'\n          ));\n        }).catch(() => {});\n      });\n    };\n    addEventListener('scroll', prepareEvents, {passive:true});\n    prepareEvents();\n  }\n\n\n\n  const revealResident = () => {\n    const artwork = window.__portfolioPinnedArtwork;\n    if (artwork) for (const preview of Object.values(artwork)) decode(preview);\n    receive(artwork, 2);\n    receive(window.__portfolioResidentArtwork, .25);\n  };\n  document.addEventListener('portfolio-resident-artwork', revealResident);\n  revealResident();\n  window.__portfolioTaskboardFirstPaint?.then(art => receive(art, .5)).catch(() => {});\n  window.__portfolioTaskboardDetailedPaint?.then(art => receive(art, .75)).catch(() => {});\n  if (current) {\n    const requests = window.__portfolioNearSectionArtwork?.[route] || current.map(path=>fetch(path,{priority:'low'})\n      .then(response => {\n        if (!response.ok || !response.body) return null;\n        return new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).json();\n      }));\n    for (const pending of requests) pending.then(receive).catch(()=>{});\n  }\n  if (prepared) prepared.then(receive).catch(()=>{});\n  new MutationObserver(records=>{\n    for (const record of records) {\n      if (record.type === 'attributes' && record.target instanceof HTMLImageElement) makeResident(record.target);\n      else for (const node of record.addedNodes) scan(node);\n    }\n  }).observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:['src','srcset']});\n  scan(document.documentElement);\n})();\n";;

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

function preparePortfolioEntryMarkup(html) {
  // The TQX mockup carries this original icon with its own artwork.
  const cleaned = html.replace('<link rel="preload" as="image" fetchpriority="low" href="/projects/tqx/mobile-source/assets/56e1f9306916cffb.png">', '');
  if (!cleaned.includes('/assets/index-B4cBenVn-pages-panda-mobile.js')) return cleaned;
  const displayDeclaration = '  function display(image) {';
  const originalPreviewAssignment = '    image.src = preview;\n    visible.observe(image);';
  const decodedPreviewAssignment = `    assignPandaArtwork(image, source, preview);`;
  return cleaned.replace(originalPreviewAssignment, decodedPreviewAssignment)
    .replace(displayDeclaration, `  const decodingPandaArtwork = new WeakMap();
  function assignPandaArtwork(image, source, preview) {
    if (decodingPandaArtwork.get(image) === preview) return;
    decodingPandaArtwork.set(image, preview);
    const decoded = new Image();
    decoded.src = preview;
    const apply = () => {
      if (decodingPandaArtwork.get(image) !== preview) return;
      decodingPandaArtwork.delete(image);
      if (image.getAttribute('src') !== source) return;
      if (image.complete && image.naturalWidth) {
        pending.delete(image);
        delete image.dataset.portfolioInlineSrc;
        return;
      }
      image.src = preview;
      visible.observe(image);
    };
    decoded.decode().then(apply, apply);
  }
  function improvePandaArtwork(image, artwork) {
    const state = pending.get(image);
    const preview = state && artwork[state.path];
    if (!preview || preview === state.preview) return;
    const decoded = new Image();
    decoded.src = preview;
    decoded.decode().then(() => {
      if (pending.get(image) !== state || image.getAttribute('src') !== state.preview) return;
      state.preview = preview;
      image.src = preview;
    }).catch(() => {});
  }
  window.__portfolioInstallPandaCaseArtwork = (artwork, root) => {
    Object.assign(previews, artwork);
    for (const image of root.querySelectorAll('img[src]')) {
      const source = image.getAttribute('src');
      if (source.startsWith('data:')) {
        improvePandaArtwork(image, artwork);
        continue;
      }
      if (source.startsWith('blob:')) continue;
      const url = new URL(source, document.baseURI);
      if (url.origin === location.origin && Object.hasOwn(artwork, url.pathname)) display(image);
    }
  };
` + displayDeclaration);
}

window.__portfolioInlineVisualStarts="\n\n(() => {\n  if (!/AppleWebKit/.test(navigator.userAgent) ||\n      /Chrome|Chromium|Edg|OPR/.test(navigator.userAgent) ||\n      !/^\\/projects\\/pandaai\\/?$/.test(location.pathname)) return;\n  const selector = '.panda-v3-showcase .panda-live-site-canvas:has(>iframe.panda-v3-live-frame)';\n  const sheet = document.createElement('style');\n  sheet.textContent = `${selector}[data-sample-transform] {\n    zoom: 1 !important;\n    transform-origin: top left;\n    transform: scale(var(--panda-sample-scale)) !important;\n    left: var(--panda-sample-left) !important;\n    top: var(--panda-sample-top) !important;\n  }`;\n  (document.head || document.documentElement).append(sheet);\n  const observed = new WeakSet();\n  function adjust(board) {\n    const screen = board.parentElement;\n    const width = screen.classList.contains('is-mobile') ? 390 : 1920;\n    const height = width === 390 ? 844 : 1080;\n    const scale = Math.min(screen.clientWidth / width, screen.clientHeight / height);\n    if (!scale) return;\n    const heightLeft = screen.clientHeight - height * scale;\n    board.style.setProperty('--panda-sample-scale', String(scale));\n    board.style.setProperty('--panda-sample-left', `${(screen.clientWidth - width * scale) / 2}px`);\n    board.style.setProperty('--panda-sample-top', `${width === 390 ? heightLeft : heightLeft / 2}px`);\n    board.dataset.sampleTransform = '';\n  }\n  const fit = new ResizeObserver(entries => {\n    for (const {target} of entries) {\n      const board = target.querySelector(selector);\n      if (board) adjust(board);\n      else fit.unobserve(target);\n    }\n  });\n  function attach(board) {\n    if (!board || observed.has(board)) return;\n    observed.add(board);\n    adjust(board);\n    fit.observe(board.parentElement);\n  }\n  function scan(root) {\n    if (!(root instanceof Element)) return;\n    if (root.matches(selector)) attach(root);\n    if (root.matches('iframe.panda-v3-live-frame') && root.parentElement?.matches(selector)) attach(root.parentElement);\n    root.querySelectorAll(selector).forEach(attach);\n  }\n  new MutationObserver(records => {\n    for (const record of records) for (const node of record.addedNodes) scan(node);\n  }).observe(document.documentElement, {subtree:true,childList:true});\n  scan(document.documentElement);\n})();\n\n(() => {\n  if (!/^\\/projects\\/pandaai\\/?$/.test(location.pathname)) return;\n  const selector = '.panda-v3-showcase';\n  const observed = new WeakSet();\n  function scan() {\n    for (const section of document.querySelectorAll(selector)) {\n      if (observed.has(section)) continue;\n      observed.add(section);\n      near.observe(section);\n    }\n  }\n  const near = new IntersectionObserver(entries => {\n    if (!entries.some(entry => entry.isIntersecting)) return;\n    const script = document.createElement('script');\n    script.src = '/_pages-panda-first-release-display.js?v=fit-edge';\n    document.head.append(script);\n    near.disconnect();\n    inserted.disconnect();\n  }, {rootMargin:'7800px 100px'});\n  const inserted = new MutationObserver(scan);\n  inserted.observe(document.documentElement,{subtree:true,childList:true});\n  scan();\n})();\n(() => {\n  if (!/^\\/projects\\/pandaai\\/?$/.test(location.pathname)) return;\n  const selector = '.panda-v3-showcase iframe[data-full-original-v3]';\n  const style = document.createElement('style');\n  style.textContent = '.panda-v3-showcase [data-original-fit-opening]>.panda-live-loading-poster{visibility:visible!important;opacity:1!important}';\n  document.head.append(style);\n  const frames = new WeakSet();\n\n  function add(frame) {\n    if (frames.has(frame)) return;\n    const screen = frame.closest('.panda-live-site-viewport');\n    if (!screen) return;\n    frames.add(frame);\n    let documentWithEvents;\n    let retry;\n    let retryUntil = performance.now() + 10000;\n    function update() {\n      if (!frame.isConnected) return;\n      const source = frame.contentDocument;\n      const root = source?.documentElement;\n      const viewport = frame.contentWindow?.__pandaFullViewport;\n      clearTimeout(retry);\n      if (!viewport?.ready && performance.now() \u003c retryUntil) retry = setTimeout(update, 120);\n      const max = root ? root.scrollHeight - root.clientHeight : 0;\n      const originalCover = !viewport?.ready || !max || root.scrollTop \u003c max * .025;\n      screen.toggleAttribute('data-original-fit-opening', originalCover);\n      if (source && source !== documentWithEvents) {\n        documentWithEvents?.removeEventListener('scroll', update, true);\n        documentWithEvents = source;\n        source.addEventListener('scroll', update, {capture:true,passive:true});\n      }\n    }\n    frame.addEventListener('load', update);\n    new MutationObserver(() => {\n      retryUntil = performance.now() + 10000;\n      update();\n    }).observe(frame, {attributes:true,attributeFilter:['src','srcdoc']});\n    update();\n  }\n\n  function scan(node) {\n    if (!(node instanceof Element)) return;\n    if (node.matches(selector)) add(node);\n    node.querySelectorAll(selector).forEach(add);\n  }\n  new MutationObserver(records => {\n    for (const record of records) for (const node of record.addedNodes) scan(node);\n  }).observe(document, {subtree:true,childList:true});\n  scan(document.documentElement);\n})();\n\n\n(() => {\n  if (!/^\\/projects\\/pandaai\\/?$/.test(location.pathname) ||\n      window.__portfolioNativeExhibitDocument === document.documentElement) return;\n  window.__portfolioNativeExhibitDocument = document.documentElement;\n\n  const delivery = {\"motion\":{\"path\":\"/__entries/panda-native-foreword-motion-7b925f5ccb1d.gz\",\"checksum\":\"7b925f5ccb1d4d2edb63c5b965a5c491f545cf81d75dbb26f42455f94a3882f4\",\"size\":135573,\"source\":\"/reference-sites/motionsites/dark-preview.html\",\"width\":960,\"height\":600,\"revision\":\"86a0fefdbb80b3ec5305d51c4ac7477c7929f9d8\",\"host\":\"gcore\"},\"electric\":{\"path\":\"/__entries/panda-native-foreword-electric-081d5bf11e7e.gz\",\"checksum\":\"081d5bf11e7e6b75b51d70be687145a009ef084e8179c8f24d04ff0d7db80a6b\",\"size\":268393,\"source\":\"/reference-sites/reactbits/electric-border/index.html\",\"width\":1440,\"height\":900,\"revision\":\"86a0fefdbb80b3ec5305d51c4ac7477c7929f9d8\",\"host\":\"gcore\"},\"source-hero\":{\"path\":\"/__entries/panda-native-proof-1-3e540adb9414.gz\",\"checksum\":\"3e540adb94140d0685af96cdbc7ffc81fc76a8eb2cf2ded6460df2daea16b66f\",\"size\":614623,\"source\":\"/reference-sites/21st/futuristic-hero/index.html\",\"width\":1440,\"height\":900,\"revision\":\"86a0fefdbb80b3ec5305d51c4ac7477c7929f9d8\",\"host\":\"gcore\"},\"result-hero\":{\"path\":\"/__entries/panda-native-proof-1-3e540adb9414.gz\",\"checksum\":\"3e540adb94140d0685af96cdbc7ffc81fc76a8eb2cf2ded6460df2daea16b66f\",\"size\":614623,\"source\":\"/panda-live/proof-hero.html?proof=hero&layout=authored\",\"width\":1440,\"height\":900,\"revision\":\"86a0fefdbb80b3ec5305d51c4ac7477c7929f9d8\",\"host\":\"gcore\"},\"source-gallery\":{\"path\":\"/__entries/panda-native-proof-2-3e353cdba896.gz\",\"checksum\":\"3e353cdba896207eb5cd0d744de82880af211c0cf197dd9a8ed7fc068897bd1e\",\"size\":128197,\"source\":\"/reference-sites/21st/gallery4/index.html\",\"width\":1440,\"height\":900,\"revision\":\"86a0fefdbb80b3ec5305d51c4ac7477c7929f9d8\",\"host\":\"testingcf\"},\"result-gallery\":{\"path\":\"/__entries/panda-native-proof-2-3e353cdba896.gz\",\"checksum\":\"3e353cdba896207eb5cd0d744de82880af211c0cf197dd9a8ed7fc068897bd1e\",\"size\":128197,\"source\":\"/panda-live/proof-persona-carousel.html?proof=persona-carousel&layout=authored\",\"width\":1440,\"height\":900,\"revision\":\"86a0fefdbb80b3ec5305d51c4ac7477c7929f9d8\",\"host\":\"testingcf\"},\"source-stack\":{\"path\":\"/__entries/panda-native-proof-3-df3905fc328d.gz\",\"checksum\":\"df3905fc328dcca61aa6464623677568ace46beedfd2cf9b0d9c67356fb1af05\",\"size\":213524,\"source\":\"/reference-sites/reactbits/component-preview/stack/index.html\",\"width\":1440,\"height\":900,\"revision\":\"86a0fefdbb80b3ec5305d51c4ac7477c7929f9d8\",\"host\":\"gcore\"},\"result-stack\":{\"path\":\"/__entries/panda-native-proof-3-df3905fc328d.gz\",\"checksum\":\"df3905fc328dcca61aa6464623677568ace46beedfd2cf9b0d9c67356fb1af05\",\"size\":213524,\"source\":\"/panda-live/proof-scroll-stack.html?proof=scroll-stack&layout=authored\",\"width\":1440,\"height\":900,\"revision\":\"86a0fefdbb80b3ec5305d51c4ac7477c7929f9d8\",\"host\":\"gcore\"},\"source-loop\":{\"path\":\"/__entries/panda-native-proof-4-6083b24dd847.gz\",\"checksum\":\"6083b24dd8476e40481e886653780d3943f36b5cc8611b4ef07f75a10a6f5f42\",\"size\":656711,\"source\":\"/reference-sites/reactbits/component-preview/logo/index.html\",\"width\":1440,\"height\":900,\"revision\":\"86a0fefdbb80b3ec5305d51c4ac7477c7929f9d8\",\"host\":\"gcore\"},\"result-loop\":{\"path\":\"/__entries/panda-native-proof-4-6083b24dd847.gz\",\"checksum\":\"6083b24dd8476e40481e886653780d3943f36b5cc8611b4ef07f75a10a6f5f42\",\"size\":656711,\"source\":\"/panda-live/proof-logo-loop.html?proof=logo-loop&layout=authored\",\"width\":1440,\"height\":900,\"revision\":\"86a0fefdbb80b3ec5305d51c4ac7477c7929f9d8\",\"host\":\"gcore\"}};\n  window.__portfolioStartCaseResources?.();\n  const titles = {\n    'MotionSites \u00b7 Motion workflow': 'motion',\n    'React Bits \u00b7 Electric Border': 'electric',\n    '21st.dev \u00b7 Futuristic Hero': 'source-hero',\n    '21st.dev \u00b7 Gallery with Image Cards': 'source-gallery',\n    'React Bits \u00b7 Scroll Stack': 'source-stack',\n    'React Bits \u00b7 Logo Loop': 'source-loop',\n    '\u5b87\u822a\u5458\u626b\u63cf Hero': 'result-hero',\n    '\u91cf\u5316\u5de5\u4f5c\u573a\u666f\u8f6e\u64ad': 'result-gallery',\n    '\u5b98\u65b9\u7b56\u7565\u6a21\u677f\u53e0\u5361': 'result-stack',\n    '\u5408\u4f5c\u4f19\u4f34\u53cc\u5411\u5faa\u73af': 'result-loop',\n  };\n  const content = {\n    'source-hero': '#hero canvas',\n    'source-gallery': '.track article img',\n    'source-stack': '#original-component .scroll-stack-card',\n    'source-loop': '#original-component .logoloop__track',\n    'result-hero': '.hero canvas',\n    'result-gallery': '#panda-proof-scroll .persona-head',\n    'result-stack': '#panda-proof-scroll .tpl-section .tpl-card',\n    'result-loop': '#panda-proof-scroll .partner-editorial-section img',\n  };\n  const selector = '.panda-proof-live-preview,.panda-reference-live-window';\n  const states = new Map();\n  const packages = new Map();\n  const style = document.createElement('style');\n  style.textContent = `\n    [data-panda-native-exhibit] {position:relative}\n    [data-panda-native-exhibit]>.panda-live-single-canvas,\n    [data-panda-native-exhibit]>iframe {display:none!important}\n    [data-panda-native-exhibit]>.panda-native-renderer {\n      position:absolute;inset:0;overflow:hidden;z-index:2;pointer-events:none;visibility:hidden\n    }\n    .panda-native-exhibit-board {\n      position:absolute;left:var(--native-x);top:var(--native-y);\n      transform:scale(var(--native-scale));transform-origin:top left;\n    }\n    .panda-native-exhibit-board>iframe {\n      display:block!important;position:absolute!important;inset:0!important;\n      width:100%!important;height:100%!important;transform:none!important;\n      opacity:1!important;visibility:inherit!important;border:0!important;zoom:1!important;\n    }\n    [data-panda-native-status=\"ready\"]>.panda-native-renderer {visibility:visible}\n    [data-panda-native-status=\"ready\"]>canvas,\n    [data-panda-native-status=\"ready\"]>.panda-reference-poster,\n    [data-panda-native-status=\"ready\"]>.panda-live-single-poster {visibility:hidden!important}\n  `;\n  document.head.append(style);\n\n  async function readPackage(entry) {\n    if (packages.has(entry.path)) return packages.get(entry.path);\n    const result = (async () => {\n      const controller = new AbortController();\n      const timer = setTimeout(() => controller.abort(), 12000);\n      const urls = [entry.path];\n      if (location.hostname === 'zhangqinkang.github.io' && entry.revision) {\n        const path = '/gh/zhangqinkang/zhangqinkang.github.io@'+entry.revision+entry.path;\n        urls.push('https://'+entry.host+'.jsdelivr.net'+path, 'https://cdn.jsdelivr.net'+path);\n      }\n      async function open(url) {\n        const response = await fetch(url, {signal:controller.signal, credentials:'omit'});\n        if (!response.ok) throw new Error('Original reference package unavailable');\n        const bytes = await response.arrayBuffer();\n        if (bytes.byteLength !== entry.size) throw new Error('Incomplete reference package');\n        const hash = [...new Uint8Array(await crypto.subtle.digest('SHA-256',bytes))]\n          .map(value=>value.toString(16).padStart(2,'0')).join('');\n        if (hash !== entry.checksum) throw new Error('Reference package checksum did not match');\n        const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));\n        return new Response(stream).json();\n      }\n      try {\n        return await Promise.any([...new Set(urls)].map(open));\n      } finally {\n        clearTimeout(timer);\n        controller.abort();\n      }\n    })().catch(error => {\n      packages.delete(entry.path);\n      throw error;\n    });\n    packages.set(entry.path,result);\n    return result;\n  }\n\n  function installScanArchive(modules) {\n    if (!modules || window.__portfolioExhibitScan) return;\n    const urls = new Map();\n    function moduleURL(path) {\n      if (urls.has(path)) return urls.get(path);\n      const source = modules[path];\n      if (typeof source !== 'string') throw new Error('Original scan module unavailable');\n      const address = new URL(path,location.origin);\n      let program = source.replace(/(\\b(?:from|import)\\s*)([\"'])(\\.\\/[^\"']+)\\2/g,\n        (_,prefix,quote,relative)=>prefix+quote+moduleURL(new URL(relative,address).pathname)+quote);\n      if (path === '/panda-original/scanning-hero.js') {\n        const clock = 'let startedAt = performance.now()';\n        program = program.replace(clock,clock+\n          \"\\n  canvas.addEventListener('portfolio-proof-enter',()=>{startedAt=performance.now()-440});\");\n      }\n      const url = URL.createObjectURL(new Blob([program],{type:'text/javascript'}));\n      urls.set(path,url);\n      return url;\n    }\n    window.__portfolioExhibitScan = moduleURL('/panda-original/scanning-hero.js');\n    addEventListener('pagehide',event=>{\n      if(!event.persisted)urls.forEach(url=>URL.revokeObjectURL(url));\n    },{once:true});\n  }\n\n  function size(state) {\n    const {surface,holder,entry} = state;\n    const scale = Math.max(surface.clientWidth/entry.width, surface.clientHeight/entry.height);\n    if (!scale) return;\n    holder.style.setProperty('--native-scale',scale);\n    holder.style.setProperty('--native-x',(surface.clientWidth-entry.width*scale)/2+'px');\n    holder.style.setProperty('--native-y',(surface.clientHeight-entry.height*scale)/2+'px');\n  }\n\n  function activate(state) {\n    const view = state.frame?.contentWindow;\n    if (!view) return;\n    for (const type of ['portfolio-preview-active','portfolio-preview-visible','portfolio-preview-enter']) {\n      view.postMessage({type,active:state.visible},location.origin);\n    }\n    if (state.visible && state.key==='result-hero') {\n      view.document.querySelector('.panda-embedded-scan')?.dispatchEvent(new Event('portfolio-proof-enter'));\n    }\n  }\n\n  function ready(state) {\n    if (state.surface.dataset.pandaNativeStatus==='ready') return;\n    state.surface.dataset.pandaNativeStatus='ready';\n    state.surface.dataset.portfolioProofFrame='ready';\n    state.surface.querySelector(':scope > canvas')?.__pandaDispose?.();\n    activate(state);\n  }\n\n  function check(state) {\n    const view = state.frame?.contentWindow;\n    if (!view || view.__portfolioNativeExhibit !== state.key) return;\n    const witness = content[state.key];\n    if (!witness) {\n      const nested = view.document.querySelector('iframe')?.contentWindow;\n      if (view.__portfolioReferenceReady || (state.key==='motion' && nested?.__portfolioReferenceReady)) ready(state);\n      return;\n    }\n    const node = view.document.querySelector(witness);\n    if (!node) return;\n    if (node.tagName==='IMG' && !node.naturalWidth) return;\n    if (node.tagName==='CANVAS' && Number(view.getComputedStyle(node).opacity)\u003c.5) return;\n    if (!node.getBoundingClientRect().width) return;\n    ready(state);\n  }\n\n  function mount(state) {\n    if (!state.markup || !state.near || state.frame || !state.surface.isConnected) return;\n    const {entry,surface} = state;\n    const frame = document.createElement('iframe');\n    frame.width=entry.width;frame.height=entry.height;frame.tabIndex=-1;\n    frame.title=state.title;\n    state.board.append(frame);\n    state.frame=frame;\n    size(state);\n\n    const view=frame.contentWindow, doc=frame.contentDocument;\n    doc.open();\n    try {\n      view.history.replaceState(null,'',entry.source);\n      view.__portfolioNativeExhibit=state.key;\n      doc.write(state.markup);\n    } finally {\n      doc.close();\n    }\n    activate(state);\n    const loaded=()=>check(state);\n    doc.addEventListener('load',loaded,true);\n    const pending=setInterval(()=>{\n      if(!frame.isConnected || surface.dataset.pandaNativeStatus==='ready') clearInterval(pending);\n      else check(state);\n    },80);\n    loaded();\n  }\n\n  function preload(state) {\n    if (state.markup || state.waiting) return;\n    state.waiting = readPackage(state.entry).then(markups => {\n      installScanArchive(markups.scanner);\n      state.markup = markups[state.key];\n      mount(state);\n    }).catch(()=>{\n      if (state.visible) setTimeout(()=>preload(state),500);\n    }).finally(()=>{state.waiting=null;});\n  }\n\n  function warm(entries, observer) {\n    for (const entry of entries) {\n      if (!entry.isIntersecting) continue;\n      const state=states.get(entry.target);\n      if (state) preload(state);\n      observer.unobserve(entry.target);\n    }\n  }\n  const early = new IntersectionObserver(warm,{rootMargin:'7600px 0px'});\n  const earlyForeword = new IntersectionObserver(warm,{rootMargin:'13500px 0px'});\n  const approaching = new IntersectionObserver(entries => {\n    for (const entry of entries) {\n      const state=states.get(entry.target);\n      if (!state) continue;\n      state.near=entry.isIntersecting;\n      if (state.near) {\n        preload(state);\n        mount(state);\n      }\n    }\n  },{rootMargin:'1450px 0px'});\n  const visible = new IntersectionObserver(entries => {\n    for (const entry of entries) {\n      const state=states.get(entry.target);\n      if (!state) continue;\n      state.visible=entry.isIntersecting;\n      if(state.visible && !state.markup)preload(state);\n      if(state.visible)check(state);\n      activate(state);\n    }\n  },{threshold:.04});\n  const resize=new ResizeObserver(entries=>{\n    entries.forEach(({target})=>{const state=states.get(target);if(state)size(state);});\n  });\n\n  // End archived alternate renderers before they start their playback clocks.\n  function retire(surface, holder) {\n    for (const frame of surface.querySelectorAll('iframe')) {\n      if (!holder.contains(frame) && frame.getAttribute('src')!=='about:blank') frame.src='about:blank';\n    }\n    surface.querySelector(':scope > canvas')?.__pandaDispose?.();\n  }\n\n  function scan(surface) {\n    const previous=states.get(surface);\n    if (previous) {\n      retire(surface,previous.holder);\n      return;\n    }\n    const title=surface.querySelector('img.panda-live-single-poster,img.panda-reference-poster')?.alt;\n    const key=titles[title], entry=delivery[key];\n    if (!entry) return;\n    const holder=document.createElement('div');\n    holder.className='panda-native-renderer';\n    surface.dataset.pandaNativeExhibit=key;\n    surface.dataset.pandaNativeStatus='preparing';\n    surface.append(holder);\n    const board=document.createElement('div');\n    board.className='panda-native-exhibit-board';\n    board.style.width=entry.width+'px';\n    board.style.height=entry.height+'px';\n    holder.append(board);\n    const state={key,title,entry,holder,board,surface};\n    states.set(surface,state);\n    retire(surface,holder);\n    (content[key] ? early : earlyForeword).observe(surface);\n    approaching.observe(surface);\n    visible.observe(surface);\n    resize.observe(surface);\n  }\n\n  new MutationObserver(records=>{\n    if (records.some(record=>record.removedNodes.length)) {\n      for (const surface of states.keys()) {\n        if (surface.isConnected) continue;\n        early.unobserve(surface);\n        earlyForeword.unobserve(surface);\n        approaching.unobserve(surface);\n        visible.unobserve(surface);\n        resize.unobserve(surface);\n        states.delete(surface);\n      }\n    }\n    for(const record of records) {\n      const node=record.target instanceof Element ? record.target : null;\n      const scene=node?.closest(selector);\n      if (scene && (record.type!=='attributes' || node.matches('iframe'))) scan(scene);\n      for(const child of record.addedNodes) {\n        if (!(child instanceof Element)) continue;\n        if(child.matches(selector))scan(child);\n        child.querySelectorAll(selector).forEach(scan);\n      }\n    }\n  }).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['src']});\n  document.querySelectorAll(selector).forEach(scan);\n})();\n\n(() => {\n  if (!/^\\/projects\\/pandaai\\/?$/.test(location.pathname)) return;\n  if (window.__portfolioPandaV3Document === document.documentElement) return;\n  window.__portfolioPandaV3Document = document.documentElement;\n  const selector = '.panda-v3-showcase .panda-live-site-viewport';\n  const heroOpening = \"data:image/webp;base64,UklGRnBaAABXRUJQVlA4IGRaAADwagKdASpABoQDPjEYi0QiIaEpIHRoSSAGCWlu+8t1e4Ff+Z1t6jnJZye6qbwJFb+TVz8x/hQ5/iN6r5sMRvfNP4X+1X5Fe//439qPyW9Jfx/7L/D/3r9pv8R84/6drf7YNSP5Z95vxf9//cn/K/uh8//8/w1/M/4j/n+oL+KfzX/H/3D9vP7h+6n1Yxbuuv2P/V9RH3C+2/7f8xf8P+6f1lfP+f/8R/nP+l7gn8//rP+q/wf7y/v/76Hh2+Y/sr8Af84/tH/C/xP5WfTF/X/9n/W/6z9o/cl+ff5n/tf6L4Cf5Z/V/9x/gv3p/x3///9H3h/+f3UfuT7Jn6+f9v8/wRNmzZs2bNmzZs2bNmzZs2bNmzZs2bNmzZs2bNmzZs2bNmzYfa3kyZMmTJjIRgWLFixYsWLFixYsWLFixYsWLFixYsWLFixYsWLFixYsWLFixYsWqUzp06dOnSxECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIEEGWLFixYsWLFixYsWLFixYsWLFixYsWLFixYsWLFixYsWLFixYsWLFixYsWeDx48ePHjx48ePHjx48ePHjx48ePHjx48ePHjx48ePHjx48ePHjx48ePHj0lq1atWrVq1atWrVq1atWrVq1atWrVq1atWrVq1atWrVq1atWrVq1atWrVq1atWrVq1atWrVq1atWrVq1atWrVq1atWrVq1atWrVq1atWrVq1atWrVq1atWrVq1atWrVq1atWrVq1atWrVq1atWrVq1atWrVq1atWrVq1atWrVq1atWlBevXr169evXr169evXr169evXr169evXr169evXr169evXr169evXr169evXr169evXr169evXr169evXr169evXr169evXr169evXr169evXr169evXcXIWLFixYsWLFixYsWLFixYsWLFixYsWLFixYsWLFixYsWLFixYsWLFixYp4KFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFCgrENaWQvBvwhgen3flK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\";\n  const frames = new Map();\n  const photo = document.createElement('style');\n  photo.textContent = `\n    ${selector}[data-v3-content-ready]>.panda-live-loading-poster {visibility:hidden!important;opacity:0!important}\n  `;\n  document.head.append(photo);\n  let pending=0;\n\n  function schedule() {\n    if (!pending) pending=requestAnimationFrame(update);\n  }\n\n  function queueUpcomingArtwork(doc) {\n    const {clientWidth,clientHeight}=doc.documentElement;\n    const lead = Math.ceil(clientHeight * .8);\n    for (const image of doc.images) {\n      if ((image.complete && image.naturalWidth) || !image.getAttribute('src')) continue;\n      const box=image.getBoundingClientRect();\n      const upcoming = box.width>2 && box.height>2 && box.bottom>-lead && box.right>0 &&\n        box.top\u003cclientHeight+lead && box.left\u003cclientWidth;\n      if (image.loading === 'lazy' && (upcoming || image.closest('.banner-section'))) {\n        image.fetchPriority = 'low';\n        image.loading = 'eager';\n      }\n    }\n  }\n\n  function nativeViewportMatches(frame, screen, doc) {\n    const width = screen.classList.contains('is-mobile') ? 390 : 1920;\n    const root = doc.documentElement;\n    const stack = doc.querySelector('.page-stack');\n    if (!root || !stack || Math.abs(root.clientWidth-width)>3 || root.scrollWidth>width+4) return false;\n    const page = stack.getBoundingClientRect();\n    if (page.left>4 || page.right\u003cwidth-4 || page.width>width+4) return false;\n    const view = screen.getBoundingClientRect(), inner = frame.getBoundingClientRect();\n    const margin = 4;\n    return inner.left\u003c=view.left+margin && inner.right>=view.right-margin &&\n      inner.height>view.height*.88 && inner.height\u003c=view.height+margin;\n  }\n\n  function update() {\n    pending=0;\n    for (const [screen,state] of frames) {\n      if (!screen.isConnected) {\n        state.document?.removeEventListener('scroll',schedule,true);\n        state.document?.removeEventListener('load',schedule,true);\n        state.resize?.disconnect();\n        observe.unobserve(screen);frames.delete(screen);continue;\n      }\n      if (!state.near) continue;\n      const frame=screen.querySelector('iframe');\n      const doc=frame?.contentDocument;\n      if (doc && doc!==state.document) {\n        state.document?.removeEventListener('scroll',schedule,true);\n        state.document?.removeEventListener('load',schedule,true);\n        state.resize?.disconnect();\n        state.stack=null;\n        state.extent=undefined;\n        state.document=doc;\n        doc.addEventListener('load',schedule,true);\n        doc.addEventListener('scroll',schedule,{passive:true,capture:true});\n        if (doc.documentElement && typeof ResizeObserver==='function') {\n          state.resize = new ResizeObserver(schedule);\n          state.resize.observe(doc.documentElement);\n        }\n      }\n      const stack=doc?.querySelector('.page-stack');\n      if (stack && state.stack!==stack) {\n        if (state.stack) state.resize?.unobserve(state.stack);\n        state.stack=stack;\n        state.resize?.observe(stack);\n      }\n      const hero=doc?.querySelector('img.hero-bg[src]');\n      if (hero && !hero.naturalWidth && !hero.src.startsWith('data:') &&\n          (frame.hasAttribute('data-full-original-v3') || hero.src.startsWith(\n          'https://design-ui-pandaai.pages.dev/_nuxt/hero-astronaut-wide.'))) {\n        hero.removeAttribute('srcset');\n        hero.src=heroOpening;\n      }\n      const heroReady=!hero || (hero.complete && hero.naturalWidth);\n      if (!heroReady && state.hero !== hero) {\n        state.hero=hero;\n        hero.addEventListener('load',schedule,{once:true});\n      }\n      if (doc?.body) queueUpcomingArtwork(doc);\n      const prepared=frame?.contentWindow?.__portfolioPreparedV3Page;\n      const stylesReady=prepared\n        ? doc.defaultView.getComputedStyle(doc.documentElement).getPropertyValue('--portfolio-v3-styles-ready').trim()==='1'\n        : doc?.readyState!=='loading';\n      const nativePainted=!!doc?.body && heroReady && stylesReady;\n      const fitted=nativePainted && nativeViewportMatches(frame, screen, doc);\n      const live=screen.classList.contains('is-ready') && fitted &&\n        doc.querySelectorAll('.page-stack > section').length>=8 &&\n        (frame.contentWindow?.__pandaFullViewport?.ready || doc.readyState!=='loading');\n      screen.toggleAttribute('data-v3-content-ready',live);\n      if (live) {\n        screen.dataset.v3Renderer='live-document';\n        const root=doc.scrollingElement;\n        const extent=root.scrollHeight-root.clientHeight;\n        if (state.extent!==extent) {\n          state.extent=extent;\n          window.dispatchEvent(new CustomEvent('tqx-live-frame-resize',{detail:doc}));\n        }\n        const phase=screen.closest('.panda-v3-showcase')?.dataset.scrollPhase;\n        const remaining=extent-root.scrollTop;\n        // The sticky controller may have measured before the footer fonts\n        // settled. Reconcile its end boundary with the actual document end.\n        if ((phase==='bottom-boundary'||phase==='bottom-ready') && remaining>0 && remaining\u003c=32) {\n          root.scrollTop=extent;\n        }\n      } else delete screen.dataset.v3Renderer;\n    }\n  }\n\n  const observe=new IntersectionObserver(entries=>{\n    for(const entry of entries){\n      const state=frames.get(entry.target);\n      if(!state)continue;\n      state.near=entry.isIntersecting;\n    }\n    schedule();\n  },{rootMargin:'3900px 0px'});\n\n  function add(screen) {\n    if(frames.has(screen))return;\n    frames.set(screen,{near:false});\n    observe.observe(screen);\n    screen.addEventListener('load',schedule,true);\n    const observer=new MutationObserver(schedule);\n    observer.observe(screen,{attributes:true,attributeFilter:['class']});\n  }\n\n  const scan=node=>{\n    if(!(node instanceof Element))return;\n    if(node.matches(selector))add(node);\n    node.querySelectorAll(selector).forEach(add);\n  };\n  addEventListener('scroll',schedule,{passive:true});\n  addEventListener('resize',schedule,{passive:true});\n  new MutationObserver(records=>{\n    for(const record of records)for(const child of record.addedNodes)scan(child);\n  }).observe(document.documentElement,{childList:true,subtree:true});\n  scan(document.documentElement);\n})();\n\n\n\n\n\n\n\n\n\n\n\n";
function completePandaArtwork() {
  if (window.__portfolioResidentArtwork || window.__portfolioCompletingArtwork) return;
  window.__portfolioCompletingArtwork = true;
  const notify = () => document.dispatchEvent(new Event('portfolio-resident-artwork'));
  window.__portfolioResidentAttachment?.then(artwork => {
    if (!artwork || window.__portfolioResidentArtwork) return;
    const script = document.createElement('script');
    script.text = artwork;
    document.head.append(script);
  });
  const load = async url => {
    const response = await fetch(url);
    if (!response.ok || !response.body) throw new Error('PandaAI art unavailable');
    return new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).json();
  };
  const paths = ["/__entries/panda-resident-layout-d5b2b5549c63.gz", "/__entries/panda-resident-layout-0e0f1d64fa94.gz"];
  for (const [index,path] of paths.entries()) {
    const ready = window.__portfolioPandaLayoutRequests?.[index] ?? load(path);
    ready.then(pixels => {
      if (!pixels) return;
      if (index) window.__portfolioResidentArtwork ??= pixels;
      else {
        window.__portfolioV3Atlas ??= pixels.__portfolioV3Atlas;
        window.__portfolioPinnedArtwork ??= pixels.__portfolioPinnedArtwork;
      }
      notify();
    }).catch(() => {});
  }
}
async function mountColdDocument(html, pending) {
  if (!pending) return false;
  const assets = await pending;
  if (!assets.some(asset => asset.text !== undefined)) return false;
  const tags = new Map();
  const annotated = preparePortfolioEntryMarkup(html).replace(/<(script|link)\b[^>]*>/gi, tag => {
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

  document.open();
  document.write((html => {
  if (matchMedia('(max-width:820px)').matches) {
    html = html.replace("    image.loading = 'eager';\n    if (srcset) image.removeAttribute('srcset');","    image.loading = 'eager';\n    if (preview.startsWith('data:image/') && preview.length <= 24576) image.decoding = 'sync';\n    if (srcset) image.removeAttribute('srcset');");
  }

  if (window.__portfolioOpeningUsedPandaMotion) delete window.__portfolioCoverContinuity;
  const openingMedia = '<script defer src="/_pages-project-opening-motion.js" data-project-opening-motion><' + '/script>';
  const firstPixels = "\u003cstyle data-first-pixels>.panda-case-hero .panda-case-hero-content :is(h1,.panda-case-hero-kicker,.panda-case-hero-deck) {\n  opacity:1!important;\n  transform:none!important;\n}\n\u003c/style>";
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
  return html.replace(/(<head(?:\s[^>]*)?>)/i, '$1' + '<script>' + projectReturn + '<' + '/script>' + firstPixels + fontHints + arena + playback + section);
})(annotated));
  document.close(); completePandaArtwork();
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
  let moduleText = asset.text.replace("/__entries/live-panda-art/1462594337106474.webp","data:image/webp;base64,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");
  for (const patches of [[["let c=0,d=","let railNearby=false,lastRailOffset=NaN,c=0,d="],["let r=Math.min(n.distance,Math.max(0,58-t.getBoundingClientRect().top)),i=","let r=Math.min(n.distance,Math.max(0,58-t.getBoundingClientRect().top));if(r===lastRailOffset)return;lastRailOffset=r;let i="],["p=()=>{c||=requestAnimationFrame(f)}","p=()=>{if(railNearby&&!c)c=requestAnimationFrame(f)}"],["a.scrollLeft=0,p()},h=new ResizeObserver(m);return h.observe(a)","a.scrollLeft=0,lastRailOffset=NaN,f()},railProximity=new IntersectionObserver(([entry])=>{railNearby=entry.isIntersecting;if(railNearby)p()},{rootMargin:'600px 0px'}),h=new ResizeObserver(m);return railProximity.observe(t),h.observe(a)"],["cancelAnimationFrame(c),h.disconnect(),window.removeEventListener(`resize`,m)","cancelAnimationFrame(c),railProximity.disconnect(),h.disconnect(),window.removeEventListener(`resize`,m)"]],[["let T=0,N=","let railNearby=false,lastRailOffset=NaN,T=0,N="],["let z=Math.min(A.distance,Math.max(0,58-k.getBoundingClientRect().top)),D=","let z=Math.min(A.distance,Math.max(0,58-k.getBoundingClientRect().top));if(z===lastRailOffset)return;lastRailOffset=z;let D="],["L=()=>{T||=requestAnimationFrame(M)}","L=()=>{if(railNearby&&!T)T=requestAnimationFrame(M)}"],["E.scrollLeft=0,L()},I=new ResizeObserver(C);return I.observe(E)","E.scrollLeft=0,lastRailOffset=NaN,M()},railProximity=new IntersectionObserver(([entry])=>{railNearby=entry.isIntersecting;if(railNearby)L()},{rootMargin:'600px 0px'}),I=new ResizeObserver(C);return railProximity.observe(k),I.observe(E)"],["cancelAnimationFrame(T),I.disconnect(),window.removeEventListener(\"resize\",C)","cancelAnimationFrame(T),railProximity.disconnect(),I.disconnect(),window.removeEventListener(\"resize\",C)"]]]) {
    if (patches.every(([before]) => moduleText.includes(before))) {
      for (const [before,after] of patches) moduleText = moduleText.replace(before,after);
    }
  }
  const source = moduleText.replace(/(\b(?:from|import)\s*)(["'])(\.[^"']+)\2/g,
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
      await readLiveArchive(archive, verify) ??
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


;

(() => {
  if(window.__portfolioNormalBoot)return;
  window.__portfolioNormalBoot=true;
  const variants=[{"resources":["/assets/index-BtTUqiWb-pages-live.js?v=pages-native-9","/assets/index-D-bYn1Q5.css"],"path":"/__entries/panda-desktop.html","mirror":"https://gcore.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@44e5fbd28851e76f7a35ec65dc7f9f35eca52947/__entries/panda-desktop.html","digest":"e28bdf9ffd03970d353a8d79efd7afd5ab629751a06fac596afee162b0897c41","coldAssets":[{"kind":"module","url":"/assets/index-BtTUqiWb-pages-live.js?v=pages-native-9","digest":"c43f5207a3bdce49015a83c55a214392e96520086d3b12d1d57b290e3156f612","mirror":"https://gcore.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@7129ef22ce59697dcf9f302ba1bb2cd3afd437b6/assets/index-BtTUqiWb-pages-live.js"},{"kind":"style","url":"/assets/index-D-bYn1Q5.css","digest":"0fb2ca530f4a49ee09264af2ae7009540cace399ea8b354b99c04a945e8cb0d6","mirror":"https://testingcf.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@d6e4c24554cb86a36a5cefae72e6fabc5c011cc5/assets/index-D-bYn1Q5.css"}],"coldArchive":{"path":"/__entries/panda-desktop-interactive-2357b58e36fc.gz","digest":"2357b58e36fc78d8a3965325d9b54aee815b22eb8cdc0b5c83a3c226afc3ef63","mirror":"https://fastly.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@7129ef22ce59697dcf9f302ba1bb2cd3afd437b6/__entries/panda-desktop-startup.gz","preferred":"/__entries/panda-desktop-interactive-2357b58e36fc.gz","reserve":"/__entries/panda-desktop-interactive-2357b58e36fc.gz","size":414852,"sameOriginHedge":280},"archiveFirst":true,"pandaFrame":{"path":"/__entries/panda-mockup-index.html","digest":"c7fe8d029431ca442a076c269394faa61b5d8f073ff2bd4d7bc81aa6915f351b","mirror":"https://fastly.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@99e48b5c2fcde5a93f4bbfa9ce79a9e750ef7ce3/__entries/panda-mockup-index.html","preferred":"https://testingcf.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@6348051537bdb451b22f1872034046bc9ae1579e/__entries/panda-mockup-index.html","reserve":"https://gcore.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@6348051537bdb451b22f1872034046bc9ae1579e/__entries/panda-mockup-index.html","size":592530,"pack":{"path":"/__startup-packs/c7fe8d029431ca442a076c26/","parts":5}},"pandaScan":{"path":"/panda-original/pages-scan-modules.gz","digest":"0e3f664d4eea7fcf6252ad117e176c30398c934bb72f65b0727650542609be28","mirror":"https://fastly.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@99e48b5c2fcde5a93f4bbfa9ce79a9e750ef7ce3/panda-original/pages-scan-modules.gz","preferred":"https://gcore.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@6dbdcd2b336466e2e12b80eeab69e0ce83113b75/panda-original/pages-scan-modules.gz","reserve":"https://testingcf.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@6dbdcd2b336466e2e12b80eeab69e0ce83113b75/panda-original/pages-scan-modules.gz","size":270844,"pack":{"path":"/__startup-packs/0e3f664d4eea7fcf6252ad11/","parts":6}},"motionViewport":{"path":"/__entries/panda-reference-viewport.gz","mirror":"/__entries/panda-reference-viewport.gz","size":308445,"digest":"ec52c137adc37c665c2049ad66dcfd3efb7c05502a9da5c2226ec0a90566e9d9","hedgeDelay":450,"preferred":"https://fastly.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@e5d30b4028259524ba138ea7b2dfb4972a3fcb01/__entries/panda-reference-viewport.gz","reserve":"https://gcore.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@e5d30b4028259524ba138ea7b2dfb4972a3fcb01/__entries/panda-reference-viewport.gz"},"pandaField":{"path":"/__entries/panda-field-photos.json?v=5cec78fc151d","digest":"5cec78fc151dd2f811e8c6c65d30e84a563b095c3d84ff11c50cf84173771728","preferred":"https://gcore.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@4c847b16d655c02f4924d32f3a6c126ecc876d98/__entries/panda-field-photos.json","reserve":"https://cdn.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@4c847b16d655c02f4924d32f3a6c126ecc876d98/__entries/panda-field-photos.json"}},{"resources":["/assets/index-B4cBenVn-pages-panda-mobile.js?v=pages-native-4","/assets/pixel-city-renderer-CcLwTB12.js","/assets/src-4DghefQ5.js","/assets/src-_UQREVRZ.css","/assets/index-CJiVI02r.css"],"path":"/__entries/panda-mobile.html","mirror":"https://gcore.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@d6e4c24554cb86a36a5cefae72e6fabc5c011cc5/__entries/panda-mobile.html","digest":"6060fffadbcc06ed0c4c0c150a4a19afa0f0216ab78b33cacb11c3049277d4e3","pack":{"path":"/__startup-packs/6060fffadbcc06ed0c4c0c15/","parts":5},"coldAssets":[{"kind":"module","url":"/assets/index-B4cBenVn-pages-panda-mobile.js?v=pages-native-4","digest":"f16b2cee138a2bee399c53be3f09345cc391e8ad67d52d117a3baf7f76ee2eea","mirror":"https://testingcf.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@7129ef22ce59697dcf9f302ba1bb2cd3afd437b6/assets/index-B4cBenVn-pages-panda-mobile.js"},{"kind":"dependency","url":"/assets/src-4DghefQ5.js","digest":"c97c0b2af9071a14dcacd6794449bfec6250dd8aecb160459487462b30fe9347","mirror":"https://gcore.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@158336ca39bf8bd54d760471500f7ce9d0e7dad7/assets/src-4DghefQ5.js"},{"kind":"dependency","url":"/assets/pixel-city-renderer-CcLwTB12.js","digest":"443bf7742495c620e90d83d61d2edeecbe7d7cd7be40d606fbd794d733f781aa","mirror":"https://fastly.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@99e48b5c2fcde5a93f4bbfa9ce79a9e750ef7ce3/assets/pixel-city-renderer-CcLwTB12.js"},{"kind":"style","url":"/assets/src-_UQREVRZ.css","digest":"789255caa5c2c3bf0cd9a6af878fd9582d24ffcd9eea36266c91653250ca9f80","mirror":"https://fastly.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@99e48b5c2fcde5a93f4bbfa9ce79a9e750ef7ce3/assets/src-_UQREVRZ.css"},{"kind":"style","url":"/assets/index-CJiVI02r.css","digest":"efdfe9b9341d32f14402c07857fdfd819493b4d971cbba28265727ba1c77aaff","mirror":"https://fastly.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@99e48b5c2fcde5a93f4bbfa9ce79a9e750ef7ce3/assets/index-CJiVI02r.css"}],"coldArchive":{"path":"/__entries/panda-mobile-interactive-c4fd0949e9bf.gz","digest":"c4fd0949e9bffd00b17032c3014aba420609fe98865070c19dc13ea6646bf581","mirror":"https://testingcf.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@7129ef22ce59697dcf9f302ba1bb2cd3afd437b6/__entries/panda-mobile-startup.gz","preferred":"/__entries/panda-mobile-interactive-c4fd0949e9bf.gz","reserve":"/__entries/panda-mobile-interactive-c4fd0949e9bf.gz","size":558660,"safariOriginFirst":true,"sameOriginHedge":280},"archiveFirst":true,"mobileReference":{"path":"/reference-sites/foreword-frames/player.js?v=pages-native-2","digest":"2cc3f479d31ac616a0c4e284d55077dc6ca90bd1342c0f9a1099a64e7d23243c","preferred":"https://gcore.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@63fff4d1ec0b12c693201ddd3d3de6119ba52c18/reference-sites/foreword-frames/player.js","reserve":"https://testingcf.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@63fff4d1ec0b12c693201ddd3d3de6119ba52c18/reference-sites/foreword-frames/player.js"},"individualFallbackDelay":2250}];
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
  async function mount(html) {
  document.open();
    document.write((html => {
  if (matchMedia('(max-width:820px)').matches) {
    html = html.replace("    image.loading = 'eager';\n    if (srcset) image.removeAttribute('srcset');","    image.loading = 'eager';\n    if (preview.startsWith('data:image/') && preview.length <= 24576) image.decoding = 'sync';\n    if (srcset) image.removeAttribute('srcset');");
  }

  if (window.__portfolioOpeningUsedPandaMotion) delete window.__portfolioCoverContinuity;
  const openingMedia = '<script defer src="/_pages-project-opening-motion.js" data-project-opening-motion><' + '/script>';
  const firstPixels = "\u003cstyle data-first-pixels>.panda-case-hero .panda-case-hero-content :is(h1,.panda-case-hero-kicker,.panda-case-hero-deck) {\n  opacity:1!important;\n  transform:none!important;\n}\n\u003c/style>";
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
  return html.replace(/(<head(?:\s[^>]*)?>)/i, '$1' + '<script>' + projectReturn + '<' + '/script>' + firstPixels + fontHints + arena + playback + section);
})(preparePortfolioEntryMarkup(html)));
    document.close(); completePandaArtwork();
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
      await mount(html);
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
    await mount(html);
  } catch {
    const link = document.createElement('a');
    link.href = 'https://e1fc82ea.zhangqinkang.pages.dev' + location.pathname + location.search + location.hash;
    link.textContent = '打开首发作品集';
    (document.body || document.documentElement).append(link);
  }
})();



async function readLiveArchive(archive, verify) {
  const pending = window.__portfolioLiveArchive;
  if (pending?.path !== archive.path) return null;
  try {
    const response = await pending.response;
    if (!response?.ok) return null;
    const bytes = await verify(await response.clone().arrayBuffer(), archive.digest);
    return {bytes,source:'parts'};
  } catch {
    return null;
  }
}
