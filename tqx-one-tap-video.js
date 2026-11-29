(() => {
  const selector = 'video.one-tap-strip-video';
  const isWeChat = /MicroMessenger/i.test(navigator.userAgent);

  const prepare = video => {
    if (video.dataset.tqxPrepared === 'true') return;
    video.dataset.tqxPrepared = 'true';
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.setAttribute('muted', '');
    video.setAttribute('playsinline', '');
    video.setAttribute('webkit-playsinline', '');
    video.preload = 'auto';
    const play = () => video.play().catch(() => {});

    if (isWeChat) {
      // WeChat's X5/WKWebView shells may ignore ordinary off-screen autoplay
      // and preload hints. Keep playback inline, then use the first trusted
      // touch plus WeixinJSBridgeReady to unlock this exact media element.
      video.setAttribute('x5-playsinline', '');
      video.setAttribute('x5-video-player-type', 'h5-page');
      video.setAttribute('x5-video-player-fullscreen', 'false');
      video.setAttribute('x-webkit-airplay', 'allow');

      const unlock = () => {
        if (video.networkState === HTMLMediaElement.NETWORK_EMPTY) video.load();
        play();
      };
      const unlockFromBridge = () => {
        if (window.WeixinJSBridge?.invoke) {
          window.WeixinJSBridge.invoke('getNetworkType', {}, unlock);
        } else {
          unlock();
        }
      };
      const unlockOptions = { capture: true, passive: true };

      document.addEventListener('WeixinJSBridgeReady', unlockFromBridge, { once: true });
      if (window.WeixinJSBridge?.invoke) unlockFromBridge();
      document.addEventListener('touchstart', unlock, unlockOptions);
      document.addEventListener('pointerdown', unlock, unlockOptions);
    }

    // The original lazy component only fetched a tiny metadata range until
    // the section was visible. Start the same muted loop off-screen after
    // DOMContentLoaded so both buffering and decoding are already active by
    // the time the user reaches it.
    if (video.readyState < HTMLMediaElement.HAVE_FUTURE_DATA) video.load();
    play();

    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) play();
    }, { rootMargin: '1400px 0px' });

    observer.observe(video);
    video.addEventListener('canplay', () => {
      const rect = video.getBoundingClientRect();
      if (rect.top < innerHeight + 1400 && rect.bottom > -1400) play();
    });
    video.addEventListener('waiting', play);
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) play();
    });
  };

  const start = () => {
    const video = document.querySelector(selector);
    if (video) {
      prepare(video);
      return;
    }

    const mutations = new MutationObserver(() => {
      const candidate = document.querySelector(selector);
      if (!candidate) return;
      mutations.disconnect();
      prepare(candidate);
    });
    mutations.observe(document.documentElement, { childList: true, subtree: true });
  };

  // This section is below the fold. Starting its media request during
  // DOMContentLoaded keeps Chrome's native progress bar alive even though the
  // complete first screen is already visible. Start it immediately after the
  // page load event instead, so it cannot delay or restart the browser's page
  // loading indicator.
  if (document.readyState === 'complete') {
    setTimeout(start, 0);
  } else {
    window.addEventListener('load', () => setTimeout(start, 0), { once: true });
  }
})();
