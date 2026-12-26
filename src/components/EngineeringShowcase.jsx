import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Award, CheckCircle2, GitBranch, Github } from 'lucide-react';
import { site } from '../data/portfolio.js';
import SystemFlowDiagram from './SystemFlowDiagram.jsx';
import { Reveal } from './Reveal.jsx';

const MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

// Deterministic pseudo-random helper so the activity telemetry grid looks organic and consistent
function seededNoise(w, d) {
  const n = Math.sin(w * 12.9898 + d * 78.233) * 43758.5453;
  return n - Math.floor(n);
}

// Color palette: deep slate base, forest green, active emerald, bright lime, and ledger blue dots
function getDotStyle(level, w, d) {
  if (level >= 4) {
    return { bg: '#39D353', glow: 'rgba(57,211,83,0.65)', blink: true, delay: ((w * 7 + d) % 10) * 0.25 };
  }
  if (level === 3) {
    return { bg: '#26A641', glow: 'rgba(38,166,65,0.5)', blink: true, delay: ((w * 5 + d) % 9) * 0.3 };
  }
  if (level === 2) {
    return { bg: '#2E7CF6', glow: 'rgba(46,124,246,0.5)', blink: true, delay: ((w * 3 + d) % 8) * 0.35 };
  }
  if (level === 1) {
    return { bg: '#0E4429', glow: 'none', blink: false, delay: 0 };
  }

  // Subtle decorative pulsing telemetry dots across sparse background cells
  const r = seededNoise(w, d);
  if (r > 0.945) {
    return { bg: '#2E7CF6', glow: 'rgba(46,124,246,0.45)', blink: true, delay: (r * 10) % 3 };
  }
  if (r > 0.915) {
    return { bg: '#26A641', glow: 'rgba(38,166,65,0.45)', blink: true, delay: (r * 12) % 3.5 };
  }
  if (r > 0.875) {
    return { bg: '#1B4332', glow: 'none', blink: false, delay: 0 };
  }
  return { bg: '#161B22', glow: 'none', blink: false, delay: 0 };
}

export default function EngineeringShowcase() {
  const [repoCount, setRepoCount] = useState(null);
  const [contrib, setContrib] = useState(null);

  useEffect(() => {
    let active = true;
    const username = site.contact.githubUsername;

    fetch(`https://api.github.com/users/${username}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (active && data && typeof data.public_repos === 'number') {
          setRepoCount(data.public_repos);
        }
      })
      .catch(() => {});

    fetch(`https://github-contributions-api.jogruber.de/v4/${username}?y=last`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (active && data && Array.isArray(data.contributions)) {
          setContrib(data);
        }
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, []);

  // Build 40-column weekly grid from live API data or clean synthesized telemetry grid
  const { weeks, monthLabels } = useMemo(() => {
    if (contrib?.contributions?.length) {
      const days = contrib.contributions.slice(-280);
      const grouped = [];
      let currentWeek = [];
      const firstDate = new Date(days[0].date);
      for (let p = 0; p < firstDate.getDay(); p += 1) currentWeek.push(null);
      days.forEach((day) => {
        currentWeek.push(day);
        if (currentWeek.length === 7) {
          grouped.push(currentWeek);
          currentWeek = [];
        }
      });
      if (currentWeek.length > 0) {
        while (currentWeek.length < 7) currentWeek.push(null);
        grouped.push(currentWeek);
      }

      const labels = [];
      let lastMonth = -1;
      grouped.forEach((week, colIdx) => {
        const valid = week.find(Boolean);
        if (!valid) return;
        const m = new Date(valid.date).getMonth();
        if (m !== lastMonth) {
          labels.push({ colIdx, label: MONTHS[m] });
          lastMonth = m;
        }
      });
      return { weeks: grouped, monthLabels: labels };
    }

    // Pure coded fallback matrix (NO static image!)
    const cols = 40;
    const grouped = Array.from({ length: cols }, (_, w) =>
      Array.from({ length: 7 }, (_, d) => {
        const r = seededNoise(w + 2, d + 5);
        const level = r > 0.94 ? 4 : r > 0.89 ? 3 : r > 0.82 ? 2 : r > 0.72 ? 1 : 0;
        return { date: '', count: level, level };
      }),
    );
    const labels = MONTHS.slice(0, 10).map((label, i) => ({
      colIdx: i * 4,
      label,
    }));
    return { weeks: grouped, monthLabels: labels };
  }, [contrib]);

  return (
    <section
      id="showcase"
      className="relative mx-auto max-w-[1340px] px-5 sm:px-8 lg:px-12 py-12 sm:py-14 lg:py-16"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-8 border-b border-[#DDD8CE]">
        <span className="mono-label text-[10.5px] text-[#1E3A6E] font-medium flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-[#1E3A6E]" />
          System Architecture &amp; Engineering Activity
        </span>
        <span className="mono-label text-[10px] text-[#6F6A60]">
          LIVE FLOW &amp; TELEMETRY MATRIX
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
        {/* LEFT: Original Interactive Flow Diagram (replacing 3D Core) */}
        <Reveal className="lg:col-span-6 flex">
          <div className="folio-corners flex flex-col w-full border border-[#DDD8CE] bg-[#FDFCFA] p-6 sm:p-7 shadow-[0_20px_50px_-24px_rgba(30,58,110,0.14)]">
            <div className="flex items-start justify-between gap-4 pb-4 mb-5 border-b border-[#161614]/80">
              <div>
                <p className="mono-label text-[10px] text-[#9B7E46] font-medium">
                  SYSTEM FLOW · FOLIO 00
                </p>
                <h2 className="font-display text-3xl leading-tight text-[#161614] mt-1">
                  Backend <span className="italic text-[#1E3A6E]">Architecture</span>
                </h2>
              </div>
              <div className="text-right shrink-0">
                <p className="mono-label text-[10px] text-[#6F6A60]">TOPOLOGY</p>
                <p className="font-display italic text-lg text-[#1E3A6E]">
                  Interactive Flow
                </p>
              </div>
            </div>

            <div className="flex-1 flex flex-col">
              <SystemFlowDiagram />
            </div>
          </div>
        </Reveal>

        {/* RIGHT: Pure Coded Blinking Green & Blue Contribution Graph + Achievements (NO image, NO followers!) */}
        <Reveal delay={0.1} className="lg:col-span-6 flex">
          <div className="folio-corners flex flex-col justify-between w-full border border-[#DDD8CE] bg-[#FDFCFA] p-6 sm:p-7 shadow-[0_20px_50px_-24px_rgba(30,58,110,0.14)]">
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#161614]/80">
              <div>
                <p className="mono-label text-[10px] text-[#9B7E46] font-medium">
                  OPEN SOURCE &amp; ACHIEVEMENTS
                </p>
                <h2 className="font-display text-3xl leading-tight text-[#161614] mt-1">
                  Contribution <span className="italic text-[#1E3A6E]">Graph</span>
                </h2>
              </div>
              <a
                href={site.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 mono-label text-[10px] text-[#1E3A6E] hover:text-[#9B7E46] transition-colors shrink-0 mt-1"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                <span>@{site.contact.githubUsername}</span>
              </a>
            </div>

            {/* Achievements Only (NO followers count!) */}
            <div className="grid grid-cols-3 divide-x divide-[#DDD8CE] border border-[#DDD8CE] bg-[#F8F5EE] my-5">
              <div className="p-3.5">
                <span className="mono-label text-[9.5px] text-[#6F6A60] flex items-center gap-1">
                  <GitBranch className="h-3 w-3 text-[#1E3A6E]" aria-hidden="true" />
                  Repos
                </span>
                <p className="font-display text-3xl leading-none text-[#1E3A6E] mt-1.5 tabular-nums">
                  {repoCount ?? '37'}
                </p>
              </div>
              <div className="p-3.5">
                <span className="mono-label text-[9.5px] text-[#6F6A60] flex items-center gap-1">
                  <Award className="h-3 w-3 text-[#9B7E46]" aria-hidden="true" />
                  APIs Built
                </span>
                <p className="font-display text-3xl leading-none text-[#1E3A6E] mt-1.5 tabular-nums">
                  50+
                </p>
              </div>
              <div className="p-3.5">
                <span className="mono-label text-[9.5px] text-[#6F6A60] flex items-center gap-1">
                  <CheckCircle2 className="h-3 w-3 text-[#26A641]" aria-hidden="true" />
                  Stability
                </span>
                <p className="font-display text-3xl leading-none text-[#1E3A6E] mt-1.5 tabular-nums">
                  25%↑
                </p>
              </div>
            </div>

            {/* Live Coded Blinking Green + Active Green + Blue Matrix */}
            <div className="rounded-md bg-[#0D1117] border border-[#2c384e] p-4 sm:p-5 overflow-x-auto">
              <div className="min-w-[460px]">
                {/* Month labels */}
                <div className="relative h-4 mb-2 ml-7 text-[10px] font-mono text-[#8b949e]">
                  {monthLabels.map((m) => (
                    <span
                      key={`${m.label}-${m.colIdx}`}
                      className="absolute top-0"
                      style={{ left: `${(m.colIdx / Math.max(1, weeks.length)) * 100}%` }}
                    >
                      {m.label}
                    </span>
                  ))}
                </div>

                <div className="flex gap-2">
                  {/* Day labels */}
                  <div className="flex flex-col justify-between py-0.5 text-[9px] font-mono text-[#8b949e] w-5 shrink-0">
                    <span>Mon</span>
                    <span>Wed</span>
                    <span>Fri</span>
                  </div>

                  {/* Animated dot columns */}
                  <div className="flex gap-[4px] flex-1">
                    {weeks.map((week, wIdx) => (
                      <div key={wIdx} className="flex flex-col gap-[4px] flex-1">
                        {week.map((day, dIdx) => {
                          if (!day) {
                            return <div key={dIdx} className="aspect-square w-full" />;
                          }
                          const style = getDotStyle(day.level || 0, wIdx, dIdx);
                          return (
                            <motion.span
                              key={dIdx}
                              title={
                                day.date
                                  ? `${day.count} contribution${day.count === 1 ? '' : 's'} on ${day.date}`
                                  : 'Active engineering signal'
                              }
                              animate={
                                style.blink
                                  ? {
                                      opacity: [0.45, 1, 0.55, 1],
                                      scale: [0.92, 1.12, 0.96, 1],
                                    }
                                  : undefined
                              }
                              transition={
                                style.blink
                                  ? {
                                      duration: 2.6,
                                      repeat: Infinity,
                                      delay: style.delay,
                                      ease: 'easeInOut',
                                    }
                                  : undefined
                              }
                              className="block aspect-square w-full min-w-[6px] rounded-[2px]"
                              style={{
                                backgroundColor: style.bg,
                                boxShadow:
                                  style.glow !== 'none'
                                    ? `0 0 8px ${style.glow}`
                                    : 'none',
                              }}
                            />
                          );
                        })}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Legend */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono text-[#8b949e]">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-[#39D353] animate-pulse" />
                    Live telemetry matrix
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span>Idle</span>
                    <span className="h-2.5 w-2.5 rounded-[2px] bg-[#161B22] border border-[#30363d]" />
                    <span className="h-2.5 w-2.5 rounded-[2px] bg-[#0E4429]" />
                    <span className="h-2.5 w-2.5 rounded-[2px] bg-[#2E7CF6]" />
                    <span className="h-2.5 w-2.5 rounded-[2px] bg-[#26A641]" />
                    <span className="h-2.5 w-2.5 rounded-[2px] bg-[#39D353]" />
                    <span>Active</span>
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-[#DDD8CE] flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-[#6F6A60]">
                100+ database relations · 50+ REST APIs shipped.
              </p>
              <a
                href={site.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-navy inline-flex items-center gap-2 px-4 py-2.5 mono-label text-[10px]"
              >
                <span>View GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
