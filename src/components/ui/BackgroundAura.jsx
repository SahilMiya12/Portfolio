import { motion } from 'motion/react';
import { useAnimationSettings } from '../../hooks/useAnimationSettings';

/**
 * Subtle ambient violet & amber background orbs across all pages.
 * Respects the footer Animations On/Off toggle.
 */
const BackgroundAura = () => {
  const { animationsEnabled } = useAnimationSettings();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <motion.div
        animate={
          animationsEnabled
            ? {
                x: [0, 36, -20, 0],
                y: [0, 28, -16, 0],
                scale: [1, 1.08, 0.96, 1],
              }
            : undefined
        }
        transition={
          animationsEnabled
            ? { duration: 18, repeat: Infinity, ease: 'easeInOut' }
            : undefined
        }
        className="absolute -top-32 -left-24 h-[380px] w-[380px] rounded-full bg-[var(--accent)]/10 blur-3xl"
      />
      <motion.div
        animate={
          animationsEnabled
            ? {
                x: [0, -32, 24, 0],
                y: [0, -24, 20, 0],
                scale: [1, 0.94, 1.06, 1],
              }
            : undefined
        }
        transition={
          animationsEnabled
            ? { duration: 22, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }
            : undefined
        }
        className="absolute top-1/3 -right-28 h-[360px] w-[360px] rounded-full bg-[var(--amber)]/10 blur-3xl"
      />
      <motion.div
        animate={
          animationsEnabled
            ? {
                x: [0, 24, -18, 0],
                y: [0, -20, 14, 0],
              }
            : undefined
        }
        transition={
          animationsEnabled
            ? { duration: 24, repeat: Infinity, ease: 'easeInOut', delay: 3 }
            : undefined
        }
        className="absolute -bottom-32 left-1/3 h-[340px] w-[340px] rounded-full bg-[var(--accent)]/8 blur-3xl"
      />
    </div>
  );
};

export default BackgroundAura;
