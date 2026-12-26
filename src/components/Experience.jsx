import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { experience } from '../data/portfolio.js';
import SectionHeader from './SectionHeader.jsx';
import { Reveal } from './Reveal.jsx';

export default function Experience() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.78', 'end 0.45'],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="experience"
      className="relative mx-auto max-w-[1340px] px-5 sm:px-8 lg:px-12 py-12 sm:py-14 lg:py-16"
    >
      <SectionHeader
        index="04"
        label="Work Experience"
        title="Career"
        italicWord="Ledger"
        meta={`0${experience.length} Roles`}
      />

      <div ref={containerRef} className="relative">
        <div
          aria-hidden="true"
          className="hidden lg:block absolute left-3 top-2 bottom-2 w-px bg-[#DDD8CE]"
        >
          <motion.div
            style={{ scaleY: lineScaleY }}
            className="h-full w-full origin-top bg-[#1E3A6E]"
          />
        </div>

        <div className="space-y-8 lg:pl-10">
          {experience.map((job, idx) => (
            <Reveal key={job.company} delay={idx * 0.08} y={16}>
              <article className="folio-corners relative border border-[#DDD8CE] bg-[#FDFCFA] p-6 sm:p-8 shadow-sm hover:shadow-[0_20px_50px_-24px_rgba(30,58,110,0.16)] transition-shadow">
                <span
                  aria-hidden="true"
                  className="hidden lg:flex absolute -left-[34px] top-9 h-3 w-3 items-center justify-center rounded-full bg-[#FDFCFA] border-2 border-[#1E3A6E]"
                >
                  {job.status === 'Current' && (
                    <span className="h-1.5 w-1.5 rounded-full bg-[#9B7E46] animate-pulse" />
                  )}
                </span>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  <div className="lg:col-span-3">
                    <span className="mono-label text-[10px] text-[#9B7E46] font-semibold block mb-1">
                      ENTRY {job.index}
                    </span>
                    <p className="mono-label text-[11px] text-[#161614] font-medium tabular-nums">
                      {job.period}
                    </p>
                    <div className="mt-3 inline-flex items-center gap-2 border border-[#1E3A6E]/25 bg-[#EDF1F8] px-2.5 py-0.5">
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          job.status === 'Current'
                            ? 'bg-[#1E3A6E] animate-pulse'
                            : 'bg-[#6F6A60]'
                        }`}
                      />
                      <span className="mono-label text-[9.5px] text-[#1E3A6E]">
                        {job.status}
                      </span>
                    </div>
                  </div>

                  <div className="lg:col-span-3">
                    <h3 className="font-display text-3xl leading-[1.04] text-[#161614]">
                      {job.role}
                    </h3>
                    <p className="mt-2 text-sm font-semibold text-[#1E3A6E]">
                      {job.company}
                    </p>
                    {job.location && (
                      <p className="mt-0.5 text-xs text-[#6F6A60]">
                        {job.location}
                      </p>
                    )}

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {job.tags.map((tag) => (
                        <span
                          key={tag}
                          className="inline-block border border-[#9B7E46]/40 bg-[#F6F1E6] px-2 py-0.5 mono-label text-[9.5px] text-[#4F4B44]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="lg:col-span-6">
                    <ul className="space-y-3">
                      {job.bullets.map((bullet, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-3 text-sm sm:text-[15px] leading-relaxed text-[#4F4B44]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2.5 h-px w-3 shrink-0 bg-[#1E3A6E]"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
