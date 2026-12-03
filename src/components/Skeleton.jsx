import React from 'react';

/**
 * Reusable Skeleton Component with subtle 3D Neomorphism shimmer animation.
 */
export default function Skeleton({
  width = '100%',
  height = '1rem',
  borderRadius = 'var(--radius-sm)',
  className = '',
  style = {}
}) {
  return (
    <div
      className={`skeleton-shimmer ${className}`}
      style={{
        width,
        height,
        borderRadius,
        ...style
      }}
      aria-hidden="true"
    />
  );
}

export function SkeletonCard({ height = '230px', style = {} }) {
  return (
    <div
      className="neo-card"
      style={{
        padding: '1.5rem',
        height,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        ...style
      }}
      aria-hidden="true"
    >
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
          <Skeleton width="92px" height="24px" borderRadius="9999px" />
          <Skeleton width="48px" height="24px" borderRadius="8px" />
        </div>
        <Skeleton width="72%" height="24px" style={{ marginBottom: '0.65rem' }} />
        <Skeleton width="100%" height="14px" style={{ marginBottom: '0.45rem' }} />
        <Skeleton width="85%" height="14px" style={{ marginBottom: '1rem' }} />
        <div style={{ display: 'flex', gap: '0.45rem' }}>
          <Skeleton width="60px" height="22px" borderRadius="9999px" />
          <Skeleton width="72px" height="22px" borderRadius="9999px" />
          <Skeleton width="54px" height="22px" borderRadius="9999px" />
        </div>
      </div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingTop: '1rem',
          borderTop: '1px solid var(--border-subtle)'
        }}
      >
        <Skeleton width="105px" height="16px" borderRadius="6px" />
        <Skeleton width="90px" height="32px" borderRadius="10px" />
      </div>
    </div>
  );
}
