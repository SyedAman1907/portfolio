import React, { useEffect, useRef, useState } from 'react';

/**
 * MaskReveal
 * Smooth clip-path mask reveal animation triggered when the element enters the viewport.
 * Supports staggered delays and respects `prefers-reduced-motion`.
 */
export default function MaskReveal({
  children,
  delay = 0,
  direction = 'up',
  className = '',
  style = {}
}) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );

    const currentEl = ref.current;
    if (currentEl) {
      observer.observe(currentEl);
    }

    return () => {
      if (currentEl) observer.unobserve(currentEl);
    };
  }, []);

  const hiddenClip =
    direction === 'left'
      ? 'inset(0 100% 0 0)'
      : direction === 'right'
      ? 'inset(0 0 0 100%)'
      : 'inset(0 0 100% 0)';

  const hiddenTransform =
    direction === 'left'
      ? 'translate3d(-14px, 0, 0)'
      : direction === 'right'
      ? 'translate3d(14px, 0, 0)'
      : 'translate3d(0, 18px, 0)';

  return (
    <div
      ref={ref}
      className={`mask-reveal ${className}`}
      style={{
        clipPath: isVisible ? 'inset(0 0 0 0)' : hiddenClip,
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translate3d(0, 0, 0)' : hiddenTransform,
        transition: `clip-path 0.65s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms, opacity 0.55s ease ${delay}ms, transform 0.65s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`,
        willChange: 'clip-path, opacity, transform',
        ...style
      }}
    >
      {children}
    </div>
  );
}
