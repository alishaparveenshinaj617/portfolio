import { Code2, Database, Layers, Layout, Server, Wrench } from 'lucide-react';
import { portfolioData, SkillCategoryId } from '@/data/portfolio';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';

const CATEGORY_ICONS: Record<SkillCategoryId, React.ComponentType<{ className?: string }>> = {
  frontend: Layout,
  backend: Server,
  databases: Database,
  languages: Code2,
  frameworks: Layers,
  tools: Wrench,
};

export function Skills() {
  const { skills } = portfolioData;

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-border py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            id="skills-heading"
            eyebrow={skills.eyebrow}
            heading={skills.heading}
            description={skills.description}
          />
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skills.categories.map((category, index) => {
            const Icon = CATEGORY_ICONS[category.id];
            const hasItems = category.items.length > 0;

            return (
              <Reveal key={category.id} delayMs={index * 45}>
                <article className="group flex h-full flex-col rounded-2xl border border-border bg-surface p-6 shadow-subtle transition-all duration-200 hover:-translate-y-0.5 hover:border-border-strong hover:shadow-card dark:hover:shadow-card-dark">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft text-accent transition-colors duration-200">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="text-base font-semibold text-fg">
                      {category.title}
                    </h3>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-fg-muted">
                    {category.description}
                  </p>

                  <div className="mt-5 flex-1 border-t border-border pt-4">
                    {hasItems ? (
                      <ul className="flex flex-wrap gap-2" aria-label={category.title}>
                        {category.items.map((item) => (
                          <li
                            key={item.name}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface-elevated/70 px-3 py-1.5 text-xs font-medium text-fg transition-colors group-hover:border-border-strong"
                          >
                            <span>{item.name}</span>
                            {item.note && (
                              <span className="text-fg-subtle">&middot; {item.note}</span>
                            )}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <div className="rounded-lg border border-dashed border-border-strong bg-surface-elevated/40 px-3.5 py-3">
                        <p className="font-mono text-[11px] uppercase tracking-wider text-fg-subtle">
                          Editable Placeholder
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-fg-muted">
                          Add {category.title.toLowerCase()} technologies in{' '}
                          <code className="rounded bg-surface px-1 py-0.5 font-mono text-[11px]">
                            data/portfolio.ts
                          </code>
                          .
                        </p>
                      </div>
                    )}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
