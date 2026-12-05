function capturePortfolioHomeOpening() {
  window.__portfolioStopEarlyHomeFit?.();
  const leading = document.querySelector('body > [data-home-early-view]');
  const style = document.querySelector('style[data-home-critical]');
  const ribbon = document.querySelector('style[data-home-ribbon-art]');
  const ribbonCSS = ribbon?.textContent ?? '';
  const paintedRibbon = ribbon ? '<style data-home-ribbon-art>' + ribbonCSS + '</style>' : '';
  if (!leading || !style) return paintedRibbon;
  const resumeAt = Math.round(scrollY);
  const height = Math.ceil(leading.getBoundingClientRect().height);
  window.__portfolioStopOpeningWork?.();
  const snapshot = leading.cloneNode(true);
  const earlyFilm = leading.querySelector('video.llm-composited-art');
  if (earlyFilm) {
    window.__portfolioCarriedLlmCardFilm = earlyFilm;
    snapshot.querySelector('video.llm-composited-art')?.remove();
  }

  const continuation = [...document.querySelectorAll('style[data-home-continuation-style]')];
  const css = [style, ...continuation].map(sheet => sheet.textContent).join('\n').replace(/:root\b/g, ':host');
  const font = css.match(/@font-face\{[^}]+\}/)?.[0] ?? '';
  const whenReady = resumeAt => {
    const overlay = document.getElementById('home-response-handoff');
    const styles = document.getElementById('home-response-handoff-style');
    if (!overlay || !styles) return;
    if (!overlay.shadowRoot) {
      const template = overlay.querySelector('template[shadowrootmode]');
      if (template && overlay.attachShadow) overlay.attachShadow({mode:'open'}).append(template.content);
    }
    const ribbon = document.querySelector('style[data-home-ribbon-art]');
    if (ribbon && overlay.shadowRoot) overlay.shadowRoot.append(ribbon.cloneNode(true));
    if (overlay.shadowRoot) window.__portfolioInstallLlmOpening?.(overlay.shadowRoot);
    const stopWork = overlay.shadowRoot && window.__portfolioBindOpeningWork?.(overlay.shadowRoot);
    let requested = resumeAt;
    let direction = 0;
    let finger;
    const listeners = new AbortController();
    const options = {passive:true,capture:true,signal:listeners.signal};
    const cancelWorkRestore = () => {
      try { sessionStorage.removeItem('portfolio-restore-entry'); } catch {}
    };
    const remember = () => {
      const next = Math.round(scrollY);
      if (direction > 0 && next < requested || direction < 0 && next > requested) return;
      if (direction === 0 && next < requested && (next === resumeAt || next === 0)) return;
      requested = next;
    };
    window.addEventListener('wheel', event => {
      if (event.deltaY && !event.ctrlKey) {
        cancelWorkRestore();
        direction = Math.sign(event.deltaY);
      }
    }, options);
    window.addEventListener('touchstart', event => {
      finger = event.touches[0]?.clientY;
      direction = 0;
    }, options);
    window.addEventListener('touchmove', event => {
      const next = event.touches[0]?.clientY;
      if (finger !== undefined && next !== undefined && finger !== next) {
        cancelWorkRestore();
        direction = Math.sign(finger - next);
      }
      finger = next;
    }, options);
    window.addEventListener('keydown', event => {
      if (['PageUp','Home','ArrowUp'].includes(event.key) || (event.key === ' ' && event.shiftKey)) direction = -1;
      if (['PageDown','End','ArrowDown'].includes(event.key) || (event.key === ' ' && !event.shiftKey)) direction = 1;
      if (direction) cancelWorkRestore();
    }, options);
    window.addEventListener('pointerdown', () => { direction = 0; }, options);
    window.addEventListener('scroll', remember, options);
    const restore = () => {
      if (direction === 0 && requested > 0 && scrollY < requested - 1) {
        scrollTo({top:requested,behavior:'instant'});
      }
    };
    restore();
    let frame;
    const remove = () => {
      cancelAnimationFrame(frame);
      listeners.abort();
      stopWork?.();
      overlay.remove();
      styles.remove();
    };
    const settle = () => {
      remember();
      restore();
      const heading = document.querySelector('#root #home h1');
      const computed = heading && getComputedStyle(heading);
      const visible = heading && heading.getBoundingClientRect().height > 0 &&
        Number(computed.opacity) > .985 && computed.transform === 'none' &&
        document.fonts.check(`${computed.fontWeight} ${computed.fontSize} ${computed.fontFamily}`, heading.textContent);
      if (visible) {
        if (Math.abs(scrollY - requested) > 1) {
          if (window.__portfolioRebaseScroll) window.__portfolioRebaseScroll(requested);
          else scrollTo({top:requested,behavior:'instant'});
        }
        remove();
      }
      else frame = requestAnimationFrame(settle);
    };
    frame = requestAnimationFrame(settle);
  };
  // Keep the authored thumbnails available after the live page takes over.
  return paintedRibbon + '<style id="home-response-handoff-style">' + font +
    'html:has(body>#home-response-handoff){overflow-y:scroll!important}' +
    'body:has(>#home-response-handoff){overflow-x:clip!important;overflow-y:visible!important;min-height:' + height + 'px}</style>' +
    '<div id="home-response-handoff" aria-hidden="true" inert ' +
    'style="position:absolute;inset:0 0 auto;z-index:100;pointer-events:none;background:#070707">' +
    '<template shadowrootmode="open"><style>' + css +
    '[data-home-early-view]{font-family:Inter,sans-serif;color:#f5f5f5;line-height:1.5}' +
    '</style>' + snapshot.outerHTML + '</template></div>' +
    '<script>(' + whenReady.toString() + ')(' + resumeAt + ');<' + '/script>';
}

function carryPortfolioHomeOpening(html, opening) {
  html = html.replace(/<script\b[^>]*\bsrc="\/__portfolio_card_cursor_v1\.js"[^>]*><\/script>/g,
    '<script>window.__portfolioFetchHomeScript?.("/__portfolio_card_cursor_v1.js");<' + '/script>');
  html = html.replace(/<link\b(?=[^>]*\brel="preload")(?=[^>]*\bas="image")(?=[^>]*\bhref="\/(?:about|project-mockups|projects\/llm\/screens)\/)[^>]*>/g, '');
  return opening ? html.replace(/(<body(?:\s[^>]*)?>)/i, body => body + opening) : html;
}

function preparePortfolioHomeModule(asset) {
  if (!/^\/(?:index\.html)?$/.test(location.pathname)) return asset.text;
  let program = asset.text;
  if (window.__portfolioLlmCardMedia) {
    // Only this homepage component is replaced. Standalone project pages
    // still use their own original device components.
    const cover = /function ([\w$]+)\(\)\{return(\(0,[\w$]+\.jsxs\))\((["`])div\3,\{className:\3llm-project-cover llm-showcase-cover\3,[\s\S]*?(?=function [\w$]+\()/;
    program = program.replace(cover, (_, name, jsx) =>
      'function ' + name + '(){return' + jsx + '("div",{className:"llm-project-cover llm-showcase-cover",' +
      '"aria-label":"LLM对抗赛，电脑和手机动态赛事界面","data-llm-composited":"",' +
      'style:{backgroundImage:"url("+window.__portfolioLlmCardFallback+")",backgroundSize:"100% 100%",backgroundRepeat:"no-repeat"},' +
      'children:' + jsx + '("img",{className:"llm-composited-art",src:window.__portfolioLlmCardFallback,alt:"",' +
      'style:{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"fill"}})})}');
  }
  if (!asset.url.startsWith('/assets/index-')) return program;
  // React must set loading before it assigns src. Changing the DOM after
  // mounting already leaves the eager requests attached to the page load.
  return program.replace(/\("img",\{([^{}]{1,500})/g, (element, props) => {
    if (!/UI product interface|strategy-hero-base|panda-scanning-base|(?:project-mockups|panda-live\/_nuxt|projects\/llm\/preview-motion)\/|src:[\w$]+\.image|alt:`(?:\\u65E5|日常照片)/.test(props)) return element;
    const image = props.replace(/\b(?:loading|decoding|fetchPriority):"[^"]+",?/g, '');
    return '("img",{loading:"lazy",decoding:"async",' + image;
  });
}

function installPortfolioHomeDocument(html) {
  const authored = new DOMParser().parseFromString(html, 'text/html');
  const scripts = [...authored.querySelectorAll('script')].filter(script =>
    ['', 'module', 'text/javascript', 'application/javascript'].includes(script.type));
  const imported = new Map();
  for (const script of scripts) {
    const placeholder = authored.createElement('template');
    placeholder.dataset.homeScript = String(imported.size);
    imported.set(placeholder.dataset.homeScript, script);
    script.replaceWith(placeholder);
  }
  const release = document.querySelector('meta[name="portfolio-home-release"]');
  if (release) authored.head.append(release);
  const head = [...authored.head.childNodes];
  const body = [...authored.body.childNodes];
  // Keep this navigation's document loaded while the original application
  // takes over the opening. A second document would wait on its media again.
  document.head.replaceChildren(...head);
  document.body.replaceChildren(...body);
  const afterInstall = [];
  window.__portfolioAfterHomeInstall = callback => afterInstall.push(callback);
  for (const placeholder of document.querySelectorAll('template[data-home-script]')) {
    const original = imported.get(placeholder.dataset.homeScript);
    const script = document.createElement('script');
    for (const {name,value} of original.attributes) script.setAttribute(name,value);
    if (script.src) script.async = false;
    else script.text = original.text.replaceAll("document.addEventListener('DOMContentLoaded',", "window.__portfolioAfterHomeInstall(");
    placeholder.replaceWith(script);
  }
  window.__portfolioAfterHomeInstall = callback => queueMicrotask(callback);
  for (const callback of afterInstall) queueMicrotask(callback);
}

const mobilePandaVisuals = "\n(() => {\n  if (!matchMedia('(max-width: 820px)').matches) return;\n  const load = () => {\n    if (!/^\\/projects\\/pandaai\\/?$/.test(location.pathname) ||\n        !document.querySelector('.panda-v3-showcase, .panda-reference-preface-card')) return;\n    observer.disconnect();\n    if (window.__portfolioPandaExhibitDocument === document.documentElement) return;\n    const script = document.createElement('script');\n    script.src = '/panda-live/case-authored-visuals.js?v=67b8ee782adc';\n    document.head.append(script);\n  };\n  const observer = new MutationObserver(load);\n  observer.observe(document.documentElement, {childList:true,subtree:true});\n  load();\n})();\n";
const tqxAuraReference = "(() => {\n  const path = location.pathname;\n  const isTqx = () => /^\\/projects\\/tqx\\/?$/.test(location.pathname);\n  if (!isTqx() &&\n      (path !== '/' || !matchMedia('(max-width: 820px) and (pointer: coarse)').matches)) return;\n  if (window.__portfolioAuraReferenceDocument === document.documentElement) return;\n  window.__portfolioAuraReferenceDocument = document.documentElement;\n  const selector = '.tqx-reference-simple-frame--source';\n  const frames = new WeakSet();\n  let style;\n\n  function installStyle() {\n    if (style?.isConnected) return;\n    style = document.createElement('style');\n    style.textContent = selector + ':not([data-portfolio-aura-ready])::after{' +\n      'position:absolute;inset:0;z-index:5;content:\"\";pointer-events:none;' +\n      'background:#000 url(\"data:image/webp;base64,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\") center/100% 100% no-repeat}';\n    document.head.append(style);\n  }\n\n  function authorPainted(frame) {\n    try {\n      const doc = frame.contentDocument;\n      if (!doc?.URL.includes('/projects/tqx/aura/') || !doc.querySelector('h1')?.offsetHeight ||\n          !doc.querySelector('img[alt=\"Portrait with bold red lighting\"]')?.naturalWidth) return false;\n      const scene = doc.querySelector('iframe[src$=\"/aura/scene.html\"]');\n      if (scene) return scene.contentDocument?.body?.dataset.sceneReady === 'true';\n      const video = doc.querySelector('video');\n      if (video && video.readyState >= 2) return true;\n      const canvas = doc.getElementById('aura-mobile-motion');\n      return canvas && canvas.__pandaRenderedFrames > 1;\n    } catch { return false; }\n  }\n\n  function watch(frame) {\n    if (!frame || frames.has(frame)) return;\n    frames.add(frame);\n    const holder = frame.closest(selector);\n    if (!holder) return;\n    let timer;\n    const expose = () => {\n      if (authorPainted(frame)) {\n        requestAnimationFrame(() => {\n          if (frame.isConnected && authorPainted(frame)) holder.dataset.portfolioAuraReady = '';\n        });\n        return;\n      }\n      if (frame.isConnected) timer = setTimeout(expose, 120);\n    };\n    const proximity = new IntersectionObserver(([entry]) => {\n      clearTimeout(timer);\n      if (entry.isIntersecting) expose();\n    }, {rootMargin:'650px 0px'});\n    proximity.observe(frame);\n    frame.addEventListener('load', () => {\n      delete holder.dataset.portfolioAuraReady;\n      clearTimeout(timer);\n      expose();\n    });\n  }\n\n  function inspect(node) {\n    if (!(node instanceof Element)) return;\n    const holders = node.matches(selector) ? [node] : node.querySelectorAll(selector);\n    for (const element of holders) {\n      installStyle();\n      watch(element.querySelector('iframe'));\n    }\n    const own = node.closest(selector);\n    if (own) {\n      installStyle();\n      watch(own.querySelector('iframe'));\n    }\n  }\n  new MutationObserver(changes => {\n    if (!isTqx()) return;\n    for (const change of changes) {\n      for (const node of change.addedNodes) inspect(node);\n    }\n  }).observe(document.documentElement,{subtree:true,childList:true});\n  if (isTqx()) inspect(document.documentElement);\n})();\n";
(() => {
  if (location.pathname !== '/' || !matchMedia('(max-width: 820px) and (pointer: coarse)').matches ||
      navigator.connection?.saveData) return;

  requestAnimationFrame(() => requestAnimationFrame(() => {
    const response = fetch("/assets/index-B4cBenVn-pages-panda-mobile.js?portfolio-project-views=f16b2cee138a2bee", {priority:'low'}).then(result => {
      if (!result.ok) throw new Error('Project views unavailable');
      return result.arrayBuffer();
    });
    const take = () => {
      delete window.__portfolioReadEarlyMobileProjectViews;
      return response;
    };
    window.__portfolioReadEarlyMobileProjectViews = take;
    response.catch(() => {
      if (window.__portfolioReadEarlyMobileProjectViews === take) delete window.__portfolioReadEarlyMobileProjectViews;
    });
  }));
})();



async function verifyPortfolioBytes(bytes, expected) {
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes));
  const checksum = Array.from(digest, byte => byte.toString(16).padStart(2, '0')).join('');
  if (checksum !== expected) throw new Error('Portfolio resource changed');
  return bytes;
}

function preparePortfolioEntryMarkup(html) {
  // The TQX mockup carries this original icon with its own artwork.
  const cleaned = html.replace('<link rel="preload" as="image" fetchpriority="low" href="/projects/tqx/mobile-source/assets/56e1f9306916cffb.png">', '');
  if (!cleaned.includes('/assets/index-B4cBenVn-pages-panda-mobile.js')) return cleaned;
  const displayDeclaration = '  function display(image) {';
  const originalPreviewAssignment = '    image.src = preview;\n    visible.observe(image);';
  const decodedPreviewAssignment = `    assignPandaArtwork(image, source, preview);`;
  return cleaned.replace(originalPreviewAssignment, decodedPreviewAssignment)
    .replace(displayDeclaration, `  const decodingPandaArtwork = new WeakMap();
  function assignPandaArtwork(image, source, preview) {
    if (decodingPandaArtwork.get(image) === preview) return;
    decodingPandaArtwork.set(image, preview);
    const decoded = new Image();
    decoded.src = preview;
    const apply = () => {
      if (decodingPandaArtwork.get(image) !== preview) return;
      decodingPandaArtwork.delete(image);
      if (image.getAttribute('src') !== source) return;
      if (image.complete && image.naturalWidth) {
        pending.delete(image);
        delete image.dataset.portfolioInlineSrc;
        return;
      }
      image.src = preview;
      visible.observe(image);
    };
    decoded.decode().then(apply, apply);
  }
  function improvePandaArtwork(image, artwork) {
    const state = pending.get(image);
    const preview = state && artwork[state.path];
    if (!preview || preview === state.preview) return;
    const decoded = new Image();
    decoded.src = preview;
    decoded.decode().then(() => {
      if (pending.get(image) !== state || image.getAttribute('src') !== state.preview) return;
      state.preview = preview;
      image.src = preview;
    }).catch(() => {});
  }
  window.__portfolioInstallPandaCaseArtwork = (artwork, root) => {
    Object.assign(previews, artwork);
    for (const image of root.querySelectorAll('img[src]')) {
      const source = image.getAttribute('src');
      if (source.startsWith('data:')) {
        improvePandaArtwork(image, artwork);
        continue;
      }
      if (source.startsWith('blob:')) continue;
      const url = new URL(source, document.baseURI);
      if (url.origin === location.origin && Object.hasOwn(artwork, url.pathname)) display(image);
    }
  };
` + displayDeclaration);
}

window.__portfolioInlineVisualStarts="(() => {\n  if (window.__portfolioCoverContinuity || matchMedia('(prefers-reduced-motion: reduce)').matches) return;\n  window.__portfolioCoverContinuity = true;\n  const media = {\"desktop\":{\"opening\":\"data:image/webp;base64,UklGRjZgAABXRUJQVlA4ICpgAACQvwGdASraAPcIPpFGnUulo6mso3UpmZASCWlu9/5dK+5VBIY/9zrT7L4LPlenr/9XyVPa/+R6gPCWywv5X/d9FXlr///3deaa17w4Ru+1ceKyD39R/1WsDecs3w81Cep34uSRYJJfr/ZdY9zBH4N+43gQ/l/9b/gPH38e+r/2n949F2xa1JvCf+x5/99Pzl1C/zPw6fqv208BrXv9P6Bfvr9/8lj5/zY/QP857AX8v/unnJ/gf2E8ov6l/t/26+AH+qf3D/5/5L3av77/7/7rzy/tn/J9g3+x+cH/+/3I+Jn7u//z/nfD5+nX/6G4PboWdPGnDcu+2zC15kSi3ZSe+XztGcZBZKaAH4u1K6rfM6zPeU9DzBnTg4QNYFRJsJVb1Boya8NsR0KhGWZcxMOxt2NBAEZVDXxKRNv0YWDK3VRHS7CU0eI4uKMCYkHPPgkUt9w6eOqd1NWvcwvghgfbx+taEo3fhZ9TqlQcwX7aKejdt0Yx6yHZYTVJqDUB83bm2x4oOpCTtGA2S/Dv046VET0fkChKXkJnfDxCbUbFIzj5f+2xV9HsoiopUxHIijWWr6QMJ+m3heZV0iDVj+isEez2Rpj5Beb3qV28s8/JJ600a0dztTrPen2iRnOCTiE4YByUsYuRIDST9u651VVzRv1iZjvO3eOh1diDYAN4lhQcDeLC3hdIBngEBmu/g8GlbSLndM/YKRhtPs5CgcgMW/BMRUwP0yWQeg2MSt071Pk8q7GdofSZa7nYVGG2uyYm5UR/6iQIquda9e+UUz3IKGyyOWR0H/XStIqi5XnmTdhVGf7QH5FAoQMVsB4tsHKGx5stZFVwPnfOCNA4WhjoBLaDJ4ATTh5A/YX0qL1djmY7kCS5Do8+nW8sL3aCsBhSvfwUKFkMENBw6HB8pnA3HO81tTUJp6cvJfL6/RwGuwm3vGjdAHP66YCXi7qwOXfo7LK4Dk2flW7yYX1ZZrLz7niswoGPKZD8nDpwmL5IizgTpQs7w0XAoKX/Brxj5zvkSP7TZGD+fmIO6WvI09h+Aav6lqlgvex+cjRvfyw7svGdWDbVMgkw2QSDkFiOPmZvYeHT4zJkDjviMTFtKqPWSraUCAahzABBLKrOpdbf+S3c2BnrSTBpNUacCmKdAsks0B5kk9E7+GUwXaCxcGxzLsBvOVV04oOnIJKuyKduJ3cN4kkbzYl7UULTK0FsA+R6sUk3SoUlpqM04tx69n8P6w+VTLmItGvItWfxg/agdjReO5gjjoAFXzpL1ji6wCcBIq+0BYnUmEjTwmbu2EK1i+/5m5ytTmBx+0eiA8B31usk11d0AIbApO7fty1JWIijVvhsmR6ZGZY3mgi3PVn0/SLg6oOYnEj7My2pZuGQj6gYVEBnwJlZz47I5+ebQjUox0m0t2hys73kfq5+ttZjXmcFj8qwcATVAoN84xGKpOgK3w7/MRQDWqT2fKqPjyElUMDRJcdeYYCJhEZWJGQCmV8XSPixejb5yiwsFJnLhyn0wg/M3HckohKPkub9QxYq6eSt0K14iKopGiYAOB9Mn0jbhOEoxsnPPafaeG9RH2xu9mEkIZeDUV4sByVz7hmdRnHinQKf2r5hwARv7SdVbz+Pw4o8z0s8TjrbR/v1N+F87NijL0S7OZeUTe+MKHOqRppcZSokZZ/Vy9grvvLroIqjmCWE/ueTg1s+IAGlvTiSECxwSSQGyGjJxMeLgJOdUMTSnpzLDLZI8y+ZGuSc3T9B7RljWIpgP8feIeWDMs6ktjaGGxSo1FdmXLgHDbyIIwVw5SXDim9q4dGje1cCJpR6eHPii4IfME1bis/pA7BekaYNSE/U90aPtqzNEJvkoEXNybXHNlQ07pwz4ydS12zJgHJ27vknns0TSrzafd43TTBszo1THMk/r/UNKGW7QGMzXNi4zhbnUwYN418OTGtz5ok1zjhKxrPKyUIj8k8Ek58a85dX82hJVqcJCqnVdWqPlcn8/C+0EHbLyTifgBRJKflm+Kys2jZ7++Crx9x2z+Iz8Qv16vH/tpkHAEmD2kx2BnkLykrX7E72Dsp724eoHxiJwG94C9ZgJd2I0f8GlkLQWTbftE2fCAE1/jOpiTmzUreg0C5Y0AjHShQfaCdaI8VmGyza6zBXQmsr4SeB9LmACswYYg4lihwaCCWTCJwwOY1wY+oN+HQLJUDAPdeF1yr8ciWZgtcBLxkU7BpL5GV1mSJ9Thf6Uvww957C59FhvJbyMG9zrN4MIzsyRPIA4o/cRUue1LnCGetV2drAekVnYnACyrSsBM+32xvo9JOgkS3b+IJ22QwFExstgAgYsP9G6PV43kjsEi7mFpUQeagZBtoxL+3sLkMlrwH3uXHUdV9/wnumlKzG57bk+jM5etwKWPdAOyjHt9KVDl63Ap/KwHB8lclPqkRNmE4qvNdcsgSkHezvR9HYw7kQfzb7NDEsercwgADva8Law2kdSQxWzkII18Iyvkg4fX+RXH3og/OOiaQkhT9yOLt073B66VjlGlsWc+jybOGz+ewvunQIMIAe4LGuP3jYxQgjjizEqxLXsLJNa98g0wssRoZgLsfN0zQYPJFd9k22TkJQxvtsruypj7649QTKpE2rDvdqwl/r3hO0Cop8TG2ascJbwvz2GIVIHVAVOEVwz+2/EMHDfHo1OiFbpxClhROr4vAYNU4r1H9GajaOeLgUIGmvoB7m/9OClqAFvo4p6ofcpIQvlqdgmDGpnOsFuDzG/PVGbxpkkLDw3KZeqnk+CQL/D4HH/zZpVCGTEgZao8/pB13HoZ9lyeADdwld1U/n1ziwF/Xd4uvSoiZVkvk2NKjThuXMb6LpUCUne+0np2/+J4VSkAc3ykbEbmPhJ6D24k9UO243jBmBpbKUmzQiWCukg882N3Fv6cNvteCB2e9wjGVfNsZTrRa1ddy5jeKS2Q3PzdHAF17EHPqG5cVM2cfmz7zlbfoGASAxMb6QjCJBvNKUWdZmt8nXg+ascaepKCjwu9HcuY0z9NhS1qS3NK+Floz8Oh1mG3iM238hZnlO3tMgQo/xZp2vgzuzoeZM4Nc1T+nDdBZOBf3LmN9FCBmsosteetjerH9OVt4OZWuq8Nv/rvq8mmHPW+8N5EEnlzIUy+914HUpX21BuFniruTRhPZN/apln+B4AgkK5l32l6aeaztsqxYaI27KVIckvXCcc2dovrVIBxJOY4hYzG/eYZf4LvWXkJmZowBWxhZGnyTlW/ScxvpYn+8Q50SPOrbKTurJtRDu30XSh0RkYJuexm9f04k6RgUk3sva3nGnM7CbGIhPFRFMhTp38X0EJX+jtjfS13ueoWf04Z6aSx37of++OTTWIo3A811YLpUNvJN+CWIkPid/D2g5hNKMCu6gurIx5HUePoulENokBM74ju1bGoTIpSeOIOzX+K3Xj2cAhiY30Smc/sUqdGRUPFHSfdu0jdQ3Lh7EAt9PKw7rZD/CJtpJ6F1KnH6KBBxpl+kOyk8aH26U0lwc5mhNuV33GpotUTeEN/t8+6huXFTruEmM608EmIk33vYGBZKamw3+M1R3LmN9Hrr/LmN9F0Y9g0prT6LpUBdKgN0Cbh76n21BcEW3F6Fo9/A7lzG8KDE50AMyOfM2xxdrvviBlJ40Y3EjG8VsC0Cef12h7uBQ3Ll+rfmkwJ7CZmK9o+MLHfpw3Ku7Sd2ho8VvvKkvnZsV4404aBsQs0lYKPi9rGBXANu/YU57kiTxxplW6rYC8nwm+X4oL805Ek5dELk0qKJqLpUBdmY8T1MEWAXpzPNY04blz2QaVDcuY0mEsZ/5hXPwVxONAOEqTxxpkP1rOqAZIgzrn43Gx+1lZPSj+yT7DspO+VfrjPOIsrFgVcI8b/qzTSOzxxnToEh54KxSzEYGlAaTxxnT/sGiXSPgVis3Sp8g+ONOG3jAhnEqWztVAez6h2CKuwEDHCtGLspPHGc3Su8dRDkIO9Ry4Y6kg5T6+DspPGgnDBrPYbCXIIX1j8n2l0xG5UX0/Pn9OHDWnPPBAC6VDTOKScdbtE/n5k9hKmn/UcnMz83SbZuHHkgTP+gmudn2EE3xiEqMUAvUkftcyhLIPKjIH0STKoO48wWf0zKQL7lST4IpeAmBCEnyNKhudra72pl7HZBbMJBMF0qfeDvo1br12AAKgoB7DJXmrkAgd/tjfmN+FpFpNmBlhj5ISDOC5DXtdden63UNy5fOHPKIsVOpU8iI/7H370ZrXv+SpsqJSeOIgxznGeATVY+Y7peUo63ScxvoulhtT0Y300PGOA7NohTq7bHWOoNdKh+Rwe3/YNz71TD1Bq/ZErrE/wCvn756pw3tJVVfyKaol42OOuK6wOMXHGnD8L2Up9fAp0zJYlY/0PUPHGnK3sfK5VyfRhWxYY9LI1SVo2UnvZcY3urrU/Drz8bW+/8a7wGU59enldI/PhoX3/ThudvmT8kwZYfmHUCiY8FEqXpT5S8mHRAWf6jBbWXlfUKkBlUhCM7RhCuQ8xbxOnuezUavA7lz14yRuIXtuXMcviKOCUnjjVVIWLgtZP/415AGvecDeodnO4LpbMEUMpoID+ftQzA+/b4J5vxsB8TkLtY04e4OoXYYcKcCZPuRxbEZFUdn9Rk7+7fR7+A+eiPP0Mw6q9zwUAnZSpF/yzBkWEDTQwaD6qaJ04cZuO5c2xU+bJB6NimgX4yrumW+D5d8kjZjGnDcF6A1W7HY46IkSJyEpCN2Y+GddjmolHeNTVUZOOO1RSWtYJQD76EX91LwnF4AAP79wel5Pf9NzX/s0tcRe6I3uyY1zCl96xyLa2cwTczjLnQIiWulP7H7h7PmOihpHpAoyQlx4jS6TGcw69p4ln6RoaXgunLddupVc9rCxM4Cll7jfTKnWLiPXrrf+UE1ILT30Beme9PL8v3rW2Of1e+1qf23Ox7Htf6A/ZMz370X+4EP0uoD84Ebx2g20M6ml3q4BcX0S4aXmc2+2mlQZkMf1zBF7tJECVda7jz4SueaeLGuqy8hAWzJU9mEse4q2XJg7OLYVaP+kZbpKa12L7EKV7w8/iPCaVkR35Ejfa1nFof+E8Dec7eSE9IQuEEVDNFbJnVos/TWNL4+cHZPJTTFBIY/vydSHG+ONmTigxkmVoE7nBKoctwOdV64a+CmmruVi77WX467c2P9xnbSyBsH8wDfTlwtpx1e22Bzmpbi8XzrgGAt08oDoKdTiBf4EWNyGL6Rk32Xcfyz7n9QEYXqrgIbWkaLsrRyJbFtgSooTv/UIkxj80JTnooTcCSBQyqjEXAigmbdwQz4FvkB0wSvaVCBFXpkwUekgBcuARgU8hu97/TSJhe8TJmb+FuqEunIBYg9N+IYlVuXNIbs3bb3TSE/r44Qt3y8zxXlQWnGc76nzC+el9TSXYfPghbqIAq1+y0W9thzvM/04glzjPHzD6aLhtwTpEujllrLyxcq6I+GIdwZYXvrISHxLuHOsmyZxax61xhzBse9+qs1XJY1OsklabP/Za1lKZAPuprFFyPUqYZeSqtcYo47c15eaGXsJcLDVY6ivnELlQSq2c48CGo+QHjOnyY3cr41a/Bo49IdSqLpW9DgeyVFw55XVWYUH59BDoFodQZj8ey1HdiESPurIdxWAMjr4FFQHutUG9eDsb/EoDQcp8/jW1euQgTU5urvvoDbk3DfKudkW1W7fZGzBStzJ/6U54IwfEcN0jcrLOfpiIrFZ2MImo8uE5UldHS/pMfJgj8SbY1mdDJLlb0qDDTzPI66XiILuJhjWXQyC5Gs3hGARADx2ioRciXf+kh4Sif7d5ZJ3AzNbNhQ1BTq3qfRXCmSc88MWCz46MqwyHfOOdrmHRb4Bba97dT69ECdzl1ICIak6IY4LL1QvBTCu1nQZI4fYdt2bPtSMc1O2RWdpVK3Bb1Mz+/Z9AytnMC5rteU4cSXECJqAefIJ23hYP4/mj3kOFT4HpO1DYvuuXQpkR0cQS4DDAZRpVG15LAMorMWHvQvbSvBJaeIMTGPvv/+Ys/9R8rkp75UqFEhJsodxaQm9jWXK2ZQkwK/CDS5YEp8wOH+Aew0CNMyuGP9WC2jUx2PNiQ3YiF72LRzaPk5WP6jFapuArqfKPklJDstJU4RAKWJ2xiATrFxyanB8bupgXsKlummL8WKn/El8UXXq6QYrtMqvv+uK05Hq9EfDoSLF1jCCrEY6g0nlIb8FOaoKggCgghFZCUfQOuxQDNDI41c2i6lYEz1jFTUtms+RIyUWyKDnMTBbPDsVCrMuXxUeG5wJ5tSNJQ5DaVFt66dXerCe3f+NrMC+Wn6sxSZxiY/nz/sbDNqwj/y4dzKfCJxTP52v7Dp2Lsa56zuGMCUTInuX7BULnzJl5MPA3q9vVdYZTYBpXrZMNoDrSFrcianf7v0hHc3tGOBqLhgWQi+JzfMB/C8jvBIkWyustLxYFqGzFa4tcupIL9fqCbGPONX7GY+B/ZJkLEWqs7J8xzmHMp9LaANigl2HDxczwQYUDfvj8O2zNg21LvoZx2ApsEI2PMOm5svL6vfCwD7ksZLtp0gSdREDlKUQeM9X3+8qLTHEbpB1v0XYggcsAx1T6pdeqKclOwNHZVm4ZCFYK63UUfiKNml0lZK/1wgykYhSZYS43G6HIsC+iwrVJBuInXSPlwZ0i703ul76wmpQdDR+L2P7xmHyswAlFYAIy8XIao+ucBdUNHh9L8ammtwajZYDKm0ODxvPRp595BKWoaUjKg8m2YlkA+Wi//KPsNCRBzfbMPjCLHzwmGPi2sMtyY1kbVhQPGmzNyf0lImvvWsghcjYamaPNesi4+Z0Q+ZCmsBR/zq0LV+gsl4Sn2FGuZezwDOhtDYw1lcU2ljdgvyqM2TLFCNlX+JRAQgqisjPnRA6X4gPJva6+4qMjilIE4aIjEjc2o3h3sgp6kWYLpe/NCyhoUnC1cPAO7ZkLkdmLYs6S/EuAyj7Y2C5vrLAmggYEHuoImP+eMfEAdN7OfZfm+CsJEDnKr4r3IM+hfDEXrw/YkFaeNwkcndjW7N7b0d7azesg1GfxJpopz401QZxFV8DLOjtY3Vf0kAOz2UGxl0N3DDPhyBuEglkcoQvwmjuUBtFIOH4xEzQO19CWIkIH2kbWotpxFhluDduE89PEqLw3cDzMNcPcM+2KKIy+ZTlzlJsdMzgjawhB5VIBdk5v6VnobNq/om0xu/BATbIAMBoxY7V+OcNsKlJTcCQxJgjsjVH+zZukBbTeTQ8nLvUys+bs6RHNByO2Jv7C5V8bQwvDEaE+lLpar63GnwStH3CEdfnaQqTq+o33A1qlFZzgA1fKS+qcimDETsEWL6pDZf+DpIC9krAgyohcGqeH7PRsnRU6YyFsXIE8mXncm6WJysPMwp5nk06+mpbyW7y8uTOLu5yRqwxsyPNMYe6ITtKmTz8EoH2GYt8H/fdIdrlwK37rPSjP1YZY9EykqBbLqUaY8czrmUurJ+jzYRfmjfsep3vtcVfJGmIc3hNROWIIrJs5NMnzt2g+gNSRSD8QR/ntZUthUuFAQvFCQVeMJXVDRBclmAkvoCBhGI0Cu0rn7EHv/TOQ7AGm8dKDM+fUDWfe5KSubza6fwyIGh3hrNinxuUexmZiBthgjt7WzYQ1Sj+pbjo+TwHc527nvdVUde+/sa0Kk6F/gXmEQJJwWLRJhkVbJuC5eaVrzvdNF2tOaMtrxRz3SkMLE/690gobUL3rveUwQ36mua42aetsjyolg4S+QfWLjrRjGanCEGq5Y+SUVeoKIanIYdMEgI6faaxk216yEFUyutxRnTxhfxoMVt4fIgJf/FyoU2dkZZ8uaJ2WnTN5Vl3pXFeEvM4nonjN//zR7o9QfR6v+9ykhZiYQnEdHK2H9RntxJysbYY6WIOKzzz7clcy2YS/HHyHoja0DhpY6qeoPFAKscQecMLfNMwSHL2LSKvLzJ6KCTPHpo1Rg5VGonv0VdR6aDUQsw8abVScOmN3iN0NmD/ytSztSULNPdk/+yF4K6SHz5u0Obtl+jdV/08qik9imXG9EHswIiZNKmV+XIhk5VoAV2wds+XVuZFoEXHsqKOJvBjeRMs0kfwqg9+RIphyZNiDKnl/Loa1CCX2Hl8IyfhcL9BjeBfqG/tPQcAuVblfO0GNljwZkpoBYQC4WeJyv1nJKpia5bvI36pRFBeJjaBjiVl8hOSBK8NdWtTQWGbuRmXReS0WfgPz6yTC3gXbTmUZdps2rB90sl9+a39saIWYgJl45R1WNN5ssvS0l1xo8H6n59nSYuXABQ4xGNvbjIA7lgV/D3KG2aevbq1enXSe2ZIAiC/XZjli2GoZMbCGPeCgtMmGZOyl7gTNpedck5YfsHteIDWhctIDDgJl9LyxQplJR2Aqnf24WM35vEeg8yJCjKL0BL/lADiXkvn6ZKu1P039v1cP88DdrkT/YbvFIIrdn5Kb5SBy7HSJfQPkrE00uZ/YkidnVU6f1wLI+QCHAoHABOCwhOF9bXarSZD5eegKhUF8n8ao1CxOemkIjRpGKMRxNCjpyXy5qky2JxY0C9/2mZjeGq9naDQmTb9vr0w/0MSQKQLQMhENOjbFmuqqP//f3a+yMGRB9vcoAWwHNrudDQe8gUOd6JlgupuDJkrL+YmMoDPwVk5UsZ6AoIhjiWfeH1wapGuoBUzpjhJh99ptKhQ/G3a0y1E2tXJ3A2US8pEW2Gw894bDDY+zp2768y541VPZUh3b7ivc43+E01XAyWj589TRgsB8CN7tPRLksSnjImAiSGrAcMQQ/YrJ7DKu2YImyurRIxbGNuZqubLvx483zwDGNU9Plq/GEgKqabc6i44v7TsmJS+htIMGtcD17MmUnkjllDtBYOP+FEYNEo6AeZuojEy0iKGSASE1bk/q1TEnRL69rF55RbagjN1fO+eF2nHRMvBJRK0EeHbGEMzRa2LmWIOLplO+DGeBgufVnQXitaF8qw7mT4f0sPwF1ANqIDb56TjKVcBu6d51F21Qg6ttXFI2VwAoRfTDqGRPQ0l/6rxQPxmeWSSqD4t9hVAwgI/+b7TpcPWA3G6Psp2hXqRNWChY3PyI5stBs4KufUgzYvsX9a/IW2gphTJ/FfC01Sq6IcTJkOsVwyx0J7/EZ93kmkdOzFdoYl1iS9Rp4CGbxz/0knRuQj3XA1XwuF8YjWNunBIdMNAgk/+I5UYmjo7froJLF/SJ/7TZ8vZCypMW0EEst3EjPESpOOht4ZqIHVU7yxtZ4NPazgLfUWRXjLMoeO/z58pqNpT/Aot/UMUWwVtvXT2PbbIFUxAFNq+6NqHMmY/ELEjL0B/hCYnOE97sxOerA/nIYuQ+IdiJlCSnygG35ruA+AgS2coKw40OYIs8ZOUsB91hQayhFSD1WsoF2BCM0rONt+/0he3KROjGuRYd37rSlPInJh+IyOIbo8+KO1xe3Hp0H9Z6z7L4SdnnHJxNAkVKtPbRhQ1LRR2PUtmZV9kt1yZem7VDZ2o7mgRioYRMh75TgGSAknjoZ522tFKGcCMBeclpcinUSBXgOILry1CQG/BODOhlYJrRiTmX0mp8uz2qYGxS5dSiSPu4txry4Dfct7jQ6JBIue+tPVr2Ta3JCfBEpt/zacNpFzJIi4b7aznZ+qD6NZNQwjiEIcbv79TchGpmJT9QVD0kOaocr/WYPI5Uy6/uMQWcsLHBDbgDZOP+HOAB7rj9Tp5qaPA1iUrK7wVgNAr6oQ9VIxKLrkPlfDFm9hcnVWPh7fhpubZieR/SowX41TtA9YZcIrfSpT+KUUYGG8rosDyWqDcFKT+EAe4x+AEHHIGxC07PddMclUopEVnAEecz1yd0WhNdi4HWldvfU4PbSqUrdXvHiAIPXfwkQgaqmIYmVCvqlT7aJBgRMI8le1/B2l6uCus+8ZoyWmrPMt+dVv69zES/2Suq/WVxfxmhJWYHag2/WndiixNdq51+wNgULUiXA71675meyaIzsJbTBtqrVKt9oOgbgBKqmzON3eWljY7bnP7MlFTc7jU8eq7y+zyxfyOfWkINKPVQq2DwAlvxGrO5k2oVluENggtIDSdk4a+IS/aNBMBphQG/7R/2z7SjUZtJSfpro+IL0jExnhXVgAJuE10zlNc12ogTFHRkMMY9w6tARi3/xKh3xmlYSXtCZDvnWl/03Zkg2anVhpEH/wHgDSycSbFYmzoI+L5MsR5SNrjq7WbEiUiYHqGYAL6TSUAEiUWiHKibXPvyWmUoohkc5TsEG5U0I6fPzKnVwdIKa7X+EKdzf6jxdsPlDOfWpmrqIQI76uOHjWzfVG/7ulhPvXKEC8zoRadpuaxCETvp2LYXy3aMJKb7s1lZPEGqw4WwaY9S63z1b2thUlz4WNYZCrfMw5fvaU28F/fcTTuR3/qA13L7jopVFzrpYJRjOO/JOT3DlUqZF53IWMNiGOgszULVIdHANBJ83+cqSwIAsav8ypZ/oMMY1F2N2nLEsls6eaOft8guXReiyPWmVSH6V9QG55voiwAt7NNOsNt9SOO6zMnPnCjQLUuVy7pShcVK2uxV/RduBkZo+c0X0BDeOvgmxq093aGCnL+UAKlAQ+0XKTKLkZKPdaPBKr1s2cqnt+bstRn/rinRy85OZk95aqo/NcMmJb7FLg/6I8PeBf2NEWxten7sSD42hzDwir4s7r3pFMi+tKFukHN4pLaKpUaN7LoV/6ZkhBQiR5f7kdVLWUtPg83/+m9n6yKyfdGcJjE/nIZP8GasOQoIcX1ZGdMQnjh9QHCvSTjSPphwkKJqNy5xkXdN08OP8QMZVgx1m8KqHLJc3rk9Lg//t15VDkVLS8WQVO9b4U1GKDpxMYrNQbdZ0TyrsC09+rOmoiF6naEtmdwsbThMVp4bqJ4Xbwc8FkuurhPTlp0tcIWKrMDetREeNjX4mRhT62aZKo5uIvVHyy5R3X0bhvnsbsjbmIWl6Srtq+qTu+8X4JxPdnNNVPgW6ewGNnhNfpXjflwJWzK6Dkk2fsKLWYoR8QrM8wdbP/iKv+64jrzDHq2MI618SSKYPBLR/N9uhjb7umRwB0JkvmDOR6llLqcrgOQ+nQq/8GUe/gM/SZEJ+Tt+hItPN8BfPBy03bSbGVTLmbnyQ+n/KoWKjrNf37nDR9GBvO9boM+YTU8eNu78FxT/kMcUvsWBVJcR9WWdSB+IiznAJfKJ5F4Qp/X1dzj0fyTrt4sk4EI1SN5BAcFt606/DaEU48zn8qT9QGtfsdbObtgWbcQRD4mk8LGcwStlx4N2KICpHjGE/FHrXc8T5f6ceWZWKa7GxPgh0/SI75Swv74ckVlFsrHYhl5QYo8kw8KhUzW/B7PQelq6iEG9uE5Wdftda6h0hemkLPHMnm6gDA4FFWzXIm2v3s9hKfrOtscOLtfkzIv3qxVVVycLm9M+kXRlaOmYCYW+FblppmYlzb3hFed8QDYrBnqxNRoZVj4zUxuU678e/E2qUUY9aFhpddOLatc+OjF0hPggY21W+EHF5IqNi3cBz27a3IPtng936WpERH8H7t1DdKV289WnEDnpQIk1Mk6c/9k+sAANzkDnSTGzGllze/Ml2o1Hz5LyTDMpZ/z/1pCSIJvStuTCPJGiRtngxKWWLUU0U+F7U0/c8O6CHWgYisCuGjY6R7MHiPt2GYEIHcz0U9k/Gn0G7i0+HrUikrcci4nQA3WExunWgYN6MJom4NAkKhIxU9+MQ+dejjMvn3SjLPYOuLjhpH5r0qOhulOH9DtDLIEBTSybEtCF2cR9IjBiwT/4UxVQ5QUyrukUR43ls68VXmtrGscNPFK7dg6W4XMw8eiMNdFZzYjpf76DdwQEHibwdKgfv0Wuj9UgyXf9FSrqM0eiiBzWv4n546A6lOJhPw3p9OrAMgyDYWTCmYprHEktmyJ45Ph4+wd/fbkAtf3MvIXWFB1C3uw7iyRNL0fVhUa8pEAAFj5Xx37skzuxq761IHU+jOwcL481jrjxy3HMim3428ZLrgu8pNC6xhoSrOXptZQSuzVsUnS1NHwN2nhMoKb2NrBNU+Ui674aYbFPomNuW9r2Nqwr+NrUtYHkowwakIQ4dt+6j8Mj6oMcqdk0Cyj19Xyc6mBc0WMcOKq/f46K0baILJqHpopOmR6SCuRX6QCIeD2dIY7EFqBWP6Iz8zftS61flNdASPYxpY6BWDJBX4hiU5Wka4WEecU5liRw1ngJCOv7JN1BloxyIGFeqPlnvphmWWi0o8fqnimUBDasooWiX8RDVq3m5bKZK17z+dL7yc+cKN6pvPzQC5TOIzR016LoBo8K6jo8xTfYLban1DUkSuZmLNymSg4HyGfZp9gEjBBRWSJpoNW844Dw1d5MIo3fXI9B6e7qYC1ZPktlQvT3JTCNENo+Hxe2oXK98aTn0Njw7477yxJTJoQD03kx1gX63T8omtAfLQbbmOMy8NSKGWBIwqFZokvS+MhSwGmIaRKuaOMk32HxUnIOcQNvOICuiO6a8RLW4emM70iGd42f/SPABuyra7llGXitcprVbN1jE9zkZpB9DH3QhRxQAX7zgtAk9fPCjYsaJT9PXE8DKp5/DBDdE1bRI+yMXVP4zfNI5VEH8nGfJvIU9GQ3CJ1UHcxW9im2ZGrajGProgaXR46D5Q55pis7xSzXr35ZGZpEAHDXYG688OX6C8jgyzFIqq/o6SW5Ox4foezD7C3eby7T/cMbfSnI4VU64pLlsDhIpD5ukpCy8PlaAXzHdFMDtpDjlDYQ80dPbsVXuY4udDnW5hprC2g9pNUVt9ufNjVjq/emUbgBokieisMbpZNXUxnWATDbqTTLfURZOQ5qME1OTIDsqhfkfI2k5jR3gddwgpFR8/PAUShyPjEYoREh7A7WWF3bJw6k1R1hdrb0jGfQX00QcgtkEGJSMD6xXJ0zpFPtPLKjOXpdp/mnz8QC+E8Yf7IvhRlDgJpLWoeQ8ibusefVzbQ+17K35Qlg4e/1LkYNwklRckyioZJHIPaoOhSj/2s2ZV53ofXW773Clwea7jxzpM//Ofo0P5uVTfONdW3rum9KHjMxC9Xs/jo2nH6w+X95Y/dvjIaT16zbX7Fw4WD4IdPdFOwVsUx3f8iXFvyHB96zgYB/hCbQnxdFEnNyrian98gWlhEe6oU+Z4VLYO3vLorEr/h1gmzsXT5wgxN/K7O0vTnVnS+sziShNxqzVuYKmPGbfTXOHwdL8Yv9/k+fjIuCISFEDLMMMldzeWx2JHnpWHXcFQMfHvyhgM4yFYujUCinA3BabBDsHgQ9VI2u0E35mhoau9TOm4zGmTtNxHmDR6JggHloWVSW8W+Xtdm5qqSb6JW+xHpSKIikNesHIMhmhIM/3kzkZv3VEtJMQDLZC27idAsZymF2bOsCWiIgKxoFmRWzBnY2mvGI+i189zGKPN+hqU2vv+RVpR3UAIoONO9gtBRE2p6U4hjIfTrQoaoVH35xhOFJ6w6E9kFJfEnoGiNuwNrx7Nkyi5lgTFDWycbj4NpCucoNdrkOj0l8E/R36s9IrNqvdIRFHIQkP2bOtWtRokxYeliQ7V8r/xGiAovDEDVo/axkUg6Z7py8lz0a8KSfvig2ZPhDN/w7qcffcyD+H84ssRFxsnX++SuMneIJGkiicr1pU26YXcMVaPrSLcWNgRtkGBrd2R8tsDAwxL/f2gUF4NlhP0pnab4/1MXKxYM5t6dTtTrFO+TP3bEIBYnVbgToucPZQBJbIN1B9lvabgQAaqedVUQIUvhH1yv1Iq5XubVQgVDA6i6mR2YtatdXByBhlB/AMfHOAEQKylb1xR97DkqDKGEn6eip20MsaHDx2GDe9Ra1mo7kZknudzJ5ujIAVY2h4E0mifonrKwF7b+Ud4YSgsxij2qye6vvWUep89j+UR/soL+KDqXpSLGFIDGn2JJTmaPS63wJEVT1X9m/fcbtTeBSt0wuD25xe7G7EvNzw4b+A37PgMO5rHMKC3/AMqJ0aP7ziQsva79xFI1MKIkPde5v6G3fjZjTSO2/hvBNl4wKUAV1chXbP8+n/7LlMhJidXf81kD24SG8dW7aoF0eqqgEbLXzVMEVWA0lH859R1dUjlxGakxeZA0tzLoZhCpBwBo+T+fAWAATRg7ju5EImhOcSgz1jgND9WE75IwNikDEeJN98l6Qzj0fzkXOjoESLa7hR/ePaUibFf+vfNXSfwP4YLumvtuWl1jHMxIOQJezH21x9mKy+ESPwM0NXZxClqEXvGeno2+Cvb90O6v5bu8eKVBwWZMLRdYItUsK3DplvwIcoMznYNjEZGRcIcw3w4GyDD4CgiYMMh+TJ7YaLt5DBVRLMKButopB1L2MHcB8rrQ9YuV9IUG0s1YdlDHw/UIePhTtgrIPvSiptTH60wkMcGP7uMNnTxSNADYTTANMbmbyZ63kNx2U6h7YOVAwmIpQTPf4pHtQQPmtI5vGuGu1ThI/GVXF2k5848afPdixDnmceWMIg4WJaGBjzNt7toeEEwR+HDUAB5ThYu555VKgXiCoff1yNrnRY6LVNkdyvDkW+egzWaeH3nYCPxpn2Sz33sifmMz3pIpfIfql6qQByoPA3aqcHNQiO/qKuKS4oUJ6upd2807RaWQYtI6x/iitnkB22tZCF2qRNQnLCrFkfpBT0hoJ2snG6J2TbrycGOBAjz51/YRI93Lu6lgk7sYncK/h9KsD1Vx8p9Wg8wMxM2RQAClPrOfYWB4JAPXhjCURhCWRyrQGWhReBf2SfIZdZSYpHfpqO5i85EyMmJTjS2G4LtRVNdgFUwmuUejvu4X8X5KJ3XJGr36wkhukuTnZ2FkYnCOhr6QIn6l54I3RYw2j3zuI63PYHFAcaEe5rgskFIlKxmqYNcSLHqmc2WcXA92rrTptWXOgANoZFsZ4p9SM5OLKUhKZ5VF39idJzmfBVxc/QpmlGE1P3PTJRBPpHwOHkwBs8fCZVR+2/0v1LVQ71rlCycRJ0gr1Pj0ptqSlDhyqgwF09zsPVbH3F+DxCFUiJvTPkCruE3dtVPEdDsjE5mcl7GMoVk1XXoQCTeiYFRZSMkfPP8HV23aG4yaVtRRZoBoVy1W6SA6o8eqmwT/Kwfeppor7hohB4KsF87u0Sy3WyDUyL24aeTANstfSyWGPrOPshC7734G26cPJhYuLL70KloSkaQ2VX9xT1xpey32RHcS/1cxv8BaEpT2wGQVvRj2BsaD0aXJImT375F6cwBUham51coNU44SLxwwpP7jql7aTRPAkc1CNkBpmp3vRbzo9s+babHYJXwBApVFa0RhcUYeiIPboyko57BwjNlrAyOTRPiIBqpgUZ+1uK5fMdY1S58WQoBKMEU2LjP1xhwFeZdLo+NE3jEL3DFSAtBw+Ey4f2fs9fMmOkvkTWWaxzzWQWrMy15bYZO7pbPqswuBttumEspylknWFfmVzFy93XvtNkEqBlFkiFJINHxgagX3GB2U/hD8g4cnQJaguxtH4HxwoO/hbX9MFqxPszprHgrETQ5E1w5bHUhzuhJl4YhUPcDtWmj3P8gxS5qOglRKT3yCxCLwdaBGWi9Mx0/8o6VUfF9NrW2A5UrJ/xDPXaZmCJcf6lsOsXD2fHOznvXjKb6Qcl5+JjXg7ybqK+zxds/yeLSdp1cyTTEWH9hlCgUcFRX+5zZg1jwWp5A2gdUDPsuqGz/4Dm3X/EzIEwvbFwR/aNvGinZgptR8D04448Gd8SpoRQrlcQtq6qbzLhX/HnRiHYY6zSQjJg9MaV8x5LwqGXIoXMTBNHSj/i88kOqUl/2SIVkXFIDlNpeVEV4I5MJMP6uHtPSV+L3vwfn2ygWVtGKDDO0Ttz9WF3ikN5S5DNlGEpzsusQQ74F7hzGHPzV4gckNs7nNn4HaiPYsEAfwBol/7QTecdf/Y2WN9nosnFX22klEWD965PpHF//81h1+tJz94LRU4iQ7VZxYjhLEmcl8WP3sly2DaFvO6z8P4c07LJAYubYoWUh6V6GToqQN8Cjjlq4EvoJcQ41pXPwlm2JxH/Tpa9Z1m7bg5q5xtMXbh+nTxS3K1+WiGWS8iWRQJuh63uuD81xk+P4PKAup4hCQCa+MHOPYGZhZxunPjpDEJiwYUboS5ANhG1CeFRA2EJwJQ0KcI3Ez4DLtrES07D7JRSQH+AAj1SAZ4hwlqUeCGajB/l+eOBsWBEcee9lqxg0I3UmBVGL5lGPlpclfOYFFXr4r7XNatJOgaML3Te9OmLu6plRWDalh9WLJOqbK28cuhosTyvDzartsf8XMI+pCcdPaQYdbalubir+1J95YbZXY+O8mXjY9otGIOIB9dIjr01RCKq9qkZRphVGSZv9VyAMFiRFrFKsdjnGRPshviqBt9eLPSBWpHFjZ18zaKFTTW6sETm6cWDCzlHJxUw3+TqMzuBOHVFtKzXNbKrjFeOb2a5PMPvYoM0Ek7VnAYW/qeJaoARrCARWI8gLt8qQJcWBQN8jjmvPaSoKZS12746s0QpjLGHrw27TdMcpPOIUnsVeJCJ20HbJm6Jb1KWxCql5xSUvG6Y8vBFXBytdNo5LTXmErqEjHeGlExE/CFIm8Hb+heJ1l4ANDno60qeZQYGFHTEx29cYKmXy8Ff4MYCX6LVp6qGJYj6ksBggZ/BXwukFKDEh1er7JWwN2PWVvNrzYFTcu5vA8ZhHE3gZo/mAq0nidrgFNFo1yApuZAnArMgdabkRUsl0HpHFIkHudARZYXV3rN2mZOIkLbXQiCUcYvTfYYf4nHBF7i77k5XZmyjOjfxeqHZ0zKMhTG5uO3S8mWFOghG4b8fMv2AZCwKM/ek/At7iPrTpTYBxH8xl6YrkYndVzupS40Kuw06xEGnMc5Fr7zs4hHtdmX8J8iqsz5XcYqts0SmOQ9lJYiFYg4d1lAXSNxxBk8ljAWQkcET5wblTHsUbA9VpUQhGoqqwEh6pEXDgknJyVrh0a069Dxvi99cDaomPKrdQjOwVEyj1AO6FUoI7icxi0lxvJFmznPDT5Iw/kcCN89f1bY/Aco+WRY5KhUXj/SeFpR28/yXRLXdWhECVYTm4kn6cUgtrbBpJJrqUa9C6s4f2vf6+Xm8rtR0OkSCRwuVWkPZeCuDzrINzK2UUFRsmcAri73ErpH/6Y2lncKIYWIlqF0m8cVG4Bcx2HEkuoJufY3ahWebBGR1pik137Ob362IYLYxstkZ8Yflmxg5aDl4rjZsjfL1SZJ/LvC6uyoTaOmBdDtM6XrBsgqFeLsI05P6diFDqHdrx3E3ZIXriRhaWCIDmP9ybeJCPLVZP3UgBuMgfObAr/DFNsOB8sANxsGXMR61ELU/TeWjbR8h01WUBWPJGjh0Z4LYWJ8pFCnirqcEt0ArFJzFOC5w+XGkBHuuxBUV6lrKS+DxhpjN8yHai9xozJxIjEv8GOBTCZ7JRSQVqoWpPwu/jYZIyPmOUSIxOPkbvpO1xSMmJMPf9vuWrbSHjHR11w3XrF+RtmV/QuS40+67sRK/74mdNJ8i/ZPJws3fVb+9Gjqvu/d8/jE3C81s1TB6GjfbaqWVffwjtn/5YsqdzQ1SnV8t5CFuwqkgDzCREuF2dmRNP7OiCiZdLAaCfYscISxy0JsFnMMpcCPl0HcxqWLUp0gZS2Mj+CGqg5P+chlr3rVpKLKDDU6l9Ztc7hmaWezAw3l69LMazPBmhrewSnSruUlVHdeSD/4MROVTACOcsLPGPSPchrI01FddLskBEvTtSlrXO0x6S2diZmxeID4w15qsp9T8g0p+LobjvegFzRBApsXZ9qrEnU44rIhnG0wiLQY+7Ncx7t5kV+vei6P9Rp9PLYZKvvkP3NLyorSrh1XABQQG1FdcOmSGMi5dROwMIlpl9HCPYABbWfUVf0MhCWd0GZ7aVJ3DzjqAjM2FTWHslXrtGYlkwVkIUOKrcLg8t2m6tx7pELdKAx5R5mW1r1Rpa5nXcgMKmoWI6dL3MjVdlfuVz/uoway7yZFZF0Vy61LAVcgvow50EHtoyrfvgHg3kVTt7+rziKTxSK1pL81kIIezQ96Y+Aoaxe5nbNwIyZEz1YDniXDnXcyNLPUbp1WcPALlcyZo0qvZXw32CJnQNxMP80qftXFLWfFKc6JeFJGo6AjTxVL3w4zrDfjmssTMR54QENuX3d8Hv6o4acnyIOp450jId7Ikms3CoP9/C1nAWAAAy3ZGqLTIC7DRkCcf86gOEytjhYPVKALNmj7RgA+I55NOoBiYXjs2vfvSC9AnwpZD7KCWUjQSMqpFo72hL6BJPVGyl1QimZ06IivEB2ymJiatiugmQgSH06WcrswZ5zAiPZTCBCNnZBT7LdgMah/RQpxcy9W2ytrMhkX8kGb5bB6qug0+GpjNsBsyJgUu3bN2bLFnU7EDU9rhHbZV8aQHgpYo84pzqKv/Ca7hh17urjVWKwfkiV+Ndg64I+URwju/+qACeBpEwaPRn353T7UTgWArfEa3yMzmd0YjOYxJHnNSdeFE0QVxyERXDq5ndByGOCKSoaCBAE9X53Zpa21pYKpz3/BB46JZzdZBdrLmdWSK2fMN4bxHtyZcozqmOcvGg2Q1WCn2VdW6vm1N7ynCZ4csG6iKEJ7PKEUAUL43Gs0AkCSW6aIAgVHgg1AfAWhuDdiNLMDeAmUexX0LqrWfQIGd2jzeFEF8dFZuaUeOMbzSESRxoEMXawbGGsiapXL5Ad3CnLhxjjhEsQHW8ksPjq+1/gyh8s7h2L/riaPQJwTpBJ1tHtj914iJFpK85a3aFch2SEaMgtH8VNo+R+WfwqHVI23nLE4jYKIZYisob95yqgxmIyR5nQ3eFLGMU5Cau6bJkogNJUhliyxrMIFnaengBzhuO/9iTM3Im/2Uu9xrZ+Qsskki1hU9Iq1Si52gTYtDdeqe1KwkmbFIUMeCg5CLUniJELjReqPlWMjEv6WS3EojYJX5lleUSP8cgfFYB/9z3cTQHFg/6M5etvgLQEyxC7r4eDgJejo8E1M63vX2ASVvTbqLCVIlBHO7KTtHD6z++wLjs5wQjQn7P9bD+sXHkIv3mGJ9fCWKPXSVTyUm2sQKw/EoB36gbASfKZYy8tDeAe33is5sg2rKIjFFV/768pGsAxRg2vMZnNKlrqoVusv7icT53KeLyYU7UY9vmZwdTqug4bGim5vpnrCybjkqAHMQOoIO0OVvA1Bjx6chlSr4C2juFkJMbH1wiuwA6Fu8NqOi3u1uifYIKFH21Bul2Iu2c2bLsZNYBjulCgTi4APc2f7y3kIiNhZMOuBLJ1k/EqtX5tUeYjZLqC3eu58f+J4JfO3967O0zboIhopJZAnj8vkv608auskZbmB7xtdBU+TVJG7bnZI9bPYLBA+JlqD42l2CNDIlOiE3haqNH/+sxXnabIVgw5Eup4+Ysp+fUyqlLk8jMmz30/ejfJ7iRsu9P47MQAR3QnMJ0Q8e5/ecMyPE8/MQw0qcPqTh5zjqEPE0FAlbz2Uxi7wtP5W+mQ1/DAwMaSXd3Rt+ZurejUYMaflzYdfHcO3fYjReL1Cf2Z18TY3jfJ/watLvo6CRbW/pAp39rJwsXV7y0ERIdtqHgqhOeoYfOTjnqsmHjRRuaFE/VTk39WfuAIF8oFywu0c/Xj9VCPpvEeZuU6I2YpGapbYoHWO9uQcTp8LttykHH1MljvdSb+2zl9SbLJA76nHF72R9MlySrP8lCAWwHekvIZ5VtNQUF2hsuK/yhhseP9xl8UDgm64/wLx7JK6hGXqg2d5TBw67iYsGSm05saKcH3Az5akj9qsmBK1th6ouKxPLnYMrYBgob7cniFwzq2Y7oWo/mTubKfvceMzFm2gbhh5u/GLu8TSBtdvHARWm+sIKlG/H1zbp/7uE3XxdwU3AJORyzEDRxnPN5uGxaNr5eF5dpxMCki3vqspTQ5Mp2xHKHBvO7KdLZrXDRE45Q2FyVBFQDCzito81GLCwwiFpianZFnGFpcztWuIVMk6PdU5/3xTiDwwYuP63XVGNlw3GAbZYUbX1/4s96c3RVGeQoYoqXIm5yg5/ijAP+oVIQM6IJ5cyuObf/REjhDw8pV7wziZfbd1sUA+AGcE0kPzEWy7/6KftDeiu+vyXeUaf7D7ZSSquoN16fKGfW6FEzrHxdS3NtBi9oRlfLrH/GfuIBPOkW/DgNyiBhwHbGzg/gStwE7NqZBOzI9SyjM2roHJJiwFZmKL6quG+DmBZJAUTSxLTT9aCfEuNToRxOI1LJUBfbO2uSQ2Z77PVX08Uq5BvFRIs2SdaACKBGSJdY5NIv3iPueCDnk3J490q+62d1hq09N6syZQzUwbqrs72MxPkO2rYCSchDLqfxrvV/7I+jSztR3pyx2GnTJ1z/QNmV6Y1vMAT4zzidHsNM2hBNA6W1WfwW1HuoapZOKEHgIbn81haIyXPe9OhgdiruWmwzsHGsa8srUIV0InafNP5/zvJIgqWydV2QpGgIEs0/MJWEGepTwe3TRGSkAv4WWOKKOlzjrxyskIeTmZxens9XvB1/TcSdNfCaCQbtw8WAR3IwPVf3Ahk4K6CAV7zpjYQh1cCAftxHoGZN4Uy5O96nWoBTlqIw43mX3Sq0NNEA+usxySlFpqiG2NiFhnF5NA8To5Trl2cQ1h92egoEp1G462q8nhJdi7TKr1IQxygOLk2snOV6cznlugUSrR36d6n6eK3k/dktYi0E0eDMAuqxnXPgVQ2WP4xVjaSDxJN96yLUQrM6yPcDLUreJyUCc6ZOJPsWE3/56+x+o6RyM+JZrpuY8cpVMNc9Go4OW7lJw84RcGkcoI7Qg5k6TB6koqEwwgqZopX7GP3XCV9GYitVZrIoZRHfeE2l7mHcGTIrdOKVFVZ2TjiYAVIrLKvn+X3ZRhfflqQUDxxD9NKa7VApbFDCGhkLjH2FHbWzGvFw9QHS67J0gnM4t6sWVHcjF5OAGRJTlphwcOoSlry3VaAkXmotVCshyPSgmAGj2Kyd1EUQvcILif8vvnwvCqbkDyJld18IOLKT5RNQSexxXT5HiIiKmvEa6y+RSYg6e6r4rgTmdgmSgoKs2xq7Sgx+3+bfaPe0E8/L8KsO5O7x3nlE+4ddj4CFPPdcr+1g+2N15by+9P/bEGdjRvFvrkRczgSMZfGJ2FetB7XxZwwSJV/1GqOWKI7t+ZhcEBIafAxelFTocStP472LbI1ZIQNNc1/XoHKzWoFFRZJSN8/eQ6n3UDbehD21JlkPgWFOom0AQcCGJbulk/+oMvMrscqiOOBYotntiSoLiv7ntfaog/YoPK3Guw/nkxGgthuwOndQvInT3g+kSSGH0kJRhcz24z+jRPRGADCzlEihB5XFVQ8zU+fqE/tVd/Ec8p+qIHv8soyz+iQ43TA00urM7WGe10V2vDLerarvsj8/Ob2uyZS/uVwa+kzCVOGrcjgJ6vFF4MkQRRibdFCnkR9MUrH2IGcsPIF6JZnkd4ueDS/9CW8Kkdr9imusEvytvMCqHKSEB/2FqyshJAfJpucXeExmeug2+GxCPpr76/YE9zEXTiR/RfllcnZDV6whmdRZ4DnbWbTJ44pvgII0f7kbey90cj8MfbAmzzyyRX+psNEKZXySTYFNeO91yZgrRyqZvbuaW7Ue7fVdV2q36Y3NWUSRecshA+nFYJp0H4gZwcFhy3BDun7nfBiB8qskURjkDwjhzaLwWEHVFYZhKXZ2Gdogz46ObWmUGZVCiKfKnm7InJH9MX1/8alYdWB0gnVLqQqULZwZzTQmGjAiEG97OI2jvsxPXXkMup6UDqgIq3b50XIq5YUcHynjJ4ozHyUIGHI8CjwHPoL4+5Y/SwahdsrNj6tv652HlRXMNXwDS8L5cXJWWOeep8YaSf9yY/ozIOaL96Pjjy7TZkGfFkIXW/ZJaEHTbzqUosIt9JtOO6yifJD9vYaFTwPPdZQZXXcZr+H4lRn78mgtXMJNHU+qzbw6dHth+S7jt/JhchUkivYyBxutnMswrhSX1OvckObzsExAqJdKChJ2eSDq7OjWzKnhK7NkSYTPpqW80tNa1tqBJFUmEDUxfyTco5nWTYnzx/nSP/D6uQskdHmKn0e81gVCuMqbIImnwTMfpVehaYM64xQVhFH9A17gPoNKZ5N6F50ksAPQkuyf+8xy3LOQw7q3oKsN1Bv5cvLdENGXy/54adLJDBtue3E2ZtzwgexP66YI6gEiKFKZdhSLtnCaYQx2HF6G0GL6720iPQDHfWIGu92cfFOh87R1e9VsjGJgOMrqRwdDaD2Xk/CeYQtYod4RYKjLGUmUcxADXtRCJ10UOT4yiUhvYI8QUvApvDEqhvD+6BE8p2WppIYS3udnmrK3v3UYCNLZrivyRXjBxE7qa4bx8f7TRlfqEXJT2Pb1BIdKzB+qaO784uJg+0yMeD6hlK+tANpqiXnqAyAWihBqkiZDs9Osz8XukZ++/nuZ9xufns5UyG2yn6M13V6NlcLzDpSLE3DtFRnXpMYXIbz6ykJBhE0yAqVVSttLbAYKYhoLqWL4x1YiKHWLvO2VOnIfKAV2NJqX/gb6JvlekHvZnAIytJq1YPMbXiwBxcRbTXatj3tPsgfsPEZDdORoAhhT8OsCo18vKT+7ZqrX98JYnnUzZ2l3R0mWwp2WDcIE7c7p/MFyhtKQkM6KZv67pN3C0PZCdlNWVk0iS47fUyHPTaA0Vtb3ntnIU/0IsSG/8Gs3B+sHp4d3yW9vTNpiaxM3Fc8BIVVczsZoHFF66JM8IxbkrZu39egocxiRWpRHzNBYTuhfILtAbnsyVFhTYzQviiolUkJ98Je2je38P9rHumsm2//8YwgFIY9tgLJBAIH1bO4p7TcPKtPTBjCLK/3C/qcp++t+Is9O69OsIKkUSTBxPV5ZMkBVcbg1DgKVQj/fw5hrW+N1a1WwJJ0HpF0+vWqEWA1G1ReY7l3ky1W7RXuQ+WW6Fn90bN9bO2bYdE1mEimuzTiIozBqB5qN+iUwhhZh5AubbheaF1IxVDznlH3CcuY5mbPOLmLZ37ldd1IRD4AzZse8CFdyr4scFOYdHD5/FsEjDI04dTqUUW3m6xsT374dnYjuOPceTvOn6mlEBHkNY7HRzhkq/kBnRUv/5mXLUqqvqBg9GmPMo9kyMyJtGvEwjwcP0ZLZ8cvEE6XPIBcTiGPrpZU9HuenI05H5oZgYv5iU0KbE96KZuZ8dtjc5pBcfDQREJQ9WVAWN2N3r/1SgLOCiKzF+mivs4RaRpA/2vKRrGYqpXKQhltMsmv5ng++agupCNiPQ0R/AjFS24u2pi/Q6vRzaulsclUpdpIY8BhHGpmV4lUJqjov5ez8vZgVSBMbeEIkc8W5WQBCO89BjUvUG03fzgPxa8Y1Gu2DKZbb19sB4J522TPqeKoQ+noABJkmpCdxz5tRsw7By/lVNSRuW9fPdODR0AlIHKzw4+d9674e/N1KHgbngfH5W8qMvkt8nDQE5DqDVjah5wUBNO6bFsTy3n5WL05onPf+RvnuZRfl3Tj3TMviDqBSk+aV/x7mwfU4gkTm7gqUljkqPt0xTi0G/OnFpxF9jlKFaC9zAbfN9pEwZgxEZFJM7xrUGoaGYGF1Pr29QR3YNP+GHWqOk8rcsP2mNEk0Rbw2VIxXS5WffS/HLQLzUGekcTh8OHpVrqRy9as1cZyup5gOY3yHQylqRKQ5nAtJhXpTSFy2OhFaFP+uearf9SezTZbu+LKJMoLRfAfZ5Bz4rHUU5aEHdCmZ/YpEfX/oAKb+ZqDIAlpSp9tesegqdbDQ4OKuRw34nrNCJ0GsPPc8uNN9JDe2/DXFPz3qRrNLLbIAxqPiAjO6MJxGrBnLyUFHpnpXCxQNbJbIPwUjYWu+OPfEcYfoLOHkWNbwdHqBIqcbCc2JGuaU/4I4N9DLV+HrNjP7gC6SaIRquhtkVst3hOyq5q2UMk8RYGz3PTqFxpUysVitJv/tjmq/oaf9CZ4DeyAcY/Hk+MBtjppW6rLugBKW4J5orJtXK+mHWneb8eNNLLYkGHiiRYoxbHwGxLi7vH2ZASf4e84Iup3tAYdFzRb8080A4JJhLtJA1WDMIbV2CYwT2t52pNMlgpBvuVHPQIpOStBJq/YW/LCteyAfs918tutm3rW1MQ+EIh90hsR8h6ZI73GyV1QHzLHf5Dii2dUbmqw76cX2i1vLPxMi57xiu8b2rFnji1/Jre8vBKa84bhawKk6sUoTZ3+MmFdWYYOvTK3zg23JdpsTlrntqKAxklBzqLdUWkL7dcSwizn9F79hPTWjfk1f9ADjMRua7uNJUnLCakUB1kPKGYnXp98rGLG7PZj3/s6bUClBEoMnScpyMC1fcINUUq7hXEIPYuyEK0TKK9ftOGb2Yu+kzN/iVl4mI19DEqxnIXoowWE/SBjhjQjq3XSQwqiweZbcHDqdx/dhChErtSiKhNI9jGV7WxbVFB9vLpvZ0qBoN9SvE1a0c9KLhSzLMPLh6quAMSTcAa+gqrvF9tKrUAkYvXPhiUZamO3cPCJN26vFR6b7+MdjYqVdCmKm9LGwhaSPmg1sYmLERllG64wJaO/UCqururJB1ALhGjddUJuzLmLhZs7fMHIXOi/Gd4ZPS9zEHRT1DDgzz5De8RPaBEFKsdY6iC4AZwA4smDX0+DehDHQE6inYMuK6YnM7c7zNxv+3whiq2F3mcfwPJNNU4+MtXwYoZYMbEnSToVPMBvoi4LxPNd7VvzXALIaDY6WK1uKZzV45DlUD6v48oS8hbyKLoAtAG4PcLNjdzn2Yak5yP9iXz1OqgsIV7CLnsFV15w/24PfPUdcgXsUVlTlThMTdq9jD8VmGPeH3o8QynGweK8dwhR8G1yfgra9CmsqbqF+w27IRhwmUfwdpn7qhbeiRlnGzHY1Y2TRxQc28ZZIB9om2ERA8PRCC/vbmsfQ1NOmPJ+aIPX1WcOhlgHFzdHdvs3vZRNQ96VylOzqHD0PrwiEpHbtUFvMjx2QrOzxxK0opbJCs9q0nEg5gIzoDDD431m6MdXZTpQ7vD1G7a0Xvft3ijsq3rcXnOCV9juvdptkzTg/PBQl2buas13C/3a/TeUWBXd8Uov208izIbW0DJZb15CgeQIUE1DPyqBd89rzrqlHJP66Vyqz+eTfERHVbPN4dHGyHlxkDuBP21qIK9X91GJjcEu8AJvjiiB8pBxDVklzD6eWGWy00HjymTUT/mmfOzCTln2tLZYhllmutzS5L+stJ0M5Qi3I8xcKybjpN4xsBDQw8P1HYGpMUG1gUUU17qapuR1yKFkLMZUeHkUCwnPgdtnSF3Wqe53W8rsO2Ai/rgMGxYPwufDmsn9RA1bDwNYKUYczgwMcAAAABtBvhrHbpnxRYWPfP0pXyqW49NXBuT8gjrKt8q/2uUiEIM/UhlRQ1pXMMVcjTi1lFCv8c1sCLgOxlDDg9SdycEma2Mf8uX2g5OdQe1/ZNcHUcZ+YA5AIte/kw0dhNdt64APzaIi3Yy3bYT3a6c+xlwz7IXA4Taa0gT8I1VjDC2+8uCd0d5/lyQwvxLiwvQGXJdD4EWsbhPXm/zltlbqly/oUrFA0+ryLitZNjTVHXOES/uUiGk6b8Wzmjs8gIa9NndoxzGyAORnyz1lkdhYXlclmJMLBAxoG2TpsWd28i7l5PIO2qeIB4jxCgDj3TPXJQ/F/S014jG/8NXdbFXjt95kHtUMyVkW4Inwa3toeRoaw+y1VN9PMx/GtinWFh8/wHYwqq6teG44MsGBHt809BbmKJmdo6BOW+x+Nq9rGH2p02vNWL/e6oqcCwQF87zG7I7ZB2Y+w6cV+zw96+9zcoBhK1U8zoDPbef+YeSXGdZihDj9ALEa4R/V06KqxwAukIRfyYnzrmbPLMaEfP9zZ1QsMw7oOxgHrlLB689L9fR0CAF4ohJpvaa6V3J9AzmusBgv/AdGOtbnYnad4+sQ8D26kiUnD280jEhz0iyddnrEAdPFyQE478EgIhLz+SVLZ/Z5z1eYpJ/Iz8oJ8Dn/vR6tC97Ltn6yHGC7jrdd3e4MtkU0eZGiz+Y5U57NxuosnZF6dD/NuBBfWxTOf5xKe6ev9BGqJzkw0hSVcD9SSyG0Ik1+uLk1xqN9KOmxjRLo+ZrgF9KfRxiv/dinju+vJ5wVu/8QqDMW19/U4F3Se/MOoiulYVjm3LayW+YUkyqojha1R4+SJuKpUGMyeEF+BbiY1UB4Ato3ZLFHCCiueNFUWEL10aR+hVuQHTGcDOFEwtzMYPZ0wlGktcPXXuL9S5IK9/p18yV4razndzqeklHLv3nFrNjbEcdHbacP2HB/p0yoZfqUVbR4xlcfWCY1xs1h7imgmeLtUX9IGbjyHbJfJTV989/NHjT6g7va3+y1j+/iRncJpUo9m1xhkLwbTjGMhEVeuw/Sr/X6Hs+pBftKFPWT6jotT88gsBfS0H2/YOekKVm8wXCGEw5BwAH7PJ0kP2b1J+Ta8RWX27Frm3abnjUEEfwe89LIXY0oWz13HM6SFJdUv3kzLfQNTXT92AJBTVUVOZ3i8veCnL7gSpEbMZa5+tGozVztHPvhg63IO9Yvd6EbEQqIHTlN7EAYEbMMLQFlhU/Rh9OpOK7qCk1rdtlovs9sQl3OwjuuX4Nlxz/T4X7et7q0cPxcuW8QjhiCECaDNs5XLR6DH9LoFJWi5C/K1YwCCzvAI+jSztYmMknyxCR2i2pM3ykoxAVVu/g1lX8LlQWWguq9xaTfEoLd7fZcu3KS3GGZ88mByvpHdar6uLQstbERM+MQ5fF33MPMgu+PBU0M1kzaHt4xrhXpUg8XNqNcli5DV0HkNL9MpKdjwCe7OKm0QWWAWn3mMabNX2IBYJnY91eMD45bUGyhLMFsTxBRlKGKdYih8KInzf/NqLlgCxJXVIwa01fiWFycFp9bZ9irPNln8lcV9cOLNmen2T1DF7HPEbJIydk/F0XBWZ/eQV4WPpd/C3KB+FOb8Mlr7eTgzvrW0wW1L7RNgIRu4FZ8Kq49WHtbNivYrbq74jxyGAWFttTU/PeQXmo2/qyaJYF5dBwBPNCtHuc21NLmYMGOjxY8iK/VkI1hV0GBudpRlaIbM7nP1d6RH7i8FMJJsUaXYGb+cfNqRjIZ9KPUE7Z2kicSOwFdwCuTADxh3N1Npj+fSelVPwaXWzR1FOW90dBeRpxNpRj+Gb6rPyzL5g7eyvs5fomyEzTNngm2tj8zdcEf5Rp2xldKDKJjBDS5diHnGIdgCPegFrpJ3tVjO0AAAYEjUIINTndi3tNPisv+1g+HtWpJTfSZRjOXjMI+Nim9eH5jKyyd+a8cU7KnEH+79ygWqNi4M+3EWz2GQRHt5Y4MUqRCLYi3iSxCrtvIKUpC0yTD5FGzY/bLK5RBNvoGs33sYGvx44dzF+uvp7jtJ237mCXvuNm7UogV4qezXvZn7R76HYUAWBAOOYLMqoXxrY3bp/gELw221bt9ov3Fk+G+IcD/9x9qgZ9neEza14L6pBkLNWPsnAUKldH0muawZuGofmONsR6a3RONUXOF8b7XF0E8RRHJ4PSZfICH/iOfxFaiapjGiMQlIbTGXShwc4uJ3lMZWJGikqOY7o16VXQH/Ae7EYWmZUEvcCko0m6b4k9OymYc6HN+kSHyncYNZbyen8MfRpZOZjNx54MD67tMjS8MIbVr8dzYiXJUIK6aer/BTvZuvxVfMQAmMGc51IQ6730d8ItAGBINKf/hRvMJawDGKJUnAxukn3P/Wt886MDRwBhiNutiOy9DFRww7iHOXavRKykSSUb3vwz+oDe0JiIei5i07StaWY4LOVkD/SUylmbvtgjl+Zv5BeLb8KzrbcAWDGgRkhSPisLKkB6BeuVjEtC54MVgovce6BAGDFf5E61bcw8/eeeSBl2cC7eyWY+60ge97ZbHltuLeLt68UbpGm/zIY3HDXG/DAYRbQE5FxD72C2Iju2jdpcOx5GrHklyawyuBFA6BJxgcaHPNBO50s0FXYuhsLK85I7T/vyTjQX3MZtkpS62J7QnU267LhfMnVRW7k07C+Sc7W4QnFc1zuMcRV1zjuhvct99icfFO/s0BKwZUVOyhoVbKwtHu6iayQs/hdF1Jr20pCGGjgf6uZok2q8IevQN3ZLl7FVDFFIgAA2dphvYa9HkqBQaD+rtNiqBW7HveEQLAxXQOpSwKv3ZNluPkMHK7b87d8O0V3DffLqJTv78dqGfy5w/TnK06pH1x+AKRu2gK/o0UNbdV31/gftJwiW6GFDOoD2B3ruPDEMF/4bghgMDqaeqoBYO9O9hWakyyuj8ZoCEjG33HBYf9haHf/sTkIMx0vVEuh4jKuNWMJEQZTrst3UkwWR+d6AnfWNZTh89k0c9ZVM0iqXB+IzvlIhRlVTdb4ZF/H6kX/34MpceQOq6n5SaVLsTmbBYXtr7qvP9z6Iip4edmYQIHJdjtkM4MCurZcWAQjSkyeUxsVNCkf/JqfVxjTjoXXk0rRq3WuLtqUwSIiJUgJvc7nJvGmG3zzCaR0KTbn3wCXzyKkyuAKRlPZTQUsE7XfouMkl+r/hRM1+jiELun/ocIOX3ezBEUPB5x3UhC5b23dm6ccgJ9Ww86bseUG5hpE1Jm80yC8nxXquPMOBpz+Tolljvp1PdhHXTumGK1b5N+zqviYZ5xSA2AEUwVQ1hdTCOo4cjaWfbshVdP5rIBNQRrDyEiktpeoXW1pVBsG4deoYZKMH8wXSt6ItPaHJKqba60DUp7buSRvhFAOCijJ68wI8PIyMGWmFMb4HGHyPB8vYsMnJNekzsDaYCLNWrESSuapeym7ReYdpRgpwMZSwO1iCbZkbPeX6LS6V0ISV66e4BPvf7pqtryV7m/Yk7PhPcbIGNl3QfgVaWtZG6q6LhfyLVcCGpKcLbINxWmdlnJc2S2o8w039o9YqMuZt364/2fi6sbHdNhWGESPDp+whpki+pQWMUBpLpjsVPebNUR6ey0M6RbBmm7xcxiE/59PuC25HPLhzmjWMcG0YxvCQD38/ylJHLfBQOPYD/Z+JN0Pw/DL75+amm69/sHnICXimCLgABoiYH+4LIun4TD/eYJZ1G7YRYvthujuL5jsRFSX5c+pNMX/dTrXpvU/0EUwWNPnViNspd7ZThjrtoX0qmv/hakIbcgc/VYrn74Ngu4004an9IyKrraN8rfx5wuxaxrZdcVVh8oop4vcfpPT/X0I2u/uCQnse6+c+UzrtO2f6HGiyXn/M5nqZ9FxAZVEP6QhMk1tN8rurmqjGif1Ryw7M197y2JNoUJqXwqRhD4XAYPek8TMFnZhYP4Yo9vgGVbVSA66+YhHb6DCT9/CAz0BKHSkL1SE+jB5Ci77Gj6uEfTl7IM6xwsgIehFCIpWV+SObMs8uE3naXqBgFP2LCGtT5O/Ukjm5A/5xnn4NRPwEkS+btr8JkiCfaMlnIBG0tzFju0wVmVvTiCm7DSwRm7MipXB8iRzNt5wxpTdSDhfw51FbHtNIZeAvaoayYCtjo/oWZaO/pyebAUVFVVV8QrHBGC6cvfnOB5g7FRwdS+z3BZyxUkglP6U6Cfs6emUjm4HZy/i8oTZ8+/hIgXV7wSVoD23eEuaANnqYk3m630UJOY9kRJ1XlNGRRB7xd1h0dx++uY1C3EMSLgm+CbUPkPav6B5Z5fliY8JHNjeKnr7QeBdu2ThlEslp9tZd+uqaBHrj+EalwKqS4JiKGE8wzJZtKSgoqVS5s6GZN0g6r3M90p+GGncjQhUWRlUELGYfrfQ6fYQrhdWPKl/HI+o1gaeygcV2oX4VALuI6C3RCaFr4G61jiS2WN7FQI0c88uYn0xRFHjtKlQKwNCTBWy0vmXPdPD2For5p7zNAgwfVgjliT2Fs/cmSJWoc/E5o8pNFYP94qeEprLV7TsY44KBJlQJ7qIbDn4XykM2iZmZg3PAACR8DADY3Ystnhz7kpz9sxFGZAuJ9n9p6uSgue66JzOBgDkNGWZkYfdIn5YwHWCBMKMqA37DwO7y3wNcvw3cbL5/MsAAmzMXcW7LY7MZZlaojSP5Jr/DY6P2OebLPCoE67ARYHUGacM7Ike+QqcJm+6/d72VqpWoxrhjesG1XSE9fC6Zt6wfF+diYk7KDNqsT08JRseo9dp1grk0CGfV4+YNgn0xpxfkWSXa5VN2c2bu6rDQScYU9bwDVk4psb0iRx3pfpnPnqf4+LOAGJ0WM3jW9m8k8qWiru3h5zaTAVfyr9nJlc+JMNl8Loq3g+a3/x8kc8wGOjyTfmYiNit3DtW9sImbOkQ/Mjf4zINVRXDqtWk4gN1Y2to9F+v4PEADG5RfJXbGNHzPU4w1lhaeb+7YThxVv11JUoBia4D5wfAXeZ9vcojQ728JLlhYLglARD7Ga8QG3VgG7Nzm4m8pI0mIqEAZwEeU+U36gbXQ0ldAxKGUFKjWvj+QIDQrSn+Cp1QGur9X2wtSae9Q1X8pxNjYF/dIGKAbOfw7+GjzBL0OYWztR0c/4iLbik5Rgxd3lWbXX5ar9T3hjpd4UL/TeASH/PnRxr8pi5r4kazv/WUOPw52ibAuhwpwkXhUfHr5iz/1Hz073oIsrOomtPUhTDtbNO8jO/ky3wuEQQBTypsrOSFiLIxtJzOhUcHEuwayz1Y3WhFFfucxWoBOWLrer5Xf4H5OYmEJFzzrdCxpK+U7aarsLQ/j4wLN+lX+dBjIK+8oWYzhZN3Hw/FcFDoJNSKODt2zvZzkwVF8fKugmcEYB5HywU4QPIHxMIwlh83XDOIOgwCXJB2YxJMZo+ZOjX+rFnyOJflTc6iVjc9KdT3jbmXFmBPLeh00DFabEmk63mFGMHGSgAFnYjnNk76qpt2lOlTxZInXpEbCOhiC4Ap18gU3EZmcsITYCHrAECXlfgYNYgntadCN/DHlLEg2u52amkkQk2PYKNTJUNbcSyBej1GcMpWE6KuWOEEMne6RF0E1kbIMn5EQ7D029UkNgGIOU+kkph1RrG5DEDvff+e077/ZrS0Ow52WHUYL+VUo9w2d3MkuS3PyD+avgLZLbcBsSz3oGMDB9fXAvYCMPV/EGSMssqk0+J3j/pfXySctm4aueBJDP9xrYAxSU7FvOPIc0VHhZ4ZW1dd5O59wcA2QkFfxjijQDvjKwufexhJVA0cchx/q7K/J7iUVy99Oypm1Yt3I3DZaE08FGtGMPvY96q+hQWKoVzmRHpJdvx87rb7/CReMqDxlubgCtufeFvo3EY9bhot1ccDgE//if2aK8qbv/RuYZeBk0Bo1Y6Q1tgQqEpIKL0SaL3XBx3W51KymGcwU2b8f7PiY9HcHEcDCzTKUAQhj47hX3Bfbljk6Oaxu3XXcM0potYlrh/I98moM4sJudGWYqlG5QNWWID9UZj/93nlZLqHkPLy2skTueThJQk5a2PVx+XeC5z2ocC0Qd6nFA8wK98cyYQKduBayBTLmxhp4D2h2JBpAGwZW1xZ00MhNbe/JhyknoYqIYLvpb5UQFXOrdUZJ0F8obDcFU8kEbd4Be75TzBFmGFbHhgqnFAXoP+71jV+rV+JaBZWxz8tZHFE7d2W3mr/OEFj+29fcb6q4baYZx5oAHO7LAZJkiTPtULrvO44dS0+dTKDmaHZ/83cBmprVKEMsIpFG2Shbf3OGcnGaeNzdZW5VVb0Wa7EnPTL6n/aV598BNeVFglFC3CX2DKcukhfoXfR/jVPTqVVLt1tuCjlFmomTL+Nr1vUV/CdSeZjdU9BSoTLBdFcaAIDS/OAhaSB5K8aCrkSRKtCt66rmW1gx53yYDj4qZBMBctBH2f+AAMkygigEiU49dYMCyGYvSdJ4Sn3epOv6gP4+angNRSAJDuT+c4HIDsP6roqRX1D1mLGEJ8TSXdpI01xgbUbTb/mW6AM7PRBwhmnS0jmgfw7m5fqa5YwvIqXj9F/CvUizHPfVHytM0KD7Fat8mLwMm8VuhtQifFqonO3jgVHsMZEsfXK9oWeUg9GGduHUiwf1tN3zb+C6jjVjxD52HnXWjpykR2bfOdiOXF9gMi/YYp0JS1spG7w//u8Gspf3puBwFCxlM8jCJ3ezX4w2AkFO5BE0LUL5yP49eJ5TkUW72uukZr7dRbOv3Zzmf6fqTW28wcoFMkjO9EyaI3QohZR5vIa2/pgg5TnOGoIoqKOFnk4mInw2ORcW07AgHaOCqJWzCYaZI0hG1iw/SIPcGqIPafksQYRTPep/mJIMgQ/gPIxApkXyY01+tuSoi+mICRYNzyBemBsOKHLArAfJm7Hs2Xwh56+I9vy4s83gcQLMbbi97uZcNq+AvQSJl3aLPpkRBXvvlaTFgTGNJnARDlUjDMQgcGWNt/TUczKsoj2ad40IF1WzN+g4UAWxj2za8hAlENraNVdYMwEpRW5ExKjjt891Ef7QDVIip2pnvIq1kMDQPJ0twS0e0ml4oyGPbUOHXDwJSckerkBQ735pDF4yx0O+6kC4h7rWBwKHDj60leRsquh1io0nSKLIk9uhs8qZTwFvJLYKFHTKYr34ZhPGZmCsfKVrZprF8g1bdZeGfUZ26KhUq/qRtEfUXsdUviEryHkCxvcBnQJfb6kNmZdkslGMUMgEW/jAcSmCKukWoRBbCpGPaxWyB/qmh9OS1HdURs01Y/anKY/gio6G0a11xmtYjRcfeq1reBMhxa6+b2AjHJr+ymw8RNTD1AeMI8PtdAu3EpHHpdyaxkCm2fOu4Pq63IDA3GSXJeAaEI4Sw8tO7Pm5YF/OQs5QrbcGCdNVhJu5pwBaYAAAA=\",\"full\":\"/panda-original/home-cover-motion/desktop-active.webp\",\"openingFrames\":15,\"fullFrames\":33,\"fullDuration\":2200},\"phone\":{\"opening\":\"data:image/webp;base64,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\",\"full\":\"/panda-original/home-cover-motion/phone-active.webp\",\"openingFrames\":15,\"fullFrames\":23,\"fullDuration\":1533}};\n  const screens = '.panda-scanning-hero';\n  const card = '.jack-showcase-card:has(a[href*=\"/projects/pandaai\"])';\n  const tracked = new WeakSet();\n  const warm = new Map();\n\n  function prepare(url) {\n    let entry = warm.get(url);\n    if (entry) return entry;\n    const image = new Image();\n    image.fetchPriority = 'low';\n    image.src = url;\n    entry = image.decode().then(() => image);\n    warm.set(url, entry);\n    entry.catch(() => { if (warm.get(url) === entry) warm.delete(url); });\n    return entry;\n  }\n\n  function install(screen) {\n    if (tracked.has(screen) || !screen.closest('.panda-case-hero-visual, ' + card)) return;\n    const base = screen.querySelector('.panda-scanning-base');\n    if (!base) return;\n    tracked.add(screen);\n    const phone = !!screen.closest('.panda-mobile-preview,.panda-mobile-live,.jack-device-phone');\n    const source = media[phone ? 'phone' : 'desktop'];\n    const cover = document.createElement('span');\n    cover.setAttribute('aria-hidden', 'true');\n    cover.dataset.portfolioPandaCoverMotion = 'opening';\n    cover.style.cssText = 'position:absolute;inset:0;overflow:hidden;z-index:1;pointer-events:none';\n    const surface = cover.attachShadow({mode:'open'});\n    screen.append(cover);\n    let disposed = false;\n    let frameTimer;\n    let strip;\n    let animation;\n    function play(image, frames, duration, phase) {\n      if (disposed || !screen.isConnected) return;\n      image.alt = '';\n      image.style.cssText = `position:absolute;inset:0 auto auto 0;width:100%;height:${frames*100}%;max-height:none;max-width:none`;\n      const next = image.animate([{transform:'translateY(0)'},{transform:'translateY(-100%)'}],\n        {duration,iterations:Infinity,easing:`steps(${frames})`});\n      surface.append(image);\n      animation?.cancel();\n      strip?.remove();\n      strip = image;\n      animation = next;\n      cover.dataset.portfolioPandaCoverMotion = phase;\n    }\n    prepare(source.opening).then(image => play(image.cloneNode(),source.openingFrames,1000,'opening')).catch(() => {});\n    const stop = () => {\n      if (disposed) return;\n      disposed = true;\n      animation?.cancel();\n      cover.remove();\n      clearInterval(frameTimer);\n      nearby.unobserve(screen);\n    };\n    const nativeReady = () => Array.from(screen.querySelectorAll('canvas')).some(canvas =>\n      Number(canvas.dataset.renderedFrames || 0) > 1 &&\n      Number(getComputedStyle(canvas).opacity) > .97\n    );\n    const nearby = new IntersectionObserver(([state]) => {\n      if (!state.isIntersecting) return;\n      nearby.unobserve(screen);\n      prepare(source.full).then(image =>\n        play(image.cloneNode(),source.fullFrames,source.fullDuration,'full')).catch(() => {});\n    }, {rootMargin:'420px'});\n    nearby.observe(screen);\n    frameTimer = setInterval(() => {\n      if (!screen.isConnected || nativeReady()) stop();\n    }, 140);\n  }\n\n  function mount(node) {\n    if (!(node instanceof Element)) return;\n    if (node.matches(screens)) install(node);\n    for (const screen of node.querySelectorAll(screens)) install(screen);\n  }\n  new MutationObserver(changes => {\n    for (const change of changes) {\n      const screen = change.target instanceof Element && change.target.closest(screens);\n      if (screen) install(screen);\n      for (const node of change.addedNodes) mount(node);\n    }\n  }).observe(document, {subtree:true,childList:true});\n  window.__portfolioMountPandaCoverMotion = mount;\n  mount(document.documentElement);\n})();\n(() => {\n  if (location.pathname !== '/') return;\n  document.addEventListener('click', event => {\n    if (event.defaultPrevented || event.button !== 0 || event.ctrlKey ||\n        event.metaKey || event.altKey || event.shiftKey) return;\n    const link = event.target.closest?.('.jack-showcase-card a[href]');\n    if (!link || link.origin !== location.origin || link.hasAttribute('download') ||\n        (link.target && link.target !== '_self') ||\n        !/^\\/projects\\/(pandaai|tqx|llm|taskboard)\\/?$/.test(link.pathname)) return;\n    const destination = new URL(link.href);\n    if (!destination.pathname.endsWith('/')) destination.pathname += '/';\n    event.preventDefault();\n    location.assign(destination.href);\n  });\n})();\n\n(() => {\n  if (location.pathname !== '/' || typeof DecompressionStream !== 'function' ||\n      !matchMedia('(max-width: 820px) and (pointer: coarse)').matches) return;\n  const compressed = \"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\";\n  function openingMarkup(packet) {\n    const bytes = Uint8Array.fromBase64?.(packet) ?? Uint8Array.from(atob(packet), value => value.charCodeAt(0));\n    return new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).text();\n  }\n  const asset = openingMarkup(compressed).then(html => {\n      const template = document.createElement('template');\n      template.innerHTML = html;\n      const style = template.content.querySelector('style');\n      style.textContent = style.textContent.replace(/:root\\b/g, ':host') +\n        '\\n[data-project-opening]{position:relative;inset:auto;min-height:100%;overflow:visible}';\n      for (const piece of template.content.querySelectorAll('.panda-case-hero-content > [style]')) {\n        piece.style.removeProperty('opacity');\n        piece.style.removeProperty('transform');\n      }\n      const images = Array.from(template.content.querySelectorAll('img[src]'), element => {\n        const photo = new Image();\n        photo.fetchPriority = 'low';\n        photo.src = element.getAttribute('src');\n        return photo.decode();\n      });\n      return Promise.all(images).then(() => template);\n    });\n  let prepared;\n  asset.then(template => { prepared=template; }).catch(() => {});\n  const research = openingMarkup(\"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\").then(html => {\n    const template = document.createElement('template');\n    template.innerHTML = html;\n    return template.content;\n  });\n  research.catch(() => {});\n  let opened = false;\n  addEventListener('click', event => {\n    if (opened || location.pathname !== '/' || event.defaultPrevented || event.button !== 0 ||\n        event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;\n    const link = event.target.closest?.('.jack-showcase-card a[href]');\n    const project=link?.pathname.match(/^\\/projects\\/(pandaai|tqx|llm)\\/?$/)?.[1];\n    if (!project || link.origin !== location.origin ||\n        link.hasAttribute('download') || (link.target && link.target !== '_self')) return;\n    event.preventDefault();\n    opened = true;\n    if (project === 'pandaai' && prepared) mount(prepared);\n    const destination=new URL(link.href);\n    destination.pathname='/projects/' + project + '/';\n    location.assign(destination.href);\n  }, {capture:true});\n\n  function projectPainted() {\n    const title = document.querySelector('#root .panda-case-hero h1');\n    return title && title.getBoundingClientRect().height > 0 && Number(getComputedStyle(title).opacity) > .9;\n  }\n\n  function mount(template) {\n    if (window.__portfolioPandaEntryCancelled || projectPainted() ||\n        !/^\\/(?:projects\\/pandaai\\/?)?$/.test(location.pathname)) {\n      opened = false;\n      return;\n    }\n    const surface=document.createElement('div');\n    surface.dataset.pandaImmediateHero='';\n    surface.style.cssText='position:fixed;inset:0;z-index:105;background:#050505;' +\n      'overflow:auto;overscroll-behavior:contain;touch-action:pan-y;scrollbar-width:none';\n    const root=surface.attachShadow({mode:'open'});\n    root.append(template.content.cloneNode(true));\n    document.body.append(surface);\n    research.then(fragment => {\n      if (!surface.isConnected) return;\n      root.querySelector('main').append(fragment.cloneNode(true));\n      surface.dataset.pandaImmediateResearch='';\n    }).catch(() => {});\n    for (const screen of root.querySelectorAll('.panda-scanning-hero')) window.__portfolioMountPandaCoverMotion?.(screen);\n    let frame, touchStart, delta=0, section='';\n    const life=new AbortController();\n    const remove=()=>{\n      cancelAnimationFrame(frame);\n      clearTimeout(deadline);\n      life.abort();\n      surface.remove();\n      opened=false;\n    };\n    const opts={signal:life.signal,passive:true};\n    surface.addEventListener('touchstart',e=>{ touchStart=e.touches[0]?.clientY; },opts);\n    surface.addEventListener('touchend',e=>{\n      if (Number.isFinite(touchStart)) delta+=touchStart-(e.changedTouches[0]?.clientY??touchStart);\n      touchStart=undefined;\n    },opts);\n    surface.addEventListener('click',e=>{\n      const a=e.composedPath().find(n=>n instanceof HTMLAnchorElement);\n      if (!a) return;\n      e.preventDefault();\n      if(a.hash) {\n        section=a.hash;\n        const target=root.getElementById(a.hash.slice(1));\n        if (target) surface.scrollBy({top:target.getBoundingClientRect().top,behavior:'instant'});\n      }\n      else if (a.pathname === '/') {\n        window.__portfolioPandaEntryCancelled = true;\n        try { sessionStorage.setItem('portfolio-restore-entry', '1'); } catch {}\n        remove();\n        location.replace('/');\n      }\n    },{signal:life.signal});\n    addEventListener('pagehide',remove,{signal:life.signal,once:true});\n    let aligned;\n    const ready=()=>{\n      if (projectPainted()) {\n        const target=section&&document.getElementById(section.slice(1));\n        const staged=surface.scrollTop;\n        const top=staged>2?staged:target?scrollY+target.getBoundingClientRect().top:Math.max(0,delta);\n        if (top>2 && (aligned===undefined || Math.abs(aligned-top)>2)) {\n          aligned=top;\n          if (window.__portfolioScrollTo) window.__portfolioScrollTo(top);\n          else scrollTo({top,behavior:'instant'});\n          frame=requestAnimationFrame(ready);\n          return;\n        }\n        const blocks=document.querySelectorAll('#root #research .panda-case-wrap > *');\n        const waiting=Array.from(blocks).some(block=>{\n          const box=block.getBoundingClientRect();\n          return box.bottom>58 && box.top\u003cinnerHeight && Number(getComputedStyle(block).opacity)\u003c.98;\n        });\n        if (!waiting) {\n          remove();\n          return;\n        }\n      }\n      frame=requestAnimationFrame(ready);\n    };\n    const deadline=setTimeout(remove,6500);\n    frame=requestAnimationFrame(ready);\n  }\n})();\n";
async function mountColdDocument(html, pending) {
  if (!pending) return false;
  const assets = await pending;
  if (!assets.some(asset => asset.text !== undefined)) return false;
  const tags = new Map();
  const annotated = preparePortfolioEntryMarkup(html).replace(/<(script|link)\b[^>]*>/gi, tag => {
    const url = tag.match(/\b(?:src|href)="([^"]+)"/)?.[1];
    const asset = assets.find(entry => entry.url === url);
    if (!asset) return tag;
    if (asset.kind === 'dependency' && asset.text !== undefined &&
        /\brel="modulepreload"/.test(tag) && HTMLScriptElement.supports?.('importmap')) return '';
    if (asset.kind === 'dependency' || (asset.kind === 'module'
      ? !/\btype="module"/.test(tag) : !/\brel="stylesheet"/.test(tag))) return tag;
    tags.set(asset.url, asset);
    return asset.kind === 'module'
      ? `<script type="application/x-portfolio-module" data-portfolio-cold="${asset.url}">`
      : `<style data-portfolio-cold="${asset.url}"></style>`;
  });
  if (assets.some(asset => asset.kind !== 'dependency' && !tags.has(asset.url))) return false;

  const ribbonArt = document.querySelector('style[data-home-ribbon-art]')?.outerHTML ?? '';
  const homeOpening = capturePortfolioHomeOpening();
  installPortfolioHomeDocument(carryPortfolioHomeOpening((html => {
  const firstPixels = "\u003cstyle data-first-pixels>#home :is(.name-reveal,.hero-status-badge,.blur-in) {\n  opacity: 1 !important;\n  transform: none !important;\n  filter: none !important;\n}\n\u003c/style>";
  const navigation = window.__portfolioNativeEntryHook
    ? '<script>' + window.__portfolioNativeEntryHook + '<' + '/script>' : '';
  const playback = navigation + '<script>' + window.__portfolioInlineVisualStarts + '<' + '/script>';
  const returning = location.pathname === '/' && (() => {
    try { return sessionStorage.getItem('portfolio-restore-entry') === '1' ||
                 performance.getEntriesByType('navigation')[0]?.type === 'back_forward'; }
    catch { return false; }
  })();
  const latin = ['6ee678c33f388dd7ba59', '60c06664b5a95c7de6cc', 'c940764593d0fe5d596b'];
  const fontHints = returning ? latin.map(name =>
    '<link rel="preload" as="font" type="font/woff2" crossorigin href="/original-font-delivery-06c9cb7421c1/' + name + '.woff2">'
  ).join('') : '';
  const arena = /^\/projects\/llm(?:\/|$)/.test(location.pathname)
    ? '<script defer src="/_pages-llm-exhibit-first-art.js"><' + '/script>' : '';
  return html.replace(/(<head(?:\s[^>]*)?>)/i, '$1' + '<script>' + tqxAuraReference + '<' + '/script>' + '<script>' + mobilePandaVisuals + '<' + '/script>' + ribbonArt + firstPixels + fontHints + arena + playback);
})(annotated), homeOpening));
  window.__portfolioAttachCardPrefetch?.();

  if (HTMLScriptElement.supports?.('importmap')) {
    const imports = {};
    for (const asset of assets) {
      if (asset.kind !== 'dependency' || asset.text === undefined) continue;
      imports[new URL(asset.url, location.href).href] = URL.createObjectURL(new Blob(
        [coldModuleSource(asset)], {type:'text/javascript'}
      ));
    }
    if (Object.keys(imports).length) {
      const map = document.createElement('script');
      map.type = 'importmap';
      map.textContent = JSON.stringify({imports});
      document.head.appendChild(map);
    }
  }

  const styles = [];
  const modules = [];
  for (const marker of document.querySelectorAll('[data-portfolio-cold]')) {
    const asset = tags.get(marker.dataset.portfolioCold);
    if (asset.kind === 'module') {
      modules.push([marker,asset]);
    } else if (asset.text !== undefined) {
      marker.textContent = asset.text;
    } else {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.crossOrigin = 'anonymous';
      styles.push(new Promise(resolve => {
        link.onload = link.onerror = resolve;
      }));
      link.href = asset.url;
      marker.replaceWith(link);
    }
  }
  await Promise.all(styles);
  for (const [marker,asset] of modules) {
    const script = document.createElement('script');
    script.type = 'module';
    script.async = false;
    if (asset.text === undefined) {
      script.crossOrigin = 'anonymous';
      script.src = asset.url;
    } else {
      script.textContent = coldModuleSource(asset);
      script.dataset.portfolioAssetSource = asset.source;
    }
    marker.replaceWith(script);
  }
  return true;
}

function coldModuleSource(asset) {
  asset = {...asset, text:preparePortfolioHomeModule(asset)};
  const moduleURL = new URL(asset.url, location.href).href;
  const text = asset.text.replace("return Rt=(r?racePortfolioBytes(t,r,Wa,550,void 0,e).then(n=>n.bytes):fetch(t,{signal:e}).then(n=>{if(!n.ok)throw Error(\"Project views unavailable\");return n.arrayBuffer()}).then(n=>verifyPortfolioBytes(n,Wa)))", "const load=()=>(r?racePortfolioBytes(t,r,Wa,550,void 0,e).then(n=>n.bytes):fetch(t,{signal:e}).then(n=>{if(!n.ok)throw Error(\"Project views unavailable\");return n.arrayBuffer()}).then(n=>verifyPortfolioBytes(n,Wa)));return Rt=(window.__portfolioReadEarlyMobileProjectViews?.().then(n=>verifyPortfolioBytes(n,Wa)).catch(load)??load())");
  const readyText = text.replaceAll('p===Sr&&t.isConnected',
    'p===Sr&&t.isConnected&&!window.__portfolioPandaEntryCancelled').replace(
    't===Qr&&(e&&window.history.pushState',
    't===Qr&&!window.__portfolioPandaEntryCancelled&&(e&&window.history.pushState');
  const cardShader = 'await Function("url","return import(url)")("/panda-original/scanning-hero.js?v=20261018-card-warm")';
  const shared = 'await (window.__portfolioImportPandaCardShader?.() ?? import("/panda-original/scanning-hero.js?v=20261018-card-warm"))';
  const cardMotion = readyText.replace(cardShader, shared);
  const source = cardMotion.replace(/(\b(?:from|import)\s*)(["'])(\.[^"']+)\2/g,
    (match, prefix, quote, path) => `${prefix}${quote}${new URL(path, moduleURL).href}${quote}`);
  // Vite's dependency preloader resolves against the original module URL.
  return source.replace('import.meta.resolve?import.meta.resolve(e):new URL(e,import.meta.url).href',
    `new URL(e,${JSON.stringify(moduleURL)}).href`);
}
async function recoverStalledPortfolioEntry(archive, response) {
  const started = () => Boolean(window.__portfolioNormalBoot);
  let delay;
  let timeout;
  let claimed = false;
  const backup = new AbortController();
  const read = async pending => {
    const original = await pending;
    if (started() || !original?.ok) throw new Error('Early entry no longer available');
    const bytes = await verifyPortfolioBytes(await original.arrayBuffer(), archive.digest);
    if (started()) throw new Error('Early entry changed');
    const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
    return new Response(stream).json();
  };
  try {
    const original = response.then(result => started() ? null : result?.clone());
    const attempts = [read(original)];
    if (archive.reserve) {
      const alternate = new Promise(resolve => { delay = setTimeout(resolve, 1750); }).then(() => {
        if (started()) return null;
        timeout = setTimeout(() => backup.abort(), 5000);
        return fetch(archive.reserve, {
          priority:'high', credentials:'omit', referrerPolicy:'no-referrer', signal:backup.signal,
        });
      });
      attempts.push(read(alternate));
    }
    const {html, sources} = await Promise.any(attempts);
    if (typeof html !== 'string' || !sources || started()) return;
    const modules = new Set(Array.from(html.matchAll(/<script\b[^>]*\btype="module"[^>]*\bsrc="([^"]+)"/gi),
      match => match[1]));
    if (!modules.size || [...modules].some(url => typeof sources[url] !== 'string')) return;
    const assets = Object.entries(sources).map(([url, text]) => ({
      url, text, source:'archive-recovery',
      kind:modules.has(url) ? 'module' : url.split('?')[0].endsWith('.css') ? 'style' : 'dependency',
    }));
    // The complete entry wins if it arrives while the archive is being verified.
    if (started()) return;
    window.__portfolioNormalBoot = true;
    claimed = true;
    if (await mountColdDocument(html, Promise.resolve(assets))) claimed = false;
  } catch {
    // Let the normal entry handle a cancelled or incomplete recovery transfer.
  } finally {
    if (claimed) delete window.__portfolioNormalBoot;
    clearTimeout(delay);
    clearTimeout(timeout);
    backup.abort();
  }
}
async function collectPortfolioBytes(response, beforeRead) {
  const reader = response.body.getReader();
  const chunks = [];
  let length = 0;
  while (true) {
    beforeRead(length);
    const next = await reader.read();
    if (next.done) break;
    chunks.push(next.value);
    length += next.value.byteLength;
  }
  const bytes = new Uint8Array(length);
  let position = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, position);
    position += chunk.byteLength;
  }
  return bytes;
}

async function readPortfolioEntry(url) {
  // A response can send its headers and then stop delivering the HTML body.
  // Keep the first attempt while bytes are arriving, and retry a stuck transfer once.
  for (const cache of ['default', 'reload']) {
    const controller = new AbortController();
    let timeout;
    const arm = delay => {
      clearTimeout(timeout);
      timeout = setTimeout(() => controller.abort(), delay);
    };

    try {
      arm(cache === 'reload' ? 10000 : 4500);
      const response = await fetch(url, {
        cache,
        signal: controller.signal,
        priority: 'high',
      });
      if (!response.ok) throw new Error('Portfolio document unavailable');
      return await collectPortfolioBytes(response, () => arm(cache === 'reload' ? 6500 : 3500));
    } catch (error) {
      if (cache === 'reload') throw error;
    } finally {
      clearTimeout(timeout);
    }
  }
}

async function readPortfolioPack(pack, signal, expected) {
  const chunks = await Promise.all(Array.from({ length: pack.parts }, async (_, index) => {
    const url = new URL(pack.path + index + '.bin', location.origin);
    for (const cache of ['default', 'reload']) {
      const controller = new AbortController();
      const abort = () => controller.abort();
      signal.addEventListener('abort', abort, { once: true });
      let idle;
      const arm = delay => {
        clearTimeout(idle);
        idle = setTimeout(abort, delay);
      };
      try {
        if (signal.aborted) throw signal.reason;
        arm(cache === 'reload' ? 3900 : 2600);
        const response = await fetch(url, { cache, signal: controller.signal, priority: 'high' });
        if (!response.ok) throw new Error('Portfolio part unavailable');
        return await collectPortfolioBytes(response, () => arm(2300));
      } catch (error) {
        if (cache === 'reload' || signal.aborted) throw error;
      } finally {
        clearTimeout(idle);
        signal.removeEventListener('abort', abort);
      }
    }
  }));
  const stream = new Blob(chunks).stream().pipeThrough(new DecompressionStream('gzip'));
  return verifyPortfolioBytes(await new Response(stream).arrayBuffer(), expected);
}

async function racePortfolioBytes(input, mirror, expected, hedgeDelay = 650, pack, signal, archiveSize = 0, reserve,
                                  sameOriginHedge = 2300, noteProgress) {
  const primary = new AbortController();
  const backup = new AbortController();
  const split = new AbortController();
  const cancel = () => {
    primary.abort();
    backup.abort();
    split.abort();
  };
  signal?.addEventListener('abort', cancel, {once:true});
  let launchBackup;
  const headStart = new Promise(resolve => { launchBackup = resolve; });
  const started = performance.now();
  let firstOriginData;
  let lastOriginProgress;
  let originBytes = 0;
  let hedge;
  const startBackup = () => {
    const now = performance.now();
    const elapsed = now - started;
    if (archiveSize && originBytes && now - lastOriginProgress < 900 && elapsed < 6800) {
      // Measure from the first received bytes so DNS and headers do not distort the throughput estimate.
      const observed = now - firstOriginData.at;
      const received = originBytes - firstOriginData.bytes;
      const remaining = received ? (archiveSize - originBytes) * observed / received : Infinity;
      const finishingSoon = reserve
        ? observed < 450 || remaining <= 2700
        : elapsed < 3000 || originBytes / elapsed * 6800 >= archiveSize;
      if (finishingSoon) {
        hedge = setTimeout(startBackup, 650);
        return;
      }
    }
    launchBackup();
  };
  hedge = setTimeout(startBackup, hedgeDelay);
  const deadline = setTimeout(() => {
    primary.abort();
    backup.abort();
    split.abort();
  }, 12000);
  let splitTimer;
  let reserveTimer;
  let lastProgress = 0;

  async function verify(url, options, controller, source) {
    let idle;
    const arm = delay => {
      clearTimeout(idle);
      idle = setTimeout(() => controller.abort(), delay);
    };
    try {
      arm(5500);
      let response;
      const key=typeof url==='string' ? new URL(url,location.href).href : url.url;
      const whole=globalThis.__portfolioEarlyWholeArchive?.get(key);
      const queued=source==='origin' && globalThis.__portfolioEarlyArchiveParts?.get(key);
      const early=whole || queued || globalThis.__portfolioEarlyArchive;
      if (early?.url===key && (whole || source==='origin')) {
        if (whole) globalThis.__portfolioEarlyWholeArchive.delete(key);
        else if (queued) globalThis.__portfolioEarlyArchiveParts.delete(key);
        else delete globalThis.__portfolioEarlyArchive;
        clearTimeout(early.deadline);
        const cancelEarly = () => early.controller.abort();
        controller.signal.addEventListener('abort', cancelEarly, {once:true});
        if (controller.signal.aborted) cancelEarly();
        response = await early.response;
      }
      if (!response) {
        controller.signal.throwIfAborted();
        response = await fetch(url, { ...options, signal: controller.signal });
      }
      if (!response.ok) throw new Error('Portfolio resource unavailable');
      const bytes = await verifyPortfolioBytes(await collectPortfolioBytes(response, length => {
        lastProgress = performance.now();
        if (length) noteProgress?.();
        if (source === 'origin') {
          if (length && !firstOriginData) firstOriginData = {at:lastProgress, bytes:length};
          lastOriginProgress = lastProgress;
          originBytes = length;
        }
        arm(4000);
      }), expected);
      return { bytes, source };
    } finally {
      clearTimeout(idle);
    }
  }

  try {
    signal?.throwIfAborted();
    const original = verify(input, {}, primary, 'origin').catch(error => {
      launchBackup();
      throw error;
    });
    const backupOptions = {
      mode: 'cors', credentials: 'omit', referrerPolicy: 'no-referrer',
    };
    const alternate = headStart.then(() => {
      if (!reserve) return verify(mirror, backupOptions, backup, 'mirror');
      let startOrigin;
      const originReady = new Promise(resolve => {
        startOrigin = resolve;
        reserveTimer = setTimeout(resolve, sameOriginHedge);
      });
      const secondary = verify(reserve, backupOptions, backup, 'mirror').catch(error => {
        clearTimeout(reserveTimer);
        startOrigin();
        throw error;
      });
      return Promise.any([secondary, originReady.then(() => verify(mirror, backupOptions, backup, 'mirror'))]);
    });
    const choices = [original, alternate];
    if (pack && typeof DecompressionStream === 'function') {
      const wait = new Promise(resolve => {
        const started = performance.now();
        const check = () => {
          const now = performance.now();
          // A healthy transfer gets to finish without competing with its own parts.
          if (now - lastProgress < 450 && now - started < 2100) {
            splitTimer = setTimeout(check, 450);
          } else {
            resolve();
          }
        };
        splitTimer = setTimeout(check, archiveSize ? 3000 : 1250);
      });
      choices.push(wait.then(async () => ({
        bytes: await readPortfolioPack(pack, split.signal, expected), source: 'segments',
      })));
    }
    return await Promise.any(choices);
  } finally {
    clearTimeout(hedge);
    clearTimeout(deadline);
    clearTimeout(splitTimer);
    clearTimeout(reserveTimer);
    signal?.removeEventListener('abort', cancel);
    cancel();
  }
}
function prepareColdAssets(resources, transfer, signal) {
  return Promise.all(resources.map(async resource => {
    if (resource.text !== undefined) return {...resource, source:'inline'};
    try {
      const {bytes, source} = await transfer(resource.url, resource.mirror, resource.digest, 350, resource.pack, signal);
      return {...resource, text:new TextDecoder().decode(bytes), source};
    } catch {
      return resource;
    }
  }));
}

function fetchStartupResource(resource, transfer, signal, prefer = true) {
  const preferred = prefer && resource.preferred;
  const sameOriginFirst = preferred && (resource.originFirst || (resource.safariOriginFirst &&
    navigator.userAgent.includes('Safari') && !/Chrom(?:e|ium)|Android/i.test(navigator.userAgent)));
  const request = new Request(sameOriginFirst ? resource.path : preferred || resource.path, {
    priority: 'high', credentials: 'omit', referrerPolicy: 'no-referrer',
  });
  const home = resource.path.startsWith('/__entries/home-desktop');
  const fetchWhole = (requestSignal, noteProgress) => transfer(request,
    sameOriginFirst ? preferred : preferred ? resource.path : resource.mirror,
    resource.digest, home ? 0 : preferred ? resource.hedgeDelay ?? 1500 : 350, resource.pack, requestSignal,
    preferred && !home ? resource.size : 0, preferred && !home ? resource.reserve : undefined,
    preferred ? resource.sameOriginHedge : undefined, noteProgress)
    .catch(error => {
      if (!home || !resource.reserve || requestSignal.aborted) throw error;
      return transfer(new Request(resource.reserve), undefined, resource.digest, 0, undefined, requestSignal);
    })
      .then(result => preferred && !sameOriginFirst && result.source === 'origin' ? {...result, source:'preferred'} : result);
  const primaryParts = resource.parts && (!resource.partsChromiumOnly || /Chrom(?:e|ium)/.test(navigator.userAgent));
  const partsDelay = primaryParts ? resource.partsDelay ?? 0 : resource.alternatePartsDelay ?? 0;
  const usesParts = resource.parts && (primaryParts || partsDelay);
  return preferred && usesParts
    ? fetchStartupParts(resource, transfer, signal, fetchWhole, home || sameOriginFirst || partsDelay ? 0 : 2600, partsDelay)
    : fetchWhole(signal);
}

async function fetchStartupParts(resource, transfer, signal, fetchWhole, wholeDelay, partsDelay) {
  signal?.throwIfAborted();
  const parts = new AbortController();
  const whole = new AbortController();
  const cancel = () => {
    parts.abort();
    whole.abort();
  };
  signal?.addEventListener('abort', cancel, {once:true});
  let startWhole, fallbackTimer;
  let startParts, partTimer;
  const openedAt = performance.now();
  let lastWholeProgress = openedAt;
  const noteProgress = partsDelay ? () => { lastWholeProgress = performance.now(); } : undefined;
  const partStart = partsDelay ? new Promise(resolve => {
    startParts = resolve;
    function check() {
      const now = performance.now();
      if (now - lastWholeProgress < 700 && now - openedAt < 5500) {
        partTimer = setTimeout(check, 450);
      } else {
        resolve();
      }
    }
    partTimer = setTimeout(check, partsDelay);
  }) : Promise.resolve();
  const fallback = new Promise(resolve => {
    startWhole = resolve;
    fallbackTimer = setTimeout(resolve, wholeDelay);
  }).then(() => fetchWhole(whole.signal, noteProgress)).catch(error => {
    startParts?.();
    throw error;
  });

  const assembled = partStart.then(() => {
    parts.signal.throwIfAborted();
    let offset = 0;
    return Promise.all(resource.parts.map(part => {
      const start = offset;
      offset += part.size;
      return resource.rangeParts
        ? fetchRangedStartupPart(resource, part, start, transfer, parts.signal)
        : fetchStartupPart(part, transfer, parts.signal);
    }));
  }).then(async fragments => {
    const archive = new Uint8Array(resource.size);
    let offset = 0;
    for (const fragment of fragments) {
      const bytes = new Uint8Array(fragment.bytes);
      archive.set(bytes, offset);
      offset += bytes.length;
    }
    if (offset !== archive.length) throw new Error('Incomplete portfolio startup archive');
    return {
      bytes:await verifyPortfolioBytes(archive.buffer, resource.digest),
      source:fragments.some(fragment => fragment.source === 'range') ? 'range-parts' : 'parts',
    };
  }).catch(error => {
    startWhole();
    throw error;
  });

  try {
    return await Promise.any([assembled, fallback]);
  } finally {
    clearTimeout(fallbackTimer);
    clearTimeout(partTimer);
    signal?.removeEventListener('abort', cancel);
    cancel();
    startParts?.();
  }
}

async function fetchRangedStartupPart(resource, part, start, transfer, signal) {
  signal.throwIfAborted();
  const mirrors = part.preferred ? new AbortController() : null;
  const local = new AbortController();
  const cancel = () => {
    mirrors?.abort();
    local.abort();
  };
  signal.addEventListener('abort', cancel, {once:true});
  let launchMirror, timer;
  const mirror = mirrors && new Promise(resolve => {
    launchMirror = resolve;
    timer = setTimeout(resolve, 750);
  }).then(() => fetchStartupPart(part, transfer, mirrors.signal));
  const localDeadline = setTimeout(() => local.abort(), 4800);
  const end = start + part.size - 1;
  const range = fetch(resource.path, {
    priority:'high', credentials:'omit', referrerPolicy:'no-referrer', signal:local.signal,
    headers:{Range:'bytes=' + start + '-' + end},
  }).then(async response => {
    if (response.status !== 206 ||
        response.headers.get('Content-Range') !== 'bytes ' + start + '-' + end + '/' + resource.size) {
      throw new Error('Portfolio startup range unavailable');
    }
    return {bytes:await verifyPortfolioBytes(await response.arrayBuffer(), part.digest), source:'range'};
  }).catch(error => {
    launchMirror?.();
    throw error;
  });
  try {
    return await (mirror ? Promise.any([range, mirror]) : range);
  } finally {
    clearTimeout(timer);
    clearTimeout(localDeadline);
    cancel();
    launchMirror?.();
    signal.removeEventListener('abort', cancel);
  }
}

async function fetchStartupPart(part, transfer, signal) {
  const options = {priority:'high', credentials:'omit', referrerPolicy:'no-referrer'};
  const request = new Request(part.preferred, options);
  const alternate = part.localFirst ? part.local : part.failover;
  if (!part.local) {
    return transfer(request, alternate, part.digest, 1150, undefined, signal, part.size, part.reserve, 950);
  }

  signal.throwIfAborted();
  const mirrors = new AbortController();
  const fallback = new AbortController();
  const cancel = () => {
    mirrors.abort();
    fallback.abort();
  };
  signal.addEventListener('abort', cancel, {once:true});
  const fallbackURL = part.localFirst ? part.failover : part.local;
  let startFallback, fallbackTimer, fallbackDeadline;
  const delayed = new Promise(resolve => {
    startFallback = resolve;
    fallbackTimer = setTimeout(resolve, 2000);
  }).then(async () => {
    fallback.signal.throwIfAborted();
    fallbackDeadline = setTimeout(() => fallback.abort(), 5500);
    const response = await fetch(fallbackURL, {...options, signal:fallback.signal});
    if (!response.ok) throw new Error('Portfolio startup part unavailable');
    return {bytes:await verifyPortfolioBytes(await response.arrayBuffer(), part.digest)};
  });
  const direct = transfer(request, alternate, part.digest,
    1150, undefined, mirrors.signal, part.size, part.reserve, 950).catch(error => {
      startFallback();
      throw error;
    });
  try {
    return await Promise.any([direct, delayed]);
  } finally {
    clearTimeout(fallbackTimer);
    clearTimeout(fallbackDeadline);
    signal.removeEventListener('abort', cancel);
    cancel();
  }
}

function preparePortfolioPandaFrame(resource) {
  const pending = window.__portfolioPandaSource ??= fetchStartupResource(resource, racePortfolioBytes)
    .then(({bytes}) => new TextDecoder().decode(bytes));
  pending.catch(() => {});
}

function prepareMotionViewportClips(resource) {
  if (!resource || window.__portfolioMotionViewportRequest || typeof DecompressionStream !== 'function' ||
      !navigator.userAgent.includes('Safari') || /Chrome|Chromium|Edg/i.test(navigator.userAgent)) return;
  window.__portfolioMotionViewportRequest = fetchStartupResource(resource, racePortfolioBytes)
    .then(({bytes}) => {
      const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
      return new Response(stream).json();
    })
    .then(clips => { window.__portfolioMotionViewportClips = clips; })
    .catch(() => { delete window.__portfolioMotionViewportRequest; });
}

const homeArchiveSessionKey = 'portfolio-home-startup-bytes';

function canUseHomeArchiveSession(archive) {
  return archive.path.startsWith('/__entries/home-') && navigator.userAgent.includes('Safari') &&
    !/Chrome|Chromium|Edg|Android/i.test(navigator.userAgent);
}

async function readProjectArchive(archive, verify) {
  if (canUseHomeArchiveSession(archive)) {
    try {
      const saved = sessionStorage.getItem(homeArchiveSessionKey);
      if (saved?.startsWith(archive.digest + ':')) {
        const encoded = saved.slice(archive.digest.length + 1);
        const bytes = Uint8Array.fromBase64?.(encoded) ?? Uint8Array.from(atob(encoded), char => char.charCodeAt(0));
        return {bytes:await verify(bytes.buffer, archive.digest), source:'session'};
      }
    } catch {}
  }
  if (!window.caches) return null;
  try {
    const key = new URL(archive.path, location.origin);
    const response = await caches.match(key, {cacheName: projectArchiveCache});
    if (response?.headers.get('X-Portfolio-Archive') !== archive.digest) return null;
    return {bytes:await verify(await response.arrayBuffer(), archive.digest), source:'prepared'};
  } catch { return null; }
}

function rememberVerifiedHomeArchive(archive, bytes, source) {
  if (source === 'prepared' || source === 'session' || !archive.path.startsWith('/__entries/home-')) return;
  const markReady = () => {
    try { sessionStorage.setItem(archive.path,archive.digest); } catch {}
  };
  // In WebKit a new document can keep its tab session while losing CacheStorage.
  if (canUseHomeArchiveSession(archive)) {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const encoded = reader.result.slice(reader.result.indexOf(',') + 1);
        sessionStorage.setItem(homeArchiveSessionKey, archive.digest + ':' + encoded);
        markReady();
      } catch {}
    };
    reader.readAsDataURL(new Blob([bytes], {type:'application/gzip'}));
  }
  if (!window.caches) return;
  const key = new URL(archive.path, location.origin);
  const response = new Response(bytes, {headers:{'X-Portfolio-Archive':archive.digest}});
  void caches.open(projectArchiveCache)
    .then(cache => cache.put(key,response))
    .then(markReady)
    .catch(() => {});
}

function raceColdStartup(entry, assets, archive, resources, transfer, verify, standardTransfer, archiveDelay) {
  let ready = false;
  const archiveTransfer = new AbortController();
  const standard = Promise.all([entry, assets]).then(([html, assets]) => ({html, assets}));
  const verified = standard.then(delivery => {
    if (delivery.assets.some(asset => asset.text === undefined)) {
      throw new Error('Project startup needs the archive');
    }
    ready = true;
    archiveTransfer.abort();
    return delivery;
  });
  const unpack = async (bytes, source) => {
    const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
    const delivery = await new Response(stream).json();
    if (typeof delivery.html !== 'string') throw new Error('Missing original project document');
    const assets = resources.map(resource => {
      const text = delivery.sources[resource.url];
      if (typeof text !== 'string') throw new Error('Missing original project resource');
      return {...resource, text, source:`archive-${source}`};
    });
    return {html:delivery.html, assets};
  };
  const packaged = new Promise(resolve => setTimeout(resolve, archiveDelay)).then(async () => {
    if (ready) throw new Error('Project startup already available');
    const {bytes, source} = await readProjectArchive(archive, verify) ??
      await readLiveArchive(archive, verify) ??
      await fetchStartupResource(archive, transfer, archiveTransfer.signal);
    const delivery = await unpack(bytes, source);
    rememberVerifiedHomeArchive(archive, bytes, source);
    standardTransfer.abort();
    return delivery;
  });
  return Promise.any([verified, packaged]).catch(() => standard);
}
function installPortfolioPandaScan(resource) {
  if (window.__portfolioPandaScan) return;
  let pending;
  window.__portfolioPandaScan = () => pending ??= prepareSharedPandaScan(resource, racePortfolioBytes);
}

async function prepareSharedPandaScan(resource, transfer) {
  if (typeof DecompressionStream !== 'function') return null;
  const urls = new Map();
  try {
    const {bytes} = await fetchStartupResource(resource, transfer);
    const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
    const modules = await new Response(stream).json();
    const build = path => {
      if (urls.has(path)) return urls.get(path);
      const source = modules[path];
      if (typeof source !== 'string') throw new Error('Missing scan module');
      const url = new URL(path, location.origin);
      const rewritten = source.replace(/(\b(?:from|import)\s*)(["'])(\.\/[^"']+)\2/g,
        (match, prefix, quote, relative) => `${prefix}${quote}${build(new URL(relative, url).pathname)}${quote}`);
      const objectUrl = URL.createObjectURL(new Blob([rewritten], {type:'text/javascript'}));
      urls.set(path, objectUrl);
      return objectUrl;
    };
    return build('/panda-original/scanning-hero.js');
  } catch {
    for (const url of urls.values()) URL.revokeObjectURL(url);
    return null;
  }
}
function preparePortfolioTqxHome(snapshot) {
  const pending = window.__portfolioTqxHome;
  if (pending?.digest === snapshot.digest) return pending.release;

  const release = (async () => {
    if (typeof DecompressionStream !== 'function') throw new Error('TQX snapshot requires gzip');
    const canonical = new URL(snapshot.path, location.href);
    canonical.searchParams.set('v', snapshot.digest.slice(0, 16));
    const url = snapshot.preferred || canonical;
    const original = new Request(url, {priority:'high', credentials:'omit', referrerPolicy:'no-referrer'});
    const {bytes} = await racePortfolioBytes(original, canonical, snapshot.digest,
      320, null, null, 0, snapshot.reserve);
    const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
    const release = await new Response(stream).json();
    let document = release.html;
    for (const [source, image] of Object.entries(release.artwork)) {
      document = document.replaceAll(` src="${source}"`, ` src="${image}"`)
        .replaceAll(` srcset="${source}"`, ` srcset="${image}"`);
    }
    return {html:document, artwork:release.artwork};
  })();
  window.__portfolioTqxHome = {digest:snapshot.digest, release};
  release.catch(() => {
    if (window.__portfolioTqxHome?.release === release) delete window.__portfolioTqxHome;
  });
  return release;
}
const projectArchiveCache = 'portfolio-project-startup-v1';

function warmPortfolioMobileReference(reference, navigationSignal) {
  if (!reference || navigationSignal?.aborted || window.__portfolioPreparedPandaReference) return;
  const controller = new AbortController();
  const abort = () => controller.abort();
  navigationSignal?.addEventListener('abort', abort, {once:true});
  const deadline = setTimeout(abort, 4300);
  const request = new Request(new URL(reference.path, location.origin), {
    priority:'low', credentials:'omit', referrerPolicy:'no-referrer',
  });
  const pending = racePortfolioBytes(request, reference.preferred, reference.digest, 900,
    null, controller.signal, 0, reference.reserve)
    .then(({bytes}) => bytes)
    .finally(() => {
      clearTimeout(deadline);
      navigationSignal?.removeEventListener('abort', abort);
    });
  window.__portfolioPreparedPandaReference = pending;
  pending.catch(() => {
    if (window.__portfolioPreparedPandaReference === pending) {
      delete window.__portfolioPreparedPandaReference;
    }
  });
}

async function primeProjectArchive(archive, signal) {
  if (!window.caches || !archive?.preferred) return;
  const key = new URL(archive.path, location.origin);
  const stored = await caches.match(key, {cacheName: projectArchiveCache});
  signal.throwIfAborted();
  if (stored?.headers.get('X-Portfolio-Archive') !== archive.digest) {
    const deadline = AbortSignal.any?.([signal, AbortSignal.timeout(5500)]) ?? signal;
    let bytes;
    if (archive.transportParts?.length) {
      const parts = await Promise.all(archive.transportParts.map((path,index) =>
        window.__portfolioReadLivePart(path,index,deadline,archive.transportRevision,'low')));
      bytes = await verifyPortfolioBytes(await new Blob(parts).arrayBuffer(), archive.digest);
    } else {
      const request = new Request(archive.path, {priority:'low', credentials:'omit'});
      ({bytes} = await racePortfolioBytes(request, archive.preferred, archive.digest, 180,
        undefined, deadline));
    }
    deadline.throwIfAborted();
    if (navigator.userAgent.includes('Safari') && !/Chrom(?:e|ium)|Android/.test(navigator.userAgent)) {
      const reader = new FileReader();
      reader.onload = () => {
        if (signal.aborted) return;
        try {
          sessionStorage.setItem('portfolio-prepared-project:' + archive.path, archive.digest + ':' + reader.result.split(',')[1]);
        } catch {}
      };
      reader.readAsDataURL(new Blob([bytes], {type:'application/gzip'}));
    }
    const cache = await caches.open(projectArchiveCache);
    await cache.put(key, new Response(bytes, {headers:{'X-Portfolio-Archive':archive.digest}}));
  }
  try { sessionStorage.setItem(key.pathname, archive.digest); } catch {}
}

function initializePortfolioCardWarmup(projectArchives, mobileReference) {
  if (!projectArchives) return;
  let lifecycle = new AbortController();
  window.__portfolioCardPrefetchSignal = timeout => {
    const deadline = AbortSignal.timeout?.(timeout);
    return deadline ? (AbortSignal.any?.([lifecycle.signal, deadline]) ?? deadline) : lifecycle.signal;
  };
  // Document replacement clears earlier listeners. Attach these to the mounted homepage.
  window.__portfolioAttachCardPrefetch = () => {
    const navigation = navigator.serviceWorker;
    if (navigation && !navigation.controller) {
      requestAnimationFrame(() => {
        if (!navigation.controller) navigation.register('/_pages-worker.js', {scope:'/'}).catch(() => {});
      });
    }
    const monitor = root => {
      const first = root.querySelector('.jack-showcase-card');
      if (!first) return false;
      const works = first.closest('.jack-showcase-shell') || first;
      const prewarm = new IntersectionObserver(async ([entry]) => {
        if (!entry.isIntersecting) return;
        prewarm.disconnect();
        const mobile=/iPhone|iPad|Android|Mobile/i.test(navigator.userAgent);
        const suffix=mobile?'-mobile':'-desktop';
        for(const route of ['panda'+suffix,'tqx','llm'+suffix,'taskboard'+suffix]){
          if(lifecycle.signal.aborted || navigator.connection?.saveData) break;
          try { await window.__portfolioWarmProject(route,lifecycle.signal); } catch {}
        }
      },{rootMargin:'2400px 350px'});
      prewarm.observe(works);
      return true;
    };
    const root=document.getElementById('root');
    if (root && !monitor(root)) {
      const cards = new MutationObserver(() => { if(monitor(root))cards.disconnect(); });
      cards.observe(root,{subtree:true,childList:true});
    }
    const cancel = () => lifecycle.abort();
    window.addEventListener('pagehide', cancel);
    window.addEventListener('pageshow', event => {
      if (event.persisted) lifecycle = new AbortController();
    });
  };
  const destinations={panda:'/projects/pandaai/',tqx:'/projects/tqx/',llm:'/projects/llm/',taskboard:'/projects/taskboard/'};
  const prefetched=new Set();
  const preparedBootstraps = new Set();
  window.__portfolioWarmProject=(variant,signal)=>{
    const archive=projectArchives[variant];
    const page=destinations[variant.split('-')[0]];
    if (variant === 'panda-mobile') warmPortfolioMobileReference(mobileReference, lifecycle.signal);
    if (archive && page && !navigator.serviceWorker?.controller && !prefetched.has(page)) {
      prefetched.add(page);
      if (HTMLScriptElement.supports?.('speculationrules')) {
        const rules = document.createElement('script');
        rules.type = 'speculationrules';
        rules.textContent = JSON.stringify({prefetch:[{urls:[page],eagerness:'immediate'}]});
        document.head.append(rules);
      } else {
        fetch(page, {priority:'low', signal:AbortSignal.timeout?.(5000)})
          .then(response => {
            if (!response.ok) throw new Error('Project document prefetch failed');
            return response.arrayBuffer();
          })
          .catch(() => prefetched.delete(page));
      }
    }
    if (archive && page && !prefetched.has(page)) {
      const link = document.createElement('link');
      if (link.relList.supports('prefetch')) {
        prefetched.add(page);
        link.rel = 'prefetch';
        link.href = page;
        link.fetchPriority = 'low';
        document.head.append(link);
      }
    }
    if (archive && page && !navigator.serviceWorker?.controller && !prefetched.has(page)) {
      prefetched.add(page);
      fetch(page, {cache:'force-cache', priority:'low', signal:lifecycle.signal})
        .then(response => {
          if (!response.ok) throw new Error('Project page unavailable');
          return response.arrayBuffer();
        }).catch(() => prefetched.delete(page));
    }
    const bootstrap = archive?.bootstrap;
    if (page && bootstrap?.parts && !preparedBootstraps.has(bootstrap.path)) {
      preparedBootstraps.add(bootstrap.path);
      const deadline = AbortSignal.timeout(5500);
      Promise.all(bootstrap.parts.map((path,index) =>
        window.__portfolioReadLivePart(path,index,deadline,bootstrap.transportRevision,'low')))
        .then(parts => {
          const reader = new FileReader();
          reader.onload = () => {
            try {
              sessionStorage.setItem('portfolio-live-boot:' + page,
                bootstrap.path + ':' + reader.result.split(',')[1]);
            } catch {}
          };
          reader.readAsDataURL(new Blob(parts));
        })
        .catch(() => preparedBootstraps.delete(bootstrap.path));
    }
    const pending = AbortSignal.any?.([lifecycle.signal, signal]) ?? signal;
    return primeProjectArchive(archive,pending);
  };
}
function warmPortfolioScrollArtwork(artwork, key = '__portfolioEarlyArtwork') {
  if (!artwork || window[key]?.url === artwork.path) return;
  const original = new Request(artwork.preferred, {
    priority:'low', credentials:'omit', referrerPolicy:'no-referrer',
  });
  const request = racePortfolioBytes(original, artwork.path, artwork.digest, artwork.hedgeDelay ?? 320,
    null, null, artwork.size ?? 0, artwork.reserve, artwork.sameOriginHedge)
    .then(({bytes}) => new Response(bytes));
  request.catch(() => {});
  window[key] = {url:artwork.path, request};
}


initializePortfolioCardWarmup({"panda-desktop":{"path":"/__entries/panda-desktop-interactive-2357b58e36fc.gz","preferred":"/__entries/panda-desktop-interactive-2357b58e36fc.gz","digest":"2357b58e36fc78d8a3965325d9b54aee815b22eb8cdc0b5c83a3c226afc3ef63","size":414852,"transportParts":["/__entries/live-parts/panda-desktop-interactive-2357b58e36fc-0.bin","/__entries/live-parts/panda-desktop-interactive-2357b58e36fc-1.bin","/__entries/live-parts/panda-desktop-interactive-2357b58e36fc-2.bin","/__entries/live-parts/panda-desktop-interactive-2357b58e36fc-3.bin","/__entries/live-parts/panda-desktop-interactive-2357b58e36fc-4.bin"],"transportRevision":"67dfefa809d781b44234fca26fc87c20b247e1c0","bootstrap":{"path":"/__entries/pandaai-bootstrap-a83d345162ab.js","parts":["/__entries/live-parts/pandaai-entry-452c95a9514a-0.bin","/__entries/live-parts/pandaai-entry-452c95a9514a-1.bin","/__entries/live-parts/pandaai-entry-452c95a9514a-2.bin"],"transportRevision":"a3214a399ab76adf67a73f2beb3628de8ca2336c"}},"panda-mobile":{"path":"/__entries/panda-mobile-interactive-c4fd0949e9bf.gz","preferred":"/__entries/panda-mobile-interactive-c4fd0949e9bf.gz","digest":"c4fd0949e9bffd00b17032c3014aba420609fe98865070c19dc13ea6646bf581","size":558660,"transportParts":["/__entries/live-parts/panda-mobile-interactive-c4fd0949e9bf-0.bin","/__entries/live-parts/panda-mobile-interactive-c4fd0949e9bf-1.bin","/__entries/live-parts/panda-mobile-interactive-c4fd0949e9bf-2.bin","/__entries/live-parts/panda-mobile-interactive-c4fd0949e9bf-3.bin","/__entries/live-parts/panda-mobile-interactive-c4fd0949e9bf-4.bin","/__entries/live-parts/panda-mobile-interactive-c4fd0949e9bf-5.bin"],"transportRevision":"67dfefa809d781b44234fca26fc87c20b247e1c0","bootstrap":{"path":"/__entries/pandaai-bootstrap-a83d345162ab.js","parts":["/__entries/live-parts/pandaai-entry-452c95a9514a-0.bin","/__entries/live-parts/pandaai-entry-452c95a9514a-1.bin","/__entries/live-parts/pandaai-entry-452c95a9514a-2.bin"],"transportRevision":"a3214a399ab76adf67a73f2beb3628de8ca2336c"}},"llm-desktop":{"path":"/__entries/llm-desktop-interactive-658bbed321de.gz","preferred":"/__entries/llm-desktop-interactive-658bbed321de.gz","digest":"658bbed321def8b140b18a52f4c8f1bf5018575c8aa0aaea45d5f65cdeb452a2","size":302465,"transportParts":["/__entries/live-parts/llm-desktop-interactive-658bbed321de-0.bin","/__entries/live-parts/llm-desktop-interactive-658bbed321de-1.bin","/__entries/live-parts/llm-desktop-interactive-658bbed321de-2.bin","/__entries/live-parts/llm-desktop-interactive-658bbed321de-3.bin"],"transportRevision":"a89b5195e493ea342592f98dae7595f384f55d71","bootstrap":{"path":"/__entries/llm-bootstrap-8ee942d2950d.js","parts":["/__entries/live-parts/llm-entry-134e66323165-0.bin"],"transportRevision":"a3214a399ab76adf67a73f2beb3628de8ca2336c"}},"llm-mobile":{"path":"/__entries/llm-mobile-interactive-d5012e67ade2.gz","preferred":"/__entries/llm-mobile-interactive-d5012e67ade2.gz","digest":"d5012e67ade2b266e12e276816e199547b2b8231437c9790273d615905c0c752","size":242584,"transportParts":["/__entries/live-parts/llm-mobile-interactive-d5012e67ade2-0.bin","/__entries/live-parts/llm-mobile-interactive-d5012e67ade2-1.bin","/__entries/live-parts/llm-mobile-interactive-d5012e67ade2-2.bin"],"transportRevision":"a89b5195e493ea342592f98dae7595f384f55d71","bootstrap":{"path":"/__entries/llm-bootstrap-8ee942d2950d.js","parts":["/__entries/live-parts/llm-entry-134e66323165-0.bin"],"transportRevision":"a3214a399ab76adf67a73f2beb3628de8ca2336c"}},"tqx":{"path":"/__entries/tqx-interactive-236495a72050.gz","preferred":"/__entries/tqx-interactive-236495a72050.gz","digest":"236495a720508ca956df30fb276d51347c7e764d03f43a4e57971ca7c6e63e31","size":469473,"transportParts":["/__entries/live-parts/tqx-interactive-236495a72050-0.bin","/__entries/live-parts/tqx-interactive-236495a72050-1.bin","/__entries/live-parts/tqx-interactive-236495a72050-2.bin","/__entries/live-parts/tqx-interactive-236495a72050-3.bin","/__entries/live-parts/tqx-interactive-236495a72050-4.bin"],"transportRevision":"90e8484b28ccef677342865ecad648f39d1a9afd","bootstrap":{"path":"/__entries/tqx-bootstrap-778baa6933ef.js","parts":["/__entries/live-parts/tqx-entry-f04a2f8d15b1-0.bin","/__entries/live-parts/tqx-entry-f04a2f8d15b1-1.bin","/__entries/live-parts/tqx-entry-f04a2f8d15b1-2.bin"],"transportRevision":"1ad097f0cf7ebfdd9985a92d0f5fae4fe3bd52da"}},"taskboard-desktop":{"path":"/__entries/taskboard-desktop-startup.gz","digest":"c04a15ca72606c73b465683709172ecb01b726257d2975096d609f1c503aa8a1","mirror":"https://fastly.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@99e48b5c2fcde5a93f4bbfa9ce79a9e750ef7ce3/__entries/taskboard-desktop-startup.gz","preferred":"https://cdn.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@14280b6ff56f25f566e41b834520bef7b4b0bde2/__entries/taskboard-desktop-startup.gz","size":389656,"reserve":"https://fastly.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@bd9dd6ad842af3644dacdd7787c1d0cf747bec06/__entries/taskboard-desktop-startup.gz","transportParts":["/__entries/live-parts/taskboard-desktop-c04a15ca7260-0.bin","/__entries/live-parts/taskboard-desktop-c04a15ca7260-1.bin","/__entries/live-parts/taskboard-desktop-c04a15ca7260-2.bin"],"transportRevision":"46a7b4d1adf6176dbd0eee920d289a4131e64cf6","bootstrap":{"path":"/__entries/taskboard-bootstrap-9d7a1e571243.js","parts":["/__entries/live-parts/taskboard-entry-b04fe14b03ea-0.bin","/__entries/live-parts/taskboard-entry-b04fe14b03ea-1.bin","/__entries/live-parts/taskboard-entry-b04fe14b03ea-2.bin","/__entries/live-parts/taskboard-entry-b04fe14b03ea-3.bin","/__entries/live-parts/taskboard-entry-b04fe14b03ea-4.bin"],"transportRevision":"a3214a399ab76adf67a73f2beb3628de8ca2336c"}},"taskboard-mobile":{"path":"/__entries/taskboard-mobile-startup.gz","digest":"7a7d77b3618b3285cebf0b799b424356fe7dc85557c9aeb864309c4005704dea","mirror":"https://fastly.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@99e48b5c2fcde5a93f4bbfa9ce79a9e750ef7ce3/__entries/taskboard-mobile-startup.gz","preferred":"https://cdn.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@14280b6ff56f25f566e41b834520bef7b4b0bde2/__entries/taskboard-mobile-startup.gz","size":390294,"reserve":"https://fastly.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@bd9dd6ad842af3644dacdd7787c1d0cf747bec06/__entries/taskboard-mobile-startup.gz","transportParts":["/__entries/live-parts/taskboard-mobile-7a7d77b3618b-0.bin","/__entries/live-parts/taskboard-mobile-7a7d77b3618b-1.bin","/__entries/live-parts/taskboard-mobile-7a7d77b3618b-2.bin"],"transportRevision":"46a7b4d1adf6176dbd0eee920d289a4131e64cf6","bootstrap":{"path":"/__entries/taskboard-mobile-bootstrap-930c06ccf644.js","parts":["/__entries/live-parts/taskboard-mobile-entry-b83050962c73-0.bin","/__entries/live-parts/taskboard-mobile-entry-b83050962c73-1.bin","/__entries/live-parts/taskboard-mobile-entry-b83050962c73-2.bin"],"transportRevision":"a3214a399ab76adf67a73f2beb3628de8ca2336c"}}}, {"path":"/reference-sites/foreword-frames/player.js?v=pages-native-2","digest":"2cc3f479d31ac616a0c4e284d55077dc6ca90bd1342c0f9a1099a64e7d23243c","preferred":"https://gcore.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@63fff4d1ec0b12c693201ddd3d3de6119ba52c18/reference-sites/foreword-frames/player.js","reserve":"https://testingcf.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@63fff4d1ec0b12c693201ddd3d3de6119ba52c18/reference-sites/foreword-frames/player.js"});
warmPortfolioScrollArtwork(window.__portfolioEarlyScrollArtwork);
prepareMotionViewportClips(window.__portfolioEarlyMotionViewport);
warmPortfolioMobileReference(window.__portfolioEarlyPandaMobileReference);
if(window.__portfolioEarlyPanda){
  warmPortfolioScrollArtwork(window.__portfolioEarlyPanda.pandaField,'__portfolioEarlyPandaField');
  preparePortfolioPandaFrame(window.__portfolioEarlyPanda.pandaFrame);
  installPortfolioPandaScan(window.__portfolioEarlyPanda.pandaScan);
}

window.__portfolioTryHomeRecovery?.();
;

(() => {
  if(window.__portfolioNormalBoot)return;
  window.__portfolioNormalBoot=true;
  const variants=[{"resources":["/assets/index-C_YUaifs.js?v=pages-edge-4","/assets/index-aRib4OP-.css"],"path":"/__entries/home-desktop.html","mirror":"https://gcore.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@158336ca39bf8bd54d760471500f7ce9d0e7dad7/__entries/home-desktop.html","digest":"4994ca3aca112e524af5102e1c72065c9eedfc5a0dfc93a57520be26fb5b0c2a","coldAssets":[{"kind":"module","url":"/assets/index-C_YUaifs.js?v=pages-edge-4","digest":"12c8621feec51745747c76b9ee625df601dcdacef1f229db9ac458fe7e4c01aa","mirror":"https://testingcf.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@158336ca39bf8bd54d760471500f7ce9d0e7dad7/assets/index-C_YUaifs.js"},{"kind":"style","url":"/assets/index-aRib4OP-.css","digest":"e8f37fffdfbc3c40574cee3009edb7107e53c051951e78502ebeb5c81c61a9ca","mirror":"https://testingcf.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@d6e4c24554cb86a36a5cefae72e6fabc5c011cc5/assets/index-aRib4OP-.css"}],"coldArchive":{"path":"/__entries/home-desktop-interactive-57d5050a86a2.gz","digest":"57d5050a86a26f849059b1020803c6f970ea5543c18260d51dba33f8da6b5b58","mirror":"https://gcore.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@a50d50d0bebed8739170cb258fc8e5a0d12b2ab6/__entries/home-desktop-startup.gz","preferred":"/__entries/home-desktop-interactive-57d5050a86a2.gz","reserve":"/__entries/home-desktop-interactive-57d5050a86a2.gz","size":516374},"archiveFirst":true,"scrollArtwork":{"path":"/__entries/home-scroll-posters.json?v=e0b2355ca874","digest":"e0b2355ca8743f5bb1bebd2083d29b58e32bc245cb9a70787378060a3ceffc3a","preferred":"https://testingcf.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@34cacb8e6dcf75f3b989c68a92c5dabb5e62a4ff/__entries/home-scroll-posters.json","reserve":"https://gcore.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@34cacb8e6dcf75f3b989c68a92c5dabb5e62a4ff/__entries/home-scroll-posters.json"}},{"resources":["/assets/index-B4cBenVn-pages-panda-mobile.js?v=pages-native-4","/assets/pixel-city-renderer-CcLwTB12.js","/assets/src-4DghefQ5.js","/assets/src-_UQREVRZ.css","/assets/index-CJiVI02r.css"],"path":"/__entries/home-mobile.html","mirror":"https://gcore.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@158336ca39bf8bd54d760471500f7ce9d0e7dad7/__entries/home-mobile.html","digest":"c486d14a42f1dde55af305f406c91700bc15ab7cc8a338c4273834ab05639e1a","coldAssets":[{"kind":"module","url":"/assets/index-B4cBenVn-pages-panda-mobile.js?v=pages-native-4","digest":"f16b2cee138a2bee399c53be3f09345cc391e8ad67d52d117a3baf7f76ee2eea","mirror":"https://testingcf.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@7129ef22ce59697dcf9f302ba1bb2cd3afd437b6/assets/index-B4cBenVn-pages-panda-mobile.js"},{"kind":"dependency","url":"/assets/src-4DghefQ5.js","digest":"c97c0b2af9071a14dcacd6794449bfec6250dd8aecb160459487462b30fe9347","mirror":"https://gcore.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@158336ca39bf8bd54d760471500f7ce9d0e7dad7/assets/src-4DghefQ5.js"},{"kind":"dependency","url":"/assets/pixel-city-renderer-CcLwTB12.js","digest":"443bf7742495c620e90d83d61d2edeecbe7d7cd7be40d606fbd794d733f781aa","mirror":"https://fastly.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@99e48b5c2fcde5a93f4bbfa9ce79a9e750ef7ce3/assets/pixel-city-renderer-CcLwTB12.js"},{"kind":"style","url":"/assets/src-_UQREVRZ.css","digest":"789255caa5c2c3bf0cd9a6af878fd9582d24ffcd9eea36266c91653250ca9f80","mirror":"https://fastly.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@99e48b5c2fcde5a93f4bbfa9ce79a9e750ef7ce3/assets/src-_UQREVRZ.css"},{"kind":"style","url":"/assets/index-CJiVI02r.css","digest":"efdfe9b9341d32f14402c07857fdfd819493b4d971cbba28265727ba1c77aaff","mirror":"https://fastly.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@99e48b5c2fcde5a93f4bbfa9ce79a9e750ef7ce3/assets/index-CJiVI02r.css"}],"coldArchive":{"path":"/__entries/home-mobile-interactive-cf395beabafb.gz","digest":"cf395beabafba14c922d525346f8eea763e78295fae9d72871511b0e5375100c","mirror":"https://gcore.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@7129ef22ce59697dcf9f302ba1bb2cd3afd437b6/__entries/home-mobile-startup.gz","preferred":"/__entries/home-mobile-interactive-cf395beabafb.gz","reserve":"/__entries/home-mobile-interactive-cf395beabafb.gz","size":616664,"hedgeDelay":460,"sameOriginHedge":950,"originFirst":true},"archiveFirst":true,"mobileProjectViewsMirror":"https://testingcf.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@7129ef22ce59697dcf9f302ba1bb2cd3afd437b6/assets/index-B4cBenVn-pages-panda-mobile.js","scrollArtwork":{"path":"/__entries/home-scroll-posters.json?v=e0b2355ca874","digest":"e0b2355ca8743f5bb1bebd2083d29b58e32bc245cb9a70787378060a3ceffc3a","preferred":"https://testingcf.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@34cacb8e6dcf75f3b989c68a92c5dabb5e62a4ff/__entries/home-scroll-posters.json","reserve":"https://gcore.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@34cacb8e6dcf75f3b989c68a92c5dabb5e62a4ff/__entries/home-scroll-posters.json","size":339030,"hedgeDelay":850,"sameOriginHedge":1100},"safariIndividualFallbackDelay":2250,"androidIndividualFallbackDelay":2250}];
  const mobile=/iPhone|iPad|Android|Mobile/i.test(navigator.userAgent);
  const selected=variants[mobile&&variants.length===2?1:0];
  if(selected.mobileProjectViewsMirror)window.__portfolioMobileProjectViewsMirror=selected.mobileProjectViewsMirror;
  warmPortfolioScrollArtwork(selected.scrollArtwork);
  warmPortfolioScrollArtwork(selected.pandaField,'__portfolioEarlyPandaField');
  warmPortfolioMobileReference(selected.mobileReference);
  const serviceWorker=navigator.serviceWorker;
  if(selected.tqxHome&&innerWidth>820){
    void preparePortfolioTqxHome(selected.tqxHome);
    if(!serviceWorker?.controller)serviceWorker?.register('/_pages-worker.js',{scope:'/'}).catch(()=>{});
  }
  const hasArchive=selected.coldArchive&&typeof DecompressionStream==='function';
  let prepared=false;
  if(hasArchive){
    try{prepared=sessionStorage.getItem(selected.coldArchive.path)===selected.coldArchive.digest;}catch{}
  }
  const prioritizeArchive=hasArchive&&(prepared||selected.archiveFirst&&!serviceWorker?.controller);
  const transfer=hasArchive?new AbortController():null;
  const startIndividual=prioritizeArchive
    ? new Promise(resolve=>setTimeout(resolve,(navigator.userAgent.includes("Android")?selected.androidIndividualFallbackDelay:undefined)??(navigator.userAgent.includes("Safari")&&!/Chrom(?:e|ium)|Android/i.test(navigator.userAgent)?selected.safariIndividualFallbackDelay:undefined)??selected.individualFallbackDelay??5500))
    : Promise.resolve();
  const startingHead=document.head;
  const workerReady=new Promise(resolve=>{
    if(!serviceWorker||serviceWorker.controller||prioritizeArchive){resolve();return;}
    const finish=()=>{
      serviceWorker.removeEventListener('controllerchange',finish);
      resolve();
    };
    serviceWorker.addEventListener('controllerchange',finish,{once:true});
    serviceWorker.register('/_pages-worker.js',{scope:'/'}).catch(finish);
  });
  const transportReady=new Promise(resolve=>{
    const timer=setTimeout(resolve,2000);
    workerReady.then(()=>{clearTimeout(timer);resolve();});
  });
  window.__portfolioTransportReady=transportReady;
  const entryKey=new URL(selected.path,location.origin);
  entryKey.searchParams.set('entry-v',selected.digest.slice(0,16));
  const cachedEntry=startIndividual.then(()=>{
    transfer?.signal.throwIfAborted();
    return window.caches?caches.match(entryKey,{cacheName:"portfolio-original-entries-ccb0575970661f09"}).catch(()=>null):null;
  });
  window.__portfolioEntryDocument=cachedEntry.then(cached=>cached
      ? cached.arrayBuffer().then(bytes=>({bytes,cached:true}))
      : racePortfolioBytes(selected.path,selected.mirror,selected.digest,250,selected.pack,transfer?.signal))
    .then(({bytes,cached})=>{
      if(window.caches&&!cached){
        const original=new Response(bytes,{headers:{'Content-Type':'text/html; charset=utf-8'}});
        caches.open("portfolio-original-entries-ccb0575970661f09").then(cache=>cache.put(entryKey,original)).catch(()=>{});
      }
      return bytes;
    })
    .catch(()=>{
      transfer?.signal.throwIfAborted();
      return readPortfolioEntry(selected.path);
    })
    .then(bytes=>new TextDecoder().decode(bytes));
  window.__portfolioEntryDocument.catch(()=>{});
  if(selected.pandaFrame)preparePortfolioPandaFrame(selected.pandaFrame);
  if(selected.pandaScan)installPortfolioPandaScan(selected.pandaScan);
  if(selected.motionViewport)prepareMotionViewportClips(selected.motionViewport);
  if(selected.coldAssets?.length&&(!serviceWorker?.controller||hasArchive)){
    window.__portfolioColdAssets=startIndividual.then(()=>
      prepareColdAssets(selected.coldAssets,racePortfolioBytes,transfer?.signal));
    if(hasArchive){
      const startup=raceColdStartup(window.__portfolioEntryDocument,window.__portfolioColdAssets,
        selected.coldArchive,selected.coldAssets,racePortfolioBytes,verifyPortfolioBytes,transfer,
        prioritizeArchive?0:500);
      window.__portfolioEntryDocument=startup.then(delivery=>delivery.html);
      window.__portfolioColdAssets=startup.then(delivery=>delivery.assets);
      window.__portfolioEntryDocument.catch(()=>{});
      window.__portfolioColdAssets.catch(()=>{});
    }
  }
  if(selected.pandaScan)Promise.all([window.__portfolioEntryDocument,window.__portfolioPandaSource])
    .then(()=>window.__portfolioPandaScan(),()=>{});
  for(const url of selected.resources){
    if(prioritizeArchive)break;
    if(window.__portfolioColdAssets&&selected.coldAssets.some(asset=>asset.url===url))continue;
    const module=new URL(url,location.href).pathname.endsWith('.js');
    const element=document.createElement('link');
    element.href=url;
    element.crossOrigin='anonymous';
    element.fetchPriority='high';
    if(module){
      element.rel='modulepreload';
    }else{
      element.rel='preload';
      element.as='style';
    }
    startingHead.appendChild(element);
  }
})();
(async () => {
  function mount(html) {
  const ribbonArt = document.querySelector('style[data-home-ribbon-art]')?.outerHTML ?? '';
    const homeOpening = capturePortfolioHomeOpening();
    installPortfolioHomeDocument(carryPortfolioHomeOpening((html => {
  const firstPixels = "\u003cstyle data-first-pixels>#home :is(.name-reveal,.hero-status-badge,.blur-in) {\n  opacity: 1 !important;\n  transform: none !important;\n  filter: none !important;\n}\n\u003c/style>";
  const navigation = window.__portfolioNativeEntryHook
    ? '<script>' + window.__portfolioNativeEntryHook + '<' + '/script>' : '';
  const playback = navigation + '<script>' + window.__portfolioInlineVisualStarts + '<' + '/script>';
  const returning = location.pathname === '/' && (() => {
    try { return sessionStorage.getItem('portfolio-restore-entry') === '1' ||
                 performance.getEntriesByType('navigation')[0]?.type === 'back_forward'; }
    catch { return false; }
  })();
  const latin = ['6ee678c33f388dd7ba59', '60c06664b5a95c7de6cc', 'c940764593d0fe5d596b'];
  const fontHints = returning ? latin.map(name =>
    '<link rel="preload" as="font" type="font/woff2" crossorigin href="/original-font-delivery-06c9cb7421c1/' + name + '.woff2">'
  ).join('') : '';
  const arena = /^\/projects\/llm(?:\/|$)/.test(location.pathname)
    ? '<script defer src="/_pages-llm-exhibit-first-art.js"><' + '/script>' : '';
  return html.replace(/(<head(?:\s[^>]*)?>)/i, '$1' + '<script>' + tqxAuraReference + '<' + '/script>' + '<script>' + mobilePandaVisuals + '<' + '/script>' + ribbonArt + firstPixels + fontHints + arena + playback);
})(preparePortfolioEntryMarkup(html)), homeOpening));
    window.__portfolioAttachCardPrefetch?.();
  }

  try {
    if (window.__portfolioEntryDocument) {
      // Mount the selected original document at the existing address.
      const entry = window.__portfolioEntryDocument;
      delete window.__portfolioEntryDocument;
      const html = await entry;
      if (window.__portfolioColdAssets && await mountColdDocument(html, window.__portfolioColdAssets)) {
        delete window.__portfolioColdAssets;
        return;
      }
      await window.__portfolioTransportReady;
      mount(html);
      return;
    }
    if (!navigator.serviceWorker) throw new Error('Service workers unavailable');
    if (document.currentScript?.hasAttribute('data-fallback') &&
        !/^\/(hk(?:\/|$)|en(?:\/|$)|docs(?:\/|$)|agent_quant(?:\/|$)|tqx(?:-|\.|Api))/.test(location.pathname)) {
      throw new Error('Unknown entry');
    }
    await navigator.serviceWorker.register('/_pages-worker.js', { scope: '/' });
    await navigator.serviceWorker.ready;
    if (!navigator.serviceWorker.controller) {
      await new Promise(resolve => {
        navigator.serviceWorker.addEventListener('controllerchange', resolve, { once: true });
        if (navigator.serviceWorker.controller) resolve();
      });
    }
    const html = await fetch(location.href).then(response => {
      if (!response.ok) throw new Error('Entry request failed');
      return response.text();
    });
    mount(html);
  } catch {
    const link = document.createElement('a');
    link.href = 'https://e1fc82ea.zhangqinkang.pages.dev' + location.pathname + location.search + location.hash;
    link.textContent = '打开首发作品集';
    (document.body || document.documentElement).append(link);
  }
})();



async function readLiveArchive(archive, verify) {
  const pending = window.__portfolioLiveArchive;
  if (pending?.path !== archive.path) return null;
  try {
    const response = await pending.response;
    if (!response?.ok) return null;
    const bytes = await verify(await response.clone().arrayBuffer(), archive.digest);
    return {bytes,source:'parts'};
  } catch {
    return null;
  }
}
