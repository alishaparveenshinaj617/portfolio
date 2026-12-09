'use client';

import Link from 'next/link';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { portfolioData } from '@/data/portfolio';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const { identity, contact, experience } = portfolioData;

  const navLinks = [
    { label: 'Home', href: '/#home' },
    { label: 'About', href: '/#about' },
    { label: 'Skills', href: '/#skills' },
    { label: 'Projects', href: '/#projects' },
    ...(experience.enabled ? [{ label: 'Experience', href: '/#experience' }] : []),
    { label: 'Contact', href: '/#contact' },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-border bg-surface/60">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div className="max-w-sm">
            <Link href="/#home" className="font-serif text-2xl text-fg">
              {identity.wordmark}
            </Link>
            <p className="mt-2 text-sm leading-relaxed text-fg-muted">
              {identity.tagline}
            </p>
          </div>

          <div className="flex flex-wrap gap-x-8 gap-y-4">
            <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-sm text-fg-muted transition-colors hover:text-fg"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              {contact.githubUrl ? (
                <a
                  href={contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Alisha on GitHub"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface text-fg-muted transition-colors hover:border-border-strong hover:text-fg"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : (
                <span
                  title="GitHub URL not yet configured in data/portfolio.ts"
                  className="inline-flex h-9 w-9 cursor-not-allowed items-center justify-center rounded-lg border border-border/60 bg-surface/50 text-fg-subtle"
                  aria-label="GitHub link placeholder"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                </span>
              )}

              {contact.linkedinUrl ? (
                <a
                  href={contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Alisha on LinkedIn"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface text-fg-muted transition-colors hover:border-border-strong hover:text-fg"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : (
                <span
                  title="LinkedIn URL not yet configured in data/portfolio.ts"
                  className="inline-flex h-9 w-9 cursor-not-allowed items-center justify-center rounded-lg border border-border/60 bg-surface/50 text-fg-subtle"
                  aria-label="LinkedIn link placeholder"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                </span>
              )}

              {contact.email ? (
                <a
                  href={`mailto:${contact.email}`}
                  aria-label={`Email ${contact.email}`}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface text-fg-muted transition-colors hover:border-border-strong hover:text-fg"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : (
                <Link
                  href="/#contact"
                  aria-label="Go to contact section"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface text-fg-muted transition-colors hover:border-border-strong hover:text-fg"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </Link>
              )}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-fg-subtle">
            &copy; {currentYear} {identity.name}. All rights reserved.
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-fg-muted transition-colors hover:text-accent"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
