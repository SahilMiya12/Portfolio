import PropTypes from 'prop-types';

/**
 * Static ruled vertical timeline (no scroll-triggered or draw-on-scroll animation).
 */
export const Timeline = ({ children, className = '' }) => (
  <div className={`relative pl-6 sm:pl-9 space-y-6 ${className}`}>
    <div
      aria-hidden="true"
      className="absolute top-2 bottom-2 left-2 sm:left-3.5 w-px bg-[var(--border-strong)]"
    />
    {children}
  </div>
);

Timeline.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
};

export const TimelineItem = ({ active = false, children }) => (
  <div className="relative min-w-0">
    <span
      aria-hidden="true"
      className={`absolute -left-[21px] sm:-left-[27px] top-6 flex h-3 w-3 items-center justify-center rounded-full border ${
        active
          ? 'border-[var(--accent)] bg-[var(--accent)]'
          : 'border-[var(--border-strong)] bg-[var(--bg)]'
      }`}
    />
    {children}
  </div>
);

TimelineItem.propTypes = {
  active: PropTypes.bool,
  children: PropTypes.node.isRequired,
};
