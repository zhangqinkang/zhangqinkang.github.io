(() => {
  if (!/^\/projects\/pandaai\/?$/.test(location.pathname) || window.__portfolioPandaDirectV3) return;
  window.__portfolioPandaDirectV3 = true;

  const original = "/panda-live/portfolio-v3-1b5f5f772b76.html";
  const checksum = "1b5f5f772b76ef6edce8869186656526e0892bf70b098f0f544ef2d29a2937fc";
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

  let recoveryDocument;
  function loadRecoveryDocument() {
    if (recoveryDocument) return recoveryDocument;
    recoveryDocument = (async () => {
      const response = await fetch(original + '?delivery=sample', {
        priority:'high', signal:AbortSignal.timeout(6500)
      });
      if (!response.ok) throw new Error('Original V3 document unavailable');
      const bytes = await response.arrayBuffer();
      const digest = new Uint8Array(await crypto.subtle.digest('SHA-256',bytes));
      const found = Array.from(digest,byte => byte.toString(16).padStart(2,'0')).join('');
      if (found !== checksum) throw new Error('Incomplete V3 document');
      return new TextDecoder().decode(bytes);
    })();
    return recoveryDocument;
  }

  function hasContent(frame) {
    return Boolean(frame.contentDocument?.querySelector('.page-stack .hero'));
  }

  async function recover(frame, mode) {
    if (!frame.isConnected || hasContent(frame)) return;
    const address = original + '?embed=' + mode + '&v=40';
    try {
      const markup = await loadRecoveryDocument();
      if (!frame.isConnected || hasContent(frame)) return;
      const view = frame.contentWindow;
      if (!view || !frame.contentDocument) return;
      view.stop();
      const doc = frame.contentDocument;
      doc.open();
      try {
        view.history.replaceState(null, '', address);
        doc.write(markup);
      } finally {
        doc.close();
      }
    } catch {
      if (frame.isConnected && !hasContent(frame)) frame.src = address + '&retry=1';
    }
  }

  function prepare(frame) {
    if (observed.has(frame)) return;
    const screen = frame.closest('.panda-live-site-viewport');
    if (!screen) return;
    observed.add(frame);
    fitFrame(frame, screen);
    fit.observe(screen);

    const mode = screen.classList.contains('is-mobile') ? 'source-mobile' : 'desktop';
    // Both modes reference the same HTTP resource. Their fragment selects
    // the device layout before the archived styles or scripts are parsed.
    const retry = setTimeout(() => recover(frame, mode), 2200);
    frame.addEventListener('load', () => {
      if (hasContent(frame)) clearTimeout(retry);
    });
    frame.src = original + '#' + mode;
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
