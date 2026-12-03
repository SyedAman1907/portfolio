import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import { sendContactEmail, validateContactForm } from '../services/emailService';
import { useToast } from '../context/ToastContext';
import MaskReveal from './MaskReveal';
import TiltCard from './TiltCard';
import {
  Mail,
  MapPin,
  Linkedin,
  Github,
  Send,
  CheckCircle2,
  Copy,
  Check,
  AlertCircle,
  Loader2,
  ExternalLink,
  RefreshCw
} from 'lucide-react';

export default function Contact() {
  const { personal } = portfolioData;
  const { showToast } = useToast();

  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    botcheck: ''
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [mailtoFallback, setMailtoFallback] = useState(null);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personal.email);
    setCopied(true);
    showToast('Email address copied to clipboard');
    setTimeout(() => setCopied(false), 2200);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const currentErrors = validateContactForm(formData);
    if (currentErrors[name]) {
      setErrors((prev) => ({ ...prev, [name]: currentErrors[name] }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === 'submitting') return;

    const formErrors = validateContactForm(formData);
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      setTouched({ name: true, email: true, message: true });
      return;
    }

    setStatus('submitting');
    setErrorMessage('');
    setMailtoFallback(null);

    try {
      const result = await sendContactEmail(formData);
      setStatus('success');
      setSuccessMessage(
        result.message || 'Thank you! Your message has been sent successfully to Syed Aman Mirzanullah.'
      );
      if (result.fallbackToMailto && result.mailtoUrl) {
        setMailtoFallback(result.mailtoUrl);
      }
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
        botcheck: ''
      });
      setTouched({});
      setErrors({});
    } catch (err) {
      setStatus('error');
      setErrorMessage(
        err.message || 'Unable to deliver message right now. Please try again or use direct email.'
      );
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <MaskReveal>
          <div className="section-header">
            <div className="section-tag-neo">
              <span>// 08. Communication</span>
            </div>
            <h2 className="section-title">
              LET&apos;S BUILD <span className="gradient-text-ocean">SOMETHING GREAT.</span>
            </h2>
            <p className="section-subtitle">
              Open to software engineering internships, freelance web projects, technical workshops, and developer collaborations.
            </p>
          </div>
        </MaskReveal>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: '2.25rem',
            maxWidth: '1040px',
            margin: '0 auto',
            alignItems: 'start'
          }}
          className="contact-neo-grid"
        >
          <style>{`
            @media (min-width: 900px) {
              .contact-neo-grid {
                grid-template-columns: 0.92fr 1.08fr !important;
                gap: 2.75rem !important;
              }
            }
          `}</style>

          {/* Left Column: Direct Contact Card */}
          <MaskReveal delay={60} direction="left">
            <TiltCard
              className="neo-card"
              maxTilt={3}
              style={{
                padding: '2rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '1.35rem'
              }}
            >
              <div>
                <h3
                  style={{
                    fontSize: '1.35rem',
                    fontWeight: 800,
                    color: 'var(--text-primary)',
                    marginBottom: '0.4rem'
                  }}
                >
                  Let&apos;s Build Together
                </h3>
                <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)', lineHeight: 1.65 }}>
                  Whether you have an internship position, a hackathon project, or want to discuss modern web technologies—reach out directly.
                </p>
              </div>

              {/* Direct Email Well */}
              <div
                className="neo-well"
                style={{
                  padding: '1rem 1.15rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.75rem'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', overflow: 'hidden' }}>
                  <div
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: 'var(--radius-sm)',
                      background: 'var(--coral)',
                      color: '#FFFFFF',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      boxShadow: '0 4px 12px var(--coral-glow)'
                    }}
                  >
                    <Mail size={18} />
                  </div>
                  <div style={{ overflow: 'hidden' }}>
                    <div
                      style={{
                        fontSize: '0.72rem',
                        fontFamily: 'var(--font-mono)',
                        fontWeight: 700,
                        color: 'var(--text-dim)',
                        textTransform: 'uppercase'
                      }}
                    >
                      Direct Email
                    </div>
                    <div
                      style={{
                        fontSize: '0.88rem',
                        fontWeight: 700,
                        fontFamily: 'var(--font-mono)',
                        color: 'var(--text-primary)',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis'
                      }}
                    >
                      {personal.email}
                    </div>
                  </div>
                </div>

                <button
                  onClick={handleCopyEmail}
                  className="btn-neo btn-neo-sm"
                  style={{ flexShrink: 0, padding: '0.4rem 0.78rem' }}
                  aria-label="Copy email address"
                >
                  {copied ? (
                    <>
                      <Check size={14} color="var(--coral)" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={14} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Location & Status */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
                  <MapPin size={16} color="var(--ocean-mid)" />
                  <span>{personal.location}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
                  <span className="status-pulse-coral" />
                  <span>Available for 2026 Developer Internships</span>
                </div>
              </div>

              {/* Social Links */}
              <div
                style={{
                  paddingTop: '1.15rem',
                  borderTop: '1px solid var(--border-subtle)',
                  display: 'flex',
                  gap: '0.75rem'
                }}
              >
                <a
                  href={personal.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-neo btn-neo-sm"
                  style={{ flex: 1 }}
                >
                  <Github size={15} />
                  <span>GitHub</span>
                  <ExternalLink size={12} />
                </a>

                <a
                  href={personal.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-neo btn-neo-sm"
                  style={{ flex: 1 }}
                >
                  <Linkedin size={15} />
                  <span>LinkedIn</span>
                  <ExternalLink size={12} />
                </a>
              </div>
            </TiltCard>
          </MaskReveal>

          {/* Right Column: Contact Form */}
          <MaskReveal delay={120} direction="right">
            <div className="neo-card" style={{ padding: '2.15rem' }}>
              <h3
                style={{
                  fontSize: '1.35rem',
                  fontWeight: 800,
                  color: 'var(--text-primary)',
                  marginBottom: '0.35rem'
                }}
              >
                Send a Direct Message
              </h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
                Fill in your inquiry details below. I will respond promptly to your email.
              </p>

              {/* Success State */}
              {status === 'success' && (
                <div
                  className="neo-well"
                  style={{
                    padding: '1.35rem',
                    marginBottom: '1.25rem',
                    border: '1px solid var(--coral)'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', marginBottom: '0.45rem' }}>
                    <CheckCircle2 size={20} color="var(--coral)" />
                    <span style={{ fontWeight: 800, fontSize: '1rem', color: 'var(--text-primary)' }}>
                      Message Sent Successfully
                    </span>
                  </div>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                    {successMessage}
                  </p>

                  <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap', marginTop: '0.95rem' }}>
                    {mailtoFallback && (
                      <a href={mailtoFallback} className="btn-neo btn-neo-coral btn-neo-sm">
                        <Mail size={14} />
                        <span>Open in Email App</span>
                      </a>
                    )}
                    <button onClick={() => setStatus('idle')} className="btn-neo btn-neo-sm">
                      Send another message
                    </button>
                  </div>
                </div>
              )}

              {/* Error State with Retry */}
              {status === 'error' && (
                <div
                  className="neo-well"
                  style={{
                    padding: '1.15rem',
                    marginBottom: '1.25rem',
                    border: '1px solid var(--coral)'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, color: 'var(--coral)', marginBottom: '0.45rem' }}>
                    <AlertCircle size={17} />
                    <span>{errorMessage}</span>
                  </div>
                  <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap', alignItems: 'center' }}>
                    <button type="button" onClick={handleSubmit} className="btn-neo btn-neo-sm">
                      <RefreshCw size={13} />
                      <span>Retry</span>
                    </button>
                    <a
                      href={`mailto:${personal.email}`}
                      style={{
                        fontSize: '0.84rem',
                        fontWeight: 700,
                        textDecoration: 'underline',
                        color: 'var(--ocean-mid)'
                      }}
                    >
                      Email directly at {personal.email}
                    </a>
                  </div>
                </div>
              )}

              {status !== 'success' && (
                <form onSubmit={handleSubmit} noValidate>
                  <input
                    type="text"
                    name="botcheck"
                    value={formData.botcheck}
                    onChange={handleChange}
                    style={{ display: 'none' }}
                    tabIndex={-1}
                    autoComplete="off"
                  />

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
                    <div>
                      <label
                        htmlFor="contact-name"
                        style={{
                          display: 'block',
                          fontSize: '0.8rem',
                          fontFamily: 'var(--font-mono)',
                          fontWeight: 700,
                          color: 'var(--text-secondary)',
                          marginBottom: '0.4rem'
                        }}
                      >
                        Your Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="e.g. Alex Morgan"
                        className="form-input-neo"
                        aria-invalid={!!errors.name}
                      />
                      {touched.name && errors.name && (
                        <span style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--coral)', marginTop: '0.3rem', display: 'block' }}>
                          {errors.name}
                        </span>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        style={{
                          display: 'block',
                          fontSize: '0.8rem',
                          fontFamily: 'var(--font-mono)',
                          fontWeight: 700,
                          color: 'var(--text-secondary)',
                          marginBottom: '0.4rem'
                        }}
                      >
                        Your Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="alex@company.com"
                        className="form-input-neo"
                        aria-invalid={!!errors.email}
                      />
                      {touched.email && errors.email && (
                        <span style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--coral)', marginTop: '0.3rem', display: 'block' }}>
                          {errors.email}
                        </span>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-subject"
                        style={{
                          display: 'block',
                          fontSize: '0.8rem',
                          fontFamily: 'var(--font-mono)',
                          fontWeight: 700,
                          color: 'var(--text-secondary)',
                          marginBottom: '0.4rem'
                        }}
                      >
                        Subject
                      </label>
                      <input
                        id="contact-subject"
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="Internship Inquiry / Project Collaboration"
                        className="form-input-neo"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        style={{
                          display: 'block',
                          fontSize: '0.8rem',
                          fontFamily: 'var(--font-mono)',
                          fontWeight: 700,
                          color: 'var(--text-secondary)',
                          marginBottom: '0.4rem'
                        }}
                      >
                        Your Message *
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="Hello Aman, I came across your portfolio and would like to connect regarding..."
                        className="form-input-neo"
                        rows={4}
                        aria-invalid={!!errors.message}
                      />
                      {touched.message && errors.message && (
                        <span style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--coral)', marginTop: '0.3rem', display: 'block' }}>
                          {errors.message}
                        </span>
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="btn-neo btn-neo-coral"
                      style={{ width: '100%', marginTop: '0.35rem' }}
                    >
                      {status === 'submitting' ? (
                        <>
                          <Loader2 size={17} className="animate-spin" />
                          <span>Sending message...</span>
                        </>
                      ) : (
                        <>
                          <Send size={16} />
                          <span>Send Message</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </MaskReveal>
        </div>
      </div>
    </section>
  );
}
