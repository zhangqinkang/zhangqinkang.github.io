(() => {
  if (!/^\/(?:index\.html)?$/.test(location.pathname) || window.__portfolioHomeDetails) return;
  window.__portfolioHomeDetails = true;
  const readers = {"/certificates/adobe-photoshop-certificate.png":"/certificates/adobe-photoshop-certificate-reader.webp","/certificates/photoshop-design-cover.jpg":"/certificates/photoshop-design-cover-reader.webp","/certificates/photoshop-design-details-redacted.jpg":"/certificates/photoshop-design-details-redacted-reader.webp","/certificates/photoshop-design-notes.jpg":"/certificates/photoshop-design-notes-reader.webp","/certificates/photoshop-design-title.jpg":"/certificates/photoshop-design-title-reader.webp","/certificates/ui-design-cover.jpg":"/certificates/ui-design-cover-reader.webp","/certificates/ui-design-details-redacted.jpg":"/certificates/ui-design-details-redacted-reader.webp","/certificates/ui-design-notes.jpg":"/certificates/ui-design-notes-reader.webp","/certificates/ui-design-title.jpg":"/certificates/ui-design-title-reader.webp","/certificates/ux-design-cover.jpg":"/certificates/ux-design-cover-reader.webp","/certificates/ux-design-details-redacted.jpg":"/certificates/ux-design-details-redacted-reader.webp","/certificates/ux-design-notes.jpg":"/certificates/ux-design-notes-reader.webp","/certificates/ux-design-title.jpg":"/certificates/ux-design-title-reader.webp","/certificates/web-design-cover.jpg":"/certificates/web-design-cover-reader.webp","/certificates/web-design-details-redacted.jpg":"/certificates/web-design-details-redacted-reader.webp","/certificates/web-design-notes.jpg":"/certificates/web-design-notes-reader.webp","/certificates/web-design-title.jpg":"/certificates/web-design-title-reader.webp"};
  const media = window.__portfolioLlmCardMedia;
  const card = '.jack-showcase-card .llm-showcase-cover';
  const dialog = '#certificate-dialog-title';
  const covers = new WeakSet();
  const style = document.createElement('style');
  style.textContent = `
    ${card}[data-llm-composited] > :not(.llm-composited-art) {display:none!important}
    ${card}[data-llm-composited] > .llm-composited-art {
      position:absolute;inset:0;display:block;width:100%;height:100%;
      max-width:none;object-fit:fill;pointer-events:none;
    }
    ${card}[data-llm-composited] > video.llm-composited-art {opacity:0}
    ${card}[data-llm-composited] > video[data-llm-composited-frame] {opacity:1}
  `;
  function installStyle() {
    if (!style.isConnected) document.head?.append(style);
  }

  function prepareCover(cover) {
    if (covers.has(cover) || !media) return;
    covers.add(cover);
    if (window.__portfolioLlmCardFallback) {
      cover.style.backgroundImage = `url("${window.__portfolioLlmCardFallback}")`;
      cover.style.backgroundSize = '100% 100%';
    }
    if (!cover.hasAttribute('data-llm-composited')) {
      // The native entry without a verified startup archive still has
      // the separate device markup. Keep it hidden behind the same film.
      cover.dataset.llmComposited = '';
      for (const child of cover.querySelectorAll('video')) child.pause();
      const poster = new Image();
      poster.className = 'llm-composited-art';
      poster.alt = '';
      poster.src = window.__portfolioLlmCardFallback || media.poster;
      cover.append(poster);
    }
    const poster = cover.querySelector('img.llm-composited-art');
    let openingStarted = poster?.complete ? performance.now() : 0;
    poster?.addEventListener('load',() => { openingStarted = performance.now(); },{once:true});
    const prepared = window.__portfolioCarriedLlmCardFilm || window.__portfolioPreparedLlmCard?.video;
    const video = prepared && !prepared.isConnected ? prepared : document.createElement('video');
    video.__portfolioCover = cover;
    delete window.__portfolioCarriedLlmCardFilm;
    window.__portfolioLlmCardAttached = true;
    delete window.__portfolioPreparedLlmCard;
    video.className = 'llm-composited-art';
    video.style.zIndex = '2';
    video.loop = video.muted = video.defaultMuted = video.playsInline = true;
    video.disablePictureInPicture = true;
    video.setAttribute('aria-hidden','true');
    video.preload = 'auto';
    let active = false;
    let retried = false;
    let recovery;
    let warmed;
    let heldFrame;
    let paintCallback;
    function retainFrame() {
      if (heldFrame || !video.hasAttribute('data-llm-composited-frame') || video.readyState < 2 || !video.videoWidth) return;
      const frame = document.createElement('canvas');
      frame.width = video.videoWidth;
      frame.height = video.videoHeight;
      const context = frame.getContext('2d');
      if (!context) return;
      context.drawImage(video, 0, 0);
      frame.className = 'llm-composited-art';
      frame.dataset.llmResumeFrame = '';
      frame.setAttribute('aria-hidden','true');
      frame.style.zIndex = '3';
      heldFrame = frame;
      cover.append(frame);
    }
    function recoverDesktopFilm() {
      if (video.__portfolioCover !== cover || warmed || media.bytes < 500000 ||
          video.readyState >= 2 || !cover.isConnected) return;
      const controller = new AbortController();
      recovery = controller;
      const deadline = setTimeout(() => controller.abort(),4200);
      const ranges = Array.from({length:Math.ceil(media.bytes / 65536)}, (_, index) => {
        const start = index * 65536;
        const end = Math.min(start + 65535,media.bytes - 1);
        return fetch(media.video, {
          headers:{Range:`bytes=${start}-${end}`,Accept:'application/octet-stream'},
          signal:controller.signal,
        })
          .then(async response => {
            if (response.status !== 206 ||
                response.headers.get('Content-Range') !== `bytes ${start}-${end}/${media.bytes}`) {
              throw new Error('Incomplete LLM cover film');
            }
            const bytes = await response.arrayBuffer();
            if (bytes.byteLength !== end - start + 1) throw new Error('Incomplete LLM cover range');
            return bytes;
          });
      });
      warmed = Promise.all(ranges).then(parts => {
        if (video.readyState < 2 && cover.isConnected) {
          video.src = URL.createObjectURL(new Blob(parts,{type:'video/mp4'}));
          play();
        }
      }).catch(() => controller.abort()).finally(() => clearTimeout(deadline));
    }
    const play = () => {
      if (video.__portfolioCover !== cover) return;
      if (active && !document.hidden && cover.isConnected) void video.play().then(paint).catch(() => {});
      else {
        if (document.hidden && active) retainFrame();
        if (paintCallback !== undefined) video.cancelVideoFrameCallback?.(paintCallback);
        paintCallback = undefined;
        video.pause();
      }
    };
    const prepare = () => {
      if (!video.hasAttribute('src') || video.error) video.src = media.video;
      if (!video.isConnected) cover.append(video);
    };
    let aligned = false;
    const show = () => {
      paintCallback = undefined;
      if (document.hidden || video.__portfolioCover !== cover || video.readyState < 2 ||
          !video.isConnected || video.seeking) return;
      const phase = window.__portfolioLlmOpeningProgress?.();
      const openingTime = phase === null || phase === undefined
        ? Math.min((performance.now() - openingStarted) / 1000,media.opening) : phase * video.duration;
      if (!aligned && openingStarted && Math.abs(openingTime - video.currentTime) > .09 &&
          video.buffered.length && video.buffered.start(0) <= openingTime && video.buffered.end(0) >= openingTime) {
        aligned = true;
        video.addEventListener('seeked',paint,{once:true});
        video.currentTime = openingTime;
        return;
      }
      video.dataset.llmCompositedFrame = '';
      heldFrame?.remove();
      heldFrame = undefined;
      window.__portfolioRefreshLlmOpening?.();
      recovery?.abort();
    };
    const paint = () => {
      if (paintCallback !== undefined || document.hidden) return;
      if (video.requestVideoFrameCallback) paintCallback = video.requestVideoFrameCallback(show);
      else show();
    };
    video.addEventListener('playing',paint);
    video.addEventListener('error', () => {
      if (video.__portfolioCover !== cover) return;
      delete video.dataset.llmCompositedFrame;
      window.__portfolioRefreshLlmOpening?.();
      if (!retried) {
        retried = true;
        video.src = media.video + '?retry=1';
        play();
      }
    });
    const ahead = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        prepare();
        ahead.disconnect();
      }
    }, {rootMargin:'4300px 0px'});
    const visible = new IntersectionObserver(([entry]) => {
      active = entry.isIntersecting;
      if (active) {
        prepare();
        setTimeout(() => {if(active) recoverDesktopFilm();},420);
      }
      play();
    });
    ahead.observe(cover);
    visible.observe(cover);
    document.addEventListener('visibilitychange',play);
    addEventListener('focus',play);
    addEventListener('pagehide',event => { if (event.persisted && active) retainFrame(); });
    addEventListener('pageshow',play);
  }

  function update() {
    installStyle();
    for (const cover of document.querySelectorAll(card)) prepareCover(cover);
    const modal = document.querySelector(dialog)?.closest('[role="dialog"]');
    if (!modal) return;
    for (const [index, image] of [...modal.querySelectorAll('figure img')].entries()) {
      const original = image.getAttribute('src');
      const reader = readers[original];
      if (!reader || image.hasAttribute('data-certificate-reader')) continue;
      image.dataset.certificateReader = '';
      image.loading = 'eager';
      image.fetchPriority = index < 2 ? 'high' : 'auto';
      image.addEventListener('error', () => { if (image.getAttribute('src') === reader) image.src = original; }, {once:true});
      image.src = reader;
    }
  }

  let queued = false;
  new MutationObserver(() => {
    if (queued) return;
    queued = true;
    queueMicrotask(() => {
      queued = false;
      if (/^\/(?:index\.html)?$/.test(location.pathname)) update();
    });
  }).observe(document, {subtree:true,childList:true});
  update();
})();
