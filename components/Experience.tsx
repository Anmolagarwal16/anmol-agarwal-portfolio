import { Briefcase } from 'lucide-react';
import { experience } from '@/lib/data';
import { Reveal, SectionHeading } from './Reveal';

export default function Experience() {
  return (
    <section id="experience" className="section-pad relative">
      <div className="container">
        <SectionHeading
          eyebrow="03 · Experience"
          title="Time on the job"
          description="Where I've applied data skills in a real, cross-functional environment."
        />

        <div className="mx-auto max-w-2xl">
          <ol className="relative border-l border-line pl-8">
            {experience.map((job, i) => (
              <Reveal key={job.company} delay={i * 0.1} className="relative pb-10 last:pb-0">
                <span className="glass absolute -left-[42px] flex h-9 w-9 items-center justify-center rounded-full text-cyan">
                  <Briefcase size={15} />
                </span>

                <div className="rounded-2xl border border-line p-6 transition-colors hover:border-cyan/40">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-lg font-semibold">{job.role}</h3>
                    <span className="font-mono text-xs text-ink-muted">{job.duration}</span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-violet">{job.company}</p>

                  <ul className="mt-4 space-y-2.5">
                    {job.points.map((point) => (
                      <li key={point} className="flex gap-2.5 text-sm leading-relaxed text-ink-muted">
                        <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-cyan" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
