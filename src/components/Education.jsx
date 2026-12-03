import React from 'react';
import { portfolioData } from '../data/portfolioData';
import MaskReveal from './MaskReveal';
import TiltCard from './TiltCard';
import { Calendar, MapPin, Trophy } from 'lucide-react';

export default function Education() {
  const { education, achievements } = portfolioData;

  return (
    <section id="education" className="section">
      <div className="container">
        {/* Education Section */}
        <div>
          <MaskReveal>
            <div className="section-header">
              <div className="section-tag-neo">
                <span>// 05. Academic Credentials</span>
              </div>
              <h2 className="section-title">Education History</h2>
              <p className="section-subtitle">
                Formal academic foundation in Computer Science and Engineering at Rajeev Gandhi Memorial College of Engineering and Technology.
              </p>
            </div>
          </MaskReveal>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
              gap: '1.5rem',
              marginBottom: '4.5rem'
            }}
          >
            {education.map((item, index) => {
              const isCurrent = item.isCurrent;
              return (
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
                          marginBottom: '0.85rem',
                          gap: '0.5rem'
                        }}
                      >
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.35rem',
                            fontSize: '0.78rem',
                            fontFamily: 'var(--font-mono)',
                            fontWeight: 600,
                            color: 'var(--text-dim)'
                          }}
                        >
                          <Calendar size={13} color="var(--coral)" />
                          <span>{item.period}</span>
                        </div>

                        <span className={`badge-neo ${isCurrent ? 'badge-neo-coral' : ''}`} style={{ fontSize: '0.76rem' }}>
                          {item.grade}
                        </span>
                      </div>

                      <h3
                        style={{
                          fontSize: '1.18rem',
                          fontWeight: 800,
                          color: 'var(--text-primary)',
                          marginBottom: '0.3rem',
                          lineHeight: 1.28
                        }}
                      >
                        {item.degree}
                      </h3>

                      <div
                        style={{
                          fontSize: '0.9rem',
                          fontWeight: 700,
                          color: 'var(--ocean-mid)',
                          marginBottom: '0.5rem'
                        }}
                      >
                        {item.institution}
                      </div>

                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.35rem',
                          fontSize: '0.78rem',
                          color: 'var(--text-dim)',
                          marginBottom: '0.9rem',
                          fontFamily: 'var(--font-mono)'
                        }}
                      >
                        <MapPin size={12} />
                        <span>{item.location}</span>
                      </div>

                      <p
                        style={{
                          fontSize: '0.88rem',
                          color: 'var(--text-muted)',
                          lineHeight: 1.62,
                          marginBottom: '1.15rem'
                        }}
                      >
                        {item.details}
                      </p>
                    </div>

                    {item.coursework && (
                      <div
                        style={{
                          paddingTop: '0.85rem',
                          borderTop: '1px solid var(--border-subtle)',
                          display: 'flex',
                          flexWrap: 'wrap',
                          gap: '0.35rem'
                        }}
                      >
                        {item.coursework.map((c, cIdx) => (
                          <span
                            key={cIdx}
                            className="badge-neo"
                            style={{ fontSize: '0.72rem', padding: '0.16rem 0.55rem' }}
                          >
                            {c}
                          </span>
                        ))}
                      </div>
                    )}
                  </TiltCard>
                </MaskReveal>
              );
            })}
          </div>
        </div>

        {/* Achievements Section */}
        <div id="achievements">
          <MaskReveal>
            <div className="section-header">
              <div className="section-tag-neo">
                <span>// Recognition &amp; Honors</span>
              </div>
              <h3 className="section-title">Key Achievements</h3>
              <p className="section-subtitle">
                Verified competitive standings, leaderboard performance, and developer community recognition.
              </p>
            </div>
          </MaskReveal>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
              gap: '1.5rem'
            }}
          >
            {achievements.map((item, index) => (
              <MaskReveal key={index} delay={index * 80}>
                <TiltCard
                  className="neo-card"
                  maxTilt={3.5}
                  style={{
                    padding: '1.75rem',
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
                      <span className="badge-neo badge-neo-coral" style={{ fontSize: '0.76rem' }}>
                        <Trophy size={13} />
                        <span>{item.badge}</span>
                      </span>

                      <span
                        style={{
                          fontSize: '0.76rem',
                          fontFamily: 'var(--font-mono)',
                          color: 'var(--text-dim)',
                          fontWeight: 600
                        }}
                      >
                        {item.date}
                      </span>
                    </div>

                    <h4
                      style={{
                        fontSize: '1.2rem',
                        fontWeight: 800,
                        color: 'var(--text-primary)',
                        lineHeight: 1.28,
                        marginBottom: '0.35rem'
                      }}
                    >
                      {item.title}
                    </h4>

                    <div
                      style={{
                        fontSize: '0.9rem',
                        fontWeight: 700,
                        color: 'var(--ocean-mid)',
                        marginBottom: '0.75rem'
                      }}
                    >
                      {item.organization}
                    </div>

                    <p
                      style={{
                        fontSize: '0.88rem',
                        color: 'var(--text-muted)',
                        lineHeight: 1.65
                      }}
                    >
                      {item.description}
                    </p>
                  </div>
                </TiltCard>
              </MaskReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
