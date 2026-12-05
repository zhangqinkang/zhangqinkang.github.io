function installPandaAuthoredCycle(sources, root = document) {
  const isHome = /^\/(?:index\.html)?$/.test(location.pathname);
  if (!isHome && window.__portfolioProjectCoverRuntime?.document === document) {
    window.__portfolioProjectCoverRuntime.scan(root);
    return;
  }
  const host = isHome ? '.jack-device-scene-01 .panda-scanning-hero' : '.panda-case-hero-visual .panda-scanning-hero';
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const scenes = new Map();
  const fitted = new WeakSet();
  const projectEpochs = new WeakMap();
  const corners = {
    desktop: [[0, .010503], [.948631, 0], [1, .893156], [.03058, 1]],
    phone: [[.259, .002], [1, .0102], [.813, .999], [.008, .968]],
  };
  function fitOriginalScreen(content, device) {
    const fit = () => {
      const {offsetWidth: width, offsetHeight: height} = content;
      if (!width || !height) return;
      const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = corners[device].map(([x,y]) => [x*width, y*height]);
      const dx1 = x1-x2, dx2 = x3-x2, dx3 = x0-x1+x2-x3;
      const dy1 = y1-y2, dy2 = y3-y2, dy3 = y0-y1+y2-y3;
      const determinant = dx1*dy2-dx2*dy1;
      const g = determinant ? (dx3*dy2-dx2*dy3)/determinant : 0;
      const h = determinant ? (dx1*dy3-dx3*dy1)/determinant : 0;
      content.style.transform = `matrix3d(${[(x1-x0+g*x1)/width, (y1-y0+g*y1)/width, 0, g/width,
        (x3-x0+h*x3)/height, (y3-y0+h*y3)/height, 0, h/height, 0, 0, 1, 0, x0, y0, 0, 1].join(',')})`;
    };
    fit();
    const resize = new ResizeObserver(() => {
      if (content.isConnected) fit();
      else resize.disconnect();
    });
    resize.observe(content);
  }

  function nativeCoverHasPaint(screen) {
    return [...screen.querySelectorAll('canvas')].some(canvas => {
      const frames = Number(canvas.__pandaRenderedFrames ?? canvas.dataset.renderedFrames);
      return (frames >= 2 || canvas.dataset.scanDisplayMode === 'worker') &&
        canvas.dataset.graphicsBackend !== 'released' && canvas.style.opacity === '1' &&
        Number(getComputedStyle(canvas).opacity) > .96;
    });
  }

  if (isHome) {
    window.__portfolioCoverContinuity = true;
    window.__portfolioImportPandaCardShader = async () => ({
      async mountScanningHero(canvas, screen, ...args) {
        if (screen.closest('.jack-showcase-card .jack-device-scene-01')) return () => {};
        const renderer = await import('/panda-original/scanning-hero.js');
        return renderer.mountScanningHero(canvas, screen, ...args);
      },
    });
    Object.defineProperty(window, '__portfolioMountOriginalCoverFrames', {
      configurable:true, get:() => undefined, set:() => {},
    });
  }

  const visible = new IntersectionObserver(entries => {
    for (const {target,isIntersecting} of entries) {
      const scene = scenes.get(target);
      if (!scene) continue;
      if (!isIntersecting || motion.matches) {
        for (const layer of scene.layers) layer.remove();
        scene.layers.length = 0;
        continue;
      }
      if (scene.layers.length) continue;
      for (const screen of scene.screens) {
        if (!isHome && (!screen.clientWidth || !screen.clientHeight)) continue;
        if (!isHome && nativeCoverHasPaint(screen)) continue;
        for (const previous of screen.querySelectorAll(':scope > [data-panda-authored-cycle]')) previous.remove();
        const phone = !!screen.closest('.jack-scene-screen-phone,.panda-mobile-live,.panda-mobile-preview');
        const device = phone ? 'phone' : 'desktop';
        if (screen.closest('[data-project-opening]') && !fitted.has(screen)) {
          const content = screen.closest('.jack-scene-screen-content');
          if (content) fitOriginalScreen(content,device);
          fitted.add(screen);
        }
        const image = new Image();
        image.alt = '';
        image.dataset.pandaAuthoredCycle = device;
        image.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:fill;z-index:2;pointer-events:none';
        if (!isHome) {
          projectEpochs.set(screen, performance.now());
          const releaseWhenPainted = () => {
            if (!image.isConnected) return;
            if (nativeCoverHasPaint(screen)) image.remove();
            else setTimeout(releaseWhenPainted, 100);
          };
          setTimeout(releaseWhenPainted, 100);
        }
        image.src = sources[device];
        screen.append(image);
        scene.layers.push(image);
      }
    }
  }, {threshold:.01});

  function scan(scope = root) {
    const found = new Map();
    for (const screen of scope.querySelectorAll(host)) {
      const scene = screen.closest('.jack-device-scene,.panda-case-hero-visual');
      if (!scene) continue;
      if (!found.has(scene)) found.set(scene, []);
      found.get(scene).push(screen);
    }
    for (const [scene, screens] of found) {
      if (scenes.has(scene) || screens.length < 2) continue;
      scenes.set(scene, {screens,layers:[]});
      visible.observe(scene);
    }
    for (const scene of scenes.keys()) {
      if (scene.isConnected) continue;
      visible.unobserve(scene);
      scenes.delete(scene);
    }
  }

  const observer = new MutationObserver(() => {
    scan();
    const pending = document.querySelector('[data-project-opening-handoff]')?.shadowRoot;
    if (!isHome && pending) scan(pending);
  });
  observer.observe(root, {childList:true,subtree:true});
  motion.addEventListener('change', () => {
    for (const [scene,state] of scenes) {
      for (const layer of state.layers) layer.remove();
      state.layers.length = 0;
      visible.unobserve(scene);
      visible.observe(scene);
    }
  });
  window.__portfolioPreparePandaOpeningMotion = () => {
    for (const source of Object.values(sources)) {
      const sample = new Image();
      sample.src = source;
      void sample.decode().catch(() => {});
    }
  };
  if (!isHome) {
    window.__portfolioProjectCoverRuntime = {document,scan};
    window.__portfolioGetPandaCoverTime = screen => {
      const visibleOpening = [...scenes.values()].flatMap(scene => scene.screens).find(
        candidate => candidate.isConnected && candidate.closest('[data-project-opening]') &&
          !!candidate.closest('.panda-mobile-live,.panda-mobile-preview') ===
          !!screen.closest('.panda-mobile-live,.panda-mobile-preview'));
      const epoch = projectEpochs.get(visibleOpening ?? screen);
      return epoch === undefined ? 0 : (performance.now() - epoch) % 10000 + 800;
    };
  }
  window.__portfolioMountPandaOpeningMotion = scan;
  window.__portfolioPaintedPandaCover = screen => {
    const frame = screen.querySelector('[data-panda-authored-cycle]');
    return !!(frame?.complete && frame.naturalWidth) || (!isHome && nativeCoverHasPaint(screen));
  };
  scan();
}

if (!window.__portfolioHomePandaCard && /^\/(?:index\.html)?$/.test(location.pathname)) {
  window.__portfolioHomePandaCard = true;
  const sources = {"desktop":"/projects/pandaai/motion/home-desktop-authored-cycle.webp","phone":"/projects/pandaai/motion/home-phone-authored-cycle.webp"};
  for (const src of Object.values(sources)) {
    const picture = new Image();
    picture.fetchPriority = 'low';
    picture.src = src;
    void picture.decode().catch(() => {});
  }
  installPandaAuthoredCycle(sources);
}
