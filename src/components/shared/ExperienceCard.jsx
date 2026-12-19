import { useState } from 'react';
import PropTypes from 'prop-types';
import { AnimatePresence, motion } from 'motion/react';
import { Award, Building2, Calendar, ChevronDown, ExternalLink, MapPin } from 'lucide-react';
import Badge from '../ui/Badge';
import Modal from '../ui/Modal';
import { MOTION_DURATION, MOTION_EASE } from '../../lib/motion';

/**
 * Ruled editorial experience row with smooth expandable impact details and hover accent.
 */
const ExperienceCard = ({ item }) => {
  const [expanded, setExpanded] = useState(false);
  const [certOpen, setCertOpen] = useState(false);

  const initials = item.company
    .replace(/[^A-Za-z0-9 ]/g, '')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');

  return (
    <motion.article
      whileHover={{ y: -3 }}
      transition={{ duration: 0.2, ease: MOTION_EASE }}
      className="group relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6 transition-colors duration-200 hover:border-[var(--accent)]"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-[var(--accent)] to-[var(--amber)] transition-transform duration-300 group-hover:scale-x-100"
      />
      <span
        aria-hidden="true"
        className="absolute top-4 bottom-4 left-0 w-[2px] origin-center scale-y-0 rounded-full bg-[var(--accent)] transition-transform duration-200 group-hover:scale-y-100"
      />

      <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex items-start gap-4 min-w-0">
          {item.logo ? (
            <img
              src={item.logo}
              alt={`${item.company} logo`}
              width={44}
              height={44}
              loading="lazy"
              className="h-11 w-11 shrink-0 rounded-lg border border-[var(--border)] object-contain bg-[var(--surface-2)] p-1"
            />
          ) : (
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--accent-soft)] font-mono text-xs font-semibold text-[var(--accent)]">
              {initials || <Building2 className="h-4 w-4" />}
            </div>
          )}

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-display text-2xl leading-tight text-[var(--text)] group-hover:text-[var(--accent)] transition-colors">
                {item.role}
              </h3>
              <Badge tone={item.type === 'Internships' ? 'accent' : 'amber'}>
                {item.type === 'Internships' ? 'Internship' : item.type}
              </Badge>
            </div>
            <p className="mt-1 text-sm font-medium text-[var(--text-muted)]">{item.company}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[var(--text-muted)] shrink-0">
          <span className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--surface-2)] px-2.5 py-1 text-[var(--accent-2)]">
            <Calendar className="h-3.5 w-3.5" />
            {item.startDate} – {item.endDate}
            {item.duration ? ` (${item.duration})` : ''}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--surface-2)] px-2.5 py-1">
            <MapPin className="h-3.5 w-3.5" />
            {item.location} · {item.mode}
          </span>
        </div>
      </div>

      <p className="mt-4 max-w-[70ch] text-sm text-[var(--text-muted)] leading-relaxed">
        {item.summary}
      </p>

      {item.roles?.length > 0 && (
        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          <span className="font-mono text-[11px] text-[var(--text-subtle)] mr-1">Roles:</span>
          {item.roles.map((r) => (
            <Badge key={r} tone="amber">
              {r}
            </Badge>
          ))}
        </div>
      )}

      <div className="mt-4 flex flex-wrap gap-1.5">
        {item.stack.map((tech) => (
          <Badge key={tech}>{tech}</Badge>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent)] hover:underline cursor-pointer"
        >
          {expanded ? 'Hide details' : 'Read details & responsibilities'}
          <ChevronDown
            className={`h-4 w-4 transition-transform duration-200 ${expanded ? 'rotate-180' : ''}`}
          />
        </button>

        <div className="flex flex-wrap items-center gap-3 text-xs">
          {item.links?.certificate ? (
            <a
              href={item.links.certificate}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-md border border-[var(--border)] bg-[var(--surface-2)] px-2.5 py-1 font-mono text-[11px] text-[var(--amber)] hover:border-[var(--accent)]"
            >
              <Award className="h-3.5 w-3.5" />
              Certificate <ExternalLink className="h-3 w-3" />
            </a>
          ) : item.type === 'Internships' ? (
            <button
              type="button"
              onClick={() => setCertOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--surface-2)] px-2.5 py-1 font-mono text-[11px] text-[var(--amber)] transition hover:border-[var(--accent)] cursor-pointer"
            >
              <Award className="h-3.5 w-3.5" />
              Certificate
            </button>
          ) : null}
          {item.links?.project && (
            <a
              href={item.links.project}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[var(--text-muted)] hover:text-[var(--accent)]"
            >
              Project <ExternalLink className="h-3 w-3" />
            </a>
          )}
          {item.links?.website && (
            <a
              href={item.links.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[var(--text-muted)] hover:text-[var(--accent)]"
            >
              Company <ExternalLink className="h-3 w-3" />
            </a>
          )}
        </div>
      </div>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: MOTION_DURATION.normal, ease: MOTION_EASE }}
            className="overflow-hidden"
          >
            <ul className="mt-4 space-y-2 border-t border-[var(--border)] pt-4 text-sm text-[var(--text-muted)] list-disc pl-5">
              {item.highlights.map((bullet, idx) => (
                <li key={idx} className="leading-relaxed">
                  {bullet}
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
      <Modal
        isOpen={certOpen}
        onClose={() => setCertOpen(false)}
        title={`${item.company} · Internship Certificate`}
      >
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-4">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--amber)]">
                {item.startDate} · {item.mode}
              </p>
              <h4 className="mt-1 font-display text-2xl text-[var(--text)]">{item.role}</h4>
              <p className="text-sm text-[var(--text-muted)]">{item.company}</p>
            </div>
            <Award className="h-8 w-8 shrink-0 text-[var(--accent)]" />
          </div>
          <p className="text-sm text-[var(--text-muted)] leading-relaxed">{item.summary}</p>
          <div className="flex flex-wrap gap-1.5">
            {item.stack.map((tech) => (
              <Badge key={tech}>{tech}</Badge>
            ))}
          </div>
        </div>
      </Modal>
    </motion.article>
  );
};

ExperienceCard.propTypes = {
  item: PropTypes.shape({
    id: PropTypes.string.isRequired,
    type: PropTypes.string.isRequired,
    company: PropTypes.string.isRequired,
    role: PropTypes.string.isRequired,
    location: PropTypes.string.isRequired,
    mode: PropTypes.string.isRequired,
    startDate: PropTypes.string.isRequired,
    endDate: PropTypes.string.isRequired,
    duration: PropTypes.string,
    summary: PropTypes.string.isRequired,
    highlights: PropTypes.arrayOf(PropTypes.string).isRequired,
    stack: PropTypes.arrayOf(PropTypes.string).isRequired,
    roles: PropTypes.arrayOf(PropTypes.string),
    links: PropTypes.shape({
      certificate: PropTypes.string,
      project: PropTypes.string,
      website: PropTypes.string,
    }),
    logo: PropTypes.string,
  }).isRequired,
};

export default ExperienceCard;
