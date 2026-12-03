import React, { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Menu,
  X,
  Sun,
  Moon,
  FileText,
  ArrowUpRight,
  Command
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Freelance', href: '#freelance' },
  { label: 'Experience', href: '#experience' },
  { label: 'Leadership', href: '#leadership' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' }
];

export default function Navbar({
  theme = 'light',
  onToggleTheme,
  onOpenCommandPalette
}) {
  const { personal } = portfolioData;
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navContainerRef = useRef(null);
  const tabRefs = useRef({});
  const [indicatorStyle, setIndicatorStyle] = useState({
    left: 0,
    width: 0,
    opacity: 0
  });

  const updateIndicator = () => {
    const activeTabEl = tabRefs.current[activeSection];
    if (activeTabEl && navContainerRef.current) {
      const containerRect = navContainerRef.current.getBoundingClientRect();
      const tabRect = activeTabEl.getBoundingClientRect();
      setIndicatorStyle({
        left: tabRect.left - containerRect.left,
        width: tabRect.width,
        opacity: 1
      });
    }
  };

  useEffect(() => {
    updateIndicator();
  }, [activeSection, isScrolled]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);

      const sections = NAV_ITEMS.map((item) => item.href.substring(1));
      const scrollPos = window.scrollY + 135;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', updateIndicator);
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', updateIndicator);
    };
  }, []);

  const handleLinkClick = (href) => {
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      style={{
        position: 'fixed',
        top: isScrolled ? '10px' : '0px',
        left: isScrolled ? '12px' : '0px',
        right: isScrolled ? '12px' : '0px',
        margin: '0 auto',
        maxWidth: isScrolled ? '1220px' : '100%',
        borderRadius: isScrolled ? 'var(--radius-full)' : '0px',
        zIndex: 100,
        height: isScrolled ? '60px' : '82px',
        background: isScrolled ? 'var(--nav-bg)' : 'transparent',
        border: isScrolled ? '1px solid var(--border-highlight)' : '1px solid transparent',
        boxShadow: isScrolled ? 'var(--neo-shadow-extruded)' : 'none',
        backdropFilter: isScrolled ? 'blur(20px) saturate(140%)' : 'none',
        WebkitBackdropFilter: isScrolled ? 'blur(20px) saturate(140%)' : 'none',
        transition:
          'all 0.34s cubic-bezier(0.16, 1, 0.3, 1)'
      }}
    >
      <div
        className="container"
        style={{
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: isScrolled ? '0 1.25rem' : undefined
        }}
      >
        {/* Brand Monogram & Name */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('#home');
          }}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: isScrolled ? '0.55rem' : '0.75rem',
            textDecoration: 'none',
            transition: 'gap 0.3s ease'
          }}
          aria-label={`${personal.name} - Home`}
        >
          <div
            style={{
              width: isScrolled ? '34px' : '40px',
              height: isScrolled ? '34px' : '40px',
              borderRadius: 'var(--radius-sm)',
              background: 'var(--ocean-main)',
              color: '#EAF6FA',
              boxShadow: 'var(--neo-shadow-sm)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 800,
              fontFamily: 'var(--font-mono)',
              fontSize: isScrolled ? '0.8rem' : '0.9rem',
              transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
            }}
          >
            {personal.monogram || 'SA'}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span
              style={{
                fontFamily: 'var(--font-heading)',
                fontWeight: 800,
                fontSize: isScrolled ? '0.94rem' : '1.04rem',
                color: 'var(--text-primary)',
                letterSpacing: '-0.02em',
                lineHeight: 1.15
              }}
            >
              {personal.shortName}
            </span>
            <span
              style={{
                fontSize: '0.68rem',
                fontFamily: 'var(--font-mono)',
                color: 'var(--text-dim)',
                letterSpacing: '0.03em'
              }}
            >
              Web Dev • RGMCET
            </span>
          </div>
        </a>

        {/* Desktop Floating Glass Sliding Pill Nav */}
        <nav
          ref={navContainerRef}
          aria-label="Primary Navigation"
          style={{
            display: 'none',
            alignItems: 'center',
            position: 'relative',
            background: 'var(--bg-recessed)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-full)',
            padding: '3px',
            boxShadow: 'var(--neo-shadow-inset)'
          }}
          className="desktop-neo-nav"
        >
          <style>{`
            @media (min-width: 1024px) {
              .desktop-neo-nav {
                display: flex !important;
              }
              .mobile-toggle-btn {
                display: none !important;
              }
            }
          `}</style>

          {/* Coral Sliding Pill Indicator */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: '3px',
              bottom: '3px',
              left: `${indicatorStyle.left}px`,
              width: `${indicatorStyle.width}px`,
              background: 'var(--coral)',
              borderRadius: 'var(--radius-full)',
              boxShadow: '0 4px 12px var(--coral-glow)',
              opacity: indicatorStyle.opacity,
              transition:
                'left 0.3s cubic-bezier(0.16, 1, 0.3, 1), width 0.3s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.2s ease',
              pointerEvents: 'none',
              zIndex: 1
            }}
          />

          {NAV_ITEMS.map((item) => {
            const sectionKey = item.href.substring(1);
            const isActive = activeSection === sectionKey;

            return (
              <a
                key={item.label}
                ref={(el) => (tabRefs.current[sectionKey] = el)}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.href);
                }}
                style={{
                  position: 'relative',
                  zIndex: 2,
                  padding: isScrolled ? '0.35rem 0.78rem' : '0.42rem 0.88rem',
                  fontSize: '0.82rem',
                  fontFamily: 'var(--font-heading)',
                  fontWeight: isActive ? 700 : 600,
                  color: isActive ? '#FFFFFF' : 'var(--text-secondary)',
                  borderRadius: 'var(--radius-full)',
                  transition: 'color 0.2s ease, padding 0.3s ease'
                }}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right Action Cluster */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
          {/* Command Palette Trigger */}
          {onOpenCommandPalette && (
            <button
              onClick={onOpenCommandPalette}
              className="btn-neo btn-neo-sm"
              aria-label="Open Command Palette (Ctrl + K)"
              title="Command Palette (Ctrl + K)"
              style={{
                borderRadius: 'var(--radius-full)',
                padding: '0.38rem 0.72rem',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.74rem'
              }}
            >
              <Command size={13} color="var(--coral)" />
              <span className="cmd-k-label">Ctrl K</span>
              <style>{`
                @media (max-width: 520px) {
                  .cmd-k-label { display: none; }
                }
              `}</style>
            </button>
          )}

          {/* Animated Theme Switcher */}
          <button
            onClick={onToggleTheme}
            className="btn-neo"
            style={{
              width: isScrolled ? '36px' : '40px',
              height: isScrolled ? '36px' : '40px',
              padding: 0,
              borderRadius: 'var(--radius-full)'
            }}
            aria-label={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            <motion.span
              key={theme}
              initial={{ rotate: -65, opacity: 0, scale: 0.7 }}
              animate={{ rotate: 0, opacity: 1, scale: 1 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              style={{ display: 'flex' }}
            >
              {theme === 'dark' ? (
                <Sun size={17} color="var(--coral)" />
              ) : (
                <Moon size={17} color="var(--ocean-main)" />
              )}
            </motion.span>
          </button>

          {/* Resume CTA (Desktop) */}
          <a
            href={personal.resumePdf}
            download="Syed_Aman_Mirzanullah_Resume.pdf"
            className="btn-neo btn-neo-ocean btn-neo-sm"
            style={{ display: 'none', borderRadius: 'var(--radius-full)' }}
            id="nav-resume-btn"
            data-cursor="OPEN"
          >
            <style>{`
              @media (min-width: 1024px) {
                #nav-resume-btn {
                  display: inline-flex !important;
                }
              }
            `}</style>
            <FileText size={14} />
            <span>Resume</span>
          </a>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="btn-neo mobile-toggle-btn"
            style={{
              width: '38px',
              height: '38px',
              padding: 0,
              borderRadius: 'var(--radius-full)'
            }}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>

      {/* Full-Screen Animated Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0 0 0)' }}
            exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: 'fixed',
              inset: 0,
              top: isScrolled ? '76px' : '82px',
              background: 'var(--bg-primary)',
              borderTop: '1px solid var(--border-subtle)',
              padding: '1.75rem 1.25rem 2rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              zIndex: 99,
              overflowY: 'auto'
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activeSection === item.href.substring(1);
                return (
                  <motion.a
                    key={item.label}
                    href={item.href}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04, duration: 0.25 }}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(item.href);
                    }}
                    className="neo-card"
                    style={{
                      padding: '0.92rem 1.15rem',
                      background: isActive ? 'var(--coral)' : 'var(--bg-surface)',
                      color: isActive ? '#FFFFFF' : 'var(--text-primary)',
                      fontSize: '1.05rem',
                      fontWeight: 700,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between'
                    }}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight size={18} />
                  </motion.a>
                );
              })}
            </div>

            <div style={{ paddingTop: '1.5rem', borderTop: '1px solid var(--border-subtle)' }}>
              <a
                href={personal.resumePdf}
                download="Syed_Aman_Mirzanullah_Resume.pdf"
                className="btn-neo btn-neo-ocean"
                style={{ width: '100%' }}
                onClick={() => setMobileMenuOpen(false)}
              >
                <FileText size={16} />
                <span>Download Official Resume</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
