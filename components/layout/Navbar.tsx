'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { portfolioData } from '@/data/portfolio';
import { cn } from '@/lib/utils';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { ResumeButton } from '@/components/ui/ResumeButton';

interface NavItem {
  id: string;
  label: string;
  href: string;
}

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const [activeSection, setActiveSection] = useState<string>('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navItems: NavItem[] = useMemo(
    () => [
      { id: 'home', label: 'Home', href: isHome ? '#home' : '/#home' },
      { id: 'about', label: 'About', href: isHome ? '#about' : '/#about' },
      { id: 'skills', label: 'Skills', href: isHome ? '#skills' : '/#skills' },
      { id: 'projects', label: 'Projects', href: isHome ? '#projects' : '/#projects' },
      ...(portfolioData.experience.enabled
        ? [
            {
              id: 'experience',
              label: 'Experience',
              href: isHome ? '#experience' : '/#experience',
            },
          ]
        : []),
      { id: 'contact', label: 'Contact', href: isHome ? '#contact' : '/#contact' },
    ],
    [isHome]
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!isHome) {
      if (pathname.startsWith('/projects')) {
        setActiveSection('projects');
      } else {
        setActiveSection('');
      }
      return;
    }

    const sectionIds = navItems.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHome, pathname, navItems]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={cn(
        'sticky top-0 z-40 w-full transition-all duration-200',
        scrolled
          ? 'border-b border-border bg-bg/90 backdrop-blur-md'
          : 'border-b border-transparent bg-bg/80 backdrop-blur-sm'
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/#home"
          className="group inline-flex items-baseline gap-2 text-fg transition-colors"
        >
          <span className="font-serif text-2xl tracking-tight">
            {portfolioData.identity.wordmark}
          </span>
          <span className="hidden font-mono text-[11px] uppercase tracking-widest text-fg-subtle sm:inline">
            Full-Stack
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <Link
                key={item.id}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'relative rounded-md px-3 py-1.5 text-sm font-medium transition-colors duration-200',
                  isActive
                    ? 'text-fg'
                    : 'text-fg-muted hover:bg-surface-elevated/70 hover:text-fg'
                )}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute bottom-0.5 left-3 right-3 h-[2px] rounded-full bg-accent transition-transform duration-200 ease-editorial',
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  )}
                />
              </Link>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-2.5 md:flex">
          <ResumeButton resumeUrl={portfolioData.identity.resumeUrl} variant="nav" />
          <ThemeToggle />
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface text-fg transition-colors hover:bg-surface-elevated"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile"
          className="border-t border-border bg-surface px-4 pb-5 pt-3 shadow-card md:hidden dark:shadow-card-dark"
        >
          <div className="flex flex-col gap-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={isActive ? 'page' : undefined}
                  className={cn(
                    'flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-accent-soft text-accent'
                      : 'text-fg-muted hover:bg-surface-elevated hover:text-fg'
                  )}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                  )}
                </Link>
              );
            })}
          </div>
          <div className="mt-4 border-t border-border pt-4">
            <ResumeButton
              resumeUrl={portfolioData.identity.resumeUrl}
              variant="nav"
              className="w-full justify-center py-2.5 text-sm"
            />
          </div>
        </nav>
      )}
    </header>
  );
}
