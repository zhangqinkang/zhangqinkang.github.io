function mountHomeCoverScan(canvas, root, colorUrl, depthUrl, options, mountNative) {
  const phone = matchMedia('(max-width:820px)').matches;
  const chromePhone = phone && navigator.userAgentData?.brands?.some(({brand}) => brand === 'Chromium');
  if (!chromePhone || !/^\/projects\/pandaai\/?$/.test(location.pathname) ||
      window !== top || !options.fitCover || options.original21st || options.overlayOnly ||
      !window.Worker || !canvas.transferControlToOffscreen) return null;

  const display = canvas.cloneNode(false);
  display.style.opacity = '0';
  let worker, surface;
  try {
    worker = new Worker(new URL('./pages-cover-worker.js?v=pages-native-2', import.meta.url), {type:'module'});
    surface = display.transferControlToOffscreen();
  } catch {
    worker?.terminate();
    return null;
  }

  let visible = false, ready = false, stopped = false, usingWorker = true, timer;
  let targetX = 0, targetY = 0;
  let native = Promise.resolve(undefined);
  let stateKey = '';
  const send = () => {
    const width = root.clientWidth;
    const height = root.clientHeight;
    if (!usingWorker || stopped || !width || !height) return;
    const displayedRatio = root.getBoundingClientRect().width / width || 1;
    const visiblePixels = Math.max(.5, displayedRatio * devicePixelRatio);
    const ratio = Math.min(visiblePixels, phone ? 1.25 : 2, options.maxPixelRatio ?? 2);
    const key = `${width}:${height}:${ratio}:${visible}:${targetX}:${targetY}`;
    if (stateKey === key) return;
    stateKey = key;
    worker.postMessage({type:'state', width, height, ratio, visible, targetX, targetY});
  };
  const resize = new ResizeObserver(send);
  const observe = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    clearTimeout(timer);
    if (visible && !ready) timer = setTimeout(fallback, 5000);
    send();
  });
  const move = event => {
    if (!visible) return;
    const rect = root.getBoundingClientRect();
    targetX = (event.clientX - rect.left) / rect.width * 2 - 1;
    targetY = -((event.clientY - rect.top) / rect.height * 2 - 1);
    send();
  };
  const retireWorker = () => {
    if (!usingWorker) return;
    usingWorker = false;
    clearTimeout(timer);
    resize.disconnect();
    observe.disconnect();
    removeEventListener('pointermove', move);
    worker.terminate();
    display.remove();
  };
  const dispose = async () => {
    if (stopped) return;
    stopped = true;
    retireWorker();
    removeEventListener('pagehide', hide);
    const cleanup = await native;
    await cleanup?.();
  };
  const hide = event => { if (!event.persisted) void dispose(); };
  const fallback = () => {
    if (stopped || !usingWorker) return;
    retireWorker();
    if (canvas.isConnected) {
      native = mountNative(canvas, root, colorUrl, depthUrl, options).catch(() => undefined);
    }
  };

  worker.addEventListener('error', event => {
    event.preventDefault();
    fallback();
  });
  worker.addEventListener('message', ({data}) => {
    if (data.type === 'error') fallback();
    if (stopped || data.type !== 'ready') return;
    ready = true;
    clearTimeout(timer);
    display.dataset.scanDisplayMode = 'worker';
    display.dataset.graphicsBackend = data.backend;
    display.style.opacity = '1';
  });
  canvas.after(display);
  worker.postMessage({
    type:'start', canvas:surface, colorUrl, depthUrl, options:{...options, hostPhone:phone},
  }, [surface]);
  observe.observe(root);
  resize.observe(root);
  if (!options.lockPosition) addEventListener('pointermove', move, {passive:true});
  addEventListener('pagehide', hide);
  return dispose;
}

const mountNative = (...args) => import('./scanning-hero.js?publication=v70')
  .then(module => module.mountScanningHero(...args));
export function mountScanningHero(canvas, root, colorUrl, depthUrl, options) {
  return mountHomeCoverScan(canvas, root, colorUrl, depthUrl, options, mountNative)
    ?? mountNative(canvas, root, colorUrl, depthUrl, options);
}
