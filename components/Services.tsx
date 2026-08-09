import { BarChart3, Database, Code2, LayoutGrid } from 'lucide-react';
import { services } from '@/lib/data';
import { Reveal, SectionHeading } from './Reveal';

const ICONS = [BarChart3, LayoutGrid, Code2, Database];

export default function Services() {
  return (
    <section id="services" className="section-pad">
      <div className="container">
        <SectionHeading
          eyebrow="08 · Focus Areas"
          title="What I can help with"
          description="Grounded in what I've actually built and worked on — not a generic list."
        />

        <div className="mx-auto grid max-w-4xl gap-5 sm:grid-cols-2">
          {services.map((service, i) => {
            const Icon = ICONS[i % ICONS.length];

            return (
              <Reveal key={service.title} delay={i * 0.08}>
                <div
                  className="
                    group rounded-2xl
                    border border-line
                    bg-surface
                    p-6
                    transition-all duration-300
                    hover:-translate-y-1
                    hover:border-violet/40
                    hover:shadow-lg
                  "
                >
                  <span
                    className="
                      flex h-10 w-10
                      items-center justify-center
                      rounded-full
                      bg-surface-raised
                      text-violet
                      transition-all duration-300
                      group-hover:bg-violet
                      group-hover:text-white
                    "
                  >
                    <Icon size={17} />
                  </span>

                  {/* FIXED: explicit theme-aware text color */}
                  <h3
                    className="
                      mt-4
                      font-display
                      text-base
                      font-semibold
                      text-ink
                    "
                  >
                    {service.title}
                  </h3>

                  <p
                    className="
                      mt-2
                      text-sm
                      leading-relaxed
                      text-ink-muted
                    "
                  >
                    {service.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}