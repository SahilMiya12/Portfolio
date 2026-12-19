import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { PROFILE } from '../../data/about';
import { MOTION_EASE } from '../../lib/motion';
import BrandLogo from './BrandLogo';
import { useAnimationSettings } from '../../hooks/useAnimationSettings';

/**
 * First-visit-only intro preloader (< 1.1s, skippable, never shown again in the same session).
 */
const Preloader = () => {
  const { animationsEnabled } = useAnimationSettings();
  const [show, setShow] = useState(() => {
    if (typeof window === 'undefined') return false;
    try {
      return !sessionStorage.getItem('intro-seen');
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (!show) return;
    try {
      sessionStorage.setItem('intro-seen', '1');
    } catch {
      // Ignore storage errors
    }

    const timer = setTimeout(() => setShow(false), animationsEnabled ? 950 : 250);
    const onKeyDown = (e) => {
      if (e.key === 'Escape' || e.key === 'Enter') setShow(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [show, animationsEnabled]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          role="status"
          aria-label="Loading portfolio"
          onClick={() => setShow(false)}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: MOTION_EASE }}
          className="fixed inset-0 z-[100] flex cursor-pointer flex-col items-center justify-center bg-[var(--bg)] px-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.86 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: MOTION_EASE }}
            className="flex flex-col items-center gap-4"
          >
            <BrandLogo size="lg" />
            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.15, ease: MOTION_EASE }}
              className="font-mono text-xs uppercase tracking-widest text-[var(--text-muted)]"
            >
              {PROFILE.name}
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;
