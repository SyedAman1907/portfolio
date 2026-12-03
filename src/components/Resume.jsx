import React from 'react';
import { portfolioData } from '../data/portfolioData';
import MaskReveal from './MaskReveal';
import TiltCard from './TiltCard';
import {
  FileText,
  Download,
  Eye,
  CheckCircle2,
  ShieldCheck
} from 'lucide-react';

export default function Resume() {
  const { personal } = portfolioData;

  return (
    <section id="resume" className="section">
      <div className="container">
        <MaskReveal>
          <div className="section-header">
            <div className="section-tag-neo">
              <span>// 07. Curriculum Vitae</span>
            </div>
            <h2 className="section-title">Official Resume</h2>
            <p className="section-subtitle">
              Download or view my curriculum vitae detailing Computer Science coursework, project engineering, and student ambassadorship.
            </p>
          </div>
        </MaskReveal>

        <MaskReveal delay={80}>
          <TiltCard
            className="neo-card"
            maxTilt={2.5}
            style={{
              maxWidth: '880px',
              margin: '0 auto',
              padding: '2.25rem'
            }}
          >
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr',
                gap: '2.25rem',
                alignItems: 'center'
              }}
              className="resume-neo-grid"
            >
              <style>{`
                @media (min-width: 768px) {
                  .resume-neo-grid {
                    grid-template-columns: 0.9fr 1.1fr !important;
                  }
                }
              `}</style>

              {/* Left Preview Well */}
              <div
                className="neo-well"
                style={{
                  padding: '1.85rem',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  textAlign: 'center'
                }}
              >
                <div
                  className="neo-card"
                  style={{
                    width: '64px',
                    height: '64px',
                    borderRadius: 'var(--radius-md)',
                    background: 'var(--ocean-main)',
                    color: '#EAF6FA',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '1.15rem'
                  }}
                >
                  <FileText size={28} />
                </div>

                <h3
                  style={{
                    fontSize: '1.08rem',
                    color: 'var(--text-primary)',
                    fontWeight: 800,
                    marginBottom: '0.25rem',
                    wordBreak: 'break-word'
                  }}
                >
                  Syed_Aman_Mirzanullah_Resume.pdf
                </h3>

                <div
                  style={{
                    fontSize: '0.76rem',
                    fontFamily: 'var(--font-mono)',
                    color: 'var(--text-dim)',
                    fontWeight: 600,
                    marginBottom: '1.35rem'
                  }}
                >
                  Verified Student CV • 2026 Edition
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', width: '100%' }}>
                  <a
                    href={personal.resumePdf}
                    download="Syed_Aman_Mirzanullah_Resume.pdf"
                    className="btn-neo btn-neo-coral btn-neo-sm"
                    style={{ width: '100%' }}
                  >
                    <Download size={15} />
                    <span>Download PDF</span>
                  </a>

                  <a
                    href={personal.resumePdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-neo btn-neo-sm"
                    style={{ width: '100%' }}
                  >
                    <Eye size={15} />
                    <span>View in Browser</span>
                  </a>
                </div>
              </div>

              {/* Right Highlights */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div>
                  <h4
                    style={{
                      fontSize: '1.2rem',
                      fontWeight: 800,
                      color: 'var(--text-primary)',
                      marginBottom: '0.4rem'
                    }}
                  >
                    Candidate Highlights
                  </h4>
                  <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)', lineHeight: 1.65 }}>
                    Consolidated record of Computer Science fundamentals at RGMCET, modern React.js web application architecture, Google Student Ambassador leadership, and verified MongoDB immersion standing.
                  </p>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                  {[
                    'B.Tech in Computer Science & Engineering (RGMCET)',
                    'Frontend Engineering Internship (Zenrix Tech)',
                    'Google Student Ambassador & CISC Coordinator',
                    '4th Place – MongoDB × ICT Academy Immersion Quiz'
                  ].map((item, idx) => (
                    <div
                      key={idx}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.55rem',
                        fontSize: '0.9rem',
                        fontWeight: 600,
                        color: 'var(--text-secondary)'
                      }}
                    >
                      <CheckCircle2 size={16} color="var(--coral)" style={{ flexShrink: 0 }} />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <div
                  className="neo-well"
                  style={{
                    padding: '0.8rem 1rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.6rem',
                    fontSize: '0.8rem',
                    fontFamily: 'var(--font-mono)',
                    color: 'var(--text-dim)',
                    fontWeight: 600
                  }}
                >
                  <ShieldCheck size={16} color="var(--coral)" />
                  <span>Verified academic transcript &amp; credentials available upon request.</span>
                </div>
              </div>
            </div>
          </TiltCard>
        </MaskReveal>
      </div>
    </section>
  );
}
