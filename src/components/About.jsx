import React from 'react';
import { motion } from 'framer-motion';
import { about } from '../data/portfolio.js';
import SectionHeader from './SectionHeader.jsx';
import SignalExplorer from './SignalExplorer.jsx';
import { Reveal } from './Reveal.jsx';

export default function About() {
  return (
    <section
      id="about"
      className="relative mx-auto max-w-[1340px] px-5 sm:px-8 lg:px-12 py-12 sm:py-14 lg:py-16"
    >
      <SectionHeader
        index="01"
        label="About"
        title="Executive"
        italicWord="Summary"
        meta="Profile & Signal"
      />

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-center">
        <Reveal className="lg:col-span-6">
          <h3 className="font-display text-3xl sm:text-4xl md:text-[42px] leading-[1.08] text-[#161614] mb-5">
            Technology is the starting point.{' '}
            <span className="italic text-[#1E3A6E]">
              Dependable engineering is the point.
            </span>
          </h3>
          <div className="space-y-3.5 text-[15px] sm:text-[15.5px] leading-[1.68] text-[#4F4B44] max-w-[58ch]">
            {about.paragraphs.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-7 grid grid-cols-2 sm:grid-cols-4 border border-[#DDD8CE] bg-[#FDFCFA] shadow-sm">
            {about.workflow.map((wf, idx) => (
              <motion.div
                key={wf.step}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -2 }}
                className="group p-4 border-b sm:border-b-0 border-r border-[#DDD8CE] last:border-r-0 [&:nth-child(2)]:border-r-0 sm:[&:nth-child(2)]:border-r transition-colors hover:bg-[#1E3A6E] hover:text-white"
              >
                <span className="mono-label text-[10px] text-[#9B7E46] group-hover:text-[#F8F5EE]">
                  {wf.step}
                </span>
                <p className="mt-1.5 font-display text-2xl leading-none text-[#161614] group-hover:text-white">
                  {wf.name}
                </p>
                <p className="mt-1.5 text-[11px] leading-snug text-[#6F6A60] group-hover:text-[#E2E8F0]">
                  {wf.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-6">
          <SignalExplorer />
        </Reveal>
      </div>
    </section>
  );
}
