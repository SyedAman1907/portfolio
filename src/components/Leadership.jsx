import React, { Suspense, lazy, useEffect, useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import MaskReveal from './MaskReveal';
import TiltCard from './TiltCard';
import { Users, CheckCircle2, Building2, Layers, Award } from 'lucide-react';

const CiscNetworkScene = lazy(() => import('./three/CiscNetworkScene'));

export default function Leadership() {
  const { leadership } = portfolioData;
  const [selectedClub, setSelectedClub] = useState(leadership.clubs[0]);
  const [enable3D, setEnable3D] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const isDesktop = window.matchMedia('(min-width: 960px) and (pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setEnable3D(isDesktop && !reducedMotion);
  }, []);

  return (
    <section id="leadership" className="section">
      <div className="container">
        <MaskReveal>
          <div className="section-header">
            <div className="section-tag-neo">
              <span>// 06. Leadership &amp; Community</span>
            </div>
            <h2 className="section-title">Leadership &amp; Community</h2>
            <p className="section-subtitle">
              {leadership.description}
            </p>
          </div>
        </MaskReveal>

        {/* CISC President Overview & Responsibilities */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: '1.75rem',
            marginBottom: '2.25rem'
          }}
          className="leadership-top-grid"
        >
          <style>{`
            @media (min-width: 920px) {
              .leadership-top-grid {
                grid-template-columns: 0.95fr 1.05fr !important;
                gap: 2rem !important;
              }
            }
          `}</style>

          <MaskReveal delay={60}>
            <TiltCard className="neo-card" maxTilt={3} style={{ padding: '1.75rem', height: '100%' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.85rem' }}>
                <span className="badge-neo badge-neo-coral">{leadership.role}</span>
                <span className="badge-neo">{leadership.scope}</span>
              </div>

              <h3 style={{ fontSize: '1.35rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.45rem' }}>
                {leadership.institution}
              </h3>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.8rem',
                  color: 'var(--accent)',
                  marginBottom: '1rem'
                }}
              >
                <Building2 size={14} />
                <span>Department of {leadership.department}</span>
              </div>

              <p style={{ fontSize: '0.94rem', lineHeight: 1.68 }}>
                {leadership.description}
              </p>
            </TiltCard>
          </MaskReveal>

          <MaskReveal delay={120}>
            <div className="neo-card" style={{ padding: '1.75rem', height: '100%' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  color: 'var(--accent)',
                  textTransform: 'uppercase',
                  marginBottom: '1rem'
                }}
              >
                <Users size={15} />
                <span>Core Responsibilities</span>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                  gap: '0.7rem'
                }}
              >
                {leadership.responsibilities.map((resp, idx) => (
                  <div
                    key={idx}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '0.5rem',
                      fontSize: '0.88rem',
                      color: 'var(--text-secondary)'
                    }}
                  >
                    <CheckCircle2 size={15} color="var(--accent)" style={{ flexShrink: 0, marginTop: '3px' }} />
                    <span>{resp}</span>
                  </div>
                ))}
              </div>
            </div>
          </MaskReveal>
        </div>

        {/* Interactive 3D 7-Club Network + Accessible Club Grid */}
        <MaskReveal delay={160}>
          <div className="neo-card" style={{ padding: '1.75rem' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '0.75rem',
                marginBottom: '1.25rem'
              }}
            >
              <div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                  CISC Seven-Club Network
                </h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                  Select any club node to inspect its focus and activities.
                </p>
              </div>
              <span className="badge-neo">
                <Layers size={13} />
                <span>7 Student Clubs</span>
              </span>
            </div>

            <div
              className="cisc-network-grid"
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr',
                gap: '1.5rem',
                alignItems: 'center'
              }}
            >
              <style>{`
                @media (min-width: 960px) {
                  .cisc-network-grid {
                    grid-template-columns: 1.1fr 0.9fr !important;
                  }
                }
              `}</style>

              {/* 3D Orbital Visualization (Desktop) or Static Fallback */}
              <div className="neo-well" style={{ padding: '0.75rem', overflow: 'hidden' }}>
                {enable3D ? (
                  <Suspense
                    fallback={
                      <div style={{ height: '340px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-dim)', fontFamily: 'var(--font-mono)', fontSize: '0.82rem' }}>
                        Loading 3D CISC Network...
                      </div>
                    }
                  >
                    <CiscNetworkScene
                      clubs={leadership.clubs}
                      selectedId={selectedClub.id}
                      onSelectClub={setSelectedClub}
                    />
                  </Suspense>
                ) : (
                  <div style={{ padding: '1rem', textAlign: 'center', fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--text-dim)' }}>
                    CISC PRESIDENT • 7-Club Interactive Directory
                  </div>
                )}
              </div>

              {/* Accessible Club Selector & Detail Panel */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {leadership.clubs.map((club) => {
                    const isSelected = selectedClub.id === club.id;
                    return (
                      <button
                        key={club.id}
                        onClick={() => setSelectedClub(club)}
                        className={`btn-neo btn-neo-sm ${isSelected ? 'btn-neo-coral' : ''}`}
                      >
                        <span>{club.name}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="neo-well" style={{ padding: '1.25rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <h4 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                      {selectedClub.name}
                    </h4>
                    <span className="badge-neo badge-neo-coral" style={{ fontSize: '0.72rem' }}>
                      {selectedClub.focus}
                    </span>
                  </div>
                  <p style={{ fontSize: '0.92rem', lineHeight: 1.65 }}>
                    {selectedClub.activities}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </MaskReveal>

        {/* Former Google Student Ambassador Lead & GDG Community Showcase */}
        <MaskReveal delay={200}>
          <div
            className="neo-card"
            style={{
              padding: '1.75rem',
              marginTop: '1.75rem',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
              gap: '1.5rem',
              alignItems: 'start'
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', marginBottom: '0.75rem', flexWrap: 'wrap' }}>
                <span style={{ display: 'inline-flex', gap: '4px', alignItems: 'center' }} aria-hidden="true">
                  <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#4285F4' }} />
                  <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#EA4335' }} />
                  <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#FBBC05' }} />
                  <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#34A853' }} />
                </span>
                <span className="badge-neo badge-neo-coral" style={{ fontSize: '0.72rem' }}>
                  Completed Role
                </span>
              </div>

              <h3 style={{ fontSize: '1.28rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.35rem' }}>
                Former Google Student Ambassador Lead
              </h3>
              <p style={{ fontSize: '0.92rem', lineHeight: 1.66 }}>
                Completed student ambassadorship leading campus technical workshops, coding challenges, and developer community outreach—connecting peers with Google developer tools and collaborative learning.
              </p>
            </div>

            <div className="neo-well" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontFamily: 'var(--font-mono)', fontSize: '0.76rem', fontWeight: 700, color: 'var(--accent)', textTransform: 'uppercase' }}>
                <Award size={14} />
                <span>Community Highlights</span>
              </div>
              {[
                'Student developer community engagement & outreach',
                'Interactive technical workshops & coding sessions',
                'Peer mentorship & hackathon participation',
                'GDG on Campus — Campus Mantri community support'
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.45rem', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                  <CheckCircle2 size={14} color="var(--accent)" style={{ flexShrink: 0, marginTop: '3px' }} />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </MaskReveal>
      </div>
    </section>
  );
}
