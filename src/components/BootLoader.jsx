import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * Simple, clean 3-second editorial intro centered purely on "Pawan Paliwal".
 */
export default function BootLoader({ onComplete }) {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const duration = 3000;
    const start = performance.now();
    let rafId;

    const tick = (now) => {
      const elapsed = now - start;
      const pct = Math.min(1, elapsed / duration);
      setProgress(Math.round(pct * 100));

      if (pct < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setVisible(false);
          onComplete?.();
        }, 120);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete]);

  const handleSkip = () => {
    setVisible(false);
    onComplete?.();
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-label="Loading Pawan Paliwal portfolio"
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
          onClick={handleSkip}
          className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-[#F8F5EE] ledger-grid text-[#161614] px-6 cursor-pointer select-none"
        >
          {/* Minimal centered editorial name reveal */}
          <div className="flex flex-col items-center text-center w-full max-w-2xl">
            <motion.span
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="mono-label text-[10px] tracking-[0.26em] text-[#9B7E46] mb-5"
            >
              Software Engineer
            </motion.span>

            <h1 className="font-display text-[clamp(3.1rem,9vw,6.8rem)] leading-[0.94] tracking-[-0.02em] text-[#161614] overflow-hidden">
              <motion.span
                className="inline-block"
                initial={{ y: '110%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.85, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              >
                Pawan{' '}
                <span className="italic text-[#1E3A6E]">Paliwal</span>
                <span className="text-[#9B7E46]">.</span>
              </motion.span>
            </h1>

            {/* Crisp hairline Navy → Brass progress rule */}
            <div className="mt-9 w-full max-w-xs sm:max-w-sm">
              <div className="relative h-[1.5px] w-full bg-[#DDD8CE] overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#1E3A6E] via-[#1E3A6E] to-[#9B7E46] transition-[width] duration-75"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <div className="mt-3 flex items-center justify-between mono-label text-[10px] text-[#6F6A60]">
                <span>Portfolio · 2026</span>
                <span className="tabular-nums text-[#1E3A6E] font-medium">
                  {String(progress).padStart(3, '0')}%
                </span>
              </div>
            </div>
          </div>

          <span className="absolute bottom-7 mono-label text-[9.5px] text-[#6F6A60]/75 tracking-[0.2em]">
            Click anywhere to skip
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
