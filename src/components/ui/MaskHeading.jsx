import PropTypes from 'prop-types';
import { motion } from 'motion/react';
import { ENABLE_VIEW_REVEAL, VIEWPORT_CONFIG, maskReveal } from '../../lib/motion';
import { useAnimationSettings } from '../../hooks/useAnimationSettings';

/**
 * Editorial mask-reveal heading where text slides up from behind a clipped container.
 */
const MaskHeading = ({ as = 'h2', children, className = '', delay = 0, immediate = false }) => {
  const { animationsEnabled, isReduced } = useAnimationSettings();
  const Tag = as;

  if (!ENABLE_VIEW_REVEAL || !animationsEnabled) {
    return <Tag className={className}>{children}</Tag>;
  }

  const variants = maskReveal(isReduced, delay);

  return (
    <Tag className={`overflow-hidden ${className}`}>
      <motion.span
        className="inline-block"
        initial="hidden"
        {...(immediate
          ? { animate: 'visible' }
          : { whileInView: 'visible', viewport: VIEWPORT_CONFIG })}
        variants={variants}
      >
        {children}
      </motion.span>
    </Tag>
  );
};

MaskHeading.propTypes = {
  as: PropTypes.oneOf(['h1', 'h2', 'h3', 'span', 'p']),
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  delay: PropTypes.number,
  immediate: PropTypes.bool,
};

export default MaskHeading;
