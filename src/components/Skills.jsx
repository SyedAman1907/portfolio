import React, { Suspense, lazy, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import MaskReveal from './MaskReveal';
import TiltCard from './TiltCard';

const TechUniverseScene = lazy(() => import('./three/TechUniverseScene'));
import {
  Code,
  Code2,
  Terminal,
  Layers,
  Server,
  Database,
  BrainCircuit,
  Coffee,
  FileCode,
  Globe,
  Palette,
  Smartphone,
  Cpu,
  Zap,
  HardDrive,
  Binary,
  CheckCircle2,
  Bot,
  GitBranch,
  Github,
  Send,
  Flame,
  Award,
  Calendar,
  ShieldCheck,
  Sparkles
} from 'lucide-react';

const iconMap = {
  Coffee,
  Terminal,
  Code2,
  FileCode,
  Layers,
  Globe,
  Palette,
  Smartphone,
  Server,
  Cpu,
  Zap,
  Database,
  HardDrive,
  BrainCircuit,
  Binary,
  CheckCircle2,
  Bot,
  GitBranch,
  Github,
  Send,
  Flame,
  Award,
  Calendar,
  ShieldCheck,
  Sparkles,
  Code
};

export default function Skills() {
  const { skills } = portfolioData;
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedSkill, setSelectedSkill] = useState(skills.items[0]);
  const [enable3D, setEnable3D] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const isDesktop = window.matchMedia('(min-width: 960px) and (pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setEnable3D(isDesktop && !reducedMotion);
  }, []);

  const categoryMap = useMemo(() => {
    const map = {};
    skills.categories.forEach((cat) => {
      map[cat.id] = cat.label;
    });
    return map;
  }, [skills.categories]);

  const groupedSections = useMemo(() => {
    const targetCategories =
      activeCategory === 'all'
        ? skills.categories.filter((c) => c.id !== 'all')
        : skills.categories.filter((c) => c.id === activeCategory);

    return targetCategories
      .map((cat) => ({
        ...cat,
        items: skills.items.filter((item) => item.category === cat.id)
      }))
      .filter((group) => group.items.length > 0);
  }, [activeCategory, skills]);

  const SelectedIcon = iconMap[selectedSkill?.icon] || Code;

  return (
    <section id="skills" className="section">
      <div className="container">
        {/* Section Header */}
        <MaskReveal>
          <div className="section-header">
            <div className="section-tag-neo">
              <span>// 03. Technology Ecosystem</span>
            </div>
            <h2 className="section-title">Technical Ecosystem</h2>
            <p className="section-subtitle">
              An interactive map of the languages, frameworks, databases, and engineering tools I actively build with. Select any technology to inspect how it fits into my workflow.
            </p>
          </div>
        </MaskReveal>

        {/* Category Filter Tabs */}
        <div
          className="neo-well"
          role="tablist"
          aria-label="Skill categories"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexWrap: 'wrap',
            gap: '0.45rem',
            padding: '0.5rem',
            marginBottom: '2.5rem',
            maxWidth: '960px',
            marginLeft: 'auto',
            marginRight: 'auto',
            borderRadius: 'var(--radius-full)'
          }}
        >
          {skills.categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(cat.id)}
                className={`btn-neo btn-neo-sm ${isActive ? 'btn-neo-coral' : ''}`}
                style={{
                  borderRadius: 'var(--radius-full)',
                  boxShadow: isActive ? undefined : 'none',
                  background: isActive ? undefined : 'transparent',
                  borderColor: isActive ? undefined : 'transparent'
                }}
              >
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Ecosystem Layout: Interactive Tag Clusters + Live Inspector */}
        <div
          className="skills-ecosystem-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: '2rem',
            alignItems: 'start'
          }}
        >
          <style>{`
            @media (min-width: 960px) {
              .skills-ecosystem-grid {
                grid-template-columns: 1.45fr 0.85fr !important;
                gap: 2.25rem !important;
              }
            }
          `}</style>

          {/* Left: Grouped Category Clusters */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '1.5rem'
              }}
            >
              {groupedSections.map((group) => (
                <div
                  key={group.id}
                  style={{
                    paddingBottom: '1.35rem',
                    borderBottom: '1px solid var(--border-subtle)'
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: '0.95rem'
                    }}
                  >
                    <h3
                      style={{
                        fontSize: '1.05rem',
                        fontWeight: 800,
                        color: 'var(--text-primary)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem'
                      }}
                    >
                      <span
                        style={{
                          width: '8px',
                          height: '8px',
                          borderRadius: '50%',
                          background: 'var(--coral)'
                        }}
                      />
                      <span>{group.label}</span>
                    </h3>
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.74rem',
                        color: 'var(--text-dim)'
                      }}
                    >
                      {group.items.length} {group.items.length === 1 ? 'technology' : 'technologies'}
                    </span>
                  </div>

                  {/* Interactive Technology Tags */}
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: '0.7rem'
                    }}
                  >
                    {group.items.map((item) => {
                      const IconComponent = iconMap[item.icon] || Code;
                      const isSelected = selectedSkill?.name === item.name;

                      return (
                        <button
                          key={item.name}
                          type="button"
                          onClick={() => setSelectedSkill(item)}
                          onMouseEnter={() => setSelectedSkill(item)}
                          data-cursor="INSPECT"
                          className="btn-neo btn-neo-sm"
                          style={{
                            borderRadius: 'var(--radius-sm)',
                            padding: '0.62rem 1rem',
                            background: isSelected ? 'var(--ocean-main)' : 'var(--bg-surface)',
                            color: isSelected ? '#EAF6FA' : 'var(--text-primary)',
                            borderColor: isSelected ? 'var(--coral)' : 'var(--border-highlight)',
                            boxShadow: isSelected
                              ? '0 6px 18px var(--coral-glow), var(--neo-shadow-sm)'
                              : 'var(--neo-shadow-sm)',
                            transform: isSelected ? 'translateY(-2px)' : undefined
                          }}
                        >
                          <IconComponent
                            size={15}
                            color={isSelected ? 'var(--coral-light)' : 'var(--ocean-mid)'}
                          />
                          <span>{item.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Right: 3D Technology Universe + Live Technology Inspector */}
          <div style={{ position: 'sticky', top: '92px' }}>
            {enable3D && (
              <Suspense fallback={null}>
                <TechUniverseScene
                  items={skills.items}
                  selectedName={selectedSkill?.name}
                  onSelect={setSelectedSkill}
                />
              </Suspense>
            )}
            <TiltCard
              className="glass-panel"
              maxTilt={3.5}
              style={{
                padding: '1.85rem',
                borderRadius: 'var(--radius-lg)'
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '1.15rem'
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.74rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    color: 'var(--coral)'
                  }}
                >
                  Technology Inspector
                </span>
                <span className="badge-neo" style={{ fontSize: '0.72rem' }}>
                  {categoryMap[selectedSkill?.category] || 'Ecosystem'}
                </span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedSkill?.name}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '1rem',
                      marginBottom: '1.15rem'
                    }}
                  >
                    <div
                      className="neo-well"
                      style={{
                        width: '54px',
                        height: '54px',
                        borderRadius: 'var(--radius-sm)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'var(--coral)',
                        flexShrink: 0
                      }}
                    >
                      <SelectedIcon size={24} />
                    </div>
                    <div>
                      <h3
                        style={{
                          fontSize: '1.3rem',
                          fontWeight: 800,
                          color: 'var(--text-primary)',
                          lineHeight: 1.2
                        }}
                      >
                        {selectedSkill?.name}
                      </h3>
                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.76rem',
                          color: 'var(--ocean-mid)'
                        }}
                      >
                        Active Portfolio Stack
                      </span>
                    </div>
                  </div>

                  <p
                    style={{
                      fontSize: '0.96rem',
                      lineHeight: 1.68,
                      color: 'var(--text-muted)',
                      marginBottom: '1.25rem'
                    }}
                  >
                    {selectedSkill?.desc}
                  </p>

                  <div
                    className="neo-well"
                    style={{
                      padding: '0.8rem 1rem',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.75rem',
                      color: 'var(--text-dim)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between'
                    }}
                  >
                    <span>Click or hover any tag to inspect</span>
                    <span style={{ color: 'var(--coral)', fontWeight: 700 }}>LIVE</span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </TiltCard>
          </div>
        </div>
      </div>
    </section>
  );
}
