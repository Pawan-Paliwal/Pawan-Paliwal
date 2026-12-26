import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDownToLine, ArrowRight, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { site } from '../data/portfolio.js';
import HeroPortrait from './HeroPortrait.jsx';

const EASE = [0.16, 1, 0.3, 1];

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden ledger-grid pt-8 sm:pt-10 lg:pt-12 pb-12 lg:pb-16"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 220"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 sm:h-40 w-full"
      >
        <motion.path
          d="M0,190 C220,115 390,220 640,145 C890,70 1120,150 1440,60"
          fill="none"
          stroke="#9B7E46"
          strokeOpacity="0.45"
          strokeWidth="1.6"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.9, delay: 0.3, ease: EASE }}
        />
        <motion.path
          d="M0,205 C260,150 480,195 760,120 C1020,52 1210,125 1440,85"
          fill="none"
          stroke="#1E3A6E"
          strokeOpacity="0.2"
          strokeWidth="1.3"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.2, delay: 0.45, ease: EASE }}
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-[1340px] px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#DDD8CE]"
        >
          <span className="mono-label text-[10px] text-[#6F6A60]">
            THE SPECIMEN — PLATE 00
          </span>
          <div className="hidden md:flex items-center gap-7 text-[14px] font-display italic text-[#4F4B44]">
            <a href="#showcase" className="hover:text-[#1E3A6E] transition-colors">
              <span className="font-mono not-italic text-[10px] text-[#9B7E46] mr-1">00</span>
              Flow &amp; GitHub
            </a>
            <a href="#services" className="hover:text-[#1E3A6E] transition-colors">
              <span className="font-mono not-italic text-[10px] text-[#9B7E46] mr-1">02</span>
              Specialist Services
            </a>
            <a href="#projects" className="hover:text-[#1E3A6E] transition-colors">
              <span className="font-mono not-italic text-[10px] text-[#9B7E46] mr-1">03</span>
              Featured Plates
            </a>
          </div>
          <span className="mono-label text-[10px] text-[#6F6A60]">
            © 2026 · {site.drawingCode}
          </span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 pt-10 sm:pt-12 lg:pt-14 items-center">
          <div className="lg:col-span-7">
            <motion.p
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: EASE }}
              className="flex items-center gap-3 mono-label text-[11px] text-[#1E3A6E] font-medium mb-5"
            >
              <span aria-hidden="true" className="h-px w-8 bg-[#1E3A6E]" />
              {site.role} · Engineering Portfolio
            </motion.p>

            <h1 className="font-display text-[clamp(3.4rem,8vw,6.8rem)] leading-[0.92] tracking-[-0.025em] text-[#161614]">
              <span className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={{ y: '105%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.8, delay: 0.14, ease: EASE }}
                >
                  Pawan <span className="italic text-[#1E3A6E]">Paliwal</span>
                  <span className="text-[#9B7E46]">.</span>
                </motion.span>
              </span>
              {/* <span className="block overflow-hidden mt-2">
                <motion.span
                  className="block text-[clamp(1.9rem,4vw,3.3rem)] leading-[1.06] text-[#1E3A6E] italic"
                  initial={{ y: '105%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.8, delay: 0.26, ease: EASE }}
                >
                  Software Engineer building scalable systems.
                </motion.span>
              </span> */}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.38, ease: EASE }}
              className="mt-6 text-[15.5px] sm:text-[16.5px] leading-[1.68] text-[#4F4B44] max-w-[58ch]"
            >
              {site.summary}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.46, ease: EASE }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <a
                href={site.resumeUrl}
                download={site.resumeFileName}
                className="btn-navy group inline-flex items-center gap-2.5 px-6 py-3.5 text-[14px] font-medium"
              >
                <ArrowDownToLine className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#projects"
                className="btn-outline-navy inline-flex items-center gap-2 px-5 py-3.5 text-[14px] font-medium"
              >
                <span>View Plates</span>
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.56, ease: EASE }}
              className="mt-7 pt-5 border-t border-[#DDD8CE] flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-[#4F4B44]"
            >
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-[#1E3A6E]" aria-hidden="true" />
                <span>2+ years · 20+ freelance clients · 50+ projects</span>
              </span>
              <a
                href={`mailto:${site.contact.email}`}
                className="text-[#161614] hover:text-[#1E3A6E] underline decoration-[#BDB6A8] underline-offset-4 transition-colors"
              >
                {site.contact.email}
              </a>
              <a
                href={site.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#1E3A6E] hover:text-[#9B7E46] transition-colors font-medium"
              >
                <span>{site.contact.githubLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.25, ease: EASE }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <HeroPortrait />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
