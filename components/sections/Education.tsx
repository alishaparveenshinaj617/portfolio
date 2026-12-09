import { Award, ExternalLink, GraduationCap } from 'lucide-react';
import { portfolioData } from '@/data/portfolio';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';

export function Education() {
  const { education } = portfolioData;

  const hasContent =
    education.degrees.length > 0 ||
    education.certifications.length > 0 ||
    education.achievements.length > 0;

  if (!education.enabled || !hasContent) {
    return null;
  }

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="border-b border-border py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            id="education-heading"
            eyebrow={education.eyebrow}
            heading={education.heading}
            description={education.description}
          />
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {education.degrees.length > 0 && (
            <Reveal>
              <div className="rounded-2xl border border-border bg-surface p-6 shadow-subtle">
                <h3 className="flex items-center gap-2 text-base font-semibold text-fg">
                  <GraduationCap className="h-5 w-5 text-accent" aria-hidden="true" />
                  <span>Education</span>
                </h3>
                <div className="mt-5 space-y-5">
                  {education.degrees.map((deg) => (
                    <div key={deg.id} className="border-t border-border pt-4 first:border-t-0 first:pt-0">
                      <div className="flex items-baseline justify-between gap-4">
                        <p className="font-medium text-fg">{deg.degree}</p>
                        <span className="font-mono text-xs text-fg-subtle">
                          {deg.graduationYear}
                        </span>
                      </div>
                      <p className="mt-0.5 text-sm text-fg-muted">{deg.institution}</p>
                      {deg.details && (
                        <p className="mt-2 text-xs leading-relaxed text-fg-subtle">
                          {deg.details}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          )}

          {education.certifications.length > 0 && (
            <Reveal delayMs={60}>
              <div className="rounded-2xl border border-border bg-surface p-6 shadow-subtle">
                <h3 className="flex items-center gap-2 text-base font-semibold text-fg">
                  <Award className="h-5 w-5 text-accent" aria-hidden="true" />
                  <span>Certifications</span>
                </h3>
                <div className="mt-5 space-y-4">
                  {education.certifications.map((cert) => (
                    <div key={cert.id} className="border-t border-border pt-4 first:border-t-0 first:pt-0">
                      <div className="flex items-baseline justify-between gap-4">
                        <p className="font-medium text-fg">{cert.name}</p>
                        <span className="font-mono text-xs text-fg-subtle">
                          {cert.year}
                        </span>
                      </div>
                      <div className="mt-1 flex items-center justify-between gap-3">
                        <p className="text-sm text-fg-muted">{cert.issuer}</p>
                        {cert.credentialUrl && (
                          <a
                            href={cert.credentialUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline"
                          >
                            <span>Verify</span>
                            <ExternalLink className="h-3 w-3" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          )}
        </div>

        {education.achievements.length > 0 && (
          <Reveal delayMs={100}>
            <div className="mt-6 rounded-2xl border border-border bg-surface p-6 shadow-subtle">
              <h3 className="font-mono text-xs uppercase tracking-wider text-accent">
                Relevant Achievements
              </h3>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-fg-muted">
                {education.achievements.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
