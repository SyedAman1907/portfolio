import React from 'react';
import { portfolioData } from '../data/portfolioData';
import MaskReveal from './MaskReveal';
import TiltCard from './TiltCard';
import { ShieldCheck } from 'lucide-react';

export default function Certifications() {
  const { certifications } = portfolioData;

  return (
    <section id="certifications" className="section">
      <div className="container">
        {/* Section Header */}
        <MaskReveal>
          <div className="section-header">
            <div className="section-tag-neo">
              <span>// 06. Verified Credentials</span>
            </div>
            <h2 className="section-title">Licenses &amp; Certifications</h2>
            <p className="section-subtitle">
              Formal technical certifications, immersion day standings, and student developer credentials.
            </p>
          </div>
        </MaskReveal>

        {/* Certifications Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 275px), 1fr))',
            gap: '1.35rem'
          }}
        >
          {certifications.map((cert, index) => (
            <MaskReveal key={index} delay={index * 70}>
              <TiltCard
                className="neo-card"
                maxTilt={3.5}
                style={{
                  padding: '1.65rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  height: '100%'
                }}
              >
                <div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: '0.95rem',
                      gap: '0.5rem'
                    }}
                  >
                    <span className="badge-neo badge-neo-coral" style={{ fontSize: '0.74rem' }}>
                      <ShieldCheck size={13} />
                      <span>{cert.badge}</span>
                    </span>

                    <span
                      style={{
                        fontSize: '0.74rem',
                        fontFamily: 'var(--font-mono)',
                        color: 'var(--text-dim)',
                        fontWeight: 600
                      }}
                    >
                      {cert.period}
                    </span>
                  </div>

                  <h3
                    style={{
                      fontSize: '1.15rem',
                      fontWeight: 800,
                      color: 'var(--text-primary)',
                      lineHeight: 1.28,
                      marginBottom: '0.3rem'
                    }}
                  >
                    {cert.title}
                  </h3>

                  <div
                    style={{
                      fontSize: '0.88rem',
                      fontWeight: 700,
                      color: 'var(--ocean-mid)',
                      marginBottom: '0.75rem'
                    }}
                  >
                    {cert.issuer}
                  </div>

                  <p
                    style={{
                      fontSize: '0.86rem',
                      color: 'var(--text-muted)',
                      lineHeight: 1.6,
                      marginBottom: '1.1rem'
                    }}
                  >
                    {cert.description}
                  </p>
                </div>

                {cert.skills && (
                  <div
                    style={{
                      paddingTop: '0.85rem',
                      borderTop: '1px solid var(--border-subtle)',
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: '0.35rem'
                    }}
                  >
                    {cert.skills.map((skill, sIdx) => (
                      <span
                        key={sIdx}
                        className="badge-neo"
                        style={{ fontSize: '0.72rem', padding: '0.16rem 0.55rem' }}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                )}
              </TiltCard>
            </MaskReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
