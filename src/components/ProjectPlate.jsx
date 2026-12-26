import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  BookOpen,
  Code2,
  Globe,
  Sparkles,
} from 'lucide-react';
import { Reveal } from './Reveal.jsx';
import TechLogo from './TechLogo.jsx';

export default function ProjectPlate({ project, delay = 0 }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [explainerOpen, setExplainerOpen] = useState(false);
  const [mode, setMode] = useState('simple');

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: ny * -2, y: nx * 2 });
  };

  const explanationText =
    mode === 'simple'
      ? project.explanations?.simple
      : project.explanations?.technical;

  return (
    <Reveal delay={delay} y={20}>
      <div
        onMouseMove={handleMove}
        onMouseLeave={() => setTilt({ x: 0, y: 0 })}
        className="perspective-[1400px]"
      >
        <motion.article
          animate={{ rotateX: tilt.x, rotateY: tilt.y }}
          transition={{ type: 'spring', stiffness: 170, damping: 24 }}
          className="folio-corners border border-[#DDD8CE] bg-[#FDFCFA] shadow-[0_20px_50px_-24px_rgba(22,22,20,0.14)] hover:shadow-[0_28px_64px_-22px_rgba(30,58,110,0.2)] transition-shadow duration-300"
        >
          {/* Folio top metadata bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 px-5 sm:px-7 py-3.5 border-b border-[#DDD8CE] bg-[#F1ECE2]/70">
            <div className="flex items-center gap-3">
              <span className="mono-label text-[10px] text-[#9B7E46] font-semibold">
                {project.folio}
              </span>
              <span aria-hidden="true" className="h-3 w-px bg-[#BDB6A8]" />
              <span className="mono-label text-[10px] text-[#1E3A6E] font-medium">
                PLATE {project.plate}
              </span>
              <span aria-hidden="true" className="hidden sm:inline h-3 w-px bg-[#BDB6A8]" />
              <span className="hidden sm:inline font-display italic text-[15px] text-[#4F4B44]">
                {project.type}
              </span>
            </div>
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 mono-label text-[10px] text-[#1E3A6E] hover:text-[#9B7E46] transition-colors"
            >
              <Globe className="h-3 w-3" aria-hidden="true" />
              <span>{project.displayUrl}</span>
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Exact 16:9 image container so 1672x941 screenshots NEVER clip */}
            <div className="lg:col-span-7 p-5 sm:p-7 border-b lg:border-b-0 lg:border-r border-[#DDD8CE] flex items-center bg-[#F8F5EE]">
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${project.title} live website`}
                className="group relative block w-full overflow-hidden border border-[#BDB6A8] bg-[#FFFFFF] aspect-video shadow-sm"
              >
                <img
                  src={project.screenshot}
                  alt={`${project.title} live screenshot`}
                  loading="lazy"
                  className="h-full w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#121824]/30 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 bg-[#1E3A6E] px-3 py-1.5 mono-label text-[10px] text-white opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                  Preview live site
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </span>
              </a>
            </div>

            {/* Project details */}
            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div>
                <h3 className="font-display text-4xl sm:text-[42px] leading-[0.98] text-[#161614]">
                  {project.title}
                </h3>
                <p className="mt-1 sm:hidden font-display italic text-sm text-[#9B7E46]">
                  {project.type}
                </p>

                <p className="mt-4 text-[14.5px] sm:text-[15px] leading-[1.68] text-[#4F4B44]">
                  {project.summary}
                </p>

                <div className="mt-5 pt-4 border-t border-[#DDD8CE]">
                  <p className="mono-label text-[10px] text-[#6F6A60] mb-1">
                    My Role
                  </p>
                  <p className="text-sm font-semibold text-[#161614]">
                    {project.role}
                  </p>
                </div>

                <div className="mt-4 pt-4 border-t border-[#DDD8CE]">
                  <p className="mono-label text-[10px] text-[#6F6A60] mb-2.5">
                    Tech Stack
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-2 border border-[#1E3A6E]/25 bg-[#EDF1F8] px-2.5 py-1.5 mono-label text-[10px] text-[#1E3A6E]"
                      >
                        <TechLogo name={tag} className="h-3.5 w-3.5" />
                        <span>{tag}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-5 border-t border-[#DDD8CE] flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-navy group inline-flex flex-1 sm:flex-initial items-center justify-center gap-2 px-5 py-3 mono-label text-[10.5px]"
                  >
                    <span>Visit Site</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>

                  {project.explanations && (
                    <button
                      type="button"
                      onClick={() => setExplainerOpen((open) => !open)}
                      aria-expanded={explainerOpen}
                      className={`inline-flex flex-1 sm:flex-initial items-center justify-center gap-2 px-4 py-3 mono-label text-[10px] border transition-colors ${
                        explainerOpen
                          ? 'bg-[#9B7E46] border-[#9B7E46] text-white'
                          : 'bg-[#FDFCFA] border-[#9B7E46] text-[#9B7E46] hover:bg-[#F6F1E6]'
                      }`}
                    >
                      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{explainerOpen ? 'Hide Explainer' : 'Explain Project'}</span>
                    </button>
                  )}
                </div>

                <span className="hidden sm:inline font-display italic text-xl text-[#1E3A6E]">
                  {project.plate}
                </span>
              </div>
            </div>
          </div>

          {/* Expandable "Explain this project" drawer with Simple / Technical modes */}
          <AnimatePresence initial={false}>
            {explainerOpen && explanationText && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden border-t border-[#DDD8CE] bg-[#F8F5EE]"
              >
                <div className="px-5 sm:px-7 py-5">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                    <div className="flex items-center gap-2 mono-label text-[10px] text-[#9B7E46]">
                      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>
                        {mode === 'simple'
                          ? 'PLAIN-ENGLISH OVERVIEW'
                          : 'TECHNICAL ARCHITECTURE'}
                      </span>
                    </div>

                    <div
                      role="tablist"
                      aria-label={`Explanation depth for ${project.title}`}
                      className="inline-flex border border-[#BDB6A8] bg-[#FDFCFA]"
                    >
                      <button
                        type="button"
                        role="tab"
                        aria-selected={mode === 'simple'}
                        onClick={() => setMode('simple')}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 mono-label text-[9.5px] transition-colors ${
                          mode === 'simple'
                            ? 'bg-[#1E3A6E] text-white'
                            : 'text-[#4F4B44] hover:text-[#1E3A6E]'
                        }`}
                      >
                        <BookOpen className="h-3 w-3" aria-hidden="true" />
                        <span>Simple</span>
                      </button>
                      <button
                        type="button"
                        role="tab"
                        aria-selected={mode === 'technical'}
                        onClick={() => setMode('technical')}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 mono-label text-[9.5px] border-l border-[#BDB6A8] transition-colors ${
                          mode === 'technical'
                            ? 'bg-[#1E3A6E] text-white'
                            : 'text-[#4F4B44] hover:text-[#1E3A6E]'
                        }`}
                      >
                        <Code2 className="h-3 w-3" aria-hidden="true" />
                        <span>Technical</span>
                      </button>
                    </div>
                  </div>

                  <motion.p
                    key={mode}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.22 }}
                    className="text-sm sm:text-[15px] leading-[1.68] text-[#161614] max-w-4xl border-l-2 border-[#1E3A6E] pl-4"
                  >
                    {explanationText}
                  </motion.p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.article>
      </div>
    </Reveal>
  );
}
