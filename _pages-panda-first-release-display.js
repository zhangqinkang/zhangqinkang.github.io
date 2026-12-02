(() => {
  if (!/^\/projects\/pandaai\/?$/.test(location.pathname) ||
      typeof DecompressionStream !== 'function' || window.__portfolioPandaFitPrewarm) return;
  window.__portfolioPandaFitPrewarm = true;
  const payload = "/__entries/panda-fit-native-c21f76668c8e.gz";
  const revision = "9cc8c7f4429d061c32a3e97d84c3bdc28d614231";
  const parts = ["/__entries/panda-fit-native-c21f76668c8e-0.bin","/__entries/panda-fit-native-c21f76668c8e-1.bin","/__entries/panda-fit-native-c21f76668c8e-2.bin"];
  const narrow = matchMedia('(max-width: 820px)').matches;
  const selector = '.panda-v3-showcase iframe[data-full-original-v3],.panda-v3-showcase iframe.panda-v3-live-frame';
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

  function installScanner(modules) {
    if (window.__portfolioV3Scan) return;
    const urls = new Map();
    function importURL(path) {
      if (urls.has(path)) return urls.get(path);
      const base = new URL(path,location.origin);
      const script = modules[path].replace(/(\b(?:from|import)\s*)(["'])(\.\/[^"']+)\2/g,
        (_,prefix,quote,relative)=>prefix+quote+importURL(new URL(relative,base).pathname)+quote);
      const url = URL.createObjectURL(new Blob([script],{type:'text/javascript'}));
      urls.set(path,url);
      return url;
    }
    window.__portfolioV3Scan = importURL('/panda-original/scanning-hero.js');
    addEventListener('pagehide',event=>{
      if(!event.persisted)urls.forEach(url=>URL.revokeObjectURL(url));
    },{once:true});
  }

  function originalDocument() {
    if (documentRequest) return documentRequest;
    const controller = new AbortController();
    const hosts=[''];
    if (location.hostname === 'zhangqinkang.github.io') {
      const base='/gh/zhangqinkang/zhangqinkang.github.io@'+revision;
      hosts.push('https://gcore.jsdelivr.net'+base, 'https://testingcf.jsdelivr.net'+base);
    }
    const deadline=setTimeout(()=>controller.abort(),12500);
    async function receive(url) {
      const response=await fetch(url,{priority:'high',credentials:'omit',signal:controller.signal});
      if (!response.ok || !response.body) throw new Error('Original V3 viewport unavailable');
      return response;
    }
    async function extract(stream) {
      const {markup,scanner}=await new Response(stream.pipeThrough(new DecompressionStream('gzip'))).json();
      if (!markup.includes('class="page-stack"')) throw new Error('Original V3 layout unavailable');
      installScanner(scanner);
      return markup.replace('</head>',
        '<style>.panda-scanner-overlay .scanning-hero:not(.hero){display:none!important}</style></head>');
    }
    const whole=receive(payload).then(response=>extract(response.body));
    const pieces=Promise.all(parts.map(path=>Promise.any(hosts.map(host=>
      receive(host+path).then(response=>response.arrayBuffer())))));
    documentRequest=Promise.any([whole,pieces.then(chunks=>extract(new Blob(chunks).stream()))]).catch(error=>{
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
    if(narrow){fitFrame(frame,screen);fit.observe(screen);}
    frame.addEventListener('load',()=>{
      const child=frame.contentWindow;
      if (child && frame.contentDocument?.querySelector('.page-stack') && !child.__pandaFullViewport) {
        child.__pandaFullViewport={ready:true,setScale(){}};
      }
    });
    const embed=screen.classList.contains('is-mobile')?'source-mobile':'desktop';
    const source='/panda-live/?embed='+embed+'&v=40';
    originalDocument().then(markup=>{
      if (!frame.isConnected || frame.contentWindow?.__portfolioPreparedV3Page) return;
      if (frame.contentDocument?.querySelector('.panda-embedded-scan[data-scan-display-mode]')) return;
      const view=frame.contentWindow;
      const doc=frame.contentDocument;
      if (!view || !doc) return;
      const scrollTop=doc.scrollingElement?.scrollTop||0;
      view.stop();
      doc.open();
      try {
        view.history.replaceState(null,'',source);
        view.__portfolioPreparedV3Page=true;
        view.__portfolioPandaBridgeStarted=true;
        view.__pandaFullViewport={ready:true,setScale(){}};
        doc.write(markup);
      } finally {
        doc.close();
        if (scrollTop) view.requestAnimationFrame(()=>{
          if (doc.scrollingElement && !doc.scrollingElement.scrollTop) doc.scrollingElement.scrollTop=scrollTop;
        });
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
