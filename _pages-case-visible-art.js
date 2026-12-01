(() => {
  const route = location.pathname.replace(/\/+$/, '').split('/').pop();
  const manifest = {"pandaai":["/__entries/pandaai-visible-1ad43eb74f1e.gz","/__entries/pandaai-visible-0f6c8d699ece.gz","/__entries/pandaai-visible-638277f582f7.gz","/__entries/pandaai-visible-f29e1b20bc14.gz","/__entries/pandaai-visible-cf98f648205a.gz"]};
  const current = manifest[route];
  const prepared = window.__portfolioPreparedSectionArt;
  if (!current && !prepared) return;
  const candidates = new Map();
  const tracked = new WeakMap();

  function pathFor(value) {
    try {
      const url = new URL(value, location.href);
      if (url.origin === location.origin) return url.pathname;
      if (url.hostname === 'design-ui-pandaai.pages.dev' && url.pathname.startsWith('/_nuxt/')) return '/panda-live' + url.pathname;
    } catch {}
  }

  function makeResident(image) {
    if (!image.isConnected || image.complete && image.naturalWidth ||
        image.closest('.panda-proof-live-preview,.panda-reference-live-window')) return;
    const source = image.getAttribute('src');
    const path = source && pathFor(source);
    const preview = candidates.get(path);
    if (!preview || tracked.has(image) || image.closest('picture')) return;
    const copy = new Image();
    const srcset = image.getAttribute('srcset'), sizes = image.getAttribute('sizes');
    if (sizes) copy.sizes = sizes;
    if (srcset) copy.srcset = srcset;
    copy.src = source;
    tracked.set(image, preview);
    image.removeAttribute('srcset');
    image.src = preview;
    copy.decode().then(() => {
      if (image.getAttribute('src') !== preview) return;
      if (sizes) image.sizes = sizes;
      if (srcset) image.srcset = srcset;
      image.src = source;
    }).catch(() => {}).finally(() => tracked.delete(image));
  }

  const observe = new IntersectionObserver(entries => {
    for (const item of entries) {
      if (!item.isIntersecting) continue;
      const image = item.target;
      if (image.loading === 'lazy') image.loading = 'eager';
      makeResident(image);
    }
  }, {rootMargin:'2100px 280px'});

  function scan(root) {
    if (!(root instanceof Element)) return;
    const images = root.matches('img[src]') ? [root] : root.querySelectorAll('img[src]');
    for (const image of images) if (!image.complete || !image.naturalWidth) {
      observe.observe(image);
      makeResident(image);
    }
  }

  function receive(map) {
    if (!map || typeof map !== 'object') return;
    for (const [key,value] of Object.entries(map)) candidates.set(key,value);
    scan(document.documentElement);
  }

  if (current) {
    const requests = window.__portfolioNearSectionArtwork?.[route] || current.map(path=>fetch(path,{priority:'low'})
      .then(response => {
        if (!response.ok || !response.body) return null;
        return new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).json();
      }));
    for (const pending of requests) pending.then(receive).catch(()=>{});
  }
  if (prepared) prepared.then(receive).catch(()=>{});
  new MutationObserver(records=>{
    for(const r of records) for(const node of r.addedNodes) scan(node);
  }).observe(document.documentElement,{subtree:true,childList:true});
  scan(document.documentElement);
})();
