import React, { useRef, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { navLinks, site } from '../data/portfolio.js';

export default function Footer() {
  const year = new Date().getFullYear();
  const markRef = useRef(null);
  const [active, setActive] = useState(false);

  const handleMove = (e) => {
    const el = markRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    el.style.setProperty('--mx', `${x}%`);
    el.style.setProperty('--my', `${y}%`);
    setActive(true);
  };

  return (
    <footer className="relative bg-[#121824] text-[#F8F5EE] border-t border-[#2c384e] ledger-grid-dark overflow-hidden">
      <div className="mx-auto max-w-[1340px] px-5 sm:px-8 lg:px-12 pt-12 pb-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between pb-10 border-b border-[#2c384e]">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-9 w-9 items-center justify-center border border-[#D4B578]/70 bg-[#192233] font-display text-lg text-[#F8F5EE]">
              {site.monogram}
            </span>
            <div>
              <p className="font-display text-xl leading-none text-[#F8F5EE]">
                {site.name}
              </p>
              <p className="mono-label text-[9.5px] text-[#D4B578] mt-1">
                {site.drawingCode} · {site.role}
              </p>
            </div>
          </div>

          <nav
            aria-label="Footer"
            className="flex flex-wrap items-center gap-x-6 gap-y-2"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[13px] text-[#9aa5b8] hover:text-[#F8F5EE] transition-colors"
              >
                {link.label}{' '}
                <span className="font-mono text-[10px] text-[#D4B578]">
                  {link.index}
                </span>
              </a>
            ))}
          </nav>

          <a
            href="#top"
            className="inline-flex items-center gap-2 border border-[#2c384e] bg-[#192233] px-4 py-2 mono-label text-[10px] text-[#F8F5EE] hover:border-[#D4B578] hover:text-[#D4B578] transition-colors self-start md:self-auto"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <div
          ref={markRef}
          onMouseMove={handleMove}
          onMouseEnter={() => setActive(true)}
          onMouseLeave={() => setActive(false)}
          className={`ftr-mark relative my-8 sm:my-10 ${active ? 'is-active' : ''}`}
          aria-hidden="true"
        >
          <svg viewBox="0 0 1200 175" className="w-full h-auto block overflow-visible">
            <line
              x1="0"
              y1="26"
              x2="1200"
              y2="26"
              stroke="rgba(248,245,238,0.14)"
              strokeDasharray="4 6"
            />
            <line
              x1="0"
              y1="146"
              x2="1200"
              y2="146"
              stroke="rgba(248,245,238,0.14)"
              strokeDasharray="4 6"
            />
            <text
              x="600"
              y="138"
              textAnchor="middle"
              fill="none"
              stroke="rgba(248,245,238,0.45)"
              strokeWidth="1.2"
              fontFamily="'Plus Jakarta Sans', system-ui, sans-serif"
              fontStyle="normal"
              fontSize="168"
              letterSpacing="-1"
            >
              Pawan Paliwal
            </text>
          </svg>

          <svg
            viewBox="0 0 1200 175"
            className="ftr-mark-ink absolute inset-0 w-full h-auto block overflow-visible"
          >
            <text
              x="600"
              y="138"
              textAnchor="middle"
              fill="rgba(212,181,120,0.18)"
              stroke="#D4B578"
              strokeWidth="2.2"
              fontFamily="'Plus Jakarta Sans', system-ui, sans-serif"
              fontStyle="normal"
              fontSize="168"
              letterSpacing="-1"
            >
              Pawan Paliwal
            </text>
          </svg>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#2c384e] mono-label text-[10px] text-[#9aa5b8]">
          <span>© {year} {site.name}</span>
          <span>Hover wordmark to reveal brass folio ink</span>
          <span>React · Vite · Tailwind · Framer Motion · Three.js</span>
        </div>
      </div>
    </footer>
  );
}
