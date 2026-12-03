import React, { Suspense, lazy, useState, useEffect } from 'react';
import { portfolioData } from '../data/portfolioData';
import RollingNumber from './RollingNumber';
import MaskReveal from './MaskReveal';
import TiltCard from './TiltCard';
import MagneticButton from './MagneticButton';
import {
  ArrowDown,
  ArrowRight,
  FileText,
  Github,
  Linkedin,
  Award
} from 'lucide-react';

const HeroOrbScene = lazy(() => import('./three/HeroOrbScene'));

export default function Hero() {
  const { personal } = portfolioData;
  const [imageError, setImageError] = useState(false);
  const [enable3D, setEnable3D] = useState(false);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const isDesktop = window.matchMedia('(min-width: 960px) and (pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setEnable3D(isDesktop && !reducedMotion);
  }, []);

  const handleHeroMouseMove = (e) => {
    if (!enable3D) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setPointer({ x: nx, y: ny });
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      onMouseMove={handleHeroMouseMove}
      onMouseLeave={() => setPointer({ x: 0, y: 0 })}
      style={{
        minHeight: '100svh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        paddingTop: '104px',
        paddingBottom: '2.25rem',
        position: 'relative',
        zIndex: 2,
        overflow: 'hidden'
      }}
    >
      <div
        className="container"
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          paddingTop: '0.75rem',
          paddingBottom: '1.5rem',
          position: 'relative',
          zIndex: 2
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: '2.75rem',
            alignItems: 'center'
          }}
          className="hero-neo-grid"
        >
          <style>{`
            @media (min-width: 992px) {
              .hero-neo-grid {
                grid-template-columns: 1.18fr 0.86fr !important;
                gap: 3.75rem !important;
              }
            }
          `}</style>

          {/* Left Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.35rem' }}>
            <MaskReveal delay={0}>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.6rem',
                  padding: '0.4rem 0.95rem',
                  borderRadius: 'var(--radius-full)',
                  background: 'var(--bg-surface)',
                  border: '1px solid var(--border-subtle)',
                  fontSize: '0.8rem',
                  fontFamily: 'var(--font-mono)',
                  fontWeight: 600,
                  color: 'var(--text-secondary)'
                }}
              >
                <span className="status-pulse-coral" />
                <span>{personal.status.text}</span>
              </div>
            </MaskReveal>

            <MaskReveal delay={80}>
              <div>
                <p
                  style={{
                    fontSize: '0.8rem',
                    fontFamily: 'var(--font-mono)',
                    fontWeight: 600,
                    color: 'var(--accent)',
                    marginBottom: '0.55rem',
                    letterSpacing: '0.04em',
                    textTransform: 'uppercase'
                  }}
                >
                  Full-Stack Developer • AI App Developer • Freelancer • CISC President (7 Clubs) • Former Google Student Ambassador Lead
                </p>

                <h1
                  style={{
                    fontSize: 'clamp(2.5rem, 5.2vw, 4.15rem)',
                    fontWeight: 700,
                    letterSpacing: '-0.035em',
                    lineHeight: 1.04,
                    color: 'var(--text-primary)',
                    marginBottom: '0.75rem'
                  }}
                >
                  {personal.name}
                </h1>

                <p
                  className="gradient-text-ocean"
                  style={{
                    fontSize: 'clamp(1.18rem, 2.4vw, 1.55rem)',
                    fontWeight: 700,
                    fontFamily: 'var(--font-heading)',
                    lineHeight: 1.3
                  }}
                >
                  Engineering Solutions. Leading Innovation.
                </p>
              </div>
            </MaskReveal>

            <MaskReveal delay={160}>
              <p
                style={{
                  fontSize: '1.02rem',
                  color: 'var(--text-muted)',
                  lineHeight: 1.72,
                  maxWidth: '580px'
                }}
              >
                {personal.bio}
              </p>
            </MaskReveal>

            <MaskReveal delay={220}>
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '0.9rem',
                  marginTop: '0.25rem',
                  alignItems: 'center'
                }}
              >
                <MagneticButton>
                  <button
                    onClick={() => scrollToSection('projects')}
                    className="btn-border-chase"
                    data-cursor="EXPLORE"
                  >
                    <span>Explore Projects</span>
                    <ArrowRight size={17} />
                  </button>
                </MagneticButton>

                <MagneticButton>
                  <a
                    href={personal.resumePdf}
                    download="Syed_Aman_Mirzanullah_Resume.pdf"
                    className="btn-neo"
                    data-cursor="OPEN"
                  >
                    <FileText size={16} />
                    <span>Download Resume</span>
                  </a>
                </MagneticButton>
              </div>
            </MaskReveal>

            <MaskReveal delay={280}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.85rem',
                  paddingTop: '0.3rem',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.84rem'
                }}
              >
                <a
                  href={personal.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-neo btn-neo-sm"
                  aria-label="GitHub Profile"
                  data-cursor="OPEN"
                >
                  <Github size={15} />
                  <span>GitHub</span>
                </a>
                <a
                  href={personal.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-neo btn-neo-sm"
                  aria-label="LinkedIn Profile"
                  data-cursor="OPEN"
                >
                  <Linkedin size={15} />
                  <span>LinkedIn</span>
                </a>
              </div>
            </MaskReveal>
          </div>

          {/* Right Column: Black-Suit Portrait + Three.js Metallic Rings + Cobalt Spotlight */}
          <MaskReveal delay={140} direction="right">
            <div style={{ position: 'relative' }}>
              {/* Subtle Cobalt Spotlight */}
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  inset: '-24px',
                  borderRadius: '50%',
                  background: 'radial-gradient(circle, var(--accent-glow) 0%, transparent 68%)',
                  transform: `translate3d(${(pointer.x * 16).toFixed(1)}px, ${(pointer.y * 16).toFixed(1)}px, 0)`,
                  transition: 'transform 0.25s ease-out',
                  pointerEvents: 'none',
                  zIndex: 0
                }}
              />

              {/* React Three Fiber Metallic 3D Rings */}
              {enable3D && (
                <Suspense fallback={null}>
                  <HeroOrbScene pointer={pointer} />
                </Suspense>
              )}

              <TiltCard
                className="neo-card"
                maxTilt={5}
                style={{
                  padding: '1.5rem',
                  background: 'var(--bg-card)',
                  position: 'relative',
                  zIndex: 2
                }}
              >
                <div
                  className="neo-well"
                  style={{
                    width: '100%',
                    height: '280px',
                    overflow: 'hidden',
                    position: 'relative',
                    marginBottom: '1.25rem',
                    padding: '4px'
                  }}
                >
                  <div
                    style={{
                      width: '100%',
                      height: '100%',
                      borderRadius: 'var(--radius-xs)',
                      overflow: 'hidden',
                      position: 'relative'
                    }}
                  >
                    {!imageError ? (
                      <img
                        src={personal.profileImage}
                        alt={personal.name}
                        decoding="async"
                        className="neo-img-hover"
                        onError={() => setImageError(true)}
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          objectPosition: 'center 20%'
                        }}
                      />
                    ) : (
                      <div
                        style={{
                          width: '100%',
                          height: '100%',
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          justifyContent: 'center',
                          background: 'var(--bg-surface)',
                          color: 'var(--text-primary)'
                        }}
                      >
                        <span style={{ fontSize: '2.5rem', fontWeight: 700, fontFamily: 'var(--font-mono)' }}>
                          {personal.monogram}
                        </span>
                        <span style={{ fontWeight: 600 }}>{personal.name}</span>
                      </div>
                    )}

                    <div
                      style={{
                        position: 'absolute',
                        bottom: '10px',
                        left: '10px',
                        background: 'rgba(15, 17, 21, 0.85)',
                        backdropFilter: 'blur(8px)',
                        color: '#EDEFF2',
                        padding: '0.28rem 0.72rem',
                        borderRadius: 'var(--radius-full)',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.72rem',
                        fontWeight: 600,
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                        border: '1px solid rgba(255, 255, 255, 0.14)'
                      }}
                    >
                      <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--accent)' }} />
                      <span>RGMCET • B.Tech CSE</span>
                    </div>
                  </div>
                </div>

                {/* Verified Rolling Stats */}
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, 1fr)',
                    gap: '0.8rem'
                  }}
                >
                  {personal.stats.map((stat, idx) => (
                    <div
                      key={idx}
                      className="neo-well"
                      style={{
                        padding: '0.85rem 0.95rem',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.16rem'
                      }}
                    >
                      <span
                        style={{
                          fontSize: '1.3rem',
                          fontWeight: 700,
                          fontFamily: 'var(--font-heading)',
                          color: 'var(--text-primary)',
                          lineHeight: 1.15
                        }}
                      >
                        <RollingNumber
                          value={stat.numericValue}
                          decimals={stat.decimals}
                          suffix={stat.suffix}
                          duration={1100 + idx * 120}
                        />
                      </span>
                      <span
                        style={{
                          fontSize: '0.78rem',
                          fontWeight: 600,
                          color: 'var(--accent)'
                        }}
                      >
                        {stat.label}
                      </span>
                    </div>
                  ))}
                </div>

                <div
                  style={{
                    marginTop: '0.95rem',
                    padding: '0.65rem 0.9rem',
                    borderRadius: 'var(--radius-sm)',
                    background: 'var(--bg-elevated)',
                    border: '1px solid var(--border-subtle)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    fontSize: '0.78rem'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
                    <Award size={15} color="var(--accent)" />
                    <span>MongoDB × ICT Academy</span>
                  </div>
                  <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--accent)' }}>
                    4th Place
                  </span>
                </div>
              </TiltCard>
            </div>
          </MaskReveal>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div style={{ display: 'flex', justifyContent: 'center', position: 'relative', zIndex: 2 }}>
        <button
          onClick={() => scrollToSection('about')}
          className="btn-neo btn-neo-sm"
          data-cursor="SCROLL"
          style={{ borderRadius: 'var(--radius-full)', padding: '0.45rem 1rem' }}
          aria-label="Scroll to About section"
        >
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem' }}>Explore Portfolio</span>
          <ArrowDown size={14} />
        </button>
      </div>
    </section>
  );
}
