import PropTypes from 'prop-types';
import { motion } from 'motion/react';
import {
  ENABLE_VIEW_REVEAL,
  VIEWPORT_CONFIG,
  clipReveal,
  fadeIn,
  fadeUp,
  scaleIn,
  slideLeft,
  slideRight,
} from '../../lib/motion';
import { useAnimationSettings } from '../../hooks/useAnimationSettings';

const VARIANT_BUILDERS = {
  fadeUp,
  fadeIn,
  scaleIn,
  slideLeft,
  slideRight,
  clipReveal,
};

/**
 * Play-once viewport reveal supporting multiple editorial variants.
 * Respects the footer Animation On/Off toggle and shortens distances for prefers-reduced-motion.
 */
const Reveal = ({
  children,
  variant = 'fadeUp',
  delay = 0,
  immediate = false,
  className = '',
}) => {
  const { animationsEnabled, isReduced } = useAnimationSettings();

  if (!ENABLE_VIEW_REVEAL || !animationsEnabled) {
    return <div className={className}>{children}</div>;
  }

  const builder = VARIANT_BUILDERS[variant] || fadeUp;
  const variants = builder(isReduced, delay);

  if (immediate) {
    return (
      <motion.div initial="hidden" animate="visible" variants={variants} className={className}>
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_CONFIG}
      variants={variants}
      className={className}
    >
      {children}
    </motion.div>
  );
};

Reveal.propTypes = {
  children: PropTypes.node.isRequired,
  variant: PropTypes.oneOf(['fadeUp', 'fadeIn', 'scaleIn', 'slideLeft', 'slideRight', 'clipReveal']),
  delay: PropTypes.number,
  immediate: PropTypes.bool,
  className: PropTypes.string,
};

export default Reveal;
