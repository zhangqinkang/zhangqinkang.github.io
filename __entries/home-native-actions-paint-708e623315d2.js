window.__portfolioLoadHomeProjectPreviews ??= name => {if(!name||name==="llm")return;const projects={"pandaai":"/__entries/home-quick-projects-pandaai-0bb6b83984ed.js","other":"/__entries/home-quick-projects-other-6643cdb165ea.js"};window.__portfolioFetchHomeScript(projects[name==="pandaai"?"pandaai":"other"]);};
window.__portfolioLlmCardMedia={"desktop":{"opening":0.56,"bytes":707236,"video":"/__entries/llm-card-desktop-46c20421cfc2.mp4","poster":"/__entries/llm-card-desktop-f8bc64ebebf2.webp"},"mobile":{"opening":0.583,"bytes":261255,"video":"/__entries/llm-card-mobile-4b048e78485b.mp4","poster":"/__entries/llm-card-mobile-ac2d0fec0a93.webp"}}[(/iPhone|iPad|Android|Mobile/i.test(navigator.userAgent)||matchMedia("(max-width: 820px) and (pointer: coarse)").matches)?"mobile":"desktop"];
(() => {
  const media = window.__portfolioLlmCardMedia;
  window.__portfolioPrimeLlmCard = () => {
    if (window.__portfolioPreparedLlmCard) return window.__portfolioPreparedLlmCard;
    const poster = new Image();
    poster.fetchPriority = 'low';
    poster.src = media.poster;
    const video = document.createElement('video');
    video.muted = video.defaultMuted = video.playsInline = true;
    video.preload = media.bytes > 500000 ? 'metadata' : 'auto';
    video.src = media.video;
    window.__portfolioPreparedLlmCard = {poster,video};
    return window.__portfolioPreparedLlmCard;
  };
  addEventListener('load', () => {
    if (!window.__portfolioLlmCardAttached && !navigator.connection?.saveData &&
        /^\/(?:index\.html)?$/.test(location.pathname)) {
      window.__portfolioPrimeLlmCard();
    }
  }, {once:true});
})();

(() => {
  if (window.__portfolioFetchHomeScript) return;
  const loads = new Map();
  function load(address, retry = true) {
    if (!/^\/(?:index\.html)?$/.test(location.pathname) || loads.has(address)) return;
    const controller = new AbortController();
    loads.set(address,controller);
    void fetch(address, {priority:'low',signal:controller.signal}).then(async response => {
      if (!response.ok) throw new Error('Homepage enhancement unavailable');
      const program = await response.text();
      if (controller.signal.aborted || !/^\/(?:index\.html)?$/.test(location.pathname) || !document.head) {
        if (loads.get(address) === controller) loads.delete(address);
        return;
      }
      const script = document.createElement('script');
      script.text = program;
      document.head.append(script);
      script.remove();
    }).catch(() => {
      if (loads.get(address) === controller) loads.delete(address);
      if (retry && !controller.signal.aborted) setTimeout(() => load(address, false), 600);
    }).finally(() => {
      if (loads.get(address) === controller) loads.set(address,null);
    });
  }
  window.__portfolioFetchHomeScript = load;
  window.__portfolioStopHomeScriptTransfers = () => {
    for (const [address,controller] of loads) {
      if (!controller) continue;
      loads.delete(address);
      controller.abort();
    }
  };
  const images = new WeakSet();
  const ribbonSources = new Map();
  const ribbonImages = new WeakMap();
  const transparent = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
  const nearRibbon = new IntersectionObserver(entries => {
    for (const {target:image,isIntersecting} of entries) {
      if (!isIntersecting) continue;
      nearRibbon.unobserve(image);
      const original = ribbonImages.get(image);
      if (!ribbonSources.has(original)) {
        const bytes = fetch(original, {priority:'low'}).then(async response => {
          if (!response.ok) throw new Error('Homepage ribbon image unavailable');
          const painted = new Image();
          painted.src = URL.createObjectURL(await response.blob());
          try {
            await painted.decode();
          } catch (error) {
            URL.revokeObjectURL(painted.src);
            throw error;
          }
          return painted;
        }).catch(() => { ribbonSources.delete(original); return null; });
        ribbonSources.set(original, bytes);
      }
      void ribbonSources.get(original).then(painted => {
        if (!painted || !image.isConnected || image.getAttribute('src') !== transparent) return;
        image.style.backgroundImage = `url("${painted.src}")`;
        image.src = painted.src;
      });
    }
  }, {rootMargin:'800px'});
  const offscreen = '#jack-marquee img,.jack-showcase-card img,#qualifications img,#experience img';
  function relax(element) {
    if (!(element instanceof Element) || !/^\/(?:index\.html)?$/.test(location.pathname)) return;
    const list = element.matches(offscreen) ? [element] : element.querySelectorAll(offscreen);
    for (const image of list) {
      if (images.has(image)) continue;
      images.add(image);
      if (image.complete || image.hasAttribute('data-home-artwork-source') || /^(?:blob:|data:)/.test(image.src)) continue;
      image.loading = 'lazy';
      if (!image.closest('#jack-marquee') || !image.src.includes('/marquee/thumbs/')) continue;
      const preview = getComputedStyle(image).backgroundImage;
      if (preview === 'none') continue;
      ribbonImages.set(image, image.src);
      image.style.background = preview + ' center top / 100% 100% no-repeat';
      image.src = transparent;
      nearRibbon.observe(image);
    }
  }
  new MutationObserver(records => {
    for (const record of records) for (const element of record.addedNodes) relax(element);
  }).observe(document, {childList:true,subtree:true});
})();

(() => {
  const positionKey = 'portfolioGitHubCardPosition';
  const fromHistory = performance.getEntriesByType('navigation')[0]?.type === 'back_forward';
  const projects = { pandaai: 'panda', tqx: 'tqx', llm: 'llm', taskboard: 'taskboard' };
  const warmed = new Set();
  let preparing;

  function warmProject(card, allowSwitch = false) {
    const link = card.querySelector('a[href]');
    const project = link?.origin === location.origin && Object.hasOwn(projects, link.pathname.split('/')[2])
      ? projects[link.pathname.split('/')[2]] : null;
    if (project === 'tqx' && !navigator.connection?.saveData) {
      dispatchEvent(new Event('portfolio-tqx-intent'));
    }
    if (!project || warmed.has(project) || navigator.connection?.saveData) return;
    const mobile = /iPhone|iPad|Android|Mobile/i.test(navigator.userAgent);
    const entry = project === 'tqx' ? project : project + (mobile ? '-mobile' : '-desktop');
    if (window.__portfolioWarmProject) {
      if (preparing?.project === project || (preparing && !allowSwitch)) return;
      preparing?.controller.abort();
      const controller = new AbortController();
      preparing = {project, controller};
      window.__portfolioWarmProject(entry, controller.signal)
        .then(() => warmed.add(project), () => {})
        .finally(() => { if (preparing?.controller === controller) preparing = undefined; });
      return;
    }
    if (!navigator.serviceWorker) return;
    warmed.add(project);
    navigator.serviceWorker.ready.then(registration => {
      registration.active?.postMessage({ type: 'warm-project-entry', entry });
    }).catch(() => {});
  }

  document.addEventListener('DOMContentLoaded', () => {
    const visible = new IntersectionObserver(entries => {
      const intersecting = entries.filter(entry => entry.intersectionRatio >= .2);
      intersecting.sort((first, second) => second.intersectionRatio - first.intersectionRatio);
      if (intersecting.length) warmProject(intersecting[0].target);
    }, { threshold: .2, rootMargin: '1000px 120px' });
    const attach = () => {
      const cards = document.querySelectorAll('.jack-showcase-card');
      if (!cards.length) return false;
      cards.forEach(card => visible.observe(card));
      return true;
    };
    if (attach()) return;
    const rendered = new MutationObserver(() => { if (attach()) rendered.disconnect(); });
    rendered.observe(document.getElementById('root'), { childList: true });
  }, { once: true });

  const warmFromInput = event => {
    const card = event.target.closest?.('.jack-showcase-card');
    if (card) warmProject(card, true);
  };
  document.addEventListener('focusin', warmFromInput);
  document.addEventListener('pointerover', warmFromInput, {passive:true});

  if (fromHistory && Number.isFinite(history.state?.[positionKey])) {
    try {
      sessionStorage.setItem('portfolio-project-entry', String(history.state[positionKey]));
      sessionStorage.setItem('portfolio-restore-entry', '1');
    } catch {}
  }

  document.addEventListener('click', event => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    const link = event.target.closest?.('.jack-showcase-card a[href]');
    if (!link || link.origin !== location.origin || !/^\/projects\/(pandaai|tqx|llm|taskboard)\/?$/.test(link.pathname)) return;

    try {
      history.replaceState({ ...history.state, [positionKey]: scrollY }, '');
    } catch {}

    if (!link.pathname.endsWith('/')) link.pathname += '/';
  }, true);

  window.addEventListener('pageshow', event => {
    if (!event.persisted) return;
    const position = history.state?.[positionKey];
    if (!Number.isFinite(position) || position <= 0 || scrollY > 1) return;
    if (window.__portfolioScrollTo) window.__portfolioScrollTo(position);
    else window.scrollTo(0, position);
  });
})();


addEventListener('load', () => {
  navigator.serviceWorker?.register('/_pages-worker.js',{scope:'/',updateViaCache:'none'})
    .then(registration => registration.update()).catch(() => {});
}, {once:true});
