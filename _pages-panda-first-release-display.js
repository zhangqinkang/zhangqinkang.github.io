(() => {
  if (!/^\/projects\/pandaai\/?$/.test(location.pathname) ||
      typeof DecompressionStream !== 'function') return;
  const payload = {"desktop":"/__entries/panda-fit-desktop-7169408b55ad.gz","mobile":"/__entries/panda-fit-mobile-99452bd272e6.gz"};
  const documents = new Map();
  const tracked = new WeakSet();
  const selector = '.panda-v3-showcase iframe[data-full-original-v3]';

  function originalDocument(device) {
    if (documents.has(device)) return documents.get(device);
    const controller = new AbortController();
    const local = payload[device];
    const packagePath = '/gh/zhangqinkang/zhangqinkang.github.io@4f1d82aca3424412bbbd668a636b0961692e4b43' + local;
    const sources = [local, 'https://testingcf.jsdelivr.net' + packagePath, 'https://fastly.jsdelivr.net' + packagePath];
    const preparation = Promise.any(sources.map(async url => {
      const response = await fetch(url, {priority:'high',credentials:'omit',signal:controller.signal});
      if (!response.ok || !response.body) throw new Error('Original V3 viewport unavailable');
      return new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).text();
    })).finally(() => controller.abort());
    documents.set(device, preparation);
    return preparation;
  }

  Object.keys(payload).forEach(device => originalDocument(device).catch(() => documents.delete(device)));

  function prepare(frame) {
    if (tracked.has(frame)) return;
    const device = frame.dataset.fullOriginalV3;
    if (!payload[device]) return;
    tracked.add(frame);
    originalDocument(device).then(markup => {
      setTimeout(() => {
        if (!frame.isConnected || frame.contentWindow?.__pandaFullViewport?.ready) return;
        frame.srcdoc = markup;
      }, 320);
    }).catch(() => {});
  }

  function scan(node) {
    if (!(node instanceof Element)) return;
    if (node.matches(selector)) prepare(node);
    node.querySelectorAll(selector).forEach(prepare);
  }

  new MutationObserver(records => {
    for (const record of records) for (const added of record.addedNodes) scan(added);
  }).observe(document, {subtree:true,childList:true});
  scan(document.documentElement);
})();
