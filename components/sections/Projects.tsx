'use client';

import { useMemo, useState } from 'react';
import { projectsData, ProjectCategory } from '@/data/projects';
import { cn } from '@/lib/utils';
import { ProjectCard } from '@/components/ui/ProjectCard';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';

export function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProjectCategory>('All');
  const [selectedTech, setSelectedTech] = useState<string>('All');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projectsData.map((p) => p.category)));
    return ['All', ...unique] as Array<'All' | ProjectCategory>;
  }, []);

  const technologies = useMemo(() => {
    const unique = Array.from(new Set(projectsData.flatMap((p) => p.technologies)));
    return ['All', ...unique];
  }, []);

  const filteredProjects = useMemo(() => {
    return projectsData.filter((project) => {
      const categoryMatch =
        selectedCategory === 'All' || project.category === selectedCategory;
      const techMatch =
        selectedTech === 'All' || project.technologies.includes(selectedTech);
      return categoryMatch && techMatch;
    });
  }, [selectedCategory, selectedTech]);

  const hasPlaceholders = projectsData.some((p) => p.isPlaceholder);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-border py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal>
            <SectionHeading
              id="projects-heading"
              eyebrow="Selected Work"
              heading="Projects & case studies."
              description="Filter by category or technology, and open any project for its full architectural breakdown."
            />
          </Reveal>

          {/* Category Filter */}
          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-1.5 rounded-xl border border-border bg-surface p-1.5 shadow-subtle"
          >
            {categories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={active}
                  className={cn(
                    'rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors duration-200',
                    active
                      ? 'bg-accent text-accent-fg'
                      : 'text-fg-muted hover:bg-surface-elevated hover:text-fg'
                  )}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Technology Filter */}
        <div className="mt-6 flex flex-wrap items-center gap-2">
          <span className="font-mono text-[11px] uppercase tracking-wider text-fg-subtle">
            Technology:
          </span>
          {technologies.map((tech) => {
            const active = selectedTech === tech;
            return (
              <button
                key={tech}
                type="button"
                onClick={() => setSelectedTech(tech)}
                aria-pressed={active}
                className={cn(
                  'rounded-full border px-3 py-1 font-mono text-[11px] transition-colors duration-200',
                  active
                    ? 'border-accent bg-accent-soft text-accent'
                    : 'border-border bg-surface text-fg-muted hover:border-border-strong hover:text-fg'
                )}
              >
                {tech}
              </button>
            );
          })}
        </div>

        {hasPlaceholders && (
          <div
            role="note"
            className="mt-6 rounded-xl border border-dashed border-border-strong bg-surface/80 px-4 py-3 text-xs leading-relaxed text-fg-muted"
          >
            <strong className="font-medium text-fg">Placeholder Notice:</strong>{' '}
            The cards below are clearly marked editable sample placeholders so no
            fictional work is presented as completed projects. Replace them with
            Alisha&apos;s real projects in{' '}
            <code className="rounded bg-surface-elevated px-1 py-0.5 font-mono text-[11px] text-fg">
              data/projects.ts
            </code>
            .
          </div>
        )}

        {/* Project Grid */}
        {filteredProjects.length > 0 ? (
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project, index) => (
              <Reveal key={project.slug} delayMs={index * 50}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-2xl border border-dashed border-border-strong bg-surface p-10 text-center">
            <p className="text-sm text-fg-muted">
              No projects match the selected category and technology filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSelectedTech('All');
              }}
              className="mt-4 rounded-lg border border-border bg-surface-elevated px-4 py-2 text-xs font-medium text-fg transition-colors hover:border-border-strong"
            >
              Reset filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
