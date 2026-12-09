'use client';

import { useEffect, useState } from 'react';
import { Download, FileText, X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ResumeButtonProps {
  resumeUrl: string | null;
  variant?: 'nav' | 'hero';
  className?: string;
}

export function ResumeButton({
  resumeUrl,
  variant = 'nav',
  className,
}: ResumeButtonProps) {
  const [showInfo, setShowInfo] = useState(false);

  useEffect(() => {
    if (!showInfo) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowInfo(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showInfo]);

  const baseStyles =
    variant === 'nav'
      ? 'inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-medium text-fg transition-all duration-200 hover:border-border-strong hover:bg-surface-elevated'
      : 'inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-5 py-2.5 text-sm font-medium text-fg transition-all duration-200 hover:border-border-strong hover:bg-surface-elevated';

  if (resumeUrl) {
    return (
      <a
        href={resumeUrl}
        download
        className={cn(baseStyles, className)}
      >
        <Download className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
        <span>Resume</span>
      </a>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setShowInfo(true)}
        className={cn(baseStyles, className)}
        aria-haspopup="dialog"
      >
        <FileText className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
        <span>Resume</span>
      </button>

      {showInfo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-placeholder-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px]"
          onClick={() => setShowInfo(false)}
        >
          <div
            className="w-full max-w-md rounded-xl border border-border bg-surface p-6 shadow-card dark:shadow-card-dark"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-accent">
                  Editable Placeholder
                </p>
                <h3
                  id="resume-placeholder-title"
                  className="mt-1 font-serif text-xl text-fg"
                >
                  Resume Not Yet Attached
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowInfo(false)}
                aria-label="Close dialog"
                className="rounded-lg p-1.5 text-fg-muted transition-colors hover:bg-surface-elevated hover:text-fg"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-fg-muted">
              No fabricated resume is included. To enable direct PDF downloads, place
              your resume at{' '}
              <code className="rounded bg-surface-elevated px-1.5 py-0.5 font-mono text-xs text-fg">
                public/resume/alisha-resume.pdf
              </code>{' '}
              and set{' '}
              <code className="rounded bg-surface-elevated px-1.5 py-0.5 font-mono text-xs text-fg">
                identity.resumeUrl
              </code>{' '}
              in{' '}
              <code className="rounded bg-surface-elevated px-1.5 py-0.5 font-mono text-xs text-fg">
                data/portfolio.ts
              </code>
              .
            </p>
            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setShowInfo(false)}
                className="rounded-lg bg-accent px-4 py-2 text-xs font-medium text-accent-fg transition-colors hover:bg-accent-hover"
              >
                Understood
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
