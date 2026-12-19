import PropTypes from 'prop-types';
import { motion } from 'motion/react';
import { useAnimationSettings } from '../../hooks/useAnimationSettings';

/**
 * Continuous edge-faded horizontal marquee ticker that respects user animation preferences.
 */
const KineticTicker = ({
  items,
  direction = 'left',
  duration = 28,
  dotColor = 'var(--accent)',
  className = '',
}) => {
  const { animationsEnabled } = useAnimationSettings();
  const animateX = direction === 'right' ? ['-50%', '0%'] : ['0%', '-50%'];

  return (
    <div
      className={`overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_7%,black_93%,transparent)] ${className}`}
    >
      <div className="flex w-max">
        <motion.div
          className="flex shrink-0 items-center gap-3 pr-3"
          animate={animationsEnabled ? { x: animateX } : undefined}
          transition={
            animationsEnabled
              ? { duration, repeat: Infinity, ease: 'linear' }
              : undefined
          }
        >
          {[...items, ...items].map((item, idx) => {
            const label = typeof item === 'string' ? item : item.label;
            const sub = typeof item === 'string' ? null : item.sub;
            return (
              <span
                key={`${label}-${idx}`}
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 font-mono text-[11px] text-[var(--text-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text)]"
              >
                <span
                  className="h-1.5 w-1.5 shrink-0 rounded-full"
                  style={{ backgroundColor: dotColor }}
                />
                <span className="text-[var(--text)]">{label}</span>
                {sub && <span className="text-[10px] text-[var(--text-subtle)]">{sub}</span>}
              </span>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
};

KineticTicker.propTypes = {
  items: PropTypes.arrayOf(
    PropTypes.oneOfType([
      PropTypes.string,
      PropTypes.shape({
        label: PropTypes.string.isRequired,
        sub: PropTypes.string,
      }),
    ])
  ).isRequired,
  direction: PropTypes.oneOf(['left', 'right']),
  duration: PropTypes.number,
  dotColor: PropTypes.string,
  className: PropTypes.string,
};

export default KineticTicker;
