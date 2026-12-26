import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { additionalProjects, featuredProjects } from '../data/portfolio.js';
import SectionHeader from './SectionHeader.jsx';
import ProjectPlate from './ProjectPlate.jsx';
import TechLogo from './TechLogo.jsx';
import { Reveal } from './Reveal.jsx';

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative mx-auto max-w-[1340px] px-5 sm:px-8 lg:px-12 py-12 sm:py-14 lg:py-16"
    >
      <SectionHeader
        index="03"
        label="Selected Projects"
        title="Featured"
        italicWord="Plates"
        meta={`0${featuredProjects.length} Plates + 0${additionalProjects.length} Archive`}
      />

      <div className="space-y-8 lg:space-y-9">
        {featuredProjects.map((project, idx) => (
          <ProjectPlate
            key={project.plate}
            project={project}
            delay={idx * 0.05}
          />
        ))}
      </div>

      <Reveal className="mt-10 sm:mt-12">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#161614]/80">
          <span className="mono-label text-[10.5px] text-[#1E3A6E] font-semibold flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#9B7E46]" />
            Additional Production Work (from Resume)
          </span>
          <span className="mono-label text-[10px] text-[#6F6A60]">
            0{additionalProjects.length} Entries
          </span>
        </div>

        <div className="divide-y divide-[#DDD8CE] border-b border-[#161614]/80">
          {additionalProjects.map((item) => (
            <motion.div
              key={item.title}
              whileHover={{ x: 5 }}
              transition={{ duration: 0.22 }}
              className="group grid grid-cols-1 lg:grid-cols-12 gap-4 py-6 transition-colors hover:bg-[#FDFCFA] -mx-3 px-3 md:-mx-4 md:px-4"
            >
              <div className="lg:col-span-3">
                <span className="mono-label text-[10px] text-[#9B7E46] block mb-1">
                  {item.folio}
                </span>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-display text-2xl sm:text-[26px] leading-tight text-[#161614] hover:text-[#1E3A6E] transition-colors"
                >
                  <span>{item.title}</span>
                  <ArrowUpRight
                    className="h-4 w-4 text-[#6F6A60] group-hover:text-[#1E3A6E] transition-colors"
                    aria-hidden="true"
                  />
                </a>
                <p className="mt-1 font-display italic text-sm text-[#6F6A60]">
                  {item.type}
                </p>
              </div>

              <div className="lg:col-span-5 space-y-1.5">
                {item.highlights.map((bullet, i) => (
                  <p key={i} className="text-sm leading-relaxed text-[#4F4B44]">
                    {bullet}
                  </p>
                ))}
              </div>

              <div className="lg:col-span-4 flex flex-wrap lg:justify-end content-start gap-2">
                {item.tech.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1.5 border border-[#1E3A6E]/25 bg-[#EDF1F8] px-2.5 py-1 mono-label text-[10px] text-[#1E3A6E]"
                  >
                    <TechLogo name={tag} className="h-3.5 w-3.5" />
                    <span>{tag}</span>
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
