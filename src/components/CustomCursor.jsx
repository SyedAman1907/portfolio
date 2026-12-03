import React, { useEffect, useRef, useState } from 'react';

/**
 * CustomCursor
 * Desktop-only interactive cursor with central pointer, smooth outer ring,
 * and contextual labels (VIEW, OPEN, EXPLORE, COPY, DRAG) via `data-cursor`.
 * Disabled on touch devices and when prefers-reduced-motion is active.
 */
export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [cursorState, setCursorState] = useState({
    label: '',
    isHoveringInteractive: false,
    isPressed: false
  });

  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const targetPos = useRef({ x: -100, y: -100 });
  const ringPos = useRef({ x: -100, y: -100 });
  const rafRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const evaluate = () => {
      const active = pointerQuery.matches && !motionQuery.matches;
      setEnabled(active);
      document.body.classList.toggle('custom-cursor-enabled', active);
    };

    evaluate();
    pointerQuery.addEventListener('change', evaluate);
    motionQuery.addEventListener('change', evaluate);

    return () => {
      document.body.classList.remove('custom-cursor-enabled');
      pointerQuery.removeEventListener('change', evaluate);
      motionQuery.removeEventListener('change', evaluate);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const handleMouseMove = (e) => {
      targetPos.current = { x: e.clientX, y: e.clientY };
      if (!visible) setVisible(true);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
      }

      const targetEl = e.target instanceof Element ? e.target : null;
      const labeledEl = targetEl?.closest('[data-cursor]');
      const interactiveEl = targetEl?.closest('a, button, [role="button"], input, textarea');

      const nextLabel = labeledEl?.getAttribute('data-cursor') || '';
      const nextInteractive = Boolean(interactiveEl || labeledEl);

      setCursorState((prev) => {
        if (
          prev.label === nextLabel &&
          prev.isHoveringInteractive === nextInteractive
        ) {
          return prev;
        }
        return {
          ...prev,
          label: nextLabel,
          isHoveringInteractive: nextInteractive
        };
      });
    };

    const handleMouseDown = () => {
      setCursorState((prev) => ({ ...prev, isPressed: true }));
    };

    const handleMouseUp = () => {
      setCursorState((prev) => ({ ...prev, isPressed: false }));
    };

    const handleMouseLeave = () => {
      setVisible(false);
    };

    const handleMouseEnter = () => {
      setVisible(true);
    };

    const animateRing = () => {
      ringPos.current.x += (targetPos.current.x - ringPos.current.x) * 0.18;
      ringPos.current.y += (targetPos.current.y - ringPos.current.y) * 0.18;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0) translate(-50%, -50%)`;
      }
      rafRef.current = requestAnimationFrame(animateRing);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);
    rafRef.current = requestAnimationFrame(animateRing);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [enabled, visible]);

  if (!enabled) return null;

  const hasLabel = Boolean(cursorState.label);
  const ringSize = hasLabel ? 72 : cursorState.isHoveringInteractive ? 46 : 34;

  return (
    <>
      {/* Outer Animated Ring / Contextual Pill */}
      <div
        ref={ringRef}
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: `${ringSize}px`,
          height: `${ringSize}px`,
          borderRadius: '50%',
          border: hasLabel
            ? '1.5px solid var(--coral)'
            : cursorState.isHoveringInteractive
              ? '1.5px solid var(--coral)'
              : '1.5px solid var(--ocean-mid)',
          background: hasLabel
            ? 'var(--coral)'
            : cursorState.isHoveringInteractive
              ? 'rgba(255, 120, 107, 0.1)'
              : 'transparent',
          color: '#FFFFFF',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          pointerEvents: 'none',
          zIndex: 9998,
          opacity: visible ? (cursorState.isPressed ? 0.78 : 1) : 0,
          scale: cursorState.isPressed ? '0.88' : '1',
          transition:
            'width 0.24s cubic-bezier(0.16, 1, 0.3, 1), height 0.24s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.2s ease, border-color 0.2s ease, opacity 0.2s ease, scale 0.15s ease',
          boxShadow: hasLabel ? '0 8px 24px var(--coral-glow)' : 'none',
          willChange: 'transform'
        }}
      >
        {hasLabel && (
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.62rem',
              fontWeight: 800,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              userSelect: 'none'
            }}
          >
            {cursorState.label}
          </span>
        )}
      </div>

      {/* Central Precision Dot */}
      <div
        ref={dotRef}
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: hasLabel ? '0px' : '7px',
          height: hasLabel ? '0px' : '7px',
          borderRadius: '50%',
          background: cursorState.isHoveringInteractive ? 'var(--coral)' : 'var(--ocean-main)',
          pointerEvents: 'none',
          zIndex: 9998,
          opacity: visible && !hasLabel ? 1 : 0,
          transition: 'width 0.18s ease, height 0.18s ease, opacity 0.18s ease, background-color 0.2s ease',
          willChange: 'transform'
        }}
      />
    </>
  );
}
