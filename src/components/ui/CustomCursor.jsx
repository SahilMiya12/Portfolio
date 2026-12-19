import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { useAnimationSettings } from '../../hooks/useAnimationSettings';

/**
 * Minimal custom cursor ring on desktop fine-pointer devices only.
 * Grows on interactive links and buttons; hidden on touch devices or when animations are off.
 */
const CustomCursor = () => {
  const { animationsEnabled, isReduced } = useAnimationSettings();
  const [visible, setVisible] = useState(false);
  const [hoveringInteractive, setHoveringInteractive] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const x = useSpring(mouseX, { stiffness: 450, damping: 32, mass: 0.4 });
  const y = useSpring(mouseY, { stiffness: 450, damping: 32, mass: 0.4 });

  useEffect(() => {
    if (!animationsEnabled || isReduced) return;
    const isFine = window.matchMedia && window.matchMedia('(pointer: fine)').matches;
    if (!isFine) return;

    const onMove = (e) => {
      setVisible(true);
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      const target = e.target;
      const isInteractive = Boolean(
        target?.closest?.('a, button, [role="button"], input, select, textarea')
      );
      setHoveringInteractive(isInteractive);
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [animationsEnabled, isReduced, mouseX, mouseY]);

  if (!animationsEnabled || isReduced || !visible) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x,
        y,
        translateX: '-50%',
        translateY: '-50%',
      }}
      animate={{
        scale: hoveringInteractive ? 1.7 : 1,
        borderColor: hoveringInteractive ? 'var(--accent)' : 'var(--border-strong)',
      }}
      transition={{ duration: 0.16 }}
      className="pointer-events-none fixed top-0 left-0 z-50 hidden md:block h-6 w-6 rounded-full border border-[var(--border-strong)]"
    />
  );
};

export default CustomCursor;
