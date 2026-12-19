/**
 * Centralized editorial motion tokens.
 * Shared cubic-bezier(0.22, 1, 0.36, 1) easing, 200/450/800ms durations, 75ms stagger.
 * Uses transform, opacity, and clip-path only for 60fps performance.
 */

export const ENABLE_VIEW_REVEAL = true;

export const MOTION_EASE = [0.22, 1, 0.36, 1];

export const MOTION_DURATION = {
  fast: 0.2,
  base: 0.45,
  slow: 0.8,
};

export const STAGGER_DELAY = 0.075;

export const VIEWPORT_CONFIG = {
  once: true,
  amount: 'some',
};

export const getMotionTiming = (isReduced) => ({
  distance: isReduced ? 8 : 22,
  fast: isReduced ? 0.14 : MOTION_DURATION.fast,
  base: isReduced ? 0.24 : MOTION_DURATION.base,
  slow: isReduced ? 0.36 : MOTION_DURATION.slow,
  stagger: isReduced ? 0.035 : STAGGER_DELAY,
});

export const fadeUp = (isReduced = false, delay = 0) => {
  const t = getMotionTiming(isReduced);
  return {
    hidden: { opacity: 0, y: t.distance },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: t.base, delay, ease: MOTION_EASE },
    },
  };
};

export const fadeIn = (isReduced = false, delay = 0) => {
  const t = getMotionTiming(isReduced);
  return {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: t.base, delay, ease: MOTION_EASE },
    },
  };
};

export const scaleIn = (isReduced = false, delay = 0) => {
  const t = getMotionTiming(isReduced);
  return {
    hidden: { opacity: 0, scale: isReduced ? 0.98 : 0.94 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: t.base, delay, ease: MOTION_EASE },
    },
  };
};

export const slideLeft = (isReduced = false, delay = 0) => {
  const t = getMotionTiming(isReduced);
  return {
    hidden: { opacity: 0, x: t.distance },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: t.base, delay, ease: MOTION_EASE },
    },
  };
};

export const slideRight = (isReduced = false, delay = 0) => {
  const t = getMotionTiming(isReduced);
  return {
    hidden: { opacity: 0, x: -t.distance },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: t.base, delay, ease: MOTION_EASE },
    },
  };
};

export const maskReveal = (isReduced = false, delay = 0) => {
  const t = getMotionTiming(isReduced);
  return {
    hidden: { opacity: 0, y: isReduced ? '20%' : '100%' },
    visible: {
      opacity: 1,
      y: '0%',
      transition: { duration: t.slow, delay, ease: MOTION_EASE },
    },
  };
};

export const lineReveal = (isReduced = false, delay = 0) => {
  const t = getMotionTiming(isReduced);
  return {
    hidden: { scaleX: 0, opacity: 0 },
    visible: {
      scaleX: 1,
      opacity: 1,
      transition: { duration: t.slow, delay, ease: MOTION_EASE },
    },
  };
};

export const clipReveal = (isReduced = false, delay = 0) => {
  const t = getMotionTiming(isReduced);
  return {
    hidden: isReduced
      ? { opacity: 0 }
      : { opacity: 0, clipPath: 'inset(0 0 14% 0 round 12px)', scale: 0.98 },
    visible: {
      opacity: 1,
      clipPath: 'inset(0 0 0% 0 round 12px)',
      scale: 1,
      transition: { duration: t.slow, delay, ease: MOTION_EASE },
    },
  };
};

export const staggerContainer = (isReduced = false) => {
  const t = getMotionTiming(isReduced);
  return {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: t.stagger, delayChildren: 0.04 },
    },
  };
};

export const listStagger = staggerContainer(false);
export const listItem = fadeUp(false);
export const heroItem = fadeUp(false);

export const pageTransition = {
  initial: { opacity: 0, y: 12 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: MOTION_DURATION.base, ease: MOTION_EASE },
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: { duration: MOTION_DURATION.fast, ease: MOTION_EASE },
  },
};
