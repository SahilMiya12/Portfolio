import PropTypes from 'prop-types';

const TONE_CLASSES = {
  default: 'border-[var(--border)] bg-[var(--surface-2)] text-[var(--text-muted)]',
  accent: 'border-[var(--accent)]/35 bg-[var(--accent-soft)] text-[var(--accent)]',
  amber: 'border-[var(--accent-2)]/35 bg-[var(--accent-2-soft)] text-[var(--accent-2)]',
};

/**
 * Editorial mono/sans tag for tech stacks, dates, and status labels.
 */
const Badge = ({ children, tone = 'default', className = '' }) => (
  <span
    className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-0.5 font-mono text-[11px] font-medium ${TONE_CLASSES[tone] || TONE_CLASSES.default} ${className}`}
  >
    {children}
  </span>
);

Badge.propTypes = {
  children: PropTypes.node.isRequired,
  tone: PropTypes.oneOf(['default', 'accent', 'amber']),
  className: PropTypes.string,
};

export default Badge;
