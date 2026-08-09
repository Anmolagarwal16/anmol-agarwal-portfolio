import { Award } from 'lucide-react';
import { certifications } from '@/lib/data';
import { Reveal, SectionHeading } from './Reveal';

export default function Certifications() {
  return (
    <section id="certifications" className="section-pad relative">
      <div className="container">
        <SectionHeading eyebrow="06 · Certifications" title="Continued learning" />

        <div className="mx-auto grid max-w-3xl gap-4 sm:grid-cols-3">
          {certifications.map((cert, i) => (
            <Reveal key={cert.name} delay={i * 0.08}>
              <div className="glass flex h-full flex-col rounded-2xl p-6 transition-transform hover:-translate-y-1.5">
                <Award size={18} className="text-amber" />
                <h3 className="mt-4 font-display text-sm font-semibold leading-snug">
                  {cert.name}
                </h3>
                <p className="mt-1.5 text-xs text-ink-muted">{cert.issuer}</p>
                {cert.score && (
                  <span className="mt-auto pt-4 font-mono text-xs font-semibold text-cyan">
                    Score: {cert.score}
                  </span>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
