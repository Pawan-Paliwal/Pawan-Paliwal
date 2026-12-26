import React, { useState } from 'react';
import { motion } from 'framer-motion';

const NODES = [
  { id: 'client', x: 96, y: 118, label: 'NEXT.JS / REACT', sub: 'Frontend Layer' },
  { id: 'gateway', x: 262, y: 118, label: 'NODE.JS / EXPRESS', sub: '50+ REST APIs' },
  { id: 'auth', x: 262, y: 232, label: 'JWT & RBAC', sub: 'Security Gate' },
  { id: 'mysql', x: 432, y: 74, label: 'MYSQL', sub: '100+ Relations' },
  { id: 'mongo', x: 432, y: 162, label: 'MONGODB', sub: 'Mongoose ORM' },
  { id: 'redis', x: 432, y: 250, label: 'REDIS PUB/SUB', sub: 'Live Updates' },
  { id: 'kafka', x: 432, y: 336, label: 'APACHE KAFKA', sub: 'Event Stream' },
  { id: 'aws', x: 96, y: 282, label: 'AWS & DOCKER', sub: 'CI/CD Deploy' },
];

const EDGES = [
  { id: 'e1', from: 'client', to: 'gateway', d: 'M146 118 L212 118', dur: 2.3, delay: 0 },
  { id: 'e2', from: 'gateway', to: 'auth', d: 'M262 142 L262 208', dur: 2.7, delay: 0.4 },
  { id: 'e3', from: 'gateway', to: 'mysql', d: 'M312 110 L352 110 L352 74 L382 74', dur: 2.9, delay: 0.2 },
  { id: 'e4', from: 'gateway', to: 'mongo', d: 'M312 122 L352 122 L352 162 L382 162', dur: 3.1, delay: 0.7 },
  { id: 'e5', from: 'gateway', to: 'redis', d: 'M312 132 L340 132 L340 250 L382 250', dur: 3.4, delay: 0.1 },
  { id: 'e6', from: 'auth', to: 'kafka', d: 'M312 240 L330 240 L330 336 L382 336', dur: 3.6, delay: 0.9 },
  { id: 'e7', from: 'aws', to: 'auth', d: 'M146 282 L182 282 L182 232 L212 232', dur: 3.1, delay: 0.5 },
  { id: 'e8', from: 'aws', to: 'client', d: 'M96 258 L96 142', dur: 3.8, delay: 1.1 },
];

export default function SystemFlowDiagram() {
  const [activeId, setActiveId] = useState('gateway');
  const activeNode = NODES.find((n) => n.id === activeId) || NODES[1];

  return (
    <div className="flex flex-col h-full">
      <div className="relative ledger-grid bg-[#F8F5EE] border border-[#DDD8CE] px-2 py-3 sm:p-4 flex-1 flex items-center">
        <svg
          viewBox="0 0 530 390"
          className="w-full h-auto overflow-visible"
          role="img"
          aria-label="Interactive backend and full stack system flow diagram"
        >
          {/* Subtle rotating precision ring */}
          <motion.circle
            cx="262"
            cy="170"
            r="116"
            fill="none"
            stroke="#1E3A6E"
            strokeOpacity="0.16"
            strokeWidth="0.9"
            strokeDasharray="4 7"
            animate={{ rotate: 360 }}
            transition={{ duration: 54, repeat: Infinity, ease: 'linear' }}
            style={{ transformOrigin: '262px 170px' }}
          />
          <circle
            cx="262"
            cy="170"
            r="68"
            fill="none"
            stroke="#9B7E46"
            strokeOpacity="0.22"
            strokeWidth="0.8"
          />

          {/* Drafting crosshairs */}
          {[
            [20, 20],
            [510, 20],
            [20, 370],
            [510, 370],
          ].map(([cx, cy], i) => (
            <g key={i} stroke="#BDB6A8" strokeWidth="1">
              <line x1={cx - 6} y1={cy} x2={cx + 6} y2={cy} />
              <line x1={cx} y1={cy - 6} x2={cx} y2={cy + 6} />
            </g>
          ))}

          {/* Connected flow lines + live traveling packets */}
          {EDGES.map((edge, idx) => {
            const highlighted =
              activeId === edge.from || activeId === edge.to;
            const packetColor = idx % 2 === 0 ? '#1E3A6E' : '#9B7E46';
            return (
              <g key={edge.id}>
                <path
                  d={edge.d}
                  fill="none"
                  stroke={highlighted ? '#1E3A6E' : '#B8B0A0'}
                  strokeWidth={highlighted ? 1.8 : 1.15}
                  strokeDasharray={highlighted ? 'none' : '4 4'}
                  className="transition-colors duration-300"
                />
                <circle
                  r={highlighted ? 3.8 : 2.7}
                  fill={highlighted ? '#1E3A6E' : packetColor}
                >
                  <animateMotion
                    dur={`${edge.dur}s`}
                    begin={`${edge.delay}s`}
                    repeatCount="indefinite"
                    path={edge.d}
                  />
                </circle>
              </g>
            );
          })}

          {/* Service nodes */}
          {NODES.map((node, idx) => {
            const isActive = activeId === node.id;
            return (
              <motion.g
                key={node.id}
                initial={{ opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                onMouseEnter={() => setActiveId(node.id)}
                onFocus={() => setActiveId(node.id)}
                tabIndex={0}
                role="button"
                aria-label={`${node.label}: ${node.sub}`}
                className="cursor-pointer outline-none"
              >
                <rect
                  x={node.x - 50 + 3}
                  y={node.y - 24 + 3}
                  width="100"
                  height="48"
                  fill={isActive ? 'rgba(30,58,110,0.18)' : 'rgba(22,22,20,0.06)'}
                />
                <rect
                  x={node.x - 50}
                  y={node.y - 24}
                  width="100"
                  height="48"
                  fill={isActive ? '#1E3A6E' : '#FDFCFA'}
                  stroke={isActive ? '#1E3A6E' : '#161614'}
                  strokeWidth={isActive ? 1.6 : 1}
                  className="transition-colors duration-250"
                />
                <circle
                  cx={node.x - 40}
                  cy={node.y - 14}
                  r="2.4"
                  fill={isActive ? '#D4B578' : '#1E3A6E'}
                />
                <text
                  x={node.x}
                  y={node.y - 1}
                  textAnchor="middle"
                  fill={isActive ? '#FFFFFF' : '#161614'}
                  fontFamily="'IBM Plex Mono', monospace"
                  fontSize="7.8"
                  fontWeight="600"
                  letterSpacing="0.04em"
                >
                  {node.label}
                </text>
                <text
                  x={node.x}
                  y={node.y + 13}
                  textAnchor="middle"
                  fill={isActive ? '#D4B578' : '#6F6A60'}
                  fontFamily="'IBM Plex Mono', monospace"
                  fontSize="6.8"
                >
                  {node.sub}
                </text>
              </motion.g>
            );
          })}
        </svg>
      </div>

      {/* Live node status bar */}
      <div className="mt-4 pt-3 border-t border-[#DDD8CE] flex flex-wrap items-center justify-between gap-2 mono-label text-[10px]">
        <span className="text-[#161614] font-medium">
          NODE: <span className="text-[#1E3A6E]">{activeNode.label}</span>
        </span>
        <span className="text-[#9B7E46]">{activeNode.sub}</span>
      </div>
    </div>
  );
}
