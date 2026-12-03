import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import MaskReveal from './MaskReveal';
import TiltCard from './TiltCard';
import {
  GraduationCap,
  Code2,
  CheckCircle2,
  MapPin,
  X
} from 'lucide-react';

export default function About() {
  const { personal, about, education } = portfolioData;
  const [imageError, setImageError] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const currentEducation = education[0];

  return (
    <section id="about" className="section">
      <div className="container">
        {/* Section Header */}
        <MaskReveal>
          <div className="section-header">
            <div className="section-tag-neo">
              <span>// 01. Profile &amp; Journey</span>
            </div>
            <h2 className="section-title">About Me</h2>
            <p className="section-subtitle">
              Computer Science undergraduate, web developer, and student leader focused on building intuitive digital products and solving practical engineering problems.
            </p>
          </div>
        </MaskReveal>

        {/* Asymmetrical 3D Neomorphism Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: '2.25rem',
            alignItems: 'start'
          }}
          className="about-neo-grid"
        >
          <style>{`
            @media (min-width: 992px) {
              .about-neo-grid {
                grid-template-columns: 0.9fr 1.1fr !important;
                gap: 3rem !important;
              }
            }
          `}</style>

          {/* Left Column: Portrait & Academic Snapshot */}
          <MaskReveal delay={80} direction="left">
            <TiltCard
              className="neo-card"
              maxTilt={4}
              style={{
                padding: '1.65rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '1.35rem'
              }}
            >
              {/* Recessed Photo Frame */}
              <div
                className="neo-well"
                onClick={() => !imageError && setLightboxOpen(true)}
                data-cursor="VIEW"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if ((e.key === 'Enter' || e.key === ' ') && !imageError) {
                    e.preventDefault();
                    setLightboxOpen(true);
                  }
                }}
                aria-label="Open full-size portrait preview"
                style={{
                  width: '100%',
                  height: '280px',
                  padding: '6px',
                  overflow: 'hidden',
                  cursor: imageError ? 'default' : 'pointer'
                }}
              >
                <div
                  style={{
                    width: '100%',
                    height: '100%',
                    borderRadius: 'var(--radius-xs)',
                    overflow: 'hidden'
                  }}
                >
                  {!imageError ? (
                    <img
                      src={personal.aboutImage}
                      alt={`${personal.name} — Professional Portrait`}
                      loading="lazy"
                      decoding="async"
                      className="neo-img-hover"
                      onError={() => setImageError(true)}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        objectPosition: 'center 18%'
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
                        gap: '0.5rem',
                        color: 'var(--text-primary)'
                      }}
                    >
                      <Code2 size={42} />
                      <span style={{ fontWeight: 700 }}>{personal.name}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Academic Well */}
              <div
                className="neo-well"
                style={{
                  padding: '1.15rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.45rem'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-primary)' }}>
                  <GraduationCap size={18} color="var(--coral)" />
                  <span style={{ fontWeight: 800, fontSize: '0.96rem' }}>
                    {currentEducation.degree}
                  </span>
                </div>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  {currentEducation.institution} ({currentEducation.period})
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap', marginTop: '0.2rem' }}>
                  <span className="badge-neo badge-neo-coral" style={{ fontSize: '0.75rem', padding: '0.18rem 0.6rem' }}>
                    {currentEducation.grade}
                  </span>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-dim)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    <MapPin size={12} />
                    {currentEducation.location}
                  </span>
                </div>
              </div>

              {/* Highlights Checklist */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                {about.highlights.map((highlight, idx) => (
                  <div
                    key={idx}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.6rem',
                      fontSize: '0.88rem',
                      fontWeight: 600,
                      color: 'var(--text-secondary)'
                    }}
                  >
                    <CheckCircle2 size={16} color="var(--coral)" style={{ flexShrink: 0 }} />
                    <span>{highlight}</span>
                  </div>
                ))}
              </div>
            </TiltCard>
          </MaskReveal>

          {/* Right Column: Narrative & Core Engineering Values */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <MaskReveal delay={140}>
              <div className="neo-card" style={{ padding: '2rem' }}>
                <h3
                  style={{
                    fontSize: '1.45rem',
                    fontWeight: 800,
                    lineHeight: 1.3,
                    color: 'var(--text-primary)',
                    marginBottom: '1.15rem'
                  }}
                >
                  {about.title}
                </h3>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.95rem' }}>
                  {about.paragraphs.map((para, index) => (
                    <p
                      key={index}
                      style={{
                        fontSize: '0.98rem',
                        color: 'var(--text-muted)',
                        lineHeight: 1.72
                      }}
                    >
                      {para}
                    </p>
                  ))}
                </div>
              </div>
            </MaskReveal>

            {/* Core Focus Pillars */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(225px, 1fr))',
                gap: '1.15rem'
              }}
            >
              {about.coreValues.map((val, idx) => (
                <MaskReveal key={idx} delay={180 + idx * 60}>
                  <TiltCard
                    className="neo-card"
                    maxTilt={4}
                    style={{
                      padding: '1.35rem',
                      height: '100%'
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        fontWeight: 800,
                        fontSize: '0.96rem',
                        color: 'var(--text-primary)',
                        marginBottom: '0.45rem'
                      }}
                    >
                      <span
                        style={{
                          width: '8px',
                          height: '8px',
                          borderRadius: '50%',
                          background: 'var(--coral)',
                          flexShrink: 0
                        }}
                      />
                      <span>{val.title}</span>
                    </div>
                    <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', lineHeight: 1.58 }}>
                      {val.desc}
                    </p>
                  </TiltCard>
                </MaskReveal>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Full-Screen Portrait Lightbox */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Full-size portrait preview"
          onClick={() => setLightboxOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9600,
            background: 'rgba(8, 10, 15, 0.85)',
            backdropFilter: 'blur(10px)',
            WebkitBackdropFilter: 'blur(10px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.5rem'
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              position: 'relative',
              maxWidth: '520px',
              width: '100%',
              borderRadius: 'var(--radius-lg)',
              overflow: 'hidden',
              border: '1px solid var(--border-subtle)',
              background: 'var(--bg-card)',
              boxShadow: '0 24px 60px rgba(0, 0, 0, 0.55)'
            }}
          >
            <button
              onClick={() => setLightboxOpen(false)}
              className="btn-neo btn-neo-sm"
              aria-label="Close portrait preview"
              style={{
                position: 'absolute',
                top: '0.85rem',
                right: '0.85rem',
                borderRadius: '50%',
                width: '36px',
                height: '36px',
                padding: 0,
                zIndex: 2
              }}
            >
              <X size={16} />
            </button>
            <img
              src={personal.aboutImage}
              alt={`${personal.name} — Full Portrait`}
              style={{
                width: '100%',
                height: 'auto',
                display: 'block',
                maxHeight: '80vh',
                objectFit: 'contain'
              }}
            />
          </div>
        </div>
      )}
    </section>
  );
}
