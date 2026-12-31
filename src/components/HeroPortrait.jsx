import React from 'react';

/**
 * Clean, sharp editorial portrait plate with ZERO animation over the face.
 */
export default function HeroPortrait() {
  return (
    <div className="relative mx-auto w-full max-w-[560px] lg:ml-auto lg:mr-0">
      <img
        src="/Young%20Man%20in%20Balenciaga%20Jersey%20Cutout%20(1).png"
        alt="Pawan Paliwal — Software Engineer"
        className="block h-auto w-full object-contain opacity-70"
        style={{
          maskImage: 'linear-gradient(to bottom, #000 82%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, #000 82%, transparent 100%)',
        }}
      />
    </div>
  );
}
