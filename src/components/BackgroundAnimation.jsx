import React, { Suspense, lazy, useEffect, useState } from 'react';

const AmbientScene = lazy(() => import('./three/AmbientScene'));

/**
 * BackgroundAnimation
 * Minimal architectural grid, soft cobalt spotlight, and lightweight 3D particles on desktop.
 * Automatically falls back to static ambient lighting on mobile and reduced-motion.
 */
export default function BackgroundAnimation() {
  const [enable3D, setEnable3D] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const isDesktop = window.matchMedia('(min-width: 960px) and (pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setEnable3D(isDesktop && !reducedMotion);
  }, []);

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 0,
        overflow: 'hidden',
        background: 'var(--bg-primary)',
        transition: 'background 0.3s ease'
      }}
    >
      {/* Minimal Architectural Grid */}
      <div
        className="bg-arch-grid"
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.28,
          maskImage: 'radial-gradient(ellipse 85% 75% at 50% 40%, black 30%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 85% 75% at 50% 40%, black 30%, transparent 100%)'
        }}
      />

      {/* Soft Cobalt Ambient Depth */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse 70% 50% at 20% 10%, var(--sky-tint-1) 0%, transparent 65%), radial-gradient(ellipse 60% 50% at 85% 80%, var(--sky-tint-2) 0%, transparent 65%)'
        }}
      />

      {enable3D && (
        <Suspense fallback={null}>
          <AmbientScene />
        </Suspense>
      )}
    </div>
  );
}
