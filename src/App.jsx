import React, { useEffect, useState, useCallback } from 'react';
import { ToastProvider, useToast } from './context/ToastContext';
import CustomCursor from './components/CustomCursor';
import ScrollProgress from './components/ScrollProgress';
import CommandPalette from './components/CommandPalette';
import WelcomeScreen from './components/WelcomeScreen';
import BackgroundAnimation from './components/BackgroundAnimation';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WorkspaceTerminal from './components/WorkspaceTerminal';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import GitHubProjects from './components/GitHubProjects';
import FreelanceProjects from './components/FreelanceProjects';
import Leadership from './components/Leadership';
import Experience from './components/Experience';
import Education from './components/Education';
import Certifications from './components/Certifications';
import Resume from './components/Resume';
import Contact from './components/Contact';
import Footer from './components/Footer';

function PortfolioShell() {
  const [showWelcome, setShowWelcome] = useState(true);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('portfolio_theme') || 'dark';
  });
  const { showToast } = useToast();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio_theme', theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#0F1115' : '#F8F9FC');
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      showToast(`Switched to ${next === 'dark' ? 'Dark' : 'Light'} Mode`, 'info', 2000);
      return next;
    });
  }, [showToast]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div style={{ position: 'relative', minHeight: '100vh', overflowX: 'hidden' }}>
      {/* Desktop Interactive Custom Cursor */}
      <CustomCursor />

      {/* Scroll Progress & Section Indicator */}
      <ScrollProgress />

      {/* Developer Command Palette (Ctrl+K / Cmd+K) */}
      <CommandPalette
        isOpen={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onToggleTheme={toggleTheme}
        theme={theme}
      />

      {/* Animated First-Visit Welcome Introduction */}
      {showWelcome && <WelcomeScreen onComplete={() => setShowWelcome(false)} />}

      {/* Layered 3D Floating Background Elements */}
      <BackgroundAnimation />

      {/* Floating Glass Shrink-on-Scroll Navbar */}
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenCommandPalette={() => setPaletteOpen(true)}
      />

      {/* Main Content Flow */}
      <main style={{ position: 'relative', zIndex: 1 }}>
        <Hero />
        <WorkspaceTerminal onToggleTheme={toggleTheme} />
        <About />
        <Skills />
        <Projects />
        <GitHubProjects />
        <FreelanceProjects />
        <Leadership />
        <Education />
        <Experience />
        <Certifications />
        <Resume />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <ToastProvider>
      <PortfolioShell />
    </ToastProvider>
  );
}
