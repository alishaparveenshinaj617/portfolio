export type SkillCategoryId =
  | 'frontend'
  | 'backend'
  | 'databases'
  | 'languages'
  | 'frameworks'
  | 'tools';

export interface SkillItem {
  name: string;
  /** Optional short note (e.g., "UI & SSR", "REST & GraphQL") — never a percentage. */
  note?: string;
}

export interface SkillCategory {
  id: SkillCategoryId;
  title: string;
  description: string;
  items: SkillItem[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location?: string;
  duration: string;
  responsibilities: string[];
  technologies: string[];
  contributions: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  graduationYear: string;
  details?: string;
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  year: string;
  credentialUrl?: string;
}

export interface PortfolioData {
  identity: {
    name: string;
    wordmark: string;
    title: string;
    tagline: string;
    availabilityLabel: string;
    locationPlaceholder: string;
    resumeUrl: string | null;
    avatarUrl: string | null;
    avatarAlt: string;
  };
  hero: {
    headline: string;
    headlineAccent: string;
    intro: string;
    primaryCtaLabel: string;
    secondaryCtaLabel: string;
  };
  about: {
    eyebrow: string;
    heading: string;
    introduction: string;
    interests: string;
    technicalApproach: string;
    problemSolving: string;
    goals: string;
  };
  skills: {
    eyebrow: string;
    heading: string;
    description: string;
    categories: SkillCategory[];
  };
  experience: {
    /** Set to true once real employment history is added to `items`. */
    enabled: boolean;
    eyebrow: string;
    heading: string;
    description: string;
    items: ExperienceItem[];
  };
  education: {
    /** Set to true once real education or certifications are added. */
    enabled: boolean;
    eyebrow: string;
    heading: string;
    description: string;
    degrees: EducationItem[];
    certifications: CertificationItem[];
    achievements: string[];
  };
  contact: {
    eyebrow: string;
    heading: string;
    invitation: string;
    email: string | null;
    emailPlaceholder: string;
    linkedinUrl: string | null;
    githubUrl: string | null;
  };
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
}

export const portfolioData: PortfolioData = {
  identity: {
    name: 'Alisha',
    wordmark: 'Alisha.',
    title: 'Full-Stack Developer',
    tagline: 'Full-Stack Developer crafting reliable, maintainable web software.',
    availabilityLabel: '[Editable Placeholder: Open to Full-Stack Developer Roles]',
    locationPlaceholder: '[Editable Placeholder: City / Remote Preference]',
    // Place your PDF in public/resume/alisha-resume.pdf and set this to '/resume/alisha-resume.pdf'
    resumeUrl: null,
    // Place your photo in public/images/alisha-portrait.jpg and set this to '/images/alisha-portrait.jpg'
    avatarUrl: null,
    avatarAlt: 'Portrait of Alisha, Full-Stack Developer',
  },
  hero: {
    headline: 'Engineering thoughtful,',
    headlineAccent: 'end-to-end web software.',
    intro:
      '[Editable Placeholder: Add a concise 2–3 sentence introduction about your focus as a Full-Stack Developer, the types of systems you enjoy building, and your current career goals.]',
    primaryCtaLabel: 'View Projects',
    secondaryCtaLabel: 'Contact Me',
  },
  about: {
    eyebrow: 'About',
    heading: 'Perspective, craft, and engineering approach.',
    introduction:
      '[Editable Placeholder: Introduce yourself professionally—your background, what drew you to full-stack development, and the kind of engineering teams you thrive in.]',
    interests:
      '[Editable Placeholder: Describe your core development interests, such as web architecture, developer experience, API design, or accessible user interfaces.]',
    technicalApproach:
      '[Editable Placeholder: Outline how you approach building software—for example, prioritizing clean abstractions, type safety, performance, and maintainability.]',
    problemSolving:
      '[Editable Placeholder: Share your problem-solving philosophy—how you break down ambiguous requirements, debug complex issues, and validate trade-offs.]',
    goals:
      '[Editable Placeholder: State your professional goals and the opportunities or roles you are currently seeking.]',
  },
  skills: {
    eyebrow: 'Capabilities',
    heading: 'Technical stack & tools.',
    description:
      'Organized by discipline. Add only the technologies you actively work with in data/portfolio.ts.',
    categories: [
      {
        id: 'frontend',
        title: 'Frontend Development',
        description: 'User interfaces, accessibility, state management, and responsive layouts.',
        items: [],
      },
      {
        id: 'backend',
        title: 'Backend Development',
        description: 'APIs, server architecture, authentication, and business logic.',
        items: [],
      },
      {
        id: 'databases',
        title: 'Databases',
        description: 'Data modeling, querying, migrations, and caching.',
        items: [],
      },
      {
        id: 'languages',
        title: 'Programming Languages',
        description: 'Core languages used across client, server, and scripting.',
        items: [],
      },
      {
        id: 'frameworks',
        title: 'Frameworks & Libraries',
        description: 'Application frameworks, UI kits, and testing libraries.',
        items: [],
      },
      {
        id: 'tools',
        title: 'Development Tools',
        description: 'Version control, CI/CD, containers, and observability.',
        items: [],
      },
    ],
  },
  experience: {
    // Hidden by default until real employment history is supplied.
    // To enable: set `enabled: true` and add entries to `items`.
    enabled: false,
    eyebrow: 'Experience',
    heading: 'Professional history.',
    description: 'Roles, responsibilities, and engineering contributions.',
    items: [
      /* Example entry (uncomment and replace with real data):
      {
        id: 'role-1',
        role: 'Full-Stack Developer',
        organization: 'Company Name',
        location: 'Remote',
        duration: 'Jan 2024 – Present',
        responsibilities: [
          'Designed and maintained full-stack features across frontend and backend.',
        ],
        technologies: ['TypeScript', 'Next.js', 'PostgreSQL'],
        contributions: [
          'Improved page load performance and streamlined API error handling.',
        ],
      },
      */
    ],
  },
  education: {
    // Hidden by default until real education or certification details are supplied.
    // To enable: set `enabled: true` and populate `degrees`, `certifications`, or `achievements`.
    enabled: false,
    eyebrow: 'Education & Credentials',
    heading: 'Academic background & certifications.',
    description: 'Degrees, formal training, and verified certifications.',
    degrees: [],
    certifications: [],
    achievements: [],
  },
  contact: {
    eyebrow: 'Contact',
    heading: "Let's start a conversation.",
    invitation:
      'Whether you are hiring for a full-stack role, exploring a collaboration, or reviewing my work, I would be glad to connect.',
    // Replace with your real email address (e.g., 'alisha@yourdomain.com')
    email: null,
    emailPlaceholder: '[Editable Placeholder: your.email@example.com]',
    // Replace with your real profile URLs (e.g., 'https://linkedin.com/in/your-handle')
    linkedinUrl: null,
    githubUrl: null,
  },
  seo: {
    title: 'Alisha — Full-Stack Developer',
    description:
      'Personal portfolio of Alisha, a Full-Stack Developer focused on building reliable, accessible, and high-performance web applications.',
    keywords: [
      'Alisha',
      'Full-Stack Developer',
      'Software Engineer',
      'Web Developer Portfolio',
      'Next.js',
      'TypeScript',
    ],
  },
};
