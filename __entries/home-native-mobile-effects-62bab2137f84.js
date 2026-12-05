(() => {if(window.__portfolioMobileSupportReady)return;window.__portfolioMobileSupportReady=true;
{const worker=document.createElement('script');worker.type='text/plain';worker.id='portfolio-fluid-worker';worker.text="const vertexShader = `\nprecision highp float;\nattribute vec2 aPosition;\nvarying vec2 vUv;\nvarying vec2 vL;\nvarying vec2 vR;\nvarying vec2 vT;\nvarying vec2 vB;\nuniform vec2 texelSize;\nvoid main () {\n  vUv = aPosition * 0.5 + 0.5;\n  vL = vUv - vec2(texelSize.x, 0.0);\n  vR = vUv + vec2(texelSize.x, 0.0);\n  vT = vUv + vec2(0.0, texelSize.y);\n  vB = vUv - vec2(0.0, texelSize.y);\n  gl_Position = vec4(aPosition, 0.0, 1.0);\n}`;\nconst clearShader = `\nprecision mediump float;\nprecision mediump sampler2D;\nvarying highp vec2 vUv;\nuniform sampler2D uTexture;\nuniform float value;\nvoid main () { gl_FragColor = value * texture2D(uTexture, vUv); }`;\nconst displayShader = `\nprecision highp float;\nprecision highp sampler2D;\nvarying vec2 vUv;\nvarying vec2 vL;\nvarying vec2 vR;\nvarying vec2 vT;\nvarying vec2 vB;\nuniform sampler2D uTexture;\nuniform sampler2D uDithering;\nuniform vec2 ditherScale;\nuniform vec2 texelSize;\nvoid main () {\n  vec3 c = texture2D(uTexture, vUv).rgb;\n  float a = max(c.r, max(c.g, c.b));\n  gl_FragColor = vec4(c, a);\n}`;\nconst splatShader = `\nprecision highp float;\nprecision highp sampler2D;\nvarying vec2 vUv;\nuniform sampler2D uTarget;\nuniform float aspectRatio;\nuniform vec3 color;\nuniform vec2 point;\nuniform float radius;\nvoid main () {\n  vec2 p = vUv - point.xy;\n  p.x *= aspectRatio;\n  vec3 splat = exp(-dot(p, p) / radius) * color;\n  vec3 base = texture2D(uTarget, vUv).xyz;\n  gl_FragColor = vec4(base + splat, 1.0);\n}`;\nconst advectionShader = `\nprecision highp float;\nprecision highp sampler2D;\nvarying vec2 vUv;\nuniform sampler2D uVelocity;\nuniform sampler2D uSource;\nuniform vec2 texelSize;\nuniform vec2 dyeTexelSize;\nuniform float dt;\nuniform float dissipation;\nvoid main () {\n  vec2 coord = vUv - dt * texture2D(uVelocity, vUv).xy * texelSize;\n  vec4 result = texture2D(uSource, coord);\n  float decay = 1.0 + dissipation * dt;\n  gl_FragColor = result / decay;\n}`;\nconst divergenceShader = `\nprecision mediump float;\nprecision mediump sampler2D;\nvarying highp vec2 vUv;\nvarying highp vec2 vL;\nvarying highp vec2 vR;\nvarying highp vec2 vT;\nvarying highp vec2 vB;\nuniform sampler2D uVelocity;\nvoid main () {\n  float L = texture2D(uVelocity, vL).x;\n  float R = texture2D(uVelocity, vR).x;\n  float T = texture2D(uVelocity, vT).y;\n  float B = texture2D(uVelocity, vB).y;\n  vec2 C = texture2D(uVelocity, vUv).xy;\n  if (vL.x < 0.0) L = -C.x;\n  if (vR.x > 1.0) R = -C.x;\n  if (vT.y > 1.0) T = -C.y;\n  if (vB.y < 0.0) B = -C.y;\n  gl_FragColor = vec4(0.5 * (R - L + T - B), 0.0, 0.0, 1.0);\n}`;\nconst curlShader = `\nprecision mediump float;\nprecision mediump sampler2D;\nvarying highp vec2 vUv;\nvarying highp vec2 vL;\nvarying highp vec2 vR;\nvarying highp vec2 vT;\nvarying highp vec2 vB;\nuniform sampler2D uVelocity;\nvoid main () {\n  float L = texture2D(uVelocity, vL).y;\n  float R = texture2D(uVelocity, vR).y;\n  float T = texture2D(uVelocity, vT).x;\n  float B = texture2D(uVelocity, vB).x;\n  gl_FragColor = vec4(0.5 * (R - L - T + B), 0.0, 0.0, 1.0);\n}`;\nconst vorticityShader = `\nprecision highp float;\nprecision highp sampler2D;\nvarying vec2 vUv;\nvarying vec2 vL;\nvarying vec2 vR;\nvarying vec2 vT;\nvarying vec2 vB;\nuniform sampler2D uVelocity;\nuniform sampler2D uCurl;\nuniform float curl;\nuniform float dt;\nvoid main () {\n  float L = texture2D(uCurl, vL).x;\n  float R = texture2D(uCurl, vR).x;\n  float T = texture2D(uCurl, vT).x;\n  float B = texture2D(uCurl, vB).x;\n  float C = texture2D(uCurl, vUv).x;\n  vec2 force = 0.5 * vec2(abs(T) - abs(B), abs(R) - abs(L));\n  force /= length(force) + 0.0001;\n  force *= curl * C;\n  force.y *= -1.0;\n  vec2 velocity = texture2D(uVelocity, vUv).xy;\n  velocity += force * dt;\n  velocity = min(max(velocity, -1000.0), 1000.0);\n  gl_FragColor = vec4(velocity, 0.0, 1.0);\n}`;\nconst pressureShader = `\nprecision mediump float;\nprecision mediump sampler2D;\nvarying highp vec2 vUv;\nvarying highp vec2 vL;\nvarying highp vec2 vR;\nvarying highp vec2 vT;\nvarying highp vec2 vB;\nuniform sampler2D uPressure;\nuniform sampler2D uDivergence;\nvoid main () {\n  float L = texture2D(uPressure, vL).x;\n  float R = texture2D(uPressure, vR).x;\n  float T = texture2D(uPressure, vT).x;\n  float B = texture2D(uPressure, vB).x;\n  float divergence = texture2D(uDivergence, vUv).x;\n  gl_FragColor = vec4((L + R + B + T - divergence) * 0.25, 0.0, 0.0, 1.0);\n}`;\nconst gradientSubtractShader = `\nprecision mediump float;\nprecision mediump sampler2D;\nvarying highp vec2 vUv;\nvarying highp vec2 vL;\nvarying highp vec2 vR;\nvarying highp vec2 vT;\nvarying highp vec2 vB;\nuniform sampler2D uPressure;\nuniform sampler2D uVelocity;\nvoid main () {\n  float L = texture2D(uPressure, vL).x;\n  float R = texture2D(uPressure, vR).x;\n  float T = texture2D(uPressure, vT).x;\n  float B = texture2D(uPressure, vB).x;\n  vec2 velocity = texture2D(uVelocity, vUv).xy;\n  velocity.xy -= vec2(R - L, T - B);\n  gl_FragColor = vec4(velocity, 0.0, 1.0);\n}`;\nfunction start(canvas) {\n  const params = { alpha: true, depth: false, stencil: false, antialias: false, preserveDrawingBuffer: false };\n  let gl = canvas.getContext(\"webgl2\", params);\n  const isWebGL2 = !!gl;\n  if (!gl) gl = canvas.getContext(\"webgl\", params) || canvas.getContext(\"experimental-webgl\", params);\n  if (!gl) throw new Error(\"Fluid canvas unavailable\");\n  const shaders = /* @__PURE__ */ new Set();\n  const programs = /* @__PURE__ */ new Set();\n  const textures = /* @__PURE__ */ new Set();\n  const framebuffers = /* @__PURE__ */ new Set();\n  const releaseFramebuffers = () => {\n    gl.bindFramebuffer(gl.FRAMEBUFFER, null);\n    gl.bindTexture(gl.TEXTURE_2D, null);\n    for (const framebuffer of framebuffers) gl.deleteFramebuffer(framebuffer);\n    for (const texture of textures) gl.deleteTexture(texture);\n    framebuffers.clear();\n    textures.clear();\n  };\n  let halfFloat;\n  let supportLinearFiltering;\n  if (isWebGL2) {\n    gl.getExtension(\"EXT_color_buffer_float\");\n    supportLinearFiltering = gl.getExtension(\"OES_texture_float_linear\");\n  } else {\n    halfFloat = gl.getExtension(\"OES_texture_half_float\");\n    supportLinearFiltering = gl.getExtension(\"OES_texture_half_float_linear\");\n  }\n  const halfFloatTexType = isWebGL2 ? gl.HALF_FLOAT : halfFloat?.HALF_FLOAT_OES || gl.FLOAT;\n  gl.clearColor(0, 0, 0, 0);\n  const compile = (type, source) => {\n    const shader = gl.createShader(type);\n    shaders.add(shader);\n    gl.shaderSource(shader, source);\n    gl.compileShader(shader);\n    return shader;\n  };\n  const shaderUniforms = source => Array.from(\n    source.matchAll(/\\buniform\\s+(?:(?:lowp|mediump|highp)\\s+)?\\w+\\s+(\\w+)\\s*;/g),\n    match => match[1],\n  );\n  const vertex = compile(gl.VERTEX_SHADER, vertexShader);\n  const vertexUniforms = shaderUniforms(vertexShader);\n  const linkProgram = fragment => {\n    const program = gl.createProgram();\n    const fragmentStage = compile(gl.FRAGMENT_SHADER, fragment);\n    programs.add(program);\n    gl.attachShader(program, vertex);\n    gl.attachShader(program, fragmentStage);\n    gl.bindAttribLocation(program, 0, \"aPosition\");\n    gl.linkProgram(program);\n    return {program, fragment, fragmentStage};\n  };\n  const linkedPrograms = [\n    splatShader, curlShader, vorticityShader, divergenceShader, clearShader,\n    pressureShader, gradientSubtractShader, advectionShader, displayShader,\n  ].map(linkProgram);\n  const completeProgram = ({program, fragment, fragmentStage}) => {\n    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {\n      throw new Error(gl.getProgramInfoLog(program) || \"Program error\");\n    }\n    const uniforms = {};\n    for (const name of new Set([...vertexUniforms, ...shaderUniforms(fragment)])) {\n      uniforms[name] = gl.getUniformLocation(program, name);\n    }\n    gl.detachShader(program, vertex);\n    gl.detachShader(program, fragmentStage);\n    return {program, uniforms};\n  };\n  const [\n    splatProgram, curlProgram, vorticityProgram, divergenceProgram, clearProgram,\n    pressureProgram, gradientProgram, advectionProgram, displayProgram,\n  ] = linkedPrograms.map(completeProgram);\n  postMessage({type:\"programs-ready\"});\n  const createFBO = (w, h, internalFormat, format, type, filtering) => {\n    gl.activeTexture(gl.TEXTURE0);\n    const texture = gl.createTexture();\n    textures.add(texture);\n    gl.bindTexture(gl.TEXTURE_2D, texture);\n    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filtering);\n    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filtering);\n    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);\n    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);\n    gl.texImage2D(gl.TEXTURE_2D, 0, internalFormat, w, h, 0, format, type, null);\n    const fbo = gl.createFramebuffer();\n    framebuffers.add(fbo);\n    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);\n    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);\n    gl.viewport(0, 0, w, h);\n    gl.clear(gl.COLOR_BUFFER_BIT);\n    return { texture, fbo, width: w, height: h, texelSizeX: 1 / w, texelSizeY: 1 / h, attach(id) {\n      gl.activeTexture(gl.TEXTURE0 + id);\n      gl.bindTexture(gl.TEXTURE_2D, texture);\n      return id;\n    } };\n  };\n  const createDoubleFBO = (w, h, internalFormat, format, type, filtering) => {\n    let fbo1 = createFBO(w, h, internalFormat, format, type, filtering);\n    let fbo2 = createFBO(w, h, internalFormat, format, type, filtering);\n    return { width: w, height: h, texelSizeX: fbo1.texelSizeX, texelSizeY: fbo1.texelSizeY, get read() {\n      return fbo1;\n    }, get write() {\n      return fbo2;\n    }, swap() {\n      const t = fbo1;\n      fbo1 = fbo2;\n      fbo2 = t;\n    } };\n  };\n  const resolution = (base) => {\n    let aspect = gl.drawingBufferWidth / gl.drawingBufferHeight;\n    if (aspect < 1) aspect = 1 / aspect;\n    const min = Math.round(base);\n    const max = Math.round(base * aspect);\n    return gl.drawingBufferWidth > gl.drawingBufferHeight ? { width: max, height: min } : { width: min, height: max };\n  };\n  let dye, velocity, divergence, curl, pressure;\n  const initFramebuffers = () => {\n    releaseFramebuffers();\n    const simRes = resolution(128);\n    const dyeRes = resolution(supportLinearFiltering ? 1024 : 512);\n    const rgba = { internalFormat: isWebGL2 ? gl.RGBA16F : gl.RGBA, format: gl.RGBA };\n    const rg = { internalFormat: isWebGL2 ? gl.RG16F : gl.RGBA, format: isWebGL2 ? gl.RG : gl.RGBA };\n    const r = { internalFormat: isWebGL2 ? gl.R16F : gl.RGBA, format: isWebGL2 ? gl.RED : gl.RGBA };\n    const linear = supportLinearFiltering ? gl.LINEAR : gl.NEAREST;\n    dye = createDoubleFBO(dyeRes.width, dyeRes.height, rgba.internalFormat, rgba.format, halfFloatTexType, linear);\n    velocity = createDoubleFBO(simRes.width, simRes.height, rg.internalFormat, rg.format, halfFloatTexType, linear);\n    divergence = createFBO(simRes.width, simRes.height, r.internalFormat, r.format, halfFloatTexType, gl.NEAREST);\n    curl = createFBO(simRes.width, simRes.height, r.internalFormat, r.format, halfFloatTexType, gl.NEAREST);\n    pressure = createDoubleFBO(simRes.width, simRes.height, r.internalFormat, r.format, halfFloatTexType, gl.NEAREST);\n  };\n  const vertexBuffer = gl.createBuffer();\n  gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer);\n  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);\n  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);\n  gl.enableVertexAttribArray(0);\n  const use = (p) => gl.useProgram(p.program);\n  const blit = (target) => {\n    if (!target) {\n      gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);\n      gl.bindFramebuffer(gl.FRAMEBUFFER, null);\n    } else {\n      gl.viewport(0, 0, target.width, target.height);\n      gl.bindFramebuffer(gl.FRAMEBUFFER, target.fbo);\n    }\n    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);\n  };\n  const splat = (x, y, dx, dy, color, radius = 0.25) => {\n    if (!velocity || !dye) return;\n    use(splatProgram);\n    gl.uniform1i(splatProgram.uniforms.uTarget, velocity.read.attach(0));\n    gl.uniform1f(splatProgram.uniforms.aspectRatio, canvas.width / canvas.height);\n    gl.uniform2f(splatProgram.uniforms.point, x / canvas.width, 1 - y / canvas.height);\n    gl.uniform3f(splatProgram.uniforms.color, dx, dy, 0);\n    gl.uniform1f(splatProgram.uniforms.radius, radius / 100);\n    blit(velocity.write);\n    velocity.swap();\n    gl.uniform1i(splatProgram.uniforms.uTarget, dye.read.attach(0));\n    gl.uniform3f(splatProgram.uniforms.color, color.r, color.g, color.b);\n    blit(dye.write);\n    dye.swap();\n  };\n  let initialized = false;\n  const resize = (w, h) => {\n    if (!initialized || canvas.width !== w || canvas.height !== h) {\n      canvas.width = w;\n      canvas.height = h;\n      initFramebuffers();\n      initialized = true;\n      seedAmbient();\n    }\n  };\n  const seedAmbient = () => {\n    if (!initialized) return;\n    splat(canvas.width / 2, canvas.height / 2, 0, -20, { r: 0.5, g: 0.5, b: 0.5 }, 0.25);\n  };\n  let raf = 0;\n  let lastTime = 0;\n  let scrollFrame = false, scrolling = false, painted = false;\n  const update2 = (now) => {\n    if (!initialized) {\n      raf = requestAnimationFrame(update2);\n      return;\n    }\n    if (scrolling) {\n      scrollFrame = !scrollFrame;\n      if (scrollFrame) {\n        lastTime = now;\n        raf = requestAnimationFrame(update2);\n        return;\n      }\n    } else {\n      scrollFrame = false;\n    }\n    const dt = lastTime ? Math.min((now - lastTime) / 1e3, 0.016) : 0.016;\n    lastTime = now;\n    gl.disable(gl.BLEND);\n    use(curlProgram);\n    gl.uniform2f(curlProgram.uniforms.texelSize, velocity.texelSizeX, velocity.texelSizeY);\n    gl.uniform1i(curlProgram.uniforms.uVelocity, velocity.read.attach(0));\n    blit(curl);\n    use(vorticityProgram);\n    gl.uniform2f(vorticityProgram.uniforms.texelSize, velocity.texelSizeX, velocity.texelSizeY);\n    gl.uniform1i(vorticityProgram.uniforms.uVelocity, velocity.read.attach(0));\n    gl.uniform1i(vorticityProgram.uniforms.uCurl, curl.attach(1));\n    gl.uniform1f(vorticityProgram.uniforms.curl, 30);\n    gl.uniform1f(vorticityProgram.uniforms.dt, dt);\n    blit(velocity.write);\n    velocity.swap();\n    use(divergenceProgram);\n    gl.uniform2f(divergenceProgram.uniforms.texelSize, velocity.texelSizeX, velocity.texelSizeY);\n    gl.uniform1i(divergenceProgram.uniforms.uVelocity, velocity.read.attach(0));\n    blit(divergence);\n    use(clearProgram);\n    gl.uniform1i(clearProgram.uniforms.uTexture, pressure.read.attach(0));\n    gl.uniform1f(clearProgram.uniforms.value, 0.8);\n    blit(pressure.write);\n    pressure.swap();\n    use(pressureProgram);\n    gl.uniform2f(pressureProgram.uniforms.texelSize, velocity.texelSizeX, velocity.texelSizeY);\n    gl.uniform1i(pressureProgram.uniforms.uDivergence, divergence.attach(0));\n    for (let i = 0; i < 20; i++) {\n      gl.uniform1i(pressureProgram.uniforms.uPressure, pressure.read.attach(1));\n      blit(pressure.write);\n      pressure.swap();\n    }\n    use(gradientProgram);\n    gl.uniform2f(gradientProgram.uniforms.texelSize, velocity.texelSizeX, velocity.texelSizeY);\n    gl.uniform1i(gradientProgram.uniforms.uPressure, pressure.read.attach(0));\n    gl.uniform1i(gradientProgram.uniforms.uVelocity, velocity.read.attach(1));\n    blit(velocity.write);\n    velocity.swap();\n    use(advectionProgram);\n    gl.uniform2f(advectionProgram.uniforms.texelSize, velocity.texelSizeX, velocity.texelSizeY);\n    gl.uniform2f(advectionProgram.uniforms.dyeTexelSize, velocity.texelSizeX, velocity.texelSizeY);\n    const velocityId = velocity.read.attach(0);\n    gl.uniform1i(advectionProgram.uniforms.uVelocity, velocityId);\n    gl.uniform1i(advectionProgram.uniforms.uSource, velocityId);\n    gl.uniform1f(advectionProgram.uniforms.dt, dt);\n    gl.uniform1f(advectionProgram.uniforms.dissipation, 0.2);\n    blit(velocity.write);\n    velocity.swap();\n    gl.uniform2f(advectionProgram.uniforms.dyeTexelSize, dye.texelSizeX, dye.texelSizeY);\n    gl.uniform1i(advectionProgram.uniforms.uVelocity, velocity.read.attach(0));\n    gl.uniform1i(advectionProgram.uniforms.uSource, dye.read.attach(1));\n    gl.uniform1f(advectionProgram.uniforms.dissipation, 1);\n    blit(dye.write);\n    dye.swap();\n    gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);\n    gl.bindFramebuffer(gl.FRAMEBUFFER, null);\n    use(displayProgram);\n    gl.uniform1i(displayProgram.uniforms.uTexture, dye.read.attach(0));\n    gl.uniform2f(displayProgram.uniforms.texelSize, 1 / gl.drawingBufferWidth, 1 / gl.drawingBufferHeight);\n    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);\n    if (!painted) {\n      painted = true;\n      postMessage({ type: \"painted\" });\n    }\n    raf = requestAnimationFrame(update2);\n  };\n  raf = requestAnimationFrame(update2);\n  return (data) => {\n    if (data.type === \"resize\") resize(data.width, data.height);\n    else if (data.type === \"point\") splat(data.x, data.y, data.dx, data.dy, { r: 0.2, g: 0.4, b: 1 }, 0.25);\n    else if (data.type === \"scroll\") scrolling = data.active;\n  };\n}\nlet update;\nself.onmessage = ({ data }) => {\n  try {\n    if (data.type === \"start\") update = start(data.canvas);\n    else update?.(data);\n  } catch {\n    postMessage({ type: \"error\" });\n  }\n};\n";document.head.append(worker);}
(() => {
  const appleMobile = /iPhone|iPad/.test(navigator.userAgent);
  if (location.pathname !== '/' || (!appleMobile && !navigator.userAgent.includes('Android')) ||
      !HTMLVideoElement.prototype.requestVideoFrameCallback) return;

  const screen = '.llm-cover-live-screen';
  const watched = new WeakMap();
  const asset = {"path":"/__entries/home-card-opening-facb59f49c77.bin","sha256":"facb59f49c77744124d0f97d86677d0957ff3eea1b606c347bc3cc4f926c4ad5","bytes":148595,"desktopSize":80978};
  const resources = new Map();
  let loading;
  function loadOpenings() {
    if (loading) return loading;
    if (!globalThis.crypto?.subtle || typeof racePortfolioBytes !== 'function') {
      loading = Promise.resolve(null);
      return loading;
    }
    const request = new Request(asset.path, {credentials:'omit',referrerPolicy:'no-referrer',priority:'low'});
    const download = () => {
      const signal = AbortSignal.timeout?.(6500);
      const fallback = window.__portfolioHomeCardOpeningFallback || asset.fallback;
      return fallback ? racePortfolioBytes(request, fallback, asset.sha256, 650, null,
        signal, asset.bytes).then(({bytes}) => bytes) : fetch(request, {signal}).then(async response => {
        if (!response.ok) throw new Error('Original motion preview unavailable');
        return verifyPortfolioBytes(await response.arrayBuffer(), asset.sha256);
      });
    };
    const early = window.__portfolioEarlyHomeCardOpening;
    if (early) {
      let retry;
      let release;
      const recovery = new Promise(resolve => {
        release = resolve;
        retry = setTimeout(release, 450);
      }).then(download);
      loading = Promise.any([early.attempt.catch(error => { release(); throw error; }), recovery])
        .finally(() => { clearTimeout(retry); early.stop(); }).catch(() => null);
    } else {
      loading = download().catch(() => null);
    }
    return loading;
  }
  function openingURL(name, bytes) {
    if (!resources.has(name)) {
      const part = name==='desktop' ? bytes.slice(0, asset.desktopSize) : bytes.slice(asset.desktopSize);
      resources.set(name, URL.createObjectURL(new Blob([part], {type:'video/mp4'})));
    }
    return resources.get(name);
  }

  function watch(video) {
    if (!(video instanceof HTMLVideoElement) || video.hasAttribute('data-portfolio-opening') ||
        watched.has(video) || !video.closest(screen)) return;
    const name = video.closest('.llm-showcase-phone') ? 'phone' : 'desktop';
    let active, surface, firstOpeningFrame, firstFullFrame;
    let nearby = false, pending = false, prepared, expiry;
    function stopOpening() {
      if (firstFullFrame !== undefined) video.cancelVideoFrameCallback(firstFullFrame);
      firstFullFrame = undefined;
      if (!active) return;
      if (firstOpeningFrame !== undefined) active.cancelVideoFrameCallback(firstOpeningFrame);
      firstOpeningFrame = undefined;
      active.pause();
      active.remove();
      active = undefined;
      if (surface) delete surface.dataset.portfolioOpeningFrame;
      surface = undefined;
    }
    const shouldOpen = () => nearby && !active && !document.hidden && location.pathname === '/' &&
      !(video.readyState >= 2 && video.currentTime > 0);
    function prepareOpening() {
      if (pending || !shouldOpen()) return;
      pending = true;
      void loadOpenings().then(bytes => {
        pending = false;
        if (bytes && shouldOpen()) startOpening(bytes);
      });
    }
    function createOpening(bytes) {
      const opener = document.createElement('video');
      opener.dataset.portfolioOpening = name;
      opener.setAttribute('aria-hidden', 'true');
      opener.muted = opener.defaultMuted = opener.playsInline = opener.loop = true;
      opener.preload = 'auto';
      opener.style.cssText = 'visibility:hidden;pointer-events:none';
      opener.src = openingURL(name, bytes);
      return opener;
    }
    function startOpening(bytes) {
      surface = video.closest(screen);
      if (!surface) return;
      const opener = prepared ?? createOpening(bytes);
      prepared = undefined;
      clearTimeout(expiry);
      active = opener;
      surface.append(opener);
      firstOpeningFrame = opener.requestVideoFrameCallback(() => {
        firstOpeningFrame = undefined;
        if (active === opener && nearby) {
          opener.style.visibility = '';
          surface.dataset.portfolioOpeningFrame = '';
        }
      });
      firstFullFrame = video.requestVideoFrameCallback(() => {
        firstFullFrame = undefined;
        if (!video.paused && video.readyState >= 2) requestAnimationFrame(() => { if (active === opener) stopOpening(); });
      });
      void opener.play().catch(stopOpening);
    }
    const proximity = new IntersectionObserver(([entry]) => {
      nearby = entry.isIntersecting;
      if (nearby) prepareOpening();
      else stopOpening();
    }, {rootMargin:appleMobile?'9000px 0px':'700px 0px'});
    proximity.observe(video);
    const prime = () => {
      void loadOpenings().then(bytes => {
        if (bytes && !active && !prepared && video.isConnected &&
            location.pathname === '/' && !document.hidden &&
            !(video.readyState >= 2 && video.currentTime > 0)) {
          prepared = createOpening(bytes);
          prepared.load();
          expiry = setTimeout(() => { prepared = undefined; }, 30000);
        }
      });
    };
    if (window.requestIdleCallback) requestIdleCallback(prime, {timeout:450});
    else setTimeout(prime, 0);

    const onFullPlayback = () => {
      if (!active || firstFullFrame !== undefined) return;
      firstFullFrame = video.requestVideoFrameCallback(() => {
        firstFullFrame = undefined;
        if (!video.paused && video.readyState >= 2) stopOpening();
      });
    };
    video.addEventListener('playing', onFullPlayback);
    const onVisibility = () => {
      if (document.hidden) stopOpening();
      else if (nearby) prepareOpening();
    };
    document.addEventListener('visibilitychange', onVisibility);
    watched.set(video, () => {
      proximity.disconnect();
      nearby = false;
      stopOpening();
      clearTimeout(expiry);
      prepared = undefined;
      video.removeEventListener('playing', onFullPlayback);
      document.removeEventListener('visibilitychange', onVisibility);
      watched.delete(video);
    });
  }
  function register(node) {
    if (node instanceof HTMLVideoElement) watch(node);
    else if (node instanceof Element) node.querySelectorAll(screen + ' video').forEach(watch);
  }
  document.addEventListener('DOMContentLoaded', () => {
    const style = document.createElement('style');
    style.textContent = screen + '[data-portfolio-opening-frame]>img{opacity:0}';
    document.head.append(style);
    const root = document.getElementById('root');
    if (!root) return;
    root.querySelectorAll(screen + ' video').forEach(watch);
    if (window.PerformanceObserver?.supportedEntryTypes?.includes('paint')) {
      const painted = new PerformanceObserver(list => {
        if (!list.getEntries().some(entry=>entry.name==='first-contentful-paint')) return;
        painted.disconnect();
        void loadOpenings();
      });
      painted.observe({type:'paint',buffered:true});
    } else {
      requestAnimationFrame(() => setTimeout(loadOpenings, 0));
    }
    const observer = new MutationObserver(events => {
      const retire = video => { if (!video.isConnected) watched.get(video)?.(); };
      for (const update of events) {
        for (const child of update.removedNodes) {
          if (child instanceof HTMLVideoElement) retire(child);
          else if (child instanceof Element) child.querySelectorAll(screen + ' video').forEach(retire);
        }
        if (location.pathname === '/') for (const child of update.addedNodes) register(child);
      }
    });
    observer.observe(root, {childList:true,subtree:true});
  }, {once:true});
})();


if(navigator.userAgent.includes('Android'))document.documentElement.dataset.portfolioAndroidScroll='true';

})();