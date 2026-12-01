window.__portfolioCaseVisibleArtwork="(() => {\n  window.__portfolioStartCaseResources?.();\n  const route = location.pathname.replace(/\\/+$/, '').split('/').pop();\n  const manifest = {\"pandaai\":[\"/__entries/pandaai-visible-1ad43eb74f1e.gz\",\"/__entries/pandaai-visible-0f6c8d699ece.gz\",\"/__entries/pandaai-visible-638277f582f7.gz\",\"/__entries/pandaai-visible-f29e1b20bc14.gz\",\"/__entries/pandaai-visible-cf98f648205a.gz\"]};\n  const current = manifest[route];\n  const prepared = window.__portfolioPreparedSectionArt;\n  if (!current && !prepared) return;\n  const candidates = new Map();\n  const tracked = new WeakMap();\n  const restored = new WeakMap();\n  const backdrops = new WeakMap();\n  const nearby = new Set();\n  const pinned = {};\n  const decoded = new Map();\n  const available = new Set();\n  const queue = new Set();\n  let warming = false;\n\n  function decode(preview) {\n    if (decoded.has(preview)) return decoded.get(preview);\n    const image = new Image();\n    image.src = preview;\n    const result = image.decode().then(() => {\n      available.add(preview);\n      return image;\n    }).catch(() => null);\n    decoded.set(preview, result);\n    return result;\n  }\n\n  for (const preview of Object.values(pinned)) decode(preview);\n\n  function warmPreviews() {\n    if (warming || !queue.size) return;\n    warming = true;\n    const work = () => {\n      for (const preview of Array.from(queue).slice(0, 6)) {\n        queue.delete(preview);\n        decode(preview);\n      }\n      warming = false;\n      warmPreviews();\n    };\n    if (typeof requestIdleCallback === 'function') requestIdleCallback(work, {timeout:130});\n    else setTimeout(work, 24);\n  }\n\n  function pathFor(value) {\n    try {\n      const url = new URL(value, location.href);\n      if (url.origin === location.origin) return url.pathname;\n      if (url.hostname === 'design-ui-pandaai.pages.dev' && url.pathname.startsWith('/_nuxt/')) return '/panda-live' + url.pathname;\n    } catch {}\n  }\n\n  function keepPainted(image, pixels) {\n    const current = backdrops.get(image);\n    const style = image.style;\n    const fit = getComputedStyle(image);\n    if (!current && fit.backgroundImage !== 'none') return;\n    const previous = current?.previous ?? [\n      style.backgroundImage, style.backgroundSize, style.backgroundPosition, style.backgroundRepeat,\n      image.getAttribute('data-portfolio-pinned-preview'),\n    ];\n    const state = {previous};\n    backdrops.set(image, state);\n    style.backgroundImage = `url(\"${pixels}\")`;\n    style.backgroundSize = fit.objectFit === 'fill' ? '100% 100%' :\n      fit.objectFit === 'cover' ? 'cover' : 'contain';\n    style.backgroundPosition = fit.objectPosition;\n    style.backgroundRepeat = 'no-repeat';\n    image.dataset.portfolioPinnedPreview = 'true';\n    image.addEventListener('load', () => requestAnimationFrame(() => {\n      if (backdrops.get(image) !== state || !image.complete || !image.naturalWidth) return;\n      backdrops.delete(image);\n      [style.backgroundImage, style.backgroundSize, style.backgroundPosition, style.backgroundRepeat] = previous;\n      if (previous[4] === null) delete image.dataset.portfolioPinnedPreview;\n      else image.setAttribute('data-portfolio-pinned-preview', previous[4]);\n    }), {once:true});\n  }\n\n  function makeResident(image) {\n    if (!image.isConnected || image.closest('picture,.panda-proof-live-preview,.panda-reference-live-window')) return;\n    const currentSource = image.getAttribute('src');\n    if (restored.get(image) === currentSource) return;\n    let state = tracked.get(image);\n    if (state && currentSource !== state.source && currentSource !== state.preview) {\n      tracked.delete(image);\n      state = undefined;\n    }\n    if (!state && image.complete && image.naturalWidth) return;\n    const source = state?.source ?? currentSource;\n    const path = source && pathFor(source);\n    const candidate = candidates.get(path);\n    if (!candidate || (state?.candidate === candidate &&\n        (!state.preview || state.preview === currentSource))) return;\n    if (!state) {\n      state = {source, preview:null, srcset:image.getAttribute('srcset'), sizes:image.getAttribute('sizes')};\n      tracked.set(image, state);\n    }\n    state.candidate = candidate;\n    const draw = () => {\n      if (!image.isConnected || tracked.get(image) !== state || state.candidate !== candidate) return;\n      const current = image.getAttribute('src');\n      if ((current !== state.source && current !== state.preview) ||\n          (current === state.source && image.complete && image.naturalWidth)) return;\n      if (nearby.has(image)) retainOriginal(image, state);\n      if (nearby.has(image)) keepPainted(image, candidate.preview);\n      state.preview = candidate.preview;\n      image.removeAttribute('srcset');\n      image.src = candidate.preview;\n    };\n    if (available.has(candidate.preview)) draw();\n    else decode(candidate.preview).then(thumbnail => { if (thumbnail) draw(); }).catch(() => {});\n  }\n\n  function retainOriginal(image, state) {\n    if (state.restoring) return;\n    state.restoring = true;\n    const copy = new Image();\n    const {srcset, sizes} = state;\n    if (sizes) copy.sizes = sizes;\n    if (srcset) copy.srcset = srcset;\n    copy.src = state.source;\n    copy.decode().then(() => {\n      if (tracked.get(image) !== state || image.getAttribute('src') !== state.preview) return;\n      if (nearby.has(image)) keepPainted(image, state.preview);\n      tracked.delete(image);\n      restored.set(image, state.source);\n      if (sizes) image.sizes = sizes;\n      if (srcset) image.srcset = srcset;\n      image.src = state.source;\n    }).catch(() => {state.restoring = false;});\n  }\n\n  const observe = new IntersectionObserver(entries => {\n    for (const item of entries) {\n      const image = item.target;\n      if (!item.isIntersecting) {\n        nearby.delete(image);\n        continue;\n      }\n      nearby.add(image);\n      if (image.loading === 'lazy') image.loading = 'eager';\n      const state = tracked.get(image);\n      if (state?.preview) retainOriginal(image, state);\n      makeResident(image);\n    }\n  }, {rootMargin:'2100px 280px'});\n\n  function scan(root) {\n    if (!(root instanceof Element)) return;\n    const images = root.matches('img[src]') ? [root] : root.querySelectorAll('img[src]');\n    for (const image of images) if (!image.complete || !image.naturalWidth) {\n      observe.observe(image);\n      makeResident(image);\n    }\n  }\n\n  function receive(map, quality = 1) {\n    if (!map || typeof map !== 'object') return;\n    for (const [key,preview] of Object.entries(map)) {\n      const current = candidates.get(key);\n      if (current?.preview !== preview && (current?.quality ?? 0) \u003c= quality) {\n        candidates.set(key,{preview,quality});\n        if (route === 'pandaai' && !decoded.has(preview)) queue.add(preview);\n      }\n    }\n    for (const image of nearby) makeResident(image);\n    warmPreviews();\n  }\n\n  receive(window.__portfolioLeadingCaseArt);\n  receive(pinned, 2);\n  const revealResident = () => {\n    const artwork = window.__portfolioPinnedArtwork;\n    if (artwork) for (const preview of Object.values(artwork)) decode(preview);\n    receive(artwork, 2);\n    receive(window.__portfolioResidentArtwork, .25);\n  };\n  document.addEventListener('portfolio-resident-artwork', revealResident);\n  revealResident();\n  window.__portfolioTaskboardFirstPaint?.then(art => receive(art, .5)).catch(() => {});\n  window.__portfolioTaskboardDetailedPaint?.then(art => receive(art, .75)).catch(() => {});\n  if (current) {\n    const requests = window.__portfolioNearSectionArtwork?.[route] || current.map(path=>fetch(path,{priority:'low'})\n      .then(response => {\n        if (!response.ok || !response.body) return null;\n        return new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).json();\n      }));\n    for (const pending of requests) pending.then(receive).catch(()=>{});\n  }\n  if (prepared) prepared.then(receive).catch(()=>{});\n  new MutationObserver(records=>{\n    for (const record of records) {\n      if (record.type === 'attributes' && record.target instanceof HTMLImageElement) makeResident(record.target);\n      else for (const node of record.addedNodes) scan(node);\n    }\n  }).observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:['src','srcset']});\n  scan(document.documentElement);\n})();\n";;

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
  return html.replace('<link rel="preload" as="image" fetchpriority="low" href="/projects/tqx/mobile-source/assets/56e1f9306916cffb.png">', '');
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
  const playback = '<script defer src="/_pages-visual-starts.js?v=first-visible"><' + '/script>';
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
  const firefoxTqx = resource.path === '/__entries/tqx-startup.gz' && /Firefox/.test(navigator.userAgent);
  const primaryParts = resource.parts && (!resource.partsChromiumOnly ||
    /Chrom(?:e|ium)/.test(navigator.userAgent) || firefoxTqx);
  const partsDelay = project && resource.parts ? 700 : primaryParts ? resource.partsDelay ?? 0 : resource.alternatePartsDelay ?? 0;
  const usesParts = resource.parts && (primaryParts || partsDelay);
  return preferred && usesParts
    ? fetchStartupParts(resource, transfer, signal, fetchWhole, sameOriginFirst || partsDelay ? 0 : firefoxTqx ? 850 : 2600, partsDelay)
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
  const authored = {"tqx":{"mobile":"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","desktop":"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"}};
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
    motion.src = '/_pages-visual-starts.js?v=first-visible';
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
  const variants=[{"resources":["/assets/index-B4cBenVn-pages-live.js?v=pages-native-4","/assets/pixel-city-renderer-CcLwTB12.js","/assets/src-4DghefQ5.js","/assets/src-_UQREVRZ.css","/assets/index-CJiVI02r.css"],"path":"/__entries/tqx.html","mirror":"https://testingcf.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@5e8ce955c4f54f20d12a34141361d21f870b4d72/__entries/tqx.html","digest":"dc1618e0ef147238b9f9d7490480a0ba389ea22d1a18e397b4b4fcd8f43f53f5","coldAssets":[{"kind":"module","url":"/assets/index-B4cBenVn-pages-live.js?v=pages-native-4","digest":"053afd5e66c6de6719c26cce7aa3c250c3a1938f4847bba5e4519e0c5bbe866c","mirror":"https://gcore.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@d6e4c24554cb86a36a5cefae72e6fabc5c011cc5/assets/index-B4cBenVn-pages-live.js","pack":{"path":"/__startup-packs/053afd5e66c6de6719c26cce/","parts":4}},{"kind":"dependency","url":"/assets/src-4DghefQ5.js","digest":"c97c0b2af9071a14dcacd6794449bfec6250dd8aecb160459487462b30fe9347","mirror":"https://gcore.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@158336ca39bf8bd54d760471500f7ce9d0e7dad7/assets/src-4DghefQ5.js"},{"kind":"dependency","url":"/assets/pixel-city-renderer-CcLwTB12.js","digest":"443bf7742495c620e90d83d61d2edeecbe7d7cd7be40d606fbd794d733f781aa","mirror":"https://fastly.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@99e48b5c2fcde5a93f4bbfa9ce79a9e750ef7ce3/assets/pixel-city-renderer-CcLwTB12.js"},{"kind":"style","url":"/assets/src-_UQREVRZ.css","digest":"789255caa5c2c3bf0cd9a6af878fd9582d24ffcd9eea36266c91653250ca9f80","mirror":"https://fastly.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@99e48b5c2fcde5a93f4bbfa9ce79a9e750ef7ce3/assets/src-_UQREVRZ.css"},{"kind":"style","url":"/assets/index-CJiVI02r.css","digest":"efdfe9b9341d32f14402c07857fdfd819493b4d971cbba28265727ba1c77aaff","mirror":"https://fastly.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@99e48b5c2fcde5a93f4bbfa9ce79a9e750ef7ce3/assets/index-CJiVI02r.css"}],"coldArchive":{"path":"/__entries/tqx-startup.gz","digest":"334ccd989b125a904ec6d20101a43dce6a9ab962aa70a26d4e9231f132527b57","mirror":"https://gcore.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@5e8ce955c4f54f20d12a34141361d21f870b4d72/__entries/tqx-startup.gz","preferred":"https://cdn.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@14280b6ff56f25f566e41b834520bef7b4b0bde2/__entries/tqx-startup.gz","reserve":"https://fastly.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@bd9dd6ad842af3644dacdd7787c1d0cf747bec06/__entries/tqx-startup.gz","size":578724,"sameOriginHedge":280,"hedgeDelay":850},"archiveFirst":true,"tqxHome":{"path":"/__entries/tqx-hk-home.gz","digest":"06227a76bf36134cb15001bae0f7d996ce80c4977d79d2a6bb3002b42d41bb2d","preferred":"https://gcore.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@0bcb0ddc2e4f4dad97b433b1a5e3f6ae5db39399/__entries/tqx-hk-home.gz","reserve":"https://testingcf.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@0bcb0ddc2e4f4dad97b433b1a5e3f6ae5db39399/__entries/tqx-hk-home.gz"},"scrollArtwork":{"path":"/__entries/tqx-scroll-posters.json?v=86aba67c9110","digest":"86aba67c9110eb0965c44eee0a731252825b667c9227f0f3038b23cd0d56a04e","preferred":"https://testingcf.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@1007bd958c12d98b10e4322df941987152f5cd9c/__entries/tqx-scroll-posters.json","reserve":"https://gcore.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@1007bd958c12d98b10e4322df941987152f5cd9c/__entries/tqx-scroll-posters.json"},"individualFallbackDelay":2250}];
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
  const playback = '<script defer src="/_pages-visual-starts.js?v=first-visible"><' + '/script>';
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
})(window.preparePortfolioEntryMarkup?.(html) ?? html));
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

