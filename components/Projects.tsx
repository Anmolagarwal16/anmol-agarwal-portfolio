'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Github,
  ExternalLink,
  ChevronDown,
  ArrowUpRight,
} from 'lucide-react';

import { projects } from '@/lib/data';
import { Reveal, SectionHeading } from './Reveal';

export default function Projects() {
  const [expanded, setExpanded] = useState<string | null>(
    projects[0]?.id ?? null
  );

  return (
    <section id="projects" className="section-pad">
      <div className="container">
        {/* Section Heading */}
        <SectionHeading
          eyebrow="05 · Projects"
          title="Things I've built"
          description="Each one solves a real analysis, prediction, or interface problem end to end."
        />

        {/* Projects */}
        <div className="mx-auto mt-12 grid max-w-5xl gap-6">
          {projects.map((project, i) => {
            const isOpen = expanded === project.id;

            return (
              <Reveal key={project.id} delay={i * 0.08}>
                <motion.article
                  layout
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.25 }}
                  className={`group relative overflow-hidden rounded-3xl border transition-all duration-300 ${
                    isOpen
                      ? 'border-cyan/40 bg-surface shadow-xl shadow-cyan/5'
                      : 'border-line bg-surface/40 hover:border-cyan/30 hover:bg-surface'
                  }`}
                >
                  {/* Decorative Glow */}
                  <div
                    className={`pointer-events-none absolute -right-24 -top-24 h-48 w-48 rounded-full bg-cyan/10 blur-3xl transition-opacity duration-500 ${
                      isOpen
                        ? 'opacity-100'
                        : 'opacity-0 group-hover:opacity-100'
                    }`}
                  />

                  <div className="relative p-6 sm:p-8">
                    {/* Project Header */}
                    <button
                      type="button"
                      onClick={() =>
                        setExpanded(isOpen ? null : project.id)
                      }
                      className="focus-ring flex w-full items-start justify-between gap-6 text-left"
                      aria-expanded={isOpen}
                      aria-controls={`project-${project.id}`}
                    >
                      <div className="min-w-0 flex-1">
                        {/* Project Number */}
                        <div className="mb-4 flex items-center gap-3">
                          <span className="font-mono text-xs font-medium text-cyan">
                            {String(i + 1).padStart(2, '0')}
                          </span>

                          <span className="h-px w-10 bg-line" />

                          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">
                            Project
                          </span>
                        </div>

                        {/* Project Title */}
                        <h3 className="font-display text-xl font-semibold tracking-tight text-ink sm:text-2xl">
                          {project.name}
                        </h3>

                        {/* Project Description */}
                        <p className="mt-3 max-w-3xl text-sm leading-7 text-ink-muted sm:text-base">
                          {project.description}
                        </p>

                        {/* Technologies */}
                        <div className="mt-5 flex flex-wrap gap-2">
                          {project.tech.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-full border border-line bg-surface-raised/70 px-3 py-1.5 font-mono text-[10px] text-ink-muted transition-colors group-hover:border-cyan/20 group-hover:text-ink"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Expand Button */}
                      <motion.span
                        animate={{
                          rotate: isOpen ? 180 : 0,
                          scale: isOpen ? 1.05 : 1,
                        }}
                        transition={{ duration: 0.3 }}
                        className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-line bg-surface-raised text-ink-muted transition-colors group-hover:border-cyan/30 group-hover:text-cyan"
                      >
                        <ChevronDown size={17} />
                      </motion.span>
                    </button>

                    {/* Expanded Content */}
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`project-${project.id}`}
                          initial={{
                            height: 0,
                            opacity: 0,
                          }}
                          animate={{
                            height: 'auto',
                            opacity: 1,
                          }}
                          exit={{
                            height: 0,
                            opacity: 0,
                          }}
                          transition={{
                            duration: 0.4,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className="overflow-hidden"
                        >
                          <div className="mt-7 border-t border-line pt-7">
                            <div className="grid gap-8 md:grid-cols-[1fr_auto]">
                              {/* Key Features */}
                              <div>
                                <p className="eyebrow mb-4">
                                  Key features
                                </p>

                                <ul className="space-y-3">
                                  {project.features.map((feature) => (
                                    <motion.li
                                      key={feature}
                                      initial={{
                                        opacity: 0,
                                        x: -8,
                                      }}
                                      animate={{
                                        opacity: 1,
                                        x: 0,
                                      }}
                                      transition={{
                                        duration: 0.25,
                                      }}
                                      className="flex gap-3 text-sm leading-7 text-ink-muted"
                                    >
                                      <span className="mt-3 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-cyan" />

                                      <span className="text-ink-muted">
                                        {feature}
                                      </span>
                                    </motion.li>
                                  ))}
                                </ul>
                              </div>

                              {/* Project Links */}
                              <div className="flex flex-wrap items-start gap-3 md:flex-col">
                                {/* GitHub */}
                                {project.github &&
                                  project.github !== '#' && (
                                    <a
                                      href={project.github}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="focus-ring inline-flex items-center justify-center gap-2 rounded-full bg-ink px-5 py-2.5 text-xs font-semibold text-base transition-all hover:-translate-y-0.5 hover:opacity-90"
                                    >
                                      <Github size={14} />

                                      <span>View Code</span>

                                      <ArrowUpRight size={13} />
                                    </a>
                                  )}

                                {/* Live Demo */}
                                {project.demo && (
                                  <a
                                    href={project.demo}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="focus-ring inline-flex items-center justify-center gap-2 rounded-full border border-line px-5 py-2.5 text-xs font-semibold text-ink transition-all hover:-translate-y-0.5 hover:border-cyan/50 hover:text-cyan"
                                  >
                                    <ExternalLink size={14} />

                                    <span>Live Demo</span>

                                    <ArrowUpRight size={13} />
                                  </a>
                                )}
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}