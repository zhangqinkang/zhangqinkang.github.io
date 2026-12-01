window.__portfolioCaseVisibleArtwork="(() => {\n  window.__portfolioStartCaseResources?.();\n  const route = location.pathname.replace(/\\/+$/, '').split('/').pop();\n  const manifest = {\"pandaai\":[\"/__entries/pandaai-visible-1ad43eb74f1e.gz\",\"/__entries/pandaai-visible-0f6c8d699ece.gz\",\"/__entries/pandaai-visible-638277f582f7.gz\",\"/__entries/pandaai-visible-f29e1b20bc14.gz\",\"/__entries/pandaai-visible-cf98f648205a.gz\"]};\n  const current = manifest[route];\n  const prepared = window.__portfolioPreparedSectionArt;\n  if (!current && !prepared) return;\n  const candidates = new Map();\n  const tracked = new WeakMap();\n  const restored = new WeakMap();\n  const backdrops = new WeakMap();\n  const nearby = new Set();\n  const pinned = {\"/projects/pandaai/quantskills-first-screen.png\":\"data:image/webp;base64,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\"};\n  const decoded = new Map();\n  const available = new Set();\n  const queue = new Set();\n  let warming = false;\n\n  function decode(preview) {\n    if (decoded.has(preview)) return decoded.get(preview);\n    const image = new Image();\n    image.src = preview;\n    const result = image.decode().then(() => {\n      available.add(preview);\n      return image;\n    }).catch(() => null);\n    decoded.set(preview, result);\n    return result;\n  }\n\n  for (const preview of Object.values(pinned)) decode(preview);\n\n  function warmPreviews() {\n    if (warming || !queue.size) return;\n    warming = true;\n    const work = () => {\n      for (const preview of Array.from(queue).slice(0, 6)) {\n        queue.delete(preview);\n        decode(preview);\n      }\n      warming = false;\n      warmPreviews();\n    };\n    if (typeof requestIdleCallback === 'function') requestIdleCallback(work, {timeout:130});\n    else setTimeout(work, 24);\n  }\n\n  function pathFor(value) {\n    try {\n      const url = new URL(value, location.href);\n      if (url.origin === location.origin) return url.pathname;\n      if (url.hostname === 'design-ui-pandaai.pages.dev' && url.pathname.startsWith('/_nuxt/')) return '/panda-live' + url.pathname;\n    } catch {}\n  }\n\n  function keepPainted(image, pixels) {\n    const current = backdrops.get(image);\n    const style = image.style;\n    const fit = getComputedStyle(image);\n    if (!current && fit.backgroundImage !== 'none') return;\n    const previous = current?.previous ?? [\n      style.backgroundImage, style.backgroundSize, style.backgroundPosition, style.backgroundRepeat,\n      image.getAttribute('data-portfolio-pinned-preview'),\n    ];\n    const state = {previous};\n    backdrops.set(image, state);\n    style.backgroundImage = `url(\"${pixels}\")`;\n    style.backgroundSize = fit.objectFit === 'fill' ? '100% 100%' :\n      fit.objectFit === 'cover' ? 'cover' : 'contain';\n    style.backgroundPosition = fit.objectPosition;\n    style.backgroundRepeat = 'no-repeat';\n    image.dataset.portfolioPinnedPreview = 'true';\n    image.addEventListener('load', () => requestAnimationFrame(() => {\n      if (backdrops.get(image) !== state || !image.complete || !image.naturalWidth) return;\n      backdrops.delete(image);\n      [style.backgroundImage, style.backgroundSize, style.backgroundPosition, style.backgroundRepeat] = previous;\n      if (previous[4] === null) delete image.dataset.portfolioPinnedPreview;\n      else image.setAttribute('data-portfolio-pinned-preview', previous[4]);\n    }), {once:true});\n  }\n\n  function makeResident(image) {\n    if (!image.isConnected || image.closest('picture,.panda-proof-live-preview,.panda-reference-live-window')) return;\n    const currentSource = image.getAttribute('src');\n    if (restored.get(image) === currentSource) return;\n    let state = tracked.get(image);\n    if (state && currentSource !== state.source && currentSource !== state.preview) {\n      tracked.delete(image);\n      state = undefined;\n    }\n    if (!state && image.complete && image.naturalWidth) return;\n    const source = state?.source ?? currentSource;\n    const path = source && pathFor(source);\n    const candidate = candidates.get(path);\n    if (!candidate || (state?.candidate === candidate &&\n        (!state.preview || state.preview === currentSource))) return;\n    if (!state) {\n      state = {source, preview:null, srcset:image.getAttribute('srcset'), sizes:image.getAttribute('sizes')};\n      tracked.set(image, state);\n    }\n    state.candidate = candidate;\n    const draw = () => {\n      if (!image.isConnected || tracked.get(image) !== state || state.candidate !== candidate) return;\n      const current = image.getAttribute('src');\n      if ((current !== state.source && current !== state.preview) ||\n          (current === state.source && image.complete && image.naturalWidth)) return;\n      if (nearby.has(image)) retainOriginal(image, state);\n      if (nearby.has(image)) keepPainted(image, candidate.preview);\n      state.preview = candidate.preview;\n      image.removeAttribute('srcset');\n      image.src = candidate.preview;\n    };\n    if (available.has(candidate.preview)) draw();\n    else decode(candidate.preview).then(thumbnail => { if (thumbnail) draw(); }).catch(() => {});\n  }\n\n  function retainOriginal(image, state) {\n    if (state.restoring) return;\n    state.restoring = true;\n    const copy = new Image();\n    const {srcset, sizes} = state;\n    if (sizes) copy.sizes = sizes;\n    if (srcset) copy.srcset = srcset;\n    copy.src = state.source;\n    copy.decode().then(() => {\n      if (tracked.get(image) !== state || image.getAttribute('src') !== state.preview) return;\n      if (nearby.has(image)) keepPainted(image, state.preview);\n      tracked.delete(image);\n      restored.set(image, state.source);\n      if (sizes) image.sizes = sizes;\n      if (srcset) image.srcset = srcset;\n      image.src = state.source;\n    }).catch(() => {state.restoring = false;});\n  }\n\n  const observe = new IntersectionObserver(entries => {\n    for (const item of entries) {\n      const image = item.target;\n      if (!item.isIntersecting) {\n        nearby.delete(image);\n        continue;\n      }\n      nearby.add(image);\n      if (image.loading === 'lazy') image.loading = 'eager';\n      const state = tracked.get(image);\n      if (state?.preview) retainOriginal(image, state);\n      makeResident(image);\n    }\n  }, {rootMargin:'2100px 280px'});\n\n  function scan(root) {\n    if (!(root instanceof Element)) return;\n    const images = root.matches('img[src]') ? [root] : root.querySelectorAll('img[src]');\n    for (const image of images) if (!image.complete || !image.naturalWidth) {\n      observe.observe(image);\n      makeResident(image);\n    }\n  }\n\n  function receive(map, quality = 1) {\n    if (!map || typeof map !== 'object') return;\n    for (const [key,preview] of Object.entries(map)) {\n      const current = candidates.get(key);\n      if (current?.preview !== preview && (current?.quality ?? 0) \u003c= quality) {\n        candidates.set(key,{preview,quality});\n        if (route === 'pandaai' && !decoded.has(preview)) queue.add(preview);\n      }\n    }\n    for (const image of nearby) makeResident(image);\n    warmPreviews();\n  }\n\n  receive(window.__portfolioLeadingCaseArt);\n  receive(pinned, 2);\n  const revealResident = () => {\n    const artwork = window.__portfolioPinnedArtwork;\n    if (artwork) for (const preview of Object.values(artwork)) decode(preview);\n    receive(artwork, 2);\n    receive(window.__portfolioResidentArtwork, .25);\n  };\n  document.addEventListener('portfolio-resident-artwork', revealResident);\n  revealResident();\n  window.__portfolioTaskboardFirstPaint?.then(art => receive(art, .5)).catch(() => {});\n  window.__portfolioTaskboardDetailedPaint?.then(art => receive(art, .75)).catch(() => {});\n  if (current) {\n    const requests = window.__portfolioNearSectionArtwork?.[route] || current.map(path=>fetch(path,{priority:'low'})\n      .then(response => {\n        if (!response.ok || !response.body) return null;\n        return new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).json();\n      }));\n    for (const pending of requests) pending.then(receive).catch(()=>{});\n  }\n  if (prepared) prepared.then(receive).catch(()=>{});\n  new MutationObserver(records=>{\n    for (const record of records) {\n      if (record.type === 'attributes' && record.target instanceof HTMLImageElement) makeResident(record.target);\n      else for (const node of record.addedNodes) scan(node);\n    }\n  }).observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:['src','srcset']});\n  scan(document.documentElement);\n})();\n";;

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

window.__portfolioInlineVisualStarts="\n\n(() => {\n  if (!/AppleWebKit/.test(navigator.userAgent) ||\n      /Chrome|Chromium|Edg|OPR/.test(navigator.userAgent) ||\n      !/^\\/projects\\/pandaai\\/?$/.test(location.pathname)) return;\n  const selector = '.panda-v3-showcase .panda-live-site-canvas:has(>iframe.panda-v3-live-frame)';\n  const sheet = document.createElement('style');\n  sheet.textContent = `${selector}[data-sample-transform] {\n    zoom: 1 !important;\n    transform-origin: top left;\n    transform: scale(var(--panda-sample-scale)) !important;\n    left: var(--panda-sample-left) !important;\n    top: var(--panda-sample-top) !important;\n  }`;\n  (document.head || document.documentElement).append(sheet);\n  const observed = new WeakSet();\n  function adjust(board) {\n    const screen = board.parentElement;\n    const width = screen.classList.contains('is-mobile') ? 390 : 1920;\n    const height = width === 390 ? 844 : 1080;\n    const scale = Math.min(screen.clientWidth / width, screen.clientHeight / height);\n    if (!scale) return;\n    const heightLeft = screen.clientHeight - height * scale;\n    board.style.setProperty('--panda-sample-scale', String(scale));\n    board.style.setProperty('--panda-sample-left', `${(screen.clientWidth - width * scale) / 2}px`);\n    board.style.setProperty('--panda-sample-top', `${width === 390 ? heightLeft : heightLeft / 2}px`);\n    board.dataset.sampleTransform = '';\n  }\n  const fit = new ResizeObserver(entries => {\n    for (const {target} of entries) {\n      const board = target.querySelector(selector);\n      if (board) adjust(board);\n      else fit.unobserve(target);\n    }\n  });\n  function attach(board) {\n    if (!board || observed.has(board)) return;\n    observed.add(board);\n    adjust(board);\n    fit.observe(board.parentElement);\n  }\n  function scan(root) {\n    if (!(root instanceof Element)) return;\n    if (root.matches(selector)) attach(root);\n    if (root.matches('iframe.panda-v3-live-frame') && root.parentElement?.matches(selector)) attach(root.parentElement);\n    root.querySelectorAll(selector).forEach(attach);\n  }\n  new MutationObserver(records => {\n    for (const record of records) for (const node of record.addedNodes) scan(node);\n  }).observe(document.documentElement, {subtree:true,childList:true});\n  scan(document.documentElement);\n})();\n\n(() => {\n  if (!/^\\/projects\\/pandaai\\/?$/.test(location.pathname)) return;\n  const selector = '.panda-v3-showcase';\n  const observed = new WeakSet();\n  function scan() {\n    for (const section of document.querySelectorAll(selector)) {\n      if (observed.has(section)) continue;\n      observed.add(section);\n      near.observe(section);\n    }\n  }\n  const near = new IntersectionObserver(entries => {\n    if (!entries.some(entry => entry.isIntersecting)) return;\n    const script = document.createElement('script');\n    script.src = '/_pages-panda-first-release-display.js?v=fit-edge';\n    document.head.append(script);\n    near.disconnect();\n    inserted.disconnect();\n  }, {rootMargin:'7800px 100px'});\n  const inserted = new MutationObserver(scan);\n  inserted.observe(document.documentElement,{subtree:true,childList:true});\n  scan();\n})();\n(() => {\n  if (!/^\\/projects\\/pandaai\\/?$/.test(location.pathname)) return;\n  const selector = '.panda-v3-showcase iframe[data-full-original-v3]';\n  const style = document.createElement('style');\n  style.textContent = '.panda-v3-showcase [data-original-fit-opening]>.panda-live-loading-poster{visibility:visible!important;opacity:1!important}';\n  document.head.append(style);\n  const frames = new WeakSet();\n\n  function add(frame) {\n    if (frames.has(frame)) return;\n    const screen = frame.closest('.panda-live-site-viewport');\n    if (!screen) return;\n    frames.add(frame);\n    let documentWithEvents;\n    let retry;\n    let retryUntil = performance.now() + 10000;\n    function update() {\n      if (!frame.isConnected) return;\n      const source = frame.contentDocument;\n      const root = source?.documentElement;\n      const viewport = frame.contentWindow?.__pandaFullViewport;\n      clearTimeout(retry);\n      if (!viewport?.ready && performance.now() \u003c retryUntil) retry = setTimeout(update, 120);\n      const max = root ? root.scrollHeight - root.clientHeight : 0;\n      const originalCover = !viewport?.ready || !max || root.scrollTop \u003c max * .025;\n      screen.toggleAttribute('data-original-fit-opening', originalCover);\n      if (source && source !== documentWithEvents) {\n        documentWithEvents?.removeEventListener('scroll', update, true);\n        documentWithEvents = source;\n        source.addEventListener('scroll', update, {capture:true,passive:true});\n      }\n    }\n    frame.addEventListener('load', update);\n    new MutationObserver(() => {\n      retryUntil = performance.now() + 10000;\n      update();\n    }).observe(frame, {attributes:true,attributeFilter:['src','srcdoc']});\n    update();\n  }\n\n  function scan(node) {\n    if (!(node instanceof Element)) return;\n    if (node.matches(selector)) add(node);\n    node.querySelectorAll(selector).forEach(add);\n  }\n  new MutationObserver(records => {\n    for (const record of records) for (const node of record.addedNodes) scan(node);\n  }).observe(document, {subtree:true,childList:true});\n  scan(document.documentElement);\n})();\n\n\n(() => {\n  if (!/^\\/projects\\/pandaai\\/?$/.test(location.pathname)) return;\n  const narrow = matchMedia('(max-width: 820px)').matches;\n  const oldProofPaths = {\n    '/reference-sites/reactbits/component-preview/stack/index.html': '/reference-sites/reactbits/components/scroll-stack/index.html?v=20260814v',\n    '/reference-sites/reactbits/component-preview/logo/index.html': '/reference-sites/reactbits/animations/logo-loop/index.html?v=20260814v',\n  };\n  const proofNames = {\n    '21st.dev \u00b7 Futuristic Hero': 'source-hero',\n    '21st.dev \u00b7 Gallery with Image Cards': 'source-gallery',\n    'React Bits \u00b7 Scroll Stack': 'source-stack',\n    'React Bits \u00b7 Logo Loop': 'source-loop',\n    '\u5b87\u822a\u5458\u626b\u63cf Hero': 'result-hero',\n    '\u91cf\u5316\u5de5\u4f5c\u573a\u666f\u8f6e\u64ad': 'result-gallery',\n    '\u5b98\u65b9\u7b56\u7565\u6a21\u677f\u53e0\u5361': 'result-stack',\n    '\u5408\u4f5c\u4f19\u4f34\u53cc\u5411\u5faa\u73af': 'result-loop',\n  };\n  const art = {\"preface-motion\":\"data:image/webp;base64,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\",\"preface-electric\":\"data:image/webp;base64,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\"};\n  window.__portfolioStartCaseResources?.();\n  const richerArtwork = window.__portfolioExhibitArtwork;\n  if (richerArtwork) richerArtwork.then(pictures=>{\n    if (!pictures) return;\n    Object.assign(art,pictures);\n    document.querySelectorAll('.panda-proof-live-preview,.panda-reference-live-window')\n      .forEach(surface => states.get(surface)?.refresh?.());\n  }).catch(()=>{});\n  const states = new WeakMap();\n  const target = '.panda-proof-live-preview,.panda-reference-live-window';\n  const css = document.createElement('style');\n  css.textContent = `\n    ${target.split(',').map(name => name + '>.panda-original-clip').join(',')} {\n      position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:2;\n      opacity:0;pointer-events:none;\n    }\n    [data-original-exhibit-motion=\"starting\"]>.panda-original-clip,\n    [data-original-exhibit-motion=\"playing\"]>.panda-original-clip{opacity:1}\n    [data-original-exhibit-motion][data-original-exhibit-kind=\"foreword\"]>canvas{visibility:hidden}\n  `;\n  document.head.append(css);\n\n  function descriptor(surface) {\n    const poster = surface.querySelector('img.panda-live-single-poster,img.panda-reference-poster');\n    if (!poster) return;\n    const title = poster.alt;\n    const proof = proofNames[title];\n    if (proof) {\n      const base = '/projects/pandaai/proof-clips/' + proof;\n      return {poster, image:base + '.jpg', clip:base + '.mp4', entry:0, proof};\n    }\n    if (!surface.closest('.panda-reference-preface-card')) return;\n    const motion = /MotionSites/i.test(title);\n    if (!motion && !/React Bits/i.test(title)) return;\n    const picture = motion ? 'preface-motion' : 'preface-electric';\n    if (!narrow) return {poster, image:picture, foreword:true};\n    const original = '/reference-sites/foreword-frames/panda-' + (motion ? 'motion' : 'electric') + '.mp4';\n    return {\n      poster, image:picture,\n      clip:motion ? '/reference-sites/foreword-frames/panda-motion-mobile.mp4' : original + '?v=full-first-release',\n      original, entry:motion ? .087 : 2.006, foreword:true,\n    };\n  }\n\n  function restoreSource(frame) {\n    if (narrow) return;\n    const url = new URL(frame.src,location.href);\n    const original = oldProofPaths[url.pathname];\n    if (original) {\n      frame.src = original;\n      return;\n    }\n    const proof = url.searchParams.get('proof');\n    if (url.pathname === '/panda-live/index.html' && ['hero','persona-carousel','scroll-stack','logo-loop'].includes(proof)) {\n      frame.src = '/panda-live/proof-' + proof + '.html' + url.search;\n    }\n  }\n\n  function nativeVisible(surface) {\n    if (!surface.classList.contains('is-loaded')) return false;\n    const frame = surface.querySelector('iframe');\n    if (frame) {\n      const d=frame.contentDocument;\n      return !!d?.body?.childElementCount && d.readyState !== 'loading';\n    }\n    if (Number(surface.dataset.motionFrames) > 1) return true;\n    const canvas=surface.querySelector('canvas');\n    return Number(canvas?.__pandaRenderedFrames) > 1;\n  }\n\n  function attach(surface) {\n    for (const frame of surface.querySelectorAll('iframe')) restoreSource(frame);\n    if (states.has(surface)) return;\n    const config=descriptor(surface);\n    if (!config) return;\n    const {poster,image,clip,entry,foreword,proof,original}=config;\n    let refresh;\n    if (image) {\n      const photo=() => {\n        const fallback = foreword ? '/projects/pandaai/proof-clips/' + image + '.jpg' : image;\n        const display = art[image] || (poster.naturalWidth || poster.currentSrc.startsWith('data:') ? null : fallback);\n        if(display && poster.getAttribute('src')!==display) poster.src=display;\n        if(poster.hasAttribute('srcset')) poster.removeAttribute('srcset');\n      };\n      refresh=photo;\n      photo();\n      new MutationObserver(photo).observe(poster,{attributes:true,attributeFilter:['src','srcset']});\n    }\n    poster.loading='eager';\n    if (!clip) {\n      states.set(surface, {refresh});\n      return;\n    }\n    const video=document.createElement('video');\n    video.className='panda-original-clip';\n    video.muted=true;video.defaultMuted=true;video.loop=true;video.playsInline=true;\n    video.preload='none';\n    video.setAttribute('aria-hidden','true');\n    surface.append(video);\n    surface.dataset.originalExhibitKind=foreword?'foreword':proof;\n    const state={video,clip,entry,original,visible:false,native:false,refresh,advanced:false};\n    states.set(surface,state);\n    if (entry) video.addEventListener('loadedmetadata',()=> {video.currentTime=Math.min(entry,video.duration||entry);},{once:true});\n    const onFirstFrame=()=>{\n      if (!state.visible || state.native || video.seeking) return;\n      surface.dataset.originalExhibitMotion='playing';\n      if (foreword) surface.querySelector('canvas')?.__pandaDispose?.();\n    };\n    const releaseFirstFrame=()=>{\n      if (!state.visible || state.native || video.seeking || video.readyState\u003c2) return;\n      if (!surface.dataset.originalExhibitMotion) surface.dataset.originalExhibitMotion='starting';\n      if (video.paused) video.play().catch(()=>{});\n    };\n    state.releaseFirstFrame=releaseFirstFrame;\n    video.addEventListener('loadeddata',releaseFirstFrame);\n    video.addEventListener('seeked',releaseFirstFrame);\n    video.addEventListener('timeupdate',()=>{ if(video.currentTime>entry+.02){state.advanced=true;onFirstFrame();} });\n    video.addEventListener('playing',()=>{\n      if (typeof video.requestVideoFrameCallback==='function') video.requestVideoFrameCallback(onFirstFrame);\n      else onFirstFrame();\n    });\n    const reconcile=()=>{\n      const native=!foreword&&nativeVisible(surface);\n      if (native===state.native) return;\n      state.native=native;\n      if (native) {\n        delete surface.dataset.originalExhibitMotion;\n        video.pause();\n        if(!state.backup)retireHedge(state);\n      } else if (state.visible) video.play().catch(()=>{});\n    };\n    new MutationObserver(reconcile).observe(surface,{attributes:true,attributeFilter:['class','data-motion-frames'],subtree:true,childList:true});\n    if (foreword) prepareForeword.observe(surface);\n    else prepare.observe(surface);\n    play.observe(surface);\n    reconcile();\n  }\n\n  function retireHedge(state) {\n    clearTimeout(state.timer);\n    state.timer=0;\n  }\n\n  function prepareBackup(state) {\n    if (state.timer || state.backup || state.native ||\n        location.hostname !== 'zhangqinkang.github.io') return;\n    state.timer=setTimeout(()=>{\n      state.timer=0;\n      if (!state.visible || state.native || state.advanced || state.video.readyState >= 2) return;\n      const path=state.original || new URL(state.clip,location.href).pathname;\n      const revision='14280b6ff56f25f566e41b834520bef7b4b0bde2';\n      state.backup=true;\n      const playFrom = url => {\n        if (state.entry) state.video.addEventListener('loadedmetadata',()=>{state.video.currentTime=state.entry;},{once:true});\n        if (state.video.parentElement) delete state.video.parentElement.dataset.originalExhibitMotion;\n        state.video.src=url;\n        if (state.visible) state.video.play().catch(()=>{});\n      };\n      state.video.addEventListener('error',()=>playFrom(state.clip),{once:true});\n      playFrom('https://cdn.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@'+revision+path);\n    },state.original ? 4500 : 1200);\n  }\n  const prepare=new IntersectionObserver(entries=>{\n    for (const entry of entries) {\n      if(!entry.isIntersecting) continue;\n      const state=states.get(entry.target);\n      if (!state || state.native) continue;\n      if(!state.video.src) state.video.src=state.clip;\n      state.video.preload='metadata';\n      prepare.unobserve(entry.target);\n    }\n  },{rootMargin:'950px 100px'});\n  const play=new IntersectionObserver(entries=>{\n    for (const entry of entries) {\n      const state=states.get(entry.target);\n      if(!state?.video) continue;\n      state.visible=entry.isIntersecting;\n      if (state.visible && !state.native) {\n        if (!state.video.src) state.video.src=state.clip;\n        state.releaseFirstFrame?.();\n        state.video.play().catch(()=>{});\n        prepareBackup(state);\n      } else {\n        state.video.pause();\n        if(!state.backup)retireHedge(state);\n      }\n    }\n  },{threshold:.04});\n  const prepareForeword=new IntersectionObserver(entries=>{\n    for(const entry of entries){\n      if(!entry.isIntersecting)continue;\n      const state=states.get(entry.target);\n      if(!state)continue;\n      if(!state.video.src)state.video.src=state.clip;\n      state.video.preload='auto';\n      prepareForeword.unobserve(entry.target);\n    }\n  },{rootMargin:'5200px 100px'});\n  function scan(root) {\n    if (!(root instanceof Element)) return;\n    const current=root.closest(target);\n    if(current) attach(current);\n    root.querySelectorAll(target).forEach(attach);\n  }\n  new MutationObserver(records=>{\n    for(const r of records)for(const node of r.addedNodes)scan(node);\n  }).observe(document.documentElement,{subtree:true,childList:true});\n  addEventListener('pagehide',event=>{\n    if(event.persisted)return;\n    for(const surface of document.querySelectorAll(target)){\n      const state=states.get(surface);if(state?.video)retireHedge(state);\n    }\n  },{once:true});\n  scan(document.documentElement);\n})();\n\n(() => {\n  if (!/^\\/projects\\/pandaai\\/?$/.test(location.pathname)) return;\n  const selector = '.panda-v3-showcase .panda-live-site-viewport';\n  const fullPagePreviews = {\"desktop\":\"data:image/webp;base64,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\",\"mobile\":\"data:image/webp;base64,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\"};\n  const heroOpening = \"data:image/webp;base64,UklGRnBaAABXRUJQVlA4IGRaAADwagKdASpABoQDPjEYi0QiIaEpIHRoSSAGCWlu+8t1e4Ff+Z1t6jnJZye6qbwJFb+TVz8x/hQ5/iN6r5sMRvfNP4X+1X5Fe//439qPyW9Jfx/7L/D/3r9pv8R84/6drf7YNSP5Z95vxf9//cn/K/uh8//8/w1/M/4j/n+oL+KfzX/H/3D9vP7h+6n1Yxbuuv2P/V9RH3C+2/7f8xf8P+6f1lfP+f/8R/nP+l7gn8//rP+q/wf7y/v/76Hh2+Y/sr8Af84/tH/C/xP5WfTF/X/9n/W/6z9o/cl+ff5n/tf6L4Cf5Z/V/9x/gv3p/x3///9H3h/+f3UfuT7Jn6+f9v8/wRNmzZs2bNmzZs2bNmzZs2bNmzZs2bNmzZs2bNmzZs2bNmzYfa3kyZMmTJjIRgWLFixYsWLFixYsWLFixYsWLFixYsWLFixYsWLFixYsWLFixYsWqUzp06dOnSxECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIEEGWLFixYsWLFixYsWLFixYsWLFixYsWLFixYsWLFixYsWLFixYsWLFixYsWeDx48ePHjx48ePHjx48ePHjx48ePHjx48ePHjx48ePHjx48ePHjx48ePHj0lq1atWrVq1atWrVq1atWrVq1atWrVq1atWrVq1atWrVq1atWrVq1atWrVq1atWrVq1atWrVq1atWrVq1atWrVq1atWrVq1atWrVq1atWrVq1atWrVq1atWrVq1atWrVq1atWrVq1atWrVq1atWrVq1atWrVq1atWrVq1atWrVq1atWlBevXr169evXr169evXr169evXr169evXr169evXr169evXr169evXr169evXr169evXr169evXr169evXr169evXr169evXr169evXr169evXr169evXcXIWLFixYsWLFixYsWLFixYsWLFixYsWLFixYsWLFixYsWLFixYsWLFixYp4KFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFCgrENaWQvBvwhgen3flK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\";\n  const frames = new Map();\n  const photo = document.createElement('style');\n  photo.textContent = `\n    ${selector}>.panda-v3-whole-page {\n      display:none;position:absolute;inset:0;overflow:hidden;z-index:2;pointer-events:none;\n    }\n    ${selector}[data-v3-whole-page=\"visible\"]>.panda-v3-whole-page {display:block}\n    ${selector}[data-v3-whole-page=\"visible\"]>iframe {visibility:hidden}\n    .panda-v3-whole-page>img {display:block;width:100%;height:auto;max-width:none;max-height:none}\n  `;\n  document.head.append(photo);\n  let pending=0;\n\n  function schedule() {\n    if (!pending) pending=requestAnimationFrame(update);\n  }\n\n  function update() {\n    pending=0;\n    for (const [screen,state] of frames) {\n      if (!screen.isConnected) {observe.unobserve(screen);frames.delete(screen);continue;}\n      if (!state.near) continue;\n      const frame=screen.querySelector('iframe');\n      const doc=frame?.contentDocument;\n      const hero=doc?.querySelector('img.hero-bg[src]');\n      if (hero && !hero.naturalWidth && hero.src.startsWith(\n          'https://design-ui-pandaai.pages.dev/_nuxt/hero-astronaut-wide.')) {\n        hero.removeAttribute('srcset');\n        hero.src=heroOpening;\n      }\n      const heroReady=!hero || (hero.complete && hero.naturalWidth);\n      if (!heroReady && state.hero !== hero) {\n        state.hero=hero;\n        hero.addEventListener('load',schedule,{once:true});\n      }\n      const live=screen.classList.contains('is-ready') && doc?.body &&\n        heroReady &&\n        doc.querySelectorAll('.page-stack > section').length>=8 &&\n        (frame.contentWindow?.__pandaFullViewport?.ready || doc.readyState!=='loading');\n      const stage=screen.closest('.panda-v3-showcase');\n      const bounds=stage.getBoundingClientRect();\n      const span=Math.max(1,bounds.height-innerHeight);\n      const progress=Math.max(0,Math.min(1,(100-bounds.top)/span));\n      const openingPending = !!frame && !!hero && !heroReady;\n      if (live || (progress\u003c.023 && !openingPending) || !state.image.naturalWidth) {\n        screen.removeAttribute('data-v3-whole-page');\n        continue;\n      }\n      const height=state.image.naturalHeight*screen.clientWidth/state.image.naturalWidth;\n      const scrollProgress=progress\u003c.023?0:progress;\n      state.image.style.transform=`translate3d(0,${-scrollProgress*Math.max(0,height-screen.clientHeight)}px,0)`;\n      screen.dataset.v3WholePage='visible';\n    }\n  }\n\n  const observe=new IntersectionObserver(entries=>{\n    for(const entry of entries){\n      const state=frames.get(entry.target);\n      if(!state)continue;\n      state.near=entry.isIntersecting;\n    }\n    schedule();\n  },{rootMargin:'3900px 0px'});\n\n  function add(screen) {\n    if(frames.has(screen))return;\n    const device=screen.classList.contains('is-mobile')?'mobile':'desktop';\n    const clip=document.createElement('span');\n    clip.className='panda-v3-whole-page';\n    clip.setAttribute('aria-hidden','true');\n    const image=new Image();\n    image.alt='';image.decoding='async';\n    image.addEventListener('load',schedule);\n    const first = fullPagePreviews[device] || window.__portfolioV3Atlas?.[device];\n    if (first) image.src=first;\n    const detail = new Image();\n    detail.src=`/__entries/panda-v3-scroll-${device}.webp`;\n    detail.decode().then(() => { if(screen.isConnected) image.src=detail.src; }).catch(() => {});\n    clip.append(image);\n    frames.set(screen,{image,near:false});\n    screen.append(clip);\n    observe.observe(screen);\n    screen.addEventListener('load',schedule,true);\n    const observer=new MutationObserver(schedule);\n    observer.observe(screen,{attributes:true,attributeFilter:['class']});\n  }\n\n  const scan=node=>{\n    if(!(node instanceof Element))return;\n    if(node.matches(selector))add(node);\n    node.querySelectorAll(selector).forEach(add);\n  };\n  addEventListener('scroll',schedule,{passive:true});\n  addEventListener('resize',schedule,{passive:true});\n  document.addEventListener('portfolio-resident-artwork', () => {\n    for (const [screen,state] of frames) {\n      if (state.image.naturalWidth) continue;\n      const device = screen.classList.contains('is-mobile') ? 'mobile' : 'desktop';\n      const preview = window.__portfolioV3Atlas?.[device];\n      if (preview) state.image.src = preview;\n    }\n  });\n  new MutationObserver(records=>{\n    for(const record of records)for(const child of record.addedNodes)scan(child);\n  }).observe(document.documentElement,{childList:true,subtree:true});\n  scan(document.documentElement);\n})();\n";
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
  return html.replace(/(<head(?:\s[^>]*)?>)/i, '$1' + fontHints + arena + playback + section).replace(/(<body(?:\s[^>]*)?>)/i, '$1' + first);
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
  const source = asset.text.replace(/(\b(?:from|import)\s*)(["'])(\.[^"']+)\2/g,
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
  const authored = {"pandaai":{"mobile":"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","desktop":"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"}};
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
  const variants=[{"resources":["/assets/index-BtTUqiWb-pages-live.js?v=pages-native-9","/assets/index-D-bYn1Q5.css"],"path":"/__entries/panda-desktop.html","mirror":"https://gcore.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@44e5fbd28851e76f7a35ec65dc7f9f35eca52947/__entries/panda-desktop.html","digest":"e28bdf9ffd03970d353a8d79efd7afd5ab629751a06fac596afee162b0897c41","coldAssets":[{"kind":"module","url":"/assets/index-BtTUqiWb-pages-live.js?v=pages-native-9","digest":"c43f5207a3bdce49015a83c55a214392e96520086d3b12d1d57b290e3156f612","mirror":"https://gcore.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@7129ef22ce59697dcf9f302ba1bb2cd3afd437b6/assets/index-BtTUqiWb-pages-live.js"},{"kind":"style","url":"/assets/index-D-bYn1Q5.css","digest":"0fb2ca530f4a49ee09264af2ae7009540cace399ea8b354b99c04a945e8cb0d6","mirror":"https://testingcf.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@d6e4c24554cb86a36a5cefae72e6fabc5c011cc5/assets/index-D-bYn1Q5.css"}],"coldArchive":{"path":"/__entries/panda-desktop-startup.gz","digest":"949a3f901b13cb0f3d2503171dd35a1610035630fd43b10daf5c11da56c9e35d","mirror":"https://fastly.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@7129ef22ce59697dcf9f302ba1bb2cd3afd437b6/__entries/panda-desktop-startup.gz","preferred":"https://cdn.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@6b92e25b7a4cfa231a7bb6aa6978cb5248c63c4d/__entries/panda-desktop-startup.gz","reserve":"/__entries/panda-desktop-startup.gz","size":642228,"sameOriginHedge":280,"parts":[{"preferred":"https://cdn.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@6b92e25b7a4cfa231a7bb6aa6978cb5248c63c4d/__entries/panda-desktop-resident-parts/0.bin","digest":"b9604538fd216a7d0b3991a64f016fed20f38dea21c4a1fe400bfd7366a4f2a9","size":107038},{"preferred":"https://cdn.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@6b92e25b7a4cfa231a7bb6aa6978cb5248c63c4d/__entries/panda-desktop-resident-parts/1.bin","digest":"b6b76fa4b4caf296b4584b1bb392413c704fbf93b8055501bce9501d5154a07a","size":107038},{"preferred":"https://cdn.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@6b92e25b7a4cfa231a7bb6aa6978cb5248c63c4d/__entries/panda-desktop-resident-parts/2.bin","digest":"12c356ef92ee1106180ce411ae2a4cd38836bcd23721cbf0728c08cd5df8278e","size":107038},{"preferred":"https://cdn.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@6b92e25b7a4cfa231a7bb6aa6978cb5248c63c4d/__entries/panda-desktop-resident-parts/3.bin","digest":"1cbafd8adfe26a1a9b23b24adddded4917de04e69c0bb3c50a3cc446d7623f2d","size":107038},{"preferred":"https://cdn.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@6b92e25b7a4cfa231a7bb6aa6978cb5248c63c4d/__entries/panda-desktop-resident-parts/4.bin","digest":"ec2aa95485910ecf5f20656464733c40b935779c5f9fa6cf432c409fbe78d681","size":107038},{"preferred":"https://cdn.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@6b92e25b7a4cfa231a7bb6aa6978cb5248c63c4d/__entries/panda-desktop-resident-parts/5.bin","digest":"504c668d39a6ab22d41954449e3cfda013a4bdcb6ba2d7bf9c96ff33468de174","size":107038}]},"archiveFirst":true,"pandaFrame":{"path":"/__entries/panda-mockup-index.html","digest":"c7fe8d029431ca442a076c269394faa61b5d8f073ff2bd4d7bc81aa6915f351b","mirror":"https://fastly.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@99e48b5c2fcde5a93f4bbfa9ce79a9e750ef7ce3/__entries/panda-mockup-index.html","preferred":"https://testingcf.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@6348051537bdb451b22f1872034046bc9ae1579e/__entries/panda-mockup-index.html","reserve":"https://gcore.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@6348051537bdb451b22f1872034046bc9ae1579e/__entries/panda-mockup-index.html","size":592530,"pack":{"path":"/__startup-packs/c7fe8d029431ca442a076c26/","parts":5}},"pandaScan":{"path":"/panda-original/pages-scan-modules.gz","digest":"0e3f664d4eea7fcf6252ad117e176c30398c934bb72f65b0727650542609be28","mirror":"https://fastly.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@99e48b5c2fcde5a93f4bbfa9ce79a9e750ef7ce3/panda-original/pages-scan-modules.gz","preferred":"https://gcore.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@6dbdcd2b336466e2e12b80eeab69e0ce83113b75/panda-original/pages-scan-modules.gz","reserve":"https://testingcf.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@6dbdcd2b336466e2e12b80eeab69e0ce83113b75/panda-original/pages-scan-modules.gz","size":270844,"pack":{"path":"/__startup-packs/0e3f664d4eea7fcf6252ad11/","parts":6}},"motionViewport":{"path":"/__entries/panda-reference-viewport.gz","mirror":"/__entries/panda-reference-viewport.gz","size":308445,"digest":"ec52c137adc37c665c2049ad66dcfd3efb7c05502a9da5c2226ec0a90566e9d9","hedgeDelay":450,"preferred":"https://fastly.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@e5d30b4028259524ba138ea7b2dfb4972a3fcb01/__entries/panda-reference-viewport.gz","reserve":"https://gcore.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@e5d30b4028259524ba138ea7b2dfb4972a3fcb01/__entries/panda-reference-viewport.gz"},"pandaField":{"path":"/__entries/panda-field-photos.json?v=5cec78fc151d","digest":"5cec78fc151dd2f811e8c6c65d30e84a563b095c3d84ff11c50cf84173771728","preferred":"https://gcore.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@4c847b16d655c02f4924d32f3a6c126ecc876d98/__entries/panda-field-photos.json","reserve":"https://cdn.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@4c847b16d655c02f4924d32f3a6c126ecc876d98/__entries/panda-field-photos.json"}},{"resources":["/assets/index-B4cBenVn-pages-panda-mobile.js?v=pages-native-4","/assets/pixel-city-renderer-CcLwTB12.js","/assets/src-4DghefQ5.js","/assets/src-_UQREVRZ.css","/assets/index-CJiVI02r.css"],"path":"/__entries/panda-mobile.html","mirror":"https://gcore.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@d6e4c24554cb86a36a5cefae72e6fabc5c011cc5/__entries/panda-mobile.html","digest":"6060fffadbcc06ed0c4c0c150a4a19afa0f0216ab78b33cacb11c3049277d4e3","pack":{"path":"/__startup-packs/6060fffadbcc06ed0c4c0c15/","parts":5},"coldAssets":[{"kind":"module","url":"/assets/index-B4cBenVn-pages-panda-mobile.js?v=pages-native-4","digest":"f16b2cee138a2bee399c53be3f09345cc391e8ad67d52d117a3baf7f76ee2eea","mirror":"https://testingcf.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@7129ef22ce59697dcf9f302ba1bb2cd3afd437b6/assets/index-B4cBenVn-pages-panda-mobile.js"},{"kind":"dependency","url":"/assets/src-4DghefQ5.js","digest":"c97c0b2af9071a14dcacd6794449bfec6250dd8aecb160459487462b30fe9347","mirror":"https://gcore.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@158336ca39bf8bd54d760471500f7ce9d0e7dad7/assets/src-4DghefQ5.js"},{"kind":"dependency","url":"/assets/pixel-city-renderer-CcLwTB12.js","digest":"443bf7742495c620e90d83d61d2edeecbe7d7cd7be40d606fbd794d733f781aa","mirror":"https://fastly.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@99e48b5c2fcde5a93f4bbfa9ce79a9e750ef7ce3/assets/pixel-city-renderer-CcLwTB12.js"},{"kind":"style","url":"/assets/src-_UQREVRZ.css","digest":"789255caa5c2c3bf0cd9a6af878fd9582d24ffcd9eea36266c91653250ca9f80","mirror":"https://fastly.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@99e48b5c2fcde5a93f4bbfa9ce79a9e750ef7ce3/assets/src-_UQREVRZ.css"},{"kind":"style","url":"/assets/index-CJiVI02r.css","digest":"efdfe9b9341d32f14402c07857fdfd819493b4d971cbba28265727ba1c77aaff","mirror":"https://fastly.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@99e48b5c2fcde5a93f4bbfa9ce79a9e750ef7ce3/assets/index-CJiVI02r.css"}],"coldArchive":{"path":"/__entries/panda-mobile-startup.gz","digest":"eca708cacd1fd72c970f91b95d8749c1039e3ed0ef9232d9268a09956e193c62","mirror":"https://testingcf.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@7129ef22ce59697dcf9f302ba1bb2cd3afd437b6/__entries/panda-mobile-startup.gz","preferred":"https://cdn.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@6b92e25b7a4cfa231a7bb6aa6978cb5248c63c4d/__entries/panda-mobile-startup.gz","reserve":"/__entries/panda-mobile-startup.gz","size":1108500,"safariOriginFirst":true,"sameOriginHedge":280,"parts":[{"preferred":"https://cdn.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@6b92e25b7a4cfa231a7bb6aa6978cb5248c63c4d/__entries/panda-mobile-resident-parts/0.bin","digest":"f70ea1b7638a8537cc95df75470d3b4ca60797b5154a8863341630d0062d7b65","size":184750},{"preferred":"https://cdn.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@6b92e25b7a4cfa231a7bb6aa6978cb5248c63c4d/__entries/panda-mobile-resident-parts/1.bin","digest":"93c60a4b8382e5a0ef6f06a5dafb09656836764164928f881821e068b79cb28e","size":184750},{"preferred":"https://cdn.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@6b92e25b7a4cfa231a7bb6aa6978cb5248c63c4d/__entries/panda-mobile-resident-parts/2.bin","digest":"ee691d41aace417201629bbf7a21c6f77e1897d455edb565f9a51d51052bedc5","size":184750},{"preferred":"https://cdn.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@6b92e25b7a4cfa231a7bb6aa6978cb5248c63c4d/__entries/panda-mobile-resident-parts/3.bin","digest":"9a249d7890243f19ddd95c4ae19b9a569d1326d30892cc300b8aaea869583c54","size":184750},{"preferred":"https://cdn.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@6b92e25b7a4cfa231a7bb6aa6978cb5248c63c4d/__entries/panda-mobile-resident-parts/4.bin","digest":"1cdf2ba705422f504378c84b98c0832de0ad0b09e966be8fd1b10b0a35975e50","size":184750},{"preferred":"https://cdn.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@6b92e25b7a4cfa231a7bb6aa6978cb5248c63c4d/__entries/panda-mobile-resident-parts/5.bin","digest":"7004a56180e341609fbed0e78efbc84ed39c5867de294d1b28d1912b79adcd97","size":184750}]},"archiveFirst":true,"mobileReference":{"path":"/reference-sites/foreword-frames/player.js?v=pages-native-2","digest":"2cc3f479d31ac616a0c4e284d55077dc6ca90bd1342c0f9a1099a64e7d23243c","preferred":"https://gcore.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@63fff4d1ec0b12c693201ddd3d3de6119ba52c18/reference-sites/foreword-frames/player.js","reserve":"https://testingcf.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@63fff4d1ec0b12c693201ddd3d3de6119ba52c18/reference-sites/foreword-frames/player.js"},"individualFallbackDelay":2250}];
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
  return html.replace(/(<head(?:\s[^>]*)?>)/i, '$1' + fontHints + arena + playback + section).replace(/(<body(?:\s[^>]*)?>)/i, '$1' + first);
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

