import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function BlueprintCursor() {
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [down, setDown] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const smoothX = useSpring(mouseX, { stiffness: 460, damping: 36, mass: 0.35 });
  const smoothY = useSpring(mouseY, { stiffness: 460, damping: 36, mass: 0.35 });

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const isFine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFine || reduced) return undefined;

    const onMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);
      const target = e.target;
      const interactive =
        target &&
        typeof target.closest === 'function' &&
        target.closest('a, button, [role="button"], input');
      setHovering(Boolean(interactive));
    };

    const onLeave = () => setVisible(false);
    const onDown = () => setDown(true);
    const onUp = () => setDown(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);

    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
    };
  }, [mouseX, mouseY]);

  if (!visible) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="blueprint-cursor pointer-events-none fixed top-0 left-0 z-[110] -translate-x-1/2 -translate-y-1/2"
      style={{ x: smoothX, y: smoothY }}
    >
      <motion.div
        animate={{
          width: hovering ? 38 : 16,
          height: hovering ? 38 : 16,
          scale: down ? 0.82 : 1,
          borderColor: hovering ? '#9B7E46' : '#1E3A6E',
          backgroundColor: hovering ? 'rgba(30,58,110,0.08)' : 'transparent',
        }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        className="flex items-center justify-center rounded-full border"
      >
        <span
          className={`block rounded-full transition-all duration-200 ${
            hovering ? 'h-1.5 w-1.5 bg-[#9B7E46]' : 'h-1 w-1 bg-[#1E3A6E]'
          }`}
        />
      </motion.div>
    </motion.div>
  );
}
