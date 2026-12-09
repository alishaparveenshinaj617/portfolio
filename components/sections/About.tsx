import Image from 'next/image';
import { portfolioData } from '@/data/portfolio';
import { isPlaceholderValue } from '@/lib/utils';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';

export function About() {
  const { identity, about } = portfolioData;

  const editorialBlocks = [
    {
      label: 'Development Interests',
      content: about.interests,
    },
    {
      label: 'Technical Approach',
      content: about.technicalApproach,
    },
    {
      label: 'Problem-Solving Philosophy',
      content: about.problemSolving,
    },
    {
      label: 'Professional Goals',
      content: about.goals,
    },
  ];

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-border py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            id="about-heading"
            eyebrow={about.eyebrow}
            heading={about.heading}
          />
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Portrait / Monogram column */}
          <Reveal className="lg:col-span-4">
            <div className="overflow-hidden rounded-2xl border border-border bg-surface p-3 shadow-card dark:shadow-card-dark">
              {identity.avatarUrl ? (
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-surface-elevated">
                  <Image
                    src={identity.avatarUrl}
                    alt={identity.avatarAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
              ) : (
                <div className="flex aspect-[4/5] w-full flex-col items-center justify-center rounded-xl border border-dashed border-border-strong bg-surface-elevated/60 p-6 text-center">
                  <span className="font-serif text-6xl text-accent">
                    {identity.name.charAt(0)}.
                  </span>
                  <p className="mt-4 font-mono text-[11px] uppercase tracking-wider text-fg-subtle">
                    Optional Portrait Placeholder
                  </p>
                  <p className="mt-1.5 max-w-[220px] text-xs leading-relaxed text-fg-muted">
                    Add a photo to{' '}
                    <code className="rounded bg-surface px-1 py-0.5 font-mono text-[11px]">
                      public/images/
                    </code>{' '}
                    and set{' '}
                    <code className="rounded bg-surface px-1 py-0.5 font-mono text-[11px]">
                      identity.avatarUrl
                    </code>
                    .
                  </p>
                </div>
              )}
            </div>
          </Reveal>

          {/* Editorial narrative column */}
          <div className="space-y-8 lg:col-span-8">
            <Reveal delayMs={60}>
              <div
                className={
                  isPlaceholderValue(about.introduction)
                    ? 'rounded-xl border border-dashed border-border-strong bg-surface p-5'
                    : ''
                }
              >
                <p className="font-mono text-xs uppercase tracking-wider text-accent">
                  Introduction
                </p>
                <p className="mt-2.5 text-base leading-relaxed text-fg sm:text-lg">
                  {about.introduction}
                </p>
              </div>
            </Reveal>

            <div className="grid gap-6 sm:grid-cols-2">
              {editorialBlocks.map((block, index) => {
                const placeholder = isPlaceholderValue(block.content);
                return (
                  <Reveal key={block.label} delayMs={90 + index * 50}>
                    <div
                      className={`h-full rounded-xl border p-5 transition-colors duration-200 ${
                        placeholder
                          ? 'border-dashed border-border-strong bg-surface/70'
                          : 'border-border bg-surface'
                      }`}
                    >
                      <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-accent">
                        {block.label}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-fg-muted">
                        {block.content}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
