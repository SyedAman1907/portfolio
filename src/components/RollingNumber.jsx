import React, { useEffect, useRef, useState } from 'react';

/**
 * RollingNumber
 * Smoothly animates a real numerical statistic from 0 to `value` when entering the viewport.
 * Triggers once unless `triggerKey` changes, and respects `prefers-reduced-motion`.
 */
export default function RollingNumber({
  value,
  decimals = 0,
  suffix = '',
  prefix = '',
  duration = 1200,
  triggerKey = 0,
  style = {},
  className = ''
}) {
  const [displayValue, setDisplayValue] = useState(value);
  const elRef = useRef(null);
  const hasAnimatedRef = useRef(false);
  const rafRef = useRef(null);

  useEffect(() => {
    hasAnimatedRef.current = false;
  }, [triggerKey, value]);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setDisplayValue(value);
      return;
    }

    const animate = () => {
      if (hasAnimatedRef.current) return;
      hasAnimatedRef.current = true;

      const startTime = performance.now();
      const target = Number(value) || 0;

      const step = (now) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // Ease-out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = target * eased;

        setDisplayValue(current);

        if (progress < 1) {
          rafRef.current = requestAnimationFrame(step);
        } else {
          setDisplayValue(target);
        }
      };

      setDisplayValue(0);
      rafRef.current = requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animate();
          }
        });
      },
      { threshold: 0.2 }
    );

    const currentEl = elRef.current;
    if (currentEl) observer.observe(currentEl);

    return () => {
      if (currentEl) observer.unobserve(currentEl);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [value, duration, triggerKey]);

  const formatted =
    decimals > 0
      ? Number(displayValue).toFixed(decimals)
      : Math.round(Number(displayValue)).toString();

  return (
    <span
      ref={elRef}
      className={className}
      style={{
        fontVariantNumeric: 'tabular-nums',
        display: 'inline-block',
        ...style
      }}
    >
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
