import { cn } from '@/lib/utils';

interface SectionHeadingProps {
  eyebrow: string;
  heading: string;
  description?: string;
  id?: string;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  heading,
  description,
  id,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn('max-w-2xl', className)}>
      <div className="mb-3 inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.16em] text-accent">
        <span className="h-px w-5 bg-accent" aria-hidden="true" />
        <span>{eyebrow}</span>
      </div>
      <h2
        id={id}
        className="font-serif text-3xl font-normal tracking-tight text-fg sm:text-4xl"
      >
        {heading}
      </h2>
      {description && (
        <p className="mt-3 text-base leading-relaxed text-fg-muted">{description}</p>
      )}
    </div>
  );
}
