import React, { useEffect, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
} from 'framer-motion';
import { ArrowDownToLine, Menu, X } from 'lucide-react';
import { navLinks, site } from '../data/portfolio.js';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 210,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-[#F8F5EE]/95 backdrop-blur-md border-b border-[#DDD8CE] shadow-[0_8px_28px_-20px_rgba(30,58,110,0.28)]'
          : 'bg-[#F8F5EE] border-b border-[#DDD8CE]'
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-[1340px] items-center justify-between px-5 sm:px-8 lg:px-12">
        {/* Brand wordmark */}
        <a
          href="#top"
          className="group flex items-baseline gap-1.5"
          aria-label={`${site.name} — back to top`}
        >
          <span className="font-display text-2xl sm:text-[28px] leading-none text-[#161614] tracking-tight transition-colors group-hover:text-[#1E3A6E]">
            {site.name}
          </span>
          <span
            aria-hidden="true"
            className="inline-block h-2 w-2 rounded-full bg-[#1E3A6E] mb-0.5 transition-transform group-hover:scale-125 group-hover:bg-[#9B7E46]"
          />
        </a>

        {/* Nav links with trailing mono numbers */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative flex items-baseline gap-1.5 text-[13.5px] font-medium text-[#4F4B44] transition-colors hover:text-[#1E3A6E] py-1"
            >
              <span>{link.label}</span>
              <span className="font-mono text-[10px] text-[#6F6A60] group-hover:text-[#9B7E46] transition-colors">
                {link.index}
              </span>
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-[1.5px] origin-left scale-x-0 bg-[#1E3A6E] transition-transform duration-300 group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        {/* High-contrast Resume button */}
        <div className="flex items-center gap-3">
          <a
            href={site.resumeUrl}
            download={site.resumeFileName}
            className="btn-outline-navy hidden sm:inline-flex items-center gap-2 px-4 py-2 text-[13px] font-medium"
          >
            <ArrowDownToLine className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex lg:hidden h-10 w-10 items-center justify-center border border-[#1E3A6E] bg-[#FDFCFA] text-[#1E3A6E] transition-colors hover:bg-[#1E3A6E] hover:text-white"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Scroll-linked Navy & Brass laser progress line */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="absolute bottom-[-1px] left-0 right-0 h-[2px] origin-left bg-[#1E3A6E]"
      />

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-nav"
            aria-label="Mobile"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-[#DDD8CE] bg-[#FDFCFA] lg:hidden shadow-lg"
          >
            <div className="mx-auto max-w-[1340px] px-5 sm:px-8 py-4 flex flex-col">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between border-b border-[#DDD8CE] py-3.5 text-sm font-medium text-[#161614] hover:text-[#1E3A6E] transition-colors"
                >
                  <span>{link.label}</span>
                  <span className="font-mono text-[11px] text-[#9B7E46]">
                    {link.index}
                  </span>
                </a>
              ))}
              <a
                href={site.resumeUrl}
                download={site.resumeFileName}
                onClick={() => setMobileOpen(false)}
                className="btn-navy mt-4 inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium"
              >
                <ArrowDownToLine className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
