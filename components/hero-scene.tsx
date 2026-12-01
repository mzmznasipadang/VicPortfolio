'use client';

import { useEffect, useRef } from 'react';

/** Three.js starfield + ridge background. Loaded lazily so three stays out of SSR and the first paint. */
export function HeroScene() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const routeTag = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let cancelled = false;
    let cleanup: (() => void) | undefined;
    import('./hero-scene-impl').then(({ mountHeroScene }) => {
      const el = canvas.current;
      const tag = routeTag.current;
      if (cancelled || !el?.parentElement || !tag) return;
      try {
        cleanup = mountHeroScene(el, el.parentElement, tag);
      } catch {
        // No WebGL: the section's CSS background stays.
      }
    }).catch(() => {}); // Chunk failed to load: same fallback.
    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, []);

  return (
    <>
      <canvas aria-hidden className="pointer-events-none absolute inset-0 block size-full" ref={canvas} />
      <span
        aria-hidden
        className="pointer-events-none absolute top-0 left-0 inline-flex items-center gap-1.5 font-mono text-[10px]/[14px] font-medium tracking-wide whitespace-nowrap text-muted-foreground select-none before:h-px before:w-2 before:shrink-0 before:bg-current before:opacity-50 data-reverse:flex-row-reverse"
        data-flyby-route
        hidden
        ref={routeTag}
      />
    </>
  );
}
