import React from 'react';
import { education } from '../data/portfolio.js';
import SectionHeader from './SectionHeader.jsx';
import { Reveal } from './Reveal.jsx';

export default function Education() {
  return (
    <section
      id="education"
      className="relative mx-auto max-w-[1340px] px-5 sm:px-8 lg:px-12 py-12 sm:py-14 lg:py-16"
    >
      <SectionHeader
        index="05"
        label="Education"
        title="Academic"
        italicWord="Record"
        meta={`0${education.length} Degree`}
      />

      <div className="folio-corners border border-[#DDD8CE] bg-[#FDFCFA] shadow-sm divide-y divide-[#DDD8CE]">
        {education.map((edu) => (
          <Reveal
            key={edu.institution}
            className="grid grid-cols-1 md:grid-cols-12 gap-4 p-6 sm:p-8 items-center hover:bg-[#F8F5EE] transition-colors"
          >
            <div className="md:col-span-3">
              <span className="mono-label text-[10px] text-[#9B7E46] block mb-1">
                FOLIO {edu.index}
              </span>
              <p className="mono-label text-[11px] text-[#1E3A6E] font-medium tabular-nums">
                {edu.period}
              </p>
            </div>
            <div className="md:col-span-6">
              <h3 className="font-display text-3xl sm:text-4xl leading-[1.06] text-[#161614]">
                {edu.institution}
              </h3>
              <p className="mt-1.5 text-base text-[#4F4B44]">{edu.degree}</p>
            </div>
            <div className="md:col-span-3 md:text-right">
              <span className="mono-label text-[10px] text-[#1E3A6E] border border-[#1E3A6E]/25 bg-[#EDF1F8] px-3 py-1.5 inline-block">
                {edu.location}
              </span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
