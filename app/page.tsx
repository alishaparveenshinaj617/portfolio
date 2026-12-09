import { portfolioData } from '@/data/portfolio';
import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { Skills } from '@/components/sections/Skills';
import { Projects } from '@/components/sections/Projects';
import { Experience } from '@/components/sections/Experience';
import { Education } from '@/components/sections/Education';
import { Contact } from '@/components/sections/Contact';

export default function HomePage() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
  const sameAs = [
    portfolioData.contact.githubUrl,
    portfolioData.contact.linkedinUrl,
  ].filter((url): url is string => Boolean(url));

  const personJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: portfolioData.identity.name,
    jobTitle: portfolioData.identity.title,
    url: siteUrl,
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Education />
      <Contact />
    </>
  );
}
