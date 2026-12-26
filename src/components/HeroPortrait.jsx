import React from 'react';

/**
 * Clean, sharp editorial portrait plate with ZERO animation over the face.
 */
export default function HeroPortrait() {
  return (
    <div className="relative mx-auto w-full max-w-[390px] lg:ml-auto lg:mr-0">
      {/* Subtle offset antique brass backing frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-3 -right-3 bottom-3 left-3 border border-[#9B7E46]/55"
      />

      {/* Crisp portrait frame */}
      <div className="folio-corners relative aspect-[4/5] w-full overflow-hidden border border-[#1E3A6E]/35 bg-[#121824] shadow-[0_28px_64px_-24px_rgba(30,58,110,0.34)] transition-shadow duration-300 hover:shadow-[0_32px_72px_-22px_rgba(30,58,110,0.42)]">
        <img
          src="/pawan-paliwal.jpg"
          alt="Pawan Paliwal — Software Engineer"
          className="h-full w-full object-cover object-top scale-[1.01] transition-transform duration-700 ease-out hover:scale-[1.03]"
        />

        {/* Subtle bottom editorial vignette for crisp nameplate legibility */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28"
          style={{
            background:
              'linear-gradient(180deg, rgba(18,24,36,0) 0%, rgba(18,24,36,0.72) 100%)',
          }}
        />

        {/* Editorial nameplate */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 p-4 flex items-end justify-between gap-2">
          <div>
            <p className="font-display italic text-xl leading-none text-[#F8F5EE]">
              Pawan Paliwal
            </p>
            <p className="mono-label text-[9px] text-[#D4B578] mt-1">
              Software Engineer
            </p>
          </div>
          <span className="mono-label text-[9px] text-[#F8F5EE]/80">2026</span>
        </div>
      </div>
    </div>
  );
}
