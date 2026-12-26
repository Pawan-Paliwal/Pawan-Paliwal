import React from 'react';
import { motion } from 'framer-motion';
import { HairlineRule, Reveal } from './Reveal.jsx';

export default function SectionHeader({ index, label, title, italicWord, meta }) {
  return (
    <div className="mb-8 md:mb-10">
      <HairlineRule className="bg-[#BDB6A8]" />
      <Reveal className="pt-4 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-3 mono-label text-[11px]">
            <span className="text-[#1E3A6E] font-semibold">{index}</span>
            <span aria-hidden="true" className="h-px w-6 bg-[#9B7E46]" />
            <span className="text-[#9B7E46] font-medium">{label}</span>
          </div>
          <div className="overflow-hidden">
            <motion.h2
              initial={{ y: '100%' }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-[clamp(2.5rem,5.2vw,4.6rem)] leading-[0.96] tracking-[-0.02em] text-[#161614]"
            >
              {title}
              {italicWord && (
                <>
                  {' '}
                  <span className="italic text-[#1E3A6E]">{italicWord}</span>
                </>
              )}
            </motion.h2>
          </div>
        </div>
        {meta && (
          <p className="mono-label text-[10px] text-[#6F6A60] md:text-right pb-1 shrink-0 border-l-2 border-[#1E3A6E] pl-3 md:border-l-0 md:pl-0 md:border-r-2 md:pr-3">
            {meta}
          </p>
        )}
      </Reveal>
    </div>
  );
}
