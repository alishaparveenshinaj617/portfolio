import { Briefcase } from 'lucide-react';
import { portfolioData } from '@/data/portfolio';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';

export function Experience() {
  const { experience } = portfolioData;

  if (!experience.enabled || experience.items.length === 0) {
    return null;
  }

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b border-border py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            id="experience-heading"
            eyebrow={experience.eyebrow}
            heading={experience.heading}
            description={experience.description}
          />
        </Reveal>

        <ol className="relative mt-12 space-y-8 border-l border-border pl-6 sm:pl-8">
          {experience.items.map((item, index) => (
            <Reveal key={item.id} delayMs={index * 50}>
              <li className="relative rounded-2xl border border-border bg-surface p-6 shadow-subtle">
                <span
                  aria-hidden="true"
                  className="absolute -left-[33px] top-7 flex h-4 w-4 items-center justify-center rounded-full border-2 border-accent bg-bg sm:-left-[41px]"
                />

                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                  <div>
                    <h3 className="flex items-center gap-2 text-lg font-semibold text-fg">
                      <Briefcase className="h-4 w-4 text-accent" aria-hidden="true" />
                      <span>{item.role}</span>
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-fg-muted">
                      {item.organization}
                      {item.location ? ` · ${item.location}` : ''}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-fg-subtle">
                    {item.duration}
                  </span>
                </div>

                {item.responsibilities.length > 0 && (
                  <div className="mt-4">
                    <h4 className="font-mono text-[11px] uppercase tracking-wider text-fg-subtle">
                      Responsibilities
                    </h4>
                    <ul className="mt-2 list-disc space-y-1.5 pl-4 text-sm text-fg-muted">
                      {item.responsibilities.map((resp) => (
                        <li key={resp}>{resp}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {item.contributions.length > 0 && (
                  <div className="mt-4">
                    <h4 className="font-mono text-[11px] uppercase tracking-wider text-fg-subtle">
                      Key Contributions
                    </h4>
                    <ul className="mt-2 list-disc space-y-1.5 pl-4 text-sm text-fg-muted">
                      {item.contributions.map((contrib) => (
                        <li key={contrib}>{contrib}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {item.technologies.length > 0 && (
                  <ul className="mt-5 flex flex-wrap gap-1.5 border-t border-border pt-4">
                    {item.technologies.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-md border border-border bg-surface-elevated/70 px-2.5 py-1 font-mono text-[11px] text-fg-muted"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
