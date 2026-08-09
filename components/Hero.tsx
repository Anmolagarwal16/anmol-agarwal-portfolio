'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, FileDown, ArrowRight, Mail, MapPin } from 'lucide-react';
import Image from 'next/image';
import { profile } from '@/lib/data';

function useTypedRoles(roles: string[]) {
  const [text, setText] = useState('');
  const [roleIndex, setRoleIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setText(roles[0]);
      return;
    }

    const currentRole = roles[roleIndex % roles.length];

    if (!deleting && text === currentRole) {
      const pauseTimer = setTimeout(() => {
        setDeleting(true);
      }, 1800);

      return () => clearTimeout(pauseTimer);
    }

    if (deleting && text === '') {
      setDeleting(false);
      setRoleIndex((index) => (index + 1) % roles.length);
      return;
    }

    const timer = setTimeout(
      () => {
        setText(
          deleting
            ? currentRole.slice(0, text.length - 1)
            : currentRole.slice(0, text.length + 1)
        );
      },
      deleting ? 45 : 80
    );

    return () => clearTimeout(timer);
  }, [text, deleting, roleIndex, roles]);

  return text;
}

export default function Hero() {
  const typed = useTypedRoles(profile.roles);

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-28 pb-16"
    >
      <div className="absolute inset-0 dot-grid bg-aurora opacity-70 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_20%,black,transparent)]" />

      <div className="container relative grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="eyebrow inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan animate-pulse-node" />
            Open to Data Analyst / Data Scientist roles
          </span>

          <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl md:text-6xl">
            Hi, I&apos;m <span className="text-gradient">{profile.name}</span>
          </h1>

          <div className="mt-4 h-9 font-mono text-lg text-ink-muted sm:text-xl">
           <span className="text-violet">$</span>{' '}
<span className="text-ink-muted">role.current = </span>
<span className="text-cyan">&quot;{typed}&quot;</span>
<span className="animate-blink text-cyan">|</span>
          </div>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
            {profile.tagline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="focus-ring group inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-base transition-transform hover:-translate-y-0.5"
            >
              View Projects
              <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href={profile.resumeFile}
              download
              className="focus-ring inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-sm font-semibold text-ink transition-colors hover:border-cyan/50 hover:text-cyan"
            >
              <FileDown size={15} />
              Download Resume
            </a>
            <a
              href="#contact"
              className="focus-ring inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-ink-muted transition-colors hover:text-ink"
            >
              <Mail size={15} />
              Contact Me
            </a>
          </div>

          <div className="mt-8 flex items-center gap-4">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="focus-ring flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink-muted transition-colors hover:border-cyan/50 hover:text-cyan"
            >
              <Github size={17} />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="focus-ring flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink-muted transition-colors hover:border-cyan/50 hover:text-cyan"
            >
              <Linkedin size={17} />
            </a>
            <span className="inline-flex items-center gap-1.5 text-xs text-ink-muted">
              <MapPin size={13} />
              {profile.location}
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
          className="relative mx-auto w-full max-w-sm"
        >
          <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-aurora blur-2xl" />
          <div className="relative animate-float">
            <div className="glass overflow-hidden rounded-[1.75rem] p-2 shadow-2xl shadow-black/20">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.4rem]">
                <Image
                  src={profile.avatar}
                  alt={`Portrait of ${profile.name}`}
                  fill
                  priority
                  sizes="(max-width: 768px) 80vw, 380px"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="glass absolute -bottom-5 -left-5 rounded-2xl px-4 py-3 shadow-lg">
              <p className="font-mono text-[11px] text-ink-muted">status</p>
              <p className="text-sm font-semibold text-cyan">B.Tech · 83.3%</p>
            </div>
            <div className="glass absolute -top-5 -right-5 rounded-2xl px-4 py-3 shadow-lg">
              <p className="font-mono text-[11px] text-ink-muted">focus</p>
              <p className="text-sm font-semibold text-violet">Data &amp; ML</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
