'use client';

import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { skillCategories, profile } from '@/lib/data';
import { SectionHeading } from './Reveal';

const CATEGORY_COLORS: Record<string, string> = {
  programming: 'var(--cyan)',
  analytics: 'var(--violet)',
  databases: 'var(--amber)',
  ml: 'var(--cyan)',
  web: 'var(--violet)',
  tools: 'var(--amber)',
};

type Node = {
  id: string;
  label: string;
  categoryLabel: string;
  color: string;
  x: number;
  y: number;
};

export default function TechStack() {
  const [hovered, setHovered] = useState<string | null>(null);

  const nodes: Node[] = useMemo(() => {
    const flat = skillCategories.flatMap((c) =>
      c.skills.map((s) => ({ skill: s, categoryLabel: c.label, color: CATEGORY_COLORS[c.id] }))
    );
    const cx = 300;
    const cy = 300;
    const r = 220;
    return flat.map((item, i) => {
      const angle = (i / flat.length) * Math.PI * 2 - Math.PI / 2;
      return {
        id: `${item.skill}-${i}`,
        label: item.skill,
        categoryLabel: item.categoryLabel,
        color: item.color,
        x: cx + r * Math.cos(angle),
        y: cy + r * Math.sin(angle),
      };
    });
  }, []);

  return (
    <section aria-labelledby="tech-stack-heading" className="section-pad relative overflow-hidden">
      <div className="container">
        <SectionHeading
          eyebrow="03 · Tech Graph"
          title="How the pieces connect"
          description="Hover or tab through a node to see where it fits."
        />

        <div className="mx-auto max-w-2xl">
          <svg
            viewBox="0 0 600 600"
            className="mx-auto w-full max-w-[560px]"
            role="img"
            aria-label="Graph of technologies connected to Anmol Agarwal"
          >
            {nodes.map((node) => (
              <line
                key={`line-${node.id}`}
                x1={300}
                y1={300}
                x2={node.x}
                y2={node.y}
                stroke={hovered === node.id ? node.color : 'rgb(var(--line))'}
                strokeOpacity={hovered === node.id ? 0.9 : 0.6}
                strokeWidth={hovered === node.id ? 1.6 : 1}
              />
            ))}

            <circle cx={300} cy={300} r={44} fill="rgb(var(--surface-raised))" stroke="rgb(var(--line))" />
            <text
              x={300}
              y={306}
              textAnchor="middle"
              className="font-display"
              fontSize="20"
              fontWeight={600}
              fill="rgb(var(--ink))"
            >
              {profile.initials}
            </text>

            {nodes.map((node) => (
              <g
                key={node.id}
                tabIndex={0}
                role="button"
                aria-label={`${node.label} — ${node.categoryLabel}`}
                onMouseEnter={() => setHovered(node.id)}
                onMouseLeave={() => setHovered(null)}
                onFocus={() => setHovered(node.id)}
                onBlur={() => setHovered(null)}
                className="cursor-pointer outline-none"
              >
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={hovered === node.id ? 8 : 6}
                  fill={`rgb(${node.color})`}
                  className={hovered === node.id ? '' : 'animate-pulse-node'}
                  style={{ transition: 'r 0.2s ease' }}
                />
                <circle cx={node.x} cy={node.y} r={16} fill="transparent" />
              </g>
            ))}
          </svg>

          <motion.div
            key={hovered ?? 'idle'}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-2 text-center"
          >
            {hovered ? (
              <p className="font-mono text-sm text-ink">
                <span className="text-cyan">node</span>.label ={' '}
                <span className="text-violet">
                  &quot;{nodes.find((n) => n.id === hovered)?.label}&quot;
                </span>
              </p>
            ) : (
              <p className="font-mono text-sm text-ink-muted">hover a node to inspect it</p>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
