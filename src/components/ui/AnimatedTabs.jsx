import PropTypes from 'prop-types';
import { motion } from 'motion/react';
import { MOTION_DURATION, MOTION_EASE } from '../../lib/motion';

/**
 * Accessible tab / filter strip with shared layoutId sliding pill indicator.
 */
const AnimatedTabs = ({ items, activeId, onChange, layoutId, ariaLabel }) => (
  <div
    role="tablist"
    aria-label={ariaLabel}
    className="inline-flex flex-wrap gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-1"
  >
    {items.map((item) => {
      const isActive = activeId === item.id;
      return (
        <button
          key={item.id}
          type="button"
          role="tab"
          aria-selected={isActive}
          onClick={() => onChange(item.id)}
          className={`relative rounded-md px-3.5 py-1.5 font-mono text-xs transition-colors duration-150 cursor-pointer ${
            isActive
              ? 'text-[var(--accent-contrast)] font-medium'
              : 'text-[var(--text-muted)] hover:text-[var(--text)]'
          }`}
        >
          {isActive && (
            <motion.span
              layoutId={layoutId}
              transition={{ duration: MOTION_DURATION.fast, ease: MOTION_EASE }}
              className="absolute inset-0 rounded-md bg-[var(--accent)]"
            />
          )}
          <span className="relative z-10">{item.label}</span>
        </button>
      );
    })}
  </div>
);

AnimatedTabs.propTypes = {
  items: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
    })
  ).isRequired,
  activeId: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  layoutId: PropTypes.string.isRequired,
  ariaLabel: PropTypes.string.isRequired,
};

export default AnimatedTabs;
