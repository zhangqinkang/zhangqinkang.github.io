export async function mountScanningHero(canvas, screen, color, depth, options = {}) {
  if (!screen.closest('.panda-case-hero-visual')) {
    const packed = await window.__portfolioPandaVerifiedScan?.();
    const direct = '/panda-original/scanning-hero.js?publication=v70';
    const original = packed ? await import(packed).catch(() => import(direct)) : await import(direct);
    return original.mountScanningHero(canvas, screen, color, depth, options);
  }

  const {mountScanningHero: mount} = await import('/panda-original/home-card-scan-ee2950b0ebc6.js');
  return mount(canvas, screen, color, depth, {
    ...options,
    scanCycleSeconds: 3.4,
    scanWarmStartMs: window.__portfolioGetPandaCoverTime?.(screen) || 450,
  });
}
