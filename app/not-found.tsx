import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-28 text-center sm:px-6">
      <p className="font-mono text-xs uppercase tracking-widest text-accent">
        404 &mdash; Not Found
      </p>
      <h1 className="mt-3 font-serif text-4xl text-fg">Page not found</h1>
      <p className="mt-3 text-sm leading-relaxed text-fg-muted">
        The page or project you are looking for does not exist or has been moved.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-accent-fg transition-colors hover:bg-accent-hover"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Return Home</span>
      </Link>
    </section>
  );
}
