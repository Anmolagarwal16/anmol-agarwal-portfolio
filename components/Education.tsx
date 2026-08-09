import { GraduationCap } from 'lucide-react';
import { education } from '@/lib/data';
import { Reveal, SectionHeading } from './Reveal';

export default function Education() {
  return (
    <section id="education" className="section-pad relative">
      <div className="container">
        <SectionHeading eyebrow="06 · Education" title="Academic record" />

        <div className="mx-auto grid max-w-4xl gap-5 sm:grid-cols-3">
          {education.map((item, i) => (
            <Reveal key={item.degree} delay={i * 0.1}>
              <div className="glass flex h-full flex-col rounded-2xl p-6 transition-transform hover:-translate-y-1.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-surface-raised text-cyan">
                  <GraduationCap size={17} />
                </span>
                <h3 className="mt-4 font-display text-base font-semibold leading-snug">
                  {item.degree}
                </h3>
                <p className="mt-1.5 text-sm text-ink-muted">{item.institution}</p>
                <div className="mt-auto flex items-center justify-between pt-5 font-mono text-xs">
                  <span className="text-ink-muted">{item.duration}</span>
                  <span className="rounded-full bg-surface-raised px-2.5 py-1 font-semibold text-cyan">
                    {item.score}
                  </span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
