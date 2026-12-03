import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';

export default function Footer() {
  const { personal } = portfolioData;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      style={{
        borderTop: '1px solid var(--border-subtle)',
        background: 'var(--footer-bg)',
        position: 'relative',
        zIndex: 10,
        boxShadow: 'var(--neo-shadow-inset)'
      }}
    >
      <div className="container" style={{ padding: '2.75rem 1.5rem 2.25rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '1.25rem'
            }}
          >
            <div>
              <span
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontWeight: 800,
                  fontSize: '1.25rem',
                  color: 'var(--text-primary)'
                }}
              >
                {personal.name}
              </span>
              <p
                style={{
                  fontSize: '0.86rem',
                  color: 'var(--text-dim)',
                  marginTop: '0.2rem',
                  fontFamily: 'var(--font-mono)'
                }}
              >
                B.Tech Student • Web Developer • Technology Enthusiast @ RGMCET
              </p>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
              <a
                href={personal.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-neo btn-neo-sm"
                aria-label="GitHub Profile"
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
              >
                <Linkedin size={15} />
                <span>LinkedIn</span>
              </a>

              <a
                href={`mailto:${personal.email}`}
                className="btn-neo btn-neo-sm"
                aria-label="Direct Email"
              >
                <Mail size={15} />
                <span>Email</span>
              </a>

              <button
                onClick={scrollToTop}
                className="btn-neo btn-neo-coral btn-neo-sm"
                aria-label="Scroll back to top"
              >
                <ArrowUp size={15} />
                <span>Top</span>
              </button>
            </div>
          </div>

          <div
            style={{
              paddingTop: '1.25rem',
              borderTop: '1px solid var(--border-subtle)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '0.75rem',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.78rem',
              color: 'var(--text-dim)'
            }}
          >
            <div>
              © {new Date().getFullYear()} {personal.name}. All genuine projects &amp; credentials preserved.
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontWeight: 700 }}>
              <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: 'var(--coral)' }} />
              <span>3D Neomorphism • Sky / Ocean / Coral</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
