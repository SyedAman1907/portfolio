import React, { useRef, useState } from 'react';

/**
 * MagneticButton
 * Subtly pulls interactive CTAs toward the pointer on desktop.
 * Automatically inert on coarse pointers (touch) and reduced-motion.
 */
export default function MagneticButton({
  children,
  strength = 0.28,
  style = {},
  className = '',
  as = 'div',
  ...props
}) {
  const ref = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const isDisabled = () => {
    if (typeof window === 'undefined') return true;
    return (
      window.matchMedia('(pointer: coarse)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  };

  const handleMouseMove = (e) => {
    if (isDisabled() || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    setOffset({
      x: Math.max(-14, Math.min(14, relX * strength)),
      y: Math.max(-10, Math.min(10, relY * strength))
    });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const Component = as;

  return (
    <Component
      ref={ref}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        display: 'inline-flex',
        transform: `translate3d(${offset.x.toFixed(1)}px, ${offset.y.toFixed(1)}px, 0)`,
        transition:
          offset.x === 0 && offset.y === 0
            ? 'transform 0.42s cubic-bezier(0.16, 1, 0.3, 1)'
            : 'transform 0.12s ease-out',
        willChange: 'transform',
        ...style
      }}
      {...props}
    >
      {children}
    </Component>
  );
}
