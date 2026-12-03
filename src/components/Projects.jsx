import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { useToast } from '../context/ToastContext';
import MaskReveal from './MaskReveal';
import TiltCard from './TiltCard';
import EcommerceShowcaseModal from './EcommerceShowcaseModal';
import {
  Github,
  ExternalLink,
  Layers,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  GripVertical,
  ArrowUp,
  ArrowDown,
  RotateCcw,
  Maximize2,
  X,
  FileSearch,
  Home,
  Newspaper,
  Store,
  ShoppingBag
} from 'lucide-react';

function ProjectVisualPreview({ project }) {
  const isResume = project.id === 'resume-analyzer-agent';
  const isHouse = project.id === 'househunt-rental';
  const isBlueFood = project.themeVariant === 'blue-food';
  const isBlueTech = project.themeVariant === 'blue-tech';
  const isBlueTheme = isBlueFood || isBlueTech;

  const blueBg = isBlueFood ? '#EFF6FF' : '#F5F9FF';
  const bluePrimary = isBlueFood ? '#2563EB' : '#1D4ED8';
  const blueNavy = isBlueFood ? '#102A43' : '#0F172A';
  const blueBorder = isBlueFood ? '#BFDBFE' : '#DBEAFE';

  return (
    <div
      className="neo-well neo-img-hover"
      style={{
        padding: '1.1rem',
        minHeight: '230px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        position: 'relative',
        overflow: 'hidden',
        background: isBlueTheme ? blueBg : undefined,
        borderColor: isBlueTheme ? blueBorder : undefined,
        boxShadow: isBlueTheme ? 'inset 0 2px 10px rgba(37, 99, 235, 0.08)' : undefined
      }}
    >
      {/* Window Chrome */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingBottom: '0.6rem',
          borderBottom: isBlueTheme ? `1px solid ${blueBorder}` : '1px solid var(--border-subtle)'
        }}
      >
        <div style={{ display: 'flex', gap: '5px' }}>
          <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: isBlueTheme ? bluePrimary : 'var(--coral)' }} />
          <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: isBlueTheme ? '#60A5FA' : 'var(--ocean-mid)' }} />
          <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: isBlueTheme ? '#94A3B8' : 'var(--text-dim)' }} />
        </div>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: isBlueTheme ? '#475569' : 'var(--text-dim)' }}>
          {project.id}
        </span>
      </div>

      {/* Architectural UI Representation (No Fake Screenshots) */}
      <div style={{ padding: '0.85rem 0', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span
            style={{
              width: '30px',
              height: '30px',
              borderRadius: '8px',
              background: isBlueTheme ? bluePrimary : 'var(--ocean-main)',
              color: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            {isBlueFood ? (
              <Store size={15} />
            ) : isBlueTech ? (
              <ShoppingBag size={15} />
            ) : isResume ? (
              <FileSearch size={15} />
            ) : isHouse ? (
              <Home size={15} />
            ) : (
              <Newspaper size={15} />
            )}
          </span>
          <div>
            <div style={{ fontSize: '0.82rem', fontWeight: 800, color: isBlueTheme ? blueNavy : 'var(--text-primary)' }}>
              {project.title}
            </div>
            <div style={{ fontSize: '0.7rem', fontFamily: 'var(--font-mono)', color: isBlueTheme ? bluePrimary : 'var(--ocean-mid)' }}>
              {project.statusBadge || project.category}
            </div>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.5rem' }}>
          {project.features.slice(0, 2).map((feat, i) => (
            <div
              key={i}
              className="neo-card"
              style={{
                padding: '0.55rem 0.65rem',
                borderRadius: 'var(--radius-xs)',
                fontSize: '0.72rem',
                lineHeight: 1.35,
                color: isBlueTheme ? blueNavy : 'var(--text-secondary)',
                background: isBlueTheme ? '#FFFFFF' : undefined,
                borderColor: isBlueTheme ? blueBorder : undefined,
                boxShadow: isBlueTheme ? '0 4px 12px rgba(37, 99, 235, 0.08)' : undefined,
                fontWeight: 600
              }}
            >
              {feat}
            </div>
          ))}
        </div>
      </div>

      {/* Floating Tech Label Strip */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
        {project.tech.slice(0, 3).map((t) => (
          <span
            key={t}
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.67rem',
              fontWeight: 700,
              padding: '0.18rem 0.5rem',
              borderRadius: 'var(--radius-full)',
              background: isBlueTheme ? '#FFFFFF' : 'var(--bg-surface)',
              color: isBlueTheme ? bluePrimary : 'var(--ocean-mid)',
              border: isBlueTheme ? `1px solid ${blueBorder}` : '1px solid var(--border-subtle)'
            }}
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Projects() {
  const { featuredProjects } = portfolioData;
  const { showToast } = useToast();
  const [selectedCategory, setSelectedCategory] = useState('All Projects');
  const [orderedProjects, setOrderedProjects] = useState(featuredProjects);
  const [expandedId, setExpandedId] = useState(null);
  const [modalProject, setModalProject] = useState(null);
  const [draggedIndex, setDraggedIndex] = useState(null);
  const [dragOverIndex, setDragOverIndex] = useState(null);
  const [isCustomOrder, setIsCustomOrder] = useState(false);

  const categories = [
    'All Projects',
    'Full Stack',
    'Artificial Intelligence',
    'Frontend',
    'Computer Vision',
    'Business Solutions',
    'Freelancing'
  ];

  const visibleProjects =
    selectedCategory === 'All Projects'
      ? orderedProjects
      : selectedCategory === 'Freelancing'
        ? orderedProjects.filter((p) => p.category === 'E-Commerce')
        : orderedProjects.filter((p) => p.category === selectedCategory);

  useEffect(() => {
    if (!modalProject) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setModalProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalProject]);

  const toggleExpand = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const handleDragStart = (e, index) => {
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', String(index));
  };

  const handleDragOver = (e, index) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    if (dragOverIndex !== index) {
      setDragOverIndex(index);
    }
  };

  const handleDrop = (e, dropIndex) => {
    e.preventDefault();
    if (draggedIndex === null || draggedIndex === dropIndex) {
      setDraggedIndex(null);
      setDragOverIndex(null);
      return;
    }

    const updated = [...orderedProjects];
    const [moved] = updated.splice(draggedIndex, 1);
    updated.splice(dropIndex, 0, moved);
    setOrderedProjects(updated);
    setIsCustomOrder(true);
    setDraggedIndex(null);
    setDragOverIndex(null);
    showToast('Project order updated', 'info', 2000);
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
    setDragOverIndex(null);
  };

  const moveProject = (index, direction) => {
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= orderedProjects.length) return;
    const updated = [...orderedProjects];
    const [moved] = updated.splice(index, 1);
    updated.splice(targetIndex, 0, moved);
    setOrderedProjects(updated);
    setIsCustomOrder(true);
  };

  const resetOrder = () => {
    setOrderedProjects(featuredProjects);
    setIsCustomOrder(false);
    showToast('Project order reset to default', 'info', 2000);
  };

  const canReorder = selectedCategory === 'All Projects';

  return (
    <section id="projects" className="section">
      <div className="container">
        {/* Section Header */}
        <MaskReveal>
          <div className="section-header">
            <div className="section-tag-neo">
              <span>// 04. Featured Builds</span>
            </div>
            <h2 className="section-title">Featured Projects</h2>
            <p className="section-subtitle">
              Real-world full-stack and AI web applications. Open any project for a full architectural presentation, filter by stack, or drag cards to customize their order.
            </p>
          </div>
        </MaskReveal>

        {/* Filter & Reorder Toolbar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1rem',
            marginBottom: '2.25rem'
          }}
        >
          <div
            className="neo-well"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '0.45rem',
              padding: '0.4rem',
              borderRadius: 'var(--radius-full)'
            }}
          >
            {categories.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`btn-neo btn-neo-sm ${isActive ? 'btn-neo-coral' : ''}`}
                  style={{
                    borderRadius: 'var(--radius-full)',
                    boxShadow: isActive ? undefined : 'none',
                    background: isActive ? undefined : 'transparent',
                    borderColor: isActive ? undefined : 'transparent'
                  }}
                >
                  <span>{cat}</span>
                </button>
              );
            })}
          </div>

          {isCustomOrder && (
            <button
              onClick={resetOrder}
              className="btn-neo btn-neo-sm"
              aria-label="Reset project order to default"
            >
              <RotateCcw size={14} />
              <span>Reset Order</span>
            </button>
          )}
        </div>

        {/* Asymmetric Editorial Project Presentations */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '2rem'
          }}
        >
          {visibleProjects.map((project, index) => {
            const isExpanded = expandedId === project.id;
            const isDragging = draggedIndex === index;
            const isDragOver = dragOverIndex === index && draggedIndex !== index;
            const isReversed = index % 2 === 1;

            return (
              <div
                key={project.id}
                draggable={canReorder}
                onDragStart={(e) => canReorder && handleDragStart(e, index)}
                onDragOver={(e) => canReorder && handleDragOver(e, index)}
                onDrop={(e) => canReorder && handleDrop(e, index)}
                onDragEnd={handleDragEnd}
                style={{
                  opacity: isDragging ? 0.55 : 1,
                  transform: isDragOver ? 'scale(1.01)' : 'none',
                  transition: 'opacity 0.2s ease, transform 0.2s ease'
                }}
              >
                <TiltCard
                  className="neo-card"
                  maxTilt={2.5}
                  style={{
                    padding: project.flagship ? '2.35rem' : '2rem',
                    border: isDragOver
                      ? '2px solid var(--coral)'
                      : project.flagship
                        ? '1px solid var(--accent)'
                        : '1px solid var(--border-highlight)'
                  }}
                >
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '1fr',
                      gap: '2rem',
                      alignItems: 'center'
                    }}
                    className="project-asymmetric-grid"
                  >
                    <style>{`
                      @media (min-width: 920px) {
                        .project-asymmetric-grid {
                          grid-template-columns: 1.15fr 0.85fr !important;
                          gap: 2.5rem !important;
                        }
                      }
                    `}</style>

                    {/* Architectural Preview Column */}
                    <div
                      style={{ order: isReversed ? 2 : 1 }}
                      data-cursor="VIEW"
                      onClick={() => setModalProject(project)}
                    >
                      <ProjectVisualPreview project={project} />
                    </div>

                    {/* Content & Controls Column */}
                    <div
                      style={{
                        order: isReversed ? 1 : 2,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.95rem'
                      }}
                    >
                      {/* Top Meta & Reorder */}
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          flexWrap: 'wrap',
                          gap: '0.55rem'
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          {canReorder && (
                            <span
                              title="Drag to reorder project"
                              data-cursor="DRAG"
                              style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                color: 'var(--text-dim)',
                                cursor: 'grab',
                                padding: '0.2rem'
                              }}
                              aria-hidden="true"
                            >
                              <GripVertical size={17} />
                            </span>
                          )}
                          <span className="badge-neo badge-neo-coral" style={{ fontSize: '0.73rem' }}>
                            <Layers size={12} />
                            <span>{project.category}</span>
                          </span>
                        </div>

                        {canReorder && (
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                            <button
                              onClick={() => moveProject(index, -1)}
                              disabled={index === 0}
                              className="btn-neo btn-neo-sm"
                              style={{ padding: '0.28rem 0.45rem' }}
                              aria-label={`Move ${project.title} up`}
                            >
                              <ArrowUp size={13} />
                            </button>
                            <button
                              onClick={() => moveProject(index, 1)}
                              disabled={index === visibleProjects.length - 1}
                              className="btn-neo btn-neo-sm"
                              style={{ padding: '0.28rem 0.45rem' }}
                              aria-label={`Move ${project.title} down`}
                            >
                              <ArrowDown size={13} />
                            </button>
                          </div>
                        )}
                      </div>

                      <div>
                        <h3
                          style={{
                            fontSize: '1.5rem',
                            fontWeight: 800,
                            color: 'var(--text-primary)',
                            marginBottom: '0.25rem'
                          }}
                        >
                          {project.title}
                        </h3>
                        <p
                          style={{
                            fontSize: '0.92rem',
                            fontWeight: 700,
                            color: 'var(--ocean-mid)'
                          }}
                        >
                          {project.subtitle}
                        </p>
                      </div>

                      <p style={{ fontSize: '0.96rem', lineHeight: 1.68 }}>
                        {project.description}
                      </p>

                      {/* Tech Stack */}
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                        {project.tech.map((t) => (
                          <span key={t} className="badge-neo" style={{ fontSize: '0.74rem' }}>
                            {t}
                          </span>
                        ))}
                      </div>

                      {/* Expandable Feature List */}
                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.25 }}
                            style={{ overflow: 'hidden' }}
                          >
                            <div
                              className="neo-well"
                              style={{
                                padding: '1rem 1.1rem',
                                marginTop: '0.35rem',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '0.5rem'
                              }}
                            >
                              {project.features.map((feat, fIdx) => (
                                <div
                                  key={fIdx}
                                  style={{
                                    display: 'flex',
                                    alignItems: 'flex-start',
                                    gap: '0.5rem',
                                    fontSize: '0.88rem',
                                    color: 'var(--text-secondary)'
                                  }}
                                >
                                  <CheckCircle2
                                    size={15}
                                    color="var(--coral)"
                                    style={{ flexShrink: 0, marginTop: '3px' }}
                                  />
                                  <span>{feat}</span>
                                </div>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {/* Action Row */}
                      <div
                        style={{
                          display: 'flex',
                          flexWrap: 'wrap',
                          gap: '0.65rem',
                          paddingTop: '0.35rem',
                          alignItems: 'center'
                        }}
                      >
                        <button
                          onClick={() => setModalProject(project)}
                          className={project.themeVariant ? 'btn-neo btn-neo-sm' : 'btn-neo btn-neo-coral btn-neo-sm'}
                          style={
                            project.themeVariant
                              ? {
                                  background: project.themeVariant === 'blue-food' ? '#2563EB' : '#1D4ED8',
                                  color: '#FFFFFF',
                                  borderColor: 'transparent',
                                  boxShadow: '0 6px 18px rgba(37, 99, 235, 0.28)'
                                }
                              : undefined
                          }
                          data-cursor="VIEW"
                        >
                          <Maximize2 size={14} />
                          <span>{project.themeVariant ? 'View Case Study' : 'Full Presentation'}</span>
                        </button>

                        <button
                          onClick={() => toggleExpand(project.id)}
                          className="btn-neo btn-neo-sm"
                          aria-expanded={isExpanded}
                        >
                          {isExpanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                          <span>{isExpanded ? 'Hide Specs' : 'Quick Specs'}</span>
                        </button>

                        {project.github ? (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-neo btn-neo-ocean btn-neo-sm"
                            data-cursor="OPEN"
                          >
                            <Github size={14} />
                            <span>Source Code</span>
                          </a>
                        ) : (
                          <span className="badge-neo" style={{ fontSize: '0.73rem' }}>
                            Demo: Coming Soon
                          </span>
                        )}

                        {project.referenceUrl && (
                          <a
                            href={project.referenceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-neo btn-neo-sm"
                            data-cursor="OPEN"
                          >
                            <span>{project.referenceLabel || 'View Reference Store'}</span>
                            <ExternalLink size={13} />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </div>
            );
          })}
        </div>
      </div>

      {/* Large / Full-Screen Project Detail Modal */}
      {modalProject && modalProject.themeVariant ? (
        <EcommerceShowcaseModal
          project={modalProject}
          onClose={() => setModalProject(null)}
        />
      ) : (
        <AnimatePresence>
          {modalProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${modalProject.title} Details`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalProject(null)}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 9600,
              background: 'rgba(7, 22, 34, 0.62)',
              backdropFilter: 'blur(12px)',
              WebkitBackdropFilter: 'blur(12px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '1.25rem'
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel"
              style={{
                width: '100%',
                maxWidth: '820px',
                maxHeight: '90vh',
                overflowY: 'auto',
                borderRadius: 'var(--radius-lg)',
                padding: '2rem',
                position: 'relative'
              }}
            >
              <button
                onClick={() => setModalProject(null)}
                className="btn-neo btn-neo-sm"
                aria-label="Close project presentation"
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
                <Layers size={12} />
                <span>{modalProject.category}</span>
              </span>

              <h3
                style={{
                  fontSize: 'clamp(1.6rem, 3vw, 2.2rem)',
                  fontWeight: 800,
                  color: 'var(--text-primary)',
                  marginBottom: '0.35rem',
                  paddingRight: '2.5rem'
                }}
              >
                {modalProject.title}
              </h3>
              <p
                style={{
                  fontSize: '1rem',
                  fontWeight: 700,
                  color: 'var(--ocean-mid)',
                  marginBottom: '1.25rem'
                }}
              >
                {modalProject.subtitle}
              </p>

              <ProjectVisualPreview project={modalProject} />

              <div style={{ marginTop: '1.5rem' }}>
                <h4
                  style={{
                    fontSize: '0.86rem',
                    fontFamily: 'var(--font-mono)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                    color: 'var(--coral)',
                    marginBottom: '0.55rem'
                  }}
                >
                  Overview
                </h4>
                <p style={{ fontSize: '0.98rem', lineHeight: 1.72, marginBottom: '1.35rem' }}>
                  {modalProject.description}
                </p>

                <h4
                  style={{
                    fontSize: '0.86rem',
                    fontFamily: 'var(--font-mono)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                    color: 'var(--coral)',
                    marginBottom: '0.65rem'
                  }}
                >
                  Key Capabilities
                </h4>
                <div
                  className="neo-well"
                  style={{
                    padding: '1.1rem 1.25rem',
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
                    gap: '0.65rem',
                    marginBottom: '1.35rem'
                  }}
                >
                  {modalProject.features.map((feat, idx) => (
                    <div
                      key={idx}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '0.5rem',
                        fontSize: '0.9rem',
                        color: 'var(--text-secondary)'
                      }}
                    >
                      <CheckCircle2
                        size={15}
                        color="var(--coral)"
                        style={{ flexShrink: 0, marginTop: '3px' }}
                      />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: '1rem',
                    paddingTop: '0.75rem',
                    borderTop: '1px solid var(--border-subtle)'
                  }}
                >
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                    {modalProject.tech.map((t) => (
                      <span key={t} className="badge-neo" style={{ fontSize: '0.75rem' }}>
                        {t}
                      </span>
                    ))}
                  </div>

                  {modalProject.github && (
                    <a
                      href={modalProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-neo btn-neo-ocean btn-neo-sm"
                      data-cursor="OPEN"
                    >
                      <Github size={15} />
                      <span>View Repository on GitHub</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
        </AnimatePresence>
      )}
    </section>
  );
}
