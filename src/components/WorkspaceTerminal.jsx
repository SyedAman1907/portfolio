import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import MaskReveal from './MaskReveal';
import { Terminal, Laptop, Cpu, FileText, Mail } from 'lucide-react';

const WorkspaceDeskScene = lazy(() => import('./three/WorkspaceDeskScene'));

const SUPPORTED_COMMANDS = [
  'help',
  'about',
  'skills',
  'projects',
  'freelance',
  'leadership',
  'experience',
  'education',
  'resume',
  'contact',
  'github',
  'linkedin',
  'theme',
  'clear'
];

export default function WorkspaceTerminal({ onToggleTheme }) {
  const { personal } = portfolioData;
  const [enable3D, setEnable3D] = useState(false);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([
    { type: 'system', text: 'Developer Terminal ready. Type "help" to list available commands.' }
  ]);
  const terminalInputRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const isDesktop = window.matchMedia('(min-width: 960px) and (pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setEnable3D(isDesktop && !reducedMotion);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handle3DAction = (actionId) => {
    if (actionId === 'terminal') {
      terminalInputRef.current?.focus();
      setHistory((prev) => [
        ...prev,
        { type: 'output', text: '> Focused interactive terminal.' }
      ]);
      return;
    }
    scrollTo(actionId);
  };

  const runCommand = (rawCmd) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === 'clear') {
      setHistory([]);
      return;
    }

    const entries = [{ type: 'input', text: `$ ${cmd}` }];

    switch (cmd) {
      case 'help':
        entries.push({
          type: 'output',
          text: `Commands: ${SUPPORTED_COMMANDS.join(', ')}`
        });
        break;
      case 'about':
      case 'skills':
      case 'projects':
      case 'freelance':
      case 'leadership':
      case 'experience':
      case 'education':
      case 'resume':
      case 'contact':
        scrollTo(cmd);
        entries.push({ type: 'output', text: `Navigating to #${cmd}...` });
        break;
      case 'github':
        window.open(personal.githubUrl, '_blank', 'noopener,noreferrer');
        entries.push({ type: 'output', text: `Opened GitHub: ${personal.githubUrl}` });
        break;
      case 'linkedin':
        window.open(personal.linkedinUrl, '_blank', 'noopener,noreferrer');
        entries.push({ type: 'output', text: `Opened LinkedIn: ${personal.linkedinUrl}` });
        break;
      case 'theme':
        onToggleTheme?.();
        entries.push({ type: 'output', text: 'Toggled Light/Dark theme.' });
        break;
      default:
        entries.push({
          type: 'error',
          text: `Unknown command "${cmd}". Type "help" for supported commands.`
        });
    }

    setHistory((prev) => [...prev.slice(-14), ...entries]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    runCommand(input);
    setInput('');
  };

  return (
    <section id="workspace" className="section">
      <div className="container">
        <MaskReveal>
          <div className="section-header">
            <div className="section-tag-neo">
              <span>// Interactive 3D Workspace &amp; Terminal</span>
            </div>
            <h2 className="section-title">Developer Workspace</h2>
            <p className="section-subtitle">
              Interact with the 3D workstation or run portfolio commands directly in the terminal below.
            </p>
          </div>
        </MaskReveal>

        <div
          className="workspace-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: '1.75rem',
            alignItems: 'stretch'
          }}
        >
          <style>{`
            @media (min-width: 960px) {
              .workspace-grid {
                grid-template-columns: 1.05fr 0.95fr !important;
              }
            }
          `}</style>

          {/* Left: Interactive 3D Desk or Accessible Quick-Action Grid */}
          <div className="neo-card" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '1rem' }}>
            <div className="neo-well" style={{ overflow: 'hidden', minHeight: '260px' }}>
              {enable3D ? (
                <Suspense
                  fallback={
                    <div style={{ height: '340px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-mono)', fontSize: '0.82rem', color: 'var(--text-dim)' }}>
                      Loading 3D Developer Desk...
                    </div>
                  }
                >
                  <WorkspaceDeskScene onAction={handle3DAction} />
                </Suspense>
              ) : (
                <div style={{ padding: '2rem 1.25rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                  Interactive Workstation Shortcuts
                </div>
              )}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              <button onClick={() => scrollTo('projects')} className="btn-neo btn-neo-sm">
                <Laptop size={14} color="var(--accent)" />
                <span>Projects</span>
              </button>
              <button onClick={() => scrollTo('skills')} className="btn-neo btn-neo-sm">
                <Cpu size={14} color="var(--accent)" />
                <span>Skills</span>
              </button>
              <button onClick={() => scrollTo('resume')} className="btn-neo btn-neo-sm">
                <FileText size={14} color="var(--accent)" />
                <span>Resume</span>
              </button>
              <button onClick={() => scrollTo('contact')} className="btn-neo btn-neo-sm">
                <Mail size={14} color="var(--accent)" />
                <span>Contact</span>
              </button>
            </div>
          </div>

          {/* Right: Functional Developer Terminal */}
          <div
            className="neo-card"
            style={{
              padding: '1.25rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '0.85rem'
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingBottom: '0.65rem',
                borderBottom: '1px solid var(--border-subtle)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontFamily: 'var(--font-mono)', fontSize: '0.8rem', fontWeight: 700, color: 'var(--accent)' }}>
                <Terminal size={15} />
                <span>aman-dev-cli</span>
              </div>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-dim)' }}>
                Type &quot;help&quot;
              </span>
            </div>

            <div
              className="neo-well"
              style={{
                flex: 1,
                minHeight: '220px',
                maxHeight: '260px',
                overflowY: 'auto',
                padding: '0.9rem 1rem',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.8rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.4rem'
              }}
            >
              {history.map((item, idx) => (
                <div
                  key={idx}
                  style={{
                    color:
                      item.type === 'error'
                        ? '#F87171'
                        : item.type === 'input'
                          ? 'var(--accent-hover)'
                          : 'var(--text-secondary)',
                    lineHeight: 1.5
                  }}
                >
                  {item.text}
                </div>
              ))}
            </div>

            <form
              onSubmit={handleSubmit}
              className="neo-well"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.55rem 0.85rem'
              }}
            >
              <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent)', fontWeight: 700 }}>$</span>
              <input
                ref={terminalInputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="help | projects | leadership | theme"
                aria-label="Developer terminal command input"
                style={{
                  flex: 1,
                  background: 'transparent',
                  border: 'none',
                  outline: 'none',
                  color: 'var(--text-primary)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.84rem'
                }}
              />
              <button type="submit" className="btn-neo btn-neo-coral btn-neo-sm">
                Run
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
