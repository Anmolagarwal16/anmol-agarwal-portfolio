import Image from 'next/image';
import { profile, stats } from '@/lib/data';
import { Reveal, SectionHeading } from './Reveal';

export default function About() {
  return (
    <section id="about" className="section-pad relative">
      <div className="container">
        <SectionHeading
          eyebrow="00 · About"
          title="Grounded in data, curious about everything it can explain"
        />

        <div className="grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal className="mx-auto w-full max-w-xs">
            <div className="glass relative overflow-hidden rounded-3xl p-2">
              <div className="relative aspect-square overflow-hidden rounded-[1.3rem]">
                <Image
                  src={profile.avatar}
                  alt={`${profile.name} portrait`}
                  fill
                  sizes="320px"
                  className="object-cover grayscale hover:grayscale-0 transition-all duration-500"
                />
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <p className="text-lg leading-relaxed text-ink-muted">
                {profile.summary}
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <dl className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="glass rounded-2xl px-4 py-5 text-center transition-transform hover:-translate-y-1"
                  >
                    <dt className="sr-only">{stat.label}</dt>
                    <dd className="font-display text-2xl font-semibold text-gradient sm:text-3xl">
                      {stat.value}
                      {stat.suffix}
                    </dd>
                    <dd className="mt-1.5 font-mono text-[11px] uppercase tracking-wide text-ink-muted">
                      {stat.label}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
