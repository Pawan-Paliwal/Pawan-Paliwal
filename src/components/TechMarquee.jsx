import React from 'react';
import { marqueeRowOne, marqueeRowTwo } from '../data/portfolio.js';
import TechLogo from './TechLogo.jsx';

function MarqueeTrack({ items, reverse = false }) {
  // Duplicate items twice for a completely seamless infinite loop
  const repeated = [...items, ...items];
  return (
    <div className="marquee-wrap overflow-hidden border-b border-[#DDD8CE] bg-[#F1ECE2]/65 py-3.5">
      <div className={reverse ? 'ledger-marquee-rev' : 'ledger-marquee'}>
        {repeated.map((item, i) => (
          <div
            key={`${item.name}-${i}`}
            className="flex shrink-0 items-center gap-3 border border-[#DDD8CE] bg-[#FDFCFA] px-4 py-2 transition-all hover:border-[#1E3A6E] hover:shadow-sm"
          >
            <TechLogo
              name={item.name}
              logoKey={item.logoKey}
              className="h-5 w-5"
            />
            <span className="mono-label text-[10.5px] font-medium text-[#161614] whitespace-nowrap">
              {item.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function TechMarquee() {
  return (
    <div
      aria-label="Technology logos slider"
      className="relative border-t border-[#DDD8CE] overflow-hidden"
    >
      <MarqueeTrack items={marqueeRowOne} />
      <MarqueeTrack items={marqueeRowTwo} reverse />
    </div>
  );
}
