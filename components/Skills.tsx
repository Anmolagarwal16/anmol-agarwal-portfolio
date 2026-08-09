'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { skillCategories } from '@/lib/data';
import { SectionHeading } from './Reveal';

export default function Skills() {
  const [active, setActive] = useState(skillCategories[0].id);
  const category = skillCategories.find((c) => c.id === active)!;

  return (
    <section id="skills" className="section-pad relative">
      <div className="container">
        <SectionHeading
          eyebrow="01 · Skills"
          title="A toolkit built for the full data lifecycle"
          description="From cleaning raw tables to shipping a model or a dashboard someone actually uses."
        />

        <div className="mx-auto flex max-w-3xl flex-wrap justify-center gap-2">
          {skillCategories.map((c) => (
            <button
              key={c.id}
              onClick={() => setActive(c.id)}
              className={`focus-ring relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                active === c.id ? 'text-base' : 'text-ink-muted hover:text-ink'
              }`}
            >
              {active === c.id && (
                <motion.span
                  layoutId="skill-pill"
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan to-violet"
                  transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                />
              )}
              <span className="relative">{c.label}</span>
            </button>
          ))}
        </div>

        <div className="mt-10 min-h-[220px] rounded-3xl border border-line p-8 sm:p-10">
          <p className="font-mono text-xs text-ink-muted">
            <span className="text-cyan">{'//'}</span> {category.query}
          </p>

          <AnimatePresence mode="wait">
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 flex flex-wrap gap-3"
            >
              {category.skills.map((skill, i) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.04, duration: 0.3 }}
                  className="glass rounded-xl px-4 py-2.5 text-sm font-medium text-ink transition-all hover:-translate-y-1 hover:border-cyan/50 hover:text-cyan"
                >
                  {skill}
                </motion.span>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
