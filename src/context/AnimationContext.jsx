import { useCallback, useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { AnimationContext } from './animationContextValue';

const getInitialEnabled = () => {
  if (typeof window === 'undefined') return true;
  try {
    const stored = localStorage.getItem('animations-enabled');
    if (stored === 'false') return false;
  } catch {
    // Ignore storage errors
  }
  return true;
};

export const AnimationProvider = ({ children }) => {
  const [animationsEnabled, setAnimationsEnabled] = useState(getInitialEnabled);
  const [isReduced, setIsReduced] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (!window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e) => setIsReduced(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const toggleAnimations = useCallback(() => {
    setAnimationsEnabled((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('animations-enabled', String(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  return (
    <AnimationContext.Provider value={{ animationsEnabled, toggleAnimations, isReduced }}>
      {children}
    </AnimationContext.Provider>
  );
};

AnimationProvider.propTypes = {
  children: PropTypes.node.isRequired,
};
