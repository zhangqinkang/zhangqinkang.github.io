(() => {
  if (!/^\/projects\/pandaai\/?$/.test(location.pathname) ||
      !matchMedia('(max-width: 820px)').matches ||
      typeof DecompressionStream !== 'function' || window.__portfolioPandaFitPrewarm) return;
  window.__portfolioPandaFitPrewarm = true;
  const payload = "/__entries/panda-fit-native-5b26e30de2ee.gz";
  const selector = '.panda-v3-showcase iframe[data-full-original-v3]';
  const observed = new WeakSet();
  const style = document.createElement('style');
  style.textContent = `
    .panda-v3-showcase .panda-live-site-canvas[data-panda-natural-fit] {
      width:var(--panda-fit-width)!important;height:var(--panda-fit-height)!important;
      zoom:1!important;transform-origin:0 0!important;
      transform:scale(var(--panda-fit-scale))!important;
      left:var(--panda-fit-left)!important;top:var(--panda-fit-top)!important;
    }
  `;
  document.head.append(style);
  let documentRequest;

  function originalDocument() {
    if (documentRequest) return documentRequest;
    const controller = new AbortController();
    const packagePath = '/gh/zhangqinkang/zhangqinkang.github.io@main' + payload;
    const sources = [payload];
    if (location.hostname === 'zhangqinkang.github.io') {
      sources.push('https://gcore.jsdelivr.net' + packagePath, 'https://testingcf.jsdelivr.net' + packagePath);
    }
    const deadline=setTimeout(()=>controller.abort(),12500);
    documentRequest = Promise.any(sources.map(async url => {
      const response=await fetch(url,{priority:'high',credentials:'omit',signal:controller.signal});
      if (!response.ok || !response.body) throw new Error('Original V3 viewport unavailable');
      const markup=await new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).text();
      if (!markup.includes('class="page-stack"')) throw new Error('Original V3 layout unavailable');
      return markup;
    })).catch(error=>{
      documentRequest=undefined;
      throw error;
    }).finally(()=>{
      clearTimeout(deadline);
      controller.abort();
    });
    return documentRequest;
  }

  window.__portfolioPreparedV3Markup = originalDocument;
  originalDocument().catch(()=>{});

  const fit = new ResizeObserver(entries=>{
    for (const {target} of entries) {
      const frame=target.querySelector(selector);
      if (frame) fitFrame(frame,target);
      else fit.unobserve(target);
    }
  });

  function fitFrame(frame, screen) {
    const board = frame.closest('.panda-live-site-canvas');
    const mobile = frame.dataset.fullOriginalV3 === 'mobile';
    const width = mobile ? 390 : 1920, height = mobile ? 844 : 1080;
    const scale = Math.min(screen.clientWidth/width,screen.clientHeight/height);
    if (!board || !scale) return;
    board.dataset.pandaNaturalFit='';
    board.style.setProperty('--panda-fit-width',width+'px');
    board.style.setProperty('--panda-fit-height',height+'px');
    board.style.setProperty('--panda-fit-scale',scale);
    board.style.setProperty('--panda-fit-left',(screen.clientWidth-width*scale)/2+'px');
    board.style.setProperty('--panda-fit-top',(screen.clientHeight-height*scale)*(mobile?1:.5)+'px');
  }

  function prepare(frame) {
    if (observed.has(frame)) return;
    const screen=frame.closest('.panda-live-site-viewport');
    if (!screen) return;
    observed.add(frame);
    fitFrame(frame,screen);
    fit.observe(screen);
    frame.addEventListener('load',()=>{
      const child=frame.contentWindow;
      if (child && frame.contentDocument?.querySelector('.page-stack') && !child.__pandaFullViewport) {
        child.__pandaFullViewport={ready:true,setScale(){}};
      }
    });
    const embed=frame.dataset.fullOriginalV3==='mobile'?'source-mobile':'desktop';
    const source='/panda-live/?embed='+embed+'&v=40';
    originalDocument().then(markup=>{
      if (!frame.isConnected || frame.contentDocument?.querySelector('.page-stack')) return;
      const view=frame.contentWindow;
      const doc=frame.contentDocument;
      if (!view || !doc) return;
      view.stop();
      doc.open();
      try {
        view.history.replaceState(null,'',source);
        view.__pandaFullViewport={ready:false,setScale(){}};
        doc.write(markup);
        view.addEventListener('DOMContentLoaded',()=>{
          view.__pandaFullViewport.ready=true;
        },{once:true});
      } finally {
        doc.close();
      }
    }).catch(()=>{
      if (frame.isConnected) frame.src='/__entries/panda-fit-prepared.html?embed='+embed+'&v=40';
    });
  }

  function scan(node) {
    if (!(node instanceof Element)) return;
    if (node.matches(selector)) prepare(node);
    node.querySelectorAll(selector).forEach(prepare);
  }
  new MutationObserver(records => {
    if (!style.isConnected) document.head?.append(style);
    for (const record of records) for (const added of record.addedNodes) scan(added);
  }).observe(document, {subtree:true,childList:true});
  scan(document.documentElement);
})();
