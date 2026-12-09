import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, FolderGit2, Layers } from 'lucide-react';
import { ProjectItem } from '@/data/projects';

interface ProjectCardProps {
  project: ProjectItem;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-subtle transition-all duration-200 hover:-translate-y-0.5 hover:border-border-strong hover:shadow-card dark:hover:shadow-card-dark">
      {/* Thumbnail */}
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border bg-surface-elevated">
        {project.thumbnailUrl ? (
          <Image
            src={project.thumbnailUrl}
            alt={project.thumbnailAlt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-300 ease-editorial group-hover:scale-[1.02]"
          />
        ) : (
          <div className="bg-architectural-grid flex h-full w-full flex-col items-center justify-center p-6 text-center">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface text-accent shadow-subtle">
              <Layers className="h-5 w-5" aria-hidden="true" />
            </span>
            <p className="mt-3 font-mono text-[11px] uppercase tracking-wider text-fg-subtle">
              {project.isPlaceholder ? 'Sample Placeholder Preview' : 'Project Preview'}
            </p>
          </div>
        )}

        <div className="absolute left-3 top-3 flex flex-wrap items-center gap-1.5">
          <span className="rounded-md border border-border bg-surface/95 px-2.5 py-1 font-mono text-[11px] font-medium text-fg backdrop-blur-sm">
            {project.category}
          </span>
          {project.isPlaceholder && (
            <span className="rounded-md border border-border-strong bg-accent-soft/95 px-2.5 py-1 font-mono text-[11px] font-medium text-accent backdrop-blur-sm">
              Editable Sample
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-serif text-xl leading-snug text-fg transition-colors group-hover:text-accent">
          <Link href={`/projects/${project.slug}`} className="focus:outline-none">
            {project.title}
          </Link>
        </h3>

        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-fg-muted">
          {project.shortDescription}
        </p>

        {/* Tech stack */}
        <ul
          className="mt-5 flex flex-wrap gap-1.5"
          aria-label={`Technologies used in ${project.title}`}
        >
          {project.technologies.map((tech) => (
            <li
              key={tech}
              className="rounded-md border border-border bg-surface-elevated/70 px-2.5 py-1 font-mono text-[11px] text-fg-muted"
            >
              {tech}
            </li>
          ))}
        </ul>

        {/* Actions */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:text-accent-hover"
          >
            <span>View Details</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          <div className="flex items-center gap-3">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-fg-muted transition-colors hover:text-fg"
              >
                <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>GitHub</span>
              </a>
            ) : (
              <span
                title="Add githubUrl in data/projects.ts"
                className="inline-flex cursor-not-allowed items-center gap-1 text-xs text-fg-subtle"
              >
                <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>GitHub (TBD)</span>
              </span>
            )}

            {project.liveDemoUrl ? (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-fg-muted transition-colors hover:text-fg"
              >
                <span>Live Demo</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : (
              <span
                title="Add liveDemoUrl in data/projects.ts"
                className="inline-flex cursor-not-allowed items-center gap-1 text-xs text-fg-subtle"
              >
                <span>Demo (TBD)</span>
              </span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
