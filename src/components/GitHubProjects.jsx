import React, { useRef, useState } from 'react';
import { useGitHubProjects } from '../hooks/useGitHubProjects';
import { portfolioData } from '../data/portfolioData';
import MaskReveal from './MaskReveal';
import TiltCard from './TiltCard';
import { SkeletonCard } from './Skeleton';
import {
  Github,
  Star,
  GitFork,
  Code2,
  Calendar,
  AlertCircle,
  FolderGit2,
  RefreshCw,
  ExternalLink
} from 'lucide-react';

const FILTER_TABS = ['All', 'AI / ML', 'Full Stack', 'Frontend', 'Python', 'JavaScript'];

export default function GitHubProjects() {
  const { personal } = portfolioData;
  const {
    filteredProjects,
    loading,
    refreshing,
    error,
    activeFilter,
    setActiveFilter,
    refresh,
    lastUpdated
  } = useGitHubProjects(personal.githubUsername);

  // Pull-to-refresh touch state (non-intrusive to normal scroll)
  const [pullDistance, setPullDistance] = useState(0);
  const touchStartYRef = useRef(null);

  const handleTouchStart = (e) => {
    if (e.touches.length === 1) {
      touchStartYRef.current = e.touches[0].clientY;
    }
  };

  const handleTouchMove = (e) => {
    if (touchStartYRef.current === null || refreshing || loading) return;
    const delta = e.touches[0].clientY - touchStartYRef.current;
    // Only engage pull indicator if pulling downward intentionally (> 24px)
    if (delta > 24 && window.scrollY >= 0) {
      setPullDistance(Math.min(delta - 24, 72));
    }
  };

  const handleTouchEnd = () => {
    if (pullDistance >= 52 && !refreshing) {
      refresh();
    }
    setPullDistance(0);
    touchStartYRef.current = null;
  };

  const formatDate = (isoString) => {
    if (!isoString) return '';
    const date = new Date(isoString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      year: 'numeric'
    });
  };

  return (
    <section
      id="github-projects"
      className="section"
      style={{ paddingTop: '2.5rem' }}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <div className="container">
        {/* Pull-to-Refresh Indicator */}
        {(pullDistance > 0 || refreshing) && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              marginBottom: '1rem',
              padding: '0.45rem 1rem',
              borderRadius: 'var(--radius-full)',
              background: 'var(--bg-surface)',
              boxShadow: 'var(--neo-shadow-sm)',
              width: 'fit-content',
              marginLeft: 'auto',
              marginRight: 'auto',
              fontSize: '0.8rem',
              fontFamily: 'var(--font-mono)',
              color: 'var(--ocean-mid)',
              transform: `translateY(${Math.min(pullDistance * 0.25, 14)}px)`,
              transition: 'transform 0.15s ease'
            }}
            aria-live="polite"
          >
            <RefreshCw size={14} className={refreshing ? 'animate-spin' : ''} color="var(--coral)" />
            <span>
              {refreshing
                ? 'Refreshing repositories...'
                : pullDistance >= 52
                ? 'Release to refresh'
                : 'Pull to refresh'}
            </span>
          </div>
        )}

        {/* Header Card */}
        <MaskReveal>
          <div
            className="neo-card"
            style={{
              padding: '1.6rem 1.85rem',
              marginBottom: '1.75rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '1rem'
            }}
          >
            <div>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  fontSize: '0.76rem',
                  fontFamily: 'var(--font-mono)',
                  fontWeight: 700,
                  color: 'var(--ocean-mid)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.04em',
                  marginBottom: '0.25rem'
                }}
              >
                <Github size={14} />
                <span>Live Sync • @{personal.githubUsername}</span>
                {lastUpdated && (
                  <span style={{ color: 'var(--text-dim)', fontWeight: 500 }}>
                    • Updated {lastUpdated.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                )}
              </div>
              <h3 style={{ fontSize: '1.45rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                GitHub Repositories
              </h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                Public repositories synced directly from GitHub. Pull down on touch or click Refresh to update.
              </p>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
              <button
                onClick={refresh}
                disabled={refreshing || loading}
                className="btn-neo btn-neo-sm"
                aria-label="Refresh GitHub repositories"
              >
                <RefreshCw size={14} className={refreshing ? 'animate-spin' : ''} />
                <span>{refreshing ? 'Syncing...' : 'Refresh'}</span>
              </button>

              <a
                href={personal.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-neo btn-neo-ocean btn-neo-sm"
              >
                <Github size={14} />
                <span>@{personal.githubUsername}</span>
                <ExternalLink size={12} />
              </a>
            </div>
          </div>
        </MaskReveal>

        {/* Filter Tabs */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            marginBottom: '1.75rem',
            overflowX: 'auto',
            paddingBottom: '0.4rem',
            WebkitOverflowScrolling: 'touch'
          }}
        >
          {FILTER_TABS.map((tab) => {
            const isActive = activeFilter === tab;
            return (
              <button
                key={tab}
                onClick={() => setActiveFilter(tab)}
                className={`btn-neo btn-neo-sm ${isActive ? 'btn-neo-coral' : ''}`}
                style={{ whiteSpace: 'nowrap' }}
              >
                <span>{tab}</span>
              </button>
            );
          })}
        </div>

        {/* Skeleton Loading State */}
        {(loading || refreshing) && (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 290px), 1fr))',
              gap: '1.25rem'
            }}
          >
            {[1, 2, 3].map((idx) => (
              <SkeletonCard key={idx} height="220px" />
            ))}
          </div>
        )}

        {/* Error State with Retry */}
        {!loading && !refreshing && error && (
          <div
            className="neo-card"
            style={{
              padding: '2rem',
              textAlign: 'center',
              maxWidth: '520px',
              margin: '0 auto'
            }}
          >
            <AlertCircle size={30} color="var(--coral)" style={{ margin: '0 auto 0.75rem' }} />
            <h4 style={{ fontSize: '1.1rem', color: 'var(--text-primary)', marginBottom: '0.35rem' }}>
              Unable to reach GitHub right now
            </h4>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
              {error}. You can retry fetching or view repositories directly on GitHub.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
              <button onClick={refresh} className="btn-neo btn-neo-coral btn-neo-sm">
                <RefreshCw size={14} />
                <span>Retry</span>
              </button>
              <a
                href={personal.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-neo btn-neo-sm"
              >
                <Github size={14} />
                <span>Open GitHub</span>
              </a>
            </div>
          </div>
        )}

        {/* Loaded Repositories */}
        {!loading && !refreshing && !error && filteredProjects.length > 0 && (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 290px), 1fr))',
              gap: '1.25rem'
            }}
          >
            {filteredProjects.map((repo) => (
              <TiltCard
                key={repo.id}
                className="neo-card"
                maxTilt={4}
                style={{
                  padding: '1.4rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between'
                }}
              >
                <div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: '0.75rem'
                    }}
                  >
                    <span className="badge-neo" style={{ fontSize: '0.74rem', color: 'var(--ocean-mid)' }}>
                      <Code2 size={13} />
                      <span>{repo.language}</span>
                    </span>

                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.75rem',
                        fontSize: '0.78rem',
                        fontFamily: 'var(--font-mono)',
                        color: 'var(--text-muted)'
                      }}
                    >
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                        <Star size={13} color="var(--coral)" />
                        <span>{repo.stars}</span>
                      </span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                        <GitFork size={13} />
                        <span>{repo.forks}</span>
                      </span>
                    </div>
                  </div>

                  <h4
                    style={{
                      fontSize: '1.12rem',
                      fontWeight: 800,
                      color: 'var(--text-primary)',
                      marginBottom: '0.35rem',
                      wordBreak: 'break-word'
                    }}
                  >
                    {repo.name}
                  </h4>

                  <p
                    style={{
                      fontSize: '0.86rem',
                      lineHeight: 1.58,
                      color: 'var(--text-muted)',
                      marginBottom: '0.9rem'
                    }}
                  >
                    {repo.description}
                  </p>

                  {repo.topics && repo.topics.length > 0 && (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginBottom: '0.9rem' }}>
                      {repo.topics.slice(0, 4).map((topic, tIdx) => (
                        <span
                          key={tIdx}
                          className="badge-neo"
                          style={{ fontSize: '0.7rem', padding: '0.14rem 0.5rem' }}
                        >
                          #{topic}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div
                  style={{
                    paddingTop: '0.85rem',
                    borderTop: '1px solid var(--border-subtle)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: '0.5rem'
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      fontSize: '0.74rem',
                      color: 'var(--text-dim)',
                      fontFamily: 'var(--font-mono)'
                    }}
                  >
                    <Calendar size={12} />
                    <span>{formatDate(repo.updatedAt)}</span>
                  </div>

                  <a
                    href={repo.htmlUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-neo btn-neo-sm"
                    style={{ padding: '0.35rem 0.8rem', fontSize: '0.78rem' }}
                  >
                    <Github size={13} />
                    <span>Code</span>
                  </a>
                </div>
              </TiltCard>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!loading && !refreshing && !error && filteredProjects.length === 0 && (
          <div
            className="neo-card"
            style={{
              padding: '2rem',
              textAlign: 'center',
              maxWidth: '420px',
              margin: '0 auto'
            }}
          >
            <FolderGit2 size={30} color="var(--coral)" style={{ margin: '0 auto 0.6rem' }} />
            <h4 style={{ fontSize: '1.05rem', color: 'var(--text-primary)', marginBottom: '0.25rem' }}>
              No repositories in this category
            </h4>
            <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>
              Select "All" or browse directly on GitHub.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
