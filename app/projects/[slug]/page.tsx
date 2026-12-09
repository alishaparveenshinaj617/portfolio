import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, FolderGit2, Layers } from 'lucide-react';
import { getProjectBySlug, projectsData } from '@/data/projects';

interface ProjectDetailPageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return projectsData.map((project) => ({ slug: project.slug }));
}

export function generateMetadata({ params }: ProjectDetailPageProps): Metadata {
  const project = getProjectBySlug(params.slug);
  if (!project) {
    return { title: 'Project Not Found' };
  }

  return {
    title: project.title,
    description: project.shortDescription,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: project.title,
      description: project.shortDescription,
      type: 'article',
    },
  };
}

export default function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const project = getProjectBySlug(params.slug);

  if (!project) {
    notFound();
  }

  return (
    <article className="py-14 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-fg-muted transition-colors hover:text-accent"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Projects</span>
        </Link>

        <header className="mt-8 border-b border-border pb-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-xs font-medium text-fg">
              {project.category}
            </span>
            {project.isPlaceholder && (
              <span className="rounded-md border border-border-strong bg-accent-soft px-2.5 py-1 font-mono text-xs font-medium text-accent">
                Editable Sample Placeholder
              </span>
            )}
          </div>

          <h1 className="mt-4 font-serif text-3xl font-normal tracking-tight text-fg sm:text-5xl">
            {project.title}
          </h1>

          <p className="mt-4 text-base leading-relaxed text-fg-muted sm:text-lg">
            {project.shortDescription}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {project.liveDemoUrl ? (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-accent-fg transition-colors hover:bg-accent-hover"
              >
                <span>Live Demo</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : (
              <span className="inline-flex cursor-not-allowed items-center gap-2 rounded-lg border border-dashed border-border-strong bg-surface px-4 py-2 text-xs text-fg-subtle">
                Live Demo URL Not Yet Configured
              </span>
            )}

            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-4 py-2 text-sm font-medium text-fg transition-colors hover:border-border-strong hover:bg-surface-elevated"
              >
                <FolderGit2 className="h-4 w-4" aria-hidden="true" />
                <span>GitHub Repository</span>
              </a>
            ) : (
              <span className="inline-flex cursor-not-allowed items-center gap-2 rounded-lg border border-dashed border-border-strong bg-surface px-4 py-2 text-xs text-fg-subtle">
                <FolderGit2 className="h-4 w-4" aria-hidden="true" />
                <span>GitHub URL Not Yet Configured</span>
              </span>
            )}
          </div>
        </header>

        {/* Technologies */}
        <section aria-labelledby="tech-heading" className="mt-8">
          <h2
            id="tech-heading"
            className="font-mono text-xs uppercase tracking-wider text-accent"
          >
            Technologies Used
          </h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <li
                key={tech}
                className="rounded-lg border border-border bg-surface px-3 py-1.5 font-mono text-xs text-fg"
              >
                {tech}
              </li>
            ))}
          </ul>
        </section>

        {/* Overview, Problem, Solution */}
        <div className="mt-10 space-y-8">
          <section aria-labelledby="overview-heading">
            <h2 id="overview-heading" className="font-serif text-2xl text-fg">
              Project Overview
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-fg-muted sm:text-base">
              {project.overview}
            </p>
          </section>

          <div className="grid gap-6 sm:grid-cols-2">
            <section
              aria-labelledby="problem-heading"
              className="rounded-2xl border border-border bg-surface p-6 shadow-subtle"
            >
              <h2
                id="problem-heading"
                className="font-mono text-xs uppercase tracking-wider text-accent"
              >
                Problem Statement
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-fg-muted">
                {project.problemStatement}
              </p>
            </section>

            <section
              aria-labelledby="solution-heading"
              className="rounded-2xl border border-border bg-surface p-6 shadow-subtle"
            >
              <h2
                id="solution-heading"
                className="font-mono text-xs uppercase tracking-wider text-accent"
              >
                Solution
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-fg-muted">
                {project.solution}
              </p>
            </section>
          </div>

          {/* Features & Development Process */}
          <div className="grid gap-6 sm:grid-cols-2">
            <section
              aria-labelledby="features-heading"
              className="rounded-2xl border border-border bg-surface p-6 shadow-subtle"
            >
              <h2
                id="features-heading"
                className="font-mono text-xs uppercase tracking-wider text-accent"
              >
                Key Features
              </h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-fg-muted">
                {project.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </section>

            <section
              aria-labelledby="process-heading"
              className="rounded-2xl border border-border bg-surface p-6 shadow-subtle"
            >
              <h2
                id="process-heading"
                className="font-mono text-xs uppercase tracking-wider text-accent"
              >
                Development Process
              </h2>
              <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-fg-muted">
                {project.developmentProcess.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </section>
          </div>

          {/* Challenges & Solutions */}
          <section aria-labelledby="challenges-heading">
            <h2 id="challenges-heading" className="font-serif text-2xl text-fg">
              Challenges &amp; Solutions
            </h2>
            <div className="mt-4 space-y-4">
              {project.challengesAndSolutions.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-border bg-surface p-6 shadow-subtle"
                >
                  <p className="font-mono text-xs uppercase tracking-wider text-fg-subtle">
                    Challenge
                  </p>
                  <p className="mt-1 text-sm text-fg">{item.challenge}</p>
                  <p className="mt-4 font-mono text-xs uppercase tracking-wider text-accent">
                    Resolution
                  </p>
                  <p className="mt-1 text-sm text-fg-muted">{item.solution}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Screenshots */}
          <section aria-labelledby="screenshots-heading">
            <h2 id="screenshots-heading" className="font-serif text-2xl text-fg">
              Screenshots
            </h2>
            <div className="mt-4 grid gap-6">
              {project.screenshots.map((shot, idx) => (
                <figure
                  key={idx}
                  className="overflow-hidden rounded-2xl border border-border bg-surface shadow-subtle"
                >
                  {shot.src ? (
                    <div className="relative aspect-[16/9] w-full bg-surface-elevated">
                      <Image
                        src={shot.src}
                        alt={shot.alt}
                        fill
                        sizes="(max-width: 896px) 100vw, 896px"
                        className="object-cover"
                      />
                    </div>
                  ) : (
                    <div className="bg-architectural-grid flex aspect-[16/9] w-full flex-col items-center justify-center p-6 text-center">
                      <Layers className="h-8 w-8 text-accent" aria-hidden="true" />
                      <p className="mt-3 font-mono text-xs uppercase tracking-wider text-fg-subtle">
                        Screenshot Placeholder
                      </p>
                    </div>
                  )}
                  <figcaption className="border-t border-border px-4 py-3 text-xs text-fg-muted">
                    {shot.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        </div>
      </div>
    </article>
  );
}
