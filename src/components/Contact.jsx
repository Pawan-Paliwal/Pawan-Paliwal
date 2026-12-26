import React, { useState } from 'react';
import { ArrowDownToLine, ArrowUpRight, Check, Copy } from 'lucide-react';
import { site } from '../data/portfolio.js';
import SectionHeader from './SectionHeader.jsx';
import { Reveal } from './Reveal.jsx';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = site.contact.email;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'absolute';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section
      id="contact"
      className="relative mx-auto max-w-[1340px] px-5 sm:px-8 lg:px-12 pt-12 sm:pt-14 lg:pt-16 pb-16 sm:pb-20"
    >
      <SectionHeader
        index="06"
        label="Contact"
        title="Get in"
        italicWord="Touch"
        meta="Direct Channels"
      />

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16 items-start">
        <Reveal className="lg:col-span-5">
          <h3 className="font-display text-4xl sm:text-5xl leading-[1.02] text-[#161614]">
            Let&apos;s build something{' '}
            <span className="italic text-[#1E3A6E]">dependable</span>.
          </h3>
          <p className="mt-5 text-[15.5px] leading-relaxed text-[#4F4B44] max-w-[44ch]">
            Reach out directly by email, phone, or GitHub for software
            engineering roles, backend architecture, LMS, or web development
            projects.
          </p>

          <a
            href={site.resumeUrl}
            download={site.resumeFileName}
            className="btn-navy mt-8 inline-flex items-center gap-2.5 px-6 py-3.5 mono-label text-[10.5px]"
          >
            <ArrowDownToLine className="h-4 w-4" aria-hidden="true" />
            <span>Download Resume (PDF)</span>
          </a>
        </Reveal>

        <Reveal
          delay={0.1}
          className="lg:col-span-7 folio-corners border border-[#DDD8CE] bg-[#FDFCFA] shadow-[0_20px_50px_-24px_rgba(30,58,110,0.12)] divide-y divide-[#DDD8CE]"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-6 hover:bg-[#F8F5EE] transition-colors">
            <div className="min-w-0">
              <p className="mono-label text-[10px] text-[#9B7E46] mb-1">Email</p>
              <a
                href={`mailto:${site.contact.email}`}
                className="text-lg sm:text-xl font-medium text-[#161614] break-all underline decoration-[#BDB6A8] underline-offset-4 hover:decoration-[#1E3A6E] hover:text-[#1E3A6E] transition-colors"
              >
                {site.contact.email}
              </a>
            </div>
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
              className="btn-outline-navy inline-flex shrink-0 items-center justify-center gap-2 px-3.5 py-2 mono-label text-[10px] self-start sm:self-center"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-6 hover:bg-[#F8F5EE] transition-colors">
            <div>
              <p className="mono-label text-[10px] text-[#9B7E46] mb-1">Mobile</p>
              <a
                href={site.contact.phoneHref}
                className="text-lg sm:text-xl font-medium text-[#161614] tabular-nums underline decoration-[#BDB6A8] underline-offset-4 hover:decoration-[#1E3A6E] hover:text-[#1E3A6E] transition-colors"
              >
                {site.contact.phone}
              </a>
            </div>
            <a
              href={site.contact.phoneHref}
              className="inline-flex shrink-0 items-center gap-1.5 mono-label text-[10px] text-[#1E3A6E] hover:text-[#9B7E46] transition-colors font-medium"
            >
              <span>Call</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-6 hover:bg-[#F8F5EE] transition-colors">
            <div>
              <p className="mono-label text-[10px] text-[#9B7E46] mb-1">GitHub</p>
              <a
                href={site.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-lg sm:text-xl font-medium text-[#161614] underline decoration-[#BDB6A8] underline-offset-4 hover:decoration-[#1E3A6E] hover:text-[#1E3A6E] transition-colors"
              >
                {site.contact.githubLabel}
              </a>
            </div>
            <a
              href={site.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 mono-label text-[10px] text-[#1E3A6E] hover:text-[#9B7E46] transition-colors font-medium"
            >
              <span>Profile</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
