import { useState } from 'react';
import PropTypes from 'prop-types';
import Badge from '../ui/Badge';

/**
 * Fixed-aspect browser-style frame (16:9) for project screenshots with skeleton loading and fallback card.
 * Uses `absolute inset-0` inside the aspect box so every project preview maintains identical dimensions.
 */
const ProjectFrame = ({ project, priority = false, className = '' }) => {
  const [loadedId, setLoadedId] = useState(null);
  const [erroredId, setErroredId] = useState(null);

  const projectKey = project?.id ?? project?.title;
  const loaded = loadedId === projectKey;
  const errored = erroredId === projectKey;
  const showImage = Boolean(project.image) && !errored;

  return (
    <div
      className={`group relative overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] transition-colors duration-200 hover:border-[var(--accent)] focus-within:border-[var(--accent)] ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-2 -z-10 rounded-2xl bg-gradient-to-br from-[var(--accent)]/15 via-transparent to-[var(--amber)]/15 opacity-0 blur-xl transition-opacity duration-300 group-hover:opacity-100"
      />
      {/* Minimal browser chrome */}
      <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--surface-2)] px-3.5 py-2">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-[var(--border-strong)]" />
          <span className="h-2 w-2 rounded-full bg-[var(--border-strong)]" />
          <span className="h-2 w-2 rounded-full bg-[var(--border-strong)]" />
        </div>
        <span className="font-mono text-[10px] text-[var(--text-subtle)] truncate max-w-[200px]">
          {project.domainLabel || 'preview'}
        </span>
      </div>

      {/* Fixed 16:9 Viewport */}
      <div className="relative aspect-video w-full overflow-hidden bg-[var(--surface-2)]">
        {showImage ? (
          <>
            {!loaded && (
              <div
                aria-hidden="true"
                className="absolute inset-0 animate-pulse bg-[var(--surface-2)]"
              />
            )}
            <img
              src={project.image}
              alt={`${project.title} preview`}
              width={1200}
              height={675}
              loading={priority ? 'eager' : 'lazy'}
              onLoad={() => setLoadedId(projectKey)}
              onError={() => setErroredId(projectKey)}
              className={`absolute inset-0 h-full w-full object-cover ${project.imagePosition || 'object-top'} transition-all duration-300 group-hover:scale-[1.03] ${
                loaded ? 'opacity-100' : 'opacity-0'
              }`}
            />
          </>
        ) : (
          <div className="absolute inset-0 flex flex-col justify-between bg-[var(--surface-2)] p-5 sm:p-6">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--amber)]">
                {project.number} · Architecture Preview
              </span>
              <span className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-0.5 font-mono text-[10px] text-[var(--accent)]">
                {project.year}
              </span>
            </div>
            <div>
              <p className="font-display text-xl sm:text-2xl text-[var(--text)] leading-snug">
                {project.title}
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {project.tech.slice(0, 4).map((t) => (
                  <Badge key={t}>{t}</Badge>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

ProjectFrame.propTypes = {
  project: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    number: PropTypes.string,
    year: PropTypes.string,
    title: PropTypes.string.isRequired,
    image: PropTypes.string,
    imagePosition: PropTypes.string,
    domainLabel: PropTypes.string,
    tech: PropTypes.arrayOf(PropTypes.string).isRequired,
  }).isRequired,
  priority: PropTypes.bool,
  className: PropTypes.string,
};

export default ProjectFrame;
