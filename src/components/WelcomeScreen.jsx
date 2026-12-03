import React, { useEffect, useState } from 'react';
import { ArrowRight, Terminal } from 'lucide-react';

const CODE_LINES = [
  'const identity = "Syed Aman Mirzanullah";',
  'const roles = ["Full-Stack", "AI Apps", "CISC President"];',
  'initPortfolio({ theme: "obsidian-cobalt", mode: "3d" });'
];

export default function WelcomeScreen({ onComplete }) {
  const [progress, setProgress] = useState(18);
  const [isExiting, setIsExiting] = useState(false);

  const triggerExit = () => {
    if (isExiting) return;
    setIsExiting(true);
    setTimeout(() => {
      onComplete();
    }, 520);
  };

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setProgress(100);
      const t = setTimeout(triggerExit, 450);
      return () => clearTimeout(t);
    }

    const p1 = setTimeout(() => setProgress(54), 220);
    const p2 = setTimeout(() => setProgress(86), 520);
    const p3 = setTimeout(() => setProgress(100), 820);
    const tExit = setTimeout(triggerExit, 2200);

    return () => {
      clearTimeout(p1);
      clearTimeout(p2);
      clearTimeout(p3);
      clearTimeout(tExit);
    };
  }, []);

  return (
    <div
      role="dialog"
      aria-label="Portfolio Loader"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem 1.5rem',
        background: 'var(--bg-primary)',
        overflow: 'hidden',
        clipPath: isExiting ? 'inset(0 0 100% 0)' : 'inset(0 0 0 0)',
        opacity: isExiting ? 0 : 1,
        transition:
          'clip-path 0.52s cubic-bezier(0.77, 0, 0.175, 1), opacity 0.42s ease',
        pointerEvents: isExiting ? 'none' : 'auto'
      }}
    >
      <div
        aria-hidden="true"
        className="bg-arch-grid"
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.25,
          maskImage: 'radial-gradient(circle at 50% 50%, black 25%, transparent 78%)',
          WebkitMaskImage: 'radial-gradient(circle at 50% 50%, black 25%, transparent 78%)'
        }}
      />

      <button
        onClick={triggerExit}
        className="btn-neo btn-neo-sm"
        style={{
          position: 'absolute',
          top: '1.5rem',
          right: '1.5rem',
          zIndex: 5,
          borderRadius: 'var(--radius-full)',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.76rem'
        }}
        aria-label="Skip introduction"
      >
        <span>Skip</span>
        <ArrowRight size={13} />
      </button>

      <div
        style={{
          position: 'relative',
          zIndex: 2,
          width: '100%',
          maxWidth: '540px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '1.5rem'
        }}
      >
        {/* Metallic 3D Monogram */}
        <div
          className="neo-card"
          style={{
            width: '76px',
            height: '76px',
            borderRadius: '20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'linear-gradient(135deg, #1D2330 0%, #5B8CFF 100%)',
            color: '#FFFFFF',
            fontFamily: 'var(--font-mono)',
            fontSize: '1.55rem',
            fontWeight: 800,
            letterSpacing: '-0.02em',
            boxShadow: '0 14px 34px rgba(91, 140, 255, 0.28)'
          }}
        >
          SA
        </div>

        {/* Animated Code Lines */}
        <div
          className="neo-well"
          style={{
            width: '100%',
            padding: '1.15rem 1.25rem',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.78rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.45rem'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', color: 'var(--accent)', marginBottom: '0.2rem' }}>
            <Terminal size={13} />
            <span>syed-aman@portfolio:~</span>
          </div>
          {CODE_LINES.map((line, i) => (
            <div
              key={i}
              style={{
                color: i === 2 ? 'var(--accent-hover)' : 'var(--text-secondary)',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis'
              }}
            >
              <span style={{ color: 'var(--text-dim)', marginRight: '0.5rem' }}>0{i + 1}</span>
              {line}
            </div>
          ))}
        </div>

        {/* Progress Bar */}
        <div style={{ width: '100%' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.74rem',
              color: 'var(--text-dim)',
              marginBottom: '0.4rem'
            }}
          >
            <span>Initializing 3D Experience</span>
            <span style={{ color: 'var(--accent)' }}>{progress}%</span>
          </div>
          <div
            style={{
              width: '100%',
              height: '4px',
              borderRadius: '9999px',
              background: 'var(--bg-elevated)',
              overflow: 'hidden'
            }}
          >
            <div
              style={{
                height: '100%',
                width: `${progress}%`,
                background: 'linear-gradient(90deg, var(--accent), var(--accent-secondary))',
                transition: 'width 0.3s ease-out'
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
