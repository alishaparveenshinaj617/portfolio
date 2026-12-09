import Link from 'next/link';
import { ArrowRight, Mail, MapPin, Terminal } from 'lucide-react';
import { portfolioData } from '@/data/portfolio';
import { isPlaceholderValue } from '@/lib/utils';
import { ResumeButton } from '@/components/ui/ResumeButton';

export function Hero() {
  const { identity, hero } = portfolioData;
  const introIsPlaceholder = isPlaceholderValue(hero.intro);

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-border"
    >
      {/* Subtle architectural grid backdrop */}
      <div
        aria-hidden="true"
        className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_78%)]"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-medium text-fg-muted shadow-subtle">
              <span
                className="h-2 w-2 rounded-full bg-accent"
                aria-hidden="true"
              />
              <span>{identity.availabilityLabel}</span>
            </div>

            <p className="mt-6 font-mono text-xs uppercase tracking-[0.2em] text-fg-subtle">
              {identity.name} &mdash; {identity.title}
            </p>

            <h1
              id="hero-heading"
              className="mt-3 font-serif text-4xl font-normal leading-[1.1] tracking-tight text-fg sm:text-5xl lg:text-6xl"
            >
              {hero.headline}{' '}
              <span className="italic text-accent">{hero.headlineAccent}</span>
            </h1>

            <p
              className={`mt-6 max-w-2xl text-base leading-relaxed sm:text-lg ${
                introIsPlaceholder
                  ? 'rounded-lg border border-dashed border-border-strong bg-surface/70 px-4 py-3 text-fg-muted'
                  : 'text-fg-muted'
              }`}
            >
              {hero.intro}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-accent-fg shadow-subtle transition-all duration-200 hover:bg-accent-hover"
              >
                <span>{hero.primaryCtaLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                href="#contact"
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-5 py-2.5 text-sm font-medium text-fg transition-all duration-200 hover:border-border-strong hover:bg-surface-elevated"
              >
                <Mail className="h-4 w-4 text-fg-muted" aria-hidden="true" />
                <span>{hero.secondaryCtaLabel}</span>
              </Link>

              <ResumeButton resumeUrl={identity.resumeUrl} variant="hero" />
            </div>
          </div>

          {/* Right-column structured identity card */}
          <aside
            aria-label="Developer summary"
            className="lg:col-span-4"
          >
            <div className="rounded-2xl border border-border bg-surface p-6 shadow-card dark:shadow-card-dark">
              <div className="flex items-center justify-between border-b border-border pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-accent-soft text-accent">
                    <Terminal className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-fg">{identity.name}</p>
                    <p className="text-xs text-fg-muted">{identity.title}</p>
                  </div>
                </div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-accent">
                  Profile
                </span>
              </div>

              <dl className="mt-4 space-y-3.5 text-sm">
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-fg-subtle">Role</dt>
                  <dd className="text-right font-medium text-fg">{identity.title}</dd>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <dt className="flex items-center gap-1 text-fg-subtle">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Location</span>
                  </dt>
                  <dd className="text-right text-xs text-fg-muted">
                    {identity.locationPlaceholder}
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-fg-subtle">Focus</dt>
                  <dd className="text-right font-medium text-fg">
                    Frontend, Backend &amp; APIs
                  </dd>
                </div>
              </dl>

              <div className="mt-5 border-t border-border pt-4">
                <p className="text-xs leading-relaxed text-fg-subtle">
                  All profile copy, skills, and project entries are centralized in{' '}
                  <code className="rounded bg-surface-elevated px-1 py-0.5 font-mono text-[11px] text-fg-muted">
                    data/portfolio.ts
                  </code>{' '}
                  for straightforward updates.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
