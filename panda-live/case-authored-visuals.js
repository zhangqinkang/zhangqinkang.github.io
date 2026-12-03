(() => {
  if (!/^\/projects\/pandaai\/?$/.test(location.pathname) ||
      window.__portfolioNativeExhibitDocument === document.documentElement) return;
  window.__portfolioNativeExhibitDocument = document.documentElement;

  const delivery = {"motion":{"document":"/reference-sites/motionsites/portfolio-motion-b471a6975a2a.html","width":960,"height":600,"checksum":"b471a6975a2afd7975f320d2c1545683dafa1c50b829d4fec2a46aa4bb99ad75","opening":"/reference-sites/foreword-frames/panda-motion-compact.mp4"},"electric":{"document":"/reference-sites/reactbits/electric-border/portfolio-electric-33b991707422.html","width":1440,"height":900,"checksum":"33b991707422bf6a6b15d0486aa4c5179e14c51ba10fee8c950c31209bc71cbc","opening":"/reference-sites/foreword-frames/panda-electric-compact.mp4"},"source-hero":{"document":"/reference-sites/21st/futuristic-hero/portfolio-source-hero-93e965534b81.html","width":1440,"height":900,"checksum":"93e965534b818353f41e623703e136b7f974c6a6c206fb19ace901f276816ec8"},"result-hero":{"document":"/panda-live/portfolio-result-hero-a64f7cc0254e.html?proof=hero&layout=authored","width":1440,"height":900,"checksum":"a64f7cc0254ee2bb54b3ba9836b619f72ada57b106c0c7448441adabe0754a5f"},"source-gallery":{"document":"/reference-sites/21st/gallery4/portfolio-source-gallery-e8550b98d949.html","width":1440,"height":900,"checksum":"e8550b98d949bfeeda4b6beb7214660334584c55a2393303cfd1ddd34bf59a68"},"result-gallery":{"document":"/panda-live/portfolio-result-gallery-70275eab2ec4.html?proof=persona-carousel&layout=authored","width":1440,"height":900,"checksum":"70275eab2ec432220217acef8f07ff5148e809e77d29489911276efbedc44425"},"source-stack":{"document":"/reference-sites/reactbits/component-preview/stack/portfolio-source-stack-756ea46903d8.html","width":1440,"height":900,"checksum":"756ea46903d81e1a2315d76f8a481a922b08cb1b3499c355f7e88e8f8acbb95b"},"result-stack":{"document":"/panda-live/portfolio-result-stack-d63a4ec5b816.html?proof=scroll-stack&layout=authored","width":1440,"height":900,"checksum":"d63a4ec5b8160f6233970b4ab4a307a1d81418b165eec2e3418dbc9543535d5c"},"source-loop":{"document":"/reference-sites/reactbits/component-preview/logo/portfolio-source-loop-800585b2e9d0.html","width":1440,"height":900,"checksum":"800585b2e9d0dea98a66ab475931b13556de539afe5438d5fc808d64892f100b"},"result-loop":{"document":"/panda-live/portfolio-result-loop-0d8f53a49eed.html?proof=logo-loop&layout=authored","width":1440,"height":900,"checksum":"0d8f53a49eeda0fadd03c629a96273172e842c595db7df92a5e35c4deb26efe9"}};
  window.__portfolioStartCaseResources?.();
  const titles = {
    'MotionSites · Motion workflow': 'motion',
    'React Bits · Electric Border': 'electric',
    '21st.dev · Futuristic Hero': 'source-hero',
    '21st.dev · Gallery with Image Cards': 'source-gallery',
    'React Bits · Scroll Stack': 'source-stack',
    'React Bits · Logo Loop': 'source-loop',
    '宇航员扫描 Hero': 'result-hero',
    '量化工作场景轮播': 'result-gallery',
    '官方策略模板叠卡': 'result-stack',
    '合作伙伴双向循环': 'result-loop',
  };
  const content = {
    'source-hero': '#hero canvas',
    'source-gallery': '.track article img',
    'source-stack': '#original-component .scroll-stack-card',
    'source-loop': '#original-component .logoloop__track',
    'result-hero': '.hero canvas',
    'result-gallery': '#panda-proof-scroll .persona-head',
    'result-stack': '#panda-proof-scroll .tpl-section .tpl-card',
    'result-loop': '#panda-proof-scroll .partner-editorial-section img',
  };
  const selector = '.panda-proof-live-preview,.panda-reference-live-window';
  const states = new Map();
  const style = document.createElement('style');
  style.textContent = `
    [data-panda-native-exhibit] {position:relative}
    [data-panda-native-exhibit]>.panda-live-single-canvas,
    [data-panda-native-exhibit]>iframe {display:none!important}
    [data-panda-native-exhibit]>.panda-native-renderer {
      position:absolute;inset:0;overflow:hidden;z-index:2;pointer-events:none;visibility:hidden
    }
    .panda-native-exhibit-board {
      position:absolute;left:var(--native-x);top:var(--native-y);
      transform:scale(var(--native-scale));transform-origin:top left;
    }
    .panda-native-exhibit-board>iframe {
      display:block!important;position:absolute!important;inset:0!important;
      pointer-events:none!important;
      width:100%!important;height:100%!important;transform:none!important;
      opacity:1!important;visibility:inherit!important;border:0!important;zoom:1!important;
    }
    .panda-reference-live-window iframe,.panda-proof-live-preview iframe {
      pointer-events:none!important
    }
    [data-panda-native-exhibit] {touch-action:pan-y}
    [data-panda-native-exhibit]::after {
      content:"";position:absolute;inset:0;z-index:5;pointer-events:auto
    }
    [data-panda-native-exhibit]>.panda-native-opening {
      position:absolute;inset:0;width:100%;height:100%;object-fit:cover;
      pointer-events:none;visibility:hidden;z-index:3
    }
    [data-panda-native-status="preparing"]>.panda-native-opening[data-playing] {visibility:visible}
    [data-panda-native-status="preparing"]>.panda-reference-poster,
    [data-panda-native-status="preparing"]>.panda-live-single-poster {
      display:block!important;opacity:1!important;visibility:visible!important
    }
    [data-panda-native-status="ready"]>.panda-native-renderer {visibility:visible}
    [data-panda-native-status="ready"]>canvas,
    [data-panda-native-status="ready"]>.panda-reference-poster,
    [data-panda-native-status="ready"]>.panda-live-single-poster {visibility:hidden!important}
  `;
  document.head.append(style);

  // Preview animation has no independent user scroll. Keep the wheel on
  // the portfolio even when an embedded renderer uses a scroll container.
  addEventListener('wheel', event => {
    if (!event.cancelable || event.ctrlKey || event.metaKey || !event.deltaY ||
        Math.abs(event.deltaX) > Math.abs(event.deltaY) ||
        !(event.target instanceof Element) || !event.target.closest(selector)) return;
    const scale = event.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16
      : event.deltaMode === WheelEvent.DOM_DELTA_PAGE ? innerHeight : 1;
    const position = scrollY + event.deltaY * scale;
    event.preventDefault();
    event.stopImmediatePropagation();
    if (window.__portfolioScrollTo) window.__portfolioScrollTo(position);
    else document.scrollingElement.scrollTop = position;
  }, {capture:true, passive:false});

  function size(state) {
    const {surface,holder,entry} = state;
    const scale = Math.max(surface.clientWidth/entry.width, surface.clientHeight/entry.height);
    if (!scale) return;
    holder.style.setProperty('--native-scale',scale);
    holder.style.setProperty('--native-x',(surface.clientWidth-entry.width*scale)/2+'px');
    holder.style.setProperty('--native-y',(surface.clientHeight-entry.height*scale)/2+'px');
  }

  function activate(state) {
    const view = state.frame?.contentWindow;
    if (state.opening && state.surface.dataset.pandaNativeStatus !== 'ready') {
      if (state.visible) state.opening.play().catch(() => {});
      else state.opening.pause();
    }
    if (!view) return;
    for (const type of ['portfolio-preview-active','portfolio-preview-visible','portfolio-preview-enter']) {
      view.postMessage({type,active:state.visible},location.origin);
    }
    if (state.visible && state.key==='result-hero') {
      view.document.querySelector('.panda-embedded-scan')?.dispatchEvent(new Event('portfolio-proof-enter'));
    }
  }

  function ready(state) {
    if (state.surface.dataset.pandaNativeStatus==='ready') return;
    state.surface.dataset.pandaNativeStatus='ready';
    state.surface.dataset.portfolioProofFrame='ready';
    state.surface.querySelector(':scope > canvas')?.__pandaDispose?.();
    state.opening?.remove();
    state.opening = null;
    activate(state);
  }

  function hasDocument(state) {
    return state.frame?.contentDocument?.documentElement?.dataset.pandaNativeDocument === state.key;
  }

  function motionArtworkReady(view) {
    const child = view.document.querySelector('iframe')?.contentDocument;
    if (!child?.body) return false;
    const top = child.body.getBoundingClientRect().top;
    const opening = [...child.querySelectorAll('img,video')].filter(media => {
      const rect = media.getBoundingClientRect();
      // The preview scrolls by up to one of its own viewport heights.
      return rect.width > 4 && rect.height > 4 && rect.top - top < view.innerHeight * 2;
    });
    for (const video of opening.filter(media => media.tagName === 'VIDEO')) {
      if (!video.getAttribute('src') && video.dataset.source) {
        video.preload = 'auto';
        video.src = video.dataset.source;
      }
    }
    return opening.length > 0 && opening.every(media => media.tagName === 'VIDEO'
      ? media.readyState >= 2 : media.complete && media.naturalWidth > 0);
  }

  function check(state) {
    const view = state.frame?.contentWindow;
    if (!view || !hasDocument(state)) return;
    const witness = content[state.key];
    if (!witness) {
      if (view.__portfolioReferenceReady && (state.key !== 'motion' || motionArtworkReady(view))) ready(state);
      return;
    }
    const node = view.document.querySelector(witness);
    if (!node) return;
    if (node.tagName==='IMG' && !node.naturalWidth) return;
    if (node.tagName==='CANVAS' && Number(view.getComputedStyle(node).opacity)<.5) return;
    if (!node.getBoundingClientRect().width) return;
    ready(state);
  }

  async function recoverDocument(state) {
    if (!state.surface.isConnected || hasDocument(state) || !window.__portfolioReadPandaDocument) return;
    try {
      const {entry, frame} = state;
      const markup = await window.__portfolioReadPandaDocument(entry.document, entry.checksum);
      if (!frame.isConnected || hasDocument(state)) return;
      const view = frame.contentWindow, doc = frame.contentDocument;
      if (!view || !doc) return;
      view.stop();
      doc.open();
      try {
        view.history.replaceState(null, '', entry.document);
        doc.write(markup);
      } finally {
        doc.close();
      }
      activate(state);
    } catch {
      // The archived moving preview can keep playing while the original loads.
    }
  }

  function mount(state) {
    if (state.frame || !state.surface.isConnected) return;
    const {entry, surface} = state;
    const frame = document.createElement('iframe');
    frame.width = entry.width;
    frame.height = entry.height;
    frame.tabIndex = -1;
    frame.title = state.title;
    frame.src = entry.document;
    frame.addEventListener('load', () => {
      check(state);
      activate(state);
    });
    state.frame = frame;
    state.board.append(frame);
    size(state);
    if (state.opening) {
      state.opening.preload = 'auto';
      setTimeout(() => recoverDocument(state), 1850);
      const mirror = !window.__portfolioForewordOpening?.[state.key] &&
        window.__portfolioPandaMirror?.(entry.opening);
      if (mirror) setTimeout(() => {
        const video = state.opening;
        if (!video || video.readyState >= 2) return;
        video.src = mirror;
        activate(state);
      }, 1900);
    }

    const pending = setInterval(() => {
      if (!frame.isConnected || surface.dataset.pandaNativeStatus === 'ready') clearInterval(pending);
      else if (state.visible || state.near) check(state);
    }, 100);
    setTimeout(() => clearInterval(pending), 20000);
  }

  const approaching = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const state = states.get(entry.target);
      if (!state) continue;
      state.near = entry.isIntersecting;
      if (state.near) mount(state);
    }
  }, {rootMargin:'4350px 0px'});
  const visible = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const state=states.get(entry.target);
      if (!state) continue;
      state.visible=entry.isIntersecting;
      if (state.visible) mount(state);
      if (state.visible && !state.opening && !state.recovery) {
        state.recovery = setTimeout(() => {
          state.recovery = null;
          if (state.visible) recoverDocument(state);
        }, 1850);
      }
      if(state.visible)check(state);
      activate(state);
    }
  },{threshold:.04});
  const resize=new ResizeObserver(entries=>{
    entries.forEach(({target})=>{const state=states.get(target);if(state)size(state);});
  });

  addEventListener('message', event => {
    if (event.origin !== location.origin ||
        !['portfolio-reference-ready', 'portfolio-proof-ready'].includes(event.data?.type)) return;
    for (const state of states.values()) {
      if (state.frame?.contentWindow === event.source) check(state);
    }
  });

  // End archived alternate renderers before they start their playback clocks.
  function retire(surface, holder) {
    for (const frame of surface.querySelectorAll('iframe')) {
      if (!holder.contains(frame) && frame.getAttribute('src')!=='about:blank') frame.src='about:blank';
    }
    surface.querySelector(':scope > canvas')?.__pandaDispose?.();
  }

  function scan(surface) {
    const previous=states.get(surface);
    if (previous) {
      retire(surface,previous.holder);
      return;
    }
    const title=surface.querySelector('img.panda-live-single-poster,img.panda-reference-poster')?.alt;
    const key=titles[title], entry=delivery[key];
    if (!entry) return;
    const holder=document.createElement('div');
    holder.className='panda-native-renderer';
    surface.setAttribute('data-lenis-prevent-wheel', '');
    surface.dataset.pandaNativeExhibit=key;
    surface.dataset.pandaNativeStatus='preparing';
    surface.append(holder);
    const board=document.createElement('div');
    board.className='panda-native-exhibit-board';
    board.style.width=entry.width+'px';
    board.style.height=entry.height+'px';
    holder.append(board);
    const state={key,title,entry,holder,board,surface};
    states.set(surface,state);
    retire(surface,holder);
    if (entry.opening) {
      const video = document.createElement('video');
      video.className = 'panda-native-opening';
      video.muted = true;
      video.defaultMuted = true;
      video.playsInline = true;
      video.loop = true;
      video.preload = 'none';
      video.src = window.__portfolioForewordOpening?.[key] || entry.opening;
      video.setAttribute('aria-hidden', 'true');
      video.addEventListener('playing', () => { video.dataset.playing = ''; }, {once:true});
      surface.append(video);
      state.opening = video;
    }
    approaching.observe(surface);
    visible.observe(surface);
    resize.observe(surface);
  }

  new MutationObserver(records=>{
    if (records.some(record=>record.removedNodes.length)) {
      for (const surface of states.keys()) {
        if (surface.isConnected) continue;
        approaching.unobserve(surface);
        visible.unobserve(surface);
        resize.unobserve(surface);
        states.delete(surface);
      }
    }
    for(const record of records) {
      const node=record.target instanceof Element ? record.target : null;
      const scene=node?.closest(selector);
      if (scene && (record.type!=='attributes' || node.matches('iframe'))) scan(scene);
      for(const child of record.addedNodes) {
        if (!(child instanceof Element)) continue;
        if(child.matches(selector))scan(child);
        child.querySelectorAll(selector).forEach(scan);
      }
    }
  }).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['src']});
  document.querySelectorAll(selector).forEach(scan);
})();

(() => {
  if (!/^\/projects\/pandaai\/?$/.test(location.pathname)) return;
  if (window.__portfolioPandaV3Document === document.documentElement) return;
  window.__portfolioPandaV3Document = document.documentElement;
  const selector = '.panda-v3-showcase .panda-live-site-viewport';
  const heroOpening = "data:image/webp;base64,UklGRnBaAABXRUJQVlA4IGRaAADwagKdASpABoQDPjEYi0QiIaEpIHRoSSAGCWlu+8t1e4Ff+Z1t6jnJZye6qbwJFb+TVz8x/hQ5/iN6r5sMRvfNP4X+1X5Fe//439qPyW9Jfx/7L/D/3r9pv8R84/6drf7YNSP5Z95vxf9//cn/K/uh8//8/w1/M/4j/n+oL+KfzX/H/3D9vP7h+6n1Yxbuuv2P/V9RH3C+2/7f8xf8P+6f1lfP+f/8R/nP+l7gn8//rP+q/wf7y/v/76Hh2+Y/sr8Af84/tH/C/xP5WfTF/X/9n/W/6z9o/cl+ff5n/tf6L4Cf5Z/V/9x/gv3p/x3///9H3h/+f3UfuT7Jn6+f9v8/wRNmzZs2bNmzZs2bNmzZs2bNmzZs2bNmzZs2bNmzZs2bNmzYfa3kyZMmTJjIRgWLFixYsWLFixYsWLFixYsWLFixYsWLFixYsWLFixYsWLFixYsWqUzp06dOnSxECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIECBAgQIEEGWLFixYsWLFixYsWLFixYsWLFixYsWLFixYsWLFixYsWLFixYsWLFixYsWeDx48ePHjx48ePHjx48ePHjx48ePHjx48ePHjx48ePHjx48ePHjx48ePHj0lq1atWrVq1atWrVq1atWrVq1atWrVq1atWrVq1atWrVq1atWrVq1atWrVq1atWrVq1atWrVq1atWrVq1atWrVq1atWrVq1atWrVq1atWrVq1atWrVq1atWrVq1atWrVq1atWrVq1atWrVq1atWrVq1atWrVq1atWrVq1atWrVq1atWlBevXr169evXr169evXr169evXr169evXr169evXr169evXr169evXr169evXr169evXr169evXr169evXr169evXr169evXr169evXr169evXr169evXcXIWLFixYsWLFixYsWLFixYsWLFixYsWLFixYsWLFixYsWLFixYsWLFixYp4KFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFCgrENaWQvBvwhgen3flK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";
  const frames = new Map();
  const photo = document.createElement('style');
  photo.textContent = `
    ${selector}:not([data-v3-content-ready])>.panda-live-loading-poster {visibility:visible!important;opacity:1!important}
    ${selector}[data-v3-content-ready]>.panda-live-loading-poster {visibility:hidden!important;opacity:0!important}
  `;
  document.head.append(photo);
  let pending=0;

  function schedule() {
    if (!pending) pending=requestAnimationFrame(update);
  }

  function queueUpcomingArtwork(doc) {
    const {clientWidth,clientHeight}=doc.documentElement;
    const lead = Math.ceil(clientHeight * .8);
    for (const image of doc.images) {
      if ((image.complete && image.naturalWidth) || !image.getAttribute('src')) continue;
      const box=image.getBoundingClientRect();
      const upcoming = box.width>2 && box.height>2 && box.bottom>-lead && box.right>0 &&
        box.top<clientHeight+lead && box.left<clientWidth;
      if (image.loading === 'lazy' && (upcoming || image.closest('.banner-section'))) {
        image.fetchPriority = 'low';
        image.loading = 'eager';
      }
    }
  }

  function nativeViewportMatches(frame, screen, doc) {
    const width = screen.classList.contains('is-mobile') ? 390 : 1920;
    const root = doc.documentElement;
    const stack = doc.querySelector('.page-stack');
    if (!root || !stack || Math.abs(root.clientWidth-width)>3 || root.scrollWidth>width+4) return false;
    const page = stack.getBoundingClientRect();
    if (page.left>4 || page.right<width-4 || page.width>width+4) return false;
    const view = screen.getBoundingClientRect(), inner = frame.getBoundingClientRect();
    const margin = 4;
    return inner.left<=view.left+margin && inner.right>=view.right-margin &&
      inner.height>view.height*.88 && inner.height<=view.height+margin;
  }

  function update() {
    pending=0;
    for (const [screen,state] of frames) {
      if (!screen.isConnected) {
        state.document?.removeEventListener('scroll',schedule,true);
        state.document?.removeEventListener('load',schedule,true);
        state.resize?.disconnect();
        observe.unobserve(screen);frames.delete(screen);continue;
      }
      if (!state.near) continue;
      const frame=screen.querySelector('iframe');
      const doc=frame?.contentDocument;
      if (doc && doc!==state.document) {
        state.document?.removeEventListener('scroll',schedule,true);
        state.document?.removeEventListener('load',schedule,true);
        state.resize?.disconnect();
        state.stack=null;
        state.extent=undefined;
        state.document=doc;
        doc.addEventListener('load',schedule,true);
        doc.addEventListener('scroll',schedule,{passive:true,capture:true});
        if (doc.documentElement && typeof ResizeObserver==='function') {
          state.resize = new ResizeObserver(schedule);
          state.resize.observe(doc.documentElement);
        }
      }
      const stack=doc?.querySelector('.page-stack');
      if (stack && state.stack!==stack) {
        if (state.stack) state.resize?.unobserve(state.stack);
        state.stack=stack;
        state.resize?.observe(stack);
      }
      const hero=doc?.querySelector('img.hero-bg[src]');
      if (hero && !hero.naturalWidth && !hero.src.startsWith('data:') &&
          (frame.hasAttribute('data-full-original-v3') || hero.src.startsWith(
          'https://design-ui-pandaai.pages.dev/_nuxt/hero-astronaut-wide.'))) {
        hero.removeAttribute('srcset');
        hero.src=heroOpening;
      }
      const heroReady=!hero || (hero.complete && hero.naturalWidth);
      if (!heroReady && state.hero !== hero) {
        state.hero=hero;
        hero.addEventListener('load',schedule,{once:true});
      }
      if (doc?.body) queueUpcomingArtwork(doc);
      const prepared=frame?.contentWindow?.__portfolioPreparedV3Page;
      const stylesReady=prepared
        ? doc.defaultView.getComputedStyle(doc.documentElement).getPropertyValue('--portfolio-v3-styles-ready').trim()==='1'
        : doc?.readyState!=='loading';
      const nativePainted=!!doc?.body && heroReady && stylesReady;
      const fitted=nativePainted && nativeViewportMatches(frame, screen, doc);
      const live=screen.classList.contains('is-ready') && fitted &&
        doc.querySelectorAll('.page-stack > section').length>=8 &&
        (frame.contentWindow?.__pandaFullViewport?.ready || doc.readyState!=='loading');
      screen.toggleAttribute('data-v3-content-ready',live);
      if (live) {
        screen.dataset.v3Renderer='live-document';
        const root=doc.scrollingElement;
        const extent=root.scrollHeight-root.clientHeight;
        if (state.extent!==extent) {
          state.extent=extent;
          window.dispatchEvent(new CustomEvent('tqx-live-frame-resize',{detail:doc}));
        }
        const phase=screen.closest('.panda-v3-showcase')?.dataset.scrollPhase;
        const remaining=extent-root.scrollTop;
        // The sticky controller may have measured before the footer fonts
        // settled. Reconcile its end boundary with the actual document end.
        if ((phase==='bottom-boundary'||phase==='bottom-ready') && remaining>0 && remaining<=32) {
          root.scrollTop=extent;
        }
      } else delete screen.dataset.v3Renderer;
    }
  }

  const observe=new IntersectionObserver(entries=>{
    for(const entry of entries){
      const state=frames.get(entry.target);
      if(!state)continue;
      state.near=entry.isIntersecting;
    }
    schedule();
  },{rootMargin:'3900px 0px'});

  function add(screen) {
    if(frames.has(screen))return;
    frames.set(screen,{near:false});
    observe.observe(screen);
    screen.addEventListener('load',schedule,true);
    const observer=new MutationObserver(schedule);
    observer.observe(screen,{attributes:true,attributeFilter:['class']});
  }

  const scan=node=>{
    if(!(node instanceof Element))return;
    if(node.matches(selector))add(node);
    node.querySelectorAll(selector).forEach(add);
  };
  addEventListener('scroll',schedule,{passive:true});
  addEventListener('resize',schedule,{passive:true});
  new MutationObserver(records=>{
    for(const record of records)for(const child of record.addedNodes)scan(child);
  }).observe(document.documentElement,{childList:true,subtree:true});
  scan(document.documentElement);
})();
