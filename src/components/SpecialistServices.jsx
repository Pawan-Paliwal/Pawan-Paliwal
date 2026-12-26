import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Cloud,
  Code2,
  Database,
  Layers,
  Server,
  Wrench,
} from 'lucide-react';
import { specialistServices } from '../data/portfolio.js';
import SectionHeader from './SectionHeader.jsx';
import TechMarquee from './TechMarquee.jsx';
import TechLogo from './TechLogo.jsx';

const SERVICE_ICONS = {
  server: Server,
  code: Code2,
  database: Database,
  cloud: Cloud,
  layers: Layers,
  wrench: Wrench,
};

const FILTER_TABS = [
  { id: 'all', label: 'All Services' },
  { id: 'backend', label: 'Backend' },
  { id: 'languages', label: 'Languages' },
  { id: 'databases', label: 'Data & Streams' },
  { id: 'cloud', label: 'Cloud & Linux' },
  { id: 'frontend', label: 'Web & LMS' },
  { id: 'tools', label: 'Tooling' },
];

const AWS_SERVICES = [
  'EC2',
  'EBS',
  'AMI',
  'ELB & ASG',
  'S3',
  'RDS',
  'DynamoDB',
  'Lambda',
  'CloudFormation',
  'Route 53',
];

function ServiceCard({ svc }) {
  const Icon = SERVICE_ICONS[svc.icon] || Server;
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    setSpot({
      x: ((e.clientX - r.left) / r.width) * 100,
      y: ((e.clientY - r.top) / r.height) * 100,
      active: true,
    });
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -5 }}
      onMouseMove={onMove}
      onMouseLeave={() => setSpot((s) => ({ ...s, active: false }))}
      className="folio-corners group relative flex flex-col justify-between border border-[#DDD8CE] bg-[#FDFCFA] overflow-hidden shadow-[0_10px_30px_-20px_rgba(30,58,110,0.14)] transition-all duration-300 hover:border-[#1E3A6E] hover:shadow-[0_24px_52px_-22px_rgba(30,58,110,0.24)]"
    >
      {/* Pointer-following subtle Ledger Navy spotlight glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(280px circle at ${spot.x}% ${spot.y}%, rgba(30,58,110,0.065), transparent 70%)`,
        }}
      />

      {/* Animated top accent rule */}
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#1E3A6E] to-[#9B7E46] transition-transform duration-300 group-hover:scale-x-100"
      />

      {/* Architectural top header strip */}
      <div className="relative z-10 flex items-center justify-between gap-4 px-6 py-4 border-b border-[#DDD8CE] bg-[#F8F5EE]/75 transition-colors group-hover:bg-[#EDF1F8]/65">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-10 w-10 items-center justify-center border border-[#1E3A6E]/25 bg-[#FDFCFA] text-[#1E3A6E] transition-all duration-300 group-hover:bg-[#1E3A6E] group-hover:border-[#1E3A6E] group-hover:text-white">
            <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
          </span>
          <div>
            <span className="mono-label text-[10px] font-semibold text-[#9B7E46] block">
              SERVICE {svc.index}
            </span>
            <span className="mono-label text-[9px] text-[#6F6A60]">
              {String(svc.items.length).padStart(2, '0')} TOOLS
            </span>
          </div>
        </div>
        <span className="font-display italic text-[28px] leading-none text-[#1E3A6E]/45 group-hover:text-[#1E3A6E] transition-colors tabular-nums">
          {svc.index}/06
        </span>
      </div>

      {/* Body */}
      <div className="relative z-10 flex-1 flex flex-col justify-between p-6">
        <div>
          <h3 className="font-display text-[30px] leading-[1.06] text-[#161614] group-hover:text-[#1E3A6E] transition-colors">
            {svc.title}
          </h3>

          <p className="mt-2.5 text-[13.5px] leading-[1.65] text-[#4F4B44]">
            {svc.description}
          </p>

          {/* Official SVG tech chips */}
          <div className="mt-5 flex flex-wrap gap-2">
            {svc.items.map((item) => (
              <span
                key={item.label}
                className="inline-flex items-center gap-2 border border-[#DDD8CE] bg-[#F8F5EE] px-2.5 py-1.5 text-xs font-medium text-[#161614] transition-colors group-hover:border-[#1E3A6E]/30 group-hover:bg-[#FDFCFA]"
              >
                <TechLogo
                  name={item.label}
                  logoKey={item.logoKey}
                  icon={item.icon}
                  className="h-4 w-4"
                />
                <span>{item.label}</span>
              </span>
            ))}
          </div>

          {/* Formatted AWS sub-services chips */}
          {svc.id === 'cloud' && (
            <div className="mt-4 pt-3 border-t border-dashed border-[#DDD8CE]">
              <p className="mono-label text-[9px] text-[#6F6A60] mb-1.5">
                AWS Services Used
              </p>
              <div className="flex flex-wrap gap-1.5">
                {AWS_SERVICES.map((name) => (
                  <span
                    key={name}
                    className="mono-label text-[9px] text-[#1E3A6E] bg-[#EDF1F8] px-1.5 py-0.5 border border-[#1E3A6E]/15"
                  >
                    {name}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Bottom action bar */}
        <a
          href="#projects"
          className="mt-6 pt-4 border-t border-[#DDD8CE] flex items-center justify-between gap-2 mono-label text-[10px] group/link"
        >
          <span className="text-[#1E3A6E] font-medium">{svc.deliverable}</span>
          <span className="inline-flex items-center gap-1 text-[#9B7E46] transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:text-[#1E3A6E]">
            <span>Work</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </a>
      </div>
    </motion.article>
  );
}

export default function SpecialistServices() {
  const [activeTab, setActiveTab] = useState('all');

  const visibleServices =
    activeTab === 'all'
      ? specialistServices
      : specialistServices.filter((s) => s.id === activeTab);

  return (
    <section id="services" className="relative py-12 sm:py-14 lg:py-16">
      <div className="mx-auto max-w-[1340px] px-5 sm:px-8 lg:px-12">
        <SectionHeader
          index="02"
          label="Specialist Services"
          title="Specialist"
          italicWord="Services"
          meta={`${String(specialistServices.length).padStart(2, '0')} Disciplines`}
        />
      </div>

      <TechMarquee />

      <div className="mx-auto max-w-[1340px] px-5 sm:px-8 lg:px-12 pt-8">
        <div
          role="tablist"
          aria-label="Filter specialist services"
          className="flex flex-wrap gap-2.5 mb-8"
        >
          {FILTER_TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 mono-label text-[10.5px] font-medium border transition-all duration-200 ${
                  active
                    ? 'bg-[#1E3A6E] border-[#1E3A6E] text-white shadow-[0_6px_16px_-6px_rgba(30,58,110,0.45)]'
                    : 'bg-[#FDFCFA] border-[#BDB6A8] text-[#161614] hover:border-[#1E3A6E] hover:bg-[#EDF1F8] hover:text-[#1E3A6E]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {visibleServices.map((svc) => (
              <ServiceCard key={svc.id} svc={svc} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
