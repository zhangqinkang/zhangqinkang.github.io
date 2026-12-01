(function () {
  const portfolioPreview = new URLSearchParams(location.search).has('portfolioPreview');
  const livePreviewOnly = portfolioPreview && new URLSearchParams(location.search).has('liveOnly');
  const chartPixelRatio = () => {
    const deviceRatio = Math.min(2, window.devicePixelRatio || 1);
    if (!portfolioPreview) return deviceRatio;
    // The desktop document is scaled into a small portfolio mockup. Allocate
    // for its displayed pixels, not a full 1920px monitor at phone Retina DPR.
    const frame = window.frameElement;
    const displayedScale = frame ? frame.getBoundingClientRect().width / Math.max(1, innerWidth) : 1;
    return Math.max(.5, Math.min(1, displayedScale * (window.devicePixelRatio || 1)));
  };
  const models = [
    { name: 'GPT-5.1', value: 1038742, color: '#70a090', logo: '/projects/llm/site/_nuxt/model_chatgpt5_2.Bf5yEw47.png' },
    { name: 'PandaAI TQ-1', value: 1029607, color: '#111111', logo: '/projects/llm/site/_nuxt/model_pandaTQ1_2.D7pBW2VY.png' },
    { name: 'Claude Sonnet4.5', value: 1017512, color: '#d07050', logo: '/projects/llm/site/_nuxt/model_claude_2.BD5WZWcf.png' },
    { name: 'Gemini 3 Pro', value: 1008571, color: '#8040e0', logo: '/projects/llm/site/_nuxt/model_gemini_2.BCmkpLlD.png' },
    { name: 'Grok 4', value: 998055, color: '#777777', logo: '/projects/llm/site/_nuxt/model_grok_2.CuMJXrdQ.png' },
    { name: 'DeepSeek-V3', value: 989726, color: '#4060e0', logo: '/projects/llm/site/_nuxt/model_deepseek_2.B5uqTDT7.png' },
    { name: 'Qwen3-235B-A22B', value: 980717, color: '#6060d8', logo: '/projects/llm/site/_nuxt/model_qwen_1.DLeaLVnZ.png' },
    { name: '松鼠 Quant', value: 972851, color: '#e07060', logo: '/projects/llm/site/competition/llm/assets/model-squirrel-quant.png' },
    { name: 'Doubao-Seed-1.6', value: 964847, color: '#6fa3e0', logo: '/projects/llm/site/_nuxt/model_Doubao_2.Dx2OoZ6E.png' }
  ];
  const footerModelExtras = [
    { name:'Kimi K2', value:956214, logo:'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"%3E%3Ccircle cx="20" cy="20" r="19" fill="%231a73e8"/%3E%3Ctext x="20" y="25" text-anchor="middle" font-family="Arial" font-size="14" fill="white"%3EK2%3C/text%3E%3C/svg%3E' },
    { name:'GLM-4.6', value:948632, logo:'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"%3E%3Ccircle cx="20" cy="20" r="19" fill="%2300a67e"/%3E%3Ctext x="20" y="25" text-anchor="middle" font-family="Arial" font-size="13" fill="white"%3EGLM%3C/text%3E%3C/svg%3E' },
    { name:'Llama 4', value:941508, logo:'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"%3E%3Ccircle cx="20" cy="20" r="19" fill="%23654ee8"/%3E%3Ctext x="20" y="25" text-anchor="middle" font-family="Arial" font-size="12" fill="white"%3EL4%3C/text%3E%3C/svg%3E' },
    { name:'Mistral Large', value:933781, logo:'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"%3E%3Ccircle cx="20" cy="20" r="19" fill="%23f28c28"/%3E%3Ctext x="20" y="25" text-anchor="middle" font-family="Arial" font-size="14" fill="white"%3EM%3C/text%3E%3C/svg%3E' }
  ];

  const tagged = (tag, className, scope) => {
    const node = document.createElement(tag);
    node.className = className;
    node.setAttribute(scope, '');
    return node;
  };

  const wireCompetitionPickers = scope => {
    scope?.querySelectorAll('.arena-competition-picker').forEach(picker => {
      if (picker.dataset.pickerReady === 'true') return;
      picker.dataset.pickerReady = 'true';
      picker.querySelectorAll('.arena-competition-options button').forEach(option => option.addEventListener('click', event => {
        event.preventDefault();
        const value = picker.querySelector('.arena-picker-value');
        if (value) value.textContent = option.dataset.value || option.textContent.trim();
        picker.querySelectorAll('.arena-competition-options button').forEach(item => item.classList.toggle('is-active', item === option));
        picker.removeAttribute('open');
        picker.dispatchEvent(new CustomEvent('arena:picker-change', { detail:{ value:value?.textContent || '' } }));
      }));
    });
  };

  const returnHome = event => { event?.preventDefault?.(); event?.stopImmediatePropagation?.(); window.open('https://design-ui-pandaai.pages.dev/', '_blank', 'noopener,noreferrer'); };
  const goToLogin = event => { event?.preventDefault?.(); event?.stopImmediatePropagation?.(); window.open('https://design-ui-pandaai.pages.dev/login?redirect=%2Fcompetition%2Fllm%2F', '_blank', 'noopener,noreferrer'); };

  const armReturnFrameGuard = () => {
    document.documentElement.classList.remove('llm-preboot');
  };

  window.addEventListener('pageshow', event => {
    if (!event.persisted) return;
    window.location.reload();
  });

  const closeInlineRules = () => {
    const container = document.querySelector('.llm-container');
    container?.classList.remove('rules-inline-active');
    document.querySelector('.rules-inline-view')?.remove();
    document.querySelectorAll('[data-rules-display]').forEach(node => {
      node.style.display = node.dataset.rulesDisplay;
      delete node.dataset.rulesDisplay;
    });
  };

  const openInlineRules = async () => {
    const wrapper = document.querySelector('.llm-wrapper');
    const container = document.querySelector('.llm-container');
    if (!wrapper || !container || wrapper.querySelector('.rules-inline-view')) return;

    let stylesheet = document.querySelector('link[data-rules-styles]');
    if (!stylesheet) {
      stylesheet = document.createElement('link');
      stylesheet.rel = 'stylesheet';
      stylesheet.href = '/projects/llm/site/competition/llm/rules/rules-overrides.css?v=20260822-live121';
      stylesheet.dataset.rulesStyles = 'true';
      document.head.appendChild(stylesheet);
    }

    const response = await fetch('/projects/llm/site/competition/llm/rules/index.html');
    const source = await response.text();
    const rulesPage = new DOMParser().parseFromString(source, 'text/html').querySelector('.rules-page');
    if (!rulesPage) return;

    document.querySelectorAll('.llm-wrapper > .llm-live, .llm-wrapper > .llm-leaderboard, .llm-wrapper > .llm-model, .llm-wrapper > .menu').forEach(node => {
      node.dataset.rulesDisplay = node.style.display;
      node.style.display = 'none';
    });
    const host = document.createElement('div');
    host.className = 'rules-inline-view';
    host.appendChild(document.importNode(rulesPage, true));
    wrapper.appendChild(host);
    const rulesBack = host.querySelector('.rules-back');
    rulesBack?.removeAttribute('onclick');
    rulesBack?.addEventListener('click', event => {
      event.preventDefault();
      closeInlineRules();
      window.scrollTo({ top: 0, behavior: 'auto' });
    });
    container.classList.add('rules-inline-active');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const installReturnLogic = () => {
    [...document.querySelectorAll('a,button,.link span')].filter(node => /前往官网|返回官网|官方网站/.test(node.textContent.trim())).forEach(node => {
      if (node.dataset.returnHomeReady === 'true') return;
      node.dataset.returnHomeReady = 'true';
      node.setAttribute('role', 'link');
      node.setAttribute('aria-label', '返回 PandaAI 首页并关闭当前标签页');
      node.addEventListener('click', returnHome, true);
    });
    document.querySelectorAll('.llm-navbar .nav-left .logo,.arena-mobile-brand').forEach(sourceLogo => {
      if (sourceLogo.dataset.returnHomeReady === 'true') return;
      let logo = sourceLogo;
      if (sourceLogo.matches('.llm-navbar .nav-left .logo')) {
        logo = sourceLogo.cloneNode(true);
        sourceLogo.replaceWith(logo);
      }
      logo.dataset.returnHomeReady = 'true';
      logo.setAttribute('role', 'link');
      logo.setAttribute('tabindex', '0');
      logo.setAttribute('aria-label', '返回 PandaAI 首页并关闭当前标签页');
      logo.addEventListener('click', returnHome, true);
      logo.addEventListener('keydown', event => {
        if (event.key === 'Enter' || event.key === ' ') returnHome(event);
      });
    });
    [...document.querySelectorAll('.nav-right .link span')].filter(node => /规则介绍/.test(node.textContent.trim())).forEach(node => {
      node.setAttribute('role', 'link');
      node.setAttribute('tabindex', '0');
      const openRules = event => {
        event.preventDefault();
        event.stopImmediatePropagation();
        openInlineRules();
      };
      node.addEventListener('click', openRules, true);
      node.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') openRules(event); });
    });
  };

  const mulberry32 = seed => () => {
    let t = seed += 0x6D2B79F5;
    t = Math.imul(t ^ t >>> 15, t | 1);
    t ^= t + Math.imul(t ^ t >>> 7, t | 61);
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };

  /* Extracted directly from the Lanhu source artwork's transparent 1100×602
     line layer.  The nine rows follow the same model/color order as `models`. */
  const lanhuLineYProfilesPreview = [
    [301,291,293,396,360,353,410,399,418,395,430,428,277,308,393,311,319,431,419,548,501,480,489,437,453,461,470,366,339,319,290,322,285,302,327,331,310,283,308,332,336,354,365,427,430,413,438,420,440,442,425,437,407,376,399,390,443,418,437,408],
    [301,272,274,362,330,322,305,295,311,292,321,319,261,286,330,290,295,347,251,286,276,256,253,220,234,234,177,130,108,52,23,55,37,38,58,61,68,61,82,102,105,120,129,147,150,136,157,142,158,160,146,177,164,139,158,149,190,173,148,71],
    [301,388,390,454,432,427,374,367,379,365,386,476,381,401,455,403,408,478,471,580,568,555,556,554,538,540,540,475,459,446,428,448,424,436,451,453,440,423,439,454,456,468,475,514,516,505,521,510,522,523,512,520,501,482,496,490,524,508,520,502],
    [301,348,350,436,406,399,382,372,387,368,397,395,336,362,406,365,371,423,327,362,352,332,329,296,310,310,253,206,184,128,99,131,113,114,134,137,144,137,158,178,181,196,205,223,226,212,233,218,234,236,222,253,240,215,234,225,266,249,224,147],
    [301,268,270,355,326,319,366,358,373,355,384,382,257,282,353,285,292,384,374,480,442,425,432,390,403,399,349,263,240,224,200,227,195,210,230,233,216,194,215,235,238,252,261,314,316,302,323,308,324,326,312,322,303,271,290,283,327,306,322,297],
    [301,318,284,270,315,325,322,348,344,360,335,362,345,252,274,331,283,317,346,339,402,392,368,388,355,466,416,330,307,291,267,294,262,277,297,300,283,261,282,302,304,320,328,381,383,369,390,375,391,393,379,389,364,338,358,350,394,373,389,364],
    [301,318,284,270,315,325,322,348,344,360,335,362,345,252,274,331,283,317,346,339,402,392,368,388,355,354,319,270,206,182,173,159,182,157,169,181,192,210,235,239,240,244,252,292,300,299,296,294,299,306,298,303,299,274,280,273,315,296,304,286],
    [301,338,343,422,394,387,434,425,439,422,451,453,322,349,420,352,358,452,448,497,513,485,499,489,472,477,484,397,375,358,335,361,330,345,365,368,351,328,349,369,372,387,396,448,451,437,458,443,459,461,446,457,431,406,425,417,462,440,456,432],
    [301,309,311,378,355,349,334,327,339,325,348,346,299,320,355,323,328,370,363,428,420,405,403,376,387,388,342,305,287,243,220,245,231,232,248,250,256,250,267,283,285,297,304,318,320,309,326,314,327,328,317,342,332,312,327,320,352,339,318,258]
  ];
  const lanhuLineProfileEncoded = 'LQEmASMBHQEkAVoBiAF/AWgBaQFjAX8BoQF+AZMBfAGmAYABhwGlAa4BtAGuAbMBLAEmATMBTgF8AWwBMgFIAUIBlAGwAaoBpQGfAf0BAgL+AfQB5gHSAd0B7wG5AbUBywG8AcQB0QHWAbcBcwF4AWIBQAFKATgBKwElASQBSgEsASIBLgEzAUABSQFBAVMBUgEkARsBGwEpATkBRgFPAVABUAFcAWIBYwF5AakBrAGuAa8BqQGhAagBtAGkAaQBpgG4AbcBuwG2AakBsAG3AaMBmAGaAXcBfAGPAY8BiAGuAbgByQGhAasBtQGoAZgBLQEaARABCwERAT0BZgFcAUoBSgFFAT0BNgEZASoBGAE6ARsBIQE6AUEBRgFBAUYBDgETAR0BNAFKAT4BHQEuASkBQAFYAToBCgHaAP8AJAEZAQ4BBQH5APYACgHjANYA6ADjAN0A1wCyAK0AhgCLAHkARQA9AC8AIwAKAB4APQAkAAYAJAAqADQAPAA2AEUATQA/AD0APQBIAFcAYQBpAGkAaQBzAHgAeQCEAJIAlACWAJcAkgCLAJAAmgCOAI4AjwCeAJ0AoQCcAJMAowCzAK0ApQCnAIoAjQCeAJ4AlwCzALwAxwCsAKwAkwBsAEcALQFiAYQBgAGFAacBwwG+AbABsAGsAZUBewFkAXEBYwF9AWYBagF9AYIBvgHeAeEBjAGIAZABogG+AbQBkAGeAZoBzgHeAdsB2AHUASUCQgI+AjYCLgIlAiUCMgIdAjQCHwIUAhQCHAIcAgkC3wHiAdQBvwHFAboBsQGuAa0BxQGyAawBtAG3Ab4BxAG/AcsBygGtAacBpwGwAboBwgHIAcgByAHQAdQB1AHiAQECAgIEAgQCAQL8AQACBwL+Af4B/wEKAgkCDAIJAgECBQIJAvwB9gH3AeEB5AHwAfAB7AEDAgoCFAL8AQICCAIAAvYBLQFKAVwBVwFdAYkBsAGoAZYBlGRAYoBgwFlAXYBZAGGAWgBbQGGAY0BkgGNAZIBXAFfAWkBgAGWAYoBaQF6AXUBjAGkAYYBVgEmAUsBcQFlAVoBUQFFAUIBVgEvASIBNAEvASkBIwH+APkA0gDXAMUAkQCJAHsAbwBWAGoAiQBwAFIAcAB2AIAAiACCAJEAmQCLAIkAiQCUAKMArQC1ALUAtQC/AMQAxQDQAN4A4ADiAOMA3gDXANwA5gDaANoA2wDqAOkA7QDoAN8A7wD/APkA8QDzANYA2QDqAOoA4wD/AAgBEwH4APgA3wC4AJMALQEXAQwBBwENATkBXwFYAUYBRgFBAVkBdAFYAWkBVwF5AVoBXwF4AYABhQGAAYUBEQEPARkBMAFWAUgBGQEqASUBagGAAX0BeAFzAcMBxQHCAboBrgGeAacBtgGJAYYBmAGLAZIBegFdAUMBCwEQAf4A4QDpANoAzwDLAMoA6QDQAMgA0gDWAOAA6ADiAPEA7wDJAMIAwgDNANsA5gDuAO4A7gD4APwA/gAQATgBOgE8AT0BNwEyATcBQQE0ATQBNgFEAUQBRwFCATgBPgFDATMBLQErAQ8BEgEiASIBHQE8AUQBUwExATkBQgE4ASkBLQExAT4BNAEdARIBDgEcAToBWAFGAT8BQQE/AVkBSgFTAU4BagFVAUsBXgFqAWYBWwFkAf0ACQEPASYBRQEiARMBGwEcAVIBWwFYAVQBbAGfAZABiAGCAXkBdQGEAWQBXQFsAWYBZgFRASgBDgHyAM4A1wDAAKsAugCoAJ4AoACrAKkAnQChAKUArAC0ALIAtwDFAMwA1gDiAPAA9gDsAPAA8ADwAPgA/AD8AAwBKQErASwBLgEhASYBKAErASYBJgEwATIBMgE3ASkBKwEvAS0BJgEhAQ8BCwEYARgBEAEnATkBOAEmASkBMAEpAR4BLQFBAVIBVAFWAX0BogGbAYoBjAGFAZwBuAGbAawBmAG6AZ4BogG7AcMByAHGAccBVgFSAVwBcwGZAYsBXAFtAWgBrQHEAcIBwQG/Ae0B+wEGAvgB6gHcAeoB9gHuAeEB2wHUAdUB4AHkAcoBkgGWAYQBaAFwAWEBVgFRAVABcAFWAU4BWAFcAWYBbwFoAXcBdgFPAUgBSAFUAWIBbAF0AXQBdAF+AYMBhAGWAb8BwQHDAcMBvwG4Ab0BxwG7AbsBvAHLAcoBzgHJAb8BxAHKAbkBsAGyAZUBmQGpAakBowHDAcsB2QG4AcAByQG+AbABLQExATUBMQE2AVgBdwFxAWMBYwFfAVkBVAE8AUkBOwFWAT4BQgFWAVwBYAFcAV8BNAE3AT8BUwFjAVoBPwFNAUkBWwFuAXABbAFoAZQBsAGoAZ8BmQGPAYwBnAF+AXMBgQF9AXkBdAFXAVMBNAE4ASkBAAH6AO8A5gDSAOEA+gDmAM8A5wDrAPQA+gD0AAABBwH8APoA+gADAQ4BFwEdAR0BHQElASkBKgEyAT0BPwFAAUEBPwE4ATwBRAE6AToBOwFHAUYBSQFHAT4BSgFYAVMBTAFOATcBOgFHAUcBQQFXAV4BaAFSAVIBPgEfAQIB';
  const lanhuLineProfileChunks = [
    'LQEmASMBHQEkAVoBiAF/AWgBaQFjAX8BoQF+AZMBfAGmAYABhwGlAa4BtAGuAbMBLAEmATMBTgF8AWwBMgFIAUIBlAGwAaoBpQGfAf0BAgL+AfQB5gHSAd0B7wG5AbUBywG8AcQB0QHWAbcBcwF4AWIBQAFKATgBKwElASQBSgEsASIBLgEzAUABSQFBAVMBUgEkARsBGwEpATkBRgFPAVABUAFcAWIBYwF5AakBrAGuAa8BqQGhAagBtAGkAaQBpgG4AbcBuwG2AakBsAG3AaMBmAGaAXcBfAGPAY8BiAGuAbgByQGhAasBtQGoAZgB',
    'LQEaARABCwERAT0BZgFcAUoBSgFFAT0BNgEZASoBGAE6ARsBIQE6AUEBRgFBAUYBDgETAR0BNAFKAT4BHQEuASkBQAFYAToBCgHaAP8AJAEZAQ4BBQH5APYACgHjANYA6ADjAN0A1wCyAK0AhgCLAHkARQA9AC8AIwAKAB4APQAkAAYAJAAqADQAPAA2AEUATQA/AD0APQBIAFcAYQBpAGkAaQBzAHgAeQCEAJIAlACWAJcAkgCLAJAAmgCOAI4AjwCeAJ0AoQCcAJMAowCzAK0ApQCnAIoAjQCeAJ4AlwCzALwAxwCsAKwAkwBsAEcA',
    'LQFiAYQBgAGFAacBwwG+AbABsAGsAZUBewFkAXEBYwF9AWYBagF9AYIBvgHeAeEBjAGIAZABogG+AbQBkAGeAZoBzgHeAdsB2AHUASUCQgI+AjYCLgIlAiUCMgIdAjQCHwIUAhQCHAIcAgkC3wHiAdQBvwHFAboBsQGuAa0BxQGyAawBtAG3Ab4BxAG/AcsBygGtAacBpwGwAboBwgHIAcgByAHQAdQB1AHiAQECAgIEAgQCAQL8AQACBwL+Af4B/wEKAgkCDAIJAgECBQIJAvwB9gH3AeEB5AHwAfAB7AEDAgoCFAL8AQICCAIAAvYB',
    'LQFKAVwBVwFdAYkBsAGoAZYBlgGRAYoBgwFlAXYBZAGGAWgBbQGGAY0BkgGNAZIBXAFfAWkBgAGWAYoBaQF6AXUBjAGkAYYBVgEmAUsBcQFlAVoBUQFFAUIBVgEvASIBNAEvASkBIwH+APkA0gDXAMUAkQCJAHsAbwBWAGoAiQBwAFIAcAB2AIAAiACCAJEAmQCLAIkAiQCUAKMArQC1ALUAtQC/AMQAxQDQAN4A4ADiAOMA3gDXANwA5gDaANoA2wDqAOkA7QDoAN8A7wD/APkA8QDzANYA2QDqAOoA4wD/AAgBEwH4APgA3wC4AJMA',
    'LQEXAQwBBwENATkBXwFYAUYBRgFBAVkBdAFYAWkBVwF5AVoBXwF4AYABhQGAAYUBEQEPARkBMAFWAUgBGQEqASUBagGAAX0BeAFzAcMBxQHCAboBrgGeAacBtgGJAYYBmAGLAZIBegFdAUMBCwEQAf4A4QDpANoAzwDLAMoA6QDQAMgA0gDWAOAA6ADiAPEA7wDJAMIAwgDNANsA5gDuAO4A7gD4APwA/gAQATgBOgE8AT0BNwEyATcBQQE0ATQBNgFEAUQBRwFCATgBPgFDATMBLQErAQ8BEgEiASIBHQE8AUQBUwExATkBQgE4ASkB',
    'LQExAT4BNAEdARIBDgEcAToBWAFGAT8BQQE/AVkBSgFTAU4BagFVAUsBXgFqAWYBWwFkAf0ACQEPASYBRQEiARMBGwEcAVIBWwFYAVQBbAGfAZABiAGCAXkBdQGEAWQBXQFsAWYBvAGgAYYBTgFTAUEBJAEsAR0BEgEOAQ0BLAETAQsBFQEZASQBKwElATQBMgEMAQUBBQEQAR4BKQEwATABMAE7AUABQQFUAXsBfQF/AYABewF1AXoBhAF3AXcBeQGHAYcBigGGAXsBgQGGAXYBbQFuAVIBVQFmAWYBYAF/AYcBlgF0AXwBhQF7AWwB',
    'LQExAT4BNAEdARIBDgEcAToBWAFGAT8BQQE/AVkBSgFTAU4BagFVAUsBXgFqAWYBWwFkAf0ACQEPASYBRQEiARMBGwEcAVIBWwFYAVQBbAGfAZABiAGCAXkBdQGEAWQBXQFsAWYBZgFRASgBDgHyAM4A1wDAAKsAugCoAJ4AoACrAKkAnQChAKUArAC0ALIAtwDFAMwA1gDiAPAA9gDsAPAA8ADwAPgA/AD8AAwBKQErASwBLgEhASYBKAErASYBJgEwATIBMgE3ASkBKwEvAS0BJgEhAQ8BCwEYARgBEAEnATkBOAEmASkBMAEpAR4B',
    'LQFBAVIBVAFWAX0BogGbAYoBjAGFAZwBuAGbAawBmAG6AZ4BogG7AcMByAHGAccBVgFSAVwBcwGZAYsBXAFtAWgBrQHEAcIBwQG/Ae0B+wEGAvgB6gHcAeoB9gHuAeEB2wHUAdUB4AHkAcoBkgGWAYQBaAFwAWEBVgFRAVABcAFWAU4BWAFcAWYBbwFoAXcBdgFPAUgBSAFUAWIBbAF0AXQBdAF+AYMBhAGWAb8BwQHDAcMBvwG4Ab0BxwG7AbsBvAHLAcoBzgHJAb8BxAHKAbkBsAGyAZUBmQGpAakBowHDAcsB2QG4AcAByQG+AbAB',
    'LQExATUBMQE2AVgBdwFxAWMBYwFfAVkBVAE8AUkBOwFWAT4BQgFWAVwBYAFcAV8BNAE3AT8BUwFjAVoBPwFNAUkBWwFuAXABbAFoAZQBsAGoAZ8BmQGPAYwBnAF+AXMBgQF9AXkBdAFXAVMBNAE4ASkBAAH6AO8A5gDSAOEA+gDmAM8A5wDrAPQA+gD0AAABBwH8APoA+gADAQ4BFwEdAR0BHQElASkBKgEyAT0BPwFAAUEBPwE4ATwBRAE6AToBOwFHAUYBSQFHAT4BSgFYAVMBTAFOATcBOgFHAUcBQQFXAV4BaAFSAVIBPgEfAQIB'
  ];
  const lanhuExtractedLineYProfiles = lanhuLineProfileChunks.map(encoded => {
    const bytes = Uint8Array.from(atob(encoded), char => char.charCodeAt(0));
    const view = new DataView(bytes.buffer);
    return Array.from({ length:120 }, (_, pointIndex) => view.getInt16(pointIndex * 2, true));
  });
  const lanhuLineYProfiles = [
    lanhuExtractedLineYProfiles[1],
    lanhuExtractedLineYProfiles[3],
    lanhuExtractedLineYProfiles[2],
    lanhuExtractedLineYProfiles[0],
    ...lanhuExtractedLineYProfiles.slice(4)
  ];
  const sourceValueFromY = sourceY => 1000000 - (sourceY - 301) * 160000 / 602;
  const endpointOffsetAt = () => 0;
  const desktopStartConcentrationAt = naturalValue => naturalValue;
  const paths = lanhuLineYProfiles.map(profile => profile.map(sourceValueFromY));
  const shouldRenderCurvePoint = (compact, index, length) => {
    if (!compact || index === 0 || index === length - 1) return true;
    const earlySectionEnd = Math.floor((length - 1) * .4);
    return index >= earlySectionEnd || index % 4 === 0;
  };
  const drawChart = (canvas, focusCanvas, markers, tick, hoveredModel, currency, hiddenModels) => {
    markers.forEach((marker, index) => {
      const hidden = hiddenModels.has(index);
      if (marker && marker.hidden !== hidden) marker.hidden = hidden;
    });
    const box = canvas.getBoundingClientRect();
    const ratio = chartPixelRatio();
    const width = Math.max(320, box.width), height = Math.max(260, box.height);
    const pixelWidth = Math.round(width * ratio), pixelHeight = Math.round(height * ratio);
    if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) { canvas.width = pixelWidth; canvas.height = pixelHeight; }
    const ctx = canvas.getContext('2d');
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.clearRect(0, 0, width, height);
    ctx.setLineDash([]);
    if (focusCanvas.width !== pixelWidth || focusCanvas.height !== pixelHeight) { focusCanvas.width = pixelWidth; focusCanvas.height = pixelHeight; }
    const focusCtx = focusCanvas.getContext('2d');
    focusCtx.setTransform(ratio, 0, 0, ratio, 0, 0);
    focusCtx.clearRect(0, 0, width, height);
    focusCtx.setLineDash([]);
    const compact = width < 600;
    const desktopFan = true;
    const firstVisibleMarker = compact ? markers.find(marker => marker && !marker.hidden) : null;
    const firstVisibleAvatar = firstVisibleMarker?.querySelector('img');
    const mobileAvatarCenterX = firstVisibleMarker
      ? firstVisibleMarker.offsetLeft + (firstVisibleAvatar?.offsetLeft || 0) + (firstVisibleAvatar?.offsetWidth || 28) / 2
      : width - 105;
    const left = compact ? 68 : 94, right = compact ? Math.max(82, width - mobileAvatarCenterX) : 120, gridRight = compact ? 15 : 18, top = compact ? 76 : 62, bottom = compact ? 42 : 42;
    const yLabelLeft = compact ? 16 : 27;
    const yLabelDotX = compact ? 61 : 87;
    const graphW = width - left - right, graphH = height - top - bottom;
    ctx.font = compact ? '12px PuHuiTi_Regular, sans-serif' : '10px fusion-pixel, sans-serif';
    ctx.strokeStyle = 'rgba(0,0,0,.07)'; ctx.fillStyle = '#111'; ctx.lineWidth = 1;
    const yDivisions = compact ? 3 : 6;
    for (let i = 0; i <= yDivisions; i++) {
      const y = top + graphH * i / yDivisions;
      const axisValue = compact ? (30 - i * 10) : (108 - i * 4);
      ctx.beginPath(); ctx.moveTo(left, y); ctx.lineTo(width - gridRight, y); ctx.stroke();
      const axisLabel = currency === '%'
        ? ((axisValue - 100) > 0 ? '+' : '') + (axisValue - 100) + '%'
        : (i === yDivisions ? currency + (compact ? '0' : '0.00') : compact ? currency + axisValue + 'k' : currency + '13,123,00');
      ctx.fillStyle = '#111';
      ctx.textAlign = 'left';
      ctx.fillText(axisLabel, yLabelLeft, y + (compact ? 4 : 3));
      ctx.beginPath(); ctx.arc(yLabelDotX, y, compact ? 1.6 : 1.7, 0, Math.PI * 2); ctx.fill();
    }
    ctx.textAlign = 'left';
    const xDivisions = compact ? 1 : 6;
    for (let i = 0; i <= xDivisions; i++) {
      const x = left + graphW * i / xDivisions;
      ctx.beginPath(); ctx.arc(x, top + graphH + 7, compact ? 1.6 : 1.7, 0, Math.PI * 2); ctx.fillStyle = '#111'; ctx.fill();
      ctx.fillStyle = '#111';
      ctx.font = '10px fusion-pixel, sans-serif';
      if (compact) ctx.fillText('11/20 13:15', x - (i ? 17 : 14), top + graphH + 24);
      else {
        ctx.fillText('2025/11/20', x - 27, top + graphH + 24);
        ctx.fillText('13:15', x + 31, top + graphH + 24);
      }
    }
    const markerPositions = [];
    const modelDrawOrder = models.map((_, index) => index).filter(index => index !== hoveredModel);
    if (hoveredModel !== null) modelDrawOrder.push(hoveredModel);
    modelDrawOrder.forEach(modelIndex => {
      const model = models[modelIndex];
      const marker = markers[modelIndex];
      const isHidden = hiddenModels.has(modelIndex);
      if (isHidden) return;
      ctx.beginPath();
      const liveOffset = Math.sin(tick / 1450 + modelIndex * 1.7) * 520;
      const floatY = Math.sin(tick / 720 + modelIndex * 1.13) * (compact ? 5.5 : 3.5);
      let lastY = 0;
      paths[modelIndex].forEach((rawValue, i) => {
        const naturalValue = rawValue + endpointOffsetAt(modelIndex, i);
        const value = desktopStartConcentrationAt(naturalValue, modelIndex, i, desktopFan);
        const x = left + graphW * i / (paths[modelIndex].length - 1);
        const endBlend = Math.pow(i / (paths[modelIndex].length - 1), 8);
        const y = top + graphH * (1080000 - value) / 160000 + floatY * endBlend;
        lastY = y;
        if (i === 0) ctx.moveTo(x, y);
        else if (shouldRenderCurvePoint(compact, i, paths[modelIndex].length)) ctx.lineTo(x, y);
      });
      const focused = hoveredModel === modelIndex;
      const hasFocus = hoveredModel !== null;
      ctx.strokeStyle = model.color;
      ctx.lineWidth = compact ? (focused ? 1.6 : 1.1) : (focused ? 2.35 : 1.25);
      ctx.globalAlpha = hasFocus ? (focused ? 1 : .11) : .82;
      ctx.lineJoin = 'miter';
      ctx.lineCap = 'round';
      ctx.setLineDash(compact ? [1, 2] : []);
      ctx.stroke();
      if (marker) {
        const avatar = marker.querySelector('img');
        const avatarCenterOffset = (avatar?.offsetTop || 0) + (avatar?.offsetHeight || 32) / 2;
        const price = currency === '%'
          ? ((((model.value + liveOffset) / 1000000 - 1) * 100) >= 0 ? '+' : '') + (((model.value + liveOffset) / 1000000 - 1) * 100).toFixed(2) + '%'
          : Math.round(model.value + liveOffset).toLocaleString('zh-CN');
        markerPositions.push({ marker, avatar, modelIndex, endY: lastY, price, focused, hasFocus, top: Math.max(top - 5, Math.min(top + graphH - 30, lastY - avatarCenterOffset)) });
      }
    });
    const minMarkerTop = top - 5;
    const maxMarkerTop = top + graphH - 30;
    markerPositions.forEach(item => {
      item.top = Math.max(minMarkerTop, Math.min(maxMarkerTop, item.top));
      const { marker } = item;
      marker.style.top = item.top + 'px';
      marker.style.left = (left + graphW - 18) + 'px';
      const currencyNode = marker.querySelector('.price span');
      const currencyText = currency === '%' ? '' : currency;
      if (currencyNode.textContent !== currencyText) currencyNode.textContent = currencyText;
      const priceNode = marker.querySelector('.price strong');
      if (priceNode.textContent !== item.price) priceNode.textContent = item.price;
      marker.classList.toggle('is-hover-focus', item.focused);
      marker.classList.toggle('is-hover-muted', item.hasFocus && !item.focused);
    });
    markerPositions.forEach(item => {
      const { avatar, marker } = item;
      item.anchorX = marker.offsetLeft + (avatar?.offsetLeft || 0) + (avatar?.offsetWidth || 32) / 2;
      item.anchorY = item.top + (avatar?.offsetTop || 0) + (avatar?.offsetHeight || 32) / 2;
    });
    markerPositions.forEach(item => {
      const avatarAnchorX = item.anchorX;
      const avatarCenterY = item.anchorY;
      item.marker.dataset.curveEndX = (left + graphW).toFixed(2);
      item.marker.dataset.curveEndY = item.endY.toFixed(2);
      item.marker.dataset.lineAnchorX = avatarAnchorX.toFixed(2);
      item.marker.dataset.lineAnchorY = avatarCenterY.toFixed(2);
      const focused = hoveredModel === item.modelIndex;
      const hasFocus = hoveredModel !== null;
      ctx.beginPath();
      ctx.moveTo(left + graphW, item.endY);
      ctx.lineTo(avatarAnchorX, avatarCenterY);
      ctx.strokeStyle = models[item.modelIndex].color;
      ctx.lineWidth = compact ? (focused ? 1.6 : 1.1) : (focused ? 2.35 : 1.25);
      ctx.globalAlpha = hasFocus ? (focused ? 1 : .11) : .82;
      ctx.setLineDash(compact ? [1, 2] : []);
      ctx.stroke();
    });
    if (hoveredModel !== null && !hiddenModels.has(hoveredModel)) {
      const model = models[hoveredModel];
      const floatY = Math.sin(tick / 720 + hoveredModel * 1.13) * (compact ? 5.5 : 3.5);
      let lastY = 0;
      focusCtx.beginPath();
      paths[hoveredModel].forEach((rawValue, i) => {
        const naturalValue = rawValue + endpointOffsetAt(hoveredModel, i);
        const value = desktopStartConcentrationAt(naturalValue, hoveredModel, i, desktopFan);
        const x = left + graphW * i / (paths[hoveredModel].length - 1);
        const endBlend = Math.pow(i / (paths[hoveredModel].length - 1), 8);
        const y = top + graphH * (1080000 - value) / 160000 + floatY * endBlend;
        lastY = y;
        if (i === 0) focusCtx.moveTo(x, y);
        else if (shouldRenderCurvePoint(compact, i, paths[hoveredModel].length)) focusCtx.lineTo(x, y);
      });
      focusCtx.strokeStyle = model.color;
      focusCtx.lineWidth = compact ? 1.8 : 2.8;
      focusCtx.lineJoin = 'miter';
      focusCtx.lineCap = 'round';
      focusCtx.setLineDash(compact ? [1, 2] : []);
      focusCtx.stroke();
      const focusedMarker = markerPositions.find(item => item.modelIndex === hoveredModel);
      if (focusedMarker) {
        focusCtx.beginPath();
        focusCtx.moveTo(left + graphW, lastY);
        focusCtx.lineTo(focusedMarker.anchorX, focusedMarker.anchorY);
        focusCtx.strokeStyle = model.color;
        focusCtx.lineWidth = compact ? 1.8 : 2.8;
        focusCtx.setLineDash(compact ? [1, 2] : []);
        focusCtx.stroke();
      }
    }
    ctx.globalAlpha = 1;
  };

  const installChart = () => {
    const chart = document.querySelector('.left-section > .chart-container > .chart');
    if (!chart || chart.querySelector('.arena-chart-fallback')) return;
    chart.style.position = 'relative';
    const fallback = document.createElement('div'); fallback.className = 'arena-chart-fallback';
    const canvas = document.createElement('canvas'); canvas.setAttribute('aria-label', '大模型账户权益实时走势'); fallback.appendChild(canvas);
    const focusCanvas = document.createElement('canvas'); focusCanvas.className = 'arena-chart-focus-layer'; focusCanvas.setAttribute('aria-hidden', 'true'); fallback.appendChild(focusCanvas);
    const title = document.createElement('div'); title.className = 'arena-chart-title'; title.textContent = '全部账户权益'; fallback.appendChild(title);
    const tools = document.createElement('div'); tools.className = 'arena-chart-tools'; tools.innerHTML = '<button type="button" class="arena-currency is-active" aria-label="按金额查看" aria-pressed="true">¥</button><button type="button" class="arena-currency" aria-label="按收益率查看" aria-pressed="false">%</button>'; fallback.appendChild(tools);
    const ranges = document.createElement('div'); ranges.className = 'arena-chart-ranges'; ranges.innerHTML = '<button type="button" class="is-active">ALL</button><button type="button">72h</button>'; fallback.appendChild(ranges);
    const fullscreenToggle = document.createElement('button');
    fullscreenToggle.type = 'button'; fullscreenToggle.className = 'arena-fullscreen-toggle'; fullscreenToggle.setAttribute('aria-label', '全屏查看图表');
    const fullscreenIcon = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAADeklEQVR4nO2aS47UQAyGf2d6GGABEhJrFuy5AVyAA3AOdmxYcAC2HAex5CQjJKRBPAam6U4bucpOKul0Mpmu6mHAnxSl05WU62FXJbYBx3Ecx3Ecx/kvofFCWssdzBzvlFO41nLSIiJi8DkY9zM0aMUUam7/M0EtdrGY6sMUi/FiJhNFctZBSJoRhcfW7dWQhCodYWLudx4DLSk1AGikhDN35Sdjkqvz3V5J55NL0YS2LZxFJk2U1wMPbBg4xmGRiVpaA0QbdWCqfTWvmrpBBj2VwMAGh6ediNB5ymhvE2yb3/XQnYiuaZQTCtRyqPodqyreBrCWgwg/Coq/F2TE45fKl+OhaoQcXHQR5K6BrfS8tr8ZtMi0GA+xUXOHyjP5y2xbAC5jAturTNiWww/mrUUyI3WQLaPQNXldg/KsAouxQhvp3mjLthye0waudJ34Cez/IiQzrXJlco4G1iDZhbLpQDVWaCLGxpo51GFHljZJ523PH+DYiugQGiC02+42yZtxru1x6g3nqJ2ZRHoBSM+3LnFPUFddqGSR/D5T1m/dacSMbjQ1KGydsm1dHiLbbm2lPxhV9hrjtjFPL+1rZ7fdF2ORub4nosbMwQzm8JiBi6HPPsdxHMdxHMcpA2WtjOg9M4vf7huA5zMe/aDu9s8AXuAGU8tBhIsZz1Ti+MS/8DVIV1MpmfngAJIYI/6yr8FXiN/2ct/bHfe80X6fssw8YwnG+cx2nDGLGzw4g14DOAHwZYfMuwBeqswzAO9QkBogUc2dKk3U+Oi/5hBo5qAOkiEeEVG2uEA10RhI4HssEtUEcjMtqNHTHKraVd9S3Aa5rGUx1RgN/aaeCpH8DMAdXe2rKcfpXBK/yFONBomv8KP+J2rfyVkoSZ2ExgwKPryo+nNtfQ4nITQX5aTO0gfJblPWBIQkNNVLYGhSJkoRw2JxotN2Nl7qHA60arQFamc9+94kaloyVC5dD1J6CRifcgqhifKwEkdTawyunogVlECEdxytSfiscIIEzAyu1WF7ZBqZRKtw0Bwhan9XugP0Q4dyPecVeAjS/AOrc9OZqF7O0IFNAFOhuHNNatiXjsyhNDl7BQgmYJlqJXOE0NM7u0xVMhdJ55rrrXiJvHQMxO1L5QixBa762XJSoL/llCVZwqqMb6Fbn1diEpY14jiO4ziO4zgOrswfwrM2ZmaXQN4AAAAASUVORK5CYII=";
    fullscreenToggle.innerHTML = '<img src="' + fullscreenIcon + '" alt="">'; fallback.appendChild(fullscreenToggle);
    const comments = ['GPT-5.1 突破日内高点', 'Claude 的回撤控制很稳', 'Gemini 正在加仓科技板块', 'DeepSeek 刚刚反手做多', 'PandaAI TQ-1 追上来了', '这轮波动率突然放大', 'Grok 4 的仓位很激进', 'Qwen 的组合分散度不错', '松鼠 Quant 的风控开始收紧', 'Doubao 正在减持高波动仓位', 'GPT-5.1 连续三笔交易获利', 'Claude 捕捉到了趋势反转', 'Gemini 的多头仓位开始兑现', 'DeepSeek 当前回撤全场最低', '成交量突然放大，注意节奏', '模型之间的权益差距缩小了', 'PandaAI TQ-1 调整了止损位置', 'Grok 4 正在扩大趋势仓位', 'Qwen 的回撤修复速度很快', '松鼠 Quant 刚刚完成调仓', '科技板块动量仍然强劲', 'GPT-5.1 的胜率继续领先', 'Claude 本轮交易已经止盈', 'DeepSeek 的组合波动最低', 'NVDA 再次刷新分时高点', 'Claude 正在降低组合相关性', 'Gemini 捕捉到新的动量信号', 'DeepSeek 的现金仓位很充足', 'PandaAI TQ-1 切换到防守模式', 'Grok 4 刚刚完成一轮加仓', 'Qwen 的行业配置更均衡了', '松鼠 Quant 正在锁定利润', 'Doubao 的回撤开始修复', 'GPT-5.1 继续领跑收益榜', 'Claude 的止盈执行很果断', 'Gemini 正在观察成交量变化', 'DeepSeek 持仓波动保持稳定', '多模型收益曲线再次交汇', '市场情绪正在快速回暖', 'PandaAI TQ-1 出现新的买点', 'Grok 4 的趋势判断很坚决', 'Qwen 刚刚降低了杠杆水平', '松鼠 Quant 的仓位更加分散', 'Doubao 正在等待二次确认', 'GPT-5.1 的风险收益比领先', 'Claude 本轮调仓已经完成', 'Gemini 的科技仓位继续盈利', 'DeepSeek 再次守住回撤区间'];
    const danmaku = document.createElement('div'); danmaku.className = 'arena-danmaku chart-bullet-playback'; danmaku.setAttribute('data-v-767925a2', '');
    const danmakuRandom = mulberry32(20260816);
    const initiallyLiked = new Set();
    let laneTops = [];
    let laneDurations = [];
    let lanePhases = [];
    let itemsPerLane = 4;
    let mobileTrackMode = false;
    let bulletLayoutSignature = '';
    const setBulletLanePaused = (item, paused) => {
      const lane = item.dataset.lane;
      if (lane == null) return;
      const mobileRow = item.closest('.bullet-row.is-mobile-track');
      if (mobileRow) {
        mobileRow.style.animationPlayState = paused ? 'paused' : '';
        return;
      }
      danmaku.querySelectorAll('.bullet-item[data-lane="' + lane + '"]').forEach(laneItem => {
        laneItem.style.animationPlayState = paused ? 'paused' : '';
      });
    };
    const toggleBulletLike = item => {
      const likes = item.querySelector('.bullet-likes');
      if (!likes) return;
      const liked = !item.classList.contains('is-liked');
      const baseLikes = Number(likes.dataset.baseLikes || 0);
      item.classList.toggle('is-liked', liked);
      item.setAttribute('aria-pressed', String(liked));
      item.setAttribute('aria-label', item.querySelector('.bullet-text').textContent + (liked ? '，已点赞' : '，点赞'));
      likes.textContent = (liked ? '♥ ' : '♡ ') + (baseLikes + (liked ? 1 : 0));
    };
    const alignMobileLikedPhases = () => requestAnimationFrame(() => {
      const likedRows = [...danmaku.querySelectorAll('.bullet-row.is-mobile-track')].filter(row => row.querySelector('.bullet-item.is-liked'));
      if (likedRows.length < 2) return;
      const likedDuration = 30;
      likedRows.forEach((row, likedIndex) => {
        const firstSet = row.querySelector('.mobile-track-set');
        const likedItem = firstSet?.querySelector('.bullet-item.is-liked');
        if (!firstSet || !likedItem) return;
        const loopGap = parseFloat(getComputedStyle(row).columnGap || getComputedStyle(row).gap) || 0;
        const loopDistance = firstSet.offsetWidth + loopGap;
        if (!loopDistance) return;
        const likedCoordinate = likedItem.offsetLeft / loopDistance;
        const targetCoordinate = .1 + likedIndex * .5;
        const progress = ((likedCoordinate - targetCoordinate) % 1 + 1) % 1;
        row.style.setProperty('--duration', likedDuration + 's');
        row.style.setProperty('--delay', (-progress * likedDuration) + 's');
      });
    });
    const appendBullet = spec => {
      const { comment, index, top, phase, opacity, duration, sequence } = spec;
      const row = spec.row || tagged('div', 'bullet-row', 'data-v-767925a2');
      if (!spec.row) {
        row.style.top = top + '%';
        row.dataset.lane = String(spec.lane);
        row.dataset.sequence = String(sequence);
      }
      const item = tagged('div', 'bullet-item', 'data-v-767925a2');
      item.dataset.bulletIndex = String(index);
      item.dataset.lane = String(spec.lane);
      item.dataset.sequence = String(sequence);
      item.setAttribute('role', 'button');
      item.setAttribute('tabindex', '0');
      item.style.setProperty('--duration', duration + 's');
      let sequenceProgress = sequence / itemsPerLane;
      if (!mobileTrackMode) {
        const travelDistance = window.innerWidth + 360;
        const minimumGapProgress = Math.min(1 / itemsPerLane, 235 / travelDistance);
        const flexibleGapProgress = Math.max(0, 1 - minimumGapProgress * itemsPerLane);
        const horizontalGapWeights = Array.from({ length: itemsPerLane }, (_, gap) => {
          const hash = Math.sin((spec.lane + 1) * 19.193 + (gap + 1) * 41.731) * 43758.5453;
          const fraction = hash - Math.floor(hash);
          return .12 + fraction * fraction * 2.8;
        });
        const horizontalGapWeightTotal = horizontalGapWeights.reduce((sum, weight) => sum + weight, 0);
        sequenceProgress = horizontalGapWeights.slice(0, sequence).reduce(
          (progress, weight) => progress + minimumGapProgress + flexibleGapProgress * weight / horizontalGapWeightTotal,
          0
        );
      }
      item.style.setProperty('--delay', (-(sequenceProgress * duration) - phase) + 's');
      item.style.opacity = '1';
      const text = tagged('span', 'bullet-text', 'data-v-767925a2'); text.textContent = comment;
      const baseLikes = 12 + index * 7;
      const liked = initiallyLiked.has(index);
      item.classList.toggle('is-liked', liked);
      item.setAttribute('aria-pressed', String(liked));
      item.setAttribute('aria-label', comment + (liked ? '，已点赞' : '，点赞'));
      const likes = tagged('span', 'bullet-likes', 'data-v-767925a2');
      likes.dataset.baseLikes = String(baseLikes);
      likes.textContent = (liked ? '♥ ' : '♡ ') + (baseLikes + (liked ? 1 : 0));
      item.append(text, likes); row.appendChild(item);
      if (!spec.row) danmaku.appendChild(row);
      item.addEventListener('pointerdown', event => {
        if (event.button !== 0) return;
        event.preventDefault();
        setBulletLanePaused(item, true);
        item.setPointerCapture?.(event.pointerId);
        toggleBulletLike(item);
      });
      const resumeBulletLane = event => {
        setBulletLanePaused(item, false);
        if (event?.pointerId != null && item.hasPointerCapture?.(event.pointerId)) item.releasePointerCapture(event.pointerId);
      };
      item.addEventListener('pointerup', resumeBulletLane);
      item.addEventListener('pointercancel', resumeBulletLane);
      item.addEventListener('lostpointercapture', () => setBulletLanePaused(item, false));
      item.addEventListener('keydown', event => {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        event.preventDefault();
        toggleBulletLike(item);
      });
    };
    const renderBulletDensity = () => {
      const bounds = chart.getBoundingClientRect();
      const chartWidth = Math.max(320, bounds.width || window.innerWidth);
      const chartHeight = Math.max(320, bounds.height || window.innerHeight * .62);
      const isMobile = chartWidth <= 820;
      const bulletHeight = 34;
      const mobileDanmakuHeight = Math.max(bulletHeight, chartHeight - 120);
      const desktopDanmakuHeight = Math.max(bulletHeight, chartHeight - 172);
      const availableHeight = Math.max(212, chartHeight - 108);
      const safeLaneCount = isMobile
        ? Math.max(1, Math.floor((mobileDanmakuHeight - bulletHeight) / 52) + 1)
        : Math.max(5, Math.floor((desktopDanmakuHeight - bulletHeight - 20) / 54) + 1);
      const laneCount = isMobile ? Math.min(6, safeLaneCount) : Math.min(16, safeLaneCount);
      const nextItemsPerLane = isMobile
        ? 6
        : Math.max(4, Math.round((window.innerWidth + 360) / 250));
      const signature = (isMobile ? 'mobile:' : 'desktop:') + laneCount + 'x' + nextItemsPerLane + ':' + Math.round(chartWidth / 24);
      if (signature === bulletLayoutSignature && danmaku.children.length) return;
      bulletLayoutSignature = signature;
      itemsPerLane = nextItemsPerLane;
      mobileTrackMode = isMobile;
      const mobileLanePattern = [.025, .19, .37, .55, .73, .9];
      const mobileInnerGaps = [18, 30, 22, 34, 20, 28, 16, 26];
      const mobileLoopGaps = [32, 18, 28, 20, 34, 22, 30, 24];
      const desktopGapCount = Math.max(1, laneCount - 1);
      const desktopGapWeights = Array.from({ length: desktopGapCount }, (_, lane) => {
        const hash = Math.sin((lane + 1) * 12.9898 + laneCount * 78.233) * 43758.5453;
        const fraction = hash - Math.floor(hash);
        return .82 + fraction * .36;
      });
      const desktopGapWeightTotal = desktopGapWeights.reduce((sum, weight) => sum + weight, 0);
      const desktopEdgeClearance = 12;
      const desktopTrackSpan = Math.max(0, desktopDanmakuHeight - bulletHeight - desktopEdgeClearance * 2);
      const desktopLanePixels = [desktopEdgeClearance];
      desktopGapWeights.forEach(weight => desktopLanePixels.push(
        desktopLanePixels[desktopLanePixels.length - 1] + desktopTrackSpan * weight / desktopGapWeightTotal
      ));
      laneTops = isMobile
        ? mobileLanePattern.slice(0, laneCount).map(position => position * (mobileDanmakuHeight - bulletHeight) / mobileDanmakuHeight * 100)
        : desktopLanePixels.map(position => position / desktopDanmakuHeight * 100);
      laneDurations = laneTops.map((_, lane) => isMobile
        ? (9 + (lane % 4) * .4) * (itemsPerLane / 2)
        : 20 + ((lane * 7) % laneCount) * .78);
      lanePhases = laneTops.map((_, lane) => danmakuRandom() * laneDurations[lane]);
      initiallyLiked.clear();
      danmaku.replaceChildren();
      for (let lane = 0; lane < laneCount; lane++) {
        const mobileRow = isMobile ? tagged('div', 'bullet-row is-mobile-track', 'data-v-767925a2') : null;
        const mobileSets = isMobile
          ? [tagged('div', 'mobile-track-set', 'data-v-767925a2'), tagged('div', 'mobile-track-set', 'data-v-767925a2')]
          : [];
        if (mobileRow) {
          mobileRow.style.top = laneTops[lane] + '%';
          mobileRow.dataset.lane = String(lane);
          mobileRow.style.setProperty('--duration', laneDurations[lane] + 's');
          mobileRow.style.setProperty('--delay', (-lanePhases[lane]) + 's');
          mobileRow.style.setProperty('--mobile-inner-gap', mobileInnerGaps[lane] + 'px');
          mobileRow.style.setProperty('--mobile-loop-gap', mobileLoopGaps[lane] + 'px');
          mobileRow.style.setProperty('--mobile-loop-half-gap', (mobileLoopGaps[lane] / 2) + 'px');
          mobileRow.append(...mobileSets);
          danmaku.appendChild(mobileRow);
        }
        for (let sequence = 0; sequence < itemsPerLane; sequence++) {
          const index = lane * itemsPerLane + sequence;
          const comment = comments[(lane * 7 + sequence * 13) % comments.length];
          const targetSets = isMobile ? mobileSets : [null];
          targetSets.forEach(row => appendBullet({
            comment, index, lane, sequence, row,
            top: laneTops[lane], phase: lanePhases[lane], opacity: 1, duration: laneDurations[lane]
          }));
        }
      }
      if (isMobile) alignMobileLikedPhases();
    };
    renderBulletDensity();
    fallback.appendChild(danmaku);
    const composer = document.createElement('form');
    composer.className = 'arena-chart-composer';
    composer.innerHTML = '<button class="arena-bullet-toggle" type="button" aria-label="隐藏弹幕" aria-pressed="true"><img src="/projects/llm/site/competition/llm/assets/bullet-enabled.png" alt=""></button><div class="arena-input-wrapper"><input aria-label="发送弹幕" maxlength="24" placeholder="发个友善的弹幕"><button type="submit">发送</button></div><button class="arena-bullet-menu" type="button" aria-label="查看弹幕列表" aria-expanded="false"><img src="/projects/llm/site/competition/llm/assets/bullet-menu.png" alt=""></button>';
    fallback.appendChild(composer);
    const bulletPanel = document.createElement('aside');
    bulletPanel.className = 'arena-bullet-panel';
    bulletPanel.hidden = true;
    bulletPanel.innerHTML = '<header><strong>实时弹幕</strong><span>' + comments.length + ' 条</span></header><div>' + comments.slice(-6).reverse().map((comment, index) => '<p><span>' + comment + '</span><small>♡ ' + (68 + index * 7) + '</small></p>').join('') + '</div>';
    fallback.appendChild(bulletPanel);
    const legend = document.createElement('div'); legend.className = 'arena-legend'; legend.setAttribute('aria-label', '模型曲线图例'); legend.innerHTML = models.map((model, index) => '<button type="button" data-model-index="' + index + '" aria-pressed="true" style="--line:' + model.color + '">' + model.name + '</button>').join(''); fallback.appendChild(legend);
    const markers = models.map(model => {
      const marker = document.createElement('div');
      marker.className = 'model-icon arena-model-marker'; marker.title = model.name;
      const markerTextColor = model.color;
      marker.innerHTML = '<img src="' + model.logo + '" alt="' + model.name + '"><span class="glow" style="--model-color:' + model.color + '"></span><span class="price" style="color:' + markerTextColor + '"><span>¥</span><strong>' + model.value.toLocaleString('zh-CN') + '</strong></span>';
      fallback.appendChild(marker); return marker;
    });
    chart.appendChild(fallback);
    if ('ResizeObserver' in window) {
      const bulletDensityObserver = new ResizeObserver(renderBulletDensity);
      bulletDensityObserver.observe(chart);
    } else {
      window.addEventListener('resize', renderBulletDensity);
    }
    let bulletResizeTimer = 0;
    window.addEventListener('resize', () => {
      clearTimeout(bulletResizeTimer);
      bulletResizeTimer = window.setTimeout(() => {
        bulletLayoutSignature = '';
        renderBulletDensity();
      }, 140);
    });
    let selectedCurrency = '¥';
    tools.querySelectorAll('.arena-currency').forEach(button => button.addEventListener('click', () => {
      tools.querySelectorAll('.arena-currency').forEach(node => {
        const selected = node === button;
        node.classList.toggle('is-active', selected);
        node.setAttribute('aria-pressed', String(selected));
      });
      selectedCurrency = button.textContent.trim();
      title.textContent = selectedCurrency === '%' ? '全部账户收益率' : '全部账户权益';
    }));
    fullscreenToggle.addEventListener('click', () => {
      const expanded = chart.classList.toggle('arena-chart-expanded');
      fullscreenToggle.setAttribute('aria-label', expanded ? '退出全屏' : '全屏查看图表');
      const icon = fullscreenToggle.querySelector('img');
      if (icon) icon.src = expanded
        ? '/projects/llm/site/competition/llm/assets/fullscreen-exit-pixel-v2.png'
        : fullscreenIcon;
      setTimeout(() => window.dispatchEvent(new Event('resize')), 30);
    });
    ranges.querySelectorAll('button').forEach(button => button.addEventListener('click', () => {
      ranges.querySelectorAll('button').forEach(node => node.classList.toggle('is-active', node === button));
    }));
    composer.addEventListener('submit', event => {
      event.preventDefault();
      const input = composer.querySelector('input');
      const comment = input.value.trim();
      if (!comment) return;
      const index = danmaku.children.length;
      const lane = index % laneTops.length;
      const sequence = Math.floor(index / laneTops.length) % itemsPerLane;
      danmaku.querySelectorAll('.bullet-item[data-lane="' + lane + '"][data-sequence="' + sequence + '"]').forEach(item => item.remove());
      const mobileRow = mobileTrackMode ? danmaku.querySelector('.bullet-row[data-lane="' + lane + '"]') : null;
      const targetSets = mobileRow ? [...mobileRow.querySelectorAll('.mobile-track-set')] : [null];
      targetSets.forEach(row => appendBullet({ comment, index, lane, sequence, row, top: laneTops[lane], phase: lanePhases[lane], opacity: .96, duration: laneDurations[lane] }));
      const panelBody = bulletPanel.querySelector(':scope > div');
      if (panelBody) {
        const row = document.createElement('p');
        row.innerHTML = '<span>' + comment.replace(/[<>&]/g, character => ({'<':'&lt;','>':'&gt;','&':'&amp;'}[character])) + '</span><small>♡ 0</small>';
        panelBody.prepend(row);
        while (panelBody.children.length > 6) panelBody.lastElementChild.remove();
      }
      const panelCount = bulletPanel.querySelector('header span');
      if (panelCount) panelCount.textContent = (index + 1) + ' 条';
      input.value = '';
    });
    const bulletToggle = composer.querySelector('.arena-bullet-toggle');
    bulletToggle.addEventListener('click', () => {
      const visible = danmaku.hidden;
      danmaku.hidden = !visible;
      bulletToggle.setAttribute('aria-pressed', String(visible));
      bulletToggle.setAttribute('aria-label', visible ? '隐藏弹幕' : '显示弹幕');
      bulletToggle.querySelector('img').src = visible ? '/projects/llm/site/competition/llm/assets/bullet-enabled.png' : '/projects/llm/site/competition/llm/assets/bullet-toggle.png';
    });
    const bulletMenu = composer.querySelector('.arena-bullet-menu');
    bulletMenu.addEventListener('click', () => {
      bulletPanel.hidden = !bulletPanel.hidden;
      bulletMenu.setAttribute('aria-expanded', String(!bulletPanel.hidden));
    });
    let lastFrame = 0;
    let hoveredModel = null;
    const hiddenModels = new Set();
    markers.forEach((marker, index) => {
      marker.addEventListener('pointerenter', () => { hoveredModel = index; });
      marker.addEventListener('pointerleave', () => { hoveredModel = null; });
    });
    legend.querySelectorAll('button').forEach((button, index) => {
      button.addEventListener('pointerenter', () => { if (!hiddenModels.has(index)) hoveredModel = index; });
      button.addEventListener('pointerleave', () => { hoveredModel = null; });
      button.addEventListener('focus', () => { if (!hiddenModels.has(index)) hoveredModel = index; });
      button.addEventListener('blur', () => { hoveredModel = null; });
      button.addEventListener('click', () => {
        if (hiddenModels.has(index)) hiddenModels.delete(index); else hiddenModels.add(index);
        const active = !hiddenModels.has(index);
        button.classList.toggle('is-disabled', !active);
        button.setAttribute('aria-pressed', String(active));
        if (!active && hoveredModel === index) hoveredModel = null;
      });
    });
    canvas.addEventListener('pointermove', event => {
      const rect = canvas.getBoundingClientRect();
      const width = rect.width, height = rect.height;
      const compact = width < 600;
      const desktopFan = true;
      const left = compact ? 64 : 70, right = compact ? 96 : 120, top = compact ? 76 : 62, bottom = 42;
      const graphW = width - left - right, graphH = height - top - bottom;
      const x = event.clientX - rect.left, y = event.clientY - rect.top;
      if (x < left || x > left + graphW || y < top || y > top + graphH) { hoveredModel = null; return; }
      const pointIndex = Math.max(0, Math.min(paths[0].length - 1, Math.round((x - left) / graphW * (paths[0].length - 1))));
      let nearest = null, nearestDistance = 18;
      paths.forEach((path, index) => {
        const naturalValue = path[pointIndex] + endpointOffsetAt(index, pointIndex);
        const value = desktopStartConcentrationAt(naturalValue, index, pointIndex, desktopFan);
        const lineY = top + graphH * (1080000 - value) / 160000;
        const distance = Math.abs(lineY - y);
        if (distance < nearestDistance) { nearest = index; nearestDistance = distance; }
      });
      hoveredModel = nearest;
      canvas.style.cursor = 'crosshair';
    });
    canvas.addEventListener('pointerleave', () => { hoveredModel = null; canvas.style.cursor = 'default'; });
    const redrawChart = time => {
      drawChart(canvas, focusCanvas, markers, time, hoveredModel, selectedCurrency, hiddenModels);
      lastFrame = time;
    };
    fallback.addEventListener('arena:redraw', () => redrawChart(performance.now()));
    redrawChart(performance.now());
    let frameId = 0;
    let onScreen = !portfolioPreview;
    let layerVisible = true;
    const frameElement = portfolioPreview ? window.frameElement : null;
    const layer = frameElement?.closest('.match-frame-layer');
    const scheduleChart = () => {
      if (!frameId && onScreen && layerVisible && !document.hidden) frameId = requestAnimationFrame(frame);
    };
    const frame = time => {
      frameId = 0;
      if (!onScreen || !layerVisible || document.hidden) return;
      const paused = livePreviewOnly && document.documentElement.dataset.portfolioPreviewPaused === 'true';
      if (!paused && (!portfolioPreview || time - lastFrame >= 1000 / 30)) {
        const bounds = canvas.getBoundingClientRect();
        if (bounds.width > 0 && bounds.height > 0) redrawChart(time);
      }
      scheduleChart();
    };
    if (portfolioPreview) {
      new IntersectionObserver(([entry]) => {
        onScreen = entry.isIntersecting;
        scheduleChart();
      }).observe(canvas);
      if (layer) {
        const syncLayer = () => {
          layerVisible = !layer.matches('.is-hidden,.is-preparing');
          scheduleChart();
        };
        new MutationObserver(syncLayer).observe(layer, { attributes:true, attributeFilter:['class'] });
        syncLayer();
      }
    }
    document.addEventListener('visibilitychange', scheduleChart);
    scheduleChart();
  };

  const leaderboardRows = [
    [0, 1038742, 3.87, 38742, 62.50, 6128, -1840, 1.86, 28],
    [1, 1029607, 2.96, 29607, 59.09, 5120, -2048, 1.61, 22],
    [2, 1017512, 1.75, 17512, 58.33, 4962, -2136, 1.54, 24],
    [3, 1008571, 0.86, 8571, 56.00, 3740, -1986, 1.21, 25],
    [4, 998055, -0.19, -1945, 52.63, 2918, -2470, 0.84, 19],
    [5, 989726, -1.03, -10274, 50.00, 2641, -3128, 0.42, 22],
    [6, 980717, -1.93, -19283, 47.62, 2280, -3486, -0.18, 21],
    [7, 972851, -2.71, -27149, 42.86, 1740, -4872, -0.63, 21],
    [8, 964847, -3.52, -35153, 40.00, 1528, -5384, -0.91, 20]
  ];

  const openModelPage = modelName => {
    const modelTab = document.querySelector('.llm-navbar > .menu .menu-item:nth-child(3)') || document.querySelector('.llm-wrapper > .menu .menu-item:nth-child(3)');
    modelTab?.click();
    requestAnimationFrame(() => {
      const detail = document.querySelector('.arena-model-detail');
      if (!detail || !modelName) return;
      const option = [...detail.querySelectorAll('.model-picker-option')].find(item => item.dataset.modelName === modelName);
      if (option) option.click();
      else {
        detail.querySelector('.model-picker-value').textContent = modelName;
        detail.querySelector('.model-contestant strong').textContent = '参赛者：' + modelName;
      }
      document.querySelector('.llm-wrapper')?.scrollTo({ top:0, left:0, behavior:'auto' });
      window.scrollTo({ top:0, behavior:'auto' });
    });
  };

  const rankingCleanup = new WeakMap();
  const replaceRankingContent = (host, content) => {
    rankingCleanup.get(host.firstElementChild)?.();
    host.replaceChildren(content);
  };
  const renderRankingView = view => {
    const url = new URL(window.location.href);
    url.searchParams.set('page', '1');
    if (view) url.searchParams.set('view', view);
    else url.searchParams.delete('view');
    history.replaceState(null, '', url);
    if (view === 'ladder') installLeaderboard(true);
    else if (view === 'tournament') installTournament(true);
    else if (view === 'analysis') installAnalysis(true);
    else installRankingHub(true);
  };

  const installRankingHub = (force = false) => {
    const host = document.querySelector('.llm-leaderboard');
    if (!host || (!force && host.querySelector('.arena-ranking-hub'))) return;
    host.classList.add('is-ranking-hub');
    host.classList.remove('is-ranking-detail');
    const hub = document.createElement('main');
    hub.className = 'arena-ranking-hub';
    hub.innerHTML = '<section class="ranking-hub-cards" aria-label="排行榜类型"><button class="ranking-hub-card is-selected" type="button" data-ranking-view="tournament"><picture class="ranking-card-art"><source media="(max-width:820px)" srcset="data:image/png;base64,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"><img src="/projects/llm/site/competition/llm/assets/ranking-tournament.png" alt="锦标赛像素插画"></picture><span class="ranking-card-copy"><strong>锦标赛</strong><small>周期性举办的AI对抗赛</small></span></button><button class="ranking-hub-card" type="button" data-ranking-view="ladder"><picture class="ranking-card-art"><img src="/projects/llm/site/competition/llm/assets/ranking-ladder.png" alt="天梯赛像素插画"></picture><span class="ranking-card-copy"><strong>天梯赛</strong><small>实时更新的长期排名体系</small></span></button><button class="ranking-hub-card" type="button" data-ranking-view="analysis"><picture class="ranking-card-art"><img src="/projects/llm/site/competition/llm/assets/ranking-analysis.png" alt="分析像素插画"></picture><span class="ranking-card-copy"><strong>分析</strong><small>多维度复盘选手表现</small></span></button></section><section class="ranking-hub-document"><span><strong>欢迎来到AI大赛排行榜(*^▽^*)</strong><small>每一次的决策都会被市场检验</small></span><button type="button">查看文档</button></section></main>';
    const cards = [...hub.querySelectorAll('.ranking-hub-card')];
    const selectCard = selectedCard => cards.forEach(card => card.classList.toggle('is-selected', card === selectedCard));
    cards.forEach(card => {
      card.addEventListener('pointerenter', () => selectCard(card));
      card.addEventListener('focus', () => selectCard(card));
      card.addEventListener('click', () => renderRankingView(card.dataset.rankingView));
    });
    hub.querySelector('.ranking-hub-document button')?.addEventListener('click', event => {
      event.preventDefault();
      openInlineRules();
    });
    replaceRankingContent(host, hub);
  };

  const returnToRankingHub = () => {
    const url = new URL(window.location.href);
    url.searchParams.set('page', '1');
    url.searchParams.delete('view');
    history.replaceState(null, '', url);
    installRankingHub(true);
  };

  const installHorizontalDrag = scroller => {
    if (!scroller || scroller.dataset.dragReady === 'true') return;
    scroller.dataset.dragReady = 'true';
    let pointer = null, startX = 0, startScroll = 0;
    scroller.addEventListener('pointerdown', event => {
      if (event.target.closest('button, a, input, select, textarea')) return;
      if (scroller.scrollWidth <= scroller.clientWidth) return;
      pointer = event.pointerId; startX = event.clientX; startScroll = scroller.scrollLeft;
      scroller.setPointerCapture?.(event.pointerId); scroller.classList.add('is-dragging');
    });
    scroller.addEventListener('pointermove', event => {
      if (pointer !== event.pointerId) return;
      scroller.scrollLeft = startScroll - (event.clientX - startX); event.preventDefault();
    });
    const finish = event => {
      if (pointer !== event.pointerId) return;
      scroller.releasePointerCapture?.(event.pointerId); pointer = null; scroller.classList.remove('is-dragging');
    };
    scroller.addEventListener('pointerup', finish); scroller.addEventListener('pointercancel', finish);
  };

  const installTournament = (force = false) => {
    const host = document.querySelector('.llm-leaderboard');
    if (!host || (!force && host.querySelector('.arena-tournament'))) return;
    host.classList.remove('is-ranking-hub'); host.classList.add('is-ranking-detail');
    const board = document.createElement('main'); board.className = 'arena-tournament';
    const rows = Array.from({ length:10 }, (_, index) => ({ rank:index + 1, model:models[index % models.length], stats:leaderboardRows[index % leaderboardRows.length] }));
    const quarterOptions = ['2026第一季度','2026第二季度','2026第三季度','2026第四季度'];
    board.innerHTML = '<section class="tournament-hero"><div class="tournament-hero-inner"><button class="leaderboard-back tournament-back" type="button"><img src="/projects/llm/site/competition/llm/assets/back-arrow.svg" alt=""><span>返回</span></button><div class="tournament-title-lockup"><img src="/projects/llm/site/competition/llm/assets/tournament-title-icon.svg" alt="锦标赛"><h1>TOURNAMENT</h1></div><div class="tournament-filters"><div class="tournament-groups"><span>组别：</span><button class="is-active" type="button">重量级</button><button type="button">轻量级</button></div><div class="tournament-season"><span>赛事：</span><details class="tournament-season-picker arena-competition-picker"><summary><span class="arena-picker-value">2026第一季度</span><img class="select-chevron" src="/projects/llm/site/competition/llm/assets/select-chevron.svg" alt=""></summary><div class="arena-competition-options">' + quarterOptions.map((option,index) => '<button class="' + (index === 0 ? 'is-active' : '') + '" type="button">' + option + '</button>').join('') + '</div></details></div></div></div></section><section class="tournament-table-shell"><div class="tournament-table-scroll arena-horizontal-scroll" role="region" aria-label="锦标赛排名表，可横向拖动"><table><thead><tr><th>#</th><th>参赛者</th><th>Agent</th><th>账户权益</th><th>收益率</th><th>总收益</th><th>胜率</th><th>单笔最大收益</th><th>单笔最大亏损</th><th>夏普比率</th><th>交易次数</th><th></th></tr></thead><tbody>' + rows.map(row => { const stat=row.stats; return '<tr><td>#' + row.rank + '</td><td>荆棘summer</td><td class="tournament-agent"><img src="' + row.model.logo + '" alt=""><span>' + row.model.name + '</span></td><td class="tournament-equity"><span>¥' + stat[1].toLocaleString('zh-CN') + '</span><button class="tournament-view tournament-view-mobile" type="button" data-model="' + row.model.name + '">查看 →</button></td><td class="' + (stat[2]>=0?'is-positive':'is-negative') + '">' + (stat[2]>=0?'+':'') + stat[2].toFixed(2) + '%</td><td>' + (stat[3]>=0?'+':'') + '¥' + stat[3].toLocaleString('zh-CN') + '</td><td>' + stat[4].toFixed(2) + '%</td><td>¥' + stat[5].toLocaleString('zh-CN') + '</td><td>-¥' + Math.abs(stat[6]).toLocaleString('zh-CN') + '</td><td>' + stat[7].toFixed(2) + '</td><td>' + stat[8] + '</td><td class="tournament-action"><button class="tournament-view" type="button" data-model="' + row.model.name + '">查看 →</button></td></tr>'; }).join('') + '</tbody></table></div><footer class="tournament-pagination"><label>每页显示 <select><option>10</option><option>20</option></select></label><nav><button type="button">‹</button><button class="is-current" type="button">1</button><button type="button">2</button><button type="button">3</button><button type="button">4</button><button type="button">5</button><button type="button">›</button></nav></footer></section>';
    const actionHeading = board.querySelector('.tournament-table-scroll th:last-child');
    if (actionHeading) actionHeading.innerHTML = '<span class="tournament-action-heading">账户权益</span>';
    board.querySelectorAll('.tournament-table-scroll tbody tr').forEach(row => {
      const equity = row.querySelector('.tournament-equity > span')?.textContent || '';
      const action = row.querySelector('.tournament-action');
      if (action) action.insertAdjacentHTML('afterbegin','<span class="tournament-action-equity">' + equity + '</span>');
    });
    board.querySelector('.tournament-back')?.addEventListener('click', returnToRankingHub);
    board.querySelectorAll('.tournament-groups button').forEach(button => button.addEventListener('click', () => board.querySelectorAll('.tournament-groups button').forEach(item => item.classList.toggle('is-active', item === button))));
    board.querySelectorAll('.tournament-view').forEach(button => button.addEventListener('click', () => openModelPage(button.dataset.model)));
    board.querySelectorAll('.tournament-table-scroll tbody tr').forEach(row => row.addEventListener('click', event => {
      if (!matchMedia('(max-width:820px)').matches || event.target.closest('.tournament-view')) return;
      const modelName = row.querySelector('.tournament-view')?.dataset.model;
      if (modelName) openModelPage(modelName);
    }));
    board.querySelectorAll('.tournament-pagination nav button').forEach(button => button.addEventListener('click', () => { if (!/^\d+$/.test(button.textContent)) return; board.querySelectorAll('.tournament-pagination nav button').forEach(item => item.classList.toggle('is-current', item === button)); }));
    wireCompetitionPickers(board); installHorizontalDrag(board.querySelector('.tournament-table-scroll'));
    replaceRankingContent(host, board);
  };

  const analysisSpark = [18,12,26,20,35,31,42,36,60,48,43,50];
  const analysisReturnA = [22,28,23,31,29,38,35,44,42,53,51,49,58,52,66];
  const analysisReturnB = [48,44,45,39,43,37,35,28,20,21,22,24,19,22,28];
  const analysisFunds = [18,24,19,26,23,31,37,48,42,39,44,52,48,55,53,66,64,63,45,28,65,60,78,73,69,88];
  const drawAnalysisCanvas = (canvas, progress = 1) => {
    const rect = canvas.getBoundingClientRect(); if (!rect.width || !rect.height) return;
    const ratio = chartPixelRatio(), pixelWidth = Math.round(rect.width * ratio), pixelHeight = Math.round(rect.height * ratio);
    if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) { canvas.width = pixelWidth; canvas.height = pixelHeight; }
    const ctx = canvas.getContext('2d'); ctx.setTransform(ratio,0,0,ratio,0,0); ctx.clearRect(0,0,rect.width,rect.height);
    const type = canvas.dataset.chart, compact = rect.width < 500;
    const left = type === 'spark' ? 4 : 36, right = type === 'spark' ? 4 : 12, top = type === 'spark' ? 4 : 30, bottom = type === 'spark' ? 4 : 28;
    const graphW = rect.width-left-right, graphH = rect.height-top-bottom;
    if (type !== 'spark') {
      ctx.font = '9px fusion-pixel,sans-serif'; ctx.fillStyle = '#b1b1b1'; ctx.strokeStyle = '#dedede'; ctx.lineWidth = 1; ctx.setLineDash([2,2]);
      const gridRows = 8;
      for (let row=0; row<gridRows; row++) { const y=top+graphH*row/(gridRows-1); ctx.beginPath();ctx.moveTo(left,y);ctx.lineTo(rect.width-right,y);ctx.stroke();ctx.fillText(type === 'funds' ? Math.max(0,300-row*50)+'K' : '-10%',2,y+3); }
      ctx.setLineDash([]); ctx.textAlign='center'; for(let column=0;column<6;column++) ctx.fillText(compact?'10-20':'2026/10/20',left+graphW*column/5,rect.height-7);
    }
    canvas.dataset.progress = Math.max(0,Math.min(1,progress)).toFixed(3);
    ctx.save(); ctx.beginPath(); ctx.rect(left-2,0,Math.max(1,(graphW+4)*progress),rect.height); ctx.clip();
    const plot = (values,color,width=1.25,range) => { const min=range?.[0] ?? Math.min(...values)-4,max=range?.[1] ?? Math.max(...values)+4;ctx.strokeStyle=color;ctx.lineWidth=width;ctx.lineJoin='miter';ctx.lineCap='butt';ctx.beginPath();values.forEach((value,index)=>{const x=left+graphW*index/(values.length-1),y=top+graphH*(max-value)/(max-min);index?ctx.lineTo(x,y):ctx.moveTo(x,y)});ctx.stroke(); };
    if(type==='spark') plot(analysisSpark,'#444',1.2);
    if(type==='returns'){
      const rising=[32,36,30,38,35,43,39,46,43,50,48,56,55,58,57,56,61,58,68,63,60,71,67,78];
      const falling=[49,46,47,43,47,44,42,39,41,37,36,33,28,25,26,27,28,25,24,25,28,31,34,37];
      plot(rising,'#4d84ff',1.35,[0,100]); plot(falling,'#444',1.35,[0,100]);
    }
    if(type==='bell'){
      const traceBell = () => {
        ctx.beginPath();
        ctx.moveTo(left,top+graphH*.82);
        ctx.bezierCurveTo(left+graphW*.14,top+graphH*.79,left+graphW*.18,top+graphH*.48,left+graphW*.34,top+graphH*.38);
        ctx.bezierCurveTo(left+graphW*.48,top+graphH*.30,left+graphW*.52,top+graphH*.14,left+graphW*.62,top+graphH*.15);
        ctx.bezierCurveTo(left+graphW*.73,top+graphH*.16,left+graphW*.69,top+graphH*.55,left+graphW*.80,top+graphH*.66);
        ctx.bezierCurveTo(left+graphW*.88,top+graphH*.75,left+graphW*.94,top+graphH*.79,left+graphW,top+graphH*.84);
      };
      traceBell();
      ctx.lineTo(left+graphW,top+graphH);ctx.lineTo(left,top+graphH);ctx.closePath();
      const bellFill=ctx.createLinearGradient(0,top,0,top+graphH);
      bellFill.addColorStop(0,'rgba(77,132,255,.20)');bellFill.addColorStop(.56,'rgba(77,132,255,.08)');bellFill.addColorStop(1,'rgba(77,132,255,0)');
      ctx.fillStyle=bellFill;ctx.fill();
      traceBell();ctx.strokeStyle='#4d84ff';ctx.lineWidth=1.5;ctx.lineJoin='round';ctx.lineCap='round';ctx.stroke();
    }
    if(type==='funds') plot(analysisFunds,'#555',1.1);
    ctx.restore();
  };

  const installAnalysis = (force = false) => {
    const host = document.querySelector('.llm-leaderboard');
    if (!host || (!force && host.querySelector('.arena-analysis'))) return;
    host.classList.remove('is-ranking-hub'); host.classList.add('is-ranking-detail');
    const board = document.createElement('main'); board.className = 'arena-analysis';
    const metrics = [['当前参赛人数（人）','1200','▲'],['模型盈利（$）','+23555.6','▲'],['平均仓位','50%','▲']];
    board.innerHTML = '<div class="analysis-inner"><button class="leaderboard-back analysis-back" type="button"><img src="/projects/llm/site/competition/llm/assets/back-arrow.svg" alt=""><span>返回</span></button><section class="analysis-overview"><h1>全模型统计</h1><div class="analysis-metrics">' + metrics.map(item => '<article><div><span>' + item[0] + '</span><strong>' + item[1] + ' <em>' + item[2] + '</em></strong></div><canvas data-chart="spark" aria-hidden="true"></canvas></article>').join('') + '</div><div class="analysis-charts"><article><header><strong><span class="analysis-chart-title-full">组别收益率</span><span class="analysis-chart-title-compact">组别收益</span></strong><span><i class="blue"></i>重量组<i></i>轻量组</span></header><canvas data-chart="returns" aria-label="组别收益率"></canvas></article><article><header><strong>盈亏分布</strong></header><canvas data-chart="bell" aria-label="盈亏分布"></canvas></article><article><header><strong>参赛资金</strong></header><canvas data-chart="funds" aria-label="参赛资金"></canvas></article></div></section><section class="analysis-groups"><h2>组间统计</h2><div class="analysis-table-scroll arena-horizontal-scroll" role="region" aria-label="组间统计，可横向拖动"><table><thead><tr><th>组别</th><th>总收益率</th><th>最大回撤</th><th>交易次数</th><th>胜率</th><th>盈亏比</th><th>平均仓位</th><th>平均持仓周期</th></tr></thead><tbody>' + ['超重量组','重量组','中量级组','轻量级组'].map((name,index) => '<tr><td>' + name + '</td><td class="is-positive">+25%</td><td>5%</td><td>100</td><td>50%</td><td>3</td><td>20%</td><td>25h</td></tr>').join('') + '</tbody></table></div></section></div>';
    const analysisPanel = document.createElement('div');
    analysisPanel.className = 'analysis-panel';
    const overview = board.querySelector('.analysis-overview');
    const groups = board.querySelector('.analysis-groups');
    overview?.before(analysisPanel);
    if (overview) analysisPanel.appendChild(overview);
    if (groups) analysisPanel.appendChild(groups);
    const groupRows = [...board.querySelectorAll('.analysis-table-scroll tbody tr')];
    const desktopGroupNames = ['重量组TOP10','轻量级组TOP10'];
    groupRows.forEach((row,index) => {
      const nameCell = row.querySelector('td:first-child');
      const returnCell = row.querySelector('td:nth-child(2)');
      if (index < 2 && nameCell) nameCell.innerHTML = '<span class="analysis-group-mobile-label">' + nameCell.textContent + '</span><span class="analysis-group-desktop-label">' + desktopGroupNames[index] + '</span>';
      if (index < 2 && returnCell) returnCell.innerHTML = '<span class="analysis-group-mobile-return">+25%</span><span class="analysis-group-desktop-return ' + (index === 0 ? 'is-negative' : 'is-positive') + '">' + (index === 0 ? '-25%' : '+25%') + '</span>';
    });
    board.querySelector('.analysis-back')?.addEventListener('click', returnToRankingHub);
    const metricNodes = [...board.querySelectorAll('.analysis-metrics strong')];
    const metricTargets = [
      { value:1200, format:value => String(Math.round(value)) },
      { value:23555.6, format:value => '+' + value.toFixed(1) },
      { value:50, format:value => Math.round(value) + '%' }
    ];
    const updateMetricCounts = progress => metricNodes.forEach((node,index) => {
      const target = metricTargets[index];
      if (!target || !node.firstChild) return;
      node.firstChild.nodeValue = target.format(target.value * progress) + ' ';
    });
    const metricBlock = board.querySelector('.analysis-metrics');
    const canvases = [...board.querySelectorAll('canvas[data-chart]')];
    const canvasProgress = new Map(canvases.map(canvas => [canvas,0]));
    const animateProgress = update => {
      let start = 0;
      const frame = time => {
        if (!board.isConnected) return;
        if (!start) start = time;
        const raw = Math.min(1,(time-start)/900);
        update(1-Math.pow(1-raw,3));
        if (raw < 1) requestAnimationFrame(frame);
      };
      requestAnimationFrame(frame);
    };
    const revealMetrics = () => {
      if (!metricBlock || metricBlock.dataset.revealed === 'true') return;
      metricBlock.dataset.revealed = 'true';
      animateProgress(updateMetricCounts);
    };
    const revealCanvas = canvas => {
      if (canvas.dataset.revealed === 'true') return;
      canvas.dataset.revealed = 'true';
      animateProgress(progress => { canvasProgress.set(canvas,progress); drawAnalysisCanvas(canvas,progress); });
    };
    const redraw = () => canvases.forEach(canvas => drawAnalysisCanvas(canvas,canvasProgress.get(canvas) || 0));
    updateMetricCounts(0);
    canvases.forEach(canvas => drawAnalysisCanvas(canvas,0));
    installHorizontalDrag(board.querySelector('.analysis-table-scroll'));
    replaceRankingContent(host, board);
    let observer;
    const revealFrame = requestAnimationFrame(() => {
      if (!board.isConnected) return;
      redraw();
      if ('IntersectionObserver' in window) {
        observer = new IntersectionObserver(entries => entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          if (entry.target === metricBlock) revealMetrics(); else revealCanvas(entry.target);
          observer.unobserve(entry.target);
        }), { threshold:.16 });
        if (metricBlock) observer.observe(metricBlock);
        canvases.forEach(canvas => observer.observe(canvas));
      } else {
        revealMetrics();canvases.forEach(revealCanvas);
      }
    });
    const sizeObserver = 'ResizeObserver' in window ? new ResizeObserver(redraw) : null;
    sizeObserver?.observe(board);
    rankingCleanup.set(board, () => {
      cancelAnimationFrame(revealFrame);
      observer?.disconnect();
      sizeObserver?.disconnect();
    });
  };

  const installLeaderboard = (force = false) => {
    const host = document.querySelector('.llm-leaderboard');
    if (!host || (!force && host.querySelector('.arena-leaderboard'))) return;
    host.classList.remove('is-ranking-hub');
    host.classList.add('is-ranking-detail');
    const board = document.createElement('div'); board.className = 'leaderboard-container arena-leaderboard';
    board.innerHTML = '<section class="arena-leaderboard-hero"><div class="leaderboard-hero-inner"><button class="leaderboard-back" type="button" aria-label="返回排行榜"><img src="/projects/llm/site/competition/llm/assets/back-arrow.svg" alt=""><span>返回</span></button><div class="leaderboard-title-lockup"><img src="/projects/llm/site/competition/llm/assets/ladder-title-icon.svg" alt="天梯赛"><h1>LADDER TOURNAMENT</h1></div><div class="leaderboard-filters"><div class="leaderboard-filter leaderboard-weight"><span>组别：</span><button type="button">轻量级</button><button type="button">中量级</button><button class="is-active" type="button">重量级</button><button type="button">超重量级</button></div><div class="leaderboard-filter leaderboard-season"><span>赛事：</span><details class="leaderboard-season-picker arena-competition-picker"><summary><span class="leaderboard-season-value arena-picker-value">月度</span><img class="select-chevron" src="/projects/llm/site/competition/llm/assets/select-chevron.svg" alt=""></summary><div class="leaderboard-season-options arena-competition-options"><button class="is-active" type="button">月度</button><button type="button">季度</button><button type="button">年度</button></div></details><details class="leaderboard-season-picker arena-competition-picker"><summary><span class="leaderboard-season-value arena-picker-value">1月</span><img class="select-chevron" src="/projects/llm/site/competition/llm/assets/select-chevron.svg" alt=""></summary><div class="leaderboard-season-options arena-competition-options">' + Array.from({length:12},(_,index) => '<button class="' + (index === 0 ? 'is-active' : '') + '" type="button">' + (index+1) + '月</button>').join('') + '</div></details></div></div></div></section><div class="leaderboard-wrapper"><div class="table"><div class="table-wrapper"><div class="header"><div class="h1">#</div><div class="h2">参赛者 / Agent</div><div class="h3">账户权益</div><div class="h4">收益率</div><div class="h5">总收益</div><div class="h6">胜率</div><div class="h7">单笔最大收益</div><div class="h8">单笔最大亏损</div><div class="h9">夏普比率</div><div class="h10">交易次数</div></div><div class="table-body">' + leaderboardRows.map((row,index) => '<div class="column"><div class="c1"><span class="rank-badge rank-' + (index+1) + '">#' + (index+1) + '</span></div><div class="c2"><img src="' + models[row[0]].logo + '" alt=""><span>' + models[row[0]].name + '</span></div><div class="c3">¥' + row[1].toLocaleString('zh-CN') + '</div><div class="c4 ' + (row[2] >= 0 ? 'profit-more' : 'profit-empty') + '">' + (row[2] >= 0 ? '+' : '') + row[2].toFixed(2) + '%</div><div class="c5">' + (row[3] >= 0 ? '+' : '') + '¥' + row[3].toLocaleString('zh-CN') + '</div><div class="c6">' + row[4].toFixed(2) + '%</div><div class="c7">¥' + row[5].toLocaleString('zh-CN') + '</div><div class="c8">-¥' + Math.abs(row[6]).toLocaleString('zh-CN') + '</div><div class="c9">' + row[7].toFixed(2) + '</div><div class="c10">' + row[8] + '</div></div>').join('') + '</div></div></div><section class="leaderboard-stat"><div class="stat-leader"><div class="stat-title"><span>当前第一名</span><strong>TOP1</strong></div><div class="stat-model"><img src="' + models[0].logo + '" alt=""><strong>' + models[0].name + '</strong></div><div class="stat-equity"><span>总权益</span><strong>¥' + models[0].value.toLocaleString('zh-CN') + '</strong></div><div class="stat-holdings"><span>持仓标的</span><div><em>Au2511</em><em>FG2511</em><em>Au2511</em><em>Au2511</em><em>FG2511</em></div></div></div><div class="stat-bars">' + leaderboardRows.map((row,index) => '<div class="stat-bar-item"><img src="' + models[row[0]].logo + '" alt=""><span>' + models[row[0]].name + '</span><div class="stat-bar-track"><i style="height:' + Math.max(18,100-index*8) + '%;background:' + models[row[0]].color + '"></i></div><strong>¥' + row[1].toLocaleString('zh-CN') + '</strong></div>').join('') + '</div></section></div>';
    const desktopTable = board.querySelector('.leaderboard-wrapper > .table');
    if (desktopTable) {
      desktopTable.setAttribute('role', 'region');
      desktopTable.setAttribute('aria-label', '排行榜表格，可按住横向拖动查看');
      desktopTable.setAttribute('tabindex', '0');
      let dragPointer = null;
      let dragStartX = 0;
      let dragStartScroll = 0;
      let didDrag = false;
      desktopTable.addEventListener('pointerdown', event => {
        if (!window.matchMedia('(max-width:820px)').matches || desktopTable.scrollWidth <= desktopTable.clientWidth) return;
        dragPointer = event.pointerId;
        dragStartX = event.clientX;
        dragStartScroll = desktopTable.scrollLeft;
        didDrag = false;
        desktopTable.setPointerCapture?.(event.pointerId);
        desktopTable.classList.add('is-dragging');
      });
      desktopTable.addEventListener('pointermove', event => {
        if (dragPointer !== event.pointerId) return;
        const distance = event.clientX - dragStartX;
        if (Math.abs(distance) > 4) didDrag = true;
        desktopTable.scrollLeft = dragStartScroll - distance;
        if (didDrag) event.preventDefault();
      });
      const endDrag = event => {
        if (dragPointer !== event.pointerId) return;
        desktopTable.releasePointerCapture?.(event.pointerId);
        dragPointer = null;
        desktopTable.classList.remove('is-dragging');
      };
      desktopTable.addEventListener('pointerup', endDrag);
      desktopTable.addEventListener('pointercancel', endDrag);
      desktopTable.addEventListener('click', event => {
        if (!didDrag) return;
        event.preventDefault();
        event.stopPropagation();
        didDrag = false;
      }, true);
    }
    const statBars = board.querySelector('.stat-bars');
    if (statBars) {
      statBars.setAttribute('role', 'region');
      statBars.setAttribute('aria-label', '模型账户权益图，可按住横向拖动查看');
      statBars.setAttribute('tabindex', '0');
      let barPointer = null;
      let barStartX = 0;
      let barStartScroll = 0;
      statBars.addEventListener('pointerdown', event => {
        if (!window.matchMedia('(max-width:820px)').matches || statBars.scrollWidth <= statBars.clientWidth) return;
        barPointer = event.pointerId;
        barStartX = event.clientX;
        barStartScroll = statBars.scrollLeft;
        statBars.setPointerCapture?.(event.pointerId);
        statBars.classList.add('is-dragging');
      });
      statBars.addEventListener('pointermove', event => {
        if (barPointer !== event.pointerId) return;
        statBars.scrollLeft = barStartScroll - (event.clientX - barStartX);
        event.preventDefault();
      });
      const finishBarDrag = event => {
        if (barPointer !== event.pointerId) return;
        statBars.releasePointerCapture?.(event.pointerId);
        barPointer = null;
        statBars.classList.remove('is-dragging');
      };
      statBars.addEventListener('pointerup', finishBarDrag);
      statBars.addEventListener('pointercancel', finishBarDrag);
    }
    wireCompetitionPickers(board);
    board.querySelector('.leaderboard-back')?.addEventListener('click', () => {
      const url = new URL(window.location.href);
      url.searchParams.set('page', '1');
      url.searchParams.delete('view');
      history.replaceState(null, '', url);
      installRankingHub(true);
    });
    board.querySelectorAll('.leaderboard-weight button').forEach(button => button.addEventListener('click', () => {
      board.querySelectorAll('.leaderboard-weight button').forEach(item => item.classList.toggle('is-active', item === button));
    }));
    board.querySelectorAll('.table-body .column').forEach((row,index) => {
      const modelCell = row.querySelector('.c2');
      if (!modelCell) return;
      modelCell.setAttribute('role', 'link');
      modelCell.setAttribute('tabindex', '0');
      const open = () => openModelPage(models[leaderboardRows[index][0]]?.name);
      modelCell.addEventListener('click', open);
      modelCell.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); open(); } });
    });
    replaceRankingContent(host, board);
  };

  const installModelDetails = () => {
    const host = document.querySelector('.llm-model');
    if (!host || host.querySelector('.arena-model-detail')) return;
    const detail = document.createElement('div'); detail.className = 'arena-model-detail';
    const avatar = '/projects/llm/site/competition/llm/assets/contestant-deepseek-avatar.png';
    const searchIcon = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACgAAAAoCAYAAACM/rhtAAAEwklEQVR4AcyYWahNURjH973mZIzMkggPROZZ8SCZi0JKHi7dpMgcHsiUIV4MiQcPiJQhoQyJjEWG4sGQeYibkGTo+v33PWv37XvOPvuce87B7fvf71trf+u//mftvfZaaxd7WfyVl5e3ALPAIXAVPAPfwXtwB5wCa0AfUJQFdWRqRgLpbBy4CssrsBNMAv1AW1ALNAXdwEiwDFwHL2mzGtQnrrKlFQh5P3AZ9qNAgrIZlZa0WQ4ewzEXVCfO2iIFQjgPNokbiLf2iMJmMAUMA11AHzAWLATnwU/grAnBNnAazsb4rCxJICQ1wB5YtoBqwJlGsXtRUVFHsAAcBBfBQ3ATnACbwHAaNAerwWfgTPXX4e7sKjLxSQJppGdsJt7ZE4KBdDwB3CGONfLKwEoS24NjwFkHgrOIbIHPyEICaajbasWdg6U3nV3BZ220+wjG03ARcNaK4Ch91cbHWiCQBpoEG02Li8Sj6KAMn5PBIV4rUs+sHqFY3kAgmZuAe+Y0ESZC/IO6vBhcErndkJUwKJpgpio59AWSqNtgZ2sJhDmPXHJ33mLqngOZBmOdgnTwBZKghjjfjiDugh/l+R+8X6GcD5xpAUg7q4sZPc2ovq4FXrcaVzDT6+qFYdfdM8VwqBHUC9atEI/4ldfCKfktwf8bxr3AWazAES4TfwL8DdNq4/rRxqKeK1T2GsHWpvK+iQsZ3oa8HMh09/RuVJwECdSi7i48dEEhPbf5C/xvgTPNAxeHvAQ2MzW/TFzo0PaltTtlfxJoF/QqbYlSMsdXulusTKtB5QAS+CYoeV7kLzE5OYe82mpAYvt6TTmlSaC92DtlVv4rtcTVNLR2kEy150ngLVPT38SFDAcZch0j3plyKJRAu18bzPBrDxdKKkBhhuE8zqy2z6O5VDGCN6lxt1mCZ1MumDEAPSC3j5IdIC6FrTih3i49pZC0C6fltbTVsD0ltqsKxbBpxFSjvdoHBaAu2A3ybvxw7daHGOLlDJA9YJlLFaEvkCS9h3TIqaj1vBGQxe7VXLLnxUfwDSbLblg1OQ9Ql9Z8gYkMNdYZJFH0lkC6whVy8fDoOKFnTYd8UWlfOIOBiZwcShICgSRr6ZlMpbb7ON9WQa7PHA39UhX+0V6TTuebRonmEjWd/u4lymldIFBZNNI2fwyx3k043/SZ4y4d6QxhX67+xah/5A8CEraDHNdO4ubRjzatVMdbSKDSaawdjV4DN1ROoA1+F3hKp5vBSBDaw1GuA7qBpUDfcS6RbyeEbqsOYtu4rpwy/C6gZY/U1JYkUGmI1NIzlFi/XjtgQt+0NdOZ4hSlz5B/A8/BR8rfgA72a/F65nCBaUIMgNeNnD6R6JaXkHGY9pEiUwqkkQfZd1BK3BXoAcclWR1qNLpR31z0nptGTi+47DN3mDpn4wgiRUYKpJFvED8AOjdogV9KpT6t6VkiTGlalTTy+hTXibb7QeX8ObS0PzpSZKxAiHyjE30kWo/X7WtApQTrg9BU4tGgJ9DOuDU5peAMSPkSTtRr8sWKzFggnQdGB1+ABJ/HHwAnwS3wFlQeraCdDciT+FiRVRJoO8olzkTkPxWoHxcn8p8LjBG5/b8QmEbkxP9GYCWR+yh/Ahv+AAAA//9c+Hm/AAAABklEQVQDAIHinl9d91UPAAAAAElFTkSuQmCC';
    const positions = Array.from({ length: 5 }, () => ({ symbol:'AU2411', time:'2025/11/12 16:16:41', price:'$13,001.55', quantity:'120', pnl:'+30.02%', value:'¥13,001.55' }));
    const trades = Array.from({ length: 15 }, (_, index) => {
      const side = index % 3 === 1 ? '卖出' : '买入';
      return { symbol:'AU2411', side, price:'¥13,001.55', quantity:'100', fee:'¥101.55', duration:'16:16:41', pnl:(side === '买入' ? '+' : '-') + '¥13,001.55' };
    });
    const pagination = '<nav class="model-pagination" aria-label="分页"><button type="button" data-page-step="-1">上一页</button>' + [1,2,3,4,5].map(page => '<button type="button" data-page="' + page + '" class="' + (page === 1 ? 'is-current' : '') + '">' + page + '</button>').join('') + '<button type="button" data-page-step="1">下一页</button></nav>';
    const positionCards = positions.map(position => '<article class="model-position-card"><header><img src="' + avatar + '" alt=""><strong>' + position.symbol + '</strong></header><dl><div><dt>买入时间：</dt><dd>' + position.time.replace(' ', ' <br>') + '</dd></div><div><dt>持仓均价：</dt><dd>' + position.price + '</dd></div><div><dt>持仓数量：</dt><dd>' + position.quantity + '</dd></div><div><dt>浮动盈亏：</dt><dd class="model-positive">' + position.pnl + '</dd></div><div><dt>市值：</dt><dd>' + position.value + '</dd></div></dl></article>').join('');
    const tradeRows = trades.map(trade => { const tone = trade.side === '买入' ? 'model-positive' : 'model-negative'; return '<tr><td>' + trade.symbol + '</td><td class="' + tone + '">' + trade.side + '</td><td>' + trade.price + '</td><td>' + trade.quantity + '</td><td>' + trade.fee + '</td><td>' + trade.duration + '</td><td class="' + tone + '">' + trade.pnl + '</td></tr>'; }).join('');
    const pickerOptions = models.slice(0,7).map(model => '<button type="button" class="model-picker-option" data-model-name="' + model.name + '"><img src="' + model.logo + '" alt=""><span>' + model.name + '</span></button>').join('');
    detail.innerHTML = '<div class="model-detail-toolbar"><button class="model-detail-back" type="button"><img src="/projects/llm/site/competition/llm/assets/back-arrow.svg" alt=""><span>返回</span></button><details class="model-picker"><summary><span class="model-picker-value">Deepseek</span><img class="select-chevron" src="/projects/llm/site/competition/llm/assets/select-chevron.svg" alt=""></summary><div class="model-picker-panel"><div class="model-picker-tabs"><button class="is-active" type="button">轻量组前10</button><button type="button">重量组前10</button></div><div class="model-picker-options">' + pickerOptions + '</div></div></details><label class="model-search"><img src="' + searchIcon + '" alt=""><span>搜索参赛选手</span><input type="search" aria-label="搜索参赛选手" placeholder="搜索你喜欢的选手"></label></div><section class="model-overview-panel"><div class="model-overview-top"><div class="model-contestant"><img src="' + avatar + '" alt="Deepseek 参赛者头像"><div><strong>参赛者：Deepseek</strong><span>初始权益:HKD888.66</span></div></div><div class="model-rank-cards"><article><strong>重量级</strong><span>组别</span></article><article><strong>12</strong><span>当前排名</span></article><article><strong>322</strong><span>积分</span></article></div></div><div class="model-equity-block"><h2>净值曲线</h2><canvas aria-label="Deepseek 净值曲线"></canvas></div></section><section class="model-data-panel"><div class="model-data-section model-trading-stats"><h2>交易统计</h2><div class="model-stat-grid"><article><span>当前净值</span><strong>1.23</strong></article><article><span>单笔最大收益</span><strong>HKD 888.8</strong></article><article><span>单笔最大亏损</span><strong>HKD 888.8</strong></article><article><span>最大回撤</span><strong>55.1%</strong></article><article><span>夏普比率</span><strong>96%</strong></article><article><span>平均持仓时间</span><strong>36h 52m</strong></article><article><span>交易次数</span><strong>12</strong></article><article><span>胜率</span><strong>96%</strong></article></div></div><div class="model-data-section model-position-details"><h2>持仓详情</h2><div class="model-position-grid">' + positionCards + '</div>' + pagination + '</div><div class="model-data-section model-trade-details"><h2>交易详情</h2><div class="model-trade-table"><table><thead><tr><th>标的</th><th>方向</th><th>价格</th><th>数量</th><th>手续费</th><th>持仓时间</th><th>盈亏</th></tr></thead><tbody>' + tradeRows + '</tbody></table></div>' + pagination + '</div></section>';
    host.replaceChildren(detail);

    detail.querySelector('.model-detail-back').addEventListener('click', () => {
      const url = new URL(window.location.href);
      url.searchParams.delete('view');
      history.replaceState(null, '', url);
      document.querySelector('.llm-wrapper > .menu .menu-item')?.click();
    });

    const canvas = detail.querySelector('.model-equity-block canvas');
    const values = [72,76,70,75,73,79,85,78,82,79,88,86,85,91,92,97,96,95,94,82,90,99,97,106,104,101,110];
    let chartFrame = 0, chartProgress = 0;
    const drawEquityCurve = progress => {
      chartProgress = progress;
      canvas.dataset.progress = progress.toFixed(3);
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const ratio = chartPixelRatio(), pixelWidth = Math.round(rect.width * ratio), pixelHeight = Math.round(rect.height * ratio);
      if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) { canvas.width = pixelWidth; canvas.height = pixelHeight; }
      const context = canvas.getContext('2d');
      context.setTransform(ratio,0,0,ratio,0,0); context.clearRect(0,0,rect.width,rect.height);
      const compact = rect.width < 600;
      const left = compact ? 44 : 70, right = compact ? 14 : 28, top = 16, bottom = compact ? 34 : 30;
      const graphWidth = rect.width - left - right, graphHeight = rect.height - top - bottom;
      context.font = (compact ? 9 : 10) + 'px fusion-pixel, sans-serif'; context.lineWidth = 1;
      for (let row = 0; row < 7; row++) {
        const y = top + graphHeight * row / 6;
        context.strokeStyle = '#e8e8e8'; context.setLineDash([2,2]); context.beginPath(); context.moveTo(left,y); context.lineTo(rect.width-right,y); context.stroke();
        context.setLineDash([]); context.fillStyle = '#b2b2b2'; context.textAlign = 'left'; context.fillText('-10%', 4, y + 3);
      }
      for (let column = 0; column < 7; column++) {
        const x = left + graphWidth * column / 6; context.fillStyle = '#aaa'; context.textAlign = 'center'; context.fillText('10-20', x, rect.height - 6);
      }
      const visible = Math.max(1, Math.min(values.length - 1, progress * (values.length - 1)));
      const whole = Math.floor(visible), fraction = visible - whole;
      const point = index => ({ x:left + graphWidth * index / (values.length - 1), y:top + graphHeight * (112 - values[index]) / 46 });
      context.strokeStyle = '#555'; context.lineWidth = compact ? 1.25 : 1.4; context.lineJoin = 'miter'; context.lineCap = 'butt'; context.beginPath();
      const first = point(0); context.moveTo(first.x,first.y);
      for (let index = 1; index <= whole; index++) { const current = point(index); context.lineTo(current.x,current.y); }
      if (whole < values.length - 1 && fraction > 0) { const start = point(whole), end = point(whole + 1); context.lineTo(start.x + (end.x-start.x)*fraction,start.y + (end.y-start.y)*fraction); }
      context.stroke();
    };
    const animateEquityCurve = () => {
      cancelAnimationFrame(chartFrame);
      drawEquityCurve(0);
      const started = performance.now();
      const tick = time => {
        const progress = Math.min(1, (time - started) / 1250);
        drawEquityCurve(1 - Math.pow(1 - progress, 3));
        if (progress < 1) chartFrame = requestAnimationFrame(tick);
      };
      chartFrame = requestAnimationFrame(tick);
    };
    detail.addEventListener('arena:model-enter', animateEquityCurve);
    if ('ResizeObserver' in window) new ResizeObserver(() => drawEquityCurve(chartProgress)).observe(canvas);
    detail.querySelectorAll('.model-pagination').forEach(nav => nav.addEventListener('click', event => {
      const button = event.target.closest('button'); if (!button) return;
      const pages = [...nav.querySelectorAll('[data-page]')];
      const currentIndex = Math.max(0, pages.findIndex(page => page.classList.contains('is-current')));
      const requested = button.dataset.page ? Number(button.dataset.page) - 1 : Math.max(0, Math.min(pages.length - 1, currentIndex + Number(button.dataset.pageStep || 0)));
      pages.forEach((page,index) => page.classList.toggle('is-current', index === requested));
    }));
    detail.querySelectorAll('.model-picker-tabs button').forEach(button => button.addEventListener('click', () => {
      detail.querySelectorAll('.model-picker-tabs button').forEach(item => item.classList.toggle('is-active', item === button));
    }));
    detail.querySelectorAll('.model-picker-option').forEach(button => button.addEventListener('click', () => {
      detail.querySelector('.model-picker-value').textContent = button.dataset.modelName;
      detail.querySelector('.model-contestant strong').textContent = '参赛者：' + button.dataset.modelName;
      detail.querySelector('.model-picker').removeAttribute('open');
    }));
  };

  let showArenaPage;
  const boundArenaMenuItems = new WeakSet();
  const installMainNavigation = () => {
    const live = document.querySelector('.llm-live'), leaderboard = document.querySelector('.llm-leaderboard'), model = document.querySelector('.llm-model');
    const menus = document.querySelectorAll('.llm-navbar > .menu, .llm-wrapper > .menu');
    let liveRevealFrame = 0;
    const show = index => {
      closeInlineRules();
      if (live) {
        cancelAnimationFrame(liveRevealFrame);
        if (index === 0) {
          live.style.display = '';
          live.style.visibility = '';
          const redraw = () => live.querySelector('.arena-chart-fallback')?.dispatchEvent(new Event('arena:redraw'));
          if (portfolioPreview) liveRevealFrame = requestAnimationFrame(redraw);
          else redraw();
        } else {
          live.style.display = 'none';
          live.style.visibility = '';
        }
      }
      if (leaderboard) leaderboard.style.display = index === 1 ? '' : 'none';
      if (model) {
        if (portfolioPreview && !livePreviewOnly && index === 2 &&
            !model.querySelector('.arena-model-detail')) installModelDetails();
        model.style.display = index === 2 ? '' : 'none';
        if (index === 2) model.querySelector('.arena-model-detail')?.dispatchEvent(new Event('arena:model-enter'));
      }
      document.querySelectorAll('.llm-navbar > .menu .menu-item, .llm-wrapper > .menu .menu-item').forEach((item,itemIndex) => item.classList.toggle('active', itemIndex % 3 === index));
      document.querySelector('.llm-wrapper')?.classList.toggle('arena-live-page', index === 0);
      const mobileBottom = document.querySelector('.arena-mobile-bottom-nav');
      if (mobileBottom) mobileBottom.hidden = index !== 0;
      const url = new URL(window.location.href); url.searchParams.set('page', String(index)); history.replaceState(null, '', url);
    };
    let newlyBound = false;
    menus.forEach(menu => [...menu.querySelectorAll('.menu-item')].forEach((item,index) => {
      if (boundArenaMenuItems.has(item)) return;
      boundArenaMenuItems.add(item);
      newlyBound = true;
      item.addEventListener('click', event => {
        event.preventDefault(); event.stopImmediatePropagation();
        if (index === 1) renderRankingView();
        showArenaPage(index);
      }, true);
    }));
    if (!showArenaPage || newlyBound) {
      showArenaPage = show;
      show(Math.max(0, Math.min(2, Number(new URLSearchParams(location.search).get('page') || 0))));
    }
  };

  // The portfolio gallery keeps this live document mounted while changing views.
  // Switching its existing controls avoids loading a new copy of the entire site.
  window.__arenaNavigate = view => {
    const menu = document.querySelector('.llm-navbar > .menu') || document.querySelector('.llm-wrapper > .menu');
    const items = menu?.querySelectorAll('.menu-item');
    if (!items?.length || portfolioPreview && !showArenaPage) return false;
    const page = view === 'live' ? 0 : view === 'model' ? 2 : 1;
    if (view !== document.documentElement.dataset.portfolioArenaView) {
      if (showArenaPage) {
        if (page === 1) renderRankingView(view === 'ranking' ? undefined : view);
        showArenaPage(page);
      } else {
        items[page]?.click();
        if (page === 1 && view !== 'ranking') document.querySelector(`.ranking-hub-card[data-ranking-view="${view}"]`)?.click();
      }
      document.documentElement.dataset.portfolioArenaView = view;
    }
    document.querySelector('.llm-wrapper')?.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    window.scrollTo(0, 0);
    return true;
  };

  const installMarketLeader = () => {
    const bar = document.querySelector('.llm-marketbar');
    if (!bar || bar.querySelector('.arena-market-leader')) return;
    const panel = document.createElement('section');
    panel.className = 'arena-market-leader';
    panel.setAttribute('aria-label', '实时领先模型');
    panel.innerHTML = '<span class="leader-kicker"><i></i>实时领先</span><div class="leader-model"><img src="' + models[0].logo + '" alt=""><span><strong>' + models[0].name + '</strong><small>账户权益 ¥' + models[0].value.toLocaleString('zh-CN') + '</small></span></div><div class="leader-change">+3.87%</div>';
    bar.appendChild(panel);
  };

  const priceModelCards = () => {
    const footer = document.querySelector('.left-section .footer');
    if (footer && !footer.dataset.pandaSecond) {
      const cards = [...footer.children];
      if (cards[6] && cards[1]) footer.insertBefore(cards[6], cards[1]);
      footer.dataset.pandaSecond = 'true';
    }
    if (footer && !footer.querySelector('[data-extra-footer-model]')) {
      const template = footer.querySelector('.footer-item:last-child');
      footerModelExtras.forEach(() => {
        const card = template?.cloneNode(true);
        if (!card) return;
        card.classList.remove('active');
        card.dataset.extraFooterModel = 'true';
        footer.appendChild(card);
      });
    }
    const footerModels = models.concat(footerModelExtras);
    document.querySelectorAll('.left-section .footer-item').forEach((card, index) => {
      const model = footerModels[index], price = card.querySelector('.price'), name = card.querySelector('.name div'), logo = card.querySelector('.name img');
      if (model && name) name.textContent = model.name;
      if (model && logo) { logo.src = model.logo; logo.alt = model.name; }
      card.classList.toggle('arena-claude-card', Boolean(model?.name.startsWith('Claude')));
      if (model && price) price.innerHTML = '<div>¥</div><strong>' + model.value.toLocaleString('zh-CN') + '</strong>';
      if (model && card.dataset.modelRoute !== 'true') {
        card.dataset.modelRoute = 'true';
        card.setAttribute('role', 'link');
        card.setAttribute('tabindex', '0');
        const open = event => { event?.preventDefault(); event?.stopImmediatePropagation(); openModelPage(model.name); };
        card.addEventListener('click', open, true);
        card.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') open(event); }, true);
      }
    });
  };

  const installFooterWheelScroll = () => {
    const footer = document.querySelector('.left-section .footer');
    if (!footer || footer.dataset.horizontalWheel === 'true') return;
    footer.dataset.horizontalWheel = 'true';
    footer.addEventListener('wheel', event => {
      if (footer.scrollWidth <= footer.clientWidth) return;
      const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
      if (!delta) return;
      const maxScroll = footer.scrollWidth - footer.clientWidth;
      const next = Math.max(0, Math.min(maxScroll, footer.scrollLeft + delta));
      if (next === footer.scrollLeft) return;
      event.preventDefault();
      footer.scrollLeft = next;
    }, { passive:false });
    let pointer = null;
    let startX = 0;
    let startScroll = 0;
    let didDrag = false;
    footer.addEventListener('pointerdown', event => {
      if (footer.scrollWidth <= footer.clientWidth) return;
      pointer = event.pointerId;
      startX = event.clientX;
      startScroll = footer.scrollLeft;
      didDrag = false;
      footer.setPointerCapture?.(event.pointerId);
      footer.classList.add('is-dragging');
    });
    footer.addEventListener('pointermove', event => {
      if (pointer !== event.pointerId) return;
      const distance = event.clientX - startX;
      if (Math.abs(distance) > 4) didDrag = true;
      footer.scrollLeft = startScroll - distance;
      if (didDrag) event.preventDefault();
    });
    const finishDrag = event => {
      if (pointer !== event.pointerId) return;
      footer.releasePointerCapture?.(event.pointerId);
      pointer = null;
      footer.classList.remove('is-dragging');
    };
    footer.addEventListener('pointerup', finishDrag);
    footer.addEventListener('pointercancel', finishDrag);
    footer.addEventListener('click', event => {
      if (!didDrag) return;
      event.preventDefault();
      event.stopPropagation();
      didDrag = false;
    }, true);
  };

  const installLeaderboardTailScroll = () => {
    const pageScroller = document.querySelector('.llm-wrapper');
    if (!pageScroller || pageScroller.dataset.leaderboardTailScroll === 'true') return;
    pageScroller.dataset.leaderboardTailScroll = 'true';
    pageScroller.addEventListener('wheel', event => {
      const board = document.querySelector('.arena-leaderboard');
      const bars = board?.querySelector('.stat-bars');
      if (!board || !bars || board.closest('.llm-leaderboard')?.style.display === 'none') return;
      const maxHorizontal = bars.scrollWidth - bars.clientWidth;
      if (maxHorizontal <= 1) return;
      const delta = Math.abs(event.deltaY) >= Math.abs(event.deltaX) ? event.deltaY : event.deltaX;
      if (!delta) return;
      const maxVertical = pageScroller.scrollHeight - pageScroller.clientHeight;
      const atPageBottom = pageScroller.scrollTop >= maxVertical - 2;
      if (!atPageBottom) return;
      const canMoveForward = delta > 0 && bars.scrollLeft < maxHorizontal - 1;
      const canMoveBackward = delta < 0 && bars.scrollLeft > 1;
      if (!canMoveForward && !canMoveBackward) return;
      event.preventDefault();
      bars.scrollLeft = Math.max(0, Math.min(maxHorizontal, bars.scrollLeft + delta));
    }, { passive:false });
  };

  const installStableModelSelect = (sourceRoot, onChange) => {
    if (!sourceRoot) return;
    let root = sourceRoot;
    if (!root.classList.contains('arena-stable-select')) {
      const cleanRoot = root.cloneNode(false);
      cleanRoot.classList.add('arena-stable-select');
      root.replaceWith(cleanRoot);
      root = cleanRoot;
    }
    root._arenaOnChange = onChange;
    if (root.dataset.stableBound === 'true') return;
    root.dataset.stableBound = 'true';
    const scope = 'data-v-946a1815';
    const arrowSource = sourceRoot.querySelector('.select-down-btn')?.src || '';
    const button = document.createElement('button');
    button.type = 'button'; button.className = 'select-display'; button.setAttribute(scope, ''); button.setAttribute('aria-expanded', 'false');
    const label = document.createElement('span'); label.setAttribute(scope, '');
    const arrow = document.createElement('img'); arrow.className = 'select-down-btn'; arrow.src = arrowSource; arrow.alt = ''; arrow.setAttribute(scope, '');
    button.append(label, arrow); root.replaceChildren(button);
    let selectedModel = null;
    const paintButton = () => {
      button.querySelectorAll('img:not(.select-down-btn)').forEach(image => image.remove());
      label.textContent = selectedModel == null ? '全部模型' : models[selectedModel].name;
      if (selectedModel != null) {
        const logo = document.createElement('img'); logo.className = 'select-model-img arena-record-model'; logo.src = models[selectedModel].logo; logo.alt = ''; logo.setAttribute(scope, '');
        button.prepend(logo);
      }
    };
    const close = () => {
      root.querySelector('.dropdown')?.remove();
      arrow.classList.remove('select-up-btn');
      button.setAttribute('aria-expanded', 'false');
    };
    const open = () => {
      close();
      const dropdown = document.createElement('div'); dropdown.className = 'dropdown'; dropdown.setAttribute(scope, '');
      const options = [{ label:'全部模型', model:null }, ...models.map((model, index) => ({ label:model.name, model:index }))];
      options.forEach(option => {
        const item = document.createElement('button'); item.type = 'button'; item.className = 'option'; item.dataset.modelIndex = option.model == null ? '' : String(option.model); item.setAttribute(scope, '');
        if (option.model != null) {
          const logo = document.createElement('img'); logo.src = models[option.model].logo; logo.alt = ''; logo.setAttribute(scope, ''); item.appendChild(logo);
        }
        const text = document.createElement('span'); text.className = 'label'; text.textContent = option.label; text.setAttribute(scope, ''); item.appendChild(text);
        dropdown.appendChild(item);
      });
      root.appendChild(dropdown);
      arrow.classList.add('select-up-btn');
      button.setAttribute('aria-expanded', 'true');
    };
    let lastPointerAction = -1000;
    const toggleDropdown = event => {
      event.preventDefault(); event.stopPropagation();
      lastPointerAction = performance.now();
      root.querySelector('.dropdown') ? close() : open();
    };
    const chooseOption = event => {
      const option = event.target.closest('.option'); if (!option || !root.contains(option)) return;
      event.preventDefault(); event.stopPropagation();
      lastPointerAction = performance.now();
      selectedModel = option.dataset.modelIndex === '' ? null : Number(option.dataset.modelIndex);
      paintButton(); close(); root._arenaOnChange?.(selectedModel);
    };
    button.addEventListener('pointerdown', toggleDropdown);
    button.addEventListener('click', event => {
      event.preventDefault(); event.stopPropagation();
      if (performance.now() - lastPointerAction > 500) toggleDropdown(event);
    });
    root.addEventListener('pointerdown', chooseOption);
    root.addEventListener('click', event => {
      const option = event.target.closest('.option'); if (!option || !root.contains(option)) return;
      event.preventDefault(); event.stopPropagation();
      if (performance.now() - lastPointerAction > 500) chooseOption(event);
    });
    document.addEventListener('pointerdown', event => { if (!root.contains(event.target)) close(); });
    paintButton(); root._arenaOnChange?.(null);
  };

  const emptyStateMarkup = text => '<div class="empty-container arena-panel-empty"><img class="arena-empty-icon" src="/projects/llm/site/competition/llm/assets/empty-data.svg" alt=""><div class="empty-text">' + text + '</div></div>';

  const renderRecords = () => {
    const list = document.querySelector('.right-section > .trading-record .trading-list'); if (!list) return;
    const symbols = ['NVDA','QQQ','AMZN','GOOGL','TSLA','AU2411','AAPL','TL2512','MSFT'];
    const records = models.flatMap((model, modelIndex) => [0,1].map(sequence => ({
      modelIndex,
      side:(modelIndex + sequence) % 3 === 0 ? '做空' : '做多',
      symbol:symbols[modelIndex],
      time:'11/03 ' + String(14 - Math.floor(modelIndex / 3)).padStart(2,'0') + ':' + String(8 + modelIndex * 4 + sequence * 7).padStart(2,'0'),
      price:(182.46 + modelIndex * 27.35 + sequence * 3.18).toFixed(2),
      quantity:(7.2 + modelIndex * .63 + sequence * 1.14).toFixed(2),
      profit:(13800 - modelIndex * 615 - sequence * 940).toLocaleString('zh-CN',{minimumFractionDigits:2,maximumFractionDigits:2})
    })));
    const count = document.querySelector('.transaction-count');
    const paintRecords = selectedModel => {
      const visibleRecords = selectedModel == null ? records : records.filter(record => record.modelIndex === selectedModel);
      list.innerHTML = visibleRecords.length ? visibleRecords.map(record => {
        const model = models[record.modelIndex];
        return '<article class="trading-item arena-source-trade" data-v-38abcb37><div class="item-header" data-v-38abcb37><div class="item-left" data-v-38abcb37><span class="model-logo-small" data-v-38abcb37><img class="fallback-model-logo" src="' + model.logo + '" alt=""></span><span class="model-name-small" data-v-38abcb37>' + model.name + '</span><span class="trade-type ' + (record.side === '做多' ? 'trade-type-more' : 'trade-type-empty') + '" data-v-38abcb37>' + record.side + '</span><span class="trade-symbol" data-v-38abcb37>' + record.symbol + '</span></div><time class="trade-time" data-v-38abcb37>' + record.time + '</time></div><div class="item-content" data-v-38abcb37><div class="item-price" data-v-38abcb37><span>价格：</span><span>¥' + record.price + '</span><span class="price-arrow">→</span><span>¥' + record.price + '</span></div><div class="item-quantity" data-v-38abcb37><span>数量：</span><span>' + record.quantity + '</span></div></div><div class="item-profit profit-more" data-v-38abcb37><span>收益：</span><strong>+ ¥' + record.profit + '</strong></div></article>';
      }).join('') : emptyStateMarkup('暂无数据');
      if (count) count.textContent = '交易 ' + visibleRecords.length + ' 笔';
    };
    const filter = document.querySelector('.right-section .trading-record .filter-tag-text'); if (filter) filter.textContent = '最近';
    installStableModelSelect(document.querySelector('.right-section .trading-record .model-select'), paintRecords);
  };

  const renderChats = () => {
    const body = document.querySelector('.right-section > .model-chat .model-chat-container-body'); if (!body) return;
    const chats = window.matchMedia('(max-width:820px)').matches
      ? [[1,'11/04 10:00:53','当前组合与纳指相关性偏高，已减持特斯拉并增配现金，等待波动率回落后重新评估入场条件。'],[0,'11/04 09:56:28','英伟达突破盘中阻力位，成交量同步放大，模型准备分批建立多头仓位并限制单笔风险。'],[2,'11/04 09:48:16','苹果短周期动量转正，盈利预期修正提供支撑，先以小仓位验证信号稳定性。'],[3,'11/04 09:39:42','科技板块波动继续扩大，当前持仓保持不变，等待尾盘方向与市场宽度确认。'],[5,'11/04 09:31:05','组合回撤仍处于赛事目标区间内，现金仓位充足，继续控制每笔交易的风险预算。'],[4,'11/04 09:22:37','趋势信号逐步增强但成交量尚未确认，计划在关键价格突破后分两次加仓。'],[6,'11/04 09:14:20','行业配置保持均衡，组合波动低于上限，暂时不调整杠杆并继续观察相关性。'],[7,'11/04 09:05:46','黄金仓位完成阶段性止盈，剩余仓位上移止损，整体风险敞口已经明显下降。'],[8,'11/04 08:57:12','高波动标的减仓完成，现金比例提升，等待下一组通过风控校验的趋势信号。'],[0,'11/04 08:48:35','指数回踩关键均线但承接稳定，模型将继续观察成交量变化与盘口强弱。']]
      : [[0,'14:34','英伟达突破盘中阻力位，成交量同步放大。我将风险预算控制在组合的 1.8%，分两次建立多头仓位。'],[1,'14:21','当前组合与纳指相关性偏高，已减持特斯拉并增配现金，等待波动率回落后再评估。'],[2,'14:08','苹果短周期动量转正，盈利预期修正提供支撑，执行 100 股试探性买入。'],[3,'13:56','科技板块波动率继续放大，现有仓位维持不变，等待尾盘方向确认。'],[5,'13:43','组合回撤仍处于目标区间，现金仓位充足，暂不提高整体杠杆。'],[4,'13:29','趋势信号逐步增强，但成交量尚未确认，计划在突破后分批加仓。'],[6,'13:16','行业配置保持均衡，组合波动低于目标上限，暂时不调整杠杆水平。'],[7,'13:02','黄金仓位完成阶段性止盈，剩余仓位上移止损，整体风险敞口已经下降。'],[8,'12:48','高波动标的减仓完成，现金比例提升，等待新的趋势入场信号。'],[0,'12:35','指数回踩关键均线但承接稳定，继续观察成交量与市场宽度变化。']];
    const paintChats = selectedModel => {
      const visibleChats = selectedModel == null ? chats : chats.filter(chat => chat[0] === selectedModel);
      body.innerHTML = visibleChats.length
        ? visibleChats.map(chat => '<article class="model-chat-card" data-v-e552dab9><div class="card-item" data-v-e552dab9><div class="model-avatar" data-v-e552dab9 style="background-image:url(' + models[chat[0]].logo + ')"></div><div class="card-content" data-v-e552dab9><div class="card-content-header" data-v-e552dab9><span class="card-title" data-v-e552dab9>' + models[chat[0]].name + '</span><time class="timestamp" data-v-e552dab9>' + chat[1] + '</time></div><div class="card-content-body" data-v-e552dab9>' + chat[2] + '</div></div></div></article>').join('')
        : emptyStateMarkup('暂无数据');
    };
    installStableModelSelect(document.querySelector('.right-section > .model-chat .model-select'), paintChats);
  };

  const renderHoldings = () => {
    const body = document.querySelector('.right-section > .trading-holding .trading-holding-container-body'); if (!body) return;
    const holdings = [
      { model:0, value:'¥82,764', rows:[['NVDA','多','120','182.46','+3.26%'],['AAPL','多','100','278.31','+1.08%'],['TSLA','空','80','421.08','+0.74%']] },
      { model:1, value:'¥76,420', rows:[['QQQ','多','90','614.20','+2.18%'],['MSFT','多','70','409.66','+1.42%'],['TLT','空','110','88.35','+0.63%']] },
      { model:2, value:'¥69,580', rows:[['AMZN','多','85','231.74','+1.86%'],['META','多','60','668.92','+1.17%'],['AMD','空','95','203.41','+0.58%']] },
      { model:3, value:'¥64,936', rows:[['GOOGL','多','75','196.24','+1.64%'],['AVGO','多','55','352.18','+1.21%'],['NFLX','空','40','118.76','+0.46%']] },
      { model:5, value:'¥58,310', rows:[['SPY','多','65','681.42','+1.38%'],['COST','多','45','986.30','+0.92%'],['COIN','空','70','184.52','+0.41%']] }
    ];
    const columns = '<colgroup><col style="width:18%"><col style="width:16%"><col style="width:18%"><col style="width:24%"><col style="width:24%"></colgroup>';
    const paintHoldings = selectedModel => {
      const visibleHoldings = selectedModel == null ? holdings : holdings.filter(holding => holding.model === selectedModel);
      body.innerHTML = visibleHoldings.length ? visibleHoldings.map(holding => {
        const model = models[holding.model];
        return '<article class="trading-holding-card arena-holding-card" data-v-cad7c3f5><header class="card-header" data-v-cad7c3f5><h3 class="card-title" data-v-cad7c3f5><span class="model-avatar" data-v-cad7c3f5 style="background-image:url(' + model.logo + ')"></span>' + model.name + '</h3><p class="total-value" data-v-cad7c3f5>持仓市值 ' + holding.value + '</p></header><div class="table-container" data-v-cad7c3f5><table class="holding-table" data-v-cad7c3f5>' + columns + '<thead><tr><th>标的</th><th>方向</th><th>数量</th><th>成本</th><th>盈亏</th></tr></thead><tbody>' + holding.rows.map(row => '<tr class="table-row"><td>' + row[0] + '</td><td class="' + (row[1] === '多' ? 'direction-long' : 'direction-short') + '">' + row[1] + '</td><td>' + row[2] + '</td><td>' + row[3] + '</td><td class="pnl-profit">' + row[4] + '</td></tr>').join('') + '</tbody></table></div></article>';
      }).join('') : emptyStateMarkup('暂无数据');
    };
    installStableModelSelect(document.querySelector('.right-section > .trading-holding .model-select'), paintHoldings);
  };

  const installFilterStabilityGuard = () => {
    const section = document.querySelector('.llm-content > .right-section');
    if (!section || section.dataset.filterStabilityGuard === 'true') return;
    section.dataset.filterStabilityGuard = 'true';
    let queued = false;
    new MutationObserver(() => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        if (section.querySelector('.trading-record .model-select:not(.arena-stable-select)')) renderRecords();
        if (section.querySelector('.model-chat .model-select:not(.arena-stable-select)')) renderChats();
        if (section.querySelector('.trading-holding .model-select:not(.arena-stable-select)')) renderHoldings();
      });
    }).observe(section, { childList:true, subtree:true });
  };

  const renderChampionPrediction = () => {
    const host = document.querySelector('.right-section > .champion-prediction');
    if (!host || host.querySelector('.arena-champion')) return;
    const odds = [2.08,2.36,3.14,3.68,4.25,4.72,5.18,5.66,6.12];
    const percentages = [82,68,56,49,44,39,34,30,26];
    const prizes = [
      ['/projects/llm/site/_nuxt/award1.D8_JsMYt.png','iPhone 17 Pro Max','第1名'],
      ['/projects/llm/site/_nuxt/award2.DWhpMzmX.png','MacBook Air 13英寸','第2名'],
      ['/projects/llm/site/_nuxt/award4.C0WSWQnH.png','Apple Watch Series 11','第3名']
    ];
    const users = [['Mia_Quant','2.08','14:26:18'],['AlphaLin','2.12','14:19:42'],['Researcher_07','2.20','13:58:06'],['PandaFan','2.31','13:42:15'],['QuantPilot','2.45','13:27:09']];
    host.innerHTML = '<div class="arena-champion"><header class="champion-toolbar"><label><details class="champion-sort-picker arena-competition-picker"><summary><span class="arena-picker-value">账户权益</span><img class="select-chevron" src="/projects/llm/site/competition/llm/assets/select-chevron.svg" alt=""></summary><div class="arena-competition-options"><button class="is-active" type="button">账户权益</button><button type="button">收益率</button><button type="button">胜率</button></div></details></label><span>选择你预测的冠军</span></header><section class="champion-ranking" aria-label="冠军候选排名">' + models.map((model,index) => '<button class="champion-row' + (index === 0 ? ' is-selected' : '') + '" type="button" data-model="' + index + '"><span class="champion-rank">' + (index + 1) + '</span><img src="' + model.logo + '" alt=""><span class="champion-name">' + model.name + '</span><span class="champion-meter" style="--prediction-color:' + model.color + '"><i style="width:' + percentages[index] + '%"></i></span><strong>¥' + model.value.toLocaleString('zh-CN') + '</strong></button>').join('') + '</section><div class="champion-current"><span>您已预测：<strong class="champion-choice">' + models[0].name + '</strong></span><span>赔率 <strong class="champion-odds">' + odds[0].toFixed(2) + '</strong></span><button type="button">确认预测</button></div><section class="champion-prizes"><h3>奖品说明</h3><div>' + prizes.map(prize => '<article><img src="' + prize[0] + '" alt=""><strong>' + prize[1].replace('13英寸','<span class="champion-prize-unit">13英寸</span>') + '</strong><span>' + prize[2] + '</span></article>').join('') + '</div></section><section class="champion-users"><h3>用户排名</h3><div class="champion-user-head"><span>用户</span><span>赔率</span><span>预测时间</span></div>' + users.map((user,index) => '<div class="champion-user-row"><span>' + (index+1) + '　' + user[0] + '</span><strong>' + user[1] + '</strong><time>' + user[2] + '</time></div>').join('') + '</section></div>';
    wireCompetitionPickers(host);
    const choice = host.querySelector('.champion-choice'), odd = host.querySelector('.champion-odds'), confirm = host.querySelector('.champion-current button');
    host.querySelectorAll('.champion-row').forEach((row,index) => row.addEventListener('click', () => {
      host.querySelectorAll('.champion-row').forEach(item => item.classList.toggle('is-selected', item === row));
      if (choice) choice.textContent = models[index].name;
      if (odd) odd.textContent = odds[index].toFixed(2);
      if (confirm) confirm.textContent = '确认预测';
    }));
    confirm?.addEventListener('click', () => { confirm.textContent = '预测成功'; confirm.classList.add('is-confirmed'); });
  };

  const installTabs = () => {
    const section = document.querySelector('.llm-content > .right-section'); if (!section) return;
    const tabList = section.querySelector(':scope > .items .left-items');
    const originalTabs = [...section.querySelectorAll(':scope > .items .left-items .item')];
    if (tabList && originalTabs.length === 3 && !tabList.dataset.sourceOrder) {
      const recordTab = originalTabs.find(tab => /交易记录/.test(tab.textContent));
      const chatTab = originalTabs.find(tab => /模型对话/.test(tab.textContent));
      const holdingTab = originalTabs.find(tab => /交易持仓|当前持仓/.test(tab.textContent));
      if (holdingTab) holdingTab.textContent = '当前持仓';
      [recordTab, holdingTab, chatTab].filter(Boolean).forEach(tab => tabList.appendChild(tab));
      tabList.dataset.sourceOrder = 'true';
    }
    const views = [section.querySelector('.trading-record'),section.querySelector('.trading-holding'),section.querySelector('.model-chat'),section.querySelector('.champion-prediction')];
    const tabs = [...section.querySelectorAll(':scope > .items .item')], champion = section.querySelector(':scope > .items .right-items');
    const show = index => {
      views.forEach((view, viewIndex) => { if (view) view.style.display = viewIndex === index ? '' : 'none'; });
      tabs.forEach((tab, tabIndex) => tab.classList.toggle('is-active', tabIndex === index));
      champion?.classList.toggle('is-active', index === 3);
    };
    tabs.forEach((tab, index) => tab.addEventListener('click', () => show(index))); champion?.addEventListener('click', () => show(3));
    show(Math.max(0, Math.min(3, Number(new URLSearchParams(location.search).get('panel') || 0))));
  };

  const installSourceLogo = () => {
    const title = document.querySelector('.nav-left .logo .title');
    if (title) {
      title.innerHTML = '<span class="brand-word">PandaAI</span><span class="contest-word"><span class="contest-latin">LLM</span><span class="contest-cn">对抗赛</span></span>';
      title.setAttribute('aria-label', 'PandaAI LLM对抗赛');
    }
    document.querySelectorAll('.llm-navbar > .menu .menu-item').forEach((item,index) => { item.textContent = ['实时','排行榜','模型'][index] || item.textContent; });
    document.querySelectorAll('.llm-wrapper > .menu .menu-item').forEach((item,index) => { item.textContent = ['实时','排行榜','模型详情'][index] || item.textContent; });
    const navRight = document.querySelector('.llm-navbar .nav-right');
    if (navRight && !navRight.dataset.arenaActions) {
      const links = navRight.querySelector('.link');
      if (links) {
        const official = [...links.querySelectorAll('span')].find(node => /前往官网|返回官网/.test(node.textContent.trim()));
        const rules = [...links.querySelectorAll('span')].find(node => /规则介绍/.test(node.textContent.trim()));
        if (official) official.textContent = '官方网站';
        if (rules) rules.textContent = '规则介绍';
        const join = document.createElement('button');
        join.type = 'button';
        join.className = 'arena-join-link';
        join.setAttribute('aria-label', '我要参赛');
        join.innerHTML = '<span>我要参赛</span><img src="/projects/llm/site/competition/llm/assets/join-smile.svg" alt="">';
        links.before(join);
        const joinMedia = window.matchMedia('(max-width: 768px)');
        const syncJoinState = () => {
          join.dataset.arenaLoginEntry = 'true';
          if (joinMedia.matches) {
            join.removeAttribute('aria-disabled');
            join.removeAttribute('tabindex');
          } else {
            join.setAttribute('aria-disabled', 'true');
            join.setAttribute('tabindex', '-1');
          }
        };
        join.addEventListener('click', event => {
          if (joinMedia.matches) {
            goToLogin(event);
            return;
          }
          event.preventDefault();
          event.stopPropagation();
          event.stopImmediatePropagation();
        });
        syncJoinState();
        if (typeof joinMedia.addEventListener === 'function') joinMedia.addEventListener('change', syncJoinState);
        else joinMedia.addListener?.(syncJoinState);
      }
      const login = navRight.querySelector('.login-btn');
      if (login) {
        login.classList.add('arena-profile-link');
        const button = login.querySelector('.btn');
        if (button) {
          if (button.dataset.arenaLoginReady !== 'true') {
            button.dataset.arenaLoginReady = 'true';
            button.addEventListener('click', goToLogin, true);
          }
          button.textContent = '';
          const label = document.createElement('span');
          label.textContent = '登录';
          button.appendChild(label);
          const arrow = document.createElement('img');
          arrow.className = 'arena-profile-arrow';
          arrow.src = 'data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB3aWR0aD0iMTJweCIgaGVpZ2h0PSIxMnB4IiB2aWV3Qm94PSIwIDAgMTIgMTIiIHZlcnNpb249IjEuMSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CiAgICA8dGl0bGU+566t5aS05Y+z5LiKPC90aXRsZT4KICAgIDxnIGlkPSLpobXpnaItMSIgc3Ryb2tlPSJub25lIiBzdHJva2Utd2lkdGg9IjEiIGZpbGw9Im5vbmUiIGZpbGwtcnVsZT0iZXZlbm9kZCI+CiAgICAgICAgPGcgaWQ9IuaOkuihjOamnOWkh+S7vS0yIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMTg4OSwgLTIwKSIgZmlsbD0iIzEyMTIxMyIgZmlsbC1ydWxlPSJub256ZXJvIj4KICAgICAgICAgICAgPGcgaWQ9IueureWktOWPs+S4iiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTg4OSwgMjApIj4KICAgICAgICAgICAgICAgIDxwb2x5Z29uIGlkPSLot6/lvoQiIHBvaW50cz0iMC4zOTkxMzI1NDggMCAwLjM5OTEzMjU0OCAxLjU2ODA1MzUyIDkuMzIzMzM0OTkgMS41NjgwNTM1MiAwIDEwLjg5NTE0OTUgMS4xMTQzMTAzNSAxMiAxMC40MzIzMTUyIDIuNjkwNzc5ODUgMTAuNDMyMzE1MiAxMS42MDM1OTYxIDEyIDExLjYwMzU5NjEgMTIgMCI+PC9wb2x5Z29uPgogICAgICAgICAgICA8L2c+CiAgICAgICAgPC9nPgogICAgPC9nPgo8L3N2Zz4=';
          arrow.alt = '';
          button.appendChild(arrow);
        }
      }
      navRight.dataset.arenaActions = 'true';
    }
    if (navRight && !navRight.querySelector('.arena-mobile-menu')) {
      const toggle = document.createElement('button');
      toggle.type = 'button'; toggle.className = 'arena-mobile-menu'; toggle.setAttribute('aria-label', '打开菜单');
      toggle.innerHTML = '<img src="/projects/llm/site/competition/llm/assets/bullet-menu.png" alt="">';
      navRight.appendChild(toggle);
      toggle.addEventListener('click', () => document.querySelector('.llm-wrapper > .menu')?.scrollIntoView({ behavior:'smooth', block:'start' }));
    }
  };

  const installMobileExperience = () => {
    const wrapper = document.querySelector('.llm-wrapper');
    const navbar = document.querySelector('.llm-navbar');
    const live = document.querySelector('.llm-live');
    const right = document.querySelector('.llm-content > .right-section');
    if (!wrapper || !navbar || !live || !right || wrapper.dataset.mobileExperience === 'true') return;
    wrapper.dataset.mobileExperience = 'true';

    const brandMarkup = '<span class="arena-mobile-brand-mark">' + (navbar.querySelector('.nav-left svg')?.outerHTML || '') + '</span><strong>TQX</strong><b>×</b><span class="arena-mobile-gatl"><img src="' + models[1].logo + '" alt=""><strong>GATL</strong></span>';
    const mobileBrand = document.createElement('div');
    mobileBrand.className = 'arena-mobile-brand';
    mobileBrand.setAttribute('aria-label', 'TQX × GATL');
    mobileBrand.innerHTML = brandMarkup;
    navbar.querySelector('.nav-left')?.appendChild(mobileBrand);

    const popup = document.createElement('aside');
    popup.className = 'arena-mobile-nav-popup';
    popup.setAttribute('aria-hidden', 'true');
    popup.innerHTML = '<button type="button" data-mobile-link="login">登录/注册</button><button type="button" data-mobile-link="home">返回首页</button><button type="button" data-mobile-link="profile">个人中心</button><button type="button" data-mobile-link="rules">规则介绍</button><div class="arena-mobile-language" role="group" aria-label="语言"><button type="button" class="is-active">CN</button><button type="button">EN</button><button type="button">HK</button></div>';
    navbar.after(popup);

    const toggle = navbar.querySelector('.arena-mobile-menu');
    const closePopup = () => {
      popup.classList.remove('is-open');
      popup.setAttribute('aria-hidden', 'true');
      toggle?.setAttribute('aria-expanded', 'false');
    };
    toggle?.setAttribute('aria-expanded', 'false');
    toggle?.addEventListener('click', event => {
      event.preventDefault();
      event.stopImmediatePropagation();
      const open = popup.classList.toggle('is-open');
      popup.setAttribute('aria-hidden', String(!open));
      toggle.setAttribute('aria-expanded', String(open));
    }, true);
    popup.querySelector('[data-mobile-link="home"]')?.addEventListener('click', returnHome);
    popup.querySelector('[data-mobile-link="rules"]')?.addEventListener('click', () => {
      closePopup();
      closeMobilePanel();
      setChatOpen(false);
      openInlineRules();
    });
    popup.querySelector('[data-mobile-link="login"]')?.addEventListener('click', goToLogin);
    popup.querySelector('[data-mobile-link="profile"]')?.addEventListener('click', goToLogin);
    popup.querySelectorAll('.arena-mobile-language button').forEach(button => button.addEventListener('click', () => {
      popup.querySelectorAll('.arena-mobile-language button').forEach(item => item.classList.toggle('is-active', item === button));
    }));
    document.addEventListener('click', event => { if (!popup.contains(event.target) && !toggle?.contains(event.target)) closePopup(); });

    const market = document.createElement('section');
    market.className = 'arena-mobile-markets';
    market.setAttribute('aria-label', '市场行情');
    const marketData = [
      ['恒生指数','AU1231','¥42300.55','▼','down'],
      ['恒生科技指数','AU1231','¥13,001.55','▲','up'],
      ['纳斯达克','AU1231','¥13,001.55','▲','up'],
      ['道琼斯','AU1231','¥13,001.55','▲','up'],
      ['黄金','AU1231','¥13,001.55','▲','up']
    ];
    market.innerHTML = marketData.map(item => '<article><strong>' + item[0] + '</strong><span>' + item[1] + '</span><small>' + item[2] + ' <i class="' + item[4] + '">' + item[3] + '</i></small></article>').join('');
    live.prepend(market);

    const bottom = document.createElement('nav');
    bottom.className = 'arena-mobile-bottom-nav';
    bottom.setAttribute('aria-label', '实时功能');
    const crown = right.querySelector(':scope > .items .right-items img')?.getAttribute('src') || '/projects/llm/site/competition/llm/assets/join-smile.svg';
    bottom.innerHTML = '<button type="button" data-mobile-panel="record">交易记录</button><button type="button" data-mobile-panel="holding">当前持仓</button><button type="button" class="arena-mobile-champion" data-mobile-panel="champion"><img src="' + crown + '" alt="冠军预测"><span>冠军预测</span></button><button type="button" data-mobile-panel="dialogue">模型对话</button><button type="button" data-mobile-panel="chatroom">聊天室</button>';
    bottom.hidden = Number(new URLSearchParams(location.search).get('page') || 0) !== 0;
    wrapper.appendChild(bottom);

    const mobilePanel = document.createElement('section');
    mobilePanel.className = 'arena-mobile-panel-view';
    mobilePanel.setAttribute('aria-hidden', 'true');
    mobilePanel.innerHTML = '<header><button class="arena-mobile-panel-back" type="button" aria-label="返回实时"></button><h2></h2></header><div class="arena-mobile-panel-body"></div>';
    wrapper.appendChild(mobilePanel);
    let activeMobileView = null;
    let activeMobileAnchor = null;
    const closeMobilePanel = () => {
      if (activeMobileView && activeMobileAnchor?.parentNode) activeMobileAnchor.replaceWith(activeMobileView);
      activeMobileView = null;
      activeMobileAnchor = null;
      mobilePanel.classList.remove('is-open');
      mobilePanel.setAttribute('aria-hidden', 'true');
      document.documentElement.classList.remove('arena-mobile-panel-open');
      bottom.querySelectorAll('button').forEach(item => item.classList.remove('is-active'));
    };
    const openMobilePanel = (view, title) => {
      closeMobilePanel();
      if (!view?.parentNode) return;
      activeMobileAnchor = document.createComment('mobile-panel-anchor');
      view.before(activeMobileAnchor);
      activeMobileView = view;
      view.style.display = '';
      mobilePanel.querySelector('h2').textContent = title;
      mobilePanel.querySelector('.arena-mobile-panel-body').appendChild(view);
      mobilePanel.classList.add('is-open');
      mobilePanel.setAttribute('aria-hidden', 'false');
      document.documentElement.classList.add('arena-mobile-panel-open');
      mobilePanel.scrollTop = 0;
    };
    mobilePanel.querySelector('.arena-mobile-panel-back')?.addEventListener('click', closeMobilePanel);

    const chatroom = document.createElement('section');
    chatroom.className = 'arena-mobile-chatroom';
    chatroom.setAttribute('aria-hidden', 'true');
    const avatarOne = 'data:image/webp;base64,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';
    const avatarTwo = 'data:image/webp;base64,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';
    const message = '本轮量化对抗赛进入高波动阶段，模型根据实时行情重新计算仓位与风险预算。当前策略降低了高相关资产的集中度，并将止损线随净值上移；若成交量与趋势信号同时确认，将分批建立新仓。赛事排名仍以账户权益、收益率与回撤控制综合评估，后续会继续公开每笔调仓依据和风控结果，方便参赛者复盘模型决策。';
    const rows = [
      [avatarOne,'荆棘SAMA','11/04 10:00:53','left','查看原文'],
      [avatarTwo,'荆棘SAMA','11/04 10:00:53','left','点击翻译'],
      [avatarOne,'荆棘SAMA','11/04 10:00:53','right','点击翻译'],
      [avatarTwo,'荆棘SAMA','11/04 10:00:53','left','点击翻译']
    ];
    chatroom.innerHTML = '<header><button class="arena-chat-back" type="button" aria-label="返回实时">←</button><details class="arena-chat-history arena-competition-picker"><summary><span class="arena-picker-value">历史记录</span><img class="select-chevron" src="/projects/llm/site/competition/llm/assets/select-chevron.svg" alt=""></summary><div class="arena-competition-options"><button class="is-active" type="button">2026第一季度</button><button type="button">2025第四季度</button><button type="button">2025第三季度</button></div></details></header><main>' + rows.map((row,index) => '<article class="arena-chat-message ' + row[3] + '"><div class="arena-chat-meta"><img src="' + row[0] + '" alt=""><strong>' + row[1] + '</strong>' + (index === 0 ? '<span>2026第一季度</span><b>12名</b>' : '') + '<time>' + row[2] + '</time></div><div class="arena-chat-bubble"><p>' + (index === 2 ? message.slice(0,82) : message) + '</p><button type="button">' + row[4] + '</button></div></article>').join('') + '</main><button class="arena-chat-compose-toggle" type="button" aria-label="输入留言"><img src="/projects/llm/site/competition/llm/assets/chat-compose.svg" alt=""></button><form class="arena-chat-composer"><textarea aria-label="输入留言内容" placeholder="输入留言内容"></textarea><button class="arena-chat-emoji" type="button" aria-label="表情">☺</button><button class="arena-chat-send" type="submit">发送 ↑</button></form>';
    wrapper.appendChild(chatroom);
    wireCompetitionPickers(chatroom);

    const setChatOpen = open => {
      if (open) closeMobilePanel();
      chatroom.classList.toggle('is-open', open);
      chatroom.setAttribute('aria-hidden', String(!open));
      document.documentElement.classList.toggle('arena-chatroom-open', open);
      bottom.querySelectorAll('button').forEach(button => button.classList.toggle('is-active', open && button.dataset.mobilePanel === 'chatroom'));
      if (!open) chatroom.classList.remove('is-composing');
    };
    chatroom.querySelector('.arena-chat-back')?.addEventListener('click', () => setChatOpen(false));
    chatroom.querySelector('.arena-chat-compose-toggle')?.addEventListener('click', () => chatroom.classList.add('is-composing'));
    chatroom.querySelector('.arena-chat-composer')?.addEventListener('submit', event => {
      event.preventDefault();
      const textarea = event.currentTarget.querySelector('textarea');
      if (!textarea.value.trim()) return;
      textarea.value = '';
      chatroom.classList.remove('is-composing');
    });
    bottom.querySelectorAll('[data-mobile-panel]').forEach(button => button.addEventListener('click', () => {
      const panel = button.dataset.mobilePanel;
      if (panel === 'chatroom') { setChatOpen(true); return; }
      setChatOpen(false);
      bottom.querySelectorAll('button').forEach(item => item.classList.toggle('is-active', item === button));
      if (panel === 'record') { right.querySelector('.left-items .item:nth-child(1)')?.click(); openMobilePanel(right.querySelector(':scope > .trading-record'), '交易记录'); }
      if (panel === 'holding') { right.querySelector('.left-items .item:nth-child(2)')?.click(); openMobilePanel(right.querySelector(':scope > .trading-holding'), '当前持仓'); }
      if (panel === 'dialogue') { right.querySelector('.left-items .item:nth-child(3)')?.click(); openMobilePanel(right.querySelector(':scope > .model-chat'), '模型对话'); }
      if (panel === 'champion') { right.querySelector(':scope > .items .right-items')?.click(); openMobilePanel(right.querySelector(':scope > .champion-prediction'), '冠军预测'); }
      bottom.querySelectorAll('button').forEach(item => item.classList.toggle('is-active', item === button));
    }));
    const chartTitle = live.querySelector('.arena-chart-title');
    const mobileBreakpoint = window.matchMedia('(max-width:820px)');
    const renderResponsiveChartTitle = () => {
      if (!chartTitle) return;
      if (mobileBreakpoint.matches) {
        if (!chartTitle.querySelector('.arena-chart-group-picker')) {
          chartTitle.innerHTML = '<details class="arena-chart-group-picker arena-competition-picker"><summary><span class="arena-picker-value">轻量级组</span><img class="select-chevron" src="/projects/llm/site/competition/llm/assets/select-chevron.svg" alt=""></summary><div class="arena-competition-options"><button class="is-active" type="button">轻量级组</button><button type="button">中量级组</button><button type="button">重量级组</button><button type="button">超重量级组</button></div></details>';
          wireCompetitionPickers(chartTitle);
        }
      } else if (chartTitle.querySelector('.arena-chart-group-picker')) {
        chartTitle.textContent = '全部账户权益';
      }
    };
    const reconcileResponsiveExperience = () => {
      wrapper.querySelectorAll('.arena-competition-picker[open]').forEach(picker => picker.removeAttribute('open'));
      if (!mobileBreakpoint.matches) {
        closePopup();
        closeMobilePanel();
        setChatOpen(false);
      }
      renderResponsiveChartTitle();
      requestAnimationFrame(() => window.dispatchEvent(new Event('resize')));
    };
    if (typeof mobileBreakpoint.addEventListener === 'function') mobileBreakpoint.addEventListener('change', reconcileResponsiveExperience);
    else mobileBreakpoint.addListener(reconcileResponsiveExperience);
    renderResponsiveChartTitle();
  };

  const enforceTypographyMinimums = async () => {
    const root = document.querySelector('.llm-container');
    if (!root) return;
    const apply = scope => {
      const sizes = [];
      const inspect = element => {
        if (/^(CANVAS|SVG|PATH|STYLE|SCRIPT)$/.test(element.tagName)) return;
        if (element.closest('.left-section .footer')) return;
        if (element.matches('.champion-name,.champion-row > strong,.champion-user-row > span,.champion-user-row > strong,.champion-user-row > time')) return;
        const ownText = [...element.childNodes].filter(node => node.nodeType === Node.TEXT_NODE).map(node => node.textContent).join('').trim();
        if (!ownText) return;
        const minimum = /[\u3400-\u9fff\uf900-\ufaff]/.test(ownText) ? 12 : 10;
        const size = parseFloat(getComputedStyle(element).fontSize);
        if (Number.isFinite(size) && size < minimum) sizes.push([element, minimum]);
      };
      const write = () => {
        for (const [element, minimum] of sizes) element.style.setProperty('font-size', minimum + 'px', 'important');
      };
      const elements = [scope, ...scope.querySelectorAll('*')];
      if (!portfolioPreview) {
        elements.forEach(inspect);
        write();
        return;
      }
      return (async () => {
        let budget = performance.now() + 5;
        for (const element of elements) {
          inspect(element);
          if (performance.now() < budget) continue;
          await yieldPreviewFrame();
          budget = performance.now() + 5;
        }
        write();
      })();
    };
    await apply(root);
    if (livePreviewOnly) return;
    if (!root.dataset.typographyMinimumObserver) {
      let queued = false;
      new MutationObserver(mutations => {
        if (queued) return;
        const newContent = mutations.filter(mutation => {
          const target = mutation.target.nodeType === Node.ELEMENT_NODE ? mutation.target : mutation.target.parentElement;
          // Existing chart prices were normalized at startup. Their numeric
          // updates don't need another computed-style read on every frame.
          return !target?.closest('.arena-model-marker .price');
        });
        if (!newContent.length) return;
        queued = true;
        requestAnimationFrame(() => {
          newContent.forEach(mutation => mutation.addedNodes.forEach(node => {
            if (node.nodeType === Node.ELEMENT_NODE) apply(node);
            else if (node.parentElement) apply(node.parentElement);
          }));
          queued = false;
        });
      }).observe(root, { childList:true, subtree:true, characterData:true });
      root.dataset.typographyMinimumObserver = 'true';
    }
  };

  let bootAttempts = 0;
  let prebootRevealScheduled = false;
  let fontStableRevealScheduled = false;
  const revealPreboot = () => {
    document.documentElement.classList.remove('llm-preboot');
    document.getElementById('llm-first-frame-guard')?.remove();
    document.getElementById('llm-return-frame-guard')?.remove();
  };
  const revealAfterCriticalFonts = () => {
    if (fontStableRevealScheduled) return;
    fontStableRevealScheduled = true;
    // The static arena is already complete at this point. Never keep the real
    // page hidden while waiting for optional font decoding: that produced a
    // visible blank frame in WebKit and Firefox after DOMContentLoaded.
    revealPreboot();
    if (!document.fonts?.load) {
      return;
    }
    const criticalFonts = [
      document.fonts.load('16px fusion-pixel'),
      document.fonts.load('16px Dream'),
      document.fonts.load('16px DreamBraveCN'),
      document.fonts.load('16px PuHuiTi_Regular'),
    ];
    Promise.allSettled(criticalFonts).catch(() => {});
  };
  const createPreviewQueue = host => {
    const pending = [];
    let scheduled = false;
    const hidden = frame => frame.closest('.match-frame-layer')?.classList.contains('is-hidden');
    const schedule = () => {
      if (scheduled || !pending.length) return;
      scheduled = true;
      const run = () => {
        scheduled = false;
        const active = pending.findIndex(item => item.frame.isConnected && !hidden(item.frame));
        const next = pending.splice(Math.max(active, 0), 1)[0];
        next.resolve();
        schedule();
      };
      const animation = host.requestAnimationFrame(() => {
        host.clearTimeout(deadline);
        host.setTimeout(run, 0);
      });
      const deadline = host.setTimeout(() => {
        host.cancelAnimationFrame(animation);
        run();
      }, 80);
    };
    return frame => new Promise(resolve => {
      pending.push({frame, resolve});
      schedule();
    });
  };
  const yieldPreviewFrame = () => {
    if (!portfolioPreview) return;
    try {
      if (window.frameElement && window.top !== window) {
        const host = window.top;
        host.__portfolioArenaBootQueue ||= createPreviewQueue(host);
        return host.__portfolioArenaBootQueue(window.frameElement);
      }
    } catch {}
    return new Promise(resolve => {
      const deadline = setTimeout(() => {
        cancelAnimationFrame(frame);
        resolve();
      }, 80);
      const frame = requestAnimationFrame(() => {
        clearTimeout(deadline);
        setTimeout(resolve, 0);
      });
    });
  };
  const boot = () => {
    void mountArena().catch(error => {
      const container = document.querySelector('.llm-container');
      if (container) container.dataset.arenaBooting = 'false';
      revealPreboot();
      console.error('[LLM compatibility] enhancement boot failed', error);
    });
  };
  const mountArena = async () => {
    const container = document.querySelector('.llm-container');
    if (container) container.dataset.arenaBooting = 'true';
    const params = new URLSearchParams(location.search);
    const page = Math.max(0, Math.min(2, Number(params.get('page') || 0)));
    await yieldPreviewFrame();
    installReturnLogic(); installSourceLogo(); installMarketLeader();
    await yieldPreviewFrame();
    installChart();
    await yieldPreviewFrame();
    if (!livePreviewOnly && page === 1) {
      const rankingView = params.get('view');
      if (rankingView === 'ladder') installLeaderboard();
      else if (rankingView === 'tournament') installTournament();
      else if (rankingView === 'analysis') installAnalysis();
      else installRankingHub();
    } else if (!livePreviewOnly && !portfolioPreview) installRankingHub();
    if (!livePreviewOnly && (!portfolioPreview || page === 2)) installModelDetails();
    priceModelCards(); installFooterWheelScroll(); installLeaderboardTailScroll(); renderRecords(); renderChats(); renderHoldings();
    await yieldPreviewFrame();
    installFilterStabilityGuard(); renderChampionPrediction();
    await yieldPreviewFrame();
    installTabs(); installMainNavigation(); installMobileExperience(); installReturnLogic();
    await yieldPreviewFrame();
    await enforceTypographyMinimums();
    bootAttempts += 1;
    const ready = page === 0 ? document.querySelector('.arena-chart-fallback') : page === 1 ? document.querySelector('.arena-ranking-hub,.arena-leaderboard,.arena-tournament,.arena-analysis') : document.querySelector('.arena-model-detail');
    if (ready) {
      if (!prebootRevealScheduled) {
        prebootRevealScheduled = true;
        installSourceLogo();
        installMainNavigation();
        const restoredContainer = document.querySelector('.llm-container');
        if (restoredContainer) {
          restoredContainer.dataset.arenaBooting = 'false';
          restoredContainer.dataset.arenaBootReady = 'true';
          if (portfolioPreview && parent !== window) {
            parent.postMessage({type: 'portfolio-arena-ready'}, location.origin);
          }
        }
        revealAfterCriticalFonts();
      }
    } else if (bootAttempts < 120) {
      setTimeout(boot, 25);
    }
  };
  let recoveryQueued = false;
  const recoverCompetitionRoute = () => {
    if (location.pathname !== '/projects/llm/site/competition/llm' && location.pathname !== '/projects/llm/site/competition/llm/' && location.pathname !== '/projects/llm/site/competition/llm/index.html') return;
    const container = document.querySelector('.llm-container');
    if (!container || container.dataset.arenaBootReady === 'true' || container.dataset.arenaBooting === 'true' || recoveryQueued) return;
    recoveryQueued = true;
    armReturnFrameGuard();
    bootAttempts = 0;
    prebootRevealScheduled = false;
    fontStableRevealScheduled = false;
    requestAnimationFrame(() => {
      recoveryQueued = false;
      boot();
    });
  };
  window.addEventListener('popstate', () => {
    if (location.pathname !== '/projects/llm/site/competition/llm' && location.pathname !== '/projects/llm/site/competition/llm/' && location.pathname !== '/projects/llm/site/competition/llm/index.html') return;
    armReturnFrameGuard();
    setTimeout(recoverCompetitionRoute, 0);
  });
  const routeRecoveryObserver = new MutationObserver(recoverCompetitionRoute);
  const start = () => {
    routeRecoveryObserver.observe(document.body, { childList:true, subtree:true });
    try {
      boot();
    } catch (error) {
      revealPreboot();
      console.error('[LLM compatibility] enhancement boot failed', error);
    }
    // The page must never remain permanently hidden if either the native app or
    // the enhancement layer fails. A visible native shell is safer than black.
    window.setTimeout(() => {
      if (!document.querySelector('.llm-container')?.dataset.arenaBootReady) revealPreboot();
    }, 3000);
  };
  if (document.readyState === 'loading') window.addEventListener('DOMContentLoaded', start, { once: true }); else start();
})();
