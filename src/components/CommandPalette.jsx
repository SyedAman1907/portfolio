import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Search,
  Home,
  User,
  Code2,
  FolderGit2,
  Briefcase,
  GraduationCap,
  Mail,
  Sun,
  Moon,
  Copy,
  CornerDownLeft,
  X
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { useToast } from '../context/ToastContext';

export default function CommandPalette({ isOpen, onClose, onToggleTheme, theme }) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);
  const { showToast } = useToast();

  const navigateTo = (sectionId, label) => {
    onClose();
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      showToast(`Navigated to ${label}`, 'info', 2000);
    }
  };

  const commands = useMemo(
    () => [
      {
        id: 'home',
        label: 'Go to Home',
        hint: '#home',
        icon: Home,
        action: () => navigateTo('home', 'Home')
      },
      {
        id: 'about',
        label: 'About Me',
        hint: '#about',
        icon: User,
        action: () => navigateTo('about', 'About')
      },
      {
        id: 'skills',
        label: 'View Skills',
        hint: '#skills',
        icon: Code2,
        action: () => navigateTo('skills', 'Skills')
      },
      {
        id: 'projects',
        label: 'Explore Projects',
        hint: '#projects',
        icon: FolderGit2,
        action: () => navigateTo('projects', 'Projects')
      },
      {
        id: 'freelance',
        label: 'Freelance Concepts',
        hint: '#freelance',
        icon: Briefcase,
        action: () => navigateTo('freelance', 'Freelance Showcase')
      },
      {
        id: 'education',
        label: 'Education & Achievements',
        hint: '#education',
        icon: GraduationCap,
        action: () => navigateTo('education', 'Education')
      },
      {
        id: 'contact',
        label: 'Contact',
        hint: '#contact',
        icon: Mail,
        action: () => navigateTo('contact', 'Contact')
      },
      {
        id: 'theme',
        label: `Toggle Theme (Switch to ${theme === 'dark' ? 'Light' : 'Dark'})`,
        hint: 'Appearance',
        icon: theme === 'dark' ? Sun : Moon,
        action: () => {
          onToggleTheme();
          onClose();
        }
      },
      {
        id: 'copy-email',
        label: 'Copy Email Address',
        hint: portfolioData.personal.email,
        icon: Copy,
        action: () => {
          navigator.clipboard?.writeText(portfolioData.personal.email);
          onClose();
          showToast('Email address copied to clipboard');
        }
      }
    ],
    [theme, onToggleTheme, onClose]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (cmd) =>
        cmd.label.toLowerCase().includes(q) ||
        cmd.hint.toLowerCase().includes(q)
    );
  }, [query, commands]);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [isOpen]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].action();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, filtered, activeIndex, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Developer Command Palette"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9600,
            background: 'rgba(7, 22, 34, 0.55)',
            backdropFilter: 'blur(10px)',
            WebkitBackdropFilter: 'blur(10px)',
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'center',
            padding: 'min(14vh, 110px) 1rem 1rem'
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel"
            style={{
              width: '100%',
              maxWidth: '560px',
              borderRadius: 'var(--radius-lg)',
              overflow: 'hidden'
            }}
          >
            {/* Search Input Header */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                padding: '1rem 1.2rem',
                borderBottom: '1px solid var(--border-subtle)'
              }}
            >
              <Search size={18} color="var(--coral)" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command or jump to a section..."
                aria-label="Search commands"
                style={{
                  flex: 1,
                  background: 'transparent',
                  border: 'none',
                  outline: 'none',
                  color: 'var(--text-primary)',
                  fontSize: '0.98rem',
                  fontFamily: 'var(--font-body)'
                }}
              />
              <button
                onClick={onClose}
                aria-label="Close command palette"
                style={{
                  color: 'var(--text-dim)',
                  padding: '0.25rem',
                  borderRadius: '6px',
                  display: 'flex'
                }}
              >
                <X size={16} />
              </button>
            </div>

            {/* Command List */}
            <div
              role="listbox"
              style={{
                maxHeight: '340px',
                overflowY: 'auto',
                padding: '0.55rem'
              }}
            >
              {filtered.length === 0 ? (
                <div
                  style={{
                    padding: '2rem 1rem',
                    textAlign: 'center',
                    color: 'var(--text-dim)',
                    fontSize: '0.9rem'
                  }}
                >
                  No matching commands found.
                </div>
              ) : (
                filtered.map((cmd, idx) => {
                  const Icon = cmd.icon;
                  const isSelected = idx === activeIndex;
                  return (
                    <button
                      key={cmd.id}
                      role="option"
                      aria-selected={isSelected}
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={cmd.action}
                      style={{
                        width: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '0.85rem',
                        padding: '0.75rem 0.9rem',
                        borderRadius: 'var(--radius-sm)',
                        background: isSelected ? 'var(--bg-recessed)' : 'transparent',
                        boxShadow: isSelected ? 'var(--neo-shadow-inset)' : 'none',
                        color: 'var(--text-primary)',
                        textAlign: 'left',
                        transition: 'background-color 0.15s ease'
                      }}
                    >
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <span
                          style={{
                            width: '30px',
                            height: '30px',
                            borderRadius: '8px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            background: isSelected ? 'var(--coral)' : 'var(--bg-surface)',
                            color: isSelected ? '#FFFFFF' : 'var(--ocean-mid)',
                            boxShadow: 'var(--neo-shadow-sm)'
                          }}
                        >
                          <Icon size={15} />
                        </span>
                        <span style={{ fontWeight: 600, fontSize: '0.92rem' }}>
                          {cmd.label}
                        </span>
                      </span>

                      <span
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.45rem',
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.72rem',
                          color: isSelected ? 'var(--coral)' : 'var(--text-dim)'
                        }}
                      >
                        <span>{cmd.hint}</span>
                        {isSelected && <CornerDownLeft size={13} />}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer Shortcuts */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0.6rem 1.15rem',
                borderTop: '1px solid var(--border-subtle)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.72rem',
                color: 'var(--text-dim)'
              }}
            >
              <span>↑↓ Navigate • ↵ Execute</span>
              <span>ESC Close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
