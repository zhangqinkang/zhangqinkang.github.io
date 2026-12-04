const portfolioCaseRepairs = {"/assets/index-C_YUaifs.js":["/assets/index-C_YUaifs-screen-navigation-6a6157976c66.js",[["function oE(){","function llmCoverBoundaryTarget(cover, exhibit, delta) {\n  if (!cover || !exhibit || !delta) return null;\n  const exhibitTop = exhibit.getBoundingClientRect().top;\n  if (exhibitTop \u003c= 3 || exhibitTop > innerHeight + 16) return null;\n  if (delta > 0) return exhibit;\n  return cover.getBoundingClientRect().top \u003c -3 ? cover : null;\n}\n\nfunction llmAcceptCoverWheel(event, exhibit, firstChapter, moving) {\n  if (event.ctrlKey || !event.deltaY) return false;\n  const vertical = Math.abs(event.deltaY);\n  const horizontal = Math.abs(event.deltaX);\n  if (horizontal \u003c= vertical) return true;\n\n  const top = exhibit?.getBoundingClientRect().top;\n  if (!moving && !(top >= -3 && top \u003c= innerHeight + 16)) return false;\n  const towardCover = firstChapter && event.deltaY \u003c 0;\n  if ((moving || top > 3 || towardCover) && horizontal \u003c= vertical * 1.65) return true;\n\n  // Keep a horizontal gesture from nudging the document off a settled screen.\n  if (event.cancelable) event.preventDefault();\n  event.stopImmediatePropagation();\n  return false;\n}\n\nfunction llmSeparateWheelStep(opposite, time, lastEvent, mode) {\n  // Safari can deliver an entire small stroke as one pixel-mode event.\n  // A strong sample after a quiet interval is separate from the previous tail.\n  const minimumGap = opposite >= 64 ? 28 : 48;\n  return opposite > 0 && (mode > 0 ||\n    (opposite >= 24 && lastEvent > 0 && time - lastEvent >= minimumGap));\n}\n\nfunction llmSustainedReverse(state, opposite, time) {\n  if (time - (state.lastReverse || 0) > 130 || opposite \u003c= -10) {\n    state.reverseDistance = state.reverseSamples = 0;\n  }\n  if (opposite \u003c= 0) {\n    state.reverseDistance = Math.max(0, (state.reverseDistance || 0) + opposite);\n    if (!state.reverseDistance) state.reverseSamples = 0;\n    return false;\n  }\n  state.lastReverse = time;\n  state.reverseSamples = (state.reverseSamples || 0) + 1;\n  state.reverseDistance = (state.reverseDistance || 0) + Math.min(12, opposite);\n  return state.reverseSamples >= 3 && state.reverseDistance >= 20;\n}\n\nfunction animateLLMSectionScroll(cover, exhibit, target, onFinish, duration) {\n  const pageTop = node => window.scrollY + node.getBoundingClientRect().top;\n  let coverTop = pageTop(cover);\n  let exhibitTop = pageTop(exhibit);\n  let distance = exhibitTop - coverTop;\n  const start = window.scrollY;\n  if (distance \u003c= 0 || start \u003c coverTop - 4 || start > exhibitTop + 4) return null;\n\n  const initial = Math.max(0, Math.min(1, (start - coverTop) / distance));\n  const towardExhibit = target === exhibit;\n  if (towardExhibit ? initial >= .998 : initial \u003c= .002) return null;\n\n  const root = cover.parentElement;\n  root.setAttribute('data-llm-compositor-scroll', '');\n  const scroll = top => window.scrollTo({top, behavior:'instant'});\n  const report = position => window.dispatchEvent(\n    new CustomEvent('llm-screen-progress', {detail:position}));\n\n  let direction = towardExhibit ? 1 : -1;\n  let phase = Math.acos(1 - 2 * initial) / Math.PI;\n  let lastFrame = performance.now();\n  let lastTurn = lastFrame;\n  let frame = 0;\n  let finished = false;\n  let changedDirection = false;\n  let reversal = {};\n\n  function resize() {\n    coverTop = pageTop(cover);\n    exhibitTop = pageTop(exhibit);\n    distance = exhibitTop - coverTop;\n  }\n\n  function stop() {\n    if (finished) return;\n    finished = true;\n    cancelAnimationFrame(frame);\n    window.removeEventListener('resize', resize);\n    window.visualViewport?.removeEventListener('resize', resize);\n    document.removeEventListener('visibilitychange', resetClock);\n    root.removeAttribute('data-llm-compositor-scroll');\n  }\n\n  function tick(time) {\n    if (finished) return;\n    if (document.hidden) {\n      lastFrame = time;\n      frame = requestAnimationFrame(tick);\n      return;\n    }\n    const elapsed = Math.max(0, Math.min(34, time - lastFrame));\n    phase = Math.max(0, Math.min(1, phase + direction * elapsed / duration));\n    lastFrame = time;\n    const progress = (1 - Math.cos(Math.PI * phase)) / 2;\n    const position = coverTop + distance * progress;\n    if (Math.abs(scrollY - position) >= .5) scroll(position);\n    report(scrollY);\n    if (direction > 0 ? phase === 1 : phase === 0) {\n      stop();\n      const quickReturn = changedDirection && time - lastTurn \u003c 350;\n      onFinish(direction > 0 ? exhibit : cover, {...reversal, quickReturn});\n    } else {\n      frame = requestAnimationFrame(tick);\n    }\n  }\n\n  function turn() {\n    direction = -direction;\n    changedDirection = true;\n    lastTurn = performance.now();\n    lastFrame = lastTurn;\n    reversal = {};\n  }\n\n  function wheel(delta, time, mode, lastEvent) {\n    const opposite = -direction * delta;\n    if (llmSeparateWheelStep(opposite, time, lastEvent, mode) ||\n        (llmSustainedReverse(reversal, opposite, time) && time - lastTurn >= 95)) turn();\n    return direction;\n  }\n\n  const resetClock = () => { lastFrame = performance.now(); };\n  window.addEventListener('resize', resize);\n  window.visualViewport?.addEventListener('resize', resize);\n  document.addEventListener('visibilitychange', resetClock);\n  frame = requestAnimationFrame(tick);\n  return {stop, wheel, touch:delta => {if (delta * direction \u003c 0) turn();}};\n}\n\n// Opposing travel can be split by a small amount of residual motion.\nfunction llmReverseWheel(state, against, time) {\n  if (time - (state.lastReverseAt || 0) > 150) {\n    state.reverseDistance = state.reverseEvents = 0;\n  }\n  if (against \u003c= 0) {\n    state.reverseDistance = Math.max(0, (state.reverseDistance || 0) + against);\n    if (!state.reverseDistance) state.reverseEvents = 0;\n    return false;\n  }\n\n  state.lastReverseAt = time;\n  state.reverseDistance = (state.reverseDistance || 0) + against;\n  state.reverseEvents = (state.reverseEvents || 0) + 1;\n  return against >= 48 || (state.reverseEvents >= 2 && state.reverseDistance >= 12);\n}\n\nfunction llmWheelIntent(state, delta, lastEvent, time, suppressed = false, mode = 0) {\n  const magnitude = Math.abs(delta);\n  if (!magnitude) return false;\n\n  const direction = Math.sign(delta);\n  const gap = time - lastEvent;\n  const fresh = !lastEvent || gap >= 240 ||\n    (gap >= 140 && state.lastMagnitude \u003c= 3 && magnitude >= 6);\n\n  state.lastMagnitude = magnitude;\n  let handoffIntent = false;\n  const landing = state.landing;\n  if (landing) {\n    if (!suppressed && lastEvent && gap \u003c 240 && time - landing.time \u003c 240) {\n      const opposite = -landing.direction * delta;\n      const singleStep = mode > 0 || landing.quickReturn || time - landing.time >= 45;\n      handoffIntent = (singleStep && llmSeparateWheelStep(opposite, time, lastEvent, mode)) ||\n        llmSustainedReverse(landing, opposite, time);\n      if (!handoffIntent) return false;\n    }\n    state.landing = null;\n  }\n\n  if (suppressed) {\n    state.direction = direction;\n    state.consumed = true;\n    state.acceptedAt = time;\n    state.distance = state.reverseDistance = state.reverseEvents = 0;\n    return false;\n  }\n\n  if (fresh || handoffIntent) {\n    state.direction = direction;\n    state.consumed = false;\n    state.distance = state.reverseDistance = state.reverseEvents = 0;\n  }\n\n  if (state.consumed) {\n    if (time - state.acceptedAt \u003c 220) return false;\n    if (!llmReverseWheel(state, -state.direction * delta, time)) return false;\n  } else {\n    state.distance += state.direction * delta;\n    if (state.distance \u003c 0) {\n      state.direction = direction;\n      state.distance = -state.distance;\n    }\n    // A discrete wheel notch passes immediately. Small trackpad events need\n    // enough vertical travel to distinguish a stroke from tail noise.\n    if (state.distance \u003c 10 && !handoffIntent) return false;\n  }\n\n  state.direction = state.consumed ? direction : state.direction;\n  state.consumed = true;\n  state.acceptedAt = time;\n  state.reverseDistance = state.reverseEvents = 0;\n  return true;\n}\n\nfunction portfolioWheelDelta(event) {\n  const unit=event.deltaMode===1?16:event.deltaMode===2?innerHeight:1;\n  return event.deltaY*unit;\n}\nfunction oE(){let screenWheel=(0,w.useRef)({}),screenMotion=(0,w.useRef)(null);"],["v=()=>{if(!d.current||","v=()=>{if(screenMotion.current||!d.current||"],["let i=window.__portfolioScrollToSmooth;if(innerWidth\u003c=800)","let i=window.__portfolioScrollToSmooth;\n      if(!n&&innerWidth>800&&o.current&&s.current&&\n          (e===o.current||e===s.current)){\n        window.__portfolioRebaseScroll?.(scrollY);\n        const motion=animateLLMSectionScroll(o.current,s.current,e,(landing,reversal)=>{\n          screenMotion.current=null;\n          p.current=()=>{};\n          u.current=0;\n          d.current=landing===s.current;\n          const wheel=screenWheel.current;\n          wheel.acceptedAt=Math.min(wheel.acceptedAt||0,Date.now()-220);\n          wheel.reverseDistance=wheel.reverseEvents=0;\n          wheel.landing={...reversal,direction:landing===s.current?1:-1,time:Date.now()};\n        },navigator.vendor.startsWith(\"Apple\")?1650:520);\n        if(motion){\n          screenMotion.current=motion;\n          p.current=()=>{screenMotion.current=null;motion.stop();};\n          return;\n        }\n      }\n      if(innerWidth\u003c=800)"],["let e=e=>{let t=s.current;if(!t||e.ctrlKey)return;if(Date.now()\u003cu.current){e.preventDefault(),e.stopImmediatePropagation();return}let n=t.getBoundingClientRect(),r=t.nextElementSibling;if(e.deltaY>0&&n.top>16&&n.top\u003c=window.innerHeight+16){e.preventDefault(),e.stopImmediatePropagation(),l.current=Date.now(),y(t);return}if(e.deltaY\u003c0&&r&&Math.abs(r.getBoundingClientRect().top)\u003c16){e.preventDefault(),e.stopImmediatePropagation(),l.current=Date.now(),y(t);return}let i=window.innerHeight/2;if(!(n.top>i||n.bottom\u003ci)){if(e.preventDefault(),e.stopImmediatePropagation(),Math.abs(n.top)>16){l.current=Date.now(),y(t);return}S(e.deltaY)}};","let e=e=>{\n      const t=s.current;\n      if(!t||!llmAcceptCoverWheel(e,t,g.current===0,screenMotion.current))return;\n      const now=Date.now(),stepDelta=portfolioWheelDelta(e);\n      const direction=screenMotion.current?.wheel(stepDelta,now,e.deltaMode,l.current);\n      if(direction||now\u003cu.current){\n        llmWheelIntent(screenWheel.current,direction?Math.abs(stepDelta)*direction:stepDelta,l.current,now,true);\n        l.current=now;\n        e.preventDefault();e.stopImmediatePropagation();return;\n      }\n      const n=t.getBoundingClientRect(),r=t.nextElementSibling;\n      const destination=llmCoverBoundaryTarget(o.current,t,stepDelta);\n      if(destination){\n        e.preventDefault();e.stopImmediatePropagation();\n        const accepted=llmWheelIntent(screenWheel.current,stepDelta,l.current,now,false,e.deltaMode);\n        l.current=now;\n        if(accepted)y(destination);\n        return;\n      }\n      if(n.top>3)return;\n      const middle=innerHeight/2;\n      const alignFromStory=stepDelta\u003c0&&r&&Math.abs(r.getBoundingClientRect().top)\u003c16;\n      if(!alignFromStory&&n.bottom\u003cmiddle)return;\n      e.preventDefault();e.stopImmediatePropagation();\n      if(alignFromStory||Math.abs(n.top)>16){\n        const accepted=llmWheelIntent(screenWheel.current,stepDelta,l.current,now,false,e.deltaMode);\n        l.current=now;\n        if(accepted)y(t);\n        return;\n      }\n      S(stepDelta,e.deltaMode);\n    };"],["S=e=>{if(!e)return!0;let t=Date.now();if(t\u003cu.current)return!0;if(t-l.current\u003c240)return l.current=t,!0;l.current=t;","S=(e,mode,wheelEvent)=>{\n      if(wheelEvent&&!llmAcceptCoverWheel(wheelEvent,s.current,g.current===0,screenMotion.current))return false;\n      if(!e)return false;\n      const t=Date.now();\n      const direction=screenMotion.current?.wheel(e,t,mode,l.current);\n      const accepted=llmWheelIntent(screenWheel.current,direction?Math.abs(e)*direction:e,l.current,t,Boolean(direction)||t\u003cu.current,mode);\n      l.current=t;\n      if(!accepted)return true;\n      const target=llmCoverBoundaryTarget(o.current,s.current,e);\n      if(target){y(target);return true;}\n    "],["e.ctrlKey||(e.preventDefault(),e.stopImmediatePropagation(),l.current(e.deltaY))","l.current(portfolioWheelDelta(e),e.deltaMode,e)&&(e.preventDefault(),e.stopImmediatePropagation())"],["(0,Q.jsx)(Du.span,{initial:{opacity:0,y:8},animate:{opacity:1,y:0},transition:{duration:.28,ease:`easeOut`},","(0,Q.jsx)(`span`,{"],["},_.id)})","})})"],["(0,w.useEffect)(()=>{if(window.location.hash!==`#llm-exhibit`)return;let e=()=>{let e=s.current;if(!e)return;let t=window.__portfolioScrollTo;t?t(zT(e)):window.scrollTo(0,zT(e))},t=[120,420,900].map(t=>window.setTimeout(e,t));return()=>t.forEach(e=>window.clearTimeout(e))},[])","(0,w.useEffect)(()=>{\n      if(location.hash!==\"#llm-exhibit\")return;\n      const job=requestAnimationFrame(()=>{\n        const target=s.current;\n        if(target){\n          const position=zT(target);\n          if(window.__portfolioScrollTo)window.__portfolioScrollTo(position);\n          else window.scrollTo({top:position,behavior:\"instant\"});\n        }\n      });\n      return()=>cancelAnimationFrame(job);\n    },[])"]],[[["function E4(){","function llmCoverBoundaryTarget(cover, exhibit, delta) {\n  if (!cover || !exhibit || !delta) return null;\n  const exhibitTop = exhibit.getBoundingClientRect().top;\n  if (exhibitTop \u003c= 3 || exhibitTop > innerHeight + 16) return null;\n  if (delta > 0) return exhibit;\n  return cover.getBoundingClientRect().top \u003c -3 ? cover : null;\n}\n\nfunction llmAcceptCoverWheel(event, exhibit, firstChapter, moving) {\n  if (event.ctrlKey || !event.deltaY) return false;\n  const vertical = Math.abs(event.deltaY);\n  const horizontal = Math.abs(event.deltaX);\n  if (horizontal \u003c= vertical) return true;\n\n  const top = exhibit?.getBoundingClientRect().top;\n  if (!moving && !(top >= -3 && top \u003c= innerHeight + 16)) return false;\n  const towardCover = firstChapter && event.deltaY \u003c 0;\n  if ((moving || top > 3 || towardCover) && horizontal \u003c= vertical * 1.65) return true;\n\n  // Keep a horizontal gesture from nudging the document off a settled screen.\n  if (event.cancelable) event.preventDefault();\n  event.stopImmediatePropagation();\n  return false;\n}\n\nfunction llmSeparateWheelStep(opposite, time, lastEvent, mode) {\n  // Safari can deliver an entire small stroke as one pixel-mode event.\n  // A strong sample after a quiet interval is separate from the previous tail.\n  const minimumGap = opposite >= 64 ? 28 : 48;\n  return opposite > 0 && (mode > 0 ||\n    (opposite >= 24 && lastEvent > 0 && time - lastEvent >= minimumGap));\n}\n\nfunction llmSustainedReverse(state, opposite, time) {\n  if (time - (state.lastReverse || 0) > 130 || opposite \u003c= -10) {\n    state.reverseDistance = state.reverseSamples = 0;\n  }\n  if (opposite \u003c= 0) {\n    state.reverseDistance = Math.max(0, (state.reverseDistance || 0) + opposite);\n    if (!state.reverseDistance) state.reverseSamples = 0;\n    return false;\n  }\n  state.lastReverse = time;\n  state.reverseSamples = (state.reverseSamples || 0) + 1;\n  state.reverseDistance = (state.reverseDistance || 0) + Math.min(12, opposite);\n  return state.reverseSamples >= 3 && state.reverseDistance >= 20;\n}\n\nfunction animateLLMSectionScroll(cover, exhibit, target, onFinish, duration) {\n  const pageTop = node => window.scrollY + node.getBoundingClientRect().top;\n  let coverTop = pageTop(cover);\n  let exhibitTop = pageTop(exhibit);\n  let distance = exhibitTop - coverTop;\n  const start = window.scrollY;\n  if (distance \u003c= 0 || start \u003c coverTop - 4 || start > exhibitTop + 4) return null;\n\n  const initial = Math.max(0, Math.min(1, (start - coverTop) / distance));\n  const towardExhibit = target === exhibit;\n  if (towardExhibit ? initial >= .998 : initial \u003c= .002) return null;\n\n  const root = cover.parentElement;\n  root.setAttribute('data-llm-compositor-scroll', '');\n  const scroll = top => window.scrollTo({top, behavior:'instant'});\n  const report = position => window.dispatchEvent(\n    new CustomEvent('llm-screen-progress', {detail:position}));\n\n  let direction = towardExhibit ? 1 : -1;\n  let phase = Math.acos(1 - 2 * initial) / Math.PI;\n  let lastFrame = performance.now();\n  let lastTurn = lastFrame;\n  let frame = 0;\n  let finished = false;\n  let changedDirection = false;\n  let reversal = {};\n\n  function resize() {\n    coverTop = pageTop(cover);\n    exhibitTop = pageTop(exhibit);\n    distance = exhibitTop - coverTop;\n  }\n\n  function stop() {\n    if (finished) return;\n    finished = true;\n    cancelAnimationFrame(frame);\n    window.removeEventListener('resize', resize);\n    window.visualViewport?.removeEventListener('resize', resize);\n    document.removeEventListener('visibilitychange', resetClock);\n    root.removeAttribute('data-llm-compositor-scroll');\n  }\n\n  function tick(time) {\n    if (finished) return;\n    if (document.hidden) {\n      lastFrame = time;\n      frame = requestAnimationFrame(tick);\n      return;\n    }\n    const elapsed = Math.max(0, Math.min(34, time - lastFrame));\n    phase = Math.max(0, Math.min(1, phase + direction * elapsed / duration));\n    lastFrame = time;\n    const progress = (1 - Math.cos(Math.PI * phase)) / 2;\n    const position = coverTop + distance * progress;\n    if (Math.abs(scrollY - position) >= .5) scroll(position);\n    report(scrollY);\n    if (direction > 0 ? phase === 1 : phase === 0) {\n      stop();\n      const quickReturn = changedDirection && time - lastTurn \u003c 350;\n      onFinish(direction > 0 ? exhibit : cover, {...reversal, quickReturn});\n    } else {\n      frame = requestAnimationFrame(tick);\n    }\n  }\n\n  function turn() {\n    direction = -direction;\n    changedDirection = true;\n    lastTurn = performance.now();\n    lastFrame = lastTurn;\n    reversal = {};\n  }\n\n  function wheel(delta, time, mode, lastEvent) {\n    const opposite = -direction * delta;\n    if (llmSeparateWheelStep(opposite, time, lastEvent, mode) ||\n        (llmSustainedReverse(reversal, opposite, time) && time - lastTurn >= 95)) turn();\n    return direction;\n  }\n\n  const resetClock = () => { lastFrame = performance.now(); };\n  window.addEventListener('resize', resize);\n  window.visualViewport?.addEventListener('resize', resize);\n  document.addEventListener('visibilitychange', resetClock);\n  frame = requestAnimationFrame(tick);\n  return {stop, wheel, touch:delta => {if (delta * direction \u003c 0) turn();}};\n}\n\n// Opposing travel can be split by a small amount of residual motion.\nfunction llmReverseWheel(state, against, time) {\n  if (time - (state.lastReverseAt || 0) > 150) {\n    state.reverseDistance = state.reverseEvents = 0;\n  }\n  if (against \u003c= 0) {\n    state.reverseDistance = Math.max(0, (state.reverseDistance || 0) + against);\n    if (!state.reverseDistance) state.reverseEvents = 0;\n    return false;\n  }\n\n  state.lastReverseAt = time;\n  state.reverseDistance = (state.reverseDistance || 0) + against;\n  state.reverseEvents = (state.reverseEvents || 0) + 1;\n  return against >= 48 || (state.reverseEvents >= 2 && state.reverseDistance >= 12);\n}\n\nfunction llmWheelIntent(state, delta, lastEvent, time, suppressed = false, mode = 0) {\n  const magnitude = Math.abs(delta);\n  if (!magnitude) return false;\n\n  const direction = Math.sign(delta);\n  const gap = time - lastEvent;\n  const fresh = !lastEvent || gap >= 240 ||\n    (gap >= 140 && state.lastMagnitude \u003c= 3 && magnitude >= 6);\n\n  state.lastMagnitude = magnitude;\n  let handoffIntent = false;\n  const landing = state.landing;\n  if (landing) {\n    if (!suppressed && lastEvent && gap \u003c 240 && time - landing.time \u003c 240) {\n      const opposite = -landing.direction * delta;\n      const singleStep = mode > 0 || landing.quickReturn || time - landing.time >= 45;\n      handoffIntent = (singleStep && llmSeparateWheelStep(opposite, time, lastEvent, mode)) ||\n        llmSustainedReverse(landing, opposite, time);\n      if (!handoffIntent) return false;\n    }\n    state.landing = null;\n  }\n\n  if (suppressed) {\n    state.direction = direction;\n    state.consumed = true;\n    state.acceptedAt = time;\n    state.distance = state.reverseDistance = state.reverseEvents = 0;\n    return false;\n  }\n\n  if (fresh || handoffIntent) {\n    state.direction = direction;\n    state.consumed = false;\n    state.distance = state.reverseDistance = state.reverseEvents = 0;\n  }\n\n  if (state.consumed) {\n    if (time - state.acceptedAt \u003c 220) return false;\n    if (!llmReverseWheel(state, -state.direction * delta, time)) return false;\n  } else {\n    state.distance += state.direction * delta;\n    if (state.distance \u003c 0) {\n      state.direction = direction;\n      state.distance = -state.distance;\n    }\n    // A discrete wheel notch passes immediately. Small trackpad events need\n    // enough vertical travel to distinguish a stroke from tail noise.\n    if (state.distance \u003c 10 && !handoffIntent) return false;\n  }\n\n  state.direction = state.consumed ? direction : state.direction;\n  state.consumed = true;\n  state.acceptedAt = time;\n  state.reverseDistance = state.reverseEvents = 0;\n  return true;\n}\n\nfunction portfolioWheelDelta(event) {\n  const unit=event.deltaMode===1?16:event.deltaMode===2?innerHeight:1;\n  return event.deltaY*unit;\n}\nfunction E4(){let screenWheel=(0,J.useRef)({}),screenMotion=(0,J.useRef)(null);"],["P=()=>{if(!x.current||","P=()=>{if(screenMotion.current||!x.current||"],["let Z=window.__portfolioScrollToSmooth;if(innerWidth\u003c=800)","let Z=window.__portfolioScrollToSmooth;\n      if(!q&&innerWidth>800&&d.current&&p.current&&\n          (E===d.current||E===p.current)){\n        window.__portfolioRebaseScroll?.(scrollY);\n        const motion=animateLLMSectionScroll(d.current,p.current,E,(landing,reversal)=>{\n          screenMotion.current=null;\n          j.current=()=>{};\n          g.current=0;\n          x.current=landing===p.current;\n          const wheel=screenWheel.current;\n          wheel.acceptedAt=Math.min(wheel.acceptedAt||0,Date.now()-220);\n          wheel.reverseDistance=wheel.reverseEvents=0;\n          wheel.landing={...reversal,direction:landing===p.current?1:-1,time:Date.now()};\n        },navigator.vendor.startsWith(\"Apple\")?1650:520);\n        if(motion){\n          screenMotion.current=motion;\n          j.current=()=>{screenMotion.current=null;motion.stop();};\n          return;\n        }\n      }\n      if(innerWidth\u003c=800)"],["let E=k=>{let q=p.current;if(!q||k.ctrlKey)return;if(Date.now()\u003cg.current){k.preventDefault(),k.stopImmediatePropagation();return}let B=q.getBoundingClientRect(),Z=q.nextElementSibling;if(k.deltaY>0&&B.top>16&&B.top\u003c=window.innerHeight+16){k.preventDefault(),k.stopImmediatePropagation(),f.current=Date.now(),A(q);return}if(k.deltaY\u003c0&&Z&&Math.abs(Z.getBoundingClientRect().top)\u003c16){k.preventDefault(),k.stopImmediatePropagation(),f.current=Date.now(),A(q);return}let ae=window.innerHeight/2;if(!(B.top>ae||B.bottom\u003cae)){if(k.preventDefault(),k.stopImmediatePropagation(),Math.abs(B.top)>16){f.current=Date.now(),A(q);return}I(k.deltaY)}};","let E=k=>{\n      const q=p.current;\n      if(!q||!llmAcceptCoverWheel(k,q,C.current===0,screenMotion.current))return;\n      const now=Date.now(),stepDelta=portfolioWheelDelta(k);\n      const direction=screenMotion.current?.wheel(stepDelta,now,k.deltaMode,f.current);\n      if(direction||now\u003cg.current){\n        llmWheelIntent(screenWheel.current,direction?Math.abs(stepDelta)*direction:stepDelta,f.current,now,true);\n        f.current=now;\n        k.preventDefault();k.stopImmediatePropagation();return;\n      }\n      const B=q.getBoundingClientRect(),Z=q.nextElementSibling;\n      const destination=llmCoverBoundaryTarget(d.current,q,stepDelta);\n      if(destination){\n        k.preventDefault();k.stopImmediatePropagation();\n        const accepted=llmWheelIntent(screenWheel.current,stepDelta,f.current,now,false,k.deltaMode);\n        f.current=now;\n        if(accepted)A(destination);\n        return;\n      }\n      if(B.top>3)return;\n      const middle=innerHeight/2;\n      const alignFromStory=stepDelta\u003c0&&Z&&Math.abs(Z.getBoundingClientRect().top)\u003c16;\n      if(!alignFromStory&&B.bottom\u003cmiddle)return;\n      k.preventDefault();k.stopImmediatePropagation();\n      if(alignFromStory||Math.abs(B.top)>16){\n        const accepted=llmWheelIntent(screenWheel.current,stepDelta,f.current,now,false,k.deltaMode);\n        f.current=now;\n        if(accepted)A(q);\n        return;\n      }\n      I(stepDelta,k.deltaMode);\n    };"],["I=E=>{if(!E)return!0;let k=Date.now();if(k\u003cg.current)return!0;if(k-f.current\u003c240)return f.current=k,!0;f.current=k;","I=(E,mode,wheelEvent)=>{\n      if(wheelEvent&&!llmAcceptCoverWheel(wheelEvent,p.current,C.current===0,screenMotion.current))return false;\n      if(!E)return false;\n      const k=Date.now();\n      const direction=screenMotion.current?.wheel(E,k,mode,f.current);\n      const accepted=llmWheelIntent(screenWheel.current,direction?Math.abs(E)*direction:E,f.current,k,Boolean(direction)||k\u003cg.current,mode);\n      f.current=k;\n      if(!accepted)return true;\n      const target=llmCoverBoundaryTarget(d.current,p.current,E);\n      if(target){A(target);return true;}\n    "],["le.ctrlKey||(le.preventDefault(),le.stopImmediatePropagation(),f.current(le.deltaY))","f.current(portfolioWheelDelta(le),le.deltaMode,le)&&(le.preventDefault(),le.stopImmediatePropagation())"],["(0,_.jsx)(g2.span,{initial:{opacity:0,y:8},animate:{opacity:1,y:0},transition:{duration:.28,ease:\"easeOut\"},","(0,_.jsx)(\"span\",{"],["},T.id)})","})})"],["(0,J.useEffect)(()=>{if(window.location.hash!==\"#llm-exhibit\")return;let E=()=>{let q=p.current;if(!q)return;let B=window.__portfolioScrollTo;B?B(Sn(q)):window.scrollTo(0,Sn(q))},k=[120,420,900].map(q=>window.setTimeout(E,q));return()=>k.forEach(q=>window.clearTimeout(q))},[])","(0,J.useEffect)(()=>{\n      if(location.hash!==\"#llm-exhibit\")return;\n      const job=requestAnimationFrame(()=>{\n        const target=p.current;\n        if(target){\n          const position=Sn(target);\n          if(window.__portfolioScrollTo)window.__portfolioScrollTo(position);\n          else window.scrollTo({top:position,behavior:\"instant\"});\n        }\n      });\n      return()=>cancelAnimationFrame(job);\n    },[])"]]]],"/assets/src-4DghefQ5.js":["/assets/src-4DghefQ5-screen-navigation-d4e72a8a66c0.js",[["function ih(){","function llmCoverBoundaryTarget(cover, exhibit, delta) {\n  if (!cover || !exhibit || !delta) return null;\n  const exhibitTop = exhibit.getBoundingClientRect().top;\n  if (exhibitTop \u003c= 3 || exhibitTop > innerHeight + 16) return null;\n  if (delta > 0) return exhibit;\n  return cover.getBoundingClientRect().top \u003c -3 ? cover : null;\n}\n\nfunction llmAcceptCoverWheel(event, exhibit, firstChapter, moving) {\n  if (event.ctrlKey || !event.deltaY) return false;\n  const vertical = Math.abs(event.deltaY);\n  const horizontal = Math.abs(event.deltaX);\n  if (horizontal \u003c= vertical) return true;\n\n  const top = exhibit?.getBoundingClientRect().top;\n  if (!moving && !(top >= -3 && top \u003c= innerHeight + 16)) return false;\n  const towardCover = firstChapter && event.deltaY \u003c 0;\n  if ((moving || top > 3 || towardCover) && horizontal \u003c= vertical * 1.65) return true;\n\n  // Keep a horizontal gesture from nudging the document off a settled screen.\n  if (event.cancelable) event.preventDefault();\n  event.stopImmediatePropagation();\n  return false;\n}\n\nfunction llmSeparateWheelStep(opposite, time, lastEvent, mode) {\n  // Safari can deliver an entire small stroke as one pixel-mode event.\n  // A strong sample after a quiet interval is separate from the previous tail.\n  const minimumGap = opposite >= 64 ? 28 : 48;\n  return opposite > 0 && (mode > 0 ||\n    (opposite >= 24 && lastEvent > 0 && time - lastEvent >= minimumGap));\n}\n\nfunction llmSustainedReverse(state, opposite, time) {\n  if (time - (state.lastReverse || 0) > 130 || opposite \u003c= -10) {\n    state.reverseDistance = state.reverseSamples = 0;\n  }\n  if (opposite \u003c= 0) {\n    state.reverseDistance = Math.max(0, (state.reverseDistance || 0) + opposite);\n    if (!state.reverseDistance) state.reverseSamples = 0;\n    return false;\n  }\n  state.lastReverse = time;\n  state.reverseSamples = (state.reverseSamples || 0) + 1;\n  state.reverseDistance = (state.reverseDistance || 0) + Math.min(12, opposite);\n  return state.reverseSamples >= 3 && state.reverseDistance >= 20;\n}\n\nfunction animateLLMSectionScroll(cover, exhibit, target, onFinish, duration) {\n  const pageTop = node => window.scrollY + node.getBoundingClientRect().top;\n  let coverTop = pageTop(cover);\n  let exhibitTop = pageTop(exhibit);\n  let distance = exhibitTop - coverTop;\n  const start = window.scrollY;\n  if (distance \u003c= 0 || start \u003c coverTop - 4 || start > exhibitTop + 4) return null;\n\n  const initial = Math.max(0, Math.min(1, (start - coverTop) / distance));\n  const towardExhibit = target === exhibit;\n  if (towardExhibit ? initial >= .998 : initial \u003c= .002) return null;\n\n  const root = cover.parentElement;\n  root.setAttribute('data-llm-compositor-scroll', '');\n  const scroll = top => window.scrollTo({top, behavior:'instant'});\n  const report = position => window.dispatchEvent(\n    new CustomEvent('llm-screen-progress', {detail:position}));\n\n  let direction = towardExhibit ? 1 : -1;\n  let phase = Math.acos(1 - 2 * initial) / Math.PI;\n  let lastFrame = performance.now();\n  let lastTurn = lastFrame;\n  let frame = 0;\n  let finished = false;\n  let changedDirection = false;\n  let reversal = {};\n\n  function resize() {\n    coverTop = pageTop(cover);\n    exhibitTop = pageTop(exhibit);\n    distance = exhibitTop - coverTop;\n  }\n\n  function stop() {\n    if (finished) return;\n    finished = true;\n    cancelAnimationFrame(frame);\n    window.removeEventListener('resize', resize);\n    window.visualViewport?.removeEventListener('resize', resize);\n    document.removeEventListener('visibilitychange', resetClock);\n    root.removeAttribute('data-llm-compositor-scroll');\n  }\n\n  function tick(time) {\n    if (finished) return;\n    if (document.hidden) {\n      lastFrame = time;\n      frame = requestAnimationFrame(tick);\n      return;\n    }\n    const elapsed = Math.max(0, Math.min(34, time - lastFrame));\n    phase = Math.max(0, Math.min(1, phase + direction * elapsed / duration));\n    lastFrame = time;\n    const progress = (1 - Math.cos(Math.PI * phase)) / 2;\n    const position = coverTop + distance * progress;\n    if (Math.abs(scrollY - position) >= .5) scroll(position);\n    report(scrollY);\n    if (direction > 0 ? phase === 1 : phase === 0) {\n      stop();\n      const quickReturn = changedDirection && time - lastTurn \u003c 350;\n      onFinish(direction > 0 ? exhibit : cover, {...reversal, quickReturn});\n    } else {\n      frame = requestAnimationFrame(tick);\n    }\n  }\n\n  function turn() {\n    direction = -direction;\n    changedDirection = true;\n    lastTurn = performance.now();\n    lastFrame = lastTurn;\n    reversal = {};\n  }\n\n  function wheel(delta, time, mode, lastEvent) {\n    const opposite = -direction * delta;\n    if (llmSeparateWheelStep(opposite, time, lastEvent, mode) ||\n        (llmSustainedReverse(reversal, opposite, time) && time - lastTurn >= 95)) turn();\n    return direction;\n  }\n\n  const resetClock = () => { lastFrame = performance.now(); };\n  window.addEventListener('resize', resize);\n  window.visualViewport?.addEventListener('resize', resize);\n  document.addEventListener('visibilitychange', resetClock);\n  frame = requestAnimationFrame(tick);\n  return {stop, wheel, touch:delta => {if (delta * direction \u003c 0) turn();}};\n}\n\n// Opposing travel can be split by a small amount of residual motion.\nfunction llmReverseWheel(state, against, time) {\n  if (time - (state.lastReverseAt || 0) > 150) {\n    state.reverseDistance = state.reverseEvents = 0;\n  }\n  if (against \u003c= 0) {\n    state.reverseDistance = Math.max(0, (state.reverseDistance || 0) + against);\n    if (!state.reverseDistance) state.reverseEvents = 0;\n    return false;\n  }\n\n  state.lastReverseAt = time;\n  state.reverseDistance = (state.reverseDistance || 0) + against;\n  state.reverseEvents = (state.reverseEvents || 0) + 1;\n  return against >= 48 || (state.reverseEvents >= 2 && state.reverseDistance >= 12);\n}\n\nfunction llmWheelIntent(state, delta, lastEvent, time, suppressed = false, mode = 0) {\n  const magnitude = Math.abs(delta);\n  if (!magnitude) return false;\n\n  const direction = Math.sign(delta);\n  const gap = time - lastEvent;\n  const fresh = !lastEvent || gap >= 240 ||\n    (gap >= 140 && state.lastMagnitude \u003c= 3 && magnitude >= 6);\n\n  state.lastMagnitude = magnitude;\n  let handoffIntent = false;\n  const landing = state.landing;\n  if (landing) {\n    if (!suppressed && lastEvent && gap \u003c 240 && time - landing.time \u003c 240) {\n      const opposite = -landing.direction * delta;\n      const singleStep = mode > 0 || landing.quickReturn || time - landing.time >= 45;\n      handoffIntent = (singleStep && llmSeparateWheelStep(opposite, time, lastEvent, mode)) ||\n        llmSustainedReverse(landing, opposite, time);\n      if (!handoffIntent) return false;\n    }\n    state.landing = null;\n  }\n\n  if (suppressed) {\n    state.direction = direction;\n    state.consumed = true;\n    state.acceptedAt = time;\n    state.distance = state.reverseDistance = state.reverseEvents = 0;\n    return false;\n  }\n\n  if (fresh || handoffIntent) {\n    state.direction = direction;\n    state.consumed = false;\n    state.distance = state.reverseDistance = state.reverseEvents = 0;\n  }\n\n  if (state.consumed) {\n    if (time - state.acceptedAt \u003c 220) return false;\n    if (!llmReverseWheel(state, -state.direction * delta, time)) return false;\n  } else {\n    state.distance += state.direction * delta;\n    if (state.distance \u003c 0) {\n      state.direction = direction;\n      state.distance = -state.distance;\n    }\n    // A discrete wheel notch passes immediately. Small trackpad events need\n    // enough vertical travel to distinguish a stroke from tail noise.\n    if (state.distance \u003c 10 && !handoffIntent) return false;\n  }\n\n  state.direction = state.consumed ? direction : state.direction;\n  state.consumed = true;\n  state.acceptedAt = time;\n  state.reverseDistance = state.reverseEvents = 0;\n  return true;\n}\n\nfunction portfolioWheelDelta(event) {\n  const unit=event.deltaMode===1?16:event.deltaMode===2?innerHeight:1;\n  return event.deltaY*unit;\n}\nfunction ih(){let screenWheel=(0,x.useRef)({}),screenMotion=(0,x.useRef)(null);"],["v=()=>{if(!d.current||","v=()=>{if(screenMotion.current||!d.current||"],["let i=window.__portfolioScrollToSmooth;if(innerWidth\u003c=800)","let i=window.__portfolioScrollToSmooth;\n      if(!n&&innerWidth>800&&o.current&&s.current&&\n          (e===o.current||e===s.current)){\n        window.__portfolioRebaseScroll?.(scrollY);\n        const motion=animateLLMSectionScroll(o.current,s.current,e,(landing,reversal)=>{\n          screenMotion.current=null;\n          p.current=()=>{};\n          u.current=0;\n          d.current=landing===s.current;\n          const wheel=screenWheel.current;\n          wheel.acceptedAt=Math.min(wheel.acceptedAt||0,Date.now()-220);\n          wheel.reverseDistance=wheel.reverseEvents=0;\n          wheel.landing={...reversal,direction:landing===s.current?1:-1,time:Date.now()};\n        },navigator.vendor.startsWith(\"Apple\")?1650:520);\n        if(motion){\n          screenMotion.current=motion;\n          p.current=()=>{screenMotion.current=null;motion.stop();};\n          return;\n        }\n      }\n      if(innerWidth\u003c=800)"],["let e=e=>{let t=s.current;if(!t||e.ctrlKey)return;if(Date.now()\u003cu.current){e.preventDefault(),e.stopImmediatePropagation();return}let n=t.getBoundingClientRect(),r=t.nextElementSibling;if(e.deltaY>0&&n.top>16&&n.top\u003c=window.innerHeight+16){e.preventDefault(),e.stopImmediatePropagation(),l.current=Date.now(),y(t);return}if(e.deltaY\u003c0&&r&&Math.abs(r.getBoundingClientRect().top)\u003c16){e.preventDefault(),e.stopImmediatePropagation(),l.current=Date.now(),y(t);return}let i=window.innerHeight/2;if(!(n.top>i||n.bottom\u003ci)){if(e.preventDefault(),e.stopImmediatePropagation(),Math.abs(n.top)>16){l.current=Date.now(),y(t);return}C(e.deltaY)}};","let e=e=>{\n      const t=s.current;\n      if(!t||!llmAcceptCoverWheel(e,t,g.current===0,screenMotion.current))return;\n      const now=Date.now(),stepDelta=portfolioWheelDelta(e);\n      const direction=screenMotion.current?.wheel(stepDelta,now,e.deltaMode,l.current);\n      if(direction||now\u003cu.current){\n        llmWheelIntent(screenWheel.current,direction?Math.abs(stepDelta)*direction:stepDelta,l.current,now,true);\n        l.current=now;\n        e.preventDefault();e.stopImmediatePropagation();return;\n      }\n      const n=t.getBoundingClientRect(),r=t.nextElementSibling;\n      const destination=llmCoverBoundaryTarget(o.current,t,stepDelta);\n      if(destination){\n        e.preventDefault();e.stopImmediatePropagation();\n        const accepted=llmWheelIntent(screenWheel.current,stepDelta,l.current,now,false,e.deltaMode);\n        l.current=now;\n        if(accepted)y(destination);\n        return;\n      }\n      if(n.top>3)return;\n      const middle=innerHeight/2;\n      const alignFromStory=stepDelta\u003c0&&r&&Math.abs(r.getBoundingClientRect().top)\u003c16;\n      if(!alignFromStory&&n.bottom\u003cmiddle)return;\n      e.preventDefault();e.stopImmediatePropagation();\n      if(alignFromStory||Math.abs(n.top)>16){\n        const accepted=llmWheelIntent(screenWheel.current,stepDelta,l.current,now,false,e.deltaMode);\n        l.current=now;\n        if(accepted)y(t);\n        return;\n      }\n      C(stepDelta,e.deltaMode);\n    };"],["C=e=>{if(!e)return!0;let t=Date.now();if(t\u003cu.current)return!0;if(t-l.current\u003c240)return l.current=t,!0;l.current=t;","C=(e,mode,wheelEvent)=>{\n      if(wheelEvent&&!llmAcceptCoverWheel(wheelEvent,s.current,g.current===0,screenMotion.current))return false;\n      if(!e)return false;\n      const t=Date.now();\n      const direction=screenMotion.current?.wheel(e,t,mode,l.current);\n      const accepted=llmWheelIntent(screenWheel.current,direction?Math.abs(e)*direction:e,l.current,t,Boolean(direction)||t\u003cu.current,mode);\n      l.current=t;\n      if(!accepted)return true;\n      const target=llmCoverBoundaryTarget(o.current,s.current,e);\n      if(target){y(target);return true;}\n    "],["e.ctrlKey||(e.preventDefault(),e.stopImmediatePropagation(),l.current(e.deltaY))","l.current(portfolioWheelDelta(e),e.deltaMode,e)&&(e.preventDefault(),e.stopImmediatePropagation())"],["(0,K.jsx)(dm.span,{initial:{opacity:0,y:8},animate:{opacity:1,y:0},transition:{duration:.28,ease:`easeOut`},","(0,K.jsx)(`span`,{"],["},_.id)})","})})"],["(0,x.useEffect)(()=>{if(window.location.hash!==`#llm-exhibit`)return;let e=()=>{let e=s.current;if(!e)return;let t=window.__portfolioScrollTo;t?t(Im(e)):window.scrollTo(0,Im(e))},t=[120,420,900].map(t=>window.setTimeout(e,t));return()=>t.forEach(e=>window.clearTimeout(e))},[])","(0,x.useEffect)(()=>{\n      if(location.hash!==\"#llm-exhibit\")return;\n      const job=requestAnimationFrame(()=>{\n        const target=s.current;\n        if(target){\n          const position=Im(target);\n          if(window.__portfolioScrollTo)window.__portfolioScrollTo(position);\n          else window.scrollTo({top:position,behavior:\"instant\"});\n        }\n      });\n      return()=>cancelAnimationFrame(job);\n    },[])"]],[]]};
function portfolioCaseModuleURL(url) {
  const path = new URL(url, location.href).pathname;
  return portfolioCaseRepairs[path]?.[0] || url;
}
function portfolioCaseModule(asset) {
  const path = new URL(asset.url, location.href).pathname;
  const revision = portfolioCaseRepairs[path];
  if (!revision || asset.text === undefined) return asset;
  let text = asset.text;
  const patches = [revision[1], ...(revision[2] || [])]
    .find(group => group.every(([before]) => text.includes(before)));
  if (!patches) return {...asset, url:revision[0], text:undefined};
  for (const [before, after] of patches) {
    if (!text.includes(before)) return {...asset, url:revision[0], text:undefined};
    text = text.replace(before, after);
  }
  return {...asset, text};
}
function portfolioCaseDirectModules(html) {
  return html.replace(/(<script\b[^>]*\btype="module"[^>]*\bsrc=")([^"]+)/gi,
    (_,tag,url) => tag + portfolioCaseModuleURL(url));
}

const portfolioCaseOpening = "";



const projectReturn = "(() => {\n  if (!/^\\/projects\\/(pandaai|tqx|llm|taskboard)\\/?$/.test(location.pathname) ||\n      matchMedia('(max-width: 820px) and (pointer: coarse)').matches ||\n      history.length < 2 || !document.referrer) return;\n  const referrer = new URL(document.referrer);\n  if (referrer.origin !== location.origin || !['/', '/index.html'].includes(referrer.pathname)) return;\n  try {\n    if (sessionStorage.getItem('portfolio-project-entry') === null) return;\n  } catch { return; }\n\n  let returning = false;\n  addEventListener('pageshow', () => { returning = false; });\n  addEventListener('click', event => {\n    if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey ||\n        event.altKey || event.shiftKey) return;\n    const link = event.target.closest?.('a[href]');\n    if (!link || link.origin !== location.origin || link.pathname !== '/' || link.search || link.hash ||\n        link.hasAttribute('download') || (link.target && link.target !== '_self')) return;\n    event.preventDefault();\n    event.stopImmediatePropagation();\n    if (returning) return;\n    returning = true;\n    const from = location.href;\n    const retry = setTimeout(() => { if (returning && location.href === from) location.assign(link.href); }, 650);\n    addEventListener('pagehide', () => clearTimeout(retry), {once:true});\n    history.back();\n  }, {capture:true});\n})();\n";
window.__portfolioCaseVisibleArtwork="(() => {\n  window.__portfolioStartCaseResources?.();\n  const route = location.pathname.replace(/\\/+$/, '').split('/').pop();\n  const manifest = {\"pandaai\":[\"/__entries/pandaai-visible-1ad43eb74f1e.gz\",\"/__entries/pandaai-visible-0f6c8d699ece.gz\",\"/__entries/pandaai-visible-638277f582f7.gz\",\"/__entries/pandaai-visible-f29e1b20bc14.gz\",\"/__entries/pandaai-visible-cf98f648205a.gz\"]};\n  const current = manifest[route];\n  const prepared = window.__portfolioPreparedSectionArt;\n  if (!current && !prepared) return;\n  const candidates = new Map();\n  const tracked = new WeakMap();\n  const restored = new WeakMap();\n  const backdrops = new WeakMap();\n  const nearby = new Set();\n  const pinned = route === 'llm' ? {\"/marquee/panda-logo-original.svg\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxOTUgMjA2IiBhcmlhLWhpZGRlbj0idHJ1ZSI+CiAgPHBhdGggZD0iTTk2LjA3IDk0Ljg3IDk1IDk4Ljk5bC01LjQxIDE4LjMyLTE0LjAxIDQyLjYtOC4zNCAyNi41NSAxNC42IDguMzVjMS4wOS42MiAxNS43OCA4LjE5IDE1Ljg5IDguMTkuMSAwIDE1LjkxLTguMDQgMTYuOS04LjU5bDE1LjMzLTguNTgtMS4zNS0yLjY3LTE0Ljk4LTQzLjJjLS4xOC0uNTYtMTMuNjMtNDIuNi0xMy42My00Mi42MyAwLS41OS0xLjAzLTIuOTQtMS40My0zLjI3LTEuMTQtLjk1LTEuNjUtLjc5LTIuNS44MVoiIGZpbGw9IiNmZmYiLz4KICA8cGF0aCBkPSJtOTEuMjEgNC4wNS0xOS41IDQuNTVjLTEwLjMxIDIuMTgtMTcuODkgNC4yOS0xOC45IDUuMjctLjI2LjI2LTIxLjk2IDQyLjk5LTI1LjgzIDUwLjg3TDIuODMgMTEzLjk5bDQuNzYgOC43NUwyMS44IDE0OGwxMS44MiAxOS42N2MxLjU4IDIuMTMgNi44MSA1LjQ4IDE2LjAyIDEwLjI2bDEzLjk3IDYuNzktMy42Ny0xMS4yNi0xMC41Mi0zMC43OGMtMi41MS03LjYxLTYuMzUtMjEuMS02LjIzLTIxLjkuMjMtMS41NiA2LjgzLTUuNzkgMjYuNTYtMTcuMDJMOTYgODguODF2LTQyLjljMC0zMy43LS4yNy00Mi45LTEuMjUtNDIuODVsLTMuNTQuOTlaIiBmaWxsPSIjZmZmIi8+CiAgPHBhdGggZD0iTTEwMC4wMiA0NS4xNGMwIDE2LjM3LjQ2IDQzLjAxLjc1IDQzLjQzbDYuNzMgNC40IDI1Ljc1IDE0Ljc2YzE2LjY3IDkuNjQgMTkuNzUgMTEuNzggMTkuNzUgMTMuNzMgMCAuMi01LjgzIDE5LjU0LTYuMzggMjEuMTdsLTEwLjU4IDMwLjIxLTMuODcgMTEuNjEgMTQuNzEtNi44NCAxNC4zOC03LjExIDEyLjg4LTIyIDE2LjAxLTI4LjAxIDMuMTMtNi4wMi0xNC4zOC0yOS40OC0yNC44OC01MC40OWMtMTAuNDUtMjAuODUtMTAuNTUtMjEuMDEtMTQuNTItMjIuMTZsLTIwLjM4LTQuODMtMTcuNzUtNC4yYy0xLjE1LS40NC0xLjM3IDYuMy0xLjM1IDQxLjgzWiIgZmlsbD0iI2ZmZiIvPgo8L3N2Zz4K\",\"/project-mockups/pandaai-phone-hardware-v3.png\":\"data:image/webp;base64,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\"} : {};\n  const decoded = new Map();\n  const available = new Set();\n  const queue = new Set();\n  let warming = false;\n\n  function decode(preview) {\n    if (decoded.has(preview)) return decoded.get(preview);\n    const image = new Image();\n    image.src = preview;\n    const result = image.decode().then(() => {\n      available.add(preview);\n      return image;\n    }).catch(() => null);\n    decoded.set(preview, result);\n    return result;\n  }\n\n  for (const preview of Object.values(pinned)) decode(preview);\n\n  function warmPreviews() {\n    if (warming || !queue.size) return;\n    warming = true;\n    const work = () => {\n      for (const preview of Array.from(queue).slice(0, 6)) {\n        queue.delete(preview);\n        decode(preview);\n      }\n      warming = false;\n      warmPreviews();\n    };\n    if (typeof requestIdleCallback === 'function') requestIdleCallback(work, {timeout:130});\n    else setTimeout(work, 24);\n  }\n\n  function pathFor(value) {\n    try {\n      const url = new URL(value, location.href);\n      if (url.origin === location.origin) return url.pathname;\n      if (url.hostname === 'design-ui-pandaai.pages.dev' && url.pathname.startsWith('/_nuxt/')) return '/panda-live' + url.pathname;\n    } catch {}\n  }\n\n  function keepPainted(image, pixels) {\n    const current = backdrops.get(image);\n    const style = image.style;\n    const fit = getComputedStyle(image);\n    if (!current && fit.backgroundImage !== 'none') return;\n    const previous = current?.previous ?? [\n      style.backgroundImage, style.backgroundSize, style.backgroundPosition, style.backgroundRepeat,\n      image.getAttribute('data-portfolio-pinned-preview'),\n    ];\n    const state = {previous};\n    backdrops.set(image, state);\n    style.backgroundImage = `url(\"${pixels}\")`;\n    style.backgroundSize = fit.objectFit === 'fill' ? '100% 100%' :\n      fit.objectFit === 'cover' ? 'cover' : 'contain';\n    style.backgroundPosition = fit.objectPosition;\n    style.backgroundRepeat = 'no-repeat';\n    image.dataset.portfolioPinnedPreview = 'true';\n    image.addEventListener('load', () => requestAnimationFrame(() => {\n      if (backdrops.get(image) !== state || !image.complete || !image.naturalWidth) return;\n      backdrops.delete(image);\n      [style.backgroundImage, style.backgroundSize, style.backgroundPosition, style.backgroundRepeat] = previous;\n      if (previous[4] === null) delete image.dataset.portfolioPinnedPreview;\n      else image.setAttribute('data-portfolio-pinned-preview', previous[4]);\n    }), {once:true});\n  }\n\n  function makeResident(image) {\n    if (!image.isConnected || image.closest('picture,.panda-proof-live-preview,.panda-reference-live-window')) return;\n    const currentSource = image.getAttribute('src');\n    if (restored.get(image) === currentSource) return;\n    let state = tracked.get(image);\n    if (state && currentSource !== state.source && currentSource !== state.preview) {\n      tracked.delete(image);\n      state = undefined;\n    }\n    if (!state && image.complete && image.naturalWidth) return;\n    const source = state?.source ?? currentSource;\n    const path = source && pathFor(source);\n    const candidate = candidates.get(path);\n    if (!candidate || (state?.candidate === candidate &&\n        (!state.preview || state.preview === currentSource))) return;\n    if (!state) {\n      state = {source, preview:null, srcset:image.getAttribute('srcset'), sizes:image.getAttribute('sizes')};\n      tracked.set(image, state);\n    }\n    state.candidate = candidate;\n    const draw = () => {\n      if (!image.isConnected || tracked.get(image) !== state || state.candidate !== candidate) return;\n      const current = image.getAttribute('src');\n      if ((current !== state.source && current !== state.preview) ||\n          (current === state.source && image.complete && image.naturalWidth)) return;\n      if (nearby.has(image)) retainOriginal(image, state);\n      if (nearby.has(image)) keepPainted(image, candidate.preview);\n      state.preview = candidate.preview;\n      image.removeAttribute('srcset');\n      image.src = candidate.preview;\n    };\n    if (available.has(candidate.preview)) draw();\n    else decode(candidate.preview).then(thumbnail => { if (thumbnail) draw(); }).catch(() => {});\n  }\n\n  function retainOriginal(image, state) {\n    if (state.restoring) return;\n    state.restoring = true;\n    const copy = new Image();\n    const {srcset, sizes} = state;\n    if (sizes) copy.sizes = sizes;\n    if (srcset) copy.srcset = srcset;\n    copy.src = state.source;\n    copy.decode().then(() => {\n      if (tracked.get(image) !== state || image.getAttribute('src') !== state.preview) return;\n      if (nearby.has(image)) keepPainted(image, state.preview);\n      tracked.delete(image);\n      restored.set(image, state.source);\n      if (sizes) image.sizes = sizes;\n      if (srcset) image.srcset = srcset;\n      image.src = state.source;\n    }).catch(() => {state.restoring = false;});\n  }\n\n  const observe = new IntersectionObserver(entries => {\n    for (const item of entries) {\n      const image = item.target;\n      if (!item.isIntersecting) {\n        nearby.delete(image);\n        continue;\n      }\n      nearby.add(image);\n      if (image.loading === 'lazy') image.loading = 'eager';\n      const state = tracked.get(image);\n      if (state?.preview) retainOriginal(image, state);\n      makeResident(image);\n    }\n  }, {rootMargin:'2100px 280px'});\n\n  function scan(root) {\n    if (!(root instanceof Element)) return;\n    const images = root.matches('img[src]') ? [root] : root.querySelectorAll('img[src]');\n    for (const image of images) if (!image.complete || !image.naturalWidth) {\n      observe.observe(image);\n      makeResident(image);\n    }\n  }\n\n  function receive(map, quality = 1) {\n    if (!map || typeof map !== 'object') return;\n    for (const [key,preview] of Object.entries(map)) {\n      const current = candidates.get(key);\n      if (current?.preview !== preview && (current?.quality ?? 0) \u003c= quality) {\n        candidates.set(key,{preview,quality});\n        if (route === 'pandaai' && !decoded.has(preview)) queue.add(preview);\n      }\n    }\n    for (const image of nearby) makeResident(image);\n    warmPreviews();\n  }\n\n  receive(window.__portfolioLeadingCaseArt);\n  receive(pinned, 2);\n  const revealResident = () => {\n    const artwork = window.__portfolioPinnedArtwork;\n    if (artwork) for (const preview of Object.values(artwork)) decode(preview);\n    receive(artwork, 2);\n    receive(window.__portfolioResidentArtwork, .25);\n  };\n  document.addEventListener('portfolio-resident-artwork', revealResident);\n  revealResident();\n  window.__portfolioTaskboardFirstPaint?.then(art => receive(art, .5)).catch(() => {});\n  window.__portfolioTaskboardDetailedPaint?.then(art => receive(art, .75)).catch(() => {});\n  if (current) {\n    const requests = window.__portfolioNearSectionArtwork?.[route] || current.map(path=>fetch(path,{priority:'low'})\n      .then(response => {\n        if (!response.ok || !response.body) return null;\n        return new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).json();\n      }));\n    for (const pending of requests) pending.then(receive).catch(()=>{});\n  }\n  if (prepared) prepared.then(receive).catch(()=>{});\n  new MutationObserver(records=>{\n    for (const record of records) {\n      if (record.type === 'attributes' && record.target instanceof HTMLImageElement) makeResident(record.target);\n      else for (const node of record.addedNodes) scan(node);\n    }\n  }).observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:['src','srcset']});\n  scan(document.documentElement);\n})();\n";;

(() => {
  const project=location.pathname.match(/^\/projects\/(pandaai|tqx|llm|taskboard)\/?$/)?.[1];
  if (!project || typeof DecompressionStream!=='function') return;
  const archiveArtwork={"panda-desktop":"/__entries/panda-desktop-section-art-8b7d11a46921.gz","panda-mobile":"/__entries/panda-mobile-section-art-d667e3bdc237.gz","tqx":"/__entries/tqx-section-art-e8451f957ea9.gz","llm-desktop":"/__entries/llm-desktop-section-art-8049a3f80c35.gz","llm-mobile":"/__entries/llm-mobile-section-art-8049a3f80c35.gz","taskboard-desktop":"/__entries/taskboard-desktop-section-art-cd6571d2b696.gz","taskboard-mobile":"/__entries/taskboard-mobile-section-art-65bdad99daa5.gz"};
  const nearArtwork={"pandaai":["/__entries/pandaai-visible-1ad43eb74f1e.gz","/__entries/pandaai-visible-0f6c8d699ece.gz","/__entries/pandaai-visible-638277f582f7.gz","/__entries/pandaai-visible-f29e1b20bc14.gz","/__entries/pandaai-visible-cf98f648205a.gz"]};
  const mobile=/iPhone|iPad|Android|Mobile/i.test(navigator.userAgent);
  const variant=project==='pandaai'?'panda':project;
  const request=path=>{
    const controller=new AbortController();
    const limit=setTimeout(()=>controller.abort(),9000);
    const read=async url=>{
      const response=await fetch(url,{priority:'low',credentials:'omit',signal:controller.signal});
      if(!response.ok||!response.body)throw new Error('Section artwork unavailable');
      return new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).json();
    };
    const origin=read(path);
    if(location.hostname!=='zhangqinkang.github.io')return origin.catch(()=>null).finally(()=>clearTimeout(limit));
    let timer;
    const copy='https://cdn.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@14280b6ff56f25f566e41b834520bef7b4b0bde2'+path;
    const hedge=new Promise(resolve=>{timer=setTimeout(resolve,170)}).then(()=>read(copy));
    return Promise.any([origin,hedge]).catch(()=>null).finally(()=>{clearTimeout(limit);clearTimeout(timer);controller.abort();});
  };
  window.__portfolioStartCaseResources=()=>{
    if(window.__portfolioCaseResourcesStarted)return;
    window.__portfolioCaseResourcesStarted=true;
    const path=archiveArtwork[variant==='tqx'?variant:variant+(mobile?'-mobile':'-desktop')];
    if(path)window.__portfolioPreparedSectionArt=request(path);
    const near=nearArtwork[project];
    if(near) {
      const lanes = [Promise.resolve(),Promise.resolve()];
      const requests = near.map((url,index) => {
        const lane = index % lanes.length;
        lanes[lane] = lanes[lane].then(() => request(url));
        return lanes[lane];
      });
      window.__portfolioNearSectionArtwork={[project]:requests};
    }
    if(project==='pandaai')window.__portfolioExhibitArtwork=request('/__entries/panda-exhibit-pixels-e3ea39eff756.gz');
  };
})();
;
async function verifyPortfolioBytes(bytes, expected) {
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes));
  const checksum = Array.from(digest, byte => byte.toString(16).padStart(2, '0')).join('');
  if (checksum !== expected) throw new Error('Portfolio resource changed');
  return bytes;
}

async function mountColdDocument(html, pending) {
  if (!pending) return false;
  const assets = (await pending).filter(
    asset => !asset.url.startsWith('/assets/city-boot-'));
  html = fullLlmDocument(html);
  if (!assets.some(asset => asset.text !== undefined)) return false;
  const tags = new Map();
  const annotated = html.replace(/<(script|link)\b[^>]*>/gi, tag => {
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

  const openingFonts = await window.__portfolioLiveLlmFonts;
  document.open();
  for (const face of openingFonts ?? []) document.fonts.add(face);
  document.write((html => {
  if (window.__portfolioOpeningUsedPandaMotion) delete window.__portfolioCoverContinuity;
  const openingMedia = '<script defer src="/_pages-project-opening-motion.js" data-project-opening-motion><' + '/script>';
  const firstPixels = "\u003cstyle data-first-pixels>.panda-case-hero .panda-case-hero-content :is(h1,.panda-case-hero-kicker,.panda-case-hero-deck) {\n  opacity:1!important;\n  transform:none!important;\n}\n\u003c/style>\u003cscript>(() => {\n  if (!/^\\/projects\\/llm\\/?$/.test(location.pathname)) return;\n  const authored = document.createElement('template');\n  authored.innerHTML = window.__portfolioOpeningPresentation || window.__portfolioFirstProjectMarkup || '';\n  const poster = authored.content.querySelector('img.pixel-city');\n  if (!poster) return;\n  const sample=document.createElement('canvas');\n  sample.width=64; sample.height=40;\n  const context=sample.getContext('2d',{willReadFrequently:true});\n  let cover, image, timer;\n  function scan() {\n    const candidate=document.querySelector('#root .city-cover');\n    if (!candidate||candidate===cover) return;\n    cover=candidate;\n    image=poster.cloneNode();\n    image.removeAttribute('data-captured-canvas');\n    image.setAttribute('data-city-startup-art','');\n    image.style.cssText='position:absolute;inset:0;width:100%;height:100%;object-fit:fill;opacity:1;visibility:visible;pointer-events:none;z-index:1';\n    cover.insertBefore(image,cover.querySelector('.city-title'));\n    clearInterval(timer);\n    timer=setInterval(()=>{\n      const canvas=cover.querySelector('canvas.pixel-city');\n      if (!image.isConnected || scrollY>=innerHeight) {\n        image.remove(); clearInterval(timer); return;\n      }\n      if (!canvas?.width || !canvas.height || Number(getComputedStyle(canvas).opacity)\u003c.96) return;\n      try {\n        context.clearRect(0,0,sample.width,sample.height);\n        context.drawImage(canvas,0,0,sample.width,sample.height);\n        const bits=context.getImageData(0,Math.floor(sample.height*.54),sample.width,Math.ceil(sample.height*.46)).data;\n        let bright=0;\n        for(let i=0;i\u003cbits.length;i+=4)\n          if(bits[i+3]>70&&Math.max(bits[i],bits[i+1],bits[i+2])>70) bright++;\n        if(bright>=26){\n          canvas.dataset.portfolioCityPainted='true';\n          requestAnimationFrame(()=>image.remove());\n          clearInterval(timer);\n        }\n      } catch {}\n    },90);\n  }\n  const observer=new MutationObserver(scan);\n  observer.observe(document.documentElement,{childList:true,subtree:true});\n  addEventListener('pagehide',()=>{observer.disconnect();clearInterval(timer);},{once:true});\n  scan();\n})();\n\u003c/script>";
  const playback = '<script>' + window.__portfolioInlineVisualStarts + '<' + '/script>' + openingMedia;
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
  const section = location.pathname.startsWith('/projects/')
    ? '<script>' + window.__portfolioCaseVisibleArtwork + '<' + '/script>' : '';
  const track = '<script>window.__portfolioInstallArenaScrollTracking?.();<' + '/script>';
  return html.replace(/(<head(?:\s[^>]*)?>)/i, '$1' + track + '<script>' + projectReturn + '<' + '/script>' + portfolioCaseOpening + firstPixels + fontHints + arena + playback + section);
})(annotated));
  document.close();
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
  for (const [marker,original] of modules) {
    const asset = portfolioCaseModule(original);
    const script = document.createElement('script');
    script.type = 'module';
    script.async = false;
    if (asset.text === undefined) {
      script.crossOrigin = 'anonymous';
      script.src = portfolioCaseModuleURL(asset.url);
    } else {
      script.textContent = coldModuleSource(asset);
      script.dataset.portfolioAssetSource = asset.source;
    }
    marker.replaceWith(script);
  }
  return true;
}

function coldModuleSource(asset) {
  const moduleURL = new URL(asset.url, location.href).href;
  const arenaModule = new URL(moduleURL).pathname === '/assets/index-C_YUaifs.js';
  const text = arenaModule ? asset.text.replace(
    'timer=setTimeout(()=>allowFrame(true),580);',
    'timer=setTimeout(()=>{if(window.__portfolioArenaAfterScroll){window.__portfolioArenaAfterScroll(target,()=>allowFrame(true));}else allowFrame(true);},580);'
  ) : asset.text;
  const source = text.replace(/(\b(?:from|import)\s*)(["'])(\.[^"']+)\2/g,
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
    if (location.pathname.startsWith('/projects/')) {
      try {
        const prepared = sessionStorage.getItem('portfolio-prepared-project:' + archive.path);
        if (prepared?.startsWith(archive.digest + ':')) {
          const encoded = prepared.slice(archive.digest.length + 1);
          const bytes = Uint8Array.fromBase64?.(encoded) ?? Uint8Array.from(atob(encoded), char => char.charCodeAt(0));
          attempts.push(read(new Response(bytes)));
        }
      } catch {}
    }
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
      const queued = source === 'origin' && globalThis.__portfolioEarlyArchiveParts?.get(url.url);
      const early = queued || globalThis.__portfolioEarlyArchive;
      if (early?.url === url.url) {
        if (queued) globalThis.__portfolioEarlyArchiveParts.delete(url.url);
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
  const project = location.pathname.startsWith('/projects/') &&
    /^\/__entries\/(panda-|llm-|taskboard-|tqx-startup)/.test(resource.path);
  const fetchWhole = (requestSignal, noteProgress) => {
    if (project && preferred) {
      return transfer(new Request(resource.path, {priority:'high'}), preferred,
        resource.digest, 0, resource.pack, requestSignal)
        .catch(error => {
          if (!resource.reserve || requestSignal?.aborted) throw error;
          return transfer(new Request(resource.reserve), undefined, resource.digest, 0, undefined, requestSignal);
        });
    }
    return transfer(request,
    sameOriginFirst ? preferred : preferred ? resource.path : resource.mirror,
    resource.digest, preferred ? resource.hedgeDelay ?? 1500 : 350, resource.pack, requestSignal,
    preferred ? resource.size : 0, preferred ? resource.reserve : undefined,
    preferred ? resource.sameOriginHedge : undefined, noteProgress)
      .then(result => preferred && !sameOriginFirst && result.source === 'origin' ? {...result, source:'preferred'} : result);
  };
  const primaryParts = resource.parts && (!resource.partsChromiumOnly || /Chrom(?:e|ium)/.test(navigator.userAgent));
  const partsDelay = project && resource.parts ? 700 : primaryParts ? resource.partsDelay ?? 0 : resource.alternatePartsDelay ?? 0;
  const usesParts = resource.parts && (primaryParts || partsDelay);
  return preferred && usesParts
    ? fetchStartupParts(resource, transfer, signal, fetchWhole, sameOriginFirst || partsDelay ? 0 : 2600, partsDelay)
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
  if (location.pathname.startsWith('/projects/')) {
    try {
      const saved = sessionStorage.getItem('portfolio-prepared-project:' + archive.path) ?? sessionStorage.getItem('portfolio-prepared-project');
      if (saved?.startsWith(archive.digest + ':')) {
        const encoded = saved.slice(archive.digest.length + 1);
        const bytes = Uint8Array.fromBase64?.(encoded) ?? Uint8Array.from(atob(encoded), char => char.charCodeAt(0));
        return {bytes:await verify(bytes.buffer, archive.digest), source:'prepared-session'};
      }
    } catch {}
  }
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
    const pending = caches.match(key, {cacheName: projectArchiveCache});
    let deadline;
    const response = await (location.pathname.startsWith('/projects/')
      ? Promise.race([pending, new Promise(resolve => { deadline = setTimeout(resolve, 100); })])
          .finally(() => clearTimeout(deadline))
      : pending);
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
    const response = await fetch(archive.preferred, {
      priority: 'low', credentials: 'omit', referrerPolicy: 'no-referrer', signal: deadline,
    });
    if (!response.ok) throw new Error('Project preview preparation failed');
    const bytes = await verifyPortfolioBytes(await response.arrayBuffer(), archive.digest);
    deadline.throwIfAborted();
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
    const cancel = () => lifecycle.abort();
    window.addEventListener('pagehide', cancel);
    window.addEventListener('pageshow', event => {
      if (event.persisted) lifecycle = new AbortController();
    });
    window.addEventListener('click', event => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey ||
          event.altKey || event.shiftKey) return;
      const link = event.target?.closest?.('.jack-showcase-card a[href]');
      if (!link || link.origin !== location.origin || link.target && link.target !== '_self' ||
          !/^\/projects\/(pandaai|tqx|llm|taskboard)\/?$/.test(link.pathname)) return;
      cancel();
    });
  };
  const destinations={panda:'/projects/pandaai/',tqx:'/projects/tqx/',llm:'/projects/llm/',taskboard:'/projects/taskboard/'};
  const prefetched=new Set();
  window.__portfolioWarmProject=(variant,signal)=>{
    const archive=projectArchives[variant];
    const page=destinations[variant.split('-')[0]];
    if (variant === 'panda-mobile') warmPortfolioMobileReference(mobileReference, lifecycle.signal);
    if(archive&&page&&!navigator.serviceWorker?.controller&&!prefetched.has(page)&&HTMLScriptElement.supports?.('speculationrules')){
      prefetched.add(page);
      const rules=document.createElement('script');
      rules.type='speculationrules';
      rules.textContent=JSON.stringify({prefetch:[{urls:[page],eagerness:'immediate'}]});
      document.head.append(rules);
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


initializePortfolioCardWarmup(null, {"path":"/reference-sites/foreword-frames/player.js?v=pages-native-2","digest":"2cc3f479d31ac616a0c4e284d55077dc6ca90bd1342c0f9a1099a64e7d23243c","preferred":"https://gcore.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@63fff4d1ec0b12c693201ddd3d3de6119ba52c18/reference-sites/foreword-frames/player.js","reserve":"https://testingcf.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@63fff4d1ec0b12c693201ddd3d3de6119ba52c18/reference-sites/foreword-frames/player.js"});
warmPortfolioScrollArtwork(window.__portfolioEarlyScrollArtwork);
prepareMotionViewportClips(window.__portfolioEarlyMotionViewport);
warmPortfolioMobileReference(window.__portfolioEarlyPandaMobileReference);
if(window.__portfolioEarlyPanda){
  warmPortfolioScrollArtwork(window.__portfolioEarlyPanda.pandaField,'__portfolioEarlyPandaField');
  preparePortfolioPandaFrame(window.__portfolioEarlyPanda.pandaFrame);
  installPortfolioPandaScan(window.__portfolioEarlyPanda.pandaScan);
}

window.__portfolioTryEarlyRecovery?.();
;


;

(() => {
  if(window.__portfolioNormalBoot)return;
  window.__portfolioNormalBoot=true;
  window.__portfolioInlineVisualStarts="";
const variants=[{"resources":["/assets/index-C_YUaifs.js?v=pages-edge-4","/assets/index-aRib4OP-.css"],"path":"/__entries/llm-desktop.html","mirror":"https://fastly.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@99e48b5c2fcde5a93f4bbfa9ce79a9e750ef7ce3/__entries/llm-desktop.html","digest":"e70570686b5fc51be084aed505ab2a050ec8466958877e86c2ca048fdab2c1ff","coldAssets":[{"kind":"module","url":"/assets/index-C_YUaifs.js?v=pages-edge-4","digest":"12c8621feec51745747c76b9ee625df601dcdacef1f229db9ac458fe7e4c01aa","mirror":"https://testingcf.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@158336ca39bf8bd54d760471500f7ce9d0e7dad7/assets/index-C_YUaifs.js"},{"kind":"style","url":"/assets/index-aRib4OP-.css","digest":"e8f37fffdfbc3c40574cee3009edb7107e53c051951e78502ebeb5c81c61a9ca","mirror":"https://testingcf.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@d6e4c24554cb86a36a5cefae72e6fabc5c011cc5/assets/index-aRib4OP-.css"}],"coldArchive":{"path":"/__entries/llm-desktop-interactive-658bbed321de.gz","digest":"658bbed321def8b140b18a52f4c8f1bf5018575c8aa0aaea45d5f65cdeb452a2","mirror":"https://fastly.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@21587ad9b8b2d85f768e088264091943bb12e530/__entries/llm-desktop-startup.gz","preferred":"/__entries/llm-desktop-interactive-658bbed321de.gz","reserve":"/__entries/llm-desktop-interactive-658bbed321de.gz","size":302465,"sameOriginHedge":280},"archiveFirst":true},{"resources":["/assets/city-boot-B_pVCvK7.js","/assets/llm-DXWFBEq6.js","/assets/pixel-city-renderer-CcLwTB12.js","/assets/src-4DghefQ5.js","/assets/src-_UQREVRZ.css"],"path":"/__entries/llm-mobile.html","mirror":"https://gcore.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@57e0b1a1ef7368454c65dddeec23282228ee7b6b/__entries/llm-mobile.html","digest":"cd77a5b2001627364bb65e2b83bcce67b8d2a014a5fa625b2f3beed481eabd5a","coldAssets":[{"kind":"module","url":"/assets/city-boot-B_pVCvK7.js","digest":"707d8638f5dad68a0c93e157c33d4f222b6e9c2d10f272a22d76c70bd86573c1","mirror":"https://fastly.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@99e48b5c2fcde5a93f4bbfa9ce79a9e750ef7ce3/assets/city-boot-B_pVCvK7.js"},{"kind":"dependency","url":"/assets/pixel-city-renderer-CcLwTB12.js","digest":"443bf7742495c620e90d83d61d2edeecbe7d7cd7be40d606fbd794d733f781aa","mirror":"https://fastly.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@99e48b5c2fcde5a93f4bbfa9ce79a9e750ef7ce3/assets/pixel-city-renderer-CcLwTB12.js"},{"kind":"module","url":"/assets/llm-DXWFBEq6.js","digest":"85f0ac062e0b8fe71c528a9ca174c3cbcae8882e7ea4c356aa35f774fe37acb8","mirror":"https://fastly.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@99e48b5c2fcde5a93f4bbfa9ce79a9e750ef7ce3/assets/llm-DXWFBEq6.js"},{"kind":"dependency","url":"/assets/src-4DghefQ5.js","digest":"c97c0b2af9071a14dcacd6794449bfec6250dd8aecb160459487462b30fe9347","mirror":"https://gcore.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@158336ca39bf8bd54d760471500f7ce9d0e7dad7/assets/src-4DghefQ5.js"},{"kind":"style","url":"/assets/src-_UQREVRZ.css","digest":"789255caa5c2c3bf0cd9a6af878fd9582d24ffcd9eea36266c91653250ca9f80","mirror":"https://fastly.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@99e48b5c2fcde5a93f4bbfa9ce79a9e750ef7ce3/assets/src-_UQREVRZ.css"}],"coldArchive":{"path":"/__entries/llm-mobile-interactive-d5012e67ade2.gz","digest":"d5012e67ade2b266e12e276816e199547b2b8231437c9790273d615905c0c752","mirror":"https://fastly.jsdelivr.net/gh/zhangqinkang/zhangqinkang.github.io@158336ca39bf8bd54d760471500f7ce9d0e7dad7/__entries/llm-mobile-startup.gz","preferred":"/__entries/llm-mobile-interactive-d5012e67ade2.gz","reserve":"/__entries/llm-mobile-interactive-d5012e67ade2.gz","size":242584,"sameOriginHedge":280,"safariOriginFirst":true},"archiveFirst":true,"individualFallbackDelay":2250}];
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
    ? new Promise(resolve=>setTimeout(resolve,250))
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
    const timer=setTimeout(resolve,200);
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
        0);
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
  async function mount(html) {
  html = portfolioCaseDirectModules(html);
  html = fullLlmDocument(html);
  const openingFonts = await window.__portfolioLiveLlmFonts;
  document.open();
  for (const face of openingFonts ?? []) document.fonts.add(face);
    document.write((html => {
  if (window.__portfolioOpeningUsedPandaMotion) delete window.__portfolioCoverContinuity;
  const openingMedia = '<script defer src="/_pages-project-opening-motion.js" data-project-opening-motion><' + '/script>';
  const firstPixels = "\u003cstyle data-first-pixels>.panda-case-hero .panda-case-hero-content :is(h1,.panda-case-hero-kicker,.panda-case-hero-deck) {\n  opacity:1!important;\n  transform:none!important;\n}\n\u003c/style>\u003cscript>(() => {\n  if (!/^\\/projects\\/llm\\/?$/.test(location.pathname)) return;\n  const authored = document.createElement('template');\n  authored.innerHTML = window.__portfolioOpeningPresentation || window.__portfolioFirstProjectMarkup || '';\n  const poster = authored.content.querySelector('img.pixel-city');\n  if (!poster) return;\n  const sample=document.createElement('canvas');\n  sample.width=64; sample.height=40;\n  const context=sample.getContext('2d',{willReadFrequently:true});\n  let cover, image, timer;\n  function scan() {\n    const candidate=document.querySelector('#root .city-cover');\n    if (!candidate||candidate===cover) return;\n    cover=candidate;\n    image=poster.cloneNode();\n    image.removeAttribute('data-captured-canvas');\n    image.setAttribute('data-city-startup-art','');\n    image.style.cssText='position:absolute;inset:0;width:100%;height:100%;object-fit:fill;opacity:1;visibility:visible;pointer-events:none;z-index:1';\n    cover.insertBefore(image,cover.querySelector('.city-title'));\n    clearInterval(timer);\n    timer=setInterval(()=>{\n      const canvas=cover.querySelector('canvas.pixel-city');\n      if (!image.isConnected || scrollY>=innerHeight) {\n        image.remove(); clearInterval(timer); return;\n      }\n      if (!canvas?.width || !canvas.height || Number(getComputedStyle(canvas).opacity)\u003c.96) return;\n      try {\n        context.clearRect(0,0,sample.width,sample.height);\n        context.drawImage(canvas,0,0,sample.width,sample.height);\n        const bits=context.getImageData(0,Math.floor(sample.height*.54),sample.width,Math.ceil(sample.height*.46)).data;\n        let bright=0;\n        for(let i=0;i\u003cbits.length;i+=4)\n          if(bits[i+3]>70&&Math.max(bits[i],bits[i+1],bits[i+2])>70) bright++;\n        if(bright>=26){\n          canvas.dataset.portfolioCityPainted='true';\n          requestAnimationFrame(()=>image.remove());\n          clearInterval(timer);\n        }\n      } catch {}\n    },90);\n  }\n  const observer=new MutationObserver(scan);\n  observer.observe(document.documentElement,{childList:true,subtree:true});\n  addEventListener('pagehide',()=>{observer.disconnect();clearInterval(timer);},{once:true});\n  scan();\n})();\n\u003c/script>";
  const playback = '<script>' + window.__portfolioInlineVisualStarts + '<' + '/script>' + openingMedia;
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
  const section = location.pathname.startsWith('/projects/')
    ? '<script>' + window.__portfolioCaseVisibleArtwork + '<' + '/script>' : '';
  const track = '<script>window.__portfolioInstallArenaScrollTracking?.();<' + '/script>';
  return html.replace(/(<head(?:\s[^>]*)?>)/i, '$1' + track + '<script>' + projectReturn + '<' + '/script>' + portfolioCaseOpening + firstPixels + fontHints + arena + playback + section);
})(html));
    document.close();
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
      await mount(html);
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
    await mount(html);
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

function fullLlmDocument(html) {
  return html.replace(/(<div id="root">)<main class="llm-case match-case" id="llm-top">[\s\S]*?<\/main>(<\/div>)/, '$1$2').replace(/<script type="module" src="\/assets\/city-boot-[^"]+\.js"><\/script>/, '');
}
