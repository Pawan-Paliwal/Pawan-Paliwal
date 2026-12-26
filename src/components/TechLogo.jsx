import React, { useState } from 'react';
import { Blocks, Code2, Network, Radio, ShieldCheck } from 'lucide-react';
import { techLogos } from '../data/portfolio.js';

const FALLBACK_ICONS = {
  network: Network,
  radio: Radio,
  blocks: Blocks,
  shield: ShieldCheck,
  default: Code2,
};

export default function TechLogo({ name, logoKey, icon, className = 'h-4 w-4' }) {
  const [failed, setFailed] = useState(false);
  const src = techLogos[logoKey || name];

  if (src && !failed) {
    return (
      <img
        src={src}
        alt={`${name} logo`}
        loading="lazy"
        onError={() => setFailed(true)}
        className={`${className} shrink-0 object-contain`}
      />
    );
  }

  const Icon = FALLBACK_ICONS[icon] || FALLBACK_ICONS.default;
  return <Icon className={`${className} shrink-0 text-[#1E3A6E]`} aria-hidden="true" />;
}
