
const detailsSource = fetch("/__entries/home-card-and-certificates-1030852dfbe7.js", {priority:'low'})
  .then(response => response.ok ? response.text() : null)
  .catch(() => null);
window.__portfolioHomeAppMounted?.then(async () => {
(() => {
  const selector = '.jack-showcase-card .llm-showcase-cover';
  const painted = new WeakMap();
  const visible = new Set();
  let player, address, callback;

  function active(cover) {
    const full = cover.querySelector('video[data-llm-composited-frame]');
    return cover.isConnected && !full;
  }

  function draw() {
    callback = undefined;
    if (!player || player.paused || player.readyState < 2) return;
    let drawing = false;
    for (const cover of visible) {
      if (!active(cover)) continue;
      const context = painted.get(cover);
      // Both rectangles are sampled from the same authored frame. Their
      // destination coordinates are the baked positions in the still.
      context.drawImage(player,0,0,340,154,159,151,340,154);
      context.save();
      context.beginPath();
      context.moveTo(675,211);
      context.lineTo(753,211);
      context.lineTo(738,341);
      context.lineTo(665,341);
      context.closePath();
      context.clip();
      context.drawImage(player,340,0,96,130,661,211,96,130);
      context.restore();
      cover.dataset.llmOpeningMotion = '';
      drawing = true;
    }
    if (drawing) schedule();
    else player.pause();
  }

  function schedule() {
    if (!player || callback !== undefined) return;
    callback = player.requestVideoFrameCallback
      ? player.requestVideoFrameCallback(draw)
      : requestAnimationFrame(draw);
  }

  function prepare() {
    if (!player) {
      player = document.createElement('video');
      player.muted = player.defaultMuted = player.loop = player.playsInline = true;
      player.preload = 'auto';
      player.setAttribute('aria-hidden','true');
      player.style.cssText = 'position:fixed;left:0;top:0;width:1px;height:1px;opacity:0;pointer-events:none';

      void window.__portfolioOpeningFilm.then(bytes => {
        if (!player) return;
        address = bytes ? URL.createObjectURL(bytes) : "/__entries/home-llm-opening-motion-cc740e1fecd1.mp4";
        player.src = address;
        if (!document.hidden && [...visible].some(active)) void player.play().catch(() => {});
      });
      player.addEventListener('playing',schedule);
    }
    if (!player.isConnected) document.body.append(player);
  }

  function refresh() {
    for (const cover of visible) if (!cover.isConnected) visible.delete(cover);
    if (document.hidden || ![...visible].some(active)) {
      player?.pause();
      return;
    }
    prepare();
    void player.play().then(schedule).catch(() => {});
  }

  const warm = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      warm.unobserve(entry.target);
      prepare();
    }
  },{rootMargin:'1100px 0px'});
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) visible.add(entry.target);
      else visible.delete(entry.target);
      if (!entry.target.isConnected) {
        observer.unobserve(entry.target);
        painted.delete(entry.target);
      }
    }
    refresh();
  });

  function install(root) {
    for (const cover of root.querySelectorAll(selector)) {
      if (painted.has(cover)) continue;
      const canvas = cover.querySelector('[data-llm-opening-canvas]') || document.createElement('canvas');
      canvas.width = 832;
      canvas.height = 468;
      canvas.className = 'llm-composited-art';
      canvas.dataset.llmOpeningCanvas = '';
      canvas.setAttribute('aria-hidden','true');
      canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;z-index:1;pointer-events:none';
      const context = canvas.getContext('2d');
      if (!context) continue;
      painted.set(cover,context);
      if (!canvas.isConnected) cover.append(canvas);
      observer.observe(cover);
      warm.observe(cover.closest('.jack-showcase-shell') || cover);
    }
  }

  window.__portfolioInstallLlmOpening = install;
  window.__portfolioLlmOpeningProgress = () => player?.readyState >= 2
    ? player.currentTime / player.duration : null;
  window.__portfolioRefreshLlmOpening = refresh;
  new MutationObserver(records => {
    if (!/^\/(?:index\.html)?$/.test(location.pathname)) return;
    for (const {addedNodes} of records) {
      if ([...addedNodes].some(node => node instanceof Element && (node.matches(selector) || node.querySelector(selector)))) {
        install(document);
        return;
      }
    }
  }).observe(document,{childList:true,subtree:true});
  document.addEventListener('visibilitychange',refresh);
  addEventListener('pagehide',event => {
    if (event.persisted) player?.pause();
    else if (address?.startsWith('blob:')) URL.revokeObjectURL(address);
  });
  addEventListener('pageshow',refresh);
  install(document);
})();

  const code = await detailsSource;
  if (code && /^\/(?:index\.html)?$/.test(location.pathname)) {
    const script = document.createElement('script');
    script.text = code;
    document.head.append(script);
    script.remove();
  } else {
    window.__portfolioFetchHomeScript?.("/__entries/home-card-and-certificates-1030852dfbe7.js");
  }
});
