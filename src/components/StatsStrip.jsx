import React, { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { metrics } from '../data/portfolio.js';
import { Reveal } from './Reveal.jsx';

function AnimatedCounter({ numeric, prefix, suffix, fallback }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 'some' });
  const [display, setDisplay] = useState(`${prefix}0${suffix}`);

  useEffect(() => {
    if (!inView) return undefined;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setDisplay(fallback);
      return undefined;
    }

    const duration = numeric >= 1000 ? 1250 : 950;
    const start = performance.now();
    let rafId;

    const tick = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(`${prefix}${Math.round(eased * numeric)}${suffix}`);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplay(fallback);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, numeric, prefix, suffix, fallback]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
    </span>
  );
}

export default function StatsStrip() {
  return (
    <section
      aria-label="By the numbers"
      className="relative border-y border-[#2c384e] bg-[#121824] text-[#F8F5EE] ledger-grid-dark"
    >
      <div className="mx-auto max-w-[1340px] px-5 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between py-3.5 border-b border-[#2c384e]">
          <span className="mono-label text-[10px] text-[#D4B578] flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D4B578]" />
            By the Numbers
          </span>
          <span className="mono-label text-[10px] text-[#9aa5b8]">
            Verified Resume Telemetry
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6">
          {metrics.map((metric, idx) => {
            const isLastRowMobile = idx >= metrics.length - 2;
            const isLastRowTablet = idx >= metrics.length - 3;
            const rightBorderMobile = idx % 2 === 0 ? 'border-r' : 'border-r-0';
            const rightBorderTablet =
              (idx + 1) % 3 === 0 ? 'sm:border-r-0' : 'sm:border-r';
            const rightBorderDesktop =
              idx === metrics.length - 1 ? 'lg:border-r-0' : 'lg:border-r';

            return (
              <Reveal
                key={metric.label}
                delay={idx * 0.05}
                y={12}
                className={[
                  'group relative flex flex-col justify-between py-8 lg:py-10 border-[#2c384e] transition-colors hover:bg-[#192233]',
                  idx % 2 === 0 ? 'pr-4 sm:pr-5' : 'pl-4 sm:pl-5',
                  'lg:px-5 lg:first:pl-0 lg:last:pr-0',
                  rightBorderMobile,
                  rightBorderTablet,
                  rightBorderDesktop,
                  isLastRowMobile ? 'border-b-0' : 'border-b',
                  isLastRowTablet ? 'sm:border-b-0' : 'sm:border-b',
                  'lg:border-b-0',
                ].join(' ')}
              >
                <span className="font-display text-5xl sm:text-[54px] leading-none text-[#F8F5EE] group-hover:text-[#D4B578] transition-colors">
                  <AnimatedCounter
                    numeric={metric.numeric}
                    prefix={metric.prefix}
                    suffix={metric.suffix}
                    fallback={metric.value}
                  />
                </span>
                <div className="mt-4">
                  <p className="mono-label text-[10px] text-[#F8F5EE] font-medium">
                    {metric.label}
                  </p>
                  <p className="mt-1.5 text-xs leading-snug text-[#9aa5b8]">
                    {metric.source}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
