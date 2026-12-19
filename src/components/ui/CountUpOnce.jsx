import { useEffect, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import { useInView } from 'motion/react';
import { useAnimationSettings } from '../../hooks/useAnimationSettings';

/**
 * Counts up once when visible. Respects the in-app animation toggle.
 */
const CountUpOnce = ({ target, suffix = '', duration = 700 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 'some' });
  const { animationsEnabled, isReduced } = useAnimationSettings();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView || !animationsEnabled || typeof target !== 'number') return;

    let frameId;
    const totalMs = isReduced ? Math.min(duration, 320) : duration;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / totalMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };
    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, target, duration, animationsEnabled, isReduced]);

  const value = !animationsEnabled ? target : count;

  return (
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  );
};

CountUpOnce.propTypes = {
  target: PropTypes.number.isRequired,
  suffix: PropTypes.string,
  duration: PropTypes.number,
};

export default CountUpOnce;
