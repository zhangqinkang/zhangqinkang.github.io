(() => {
  if (!/^\/projects\/pandaai\/?$/.test(location.pathname) || window.__portfolioPandaDirectV3) return;
  window.__portfolioPandaDirectV3 = true;

  const original = "/panda-live/portfolio-v3-6633c7320f92.html";
  const selector = '.panda-v3-showcase iframe:is(.panda-v3-live-frame,[data-full-original-v3])';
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

  const fit = new ResizeObserver(entries => {
    for (const {target} of entries) {
      const frame = target.querySelector(selector);
      if (frame) fitFrame(frame, target);
      else fit.unobserve(target);
    }
  });

  function fitFrame(frame, screen) {
    const board = frame.closest('.panda-live-site-canvas');
    const mobile = screen.classList.contains('is-mobile');
    const width = mobile ? 390 : 1920, height = mobile ? 844 : 1080;
    const scale = Math.min(screen.clientWidth / width, screen.clientHeight / height);
    if (!board || !scale) return;
    board.dataset.pandaNaturalFit = '';
    board.style.setProperty('--panda-fit-width', width + 'px');
    board.style.setProperty('--panda-fit-height', height + 'px');
    board.style.setProperty('--panda-fit-scale', scale);
    board.style.setProperty('--panda-fit-left', (screen.clientWidth - width * scale) / 2 + 'px');
    board.style.setProperty('--panda-fit-top', (screen.clientHeight - height * scale) * (mobile ? 1 : .5) + 'px');
  }

  function prepare(frame) {
    if (observed.has(frame)) return;
    const screen = frame.closest('.panda-live-site-viewport');
    if (!screen) return;
    observed.add(frame);
    fitFrame(frame, screen);
    fit.observe(screen);

    const mode = screen.classList.contains('is-mobile') ? 'source-mobile' : 'desktop';
    frame.src = original + '?embed=' + mode + '&v=40';
  }

  function scan(node) {
    if (!(node instanceof Element)) return;
    if (node.matches(selector)) prepare(node);
    node.querySelectorAll(selector).forEach(prepare);
  }

  new MutationObserver(records => {
    if (!style.isConnected) document.head?.append(style);
    for (const record of records) for (const added of record.addedNodes) scan(added);
  }).observe(document, {subtree:true, childList:true});
  scan(document.documentElement);
})();
