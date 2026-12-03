import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import MaskReveal from './MaskReveal';
import TiltCard from './TiltCard';
import MagneticButton from './MagneticButton';
import {
  CheckCircle2,
  Globe,
  Calendar,
  ShoppingBag,
  ArrowRight,
  Mail,
  Briefcase,
  Layers,
  Maximize2,
  X
} from 'lucide-react';

function IllustrativePreview({ type, title }) {
  const icon =
    type === 'business' ? (
      <Globe size={28} color="var(--accent)" />
    ) : type === 'booking' ? (
      <Calendar size={28} color="var(--accent)" />
    ) : (
      <ShoppingBag size={28} color="var(--accent)" />
    );

  return (
    <div
      className="neo-well neo-img-hover"
      style={{
        height: '180px',
        padding: '1.25rem',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        gap: '0.65rem'
      }}
    >
      {icon}
      <div style={{ fontWeight: 700, fontSize: '0.92rem', color: 'var(--text-primary)' }}>
        {title}
      </div>
      <span
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '0.7rem',
          color: 'var(--text-dim)',
          padding: '0.18rem 0.6rem',
          borderRadius: 'var(--radius-full)',
          border: '1px solid var(--border-subtle)',
          background: 'var(--bg-surface)'
        }}
      >
        Illustrative Concept Preview
      </span>
    </div>
  );
}

export default function FreelanceProjects() {
  const { freelanceProjects, freelanceServices } = portfolioData;
  const [selectedConcept, setSelectedConcept] = useState(null);

  useEffect(() => {
    if (!selectedConcept) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedConcept(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedConcept]);

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="freelance" className="section">
      <div className="container">
        <MaskReveal>
          <div className="section-header">
            <div className="section-tag-neo">
              <span>// 05. Freelance &amp; Client Solutions</span>
            </div>
            <h2 className="section-title">Freelance &amp; Client Solutions</h2>
            <p className="section-subtitle">
              Full-stack web engineering, AI automation, and UI/UX redesign services—paired with clearly labeled concept demonstrations.
            </p>
          </div>
        </MaskReveal>

        {/* Part 1: Offered Services */}
        <div style={{ marginBottom: '3.25rem' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.8rem',
              fontWeight: 700,
              color: 'var(--accent)',
              textTransform: 'uppercase',
              marginBottom: '1.25rem'
            }}
          >
            <Briefcase size={15} />
            <span>Offered Services</span>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
              gap: '1.25rem'
            }}
          >
            {freelanceServices.map((service, idx) => (
              <MaskReveal key={service.title} delay={idx * 45}>
                <TiltCard
                  className="neo-card"
                  maxTilt={2.5}
                  style={{ padding: '1.45rem', height: '100%' }}
                >
                  <h3
                    style={{
                      fontSize: '1.1rem',
                      fontWeight: 700,
                      color: 'var(--text-primary)',
                      marginBottom: '0.85rem'
                    }}
                  >
                    {service.title}
                  </h3>
                  <ul
                    style={{
                      listStyle: 'none',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.45rem'
                    }}
                  >
                    {service.items.map((item, i) => (
                      <li
                        key={i}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.5rem',
                          fontSize: '0.88rem',
                          color: 'var(--text-muted)'
                        }}
                      >
                        <CheckCircle2 size={14} color="var(--accent)" style={{ flexShrink: 0 }} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </TiltCard>
              </MaskReveal>
            ))}
          </div>
        </div>

        {/* Part 2: Concept Demonstrations (Clearly Separated from Completed Client Work) */}
        <div style={{ marginBottom: '2.75rem' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.8rem',
              fontWeight: 700,
              color: 'var(--accent)',
              textTransform: 'uppercase',
              marginBottom: '1.25rem'
            }}
          >
            <Layers size={15} />
            <span>Concept Demonstrations</span>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 330px), 1fr))',
              gap: '1.5rem'
            }}
          >
            {freelanceProjects.map((project, idx) => (
              <MaskReveal key={project.id} delay={idx * 70}>
                <TiltCard
                  className="neo-card"
                  maxTilt={3.5}
                  style={{
                    padding: '1.5rem',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '1.1rem'
                  }}
                >
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem', fontWeight: 700, color: 'var(--accent)' }}>
                        CONCEPT {project.number}
                      </span>
                      <span className="badge-neo badge-neo-coral" style={{ fontSize: '0.72rem' }}>
                        {project.badge}
                      </span>
                    </div>

                    <div onClick={() => setSelectedConcept(project)} data-cursor="VIEW" style={{ cursor: 'pointer' }}>
                      <IllustrativePreview type={project.mockupType} title={project.title} />
                    </div>

                    <div>
                      <div style={{ fontSize: '0.74rem', fontFamily: 'var(--font-mono)', color: 'var(--text-dim)', marginBottom: '0.25rem' }}>
                        {project.category}
                      </div>
                      <h3 style={{ fontSize: '1.22rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                        {project.title}
                      </h3>
                    </div>

                    <p style={{ fontSize: '0.92rem', lineHeight: 1.64 }}>
                      {project.description}
                    </p>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                      {project.tech.map((t) => (
                        <span key={t} className="badge-neo" style={{ fontSize: '0.72rem' }}>
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '0.65rem',
                      paddingTop: '0.85rem',
                      borderTop: '1px solid var(--border-subtle)'
                    }}
                  >
                    <button
                      onClick={() => setSelectedConcept(project)}
                      className="btn-neo btn-neo-sm"
                      data-cursor="VIEW"
                    >
                      <Maximize2 size={14} />
                      <span>Case Study</span>
                    </button>

                    <button
                      onClick={scrollToContact}
                      className="btn-neo btn-neo-coral btn-neo-sm"
                      data-cursor="CONNECT"
                    >
                      <span>Start a Project</span>
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </TiltCard>
              </MaskReveal>
            ))}
          </div>
        </div>

        {/* Dedicated CTA */}
        <MaskReveal delay={140}>
          <div
            className="glass-panel"
            style={{
              padding: '2rem',
              borderRadius: 'var(--radius-lg)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '1.25rem'
            }}
          >
            <div style={{ maxWidth: '580px' }}>
              <h3 style={{ fontSize: 'clamp(1.3rem, 2.6vw, 1.7rem)', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.35rem' }}>
                Have an idea? Let&apos;s build it together.
              </h3>
              <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)' }}>
                Available for custom business websites, full-stack web applications, and AI-powered solutions.
              </p>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8rem' }}>
              <MagneticButton>
                <button onClick={scrollToContact} className="btn-border-chase" data-cursor="CONNECT">
                  <span>Start a Project</span>
                  <ArrowRight size={16} />
                </button>
              </MagneticButton>
              <button onClick={scrollToContact} className="btn-neo">
                <Mail size={16} />
                <span>Contact Me</span>
              </button>
            </div>
          </div>
        </MaskReveal>
      </div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {selectedConcept && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedConcept.title} Case Study`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedConcept(null)}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 9600,
              background: 'rgba(15, 17, 21, 0.72)',
              backdropFilter: 'blur(12px)',
              WebkitBackdropFilter: 'blur(12px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '1.25rem'
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel"
              style={{
                width: '100%',
                maxWidth: '720px',
                maxHeight: '90vh',
                overflowY: 'auto',
                borderRadius: 'var(--radius-lg)',
                padding: '2rem',
                position: 'relative'
              }}
            >
              <button
                onClick={() => setSelectedConcept(null)}
                className="btn-neo btn-neo-sm"
                aria-label="Close case study"
                style={{
                  position: 'absolute',
                  top: '1.25rem',
                  right: '1.25rem',
                  borderRadius: '50%',
                  width: '36px',
                  height: '36px',
                  padding: 0
                }}
              >
                <X size={16} />
              </button>

              <span className="badge-neo badge-neo-coral" style={{ marginBottom: '0.85rem' }}>
                {selectedConcept.badge}
              </span>

              <h3 style={{ fontSize: '1.65rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.85rem', paddingRight: '2.5rem' }}>
                {selectedConcept.title}
              </h3>

              <p style={{ fontSize: '0.96rem', lineHeight: 1.7, marginBottom: '1.25rem' }}>
                {selectedConcept.description}
              </p>

              <div className="neo-well" style={{ padding: '1rem 1.2rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '0.6rem', marginBottom: '1.35rem' }}>
                {selectedConcept.features.map((feat, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                    <CheckCircle2 size={15} color="var(--accent)" style={{ flexShrink: 0, marginTop: '3px' }} />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', paddingTop: '0.85rem', borderTop: '1px solid var(--border-subtle)' }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                  {selectedConcept.tech.map((t) => (
                    <span key={t} className="badge-neo" style={{ fontSize: '0.74rem' }}>
                      {t}
                    </span>
                  ))}
                </div>

                <button
                  onClick={() => {
                    setSelectedConcept(null);
                    scrollToContact();
                  }}
                  className="btn-border-chase"
                >
                  <span>Start a Similar Project</span>
                  <ArrowRight size={15} />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
