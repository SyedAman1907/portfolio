import React from 'react';
import { portfolioData } from '../data/portfolioData';
import MaskReveal from './MaskReveal';
import TiltCard from './TiltCard';
import { Calendar, CheckCircle2, MapPin } from 'lucide-react';

export default function Experience() {
  const { experience } = portfolioData;

  return (
    <section id="experience" className="section">
      <div className="container">
        {/* Section Header */}
        <MaskReveal>
          <div className="section-header">
            <div className="section-tag-neo">
              <span>// 04. Career &amp; Leadership</span>
            </div>
            <h2 className="section-title">Experience &amp; Impact</h2>
            <p className="section-subtitle">
              Engineering internships, Google Student Ambassador initiatives, and student developer community leadership.
            </p>
          </div>
        </MaskReveal>

        {/* Connected Neomorphic Vertical Timeline (Law of Connectedness) */}
        <div
          style={{
            position: 'relative',
            maxWidth: '860px',
            margin: '0 auto',
            paddingLeft: '34px'
          }}
          className="timeline-neo-container"
        >
          <style>{`
            @media (max-width: 640px) {
              .timeline-neo-container {
                padding-left: 24px !important;
              }
              .timeline-neo-node {
                left: -24px !important;
              }
            }
          `}</style>

          {/* Recessed Neomorphic Timeline Track */}
          <div
            className="neo-well"
            style={{
              position: 'absolute',
              top: '14px',
              bottom: '14px',
              left: '8px',
              width: '6px',
              borderRadius: 'var(--radius-full)'
            }}
          />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
            {experience.map((item, index) => {
              const isCurrent = item.isCurrent;

              return (
                <MaskReveal key={index} delay={index * 70}>
                  <div style={{ position: 'relative' }}>
                    {/* Timeline Node */}
                    <div
                      className="timeline-neo-node"
                      style={{
                        position: 'absolute',
                        top: '22px',
                        left: '-34px',
                        width: '18px',
                        height: '18px',
                        borderRadius: '50%',
                        background: isCurrent ? 'var(--coral)' : 'var(--bg-surface)',
                        border: isCurrent ? '3px solid var(--bg-primary)' : '3px solid var(--ocean-mid)',
                        boxShadow: isCurrent ? '0 0 12px var(--coral-glow)' : 'var(--neo-shadow-sm)',
                        zIndex: 3
                      }}
                    />

                    {/* 3D Neomorphism Card */}
                    <TiltCard
                      className="neo-card"
                      maxTilt={2.5}
                      style={{
                        padding: '1.75rem 1.9rem'
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          justifyContent: 'space-between',
                          flexWrap: 'wrap',
                          gap: '0.85rem',
                          marginBottom: '0.95rem'
                        }}
                      >
                        <div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', marginBottom: '0.35rem', flexWrap: 'wrap' }}>
                            <span
                              className={`badge-neo ${isCurrent ? 'badge-neo-coral' : ''}`}
                              style={{ fontSize: '0.74rem' }}
                            >
                              {item.badge}
                            </span>
                            <span
                              style={{
                                fontSize: '0.76rem',
                                fontFamily: 'var(--font-mono)',
                                color: 'var(--text-dim)',
                                fontWeight: 600
                              }}
                            >
                              • {item.type}
                            </span>
                          </div>

                          <h3
                            style={{
                              fontSize: '1.3rem',
                              fontWeight: 800,
                              color: 'var(--text-primary)',
                              lineHeight: 1.25
                            }}
                          >
                            {item.role}
                          </h3>

                          <div
                            style={{
                              fontSize: '0.96rem',
                              fontWeight: 700,
                              color: 'var(--ocean-mid)',
                              marginTop: '0.2rem'
                            }}
                          >
                            {item.company}
                          </div>
                        </div>

                        <div
                          style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '0.25rem',
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.78rem',
                            color: 'var(--text-dim)',
                            fontWeight: 600
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                            <Calendar size={13} color="var(--coral)" />
                            <span>{item.period}</span>
                          </div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                            <MapPin size={13} />
                            <span>{item.location}</span>
                          </div>
                        </div>
                      </div>

                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1.15rem' }}>
                        {item.bullets.map((bullet, bIdx) => (
                          <div
                            key={bIdx}
                            style={{
                              display: 'flex',
                              alignItems: 'flex-start',
                              gap: '0.55rem',
                              fontSize: '0.92rem',
                              color: 'var(--text-muted)',
                              lineHeight: 1.6
                            }}
                          >
                            <CheckCircle2
                              size={15}
                              color="var(--coral)"
                              style={{ flexShrink: 0, marginTop: '0.22rem' }}
                            />
                            <span>{bullet}</span>
                          </div>
                        ))}
                      </div>

                      {item.skills && (
                        <div
                          style={{
                            display: 'flex',
                            flexWrap: 'wrap',
                            gap: '0.4rem',
                            paddingTop: '0.85rem',
                            borderTop: '1px solid var(--border-subtle)'
                          }}
                        >
                          {item.skills.map((skill, sIdx) => (
                            <span
                              key={sIdx}
                              className="badge-neo"
                              style={{ fontSize: '0.74rem', padding: '0.18rem 0.6rem' }}
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      )}
                    </TiltCard>
                  </div>
                </MaskReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
