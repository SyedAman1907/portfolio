import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

const SECTION_META = [
  { id: 'home', label: 'Home', num: '01' },
  { id: 'about', label: 'About', num: '02' },
  { id: 'skills', label: 'Skills', num: '03' },
  { id: 'projects', label: 'Projects', num: '04' },
  { id: 'freelance', label: 'Freelance', num: '05' },
  { id: 'education', label: 'Education', num: '06' },
  { id: 'experience', label: 'Experience', num: '07' },
  { id: 'contact', label: 'Contact', num: '08' }
];

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [currentSection, setCurrentSection] = useState(SECTION_META[0]);

  useEffect(() => {
    const updateScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      setProgress(pct);
      setShowBackToTop(scrollTop > 420);

      const probeY = scrollTop + 180;
      for (let i = SECTION_META.length - 1; i >= 0; i--) {
        const el = document.getElementById(SECTION_META[i].id);
        if (el && el.offsetTop <= probeY) {
          setCurrentSection(SECTION_META[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', updateScroll, { passive: true });
    updateScroll();
    return () => window.removeEventListener('scroll', updateScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Top Scroll Progress Bar */}
      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: '3px',
          zIndex: 120,
          background: 'transparent',
          pointerEvents: 'none'
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${progress}%`,
            background: 'linear-gradient(90deg, var(--ocean-mid), var(--coral))',
            boxShadow: '0 0 10px var(--coral-glow)',
            transition: 'width 0.08s linear'
          }}
        />
      </div>

      {/* Compact Floating Section Indicator + Back-to-Top Control */}
      <div
        style={{
          position: 'fixed',
          bottom: '1.35rem',
          right: '1.35rem',
          zIndex: 90,
          display: 'flex',
          alignItems: 'center',
          gap: '0.55rem',
          opacity: showBackToTop ? 1 : 0,
          transform: showBackToTop ? 'translateY(0)' : 'translateY(14px)',
          pointerEvents: showBackToTop ? 'auto' : 'none',
          transition: 'opacity 0.25s ease, transform 0.25s cubic-bezier(0.16, 1, 0.3, 1)'
        }}
      >
        <div
          className="glass-panel"
          style={{
            padding: '0.45rem 0.78rem',
            borderRadius: 'var(--radius-full)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.45rem',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.72rem',
            fontWeight: 700,
            color: 'var(--text-secondary)'
          }}
        >
          <span style={{ color: 'var(--coral)' }}>{currentSection.num}</span>
          <span style={{ opacity: 0.4 }}>/</span>
          <span>{currentSection.label}</span>
        </div>

        <button
          onClick={scrollToTop}
          className="btn-neo btn-neo-coral"
          aria-label="Back to top"
          data-cursor="TOP"
          style={{
            width: '40px',
            height: '40px',
            padding: 0,
            borderRadius: '50%'
          }}
        >
          <ArrowUp size={17} />
        </button>
      </div>
    </>
  );
}
